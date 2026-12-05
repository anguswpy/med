import * as THREE from 'three';

export function createCellExplorerSim() {
  const group = new THREE.Group();

  const plasma = new THREE.Mesh(
    new THREE.SphereGeometry(2.7, 36, 24, 0, Math.PI * 1.45),
    new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, roughness: 0.2, transparent: true, opacity: 0.25, side: THREE.DoubleSide })
  );
  const nucleus = new THREE.Mesh(
    new THREE.SphereGeometry(0.85, 24, 18),
    new THREE.MeshPhysicalMaterial({ color: 0x8b5cf6, roughness: 0.28, clearcoat: 0.55, emissive: 0x5b21b6, emissiveIntensity: 0.25 })
  );
  const nucleolus = new THREE.Mesh(
    new THREE.SphereGeometry(0.32, 16, 12),
    new THREE.MeshStandardMaterial({ color: 0xc4b5fd, emissive: 0x8b5cf6, emissiveIntensity: 0.5 })
  );
  nucleus.add(nucleolus);

  const mitos = [];
  [[-1.4, -0.7, 0.5], [1.45, -0.4, 0.4], [1.1, 0.9, -0.5]].forEach((p, i) => {
    const m = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.26, 0.62, 8, 14),
      new THREE.MeshPhysicalMaterial({ color: 0xf59e0b, roughness: 0.26, emissive: 0xd97706, emissiveIntensity: 0.25 })
    );
    m.position.set(...p);
    m.rotation.z = i * 0.6;
    m.userData.base = new THREE.Vector3(...p);
    mitos.push(m);
    group.add(m);
  });

  const golgi = new THREE.Mesh(
    new THREE.TorusGeometry(0.48, 0.11, 12, 24, Math.PI),
    new THREE.MeshPhysicalMaterial({ color: 0x2dd4bf, roughness: 0.25, clearcoat: 0.5 })
  );
  golgi.position.set(-1.35, 0.65, 0.55);
  golgi.userData.base = golgi.position.clone();

  const lysosome = new THREE.Mesh(
    new THREE.SphereGeometry(0.3, 16, 14),
    new THREE.MeshPhysicalMaterial({ color: 0xf43f5e, roughness: 0.25, emissive: 0xe11d48, emissiveIntensity: 0.3 })
  );
  lysosome.position.set(-0.6, -1.2, 0.9);
  lysosome.userData.base = lysosome.position.clone();

  group.add(plasma, nucleus, golgi, lysosome);

  const defaultState = { scenario: 'cutaway', time: 0, running: true };

  function applyState(state) {
    const exp = state.scenario === 'exploded' ? 1.48 : 1.0;
    mitos.forEach((m) => m.position.copy(m.userData.base).multiplyScalar(exp));
    golgi.position.copy(golgi.userData.base).multiplyScalar(exp);
    lysosome.position.copy(lysosome.userData.base).multiplyScalar(exp);
  }

  function update(dt) {
    group.rotation.y += dt * 0.22;
  }

  return {
    group,
    contextPill: 'EUKARYOTIC ANIMAL CELL (3D CUTAWAY)',
    defaultState,
    scenarios: [
      { id: 'cutaway', label: 'Cutaway Overview' },
      { id: 'exploded', label: 'Exploded Organelles' },
    ],
    primaryAction: { labelIdle: 'Rotate', labelRunning: 'Pause', onTrigger: (s) => { s.running = !s.running; } },
    legend: [
      { color: '#8b5cf6', label: 'Nucleus & Nucleolus' },
      { color: '#f59e0b', label: 'Mitochondria' },
      { color: '#2dd4bf', label: 'Golgi Apparatus' },
      { color: '#f43f5e', label: 'Lysosome' },
    ],
    guidedTour: [
      { time: 0, title: '1/3 Nucleus & rER', body: 'Double-membraned nucleus houses DNA; nucleolus synthesizes rRNA for ribosomes.' },
      { time: 500, title: '2/3 Mitochondria', body: 'Site of oxidative phosphorylation and ATP generation.' },
      { time: 900, title: '3/3 Golgi & Lysosomes', body: 'Golgi sorts proteins (M6P tag) to lysosomes for acid hydrolysis.' },
    ],
    cameraPresets: [{ position: [0, 1.8, 7.2], target: [0, 0, 0] }],
    getTelemetry: (s) => [
      { val: s.scenario === 'exploded' ? 'Exploded' : 'Intact', lbl: 'View' },
      { val: 'Membranous', lbl: 'Compartments' },
    ],
    applyState,
    update,
  };
}
