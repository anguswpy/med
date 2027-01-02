// The guided 3D tour: plays the stops in data/tours.js on the 3D body. Used full size in the Anatomy Lab and inside lectures.
import * as THREE from 'three';
import { GUIDED_STEPS, SYSTEMS } from '../data/medu1110-curriculum.js';
import { TOURS, TOUR_COVERS, TOUR_UNITS } from '../data/tours.js';
import { poseJoint } from '../engine/labs.js';
import { ICONS } from '../../shared/js/icons.js';
import { beatingHeart, bulge, flowAlong, squeezeWave } from './motion.js';
import { makeVoice } from './voice.js';

const STEP = Object.fromEntries(Object.values(GUIDED_STEPS).flat().map(s => [s.id, s]));
const STORE = 'medu1110_tour';
const load = () => { try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch { return {}; } };
const save = (d) => { try { localStorage.setItem(STORE, JSON.stringify(d)); } catch { /* private window */ } };
const rich = (t) => t.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
const keysOf = (k) => (k ? k.split('|') : []);
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const nice = (k) => { const t = k.replace(/oesoph/g, 'esoph').replace(/coeliac/g, 'celiac').replace(/caecum/g, 'cecum').replace(/^sup:/, '').replace(/_/g, ' ').replace(/\b(i|ii|iii|iv|v|vi|vii|viii|ix|x|xi|xii)\b(?=\))/g, x => x.toUpperCase()).replace(/\b([ctl]\d+)\b/g, x => x.toUpperCase()).replace(/ \(c\d\)/i, x => x.toUpperCase()); return t[0].toUpperCase() + t.slice(1); };
const keyOf = (m) => m.userData.resolvedKey || m.userData.supplementalId || '';
export const systemTitle = (id) => (id === 'terminology' ? 'Body positions and planes' : SYSTEMS.find(s => s.id === id)?.title.replace(' System', '') || id);

const wave = (t, ms) => (1 - Math.cos((t / ms) * Math.PI * 2)) / 2; // 0 → 1 → 0
const centre = (v, list) => { const b = new THREE.Box3(); list.forEach(m => b.union(v._bbox(m))); return b; };

// Grow and shrink one organ about its lower end. marks: [ms, size]
function swell(v, key, marks, axes) {
  const m = v.matchKeys([key]), b = centre(v, m), low = b.getCenter(new THREE.Vector3()).setY(b.min.y), ms = marks.at(-1)[0];
  return t => {
    const x = t % ms, i = marks.findLastIndex(k => x >= k[0]), [t0, a] = marks[i], [t1, c] = marks[i + 1];
    const f = THREE.MathUtils.lerp(a, c, THREE.MathUtils.smoothstep(x, t0, t1)) - 1;
    v.scaleAbout(m, low, new THREE.Vector3(1 + f * axes[0], 1 + f * axes[1], 1 + f * axes[2]));
  };
}

// Each move returns a function of the time in milliseconds
const MOVES = {
  breathe(v) {
    const lungs = v.matchKeys(['*lobe of right lung*', '*lobe of left lung*']);
    const dia = v.matchKeys(['diaphragm']);
    const lb = centre(v, lungs), db = centre(v, dia);
    const top = lb.getCenter(new THREE.Vector3()).setY(lb.max.y);
    const low = db.getCenter(new THREE.Vector3()).setY(db.min.y);
    return t => {
      const f = wave(t, 4600);
      v.scaleAbout(lungs, top, new THREE.Vector3(1 + f * 0.045, 1 + f * 0.1, 1 + f * 0.06));
      v.scaleAbout(dia, low, new THREE.Vector3(1 + f * 0.02, 1 - f * 0.16, 1 + f * 0.02));
    };
  },
  heart: (v) => beatingHeart(v, { inside: false }),
  valves: (v, o) => beatingHeart(v, { only: o.only }),
  bladder: (v) => swell(v, 'urinary bladder', [[0, 0.72], [4200, 1.14], [5200, 1.14], [6800, 0.72]], [1, 1.1, 1]),
  gallbladder: (v) => swell(v, 'gallbladder', [[0, 1], [2600, 0.74], [4200, 0.74], [6000, 1]], [1, 1, 1]),
  epiglottis(v) {
    const e = v.matchKeys(['epiglottis']);
    const b = centre(v, e);
    const hinge = b.getCenter(new THREE.Vector3()).setY(b.min.y);
    return t => v.poseBones(e, hinge, new THREE.Vector3(1, 0, 0), -Math.max(0, wave(t, 3600) * 1.4 - 0.4) * 1.2);
  },
  knee: (v) => t => poseJoint(v, { id: 'knee' }, wave(t, 5200) * 85),
  elbow(v) {
    const belly = bulge(v, v.matchKeys(['long head of biceps brachii', 'short head of biceps brachii', 'brachialis muscle']), v.matchKeys(['*head of triceps brachii*']));
    return Object.assign(t => { const f = wave(t, 5200); poseJoint(v, { id: 'elbow' }, f * 110); belly(f); }, { undo: belly.undo });
  },
  shoulder: (v) => t => poseJoint(v, { id: 'shoulder' }, wave(t, 5200) * 75)
};
for (const [axis, size] of [['x', 0.16], ['y', 0.55], ['z', 0.1]]) {
  MOVES[`plane-${axis}`] = (v) => {
    const sheet = v.supplementalGroups.planes?.children.find(c => c.visible);
    if (!sheet) return () => {};
    const home = sheet.position[axis];
    v.tour.undo = () => { sheet.position[axis] = home; };
    return t => { sheet.position[axis] = home + Math.sin(t / 1400) * size; v._needsRender = true; };
  };
}

// stops: which views to play (default: the whole system). onDone(system) is called from the last card.
export async function mountTour(stage, { system, stops = null, start = 0, openViewer, onExit = null, onNextSystem = null, onLecture = null }) {
  const list = (TOURS[system] || []).filter(s => !stops || stops.includes(s.id));
  if (stops) list.sort((a, b) => stops.indexOf(a.id) - stops.indexOf(b.id));
  const full = !stops;
  let at = Math.min(Math.max(0, start), list.length - 1), beat = 0, auto = false, voice = false, timer = 0, tries = 0, asking = false, solved = false;
  const firstTry = new Set();

  stage.innerHTML = `
    <div class="tour ${full ? 'is-full' : ''}">
      <div class="tour-view"><canvas aria-label="3D model. Drag to turn it, pinch or scroll to zoom. Tap a part to see its name."></canvas><div class="atlas-pins-layer"></div><div class="tour-name" role="status" hidden></div><div class="tour-time" hidden><button type="button" data-t="hold" aria-label="Pause the movement">${ICONS.pause}</button><label><span></span><input type="range" min="0" max="1000" value="0" aria-label="Move through one cycle"></label></div><div data-loader></div></div>
      <div class="tour-panel" hidden>
        <div class="tour-head"><span class="tour-count"></span><h3></h3></div>
        <div class="tour-dots"></div>
        <div class="tour-say" aria-live="polite"></div>
        <div class="tour-keys">
          <button type="button" data-t="back">${ICONS.chevronLeft}<span>Back</span></button>
          <button type="button" data-t="next" class="is-main"></button>
          <button type="button" data-t="auto" aria-pressed="false"></button>
          <button type="button" data-t="voice" aria-pressed="false">Read aloud</button>
          ${onExit ? '<button type="button" data-t="exit">All tours</button>' : ''}
        </div>
        <details class="tour-more"><summary>More on this view</summary><div></div></details>
      </div>
    </div>`;
  // What moves in this part: a named movement, a squeezing wave (wave: parts in order) or beads along a path (flow: kind)
  const sets = (list2, side) => list2.map(k => viewer.matchKeys(keysOf(k), side));
  function build(o) {
    // A movement that fails must never stop the tour itself
    try { return motion(o); } catch (e) { console.warn('3D movement skipped', e); return T.go = null; }
  }
  function motion(o) {
    let go = o.move ? MOVES[o.move]?.(viewer, o) : null;
    if (o.wave) go = squeezeWave(viewer, sets(o.wave, o.side), o.waveAs);
    if (o.flow) {
      const beads = flowAlong(viewer, sets(o.path || o.trace, o.side), o.flow, { rise: o.rise, size: o.beads });
      const first = go;
      go = first ? Object.assign(t => { first(t); beads(t); }, { undo: () => { first.undo?.(); beads.undo(); }, upTo: o.path ? null : beads.upTo }) : beads;
      if (o.path) go.upTo = null;
    }
    if (go?.undo) T.undo = go.undo;
    return T.go = go;
  }
  const $ = (q) => stage.querySelector(q);
  const pins = $('.atlas-pins-layer'), say = $('.tour-say'), nameEl = $('.tour-name');
  const viewer = await openViewer($('canvas'), pins, $('[data-loader]'));
  if (!viewer) return null;
  $('[data-loader]').remove();
  const T = viewer.tour = { lit: null, flyMs: calm() ? 1 : 1100, frame: null, onTap: null, undo: null };
  viewer.contextFocus = false;
  $('.tour-panel').hidden = false;
  viewer.resize();
  const reader = makeVoice();

  // Stop the slow turn as soon as the reader turns the model
  let sway = true;
  $('canvas').addEventListener('pointerdown', () => { sway = false; });

  // Pause and scrub bar for movements that repeat. The clock carries on between the parts of one stop.
  const bar = $('.tour-time'), slide = bar.querySelector('input'), phase = bar.querySelector('span');
  let held = false, clock = 0, clockOf = '';
  const setHold = (x) => { held = x; const b = bar.querySelector('button'); b.innerHTML = held ? ICONS.play : ICONS.pause; b.setAttribute('aria-label', held ? 'Play the movement' : 'Pause the movement'); };
  bar.querySelector('button').addEventListener('click', () => setHold(!held));
  slide.addEventListener('input', () => { setHold(true); clock = (slide.value / 1000) * (T.go?.ms || 1); });

  const clear = () => {
    clearTimeout(timer);
    T.frame = null;
    T.undo?.(); T.undo = null; T.go = null;
    bar.hidden = true;
    viewer.resetPose();
    nameEl.hidden = true;
    reader.stop();
  };

  // Middle of the parts, or of the piece of them at one height (long tracts and nerves seen close up)
  function spot(list2, y) {
    const mid = centre(viewer, list2).getCenter(new THREE.Vector3());
    if (y === undefined) return mid;
    const sum = new THREE.Vector3(), p = new THREE.Vector3();
    let n = 0;
    const m = list2[list2.length - 1], pos = m.geometry.attributes.position;
    m.updateWorldMatrix(true, false);
    for (let i = 0; i < pos.count; i++) if (Math.abs(p.fromBufferAttribute(pos, i).applyMatrix4(m.matrixWorld).y - y) < 0.008) { sum.add(p); n++; }
    return n ? sum.divideScalar(n) : mid;
  }

  function label(keys, text, side, y) {
    viewer.pins = [];
    if (text) {
      const list2 = viewer.matchKeys(keys, side);
      // A paired part is labelled on one side, not in the gap between the two
      const one = side || list2.length !== 2 ? list2 : [list2.reduce((a, b) => (viewer._bbox(a).getCenter(new THREE.Vector3()).x > viewer._bbox(b).getCenter(new THREE.Vector3()).x ? a : b))];
      if (one.length) viewer.pins = [{ id: 'tour', label: text, pos: spot(one, y), meshes: one, meshKeys: [] }];
    } else if (keys.length <= 4) viewer.setPinsFromKeys(keys, side || 1);
    for (const p of viewer.pins) if (!text) p.label = nice(p.id);
    viewer.showLabels = true;
    viewer.pinsEnabled = true;
  }

  // Frame loop: the slow turn, the pulse on the lit parts, the movement and the step-by-step trace
  function run({ trace, side, loop }, go = null) {
    const t0 = performance.now();
    const cycles = Boolean(go?.ms);
    bar.hidden = !cycles;
    if (cycles && clockOf !== list[at].id + go.ms) { clockOf = list[at].id + go.ms; clock = 0; setHold(calm()); if (calm()) clock = go.ms * 0.3; }
    let last = t0, told = '';
    let swayed = 0, shown = -1;
    sway = !calm();
    const groups = trace?.map(k => viewer.matchKeys(keysOf(k), side));
    T.frame = (now) => {
      const t = now - t0;
      if (cycles) {
        if (!held) clock += Math.min(now - last, 100) * (loop ? 0.7 : 1);
        // A part about one moment plays just that stretch, with a short rest at the end
        if (loop && !held) { const a = loop[0] * go.ms, b = loop[1] * go.ms, c = clock % go.ms; if (c < a || c > b + 500) clock = a; }
        last = now;
        const shownAt = loop && !held ? Math.min(clock, loop[1] * go.ms) : clock;
        go(shownAt);
        const p = (shownAt % go.ms) / go.ms;
        if (!held) slide.value = p * 1000;
        const text = go.phases.findLast(x => p >= x[0])[1];
        if (text !== told) phase.textContent = told = text;
      } else if (go && (!calm() || t < 60)) go(calm() ? 1500 : t);
      if (groups) {
        // Each group joins the lit ones in turn; the whole path stays lit for a moment, then it starts again
        const n = calm() ? groups.length - 1 : Math.min(groups.length - 1, Math.floor((t % ((groups.length + 2) * 1100)) / 1100));
        if (n !== shown) {
          shown = n;
          go?.upTo?.(n);
          viewer.tourLight(groups.slice(0, n + 1).flat());
          const k = keysOf(trace[n])[0];
          label(keysOf(trace[n]), k.startsWith('*') ? nice(k.replace(/\*/g, '').replace(/vertebra t/, 'thoracic vertebrae').replace(/vertebra l/, 'lumbar vertebrae')) : nice(k).replace(' (thoracic part)', ''), side || 1);
        }
      }
      if (T.lit?.size && !calm() && t < 4200) {
        const glow = 0.3 + 0.35 * Math.abs(Math.sin(t / 420));
        for (const m of T.lit) if (m.material.emissive) m.material.emissiveIntensity = t > 4100 ? 0.4 : glow;
        viewer._needsRender = true;
      }
      if (sway && !viewer.animCam && t > T.flyMs) {
        const want = Math.sin((t - T.flyMs) / 2600) * 0.24;
        viewer.camera.position.sub(viewer.controls.target).applyAxisAngle(new THREE.Vector3(0, 1, 0), want - swayed).add(viewer.controls.target);
        swayed = want;
        viewer._needsRender = true;
      }
    };
  }

  function dots() {
    const n = list[at].beats.length + 1;
    $('.tour-dots').innerHTML = Array.from({ length: n }, (_, i) => `<button type="button" data-beat="${i}" aria-label="${i === n - 1 ? 'Your turn' : `Part ${i + 1} of ${n - 1}`}" ${i === beat ? 'aria-current="step"' : ''} class="${i < beat ? 'is-done' : ''}"></button>`).join('');
  }

  const setNext = (t) => { $('[data-t="next"]').innerHTML = `<span>${t}</span>${ICONS.arrowRight}`; };
  const setAuto = () => { const b = $('[data-t="auto"]'); b.innerHTML = `${auto ? ICONS.pause : ICONS.play}<span>${auto ? 'Pause' : 'Play'}</span>`; b.setAttribute('aria-pressed', auto); };

  function speak(text, then) {
    if (!voice) return false;
    const s = list[at], up = s.beats[beat + 1] || (beat + 1 === s.beats.length ? s.ask : list[at + 1]?.beats[0]);
    reader.say(text, then, up?.[0]);
    return true;
  }

  function show() {
    clear();
    const stop = list[at];
    const step = STEP[stop.id];
    const n = stop.beats.length;
    asking = beat === n;
    solved = false;
    tries = 0;
    $('.tour-count').textContent = list.length > 1 ? `Stop ${at + 1} of ${list.length}` : 'Guided view';
    $('.tour-head h3').textContent = stop.title;
    $('.tour-more div').innerHTML = `${step.bullets?.length ? `<ul>${step.bullets.map(b => `<li>${b}</li>`).join('')}</ul>` : `<p>${step.concept}</p>`}${step.clinicalPearl ? `<p><strong>In the clinic:</strong> ${step.clinicalPearl}</p>` : ''}`;
    $('[data-t="back"]').disabled = at === 0 && beat === 0;
    dots();
    if (full) { const d = load(); d[system] = { ...d[system], at }; save(d); }
    if (asking) return ask(stop, step);
    const [text, k, o = {}] = stop.beats[beat];
    const keys = keysOf(k);
    viewer.tourScene(step, o);
    const go = build(o);
    const lit = keys.length ? viewer.matchKeys(keys, o.side) : [];
    if (lit.length) viewer.tourLight(lit);
    label(keys, o.label, o.side, o.labelY);
    // Keep the name clear of a small moving part
    if (o.below && viewer.pins[0]) viewer.pins[0].pos.y = centre(viewer, lit).min.y - 0.006;
    const frame = o.frame ? viewer.matchKeys(keysOf(o.frame), o.side) : o.trace && !step.cameraKeys ? o.trace.flatMap(g => viewer.matchKeys(keysOf(g), o.side)) : lit.length ? lit : viewer.matchKeys(step.cameraKeys || step.focusKeys);
    viewer.tourLook(frame, o.dir || step.cameraOffset, (o.zoom || 1) * (lit.length ? 1.45 : 1.1));
    say.innerHTML = `<p>${rich(text)}</p>`;
    setNext(beat + 1 === n ? 'Your turn' : 'Next');
    run(o, go);
    const wait = Math.max(5200, text.split(' ').length * 380, (o.trace?.length || 0) * 1100 + 2600, o.move ? 6500 : 0);
    const on = () => { if (auto) timer = setTimeout(next, 900); };
    if (!speak(text, on) && auto) timer = setTimeout(next, wait);
  }

  function ask(stop, step) {
    const [q, k, o = {}] = stop.ask;
    viewer.tourScene(step, o);
    const go = build(o);
    viewer.pins = [];
    const frame = o.frame ? viewer.matchKeys(keysOf(o.frame), o.side) : viewer.matchKeys(step.cameraKeys || step.focusKeys);
    viewer.tourLook(frame, o.dir || step.cameraOffset, (o.zoom || 1) * 1.1);
    run({}, go);
    sway = false;
    say.innerHTML = `<p class="tour-q"><span>Your turn</span>${rich(q)}</p><p class="tour-fb" role="status"></p><button type="button" class="tour-hint" data-t="reveal">Show me</button>`;
    setNext(at + 1 < list.length ? 'Next stop' : 'Finish');
    speak(q, null);
  }

  function answer(ok, text) {
    const [, k, o = {}] = list[at].ask;
    const fb = $('.tour-fb');
    fb.className = `tour-fb ${ok ? 'is-right' : ''}`;
    fb.innerHTML = text;
    if (!ok) return;
    solved = true;
    asking = false;
    $('[data-t="reveal"]')?.remove();
    viewer.tourLight(viewer.matchKeys(keysOf(k), o.side), '#10B981');
    if (auto) timer = setTimeout(next, 2600);
  }

  T.onTap = (mesh, near) => {
    if (asking && !solved) {
      const [, k, o = {}] = list[at].ask;
      const right = new Set(viewer.matchKeys(keysOf(k)));
      const hit = [...near].find(m => right.has(m));
      if (hit) {
        if (!tries) firstTry.add(list[at].id);
        return answer(true, `Yes, that is it: <strong>${nice(keyOf(hit))}</strong>.`);
      }
      if (!mesh) return;
      tries++;
      return answer(false, `That is the <strong>${nice(keyOf(mesh)).toLowerCase()}</strong>. ${o.hint || 'Turn the model and try again.'}`);
    }
    nameEl.hidden = !mesh;
    if (mesh) nameEl.textContent = nice(keyOf(mesh));
  };

  function finish() {
    clear();
    beat = 0;
    asking = false;
    const d = load();
    if (full) { d[system] = { at: 0, done: true, best: Math.max(d[system]?.best || 0, firstTry.size) }; save(d); }
    const order = Object.keys(TOURS), nextSys = order[order.indexOf(system) + 1];
    viewer.tourScene(STEP[list[0].id]);
    viewer.pins = [];
    viewer.tourLook(viewer.matchKeys(STEP[list[0].id].focusKeys), STEP[list[0].id].cameraOffset, 1.2);
    run({});
    $('.tour-count').textContent = 'Tour finished';
    $('.tour-head h3').textContent = `You found ${firstTry.size} of ${list.length} on the first try`;
    $('.tour-dots').innerHTML = '';
    say.innerHTML = `<div class="tour-end">
      ${onNextSystem && nextSys ? `<button type="button" data-t="nextsys" data-sys="${nextSys}">Next tour: ${systemTitle(nextSys)}</button>` : ''}
      ${onLecture ? `<button type="button" data-t="lecture">Read the lecture</button>` : ''}</div>`;
    setNext('Play again');
    at = -1;
  }

  function next() {
    if (at < 0) { at = 0; beat = 0; firstTry.clear(); return show(); }
    if (beat < list[at].beats.length) { beat++; return show(); }
    if (at + 1 < list.length) { at++; beat = 0; return show(); }
    auto = false; setAuto();
    finish();
  }

  stage.querySelector('.tour-panel').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.beat) { beat = +b.dataset.beat; return show(); }
    const t = b.dataset.t;
    if (t === 'next') next();
    if (t === 'back') {
      if (at < 0) { at = list.length - 1; beat = list[at].beats.length; } else if (beat) beat--;
      else { at--; beat = list[at].beats.length - 1; }
      show();
    }
    if (t === 'auto') { auto = !auto; setAuto(); if (auto) { if (at < 0 || beat === list[at].beats.length) next(); else show(); } else clearTimeout(timer); }
    if (t === 'voice') { voice = !voice; b.setAttribute('aria-pressed', voice); if (voice && at >= 0) show(); else reader.stop(); }
    if (t === 'reveal') { tries++; answer(true, `Here it is, in green.`); }
    if (t === 'exit') { clear(); onExit(); }
    if (t === 'nextsys') { clear(); onNextSystem(b.dataset.sys); }
    if (t === 'lecture') { clear(); onLecture(TOUR_UNITS[system]); }
  });

  setAuto();
  show();
  return { jump: (id) => { const i = list.findIndex(s => s.id === id); if (i >= 0) { at = i; beat = 0; show(); } }, stop: clear, viewer, list, goto: (i, b) => { at = i; beat = b; show(); } };
}

// The page that lists the tours
export function tourMenuHtml() {
  const d = load();
  return `<div class="tour-menu"><h2>Guided 3D tours</h2>
    <p>Pick a system. The model turns to each part, lights it up and moves it, one short sentence at a time. Then you tap the part yourself.</p>
    <div class="tour-grid">${Object.entries(TOURS).map(([id, list]) => {
    const p = d[id];
    const state = p?.done ? `Done · best ${p.best} of ${list.length}` : p?.at ? `Continue at stop ${p.at + 1} of ${list.length}` : `${list.length} stops`;
    return `<button type="button" data-tour="${id}" class="${p?.done ? 'is-done' : ''}"><img src="./assets/3d/${TOUR_COVERS[id]}.webp" width="720" height="450" alt="" loading="lazy" decoding="async"><span><strong>${systemTitle(id)}</strong><small>${state}</small></span></button>`;
  }).join('')}</div></div>`;
}
export const savedStop = (system) => { const p = load()[system]; return p && !p.done ? p.at || 0 : 0; };
