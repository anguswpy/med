// Drawing kit for the small models inside lectures (used by medf1012/js/models.js and medu1131/js/models.js).
// A model is { no, title, task, presets, choices, sliders, start, h, play, draw(state) -> { svg, read } }.
// play = [slider id, seconds for the full range, button label]: for models where that slider is time.
import { frame, seg, range, press } from './explorables.js';

export { facts } from './explorables.js';
export const W = 360, H = 280;
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const n0 = (v) => Math.round(v).toString().replace('-', '−');
export const n1 = (v) => (Math.round(v * 10) / 10).toFixed(1).replace('-', '−');
export const txt = (x, y, s, cls = '', anchor = 'start') => `<text x="${x}" y="${y}" class="${cls}" text-anchor="${anchor}">${s}</text>`;
export const line = (d, color = 'var(--accent)', w = 3, dash = '') => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${dash ? `stroke-dasharray="${dash}"` : ''}/>`;
export const box = (x, y, w, h, color, on = true) => `<rect x="${x}" y="${y}" width="${Math.max(0, w)}" height="${Math.max(0, h)}" rx="5" fill="color-mix(in srgb, ${color} ${on ? 26 : 6}%, var(--bg-sheet))" stroke="${color}" stroke-width="${on ? 2 : 1}"/>`;
export const arrow = (x1, y1, x2, y2, color, w = 3) => {
  const a = Math.atan2(y2 - y1, x2 - x1), h = 5 + w;
  const p = (t) => `${(x2 - h * Math.cos(a + t)).toFixed(1)} ${(y2 - h * Math.sin(a + t)).toFixed(1)}`;
  return `<path d="M${x1} ${y1}L${x2} ${y2}M${p(0.5)}L${x2} ${y2}L${p(-0.5)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
};

// A plotting area. b = [left, top, right, bottom] in drawing units.
export function plot(x0, x1, y0, y1, b = [44, 16, 350, 240]) {
  const X = (v) => b[0] + ((v - x0) / (x1 - x0)) * (b[2] - b[0]);
  const Y = (v) => b[3] - ((v - y0) / (y1 - y0)) * (b[3] - b[1]);
  const pts = (a) => a.map(([x, y], i) => `${i ? 'L' : 'M'}${X(x).toFixed(1)} ${Y(clamp(y, y0, y1)).toFixed(1)}`).join('');
  const fn = (f, n = 90) => pts(Array.from({ length: n + 1 }, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return [x, f(x)]; }));
  const axes = (xt, yt, xl, yl) => `
    <path class="xp-axis" d="M${b[0]} ${b[1]}V${b[3]}H${b[2]}"/>
    ${yt.map(v => `<path class="xp-guide" d="M${b[0]} ${Y(v)}H${b[2]}" opacity=".5"/>${txt(b[0] - 6, Y(v) + 4, n0(v), 'xp-small xp-dim', 'end')}`).join('')}
    ${xt.map(v => txt(X(v), b[3] + 16, String(v), 'xp-small xp-dim', 'middle')).join('')}
    ${xl ? txt((b[0] + b[2]) / 2, b[3] + 34, xl, 'xp-small', 'middle') : ''}${yl ? txt(b[0] + 6, b[1] + 2, yl, 'xp-small') : ''}`;
  return { X, Y, pts, fn, axes, b };
}
// Smooth curve through [x, y] points
export function curve(points) {
  return (x) => {
    let i = points.findIndex(p => p[0] >= x);
    if (i <= 0) return points[i === 0 ? 0 : points.length - 1][1];
    const [a, b] = [points[i - 1], points[i]], t = (x - a[0]) / (b[0] - a[0]), s = t * t * (3 - 2 * t);
    return a[1] + (b[1] - a[1]) * s;
  };
}

export function build(el, M) {
  const choices = M.choices || [], sliders = M.sliders || [];
  const f = frame(el, {
    title: M.title, view: `0 0 ${W} ${M.h || H}`, art: '<g data-art></g>',
    controls: [
      M.play ? `<button type="button" class="xp-play" data-play>${M.play[2] || 'Play'}</button>` : '',
      M.presets ? seg('preset', M.presetLabel || 'Start from', M.presets.map(([t], i) => [String(i), t])) : '',
      ...choices.map(([id, label, opts]) => seg(id, label, opts)),
      ...sliders.map(([id, label, a, b]) => range(id, label, a, b, M.start[id])),
      M.task ? `<p class="xp-note xp-task"><strong>Try this:</strong> ${M.task}</p>` : ''
    ].join('')
  });
  const s = { ...M.start }, art = f.q('[data-art]');
  const sync = () => {
    sliders.forEach(([id, , , , step, fmt]) => { const i = f.q(`[data-in="${id}"]`); i.step = step; i.value = s[id]; f.q(`[data-out="${id}"]`).textContent = fmt(s[id]); });
    choices.forEach(([id]) => press(f, id, String(s[id])));
    if (M.presets) press(f, 'preset', String(M.presets.findIndex(([, v]) => Object.keys(v).every(k => v[k] === s[k]))));
    const r = M.draw(s);
    art.innerHTML = r.svg; f.read.innerHTML = r.read;
  };
  let raf = 0;
  const stop = () => { if (!raf) return; cancelAnimationFrame(raf); raf = 0; f.read.setAttribute('aria-live', 'polite'); f.q('[data-play]').textContent = M.play[2] || 'Play'; };
  if (M.play) {
    const [id, secs] = M.play, [, , lo, hi, st] = sliders.find(x => x[0] === id);
    const run = () => {
      if (raf) return stop();
      let v = s[id] >= hi ? lo : s[id], last = performance.now();
      f.read.setAttribute('aria-live', 'off'); f.q('[data-play]').textContent = 'Pause';
      const tick = (t) => {
        if (!el.isConnected) return stop();
        v = Math.min(hi, v + ((t - last) / 1000) * ((hi - lo) / secs)); last = t;
        const snap = Number((Math.round(v / st) * st).toFixed(3));
        if (snap !== s[id]) { s[id] = snap; sync(); }
        if (v >= hi) return stop();
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    f.q('[data-play]').addEventListener('click', run);
    new IntersectionObserver(([x]) => { if (!x.isIntersecting) stop(); }).observe(el);
  }
  sliders.forEach(([id]) => f.q(`[data-in="${id}"]`).addEventListener('input', (e) => { stop(); s[id] = Number(e.target.value); sync(); }));
  choices.forEach(([id]) => f.all(`[data-${id}]`).forEach(b => b.addEventListener('click', () => { s[id] = b.dataset[id]; sync(); })));
  f.all('[data-preset]').forEach(b => b.addEventListener('click', () => { Object.assign(s, M.presets[Number(b.dataset.preset)][1]); sync(); }));
  sync();
}

export function mountModelsFrom(models, root) { root.querySelectorAll('[data-model]').forEach(el => models[el.dataset.model] && build(el, models[el.dataset.model])); }
