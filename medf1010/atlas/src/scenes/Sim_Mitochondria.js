import * as THREE from 'three';
import { createGlowSprite, tagInfo } from '../engine/GeometryHelpers.js';
import { getOrganicBumpTexture } from '../engine/ProceduralTextures.js';

export function createMitochondriaSim() {
  const group = new THREE.Group();
  const bump = getOrganicBumpTexture('mito');

  // Inner Mitochondrial Membrane Phospholipid Bilayer
  const imm = new THREE.Mesh(
    new THREE.BoxGeometry(9.6, 0.52, 3.2),
    new THREE.MeshPhysicalMaterial({ color: 0x0f172a, bumpMap: bump, bumpScale: 0.04, roughness: 0.3, transparent: true, opacity: 0.6 })
  );
  const immHeads = new THREE.InstancedMesh(
    new THREE.SphereGeometry(0.1, 8, 8),
    new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, roughness: 0.25, clearcoat: 0.6 }),
    90
  );
  const hDummy = new THREE.Object3D();
  let hIdx = 0;
  for (let x = -4.4; x <= 4.4; x += 0.45) {
    for (const y of [0.32, -0.32]) {
      if (hIdx >= 90) break;
      hDummy.position.set(x, y, (hIdx % 3 - 1) * 0.8);
      hDummy.updateMatrix();
      immHeads.setMatrixAt(hIdx++, hDummy.matrix);
    }
  }
  immHeads.instanceMatrix.needsUpdate = true;
  tagInfo(imm, 'Inner Mitochondrial Membrane', 'Impermeable to H⁺ ions, maintaining the electrochemical proton-motive force.', '#38bdf8');
  group.add(imm, immHeads);

  // L-shaped Complex I + Complexes II, III, IV + Cytochrome c shuttle
  const c1Group = new THREE.Group();
  c1Group.position.set(-3.2, 0, 0);
  const c1Mat = new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, bumpMap: bump, roughness: 0.25, clearcoat: 0.6 });
  c1Group.add(
    new THREE.Mesh(new THREE.CapsuleGeometry(0.42, 0.9, 10, 16), c1Mat),
    (() => { const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.32, 0.7, 10, 14), c1Mat); arm.position.set(0.25, -0.75, 0); arm.rotation.z = 0.4; return arm; })()
  );
  tagInfo(c1Group, 'Complex I (NADH Dehydrogenase)', 'L-shaped complex oxidizing NADH and pumping 4 H⁺ into the intermembrane space.', '#38bdf8');
  group.add(c1Group);

  const complexes = [
    { x: -1.8, h: 1.0, color: 0x60a5fa, name: 'Complex II (Succinate Dehydrogenase)' },
    { x: -0.4, h: 1.5, color: 0x2dd4bf, name: 'Complex III (Cytochrome bc1)' },
    { x: 1.1, h: 1.5, color: 0xa78bfa, name: 'Complex IV (Cytochrome c Oxidase)' },
  ];
  const PUMP_NOTE = { II: 'Takes electrons from FADH₂. It does not pump H⁺.', III: 'Passes electrons to cytochrome c and pumps 4 H⁺.', IV: 'Hands electrons to O₂, making water, and pumps 2 H⁺. Cyanide blocks it.' };
  complexes.forEach((c) => {
    const m = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.42, c.h * 0.55, 10, 18),
      new THREE.MeshPhysicalMaterial({ color: c.color, bumpMap: bump, bumpScale: 0.03, roughness: 0.25, clearcoat: 0.6 })
    );
    m.position.set(c.x, 0, 0);
    tagInfo(m, c.name, PUMP_NOTE[c.name.split(' ')[1]], '#38bdf8');
    group.add(m);
  });

  // F0/F1 ATP Synthase Turbine
  const atpSynthase = new THREE.Group();
  atpSynthase.position.set(3.1, 0, 0);
  const f0 = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.52, 0.9, 20), new THREE.MeshPhysicalMaterial({ color: 0xf59e0b, roughness: 0.25, clearcoat: 0.6 }));
  const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.9, 12), f0.material);
  stalk.position.y = -0.75;
  const f1 = new THREE.Group();
  f1.position.y = -1.25;
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const lobe = new THREE.Mesh(new THREE.SphereGeometry(0.28, 14, 12), new THREE.MeshPhysicalMaterial({ color: i % 2 === 0 ? 0xfbbf24 : 0xf59e0b, roughness: 0.22 }));
    lobe.position.set(Math.cos(a) * 0.42, 0, Math.sin(a) * 0.42);
    f1.add(lobe);
  }
  atpSynthase.add(f0, stalk, f1);
  tagInfo(atpSynthase, 'F₀/F₁ ATP Synthase', 'H⁺ flow through F₀ spins the rotor, driving conformational ATP synthesis at F₁.', '#f59e0b');
  group.add(atpSynthase);

  // 80 Instanced H+ Protons
  const hCount = 80;
  const hInst = new THREE.InstancedMesh(
    new THREE.SphereGeometry(0.08, 8, 8),
    new THREE.MeshStandardMaterial({ color: 0xfb7185, emissive: 0xf43f5e, emissiveIntensity: 0.8 }),
    hCount
  );
  group.add(hInst);

  const electron = createGlowSprite('#38bdf8', 0.85);
  const atpBurst = createGlowSprite('#fbbf24', 1.35);
  atpBurst.position.set(3.1, -2.0, 0);
  group.add(electron, atpBurst);

  const dummy = new THREE.Object3D();
  const defaultState = { scenario: 'normal', time: 0, running: true };

  const PUMPS = [-3.2, -0.4, 1.1]; // Complexes I, III and IV
  const mix = (a, b, k) => a + (b - a) * Math.min(1, Math.max(0, k));
  const seat = Array.from({ length: hCount }, (_, i) => ({ pump: PUMPS[i % 3], phase: (i * 0.618) % 1, x: -3.9 + ((i * 0.618) % 1) * 7.4, z: Math.cos(i * 2.4) * 1.1, h: 1.05 + (i % 7) * 0.11 }));

  // One lap of a proton, c from 0 to 1: matrix -> up through a pump -> across the top -> back down
  function placeProton(s, c, mode) {
    const low = -1.15 - (s.h - 1.05);
    const exit = mode === 'uncoupler' ? s.x : 3.1;
    if (c < 0.18) dummy.position.set(s.pump, mix(low, s.h, c / 0.18), 0.5);
    else if (c < 0.62) dummy.position.set(mix(s.pump, exit, (c - 0.18) / 0.44), s.h, mix(0.5, mode === 'uncoupler' ? s.z : 0.3, (c - 0.18) / 0.3));
    else if (c < 0.78) dummy.position.set(exit, mix(s.h, low, (c - 0.62) / 0.16), mode === 'uncoupler' ? s.z : 0.3);
    else dummy.position.set(mix(exit, s.pump, (c - 0.78) / 0.22), low, mix(s.z, 0.5, (c - 0.78) / 0.22));
  }

  function update(dt, t, state) {
    const mode = state.scenario;
    if (state.running) state.time = mode === 'cyanide' ? Math.min(1000, state.time + dt * 70) : (state.time + dt * 70) % 1000;
    const clock = state.time / 1000;
    // Cyanide: the pumps stop, and the protons already on top drain away through the synthase
    const left = mode === 'cyanide' ? Math.max(0, 1 - clock * 1.6) : 1;
    const spin = mode === 'uncoupler' ? 0 : left;

    electron.position.set(mode === 'cyanide' ? 0.75 + Math.sin(t * 8) * 0.06 : -3.2 + ((clock * (mode === 'uncoupler' ? 14 : 9)) % 1) * 4.3, 0.15, 0.48);
    if (state.running) { f1.rotation.y += dt * 3.4 * spin; f0.rotation.y += dt * 3.4 * spin; }
    atpBurst.visible = spin > 0.15;
    atpBurst.scale.setScalar(1.0 + Math.sin(t * 5) * 0.25);

    seat.forEach((s, i) => {
      if (mode === 'cyanide') {
        const gone = (i / hCount - left) * 6;
        if (gone <= 0) dummy.position.set(s.x, s.h, s.z);
        else dummy.position.set(mix(s.x, 3.1, gone * 2), gone > 0.5 ? mix(s.h, -s.h - 0.2, (gone - 0.5) * 3) : s.h, mix(s.z, 0.3, gone * 2));
        if (gone > 1) dummy.position.x = mix(3.1, s.x, gone - 1);
      } else placeProton(s, (s.phase + clock * (mode === 'uncoupler' ? 6 : 4)) % 1, mode);
      dummy.updateMatrix();
      hInst.setMatrixAt(i, dummy.matrix);
    });
    hInst.instanceMatrix.needsUpdate = true;
  }

  return {
    group,
    contextPill: 'INNER MITOCHONDRIAL MEMBRANE',
    backdrop: 'radial-gradient(ellipse 65% 70% at 50% 50%, rgba(12, 62, 54, 0.55) 0%, rgba(4, 14, 16, 0.92) 72%, #020608 100%)',
    defaultState,
    scenarios: [
      { id: 'normal', label: 'Normal OxPhos' },
      { id: 'cyanide', label: 'Cyanide (Complex IV Block)' },
      { id: 'uncoupler', label: 'DNP Uncoupler (H⁺ Leak)' },
    ],
    primaryAction: {
      labelIdle: 'Resume ETC',
      labelRunning: 'Pause ETC',
      onTrigger: (s) => { s.running = !s.running; },
    },
        legend: [
      { color: '#38bdf8', label: 'Complexes I–IV' },
      { color: '#fb7185', label: 'H⁺ Protons' },
      { color: '#f59e0b', label: 'ATP Synthase' },
      { color: '#fbbf24', label: 'ATP Output' },
    ],
    guidedTour: [
      { time: 100, title: '1/4 Electron Flow', body: 'NADH feeds electrons into Complex I and FADH₂ into II. They pass along to O₂ at Complex IV.' },
      { time: 400, title: '2/4 Proton-Motive Force', body: 'Complexes I, III and IV use that energy to push H⁺ up into the intermembrane space. Complex II pumps none.' },
      { time: 700, title: '3/4 F₀/F₁ Rotor', body: 'H⁺ can only fall back through ATP synthase. The flow spins it, and the spin makes ATP.' },
      { time: 950, title: '4/4 Poisons & Uncouplers', body: 'Try the other two buttons. Cyanide stops the electrons; an uncoupler lets H⁺ leak back anywhere, giving heat instead of ATP.' },
    ],
    cameraPresets: [{ position: [0, 1.4, 8.0], target: [0, -0.2, 0] }],
    getStageInfo: (s) => s.scenario === 'normal' ? null : { title: s.scenario === 'cyanide' ? 'Complex IV Blocked' : 'Proton Gradient Dissipated', body: s.scenario === 'cyanide' ? 'Cyanide binds Fe³⁺ in Complex IV, halting e⁻ flow and ATP.' : 'Uncoupler leaks H⁺ back into matrix, generating heat instead of ATP.' },
    getTelemetry: (s) => [
      { val: s.scenario === 'normal' ? 'Made' : s.scenario === 'cyanide' ? 'Stops' : 'None, heat instead', lbl: 'ATP' },
      { val: s.scenario === 'cyanide' ? 'Stops' : s.scenario === 'uncoupler' ? 'Faster' : 'Normal', lbl: 'O₂ use' },
    ],
    applyState: () => {},
    update,
  };
}
