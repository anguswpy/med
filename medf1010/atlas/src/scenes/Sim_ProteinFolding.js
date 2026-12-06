import * as THREE from 'three';
import { createAlphaHelix, createAtom, createBond, createDashedBond, createGlowSprite, tagInfo } from '../engine/GeometryHelpers.js';

export function createProteinFoldingSim() {
  const group = new THREE.Group();
  const s1 = new THREE.Group();
  const s2 = new THREE.Group();
  const s3 = new THREE.Group();
  group.add(s1, s2, s3);

  // 1°: True Tetrahedral Chiral L-Amino Acid
  const ca = createAtom('C', 0.34, 0.25);
  const nh3Pos = new THREE.Vector3(-1.15, 0.35, 0.55);
  const cooPos = new THREE.Vector3(1.15, 0.35, -0.45);
  const hPos = new THREE.Vector3(0, 1.25, 0.35);
  const rPos = new THREE.Vector3(0, -1.25, 0.35);

  const nh3 = createAtom('N', 0.28, 0.22);
  nh3.position.copy(nh3Pos);
  for (const offset of [[-0.36, 0.25, 0.15], [-0.25, -0.32, 0.22], [-0.22, 0.12, -0.35]]) {
    const hAtom = createAtom('H', 0.14, 0.12);
    hAtom.position.set(nh3Pos.x + offset[0], nh3Pos.y + offset[1], nh3Pos.z + offset[2]);
    s1.add(hAtom, createBond(nh3Pos, hAtom.position, 0.04));
  }

  const coo = createAtom('C', 0.26, 0.2);
  coo.position.copy(cooPos);
  const o1 = createAtom('O', 0.22, 0.25); o1.position.set(cooPos.x + 0.42, cooPos.y + 0.32, cooPos.z - 0.1);
  const o2 = createAtom('O', 0.22, 0.25); o2.position.set(cooPos.x + 0.35, cooPos.y - 0.35, cooPos.z + 0.15);
  s1.add(o1, o2, createBond(cooPos, o1.position, 0.045), createBond(cooPos, o2.position, 0.045));

  const h = createAtom('H', 0.19, 0.12);
  h.position.copy(hPos);

  const rGroup = createAtom('S', 0.38, 0.35);
  rGroup.position.copy(rPos);
  rGroup.add(createGlowSprite('#fbbf24', 1.0));

  // Subtle translucent tetrahedral wireframe
  const tetGeo = new THREE.BufferGeometry().setFromPoints([
    nh3Pos, cooPos, hPos, nh3Pos, rPos, cooPos, hPos, rPos,
  ]);
  const tetWire = new THREE.LineSegments(
    tetGeo,
    new THREE.LineBasicMaterial({ color: 0x64748b, transparent: true, opacity: 0.32 })
  );

  tagInfo(ca, 'α-Carbon (Chiral Center)', 'All human proteins use the L-configuration around the tetrahedral α-carbon (except Glycine).', '#94a3b8');
  tagInfo(nh3, 'Amino Group (-NH₃⁺)', 'Protonated basic group at physiological pH 7.4.', '#3b82f6');
  tagInfo(coo, 'Carboxyl Group (-COO⁻)', 'Deprotonated acidic group with resonance-stabilized oxygens at pH 7.4.', '#ef4444');
  tagInfo(rGroup, 'Variable R-Group (Side Chain)', 'Determines polarity, charge, and hydrophobic core packing.', '#fbbf24');
  s1.add(
    ca, nh3, coo, h, rGroup, tetWire,
    createBond(ca.position, nh3Pos),
    createBond(ca.position, cooPos),
    createBond(ca.position, hPos),
    createBond(ca.position, rPos)
  );

  // 2°: α-Helix & Pleated Antiparallel β-Sheet
  const helix = createAlphaHelix(4, 0.52, 3.3, 0x38bdf8);
  helix.position.x = -1.35;
  tagInfo(helix, 'α-Helix (2° Structure)', 'Right-handed spiral stabilized by intrachain H-bonds every 4th residue.', '#38bdf8');
  s2.add(helix);

  const sheetMat = new THREE.MeshPhysicalMaterial({ color: 0x2dd4bf, roughness: 0.25, clearcoat: 0.55 });
  for (let i = 0; i < 3; i++) {
    const x = 0.55 + i * 0.72;
    const dir = i % 2 === 0 ? 1 : -1; // Antiparallel polarity
    const pts = [];
    for (let k = 0; k <= 6; k++) {
      const y = -1.2 + (k / 6) * 2.4;
      const z = (k % 2 === 0 ? 0.14 : -0.14);
      pts.push(new THREE.Vector3(x, y, z));
    }
    const strand = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 32, 0.11, 10, false), sheetMat);
    const arrow = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.36, 12), sheetMat);
    arrow.position.set(x, dir > 0 ? 1.38 : -1.38, 0.14);
    if (dir < 0) arrow.rotation.z = Math.PI;
    tagInfo(strand, 'β-Pleated Sheet (Antiparallel)', 'Pleated polypeptide strands with alternating N→C polarity stabilized by inter-strand H-bonds.', '#2dd4bf');
    s2.add(strand, arrow);

    if (i < 2) {
      for (const hy of [-0.75, 0, 0.75]) {
        s2.add(createDashedBond(new THREE.Vector3(x + 0.12, hy, 0), new THREE.Vector3(x + 0.6, hy, 0), 0x38bdf8));
      }
    }
  }

  // 3°: Globular Tertiary Fold + Hydrophobic Core + Polar Exterior + Salt Bridge + Disulfide Bridge
  const foldPts = [
    new THREE.Vector3(-1.35, -0.7, 0.4),
    new THREE.Vector3(-0.75, 1.05, -0.65),
    new THREE.Vector3(0.6, 1.15, 0.8),
    new THREE.Vector3(1.25, -0.35, -0.5),
    new THREE.Vector3(0.2, -1.05, 0.65),
    new THREE.Vector3(-0.95, 0.25, -0.8),
  ];
  const foldCurve = new THREE.CatmullRomCurve3(foldPts, true);
  const foldMesh = new THREE.Mesh(
    new THREE.TubeGeometry(foldCurve, 110, 0.15, 16, true),
    new THREE.MeshPhysicalMaterial({ color: 0xa78bfa, roughness: 0.25, clearcoat: 0.6 })
  );
  tagInfo(foldMesh, '3° Tertiary Fold', '3D globular shape driven by hydrophobic collapse, ionic salt bridges, H-bonds & S–S bridges.', '#a78bfa');
  s3.add(foldMesh);

  // Hydrophobic core spheres (amber, buried inside)
  const coreMat = new THREE.MeshPhysicalMaterial({ color: 0xf59e0b, roughness: 0.3 });
  const coreSpheres = [];
  for (const pos of [[0, 0, 0], [0.22, -0.15, 0.18], [-0.2, 0.18, -0.15], [0.08, 0.22, 0.2]]) {
    const hydro = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 12), coreMat);
    hydro.position.set(...pos);
    hydro.userData.basePos = new THREE.Vector3(...pos);
    tagInfo(hydro, 'Hydrophobic Core', 'Nonpolar side chains (Val, Leu, Ile, Phe) cluster away from water.', '#f59e0b');
    s3.add(hydro);
    coreSpheres.push(hydro);
  }

  // Polar exterior spheres (cyan)
  const polarMat = new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, roughness: 0.25 });
  for (const pos of [[-1.35, -0.7, 0.45], [0.65, 1.2, 0.85], [1.3, -0.35, -0.55]]) {
    const pol = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 12), polarMat);
    pol.position.set(...pos);
    s3.add(pol);
  }

  // Ionic salt bridge (+ blue to - red)
  const posRes = createAtom('N', 0.17, 0.3); posRes.position.set(0.75, -0.65, 0.35);
  const negRes = createAtom('O', 0.17, 0.3); negRes.position.set(0.25, -0.95, 0.55);
  const saltBond = createDashedBond(posRes.position, negRes.position, 0xfbbf24);
  tagInfo(posRes, 'Ionic Salt Bridge', 'Electrostatic attraction between charged side chains (e.g. Lys⁺ ··· Asp⁻).', '#3b82f6');
  s3.add(posRes, negRes, saltBond);

  // Covalent Disulfide Bridge (S–S) anchored to backbone
  const dis1 = createAtom('S', 0.2, 0.4); dis1.position.set(-0.35, 0.82, 0.22);
  const dis2 = createAtom('S', 0.2, 0.4); dis2.position.set(0.32, 0.85, 0.28);
  const sBond = createBond(dis1.position, dis2.position, 0.06, 0xfacc15);
  tagInfo(dis1, 'Disulfide Bridge (S–S)', 'Strong covalent bond between two Cysteine residues stabilizing extracellular proteins.', '#eab308');
  s3.add(
    dis1, dis2, sBond,
    createBond(new THREE.Vector3(-0.75, 1.05, -0.35), dis1.position, 0.045, 0xa78bfa),
    createBond(new THREE.Vector3(0.6, 1.15, 0.55), dis2.position, 0.045, 0xa78bfa)
  );

  const defaultState = { scenario: '1', time: 0, running: true };

  function applyState(state) {
    s1.visible = state.scenario === '1';
    s2.visible = state.scenario === '2';
    s3.visible = state.scenario === '3' || state.scenario === 'denature';
  }

  function update(dt, _elapsed, state) {
    if (state.running) group.rotation.y += dt * 0.24;
    if (state.scenario === 'denature') {
      if (state.running && state.time < 1000) {
        state.time = Math.min(1000, state.time + dt * 110);
      }
      const temp = 20 + (state.time / 1000) * 75;
      const u = Math.max(0, Math.min(1, (temp - 42) / 40));
      foldMesh.scale.set(1 + u * 0.65, 1 - u * 0.25, 1 + u * 0.45);
      coreSpheres.forEach((c) => {
        c.position.copy(c.userData.basePos).multiplyScalar(1 + u * 2.4);
      });
      saltBond.visible = u <= 0.35;
    } else {
      foldMesh.scale.set(1, 1, 1);
      coreSpheres.forEach((c) => c.position.copy(c.userData.basePos));
      saltBond.visible = true;
    }
  }

  return {
    group,
    contextPill: '1°–3° AMINO ACID CHIRALITY & PROTEIN FOLDING',
    defaultState,
    scenarios: [
      { id: '1', label: '1° Chiral L-Amino Acid' },
      { id: '2', label: '2° α-Helix & β-Sheet' },
      { id: '3', label: '3° Tertiary & S–S Bridge' },
      { id: 'denature', label: 'Heat Denaturation (20–95°C)' },
    ],
    primaryAction: { labelIdle: 'Rotate', labelRunning: 'Pause', onTrigger: (s) => { s.running = !s.running; } },
    legend: [
      { color: '#fbbf24', label: 'R-Group / S–S' },
      { color: '#38bdf8', label: 'α-Helix' },
      { color: '#2dd4bf', label: 'β-Sheet' },
      { color: '#a78bfa', label: '3° Fold' },
    ],
    guidedTour: [
      { scenario: '1', camera: { position: [0, 0.8, 4.6], target: [0, 0, 0] }, focus: [0, 0, 0], title: '1/3 Chiral L-Amino Acid', body: 'Tetrahedral α-C bonded to -NH₃⁺, -COO⁻, -H, and variable R-group.' },
      { scenario: '2', camera: { position: [0.2, 0.8, 5.2], target: [0, 0, 0] }, focus: [0.9, 0, 0], title: '2/3 α-Helix & β-Sheet', body: 'Backbone C=O···H–N hydrogen bonds form α-helices and antiparallel β-sheets.' },
      { scenario: '3', camera: { position: [0, 1.0, 4.6], target: [0, 0.3, 0] }, focus: [0, 0.82, 0.25], title: '3/3 Tertiary Fold', body: 'Hydrophobic core collapse, salt bridges, and covalent S–S bridges lock 3D function.' },
    ],
    cameraPresets: [{ position: [0, 1.3, 6.2], target: [0, 0, 0] }],
    getTelemetry: (s) => {
      if (s.scenario === 'denature') {
        const temp = Math.round(20 + (s.time / 1000) * 75);
        const folded = Math.max(0, Math.round(100 * (1 - Math.max(0, Math.min(1, (temp - 42) / 40)))));
        return [
          { val: `${temp}°C`, lbl: 'Temp' },
          { val: `${folded}%`, lbl: 'Folded' },
          { val: '100%', lbl: 'Peptide Bonds' },
        ];
      }
      return [{ val: `${s.scenario}°`, lbl: 'Structure Level' }];
    },
    applyState,
    update,
  };
}
