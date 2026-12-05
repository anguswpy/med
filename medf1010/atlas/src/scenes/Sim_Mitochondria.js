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
  complexes.forEach((c) => {
    const m = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.42, c.h * 0.55, 10, 18),
      new THREE.MeshPhysicalMaterial({ color: c.color, bumpMap: bump, bumpScale: 0.03, roughness: 0.25, clearcoat: 0.6 })
    );
    m.position.set(c.x, 0, 0);
    tagInfo(m, c.name, 'Transfers electrons toward O₂ while contributing to the proton-motive force.', '#38bdf8');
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
  const defaultState = { scenario: 'normal', time: 500, running: true };

  function update(dt, t, state) {
    if (state.scenario === 'normal') {
      electron.position.set(-3.2 + ((t * 0.65) % 1) * 4.3, 0.15, 0.48);
      f1.rotation.y += dt * 3.4;
      f0.rotation.y += dt * 3.4;
      atpBurst.visible = true;
      atpBurst.scale.setScalar(1.0 + Math.sin(t * 5) * 0.25);
    } else if (state.scenario === 'cyanide') {
      electron.position.set(0.75 + Math.sin(t * 8) * 0.08, 0.15, 0.48);
      atpBurst.visible = false;
    } else {
      electron.position.set(-3.2 + ((t * 0.85) % 1) * 4.3, 0.15, 0.48);
      atpBurst.visible = false;
    }

    for (let i = 0; i < hCount; i++) {
      const cyc = (t * 0.6 + i * 0.13) % 1;
      const x = -3.4 + (i / hCount) * 6.8;
      let y = 1.2 + Math.sin(t * 2 + i) * 0.2;
      if (state.scenario === 'uncoupler') y = 1.4 - cyc * 2.6;
      else if (state.scenario === 'normal' && i % 5 === 0) {
        dummy.position.set(3.1, 1.3 - cyc * 2.7, 0.25);
        dummy.updateMatrix();
        hInst.setMatrixAt(i, dummy.matrix);
        continue;
      }
      dummy.position.set(x, y, (Math.cos(i) * 0.9));
      dummy.updateMatrix();
      hInst.setMatrixAt(i, dummy.matrix);
    }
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
    timelineLabels: ['Low ΔpH', 'Peak ATP'],
    legend: [
      { color: '#38bdf8', label: 'Complexes I–IV' },
      { color: '#fb7185', label: 'H⁺ Protons' },
      { color: '#f59e0b', label: 'ATP Synthase' },
      { color: '#fbbf24', label: 'ATP Output' },
    ],
    guidedTour: [
      { time: 100, title: '1/4 Electron Flow', body: 'NADH/FADH₂ donate e⁻ to Complexes I–IV, driving proton pumping.' },
      { time: 400, title: '2/4 Proton-Motive Force', body: 'H⁺ accumulates in the intermembrane space, creating an electrochemical gradient.' },
      { time: 700, title: '3/4 F₀/F₁ Rotor', body: 'H⁺ flows back through F₀, spinning the rotor to synthesize ATP at F₁.' },
      { time: 950, title: '4/4 Poisons & Uncouplers', body: 'Cyanide blocks Complex IV (halting O₂ & ATP); uncouplers leak H⁺ as heat.' },
    ],
    cameraPresets: [{ position: [0, 1.4, 8.0], target: [0, -0.2, 0] }],
    getStageInfo: (s) => s.scenario === 'normal' ? null : { title: s.scenario === 'cyanide' ? 'Complex IV Blocked' : 'Proton Gradient Dissipated', body: s.scenario === 'cyanide' ? 'Cyanide binds Fe³⁺ in Complex IV, halting e⁻ flow and ATP.' : 'Uncoupler leaks H⁺ back into matrix, generating heat instead of ATP.' },
    getTelemetry: (s) => [
      { val: s.scenario === 'normal' ? '32 ATP' : '0 ATP', lbl: 'OxPhos Yield' },
      { val: s.scenario === 'cyanide' ? '0%' : '100%', lbl: 'O₂ Consumption' },
    ],
    applyState: () => {},
    update,
  };
}
