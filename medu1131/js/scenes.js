// Small 3D scenes for the histology lectures (opened by shared/js/scene3d.js). Shapes and sizes are simplified for teaching.
const TAU = Math.PI * 2;
const wave = (t, s) => 0.5 - 0.5 * Math.cos((t / s) * TAU); // 0 → 1 → 0
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (v) => { v = clamp(v); return v * v * (3 - 2 * v); };
const hex = (rings, s) => { const out = []; for (let q = -rings; q <= rings; q++) for (let r = -rings; r <= rings; r++) if (Math.abs(q + r) <= rings) out.push([s * (q + r / 2), s * r * 0.866]); return out; };

const skin = {
  title: 'A block of skin', moves: true,
  steps: [
    { id: 'layers', title: '1. Layers', say: 'Top to bottom: <strong>epidermis</strong>, thin and with no vessels. <strong>Dermis</strong>, tough collagen that holds everything else. <strong>Hypodermis</strong>, mostly fat. The wavy join is ridges going down and papillae going up, which stops the layers sliding apart.',
      cam: [2.6, 2.2, 8.6], at: [0, -0.1, -0.3], show: ['epi', 'dermis', 'fat'], pins: { epi: 'Epidermis', papilla: 'Dermal papilla', dermis: 'Dermis', fat: 'Hypodermis (fat)' } },
    { id: 'hair', title: '2. Hair', say: 'A hair follicle is <strong>epidermis that grew downward</strong>. The bulb at the bottom divides and pushes the dead shaft up. Watch the small <strong>smooth muscle</strong> shorten: it pulls the root over and the hair stands up. That is a goosebump.',
      cam: [1.2, 1.1, 7.2], at: [0, 0.25, 0], show: ['epi', 'dermis', 'fat', 'hair', 'arrector', 'seb'], pins: { shaft: 'Hair shaft (dead)', bulb: 'Bulb', arrector: 'Arrector pili', seb: 'Sebaceous gland' } },
    { id: 'glands', title: '3. Glands', say: 'Follow where each one <strong>opens</strong>. <strong>Eccrine</strong> sweat (blue) goes straight to the surface. <strong>Sebaceous</strong> oil (yellow) and <strong>apocrine</strong> sweat (orange) both empty into the hair follicle. A real armpit has all three; most skin has no apocrine glands.',
      cam: [0.4, 1.2, 7.6], at: [0, 0.1, 0], show: ['epi', 'dermis', 'fat', 'hair', 'seb', 'ecc', 'apo', 'drops'], pins: { pore: 'Sweat pore', ecc: 'Eccrine', apo: 'Apocrine', seb: 'Sebaceous' } },
    { id: 'touch', title: '4. Touch', say: 'Depth tells you the job. <strong>Merkel</strong> cells and <strong>Meissner’s</strong> corpuscles sit high and feel light touch. <strong>Ruffini</strong> organs feel stretch. The <strong>Pacinian</strong> corpuscle sits deepest, looks like an onion, and feels strong pressure.',
      cam: [-0.3, 0.8, 7], at: [-0.1, -0.05, 0], show: ['epi', 'dermis', 'fat', 'sense', 'nerve'], fade: [], pins: { merkel: 'Merkel cell', meiss: 'Meissner’s', ruff: 'Ruffini', pacini: 'Pacinian' } },
    { id: 'heat', title: '5. Heat', say: 'The dermis carries the blood, and loops reach up into the papillae. When you are hot these vessels <strong>widen</strong> and bring heat to the surface. When you are cold they <strong>narrow</strong>. The epidermis has none, so it lives on what diffuses up.',
      cam: [1, 1.2, 6.8], at: [0, 0.25, 0], show: ['epi', 'dermis', 'fat', 'deep', 'loops'], pins: { loop: 'Capillary loop', artery: 'Artery', vein: 'Vein' } }
  ],
  build(k) {
    const { THREE } = k, D = 1.5, low = (x) => 1.06 + 0.11 * Math.cos(x * 9);
    const band = (top, bot, mat) => {
      const s = new THREE.Shape(), n = 160, X = (i) => -2 + (4 * i) / n;
      for (let i = 0; i <= n; i++) s[i ? 'lineTo' : 'moveTo'](X(i), top(X(i)));
      for (let i = n; i >= 0; i--) s.lineTo(X(i), bot(X(i)));
      const m = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: D, bevelEnabled: false }), mat); m.position.z = -D; return m;
    };
    const flat = (y) => () => y;
    k.add('epi', band(flat(1.52), flat(1.4), k.mat('#e9c9a4')), band(flat(1.4), (x) => low(x) + 0.07, k.mat('#d98fa6')), band((x) => low(x) + 0.07, low, k.mat('#7d4f92')));
    k.add('dermis', band(low, flat(0.7), k.mat('#f3b9c2')), band(flat(0.7), flat(-0.75), k.mat('#e59aa9')));
    // Collagen bundles on the cut face, running in many directions
    const bun = k.many(new THREE.CapsuleGeometry(0.022, 0.34, 3, 6), k.mat('#f6ccd2'), Array.from({ length: 90 }, (_, i) => [[-1.9 + 3.8 * k.rnd(i), -0.68 + 1.3 * k.rnd(i + 200), 0.005], 1, [0, 0, TAU * k.rnd(i + 400)]]));
    k.add('dermis', bun);
    k.add('fat', band(flat(-0.75), flat(-1.75), k.mat('#e8c874')));
    k.add('fat', k.many(new THREE.SphereGeometry(0.15, 14, 10), k.mat('#f4dc97'), Array.from({ length: 78 }, (_, i) => { const r = Math.floor(i / 13), c = i % 13; return [[-1.86 + c * 0.31 + (r % 2) * 0.1, -0.88 - r * 0.15, 0.0 - 0.05 * k.rnd(i)], 0.85 + 0.35 * k.rnd(i + 50)]; })));

    // Hair: everything turns around the point where it leaves the skin
    const top = [0.05, 1.42, -0.12], hair = new THREE.Group(), h = (x, y, z) => [x - top[0], y - top[1], z - top[2]];
    hair.position.set(...top);
    const sheath = k.mat('#a8608f', { transparent: true, opacity: 0.5 }), dark = k.mat('#3a2418');
    hair.add(k.tube([h(-0.78, -1.0, 0.26), h(-0.5, -0.2, 0.2), h(-0.2, 0.7, 0.06), h(0.05, 1.45, -0.1)], 0.13, sheath, { n: 40 }), k.ball(h(-0.82, -1.1, 0.27), 0.21, k.mat('#8a4b86')), k.ball(h(-0.85, -1.2, 0.36), 0.1, k.mat('#e5484d')),
      k.tube([h(-0.78, -1.0, 0.28), h(-0.5, -0.2, 0.22), h(-0.2, 0.7, 0.08), h(0.05, 1.45, -0.1), h(0.34, 2.3, -0.2)], 0.045, dark, { n: 50 }));
    k.add('hair', hair);
    const arr = k.mesh(new THREE.CylinderGeometry(1, 1, 1, 18), k.mat('#e5635f')); k.add('arrector', arr);
    const up = new THREE.Vector3(0, 1, 0), A = new THREE.Vector3(), B = new THREE.Vector3(1.05, 0.98, 0.04), low0 = new THREE.Vector3(...h(-0.5, -0.25, 0.22));
    const link = () => { hair.updateMatrixWorld(); A.copy(low0); hair.localToWorld(A); const d = B.clone().sub(A), L = d.length(); arr.position.copy(A).addScaledVector(d, 0.5); arr.quaternion.setFromUnitVectors(up, d.normalize()); arr.scale.set(0.055 * Math.sqrt(1.5 / L) ** 2, L, 0.055 * Math.sqrt(1.5 / L) ** 2); };
    const oil = k.mat('#e9b93c'), sebG = new THREE.Group(); sebG.position.set(...top); k.add('seb', sebG);
    [[0.06, 0.62, 0.16, 0.15], [0.2, 0.52, 0.2, 0.16], [0.12, 0.42, 0.24, 0.14], [0.28, 0.66, 0.16, 0.12], [-0.02, 0.78, 0.1, 0.1]].forEach(([x, y, z, r]) => sebG.add(k.ball(h(x, y, z), r, oil)));

    const coil = (c, s, r, mat, tail) => { const pts = []; for (let i = 0; i <= 60; i++) { const a = (i / 60) * TAU * 3; pts.push([c[0] + s * Math.sin(a * 1.0) * (0.7 + 0.3 * Math.cos(a * 0.66)), c[1] + s * 0.8 * Math.cos(a * 1.37), c[2] + s * 0.5 * Math.sin(a * 0.9 + 1)]); } return new THREE.CatmullRomCurve3([...pts, ...tail].map(k.V)); };
    const along = (curve, r, mat, n = 260) => new THREE.Mesh(new THREE.TubeGeometry(curve, n, r, 10), mat);
    const screw = Array.from({ length: 16 }, (_, i) => [1.4 + 0.05 * Math.sin(i * 1.3), 1.08 + i * 0.029, 0.05 - i * 0.006 + 0.05 * Math.cos(i * 1.3)]);
    const eccC = coil([1.35, -0.72, 0.25], 0.27, 0.05, 0, [[1.38, -0.2, 0.2], [1.42, 0.4, 0.12], ...screw]), apoC = coil([-1.35, -0.62, 0.3], 0.36, 0.08, 0, [[-1.1, 0.05, 0.28], [-0.7, 0.6, 0.22], [-0.16, 0.86, 0.06]]);
    k.add('ecc', along(eccC, 0.05, k.mat('#4c8df0'))); k.add('apo', along(apoC, 0.078, k.mat('#e8833a')));
    const mk = (c, n) => k.add('drops', k.many(new THREE.SphereGeometry(0.075, 12, 8), k.mat(c, { emissive: c, emissiveIntensity: 0.5 }), Array.from({ length: n }, () => [[0, 0, 0]])));
    const d1 = mk('#bfe0ff', 5), d2 = mk('#ffd0a0', 4), bead = k.add('drops', k.ball([1.38, 1.53, 0], 0.1, k.mat('#bfe0ff', { transparent: true, opacity: 0.8 })));

    // Sensors and their nerves
    const green = k.mat('#3fa37a'), nerve = k.mat('#f0cf52');
    const onion = new THREE.Group(); onion.position.set(0.75, -1.12, 0.42); k.add('sense', onion);
    [0.34, 0.27, 0.2, 0.13].forEach((r, i) => onion.add(k.ball([0, 0, 0], r, k.mat('#8fd3b4', { transparent: true, opacity: 0.3 + i * 0.08, depthWrite: false }), [1.35, 1, 1]))); onion.add(k.ball([0, 0, 0], 0.055, nerve, [3.2, 1, 1]));
    const mx = [-1.4, -0.7, 0, 0.7, 1.4].map(v => v); // papillae sit where the lower edge is highest
    const P1 = [mx[1], 1.02, 0.06]; k.add('sense', k.ball(P1, 0.1, green, [0.8, 1.25, 0.8]), k.many(new THREE.TorusGeometry(0.075, 0.012, 6, 18), k.mat('#d8f5e6'), [-0.06, -0.02, 0.02, 0.06].map(y => [[P1[0], P1[1] + y, P1[2]], 1, [1.45, 0, 0]])));
    [-1.66, -1.52, -1.38].forEach(x => k.add('sense', k.ball([x, low(x) + 0.05, 0.03], 0.055, k.mat('#7fe0b5'), [1.3, 0.8, 0.8])));
    k.add('sense', k.ball([-0.35, -0.05, 0.16], 0.11, green, [2.9, 0.8, 0.8]));
    const paths = [[[0.75, -1.12, 0.42], [0.2, -1.3, 0.3], [-0.5, -1.45, 0.2], [-2, -1.5, 0.15]], [[P1[0], 0.95, 0.06], [-0.8, 0.3, 0.14], [-1.1, -0.6, 0.15], [-2, -1.42, 0.12]], [[-1.52, low(-1.52), 0.03], [-1.45, 0.4, 0.1], [-1.4, -0.6, 0.12], [-2, -1.34, 0.12]], [[-0.35, -0.05, 0.16], [-0.8, -0.5, 0.18], [-1.3, -1.1, 0.16], [-2, -1.46, 0.18]]];
    paths.forEach(p => k.add('nerve', k.tube(p, 0.026, nerve, { n: 50 })));
    const curves = paths.map(p => new THREE.CatmullRomCurve3(p.map(k.V))), sig = k.add('nerve', k.many(new THREE.SphereGeometry(0.06, 10, 8), k.mat('#fff3b0', { emissive: '#ffd84a', emissiveIntensity: 1 }), paths.map(() => [[0, 0, 0]])));

    // Blood: two deep vessels, risers, and loops that can widen
    const red = k.mat('#e5484d'), blue = k.mat('#4c7fe0');
    k.add('deep', k.tube([[-2, -0.5, 0.1], [-0.6, -0.42, 0.14], [0.7, -0.52, 0.12], [2, -0.46, 0.1]], 0.075, red), k.tube([[-2, -0.7, 0.1], [-0.6, -0.64, 0.14], [0.7, -0.72, 0.12], [2, -0.66, 0.1]], 0.095, blue));
    const soft = [];
    const loop = (pts, r, mat) => { const m = k.tube(pts, r, mat, { n: 34 }); m.userData.base = m.geometry.attributes.position.array.slice(); soft.push(m); k.add('loops', m); };
    loop([[-2, 0.62, 0.08], [-0.7, 0.66, 0.1], [0.7, 0.62, 0.1], [2, 0.66, 0.08]], 0.04, red); loop([[-2, 0.5, 0.08], [-0.7, 0.54, 0.1], [0.7, 0.5, 0.1], [2, 0.54, 0.08]], 0.05, blue);
    [-1.2, 0.3, 1.5].forEach(x => { loop([[x, -0.46, 0.12], [x + 0.05, 0.1, 0.16], [x, 0.63, 0.1]], 0.05, red); loop([[x + 0.25, 0.52, 0.1], [x + 0.28, 0, 0.16], [x + 0.25, -0.68, 0.12]], 0.06, blue); });
    for (let n = -2; n <= 2; n++) { const x = n * 0.698; loop([[x - 0.06, 0.64, 0.09], [x - 0.05, 0.9, 0.07], [x, 1.1, 0.05]], 0.026, red); loop([[x, 1.1, 0.05], [x + 0.05, 0.9, 0.07], [x + 0.08, 0.52, 0.09]], 0.026, blue); }
    const swell = (d) => soft.forEach(m => { const p = m.geometry.attributes.position, n = m.geometry.attributes.normal.array, b = m.userData.base; for (let i = 0; i < b.length; i++) p.array[i] = b[i] + n[i] * d; p.needsUpdate = true; });
    const tip = (x, y, z) => { const v = new THREE.Vector3(...h(x, y, z)); hair.localToWorld(v); return v.toArray(); };
    link();
    return {
      pins: { epi: [1.5, 1.42, 0], papilla: [-0.7, 1.05, 0.05], dermis: [0.9, 0.1, 0], fat: [-0.9, -1.2, 0.05], shaft: () => tip(0.3, 2.2, -0.2), bulb: () => tip(-0.85, -1.1, 0.4), arrector: () => [(A.x + B.x) / 2 + 0.25, (A.y + B.y) / 2 - 0.1, 0.1], seb: () => tip(0.3, 0.55, 0.3), pore: [1.38, 1.55, 0], ecc: [1.35, -0.72, 0.5], apo: [-1.35, -0.62, 0.6],
        merkel: [-1.52, 1.15, 0.05], meiss: [P1[0], 1.05, 0.1], ruff: [-0.35, -0.05, 0.2], pacini: [0.75, -0.9, 0.5], loop: [0.7, 1.1, 0.05], artery: [-1.4, -0.47, 0.15], vein: [1.1, -0.68, 0.15] },
      tick(t, s) {
        const pull = s === 1 ? wave(t, 5) : 0; hair.rotation.z = pull * 0.27; sebG.rotation.z = pull * 0.27; link();
        for (let i = 0; i < 5; i++) { const u = (t / 5 + i / 5) % 1; d1.set(i, eccC.getPointAt(u).toArray(), 0.9); }
        for (let i = 0; i < 4; i++) { const u = (t / 7 + i / 4) % 1; d2.set(i, apoC.getPointAt(u).toArray(), 1.15); }
        bead.scale.setScalar(0.4 + ((t / 5) % 1) * 1.1);
        const press = s === 3 ? Math.max(0, Math.sin(t * 5)) * 0.1 : 0; onion.scale.set(1 + press * 0.5, 1 - press, 1);
        curves.forEach((c, i) => sig.set(i, c.getPointAt((t * 0.45 + i * 0.25) % 1).toArray(), s === 3 ? 1 : 0.001));
        if (s === 4) { const w = wave(t, 7); swell(0.028 * w - 0.01); return w > 0.5 ? 'Hot: vessels widen, heat escapes' : 'Cold: vessels narrow, heat stays'; }
        if (s === 1) return pull > 0.5 ? 'Muscle short, hair upright' : 'Muscle relaxed, hair slanted';
        return '';
      }
    };
  }
};

const muscle = {
  title: 'Inside a skeletal muscle', moves: true,
  steps: [
    { id: 'wraps', title: '1. Wrappings', say: 'Cables inside cables. <strong>Epimysium</strong> wraps the whole muscle, <strong>perimysium</strong> wraps each bundle (fascicle), and <strong>endomysium</strong> wraps each single fiber.',
      cam: [5.2, 2.9, 6.6], at: [0.2, 0, 0], show: ['bundle'], pins: { epim: 'Epimysium', perim: 'Perimysium (one fascicle)', endom: 'Endomysium (one fiber)' } },
    { id: 'fiber', title: '2. One fiber', say: 'Pull out one fiber. It is packed with <strong>myofibrils</strong>, and every one is striped in step with its neighbors. That is why the whole fiber looks striped. The <strong>nuclei</strong> are pushed to the edge.',
      cam: [4.6, 2.5, 6.2], at: [0.2, 0, 0], show: ['fiber'], pins: { lemma: 'Cell membrane (sarcolemma)', nucleus: 'Nucleus at the edge', fibril: 'Myofibril', mito: 'Mitochondrion' } },
    { id: 'triad', title: '3. The order', say: 'Follow the yellow signal. It runs along the surface, then dives down the <strong>T-tubule</strong>. The <strong>sarcoplasmic reticulum</strong> on both sides releases <strong>Ca²⁺</strong> (gold dots) right onto the filaments, all through the fiber at once.',
      cam: [1.6, 2, 6.4], at: [0, 0.15, 0], show: ['triad', 'ca', 'spark'], pins: { tt: 'T-tubule', sr: 'Sarcoplasmic reticulum', surf: 'Cell membrane' } },
    { id: 'slide', title: '4. The pull', say: 'With Ca²⁺ there, myosin heads grab and pull the thin filaments inward. The <strong>Z lines</strong> move closer. Look at the bars below: the <strong>A band keeps its length</strong>, and the I bands shrink.',
      cam: [1, 1.6, 6.6], at: [0, -0.1, 0], show: ['sarco'], pins: { z: 'Z line', thick: 'Thick (myosin)', thin: 'Thin (actin)', a: 'A band', i: 'I band' } }
  ],
  build(k) {
    const { THREE } = k, X = [0, 0, Math.PI / 2];
    const cyl = (r, a, b, y, z, mat, open) => k.mesh(new THREE.CylinderGeometry(r, r, b - a, 28, 1, !!open), mat, [(a + b) / 2, y, z], X);
    const double = (c, o = {}) => k.mat(c, { side: THREE.DoubleSide, ...o });
    // 1. bundles
    const flesh = k.mat('#c9505c'), flesh2 = k.mat('#d8707a');
    k.add('bundle', cyl(1.62, -2.6, -1.1, 0, 0, double('#e9dcc8'), true));
    hex(1, 1.0).forEach(([y, z], n) => {
      k.add('bundle', cyl(0.49, -2.6, n === 0 ? -0.5 : n === 3 ? 0.7 : 0, y, z, double('#e7b98e'), true));
      hex(1, 0.3).forEach(([b, c], m) => k.add('bundle', cyl(0.135, -2.55, (n === 3 ? 1.7 : 0.9) + 0.25 * k.rnd(n * 9 + m), y + b, z + c, m % 2 ? flesh : flesh2)));
    });
    k.add('bundle', cyl(0.137, -2.5, 2.9, 0, 0, k.mat('#c0303f')), cyl(0.155, -2.5, 2.2, 0, 0, double('#f2d9a6', { transparent: true, opacity: 0.55 }), true));
    // 2. one fiber. Stripes: dark A band, pale I band, thin Z line
    const P = 0.56, stripes = (part, list, r) => {
      const a = [], i = [], z = [];
      list.forEach(([y, zz, x0, x1]) => { for (let n = Math.ceil(x0 / P); (n + 1) * P <= x1; n++) { const x = n * P; i.push([[x + P / 2, y, zz], 1, X]); a.push([[x + P / 2, y, zz], 1, X]); z.push([[x, y, zz], 1, X]); } });
      const g = (h, q) => new THREE.CylinderGeometry(r * q, r * q, h, 20);
      k.add(part, k.many(g(P, 0.985), k.mat('#f2b6bf'), i), k.many(g(P * 0.6, 1), k.mat('#a92c55'), a), k.many(g(0.03, 1.02), k.mat('#4d1f3c'), z));
    };
    stripes('fiber', hex(2, 0.44).map(([y, z], n) => [y, z, -2.9, [2.3, 1.2, 1.7, 2.8, 1.5][n % 5]]), 0.205);
    k.add('fiber', cyl(1.18, -2.9, -0.5, 0, 0, double('#e6a3ad', { transparent: true, opacity: 0.55 }), true));
    k.add('fiber', k.many(new THREE.SphereGeometry(0.2, 18, 12), k.mat('#5a4b9b'), [[-2.2, 0.9], [-1.5, 2.3], [-0.95, 1.1], [-1.9, 4.4], [-1.1, 0.1]].map(([x, a]) => [[x, 1.16 * Math.sin(a), 1.16 * Math.cos(a)], [1.7, 0.75, 0.75]])));
    k.add('fiber', k.many(new THREE.CapsuleGeometry(0.05, 0.24, 4, 8), k.mat('#e8833a'), Array.from({ length: 16 }, (_, i) => { const a = i * 2.4; return [[-0.3 + i * 0.1, 0.92 * Math.sin(a), 0.92 * Math.cos(a)], 1, X]; })));
    // 3. T-tubules and sarcoplasmic reticulum around one myofibril
    const Q = 1.5, ts = [-2.25, -0.75, 0.75, 2.25].flatMap(x => [x]), ring = (r, tb) => new THREE.TorusGeometry(r, tb, 12, 40), RY = [0, Math.PI / 2, 0];
    { const a = [], i = [], z = []; for (let n = -2; n < 2; n++) { const x = n * Q + Q / 2; i.push([[x, 0, 0], 1, X]); a.push([[x, 0, 0], 1, X]); } for (let n = -2; n <= 2; n++) z.push([[n * Q, 0, 0], 1, X]);
      const g = (h, r) => new THREE.CylinderGeometry(r, r, h, 36); k.add('triad', k.many(g(Q, 0.5), k.mat('#f2b6bf'), i), k.many(g(Q * 0.62, 0.507), k.mat('#a92c55'), a), k.many(g(0.05, 0.515), k.mat('#4d1f3c'), z)); }
    const tx = [-2, -1, 1, 2].flatMap(n => [n * Q + (n < 0 ? 1 : -1) * Q * 0.19]).concat([-Q * 0.19, Q * 0.19]).sort((a, b) => a - b); // at each A–I junction
    const sky = k.mat('#4c8df0'), lilac = k.mat('#c7a5ee', { transparent: true, opacity: 0.85 });
    k.add('triad', k.many(ring(0.6, 0.05), sky, tx.map(x => [[x, 0, 0], 1, RY])), k.many(ring(0.6, 0.085), lilac, tx.flatMap(x => [[[x - 0.14, 0, 0], 1, RY], [[x + 0.14, 0, 0], 1, RY]])));
    const bars = []; for (let n = 0; n < tx.length - 1; n++) { const a = tx[n] + 0.18, b = tx[n + 1] - 0.18; if (b > a) for (let j = 0; j < 12; j++) { const w = (j / 12) * TAU; bars.push([[(a + b) / 2, 0.6 * Math.sin(w), 0.6 * Math.cos(w)], [1, b - a, 1], X]); } }
    k.add('triad', k.many(new THREE.CylinderGeometry(0.028, 0.028, 1, 8), lilac, bars));
    k.add('triad', k.mesh(new THREE.BoxGeometry(6, 0.06, 1.5), k.mat('#e6a3ad'), [0, 1.3, -0.1]), k.many(new THREE.CylinderGeometry(0.05, 0.05, 0.72, 12), sky, tx.map(x => [[x, 0.96, 0]])));
    const ca = k.add('ca', k.many(new THREE.SphereGeometry(0.035, 8, 6), k.mat('#ffc933', { emissive: '#ffb000', emissiveIntensity: 0.6 }), Array.from({ length: 180 }, () => [[0, 0, 0]])));
    const glow = k.mat('#fff08a', { emissive: '#ffd400', emissiveIntensity: 1 }), spark = k.add('spark', k.ball([0, 1.36, 0.3], 0.13, glow, [1.8, 0.6, 1])), dive = k.add('spark', k.many(ring(0.6, 0.065), glow, tx.map(x => [[x, 0, 0], 0.001, RY]))), fall = k.add('spark', k.many(new THREE.SphereGeometry(0.08, 10, 8), glow, tx.map(x => [[x, 1, 0], 0.001])));
    // 4. one sarcomere
    const gold = k.mat('#e0a030'), wine = k.mat('#b5305c'), thick = hex(1, 0.56), thin = [];
    thick.forEach(([y, z]) => [30, 90, 150, 210, 270, 330].forEach(d => { const a = d * Math.PI / 180, p = [y + 0.323 * Math.sin(a), z + 0.323 * Math.cos(a)]; if (!thin.some(q => Math.hypot(q[0] - p[0], q[1] - p[1]) < 0.05)) thin.push(p); }));
    k.add('sarco', k.many(new THREE.CylinderGeometry(0.06, 0.06, 2.1, 12), wine, thick.map(([y, z]) => [[0, y, z], 1, X])), k.mesh(new THREE.TorusGeometry(0.72, 0.02, 8, 40), wine, [0, 0, 0], RY));
    const thinM = k.add('sarco', k.many(new THREE.CylinderGeometry(0.028, 0.028, 1.3, 8), gold, [...thin, ...thin].map(() => [[0, 0, 0]])));
    const plate = () => k.add('sarco', k.mesh(new THREE.CylinderGeometry(1.0, 1.0, 0.07, 40), k.mat('#4c8df0', { transparent: true, opacity: 0.75 }), [0, 0, 0], X)), z1 = plate(), z2 = plate();
    const heads = []; thick.forEach(([y, z], n) => { for (let i = 0; i < 8; i++) [-1, 1].forEach(s => { const x = s * (0.25 + i * 0.105), a = (i * 60 + 30 + n * 20) * Math.PI / 180; heads.push([x, y, z, a, s, i]); }); });
    const headM = k.add('sarco', k.many(new THREE.SphereGeometry(0.055, 10, 8), k.mat('#ff8fb0'), heads.map(() => [[0, 0, 0]])));
    const bar = (c) => k.add('sarco', k.mesh(new THREE.BoxGeometry(1, 0.09, 0.09), k.mat(c), [0, -1.3, 0.4])), bA = bar('#b5305c'), b1 = bar('#f2b6bf'), b2 = bar('#f2b6bf');
    let L = 3.3;
    return {
      pins: { epim: [-1.9, 1.62, 0.2], perim: [0.3, 1.1, 0.5], endom: [2.5, 0.16, 0], lemma: [-2.2, -1.0, 0.7], nucleus: [-0.95, 1.1, 0.6], fibril: [2.4, 0, 0.5], mito: [0.7, -0.75, 0.7],
        tt: [tx[3], 0.95, 0.1], sr: [tx[1] + 0.3, -0.6, 0.3], surf: [-1.6, 1.34, 0.4], z: () => [-L / 2, 0.95, 0], thick: [0.3, 0.55, 0.4], thin: () => [L / 2 - 0.35, 0.75, 0.4], a: [0, -1.34, 0.45], i: () => [L / 2 - (L / 2 - 1.05) / 2, -1.34, 0.45] },
      tick(t, s) {
        const u = (t % 7) / 7;
        if (s === 2) {
          const run = u / 0.25, go = ease((u - 0.3) / 0.25) * (1 - ease((u - 0.75) / 0.2));
          spark.visible = run < 1; spark.position.x = -3 + 6 * clamp(run);
          tx.forEach((x, n) => { const p = clamp((u - (x + 3) / 24 - 0.01) / 0.12), on = p > 0 && p < 1; fall.set(n, [x, 1.3 - 0.75 * p, 0.03], on ? 1 : 0.001); dive.set(n, [x, 0, 0], p >= 1 && u < 0.42 ? 1 : 0.001, RY); });
          for (let i = 0; i < 180; i++) { const x = tx[i % tx.length] + (i % 2 ? 0.14 : -0.14), a = k.rnd(i) * TAU, r = 0.62 - 0.02 * k.rnd(i + 5), dx = (k.rnd(i + 99) - 0.5) * 0.9 * go, rr = r + 0.06 * go; ca.set(i, [x + dx, rr * Math.sin(a), rr * Math.cos(a)], go > 0.02 ? 1 : 0.001); }
          return u < 0.25 ? '1. Signal on the surface' : u < 0.36 ? '2. Down the T-tubules' : u < 0.75 ? '3. Ca²⁺ released' : '4. Ca²⁺ pumped back';
        }
        if (s === 3) {
          const c = ease((u - 0.1) / 0.4) * (1 - ease((u - 0.7) / 0.28)), pulling = u > 0.1 && u < 0.5; L = 3.3 - 0.85 * c;
          z1.position.x = -L / 2; z2.position.x = L / 2;
          thin.forEach(([y, z], n) => { thinM.set(n, [-L / 2 + 0.65, y, z], 1, X); thinM.set(n + thin.length, [L / 2 - 0.65, y, z], 1, X); });
          heads.forEach(([x, y, z, a, sg, i], n) => { const g = pulling ? Math.sin(t * 9 + i) * 0.045 * sg : 0.03 * sg, reach = c > 0.02 || pulling ? 0.17 : 0.12; headM.set(n, [x - g, y + reach * Math.sin(a), z + reach * Math.cos(a)], [1.4, 1, 1]); });
          const I = L / 2 - 1.05; bA.scale.x = 2.1; b1.scale.x = b2.scale.x = Math.max(0.02, I - 0.04); b1.position.x = -1.05 - I / 2 - 0.01; b2.position.x = 1.05 + I / 2 + 0.01;
          return pulling ? 'Ca²⁺ present: shortening' : c > 0.9 ? 'Shortened' : u >= 0.7 ? 'Ca²⁺ gone: back to rest' : 'Relaxed';
        }
        return '';
      }
    };
  }
};

const bone = {
  title: 'Inside compact bone', moves: true,
  steps: [
    { id: 'osteon', title: '1. The osteon', say: 'Compact bone is a pack of columns called <strong>osteons</strong>. Each is a set of tubes inside tubes, the <strong>lamellae</strong>. Cut across, they look like tree rings. Here one is pulled out so you can see the layers.',
      cam: [2.4, 4.2, 6.6], at: [0, -0.1, 0], show: ['block', 'main', 'vessels'], pins: { lam: 'Lamellae', canal: 'Central canal', next: 'Next osteon' } },
    { id: 'canals', title: '2. The canals', say: 'Make the bone clear and the plumbing appears. <strong>Central canals</strong> run lengthwise with a vessel and nerve. <strong>Volkmann’s canals</strong> run across and join them to each other and to the outside.',
      cam: [1.6, 1.8, 7.4], at: [0, -0.3, -0.3], show: ['block', 'main', 'vessels', 'flow'], fade: ['block', 'main'], fadeTo: 0.14, pins: { central: 'Central canal', volk: 'Volkmann’s canal' } },
    { id: 'cells', title: '3. Feeding the cells', say: 'Look down on one slice. Each <strong>osteocyte</strong> sits in a small space (lacuna) between two rings. Its thin arms run through <strong>canaliculi</strong> and touch the next cell. Food and oxygen pass from the canal outward, cell to cell.',
      cam: [0.5, 3.4, 2.6], at: [0, 0.05, 0], show: ['slice', 'cells', 'food'], pins: { vessel: 'Vessel in the central canal', cell: 'Osteocyte in its lacuna', arm: 'Canaliculi' } }
  ],
  build(k) {
    const { THREE } = k, A = k.mat('#ecd6b4'), B = k.mat('#d9b98c');
    const tubeY = (ri, ro, y0, y1, mat, seg = 56) => new THREE.Mesh(new THREE.LatheGeometry([[ri, y0], [ro, y0], [ro, y1], [ri, y1], [ri, y0]].map(p => new THREE.Vector2(...p)), seg), Object.assign(mat.clone(), { side: THREE.DoubleSide, flatShading: false }));
    const ost = (part, x, z, tops) => tops.forEach((y, i) => { const m = tubeY(0.14 + i * 0.105, 0.245 + i * 0.105 - 0.006, -1.7, y, i % 2 ? B : A); m.position.set(x, 0, z); k.add(part, m); });
    ost('main', 0, 0.35, [1.5, 1.2, 0.9, 0.6, 0.3]);
    const near = [[-1.38, -0.3], [1.38, -0.3], [0, -1.02]]; near.forEach(([x, z]) => ost('block', x, z, [0, 0, 0, 0, 0]));
    // Older bone fills the gaps between osteons
    const s = new THREE.Shape([[-2.05, 1.75], [2.05, 1.75], [2.05, -0.2], [0.68, -0.28], [0.3, 0.1], [-0.3, 0.1], [-0.68, -0.28], [-2.05, -0.2]].map(p => new THREE.Vector2(...p)));
    near.forEach(([x, z]) => { const h = new THREE.Path(); h.absarc(x, -z, 0.665, 0, TAU, true); s.holes.push(h); });
    const fill = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 1.68, bevelEnabled: false, curveSegments: 40 }), k.mat('#c9a777')); fill.rotation.x = -Math.PI / 2; fill.position.y = -1.7; k.add('block', fill);
    const red = k.mat('#e5484d'), blue = k.mat('#4c7fe0'), gold = k.mat('#f0cf52'), pipes = [];
    const trio = (x, z, y1) => { k.add('vessels', k.rod([x - 0.05, -1.95, z], [x - 0.05, y1, z], 0.042, red), k.rod([x + 0.05, -1.95, z + 0.02], [x + 0.05, y1, z + 0.02], 0.05, blue), k.rod([x, -1.95, z + 0.07], [x, y1, z + 0.07], 0.018, gold)); pipes.push([[x - 0.05, -1.95, z], [x - 0.05, y1, z]]); };
    trio(0, 0.35, 1.85); near.forEach(([x, z]) => trio(x, z, 0.3));
    [[[0, 0.35], [-1.38, -0.3], -0.5], [[0, 0.35], [1.38, -0.3], -1.05], [[1.38, -0.3], [2.5, -0.1], -0.5], [[-1.38, -0.3], [0, -1.02], -1.2]].forEach(([a, b, y]) => { k.add('vessels', k.rod([a[0], y, a[1]], [b[0], y - 0.05, b[1]], 0.036, red), k.rod([a[0], y - 0.1, a[1]], [b[0], y - 0.15, b[1]], 0.042, blue)); pipes.push([[a[0], y, a[1]], [b[0], y - 0.05, b[1]]]); });
    const flow = k.add('flow', k.many(new THREE.SphereGeometry(0.062, 10, 8), k.mat('#ffd2c8', { emissive: '#ff7a66', emissiveIntensity: 0.7 }), pipes.flatMap(() => [0, 1, 2].map(() => [[0, 0, 0]]))));
    // One slice seen from above
    const R = [0.24, 0.5, 0.76, 1.02, 1.28, 1.54]; for (let i = 0; i < 5; i++) k.add('slice', tubeY(R[i], R[i + 1] - 0.012, -0.12, 0, i % 2 ? B : A, 90));
    k.add('slice', k.rod([0, -0.3, 0], [0, 0.16, 0], 0.13, red));
    const cells = [], arms = [], dots = [], up = new THREE.Vector3(0, 1, 0);
    for (let i = 1; i < 5; i++) { const n = 4 + i * 3; for (let j = 0; j < n; j++) { const a = ((j + (i % 2) * 0.5 + 0.18 * (k.rnd(i * 31 + j) - 0.5)) / n) * TAU; cells.push([R[i] - 0.006, a, i]); } }
    const at = (r, a) => new THREE.Vector3(r * Math.cos(a), 0.012, r * Math.sin(a));
    cells.forEach(([r, a, i]) => { const p = at(r, a), inner = i === 1 ? [[0.14, a], [0.14, a + 0.5], [0.14, a - 0.5]] : cells.filter(c => c[2] === i - 1).sort((x, y) => at(x[0], x[1]).distanceTo(p) - at(y[0], y[1]).distanceTo(p)).slice(0, 2); inner.forEach(c => { const q = at(c[0], c[1]); arms.push([q, p]); });
      for (let j = 0; j < 9; j++) { const w = a + (j / 9) * TAU + 0.3; arms.push([p, p.clone().add(new THREE.Vector3(Math.cos(w), 0, Math.sin(w)).multiplyScalar(0.12 + 0.05 * k.rnd(j + i)))]); } });
    const ink = k.mat('#6b4a8c'), armM = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.0055, 0.0055, 1, 5), k.mat('#7b5a6e'), arms.length), o = new THREE.Object3D();
    arms.forEach(([a, b], i) => { const d = b.clone().sub(a), L = d.length(); o.position.copy(a).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(up, d.normalize()); o.scale.set(1, L, 1); o.updateMatrix(); armM.setMatrixAt(i, o.matrix); }); armM.frustumCulled = false; k.add('cells', armM);
    k.add('cells', k.many(new THREE.SphereGeometry(0.05, 14, 10), ink, cells.map(([r, a]) => [at(r, a).toArray(), [0.7, 0.5, 1.5], [0, -a, 0]])));
    const routes = arms.filter(([a, b]) => a.distanceTo(b) > 0.19), food = k.add('food', k.many(new THREE.SphereGeometry(0.02, 8, 6), k.mat('#ff9b7a', { emissive: '#ff6a3d', emissiveIntensity: 0.9 }), routes.map(() => [[0, 0, 0]])));
    const v = new THREE.Vector3(), c0 = cells.find(c => c[2] === 3 && c[1] > 0.7) || cells[20];
    return {
      pins: { lam: [0.5, 0.55, 0.6], canal: [0, 1.85, 0.35], next: [-1.38, 0.05, -0.3], central: [0, 1.6, 0.4], volk: [0.75, -1.08, 0.05], vessel: [0, 0.16, 0], cell: at(c0[0], c0[1]).toArray(), arm: at(1.15, 2.3).toArray() },
      tick(t, s) {
        if (s === 1) pipes.forEach(([a, b], i) => { for (let j = 0; j < 3; j++) { const u = (t * 0.28 + j / 3 + i * 0.13) % 1; flow.set(i * 3 + j, a.map((q, n) => q + (b[n] - q) * u), 1); } });
        if (s === 2) routes.forEach(([a, b], i) => { v.lerpVectors(a, b, (t * 0.5 + k.rnd(i)) % 1); food.set(i, [v.x, 0.03, v.z], 1); });
        return '';
      }
    };
  }
};

export const SCENES = { skin, muscle, bone };
