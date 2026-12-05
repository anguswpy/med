import * as THREE from 'three';
import { createGlowSprite, createPhospholipid, tagInfo } from '../engine/GeometryHelpers.js';

export function createMembraneSim() {
  const group = new THREE.Group();
  const lipids = [];
  for (let x = -3.4; x <= 3.4; x += 0.5) {
    for (let z = -1.4; z <= 1.4; z += 0.5) {
      if (Math.abs(x) < 0.7 && Math.abs(z) < 0.6) continue;
      const top = createPhospholipid(0x38bdf8, 0xfbbf24);
      top.position.set(x, 0.55, z);
      const bot = createPhospholipid(0x38bdf8, 0xfbbf24);
      bot.position.set(x, -0.55, z);
      bot.rotation.x = Math.PI;
      tagInfo(top, 'Phospholipid Bilayer', 'Amphipathic heads face water; hydrophobic tails block polar ions.', '#38bdf8');
      tagInfo(bot, 'Phospholipid Bilayer', 'Amphipathic heads face water; hydrophobic tails block polar ions.', '#38bdf8');
      group.add(top, bot);
      lipids.push({ top, bot, idx: lipids.length });
    }
  }

  const channel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.55, 0.55, 1.9, 24, 1, true),
    new THREE.MeshPhysicalMaterial({ color: 0xa78bfa, roughness: 0.25, clearcoat: 0.6, side: THREE.DoubleSide })
  );
  tagInfo(channel, 'Integral Channel Protein', 'Transmembrane pore allowing selective passage of ions (Na⁺/K⁺) or water.', '#a78bfa');
  group.add(channel);

  const o2 = createGlowSprite('#34d399', 0.7);
  const na = createGlowSprite('#fb7185', 0.7);
  group.add(o2, na);

  const defaultState = { scenario: 'physio', time: 500, running: true };

  function update(dt, t, state) {
    const amp = state.scenario === 'rigid' ? 0.01 : state.scenario === 'chol' ? 0.025 : 0.055;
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
    contextPill: 'FLUID MOSAIC PLASMA MEMBRANE',
    backdrop: 'radial-gradient(ellipse 65% 70% at 50% 50%, rgba(16, 48, 82, 0.55) 0%, rgba(4, 10, 22, 0.92) 72%, #02050b 100%)',
    defaultState,
    scenarios: [
      { id: 'physio', label: 'Physiological (37°C)' },
      { id: 'chol', label: 'High Cholesterol' },
      { id: 'rigid', label: 'Low Temp (Rigid)' },
    ],
    primaryAction: { labelIdle: 'Resume Flow', labelRunning: 'Pause Flow', onTrigger: (s) => { s.running = !s.running; } },
    timelineLabels: ['Extracellular', 'Cytosol'],
    legend: [
      { color: '#38bdf8', label: 'Phospholipid heads' },
      { color: '#fbbf24', label: 'Fatty acid tails' },
      { color: '#a78bfa', label: 'Integral channel' },
      { color: '#34d399', label: 'O₂ (free diffusion)' },
    ],
    guidedTour: [
      { time: 100, title: '1/3 Amphipathic Bilayer', body: 'Hydrophilic heads face water; hydrophobic tails form the core.' },
      { time: 500, title: '2/3 Selective Permeability', body: 'Non-polar O₂/CO₂ cross freely; ions (Na⁺) require integral channels.' },
      { time: 900, title: '3/3 Cholesterol Buffering', body: 'Cholesterol prevents excess fluidity at high temp and freezing at low temp.' },
    ],
    cameraPresets: [{ position: [0, 1.8, 6.8], target: [0, 0, 0] }],
    getStageInfo: () => null,
    getTelemetry: (s) => [
      { val: s.scenario === 'rigid' ? 'Low' : 'Optimal', lbl: 'Fluidity' },
      { val: 'Free', lbl: 'O₂ / CO₂' },
      { val: 'Gated', lbl: 'Na⁺ / K⁺' },
    ],
    applyState: () => {},
    update,
  };
}
