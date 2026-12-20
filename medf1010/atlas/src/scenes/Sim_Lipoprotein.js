import * as THREE from 'three';
import { tagInfo } from '../engine/GeometryHelpers.js';

const LP_DATA = {
  chylomicron: { scale: 2.25, tg: 86, chol: 5, prot: 2, apo: 1, diam: '75–1200 nm', dens: '< 0.95' },
  vldl: { scale: 1.72, tg: 55, chol: 20, prot: 8, apo: 2, diam: '30–80 nm', dens: '0.95–1.006' },
  ldl: { scale: 1.32, tg: 8, chol: 50, prot: 22, apo: 4, diam: '18–25 nm', dens: '1.019–1.063' },
  hdl: { scale: 0.92, tg: 4, chol: 20, prot: 50, apo: 6, diam: '5–12 nm', dens: '1.063–1.21' },
};

export function createLipoproteinSim() {
  const group = new THREE.Group();

  // 1. Translucent 240° Phospholipid Monolayer Cutaway Shell
  const shell = new THREE.Mesh(
    new THREE.SphereGeometry(1, 36, 24, 0, Math.PI * 1.38),
    new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8,
      roughness: 0.22,
      clearcoat: 0.65,
      transparent: true,
      opacity: 0.36,
      side: THREE.DoubleSide,
    })
  );
  tagInfo(shell, 'Phospholipid Monolayer', 'Amphipathic outer shell solubilizing hydrophobic lipids in plasma.', '#38bdf8');
  group.add(shell);

  // 2. 120 Instanced Polar Phospholipid Head Spheres on outer shell
  const headCount = 120;
  const headInst = new THREE.InstancedMesh(
    new THREE.SphereGeometry(0.065, 10, 8),
    new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, roughness: 0.25, clearcoat: 0.6 }),
    headCount
  );
  const dummy = new THREE.Object3D();
  for (let i = 0; i < headCount; i++) {
    const phi = Math.acos(1 - (2 * (i + 0.5)) / headCount);
    const theta = (Math.PI * (1 + Math.sqrt(5)) * i) % (Math.PI * 1.38);
    dummy.position.set(Math.sin(phi) * Math.sin(theta), Math.cos(phi), Math.sin(phi) * Math.cos(theta)).multiplyScalar(1.01);
    dummy.updateMatrix();
    headInst.setMatrixAt(i, dummy.matrix);
  }
  headInst.instanceMatrix.needsUpdate = true;
  group.add(headInst);

  // 3. 48 Instanced Hydrophobic Core Lipid Droplets (TG = gold, Chol Ester = coral-rose)
  const coreCount = 48;
  const coreInst = new THREE.InstancedMesh(
    new THREE.SphereGeometry(0.18, 12, 10),
    new THREE.MeshPhysicalMaterial({ roughness: 0.3, clearcoat: 0.4 }),
    coreCount
  );
  for (let i = 0; i < coreCount; i++) {
    const r = 0.22 + (i % 5) * 0.13;
    const phi = Math.acos(1 - (2 * (i + 0.5)) / coreCount);
    const theta = Math.PI * (1 + Math.sqrt(5)) * i;
    dummy.position.set(Math.sin(phi) * Math.cos(theta), Math.cos(phi), Math.sin(phi) * Math.sin(theta)).multiplyScalar(r);
    dummy.updateMatrix();
    coreInst.setMatrixAt(i, dummy.matrix);
  }
  coreInst.instanceMatrix.needsUpdate = true;
  tagInfo(coreInst, 'Hydrophobic Lipid Core', 'Packed with Triglycerides (gold) and Cholesteryl Esters (coral-rose).', '#fbbf24');
  group.add(coreInst);

  // 4. 6 Apolipoprotein Ribbons
  const apoGroup = new THREE.Group();
  for (let i = 0; i < 6; i++) {
    const ribbon = new THREE.Mesh(
      new THREE.TorusGeometry(1.04, 0.042, 10, 42, Math.PI * 0.95),
      new THREE.MeshPhysicalMaterial({ color: 0xa78bfa, roughness: 0.25, emissive: 0x7c3aed, emissiveIntensity: 0.3 })
    );
    ribbon.rotation.set(i * 0.65, i * 1.15, i * 0.45);
    apoGroup.add(ribbon);
  }
  tagInfo(apoGroup, 'Apolipoproteins', 'Surface proteins (e.g. ApoB-100 on LDL) that bind cellular receptors.', '#a78bfa');
  group.add(apoGroup);

  const defaultState = { scenario: 'ldl', time: 500, running: true };
  let targetScale = 1.32;
  const cTG = new THREE.Color(0xfbbf24);
  const cChol = new THREE.Color(0xfb7185);

  function applyState(state) {
    const cfg = LP_DATA[state.scenario] || LP_DATA.ldl;
    targetScale = cfg.scale;
    apoGroup.children.forEach((r, i) => { r.visible = i < cfg.apo; });
    const tgShare = Math.round((cfg.tg / (cfg.tg + cfg.chol)) * coreCount);
    for (let i = 0; i < coreCount; i++) {
      coreInst.setColorAt(i, i < tgShare ? cTG : cChol);
    }
    if (coreInst.instanceColor) coreInst.instanceColor.needsUpdate = true;
  }

  function update(dt, _elapsed, state) {
    const s = THREE.MathUtils.lerp(group.scale.x, targetScale, Math.min(1, dt * 6));
    group.scale.setScalar(s);
    if (state.running) group.rotation.y += dt * 0.28;
  }

  return {
    group,
    contextPill: 'LIPOPROTEIN CUTAWAY & DENSITY EXPLORER',
    defaultState,
    scenarios: [
      { id: 'chylomicron', label: 'Chylomicron' },
      { id: 'vldl', label: 'VLDL' },
      { id: 'ldl', label: 'LDL (FH)' },
      { id: 'hdl', label: 'HDL' },
    ],
    primaryAction: { labelIdle: 'Spin', labelRunning: 'Pause', onTrigger: (s) => { s.running = !s.running; } },
    legend: [
      { color: '#38bdf8', label: 'Phospholipid monolayer' },
      { color: '#fbbf24', label: 'Triglycerides' },
      { color: '#fb7185', label: 'Cholesteryl esters' },
      { color: '#a78bfa', label: 'Apolipoproteins' },
    ],
    guidedTour: [
      { time: 100, scenario: 'chylomicron', title: '1/4 Chylomicron', body: 'Largest, lowest-density lipoprotein (>85% dietary triglycerides).' },
      { time: 400, scenario: 'vldl', title: '2/4 VLDL', body: 'Exports endogenous triglycerides from the liver to peripheral tissues.' },
      { time: 700, scenario: 'ldl', title: '3/4 LDL (ApoB-100)', body: 'Cholesterol-rich (~50%); accumulates in Familial Hypercholesterolemia.' },
      { time: 950, scenario: 'hdl', title: '4/4 HDL', body: 'Smallest, highest-density (~50% protein) for reverse cholesterol transport.' },
    ],
    cameraPresets: [{ position: [0, 1.4, 5.8], target: [0, 0, 0] }],
    getTelemetry: (s) => {
      const cfg = LP_DATA[s.scenario] || LP_DATA.ldl;
      return [
        { val: cfg.diam, lbl: 'Diameter' },
        { val: cfg.dens, lbl: 'Density g/mL' },
        { val: `${cfg.tg}%`, lbl: 'TG' },
        { val: `${cfg.chol}%`, lbl: 'Chol' },
        { val: `${cfg.prot}%`, lbl: 'Protein' },
      ];
    },
    applyState,
    update,
  };
}
