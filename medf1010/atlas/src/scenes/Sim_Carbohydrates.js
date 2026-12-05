import * as THREE from 'three';
import { createAtom, createBond, createGlowSprite, tagInfo } from '../engine/GeometryHelpers.js';

export function createCarbohydratesSim() {
  const group = new THREE.Group();
  const ringGroup = new THREE.Group();
  const glycGroup = new THREE.Group();
  const cellGroup = new THREE.Group();
  group.add(ringGroup, glycGroup, cellGroup);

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

  const gMat = new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, roughness: 0.25, clearcoat: 0.5 });
  for (let i = 0; i < 10; i++) {
    const u = new THREE.Mesh(new THREE.OctahedronGeometry(0.26, 1), gMat);
    u.position.set((i - 4.5) * 0.5, Math.sin(i * 0.4) * 0.3, Math.cos(i * 0.4) * 0.3);
    glycGroup.add(u);
  }
  for (let j = 1; j <= 4; j++) {
    const b = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 1), new THREE.MeshPhysicalMaterial({ color: 0x2dd4bf, roughness: 0.25 }));
    b.position.set(-0.5 + j * 0.42, 0.3 + j * 0.42, 0.2);
    glycGroup.add(b);
  }

  const cMat = new THREE.MeshPhysicalMaterial({ color: 0x34d399, roughness: 0.3 });
  for (let row = -1; row <= 1; row += 2) {
    for (let i = -3; i <= 3; i++) {
      const u = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.24, 0.24), cMat);
      u.position.set(i * 0.55, row * 0.65, 0);
      cellGroup.add(u);
    }
  }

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
      { color: '#38bdf8', label: 'Glycogen α-1,4' },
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
