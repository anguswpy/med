import * as THREE from 'three';
import { createGlowSprite, tagInfo } from '../engine/GeometryHelpers.js';
import { getOrganicBumpTexture } from '../engine/ProceduralTextures.js';

export function createBiocatalysisSim() {
  const group = new THREE.Group();
  const bump = getOrganicBumpTexture('enzyme');

  // Sculpted Two-Domain Enzyme
  const enzMat = new THREE.MeshPhysicalMaterial({
    color: 0x3b82f6,
    bumpMap: bump,
    bumpScale: 0.04,
    roughness: 0.28,
    clearcoat: 0.55,
  });

  const lowerLobe = new THREE.Mesh(new THREE.IcosahedronGeometry(1.35, 3), enzMat);
  lowerLobe.scale.set(1.25, 0.72, 1.0);
  lowerLobe.position.set(-0.2, -0.72, 0);

  const upperLobe = new THREE.Mesh(new THREE.IcosahedronGeometry(1.28, 3), enzMat);
  upperLobe.scale.set(1.2, 0.68, 0.95);
  upperLobe.position.set(-0.2, 0.78, 0);

  tagInfo(lowerLobe, 'Enzyme Catalytic Domain', 'Lowers activation energy (ΔG‡) without being consumed.', '#3b82f6');
  tagInfo(upperLobe, 'Induced-Fit Flap', 'Closes around the substrate to stabilize the transition state.', '#3b82f6');

  // Coenzyme docked in active site + Active-site glow
  const coenzyme = new THREE.Mesh(
    new THREE.TorusGeometry(0.24, 0.07, 10, 20),
    new THREE.MeshPhysicalMaterial({ color: 0xfbbf24, emissive: 0xd97706, emissiveIntensity: 0.45 })
  );
  coenzyme.position.set(0.65, -0.05, 0.25);
  tagInfo(coenzyme, 'Coenzyme / Cofactor', 'Non-protein helper (e.g. NAD⁺, PLP, Zn²⁺) required for catalysis.', '#fbbf24');

  const activeGlow = createGlowSprite('#34d399', 1.4);
  activeGlow.position.set(0.95, 0.02, 0);

  // Two-part Substrate (cleaves into 2 Products)
  const subA = new THREE.Mesh(
    new THREE.SphereGeometry(0.26, 16, 12),
    new THREE.MeshPhysicalMaterial({ color: 0x34d399, emissive: 0x10b981, emissiveIntensity: 0.35 })
  );
  const subB = new THREE.Mesh(
    new THREE.SphereGeometry(0.26, 16, 12),
    new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.35 })
  );
  tagInfo(subA, 'Substrate / Product', 'Binds active site via induced fit and cleaves into products.', '#34d399');
  tagInfo(subB, 'Substrate / Product', 'Binds active site via induced fit and cleaves into products.', '#38bdf8');

  // Competitive Inhibitor (blocks active site)
  const compInhib = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.42, 0),
    new THREE.MeshPhysicalMaterial({ color: 0xf43f5e, emissive: 0xe11d48, emissiveIntensity: 0.45 })
  );
  compInhib.position.set(1.05, 0.02, 0);
  tagInfo(compInhib, 'Competitive Inhibitor', 'Mimics substrate & blocks active site (e.g. Ethanol vs Methanol, Statins). ↑ Km, Vmax unchanged.', '#f43f5e');

  // Non-Competitive Allosteric Inhibitor (binds back regulatory pocket)
  const alloInhib = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.38, 1),
    new THREE.MeshPhysicalMaterial({ color: 0xf59e0b, emissive: 0xd97706, emissiveIntensity: 0.45 })
  );
  alloInhib.position.set(-1.85, 0.15, 0);
  tagInfo(alloInhib, 'Allosteric (Non-Competitive) Inhibitor', 'Binds distant site, distorting active site geometry. ↓ Vmax, Km unchanged.', '#f59e0b');

  group.add(lowerLobe, upperLobe, coenzyme, activeGlow, subA, subB, compInhib, alloInhib);

  const defaultState = { scenario: 'normal', time: 0, running: true };

  function applyState(state) {
    compInhib.visible = state.scenario === 'competitive';
    alloInhib.visible = state.scenario === 'noncompetitive';
    if (state.scenario === 'noncompetitive') {
      upperLobe.rotation.z = 0.32;
      enzMat.color.setHex(0x6366f1);
    } else {
      upperLobe.rotation.z = 0;
      enzMat.color.setHex(0x3b82f6);
    }
  }

  function update(dt, elapsed, state) {
    if (state.running) state.time = (state.time + dt * 110) % 1000;
    const cyc = (state.time / 1000);

    if (state.scenario === 'normal') {
      if (cyc < 0.5) {
        const k = cyc * 2;
        const x = 3.2 - k * 2.15;
        subA.position.set(x, 0.14, 0);
        subB.position.set(x, -0.14, 0);
        upperLobe.position.y = k > 0.75 ? 0.56 : 0.78;
      } else {
        const k = (cyc - 0.5) * 2;
        subA.position.set(1.05 + k * 2.2, 0.14 + k * 0.75, 0);
        subB.position.set(1.05 + k * 2.2, -0.14 - k * 0.75, 0);
        upperLobe.position.y = k < 0.25 ? 0.56 : 0.78;
      }
    } else if (state.scenario === 'competitive') {
      compInhib.position.x = 1.05 + Math.sin(elapsed * 4) * 0.04;
      subA.position.set(2.6 + Math.sin(elapsed * 2) * 0.3, 0.45, 0);
      subB.position.set(2.6 + Math.sin(elapsed * 2) * 0.3, 0.15, 0);
      upperLobe.position.y = 0.78;
    } else {
      alloInhib.rotation.y += dt * 1.2;
      subA.position.set(2.5 + Math.cos(elapsed * 2) * 0.3, -0.25, 0);
      subB.position.set(2.5 + Math.cos(elapsed * 2) * 0.3, -0.55, 0);
    }
  }

  return {
    group,
    contextPill: 'ENZYME INDUCED FIT & INHIBITION KINETICS',
    defaultState,
    scenarios: [
      { id: 'normal', label: 'Normal Catalysis' },
      { id: 'competitive', label: 'Competitive (Ethanol / Statin)' },
      { id: 'noncompetitive', label: 'Non-Competitive (Allosteric)' },
    ],
    primaryAction: { labelIdle: 'Catalyze', labelRunning: 'Pause', onTrigger: (s) => { s.running = !s.running; } },
    legend: [
      { color: '#3b82f6', label: 'Enzyme' },
      { color: '#34d399', label: 'Substrate / Product' },
      { color: '#f43f5e', label: 'Competitive' },
      { color: '#f59e0b', label: 'Allosteric' },
    ],
    guidedTour: [
      { time: 100, title: '1/3 Induced Fit', body: 'Substrate binds the active site, inducing a conformational flap closure.' },
      { time: 550, title: '2/3 Product Release', body: 'Transition-state stabilization cleaves substrate into products.' },
      { time: 900, title: '3/3 Inhibition Modes', body: 'Competitive blocks the active site (↑ Km); Non-competitive distorts it (↓ Vmax).' },
    ],
    cameraPresets: [{ position: [0, 1.2, 6.8], target: [0.2, 0, 0] }],
    getTelemetry: (s) => [
      { val: s.scenario === 'noncompetitive' ? '↓ Vmax' : 'Normal Vmax', lbl: 'Vmax' },
      { val: s.scenario === 'competitive' ? '↑ Km' : 'Normal Km', lbl: 'Apparent Km' },
    ],
    applyState,
    update,
  };
}
