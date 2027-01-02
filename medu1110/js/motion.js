// Movement for the 3D tours: the beating heart with working valves, things flowing along tubes, and waves of squeezing.
// Shapes are bent on the processor from a saved copy of their points and always put back by undo().
import * as THREE from 'three';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = THREE.MathUtils.clamp, smooth = THREE.MathUtils.smoothstep, lerp = THREE.MathUtils.lerp;

// ---- Bending a mesh ----
// Keeps each mesh's own points, gives them in body coordinates, and writes new ones back.
export class Bender {
  constructor() { this.saved = new Map(); }
  take(m) {
    if (this.saved.has(m)) return this.saved.get(m);
    m.updateWorldMatrix(true, false);
    const pos = m.geometry.attributes.position, nor = m.geometry.attributes.normal;
    const home = pos.array.slice(), inv = m.matrixWorld.clone().invert();
    const P = [], N = [], nm = new THREE.Matrix3().getNormalMatrix(m.matrixWorld);
    for (let i = 0; i < pos.count; i++) {
      P.push(V().fromBufferAttribute(pos, i).applyMatrix4(m.matrixWorld));
      N.push(nor ? V().fromBufferAttribute(nor, i).applyMatrix3(nm).normalize() : V(0, 0, 0));
    }
    const s = { home, P, N, inv, pos, lin: new THREE.Matrix3().setFromMatrix4(inv) };
    this.saved.set(m, s);
    return s;
  }
  // Movement for "fully squeezed", worked out once, then only scaled each frame
  shift(m, fn) {
    const s = this.take(m), d = new Float32Array(s.home.length);
    for (let i = 0; i < s.P.length; i++) { const v = fn(s.P[i], s.N[i]).applyMatrix3(s.lin); d[i * 3] = v.x; d[i * 3 + 1] = v.y; d[i * 3 + 2] = v.z; }
    s.d = d;
    return s;
  }
  play(s, a) {
    const out = s.pos.array;
    for (let i = 0; i < out.length; i++) out[i] = s.home[i] + s.d[i] * a;
    s.pos.needsUpdate = true;
  }
  undo() {
    for (const s of this.saved.values()) { s.pos.array.set(s.home); s.pos.needsUpdate = true; }
    this.saved.clear();
  }
}

const own = (o) => { o.geometry?.dispose(); o.material?.dispose(); o.dispose?.(); };
export function stageFor(v) {
  const g = new THREE.Group();
  v.scene.add(g);
  return { g, end: () => { v.scene.remove(g); g.traverse(own); } };
}
function beads(g, n, r, color, { through = false } = {}) {
  const m = new THREE.InstancedMesh(new THREE.SphereGeometry(r, 10, 8), new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: through ? 0.75 : 0.35, roughness: 0.35, depthTest: !through, transparent: through }), n);
  m.frustumCulled = false;
  m.renderOrder = through ? 20 : 0;
  m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  g.add(m);
  return m;
}
const dot = new THREE.Object3D();
function put(m, i, p, s = 1) { dot.position.copy(p); dot.scale.setScalar(Math.max(s, 1e-5)); dot.updateMatrix(); m.setMatrixAt(i, dot.matrix); }
// The same scatter every time, so the picture does not jump between parts
const rnd = (i, k) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };

// ---- The heart ----
// Valve openings measured on the model: middle, direction of flow, radius
export const RING = {
  tri: { c: V(-0.0113, 0.4268, 0.0177), n: V(0.805, -0.255, 0.535).normalize(), r: () => 0.0178 },
  mit: { c: V(0.0232, 0.4282, -0.0162), n: V(0.67, -0.36, 0.645).normalize(), r: (a) => 0.0153 + 0.0026 * Math.cos(2 * (a - 0.9)) },
  aor: { c: V(0.0158, 0.4588, 0.009), n: V(-0.55, 0.83, -0.08).normalize(), R: 0.0145 },
  pul: { c: V(0.0285, 0.464, 0.0352), n: V(0.14, 0.99, 0.0).normalize(), R: 0.0165 }
};
for (const k of ['tri', 'mit']) { const f = RING[k]; f.e1 = V(0, 1, 0).cross(f.n).normalize(); f.e2 = f.n.clone().cross(f.e1); f.at = (a, r, h = 0) => f.c.clone().addScaledVector(f.e1, Math.cos(a) * r).addScaledVector(f.e2, Math.sin(a) * r).addScaledVector(f.n, h); }

// One slowed-down beat. p runs 0 to 1.
export const BEAT = { ms: 6400, phases: [
  [0, 'Filling: inflow valves open'],
  [0.36, 'Atria squeeze: last top-up'],
  [0.48, '“Lub”: inflow valves shut'],
  [0.56, 'Ventricles squeeze: blood out'],
  [0.82, '“Dup”: outflow valves shut'],
  [0.91, 'Ventricles relax']
] };
const beatAt = (p) => ({
  av: (1 - smooth(p, 0.46, 0.51)) + smooth(p, 0.93, 0.99),
  sl: smooth(p, 0.55, 0.61) - smooth(p, 0.79, 0.84),
  vent: smooth(p, 0.47, 0.8) - smooth(p, 0.83, 1),
  atri: smooth(p, 0.34, 0.44) - smooth(p, 0.47, 0.6)
});

const CREAM = new THREE.Color('#f6ead0'), OPEN = new THREE.Color('#4ade9b'), LIT = new THREE.Color('#ffc21a'), MUSCLE = new THREE.Color('#d98a45'), FAULT = new THREE.Color('#ff5a4f');

// inside: show the valves and the blood (needs the cut-open view). Without it the whole heart simply beats.
// fault: 'mr' the mitral valve leaks while the ventricles squeeze, 'as' the aortic valve opens only a little
export function beatingHeart(v, { inside = true, only = '', fault = '' } = {}) {
  const bend = new Bender(), { g, end } = stageFor(v);
  const one = (k) => v.matchKeys([k]).filter(m => m.visible);
  const walls = [];

  // Each chamber narrows toward a line down its middle; the valve rings stay still
  const line = { right: [V(0.008, 0.436, 0.028), V(0.045, 0.392, 0.05)], left: [V(0.021, 0.438, -0.006), V(0.072, 0.396, 0.036)] };
  const mid = V(), rel = V();
  const squeeze = (side, p, inner) => {
    const [a, b] = line[side];
    mid.copy(b).sub(a);
    const t = clamp(rel.copy(p).sub(a).dot(mid) / mid.lengthSq(), 0, 1);
    mid.multiplyScalar(t).add(a);
    let w = 1;
    for (const k of side === 'right' ? ['tri', 'pul'] : ['mit', 'aor']) w *= smooth(p.distanceTo(RING[k].c), 0.019, 0.034);
    return mid.sub(p).multiplyScalar(w * inner);
  };
  for (const side of ['right', 'left']) {
    for (const m of one(`${side} ventricle`)) walls.push(['vent', bend.shift(m, (p, n) => {
      const d = squeeze(side, p, 1), l = d.length() || 1;
      return d.multiplyScalar(lerp(0.1, side === 'left' ? 0.42 : 0.34, smooth(n.dot(d) / l, -0.25, 0.35))).clone();
    })]);
    for (const m of one(`*papillary muscle of ${side} ventricle*`)) walls.push(['vent', bend.shift(m, (p) => squeeze(side, p, side === 'left' ? 0.42 : 0.34).clone())]);
    for (const m of one(`${side} atrium`)) {
      const c = v._bbox(m).getCenter(V());
      const ring = RING[side === 'right' ? 'tri' : 'mit'].c;
      walls.push(['atri', bend.shift(m, (p) => c.clone().sub(p).multiplyScalar(0.11 * smooth(p.distanceTo(ring), 0.018, 0.03)))]);
    }
  }

  let blood = null, valves = null;
  if (inside) { valves = makeValves(v, g, bend, squeeze, only, fault); blood = makeBlood(g, only, fault); }
  const fn = (t) => {
    const p = (t % BEAT.ms) / BEAT.ms, s = beatAt(p);
    s.mit = fault === 'mr' ? Math.max(s.av, 0.42 * smooth(p, 0.47, 0.54) * (1 - smooth(p, 0.84, 0.92))) : s.av;
    s.aor = fault === 'as' ? s.sl * 0.34 : s.sl;
    for (const [k, b] of walls) bend.play(b, s[k]);
    valves?.(s, v.tour?.lit);
    blood?.(t / BEAT.ms);
    v._needsRender = true;
  };
  fn.ms = BEAT.ms;
  fn.phases = BEAT.phases;
  fn.undo = () => { bend.undo(); v.tour.extra = []; end(); };
  return fn;
}

const NU = 14, NS = 7, CORDS = [0.1, 0.24, 0.38, 0.5, 0.62, 0.76, 0.9];
// Inflow cusps: angles of the two ends on the ring, where the free edge meets when shut, and the length when open
const CUSPS = [
  { ring: 'mit', key: 'anterior cusp of mitral valve', a: -0.15, b: 2.25, meet: [3.9, 0.42], len: 0.021 },
  { ring: 'mit', key: 'posterior cusp of mitral valve', a: 2.25, b: 6.13, meet: [3.9, 0.42], len: 0.0145 },
  { ring: 'tri', key: 'anterior cusp of tricuspid valve', a: -0.5, b: 1.75, meet: [0, 0], len: 0.019 },
  { ring: 'tri', key: 'septal cusp of tricuspid valve', a: 1.75, b: 3.75, meet: [0, 0], len: 0.015 },
  { ring: 'tri', key: 'inferior cusp of tricuspid valve', a: 3.75, b: 5.78, meet: [0, 0], len: 0.016 }
];
function makeValves(v, g, bend, squeeze, only, fault) {
  const cusps = CUSPS.filter(c => !only || (c.ring === 'mit') === (only === 'left'));
  const skin = () => new THREE.MeshStandardMaterial({ color: CREAM, roughness: 0.5, side: THREE.DoubleSide, emissive: 0x000000 });
  // Cord anchors: the tip of each papillary muscle
  const tips = { tri: [], mit: [] };
  for (const [ring, side] of [['tri', 'right'], ['mit', 'left']]) {
    for (const m of v.matchKeys([`*papillary muscle of ${side} ventricle*`]).filter(x => x.visible)) {
      const aim = RING[ring].c.clone().addScaledVector(RING[ring].n, 0.012);
      let best = null, d = 9;
      for (const p of bend.take(m).P) { const x = p.distanceTo(aim); if (x < d) { d = x; best = p; } }
      tips[ring].push({ p: best.clone(), d: squeeze(side, best, side === 'left' ? 0.42 : 0.34).clone() });
    }
  }
  const all = [], cordCount = cusps.length * CORDS.length;
  // The model has only one papillary muscle on the left. Its partner is added here so both halves of the cords have an anchor.
  {
    const base = V(0.07, 0.4245, 0.007), tip = V(0.049, 0.4265, 0.0035);
    const geo = new THREE.LatheGeometry([[0.0068, -0.5], [0.0058, -0.25], [0.0046, 0.05], [0.0038, 0.3], [0.0026, 0.46], [0, 0.52]].map(([x, y]) => new THREE.Vector2(x, y * base.distanceTo(tip))), 18);
    const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: '#e59a55', roughness: 0.6 }));
    m.quaternion.setFromUnitVectors(V(0, 1, 0), tip.clone().sub(base).normalize());
    const at = base.clone().lerp(tip, 0.5), d = squeeze('left', at, 0.42).clone();
    m.userData.resolvedKey = 'superior papillary muscle of left ventricle';
    m.userData.layerId = 'cardiovascular';
    tips.mit.push({ p: tip, d });
    g.add(m);
    all.push({ mesh: m, move: (s) => m.position.copy(at).addScaledVector(d, s.vent) });
  }
  const now = { tri: [], mit: [] };
  const cords = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.00032, 0.00032, 1, 5), new THREE.MeshStandardMaterial({ color: '#fff6e2', roughness: 0.5 }), cordCount);
  cords.frustumCulled = false;
  g.add(cords);

  cusps.forEach((c, ci) => {
    const f = RING[c.ring], span = c.b - c.a;
    const geo = new THREE.PlaneGeometry(1, 1, NU, NS), pos = geo.attributes.position;
    const A = f.at(c.a, f.r(c.a)), B = f.at(c.b, f.r(c.b)), M = f.at(c.meet[0], c.meet[1] * f.r(c.meet[0]));
    const shut = [], open = [];
    for (let j = 0; j <= NS; j++) for (let i = 0; i <= NU; i++) {
      const u = i / NU, s = j / NS, a = c.a + span * u, rim = f.at(a, f.r(a));
      // Shut: the free edges meet and dip a little into the ventricle
      const two = u < 0.5 ? A.clone().lerp(M, u * 2) : M.clone().lerp(B, u * 2 - 1);
      const curve = A.clone().multiplyScalar((1 - u) ** 2).addScaledVector(M.clone().multiplyScalar(2).sub(A.clone().add(B).multiplyScalar(0.5)), 2 * u * (1 - u)).addScaledVector(B, u * u);
      const edge = c.ring === 'mit' ? curve : two;
      const bow = Math.sin(Math.PI * u);
      shut.push(rim.clone().lerp(edge, s).addScaledVector(f.n, f.r(0) * (0.34 * s ** 1.6 * (0.35 + 0.65 * bow) - 0.1 * Math.sin(Math.PI * s) * bow)));
      // Open: the cusp hangs into the ventricle, its tip leaning inward a little
      const long = c.len * (0.3 + 0.7 * bow ** 0.7);
      open.push(f.at(a, f.r(a) * (1 - 0.24 * s + 0.06 * Math.sin(Math.PI * s)), long * s));
    }
    const mesh = new THREE.Mesh(geo, skin());
    mesh.userData.resolvedKey = c.key;
    mesh.userData.layerId = 'cardiovascular';
    mesh.frustumCulled = false;
    g.add(mesh);
    const q = V(), P = shut.map(x => x.clone());
    all.push({ mesh, inflow: true, ring: c.ring, move: (s) => {
      const wide = c.ring === 'mit' ? s.mit ?? s.av : s.av;
      for (let k = 0; k < P.length; k++) { P[k].copy(shut[k]).lerp(open[k], wide); pos.setXYZ(k, P[k].x, P[k].y, P[k].z); }
      pos.needsUpdate = true;
      geo.computeVertexNormals();
      CORDS.forEach((u, n) => {
        const from = P[NS * (NU + 1) + Math.round(u * NU)];
        // Each cord goes to the nearest anchor on its own side of the cusp
        const home = open[NS * (NU + 1) + Math.round(u * NU)];
        const tip = tips[c.ring].reduce((a, b) => (home.distanceTo(a.p) < home.distanceTo(b.p) ? a : b));
        q.copy(tip.p).addScaledVector(tip.d, s.vent);
        dot.position.copy(from).add(q).multiplyScalar(0.5);
        dot.scale.set(1, Math.max(from.distanceTo(q), 1e-5), 1);
        dot.quaternion.setFromUnitVectors(V(0, 1, 0), q.sub(from).normalize());
        dot.updateMatrix();
        cords.setMatrixAt(ci * CORDS.length + n, dot.matrix);
      });
      cords.instanceMatrix.needsUpdate = true;
      dot.quaternion.identity();
    } });
  });

  // Outflow cusps: the model's own, folded up against the vessel wall when open
  for (const [ring, keys] of [['aor', ['left coronary leaflet', 'right coronary leaflet', 'non-coronary leaflet']], ['pul', ['*semilunar leaflet of pulmonary valve*']]]) {
    const f = RING[ring];
    for (const m of v.matchKeys(keys)) {
      const s0 = bend.take(m), q = V(), r0 = V();
      const pre = s0.P.map(p => { const d = p.clone().sub(f.c), h = d.dot(f.n); d.addScaledVector(f.n, -h); const r = d.length(); return { h, r, dir: r > 1e-5 ? d.multiplyScalar(1 / r) : V(1, 0, 0) }; });
      all.push({ mesh: m, outflow: true, ring, move: (s) => {
        const a = (ring === 'aor' ? s.aor ?? s.sl : s.sl) * 1.3, cos = Math.cos(a), sin = Math.sin(a), out = s0.pos.array;
        for (let i = 0; i < pre.length; i++) {
          const o = pre[i], d = Math.max(0, f.R - o.r);
          r0.copy(f.c).addScaledVector(o.dir, o.r + d * (1 - cos)).addScaledVector(f.n, o.h + d * sin);
          q.copy(r0).applyMatrix4(s0.inv);
          out[i * 3] = q.x; out[i * 3 + 1] = q.y; out[i * 3 + 2] = q.z;
        }
        s0.pos.needsUpdate = true;
      } });
    }
  }
  // Parts built here that the tour can light, label and name
  v.tour.extra = all.map(a => a.mesh).filter(m => !v.allMeshes.includes(m));
  for (const a of all) a.move(beatAt(0.3));
  const col = new THREE.Color();
  return (s, lit) => {
    for (const a of all) {
      a.move(s);
      const mat = a.mesh.material;
      if (!a.inflow && !a.outflow) { mat.color.copy(lit?.has(a.mesh) ? LIT : MUSCLE); continue; }
      if (lit?.has(a.mesh)) { mat.color.copy(LIT); continue; }
      // A faulty valve shows red while it misbehaves
      const bad = (fault === 'mr' && a.ring === 'mit' && s.mit - s.av > 0.05) || (fault === 'as' && a.ring === 'aor' && s.sl > 0.05);
      if (bad) col.copy(FAULT); else col.copy(CREAM).lerp(OPEN, clamp(a.inflow ? s.av : s.sl, 0, 1));
      mat.color.copy(col);
      mat.emissive.copy(col);
      mat.emissiveIntensity = 0.16;
    }
  };
}
// Blood: one group fills the atria while the group before it leaves the ventricles
function makeBlood(g, only, fault) {
  const WAYS = [
    { color: '#4f8ff7', pts: [V(-0.016, 0.475, 0.004), V(-0.02, 0.445, 0.008), V(-0.018, 0.429, 0.013), V(-0.0113, 0.4268, 0.0177), V(0.006, 0.42, 0.029), V(0.026, 0.408, 0.04), V(0.028, 0.43, 0.04), V(0.0285, 0.464, 0.0352), V(0.03, 0.48, 0.028), V(0.03, 0.492, 0.015)], stop: [0, 2, 5, 9], wide: [6, 11, 12, 9, 12, 14, 11, 9, 9, 7] },
    { color: '#ff4d4d', pts: [V(0.01, 0.452, -0.03), V(0.014, 0.44, -0.026), V(0.018, 0.433, -0.021), V(0.0232, 0.4282, -0.0162), V(0.037, 0.42, -0.004), V(0.056, 0.409, 0.013), V(0.036, 0.43, 0.006), V(0.0158, 0.4588, 0.009), V(0.01, 0.478, 0.011), V(0.006, 0.5, 0.015)], stop: [0, 2, 5, 9], wide: [6, 10, 11, 8, 11, 13, 9, 8, 9, 8] }
  ];
  const N = 84, sets = WAYS.filter((_, i) => !only || only === ['right', 'left'][i]).map(w => ({ ...w, mesh: beads(g, N * 2, 0.0016, w.color) }));
  const p = V(), d = V(), a = V(), b = V();
  return (beat) => {
    for (const w of sets) {
      for (let set = 0; set < 2; set++) for (let i = 0; i < N; i++) {
        // Two beats to cross the heart: veins to atrium, atrium to ventricle, ventricle to artery
        const x = ((beat + set) % 2 + 2) % 2;
        const late = rnd(i, 1);
        let at, fade = 1;
        if (x < 0.52) { const q = smooth(x, 0.0 + late * 0.2, 0.26 + late * 0.26); at = lerp(w.stop[1], w.stop[2], q); }
        else if (x < 1 && fault === 'mr' && w.stop[2] === 5 && w.color === '#ff4d4d' && i % 5 < 2) { at = lerp(5, 1.4, smooth(x, 0.55 + late * 0.08, 0.72 + late * 0.14)); fade = 1 - smooth(x, 0.9, 0.99); }
        else if (x < 1 && fault === 'as' && w.color === '#ff4d4d') { const go = i % 5 < 3; at = go ? lerp(5, 9, smooth(x, 0.56 + late * 0.14, 0.76 + late * 0.14)) : lerp(5, 6.1, smooth(x, 0.56, 0.78)) ; fade = go ? 1 - smooth(at, 8.3, 9) : 1 - smooth(x, 0.9, 0.99); }
        else if (x < 1) { const q = smooth(x, 0.56 + late * 0.08, 0.68 + late * 0.16); at = lerp(w.stop[2], w.stop[3], q); fade = 1 - smooth(at, 8.3, 9); }
        else { const q = smooth(x, 1.45 + late * 0.2, 1.7 + late * 0.28); at = lerp(w.stop[0], w.stop[1], q); fade = smooth(x, 1.45 + late * 0.2, 1.52 + late * 0.2); }
        const k = Math.min(Math.floor(at), w.pts.length - 2), f = at - k;
        p.lerpVectors(w.pts[k], w.pts[k + 1], f);
        d.copy(w.pts[k + 1]).sub(w.pts[k]).normalize();
        a.set(0, 0, 1).cross(d).normalize(); b.copy(d).cross(a);
        const tight = fault === 'as' && w.color === '#ff4d4d' ? 1 - 0.72 * Math.exp(-((at - 7) ** 2) / 0.5) : 1;
        const r = lerp(w.wide[k], w.wide[k + 1], f) * 0.001 * tight * Math.sqrt(rnd(i, 2)), q = rnd(i, 3) * Math.PI * 2;
        p.addScaledVector(a, Math.cos(q) * r).addScaledVector(b, Math.sin(q) * r).addScaledVector(d, (rnd(i, 4) - 0.5) * 0.012);
        put(w.mesh, set * N + i, p, fade * (0.75 + 0.5 * rnd(i, 5)));
      }
      w.mesh.instanceMatrix.needsUpdate = true;
    }
  };
}

// ---- Paths along tubes ----
// Finds the line down the middle of a tube-shaped mesh: walk along its surface from one end, then average each ring of points.
const skeletons = new WeakMap();
// The closest two points of two sets, from a sample of each and then exactly
const thin = (list, n) => { const k = Math.max(1, Math.floor(list.length / n)); return list.filter((_, i) => i % k === 0); };
function touch(P, A, Q, B) {
  let a = A[0], b = B[0], m = Infinity;
  for (const i of thin(A, 300)) for (const j of thin(B, 300)) { const x = P[i].distanceToSquared(Q[j]); if (x < m) { m = x; a = i; b = j; } }
  for (let r = 0; r < 2; r++) {
    for (const i of A) { const x = P[i].distanceToSquared(Q[b]); if (x < m) { m = x; a = i; } }
    for (const j of B) { const x = P[a].distanceToSquared(Q[j]); if (x < m) { m = x; b = j; } }
  }
  return [a, b, Math.sqrt(m)];
}
const gapOf = new Map();
function junction(v, m, n) {
  const k = `${m.uuid}${n.uuid}`;
  if (!gapOf.has(k)) { const a = graphOf(v, m), b = graphOf(v, n), [i, , d] = touch(a.P, a.main, b.P, b.main); gapOf.set(k, { p: a.P[i], d }); }
  return gapOf.get(k);
}
function graphOf(v, m) {
  if (skeletons.has(m)) return skeletons.get(m);
  m.updateWorldMatrix(true, false);
  const pos = m.geometry.attributes.position, ix = m.geometry.index, n = ix ? ix.count : pos.count;
  const ids = new Map(), at = new Int32Array(pos.count), P = [];
  const p = V();
  for (let i = 0; i < pos.count; i++) {
    p.fromBufferAttribute(pos, i).applyMatrix4(m.matrixWorld);
    const k = `${Math.round(p.x * 5000)},${Math.round(p.y * 5000)},${Math.round(p.z * 5000)}`;
    if (!ids.has(k)) { ids.set(k, P.length); P.push(p.clone()); }
    at[i] = ids.get(k);
  }
  const near = P.map(() => new Set());
  for (let i = 0; i < n; i += 3) {
    const [a, b, c] = [0, 1, 2].map(j => at[ix ? ix.getX(i + j) : i + j]);
    if (a !== b) { near[a].add(b); near[b].add(a); }
    if (b !== c) { near[b].add(c); near[c].add(b); }
    if (a !== c) { near[a].add(c); near[c].add(a); }
  }
  const g = { P, at, near: near.map(s => [...s]) };
  // Separate pieces of one mesh are joined by their closest points, so a walk can cross small gaps
  const mark = new Int32Array(P.length).fill(-1), parts = [];
  for (let s = 0; s < P.length; s++) if (mark[s] < 0) {
    const list = [s]; mark[s] = parts.length;
    for (let i = 0; i < list.length; i++) for (const y of g.near[list[i]]) if (mark[y] < 0) { mark[y] = parts.length; list.push(y); }
    parts.push(list);
  }
  parts.sort((a, b) => b.length - a.length);
  g.main = parts[0].slice();
  for (const extra of parts.slice(1, 14)) {
    const [a, b, d] = touch(P, g.main, P, extra);
    if (d > 0.02) continue;
    g.near[a].push(b); g.near[b].push(a);
    if (d > 0.008) (g.bridges ||= new Set()).add(`${a}-${b}`).add(`${b}-${a}`);
    g.main.push(...extra);
  }
  skeletons.set(m, g);
  return g;
}
function walk(g, from) {
  const d = new Float64Array(g.P.length).fill(Infinity), back = new Int32Array(g.P.length).fill(-1);
  d[from] = 0;
  const heap = [[0, from]];
  const up = (i) => { while (i) { const q = (i - 1) >> 1; if (heap[q][0] <= heap[i][0]) break; [heap[q], heap[i]] = [heap[i], heap[q]]; i = q; } };
  const pop = () => { const top = heap[0], last = heap.pop(); if (heap.length) { heap[0] = last; let i = 0; for (;;) { let c = 2 * i + 1; if (c >= heap.length) break; if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++; if (heap[i][0] <= heap[c][0]) break; [heap[c], heap[i]] = [heap[i], heap[c]]; i = c; } } return top; };
  while (heap.length) {
    const [x, a] = pop();
    if (x > d[a]) continue;
    for (const b of g.near[a]) { const y = x + g.P[a].distanceTo(g.P[b]); if (y < d[b]) { d[b] = y; back[b] = a; heap.push([y, b]); up(heap.length - 1); } }
  }
  return { d, back };
}
const closest = (g, p) => { let best = g.main[0], m = Infinity; for (const i of g.main) { const x = g.P[i].distanceToSquared(p); if (x < m) { m = x; best = i; } } return best; };

// The middle line from the point nearest `from` to the point nearest `to` (or to the far end)
function middle(v, m, from, to) {
  const g = graphOf(v, m), s = closest(g, from), w = walk(g, s);
  let e = s;
  if (to) e = closest(g, to); else for (const i of g.main) if (w.d[i] > w.d[e]) e = i;
  const len = w.d[e], steps = clamp(Math.round(len / 0.006), 4, 90), band = Math.max(len / steps, 0.0025);
  const trail = []; for (let i = e; i >= 0; i = w.back[i]) trail.push(i);
  trail.reverse();
  const out = [];
  for (let k = 0, j = 0; k <= steps; k++) {
    const want = (k / steps) * len;
    while (j < trail.length - 1 && w.d[trail[j]] < want) j++;
    const a = trail[j], seen = new Set([a]), list = [a];
    for (let i = 0; i < list.length && list.length < 4000; i++) for (const y of g.near[list[i]]) if (!seen.has(y) && Math.abs(w.d[y] - w.d[a]) < band) { seen.add(y); list.push(y); }
    // The middle of the ring, not of its points: dense spots would pull it aside
    const b = new THREE.Box3(); list.forEach(i => b.expandByPoint(g.P[i]));
    out.push(b.getCenter(V()).lerp(list.reduce((c, i) => c.add(g.P[i]), V()).divideScalar(list.length), 0.5));
  }
  for (let r = 0; r < 2; r++) for (let i = 1; i < out.length - 1; i++) out[i].multiplyScalar(2).add(out[i - 1]).add(out[i + 1]).multiplyScalar(0.25);
  // Holes in the model's own mesh, as point numbers along the line
  const holes = [];
  if (g.bridges) for (let i = 1; i < trail.length; i++) if (g.bridges.has(`${trail[i - 1]}-${trail[i]}`)) holes.push([Math.floor(w.d[trail[i - 1]] / len * steps), Math.ceil(w.d[trail[i]] / len * steps)]);
  return { line: out, holes, len };
}

const nearTo = (v, m, p) => { const g = graphOf(v, m); return g.P[closest(g, p)]; };
// Chains the groups into lines: each mesh carries on from the nearest end already drawn
function chains(v, groups, startHigh) {
  let ends = [{ pts: [], marks: [], gaps: [] }];
  groups.forEach((list, gi) => {
    const next = groups[gi + 1];
    const made = [];
    const mine = list.length > 6 ? [...list].sort((a, b) => v._bbox(b).getSize(V()).length() - v._bbox(a).getSize(V()).length()).slice(0, 6) : list;
    for (const m of mine) {
      const c = v._bbox(m).getCenter(V());
      const after = next?.length ? next.reduce((a, b) => (junction(v, m, a).d < junction(v, m, b).d ? a : b)) : null;
      let from, parent = ends[0];
      if (!parent.pts.length) {
        const aim = after ? junction(v, m, after).p : c.clone().setY(c.y + (startHigh === false ? 9 : -9));
        const g = graphOf(v, m);
        let far = g.main[0]; for (const i of g.main) if (g.P[i].distanceToSquared(aim) > g.P[far].distanceToSquared(aim)) far = i;
        from = g.P[far];
      } else {
        let best = Infinity;
        for (const e of ends) { const tail = e.pts[e.pts.length - 1], x = nearTo(v, m, tail).distanceTo(tail) + Math.abs(tail.x - c.x) * 0.02; if (x < best) { best = x; parent = e; } }
        from = parent.pts[parent.pts.length - 1];
      }
      const to = after ? junction(v, m, after).p : null;
      const mid = middle(v, m, from, to);
      const n = parent.pts.length, jump = n ? parent.pts[n - 1].distanceTo(mid.line[0]) : 0;
      // Beads hide while they cross a space that no drawn vessel fills
      const gaps = [...parent.gaps, ...(jump > 0.016 ? [[n - 1, n]] : []), ...mid.holes.map(([a, b]) => [n + a, n + b])];
      made.push({ jump, gaps, pts: [...parent.pts, ...mid.line], marks: [...parent.marks, { to: parent.pts.length + mid.line.length - 1, mesh: m, gi }] });
    }
    const least = Math.min(...made.map(x => x.jump));
    if (made.length) ends = made.filter(x => x.jump < Math.max(0.05, least * 1.5));
  });
  return ends.map(e => {
    const s = [0];
    for (let i = 1; i < e.pts.length; i++) s.push(s[i - 1] + e.pts[i].distanceTo(e.pts[i - 1]));
    return { ...e, s, len: s[s.length - 1], gaps: e.gaps.map(([a, b]) => [s[a], s[Math.min(b, s.length - 1)]]) };
  });
}
function along(ch, x, out) {
  const s = ch.s;
  let lo = 0, hi = s.length - 1;
  while (hi - lo > 1) { const k = (lo + hi) >> 1; if (s[k] <= x) lo = k; else hi = k; }
  return out.lerpVectors(ch.pts[lo], ch.pts[hi], clamp((x - s[lo]) / (s[hi] - s[lo] || 1), 0, 1));
}

const KIND = {
  air: { c: '#d9f4ff' }, lymph: { c: '#e6ff9a' }, csf: { c: '#c9f6ff' }, bile: { c: '#d7ef45' }, urine: { c: '#ffe873' }, food: { c: '#ffd79a', r: 1.5 },
  sperm: { c: '#ffffff', r: 0.8 }, blood: { c: null }, signal: { c: '#fff27a', r: 1.15, fast: 2.2, packs: true }
};
// Muscles that shorten grow thicker in the middle; their partners thin out
export function bulge(v, work, rest) {
  const bend = new Bender(), list = [];
  for (const [set, by] of [[work, 0.2], [rest, -0.1]]) for (const m of set) {
    const b = v._bbox(m), c = b.getCenter(V()), h = b.max.y - b.min.y;
    list.push([bend.shift(m, p => V(p.x - c.x, 0, p.z - c.z).multiplyScalar(Math.sin(Math.PI * clamp((p.y - b.min.y) / h, 0, 1)) ** 2)), by]);
  }
  const fn = f => list.forEach(([s, by]) => bend.play(s, f * by));
  fn.undo = () => bend.undo();
  return fn;
}

// Drop the stretches of chosen parts that lie below a height
function trim(ch, { y, parts }) {
  const map = [], pts = [];
  ch.pts.forEach((p, i) => { if (p.y >= y || !parts.has(ch.marks.find(m => i <= m.to)?.mesh)) pts.push(p); map.push(Math.max(0, pts.length - 1)); });
  if (pts.length < 2 || pts.length === ch.pts.length) return ch;
  const s = [0];
  for (let i = 1; i < pts.length; i++) s.push(s[i - 1] + pts[i].distanceTo(pts[i - 1]));
  const at = (x) => s[map[Math.max(0, ch.s.findIndex(y => y >= x - 1e-9))]];
  return { ...ch, pts, s, len: s.at(-1), marks: ch.marks.map(m => ({ ...m, to: map[m.to] })), gaps: ch.gaps.map(([a, b]) => [at(a), at(b)]).filter(([a, b]) => b > a) };
}

// Beads that run along the parts in order. `upTo(n)` limits them to the groups revealed so far.
export function flowAlong(v, groups, kind = 'blood', { rise = false, size = 1, floor = null } = {}) {
  const K = KIND[kind], list = chains(v, groups.filter(g => g.length), !rise).map(c => floor ? trim(c, floor) : c);
  const { g, end } = stageFor(v);
  const longest = Math.max(...list.map(c => c.len)), r = clamp(longest * 0.0042, 0.0009, 0.0062) * (K.r || 1) * size;
  const each = clamp(Math.round(longest / (r * (K.packs ? 9 : 7))), 10, 70);
  const mesh = beads(g, each * list.length, r, K.c || '#ffffff', { through: true });
  const p = V(), pale = new THREE.Color('#ffffff'), col = new THREE.Color(), tone = {};
  const tint = (m) => {
    col.copy(v.guidedColorMap?.get(m) || m.userData.origColor || pale);
    // Pale vessels need darker beads to stay visible
    return col.getHSL(tone).l > 0.62 ? col.setHSL(tone.h, Math.max(tone.s, 0.55), 0.3) : col.lerp(pale, 0.62);
  };
  let shown = Infinity;
  const speed = (longest / Math.max(2200, groups.length * 1000)) * (K.fast || 1);
  const fn = (t) => {
    list.forEach((ch, ci) => {
      const stop = ch.marks.filter(x => x.gi <= shown).at(-1) || ch.marks[0], max = ch.s[stop.to];
      for (let i = 0; i < each; i++) {
        // Signals travel in packets; everything else is a steady stream
        const slot = K.packs ? Math.floor(i / 6) * (each / 3) * 0.5 + (i % 6) * 0.9 : i;
        const x = ((slot / each) * longest + t * speed) % longest;
        const on = x <= max && !ch.gaps.some(q => x > q[0] && x < q[1]);
        if (on) along(ch, x, p); else p.set(0, 0, 0);
        put(mesh, ci * each + i, p, on ? smooth(x, 0, r * 3) * (1 - smooth(x, max - r * 3, max)) * (K.packs ? 1.15 - (5 - (i % 6)) * 0.12 : 0.8 + 0.4 * rnd(i, ci)) : 0);
        if (!K.c && on) { let k = 0; while (ch.marks[k] && ch.s[ch.marks[k].to] < x) k++; mesh.setColorAt(ci * each + i, tint((ch.marks[k] || stop).mesh)); }
      }
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    v._needsRender = true;
  };
  if (!K.c) { mesh.material.emissiveIntensity = 0; for (let i = 0; i < mesh.count; i++) mesh.setColorAt(i, pale); }
  fn.upTo = (n) => { shown = n; };
  fn.undo = end;
  fn.chains = list;
  return fn;
}

// A ring of squeezing that travels along a tube and pushes its contents ahead
export function squeezeWave(v, groups, { ms = 4200, ball = null, deep = 0.42, waves = 1 } = {}) {
  const list = chains(v, groups.filter(g => g.length), true), bend = new Bender(), { g, end } = stageFor(v);
  const parts = [];
  const seen = new Set();
  for (const ch of list) ch.marks.forEach((mk, k) => {
    if (seen.has(mk.mesh)) return;
    seen.add(mk.mesh);
    const a = k ? ch.marks[k - 1].to + 1 : 0, s = bend.take(mk.mesh);
    const at = new Float32Array(s.P.length), push = new Float32Array(s.home.length);
    s.P.forEach((p, i) => {
      let best = a, m = Infinity;
      for (let j = a; j <= mk.to; j++) { const x = p.distanceToSquared(ch.pts[j]); if (x < m) { m = x; best = j; } }
      at[i] = ch.s[best];
      const d = ch.pts[best].clone().sub(p).applyMatrix3(s.lin);
      push[i * 3] = d.x; push[i * 3 + 1] = d.y; push[i * 3 + 2] = d.z;
    });
    parts.push({ s, at, push, len: ch.len });
  });
  const L = list[0].len, wide = Math.max(L * 0.055, 0.007);
  const ballMesh = ball ? beads(g, list.length, 1, ball, { through: true }) : null;
  const p = V();
  let rBall = 0.0075;
  const fn = (t) => {
    const head = ((t % ms) / ms) * (L + wide * 5) - wide * 2;
    for (const w of parts) {
      const out = w.s.pos.array;
      for (let i = 0; i < w.at.length; i++) {
        let f = 0;
        for (let k = 0; k < waves; k++) {
          const x = (w.at[i] - ((head + (k * L) / waves) % (L + wide * 5))) / wide;
          f += deep * Math.exp(-x * x) - deep * 0.8 * Math.exp(-((x - 2.1) ** 2));
        }
        for (let j = 0; j < 3; j++) out[i * 3 + j] = w.s.home[i * 3 + j] + w.push[i * 3 + j] * f;
      }
      w.s.pos.needsUpdate = true;
    }
    if (ballMesh) {
      list.forEach((ch, i) => { const x = head + wide * 2.1; along(ch, clamp(x, 0, ch.len), p); put(ballMesh, i, p, x > 0 && x < ch.len ? rBall : 0); });
      ballMesh.instanceMatrix.needsUpdate = true;
    }
    v._needsRender = true;
  };
  fn.undo = () => { bend.undo(); end(); };
  return fn;
}

// ---- For the simulators (js/sims.js) ----
// Hand-drawn routes: a thin line with beads running along it. stop (0 to 1) blocks the route there; the rest fades.
export function routes(v, list, { r = 0.0016, ms = 5200 } = {}) {
  const { g, end } = stageFor(v), p = V();
  const made = list.map(o => {
    const curve = new THREE.CatmullRomCurve3(o.pts.map(q => (q.isVector3 ? q : V(...q))), false, 'centripetal');
    const len = curve.getLength(), stop = o.stop ?? 1, n = clamp(Math.round(len / (r * 9)), 6, 60);
    const line = (a, b, opacity) => {
      if (b - a < 0.01) return;
      const part = new THREE.CatmullRomCurve3(Array.from({ length: 50 }, (_, i) => curve.getPointAt(lerp(a, b, i / 49))));
      const m = new THREE.Mesh(new THREE.TubeGeometry(part, 90, r * 0.55 * (o.wide || 1), 8, false), new THREE.MeshBasicMaterial({ color: o.color, transparent: true, opacity, depthTest: false, depthWrite: false }));
      m.renderOrder = 18;
      g.add(m);
    };
    line(0, stop, 0.55);
    if (o.rest !== false) line(stop, 1, 0.13);
    return { ...o, curve, stop, n, mesh: beads(g, n, r, o.color, { through: true }) };
  });
  const fn = (t) => {
    for (const o of made) {
      for (let i = 0; i < o.n; i++) {
        const x = (i / o.n + (t / ms) * (o.speed ?? 1)) % 1;
        // Blocked beads queue up in front of the block
        const on = x < o.stop;
        if (on) o.curve.getPointAt(x, p);
        put(o.mesh, i, p, on ? smooth(x, 0, 0.03) * (1 - smooth(x, o.stop - 0.03, o.stop)) : 0);
      }
      o.mesh.instanceMatrix.needsUpdate = true;
    }
    v._needsRender = true;
  };
  fn.undo = end;
  return fn;
}

// Push the surface of some parts outward along itself. size(point) gives the full push at that point.
export function inflate(v, meshes, size) {
  const bend = new Bender(), list = meshes.map(m => bend.shift(m, (p, n) => n.clone().multiplyScalar(size(p))));
  const fn = (a) => { list.forEach(s => bend.play(s, a)); v._needsRender = true; };
  fn.undo = () => bend.undo();
  return fn;
}

// Several movements of the same parts at once, each with its own strength
export function blend(v, meshes, moves) {
  const bend = new Bender();
  const list = meshes.map(m => { const d = moves.map(f => bend.shift(m, f).d); return { s: bend.take(m), d }; });
  const fn = (...amount) => {
    for (const { s, d } of list) {
      const out = s.pos.array;
      for (let i = 0; i < out.length; i++) { let x = s.home[i]; for (let k = 0; k < d.length; k++) x += d[k][i] * amount[k]; out[i] = x; }
      s.pos.needsUpdate = true;
    }
    v._needsRender = true;
  };
  fn.undo = () => bend.undo();
  return fn;
}
