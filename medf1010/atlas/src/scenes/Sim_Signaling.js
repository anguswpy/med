import * as THREE from 'three';
import { createGlowSprite, tagInfo } from '../engine/GeometryHelpers.js';

export function createSignalingSim() {
  const group = new THREE.Group();

  const membrane = new THREE.Mesh(
    new THREE.BoxGeometry(9.0, 0.35, 3.0),
    new THREE.MeshPhysicalMaterial({ color: 0x1e293b, roughness: 0.3, transparent: true, opacity: 0.68 })
  );
  group.add(membrane);

  // Left: Continuous Serpentine 7-TM GPCR
  const gpcrGroup = new THREE.Group();
  gpcrGroup.position.set(-2.2, 0, 0);
  const gpcrPts = [];
  for (let i = 0; i < 7; i++) {
    const x = (i - 3) * 0.24;
    const z = Math.sin(i * 0.9) * 0.22;
    const topY = 0.78;
    const botY = -0.78;
    if (i % 2 === 0) {
      gpcrPts.push(new THREE.Vector3(x, botY, z), new THREE.Vector3(x, topY, z));
    } else {
      gpcrPts.push(new THREE.Vector3(x, topY, z), new THREE.Vector3(x, botY, z));
    }
  }
  const gpcrCurve = new THREE.CatmullRomCurve3(gpcrPts);
  const gpcrMesh = new THREE.Mesh(
    new THREE.TubeGeometry(gpcrCurve, 120, 0.085, 12, false),
    new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, roughness: 0.24, clearcoat: 0.65 })
  );
  tagInfo(gpcrMesh, 'β-Adrenergic Receptor (GPCR)', '7-transmembrane serpentine receptor activating Gαs → Adenylyl Cyclase → cAMP → PKA (rapid).', '#38bdf8');
  gpcrGroup.add(gpcrMesh);
  const gAlpha = new THREE.Mesh(new THREE.SphereGeometry(0.28, 16, 14), new THREE.MeshPhysicalMaterial({ color: 0x2dd4bf, emissive: 0x14b8a6, emissiveIntensity: 0.35 }));
  gAlpha.position.set(0, -1.05, 0);
  const ac = new THREE.Mesh(new THREE.BoxGeometry(0.6, 1.1, 0.6), new THREE.MeshPhysicalMaterial({ color: 0x6366f1 }));
  ac.position.set(1.4, -0.2, 0);
  const campBurst = createGlowSprite('#34d399', 1.25);
  campBurst.position.set(1.4, -1.5, 0);
  gpcrGroup.add(gAlpha, ac, campBurst);

  // Right: Insulin RTK Dimer
  const rtkGroup = new THREE.Group();
  rtkGroup.position.set(2.2, 0, 0);
  const rtk1 = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 2.0, 12), new THREE.MeshPhysicalMaterial({ color: 0xf43f5e, roughness: 0.25, clearcoat: 0.6 }));
  const rtk2 = rtk1.clone();
  rtk1.position.set(-0.45, 0, 0);
  rtk2.position.set(0.45, 0, 0);
  tagInfo(rtkGroup, 'Insulin Receptor (RTK)', 'Single-TM receptor; insulin induces dimerization & Tyr autophosphorylation → Ras/MAPK & PI3K.', '#f43f5e');
  const p1 = createGlowSprite('#fbbf24', 0.9); p1.position.set(-0.32, -1.0, 0);
  const p2 = createGlowSprite('#fbbf24', 0.9); p2.position.set(0.32, -1.0, 0);
  rtkGroup.add(rtk1, rtk2, p1, p2);

  group.add(gpcrGroup, rtkGroup);

  const defaultState = { scenario: 'compare', time: 0, running: true };

  function applyState(state) {
    gpcrGroup.visible = state.scenario === 'compare' || state.scenario === 'gpcr';
    rtkGroup.visible = state.scenario === 'compare' || state.scenario === 'rtk';
    gpcrGroup.position.x = state.scenario === 'gpcr' ? -0.6 : -2.2;
    rtkGroup.position.x = state.scenario === 'rtk' ? 0 : 2.2;
  }

  function update(dt, t) {
    const k = (t * 0.7) % 1;
    gAlpha.position.x = THREE.MathUtils.lerp(0, 1.35, Math.sin(k * Math.PI));
    campBurst.scale.setScalar(0.7 + Math.abs(Math.sin(t * 4)) * 0.65);

    const dist = 0.24 + Math.abs(Math.cos(t * 1.4)) * 0.22;
    rtk1.position.x = -dist;
    rtk2.position.x = dist;
    p1.visible = dist < 0.34;
    p2.visible = dist < 0.34;
  }

  return {
    group,
    contextPill: 'PLASMA MEMBRANE SIGNAL TRANSDUCTION',
    backdrop: 'radial-gradient(ellipse 65% 70% at 50% 50%, rgba(44, 20, 72, 0.55) 0%, rgba(10, 6, 22, 0.92) 72%, #04020a 100%)',
    defaultState,
    scenarios: [
      { id: 'compare', label: 'Side-by-Side (GPCR vs RTK)' },
      { id: 'gpcr', label: 'β-Adrenergic (GPCR)' },
      { id: 'rtk', label: 'Insulin (RTK)' },
    ],
    primaryAction: { labelIdle: 'Trigger Cascade', labelRunning: 'Pause', onTrigger: (s) => { s.running = !s.running; } },
    timelineLabels: ['Resting', 'Amplified'],
    legend: [
      { color: '#38bdf8', label: '7-TM GPCR' },
      { color: '#34d399', label: 'cAMP Burst' },
      { color: '#f43f5e', label: 'Insulin RTK' },
      { color: '#fbbf24', label: 'p-Tyr Sites' },
    ],
    guidedTour: [
      { time: 100, title: '1/3 Receptor Structure', body: 'GPCRs have 7-TM domains; RTKs are single-TM dimers.' },
      { time: 500, title: '2/3 Activation', body: 'GPCR activates Gαs-GTP → AC → cAMP; RTK dimerizes & autophosphorylates Tyr.' },
      { time: 900, title: '3/3 Response Time', body: 'GPCR responses are rapid (seconds); RTK responses take minutes–hours.' },
    ],
    cameraPresets: [{ position: [0, 1.3, 9.2], target: [0, -0.2, 0] }],
    getStageInfo: () => null,
    getTelemetry: () => [
      { val: 'Seconds', lbl: 'GPCR Response' },
      { val: 'Min–Hrs', lbl: 'RTK Response' },
    ],
    applyState,
    update,
  };
}
