import * as THREE from 'three';
import { tagInfo } from '../engine/GeometryHelpers.js';
import { getOrganicBumpTexture } from '../engine/ProceduralTextures.js';

export function createKinesinSim() {
  const group = new THREE.Group();
  const bump = getOrganicBumpTexture('mt');

  // 13-protofilament Microtubule (instanced tubulin dimers)
  const mtCount = 13 * 16;
  const mtGeo = new THREE.SphereGeometry(0.16, 12, 10);
  const mtMat = new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, bumpMap: bump, bumpScale: 0.03, roughness: 0.28, clearcoat: 0.5 });
  const mtInst = new THREE.InstancedMesh(mtGeo, mtMat, mtCount);
  const dummy = new THREE.Object3D();
  let idx = 0;
  for (let x = 0; x < 16; x++) {
    for (let p = 0; p < 13; p++) {
      const a = (p / 13) * Math.PI * 2;
      dummy.position.set((x - 7.5) * 0.52, -0.75 + Math.cos(a) * 0.55, Math.sin(a) * 0.55);
      dummy.updateMatrix();
      mtInst.setMatrixAt(idx++, dummy.matrix);
    }
  }
  mtInst.instanceMatrix.needsUpdate = true;
  tagInfo(mtInst, '13-Protofilament Microtubule', '25 nm hollow α/β-tubulin polymer track; disassembled by Colchicine.', '#38bdf8');
  group.add(mtInst);

  // Kinesin Dimer + Secretory Vesicle
  const kinesin = new THREE.Group();
  const cargo = new THREE.Mesh(
    new THREE.SphereGeometry(0.85, 24, 20),
    new THREE.MeshPhysicalMaterial({ color: 0xfbbf24, bumpMap: bump, bumpScale: 0.04, roughness: 0.25, clearcoat: 0.6, transparent: true, opacity: 0.85 })
  );
  cargo.position.y = 1.25;
  const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.15, 10), new THREE.MeshStandardMaterial({ color: 0xa78bfa }));
  stalk.position.y = 0.6;
  const footL = new THREE.Mesh(new THREE.SphereGeometry(0.19, 14, 12), new THREE.MeshStandardMaterial({ color: 0x2dd4bf }));
  const footR = footL.clone();
  kinesin.add(cargo, stalk, footL, footR);
  tagInfo(cargo, 'Secretory Cargo Vesicle', 'Carries newly synthesized proteins (e.g. insulin) toward the (+) cell periphery.', '#fbbf24');
  tagInfo(footL, 'Kinesin Motor Head', 'Hydrolyzes 1 ATP per 8 nm step walking hand-over-hand toward the (+) end.', '#2dd4bf');
  tagInfo(footR, 'Kinesin Motor Head', 'Hydrolyzes 1 ATP per 8 nm step walking hand-over-hand toward the (+) end.', '#2dd4bf');
  group.add(kinesin);

  // Compare 3 Filaments Group (Microtubule 25nm, Braided Intermediate 10nm, Double-Helical Actin 7nm)
  const compareGroup = new THREE.Group();
  const interPts1 = [], interPts2 = [];
  for (let k = 0; k <= 36; k++) {
    const x = (k / 36 - 0.5) * 7.2;
    const a = k * 0.55;
    interPts1.push(new THREE.Vector3(x, 0.65 + Math.cos(a) * 0.1, Math.sin(a) * 0.1));
    interPts2.push(new THREE.Vector3(x, 0.65 + Math.cos(a + Math.PI) * 0.1, Math.sin(a + Math.PI) * 0.1));
  }
  const interMat = new THREE.MeshPhysicalMaterial({ color: 0xf59e0b, roughness: 0.32, clearcoat: 0.45 });
  const interFil = new THREE.Group();
  interFil.add(
    new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(interPts1), 64, 0.095, 8, false), interMat),
    new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(interPts2), 64, 0.095, 8, false), interMat)
  );
  tagInfo(interFil, 'Intermediate Filament (10 nm)', 'Braided rope-like keratin/lamin polymers providing mechanical tensile strength (no motor).', '#f59e0b');

  const actinFil = new THREE.InstancedMesh(
    new THREE.SphereGeometry(0.11, 10, 8),
    new THREE.MeshPhysicalMaterial({ color: 0x34d399, roughness: 0.25, clearcoat: 0.5 }),
    44
  );
  const aDummy = new THREE.Object3D();
  for (let i = 0; i < 44; i++) {
    const x = -3.4 + (i / 44) * 6.8;
    const a = i * 0.65 + (i % 2) * Math.PI;
    aDummy.position.set(x, 1.65 + Math.cos(a) * 0.08, Math.sin(a) * 0.08);
    aDummy.updateMatrix();
    actinFil.setMatrixAt(i, aDummy.matrix);
  }
  actinFil.instanceMatrix.needsUpdate = true;
  tagInfo(actinFil, 'Actin Microfilament (7 nm)', 'Double-helical F-actin pearl strand supporting cell cortex, cytokinesis & myosin contraction.', '#34d399');
  compareGroup.add(interFil, actinFil);
  compareGroup.visible = false;
  group.add(compareGroup);

  const defaultState = { scenario: 'normal', time: 0, running: true };

  function applyState(state) {
    const isCompare = state.scenario === 'compare';
    compareGroup.visible = isCompare;
    kinesin.visible = !isCompare;
  }

  function update(dt, t, state) {
    if (state.scenario === 'colchicine') {
      mtInst.visible = false;
      return;
    }
    mtInst.visible = true;
    if (state.scenario === 'no_atp' || state.scenario === 'compare') return;

    const walkX = -3.0 + ((t * 0.85) % 6.0);
    kinesin.position.x = walkX;
    footL.position.set(Math.sin(t * 6) * 0.26, -0.1 + Math.max(0, Math.cos(t * 6)) * 0.16, 0.18);
    footR.position.set(-Math.sin(t * 6) * 0.26, -0.1 + Math.max(0, -Math.cos(t * 6)) * 0.16, -0.18);
  }

  return {
    group,
    contextPill: '13-PROTOFILAMENT MICROTUBULE (25 nm)',
    backdrop: 'radial-gradient(ellipse 65% 70% at 50% 50%, rgba(20, 44, 82, 0.55) 0%, rgba(6, 10, 22, 0.92) 72%, #03050c 100%)',
    defaultState,
    scenarios: [
      { id: 'normal', label: 'Normal Anterograde (+)' },
      { id: 'compare', label: 'Compare 3 Filaments (25/10/7 nm)' },
      { id: 'no_atp', label: 'ATP Depleted (Locked)' },
      { id: 'colchicine', label: 'Colchicine (MT Disassembly)' },
    ],
    primaryAction: { labelIdle: 'Walk Kinesin', labelRunning: 'Pause', onTrigger: (s) => { s.running = !s.running; } },
    timelineLabels: ['(-) Centrosome', '(+) Cell Periphery'],
    legend: [
      { color: '#38bdf8', label: 'α/β-Tubulin MT' },
      { color: '#2dd4bf', label: 'Kinesin motor heads' },
      { color: '#fbbf24', label: 'Secretory vesicle' },
    ],
    guidedTour: [
      { scenario: 'normal', time: 100, title: '1/3 Microtubule Track', body: '13 protofilaments of α/β-tubulin form a hollow 25 nm highway.' },
      { scenario: 'normal', time: 500, title: '2/3 Hand-over-Hand', body: 'Kinesin hydrolyzes 1 ATP per 8 nm step toward the (+) end.' },
      { scenario: 'colchicine', time: 900, title: '3/3 Colchicine Effect', body: 'Colchicine prevents tubulin polymerization, halting vesicular transport.' },
    ],
    cameraPresets: [{ position: [0, 1.5, 7.2], target: [0, 0.2, 0] }],
    getStageInfo: (s) => s.scenario === 'normal' || s.scenario === 'compare' ? null : { title: s.scenario === 'no_atp' ? 'Rigor State' : 'Microtubule Disassembled', body: s.scenario === 'no_atp' ? 'Without ATP, kinesin heads remain locked on tubulin.' : 'Colchicine blocks tubulin assembly.' },
    getTelemetry: (s) => [
      { val: '8 nm', lbl: 'Step Size' },
      { val: s.scenario === 'normal' ? '1 ATP/step' : '0', lbl: 'Energy' },
    ],
    applyState,
    update,
  };
}
