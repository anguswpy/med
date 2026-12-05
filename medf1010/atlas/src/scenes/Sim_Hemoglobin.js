import * as THREE from 'three';
import { createAlphaHelix, createAtom, createBond, createGlowSprite, tagInfo } from '../engine/GeometryHelpers.js';
import { getOrganicBumpTexture } from '../engine/ProceduralTextures.js';

function createMorphableRBC() {
  const geo = new THREE.SphereGeometry(2.8, 48, 32);
  const pos = geo.attributes.position;
  const basePos = new Float32Array(pos.count * 3);

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const r = Math.hypot(x, z) / 2.8;
    const dimple = 0.24 + 0.72 * Math.sin(Math.min(1, r) * Math.PI * 0.85);
    const yNew = y * 0.36 * dimple;
    basePos[i * 3] = x;
    basePos[i * 3 + 1] = yNew;
    basePos[i * 3 + 2] = z;
    pos.setXYZ(i, x, yNew, z);
  }
  geo.computeVertexNormals();

  const mat = new THREE.MeshPhysicalMaterial({
    color: 0xdc2626,
    roughness: 0.28,
    clearcoat: 0.65,
    transparent: true,
    opacity: 0.26,
    side: THREE.DoubleSide,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.userData.basePos = basePos;
  return mesh;
}

export function createHemoglobinSim() {
  const group = new THREE.Group();
  const bump = getOrganicBumpTexture('hb');

  const rbcShell = createMorphableRBC();
  tagInfo(rbcShell, 'RBC Membrane (Biconcave ↔ Sickle)', 'Normal flexible biconcave disc; rigid HbS fibers bend it into a fragile crescent sickle cell.', '#dc2626');
  group.add(rbcShell);

  const tetramer = new THREE.Group();
  const subConfigs = [
    { pos: [-0.72, 0.58, 0.3], color: 0x38bdf8, isBeta: false },
    { pos: [0.72, 0.58, -0.3], color: 0x38bdf8, isBeta: false },
    { pos: [-0.72, -0.58, -0.3], color: 0xf43f5e, isBeta: true },
    { pos: [0.72, -0.58, 0.3], color: 0xf43f5e, isBeta: true },
  ];
  const o2Diatoms = [];

  subConfigs.forEach((s) => {
    const sub = new THREE.Group();
    sub.position.set(...s.pos);

    const glob = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.68, 3),
      new THREE.MeshPhysicalMaterial({
        color: s.color,
        bumpMap: bump,
        bumpScale: 0.03,
        roughness: 0.28,
        clearcoat: 0.55,
        transparent: true,
        opacity: 0.32,
      })
    );
    tagInfo(
      glob,
      s.isBeta ? 'β-Globin Subunit (Glu6 / Val6)' : 'α-Globin Subunit',
      s.isBeta ? '146-aa β-globin; Glu6→Val6 creates a hydrophobic patch in deoxy-HbS.' : '141-aa α-globin subunit cradling a planar Heme-Fe²⁺ group.',
      s.isBeta ? '#f43f5e' : '#38bdf8'
    );

    const helixBundle = new THREE.Group();
    [[-0.25, 0, 0.08], [0.25, 0, 0.08], [0, -0.22, -0.2], [0, 0.22, -0.2]].forEach(([hx, hy, hz], k) => {
      const hh = createAlphaHelix(2.0, 0.11, 0.95, s.color);
      hh.position.set(hx, hy, hz);
      hh.rotation.set(k * 0.35, 0, (k % 2 ? 1 : -1) * 0.25);
      helixBundle.add(hh);
    });

    const heme = new THREE.Mesh(
      new THREE.TorusGeometry(0.22, 0.045, 10, 20),
      new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xd97706, emissiveIntensity: 0.45 })
    );
    heme.position.z = 0.28;
    const fe = createAtom('Fe', 0.1, 0.55);
    fe.position.z = 0.28;
    tagInfo(heme, 'Heme-Fe²⁺ Prosthetic Group', 'Porphyrin ring with central Fe²⁺ that reversibly binds O₂.', '#fbbf24');

    const o2 = new THREE.Group();
    const a1 = createAtom('O', 0.085, 0.4);
    const a2 = createAtom('O', 0.085, 0.4); a2.position.set(0.14, 0.08, 0);
    o2.add(a1, a2, createBond(a1.position, a2.position, 0.03, 0xef4444));
    o2.userData = { home: new THREE.Vector3(0, 0, 0.46), outDir: new THREE.Vector3(...s.pos).normalize() };
    o2.position.copy(o2.userData.home);
    o2Diatoms.push(o2);

    sub.add(glob, helixBundle, heme, fe, o2);
    tetramer.add(sub);
  });
  group.add(tetramer);

  const val6Glow = createGlowSprite('#fbbf24', 1.25);
  val6Glow.position.set(-1.15, -0.75, 0.2);
  tetramer.add(val6Glow);

  const fiberCount = 84;
  const fiberInst = new THREE.InstancedMesh(
    new THREE.SphereGeometry(0.24, 12, 10),
    new THREE.MeshPhysicalMaterial({ color: 0xf43f5e, roughness: 0.28, clearcoat: 0.5, emissive: 0x9f1239, emissiveIntensity: 0.28 }),
    fiberCount
  );
  tagInfo(fiberInst, 'Twisted HbS Polymer Fiber', 'Deoxy-HbS tetramers lock via Val6 hydrophobic patches into rigid helical fibers that sickle the RBC.', '#f43f5e');
  group.add(fiberInst);

  const dummy = new THREE.Object3D();
  const defaultState = { scenario: 'hbs', time: 0, running: false };

  function morphRBC(sickle) {
    const pos = rbcShell.geometry.attributes.position;
    const base = rbcShell.userData.basePos;
    for (let i = 0; i < pos.count; i++) {
      const bx = base[i * 3];
      const by = base[i * 3 + 1];
      const bz = base[i * 3 + 2];
      const nx = bx / 2.8;
      const tipTaper = 1 - sickle * 0.58 * (nx * nx);
      const x = bx * (1 + sickle * 0.42);
      const y = by * tipTaper;
      const z = bz * tipTaper - sickle * 1.45 * (nx * nx) + sickle * 0.55;
      pos.setXYZ(i, x, y, z);
    }
    pos.needsUpdate = true;
    rbcShell.geometry.computeVertexNormals();
  }

  function applyState(state) {
    const isHbS = state.scenario === 'hbs' || state.scenario === 'hbf';
    const deoxy = state.time / 1000;
    val6Glow.visible = isHbS && deoxy > 0.2;
    const factor = state.scenario === 'hbf' ? 0.32 : 1.0;
    const sickle = isHbS ? deoxy * factor : 0;

    morphRBC(sickle);
    fiberInst.visible = isHbS && deoxy > 0.22;

    o2Diatoms.forEach((o2) => {
      o2.position.copy(o2.userData.home).addScaledVector(o2.userData.outDir, deoxy * 1.6);
    });
  }

  function update(dt, elapsed, state) {
    if (state.running && state.time < 1000) {
      state.time = Math.min(1000, state.time + dt * 95);
      applyState(state);
    }
    tetramer.rotation.y += dt * 0.25;

    if (fiberInst.visible) {
      const deoxy = state.time / 1000;
      const factor = state.scenario === 'hbf' ? 0.32 : 1.0;
      const sickle = deoxy * factor;
      const active = Math.floor(deoxy * fiberCount);
      for (let i = 0; i < fiberCount; i++) {
        if (i < active) {
          const u = (i / fiberCount) * 2 - 1;
          const x = u * 3.45;
          const twistA = i * 0.85 + elapsed * 0.6;
          const ringR = (i % 7 === 0) ? 0 : 0.34 * (1 - 0.5 * u * u);
          const y = Math.cos(twistA) * ringR;
          const z = Math.sin(twistA) * ringR - sickle * 1.35 * (u * u) + sickle * 0.5;
          dummy.position.set(x, y, z);
          dummy.scale.setScalar(0.95 - 0.35 * u * u);
        } else {
          dummy.scale.setScalar(0.001);
        }
        dummy.updateMatrix();
        fiberInst.setMatrixAt(i, dummy.matrix);
      }
      fiberInst.instanceMatrix.needsUpdate = true;
    }
  }

  return {
    group,
    contextPill: 'ERYTHROCYTE HEMOGLOBIN (α₂β₂) & SICKLE-CELL HbS',
    defaultState,
    scenarios: [
      { id: 'hbs', label: 'Sickle-Cell HbS (Val6)' },
      { id: 'hba', label: 'Normal HbA (Glu6)' },
      { id: 'hbf', label: 'HbS + Hydroxyurea (↑ HbF)' },
    ],
    primaryAction: {
      labelIdle: 'Deoxygenate (↓ pO₂)',
      labelRunning: 'Pause',
      onTrigger: (state) => {
        if (state.time >= 1000) state.time = 0;
        state.running = !state.running;
      },
    },
    legend: [
      { color: '#38bdf8', label: 'α-Globin' },
      { color: '#f43f5e', label: 'β-Globin / HbS Fiber' },
      { color: '#fbbf24', label: 'Heme-Fe²⁺ / Val6' },
      { color: '#dc2626', label: 'RBC Membrane' },
    ],
    guidedTour: [
      { time: 0, title: '1/4 Oxygenated Hb (R-State)', body: 'Four O₂ diatoms bind planar Heme-Fe²⁺ groups inside the biconcave RBC.' },
      { time: 350, title: '2/4 O₂ Release (T-State)', body: 'As pO₂ drops, O₂ detaches and exposes the β-globin Val6 hydrophobic patch.' },
      { time: 680, title: '3/4 Helical HbS Polymerization', body: 'Deoxy-HbS tetramers lock into twisted multi-strand fibers stretching across the cell.' },
      { time: 940, title: '4/4 Crescent Sickle Cell', body: 'Rigid HbS fibers bend the RBC into a sharp crescent sickle shape, causing vaso-occlusion.' },
    ],
    cameraPresets: [{ position: [0, 1.8, 7.6], target: [0, 0, 0] }],
    getTelemetry: (s) => [
      { val: `${Math.round(100 - (s.time / 1000) * 70)}%`, lbl: 'O₂ Saturation' },
      { val: s.scenario === 'hbs' && s.time > 450 ? 'Sickle Crescent' : 'Biconcave', lbl: 'RBC Shape' },
    ],
    applyState,
    update,
  };
}
