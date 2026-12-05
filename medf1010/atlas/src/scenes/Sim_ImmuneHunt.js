import * as THREE from 'three';
import { createAntibodyY, createGlowSprite, tagInfo } from '../engine/GeometryHelpers.js';

export function createImmuneHuntSim() {
  const group = new THREE.Group();

  // Translucent Macrophage / Neutrophil body
  const wbc = new THREE.Group();
  const wbcBody = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.35, 3),
    new THREE.MeshPhysicalMaterial({ color: 0xe2e8f0, roughness: 0.25, clearcoat: 0.6, transparent: true, opacity: 0.42 })
  );
  const wbcNuc = new THREE.Mesh(
    new THREE.TorusKnotGeometry(0.45, 0.16, 48, 12),
    new THREE.MeshPhysicalMaterial({ color: 0x6366f1, roughness: 0.3, emissive: 0x4338ca, emissiveIntensity: 0.35 })
  );
  wbc.add(wbcBody, wbcNuc);
  tagInfo(wbc, 'Macrophage / Neutrophil', 'Phagocytic white blood cell that engulfs bacteria into a phagolysosome.', '#6366f1');
  group.add(wbc);

  // 10 Rod-shaped Bacteria
  const bactMat = new THREE.MeshPhysicalMaterial({ color: 0x34d399, roughness: 0.25, emissive: 0x059669, emissiveIntensity: 0.4 });
  const bacteria = [];
  for (let i = 0; i < 10; i++) {
    const b = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.38, 8, 12), bactMat);
    const a = (i / 10) * Math.PI * 2;
    const r = 2.4 + (i % 3) * 0.7;
    b.userData = { basePos: new THREE.Vector3(Math.cos(a) * r, Math.sin(i * 1.3) * 0.8, Math.sin(a) * r), idx: i };
    b.position.copy(b.userData.basePos);
    b.add(createGlowSprite('#34d399', 0.65));
    group.add(b);
    bacteria.push(b);
  }

  // 12 Y-shaped IgG Antibodies
  const antibodies = [];
  for (let i = 0; i < 12; i++) {
    const ab = createAntibodyY(0x38bdf8);
    ab.position.set((Math.random() - 0.5) * 5.5, (Math.random() - 0.5) * 2.5, (Math.random() - 0.5) * 4);
    ab.visible = false;
    group.add(ab);
    antibodies.push(ab);
  }

  const defaultState = { scenario: 'phagocytosis', time: 0, running: false };

  function applyState(state) {
    antibodies.forEach((ab) => { ab.visible = state.scenario === 'opsonization'; });
  }

  function update(dt, elapsed, state) {
    if (state.running && state.time < 1000) {
      state.time = Math.min(1000, state.time + dt * 75);
    }
    wbcBody.scale.set(
      1 + Math.sin(elapsed * 2.2) * 0.06,
      1 + Math.cos(elapsed * 1.9) * 0.06,
      1 + Math.sin(elapsed * 2.5) * 0.06
    );
    wbc.rotation.y += dt * 0.2;

    const engulfed = Math.floor((state.time / 1000) * bacteria.length);
    bacteria.forEach((b, i) => {
      if (state.scenario !== 'evasion' && i < engulfed) {
        b.position.lerp(new THREE.Vector3(Math.sin(i) * 0.4, Math.cos(i) * 0.4, 0), 0.08);
        b.scale.setScalar(0.65);
      } else {
        const bp = b.userData.basePos;
        b.position.set(bp.x + Math.sin(elapsed * 1.5 + i) * 0.3, bp.y + Math.cos(elapsed * 1.2 + i) * 0.2, bp.z);
        b.scale.setScalar(1.0);
      }
      b.rotation.z += dt * 1.5;
    });

    if (state.scenario === 'opsonization') {
      antibodies.forEach((ab, i) => {
        const target = bacteria[i % bacteria.length].position;
        ab.position.lerp(target, 0.04);
      });
    }
  }

  return {
    group,
    contextPill: 'INNATE & ADAPTIVE IMMUNE DEFENSE',
    defaultState,
    scenarios: [
      { id: 'phagocytosis', label: 'Innate Phagocytosis' },
      { id: 'opsonization', label: 'Antibody Opsonization' },
      { id: 'evasion', label: 'Capsule Evasion' },
    ],
    primaryAction: {
      labelIdle: 'Hunt Pathogens',
      labelRunning: 'Pause',
      onTrigger: (s) => {
        if (s.time >= 1000) s.time = 0;
        s.running = !s.running;
      },
    },
    legend: [
      { color: '#e2e8f0', label: 'Macrophage' },
      { color: '#6366f1', label: 'Multi-lobed nucleus' },
      { color: '#34d399', label: 'Bacteria' },
      { color: '#38bdf8', label: 'IgG Antibodies' },
    ],
    guidedTour: [
      { time: 0, title: '1/3 Pathogen Detection', body: 'Macrophages & Neutrophils detect bacterial PAMPs via pattern-recognition receptors.' },
      { time: 500, title: '2/3 Phagocytosis', body: 'Pseudopods engulf bacteria into a phagosome that fuses with lysosomes.' },
      { time: 920, title: '3/3 Opsonization', body: 'B-cell IgG antibodies coat bacteria, accelerating phagocytosis.' },
    ],
    cameraPresets: [{ position: [0, 1.5, 7.6], target: [0, 0, 0] }],
    getTelemetry: (s) => {
      const eng = s.scenario === 'evasion' ? 0 : Math.floor((s.time / 1000) * bacteria.length);
      return [
        { val: eng, lbl: 'Engulfed' },
        { val: bacteria.length - eng, lbl: 'Free Pathogens' },
        { val: s.scenario === 'opsonization' ? 12 : 0, lbl: 'IgG Bound' },
      ];
    },
    applyState,
    update,
  };
}
