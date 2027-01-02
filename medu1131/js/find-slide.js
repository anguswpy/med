// A slide on the microscope with two ways to use it. Look: every part outlined and explained.
// Test me: name the tissue, then find each part with nothing outlined.
import { FIND, FIND_SETS } from '../data/find-slides.js';
import { createScope, shapes, boxOf } from './microscope.js';

const rich = (s) => s.replace(/&(?!amp;)/g, '&amp;').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
const inPoly = (x, y, p) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > y) !== (p[j][1] > y) && x < ((p[j][0] - p[i][0]) * (y - p[i][1])) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; };
// Small targets get a fingertip of slack (sx, sy = percent of the picture)
const hitOval = ([a, b, rx, ry], x, y, sx, sy) => ((x - a) / Math.max(rx, sx)) ** 2 + ((y - b) / Math.max(ry, sy)) ** 2 <= 1;
const hit = (slide, t, x, y, sx = 0, sy = 0) => {
  if (t.not && slide.ask.find(a => a.key === t.not).o.some(o => hitOval(o, x, y, 0, 0))) return false;
  return Boolean(t.o?.some(o => hitOval(o, x, y, sx, sy)) || t.p?.some(p => inPoly(x, y, p)));
};
const area = (t) => { const b = boxOf(t); return (b[2] - b[0]) * (b[3] - b[1]); };

export const creditHtml = (s) => `Photo: ${s.by}, ${s.license}, <a href="${s.link}" target="_blank" rel="noopener">Wikimedia Commons</a>. Extra practice, not from the lecture slides.`;

// opts.tabs = false hides the slide tabs. opts.onDone(id) runs after a full self-test. opts.next(id) gives the id after this one.
export function mountFind(host, ids, opts = {}) {
  let at = 0, mode = 'look', part = -1, step = -1, picked = null, state = '', note = '', firstTry = 0, missed = false;
  const el = document.createElement('div');
  el.className = 'find';
  el.innerHTML = `
    ${ids.length > 1 && opts.tabs !== false ? `<div class="find-tabs" role="group" aria-label="Slides">${ids.map((id, i) => `<button type="button" data-slide="${i}">${FIND[id].title}</button>`).join('')}</div>` : ''}
    <div class="find-main"><div class="find-stage"></div><div class="find-side">
      <div class="find-mode" role="group" aria-label="How to use this slide"><button type="button" data-mode="look">Look</button><button type="button" data-mode="test">Test me</button></div>
      <div class="find-panel" aria-live="polite"></div>
    </div></div>
    <p class="find-credit"></p>`;
  host.replaceChildren(el);
  const panel = el.querySelector('.find-panel'), scope = createScope(el.querySelector('.find-stage'));
  const S = () => FIND[ids[at]];

  function open(i, m = 'look') {
    at = i; mode = m; part = step = -1; picked = null; state = note = ''; firstTry = 0; missed = false;
    scope.set(S());
    el.querySelector('.find-credit').innerHTML = creditHtml(S());
    el.querySelectorAll('[data-slide]').forEach((b, j) => b.setAttribute('aria-pressed', j === at));
    draw();
  }

  function look(i) {
    const t = S().ask[i];
    part = i;
    scope.mark(t ? shapes(t) : '');
    scope.to(t ? t.zoom || boxOf(t) : null);
    draw();
  }

  function draw() {
    const s = S();
    el.querySelectorAll('[data-mode]').forEach(b => b.setAttribute('aria-pressed', b.dataset.mode === mode));
    if (mode === 'look') {
      const t = s.ask[part], last = part === s.ask.length - 1;
      scope.live(false);
      panel.innerHTML = `
        <h3>${rich(s.title.toLowerCase().includes(s.name.toLowerCase()) || ['disc', 'skeletalx'].includes(s.id) ? s.title : `${s.title}: ${s.name.toLowerCase()}`)}</h3>
        <p class="find-why">${rich(s.why)}</p>
        <div class="find-parts" role="group" aria-label="Parts">${s.ask.map((a, i) => `<button type="button" data-part="${i}" aria-pressed="${i === part}">${a.n}</button>`).join('')}</div>
        ${t ? `<p class="find-note">${rich(t.yes)}</p>` : ''}
        <div class="find-nav"><button type="button" class="is-main" data-go>${last ? 'Now test me' : part < 0 ? 'Show the parts' : 'Next part'}</button></div>`;
      return;
    }
    const t = s.ask[step], last = step === s.ask.length - 1, done = step < 0 ? picked !== null : state === 'ok' || state === 'shown', end = step >= s.ask.length;
    scope.live(step >= 0 && !done && !end);
    if (end) {
      const all = s.ask.length + 1, more = opts.next ? opts.next(ids[at]) : at < ids.length - 1;
      panel.innerHTML = `<h3>${firstTry} of ${all} on the first try</h3>
        <p class="find-why">${firstTry === all ? 'You can read this slide.' : 'Look over the parts once more, then try again.'}</p>
        <div class="find-nav">${more ? '<button type="button" class="is-main" data-more>Next slide</button>' : ''}<button type="button" data-mode="look">Look again</button><button type="button" data-mode="test">Retry</button></div>`;
      return;
    }
    panel.innerHTML = `
      <p class="find-q"><span>${step < 0 ? `Question 1 of ${s.ask.length + 1}` : `Question ${step + 2} of ${s.ask.length + 1}`}</span>${step < 0 ? 'What is this?' : rich(t.q)}</p>
      ${step < 0 ? `<div class="find-opts">${s.opts.map(o => `<button type="button" data-opt="${o}" ${picked !== null ? 'disabled' : ''} class="${picked === null ? '' : o === s.name ? 'is-right' : o === picked ? 'is-wrong' : ''}">${rich(o)}</button>`).join('')}</div>` : ''}
      ${step < 0 && picked !== null ? `<p class="find-note ${picked === s.name ? 'is-ok' : 'is-no'}"><strong>${picked === s.name ? 'Yes.' : 'Not this one.'}</strong> ${rich(s.why)}</p>` : ''}
      ${note ? `<p class="find-note ${state === 'no' ? 'is-no' : 'is-ok'}">${note}</p>` : ''}
      <div class="find-nav">${done ? `<button type="button" class="is-main" data-step>${last ? 'Finish' : 'Next'}</button>` : step >= 0 ? '<button type="button" data-show>Show me</button>' : ''}</div>`;
  }

  scope.onTap = (x, y, sx, sy) => {
    const s = S();
    if (mode === 'look') {
      // The smallest part under the finger wins, so a cell beats the tissue around it
      const found = s.ask.map((t, i) => [t, i]).filter(([t]) => hit(s, t, x, y, sx * 0.5, sy * 0.5)).sort((a, b) => area(a[0]) - area(b[0]))[0];
      if (!found) return;
      part = found[1]; scope.mark(shapes(found[0])); return draw();
    }
    const t = s.ask[step];
    if (!t || state === 'ok' || state === 'shown') return;
    const tap = `<ellipse class="find-tap" cx="${x}" cy="${y}" rx="${sx * 0.7}" ry="${sy * 0.7}"/>`;
    if (hit(s, t, x, y, sx, sy)) { state = 'ok'; if (!missed) firstTry++; scope.mark(shapes(t) + tap); note = `<strong>Yes.</strong> ${rich(t.yes)}`; }
    else { state = 'no'; missed = true; scope.mark(tap); note = `<strong>${(t.o?.length || 0) > 4 ? 'Not one of the marked ones.' : 'Not there.'}</strong> ${rich(t.hint)}`; }
    draw();
  };

  el.addEventListener('click', e => {
    const b = e.target.closest('button'), d = b?.dataset, s = S();
    if (!b || !panel.contains(b) && !('mode' in d) && !('slide' in d)) return;
    if ('slide' in d) return open(Number(d.slide), mode);
    if ('mode' in d) return open(at, d.mode);
    if ('part' in d) return look(Number(d.part) === part ? -1 : Number(d.part));
    if ('go' in d) { if (part === s.ask.length - 1) return open(at, 'test'); look(part + 1); }
    if ('opt' in d) { picked = d.opt; if (picked === s.name) firstTry++; draw(); }
    if ('show' in d) { const t = s.ask[step]; state = 'shown'; note = `<strong>Outlined now.</strong> ${rich(t.yes)}`; scope.mark(shapes(t)); scope.to(t.zoom || boxOf(t)); draw(); }
    if ('step' in d) {
      step++; state = note = ''; missed = false; scope.mark(''); scope.to(null);
      if (step >= s.ask.length) opts.onDone?.(ids[at]);
      draw();
    }
    if ('more' in d) { const id = opts.next ? opts.next(ids[at]) : ids[at + 1]; open(ids.indexOf(id)); opts.onOpen?.(id); }
    // The pressed button is gone after a redraw, so keep the keyboard in the panel
    if (!document.contains(b)) (('part' in d) ? panel.querySelector(`[data-part="${d.part}"]`) : panel.querySelector('.is-main, [data-show], [data-opt]:not(:disabled)'))?.focus({ preventScroll: true });
  });
  open(0);
  return { open: (id, m) => open(ids.indexOf(id), m) };
}

export function mountFindSets(root) {
  root.querySelectorAll('[data-model^="find_"]').forEach(h => mountFind(h, FIND_SETS[h.dataset.model]));
}
