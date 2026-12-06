import * as THREE from 'three';
import { createAtom, createBond, createGlowSprite, tagInfo } from '../engine/GeometryHelpers.js';

function createWaterMolecule() {
  const mol = new THREE.Group();
  const o = createAtom('O', 0.34, 0.22);
  const angle = (104.5 * Math.PI) / 180 / 2;
  const dist = 0.62;
  const h1 = createAtom('H', 0.20, 0.14);
  h1.position.set(Math.sin(angle) * dist, Math.cos(angle) * dist, 0);
  const h2 = createAtom('H', 0.20, 0.14);
  h2.position.set(-Math.sin(angle) * dist, Math.cos(angle) * dist, 0);

  const b1 = createBond(o.position, h1.position, 0.055, 0xcbd5e1);
  const b2 = createBond(o.position, h2.position, 0.055, 0xcbd5e1);
  const gNeg = createGlowSprite('#ef4444', 0.85);
  mol.add(o, h1, h2, b1, b2, gNeg);
  tagInfo(mol, 'Water Molecule (H₂O)', '104.5° bent polar dipole: Oxygen (δ-) attracts neighboring Hydrogens (δ+).', '#ef4444');
  mol.userData = { ...mol.userData, o, h1, h2 };
  return mol;
}

function createDashedHBond(p1, p2, dashCount = 6, color = 0x38bdf8) {
  const g = new THREE.Group();
  const dir = new THREE.Vector3().subVectors(p2, p1);
  const len = dir.length();
  if (len < 0.01) return g;
  dir.normalize();

  const segLen = len / (dashCount * 2);
  const geo = new THREE.CylinderGeometry(0.032, 0.032, segLen, 8);
  const mat = new THREE.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: 0.75,
    transparent: true,
    opacity: 0.9,
  });

  for (let i = 0; i < dashCount; i++) {
    const dash = new THREE.Mesh(geo, mat);
    const d = (i * 2 + 0.5) * segLen;
    dash.position.copy(p1).addScaledVector(dir, d);
    dash.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    g.add(dash);
  }
  tagInfo(g, 'Hydrogen Bond', 'Electrostatic attraction between δ+ Hydrogen and δ- Oxygen/Nitrogen (~20 kJ/mol).', '#38bdf8');
  return g;
}

export function createWaterHBondsSim() {
  const group = new THREE.Group();
  const protonGroup = new THREE.Group();
  const networkGroup = new THREE.Group();
  const solvationGroup = new THREE.Group();
  group.add(protonGroup, networkGroup, solvationGroup);

  // 1. Proton Hopping (5 aligned H2O molecules + 3D dashed H-bonds + hopping H+)
  const chainPts = [
    new THREE.Vector3(-3.2, -0.3, 0),
    new THREE.Vector3(-1.6, 0.4, 0.2),
    new THREE.Vector3(0.0, -0.2, -0.1),
    new THREE.Vector3(1.6, 0.4, 0.2),
    new THREE.Vector3(3.2, -0.3, 0),
  ];
  const chainMols = chainPts.map((pt, i) => {
    const m = createWaterMolecule();
    m.position.copy(pt);
    m.rotation.z = (i % 2 === 0 ? -0.45 : 0.45);
    protonGroup.add(m);
    return m;
  });
  for (let i = 0; i < chainPts.length - 1; i++) {
    protonGroup.add(createDashedHBond(chainPts[i], chainPts[i + 1], 6, 0x38bdf8));
  }
  const hoppingProton = createAtom('H', 0.19, 0.9);
  hoppingProton.material.color.setHex(0x2dd4bf);
  hoppingProton.material.emissive.setHex(0x2dd4bf);
  hoppingProton.add(createGlowSprite('#2dd4bf', 1.25));
  tagInfo(hoppingProton, 'Hopping Proton (H⁺)', 'Cascades across H-bonds via the Grotthuss mechanism far faster than Na⁺ or K⁺.', '#2dd4bf');
  protonGroup.add(hoppingProton);

  // 2. Tetrahedral H-Bond Network
  const netPts = [
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(1.6, 1.1, 0.8),
    new THREE.Vector3(-1.6, 1.1, -0.8),
    new THREE.Vector3(1.4, -1.2, -0.9),
    new THREE.Vector3(-1.4, -1.2, 0.9),
    new THREE.Vector3(0, 2.1, 0),
    new THREE.Vector3(2.8, 0, 0.4),
    new THREE.Vector3(-2.8, 0, -0.4),
  ];
  netPts.forEach((pt, i) => {
    const m = createWaterMolecule();
    m.position.copy(pt);
    m.rotation.set(i * 0.7, i * 1.1, i * 0.4);
    networkGroup.add(m);
  });
  [[0, 1], [0, 2], [0, 3], [0, 4], [1, 5], [2, 5], [1, 6], [2, 7]].forEach(([a, b]) => {
    networkGroup.add(createDashedHBond(netPts[a], netPts[b], 6, 0x38bdf8));
  });

  // 3. NaCl Hydration Shell
  const na = createAtom('Na', 0.45, 0.3); na.position.set(-1.9, 0, 0);
  const cl = createAtom('Cl', 0.55, 0.3); cl.position.set(1.9, 0, 0);
  tagInfo(na, 'Na⁺ Cation', 'Positively charged ion surrounded by δ- Oxygen atoms of water.', '#a855f7');
  tagInfo(cl, 'Cl⁻ Anion', 'Negatively charged ion surrounded by δ+ Hydrogen atoms of water.', '#22c55e');
  solvationGroup.add(na, cl);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    const wNa = createWaterMolecule();
    wNa.position.set(-1.9 + Math.cos(a) * 1.5, Math.sin(a) * 1.5, 0);
    wNa.rotation.z = a + Math.PI / 2;
    solvationGroup.add(wNa, createDashedHBond(na.position, wNa.position, 4, 0xa855f7));

    const wCl = createWaterMolecule();
    wCl.position.set(1.9 + Math.cos(a) * 1.6, Math.sin(a) * 1.6, 0);
    wCl.rotation.z = a - Math.PI / 2;
    solvationGroup.add(wCl, createDashedHBond(cl.position, wCl.position, 4, 0x22c55e));
  }

  const defaultState = { scenario: 'proton', time: 0, running: true };

  function applyState(state) {
    protonGroup.visible = state.scenario === 'proton';
    networkGroup.visible = state.scenario === 'network';
    solvationGroup.visible = state.scenario === 'solvation';
  }

  function update(dt, elapsed, state) {
    if (state.running) {
      state.time = (state.time + dt * 160) % 1000;
    }
    if (state.scenario === 'proton') {
      const seg = (state.time / 1000) * (chainPts.length - 1);
      const i = Math.min(chainPts.length - 2, Math.floor(seg));
      const frac = seg - i;
      hoppingProton.position.lerpVectors(chainPts[i], chainPts[i + 1], frac);
      chainMols.forEach((m, idx) => {
        m.position.y = chainPts[idx].y + Math.sin(elapsed * 1.8 + idx) * 0.05;
      });
    } else if (state.scenario === 'network') {
      networkGroup.rotation.y += dt * 0.22;
    } else {
      solvationGroup.rotation.y += dt * 0.22;
    }
  }

  return {
    group,
    contextPill: 'WATER H-BOND NETWORK & GROTTHUSS PROTON HOPPING',
    defaultState,
    scenarios: [
      { id: 'proton', label: 'Proton Hopping (H₃O⁺)' },
      { id: 'network', label: 'Tetrahedral H-Bonds' },
      { id: 'solvation', label: 'NaCl Hydration Shell' },
    ],
    primaryAction: {
      labelIdle: 'Animate H⁺ Hop',
      labelRunning: 'Pause',
      onTrigger: (s) => { s.running = !s.running; },
    },
    legend: [
      { color: '#ef4444', label: 'Oxygen (δ-)' },
      { color: '#f1f5f9', label: 'Hydrogen (δ+)' },
      { color: '#38bdf8', label: 'Hydrogen Bond' },
      { color: '#2dd4bf', label: 'Hopping H⁺' },
    ],
    guidedTour: [
      { time: 0, title: '1/3 Bent H₂O Dipole', body: 'Water has a 104.5° bond angle; Oxygen (δ-) attracts neighboring Hydrogens (δ+).' },
      { time: 450, title: '2/3 Hydrogen Bonding', body: 'Dashed cyan cylinders show dipole-dipole H-bonds stabilizing liquid water.' },
      { time: 850, title: '3/3 Grotthuss Proton Hopping', body: 'H⁺ cascades rapidly across the H-bond chain without a single ion diffusing.' },
    ],
    cameraPresets: [{ position: [0, 1.4, 7.6], target: [0, 0, 0] }],
    getTelemetry: (s) => [
      { val: '104.5°', lbl: 'H–O–H Angle' },
      { val: s.scenario === 'proton' ? 'Fast' : '4 H-bonds', lbl: s.scenario === 'proton' ? 'H⁺ Mobility' : 'Max / H₂O' },
    ],
    applyState,
    update,
  };
}
