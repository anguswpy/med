import * as THREE from 'three';
import { createAtom, createBond, createGlowSprite, tagInfo } from '../engine/GeometryHelpers.js';

export function createVisualCycleSim() {
  const group = new THREE.Group();
  const visualGroup = new THREE.Group();
  const ironGroup = new THREE.Group();
  const calciumGroup = new THREE.Group();
  group.add(visualGroup, ironGroup, calciumGroup);

  // 1. Rhodopsin Visual Cycle (7-TM Opsin + β-ionone Retinal + Photon)
  const opsinPts = [];
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2;
    const x = Math.cos(a) * 1.15;
    const z = Math.sin(a) * 1.15;
    opsinPts.push(new THREE.Vector3(x, i % 2 === 0 ? -1.1 : 1.1, z), new THREE.Vector3(x, i % 2 === 0 ? 1.1 : -1.1, z));
  }
  const opsin = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(opsinPts), 140, 0.1, 10, false),
    new THREE.MeshPhysicalMaterial({ color: 0x8b5cf6, roughness: 0.25, transparent: true, opacity: 0.45 })
  );
  tagInfo(opsin, '7-TM Opsin Protein', 'Photoreceptor GPCR cradling Retinal in the rod disc membrane.', '#8b5cf6');

  const iononeRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.28, 0.07, 10, 16),
    new THREE.MeshPhysicalMaterial({ color: 0xf59e0b, roughness: 0.25 })
  );
  iononeRing.position.set(-0.65, 0, 0);
  const rB = createAtom('C', 0.16, 0.4); rB.position.set(-0.1, 0, 0);
  const rC = createAtom('O', 0.18, 0.5); rC.position.set(0.55, 0.42, 0);
  const b1 = createBond(iononeRing.position, rB.position, 0.055, 0xfbbf24);
  const b2 = createBond(rB.position, rC.position, 0.055, 0xfbbf24);
  tagInfo(rB, 'Retinal (Vitamin A)', 'Photon isomerizes bent 11-cis retinal into straight all-trans retinal, firing a visual impulse.', '#fbbf24');

  const photon = createGlowSprite('#fde047', 1.3);
  photon.position.set(0, 2.2, 0);
  visualGroup.add(opsin, iononeRing, rB, rC, b1, b2, photon);

  // 2. Iron (Fe2+) in Heme Porphyrin Macrocycle
  const porphyrin = new THREE.Mesh(
    new THREE.TorusGeometry(1.15, 0.1, 14, 36),
    new THREE.MeshPhysicalMaterial({ color: 0xef4444, roughness: 0.28, clearcoat: 0.5 })
  );
  porphyrin.rotation.x = Math.PI / 2;
  const fe = createAtom('Fe', 0.34, 0.55);
  fe.add(createGlowSprite('#fbbf24', 1.2));
  tagInfo(fe, 'Iron (Fe²⁺) in Heme', 'Coordinates 4 porphyrin Nitrogens + binds O₂ reversibly in Hemoglobin & Myoglobin.', '#f59e0b');
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    const n = createAtom('N', 0.18, 0.25);
    n.position.set(Math.cos(a) * 0.72, 0, Math.sin(a) * 0.72);
    ironGroup.add(n, createBond(fe.position, n.position, 0.045, 0x94a3b8));
  }
  const o2A = createAtom('O', 0.22, 0.35); o2A.position.set(0, 0.75, 0);
  const o2B = createAtom('O', 0.22, 0.35); o2B.position.set(0.28, 1.02, 0);
  ironGroup.add(porphyrin, fe, o2A, o2B, createBond(o2A.position, o2B.position, 0.05, 0xef4444));
  tagInfo(porphyrin, 'Porphyrin Macrocycle', 'Planar tetrapyrrole ring; deficiency of Iron or Vitamin B6 impairs heme synthesis.', '#ef4444');

  // 3. Calcium (Ca2+) Hydroxyapatite & Collagen Triple Helix
  const colColors = [0x38bdf8, 0x2dd4bf, 0xa78bfa];
  colColors.forEach((col, cIdx) => {
    const pts = [];
    for (let k = 0; k <= 24; k++) {
      const y = (k / 24 - 0.5) * 3.4;
      const a = k * 0.5 + (cIdx * Math.PI * 2) / 3;
      pts.push(new THREE.Vector3(Math.cos(a) * 0.28, y, Math.sin(a) * 0.28));
    }
    const strand = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, 0.075, 10, false),
      new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.25, clearcoat: 0.5 })
    );
    calciumGroup.add(strand);
  });
  for (let i = 0; i < 8; i++) {
    const ca = createAtom('Ca', 0.22, 0.4);
    const a = (i / 8) * Math.PI * 2;
    ca.position.set(Math.cos(a) * 0.85, (i % 4 - 1.5) * 0.7, Math.sin(a) * 0.85);
    tagInfo(ca, 'Calcium (Ca²⁺) & Vitamin D', 'Mineralizes bone hydroxyapatite; Vitamin D promotes intestinal Ca²⁺ absorption.', '#10b981');
    calciumGroup.add(ca);
  }

  const defaultState = { scenario: 'visual', time: 0, running: false };

  function applyState(state) {
    visualGroup.visible = state.scenario === 'visual';
    ironGroup.visible = state.scenario === 'iron';
    calciumGroup.visible = state.scenario === 'calcium';

    const isTrans = state.time > 500;
    rC.position.set(0.65, isTrans ? 0 : 0.42, 0);
    b2.position.copy(rB.position).add(rC.position).multiplyScalar(0.5);
    const dir = new THREE.Vector3().subVectors(rC.position, rB.position).normalize();
    b2.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    photon.visible = isTrans;
  }

  function update(dt, elapsed, state) {
    group.rotation.y += dt * 0.22;
    if (state.running && state.time < 1000) {
      state.time = Math.min(1000, state.time + dt * 150);
      applyState(state);
    }
    photon.position.y = 2.2 - ((elapsed * 1.1) % 2.2);
  }

  return {
    group,
    contextPill: 'MICRONUTRIENTS: VITAMIN A, IRON (Fe²⁺) & CALCIUM (Ca²⁺)',
    defaultState,
    scenarios: [
      { id: 'visual', label: 'Vitamin A Visual Cycle' },
      { id: 'iron', label: 'Iron (Fe²⁺) in Heme' },
      { id: 'calcium', label: 'Ca²⁺ & Collagen Matrix' },
    ],
    primaryAction: {
      labelIdle: 'Trigger Photon / Animate',
      labelRunning: 'Pause',
      onTrigger: (s) => { s.time = 0; s.running = !s.running; },
    },
    legend: [
      { color: '#8b5cf6', label: '7-TM Opsin' },
      { color: '#fbbf24', label: 'Retinal / Fe²⁺' },
      { color: '#ef4444', label: 'Heme / O₂' },
      { color: '#10b981', label: 'Ca²⁺ / Collagen' },
    ],
    guidedTour: [
      { time: 0, title: '1/3 11-cis Retinal', body: 'Bent 11-cis retinal sits inside 7-TM Opsin in the dark.' },
      { time: 600, title: '2/3 Photon Isomerization', body: 'Light snaps 11-cis into all-trans retinal, triggering vision.' },
      { time: 950, title: '3/3 Trace Metals', body: 'Fe²⁺ binds O₂ in Heme; Ca²⁺ & Vitamin C/D build mineralized collagen.' },
    ],
    cameraPresets: [{ position: [0, 1.4, 5.8], target: [0, 0, 0] }],
    getTelemetry: (s) => [{ val: s.scenario === 'iron' ? 'Fe²⁺' : s.scenario === 'calcium' ? 'Ca²⁺' : (s.time > 500 ? 'all-trans' : '11-cis'), lbl: 'Active State' }],
    applyState,
    update,
  };
}
