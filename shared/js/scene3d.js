// Small 3D scenes inside a lecture section (~scene id): a still picture first, the real model on tap.
// Each course lists its scenes in js/scenes.js. A scene is { title, steps, build(k) }.
//   step  = { id, title, say, cam, at, show, fade, pins }   show/fade list part names, pins = { place: label }
//   build = adds parts with k.add(name, object) and returns { pins: { place: [x, y, z] or (t) => [x, y, z] }, tick(t, step) -> text for the corner chip }
import { closeBody } from './body3d.js';

let SCENES = {};
export const registerScenes = (list) => { SCENES = list; };
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const words = (v, i, n) => `<span class="sec3d-count">${i + 1} of ${n}</span> <strong>${v.title}.</strong> ${v.say}`;
const still = (id, v) => `assets/3d/${id}_${v.id}.webp`;

export function renderSceneHtml(id) {
  const S = SCENES[id];
  if (!S) return '';
  const v = S.steps[0];
  return `
    <figure class="sec3d" data-scene="${id}" data-i="0">
      <div class="sec3d-tabs" role="group" aria-label="Steps: ${S.title}">${S.steps.map((x, i) => `<button type="button" data-go="${i}" aria-pressed="${!i}">${x.title}</button>`).join('')}</div>
      <div class="sec3d-stage"><button type="button" class="sec3d-open" aria-label="Open in 3D: ${S.title}"><img src="${still(id, v)}" width="720" height="450" loading="lazy" decoding="async" alt="3D view: ${v.title}"><span>${S.moves ? 'Play in 3D' : 'Turn it in 3D'}</span></button></div>
      <figcaption><span class="sec3d-text" aria-live="polite">${words(v, 0, S.steps.length)}</span>
        <span class="sec3d-foot"><button type="button" class="sec3d-next" data-next>Next step</button><button type="button" class="sec3d-link" data-pause hidden>Pause</button><button type="button" class="sec3d-link" data-shut hidden>Close 3D</button></span></figcaption>
    </figure>`;
}

let live = null; // { fig, go, pause, stop, still }

export function closeScene() {
  if (!live) return;
  const { fig, stop, still: img } = live;
  live = null;
  stop?.();
  fig.querySelector('.sec3d-stage').replaceChildren(img);
  fig.querySelector('[data-shut]').hidden = fig.querySelector('[data-pause]').hidden = true;
  paint(fig);
}

function paint(fig) {
  const S = SCENES[fig.dataset.scene], i = Number(fig.dataset.i), v = S.steps[i], img = fig.querySelector('.sec3d-open img');
  fig.querySelectorAll('[data-go]').forEach((b, k) => b.setAttribute('aria-pressed', k === i));
  fig.querySelector('.sec3d-text').innerHTML = words(v, i, S.steps.length);
  fig.querySelector('[data-next]').textContent = i === S.steps.length - 1 ? 'Start again' : 'Next step';
  if (img) { img.src = still(fig.dataset.scene, v); img.alt = `3D view: ${v.title}`; }
}

async function open(fig) {
  closeBody(); closeScene();
  const stage = fig.querySelector('.sec3d-stage');
  const me = live = { fig, still: stage.firstElementChild };
  fig.querySelector('[data-shut]').hidden = false;
  try {
    const [THREE, { OrbitControls }] = await Promise.all([import('three'), import('three/addons/controls/OrbitControls.js')]);
    if (live !== me) return;
    Object.assign(me, startScene(stage, SCENES[fig.dataset.scene], Number(fig.dataset.i), THREE, OrbitControls));
    const p = fig.querySelector('[data-pause]');
    p.hidden = !SCENES[fig.dataset.scene].moves;
    p.textContent = me.pause(calm()) ? 'Play' : 'Pause';
  } catch (e) {
    if (live !== me) return;
    console.warn(e);
    closeScene();
    fig.querySelector('.sec3d-text').textContent = 'The 3D model could not open on this device. The pictures show the same steps.';
  }
}

export function mountScenes(root) {
  root.querySelectorAll('[data-scene]').forEach(fig => fig.addEventListener('click', e => {
    if (e.target.closest('.sec3d-open')) return open(fig);
    if (e.target.closest('[data-shut]')) return closeScene();
    const p = e.target.closest('[data-pause]');
    if (p && live?.fig === fig) { p.textContent = live.pause() ? 'Play' : 'Pause'; return; }
    const n = SCENES[fig.dataset.scene].steps.length, b = e.target.closest('[data-go]');
    if (!b && !e.target.closest('[data-next]')) return;
    fig.dataset.i = b ? b.dataset.go : (Number(fig.dataset.i) + 1) % n;
    paint(fig);
    const tab = fig.querySelector(`[data-go="${fig.dataset.i}"]`), bar = tab.parentElement;
    bar.scrollTo({ left: tab.offsetLeft - bar.offsetWidth / 2 + tab.offsetWidth / 2, behavior: calm() ? 'auto' : 'smooth' });
    if (live?.fig === fig) live.go?.(Number(fig.dataset.i));
  }));
}

// Drawing helpers handed to each scene
function kit(THREE, root) {
  const parts = {};
  const V = (p) => (p.isVector3 ? p : new THREE.Vector3(...p));
  const k = {
    THREE, parts, V,
    mat: (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.62, ...o }),
    add(name, ...objs) { const g = parts[name] ||= new THREE.Group(); if (!g.parent) root.add(g); objs.forEach(o => g.add(o)); return objs[0]; },
    mesh(geo, mat, p = [0, 0, 0], r = [0, 0, 0], s = 1) { const m = new THREE.Mesh(geo, mat); m.position.set(...p); m.rotation.set(...r); Array.isArray(s) ? m.scale.set(...s) : m.scale.setScalar(s); return m; },
    ball: (p, r, mat, s) => k.mesh(new THREE.SphereGeometry(r, 24, 16), mat, p, [0, 0, 0], s || 1),
    tube: (pts, r, mat, o = {}) => new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(V), !!o.closed), o.n || pts.length * 8, r, o.side || 12, !!o.closed), mat),
    rod(a, b, r, mat, r2 = r) { const A = V(a), B = V(b), d = B.clone().sub(A), m = new THREE.Mesh(new THREE.CylinderGeometry(r2, r, d.length(), 20), mat); m.position.copy(A).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return m; },
    // Many copies of one shape. list = [[position, scale, rotation]]; set(i, position, scale) moves one later
    many(geo, mat, list) {
      const m = new THREE.InstancedMesh(geo, mat, list.length), o = new THREE.Object3D();
      m.set = (i, p, s = 1, r) => { o.position.set(...p); Array.isArray(s) ? o.scale.set(...s) : o.scale.setScalar(s); r ? o.rotation.set(...r) : o.rotation.set(0, 0, 0); o.updateMatrix(); m.setMatrixAt(i, o.matrix); m.instanceMatrix.needsUpdate = true; };
      list.forEach((a, i) => m.set(i, ...a));
      m.frustumCulled = false;
      return m;
    },
    rnd: (i) => { const x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); }
  };
  return k;
}

export function startScene(stage, S, first, THREE, OrbitControls) {
  const canvas = document.createElement('canvas'), pinBox = document.createElement('div'), chip = document.createElement('div');
  canvas.className = 'sec3d-canvas'; pinBox.className = 'scene-pins'; chip.className = 'scene-chip';
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.setClearColor(0x0b1118);
  stage.replaceChildren(canvas, pinBox, chip);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(32, 1.6, 0.05, 80);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x54606e, 1.9));
  const sun = new THREE.DirectionalLight(0xffffff, 2.1); cam.add(sun); sun.position.set(2.5, 4, 3); scene.add(cam);
  const k = kit(THREE, scene), made = S.build(k);
  // Each part gets its own copy of a shared color, so fading one part never fades another
  Object.values(k.parts).forEach(g => { const own = new Map(); g.traverse(o => { if (o.material) { if (!own.has(o.material)) own.set(o.material, o.material.clone()); const m = o.material = own.get(o.material); m.userData.o ??= m.opacity; m.userData.t ??= m.transparent; m.userData.w ??= m.depthWrite; } }); });
  const ctl = new OrbitControls(cam, canvas);
  Object.assign(ctl, { enableDamping: true, enablePan: false, enableZoom: true, minDistance: 1.5, maxDistance: 24 });
  canvas.style.touchAction = 'pan-y';

  let step = S.steps[first], i = first, t = 0, last = performance.now(), paused = false, raf = 0, move = null, pins = [], alpha = {}, drift = true;
  // A narrow stage needs more distance to fit the same width
  const fit = () => Math.max(1, 1.42 / cam.aspect);
  function resize() { const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); wake(); }
  const goal = (v) => { const at = new THREE.Vector3(...(v.at || [0, 0, 0])); return { at, pos: new THREE.Vector3(...v.cam).sub(at).multiplyScalar(fit()).add(at) }; };
  function go(n, cut) {
    i = n; step = S.steps[n]; t = 0; drift = true;
    const g = goal(step);
    move = { p0: cam.position.clone(), a0: ctl.target.clone(), a: { ...alpha }, ...g, k: cut || calm() ? 1 : 0 };
    pinBox.replaceChildren();
    pins = Object.entries(step.pins || {}).map(([place, label]) => { const e = document.createElement('span'); e.textContent = label; pinBox.append(e); return { e, place }; });
    wake();
  }
  const want = (name) => (step.show && !step.show.includes(name) ? (step.fade?.includes(name) ? step.fadeTo ?? 0.16 : 0) : step.fade?.includes(name) ? step.fadeTo ?? 0.16 : 1);
  function setAlpha(name, a) {
    alpha[name] = a; const g = k.parts[name]; g.visible = a > 0.01;
    g.traverse(o => { if (o.material) { const m = o.material, full = a > 0.99; m.opacity = m.userData.o * a; const tr = full ? m.userData.t : true; if (m.transparent !== tr) { m.transparent = tr; m.needsUpdate = true; } m.depthWrite = full ? m.userData.w : a > 0.6; } });
  }
  const P = new THREE.Vector3();
  function placePins() {
    const w = stage.clientWidth, h = stage.clientHeight, used = [];
    pins.forEach(({ e, place }) => {
      const at = made.pins[place]; if (!at) { e.hidden = true; return; }
      P.set(...(typeof at === 'function' ? at(t, i) : at)).project(cam);
      const pw = e.offsetWidth, ph = e.offsetHeight || 24;
      const x = Math.max(pw / 2 + 4, Math.min(w - pw / 2 - 4, (P.x * 0.5 + 0.5) * w)); let y = (-P.y * 0.5 + 0.5) * h - ph / 2 - 7;
      for (const [ux, uy, uw] of used) if (Math.abs(ux - x) < (uw + pw) / 2 && Math.abs(uy - y) < ph + 2) y = uy < y ? uy + ph + 3 : uy - ph - 3;
      y = Math.max(ph / 2 + 4, Math.min(h - ph / 2 - 4, y)); used.push([x, y, pw]);
      e.style.transform = `translate(${(x - pw / 2).toFixed(1)}px,${(y - ph / 2).toFixed(1)}px)`;
    });
  }
  function draw() { const c = made.tick?.(t, i); chip.textContent = c || ''; chip.hidden = !c; renderer.render(scene, cam); placePins(); }
  function frame(now) {
    raf = 0;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    let busy = false;
    if (move) {
      move.k = Math.min(1, move.k + dt / 0.9); const e = move.k * move.k * (3 - 2 * move.k);
      cam.position.lerpVectors(move.p0, move.pos, e); ctl.target.lerpVectors(move.a0, move.at, e);
      Object.keys(k.parts).forEach(n => { const a0 = move.a[n] ?? want(n); setAlpha(n, a0 + (want(n) - a0) * e); });
      if (move.k >= 1) move = null; busy = true;
    }
    if (S.moves && !paused) { t += dt; busy = true; }
    if (ctl.update()) busy = true;
    draw();
    if (busy) wake();
  }
  function wake() { if (!raf && onScreen) { raf = requestAnimationFrame(frame); if (performance.now() - last > 300) last = performance.now(); } }
  let onScreen = true;
  ctl.addEventListener('change', wake); ctl.addEventListener('start', () => { move = null; wake(); });
  const ro = new ResizeObserver(resize); ro.observe(stage);
  const io = new IntersectionObserver(([x]) => { onScreen = x.isIntersecting; if (onScreen) { last = performance.now(); wake(); } }); io.observe(stage);
  const g0 = goal(step); cam.position.copy(g0.pos); ctl.target.copy(g0.at);
  resize(); Object.keys(k.parts).forEach(n => setAlpha(n, want(n))); go(first, true);
  return {
    go: (n) => go(n),
    pause: (to = !paused) => { paused = to; wake(); return paused; },
    at: (n, sec) => { paused = true; go(n, true); frame(performance.now()); t = sec; draw(); }, // used for the still pictures
    stop() {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); ctl.dispose();
      scene.traverse(o => { o.geometry?.dispose(); o.material?.dispose?.(); o.dispose && o.isInstancedMesh && o.dispose(); });
      renderer.dispose(); renderer.forceContextLoss();
    }
  };
}
