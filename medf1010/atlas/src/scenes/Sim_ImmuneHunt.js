import * as THREE from 'three';
import { createAntibodyY, createGlowSprite, tagInfo } from '../engine/GeometryHelpers.js';

export function createImmuneHuntSim() {
  const group = new THREE.Group();

  // Translucent Macrophage / Neutrophil body + 6 animated pseudopods + internal lysosomes
  const wbc = new THREE.Group();
  const wbcMat = new THREE.MeshPhysicalMaterial({ color: 0xe2e8f0, roughness: 0.25, clearcoat: 0.6, transparent: true, opacity: 0.42 });
  const wbcBody = new THREE.Mesh(new THREE.IcosahedronGeometry(1.3, 3), wbcMat);
  const wbcNuc = new THREE.Mesh(
    new THREE.TorusGeometry(0.34, 0.24, 14, 28, Math.PI * 1.15),
    new THREE.MeshPhysicalMaterial({ color: 0x6366f1, roughness: 0.3, emissive: 0x4338ca, emissiveIntensity: 0.35 })
  );
  wbc.add(wbcBody, wbcNuc);

  const pseudopods = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const pod = new THREE.Mesh(new THREE.SphereGeometry(0.42, 14, 12), wbcMat);
    pod.userData = { angle: a, phase: i * 1.1 };
    pod.position.set(Math.cos(a) * 1.15, Math.sin(i * 1.7) * 0.28, Math.sin(a) * 1.15);
    wbc.add(pod);
    pseudopods.push(pod);
  }

  const lysoMat = new THREE.MeshPhysicalMaterial({ color: 0xf43f5e, emissive: 0xe11d48, emissiveIntensity: 0.6 });
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    const lyso = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), lysoMat);
    lyso.position.set(Math.cos(a) * 0.72, Math.sin(a * 2) * 0.35, Math.sin(a) * 0.72);
    wbc.add(lyso);
  }

  tagInfo(wbc, 'Macrophage', 'Phagocytic white blood cell with extending pseudopods and internal lysosomes that digest engulfed bacteria.', '#6366f1');
  group.add(wbc);

  // 10 Rod-shaped Bacteria with animated flagella + evasion polysaccharide capsule
  const bactMat = new THREE.MeshPhysicalMaterial({ color: 0x34d399, roughness: 0.25, emissive: 0x059669, emissiveIntensity: 0.4 });
  const flagMat = new THREE.MeshPhysicalMaterial({ color: 0x6ee7b7, roughness: 0.3 });
  const capMat = new THREE.MeshPhysicalMaterial({ color: 0xfbbf24, roughness: 0.15, clearcoat: 0.8, transparent: true, opacity: 0.35 });
  const bacteria = [];
  for (let i = 0; i < 10; i++) {
    const b = new THREE.Group();
    const rod = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.38, 8, 12), bactMat);
    const flagCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -0.3, 0),
      new THREE.Vector3(0.08, -0.48, 0.05),
      new THREE.Vector3(-0.08, -0.66, -0.05),
      new THREE.Vector3(0.05, -0.82, 0.04),
    ]);
    const flagellum = new THREE.Mesh(new THREE.TubeGeometry(flagCurve, 12, 0.02, 6, false), flagMat);
    const capsule = new THREE.Mesh(new THREE.CapsuleGeometry(0.24, 0.44, 8, 12), capMat);
    capsule.visible = false;
    tagInfo(capsule, 'Polysaccharide Capsule', 'Slippery outer coat that blocks phagocyte recognition in Capsule Evasion.', '#fbbf24');

    const a = (i / 10) * Math.PI * 2;
    const r = 2.5 + (i % 3) * 0.65;
    b.userData = { basePos: new THREE.Vector3(Math.cos(a) * r, Math.sin(i * 1.3) * 0.8, Math.sin(a) * r), idx: i, capsule };
    b.position.copy(b.userData.basePos);
    b.add(rod, flagellum, capsule, createGlowSprite('#34d399', 0.65));
    tagInfo(b, 'Pathogenic Bacterium', 'Flagellated rod bacterium targeted by macrophages and opsonizing IgG.', '#34d399');
    group.add(b);
    bacteria.push(b);
  }

  // 12 Y-shaped IgG Antibodies
  const antibodies = [];
  for (let i = 0; i < 12; i++) {
    const ab = createAntibodyY(0x38bdf8);
    ab.position.set((Math.random() - 0.5) * 5.5, (Math.random() - 0.5) * 2.5, (Math.random() - 0.5) * 4);
    ab.visible = false;
    tagInfo(ab, 'IgG Antibody (Opsonin)', 'Y-shaped immunoglobulin that coats bacteria and binds macrophage Fc receptors.', '#38bdf8');
    group.add(ab);
    antibodies.push(ab);
  }

  const defaultState = { scenario: 'phagocytosis', time: 0, running: false };

  function applyState(state) {
    antibodies.forEach((ab) => { ab.visible = state.scenario === 'opsonization'; });
    bacteria.forEach((b) => { b.userData.capsule.visible = state.scenario === 'evasion'; });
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
    pseudopods.forEach((pod) => {
      const { angle, phase } = pod.userData;
      const ext = 1.12 + Math.sin(elapsed * 2.4 + phase) * 0.22;
      pod.position.x = Math.cos(angle) * ext;
      pod.position.z = Math.sin(angle) * ext;
    });
    wbc.rotation.y += dt * 0.2;

    const engulfed = Math.floor((state.time / 1000) * bacteria.length);
    bacteria.forEach((b, i) => {
      if (state.scenario !== 'evasion' && i < engulfed) {
        b.position.lerp(new THREE.Vector3(Math.sin(i) * 0.45, Math.cos(i) * 0.45, 0), 0.08);
        // Digested: each swallowed microbe shrinks after it is taken in
        b.scale.setScalar(Math.max(0.16, 0.62 - Math.max(0, state.time / 1000 * bacteria.length - i - 1) * 0.1));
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
        ab.lookAt(target);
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
      { color: '#6366f1', label: 'Nucleus' },
      { color: '#34d399', label: 'Bacteria' },
      { color: '#38bdf8', label: 'IgG Antibodies' },
    ],
    guidedTour: [
      { scenario: 'phagocytosis', time: 100, camera: { position: [0, 1.4, 6.8], target: [0, 0, 0] }, focus: [0, 0, 0], title: '1/3 Pathogen Detection', body: 'The macrophage feels for microbial patterns such as LPS with its pattern recognition receptors.' },
      { scenario: 'phagocytosis', time: 550, camera: { position: [1.2, 1.0, 5.2], target: [0, 0, 0] }, focus: [0.4, 0, 0], title: '2/3 Phagocytosis', body: 'It wraps around the microbe (phagosome), fuses it with lysosomes (red dots) and digests it.' },
      { scenario: 'opsonization', time: 850, camera: { position: [-1.2, 1.2, 5.6], target: [0, 0, 0] }, focus: [0, 0, 0], title: '3/3 Opsonization', body: 'IgG antibodies coat the bacteria. Their Fc stems act as handles, so eating is easier.' },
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
