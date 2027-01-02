// Builds joints.glb and lymph.glb from the Z-Anatomy FBX files (CC BY-SA 4.0).
// Needs: three, @gltf-transform/core, extensions, functions, draco3dgltf, meshoptimizer. Run next to Joints100.fbx and LymphoidOrgans100.fbx.
import fs from 'fs';
import { load, THREE } from './read.mjs';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { Document, NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS, KHRDracoMeshCompression } from '@gltf-transform/extensions';
import { simplify, prune } from '@gltf-transform/functions';
import { MeshoptSimplifier } from 'meshoptimizer';
import draco from 'draco3dgltf';
const out = process.env.OUT;
const geo = (o) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', o.geometry.attributes.position.clone()); if (o.geometry.index) g.setIndex(o.geometry.index.clone()); g.applyMatrix4(o.matrixWorld); g.scale(0.01, 0.01, 0.01); return mergeVertices(g, 1e-6); };
async function write(file, parts, ratio, error) {
  const doc = new Document(), buf = doc.createBuffer(), scene = doc.createScene(), mat = doc.createMaterial('m').setRoughnessFactor(0.6).setMetallicFactor(0);
  for (const [name, list] of parts) {
    let g = list.length > 1 ? mergeGeometries(list.map(geo)) : geo(list[0]);
    const prim = doc.createPrimitive().setMaterial(mat).setAttribute('POSITION', doc.createAccessor().setType('VEC3').setArray(new Float32Array(g.attributes.position.array)).setBuffer(buf)).setIndices(doc.createAccessor().setType('SCALAR').setArray(new Uint32Array(g.index.array)).setBuffer(buf));
    scene.addChild(doc.createNode(name).setMesh(doc.createMesh(name).addPrimitive(prim)));
  }
  await MeshoptSimplifier.ready;
  await doc.transform(simplify({ simplifier: MeshoptSimplifier, ratio, error, lockBorder: false }), prune());
  let tris = 0;
  for (const m of doc.getRoot().listMeshes()) for (const p of m.listPrimitives()) {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p.getAttribute('POSITION').getArray(), 3)); g.setIndex(new THREE.BufferAttribute(new Uint32Array(p.getIndices().getArray()), 1)); g.computeVertexNormals();
    p.setAttribute('NORMAL', doc.createAccessor().setType('VEC3').setArray(g.attributes.normal.array).setBuffer(buf)); tris += g.index.count / 3;
  }
  doc.createExtension(KHRDracoMeshCompression).setRequired(true).setEncoderOptions({ method: 1, quantizationBits: { POSITION: 14, NORMAL: 8 } });
  const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'draco3d.encoder': await draco.createEncoderModule() });
  await io.write(file, doc);
  console.log(file, parts.size, 'parts', tris, 'triangles', fs.statSync(file).size);
}
const meshes = (f) => { const l = []; load(f).traverse(o => { if (o.isMesh && !/^Cross_Section/.test(o.name)) l.push(o); }); return l; };
const side = (n) => (/[lr]$/.test(n) && /[a-z)0-9][lr]$/.test(n) ? n.slice(-1) : '');
// ---- Joints: every ligament, disc, meniscus and capsule keeps its name
{
  const parts = new Map(), all = meshes('Joints100.fbx'), names = new Set(all.map(o => o.name));
  for (const o of all) {
    const s = side(o.name), paired = s && names.has(o.name.slice(0, -1) + (s === 'l' ? 'r' : 'l'));
    const base = (paired ? o.name.slice(0, -1) : o.name).replace(/_/g, ' ').trim();
    parts.set(base + (paired ? `.${s}` : ''), [...(parts.get(base + (paired ? `.${s}` : '')) || []), o]);
  }
  fs.writeFileSync('joints.names.json', JSON.stringify([...parts.keys()]));
  await write(out + '/joints.glb', parts, 0.42, 0.004);
}
// ---- Lymph organs: nodes are merged by region, organs stay single
{
  const REGION = [[/spleen/i, 'Spleen'], [/thymus/i, 'Thymus'], [/palatine_tonsil/i, 'Palatine tonsil'],
    [/mastoid|occipital|parotid|auricular|facial|bucinator|nasolabial|mandibular_node/i, 'Nodes of the head'],
    [/supratrochlear|cubital/i, 'Cubital nodes'], [/axillary|brachial_nodes|interpectoral|infraclavicular/i, 'Axillary nodes'],
    [/submandib|submental|cervical|jugul|supraclav|hyoid|retropharyng|thyroid|pretracheal/i, 'Cervical nodes'],
    [/inguinal|lacunar/i, 'Inguinal nodes'], [/popliteal|tibial|fibular/i, 'Popliteal nodes'],
    [/iliac|sacral|obturator|gluteal|vesical|pararectal|epigastric/i, 'Pelvic nodes'],
    [/parasternal|intercostal|diaphragmatic|pericardial|prevertebral/i, 'Nodes of the chest wall'],
    [/trache|bronchial|brachioceph|pulmon|juxta-oeso|arch_of_azygos|ligamentum|mediast/i, 'Mediastinal nodes'],
    [/aortic|caval|lumbar/i, 'Aortic nodes'], [/mesenteric|colic|caecal|sigmoid|appendic|gastr|pyloric|hepatic|cystic|coeliac|pancrea|splenic/i, 'Nodes of the gut']];
  const parts = new Map(), left = [];
  for (const o of meshes('LymphoidOrgans100.fbx')) {
    if (/j$/.test(o.name) || /\.?j\d*$/.test(o.name)) continue; // printed labels
    const g = geo(o); g.computeBoundingBox(); const b = g.boundingBox; if (!isFinite(b.min.x)) continue;
    const r = REGION.find(([re]) => re.test(o.name)); if (!r) { left.push(o.name); continue; }
    const x = (b.min.x + b.max.x) / 2;
    const s = /Spleen|Thymus|Aortic|Mediastinal|gut/.test(r[1]) ? '' : x > 0 ? '.l' : '.r';
    parts.set(r[1] + s, [...(parts.get(r[1] + s) || []), o]);
  }
  console.log('left out', left.join(', ')); console.log([...parts].map(([k, v]) => `${k}:${v.length}`).join(', '));
  await write(out + '/lymph.glb', parts, 0.5, 0.004);
}
