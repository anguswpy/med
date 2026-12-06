import * as THREE from 'three';
import { tagInfo } from '../engine/GeometryHelpers.js';

export function createDNAHelixSim() {
  const group = new THREE.Group();
  const bpCount = 30;
  const rungs = [];

  const matA = new THREE.MeshPhysicalMaterial({ color: 0x34d399, roughness: 0.22, clearcoat: 0.55 });
  const matT = new THREE.MeshPhysicalMaterial({ color: 0xf43f5e, roughness: 0.22, clearcoat: 0.55 });
  const matG = new THREE.MeshPhysicalMaterial({ color: 0xfbbf24, roughness: 0.22, clearcoat: 0.55 });
  const matC = new THREE.MeshPhysicalMaterial({ color: 0x3b82f6, roughness: 0.22, clearcoat: 0.55 });
  const matOld = new THREE.MeshPhysicalMaterial({ color: 0xc7d2fe, roughness: 0.18, clearcoat: 0.75 });
  const matNew = new THREE.MeshPhysicalMaterial({ color: 0x5eead4, roughness: 0.18, clearcoat: 0.75, emissive: 0x14b8a6, emissiveIntensity: 0.35 });
  const seamMat = new THREE.MeshStandardMaterial({ color: 0xe0f2fe, emissive: 0x38bdf8, emissiveIntensity: 0.85 });

  const beadGeo = new THREE.SphereGeometry(0.145, 16, 12);
  const capGeo = new THREE.CapsuleGeometry(0.062, 0.36, 8, 12);
  const seamGeo = new THREE.SphereGeometry(0.052, 10, 8);

  for (let i = 0; i < bpCount; i++) {
    const y = (i - bpCount / 2) * 0.24;
    const isAT = i % 2 === 0;

    const s1 = new THREE.Mesh(beadGeo, matOld);
    const s2 = new THREE.Mesh(beadGeo, matOld);
    const s1New = new THREE.Mesh(beadGeo, matNew);
    const s2New = new THREE.Mesh(beadGeo, matNew);

    const h1 = new THREE.Mesh(capGeo, isAT ? matA : matG);
    const h2 = new THREE.Mesh(capGeo, isAT ? matT : matC);
    const h1New = new THREE.Mesh(capGeo, isAT ? matT : matC);
    const h2New = new THREE.Mesh(capGeo, isAT ? matA : matG);
    const seam = new THREE.Mesh(seamGeo, seamMat);

    tagInfo(s1, 'Template Backbone (5′→3′)', 'Alternating deoxyribose sugar & phosphate groups.', '#c7d2fe');
    tagInfo(s2, 'Template Backbone (3′→5′)', 'Antiparallel sugar-phosphate strand.', '#c7d2fe');
    tagInfo(s1New, 'New Daughter Strand', 'Newly synthesized complementary strand (semi-conservative replication).', '#5eead4');
    tagInfo(s2New, 'New Daughter Strand', 'Newly synthesized complementary strand (semi-conservative replication).', '#5eead4');
    tagInfo(h1, isAT ? 'Adenine (A)' : 'Guanine (G)', isAT ? 'Purine pairing with Thymine via 2 H-bonds.' : 'Purine pairing with Cytosine via 3 H-bonds.', isAT ? '#34d399' : '#fbbf24');
    tagInfo(h2, isAT ? 'Thymine (T)' : 'Cytosine (C)', isAT ? 'Pyrimidine pairing with Adenine via 2 H-bonds.' : 'Pyrimidine pairing with Guanine via 3 H-bonds.', isAT ? '#f43f5e' : '#3b82f6');

    group.add(s1, s2, s1New, s2New, h1, h2, h1New, h2New, seam);
    rungs.push({ y, i, s1, s2, s1New, s2New, h1, h2, h1New, h2New, seam });
  }

  // Golden Helicase Ring + Violet DNA Polymerase
  const helicase = new THREE.Mesh(
    new THREE.TorusGeometry(0.95, 0.17, 16, 36),
    new THREE.MeshPhysicalMaterial({ color: 0xf59e0b, roughness: 0.25, transparent: true, opacity: 0.85, emissive: 0xd97706, emissiveIntensity: 0.35 })
  );
  helicase.rotation.x = Math.PI / 2;
  tagInfo(helicase, 'DNA Helicase', 'Unzips the double helix by breaking hydrogen bonds between base pairs.', '#f59e0b');

  const poly = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.55, 2),
    new THREE.MeshPhysicalMaterial({ color: 0x8b5cf6, roughness: 0.28, transparent: true, opacity: 0.72, emissive: 0x6d28d9, emissiveIntensity: 0.3 })
  );
  tagInfo(poly, 'DNA Polymerase', 'Adds complementary nucleotides 5′→3′ to build new daughter strands.', '#8b5cf6');
  group.add(helicase, poly);

  // Glowing Holographic Pedestal Ring
  const pedestal = new THREE.Mesh(
    new THREE.RingGeometry(1.4, 1.58, 48),
    new THREE.MeshBasicMaterial({ color: 0x34d399, side: THREE.DoubleSide, transparent: true, opacity: 0.45 })
  );
  pedestal.rotation.x = Math.PI / 2;
  pedestal.position.y = -3.9;
  group.add(pedestal);

  const defaultState = { scenario: 'unzip', time: 350, running: false };

  function applyState(state) {
    const isUnzip = state.scenario === 'unzip' || state.scenario === 'conservative';
    helicase.visible = isUnzip;
    poly.visible = isUnzip;
    const isCons = state.scenario === 'conservative';
    rungs.forEach((r, i) => {
      const isPrimer = !isCons && i < 2;
      r.s2New.material.color.setHex(isPrimer ? 0xfbbf24 : isCons ? 0x5eead4 : 0x5eead4);
      r.h2New.material.color.setHex(isPrimer ? 0xfbbf24 : 0x5eead4);
      if (isPrimer) {
        tagInfo(r.s2New, 'RNA Primer (Primase)', 'Short RNA starter synthesized by Primase; DNA Pol III extends 5′→3′ from its 3′-OH.', '#fbbf24');
      }
    });
  }

  function update(dt, elapsed, state) {
    if (state.running && state.time < 1000) {
      state.time = Math.min(1000, state.time + dt * 85);
    }
    group.rotation.y += dt * 0.22;

    const twist = state.scenario === 'ladder' ? 0 : 0.48;
    const isUnzip = state.scenario === 'unzip' || state.scenario === 'conservative';
    const splitY = isUnzip ? -3.4 + (state.time / 1000) * 6.8 : 5.0;
    helicase.position.y = splitY;
    poly.position.set(0.65, splitY - 0.65, 0.25);

    rungs.forEach((r) => {
      const a = r.i * twist;
      const p1 = new THREE.Vector3(Math.cos(a) * 0.95, r.y, Math.sin(a) * 0.95);
      const p2 = new THREE.Vector3(Math.cos(a + Math.PI) * 0.95, r.y, Math.sin(a + Math.PI) * 0.95);
      const dir = new THREE.Vector3().subVectors(p2, p1).normalize();
      const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);

      const isForked = isUnzip && r.y < splitY;
      const spread = isForked ? Math.min(1.15, (splitY - r.y) * 0.42) : 0;

      const curP1 = p1.clone().addScaledVector(dir, -spread);
      const curP2 = p2.clone().addScaledVector(dir, spread);

      r.s1.position.copy(curP1);
      r.s2.position.copy(curP2);

      r.h1.quaternion.copy(quat);
      r.h2.quaternion.copy(quat);
      r.h1.position.copy(curP1).addScaledVector(dir, 0.45);
      r.h2.position.copy(curP2).addScaledVector(dir, -0.45);

      r.seam.visible = !isForked;
      r.seam.position.copy(curP1).add(curP2).multiplyScalar(0.5);

      const showNew = isForked && r.y < splitY - 0.4;
      r.s1New.visible = showNew;
      r.s2New.visible = showNew;
      r.h1New.visible = showNew;
      r.h2New.visible = showNew;
      if (showNew) {
        const n1 = curP1.clone().addScaledVector(dir, 1.35);
        const n2 = curP2.clone().addScaledVector(dir, -1.35);
        r.s1New.position.copy(n1);
        r.s2New.position.copy(n2);
        r.h1New.quaternion.copy(quat);
        r.h2New.quaternion.copy(quat);
        r.h1New.position.copy(n1).addScaledVector(dir, -0.45);
        r.h2New.position.copy(n2).addScaledVector(dir, 0.45);
      }
    });
  }

  return {
    group,
    contextPill: 'DNA DOUBLE HELIX & SEMI-CONSERVATIVE REPLICATION',
    defaultState,
    scenarios: [
      { id: 'unzip', label: 'Unzip & Copy' },
      { id: 'conservative', label: 'Conservative (Compare)' },
      { id: 'helix', label: 'Twist (Real Helix)' },
      { id: 'ladder', label: 'Flat Ladder' },
    ],
    primaryAction: {
      labelIdle: 'Copy the DNA',
      labelRunning: 'Pause',
      onTrigger: (s) => {
        if (s.time >= 1000) s.time = 0;
        s.running = !s.running;
      },
    },
    legend: [
      { color: '#c7d2fe', label: 'Old Template' },
      { color: '#5eead4', label: 'New Daughter' },
      { color: '#fbbf24', label: 'RNA Primer' },
      { color: '#f59e0b', label: 'Helicase' },
      { color: '#8b5cf6', label: 'Polymerase' },
    ],
    guidedTour: [
      { time: 0, title: '1/3 Double Helix', body: 'Antiparallel periwinkle backbones with complementary A–T and G–C base pairs.' },
      { time: 450, title: '2/3 Helicase Unzips', body: 'Golden Helicase parts the two strands, exposing template bases.' },
      { time: 880, title: '3/3 Two Semi-Conservative Copies', body: 'Each daughter helix keeps one old periwinkle strand + one new mint-cyan strand.' },
    ],
    cameraPresets: [{ position: [0, 0.6, 8.2], target: [0, 0, 0] }],
    getTelemetry: (s) => [
      { val: `${bpCount}`, lbl: 'Base Pairs' },
      { val: (s.scenario === 'unzip' || s.scenario === 'conservative') ? `${Math.round(s.time / 10)}%` : '0%', lbl: 'Copied' },
      { val: "5'→3'", lbl: 'Pol III Synthesis' },
      { val: "3'→5'", lbl: 'Template Read' },
    ],
    applyState,
    update,
  };
}
