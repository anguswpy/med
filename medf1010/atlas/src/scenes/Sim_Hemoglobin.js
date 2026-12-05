import * as THREE from 'three';
import { createAlphaHelix, createBiconcaveRBC, createGlowSprite, tagInfo } from '../engine/GeometryHelpers.js';
import { getOrganicBumpTexture } from '../engine/ProceduralTextures.js';

export function createHemoglobinSim() {
  const group = new THREE.Group();
  const bump = getOrganicBumpTexture('hb');

  // Translucent RBC outer shell that deforms into sickle crescent
  const rbcShell = createBiconcaveRBC(0xdc2626);
  rbcShell.material = new THREE.MeshPhysicalMaterial({
    color: 0xdc2626,
    roughness: 0.25,
    transparent: true,
    opacity: 0.22,
    side: THREE.DoubleSide,
  });
  rbcShell.scale.setScalar(4.2);
  tagInfo(rbcShell, 'RBC Membrane', 'Biconcave erythrocyte membrane; deforms into a sickle crescent when HbS polymerizes.', '#dc2626');
  group.add(rbcShell);

  // α2β2 Hemoglobin Tetramer
  const tetramer = new THREE.Group();
  const subConfigs = [
    { pos: [-0.85, 0.75, 0.35], color: 0x38bdf8 },
    { pos: [0.85, 0.75, -0.35], color: 0x38bdf8 },
    { pos: [-0.85, -0.75, -0.35], color: 0xf43f5e },
    { pos: [0.85, -0.75, 0.35], color: 0xf43f5e },
  ];
  const betaSubunits = [];
  subConfigs.forEach((s, idx) => {
    const sub = new THREE.Group();
    sub.position.set(...s.pos);
    const glob = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.76, 3),
      new THREE.MeshPhysicalMaterial({
        color: s.color,
        bumpMap: bump,
        bumpScale: 0.04,
        roughness: 0.28,
        clearcoat: 0.55,
        transparent: true,
        opacity: 0.3,
      })
    );
    // Globin fold: bundle of 4 α-helices (A–H helices) around the heme pocket
    const helix = new THREE.Group();
    [[-0.32, 0, 0.1], [0.32, 0, 0.1], [0, -0.3, -0.25], [0, 0.3, -0.25]].forEach(([hx, hy, hz], k) => {
      const hh = createAlphaHelix(2.2, 0.12, 1.15, s.color);
      hh.position.set(hx, hy, hz);
      hh.rotation.set(k * 0.35, 0, (k % 2 ? 1 : -1) * 0.25);
      helix.add(hh);
    });
    const heme = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.24, 0.06, 20),
      new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xd97706, emissiveIntensity: 0.5 })
    );
    heme.rotation.x = Math.PI / 2;
    heme.position.z = 0.35;
    sub.add(glob, helix, heme);
    tagInfo(glob, idx < 2 ? 'α-Globin Subunit' : 'β-Globin Subunit (Glu6/Val6)', idx < 2 ? '141-aa α-globin chain cradling a Heme group.' : '146-aa β-globin chain; Glu6→Val6 mutation causes Sickle-Cell HbS polymerization.', idx < 2 ? '#38bdf8' : '#f43f5e');
    tagInfo(heme, 'Heme-Fe²⁺ Prosthetic Group', 'Porphyrin ring with central Fe²⁺ that reversibly binds O₂.', '#fbbf24');
    tetramer.add(sub);
    if (idx >= 2) betaSubunits.push(glob);
  });
  group.add(tetramer);

  // Val6 Hydrophobic Patch Glow + Polymerized HbS Fiber
  const val6Glow = createGlowSprite('#fbbf24', 1.3);
  val6Glow.position.set(-1.3, -0.9, 0);
  tetramer.add(val6Glow);

  const fiberCount = 18;
  const fiberGeo = new THREE.SphereGeometry(0.55, 16, 12);
  const fiberMat = new THREE.MeshPhysicalMaterial({ color: 0xf43f5e, roughness: 0.3, transparent: true, opacity: 0.65 });
  const fiberInst = new THREE.InstancedMesh(fiberGeo, fiberMat, fiberCount);
  group.add(fiberInst);

  const dummy = new THREE.Object3D();
  const defaultState = { scenario: 'hbs', time: 0, running: false };

  function applyState(state) {
    const isHbS = state.scenario === 'hbs' || state.scenario === 'hbf';
    const deoxy = state.time / 1000;
    val6Glow.visible = isHbS && deoxy > 0.2;
    const factor = state.scenario === 'hbf' ? 0.35 : 1.0;
    const sickle = isHbS ? deoxy * factor : 0;

    rbcShell.scale.set(4.2 * (1 + sickle * 0.35), 4.2 * (1 - sickle * 0.45), 4.2);
    fiberInst.visible = isHbS && deoxy > 0.35;
  }

  function update(dt, elapsed, state) {
    if (state.running && state.time < 1000) {
      state.time = Math.min(1000, state.time + dt * 90);
      applyState(state);
    }
    tetramer.rotation.y += dt * 0.25;
    if (fiberInst.visible) {
      const deoxy = state.time / 1000;
      const active = Math.floor(deoxy * fiberCount);
      for (let i = 0; i < fiberCount; i++) {
        if (i < active) {
          const x = (i - fiberCount / 2) * 0.55;
          dummy.position.set(x, Math.sin(i * 0.6) * 0.35, Math.cos(i * 0.6) * 0.35);
          dummy.scale.setScalar(0.85);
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
    contextPill: 'ERYTHROCYTE HEMOGLOBIN (α₂β₂)',
    backdrop: 'radial-gradient(ellipse 65% 70% at 50% 50%, rgba(88, 16, 36, 0.55) 0%, rgba(12, 4, 12, 0.92) 72%, #050206 100%)',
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
    timelineLabels: ['100% O₂ Sat', 'Deoxygenated'],
    legend: [
      { color: '#38bdf8', label: 'α-Globin subunits' },
      { color: '#f43f5e', label: 'β-Globin subunits' },
      { color: '#fbbf24', label: 'Heme-Fe²⁺ / Val6' },
      { color: '#dc2626', label: 'RBC membrane' },
    ],
    guidedTour: [
      { time: 0, title: '1/4 Oxygenated Hb', body: 'Each α₂β₂ tetramer binds 4 O₂ molecules via planar Heme-Fe²⁺ prosthetic groups.' },
      { time: 350, title: '2/4 Deoxygenation', body: 'As pO₂ drops in peripheral tissues, Hb shifts to the T-state, exposing β-globin position 6.' },
      { time: 700, title: '3/4 Val6 Polymerization', body: 'In HbS, hydrophobic Val6 binds a complementary pocket on adjacent tetramers, forming rigid fibers.' },
      { time: 950, title: '4/4 RBC Sickling', body: 'Rigid HbS fibers distort the biconcave RBC into a fragile sickle crescent, causing vaso-occlusion.' },
    ],
    cameraPresets: [{ position: [0, 1.0, 7.6], target: [0, 0, 0] }],
    getStageInfo: (s) => s.time < 200 ? null : { title: s.scenario === 'hba' ? 'Normal T-State' : 'HbS Fiber Polymerization', body: s.scenario === 'hba' ? 'Polar Glu6 prevents aggregation.' : 'Hydrophobic Val6 patches lock tetramers into rigid fibers.' },
    getTelemetry: (s) => [
      { val: `${Math.round(100 - (s.time / 1000) * 70)}%`, lbl: 'O₂ Saturation' },
      { val: s.scenario === 'hbs' && s.time > 400 ? 'Sickled' : 'Biconcave', lbl: 'RBC Shape' },
    ],
    applyState,
    update,
  };
}
