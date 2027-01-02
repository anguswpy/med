// Trace a route: follow blood, a signal, air or fluid through the real 3D parts, choosing the next structure each time.
import * as THREE from 'three';
import { ROUTES } from '../data/routes.js';
import { flowAlong } from './motion.js';
import { ICONS } from '../../shared/js/icons.js';

const STORE = 'medu1110_routes';
const load = () => { try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch { return {}; } };
const save = (d) => { try { localStorage.setItem(STORE, JSON.stringify(d)); } catch { /* private window */ } };
const bold = (t) => t.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const NOUN = { blood: 'blood', signal: 'signal', csf: 'fluid', air: 'air', food: 'food', sperm: 'sperm' };
const TONE = { red: '#E0364A', blue: '#3E78C8' }, WRONG = '#F59E0B';

export function routeMenuHtml() {
  const d = load();
  return `<div class="tour-menu"><h2>Trace a route</h2>
    <p>Pick where the blood, signal or air goes next. Each right answer lights the real structure and the flow moves on. Two to four minutes each.</p>
    <div class="tour-grid">${Object.entries(ROUTES).map(([id, r]) => { const b = d[id]; return `<button type="button" data-route="${id}" class="${b ? 'is-done' : ''}"><img src="./assets/3d/route_${id}.webp" width="720" height="450" alt="" loading="lazy" decoding="async"><span><strong>${r.title}</strong><small>${b ? `Best: ${b.best} of ${r.steps.length - 1} first try` : r.sub}</small></span></button>`; }).join('')}</div></div>`;
}

export async function mountRoute(stage, { id, openViewer, onExit, onNext, onLecture }) {
  const R = ROUTES[id], S = R.steps, noun = NOUN[R.moves];
  let at = 0, tried = new Set(), slip = null, missed = new Set(), flow = null, v = null, stopped = false, done = false;
  stage.innerHTML = `<section class="tour sim is-full" aria-label="${R.title}">
      <div class="tour-view"><canvas aria-label="3D model. Drag to turn it, pinch or scroll to zoom."></canvas><div class="atlas-pins-layer"></div><div data-loader></div></div>
      <div class="tour-panel"></div></section>`;
  const $ = (q) => stage.querySelector(q), panel = $('.tour-panel');

  const options = () => {
    const s = S[at + 1], all = [{ label: s.name, right: true }, ...s.wrong];
    // Same order every time, but the right answer is not always first
    const spin = [...s.name + id].reduce((n, x) => n + x.charCodeAt(0), 0) % all.length;
    return [...all.slice(spin), ...all.slice(0, spin)];
  };

  function paint() {
    const s = S[at];
    panel.innerHTML = `
      <div class="tour-head"><button type="button" class="tour-hint" data-r="exit">All routes</button><h3>${R.title}</h3></div>
      <div class="route-bar" role="img" aria-label="Step ${at + 1} of ${S.length}">${S.map((x, i) => `<i class="${i <= at ? 'is-on' : ''}${missed.has(i) ? ' is-slip' : ''}"></i>`).join('')}</div>
      ${done ? `<div class="tour-say"><p>${bold(R.end)}</p></div>
        <p class="sim-reply is-right">${S.length - 1 - missed.size} of ${S.length - 1} on the first try</p>
        <ol class="route-list">${S.map((x, i) => `<li class="${missed.has(i) ? 'is-slip' : ''}">${x.name}</li>`).join('')}</ol>
        ${missed.size ? '<p class="sim-note">The marked steps took more than one try.</p>' : ''}
        <div class="tour-end"><button type="button" class="is-main" data-r="next">Next route</button><button type="button" data-r="again">Again</button><button type="button" data-r="lecture">Lecture</button></div>`
      : `<div class="tour-say" aria-live="polite">${slip
        ? `<p class="sim-reply">Not ${slip.label.replace(/^[A-Z](?=[a-z])/, x => x.toLowerCase())}.</p><p>${bold(slip.not)}</p>`
        : `<p class="route-here">${at ? 'Right. ' : 'Start: '}${s.name}</p><p>${bold(s.why)}</p>`}</div>
        <div class="route-ask"><p>Where does the ${noun} go next?</p><div class="sim-opts">${options().map((o, i) => `<button type="button" data-pick="${i}" ${tried.has(o.label) ? 'disabled' : ''}>${o.label}</button>`).join('')}</div></div>`}`;
  }

  const find = (keys, side = 1) => v.matchKeys(keys, side);
  function scene() {
    const reached = S.slice(0, at + 1), ask = done ? null : S[at + 1];
    // Seen faintly: the heart, what has been passed, and the places on offer now
    const shown = new Set([...reached.flatMap(s => s.keys), ...(ask ? [...ask.keys, ...ask.wrong.flatMap(w => w.keys)] : []), ...(R.layers.includes('cardiovascular') ? ['left ventricle', 'right ventricle', 'left atrium', 'right atrium'] : [])]);
    const only = Object.fromEntries(R.layers.map(l => [l, [...shown]]));
    if (R.moves === 'signal' || R.moves === 'csf') only.nervous = [...shown, '*gyrus*', 'pons', 'midbrain', 'medulla oblongata', '*cerebell*'];
    v.tourScene({ layers: ['skeleton', ...R.layers], ghostLayers: ['skeleton', ...R.layers], showOnlyFromLayer: only, colorGroups: S.filter(s => s.tone).map(s => ({ keys: s.keys, color: TONE[s.tone] })) });
    const sets = reached.map(s => find(s.keys, s.side)), lit = sets.flat(), bad = slip ? find(slip.keys, slip.side) : [];
    v.tourLight([...new Set([...lit, ...bad])]);
    reached.forEach((s, i) => { if (s.tone) for (const m of sets[i]) m.userData.tourColor = new THREE.Color(TONE[s.tone]); });
    for (const m of bad) if (!lit.includes(m)) m.userData.tourColor = new THREE.Color(WRONG);
    v.applyVisibilityAndStyles();
    flow?.undo?.(); flow = null;
    // The cord runs on down the back, but this signal leaves it in the neck
    const exit = R.leaveAt && find([R.leaveAt])[0], floor = exit && { y: new THREE.Box3().setFromObject(exit).min.y, parts: new Set(sets.slice(0, S.findIndex(s => s.keys.includes(R.leaveAt))).flat()) };
    // Follow the last few parts closely; the whole way at the end
    const from = done ? 0 : Math.max(0, at - 2);
    try { if (done || at) flow = flowAlong(v, sets.slice(from), R.moves, { size: done ? 1.1 : 1, floor }); } catch (e) { console.warn('Flow skipped', e); }
    const pin = (meshes, label, k) => ({ id: k, label, pos: new THREE.Box3().setFromObject(meshes[0]).getCenter(new THREE.Vector3()), meshes: [meshes[0]], meshKeys: [] });
    v.pins = [];
    if (done) { if (sets[0].length) v.pins.push(pin(sets[0], S[0].name, 'a')); if (sets.at(-1).length) v.pins.push(pin(sets.at(-1), S.at(-1).name, 'b')); }
    else { if (sets[at].length) v.pins.push(pin(sets[at], S[at].name, 'here')); if (bad.length) v.pins.push(pin(bad, slip.label, 'slip')); }
    v.showLabels = v.pinsEnabled = true;
    const inCord = floor && !done && floor.parts.has(sets[at][0]) && new THREE.Box3().setFromObject(sets[at][0]).min.y < floor.y - 0.05;
    if (inCord) v.pins[0].pos.y = floor.y + 0.03;
    const frame = done ? lit : inCord ? [...sets[2], exit, ...bad.filter(m => !floor.parts.has(m))] : [...(at ? sets[at - 1].filter(m => !floor?.parts.has(m)) : []), ...sets[at], ...bad];
    v.tourLook(frame, S[at].dir || R.dir || [0.3, 0.08, 1], done ? 1.02 : 1.2);
    v._needsRender = true;
  }
  const show = () => { paint(); if (v) scene(); };

  panel.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.pick) {
      const o = options()[+b.dataset.pick];
      if (!o.right) { slip = o; tried.add(o.label); missed.add(at + 1); return show(); }
      at++; slip = null; tried = new Set();
      if (at === S.length - 1) { done = true; const d = load(), n = S.length - 1 - missed.size; d[id] = { best: Math.max(d[id]?.best || 0, n) }; save(d); }
      show();
      if (done) panel.scrollTop = 0;
      return;
    }
    const r = b.dataset.r;
    if (r === 'exit') onExit();
    if (r === 'again') { at = 0; done = false; missed = new Set(); show(); }
    if (r === 'next') { const ids = Object.keys(ROUTES); onNext(ids[(ids.indexOf(id) + 1) % ids.length]); }
    if (r === 'lecture') onLecture(R.lecture);
  });

  paint();
  v = await openViewer($('canvas'), $('.atlas-pins-layer'), $('[data-loader]'));
  if (!v || stopped) return null;
  $('[data-loader]')?.remove();
  v.tour = { lit: null, flyMs: calm() ? 1 : 1000, frame: null, onTap: null, undo: null };
  v.contextFocus = false;
  v.resize();
  scene();
  const t0 = performance.now();
  v.tour.frame = (now) => { if (flow) flow(calm() ? 1500 : now - t0); };
  return { stop() { stopped = true; flow?.undo?.(); } };
}
