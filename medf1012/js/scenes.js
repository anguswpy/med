// Small 3D scenes for the physiology lectures (opened by shared/js/scene3d.js). Shapes, sizes and timing are simplified for teaching.
const TAU = Math.PI * 2;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ramp = (v, a, b) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); };
const NA = '#ff7a59', K = '#57a0ff', CA = '#ffc933', NT = '#5fe0b0', HEAD = '#d9b27c', TAIL = '#8d7350';
const glow = (k, c, o = {}) => k.mat(c, { emissive: c, emissiveIntensity: 0.35, ...o });
// A clip of the slow story: play from a to b, hold for a moment, start again
const clip = (t, [a, b], speed = 1, hold = 1.4) => Math.min(b, a + (t * speed) % (b - a + hold * speed));
const mv = (v) => `Inside: ${v > 0 ? '+' : v < 0 ? '−' : ''}${Math.abs(Math.round(v))} mV`;

// A channel cut open at the front so the pore shows. Profile = [radius, height] from bottom to top
function channel(k, [x, y, z], mat, R = 0.34, h = 0.56) {
  const { THREE } = k, prof = [[0.2, -h], [R, -h + 0.06], [R * 0.9, 0], [R, h - 0.06], [0.2, h], [0.12, h * 0.35], [0.11, -h * 0.2], [0.2, -h]].map(p => new THREE.Vector2(...p));
  const g = new THREE.Group(), open = 0.75, m = Object.assign(mat.clone(), { side: THREE.DoubleSide });
  g.add(new THREE.Mesh(new THREE.LatheGeometry(prof, 36, open, TAU - 2 * open), m));
  const cut = new THREE.ShapeGeometry(new THREE.Shape(prof));
  [open, -open].forEach(a => { const c = new THREE.Mesh(cut, m); c.rotation.y = a - Math.PI / 2; g.add(c); });
  g.position.set(x, y, z); return g;
}
// Two layers of lipids with gaps where the proteins sit
function bilayer(k, part, { x0, x1, z0, z1, y = 0, holes = [], s = 0.17, bend = () => 0 }) {
  const { THREE } = k, heads = [], tails = [];
  for (let z = z1, r = 0; z > z0; z -= s, r++) for (let x = x0 + (r % 2) * s * 0.5; x < x1; x += s) {
    if (holes.some(([hx, hr]) => Math.abs(x - hx) < hr && z > -0.45)) continue;
    const b = y + bend(x);
    heads.push([[x, b + 0.4, z]], [[x, b - 0.4, z]]);
    if (r < 3) tails.push([[x - 0.03, b + 0.19, z]], [[x + 0.03, b - 0.19, z]]);
  }
  k.add(part, k.many(new THREE.SphereGeometry(s * 0.56, 12, 9), k.mat(HEAD), heads), k.many(new THREE.CylinderGeometry(0.016, 0.016, 0.34, 5), k.mat(TAIL), tails));
}
const stretch = (m, A, B, r) => { const d = B.clone().sub(A), L = d.length(); m.position.copy(A).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(new A.constructor(0, 1, 0), d.normalize()); m.scale.set(r, L, r); };

const spike = {
  title: 'Ion channels during a spike', moves: true,
  steps: [
    { id: 'rest', title: '1. Rest', say: 'Two things run all the time. The <strong>pump</strong> burns ATP to push 3 Na⁺ (red) out and bring 2 K⁺ (blue) in. The <strong>leak channel</strong> lets a little K⁺ slip back out. Positive charge leaves, so the inside sits near <strong>−70 mV</strong>. Both big gated channels are shut.',
      cam: [-0.5, 1.5, 7.9], at: [-0.1, 0, 0], pins: { pump: 'Pump (uses ATP)', leak: 'K⁺ leak', nav: 'Na⁺ channel, shut', kv: 'K⁺ channel, shut', out: 'OUTSIDE', in: 'INSIDE' } },
    { id: 'up', title: '2. Up', say: 'The membrane reaches threshold and the <strong>Na⁺ doors snap open</strong>. Na⁺ is crowded outside and the inside is negative, so it pours <strong>in</strong>. Each ion that enters opens more doors. The voltage shoots up to about <strong>+30 mV</strong>.',
      cam: [0.9, 1.1, 6.3], at: [0.5, 0, 0], pins: { nav: 'Na⁺ door open', kv: 'K⁺ door still shut', ball: 'Plug waiting' } },
    { id: 'down', title: '3. Down', say: 'A <strong>plug swings up and blocks the Na⁺ channel</strong>. That is inactivation. At the same moment the slow K⁺ doors finally open and K⁺ rushes <strong>out</strong>. Losing positive charge brings the inside back down.',
      cam: [1.4, 1.1, 6.3], at: [0.9, 0, 0], pins: { nav: 'Na⁺ channel plugged', kv: 'K⁺ door open' } },
    { id: 'dip', title: '4. The dip', say: 'The K⁺ doors are <strong>slow to close</strong>, so a little too much K⁺ leaves and the voltage dips below rest. Meanwhile the Na⁺ door shuts and the plug drops away. Only now can the channel fire again. That wait is the <strong>refractory period</strong>.',
      cam: [1.4, 1.1, 6.3], at: [0.9, 0, 0], pins: { nav: 'Plug leaves, ready again', kv: 'K⁺ door closing late' } },
    { id: 'all', title: '5. Whole spike', say: 'Now watch it in one go and say each step out loud: <strong>Na⁺ in, plug, K⁺ out, late close</strong>. The real thing takes about 1 to 2 thousandths of a second. So few ions move that the concentrations hardly change.',
      cam: [0, 1.5, 7.9], at: [0, 0, 0], pins: { nav: 'Na⁺', kv: 'K⁺' } }
  ],
  build(k) {
    const { THREE } = k, XP = -1.95, XL = -0.75, XN = 0.55, XK = 1.85, Z = -0.05;
    bilayer(k, 'wall', { x0: -2.9, x1: 2.9, z0: -1.5, z1: 0.14, holes: [[XP, 0.44], [XL, 0.3], [XN, 0.4], [XK, 0.4]] });
    // Crowds: mostly Na⁺ outside, mostly K⁺ inside
    const crowd = (n, c, r, up, seed) => { const list = Array.from({ length: n }, (_, i) => { const s = (up(i) ? 1 : -1); return [[-2.8 + 5.6 * k.rnd(i + seed), s * (0.85 + 0.75 * k.rnd(i + seed + 90)), -1.3 + 1.1 * k.rnd(i + seed + 180)]]; }); const m = k.many(new THREE.SphereGeometry(r, 12, 9), k.mat(c), list); k.add('crowd', m); return { m, list }; };
    const c1 = crowd(40, NA, 0.062, i => i > 4, 1), c2 = crowd(40, K, 0.08, i => i < 3, 500);
    // Pump: two halves that rock, open to the inside, then to the outside
    const pg = k.mat('#b58ae0'), pump = new THREE.Group(), L = new THREE.Group(), R = new THREE.Group(); pump.position.set(XP, 0, Z); pump.add(L, R); k.add('pump', pump);
    [[L, -1], [R, 1]].forEach(([g, s]) => g.add(k.mesh(new THREE.CapsuleGeometry(0.17, 0.72, 6, 18), pg, [s * 0.21, 0, 0])));
    const pNa = k.add('pump', k.many(new THREE.SphereGeometry(0.075, 12, 9), glow(k, NA), [0, 1, 2].map(() => [[0, 0, 0]]))), pK = k.add('pump', k.many(new THREE.SphereGeometry(0.092, 12, 9), glow(k, K), [0, 1].map(() => [[0, 0, 0]])));
    // Channels
    k.add('leak', channel(k, [XL, 0, Z], k.mat('#3f7fc4'), 0.24)); k.add('nav', channel(k, [XN, 0, Z], k.mat('#c9563f'))); k.add('kv', channel(k, [XK, 0, Z], k.mat('#3468b8')));
    const door = (part, x, c) => { const g = new THREE.Group(); g.position.set(x - 0.15, 0.08, Z); g.add(k.mesh(new THREE.BoxGeometry(0.3, 0.07, 0.24), k.mat(c), [0.15, 0, 0])); k.add(part, g); return g; };
    const dN = door('nav', XN, '#ffe0d6'), dK = door('kv', XK, '#d5e6ff');
    const ball = k.add('nav', k.ball([0, 0, 0], 0.15, k.mat('#f3d27a'))), chain = k.add('nav', new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 8), k.mat('#f3d27a'))), root = new THREE.Vector3(XN + 0.34, -0.5, Z);
    const stream = (part, c, r, n) => k.add(part, k.many(new THREE.SphereGeometry(r, 14, 10), glow(k, c), Array.from({ length: n }, () => [[0, 0, 0], 0.001])));
    const sN = stream('nav', NA, 0.078, 26), sK = stream('kv', K, 0.096, 22), sL = stream('leak', K, 0.085, 3);
    // Slow-motion clock. 0 rest, 2 threshold, 4.6 peak, 8.4 back at rest level, 10 lowest, 12.5 rest again
    const naOpen = (c) => ramp(c, 2, 2.5) * (1 - ramp(c, 10, 10.6)), plug = (c) => ramp(c, 4.4, 5) * (1 - ramp(c, 10.8, 11.8)), kOpen = (c) => ramp(c, 4.6, 5.6) * (1 - ramp(c, 9.6, 10.6));
    const volt = (c) => -70 + 15 * ramp(c, 1, 2.2) + 85 * ramp(c, 2.2, 4.6) - 100 * ramp(c, 4.9, 8.4) - 12 * ramp(c, 8, 9.6) + 12 * ramp(c, 10.2, 12.5);
    const CLIPS = [null, [1.2, 4.6], [4.2, 8.4], [8.4, 12.6], [0.6, 13]];
    const pour = (m, n, x, dir, c, gate, D) => { for (let i = 0; i < n; i++) { const u = ((c / D + i / n) % 1 + 1) % 1, born = c - u * D, w = Math.abs(1 - 2 * u), sp = Math.max(0, w - 0.3); m.set(i, [x + (k.rnd(i) - 0.5) * 2.1 * sp + 0.03 * Math.sin(i * 5), dir * (1.55 - 3.1 * u), Z + 0.05 + (k.rnd(i + 40) - 0.3) * 0.8 * sp], gate(born + D * 0.4) ? 1 : 0.001); } };
    return {
      pins: { pump: [XP, 0.62, 0.1], leak: [XL, 0.52, 0.1], nav: [XN, 0.56, 0.2], kv: [XK, 0.56, 0.2], ball: () => [ball.position.x + 0.25, ball.position.y - 0.28, 0.2], out: [-2.35, 1.5, 0], in: [-2.35, -1.25, 0] },
      tick(t, s) {
        const c = s ? clip(t, CLIPS[s], s === 4 ? 1.1 : 0.9) : 0;
        c1.list.forEach(([p], i) => c1.m.set(i, [p[0] + 0.07 * Math.sin(t * 1.3 + i), p[1] + 0.06 * Math.sin(t * 1.7 + i * 2), p[2]]));
        c2.list.forEach(([p], i) => c2.m.set(i, [p[0] + 0.07 * Math.sin(t * 1.1 + i), p[1] + 0.06 * Math.sin(t * 1.5 + i * 2), p[2]]));
        // Pump cycle
        const u = (t / 5) % 1, flip = ramp(u, 0.2, 0.32) * (1 - ramp(u, 0.7, 0.82)), tilt = (flip - 0.5) * 0.5; L.rotation.z = tilt; R.rotation.z = -tilt;
        const up = -1.35 + 1.15 * ramp(u, 0, 0.17) + 0.4 * ramp(u, 0.2, 0.32) + 1.2 * ramp(u, 0.34, 0.5), dn = 1.35 - 1.15 * ramp(u, 0.48, 0.66) - 0.4 * ramp(u, 0.7, 0.82) - 1.2 * ramp(u, 0.84, 1);
        for (let i = 0; i < 3; i++) pNa.set(i, [XP + (i - 1) * 0.1 * (1 + Math.max(0, Math.abs(up) - 0.3)), up + (i % 2) * 0.13, Z + 0.24], u < 0.5 ? 1 : 0.001);
        for (let i = 0; i < 2; i++) pK.set(i, [XP + (i - 0.5) * 0.18, dn, Z + 0.24], u > 0.48 && u < 0.995 ? 1 : 0.001);
        // Doors, plug and streams
        dN.rotation.z = -1.45 * naOpen(c) + 0; dK.rotation.z = -1.45 * kOpen(c);
        const h = plug(c); ball.position.set(XN + 0.5 * (1 - h) * (1 - 0.1 * h), -0.98 + 0.5 * h + 0.03 * Math.sin(t * 2) * (1 - h), Z + 0.06); stretch(chain, root, ball.position, 0.025);
        pour(sN, 26, XN, 1, c, b => naOpen(b) > 0.5 && plug(b) < 0.4, 1.5);
        pour(sK, 22, XK, -1, c, b => kOpen(b) > 0.45, 1.7);
        for (let i = 0; i < 3; i++) { const q = (t / 4 + i / 3) % 1; sL.set(i, [XL + (i - 1) * 0.3 * Math.max(0, Math.abs(1 - 2 * q) - 0.35), -1.4 + 2.8 * q, Z + 0.05], 1); }
        return mv(volt(c));
      }
    };
  }
};

const axon = {
  title: 'A spike travelling along an axon', moves: true,
  steps: [
    { id: 'copy', title: '1. Patch to patch', say: 'The red ring is where Na⁺ is pouring in <strong>right now</strong>. That charge spreads forward inside the axon and pushes the next patch to threshold, which fires its own full spike. So the signal never fades.',
      cam: [1.6, 2, 8], at: [0, 0, 0], show: ['bare', 'ions'], pins: { fire: 'Firing: Na⁺ in', next: 'Next patch: charge arriving', rest: 'At rest' } },
    { id: 'oneway', title: '2. One way only', say: 'Charge spreads <strong>backward</strong> too, so why does the spike not turn round? The grey patch just fired, and its Na⁺ channels are still <strong>plugged</strong>. They cannot open again yet. The only way is forward.',
      cam: [0.6, 1.6, 6], at: [0, 0, 0], show: ['bare', 'ions'], pins: { fire: 'Firing', behind: 'Inactivated: cannot refire', next: 'Can fire' } },
    { id: 'jump', title: '3. Myelin', say: '<strong>Myelin</strong> wraps the axon like tape and stops charge leaking out. Channels are packed at the bare gaps, the <strong>nodes of Ranvier</strong>. Charge shoots along inside the wrapped part and the spike appears only at each node. It seems to jump.',
      cam: [1.6, 2, 8], at: [0, 0, 0], show: ['core', 'myelin', 'spark'], pins: { node: 'Node of Ranvier', sheath: 'Myelin sheath' } },
    { id: 'race', title: '4. Race', say: 'Same axon width, same start. The bare one has to fire <strong>every</strong> patch. The myelinated one only fires at the nodes, so it wins easily. A wider axon helps too. Lose the myelin, as in <strong>multiple sclerosis</strong>, and signals slow down or stop.',
      cam: [1.4, 2.6, 8.4], at: [0, 0, 0], show: ['bare', 'core', 'myelin', 'spark'], pins: { slow: 'No myelin', fast: 'With myelin' } }
  ],
  build(k) {
    const { THREE } = k, N = 76, X0 = -3.4, W = 6.8 / N, turn = [0, 0, Math.PI / 2];
    const rest = new THREE.Color('#d9b27c'), hot = new THREE.Color('#ff5a3c'), off = new THREE.Color('#6d7684'), col = new THREE.Color();
    const x = (i) => X0 + (i + 0.5) * W;
    const bare = k.many(new THREE.CylinderGeometry(0.36, 0.36, W * 1.02, 36), k.mat('#ffffff'), Array.from({ length: N }, (_, i) => [[x(i), 0, 0], 1, turn])); for (let i = 0; i < N; i++) bare.setColorAt(i, rest); k.add('bare', bare);
    const nIn = k.many(new THREE.SphereGeometry(0.07, 12, 9), glow(k, NA), Array.from({ length: 24 }, () => [[0, 0, 0]])), kOut = k.many(new THREE.SphereGeometry(0.085, 12, 9), glow(k, K), Array.from({ length: 16 }, () => [[0, 0, 0]])); k.add('ions', nIn, kOut);
    // Myelinated axon
    const nodes = [-2.9, -1.45, 0, 1.45, 2.9], coreM = k.mat('#d9b27c'); k.add('core', k.mesh(new THREE.CylinderGeometry(0.36, 0.36, 6.8, 32), coreM, [0, 0, 0], turn));
    const rings = nodes.map(n => k.add('core', k.mesh(new THREE.CylinderGeometry(0.378, 0.378, 0.2, 32), k.mat('#d9b27c'), [n, 0, 0], turn)));
    const cuff = new THREE.LatheGeometry([[0.37, -0.58], [0.52, -0.57], [0.6, -0.46], [0.62, 0], [0.6, 0.46], [0.52, 0.57], [0.37, 0.58]].map(p => new THREE.Vector2(...p)), 40);
    const cream = k.mat('#f4ecd2', { transparent: true, opacity: 0.5, side: THREE.DoubleSide, depthWrite: false });
    nodes.slice(1).forEach((n, i) => { const m = (n + nodes[i]) / 2; k.add('myelin', k.mesh(cuff, cream, [m, 0, 0], turn)); [0.44, 0.52].forEach(r => k.add('myelin', k.mesh(new THREE.CylinderGeometry(r, r, 1.1, 36, 1, true), cream, [m, 0, 0], turn))); k.add('myelin', k.ball([m + 0.05, 0.58, 0.18], 0.13, k.mat('#5a4b9b'), [1.9, 0.55, 1])); });
    const jet = k.many(new THREE.SphereGeometry(0.08, 12, 9), glow(k, NA), Array.from({ length: 12 }, () => [[0, 0, 0]])), rush = k.many(new THREE.SphereGeometry(0.07, 12, 9), glow(k, '#ffb199', { emissiveIntensity: 0.9 }), Array.from({ length: 9 }, () => [[0, 0, 0]])); k.add('spark', jet, rush);
    let front = 0;
    const around = (i, r, px) => { const a = k.rnd(i) * TAU; return [px, r * Math.sin(a), r * Math.cos(a)]; };
    return {
      pins: { fire: () => [front, 0.55 + bare.position.y, 0.2], next: () => [front + 0.95, -0.75, 0.3], rest: [3.0, 0.45, 0.2], behind: () => [front - 1.0, -0.75, 0.3], node: [0, 0.45, 0.2], sheath: [0.75, -0.62, 0.3], slow: [-2.6, 1.35, 0.3], fast: [-2.6, -0.4, 0.3] },
      tick(t, s) {
        const race = s === 3, lay = (names, y) => names.forEach(n => { k.parts[n].position.y = y; });
        lay(['bare', 'ions'], race ? 0.85 : 0); lay(['core', 'myelin', 'spark'], race ? -0.85 : 0); bare.position.y = 0;
        const c = s === 1 ? (t * 0.35) % 3.2 - 1.6 : race ? X0 - 0.3 + Math.min(7.6, ((t % 9) * 0.85)) : X0 - 0.4 + (t * 1.0) % 8.2; front = clamp(c, X0, -X0);
        for (let i = 0; i < N; i++) { const d = c - x(i); col.copy(rest); if (d > 0.3) col.lerp(off, ramp(d, 0.3, 0.7) * (1 - ramp(d, 1.9, 2.6))); col.lerp(hot, ramp(d, -0.45, 0) * (1 - ramp(d, 0.25, 0.65))); bare.setColorAt(i, col); }
        bare.instanceColor.needsUpdate = true;
        const alive = c > X0 && c < -X0;
        for (let i = 0; i < 24; i++) { const u = (t * 1.1 + i / 24) % 1; nIn.set(i, around(i, 1.15 - 0.72 * u, c + (k.rnd(i + 60) - 0.5) * 0.34), alive ? 1 - 0.4 * u : 0.001); }
        for (let i = 0; i < 16; i++) { const u = (t * 0.8 + i / 16) % 1, px = c - 0.85 + (k.rnd(i + 90) - 0.5) * 0.5; kOut.set(i, around(i + 30, 0.42 + 0.7 * u, px), px > X0 && px < -X0 ? 1 - 0.5 * u : 0.001); }
        // Myelinated: pause at a node, then shoot to the next
        const T = race ? 0.42 : 1.15, v = race ? (t % 9) / T : (t / T) % 6.2, n = Math.floor(v), f = v - n, at = Math.min(n, 4), on = n <= 4;
        rings.forEach((r, i) => { const d = v - i, h = ramp(d, -0.12, 0.05) * (1 - ramp(d, 0.55, 1)); r.material.color.copy(rest).lerp(off, ramp(d, 0.6, 1) * (1 - ramp(d, 2, 2.6))).lerp(hot, h); r.material.emissive.copy(hot); r.material.emissiveIntensity = h * 0.6; });
        for (let i = 0; i < 12; i++) { const u = clamp(f / 0.5 + k.rnd(i) * 0.2 - 0.1); jet.set(i, around(i, 1.1 - 0.72 * u, nodes[at] + (k.rnd(i + 9) - 0.5) * 0.16), on && f < 0.55 ? 1 : 0.001); }
        for (let i = 0; i < 9; i++) { const u = clamp((f - 0.3 - i * 0.02) / 0.5), go = on && at < 4 && u > 0 && u < 1; rush.set(i, [nodes[at] + 1.45 * u, 0.36 * Math.sin(i * 2.4), 0.36 * Math.cos(i * 2.4)], go ? 1.1 : 0.001); }
        return race ? (v > 4.4 ? (c > 3.3 ? 'Both arrived' : 'Myelinated arrived. Bare one still going') : 'Go') : '';
      }
    };
  }
};

const synapse = {
  title: 'A chemical synapse, cut open', moves: true,
  steps: [
    { id: 'arrive', title: '1. Arrival', say: 'The spike runs down the axon into the <strong>terminal</strong>. Round packets called <strong>vesicles</strong> are already waiting at the membrane, full of transmitter (green). Nothing touches the next cell. There is a real gap, the <strong>cleft</strong>.',
      cam: [1.2, 1.3, 8], at: [0, 0.15, 0], pins: { axon: 'Spike arriving', ves: 'Vesicle', cleft: 'Cleft', post: 'Next cell' } },
    { id: 'calcium', title: '2. Ca²⁺ enters', say: 'The voltage change opens <strong>voltage-gated Ca²⁺ channels</strong>. Ca²⁺ (gold) is about 10,000 times more crowded outside, so it rushes <strong>in</strong>. This is the trigger. No Ca²⁺, no release.',
      cam: [0.7, 0.9, 6], at: [0, 0.1, 0], pins: { ca: 'Ca²⁺ channel' } },
    { id: 'release', title: '3. Release', say: 'Ca²⁺ makes the vesicles <strong>fuse</strong> with the membrane and spill everything into the cleft. That is <strong>exocytosis</strong>. The transmitter only has to drift across a tiny gap.',
      cam: [0.5, 0.7, 5.4], at: [0, -0.1, 0], pins: { fuse: 'Vesicle fusing', nt: 'Transmitter' } },
    { id: 'bind', title: '4. Binding', say: 'Transmitter fits onto <strong>receptors</strong> and their gates open. Here Na⁺ (red) flows in, so the next cell becomes less negative: an <strong>EPSP</strong>. If the receptor let Cl⁻ in instead, it would be an inhibitory signal, an IPSP.',
      cam: [0.6, 0.5, 5.4], at: [0, -0.6, 0], pins: { rec: 'Receptor open', na: 'Na⁺ in' } },
    { id: 'off', title: '5. Switch off', say: 'The message must stop or the next one cannot be heard. Three ways: <strong>reuptake</strong> by a transporter (left), an <strong>enzyme</strong> that breaks it up (middle), and plain <strong>diffusion</strong> away (right). Many drugs work by blocking one of these.',
      cam: [0.4, 0.5, 5.8], at: [0, -0.3, 0], pins: { trans: 'Reuptake', enz: 'Enzyme', away: 'Diffuses away' } }
  ],
  build(k) {
    const { THREE } = k, FLOOR = -0.25, POST = -1.15;
    // Terminal: a flask with the front half taken away
    const line = [[0, FLOOR], [1.35, FLOOR], [1.72, FLOOR + 0.12], [1.9, 0.35], [1.72, 0.85], [1.1, 1.3], [0.52, 1.55], [0.36, 1.9], [0.34, 2.9]], curve = new THREE.CatmullRomCurve3(line.map(([a, b]) => new THREE.Vector3(a, b, 0)), false, 'catmullrom', 0.2).getPoints(70).map(p => new THREE.Vector2(Math.max(0, p.x), p.y));
    const wall = k.mat('#d9a56c', { side: THREE.DoubleSide }); k.add('term', new THREE.Mesh(new THREE.LatheGeometry(curve, 56, Math.PI / 2, Math.PI), wall));
    // Cut edge, drawn as a rim so the shape reads
    [1, -1].forEach(s => k.add('term', new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(curve.map(p => new THREE.Vector3(s * p.x, p.y, 0))), 90, 0.045, 8), k.mat('#f3cf9a'))));
    k.add('term', k.ball([-0.95, 0.75, -0.35], 0.24, k.mat('#e8833a'), [1.7, 0.85, 0.8]));
    const pulse = k.add('pulse', k.mesh(new THREE.TorusGeometry(0.37, 0.07, 10, 40, Math.PI), glow(k, '#fff08a', { emissiveIntensity: 1 }), [0, 2.5, 0], [-Math.PI / 2, 0, Math.PI]));
    // Next cell: a gently curved slab
    const slab = new THREE.Shape(); slab.moveTo(-2.9, POST - 0.1); slab.quadraticCurveTo(0, POST + 0.1, 2.9, POST - 0.1); slab.lineTo(2.9, POST - 0.62); slab.quadraticCurveTo(0, POST - 0.42, -2.9, POST - 0.62); slab.closePath();
    const post = new THREE.Mesh(new THREE.ExtrudeGeometry(slab, { depth: 1.7, bevelEnabled: false, curveSegments: 40 }), k.mat('#7f6aa8')); post.position.z = -1.75; k.add('post', post);
    const RX = [-1.2, -0.4, 0.4, 1.2], recM = k.mat('#4fb58d'), gates = RX.map(x => { k.add('post', channel(k, [x, POST - 0.24, 0.02], recM, 0.27, 0.4)); const g = k.mesh(new THREE.BoxGeometry(0.24, 0.05, 0.2), k.mat('#e8fff4'), [x, POST - 0.3, 0.04]); k.add('post', g); return g; });
    // Ca²⁺ channels in the floor of the terminal
    const CX = [-0.8, 0, 0.8], caM = k.mat('#c79a1e'); const caGate = CX.map(x => { k.add('term', channel(k, [x, FLOOR, 0.02], caM, 0.2, 0.26)); const g = k.mesh(new THREE.BoxGeometry(0.2, 0.045, 0.18), k.mat('#fff0c0'), [x, FLOOR + 0.02, 0.05]); k.add('term', g); return g; });
    const trans = k.add('off', channel(k, [-1.42, FLOOR + 0.06, 0.05], k.mat('#d77fc0'), 0.2, 0.28)), enz = k.add('off', k.mesh(new THREE.TorusGeometry(0.15, 0.065, 12, 28, TAU * 0.78), k.mat('#f0a0d8'), [0.05, POST + 0.36, 0.25], [0, 0, 0.7]));
    // Vesicles: three docked between the channels, more in reserve
    const dock = [-0.4, 0.4, 1.2], skinV = k.mat('#8fc7e8', { transparent: true, opacity: 0.42, depthWrite: false }), ves = dock.map(x => { const m = k.ball([x, FLOOR + 0.27, -0.02], 0.21, skinV); k.add('ves', m); return m; });
    const pool = [[-0.5, 0.55, -0.5], [0.1, 0.62, -0.3], [0.65, 0.55, -0.45], [1.15, 0.6, -0.4], [-0.15, 1.05, -0.35], [0.5, 1.0, -0.5]]; pool.forEach(p => k.add('ves', k.ball(p, 0.19, skinV)));
    k.add('ves', k.many(new THREE.SphereGeometry(0.045, 8, 6), k.mat(NT), pool.flatMap((p, n) => Array.from({ length: 9 }, (_, i) => [[p[0] + 0.1 * Math.sin(i * 2.1 + n), p[1] + 0.1 * Math.cos(i * 1.7), p[2] + 0.09 * Math.sin(i * 3.3)]]))));
    const PER = 15, nt = k.add('nt', k.many(new THREE.SphereGeometry(0.05, 10, 8), glow(k, NT), Array.from({ length: PER * 3 }, () => [[0, 0, 0]])));
    const ca = k.add('ions', k.many(new THREE.SphereGeometry(0.062, 10, 8), glow(k, CA), Array.from({ length: 30 }, () => [[0, 0, 0]]))), na = k.add('ions', k.many(new THREE.SphereGeometry(0.065, 10, 8), glow(k, NA), Array.from({ length: 32 }, () => [[0, 0, 0]])));
    // Clock: 0–2 arrival, 2–4.5 calcium, 4.2–6.5 release, 6.5–9.5 binding, 9.5–13 switch off
    const CLIPS = [[0, 2.1], [1.6, 4.6], [4, 7], [6.2, 9.6], [9.2, 13.2]], mix = (a, b, u) => a.map((v, i) => v + (b[i] - v) * u);
    let fuseAt = 0;
    return {
      pins: { axon: () => [0.3, pulse.position.y, 0], ves: [1.15, 0.72, 0], cleft: [-1.75, -0.65, 0.1], post: [-2.1, POST - 0.3, 0.1], ca: [0, FLOOR + 0.28, 0.1], fuse: [dock[1], FLOOR + 0.5, 0], nt: [0.9, -0.62, 0.3], rec: [RX[2], POST + 0.12, 0.2], na: [RX[1], POST - 0.72, 0.2], trans: [-1.42, 0.12, 0.1], enz: [0.05, POST + 0.55, 0.3], away: [2.25, -0.5, 0.2] },
      tick(t, s) {
        const c = clip(t, CLIPS[s], 0.85), jig = (i, a) => a * Math.sin(t * 2.2 + i * 1.9);
        pulse.position.y = 2.85 - 1.35 * clamp(c / 1.9); pulse.visible = c < 1.95;
        const co = ramp(c, 2, 2.4) * (1 - ramp(c, 4.6, 5.2)); caGate.forEach((g, i) => { g.rotation.z = -1.4 * co; g.position.x = CX[i] - 0.09 * co; });
        for (let i = 0; i < 30; i++) { const x = CX[i % 3], u = clamp((c - 2.1 - 0.075 * i) / 0.9), far = [-2.1 + 4.2 * k.rnd(i), -0.62 + 0.2 * k.rnd(i + 9), 0.1 + 0.35 * k.rnd(i + 20)], end = [x + (k.rnd(i + 5) - 0.5) * 0.7, FLOOR + 0.2 + 0.4 * k.rnd(i + 31), 0.1]; const p = u < 0.4 ? mix(far, [x, FLOOR - 0.28, 0.05], u / 0.4) : u < 0.65 ? mix([x, FLOOR - 0.28, 0.05], [x, FLOOR + 0.28, 0.06], (u - 0.4) / 0.25) : mix([x, FLOOR + 0.28, 0.06], end, (u - 0.65) / 0.35); ca.set(i, [p[0] + jig(i, 0.02), p[1] + jig(i + 7, 0.02), p[2]], 1 - ramp(c, 6.2, 7.4)); }
        // Fusion: the vesicle sinks into the floor and flattens, its content spills
        fuseAt = ramp(c, 4.4, 5.3); ves.forEach((m, i) => { const f = ramp(c, 4.4 + i * 0.25, 5.3 + i * 0.25), back = ramp(c, 11.5, 13); m.position.y = FLOOR + 0.27 - 0.24 * f * (1 - back); m.scale.set(1 + 0.25 * f * (1 - back), Math.max(0.06, 1 - 0.94 * f + 0.94 * back), 1); });
        for (let n = 0; n < 3; n++) for (let i = 0; i < PER; i++) {
          const id = n * PER + i, a = i * 2.4, home = [dock[n] + 0.1 * Math.sin(a), FLOOR + 0.27 + 0.1 * Math.cos(a * 1.3), 0.09 * Math.sin(a * 2)], u = ramp(c, 4.7 + n * 0.25 + 0.05 * i, 6.3 + n * 0.25 + 0.05 * i), bound = id % 3 === 0, rx = RX[id % 4];
          const mid = [dock[n] + (k.rnd(id) - 0.5) * 1.3, -0.58 + 0.24 * (k.rnd(id + 50) - 0.5), 0.1 + 0.3 * k.rnd(id + 70)], land = bound ? [rx + (i % 2 ? 0.17 : -0.17), POST + 0.19, 0.1] : [mid[0], -0.75 + 0.3 * k.rnd(id + 3), mid[2]];
          let p = u < 0.5 ? mix(home, [dock[n] + 0.06 * Math.sin(a), FLOOR - 0.12, 0.05], u * 2) : mix([dock[n] + 0.06 * Math.sin(a), FLOOR - 0.12, 0.05], land, u * 2 - 1), z = 1;
          const o = ramp(c, 9.8 + 0.03 * id, 11.6 + 0.03 * id), way = id % 3; // three ways out
          if (o > 0) { if (way === 1) { p = o < 0.6 ? mix(p, [-1.42, FLOOR - 0.24, 0.1], o / 0.6) : mix([-1.42, FLOOR - 0.24, 0.1], [-1.3, FLOOR + 0.45, 0.05], (o - 0.6) / 0.4); } else if (way === 2) { p = mix(p, [0.05, POST + 0.36, 0.25], Math.min(1, o / 0.7)); z = 1 - ramp(o, 0.68, 0.9); } else p = mix(p, [2.9, -0.62 + 0.2 * k.rnd(id), 0.3], o); }
          nt.set(id, [p[0] + jig(id, 0.018), p[1] + jig(id + 5, 0.018), p[2]], Math.max(0.001, z));
        }
        const r = ramp(c, 6.6, 7.1) * (1 - ramp(c, 10.2, 11)); gates.forEach((g, i) => { g.rotation.z = -1.4 * r; g.position.x = RX[i] - 0.11 * r; });
        for (let i = 0; i < 32; i++) { const D = 1.5, u = ((c / D + i / 32) % 1 + 1) % 1, born = c - u * D, x = RX[i % 4], sp = Math.abs(1 - 2 * u); na.set(i, [x + (k.rnd(i) - 0.5) * 1.1 * Math.max(0, sp - 0.35), POST + 0.5 - 1.5 * u, 0.08 + 0.2 * k.rnd(i + 8) * sp], born > 6.5 && born < 10.3 ? 1 : 0.001); }
        enz.rotation.z = 0.7 + 0.25 * Math.sin(t * 6);
        return s === 3 ? (r > 0.5 ? 'Gates open: graded potential' : 'Gates shut') : s === 4 ? (c > 12.4 ? 'Cleft clear, ready again' : 'Clearing the cleft') : '';
      }
    };
  }
};

export const SCENES = { spike, axon, synapse };
