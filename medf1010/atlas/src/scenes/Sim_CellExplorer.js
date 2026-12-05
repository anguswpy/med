import * as THREE from 'three';
import { tagInfo } from '../engine/GeometryHelpers.js';
import { getOrganicBumpTexture } from '../engine/ProceduralTextures.js';

export function createCellExplorerSim() {
  const group = new THREE.Group();
  const bump = getOrganicBumpTexture('cell');
  const dummy = new THREE.Object3D();

  // 1. Cutaway Plasma Membrane + Luminous Rim + Cytosolic Ribosomes
  const plasma = new THREE.Mesh(
    new THREE.SphereGeometry(2.85, 44, 30, 0, Math.PI * 1.38),
    new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8,
      roughness: 0.18,
      clearcoat: 0.8,
      transparent: true,
      opacity: 0.2,
      side: THREE.DoubleSide,
    })
  );
  plasma.rotation.y = -Math.PI * 0.19;
  tagInfo(plasma, 'Plasma Membrane', 'Selective amphipathic phospholipid bilayer separating cytosol from extracellular fluid.', '#38bdf8');
  group.add(plasma);

  const cytoCount = 70;
  const cytoInst = new THREE.InstancedMesh(
    new THREE.SphereGeometry(0.032, 8, 6),
    new THREE.MeshStandardMaterial({ color: 0x94a3b8, emissive: 0x38bdf8, emissiveIntensity: 0.25 }),
    cytoCount
  );
  for (let i = 0; i < cytoCount; i++) {
    const r = 1.25 + (i % 6) * 0.24;
    const phi = Math.acos(1 - (2 * (i + 0.5)) / cytoCount);
    const theta = Math.PI * (1 + Math.sqrt(5)) * i;
    dummy.position.set(Math.sin(phi) * Math.cos(theta), Math.cos(phi) * 0.7, Math.sin(phi) * Math.sin(theta)).multiplyScalar(r);
    dummy.updateMatrix();
    cytoInst.setMatrixAt(i, dummy.matrix);
  }
  cytoInst.instanceMatrix.needsUpdate = true;
  group.add(cytoInst);

  // 2. Cutaway Nucleus + 24 Nuclear Pore Rings + Chromatin + Nucleolus
  const nucleusGroup = new THREE.Group();
  const nucEnv = new THREE.Mesh(
    new THREE.SphereGeometry(0.92, 32, 24, 0, Math.PI * 1.45),
    new THREE.MeshPhysicalMaterial({
      color: 0x7c3aed,
      bumpMap: bump,
      bumpScale: 0.03,
      roughness: 0.28,
      clearcoat: 0.6,
      side: THREE.DoubleSide,
    })
  );
  nucEnv.rotation.y = -Math.PI * 0.22;
  const nucleolus = new THREE.Mesh(
    new THREE.SphereGeometry(0.32, 20, 16),
    new THREE.MeshPhysicalMaterial({ color: 0xe879f9, emissive: 0xa21caf, emissiveIntensity: 0.55, roughness: 0.2 })
  );
  const chromatin = new THREE.Mesh(
    new THREE.TorusKnotGeometry(0.42, 0.045, 72, 10, 2, 3),
    new THREE.MeshStandardMaterial({ color: 0xc4b5fd, roughness: 0.35 })
  );
  const poreInst = new THREE.InstancedMesh(
    new THREE.TorusGeometry(0.065, 0.018, 8, 14),
    new THREE.MeshStandardMaterial({ color: 0xddd6fe, emissive: 0x8b5cf6, emissiveIntensity: 0.4 }),
    24
  );
  for (let i = 0; i < 24; i++) {
    const phi = Math.acos(1 - (2 * (i + 0.5)) / 24);
    const theta = (Math.PI * (1 + Math.sqrt(5)) * i) % (Math.PI * 1.4);
    const dir = new THREE.Vector3(Math.sin(phi) * Math.sin(theta), Math.cos(phi), Math.sin(phi) * Math.cos(theta));
    dummy.position.copy(dir).multiplyScalar(0.93);
    dummy.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir);
    dummy.updateMatrix();
    poreInst.setMatrixAt(i, dummy.matrix);
  }
  poreInst.instanceMatrix.needsUpdate = true;
  nucleusGroup.add(nucEnv, nucleolus, chromatin, poreInst);
  tagInfo(nucleusGroup, 'Nucleus & Nuclear Pores', 'Double-membraned organelle housing DNA chromatin, nuclear pores, and rRNA-producing nucleolus.', '#7c3aed');
  group.add(nucleusGroup);

  // 3. Concentric Rough ER Sheets studded with Ribosomes + Smooth ER Tubules
  const erGroup = new THREE.Group();
  const erMat = new THREE.MeshPhysicalMaterial({ color: 0x4f46e5, roughness: 0.32, clearcoat: 0.45, side: THREE.DoubleSide });
  for (let i = 0; i < 4; i++) {
    const r = 1.12 + i * 0.16;
    const sheet = new THREE.Mesh(new THREE.TorusGeometry(r, 0.055, 10, 28, Math.PI * 0.85), erMat);
    sheet.position.set(-0.2, (i - 1.5) * 0.18, 0.1);
    sheet.rotation.set(Math.PI * 0.42, 0.2, Math.PI * 0.65);
    erGroup.add(sheet);
  }
  const riboInst = new THREE.InstancedMesh(
    new THREE.SphereGeometry(0.032, 8, 6),
    new THREE.MeshStandardMaterial({ color: 0xf1f5f9, emissive: 0x94a3b8, emissiveIntensity: 0.3 }),
    60
  );
  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * Math.PI * 0.85 + Math.PI * 0.65;
    const r = 1.14 + (i % 4) * 0.16;
    dummy.position.set(-0.2 + Math.cos(a) * r, ((i % 4) - 1.5) * 0.18, 0.1 + Math.sin(a) * r * 0.5);
    dummy.updateMatrix();
    riboInst.setMatrixAt(i, dummy.matrix);
  }
  riboInst.instanceMatrix.needsUpdate = true;
  erGroup.add(riboInst);
  erGroup.userData.base = new THREE.Vector3(0, 0, 0);
  tagInfo(erGroup, 'Rough ER & Ribosomes', 'Concentric cisternae studded with ribosomes for membrane and secretory protein synthesis.', '#4f46e5');
  group.add(erGroup);

  // 4. 5-Cisterna Golgi Apparatus + 6 Animated Budding Vesicles
  const golgiGroup = new THREE.Group();
  golgiGroup.position.set(-1.45, 0.65, 0.65);
  golgiGroup.userData.base = golgiGroup.position.clone();
  for (let i = 0; i < 5; i++) {
    const cist = new THREE.Mesh(
      new THREE.TorusGeometry(0.32 + i * 0.08, 0.048, 10, 24, Math.PI * 0.9),
      new THREE.MeshPhysicalMaterial({ color: i % 2 === 0 ? 0x14b8a6 : 0x2dd4bf, roughness: 0.25, clearcoat: 0.55 })
    );
    cist.position.y = (i - 2) * 0.1;
    cist.rotation.x = Math.PI * 0.45;
    golgiGroup.add(cist);
  }
  const vesicles = [];
  for (let i = 0; i < 5; i++) {
    const v = new THREE.Mesh(
      new THREE.SphereGeometry(0.075, 12, 10),
      new THREE.MeshPhysicalMaterial({ color: 0x5eead4, emissive: 0x14b8a6, emissiveIntensity: 0.45 })
    );
    golgiGroup.add(v);
    vesicles.push({ mesh: v, phase: i * 0.2 });
  }
  tagInfo(golgiGroup, 'Golgi Apparatus & Vesicles', '5-cisterna stack that modifies, sorts (M6P tag), and buds secretory vesicles.', '#14b8a6');
  group.add(golgiGroup);

  // 5. 4 Cutaway Mitochondria with Folded Inner Cristae
  const mitoConfigs = [
    { pos: [1.55, -0.45, 0.55], rot: [0.3, 0.4, 0.7] },
    { pos: [-1.35, -0.85, 0.5], rot: [-0.2, 0.5, -0.6] },
    { pos: [1.25, 0.95, -0.45], rot: [0.4, -0.3, 0.3] },
  ];
  const mitos = mitoConfigs.map((cfg) => {
    const mGroup = new THREE.Group();
    mGroup.position.set(...cfg.pos);
    mGroup.rotation.set(...cfg.rot);
    mGroup.userData.base = new THREE.Vector3(...cfg.pos);

    const outer = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.26, 0.62, 10, 18),
      new THREE.MeshPhysicalMaterial({ color: 0xf59e0b, roughness: 0.22, transparent: true, opacity: 0.48 })
    );
    const cristaePts = [];
    for (let k = 0; k <= 16; k++) {
      const y = -0.32 + (k / 16) * 0.64;
      const x = (k % 2 === 0 ? 1 : -1) * 0.13;
      cristaePts.push(new THREE.Vector3(x, y, 0));
    }
    const cristae = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(cristaePts), 40, 0.032, 8, false),
      new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xd97706, emissiveIntensity: 0.55 })
    );
    mGroup.add(outer, cristae);
    tagInfo(mGroup, 'Mitochondrion & Cristae', 'Double-membraned powerhouse; folded inner cristae host ETC and ATP Synthase.', '#f59e0b');
    group.add(mGroup);
    return mGroup;
  });

  // 6. Lysosomes & Orthogonal Centriole Pair
  const lysoGroup = new THREE.Group();
  lysoGroup.position.set(0.35, -1.35, 0.95);
  lysoGroup.userData.base = lysoGroup.position.clone();
  const lysoShell = new THREE.Mesh(
    new THREE.SphereGeometry(0.28, 18, 14),
    new THREE.MeshPhysicalMaterial({ color: 0xf43f5e, roughness: 0.22, transparent: true, opacity: 0.55 })
  );
  const lysoCore = new THREE.Mesh(
    new THREE.SphereGeometry(0.14, 12, 10),
    new THREE.MeshStandardMaterial({ color: 0xfda4af, emissive: 0xe11d48, emissiveIntensity: 0.5 })
  );
  lysoGroup.add(lysoShell, lysoCore);
  tagInfo(lysoGroup, 'Lysosome', 'Acidic organelle (pH ~4.8) containing hydrolytic enzymes tagged with Mannose-6-Phosphate.', '#f43f5e');
  group.add(lysoGroup);

  // 7. Smooth ER Branching Tubules + Centrosome (Centriole Pair) + Peroxisome
  const serGroup = new THREE.Group();
  const serMat = new THREE.MeshPhysicalMaterial({ color: 0x06b6d4, roughness: 0.3, clearcoat: 0.45 });
  for (let i = 0; i < 4; i++) {
    const tub = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.9, -0.2 + i * 0.2, 0.3),
        new THREE.Vector3(1.35, -0.05 + i * 0.15, 0.65),
        new THREE.Vector3(1.65, 0.15 + i * 0.1, 0.35),
      ]), 20, 0.055, 8, false),
      serMat
    );
    serGroup.add(tub);
  }
  tagInfo(serGroup, 'Smooth ER Tubules', 'Branching tubular network for lipid/steroid synthesis, Ca²⁺ storage, and detoxification.', '#06b6d4');
  group.add(serGroup);

  const centroGroup = new THREE.Group();
  centroGroup.position.set(-0.9, 1.15, 0.25);
  const cMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.35 });
  const barrel1 = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.42, 9, 1, true), cMat);
  const barrel2 = barrel1.clone();
  barrel2.rotation.z = Math.PI / 2;
  barrel2.position.set(0.22, -0.1, 0);
  centroGroup.add(barrel1, barrel2);
  tagInfo(centroGroup, 'Centrosome (Centriole Pair)', 'Orthogonal 9-triplet microtubule barrels organizing the mitotic spindle.', '#38bdf8');
  group.add(centroGroup);

  const perox = new THREE.Mesh(
    new THREE.SphereGeometry(0.24, 16, 12),
    new THREE.MeshPhysicalMaterial({ color: 0x84cc16, roughness: 0.25, transparent: true, opacity: 0.65 })
  );
  perox.position.set(0.8, 1.25, 0.6);
  tagInfo(perox, 'Peroxisome', 'Oxidizes very-long-chain fatty acids and breaks down H₂O₂ via catalase.', '#84cc16');
  group.add(perox);

  const defaultState = { scenario: 'cutaway', time: 0, running: true };

  function setGroupGhost(g, isGhost) {
    g.traverse((child) => {
      if (child.isMesh && child.material) {
        child.material.transparent = true;
        if (child.material.userData.baseOpacity === undefined) {
          child.material.userData.baseOpacity = child.material.opacity ?? 1.0;
        }
        child.material.opacity = isGhost ? 0.12 : child.material.userData.baseOpacity;
      }
    });
  }

  function applyState(state) {
    const exp = state.scenario === 'exploded' ? 1.48 : 1.0;
    mitos.forEach((m) => m.position.copy(m.userData.base).multiplyScalar(exp));
    golgiGroup.position.copy(golgiGroup.userData.base).multiplyScalar(exp);
    lysoGroup.position.copy(lysoGroup.userData.base).multiplyScalar(exp);
    erGroup.position.set(state.scenario === 'exploded' ? -0.45 : 0, 0, 0);

    const iso = state.scenario.startsWith('iso_') ? state.scenario : null;
    setGroupGhost(plasma, !!iso);
    setGroupGhost(nucleusGroup, iso && iso !== 'iso_nuc');
    setGroupGhost(erGroup, iso && iso !== 'iso_nuc');
    setGroupGhost(golgiGroup, iso && iso !== 'iso_golgi');
    setGroupGhost(lysoGroup, iso && iso !== 'iso_golgi');
    mitos.forEach((m) => setGroupGhost(m, iso && iso !== 'iso_mito'));
  }

  function update(dt, elapsed, state) {
    if (state.running) {
      state.time = (state.time + dt * 65) % 1000;
    }
    group.rotation.y += dt * 0.18;
    vesicles.forEach((v) => {
      const k = (elapsed * 0.45 + v.phase) % 1;
      v.mesh.position.set(-0.45 - k * 0.65, 0.25 + Math.sin(k * Math.PI) * 0.25, 0.35 + k * 0.4);
    });
  }

  return {
    group,
    contextPill: 'EUKARYOTIC ANIMAL CELL (3D CUTAWAY)',
    defaultState,
    scenarios: [
      { id: 'cutaway', label: 'Cutaway Overview' },
      { id: 'exploded', label: 'Exploded Organelles' },
      { id: 'iso_nuc', label: 'Isolate: Nucleus & rER' },
      { id: 'iso_mito', label: 'Isolate: Mitochondria' },
      { id: 'iso_golgi', label: 'Isolate: Golgi' },
    ],
    primaryAction: { labelIdle: 'Animate Cell', labelRunning: 'Pause', onTrigger: (s) => { s.running = !s.running; } },
    legend: [
      { color: '#7c3aed', label: 'Nucleus & Pores' },
      { color: '#4f46e5', label: 'Rough ER + Ribosomes' },
      { color: '#14b8a6', label: 'Golgi & Vesicles' },
      { color: '#f59e0b', label: 'Mitochondria (Cristae)' },
    ],
    guidedTour: [
      { time: 0, title: '1/4 Nucleus & Nuclear Pores', body: 'Double-membraned nucleus with nuclear pores, chromatin, and rRNA-producing nucleolus.', camera: { position: [0, 1.4, 5.2], target: [0, 0, 0] } },
      { time: 280, title: '2/4 Rough ER & Ribosomes', body: 'Ribosome-studded rER cisternae synthesize membrane and secretory proteins.', camera: { position: [-2.4, 1.5, 5.2], target: [-0.2, 0, 0] } },
      { time: 580, title: '3/4 Golgi Secretory Pathway', body: '5-cisterna Golgi modifies, sorts (M6P), and buds secretory vesicles.', camera: { position: [-3.2, 1.4, 4.5], target: [-1.3, 0.5, 0.5] } },
      { time: 840, title: '4/4 Mitochondria & Cristae', body: 'Folded inner cristae maximize surface area for ETC and ATP synthesis.', camera: { position: [3.2, 0.8, 4.6], target: [1.3, -0.3, 0.4] } },
    ],
    cameraPresets: [{ position: [0, 1.8, 7.2], target: [0, 0, 0] }],
    getTelemetry: (s) => [
      { val: s.scenario === 'exploded' ? 'Exploded' : 'Cutaway', lbl: 'View' },
      { val: '24', lbl: 'Nuclear Pores' },
      { val: '5', lbl: 'Golgi Cisternae' },
    ],
    applyState,
    update,
  };
}
