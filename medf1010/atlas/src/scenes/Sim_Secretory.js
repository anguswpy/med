import * as THREE from 'three';
import { createGlowSprite, tagInfo } from '../engine/GeometryHelpers.js';

export function createSecretorySim() {
  const group = new THREE.Group();

  const er = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.65, 1.2, 10, 16),
    new THREE.MeshPhysicalMaterial({ color: 0x4f46e5, roughness: 0.3, clearcoat: 0.45 })
  );
  er.position.set(-2.7, 0, 0);
  tagInfo(er, 'Rough ER', 'Synthesizes preproinsulin and lysosomal hydrolases.', '#4f46e5');

  const golgi = new THREE.Group();
  golgi.position.set(-0.2, 0, 0);
  for (let i = 0; i < 4; i++) {
    const c = new THREE.Mesh(
      new THREE.TorusGeometry(0.45 + i * 0.1, 0.06, 10, 24, Math.PI),
      new THREE.MeshPhysicalMaterial({ color: 0x14b8a6, roughness: 0.25, clearcoat: 0.5 })
    );
    c.position.x = (i - 1.5) * 0.14;
    c.rotation.z = -Math.PI / 2;
    golgi.add(c);
  }
  tagInfo(golgi, 'Golgi Apparatus (M6P Tagging)', 'Adds Mannose-6-Phosphate (M6P) to target hydrolases to Lysosomes.', '#14b8a6');

  const pm = new THREE.Mesh(
    new THREE.BoxGeometry(0.22, 3.4, 2.2),
    new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, roughness: 0.25, transparent: true, opacity: 0.4 })
  );
  pm.position.set(2.8, 0, 0);
  tagInfo(pm, 'Plasma Membrane', 'Secretory vesicles fuse here via regulated exocytosis (e.g. Insulin).', '#38bdf8');

  const lyso = new THREE.Mesh(
    new THREE.SphereGeometry(0.48, 18, 16),
    new THREE.MeshPhysicalMaterial({ color: 0xf43f5e, roughness: 0.25, transparent: true, opacity: 0.6 })
  );
  lyso.position.set(0.4, -1.55, 0);
  tagInfo(lyso, 'Lysosome', 'Receives M6P-tagged acid hydrolases from the trans-Golgi network.', '#f43f5e');

  const vesicle = new THREE.Mesh(
    new THREE.SphereGeometry(0.28, 16, 14),
    new THREE.MeshPhysicalMaterial({ color: 0x34d399, emissive: 0x10b981, emissiveIntensity: 0.4 })
  );
  vesicle.add(createGlowSprite('#34d399', 0.85));
  tagInfo(vesicle, 'Transport Vesicle', 'Carries cargo from rER → Golgi → Lysosome or Plasma Membrane.', '#34d399');

  group.add(er, golgi, pm, lyso, vesicle);

  const defaultState = { scenario: 'm6p', time: 0, running: true };

  function update(dt, elapsed, state) {
    if (state.running) state.time = (state.time + dt * 95) % 1000;
    const k = state.time / 1000;
    if (state.scenario === 'm6p') {
      vesicle.material.color.setHex(0x34d399);
      if (k < 0.5) vesicle.position.set(-2.0 + k * 2 * 1.8, 0, 0);
      else vesicle.position.set(-0.2 + (k - 0.5) * 2 * 0.6, -(k - 0.5) * 2 * 1.55, 0);
    } else {
      vesicle.material.color.setHex(state.scenario === 'icell' ? 0xf43f5e : 0xfbbf24);
      vesicle.position.set(-2.0 + k * 5.6, Math.sin(k * Math.PI) * 0.35, 0);
    }
  }

  return {
    group,
    contextPill: 'VESICULAR SECRETORY PATHWAY & M6P SORTING',
    defaultState,
    scenarios: [
      { id: 'm6p', label: 'Normal M6P Sorting' },
      { id: 'icell', label: 'I-Cell Disease (No M6P)' },
      { id: 'insulin', label: 'Regulated Insulin Exocytosis' },
    ],
    primaryAction: { labelIdle: 'Trace Vesicle', labelRunning: 'Pause', onTrigger: (s) => { s.running = !s.running; } },
    legend: [
      { color: '#4f46e5', label: 'Rough ER' },
      { color: '#14b8a6', label: 'Golgi' },
      { color: '#f43f5e', label: 'Lysosome' },
      { color: '#34d399', label: 'M6P Vesicle' },
    ],
    guidedTour: [
      { time: 100, title: '1/3 rER → Golgi', body: 'Proteins synthesized in rER travel in COPII vesicles to cis-Golgi.' },
      { time: 550, title: '2/3 M6P Tagging', body: 'Normal hydrolases get M6P tags and route to Lysosomes.' },
      { time: 900, title: '3/3 I-Cell Disease', body: 'Missing M6P tag causes lysosomal enzymes to be mis-sorted and secreted.' },
    ],
    cameraPresets: [{ position: [0, 1.2, 7.2], target: [0, -0.2, 0] }],
    getTelemetry: (s) => [{ val: s.scenario === 'm6p' ? 'Lysosome' : 'Secreted', lbl: 'Destination' }],
    applyState: () => {},
    update,
  };
}
