// "Change one thing" simulators on the 3D body. Each one shows the healthy body, asks what will happen
// when one thing goes wrong, then plays the answer. Numbers on screen are typical examples, not slide content.
import * as THREE from 'three';
import { beatingHeart, RING, BEAT, routes, inflate, blend, bulge, stageFor } from './motion.js';
import { poseJoint, ARM_BONES, LEG_BONES } from './joints.js';
import { ICONS } from '../../shared/js/icons.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const smooth = THREE.MathUtils.smoothstep, lerp = THREE.MathUtils.lerp, clamp = THREE.MathUtils.clamp;
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---- Small helpers ----
const pin = (id, label, pos) => ({ id, label, pos: pos.isVector3 ? pos : V(...pos), meshes: [{ visible: true }], meshKeys: [] });
// Several players as one
const both = (...list) => Object.assign(t => list.forEach(f => f?.(t)), { undo: () => list.forEach(f => f?.undo?.()) });
// Tint some parts like colored glass, so what runs inside them can be seen
const glass = (v, keys, color, opacity) => v.matchKeys(keys).forEach(m => {
  const mat = m.material;
  if (!mat.color) return;
  mat.color.set(color); mat.emissive?.setHex(0); mat.opacity = opacity; mat.transparent = true; mat.depthWrite = false; mat.side = THREE.FrontSide; mat.needsUpdate = true;
  v._needsRender = true;
});
// A ball that marks where something is cut or stuck
function marks(v, list) {
  const { g, end } = stageFor(v);
  for (const [at, r, color] of list) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(r, 18, 14), new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.35, roughness: 0.5, depthTest: false, transparent: true }));
    m.position.set(...(at.isVector3 ? at.toArray() : at)); m.renderOrder = 24;
    g.add(m);
  }
  v._needsRender = true;
  return Object.assign(() => {}, { undo: end });
}
// The middle line of an upright tube in the model, from top to bottom
function middleLine(v, mesh, n = 26) {
  mesh.updateWorldMatrix(true, false);
  const pos = mesh.geometry.attributes.position, p = V(), b = v._bbox(mesh), sum = Array.from({ length: n }, () => [0, 0, 0, 0]);
  for (let i = 0; i < pos.count; i++) {
    p.fromBufferAttribute(pos, i).applyMatrix4(mesh.matrixWorld);
    const s = sum[clamp(Math.floor((b.max.y - p.y) / (b.max.y - b.min.y) * n), 0, n - 1)];
    s[0] += p.x; s[1] += p.y; s[2] += p.z; s[3]++;
  }
  return sum.filter(s => s[3]).map(s => V(s[0] / s[3], s[1] / s[3], s[2] / s[3]));
}
// Smooth line through [when, value] points, for the graphs
const through = (pts) => (x) => { const i = Math.max(0, pts.findLastIndex(p => p[0] <= x)), a = pts[i], b = pts[i + 1] || a; return lerp(a[1], b[1], b === a ? 0 : smooth(x, a[0], b[0])); };

// ---- Heart ----
const LV = [[0, 8], [0.1, 5], [0.42, 11], [0.48, 12], [0.56, 80], [0.68, 120], [0.8, 98], [0.89, 7], [1, 8]];
const AO = [[0, 92], [0.56, 80], [0.69, 118], [0.81, 99], [0.83, 95], [0.86, 100], [1, 92]];
const LA = [[0, 8], [0.1, 6], [0.37, 6], [0.44, 12], [0.52, 7], [0.8, 11], [0.9, 8], [1, 8]];
const PRESS = {
  ok: [LV, AO, LA],
  mr: [LV.map(([x, y]) => [x, y === 120 ? 112 : y]), AO.map(([x, y]) => [x, y > 110 ? 108 : y]), [[0, 15], [0.1, 9], [0.37, 9], [0.44, 15], [0.52, 12], [0.72, 36], [0.82, 32], [0.92, 14], [1, 15]]],
  as: [[[0, 12], [0.1, 9], [0.42, 15], [0.48, 17], [0.56, 84], [0.69, 180], [0.81, 110], [0.9, 10], [1, 12]], [[0, 88], [0.57, 76], [0.76, 102], [0.84, 92], [1, 88]], LA.map(([x, y]) => [x, y + 3])]
};

const heart = {
  title: 'Heart valves', sub: 'Make a valve leak or stick, then watch the blood', cover: 'cv_g1b', lecture: ['#unit/02/note-2', 'Heart lecture'],
  lead: 'Red beads are oxygen-rich blood on the left side. A valve turns **green** when it opens.',
  cases: [
    { id: 'ok', name: 'Healthy', why: 'Valves only open and close with **pressure**. Blood pushes them open from behind and shuts them from the front.', facts: [['Ventricle', '120 / 8 mmHg'], ['Aorta', '120 / 80 mmHg'], ['Sounds', 'lub, dup']] },
    { id: 'mr', name: 'Leaking mitral valve', q: 'The mitral valve cannot close fully. When the ventricle squeezes, where does some of the blood go?', a: ['Back into the left atrium', 'Into the right ventricle', 'All of it into the aorta'],
      why: 'Blood takes the easy way out. Some slips **back into the left atrium**, so the atrium fills and its pressure rises in every squeeze. Less blood reaches the aorta.', facts: [['Left atrium', 'up to 35 mmHg'], ['Murmur', 'the whole of systole'], ['Name', 'mitral regurgitation']] },
    { id: 'as', name: 'Stiff aortic valve', q: 'The aortic valve opens only a little. What must the left ventricle do?', a: ['Squeeze at a much higher pressure', 'Squeeze more gently', 'Send the blood back to the atrium'],
      why: 'The same blood has to pass a **narrow gap**, so the ventricle must push far harder than the pressure in the aorta. Over years its wall grows thick.', facts: [['Ventricle', 'about 180 mmHg'], ['Aorta', 'about 100 mmHg'], ['Name', 'aortic stenosis']] }
  ],
  views: [['in', 'Cut open'], ['out', 'Whole heart']],
  sound: true,
  graph: (c) => ({ unit: 'mmHg', top: 190, lines: [['Left ventricle', 'var(--sim-a)', PRESS[c][0]], ['Aorta', 'var(--sim-b)', PRESS[c][1]], ['Left atrium', 'var(--sim-c)', PRESS[c][2]]] }),
  async open(v, { shown, view, first, asking }) {
    const { stepById } = await import('./section-3d.js');
    const inside = view !== 'out', base = stepById(inside ? 'cv_g1b' : 'cv_g1');
    v.tourScene(base, {});
    const go = beatingHeart(v, { inside, fault: shown === 'ok' ? '' : shown });
    if (first) v.tourLook(v.matchKeys(base.focusKeys), [0.06, 0.06, 0.4], 0.86);
    v.pins = inside ? [pin('mit', 'Mitral valve', RING.mit.c), pin('aor', 'Aortic valve', RING.aor.c), pin('tri', 'Tricuspid valve', RING.tri.c), pin('pul', 'Pulmonary valve', RING.pul.c)] : [];
    return Object.assign(go, { ms: BEAT.ms, phases: BEAT.phases, asking });
  }
};

// ---- Breathing ----
const BREATH = 5200, air = (p) => (p < 0.45 ? smooth(p, 0, 0.45) : 1 - smooth(p, 0.45, 0.95));
const LUNG = { ok: 0.5, deep: 3, phren: 0.3, ptx: 0.25 };
const lungs = {
  title: 'Breathing', sub: 'Cut a nerve or let air into the chest', cover: 'resp_g6', lecture: ['#unit/01/note-7', 'Breathing lecture'],
  lead: 'The **diaphragm** is the orange dome. When it tightens it moves down, the chest grows and air is drawn in.',
  cases: [
    { id: 'ok', name: 'Quiet breath', why: 'Breathing in needs **muscle**: the diaphragm moves down. Breathing out needs none, the lungs spring back.', facts: [['One breath', 'about 0.5 L'], ['Nerve', 'phrenic, C3 to C5']] },
    { id: 'deep', name: 'Deep breath', q: 'You take a deep breath. What does the diaphragm do?', a: ['Moves down further', 'Moves up', 'Stays still while only the ribs move'],
      why: 'It moves **down further**, and the external intercostals lift the ribs. More room in the chest means more air.', facts: [['One breath', 'about 3 L'], ['Extra help', 'external intercostals']] },
    { id: 'phren', name: 'Left phrenic nerve cut', q: 'The left phrenic nerve is cut. What happens to the left half of the diaphragm?', a: ['It sits high and no longer pulls down', 'It drops and lies flat', 'Nothing, the right nerve takes over'],
      why: 'Each phrenic nerve drives **its own half**. Without it the left half goes slack, sits **high** and may even rise a little as you breathe in. A chest X-ray shows this.', facts: [['Left lung', 'fills poorly'], ['Right lung', 'works as before']] },
    { id: 'ptx', name: 'Air in the left pleura', q: 'A wound lets air into the left pleural space. What happens to the left lung?', a: ['It shrinks toward its root', 'It swells up', 'It keeps moving with the ribs'],
      why: 'The thin **suction** in the pleural space holds the lung against the ribs. Let air in and the suction is gone, so the stretchy lung **shrinks toward the hilum**.', facts: [['Name', 'pneumothorax'], ['Left lung', 'collapsed']] }
  ],
  graph: (c) => ({ unit: 'litres of air', top: 3.2, lines: [['Air breathed in', 'var(--sim-c)', Array.from({ length: 41 }, (_, i) => [i / 40, air(i / 40) * LUNG[c]])]] }),
  open(v, { shown, first }) {
    v.tourScene({ layers: ['muscular', 'skeleton', 'visceral'], ghostLayers: ['skeleton'], showOnlyFromLayer: { muscular: ['diaphragm'], visceral: ['*lobe of right lung*', '*lobe of left lung*', 'trachea', '*main bronchus*'] }, colorGroups: [{ keys: ['diaphragm'], color: '#e58a4a' }, { keys: ['*lobe of left lung*', '*lobe of right lung*'], color: '#d98f92' }] }, {});
    const dia = v.matchKeys(['diaphragm']), R = v.matchKeys(['*lobe of right lung*']), L = v.matchKeys(['*lobe of left lung*']);
    const left = (x) => smooth(x, -0.012, 0.012), dome = (p) => smooth(p.y, 0.25, 0.38);
    const half = (on) => (p) => V(0, dome(p) * on(p.x), 0);
    const move = blend(v, dia, [half(x => 1 - left(x)), half(left)]);
    const size = (m, top, x, y) => v.scaleAbout(m, top, V(x, y, x));
    const deep = shown === 'deep' ? 2 : 1, cut = shown === 'phren', flat = shown === 'ptx';
    const path = (s) => routes(v, [{ pts: [[0, 0.66, -0.012], [0, 0.56, -0.015], [0, 0.502, -0.018], [s * 0.022, 0.48, -0.02], [s * 0.05, 0.455, -0.015], [s * 0.075, 0.41, -0.005], [s * 0.085, 0.36, 0.005]], color: '#8fd3ff' }], { r: 0.0021, ms: 1 });
    const beadR = path(-1), beadL = flat ? null : path(1);
    const nerve = (s, stop) => ({ pts: [[s * 0.03, 0.62, -0.03], [s * 0.034, 0.54, -0.01], [s * 0.046, 0.46, 0.02], [s * 0.05, 0.4, 0.02], [s * 0.05, 0.36, 0.01]], color: '#ffd257', stop, speed: 1 });
    const nerves = routes(v, [nerve(1, cut ? 0.28 : 1), nerve(-1, 1)], { r: 0.0013, ms: 3400 });
    const cross = cut ? marks(v, [[[0.034, 0.545, -0.011], 0.0048, '#ff5a4f']]) : null;
    if (first) v.tourLook([...R, ...L, ...dia], [0.05, 0.04, 0.5], 0.9);
    const names = [pin('n', cut ? 'Nerve cut here' : 'Left phrenic nerve', [0.034, 0.545, -0.011]), pin('d', 'Diaphragm', [-0.06, 0.37, 0.04])];
    const fn = (t) => {
      const f = air((t / BREATH) % 1) * deep;
      const r = 0.034 * f, l = cut ? -0.03 - 0.006 * f : r;
      move(-r, -l);
      size(R, V(-0.05, 0.574, -0.02), 1 + f * 0.03, 1 + f * 0.085);
      if (flat) v.scaleAbout(L, V(0.03, 0.47, -0.025), V(0.44, 0.5, 0.48).multiplyScalar(1 + f * 0.01));
      else size(L, V(0.05, 0.574, -0.02), 1 + (cut ? 0.004 : 0.03) * f, 1 - (cut ? 0.11 : 0) + f * (cut ? 0.01 : 0.085));
      // Beads follow the air: in as the lungs fill, out as they empty
      beadR(0.35 * f); beadL?.(0.35 * f * (cut ? 0.25 : 1));
      nerves(t);
    };
    v.pins = names;
    return Object.assign(fn, { ms: BREATH, phases: [[0, 'Breathing in'], [0.45, 'Breathing out']], undo: () => { move.undo(); beadR.undo(); beadL?.undo(); nerves.undo(); cross?.undo(); } });
  }
};

// ---- Lymph ----
const VA = { left: [0.046, 0.573, 0.008], right: [-0.046, 0.573, 0.008] };
const limb = (s) => [[s * 0.285, -0.1, 0.03], [s * 0.25, 0.08, 0], [s * 0.222, 0.22, -0.03], [s * 0.19, 0.36, -0.035], [s * 0.15, 0.48, -0.02]];
const lymph = {
  title: 'Lymph routes', sub: 'Start anywhere and guess which side it drains to', cover: 'lymph_g1', lecture: ['#unit/03/note-2', 'Lymph lecture'],
  lead: 'All lymph goes back to the blood at the root of the neck, at the **left** or the **right venous angle**. Pick a start.',
  cases: [
    { id: 'ok', name: 'Whole map', last: true, why: 'Only the **right upper quarter** drains right: right arm, right side of the head, right side of the chest. Everything else goes **left**, through the thoracic duct.', facts: [['Right duct', 'right upper quarter'], ['Thoracic duct', 'all the rest']] },
    ...[['rl', 'Right leg', 'Lymph from both legs climbs to the **cisterna chyli**, then up the **thoracic duct** to the left. The right leg drains left too.', 0], ['gut', 'Gut', 'Lymph from the gut, milky with fat, joins the **cisterna chyli** and rides up the **thoracic duct**.', 0], ['ra', 'Right arm', 'The right arm is part of the right upper quarter, so it takes the short **right lymphatic duct**.', 1], ['la', 'Left arm', 'The left arm drains on its own side, where the **thoracic duct** also ends.', 0], ['rh', 'Right side of the head', 'Head and neck drain on their own side: here through the right jugular trunk to the **right lymphatic duct**.', 1]]
      .map(([id, name, why, right]) => ({ id, name, q: `Lymph starts in the ${name.charAt(0).toLowerCase()}${name.slice(1)}. Where does it enter the blood?`, a: ['Left venous angle', 'Right venous angle'], right, why, facts: [['Ends at', right ? 'right venous angle' : 'left venous angle'], ['Last vessel', right ? 'right lymphatic duct' : 'thoracic duct']] }))
  ],
  open(v, { shown, id, first, asking }) {
    v.tourScene({ layers: ['skeleton'], ghostLayers: ['skeleton'], supplemental: ['lymphatic'] }, {});
    const path = {};
    // The model's own vessels stay as a faint map, so the chosen route stands out
    const faint = () => v.scene.traverse(o => { const n = o.userData?.displayName; if (!n || !o.material) return; if (/spleen|thymus|tonsil|peyer/i.test(n)) o.visible = false; else { o.material.transparent = true; o.material.opacity = 0.16; o.material.depthWrite = false; o.material.emissiveIntensity = 0; } });
    faint();
    v.scene.traverse(o => { const n = o.userData?.displayName, p = o.geometry?.parameters?.path; if (n && p && !path[n]) path[n] = p; });
    // A vessel of the model as points, turned so it starts nearest the point before it
    const pipe = (name, from, n = 14) => { const c = path[name]; if (!c) return []; const p = c.getPoints(n); return p[0].distanceTo(V(...from)) > p.at(-1).distanceTo(V(...from)) ? p.reverse() : p; };
    const duct = pipe('Thoracic Duct', [0, 0.2, 0], 26), cis = duct[0]?.toArray() || [0, 0.27, -0.03];
    const way = {
      rl: [[-0.08, -0.8, -0.05], [-0.085, -0.6, -0.04], [-0.085, -0.42, -0.03], [-0.07, -0.2, 0], [-0.055, 0, 0.01], [-0.03, 0.12, -0.01], cis, ...duct.slice(1)],
      ll: [[0.08, -0.8, -0.05], [0.085, -0.6, -0.04], [0.085, -0.42, -0.03], [0.07, -0.2, 0], [0.055, 0, 0.01], [0.03, 0.12, -0.01], cis, ...duct.slice(1)],
      gut: [[-0.03, 0.14, 0.05], [-0.01, 0.18, 0.04], [0, 0.23, 0.005], cis, ...duct.slice(1)],
      ra: [...limb(-1), [-0.09, 0.55, 0], VA.right], la: [...limb(1), [0.09, 0.55, 0], VA.left],
      rh: [[-0.055, 0.76, 0], [-0.05, 0.7, -0.01], [-0.045, 0.63, -0.005], VA.right], lh: [[0.055, 0.76, 0], [0.05, 0.7, -0.01], [0.045, 0.63, -0.005], VA.left]
    };
    const LEFT = '#5fe08e', RIGHT = '#ff9fd0';
    const colour = (k) => (k === 'ra' || k === 'rh' ? RIGHT : LEFT);
    const all = shown === 'ok' && !asking;
    const list = all ? Object.keys(way).map(k => ({ pts: way[k], color: colour(k) })) : [{ pts: way[asking ? id : shown], color: asking ? '#ffd257' : colour(shown), stop: asking ? 0.3 : 1, rest: !asking }];
    const go = routes(v, list, { r: 0.0042, ms: 9000 });
    const top = first || v._lymphFrame !== (all || ['rl', 'ok'].includes(id) ? 'body' : 'chest');
    v._lymphFrame = all || ['rl', 'ok'].includes(id) ? 'body' : 'chest';
    if (top) v._lymphFrame === 'body' ? v.flyTo(V(0.1, 0.03, 2.45 / Math.min(1, v.camera.aspect * 1.25)), V(0, 0, 0)) : v.flyTo(V(0.08, 0.42, 1.35 / Math.min(1, v.camera.aspect * 1.1)), V(0, 0.34, 0));
    v.pins = [pin('va-r', 'Right venous angle', VA.right), pin('va-l', 'Left venous angle', VA.left), ...(!asking && ['ok', 'rl', 'gut'].includes(shown) ? [pin('cis', 'Cisterna chyli', cis)] : [])];
    return Object.assign(go, { ms: 9000 });
  }
};

// ---- Crossing pathways ----
const WAYS = { touch: ['Fine touch', '#62b6ff'], pain: ['Pain and heat', '#ffb02e'], move: ['Movement', '#ff6b61'] };
// Left leg is +x. The two sides are drawn a little further apart than in life so the crossing can be seen.
const climb = (s, kind) => {
  const leg = [[s * 0.085, -0.26, -0.01], [s * 0.07, -0.05, -0.03], [s * 0.045, 0.1, -0.06], [s * 0.03, 0.2, -0.075]];
  const c = kind === 'pain' ? -s : s, out = [...leg];
  if (kind === 'pain') out.push([s * 0.014, 0.235, -0.08], [-s * 0.014, 0.262, -0.08]);
  for (const [y, z] of [[0.3, -0.078], [0.42, -0.092], [0.54, -0.078], [0.64, -0.045], [0.675, -0.036]]) out.push([c * 0.017, y, z]);
  if (kind !== 'pain') out.push([s * 0.008, 0.693, -0.032], [-s * 0.008, 0.71, -0.028]);
  out.push([-s * 0.02, 0.735, -0.022], [-s * 0.024, 0.775, -0.02], [-s * 0.016, 0.825, -0.016]);
  return kind === 'move' ? out.reverse() : out;
};
const CUT = { brain: [0.024, 0.772, -0.02], cord: [0.017, 0.42, -0.092] };
const LOSS = { brain: { touch: 1, pain: 1, move: 1 }, cord: { touch: 0, pain: 1, move: 0 } };
const pathways = {
  title: 'Crossing pathways', sub: 'Cut the brain or cord and find the numb or weak leg', cover: 'ns_g7', lecture: ['#unit/04/note-4', 'Spinal pathways lecture'],
  lead: 'Follow one leg at a time. **Touch and movement cross in the brainstem. Pain crosses as soon as it enters the cord.** The lines are drawn wider apart than in life.',
  modes: Object.entries(WAYS).map(([k, w]) => [k, w[0]]),
  cases: [
    { id: 'ok', name: 'No damage', why: (m) => (m === 'pain' ? 'Pain enters the cord and **crosses at once**, then climbs on the other side.' : m === 'touch' ? 'Fine touch climbs on **its own side** and crosses in the medulla, at the bottom of the brain.' : 'The order to move starts in the brain, **crosses in the medulla**, then runs down to the leg.'), facts: [] },
    ...['brain', 'cord'].map(c => ({
      id: c, name: c === 'brain' ? 'Left brain damaged' : 'Left half of cord cut',
      q: (m) => `${c === 'brain' ? 'The left side of the brain is damaged' : 'The left half of the cord is cut at mid-chest'}. Which leg ${m === 'move' ? 'is weak' : m === 'pain' ? 'stops feeling pain' : 'loses fine touch'}?`,
      a: ['Left leg', 'Right leg', 'Both legs'], right: (m) => LOSS[c][m],
      why: (m) => (c === 'brain' ? `The **right leg**. ${m === 'move' ? 'Movement' : m === 'pain' ? 'Pain' : 'Touch'} has always crossed by the time it is in the brain, so brain damage shows on the **opposite side**.` : m === 'pain' ? 'The **right leg**. Pain from the right leg has already crossed and is climbing on the left, so the cut stops it.' : `The **left leg**. ${m === 'move' ? 'The order to move crossed higher up' : 'Touch has not crossed yet'}, so a cord cut shows on the **same side**.`),
      facts: [['Crosses', (m) => (m === 'pain' ? 'on entering the cord' : 'in the medulla')]]
    }))
  ],
  open(v, { shown, mode, first }) {
    v.tourScene({ layers: ['skeleton', 'nervous'], ghostLayers: ['skeleton', 'nervous'], showOnlyFromLayer: { nervous: ['*gyrus*', '*cerebell*', 'pons', 'medulla oblongata', 'midbrain', '*spinal cord*', 'cauda equina'] } }, {});
    const color = WAYS[mode][1], cut = CUT[shown];
    const list = [1, -1].map(s => {
      const pts = climb(s, mode), curve = new THREE.CatmullRomCurve3(pts.map(p => V(...p)), false, 'centripetal');
      let stop = 1;
      if (cut) for (let i = 0; i <= 300; i++) { const p = curve.getPointAt(i / 300); if (p.x > 0 && Math.abs(p.y - cut[1]) < 0.004) { stop = i / 300; break; } }
      return { pts, color, stop };
    });
    const go = routes(v, list, { r: 0.0044, ms: 6500 });
    const spot = cut ? marks(v, [[cut, 0.011, '#ff3b30']]) : null;
    if (first) v.flyTo(V(0.1, 0.34, 1.62 / Math.min(1, v.camera.aspect * 1.05)), V(0, 0.3, 0));
    v.pins = [pin('x', mode === 'pain' ? 'Crosses here, in the cord' : 'Crosses here, in the medulla', mode === 'pain' ? [0, 0.25, -0.08] : [0, 0.702, -0.03]), pin('l', 'Left leg', [0.08, -0.2, -0.01]), pin('r', 'Right leg', [-0.08, -0.2, -0.01]), ...(cut ? [pin('cut', 'Damage', cut)] : [])];
    return Object.assign(both(go, spot), { ms: 6500 });
  }
};

// ---- Joints ----
const JOINT = {
  elbow: { bones: ['humerus', 'radius', 'ulna'], bend: ['long head of biceps brachii', 'short head of biceps brachii', 'brachialis muscle'], rest: ['*head of triceps brachii*'], nerves: { a: ['musculocutaneous nerve'], b: ['radial nerve', 'muscular branches of radial nerve'] }, top: 110, dir: [0.35, 0.05, 0.5] },
  shoulder: { bones: ['scapula', 'humerus', 'clavicle'], bend: ['supraspinatus muscle'], rest: ['*part of deltoid*'], nerves: { a: ['*axillary nerve*'], b: ['suprascapular nerve'] }, top: 82, dir: [0.1, 0.06, 0.5] },
  knee: { bones: ['femur', 'tibia', 'fibula', 'patella'], bend: ['*rectus femoris*', '*vastus lateralis*', '*vastus medialis*'], rest: ['*head of biceps femoris*', 'semitendinosus muscle', 'semimembranosus muscle'], nerves: { a: ['femoral nerve'], b: ['sciatic nerve'] }, top: 85, dir: [0.5, 0.03, 0.32] }
};
const jointCase = {
  elbow: { ok: ['The **biceps** and brachialis tighten to bend. The **triceps** lets go, then tightens to straighten. Muscles only pull, so they work in pairs.'],
    a: ['Musculocutaneous nerve cut', 'The musculocutaneous nerve is cut. Which movement gets weak?', ['Bending the elbow', 'Straightening the elbow'], 'It drives the **biceps and brachialis**, so bending is weak. A forearm muscle driven by the radial nerve still helps a little.'],
    b: ['Radial nerve cut', 'The radial nerve is cut high in the arm. Which movement is lost?', ['Straightening the elbow', 'Bending the elbow'], 'The radial nerve drives the **triceps**. The elbow still bends, but it cannot push straight against a load.'] },
  shoulder: { ok: ['**Supraspinatus** starts the lift, the first 15 degrees. Then the **deltoid** takes over and raises the arm to the side.'],
    a: ['Axillary nerve cut', 'The axillary nerve is cut. How far can the arm lift to the side?', ['Only about 15 degrees', 'All the way', 'It cannot start at all'], 'The axillary nerve drives the **deltoid**. Supraspinatus still starts the lift, then there is nothing to carry it on.'],
    b: ['Suprascapular nerve cut', 'The suprascapular nerve is cut. What goes wrong?', ['The lift is hard to start', 'The arm stops at 15 degrees', 'Nothing changes'], 'This nerve drives **supraspinatus**, the starter. People lean or swing the arm out first, then the deltoid can lift it.'] },
  knee: { ok: ['The **quadriceps** in front straightens the knee. The **hamstrings** behind bend it.'],
    a: ['Femoral nerve cut', 'The femoral nerve is cut. Which movement is lost?', ['Straightening the knee', 'Bending the knee'], 'The femoral nerve drives the **quadriceps**. The knee gives way on stairs and the knee jerk is gone.'],
    b: ['Sciatic nerve cut', 'The sciatic nerve is cut high up. Which movement is lost?', ['Bending the knee', 'Straightening the knee'], 'The sciatic nerve drives the **hamstrings**. The quadriceps still works, so the knee can straighten.'] }
};
const JMS = 5600;
const joints = {
  title: 'Joints and their nerves', sub: 'Cut a nerve and see which movement is lost', cover: 'msk_g7', lecture: ['#unit/05/note-7', 'Joints lecture'],
  lead: 'Working muscles are **red**. The one that lets go is pale. A muscle with no nerve turns **gray**.',
  modes: [['elbow', 'Elbow'], ['shoulder', 'Shoulder'], ['knee', 'Knee']],
  cases: ['ok', 'a', 'b'].map(k => ({
    id: k, name: k === 'ok' ? 'Healthy' : (m) => jointCase[m][k][0], q: k === 'ok' ? null : (m) => jointCase[m][k][1], a: (m) => jointCase[m][k][2], right: 0,
    why: (m) => jointCase[m][k].at(-1), facts: []
  })),
  open(v, { shown, mode, first }) {
    const J = JOINT[mode], dead = shown === 'a' ? (mode === 'shoulder' ? J.rest : J.bend) : shown === 'b' ? (mode === 'shoulder' ? J.bend : J.rest) : [];
    const hit = J.nerves[shown] || [];
    v.tourScene({ layers: ['skeleton', 'muscular', 'nervous'], showOnlyFromLayer: { muscular: [...J.bend, ...J.rest], nervous: [...J.nerves.a, ...J.nerves.b] }, hideKeys: ['*bursa*', '*fascia*'] }, {});
    const side = (keys) => v.matchKeys(keys, 1);
    const limb = mode === 'knee' ? new RegExp(`^(femur|hip bone)$|${LEG_BONES.source}`) : new RegExp(`^(humerus|scapula|clavicle)$|${ARM_BONES.source}`);
    const RED = new THREE.Color('#e0473c'), PALE = new THREE.Color('#d9a08f'), GRAY = new THREE.Color('#7d838a'), GOLD = new THREE.Color('#ffd257');
    const A = side(J.bend), B = side(J.rest), cutNerves = new Set(side(hit)), off = new Set(side(dead));
    const sheets = v.allMeshes.filter(m => m.visible && (v._bbox(m).getCenter(V()).x < 0.01 || (m.userData.layerId === 'skeleton' && !limb.test(m.userData.resolvedKey))));
    // Nerves are drawn over the muscles that hide them
    const wires = [...side(J.nerves.a), ...side(J.nerves.b)];
    const work = bulge(v, A.filter(m => !off.has(m)), B.filter(m => !off.has(m)));
    const spot = hit.length && cutNerves.size ? marks(v, [[v._bbox([...cutNerves][0]).getCenter(V()), 0.007, '#ff3b30']]) : null;
    if (first) v.tourLook(mode === 'shoulder' ? side(['scapula', 'humerus']) : side(J.bones), J.dir, mode === 'shoulder' ? 1.15 : 0.95);
    sheets.forEach(m => { m.visible = false; });
    const nerveAt = (k, label) => { const m = side(J.nerves[k])[0]; return m ? [pin(k, label, v._bbox(m).getCenter(V()))] : []; };
    const NAMES = { elbow: ['Musculocutaneous nerve', 'Radial nerve'], shoulder: ['Axillary nerve', 'Suprascapular nerve'], knee: ['Femoral nerve', 'Sciatic nerve'] }[mode];
    v.pins = [...nerveAt('a', NAMES[0]), ...nerveAt('b', NAMES[1])];
    let was = '';
    const paint = (up) => {
      const key = up ? 'u' : 'd';
      if (key === was) return;
      was = key;
      const aOn = mode === 'shoulder' ? true : up, bOn = mode === 'shoulder' ? true : !up;
      for (const m of A) v.guidedColorMap.set(m, off.has(m) ? GRAY : aOn ? RED : PALE);
      for (const m of B) v.guidedColorMap.set(m, off.has(m) ? GRAY : bOn ? RED : PALE);
      for (const m of [...side(J.nerves.a), ...side(J.nerves.b)]) v.guidedColorMap.set(m, cutNerves.has(m) ? GRAY : GOLD);
      v.applyVisibilityAndStyles();
      sheets.forEach(m => { m.visible = false; });
      wires.forEach(m => { m.material.depthTest = false; m.renderOrder = 22; });
    };
    // How far the joint gets, by time. Losing one muscle of a pair changes the range or the way back.
    const reach = (p) => {
      const go = smooth(p, 0.05, 0.45) * (1 - smooth(p, 0.55, 0.95));
      if (shown === 'ok') return go;
      if (mode === 'elbow') return shown === 'a' ? go * 0.28 : lerp(0.35, 1, go);
      if (mode === 'shoulder') return shown === 'a' ? go * 0.18 : smooth(p, 0.1, 0.3) * 0.05 * (1 - smooth(p, 0.3, 0.45)) + 0.04 * Math.sin(p * Math.PI * 8) * smooth(p, 0.4, 0.5) * (1 - smooth(p, 0.8, 0.95));
      return shown === 'a' ? lerp(1, 0.78, go) : go * 0.12; // knee: bend stays, or hardly bends
    };
    const fn = (t) => {
      const p = (t / JMS) % 1, f = Math.max(0, reach(p));
      // The knee starts bent, so "up" is straightening
      const deg = mode === 'knee' && shown === 'ok' ? (1 - f) * J.top : f * J.top;
      poseJoint(v, { id: mode }, deg);
      work(mode === 'knee' && shown === 'b' ? 1 - f : f);
      paint(p < 0.5);
    };
    const names = { elbow: ['Bending', 'Straightening'], shoulder: ['Lifting to the side', 'Lowering'], knee: ['Straightening', 'Bending'] }[mode];
    return Object.assign(fn, { ms: JMS, phases: [[0, names[0]], [0.5, names[1]]], undo: () => { work.undo(); spot?.undo(); wires.forEach(m => { m.material.depthTest = true; m.renderOrder = 0; }); } });
  }
};

// ---- Gallstone ----
const AMP = [-0.056, 0.233, 0.02], CBD = [[-0.021, 0.297, 0.0265], [-0.015, 0.287, 0.027], [-0.014, 0.278, 0.0265], [-0.018, 0.27, 0.0255], [-0.026, 0.264, 0.0255], [-0.037, 0.256, 0.027], [-0.046, 0.248, 0.0265], [-0.052, 0.24, 0.024], AMP];
const gall = {
  title: 'Gallstone', sub: 'Move the stone and see what backs up', cover: 'dig_g4', lecture: ['#unit/06/note-8', 'Liver and bile lecture'],
  lead: '**Green** is bile from the liver and gallbladder. **Yellow** is juice from the pancreas. Both leave through one shared opening, the ampulla.',
  cases: [
    { id: 'ok', name: 'No stone', why: 'Bile and pancreatic juice meet at the **ampulla** and enter the duodenum together. That shared door is why one stone can hurt two organs.', facts: [['Bile', 'made by the liver, stored in the gallbladder'], ['Exit', 'ampulla, into the duodenum']] },
    { id: 'cys', name: 'Cystic duct', q: 'A stone blocks the duct from the gallbladder. What backs up?', a: ['Only the gallbladder', 'The liver', 'The liver and the pancreas'],
      why: 'Only the **gallbladder** is shut off. Bile from the liver still has a free way down, so the skin does **not** turn yellow.', facts: [['Swells', 'gallbladder'], ['Jaundice', 'no'], ['Pancreas', 'safe']] },
    { id: 'cbd', name: 'Common bile duct', q: 'The stone slips down into the common bile duct. What is new?', a: ['Bile backs up to the liver, so the skin turns yellow', 'The pancreas is blocked', 'Nothing, bile finds another way'],
      why: 'All bile must pass here. It backs up to the **liver** and its pigment spills into the blood: **jaundice**, dark urine and pale stools.', facts: [['Swells', 'ducts and gallbladder'], ['Jaundice', 'yes'], ['Pancreas', 'safe']] },
    { id: 'amp', name: 'Ampulla', q: 'The stone sticks at the very end, the ampulla. What else is blocked now?', a: ['The pancreas', 'The stomach', 'The spleen'],
      why: 'Bile and pancreatic juice share this door. Both back up, so there is **jaundice and pancreatitis**.', facts: [['Jaundice', 'yes'], ['Pancreas', 'inflamed']] }
  ],
  open(v, { shown, first }) {
    const yellow = shown === 'cbd' || shown === 'amp', sore = shown === 'amp';
    v.tourScene({ layers: ['visceral', 'skeleton'], ghostLayers: ['skeleton'], showOnlyFromLayer: { visceral: ['gallbladder', 'pancreas', 'duodenum', 'bile duct', 'pancreatic duct', 'liver'] }, colorGroups: [{ keys: ['gallbladder'], color: '#5f9a55' }] }, {});
    const dye = () => { glass(v, ['liver'], yellow ? '#e6c02f' : '#a4524a', yellow ? 0.3 : 0.15); glass(v, ['pancreas'], sore ? '#ff3d2e' : '#e0b98a', sore ? 0.55 : 0.32); glass(v, ['duodenum'], '#d9a59a', 0.28); glass(v, ['bile duct', 'pancreatic duct'], '#dfe7d8', 0.25); glass(v, ['gallbladder'], '#5f9a55', 0.6); };
    dye();
    const BILE = '#58c46a', stoneAt = { cys: [-0.03, 0.3, 0.032], cbd: [-0.026, 0.264, 0.0255], amp: AMP }[shown];
    const out = [-0.062, 0.214, 0.018], where = (pts) => { if (!stoneAt) return 1; const c = new THREE.CatmullRomCurve3(pts.map(p => V(...p)), false, 'centripetal'); let best = 1, d = 0.006; for (let i = 0; i <= 200; i++) { const x = c.getPointAt(i / 200).distanceTo(V(...stoneAt)); if (x < d) { d = x; best = i / 200; } } return best; };
    const ways = [[[[-0.04, 0.36, 0.01], [-0.03, 0.33, 0.02], ...CBD, out], BILE], [[[-0.05, 0.268, 0.05], [-0.043, 0.288, 0.042], [-0.034, 0.301, 0.034], ...CBD, out], BILE], [[[0.062, 0.289, -0.009], [0.042, 0.28, 0.003], [0.024, 0.272, 0.013], [-0.004, 0.264, 0.024], [-0.016, 0.255, 0.022], [-0.03, 0.247, 0.0205], [-0.042, 0.239, 0.023], AMP, out], '#ffd84d']];
    const go = routes(v, ways.map(([pts, color]) => { const stop = where(pts); return { pts, color, stop: stop < 1 ? Math.max(0.05, stop - 0.03) : 1, wide: stop < 1 ? 2.1 : 1 }; }), { r: 0.0017, ms: 5200 });
    const gb = v.matchKeys(['gallbladder']);
    const fat = stoneAt ? inflate(v, gb, () => 0.0035) : null;
    const stone = stoneAt ? marks(v, [[stoneAt, 0.0042, '#f3ead2']]) : null;
    if (first) v.flyTo(V(-0.02, 0.29, 0.5 / Math.min(1, v.camera.aspect)), V(-0.005, 0.272, 0.02));
    v.pins = [pin('gb', 'Gallbladder', [-0.048, 0.272, 0.05]), pin('bd', 'Common bile duct', [-0.0145, 0.282, 0.027]), pin('am', 'Ampulla', AMP), pin('pd', 'Pancreatic duct', [0.042, 0.28, 0.003]), ...(stoneAt && shown !== 'amp' ? [pin('st', 'Stone', stoneAt)] : [])];
    return Object.assign((t) => { go(t); fat?.(0.6 + 0.4 * Math.sin(t / 1300)); }, { ms: 5200, repaint: dye, undo: () => { go.undo(); fat?.undo(); stone?.undo(); } });
  }
};

// ---- Kidney stone ----
const stones = {
  title: 'Kidney stone', sub: 'Three narrow places where a stone gets stuck', cover: 'ug_g2', lecture: ['#unit/07/note-3', 'Ureter lecture'],
  lead: 'Yellow beads are urine on the way down. The ureter is narrow in **three places**, and stones stop there.',
  cases: [
    { id: 'ok', name: 'No stone', why: 'Muscle in the wall **squeezes** urine down in waves. It does not just fall by gravity.', facts: [['Ureter', 'about 25 cm long'], ['Tight spots', 'three']] },
    { id: 'upj', name: 'Top: leaving the kidney', q: 'A stone sticks where the left kidney meets the ureter. Does urine still reach the bladder?', a: ['Yes, from the right kidney', 'No, none at all', 'Yes, it leaks past easily'],
      why: 'The **right kidney** still works. But urine backs up in the left renal pelvis, which swells: **hydronephrosis**.', facts: [['Place', 'ureteropelvic junction'], ['Swells', 'renal pelvis']] },
    { id: 'brim', name: 'Middle: pelvic brim', q: 'The stone moves on to where the ureter crosses the iliac vessels. Which part swells now?', a: ['Everything above the stone', 'Everything below the stone', 'Only the bladder'],
      why: 'A block always swells what lies **above** it: here the upper ureter and the renal pelvis.', facts: [['Place', 'crossing the iliac vessels'], ['Swells', 'upper ureter and pelvis']] },
    { id: 'uvj', name: 'Bottom: entering the bladder', q: 'At last it reaches the bladder wall. Why does it stick here most?', a: ['It is the narrowest place', 'Urine flows upward here', 'The bladder is full of stones'],
      why: 'The ureter runs slantwise through the bladder wall and is **narrowest** there. Now the whole ureter above it is stretched.', facts: [['Place', 'ureterovesical junction'], ['Swells', 'whole ureter and pelvis']] }
  ],
  open(v, { shown, first }) {
    v.tourScene({ layers: ['visceral', 'cardiovascular', 'skeleton'], ghostLayers: ['skeleton'], showOnlyFromLayer: { visceral: ['kidney', 'renal pelvis', 'ureter', 'urinary bladder'], cardiovascular: ['*common iliac*', '*external iliac*', 'abdominal aorta'] }, colorGroups: [{ keys: ['ureter', 'renal pelvis'], color: '#e2b25c' }] }, {});
    const clear = () => { glass(v, ['kidney'], '#c4625a', 0.36); glass(v, ['urinary bladder'], '#d9a59a', 0.36); glass(v, ['ureter', 'renal pelvis'], '#e2b25c', 0.45); };
    clear();
    const at = { upj: 0.226, brim: 0.108, uvj: 0.026 }[shown];
    const tube = (s) => v.matchKeys(['ureter'], s).filter(m => Math.sign(v._bbox(m).getCenter(V()).x) === s)[0];
    const line = (s) => { const m = tube(s), pts = m ? middleLine(v, m) : []; return [V(s * 0.056, 0.262, -0.035), V(s * 0.045, 0.255, -0.028), ...pts, V(s * 0.006, 0.004, -0.008)]; };
    const L = line(1), R = line(-1);
    const curve = new THREE.CatmullRomCurve3(L, false, 'centripetal');
    let stop = 1, spot = null;
    if (at) for (let i = 20; i <= 300; i++) { const p = curve.getPointAt(i / 300); if (p.y < at) { stop = i / 300; spot = p; break; } }
    const go = routes(v, [{ pts: L, color: '#ffe14d', stop: spot ? stop - 0.012 : 1 }, { pts: R, color: '#ffe14d' }], { r: 0.0022, ms: 5600 });
    const wide = spot ? inflate(v, [...v.matchKeys(['ureter', 'renal pelvis'], 1)], p => 0.0042 * smooth(p.y, at - 0.002, at + 0.014)) : null;
    const stone = spot ? marks(v, [[spot, 0.0052, '#fff6e0']]) : null;
    if (first) v.tourLook([...v.matchKeys(['kidney', 'ureter', 'urinary bladder'])], [0.03, 0.03, 0.5], 0.86);
    const near = (y) => curve.getPointAt(Array.from({ length: 101 }, (_, i) => i / 100).reduce((b, x) => (Math.abs(curve.getPointAt(x).y - y) < Math.abs(curve.getPointAt(b).y - y) ? x : b), 0.5));
    v.pins = spot ? [pin('st', 'Stone', spot), pin('k', 'Left kidney', [0.075, 0.26, -0.03]), pin('b', 'Bladder', [-0.02, 0, 0.01])] : [pin('1', '1. Leaving the kidney', near(0.226)), pin('2', '2. Pelvic brim', near(0.108)), pin('3', '3. Entering the bladder', near(0.026))];
    return Object.assign((t) => { go(t); wide?.(0.85 + 0.15 * Math.sin(t / 900)); }, { ms: 5600, repaint: clear, undo: () => { go.undo(); wide?.undo(); stone?.undo(); } });
  }
};

export const SIMS = { heart, lungs, lymph, pathways, joints, gall, stones };
// Older links still open the nearest simulator
const ALIAS = { cv: 'heart', cardiovascular: 'heart', resp: 'lungs', respiratory: 'lungs', lym: 'lymph', lymphatic: 'lymph', nerv: 'pathways', nervous: 'pathways', msk: 'joints', musculoskeletal: 'joints', gi: 'gall', dig: 'gall', digestive: 'gall', ug: 'stones', urogenital: 'stones' };
export const simId = (id) => (SIMS[id] ? id : ALIAS[id] || 'heart');

const load = () => { try { return JSON.parse(localStorage.getItem('medu-sims') || '{}'); } catch { return {}; } };
const save = (d) => { try { localStorage.setItem('medu-sims', JSON.stringify(d)); } catch { /* private window */ } };
const bold = (s) => s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
const say = (x, m) => (typeof x === 'function' ? x(m) : x);
const tasks = (s) => (s.modes?.length || 1) * s.cases.filter(c => c.q).length;

export function simMenuHtml() {
  const d = load();
  return `<div class="tour-menu"><h2>Simulators</h2>
    <p>Change one thing in the body, say what you think will happen, then watch it. Each takes two or three minutes.</p>
    <div class="tour-grid">${Object.entries(SIMS).map(([id, s]) => {
    const n = Object.keys(d[id] || {}).length, all = tasks(s);
    return `<button type="button" data-sim-open="${id}" class="${n >= all ? 'is-done' : ''}"><img src="./assets/3d/${s.cover}.webp" width="720" height="450" alt="" loading="lazy" decoding="async"><span><strong>${s.title}</strong><small>${n ? `${Math.min(n, all)} of ${all} tried` : s.sub}</small></span></button>`;
  }).join('')}
    <button type="button" data-sim-open="kidney"><img src="./assets/3d/ug_g1.webp" width="720" height="450" alt="" loading="lazy" decoding="async"><span><strong>Nephron</strong><small>Filtering and taking back, step by step</small></span></button></div></div>`;
}

const GW = 320, GH = 104;
function graphHtml(g) {
  const y = (v) => GH - 4 - (v / g.top) * (GH - 12);
  return `<figure class="sim-graph"><svg viewBox="0 0 ${GW} ${GH}" preserveAspectRatio="none" role="img" aria-label="${g.lines.map(l => l[0]).join(', ')} over one cycle">${g.lines.map(([, c, pts]) => { const f = through(pts); return `<path d="M${Array.from({ length: 121 }, (_, i) => `${(i / 120 * GW).toFixed(1)} ${y(f(i / 120)).toFixed(1)}`).join('L')}" style="stroke:${c}"/>`; }).join('')}<line class="sim-now" y1="0" y2="${GH}"/></svg>
    <figcaption>${g.lines.map(([n, c]) => `<span><i style="background:${c}"></i>${n} <b></b></span>`).join('')}<small>${g.unit}</small></figcaption></figure>`;
}

// Heart sounds made on the spot, in time with the slowed-down beat
function makeSounds() {
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  const out = ctx.createGain(); out.gain.value = 0.7; out.connect(ctx.destination);
  const hum = ctx.createBuffer(1, ctx.sampleRate * 2.5, ctx.sampleRate), d = hum.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const thump = (hz, len, vol) => { const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime; o.frequency.setValueAtTime(hz, t); o.frequency.exponentialRampToValueAtTime(hz * 0.55, t + len); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + len); o.connect(g).connect(out); o.start(); o.stop(t + len + 0.02); };
  let blow = null;
  const murmur = (kind, sec) => { const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(), t = ctx.currentTime; s.buffer = hum; f.type = 'bandpass'; f.frequency.value = kind === 'mr' ? 420 : 220; f.Q.value = 0.9; g.gain.setValueAtTime(0.0001, t); if (kind === 'mr') { g.gain.linearRampToValueAtTime(0.16, t + 0.08); g.gain.setValueAtTime(0.16, t + sec - 0.1); } else g.gain.linearRampToValueAtTime(0.3, t + sec * 0.5); g.gain.linearRampToValueAtTime(0.0001, t + sec); s.connect(f).connect(g).connect(out); s.start(); s.stop(t + sec); blow = s; };
  let was = 0;
  return {
    tick(p, kind, ms) { if (was < 0.48 && p >= 0.48 && p < 0.6) { thump(95, 0.17, 0.9); if (kind !== 'ok') murmur(kind, 0.32 * ms / 1000); } if (was < 0.82 && p >= 0.82 && p < 0.94) thump(140, 0.11, 0.6); was = p; },
    hush() { try { blow?.stop(); } catch { /* already over */ } },
    stop() { ctx.close(); }
  };
}

export async function mountSim(stage, { id, openViewer, full = false, onExit, onLecture }) {
  const S = SIMS[id], done = load();
  const seen = done[id] ||= {};
  let mode = S.modes?.[0][0] || '', view = S.views?.[0][0] || '', cur = S.cases[0].id, asking = false, reply = null;
  let v = null, play = null, held = calm(), clock = 0, last = performance.now(), sounds = null, stopped = false, turn = 0;
  stage.innerHTML = `<section class="tour sim ${full ? 'is-full' : ''}" aria-label="${S.title}">
      <div class="tour-view"><canvas aria-label="3D model. Drag to turn it, pinch or scroll to zoom."></canvas><div class="atlas-pins-layer"></div><div class="tour-time" hidden><button type="button" data-s="hold" aria-label="Pause the movement">${ICONS.pause}</button><label><span></span><input type="range" min="0" max="1000" value="0" aria-label="Move through one cycle"></label></div><div data-loader></div></div>
      <div class="tour-panel"></div></section>`;
  const $ = (q) => stage.querySelector(q);
  const panel = $('.tour-panel'), bar = $('.tour-time'), slide = bar.querySelector('input'), phase = bar.querySelector('span');
  const caseOf = (x) => S.cases.find(c => c.id === x);
  const key = (c) => (S.modes ? `${mode}-${c}` : c);
  const known = (c) => !caseOf(c).q || seen[key(c)];
  let graph = null;

  function paint() {
    const c = caseOf(cur), shown = asking ? 'ok' : cur;
    const right = say(c.right, mode) ?? 0;
    graph = S.graph?.(shown) || null;
    const opts = c.q ? (say(c.a, mode)).map((text, i) => ({ text, i })) : [];
    // Same order every time, but the right answer is not always first
    const spin = opts.length && S !== pathways && S !== lymph ? [...(mode + cur)].reduce((n, x) => n + x.charCodeAt(0), 0) % opts.length : 0;
    const shownOpts = [...opts.slice(spin), ...opts.slice(0, spin)];
    const next = S.cases.find(x => x.q && !seen[key(x.id)] && x.id !== cur);
    panel.innerHTML = `
      <div class="tour-head">${full ? '<button type="button" class="tour-hint" data-s="exit">All simulators</button>' : ''}<h3>${S.title}</h3></div>
      ${S.modes ? `<div class="sim-pick" role="group" aria-label="What to look at">${S.modes.map(([k, n]) => `<button type="button" data-mode="${k}" aria-pressed="${k === mode}">${n}</button>`).join('')}</div>` : ''}
      <div class="sim-cases" role="group" aria-label="Change one thing">${S.cases.map(x => `<button type="button" data-case="${x.id}" aria-pressed="${x.id === cur}"><span>${say(x.name, mode)}</span>${x.q && seen[key(x.id)] ? ICONS.check : ''}</button>`).join('')}</div>
      <div class="tour-say" aria-live="polite">${asking
        ? `<p><strong>${say(c.q, mode)}</strong></p><div class="sim-opts">${shownOpts.map(o => `<button type="button" data-opt="${o.i}">${o.text}</button>`).join('')}</div><button type="button" class="tour-hint" data-s="show">Just show me</button>`
        : `${reply === null ? '' : `<p class="sim-reply ${reply ? 'is-right' : ''}">${reply ? 'Right.' : `Not quite. It is: ${say(c.a, mode)[right]}.`}</p>`}<p>${bold(say(c.why, mode))}</p>${c.id === 'ok' ? `<p class="sim-lead">${bold(S.lead)}</p>` : ''}`}</div>
      ${!asking && c.facts.length ? `<dl class="sim-facts">${c.facts.map(([k, x]) => `<div><dt>${k}</dt><dd>${say(x, mode)}</dd></div>`).join('')}</dl>` : ''}
      ${graph ? graphHtml(graph) : ''}
      ${S.views || S.sound ? `<div class="tour-keys">${S.views ? S.views.map(([k, n]) => `<button type="button" data-view="${k}" aria-pressed="${k === view}">${n}</button>`).join('') : ''}${S.sound ? `<button type="button" data-s="sound" aria-pressed="${Boolean(sounds)}">Heart sounds</button>` : ''}</div>` : ''}
      <div class="tour-end">${!asking && next ? `<button type="button" class="is-main" data-case="${next.id}">Next: ${say(next.name, mode)}</button>` : ''}${onLecture ? `<button type="button" data-s="lecture">${S.lecture[1]}</button>` : ''}</div>
      ${graph || c.facts.length ? '<p class="sim-note">Numbers are typical examples. The movement is slowed down.</p>' : '<p class="sim-note">The movement is slowed down.</p>'}`;
  }

  async function run(first = false) {
    const me = ++turn;
    play?.undo?.(); play = null; sounds?.hush();
    if (!v) return;
    v.resetPose(); v.tour.lit = null;
    const flight = v.animCam;
    const made = await S.open(v, { shown: asking ? 'ok' : cur, id: cur, mode, view, first, asking });
    if (stopped || me !== turn) return made.undo?.();
    // Keep the angle the reader has chosen
    if (!first && S !== lymph) v.animCam = flight;
    play = made;
    v.showLabels = v.pinsEnabled = true;
    v._needsRender = true;
    clock = calm() ? play.ms * 0.35 : 0;
    bar.hidden = !play.phases;
  }

  const hold = (on) => { held = on; last = performance.now(); const b = bar.querySelector('button'); b.innerHTML = on ? ICONS.play : ICONS.pause; b.setAttribute('aria-label', on ? 'Play the movement' : 'Pause the movement'); };
  hold(held);
  function go(next) {
    cur = next; reply = null;
    asking = !known(next);
    paint(); run();
  }
  function reveal(ok) {
    asking = false; reply = ok;
    seen[key(cur)] = ok === false ? 1 : 2; save(done);
    paint(); run();
  }
  panel.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.case) return go(b.dataset.case);
    if (b.dataset.mode) { mode = b.dataset.mode; asking = !known(cur); reply = null; paint(); return run(S === joints); }
    if (b.dataset.view) { view = b.dataset.view; paint(); return run(); }
    if (b.dataset.opt) return reveal(+b.dataset.opt === (say(caseOf(cur).right, mode) ?? 0));
    if (b.dataset.s === 'show') return reveal(null);
    if (b.dataset.s === 'exit') return onExit?.();
    if (b.dataset.s === 'lecture') return onLecture(S.lecture[0]);
    if (b.dataset.s === 'sound') { if (sounds) { sounds.stop(); sounds = null; } else { sounds = makeSounds(); hold(false); } b.setAttribute('aria-pressed', Boolean(sounds)); }
  });
  bar.querySelector('button').addEventListener('click', () => hold(!held));
  slide.addEventListener('input', () => { hold(true); clock = (slide.value / 1000) * (play?.ms || 0); });

  paint();
  v = await openViewer($('canvas'), $('.atlas-pins-layer'), $('[data-loader]'));
  if (!v || stopped) return null;
  $('[data-loader]')?.remove();
  v.tour = { lit: null, flyMs: calm() ? 1 : 900, frame: null, onTap: null, undo: null };
  v.contextFocus = false;
  await run(true);
  let told = '';
  v.tour.frame = (now) => {
    if (!play) return;
    if (!held) clock += Math.min(now - last, 100);
    last = now;
    play(clock);
    const p = (clock / play.ms) % 1;
    if (play.phases) {
      if (document.activeElement !== slide || !held) slide.value = Math.round(p * 1000);
      const text = play.phases.findLast(x => p >= x[0])?.[1] || '';
      if (text !== told) phase.textContent = told = text;
    }
    if (graph) {
      const line = panel.querySelector('.sim-now');
      line?.setAttribute('x1', p * GW); line?.setAttribute('x2', p * GW);
      panel.querySelectorAll('.sim-graph b').forEach((b, i) => { const x = through(graph.lines[i][2])(p), t = graph.top < 10 ? x.toFixed(1) : String(Math.round(x)); if (b.textContent !== t) b.textContent = t; });
    }
    if (sounds && !held) sounds.tick(p, asking ? 'ok' : cur, play.ms);
  };
  return { stop() { stopped = true; turn++; sounds?.stop(); sounds = null; if (v.tour) v.tour.frame = null; play?.undo?.(); play = null; } };
}
