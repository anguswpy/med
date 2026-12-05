import * as THREE from 'three';
import { createAtom, createBond, createDashedBond, createGlowSprite, tagInfo } from '../engine/GeometryHelpers.js';

export function createCarbohydratesSim() {
  const group = new THREE.Group();
  const ringGroup = new THREE.Group();
  const glycGroup = new THREE.Group();
  const cellGroup = new THREE.Group();
  group.add(ringGroup, glycGroup, cellGroup);

  // 1. α/β-D-Glucose Chair Ring
  const pts = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    pts.push(new THREE.Vector3(Math.cos(a) * 1.15, i % 2 === 0 ? 0.14 : -0.14, Math.sin(a) * 1.15));
  }
  pts.forEach((p, i) => {
    const atom = createAtom(i === 5 ? 'O' : 'C', i === 5 ? 0.28 : 0.25, 0.2);
    atom.position.copy(p);
    ringGroup.add(atom, createBond(p, pts[(i + 1) % 6], 0.06));
  });
  const c1OH = createAtom('O', 0.26, 0.55);
  c1OH.add(createGlowSprite('#fbbf24', 1.0));
  tagInfo(c1OH, 'C1 Anomeric -OH', 'Down = α-D-Glucose; Up = β-D-Glucose. Free C1-OH makes it a reducing sugar.', '#fbbf24');
  ringGroup.add(c1OH);

  // 2. Branched Glycogen (Hexagonal glucose rings + α-1,4 & α-1,6 bonds)
  const hexGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.1, 6);
  const gMat = new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, roughness: 0.25, clearcoat: 0.5 });
  const bMat = new THREE.MeshPhysicalMaterial({ color: 0x2dd4bf, roughness: 0.25, clearcoat: 0.5 });
  const mainPts = [];
  for (let i = 0; i < 9; i++) {
    const p = new THREE.Vector3((i - 4) * 0.65, Math.sin(i * 0.45) * 0.25, Math.cos(i * 0.45) * 0.25);
    const u = new THREE.Mesh(hexGeo, gMat);
    u.position.copy(p);
    glycGroup.add(u);
    if (i > 0) glycGroup.add(createBond(mainPts[i - 1], p, 0.045, 0x94a3b8));
    mainPts.push(p);
  }
  let prevB = mainPts[3];
  for (let j = 1; j <= 4; j++) {
    const bp = new THREE.Vector3(mainPts[3].x + j * 0.55, mainPts[3].y + j * 0.48, 0.2);
    const bu = new THREE.Mesh(hexGeo, bMat);
    bu.position.copy(bp);
    glycGroup.add(bu, createBond(prevB, bp, 0.045, 0x2dd4bf));
    prevB = bp;
  }
  tagInfo(glycGroup, 'Glycogen (α-1,4 & α-1,6)', 'Branched animal glucose polymer allowing rapid mobilization from multiple non-reducing ends.', '#38bdf8');

  // 3. Linear Cellulose (β-1,4 chains + 3D cyan inter-chain H-bonds)
  const cMat = new THREE.MeshPhysicalMaterial({ color: 0x34d399, roughness: 0.28, clearcoat: 0.45 });
  for (const rowY of [-0.72, 0.72]) {
    let prev = null;
    for (let i = -3; i <= 3; i++) {
      const p = new THREE.Vector3(i * 0.72, rowY, 0);
      const u = new THREE.Mesh(hexGeo, cMat);
      u.position.copy(p);
      cellGroup.add(u);
      if (prev) cellGroup.add(createBond(prev, p, 0.045, 0x94a3b8));
      if (rowY < 0) {
        cellGroup.add(createDashedBond(new THREE.Vector3(p.x, -0.6, 0), new THREE.Vector3(p.x, 0.6, 0), 0x38bdf8));
      }
      prev = p;
    }
  }
  tagInfo(cellGroup, 'Cellulose (β-1,4 Sheets)', 'Linear β-1,4 chains cross-linked by inter-chain H-bonds; indigestible by human α-amylase.', '#34d399');

  const defaultState = { scenario: 'alpha', time: 0, running: true };

  function applyState(state) {
    ringGroup.visible = state.scenario === 'alpha' || state.scenario === 'beta';
    glycGroup.visible = state.scenario === 'glycogen';
    cellGroup.visible = state.scenario === 'cellulose';
    c1OH.position.set(pts[0].x + 0.35, state.scenario === 'alpha' ? pts[0].y - 0.55 : pts[0].y + 0.55, pts[0].z);
  }

  function update(dt) {
    group.rotation.y += dt * 0.25;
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
      { time: 0, title: '1/3 α vs β Anomers', body: 'Orientation of the C1 anomeric -OH distinguishes α- from β-D-glucose.' },
      { time: 500, title: '2/3 Branched Glycogen', body: 'α-1,4 chains with α-1,6 branches allow rapid glucose mobilization.' },
      { time: 900, title: '3/3 Linear Cellulose', body: 'β-1,4 linkages form rigid H-bonded sheets indigestible by human α-amylase.' },
    ],
    cameraPresets: [{ position: [0, 1.6, 6.2], target: [0, 0, 0] }],
    getTelemetry: (s) => [{ val: s.scenario === 'cellulose' ? 'β-1,4' : 'α-1,4', lbl: 'Linkage' }],
    applyState,
    update,
  };
}
