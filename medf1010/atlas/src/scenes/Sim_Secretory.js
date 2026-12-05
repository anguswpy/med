import * as THREE from 'three';
import { createGlowSprite, tagInfo } from '../engine/GeometryHelpers.js';

export function createSecretorySim() {
  const group = new THREE.Group();

  // 1. Rough ER: 3 stacked flattened cisternae + 24 golden ribosomes + budding COPII vesicle
  const erGroup = new THREE.Group();
  erGroup.position.set(-2.7, 0, 0);
  const erMat = new THREE.MeshPhysicalMaterial({ color: 0x4f46e5, roughness: 0.28, clearcoat: 0.45 });
  const riboMat = new THREE.MeshPhysicalMaterial({ color: 0xfbbf24, roughness: 0.2, emissive: 0xd97706, emissiveIntensity: 0.35 });
  const riboGeo = new THREE.SphereGeometry(0.055, 10, 10);

  for (let i = 0; i < 3; i++) {
    const sheet = new THREE.Mesh(new THREE.BoxGeometry(0.24, 1.85 - i * 0.18, 1.45 - i * 0.14), erMat);
    sheet.position.set((i - 1) * 0.36, 0, 0);
    erGroup.add(sheet);

    // Stud ribosomes along the outer faces
    for (let r = 0; r < 8; r++) {
      const ribo = new THREE.Mesh(riboGeo, riboMat);
      ribo.position.set(
        (i - 1) * 0.36 + (r % 2 === 0 ? 0.14 : -0.14),
        -0.65 + (r / 7) * 1.3,
        ((r * 0.37) % 1 - 0.5) * 1.0
      );
      erGroup.add(ribo);
    }
  }
  const copII = new THREE.Mesh(
    new THREE.SphereGeometry(0.16, 14, 12),
    new THREE.MeshPhysicalMaterial({ color: 0x818cf8, roughness: 0.25, emissive: 0x4f46e5, emissiveIntensity: 0.3 })
  );
  copII.position.set(0.58, 0.12, 0.15);
  erGroup.add(copII);
  tagInfo(erGroup, 'Rough ER & Ribosomes', 'Ribosome-studded cisternae synthesize preproinsulin and lysosomal hydrolases; COPII buds toward Golgi.', '#4f46e5');
  group.add(erGroup);

  // 2. Golgi Apparatus: 5 curved cisternae (cis -> medial -> trans) + budding edge vesicles
  const golgi = new THREE.Group();
  golgi.position.set(-0.2, 0, 0);
  const golgiMat = new THREE.MeshPhysicalMaterial({ color: 0x14b8a6, roughness: 0.24, clearcoat: 0.55 });
  for (let i = 0; i < 5; i++) {
    const c = new THREE.Mesh(
      new THREE.TorusGeometry(0.42 + i * 0.095, 0.055, 12, 28, Math.PI),
      golgiMat
    );
    c.position.x = (i - 2) * 0.13;
    c.rotation.z = -Math.PI / 2;
    golgi.add(c);

    // Edge budding vesicles
    const bud = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 10), golgiMat);
    bud.position.set(c.position.x, (i % 2 === 0 ? 1 : -1) * (0.48 + i * 0.095), 0);
    golgi.add(bud);
  }
  tagInfo(golgi, 'Golgi Apparatus (M6P Tagging)', '5 cisternae (cis → trans) add Mannose-6-Phosphate (M6P) to target hydrolases to Lysosomes.', '#14b8a6');
  group.add(golgi);

  // 3. Plasma Membrane: Double-layered phospholipid bilayer wall + SNARE docking ring
  const pmGroup = new THREE.Group();
  pmGroup.position.set(2.85, 0, 0);
  const coreMat = new THREE.MeshPhysicalMaterial({ color: 0x0284c7, roughness: 0.35, transparent: true, opacity: 0.32 });
  const core = new THREE.Mesh(new THREE.BoxGeometry(0.18, 3.3, 2.1), coreMat);
  pmGroup.add(core);

  const headGeo = new THREE.SphereGeometry(0.07, 10, 10);
  const headMat = new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, roughness: 0.2, clearcoat: 0.6 });
  for (let row = -6; row <= 6; row++) {
    for (let col = -3; col <= 3; col++) {
      for (const side of [-0.11, 0.11]) {
        const head = new THREE.Mesh(headGeo, headMat);
        head.position.set(side, row * 0.25, col * 0.28);
        pmGroup.add(head);
      }
    }
  }
  const snareRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.28, 0.04, 10, 24),
    new THREE.MeshPhysicalMaterial({ color: 0xfbbf24, emissive: 0xd97706, emissiveIntensity: 0.4 })
  );
  snareRing.rotation.y = Math.PI / 2;
  snareRing.position.set(-0.14, 0, 0);
  pmGroup.add(snareRing);
  tagInfo(pmGroup, 'Plasma Membrane & SNARE Ring', 'Phospholipid bilayer where secretory vesicles dock via SNAREs for regulated exocytosis.', '#38bdf8');
  group.add(pmGroup);

  // 4. Lysosome: Translucent crimson sphere + acid hydrolases + V-ATPase studs + I-Cell inclusion bodies
  const lysoGroup = new THREE.Group();
  lysoGroup.position.set(0.45, -1.65, 0);
  const lysoShell = new THREE.Mesh(
    new THREE.SphereGeometry(0.55, 22, 18),
    new THREE.MeshPhysicalMaterial({ color: 0xf43f5e, roughness: 0.2, transparent: true, opacity: 0.48, clearcoat: 0.6 })
  );
  lysoGroup.add(lysoShell);

  const hydrolaseMat = new THREE.MeshPhysicalMaterial({ color: 0x34d399, emissive: 0x10b981, emissiveIntensity: 0.55 });
  const hydrolases = [];
  for (let i = 0; i < 6; i++) {
    const h = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 10), hydrolaseMat);
    const a = (i / 6) * Math.PI * 2;
    h.position.set(Math.cos(a) * 0.22, Math.sin(a) * 0.18, (i % 2 === 0 ? 1 : -1) * 0.15);
    lysoGroup.add(h);
    hydrolases.push(h);
  }

  // V-ATPase proton pump studs on rim
  const vatpMat = new THREE.MeshPhysicalMaterial({ color: 0xfbbf24, roughness: 0.25 });
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 0.4;
    const stud = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.14, 8), vatpMat);
    stud.position.set(Math.cos(a) * 0.54, Math.sin(a) * 0.54, 0);
    stud.rotation.z = a - Math.PI / 2;
    lysoGroup.add(stud);
  }

  // Inclusion bodies (visible in I-Cell Disease when hydrolases are missing)
  const inclusionMat = new THREE.MeshPhysicalMaterial({ color: 0x1e293b, roughness: 0.7 });
  const inclusions = [];
  for (let i = 0; i < 5; i++) {
    const inc = new THREE.Mesh(new THREE.DodecahedronGeometry(0.11, 0), inclusionMat);
    inc.position.set((i - 2) * 0.12, ((i % 2) - 0.5) * 0.2, (i % 3 - 1) * 0.12);
    inc.visible = false;
    lysoGroup.add(inc);
    inclusions.push(inc);
  }
  tagInfo(lysoGroup, 'Lysosome & V-ATPase', 'Acidic organelle (pH ~4.8) receiving M6P-tagged hydrolases; accumulates inclusion bodies in I-Cell Disease.', '#f43f5e');
  group.add(lysoGroup);

  // 5. 3 Staggered Transport Vesicles along CatmullRomCurve3 tracks + Insulin granules
  const m6pCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-2.05, 0.1, 0),
    new THREE.Vector3(-1.1, 0.18, 0.1),
    new THREE.Vector3(-0.2, 0.05, 0),
    new THREE.Vector3(0.2, -0.75, 0),
    new THREE.Vector3(0.45, -1.6, 0),
  ]);
  const exoCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-2.05, 0.1, 0),
    new THREE.Vector3(-1.1, 0.22, 0.1),
    new THREE.Vector3(-0.2, 0.15, 0),
    new THREE.Vector3(1.3, 0.25, 0),
    new THREE.Vector3(2.68, 0, 0),
  ]);

  const vesicles = [];
  for (let i = 0; i < 3; i++) {
    const vGroup = new THREE.Group();
    const vMesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.22, 16, 14),
      new THREE.MeshPhysicalMaterial({ color: 0x34d399, emissive: 0x10b981, emissiveIntensity: 0.4 })
    );
    const m6pTag = new THREE.Mesh(
      new THREE.SphereGeometry(0.075, 10, 10),
      new THREE.MeshPhysicalMaterial({ color: 0x10b981, emissive: 0x34d399, emissiveIntensity: 0.9 })
    );
    m6pTag.position.set(0, 0.23, 0);
    vGroup.add(vMesh, m6pTag, createGlowSprite('#34d399', 0.7));
    tagInfo(vGroup, 'Transport Vesicle', 'Carries cargo from rER → Golgi → Lysosome (M6P) or Plasma Membrane (exocytosis).', '#34d399');
    group.add(vGroup);
    vesicles.push({ vGroup, vMesh, m6pTag, offset: i / 3 });
  }

  // Released insulin granules outside PM
  const insulinGranules = [];
  const insMat = new THREE.MeshPhysicalMaterial({ color: 0xfbbf24, emissive: 0xf59e0b, emissiveIntensity: 0.7 });
  for (let i = 0; i < 5; i++) {
    const ig = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 10), insMat);
    ig.visible = false;
    group.add(ig);
    insulinGranules.push(ig);
  }

  const defaultState = { scenario: 'm6p', time: 0, running: true };

  function applyState(state) {
    const isIcell = state.scenario === 'icell';
    const isM6p = state.scenario === 'm6p';
    hydrolases.forEach((h) => { h.visible = !isIcell; });
    inclusions.forEach((inc) => { inc.visible = isIcell; });
    vesicles.forEach(({ m6pTag }) => { m6pTag.visible = isM6p; });
    insulinGranules.forEach((ig) => { ig.visible = state.scenario === 'insulin'; });
  }

  function update(dt, elapsed, state) {
    if (state.running) state.time = (state.time + dt * 95) % 1000;
    const baseK = state.time / 1000;
    const curve = state.scenario === 'm6p' ? m6pCurve : exoCurve;
    const hex = state.scenario === 'm6p' ? 0x34d399 : state.scenario === 'icell' ? 0xf43f5e : 0xfbbf24;

    vesicles.forEach(({ vGroup, vMesh, offset }) => {
      const k = (baseK + offset) % 1;
      vMesh.material.color.setHex(hex);
      vMesh.material.emissive.setHex(hex);
      vGroup.position.copy(curve.getPointAt(k));
    });

    if (state.scenario === 'insulin') {
      insulinGranules.forEach((ig, i) => {
        const k = (baseK + i * 0.2) % 1;
        ig.position.set(3.05 + k * 1.1, Math.sin(i * 1.4 + elapsed * 2) * 0.45, Math.cos(i * 1.1) * 0.35);
      });
    }
  }

  return {
    group,
    contextPill: 'VESICULAR SECRETORY PATHWAY & M6P SORTING',
    defaultState,
    scenarios: [
      { id: 'm6p', label: 'Normal M6P Sorting' },
      { id: 'icell', label: 'I-Cell Disease (No M6P)' },
      { id: 'insulin', label: 'Regulated Insulin Exocytosis' },
    ],
    primaryAction: { labelIdle: 'Trace Vesicle', labelRunning: 'Pause', onTrigger: (s) => { s.running = !s.running; } },
    legend: [
      { color: '#4f46e5', label: 'Rough ER' },
      { color: '#14b8a6', label: 'Golgi' },
      { color: '#f43f5e', label: 'Lysosome' },
      { color: '#34d399', label: 'M6P Vesicle' },
    ],
    guidedTour: [
      { scenario: 'm6p', time: 120, camera: { position: [-2.2, 1.0, 4.8], target: [-2.5, 0, 0] }, focus: [-2.5, 0, 0], title: '1/3 rER → Golgi', body: 'Proteins synthesized on rER ribosomes travel in COPII vesicles to cis-Golgi.' },
      { scenario: 'm6p', time: 550, camera: { position: [0.2, 0.8, 4.6], target: [-0.2, -0.3, 0] }, focus: [-0.2, 0, 0], title: '2/3 M6P Tagging', body: 'Normal hydrolases get M6P tags in the Golgi and route to Lysosomes.' },
      { scenario: 'icell', time: 850, camera: { position: [1.6, 0.6, 5.2], target: [1.5, -0.6, 0] }, focus: [0.45, -1.65, 0], title: '3/3 I-Cell Disease', body: 'Missing M6P tag causes lysosomal enzymes to be secreted, leaving inclusion bodies.' },
    ],
    cameraPresets: [{ position: [0, 1.2, 7.2], target: [0, -0.2, 0] }],
    getTelemetry: (s) => [{ val: s.scenario === 'm6p' ? 'Lysosome' : 'Secreted', lbl: 'Destination' }],
    applyState,
    update,
  };
}
