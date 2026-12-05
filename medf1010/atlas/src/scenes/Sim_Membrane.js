import * as THREE from 'three';
import { createGlowSprite, createPhospholipid, tagInfo } from '../engine/GeometryHelpers.js';

export function createMembraneSim() {
  const group = new THREE.Group();
  const lipidGroup = new THREE.Group();
  const cholGroup = new THREE.Group();
  const glycoGroup = new THREE.Group();
  const proteinGroup = new THREE.Group();
  const cytoGroup = new THREE.Group();
  group.add(lipidGroup, cholGroup, glycoGroup, proteinGroup, cytoGroup);

  // 1. Glycerophospholipid Bilayer
  const lipids = [];
  for (let x = -3.4; x <= 3.4; x += 0.5) {
    for (let z = -1.4; z <= 1.4; z += 0.5) {
      if ((Math.abs(x) < 0.7 && Math.abs(z) < 0.6) || (Math.abs(x - 1.8) < 0.5 && Math.abs(z) < 0.5)) continue;
      const top = createPhospholipid(0x38bdf8, 0xfbbf24);
      top.position.set(x, 0.55, z);
      const bot = createPhospholipid(0x38bdf8, 0xfbbf24);
      bot.position.set(x, -0.55, z);
      bot.rotation.x = Math.PI;
      lipidGroup.add(top, bot);
      lipids.push({ top, bot, idx: lipids.length });
    }
  }
  tagInfo(lipidGroup, 'Glycerophospholipid Bilayer', 'Amphipathic heads face water; hydrophobic fatty-acid tails form the core.', '#38bdf8');

  // 2. Intercalated Cholesterol Wedges (18 steroid ring plates)
  const cholMat = new THREE.MeshPhysicalMaterial({ color: 0xf59e0b, roughness: 0.25, clearcoat: 0.5 });
  for (let i = 0; i < 18; i++) {
    const c = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.36, 0.06), cholMat);
    c.position.set(-2.8 + (i % 9) * 0.68, i < 9 ? 0.28 : -0.28, (i % 3 - 1) * 0.7);
    c.rotation.y = i * 0.6;
    cholGroup.add(c);
  }
  tagInfo(cholGroup, 'Cholesterol', 'Rigid steroid rings intercalated between tails; buffers membrane fluidity across temperatures.', '#f59e0b');

  // 3. Extracellular Glycolipids (branching hexose chains)
  const sugarMat = new THREE.MeshPhysicalMaterial({ color: 0x34d399, roughness: 0.25, emissive: 0x059669, emissiveIntensity: 0.25 });
  [-2.4, -1.2, 0.9, 2.6].forEach((gx, idx) => {
    for (let s = 0; s < 4; s++) {
      const hex = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), sugarMat);
      hex.position.set(gx + (s > 1 ? 0.14 : 0), 1.05 + s * 0.18, (idx % 2 === 0 ? 0.45 : -0.45));
      glycoGroup.add(hex);
    }
  });
  tagInfo(glycoGroup, 'Glycolipids & Glycocalyx', 'Carbohydrate chains on outer leaflet for cell-cell recognition (e.g. ABO blood antigens).', '#34d399');

  // 4. Integral Ion Channel + Glycoprotein + Peripheral Proteins
  const channel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.55, 0.55, 1.9, 24, 1, true),
    new THREE.MeshPhysicalMaterial({ color: 0x8b5cf6, roughness: 0.25, clearcoat: 0.6, side: THREE.DoubleSide })
  );
  tagInfo(channel, 'Integral Ion Channel', 'Transmembrane pore allowing selective passage of ions (Na⁺/K⁺) or water.', '#8b5cf6');

  const glycoProt = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.32, 1.25, 10, 16),
    new THREE.MeshPhysicalMaterial({ color: 0xa78bfa, roughness: 0.25, clearcoat: 0.55 })
  );
  glycoProt.position.set(1.85, 0, 0);
  for (let s = 0; s < 4; s++) {
    const hex = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), sugarMat);
    hex.position.set(1.85 + (s % 2) * 0.15, 1.0 + s * 0.18, 0.1);
    glycoGroup.add(hex);
  }
  tagInfo(glycoProt, 'Integral Glycoprotein', 'Spanning receptor protein with extracellular sugar antenna for signaling & adhesion.', '#a78bfa');

  const periph1 = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.36, 1),
    new THREE.MeshPhysicalMaterial({ color: 0x2dd4bf, roughness: 0.28, clearcoat: 0.5 })
  );
  periph1.position.set(-1.6, -1.15, 0.2);
  tagInfo(periph1, 'Peripheral (Extrinsic) Protein', 'Loosely bound to cytosolic surface without entering the hydrophobic core.', '#2dd4bf');
  proteinGroup.add(channel, glycoProt, periph1);

  // 5. Cortical Cytoskeleton Mesh underneath cytosolic leaflet
  const cytoMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.45 });
  for (let i = -2; i <= 2; i++) {
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 6.8, 8), cytoMat);
    rod.rotation.z = Math.PI / 2;
    rod.position.set(0, -1.35, i * 0.55);
    cytoGroup.add(rod);
  }
  tagInfo(cytoGroup, 'Cortical Cytoskeleton', 'Actin/spectrin filaments anchoring membrane proteins and maintaining cell shape.', '#64748b');

  // Permeability particles
  const o2 = createGlowSprite('#34d399', 0.65);
  const na = createGlowSprite('#fb7185', 0.65);
  group.add(o2, na);

  const defaultState = { scenario: 'full', time: 500, running: true };

  function applyState(state) {
    lipidGroup.visible = state.scenario !== 'proteins';
    cholGroup.visible = state.scenario !== 'proteins';
    proteinGroup.visible = state.scenario !== 'lipids';
    glycoGroup.visible = state.scenario !== 'lipids';
    cytoGroup.visible = state.scenario === 'full' || state.scenario === 'proteins';
  }

  function update(dt, t, state) {
    const amp = state.scenario === 'rigid' ? 0.01 : 0.05;
    lipids.forEach((l) => {
      const w = Math.sin(t * 2.4 + l.idx * 0.4) * amp;
      l.top.position.y = 0.55 + w;
      l.bot.position.y = -0.55 - w;
    });
    o2.position.set(-2.0, 1.6 - ((t * 0.9) % 1) * 3.2, 0.3);
    na.position.set(0, Math.sin(t * 2.2) * 1.35, 0);
  }

  return {
    group,
    contextPill: '7-COMPONENT FLUID MOSAIC PLASMA MEMBRANE',
    defaultState,
    scenarios: [
      { id: 'full', label: 'Full Fluid Mosaic' },
      { id: 'lipids', label: 'Isolate: Lipids & Cholesterol' },
      { id: 'proteins', label: 'Isolate: Proteins & Glycocalyx' },
      { id: 'rigid', label: 'Low Temp (Rigid)' },
    ],
    primaryAction: { labelIdle: 'Resume Flow', labelRunning: 'Pause Flow', onTrigger: (s) => { s.running = !s.running; } },
    legend: [
      { color: '#38bdf8', label: 'Phospholipids' },
      { color: '#f59e0b', label: 'Cholesterol' },
      { color: '#34d399', label: 'Glycocalyx' },
      { color: '#8b5cf6', label: 'Integral / Peripheral' },
    ],
    guidedTour: [
      { time: 100, title: '1/3 Amphipathic Bilayer & Cholesterol', body: 'Phospholipids form the bilayer; rigid cholesterol wedges buffer fluidity.' },
      { time: 500, title: '2/3 Integral & Peripheral Proteins', body: 'Channels span the core; peripheral proteins dock to the cytosolic face & cytoskeleton.' },
      { time: 900, title: '3/3 Glycocalyx', body: 'Extracellular glycolipids and glycoproteins mediate cell-cell recognition.' },
    ],
    cameraPresets: [{ position: [0, 1.8, 7.2], target: [0, 0, 0] }],
    getTelemetry: (s) => [
      { val: s.scenario === 'rigid' ? 'Rigid' : 'Fluid', lbl: 'State' },
      { val: '7', lbl: 'Subcategories' },
    ],
    applyState,
    update,
  };
}
