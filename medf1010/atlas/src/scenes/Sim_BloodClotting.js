import * as THREE from 'three';
import { createBiconcaveRBC, tagInfo } from '../engine/GeometryHelpers.js';
import { getOrganicBumpTexture } from '../engine/ProceduralTextures.js';

function createThickCutawayVessel(withHole = false) {
  const outerR = 2.22;
  const innerR = 1.78;
  // 200-degree C-profile open toward +Z camera
  const startA = Math.PI * 0.45;
  const endA = Math.PI * 1.55;

  const shape = new THREE.Shape();
  shape.absarc(0, 0, outerR, startA, endA, false);
  shape.absarc(0, 0, innerR, endA, startA, true);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 10.8,
    steps: 48,
    bevelEnabled: false,
    curveSegments: 40,
  });
  // Center along Z, then rotate to horizontal X with cutaway facing +Z camera
  geo.translate(0, 0, -5.4);
  geo.rotateY(-Math.PI / 2);

  // Twist-free gentle organic curve + per-vertex biological layering
  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const cOuter = new THREE.Color(0xd48382);  // coral-rose adventitia
  const cMedia = new THREE.Color(0x9e2a3b);  // crimson tunica media cut rim
  const cInner = new THREE.Color(0xe49698);  // moist salmon-pink endothelium
  const tmp = new THREE.Color();

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y0 = pos.getY(i);
    const z = pos.getZ(i);
    const wave = Math.sin(x * 0.35) * 0.22;
    pos.setY(i, y0 + wave);

    const r = Math.hypot(y0, z);
    if (r > 2.14) tmp.copy(cOuter);
    else if (r < 1.84) tmp.copy(cInner);
    else tmp.copy(cMedia);

    colors[i * 3] = tmp.r;
    colors[i * 3 + 1] = tmp.g;
    colors[i * 3 + 2] = tmp.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  let finalGeo = geo;
  if (withHole) {
    const nonIdx = geo.index ? geo.toNonIndexed() : geo;
    const pAttr = nonIdx.attributes.position;
    const cAttr = nonIdx.attributes.color;
    const keptPos = [];
    const keptCol = [];
    const wy = Math.sin(0.6 * 0.35) * 0.22;
    for (let i = 0; i < pAttr.count; i += 3) {
      const cx = (pAttr.getX(i) + pAttr.getX(i + 1) + pAttr.getX(i + 2)) / 3;
      const cy = (pAttr.getY(i) + pAttr.getY(i + 1) + pAttr.getY(i + 2)) / 3;
      const cz = (pAttr.getZ(i) + pAttr.getZ(i + 1) + pAttr.getZ(i + 2)) / 3;
      const inHole = (((cx - 0.6) / 0.72) ** 2 + ((cy - wy) / 0.44) ** 2) < 1 && cz < -1.45;
      if (!inHole) {
        for (let k = 0; k < 3; k++) {
          keptPos.push(pAttr.getX(i + k), pAttr.getY(i + k), pAttr.getZ(i + k));
          keptCol.push(cAttr.getX(i + k), cAttr.getY(i + k), cAttr.getZ(i + k));
        }
      }
    }
    finalGeo = new THREE.BufferGeometry();
    finalGeo.setAttribute('position', new THREE.Float32BufferAttribute(keptPos, 3));
    finalGeo.setAttribute('color', new THREE.Float32BufferAttribute(keptCol, 3));
  }
  finalGeo.computeVertexNormals();

  const mat = new THREE.MeshPhysicalMaterial({
    vertexColors: true,
    bumpMap: getOrganicBumpTexture('vessel'),
    bumpScale: 0.04,
    roughness: 0.32,
    clearcoat: 0.55,
    side: THREE.DoubleSide,
  });
  return new THREE.Mesh(finalGeo, mat);
}

export function createBloodClottingSim() {
  const group = new THREE.Group();

  // 1. Solid Thick-Walled Curved Blood Vessel (intact vs through-wall breached)
  const vesselIntact = createThickCutawayVessel(false);
  const vesselBreached = createThickCutawayVessel(true);
  vesselBreached.visible = false;
  tagInfo(vesselIntact, 'Blood Vessel Wall', 'Three-layered artery: outer adventitia, crimson tunica media smooth muscle, and inner endothelium.', '#d48382');
  tagInfo(vesselBreached, 'Blood Vessel Wall', 'Three-layered artery: outer adventitia, crimson tunica media smooth muscle, and inner endothelium.', '#d48382');
  group.add(vesselIntact, vesselBreached);

  // 3D through-wall torn crimson rim visible from both inside (+Z) and outside (-Z)
  const woundRim = new THREE.Mesh(
    new THREE.CylinderGeometry(0.68, 0.68, 0.48, 28, 1, true),
    new THREE.MeshStandardMaterial({ color: 0x6b0f1a, roughness: 0.65, side: THREE.DoubleSide })
  );
  woundRim.rotation.x = Math.PI / 2;
  woundRim.scale.set(1.06, 1, 0.64);
  woundRim.position.set(0.6, Math.sin(0.6 * 0.35) * 0.22, -2.0);
  woundRim.visible = false;
  tagInfo(woundRim, 'Endothelial Breach', 'Through-wall arterial tear exposing subendothelial collagen to platelets.', '#9e2a3b');
  group.add(woundRim);

  // 2. 75 Instanced Biconcave RBCs flowing inside curved lumen
  const rbcCount = 75;
  const rbcProto = createBiconcaveRBC(0xc81e2e);
  rbcProto.material.transparent = true;
  rbcProto.material.opacity = 0.42;
  rbcProto.material.depthWrite = false;
  const rbcInst = new THREE.InstancedMesh(rbcProto.geometry, rbcProto.material, rbcCount);
  tagInfo(rbcInst, 'Red Blood Cell (7.5 µm)', 'Anucleate biconcave erythrocyte packed with Hemoglobin for O₂/CO₂ transport.', '#c81e2e');
  group.add(rbcInst);

  const rbcData = Array.from({ length: rbcCount }, (_, i) => ({
    x: -5.0 + (i / rbcCount) * 10.0,
    y: (Math.sin(i * 2.3) * 0.85),
    z: (Math.cos(i * 1.7) * 0.85),
    speed: 1.4 + (i % 5) * 0.28,
    rx: i * 0.7,
    ry: i * 1.1,
    leaking: i % 6 === 0,
  }));

  // 3. 45 Golden Platelets
  const platCount = 45;
  const platGeo = new THREE.OctahedronGeometry(0.15, 1);
  const platMat = new THREE.MeshPhysicalMaterial({
    color: 0xe7c552,
    roughness: 0.28,
    clearcoat: 0.5,
    emissive: 0x854d0e,
    emissiveIntensity: 0.22,
  });
  const platInst = new THREE.InstancedMesh(platGeo, platMat, platCount);
  tagInfo(platInst, 'Platelets (2.5 µm)', 'Turn spiky upon activation, adhering to exposed collagen to form the primary haemostatic plug.', '#e7c552');
  group.add(platInst);

  const platData = Array.from({ length: platCount }, (_, i) => ({
    x: -4.8 + (i / platCount) * 9.6,
    y: Math.cos(i * 3.1) * 0.95,
    z: Math.sin(i * 2.1) * 0.8,
    plugPos: new THREE.Vector3(
      0.6 + (Math.random() - 0.5) * 1.05,
      Math.sin(0.6 * 0.35) * 0.22 + (Math.random() - 0.5) * 0.65,
      -1.52 + (Math.random() - 0.5) * 0.38
    ),
  }));

  // 4. 55 Curved Fibrin Strands
  const fibrinGroup = new THREE.Group();
  const fibrinMat = new THREE.MeshPhysicalMaterial({
    color: 0xfff1bd,
    roughness: 0.35,
    emissive: 0xfef08a,
    emissiveIntensity: 0.25,
  });
  const fibrinStrands = [];
  const wy = Math.sin(0.6 * 0.35) * 0.22;
  for (let i = 0; i < 55; i++) {
    const p1 = new THREE.Vector3(0.6 + (Math.random() - 0.5) * 1.4, wy + (Math.random() - 0.5) * 0.85, -1.56 + Math.random() * 0.25);
    const p2 = new THREE.Vector3(0.6 + (Math.random() - 0.5) * 1.4, wy + (Math.random() - 0.5) * 0.85, -1.56 + Math.random() * 0.25);
    const mid = p1.clone().add(p2).multiplyScalar(0.5);
    mid.z += 0.24;
    const curve = new THREE.QuadraticBezierCurve3(p1, mid, p2);
    const strand = new THREE.Mesh(new THREE.TubeGeometry(curve, 12, 0.022, 6, false), fibrinMat);
    strand.visible = false;
    fibrinGroup.add(strand);
    fibrinStrands.push(strand);
  }
  tagInfo(fibrinGroup, 'Fibrin Mesh', 'Insoluble fibrin polymer cleaved from fibrinogen by thrombin to stabilize the clot.', '#fff1bd');
  group.add(fibrinGroup);

  const dummy = new THREE.Object3D();
  const defaultState = { scenario: 'normal', time: 0, running: false };

  function getTelemetry(state) {
    const t = state.time;
    const maxPlat = state.scenario === 'low_platelets' ? 12 : 42;
    const maxFibrin = state.scenario === 'no_factor' ? 0 : state.scenario === 'heparin' ? 18 : 54;
    const plugCount = t < 80 ? 0 : Math.min(maxPlat, Math.floor(((t - 80) / 340) * maxPlat));
    const fibCount = t < 350 ? 0 : Math.min(maxFibrin, Math.floor(((t - 350) / 500) * maxFibrin));
    const lost = t < 30 ? 0 : Math.min(48, Math.floor((t / 400) * (state.scenario === 'low_platelets' ? 28 : 12)));
    return [
      { val: lost, lbl: 'red cells lost' },
      { val: plugCount, lbl: 'platelets in plug' },
      { val: fibCount, lbl: 'fibrin threads' },
      { val: '7.5 µm', lbl: 'red cell' },
      { val: '2.5 µm', lbl: 'platelet' },
    ];
  }

  function applyState(state) {
    const breached = state.time > 20;
    vesselIntact.visible = !breached;
    vesselBreached.visible = breached;
    woundRim.visible = breached;
    const maxFib = state.scenario === 'no_factor' ? 0 : state.scenario === 'heparin' ? 18 : 55;
    const activeFib = state.time < 350 ? 0 : Math.min(maxFib, Math.floor(((state.time - 350) / 500) * maxFib));
    fibrinStrands.forEach((s, i) => { s.visible = i < activeFib; });
  }

  function update(dt, elapsed, state) {
    if (state.running && state.time < 1000) {
      const rate = state.scenario === 'heparin' ? 35 : 65;
      state.time = Math.min(1000, state.time + dt * rate);
      applyState(state);
    }

    rbcData.forEach((r, i) => {
      r.x += dt * r.speed;
      if (r.x > 5.1) r.x = -5.1;
      r.rx += dt * 1.1;
      r.ry += dt * 0.8;
      const y = r.y + Math.sin(r.x * 0.35) * 0.22;
      let z = r.z;
      if (r.leaking && state.time > 40 && state.time < 750 && r.x > 0 && r.x < 1.2) {
        z = -1.75 - r.x * 0.7;
      }
      dummy.position.set(r.x, y, z);
      dummy.rotation.set(r.rx, r.ry, 0);
      dummy.scale.setScalar(0.52);
      dummy.updateMatrix();
      rbcInst.setMatrixAt(i, dummy.matrix);
    });
    rbcInst.instanceMatrix.needsUpdate = true;

    const maxPlat = state.scenario === 'low_platelets' ? 12 : 42;
    const activePlug = state.time < 80 ? 0 : Math.min(maxPlat, Math.floor(((state.time - 80) / 340) * maxPlat));
    platData.forEach((p, i) => {
      if (i < activePlug) {
        dummy.position.copy(p.plugPos);
        dummy.scale.set(1.2, 0.7, 1.2);
      } else {
        p.x += dt * 1.7;
        if (p.x > 5.0) p.x = -5.0;
        dummy.position.set(p.x, p.y + Math.sin(p.x * 0.35) * 0.22, p.z);
        dummy.scale.set(1.0, 0.35, 1.0);
      }
      dummy.rotation.set(elapsed + i, elapsed * 0.7, 0);
      dummy.updateMatrix();
      platInst.setMatrixAt(i, dummy.matrix);
    });
    platInst.instanceMatrix.needsUpdate = true;
  }

  return {
    group,
    contextPill: 'INSIDE A SMALL BLOOD VESSEL',
    defaultState,
    scenarios: [
      { id: 'normal', label: 'Normal blood' },
      { id: 'low_platelets', label: 'Low platelets' },
      { id: 'no_factor', label: 'No clotting factor' },
      { id: 'heparin', label: 'Blood thinner (Heparin)' },
    ],
    primaryAction: {
      labelIdle: 'Cut the vessel',
      labelRunning: 'Pause',
      onTrigger: (state) => {
        if (state.time >= 1000) state.time = 0;
        state.running = !state.running;
      },
    },
    legend: [
      { color: '#c81e2e', label: 'Red blood cells' },
      { color: '#e7c552', label: 'Platelets' },
      { color: '#fff1bd', label: 'Fibrin threads' },
      { color: '#d48382', label: 'Vessel wall' },
    ],
    guidedTour: [
      { time: 0, title: '1/5 Healthy Vessel', body: 'Biconcave RBCs (7.5 µm) and smooth discoid platelets (2.5 µm) flow along the intact endothelium.' },
      { time: 90, title: '2/5 Vessel Injury', body: 'Endothelial damage exposes subendothelial collagen; RBCs begin escaping.' },
      { time: 260, title: '3/5 Primary Haemostasis', body: 'Platelets activate, turn spiky, adhere to the torn rim, and form a plug.' },
      { time: 620, title: '4/5 Secondary Haemostasis', body: 'Thrombin cleaves fibrinogen into insoluble fibrin strands weaving a stabilizing mesh.' },
      { time: 920, title: '5/5 Clot Sealed', body: 'The fibrin net traps RBCs and seals the breach while blood flows past.' },
    ],
    cameraPresets: [{ position: [0.6, 2.2, 6.2], target: [0.6, 0.0, -1.0] }],
    getTelemetry,
    applyState,
    update,
  };
}
