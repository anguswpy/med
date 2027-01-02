// Slide viewer: pan, pinch and zoom over one micrograph, with a small map, outlines and an arrow.
// The sharp file loads only after zooming in. All positions are percent of the picture.
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

export const shapes = (t) => (t.o || []).map(([x, y, rx, ry]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"/>`).join('') + (t.p || []).map(p => `<polygon points="${p.map(q => q.join(',')).join(' ')}"/>`).join('');
// The box around one example of a part: the first oval, or the first polygon
export const boxOf = (t) => {
  if (t.o?.length) { const [x, y, a, b] = t.o[0]; return [x - a, y - b, x + a, y + b]; }
  const xs = t.p[0].map(q => q[0]), ys = t.p[0].map(q => q[1]);
  return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
};

export function createScope(host) {
  const el = document.createElement('div');
  el.className = 'scope';
  el.innerHTML = `
    <div class="scope-view" tabindex="0" role="group" aria-label="Slide. Use plus and minus to zoom and the arrow keys to move.">
      <div class="scope-pan"><img class="scope-base" alt="Micrograph" loading="lazy" decoding="async" draggable="false"><img class="scope-hi" alt="" draggable="false" hidden><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"></svg></div>
      <svg class="scope-arrow" viewBox="0 0 60 60" aria-hidden="true" hidden><path d="M3 3 L26 9 L19.5 15.5 L56 52 L52 56 L15.5 19.5 L9 26 Z"/></svg>
    </div>
    <div class="scope-map" hidden aria-hidden="true"><img alt="" loading="lazy" draggable="false"><i></i></div>
    <div class="scope-bar"><button type="button" data-z="out" aria-label="Zoom out">−</button><output>1×</output><button type="button" data-z="in" aria-label="Zoom in">+</button><button type="button" data-z="fit">Whole slide</button></div>`;
  host.append(el);
  const $ = (s) => el.querySelector(s);
  const view = $('.scope-view'), pan = $('.scope-pan'), base = $('.scope-base'), hi = $('.scope-hi'), svg = pan.querySelector('svg'), arrow = $('.scope-arrow'), map = $('.scope-map');
  const self = { el, onTap: null };
  let s = null, k = 1, tx = 0, ty = 0, W = 0, H = 0, bw = 0, bh = 0, raf = 0, tip = null, box = null;
  const maxK = () => clamp((s?.w || 2600) * 1.5 / (bw || 1), 2.5, 8);

  function place() {
    const cw = bw * k, ch = bh * k;
    tx = cw <= W + 1 ? (W - cw) / 2 : clamp(tx, W - cw, 0);
    ty = ch <= H + 1 ? (H - ch) / 2 : clamp(ty, H - ch, 0);
    pan.style.transform = `translate(${tx}px,${ty}px) scale(${k})`;
    el.style.setProperty('--k', k);
    const zoomed = k > 1.03;
    el.toggleAttribute('data-zoomed', zoomed);
    map.hidden = !zoomed;
    if (zoomed) {
      const i = map.lastElementChild.style;
      i.left = `${clamp(-tx / cw, 0, 1) * 100}%`; i.top = `${clamp(-ty / ch, 0, 1) * 100}%`;
      i.width = `${Math.min(1, W / cw) * 100}%`; i.height = `${Math.min(1, H / ch) * 100}%`;
    }
    $('output').textContent = `${k < 9.95 ? k.toFixed(1).replace('.0', '') : Math.round(k)}×`;
    $('[data-z="out"]').disabled = $('[data-z="fit"]').disabled = !zoomed;
    $('[data-z="in"]').disabled = k >= maxK() - 0.01;
    if (tip) arrow.style.transform = `translate(${tx + tip[0] / 100 * cw}px,${ty + tip[1] / 100 * ch}px) rotate(${tip[2] || 0}deg)`;
    if (s && !hi.src && k * bw * devicePixelRatio > 1500) { hi.src = s.hi; hi.decode().then(() => { hi.hidden = false; }).catch(() => {}); }
  }
  function fit() {
    if (!s || !view.clientWidth) return;
    const cx = bw ? (W / 2 - tx) / (bw * k) : 0.5, cy = bh ? (H / 2 - ty) / (bh * k) : 0.5;
    W = view.clientWidth; H = Math.min(W / s.ratio, Math.max(300, innerHeight * 0.68));
    view.style.height = `${H}px`;
    bw = Math.min(W, H * s.ratio); bh = bw / s.ratio;
    pan.style.width = `${bw}px`; pan.style.height = `${bh}px`;
    if (box) { [k, tx, ty] = aim(box); } else { tx = W / 2 - cx * bw * k; ty = H / 2 - cy * bh * k; }
    place();
  }
  function glide(nk, nx, ny) {
    cancelAnimationFrame(raf);
    if (still()) { [k, tx, ty] = [nk, nx, ny]; return place(); }
    // Move the centre in a straight line and zoom evenly, so the eye can follow
    const c0 = [(W / 2 - tx) / k, (H / 2 - ty) / k], c1 = [(W / 2 - nx) / nk, (H / 2 - ny) / nk], k0 = k, t0 = performance.now(), ms = 650;
    const go = (now) => {
      const t = clamp((now - t0) / ms, 0, 1), e = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
      k = k0 * (nk / k0) ** e;
      const w = Math.abs(nk - k0) < 0.01 ? e : (k - k0) / (nk - k0) * (nk / k); // keeps the target from swinging away
      tx = W / 2 - (c0[0] + (c1[0] - c0[0]) * w) * k; ty = H / 2 - (c0[1] + (c1[1] - c0[1]) * w) * k;
      place();
      if (t < 1) raf = requestAnimationFrame(go);
    };
    raf = requestAnimationFrame(go);
  }
  const aim = ([x0, y0, x1, y1]) => {
    const w = (x1 - x0) / 100 * bw, h = (y1 - y0) / 100 * bh;
    const nk = clamp(Math.min(W * 0.55 / w, H * 0.55 / h, 3.6), 1, maxK());
    return [nk, W / 2 - (x0 + x1) / 200 * bw * nk, H / 2 - (y0 + y1) / 200 * bh * nk];
  };
  const zoomAt = (nk, px = W / 2, py = H / 2, smooth) => {
    nk = clamp(nk, 1, maxK()); box = null;
    const nx = px - (px - tx) * nk / k, ny = py - (py - ty) * nk / k;
    if (smooth) return glide(nk, nx, ny);
    cancelAnimationFrame(raf); k = nk; tx = nx; ty = ny; place();
  };

  self.set = (slide) => {
    s = slide; k = 1; tx = ty = 0; box = null; tip = null; arrow.toggleAttribute('hidden', true); svg.innerHTML = '';
    cancelAnimationFrame(raf);
    hi.hidden = true; hi.removeAttribute('src');
    base.src = s.img; map.firstElementChild.src = s.img; map.style.aspectRatio = s.ratio;
    fit();
  };
  self.mark = (html) => { svg.innerHTML = html; };
  self.to = (b) => { if (!b) { box = null; return glide(1, 0, 0); } const a = aim(b); glide(...a); box = b; };
  self.point = (p) => { tip = p; arrow.toggleAttribute('hidden', !p); place(); };
  self.live = (on) => el.toggleAttribute('data-live', on);

  const local = (e) => { const r = view.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  const down = new Map();
  let moved = 0, pinch = null;
  view.addEventListener('pointerdown', e => {
    if (e.button) return;
    cancelAnimationFrame(raf);
    if (!down.size) moved = 0;
    down.set(e.pointerId, local(e));
    view.setPointerCapture(e.pointerId);
    if (down.size === 2) { const [a, b] = [...down.values()]; pinch = { d: Math.hypot(a[0] - b[0], a[1] - b[1]), k }; moved = 99; }
  });
  view.addEventListener('pointermove', e => {
    if (!down.has(e.pointerId)) return;
    const was = down.get(e.pointerId), now = local(e);
    down.set(e.pointerId, now);
    if (down.size === 2) {
      const [a, b] = [...down.values()];
      return zoomAt(pinch.k * Math.hypot(a[0] - b[0], a[1] - b[1]) / pinch.d, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
    }
    moved += Math.hypot(now[0] - was[0], now[1] - was[1]);
    if (k > 1.03 && moved > 6) { box = null; tx += now[0] - was[0]; ty += now[1] - was[1]; place(); el.toggleAttribute('data-drag', true); }
  });
  const up = (e) => {
    if (!down.delete(e.pointerId)) return;
    el.removeAttribute('data-drag');
    if (down.size || e.type === 'pointercancel' || moved > 8) return;
    const [x, y] = local(e), px = (x - tx) / (bw * k) * 100, py = (y - ty) / (bh * k) * 100;
    if (px < 0 || py < 0 || px > 100 || py > 100) return;
    self.onTap?.(px, py, 1100 / (bw * k), 1100 / (bh * k)); // last two: a fingertip of slack
  };
  view.addEventListener('pointerup', up);
  view.addEventListener('pointercancel', up);
  view.addEventListener('dblclick', e => { if (!el.hasAttribute('data-live')) zoomAt(k > 2.4 ? 1 : k * 2, ...local(e), true); });
  view.addEventListener('wheel', e => {
    if (e.ctrlKey || e.metaKey) { e.preventDefault(); return zoomAt(k * Math.exp(-clamp(e.deltaY, -60, 60) * 0.011), ...local(e)); }
    if (k <= 1.03) return; // let the page scroll
    const x0 = tx, y0 = ty;
    box = null; tx -= e.deltaX; ty -= e.deltaY; place();
    if (tx !== x0 || ty !== y0) e.preventDefault();
  }, { passive: false });
  view.addEventListener('keydown', e => {
    const step = { ArrowLeft: [60, 0], ArrowRight: [-60, 0], ArrowUp: [0, 60], ArrowDown: [0, -60] }[e.key];
    if (e.key === '+' || e.key === '=') zoomAt(k * 1.6, W / 2, H / 2, true);
    else if (e.key === '-') zoomAt(k / 1.6, W / 2, H / 2, true);
    else if (e.key === '0') self.to(null);
    else if (step && k > 1.03) { box = null; tx += step[0]; ty += step[1]; place(); }
    else return;
    e.preventDefault(); e.stopPropagation();
  });
  $('.scope-bar').addEventListener('click', e => {
    const z = e.target.closest('button')?.dataset.z;
    if (z === 'fit') self.to(null);
    else if (z) { const at = tip && k < 1.1 ? [tx + tip[0] / 100 * bw * k, ty + tip[1] / 100 * bh * k] : [W / 2, H / 2]; zoomAt(z === 'in' ? k * 1.7 : k / 1.7, ...at, true); }
  });
  const jump = (e) => { const r = map.getBoundingClientRect(); box = null; cancelAnimationFrame(raf); tx = W / 2 - (e.clientX - r.left) / r.width * bw * k; ty = H / 2 - (e.clientY - r.top) / r.height * bh * k; place(); };
  map.addEventListener('pointerdown', e => { map.setPointerCapture(e.pointerId); jump(e); });
  map.addEventListener('pointermove', e => { if (map.hasPointerCapture(e.pointerId)) jump(e); });
  new ResizeObserver(() => { if (view.clientWidth !== W) fit(); }).observe(view);
  return self;
}
