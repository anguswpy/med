import * as THREE from 'three';
import { createAtom, createBond, createDashedBond, createGlowSprite, tagInfo } from '../engine/GeometryHelpers.js';

export function createCarbohydratesSim() {
  const group = new THREE.Group();
  const ringGroup = new THREE.Group();
  const glycGroup = new THREE.Group();
  const cellGroup = new THREE.Group();
  group.add(ringGroup, glycGroup, cellGroup);

  // 1. α/β-D-Glucose Chair Ring with C2–C4 -OH groups and C6 -CH₂OH
  const pts = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    pts.push(new THREE.Vector3(Math.cos(a) * 1.15, i % 2 === 0 ? 0.16 : -0.16, Math.sin(a) * 1.15));
  }
  pts.forEach((p, i) => {
    const atom = createAtom(i === 5 ? 'O' : 'C', i === 5 ? 0.28 : 0.25, 0.2);
    atom.position.copy(p);
    tagInfo(atom, 'Pyranose Ring (C1–C5 & O5)', '6-membered chair ring of D-glucose formed by intramolecular hemiacetal cyclization.', '#94a3b8');
    ringGroup.add(atom, createBond(p, pts[(i + 1) % 6], 0.06));
  });

  // Equatorial -OH groups on C2, C3, C4
  for (const idx of [1, 2, 3]) {
    const p = pts[idx];
    const dir = p.clone().setY(0).normalize().multiplyScalar(0.62);
    const oh = createAtom('O', 0.2, 0.2);
    oh.position.set(p.x + dir.x, p.y + (idx % 2 === 0 ? 0.14 : -0.14), p.z + dir.z);
    tagInfo(oh, 'Equatorial -OH Group', 'C2–C4 hydroxyls sit in stable equatorial positions on the β/α-D-glucose chair.', '#ef4444');
    ringGroup.add(oh, createBond(p, oh.position, 0.045));
  }

  // Exocyclic C6 -CH₂OH on C5 (index 4)
  const c5 = pts[4];
  const c6 = createAtom('C', 0.22, 0.2);
  c6.position.set(c5.x + 0.35, c5.y + 0.58, c5.z - 0.2);
  const o6 = createAtom('O', 0.2, 0.25);
  o6.position.set(c6.x + 0.32, c6.y + 0.35, c6.z);
  tagInfo(c6, 'C6 -CH₂OH', 'Primary alcohol group; forms α-1,6 branch points in glycogen.', '#94a3b8');
  ringGroup.add(c6, o6, createBond(c5, c6.position, 0.05), createBond(c6.position, o6.position, 0.045));

  // Animated C1 Anomeric -OH + explicit covalent bond
  const c1OH = createAtom('O', 0.26, 0.55);
  c1OH.position.set(pts[0].x + 0.35, pts[0].y - 0.55, pts[0].z);
  c1OH.add(createGlowSprite('#fbbf24', 1.0));
  tagInfo(c1OH, 'C1 Anomeric -OH', 'Axial Down = α-D-Glucose; Equatorial Up = β-D-Glucose. Free C1-OH makes it a reducing sugar.', '#fbbf24');
  const c1Bond = createBond(pts[0], c1OH.position, 0.05, 0xfbbf24);
  ringGroup.add(c1OH, c1Bond);

  // 2. Branched Glycogen (Hexagonal glucose rings + red glycosidic O bridges + two α-1,6 branches)
  const hexGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.1, 6);
  const gMat = new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, roughness: 0.25, clearcoat: 0.5 });
  const bMat = new THREE.MeshPhysicalMaterial({ color: 0x2dd4bf, roughness: 0.25, clearcoat: 0.5 });
  const oBridgeMat = new THREE.MeshPhysicalMaterial({ color: 0xef4444, roughness: 0.25 });
  const mainPts = [];
  for (let i = 0; i < 9; i++) {
    const p = new THREE.Vector3((i - 4) * 0.65, Math.sin(i * 0.45) * 0.22, Math.cos(i * 0.45) * 0.22);
    const u = new THREE.Mesh(hexGeo, gMat);
    u.position.copy(p);
    glycGroup.add(u);
    if (i > 0) {
      glycGroup.add(createBond(mainPts[i - 1], p, 0.045, 0x94a3b8));
      const oBr = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 10), oBridgeMat);
      oBr.position.lerpVectors(mainPts[i - 1], p, 0.5);
      tagInfo(oBr, 'α-1,4 Glycosidic Bond', 'Covalent acetal linkage between C1 and C4 of adjacent α-D-glucose residues.', '#ef4444');
      glycGroup.add(oBr);
    }
    mainPts.push(p);
  }
  for (const [anchorIdx, yDir] of [[2, 1], [5, -1]]) {
    let prevB = mainPts[anchorIdx];
    for (let j = 1; j <= 4; j++) {
      const bp = new THREE.Vector3(mainPts[anchorIdx].x + j * 0.52, mainPts[anchorIdx].y + yDir * j * 0.44, 0.2);
      const bu = new THREE.Mesh(hexGeo, bMat);
      bu.position.copy(bp);
      if (j === 1) tagInfo(bu, 'α-1,6 Branch Point', 'Occurs every ~8–12 residues in glycogen, creating multiple non-reducing ends.', '#2dd4bf');
      glycGroup.add(bu, createBond(prevB, bp, 0.045, 0x2dd4bf));
      if (j === 4) bu.add(createGlowSprite('#2dd4bf', 0.65));
      prevB = bp;
    }
  }
  tagInfo(glycGroup, 'Glycogen (α-1,4 & α-1,6)', 'Branched animal glucose polymer allowing rapid mobilization from multiple non-reducing ends.', '#38bdf8');

  // 3. Linear Cellulose (3 parallel β-1,4 chains + alternating 180° rings + dense cyan inter-chain H-bonds)
  const cMat = new THREE.MeshPhysicalMaterial({ color: 0x34d399, roughness: 0.28, clearcoat: 0.45 });
  for (const rowY of [-0.95, 0, 0.95]) {
    let prev = null;
    for (let i = -3; i <= 3; i++) {
      const p = new THREE.Vector3(i * 0.72, rowY, 0);
      const u = new THREE.Mesh(hexGeo, cMat);
      u.position.copy(p);
      u.rotation.y = i % 2 === 0 ? 0 : Math.PI / 6;
      cellGroup.add(u);
      if (prev) cellGroup.add(createBond(prev, p, 0.045, 0x94a3b8));
      if (rowY < 0.9) {
        cellGroup.add(createDashedBond(new THREE.Vector3(p.x, rowY + 0.14, 0), new THREE.Vector3(p.x, rowY + 0.81, 0), 0x38bdf8));
      }
      prev = p;
    }
  }
  tagInfo(cellGroup, 'Cellulose (β-1,4 Sheets)', 'Linear β-1,4 chains cross-linked by inter-chain H-bonds; indigestible by human α-amylase.', '#34d399');

  const defaultState = { scenario: 'alpha', time: 0, running: true };
  let targetY = pts[0].y - 0.55;

  function applyState(state) {
    ringGroup.visible = state.scenario === 'alpha' || state.scenario === 'beta';
    glycGroup.visible = state.scenario === 'glycogen';
    cellGroup.visible = state.scenario === 'cellulose';
    targetY = state.scenario === 'alpha' ? pts[0].y - 0.55 : pts[0].y + 0.55;
  }

  function update(dt, _elapsed, state) {
    if (state.running) group.rotation.y += dt * 0.25;
    c1OH.position.y += (targetY - c1OH.position.y) * Math.min(1, dt * 8);
    // Keep c1Bond aligned between C1 and c1OH
    const dir = new THREE.Vector3().subVectors(c1OH.position, pts[0]);
    const len = dir.length();
    c1Bond.position.copy(pts[0]).addScaledVector(dir, 0.5);
    c1Bond.scale.set(1, len, 1);
    c1Bond.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  }

  return {
    group,
    contextPill: 'D-GLUCOSE ANOMERS & POLYSACCHARIDES',
    defaultState,
    scenarios: [
      { id: 'alpha', label: 'α-D-Glucose (C1 Down)' },
      { id: 'beta', label: 'β-D-Glucose (C1 Up)' },
      { id: 'glycogen', label: 'Glycogen (α-1,4/1,6)' },
      { id: 'cellulose', label: 'Cellulose (β-1,4)' },
    ],
    primaryAction: { labelIdle: 'Rotate', labelRunning: 'Pause', onTrigger: (s) => { s.running = !s.running; } },
    legend: [
      { color: '#fbbf24', label: 'C1 Anomeric -OH' },
      { color: '#38bdf8', label: 'Glycogen α-1,4 / H-bond' },
      { color: '#34d399', label: 'Cellulose β-1,4' },
    ],
    guidedTour: [
      { scenario: 'alpha', camera: { position: [1.4, 1.0, 4.2], target: [0.5, 0, 0] }, focus: [1.5, -0.4, 0], title: '1/3 α vs β Anomers', body: 'Orientation of the C1 anomeric -OH distinguishes α- from β-D-glucose.' },
      { scenario: 'glycogen', camera: { position: [0.4, 1.4, 5.8], target: [0, 0.3, 0] }, focus: [-0.6, 0.8, 0.2], title: '2/3 Branched Glycogen', body: 'α-1,4 chains with α-1,6 branches allow rapid glucose mobilization.' },
      { scenario: 'cellulose', camera: { position: [0, 1.2, 5.6], target: [0, 0, 0] }, focus: [0, 0, 0], title: '3/3 Linear Cellulose', body: 'β-1,4 linkages form rigid H-bonded sheets indigestible by human α-amylase.' },
    ],
    cameraPresets: [{ position: [0, 1.6, 6.2], target: [0, 0, 0] }],
    getTelemetry: (s) => [{ val: s.scenario === 'cellulose' ? 'β-1,4' : 'α-1,4', lbl: 'Linkage' }],
    applyState,
    update,
  };
}
