// Course overview as a path of lectures. Nothing is locked: the path only suggests what comes next.
// Icons: Lucide (https://lucide.dev), ISC License.
import { HOOKS } from './hooks.js';
import { checkState, dueChecks } from './recall.js';
import { openWith } from './practice-deck.js';
import { setReadMode } from './reader.js';
import { hasCourseMap, linksHtml, mountCourseMap } from './course-map.js';

const ICONS = {
  '00': '<path d="M4 4v16h16"/> <path d="m4 20 7-7"/>',
  '01': '<path d="M12.8 19.6A2 2 0 1 0 14 16H2"/> <path d="M17.5 8a2.5 2.5 0 1 1 2 4H2"/> <path d="M9.8 4.4A2 2 0 1 1 11 8H2"/>',
  '02': '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/> <path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/>',
  '03': '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
  '04': '<path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/> <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/> <path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"/> <path d="M17.599 6.5a3 3 0 0 0 .399-1.375"/> <path d="M6.003 5.125A3 3 0 0 0 6.401 6.5"/> <path d="M3.477 10.896a4 4 0 0 1 .585-.396"/> <path d="M19.938 10.5a4 4 0 0 1 .585.396"/> <path d="M6 18a4 4 0 0 1-1.967-.516"/> <path d="M19.967 17.484A4 4 0 0 1 18 18"/>',
  '05': '<path d="M17 10c.7-.7 1.69 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .81.7 1.8 0 2.5l-7 7c-.7.7-1.69 0-2.5 0a2.5 2.5 0 0 0 0 5c.28 0 .5.22.5.5a2.5 2.5 0 1 0 5 0c0-.81-.7-1.8 0-2.5Z"/>',
  '06': '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/> <path d="M7 2v20"/> <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
  '07': '<path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"/> <path d="M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"/>',
  'L1': '<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/>',
  'L2': '<circle cx="12" cy="4.5" r="2.5"/> <path d="m10.2 6.3-3.9 3.9"/> <circle cx="4.5" cy="12" r="2.5"/> <path d="M7 12h10"/> <circle cx="19.5" cy="12" r="2.5"/> <path d="m13.8 17.7 3.9-3.9"/> <circle cx="12" cy="19.5" r="2.5"/>',
  'L3': '<path d="M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z"/>',
  'L4': '<path d="m9.5 7.5-2 2a4.95 4.95 0 1 0 7 7l2-2a4.95 4.95 0 1 0-7-7Z"/> <path d="M14 6.5v10"/> <path d="M10 7.5v10"/> <path d="m16 7 1-5 1.37.68A3 3 0 0 0 19.7 3H21v1.3c0 .46.1.92.32 1.33L22 7l-5 1"/> <path d="m8 17-1 5-1.37-.68A3 3 0 0 0 4.3 21H3v-1.3a3 3 0 0 0-.32-1.33L2 17l5-1"/>',
  'L5': '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
  'L6': '<circle cx="11.5" cy="12.5" r="3.5"/> <path d="M3 8c0-3.5 2.5-6 6.5-6 5 0 4.83 3 7.5 5s5 2 5 6c0 4.5-2.5 6.5-7 6.5-2.5 0-2.5 2.5-6 2.5s-7-2-7-5.5c0-3 1.5-3 1.5-5C3.5 10 3 9 3 8Z"/>',
  'L7': '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/> <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/> <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
  'L8': '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/> <path d="M15 18H9"/> <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/> <circle cx="17" cy="18" r="2"/> <circle cx="7" cy="18" r="2"/>',
  'L9': '<path d="m10 16 1.5 1.5"/> <path d="m14 8-1.5-1.5"/> <path d="M15 2c-1.798 1.998-2.518 3.995-2.807 5.993"/> <path d="m16.5 10.5 1 1"/> <path d="m17 6-2.891-2.891"/> <path d="M2 15c6.667-6 13.333 0 20-6"/> <path d="m20 9 .891.891"/> <path d="M3.109 14.109 4 15"/> <path d="m6.5 12.5 1 1"/> <path d="m7 18 2.891 2.891"/> <path d="M9 22c1.798-1.998 2.518-3.995 2.807-5.993"/>',
  'L10': '<path d="M4.9 16.1C1 12.2 1 5.8 4.9 1.9"/> <path d="M7.8 4.7a6.14 6.14 0 0 0-.8 7.5"/> <circle cx="12" cy="9" r="2"/> <path d="M16.2 4.8c2 2 2.26 5.11.8 7.47"/> <path d="M19.1 1.9a9.96 9.96 0 0 1 0 14.1"/> <path d="M9.5 18h5"/> <path d="m8 22 4-11 4 11"/>',
  'L11': '<path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/> <path d="m8.5 8.5 7 7"/>',
  'L12': '<path d="M9 2v17.5A2.5 2.5 0 0 1 6.5 22A2.5 2.5 0 0 1 4 19.5V2"/> <path d="M20 2v17.5a2.5 2.5 0 0 1-2.5 2.5a2.5 2.5 0 0 1-2.5-2.5V2"/> <path d="M3 2h7"/> <path d="M14 2h7"/> <path d="M9 16H4"/> <path d="M20 16h-5"/>',
  'flag': '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/> <line x1="4" x2="4" y1="22" y2="15"/>',
  'check': '<path d="M20 6 9 17l-5-5"/>'
};
const VIEW_KEY = 'med_overview_view';
const icon = (k) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[k] || ICONS.flag}</svg>`;
const getView = () => { try { const v = localStorage.getItem(VIEW_KEY); return ['list', 'map'].includes(v) ? v : 'path'; } catch { return 'path'; } };

// One arc per section, starting at the top
function ringHtml(states) {
  const n = states.length, gap = n > 1 ? 2.6 : 0, len = 100 / n - gap;
  return `<svg class="path-ring" viewBox="0 0 80 80" aria-hidden="true">${states.map((s, i) =>
    `<circle cx="40" cy="40" r="36" pathLength="100" data-state="${s}" stroke-dasharray="${len} ${100 - len}" stroke-dashoffset="${-(i * 100 / n + gap / 2)}"/>`).join('')}</svg>`;
}

export const renderPathHtml = () => `
  <div class="path-head">
    <h2 class="display">Lectures</h2>
    <div class="read-seg" role="group" aria-label="Overview layout"><button type="button" data-view="path">Path</button><button type="button" data-view="list">List</button><button type="button" data-view="map" hidden>Mind map</button></div>
  </div>
  <div class="path-wrap"><section class="path-today" aria-label="What to do today" hidden></section><ol class="path"></ol><div class="path-map" hidden></div><section class="path-card" aria-live="polite"></section></div>`;

// topics: [{ id, no, title, questions, mastered, mistakes }]. end: title and subtitle of the last stop
export function mountPath(root, { store, course, topics, checks, current, onOpen, onPractice, onExam, practiceLabel = 'Practice', end = ['Exam practice', 'Mixed questions from every lecture'] }) {
  const wrap = root.querySelector('.path-wrap');
  const list = wrap.querySelector('.path');
  const card = wrap.querySelector('.path-card');
  const grid = root.querySelector('.overview-grid');
  const hasIcons = course === 'medu1110' || course === 'medf1010'; // the icons are drawn for these two; others show the lecture number
  const mapBox = wrap.querySelector('.path-map');
  const withMap = hasCourseMap(course);
  let rows, picked, view = 'path', lightMap = null;
  root.querySelector('[data-view="map"]').hidden = !withMap;
  const build = () => {
  rows = topics.map(t => {
    const states = checks.filter(k => k.topic === t.id).map(k => checkState(store, k.id));
    const done = states.filter(s => s === 'ok').length;
    return { ...t, states, done, full: states.length > 0 && done === states.length, started: states.some(s => s !== 'new') };
  });
  const resume = rows.find(r => r.id === current && r.started && !r.full);
  const now = resume || rows.find(r => r.started && !r.full) || rows.find(r => !r.full) || null;
  picked = rows.find(r => r.id === picked?.id) || now || rows[0];

  list.innerHTML = rows.map((r, i) => `
    <li class="path-row" style="--sway:${Math.sin(i * Math.PI / 3).toFixed(3)}">
      <button type="button" class="path-node${r.full ? ' is-full' : ''}" data-node="${r.id}">
        <span class="path-disc">${ringHtml(r.states)}<span class="path-face">${r.full ? icon('check') : hasIcons ? icon(r.id) : r.no}</span></span>
        <span class="path-text">${r === now ? `<span class="path-now">${r.started ? 'Continue here' : 'Start here'}</span>` : ''}
          <span class="path-name">${hasIcons ? `${r.no}. ` : ''}${r.title}</span>
          <span class="path-sub">${r.full ? 'All sections recalled' : `${r.done} of ${r.states.length} sections recalled`}</span></span>
      </button>
    </li>`).join('') + `
    <li class="path-row" style="--sway:0"><button type="button" class="path-node is-end" data-exam>
      <span class="path-disc"><span class="path-face">${icon('flag')}</span></span>
      <span class="path-text"><span class="path-name">${end[0]}</span><span class="path-sub">${end[1]}</span></span>
    </button></li>`;
  };

  // What is worth doing next, in the order that helps memory most: recall, then mistakes, then something new
  const today = () => {
    const box = wrap.querySelector('.path-today'), steps = [];
    const due = dueChecks(store, checks).length;
    const worst = rows.filter(r => r.mistakes).sort((a, b) => b.mistakes - a.mistakes)[0];
    const fresh = rows.find(r => r.id === current && !r.full) || rows.find(r => r.started && !r.full) || rows.find(r => !r.full);
    if (due) steps.push(['due', `Recall ${Math.min(due, 10)} question${due === 1 ? '' : 's'}`, 'Due today, so it is about to fade']);
    if (worst) steps.push([`fix:${worst.id}`, `Fix ${worst.mistakes} mistake${worst.mistakes === 1 ? '' : 's'}`, worst.title]);
    if (fresh) steps.push([`read:${fresh.id}`, fresh.started ? `Continue at section ${fresh.states.findIndex(s => s !== 'ok') + 1}` : 'Start a new lecture', fresh.title]);
    box.hidden = steps.length < 2;
    box.innerHTML = `<h3>Today, in this order</h3><ol>${steps.map(([k, a, b], i) => `<li><button type="button" data-today="${k}"><b>${i + 1}</b><span><strong>${a}</strong><small>${b}</small></span></button></li>`).join('')}</ol>`;
  };

  const fill = () => {
    today();
    const r = picked;
    const next = r.states.findIndex(s => s !== 'ok');
    const hook = HOOKS[course]?.[r.id]?.[0];
    card.innerHTML = `
      <h3 class="display">${r.title}</h3>
      ${view === 'map' ? linksHtml(course, r.id, topics) : hook ? `<p class="path-hook">${hook}</p>` : ''}
      <dl>
        <div><dt>Sections recalled</dt><dd>${r.done} of ${r.states.length}</dd></div>
        ${r.questions ? `<div><dt>Questions mastered</dt><dd>${r.mastered} of ${r.questions}</dd></div>` : ''}
        ${r.mistakes ? `<div><dt>Mistakes to fix</dt><dd>${r.mistakes}</dd></div>` : ''}
      </dl>
      <div class="path-acts">
        <button type="button" class="btn btn-primary" data-go="steps">${r.full ? 'Read again' : r.started ? `Continue at section ${next + 1}` : 'Start'}</button>
        <button type="button" class="btn btn-secondary" data-go="page">Full page</button>
        <button type="button" class="btn btn-secondary" data-go="practice">${practiceLabel}</button>
      </div>`;
    list.querySelectorAll('[data-node]').forEach(b => b.setAttribute('aria-pressed', b.dataset.node === r.id));
    lightMap?.(r.id);
  };

  const draw = () => {
    if (!list.isConnected) { ro.disconnect(); return; }
    const box = list.getBoundingClientRect();
    if (!box.width) return;
    const pts = [...list.querySelectorAll('.path-disc')].map(d => { const b = d.getBoundingClientRect(); return [b.left - box.left + b.width / 2, b.top - box.top + b.height / 2]; });
    const d = pts.map(([x, y], i) => { if (!i) return `M${x} ${y}`; const [px, py] = pts[i - 1], m = (py + y) / 2; return `C${px} ${m} ${x} ${m} ${x} ${y}`; }).join('');
    list.querySelector('.path-line')?.remove();
    list.insertAdjacentHTML('afterbegin', `<li class="path-line" role="presentation"><svg width="${box.width}" height="${box.height}" aria-hidden="true"><path d="${d}"/></svg></li>`);
  };
  const ro = new ResizeObserver(draw);

  const pick = (id) => { picked = rows.find(r => r.id === id) || picked; fill(); };
  const setView = (v) => {
    if (v === 'map' && !withMap) v = 'path';
    view = v;
    wrap.hidden = v === 'list';
    grid.hidden = v !== 'list';
    list.hidden = v !== 'path';
    mapBox.hidden = v !== 'map';
    wrap.classList.toggle('is-map', v === 'map');
    if (v === 'map') lightMap ||= mountCourseMap(mapBox, { course, topics, picked: picked.id, onPick: pick });
    fill();
    root.querySelectorAll('[data-view]').forEach(b => b.setAttribute('aria-pressed', b.dataset.view === v));
  };
  root.querySelector('.path-head').addEventListener('click', (e) => {
    const v = e.target.closest('[data-view]')?.dataset.view;
    if (!v) return;
    try { localStorage.setItem(VIEW_KEY, v); } catch { /* ignore */ }
    setView(v);
  });
  wrap.addEventListener('click', (e) => {
    const node = e.target.closest('[data-node]');
    if (node) return pick(node.dataset.node);
    const near = e.target.closest('.path-card [data-map]');
    if (near) return pick(near.dataset.map);
    if (e.target.closest('[data-exam]')) return onExam();
    const job = e.target.closest('[data-today]')?.dataset.today;
    if (job) {
      const [what, id] = job.split(':');
      if (what === 'due') { const b = document.querySelector('#recall-due [data-review]'); b?.scrollIntoView({ block: 'center' }); return b?.click(); }
      if (what === 'fix') { openWith('mistakes'); return onPractice(id); }
      pick(id);
      return card.querySelector('[data-go="steps"]').click();
    }
    const go = e.target.closest('[data-go]')?.dataset.go;
    if (!go) return;
    if (go === 'practice') return onPractice(picked.id);
    setReadMode(go);
    const next = picked.states.findIndex(s => s !== 'ok');
    onOpen(picked.id, go === 'steps' && picked.started && next >= 0 ? `note-${next + 1}` : null);
  });
  build();
  setView(getView());
  ro.observe(list);
  // Call after a review on the same page
  return () => { build(); fill(); draw(); };
}
