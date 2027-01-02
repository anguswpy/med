// "Find it on the slide": name the tissue, then tap the structure on a real micrograph.
import { FIND, FIND_SETS } from '../data/find-slides.js';

const rich = (s) => s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
const inPoly = (x, y, p) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > y) !== (p[j][1] > y) && x < ((p[j][0] - p[i][0]) * (y - p[i][1])) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; };
// Small targets get a fingertip of slack (sx, sy = percent of the picture)
const hitOval = ([a, b, rx, ry], x, y, sx, sy) => ((x - a) / Math.max(rx, sx)) ** 2 + ((y - b) / Math.max(ry, sy)) ** 2 <= 1;
const hit = (slide, t, x, y, sx = 0, sy = 0) => {
  if (t.not && slide.ask.find(a => a.key === t.not).o.some(o => hitOval(o, x, y, 0, 0))) return false;
  return Boolean(t.o?.some(o => hitOval(o, x, y, sx, sy)) || t.p?.some(p => inPoly(x, y, p)));
};
const shapes = (t) => (t.o || []).map(([x, y, rx, ry]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"/>`).join('') + (t.p || []).map(p => `<polygon points="${p.map(q => q.join(',')).join(' ')}"/>`).join('');

export function mountFind(host, ids) {
  let at = 0, step = -1, picked = null, state = '', note = '', marks = '', zoom = false; // step -1 = name it
  const el = document.createElement('div');
  el.className = 'find';
  host.replaceChildren(el);
  const S = () => FIND[ids[at]];
  const begin = (i) => { at = i; step = -1; picked = null; state = note = marks = ''; draw(true); };

  function draw(fresh) {
    const s = S(), t = s.ask[step], last = step === s.ask.length - 1, done = step === -1 ? picked !== null : state === 'ok' || state === 'shown';
    if (fresh) {
      el.innerHTML = `
        ${ids.length > 1 ? `<div class="find-tabs" role="group" aria-label="Slides">${ids.map((id, i) => `<button type="button" data-slide="${i}" aria-pressed="${i === at}">Slide ${i + 1}</button>`).join('')}</div>` : ''}
        <div class="find-view"><div class="find-pic"><img src="${s.img}" width="1280" height="722" alt="Micrograph to study" decoding="async" loading="lazy" draggable="false"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"></svg></div></div>
        <div class="find-panel" aria-live="polite"></div>
        <p class="find-credit">Photo: Berkshire Community College, CC0, <a href="${s.link}" target="_blank" rel="noopener">Wikimedia Commons</a>. Extra practice, not from the lecture slides.</p>`;
      el.querySelector('.find-view').classList.toggle('is-zoomed', zoom);
      el.querySelector('.find-tabs [aria-pressed="true"]')?.scrollIntoView?.({ block: 'nearest', inline: 'center' });
    }
    el.querySelector('.find-pic').classList.toggle('is-live', step >= 0 && !done);
    el.querySelector('svg').innerHTML = marks;
    el.querySelector('.find-panel').innerHTML = `
      <p class="find-q"><span>${step < 0 ? 'Name it' : `Find ${step + 1} of ${s.ask.length}`}</span>${step < 0 ? 'What tissue is this?' : rich(t.q)}</p>
      ${step < 0 ? `<div class="find-opts">${s.opts.map(o => `<button type="button" data-opt="${o}" ${picked !== null ? 'disabled' : ''} class="${picked === null ? '' : o === s.name ? 'is-right' : o === picked ? 'is-wrong' : ''}">${o}</button>`).join('')}</div>` : ''}
      ${step < 0 && picked !== null ? `<p class="find-note ${picked === s.name ? 'is-ok' : 'is-no'}"><strong>${picked === s.name ? 'Yes.' : `It is ${s.name.toLowerCase().replace('h&e', 'H&amp;E')}.`}</strong> ${s.why}</p>` : ''}
      ${note ? `<p class="find-note ${state === 'no' ? 'is-no' : 'is-ok'}">${note}</p>` : ''}
      <div class="find-nav">
        ${step >= 0 && !done ? '<button type="button" data-show>Show me</button>' : ''}
        ${done ? `<button type="button" class="is-main" data-next>${last ? (at < ids.length - 1 ? 'Next slide' : 'Start again') : step < 0 ? 'Now find the parts' : 'Next'}</button>` : ''}
        <button type="button" data-zoom aria-pressed="${zoom}">${zoom ? 'Zoom out' : 'Zoom in'}</button>
      </div>`;
  }

  el.addEventListener('click', e => {
    const s = S(), b = e.target.closest('button');
    if (b?.dataset.slide) return begin(Number(b.dataset.slide));
    if (b?.dataset.opt) { picked = b.dataset.opt; return draw(); }
    if (b && 'zoom' in b.dataset) { zoom = !zoom; const v = el.querySelector('.find-view'); v.classList.toggle('is-zoomed', zoom); if (zoom) { v.scrollLeft = (v.scrollWidth - v.clientWidth) / 2; v.scrollTop = (v.scrollHeight - v.clientHeight) / 2; } return draw(); }
    if (b && 'show' in b.dataset) { const t = s.ask[step]; state = 'shown'; marks = shapes(t); note = `<strong>Outlined now.</strong> ${t.yes}`; return draw(); }
    if (b && 'next' in b.dataset) {
      if (step === s.ask.length - 1) return begin((at + 1) % ids.length);
      step++; state = note = marks = ''; return draw();
    }
    const pic = e.target.closest('.find-pic.is-live');
    if (!pic) return;
    const r = pic.getBoundingClientRect(), x = ((e.clientX - r.left) / r.width) * 100, y = ((e.clientY - r.top) / r.height) * 100, t = s.ask[step];
    const sx = 1100 / r.width, sy = 1100 / r.height, tap = `<ellipse class="find-tap" cx="${x}" cy="${y}" rx="${900 / r.width}" ry="${900 / r.height}"/>`;
    if (hit(s, t, x, y, sx, sy)) { state = 'ok'; marks = shapes(t) + tap; note = `<strong>Yes.</strong> ${t.yes}`; }
    else {
      state = 'no'; marks = tap;
      note = `<strong>Not there.</strong> ${t.hint}`;
    }
    draw();
  });
  draw(true);
}

export function mountFindSets(root) {
  root.querySelectorAll('[data-model^="find_"]').forEach(h => mountFind(h, FIND_SETS[h.dataset.model]));
}
