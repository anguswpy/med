import * as THREE from 'three';
import { createGlowSprite, tagInfo } from '../engine/GeometryHelpers.js';

export function createSignalingSim() {
  const group = new THREE.Group();
  const dummy = new THREE.Object3D();

  // 1. Phospholipid Bilayer Cross-Section (hydrophobic core + 100 instanced heads)
  const memCore = new THREE.Mesh(
    new THREE.BoxGeometry(9.6, 0.72, 2.8),
    new THREE.MeshPhysicalMaterial({ color: 0x0f172a, roughness: 0.35, transparent: true, opacity: 0.52 })
  );
  const headInst = new THREE.InstancedMesh(
    new THREE.SphereGeometry(0.11, 10, 8),
    new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, roughness: 0.25, clearcoat: 0.6 }),
    100
  );
  let idx = 0;
  for (let x = -4.5; x <= 4.5; x += 0.45) {
    for (const y of [0.42, -0.42]) {
      if (idx >= 100) break;
      dummy.position.set(x, y, (idx % 3 - 1) * 0.7);
      dummy.updateMatrix();
      headInst.setMatrixAt(idx++, dummy.matrix);
    }
  }
  headInst.instanceMatrix.needsUpdate = true;
  tagInfo(memCore, 'Plasma Membrane Bilayer', 'Amphipathic phospholipid barrier separating extracellular ligands from cytosolic effectors.', '#38bdf8');
  group.add(memCore, headInst);

  // 2. Left: β-Adrenergic GPCR + Epinephrine + Gαs/Gβγ + Sculpted Adenylyl Cyclase + cAMP + PKA
  const gpcrGroup = new THREE.Group();
  gpcrGroup.position.set(-2.3, 0, 0);

  const gpcrPts = [];
  for (let i = 0; i < 7; i++) {
    const x = (i - 3) * 0.22;
    const z = Math.sin(i * 0.9) * 0.22;
    gpcrPts.push(new THREE.Vector3(x, i % 2 === 0 ? -0.78 : 0.78, z), new THREE.Vector3(x, i % 2 === 0 ? 0.78 : -0.78, z));
  }
  const gpcrMesh = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(gpcrPts), 120, 0.085, 12, false),
    new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, roughness: 0.22, clearcoat: 0.65 })
  );
  tagInfo(gpcrMesh, 'β-Adrenergic Receptor (GPCR)', '7-transmembrane serpentine receptor activating Gαs → Adenylyl Cyclase → cAMP → PKA.', '#38bdf8');

  const epi = new THREE.Mesh(
    new THREE.DodecahedronGeometry(0.18, 0),
    new THREE.MeshPhysicalMaterial({ color: 0xfbbf24, emissive: 0xd97706, emissiveIntensity: 0.45 })
  );
  epi.position.set(0, 1.15, 0);
  tagInfo(epi, 'Epinephrine (Ligand)', 'First messenger hormone binding the extracellular pocket of the β-adrenergic GPCR.', '#fbbf24');

  const gAlpha = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.26, 2),
    new THREE.MeshPhysicalMaterial({ color: 0x2dd4bf, emissive: 0x14b8a6, emissiveIntensity: 0.35 })
  );
  gAlpha.position.set(0, -1.05, 0);
  tagInfo(gAlpha, 'Gαs-GTP Subunit', 'Exchanges GDP for GTP upon receptor activation and slides to activate Adenylyl Cyclase.', '#2dd4bf');

  // Sculpted Multi-Lobed Adenylyl Cyclase (2 TM bundles + 2 catalytic lobes)
  const acGroup = new THREE.Group();
  acGroup.position.set(1.55, 0, 0);
  const acMat = new THREE.MeshPhysicalMaterial({ color: 0x6366f1, roughness: 0.25, clearcoat: 0.55 });
  const acTM1 = new THREE.Mesh(new THREE.CapsuleGeometry(0.16, 0.85, 8, 12), acMat);
  acTM1.position.x = -0.16;
  const acTM2 = acTM1.clone(); acTM2.position.x = 0.16;
  const acLobe1 = new THREE.Mesh(new THREE.SphereGeometry(0.28, 16, 12), acMat);
  acLobe1.position.set(-0.18, -0.78, 0);
  const acLobe2 = acLobe1.clone(); acLobe2.position.x = 0.18;
  acGroup.add(acTM1, acTM2, acLobe1, acLobe2);
  tagInfo(acGroup, 'Adenylyl Cyclase', 'Membrane enzyme converting ATP into the second messenger cAMP.', '#6366f1');

  // 20 Instanced cAMP spheres
  const campCount = 20;
  const campInst = new THREE.InstancedMesh(
    new THREE.SphereGeometry(0.065, 8, 8),
    new THREE.MeshStandardMaterial({ color: 0x34d399, emissive: 0x10b981, emissiveIntensity: 0.8 }),
    campCount
  );
  tagInfo(campInst, 'cAMP (Second Messenger)', 'Diffusible intracellular messenger that activates Protein Kinase A (PKA).', '#34d399');

  // PKA Tetramer below
  const pka = new THREE.Mesh(
    new THREE.TorusKnotGeometry(0.26, 0.08, 48, 10),
    new THREE.MeshPhysicalMaterial({ color: 0x10b981, roughness: 0.25, emissive: 0x059669, emissiveIntensity: 0.3 })
  );
  pka.position.set(1.55, -1.95, 0);
  tagInfo(pka, 'Protein Kinase A (PKA)', 'Activated by cAMP to phosphorylate target enzymes on Ser/Thr residues.', '#10b981');

  gpcrGroup.add(gpcrMesh, epi, gAlpha, acGroup, campInst, pka);

  // 3. Right: Sculpted Insulin RTK Dimer + Insulin + 6 p-Tyr Sites
  const rtkGroup = new THREE.Group();
  rtkGroup.position.set(2.3, 0, 0);
  const rtkMat = new THREE.MeshPhysicalMaterial({ color: 0xf43f5e, roughness: 0.24, clearcoat: 0.6 });

  function makeRTKMonomer(side) {
    const m = new THREE.Group();
    const ecto = new THREE.Mesh(new THREE.SphereGeometry(0.28, 16, 12), rtkMat);
    ecto.scale.set(1.2, 0.75, 0.8);
    ecto.position.set(side * 0.1, 0.92, 0);
    const tm = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 1.35, 12), rtkMat);
    const kinase = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, 0.45, 8, 12), rtkMat);
    kinase.position.y = -0.95;
    m.add(ecto, tm, kinase);
    return m;
  }
  const rtk1 = makeRTKMonomer(-1);
  const rtk2 = makeRTKMonomer(1);
  rtk1.position.x = -0.45;
  rtk2.position.x = 0.45;

  const insulin = new THREE.Mesh(
    new THREE.SphereGeometry(0.2, 16, 12),
    new THREE.MeshPhysicalMaterial({ color: 0xfde047, emissive: 0xfacc15, emissiveIntensity: 0.45 })
  );
  insulin.position.set(0, 1.25, 0);
  tagInfo(insulin, 'Insulin (Ligand)', 'Peptide hormone inducing RTK dimerization and tyrosine autophosphorylation.', '#fde047');

  const pSites = [];
  for (let i = 0; i < 6; i++) {
    const p = createGlowSprite('#fbbf24', 0.45);
    p.position.set(i < 3 ? -0.32 : 0.32, -0.78 - (i % 3) * 0.22, 0.18);
    rtkGroup.add(p);
    pSites.push(p);
  }
  tagInfo(rtkGroup, 'Insulin Receptor (RTK)', 'Single-TM dimer; autophosphorylates Tyr residues to trigger Ras/MAPK & PI3K (min–hrs).', '#f43f5e');
  rtkGroup.add(rtk1, rtk2, insulin);

  group.add(gpcrGroup, rtkGroup);

  const defaultState = { scenario: 'compare', time: 500, running: true };

  function applyState(state) {
    gpcrGroup.visible = state.scenario === 'compare' || state.scenario === 'gpcr';
    rtkGroup.visible = state.scenario === 'compare' || state.scenario === 'rtk';
    gpcrGroup.position.x = state.scenario === 'gpcr' ? -0.7 : -2.3;
    rtkGroup.position.x = state.scenario === 'rtk' ? 0 : 2.3;
  }

  function update(dt, t, state) {
    if (state.running) state.time = (state.time + dt * 75) % 1000;
    const k = (t * 0.65) % 1;
    epi.position.y = 0.92 + Math.abs(Math.sin(t * 2)) * 0.35;
    gAlpha.position.x = THREE.MathUtils.lerp(0, 1.45, Math.sin(k * Math.PI));

    for (let i = 0; i < campCount; i++) {
      const cyc = (t * 0.9 + i * 0.11) % 1;
      dummy.position.set(1.55 + Math.sin(i * 2.1) * 0.45 * cyc, -0.9 - cyc * 1.0, Math.cos(i * 1.7) * 0.35 * cyc);
      dummy.scale.setScalar(1 - cyc * 0.4);
      dummy.updateMatrix();
      campInst.setMatrixAt(i, dummy.matrix);
    }
    campInst.instanceMatrix.needsUpdate = true;

    const dist = 0.24 + Math.abs(Math.cos(t * 1.4)) * 0.24;
    rtk1.position.x = -dist;
    rtk2.position.x = dist;
    insulin.position.y = 0.95 + (dist - 0.24) * 1.6;
    pSites.forEach((p) => { p.visible = dist < 0.34; });
  }

  return {
    group,
    contextPill: 'PLASMA MEMBRANE SIGNAL TRANSDUCTION',
    defaultState,
    scenarios: [
      { id: 'compare', label: 'Side-by-Side (GPCR vs RTK)' },
      { id: 'gpcr', label: 'β-Adrenergic (GPCR)' },
      { id: 'rtk', label: 'Insulin (RTK)' },
    ],
    primaryAction: { labelIdle: 'Trigger Cascade', labelRunning: 'Pause', onTrigger: (s) => { s.running = !s.running; } },
    legend: [
      { color: '#38bdf8', label: '7-TM GPCR' },
      { color: '#34d399', label: 'cAMP → PKA' },
      { color: '#f43f5e', label: 'Insulin RTK' },
      { color: '#fbbf24', label: 'p-Tyr / Ligands' },
    ],
    guidedTour: [
      { time: 100, title: '1/3 Receptor Structure', body: 'GPCRs have 7-TM serpentine helices; RTKs are single-TM dimers.' },
      { time: 500, title: '2/3 Second Messengers vs p-Tyr', body: 'GPCR activates Gαs → Adenylyl Cyclase → cAMP; RTK autophosphorylates Tyr.' },
      { time: 900, title: '3/3 Response Time', body: 'GPCR responses occur in seconds; RTK transcriptional/metabolic responses take min–hrs.' },
    ],
    cameraPresets: [{ position: [0, 1.3, 9.4], target: [0, -0.2, 0] }],
    getTelemetry: () => [
      { val: 'Seconds', lbl: 'GPCR Response' },
      { val: 'Min–Hrs', lbl: 'RTK Response' },
    ],
    applyState,
    update,
  };
}
