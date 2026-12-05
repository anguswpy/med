import * as THREE from 'three';
import { createAlphaHelix, createAtom, createBond, createDashedBond, createGlowSprite, tagInfo } from '../engine/GeometryHelpers.js';

export function createProteinFoldingSim() {
  const group = new THREE.Group();
  const s1 = new THREE.Group();
  const s2 = new THREE.Group();
  const s3 = new THREE.Group();
  group.add(s1, s2, s3);

  // 1°: Chiral L-Amino Acid
  const ca = createAtom('C', 0.34, 0.25);
  const nh3 = createAtom('N', 0.28, 0.22); nh3.position.set(-1.05, 0.2, 0.3);
  const coo = createAtom('C', 0.28, 0.2); coo.position.set(1.05, 0.2, -0.2);
  const h = createAtom('H', 0.19, 0.12); h.position.set(0, 1.05, 0.2);
  const rGroup = createAtom('S', 0.4, 0.35); rGroup.position.set(0, -1.05, 0.2);
  rGroup.add(createGlowSprite('#fbbf24', 1.0));
  tagInfo(ca, 'α-Carbon (Chiral Center)', 'All human proteins use the L-configuration around the α-carbon (except Glycine).', '#94a3b8');
  tagInfo(nh3, 'Amino Group (-NH₃⁺)', 'Protonated basic group at physiological pH 7.4.', '#3b82f6');
  tagInfo(coo, 'Carboxyl Group (-COO⁻)', 'Deprotonated acidic group at physiological pH 7.4.', '#ef4444');
  tagInfo(rGroup, 'Variable R-Group (Side Chain)', 'Determines polarity, charge, and hydrophobic core packing.', '#fbbf24');
  s1.add(ca, nh3, coo, h, rGroup, createBond(ca.position, nh3.position), createBond(ca.position, coo.position), createBond(ca.position, h.position), createBond(ca.position, rGroup.position));

  // 2°: α-Helix & β-Pleated Sheet
  const helix = createAlphaHelix(4, 0.52, 3.3, 0x38bdf8);
  helix.position.x = -1.25;
  tagInfo(helix, 'α-Helix (2° Structure)', 'Right-handed spiral stabilized by intrachain H-bonds every 4th residue.', '#38bdf8');
  s2.add(helix);

  const sheetMat = new THREE.MeshPhysicalMaterial({ color: 0x2dd4bf, roughness: 0.25, clearcoat: 0.5 });
  for (let i = 0; i < 3; i++) {
    const strand = new THREE.Mesh(new THREE.BoxGeometry(0.42, 2.7, 0.1), sheetMat);
    strand.position.set(0.65 + i * 0.65, 0, (i % 2) * 0.12);
    tagInfo(strand, 'β-Pleated Sheet (2° Structure)', 'Extended polypeptide strands stabilized by inter-strand backbone H-bonds.', '#2dd4bf');
    s2.add(strand);
    if (i < 2) s2.add(createDashedBond(new THREE.Vector3(0.86 + i * 0.65, 0.5, 0), new THREE.Vector3(1.1 + i * 0.65, 0.5, 0), 0x38bdf8));
  }

  // 3°: Globular Tertiary Fold + Disulfide Bridge
  const foldCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-1.3, -0.7, 0.4), new THREE.Vector3(-0.7, 1.0, -0.7),
    new THREE.Vector3(0.6, 1.1, 0.8), new THREE.Vector3(1.2, -0.3, -0.5),
    new THREE.Vector3(0.2, -1.0, 0.6), new THREE.Vector3(-0.9, 0.2, -0.8),
  ], true);
  const foldMesh = new THREE.Mesh(
    new THREE.TubeGeometry(foldCurve, 100, 0.16, 16, true),
    new THREE.MeshPhysicalMaterial({ color: 0xa78bfa, roughness: 0.25, clearcoat: 0.6 })
  );
  const dis1 = createAtom('S', 0.22, 0.4); dis1.position.set(-0.3, 0.75, 0.2);
  const dis2 = createAtom('S', 0.22, 0.4); dis2.position.set(0.3, 0.75, 0.2);
  const sBond = createBond(dis1.position, dis2.position, 0.06, 0xfacc15);
  tagInfo(foldMesh, '3° Tertiary Fold', '3D globular shape driven by hydrophobic collapse, ionic bonds & H-bonds.', '#a78bfa');
  tagInfo(dis1, 'Disulfide Bridge (S–S)', 'Strong covalent bond between two Cysteine residues stabilizing extracellular proteins.', '#eab308');
  s3.add(foldMesh, dis1, dis2, sBond);

  const defaultState = { scenario: '1', time: 0, running: true };

  function applyState(state) {
    s1.visible = state.scenario === '1';
    s2.visible = state.scenario === '2';
    s3.visible = state.scenario === '3';
  }

  function update(dt) {
    group.rotation.y += dt * 0.24;
  }

  return {
    group,
    contextPill: '1°–3° AMINO ACID CHIRALITY & PROTEIN FOLDING',
    defaultState,
    scenarios: [
      { id: '1', label: '1° Chiral L-Amino Acid' },
      { id: '2', label: '2° α-Helix & β-Sheet' },
      { id: '3', label: '3° Tertiary & S–S Bridge' },
    ],
    primaryAction: { labelIdle: 'Rotate', labelRunning: 'Pause', onTrigger: (s) => { s.running = !s.running; } },
    legend: [
      { color: '#fbbf24', label: 'R-Group / S–S' },
      { color: '#38bdf8', label: 'α-Helix' },
      { color: '#2dd4bf', label: 'β-Sheet' },
      { color: '#a78bfa', label: '3° Fold' },
    ],
    guidedTour: [
      { time: 0, title: '1/3 Chiral L-Amino Acid', body: 'Central α-C bonded to -NH₃⁺, -COO⁻, -H, and variable R-group.' },
      { time: 500, title: '2/3 α-Helix & β-Sheet', body: 'Backbone C=O···H–N hydrogen bonds form secondary structures.' },
      { time: 900, title: '3/3 Tertiary Fold', body: 'Hydrophobic core collapse and covalent S–S bridges lock 3D function.' },
    ],
    cameraPresets: [{ position: [0, 1.3, 6.2], target: [0, 0, 0] }],
    getTelemetry: (s) => [{ val: `${s.scenario}°`, lbl: 'Structure Level' }],
    applyState,
    update,
  };
}
