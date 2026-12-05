import * as THREE from 'three';
import { tagInfo } from '../engine/GeometryHelpers.js';

export function createDNAHelixSim() {
  const group = new THREE.Group();
  const bpCount = 26;
  const rungs = [];

  const matA = new THREE.MeshPhysicalMaterial({ color: 0x34d399, roughness: 0.25, clearcoat: 0.5 });
  const matT = new THREE.MeshPhysicalMaterial({ color: 0xfb7185, roughness: 0.25, clearcoat: 0.5 });
  const matG = new THREE.MeshPhysicalMaterial({ color: 0xfbbf24, roughness: 0.25, clearcoat: 0.5 });
  const matC = new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, roughness: 0.25, clearcoat: 0.5 });
  const matBack1 = new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, roughness: 0.22, clearcoat: 0.65 });
  const matBack2 = new THREE.MeshPhysicalMaterial({ color: 0xa78bfa, roughness: 0.22, clearcoat: 0.65 });

  for (let i = 0; i < bpCount; i++) {
    const y = (i - bpCount / 2) * 0.26;
    const a = i * 0.54;
    const p1 = new THREE.Vector3(Math.cos(a) * 0.95, y, Math.sin(a) * 0.95);
    const p2 = new THREE.Vector3(Math.cos(a + Math.PI) * 0.95, y, Math.sin(a + Math.PI) * 0.95);

    const s1 = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 10), matBack1);
    const s2 = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 10), matBack2);
    s1.position.copy(p1);
    s2.position.copy(p2);

    const isAT = i % 2 === 0;
    const half1 = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.9, 10), isAT ? matA : matG);
    const half2 = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.9, 10), isAT ? matT : matC);

    const dir = new THREE.Vector3().subVectors(p2, p1).normalize();
    const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    half1.quaternion.copy(quat);
    half2.quaternion.copy(quat);

    group.add(s1, s2, half1, half2);
    rungs.push({ s1, s2, half1, half2, p1, p2, dir, isAT });
  }

  // Helicase Ring
  const helicase = new THREE.Mesh(
    new THREE.TorusGeometry(0.95, 0.16, 14, 32),
    new THREE.MeshPhysicalMaterial({ color: 0xf43f5e, roughness: 0.25, emissive: 0xe11d48, emissiveIntensity: 0.35 })
  );
  helicase.rotation.x = Math.PI / 2;
  tagInfo(helicase, 'DNA Helicase', 'Ring enzyme that unzips the double helix by breaking H-bonds between base pairs.', '#f43f5e');
  group.add(helicase);

  const defaultState = { scenario: 'fork', time: 320, running: false };

  function applyState(state) {
    helicase.visible = state.scenario === 'fork';
  }

  function update(dt, elapsed, state) {
    if (state.running && state.time < 1000) {
      state.time = Math.min(1000, state.time + dt * 90);
    }
    group.rotation.y += dt * 0.22;

    const splitY = state.scenario === 'fork' ? -3.2 + (state.time / 1000) * 6.4 : 5.0;
    helicase.position.y = splitY;

    rungs.forEach((r) => {
      const open = state.scenario === 'fork' && r.p1.y < splitY ? Math.min(1.2, (splitY - r.p1.y) * 0.45) : 0;
      const curP1 = r.p1.clone().addScaledVector(r.dir, -open);
      const curP2 = r.p2.clone().addScaledVector(r.dir, open);
      r.s1.position.copy(curP1);
      r.s2.position.copy(curP2);
      r.half1.position.copy(curP1).addScaledVector(r.dir, 0.45);
      r.half2.position.copy(curP2).addScaledVector(r.dir, -0.45);
    });
  }

  return {
    group,
    contextPill: 'DNA DOUBLE HELIX & REPLICATION FORK',
    defaultState,
    scenarios: [
      { id: 'fork', label: 'Replication Fork (Unzip)' },
      { id: 'helix', label: 'Double Helix (Grooves)' },
    ],
    primaryAction: {
      labelIdle: 'Unzip DNA',
      labelRunning: 'Pause',
      onTrigger: (s) => {
        if (s.time >= 1000) s.time = 0;
        s.running = !s.running;
      },
    },
    legend: [
      { color: '#38bdf8', label: '5′→3′ Backbone' },
      { color: '#a78bfa', label: '3′→5′ Backbone' },
      { color: '#34d399', label: 'A–T (2 H-bonds)' },
      { color: '#fbbf24', label: 'G–C (3 H-bonds)' },
    ],
    guidedTour: [
      { time: 0, title: '1/3 Antiparallel Helix', body: 'Sugar-phosphate backbones run 5′→3′ and 3′→5′, forming Major & Minor grooves.' },
      { time: 450, title: '2/3 Helicase Unzipping', body: 'DNA Helicase breaks H-bonds between complementary A–T and G–C base pairs.' },
      { time: 900, title: '3/3 Semi-Conservative', body: 'Each parent strand serves as a template for a new complementary daughter strand.' },
    ],
    cameraPresets: [{ position: [0, 0.5, 7.8], target: [0, 0, 0] }],
    getTelemetry: (s) => [
      { val: `${bpCount}`, lbl: 'Base Pairs' },
      { val: s.scenario === 'fork' ? `${Math.round(s.time / 10)}%` : '0%', lbl: 'Unzipped' },
    ],
    applyState,
    update,
  };
}
