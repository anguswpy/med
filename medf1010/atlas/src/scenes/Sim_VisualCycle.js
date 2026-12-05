import * as THREE from 'three';
import { createAtom, createBond, createGlowSprite, tagInfo } from '../engine/GeometryHelpers.js';

export function createVisualCycleSim() {
  const group = new THREE.Group();

  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2;
    const tm = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.18, 2.5, 12),
      new THREE.MeshPhysicalMaterial({ color: 0x8b5cf6, roughness: 0.25, transparent: true, opacity: 0.52 })
    );
    tm.position.set(Math.cos(a) * 1.15, 0, Math.sin(a) * 1.15);
    group.add(tm);
  }

  const rA = createAtom('C', 0.2, 0.4); rA.position.set(-0.5, 0, 0);
  const rB = createAtom('C', 0.2, 0.4); rB.position.set(0, 0, 0);
  tagInfo(rB, 'Retinal Chromophore', 'Vitamin A derivative; photon isomerizes 11-cis retinal to all-trans retinal.', '#fbbf24');
  const rC = createAtom('O', 0.22, 0.5); rC.position.set(0.55, 0.4, 0);
  const b1 = createBond(rA.position, rB.position, 0.06, 0xfbbf24);
  const b2 = createBond(rB.position, rC.position, 0.06, 0xfbbf24);
  const photon = createGlowSprite('#fde047', 1.3);
  photon.position.set(0, 2.2, 0);
  group.add(rA, rB, rC, b1, b2, photon);

  const defaultState = { scenario: 'cis', time: 0, running: false };

  function applyState(state) {
    const isTrans = state.scenario === 'trans' || state.time > 500;
    rC.position.set(0.65, isTrans ? 0 : 0.42, 0);
    b2.position.copy(rB.position).add(rC.position).multiplyScalar(0.5);
    const dir = new THREE.Vector3().subVectors(rC.position, rB.position).normalize();
    b2.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    photon.visible = isTrans;
  }

  function update(dt, elapsed, state) {
    group.rotation.y += dt * 0.2;
    if (state.running && state.time < 1000) {
      state.time = Math.min(1000, state.time + dt * 150);
      applyState(state);
    }
    photon.position.y = 2.2 - ((elapsed * 1.1) % 2.2);
  }

  return {
    group,
    contextPill: 'RHODOPSIN VISUAL CYCLE (VITAMIN A)',
    defaultState,
    scenarios: [
      { id: 'cis', label: '11-cis Retinal (Dark)' },
      { id: 'trans', label: 'all-trans Retinal (Light)' },
    ],
    primaryAction: {
      labelIdle: 'Trigger Photon',
      labelRunning: 'Pause',
      onTrigger: (s) => { s.time = 0; s.running = !s.running; },
    },
    legend: [
      { color: '#8b5cf6', label: '7-TM Opsin' },
      { color: '#fbbf24', label: 'Retinal' },
      { color: '#fde047', label: 'Photon' },
    ],
    guidedTour: [
      { time: 0, title: '1/2 11-cis Retinal', body: 'In the dark, bent 11-cis retinal sits inside 7-TM Opsin.' },
      { time: 800, title: '2/2 Photon Isomerization', body: 'Light isomerizes 11-cis to all-trans retinal, firing a visual nerve impulse.' },
    ],
    cameraPresets: [{ position: [0, 1.4, 5.8], target: [0, 0, 0] }],
    getTelemetry: (s) => [{ val: s.scenario === 'trans' || s.time > 500 ? 'all-trans' : '11-cis', lbl: 'Isomer' }],
    applyState,
    update,
  };
}
