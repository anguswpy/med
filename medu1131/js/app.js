// MEDU1131 Course Router & Overview
import { mountTerms } from '../../shared/js/terms.js';
import { COURSES, resolveCourseHref } from '../../shared/js/registry.js';
import { CourseStore } from '../../shared/js/fsrs.js';
import { mountShell } from '../../shared/js/shell.js';
import { UNITS } from '../data/units-index.js';
import { MCQS } from '../data/mcqs.js';
import { SAQS } from '../data/saqs.js';
import { CHECKS, renderStudyView, cleanupStudyView } from './study-view.js';
import { mountRecallDue, recalledCount, renderRecallDueHtml } from '../../shared/js/recall.js';
import { mountPath, renderPathHtml } from '../../shared/js/path.js';
import { renderPracticeView, cleanupPracticeView } from './practice-view.js';
import { renderHistoLab, cleanupHistoLab, STATION_IDS } from './histo-lab.js';

const ALL_IDS = [...MCQS.map(m => m.id), ...SAQS.map(s => s.id)];
const courseMeta = COURSES.find(c => c.id === 'medu1131');
const store = new CourseStore(courseMeta.storageKey, courseMeta.legacyKey);
const main = document.getElementById('course-root');

let currentTab = 'overview';
let currentUnit = store.state.lastTopic || '01';

const shell = mountShell({
  courseId: 'medu1131',
  activeTab: currentTab,
  store,
  tabs: [
    { id: 'overview', label: 'Overview' },
    { id: 'study', label: 'Lecture' },
    { id: 'practice', label: 'Practice' },
    { id: 'lab', label: 'Histology Lab' }
  ],
  onTabChange: (tab) => switchTab(tab)
});

function syncHash(hash, replace = false) {
  const next = hash ? `#${hash}` : '';
  if (location.hash === next) return;
  try { history[replace ? 'replaceState' : 'pushState'](null, '', next || location.pathname + location.search); }
  catch { if (next) location.hash = next; }
}

function renderOverview() {
  const due = store.getDueIds(ALL_IDS);
  const mistakes = store.getMistakeIds().filter(id => ALL_IDS.includes(id));
  const mastered = ALL_IDS.filter(id => store.state.cards[id]?.s >= 3).length;

  const cardsHtml = UNITS.map(u => {
    const uItems = [...MCQS.filter(m => m.unit === u.id), ...SAQS.filter(s => s.unit === u.id)];
    const uMastered = uItems.filter(i => store.state.cards[i.id]?.s >= 3).length;
    const uMistakes = uItems.filter(i => store.state.mistakes[i.id]).length;
    const mine = CHECKS.filter(k => k.topic === u.id);
    const pct = uItems.length ? Math.round((uMastered / uItems.length) * 100) : 0;
    return `
    <article class="unit-card">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <span class="pill pill-accent">${u.id}</span>
      </div>
      <h3 class="display" style="margin:2px 0 0;font-size:1.15rem">${u.title}</h3>
      <p style="margin:0;font-size:.84rem;color:var(--ink-secondary)">${u.tagline}</p>
      <div class="ch-mastery-wrap">
        <div class="ch-mastery-track"><div class="ch-mastery-fill" style="width:${pct}%"></div></div>
        <div class="ch-mastery-meta mono">
          <span>${uMastered}/${uItems.length} mastered</span>
          <span>${recalledCount(store, mine)}/${mine.length} recalled</span>
          ${uMistakes ? `<span class="ch-mistake-tag">${uMistakes} mistake${uMistakes > 1 ? 's' : ''}</span>` : ''}
        </div>
      </div>
      <div style="display:flex;gap:8px;margin-top:auto;padding-top:6px">
        <button class="btn btn-sm btn-primary" data-open-unit="${u.id}">Lecture</button>
        <button class="btn btn-sm btn-secondary" data-quiz-unit="${u.id}">Practice</button>
      </div>
    </article>`;
  }).join('');

  main.innerHTML = `
    <div class="study-overview-wide" style="max-width:1100px;margin:0 auto;padding:38px 20px 64px">
      <section class="overview-hero">
        <div>
          <span class="archive-banner" style="margin-bottom:10px">2025–26 Archive · Update when new slides arrive</span>
          <h1 class="display" style="margin:0 0 6px;font-size:clamp(1.9rem,3.2vw,2.5rem);line-height:1.1">
            MEDU1131 · Cells &amp; Tissues
          </h1>
          <p style="margin:0;color:var(--ink-secondary);font-size:.88rem">
            Learn to read tissues under the microscope, from the first stain to growing bone.
          </p>
        </div>
        <div style="display:flex;flex-direction:column;align-items:flex-end;gap:12px">
          <div class="hub-kpi-strip">
            <div class="hub-kpi-cell"><span class="hub-kpi-val">${due.length}</span><span class="hub-kpi-lbl">Due</span></div>
            <div class="hub-kpi-cell"><span class="hub-kpi-val">${mistakes.length}</span><span class="hub-kpi-lbl">Mistakes</span></div>
            <div class="hub-kpi-cell"><span class="hub-kpi-val">${mastered}/${ALL_IDS.length}</span><span class="hub-kpi-lbl">Mastered</span></div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn btn-primary" id="ov-open-lab">Spot test${store.getDueIds(STATION_IDS).length ? ` · ${store.getDueIds(STATION_IDS).length} due` : ''}</button>
            <button class="btn btn-secondary" id="ov-open-lec">Continue Lecture</button>
          </div>
        </div>
      </section>
      ${renderRecallDueHtml(store, CHECKS)}
      ${renderPathHtml()}
      <div class="overview-grid">${cardsHtml}</div>
    </div>
  `;
  const refreshPath = mountPath(main, {
    store, course: 'medu1131', checks: CHECKS, current: currentUnit,
    topics: UNITS.map(t => {
      const items = [...MCQS, ...SAQS].filter(i => i.unit === t.id);
      return {
        id: t.id, no: Number(t.id), title: t.title, questions: items.length,
        mastered: items.filter(i => store.state.cards[i.id]?.s >= 3).length,
        mistakes: items.filter(i => store.state.mistakes[i.id]).length
      };
    }),
    onOpen: (id, section) => { currentUnit = id; switchTab('study', { unit: id, section }); },
    onPractice: (id) => switchTab('practice', { unit: id }),
    onExam: () => switchTab('practice')
  });
  mountRecallDue(main, { store, checks: CHECKS, onHudUpdate: () => { shell.updateHud(); refreshPath(); } });
  main.querySelector('#ov-open-lab').addEventListener('click', () => switchTab('lab', { subtool: 'spot' }));
  main.querySelector('#ov-open-lec').addEventListener('click', () => switchTab('study'));
  main.querySelectorAll('[data-open-unit]').forEach(b => b.addEventListener('click', () => { currentUnit = b.dataset.openUnit; switchTab('study'); }));
  main.querySelectorAll('[data-quiz-unit]').forEach(b => b.addEventListener('click', () => switchTab('practice', { unit: b.dataset.quizUnit })));
}

function switchTab(tab, opts = {}) {
  if (tab !== 'lab') cleanupHistoLab();
  cleanupStudyView();
  cleanupPracticeView();
  currentTab = tab;
  shell.setActiveTab(tab);

  if (!opts.fromHash) {
    if (tab === 'overview') syncHash('overview', opts.replace);
    else if (tab === 'study') syncHash(`unit/${opts.unit || currentUnit}${opts.section ? '/' + opts.section : ''}`, opts.replace);
    else if (tab === 'practice') {
      const m = opts.mode || 'all';
      const u = opts.unit && opts.unit !== 'all' ? `/${opts.unit}` : '';
      syncHash(m === 'all' && !u ? 'practice' : `practice/${m}${u}`, opts.replace);
    } else if (tab === 'lab') syncHash(opts.subtool && opts.subtool !== 'scope' ? `lab/${opts.subtool}` : 'lab', opts.replace);
  }

  if (tab === 'overview') renderOverview();
  else if (tab === 'study') {
    renderStudyView(main, {
      unitId: opts.unit || currentUnit,
      store,
      initialSection: opts.section || null,
      fromHref: opts.fromHref || null,
      fromLabel: opts.fromLabel || null,
      onSelectUnit: (uid) => { currentUnit = uid; switchTab('study', { unit: uid }); },
      onHudUpdate: () => shell.updateHud(),
      onPracticeUnit: (uid) => switchTab('practice', { unit: uid }),
      onOpenLab: (subtool) => switchTab('lab', { subtool })
    });
  } else if (tab === 'practice') {
    if (opts.mode === 'terms') { mountTerms(main, { course: 'medu1131', code: 'MEDU1131', lectures: UNITS, group: opts.unit }); return; }
    renderPracticeView(main, { store, mode: opts.mode || 'all', unitFilter: opts.unit || 'all', onHudUpdate: () => shell.updateHud() });
  } else if (tab === 'lab') {
    renderHistoLab(main, { subtool: opts.subtool || 'scope', onSubtoolChange: (st) => syncHash(st === 'scope' ? 'lab' : `lab/${st}`, true), store, onHudUpdate: () => shell.updateHud() });
  }
}

function handleHash() {
  const h = location.hash.replace(/^#/, '');
  if (!h || h === 'overview') { switchTab('overview', { fromHash: true }); return; }
  if (h.startsWith('unit/')) {
    const [rest, qs] = h.slice(5).split('?');
    const [unitId, sec] = rest.split('/');
    const params = new URLSearchParams(qs || '');
    currentUnit = unitId || '01';
    const from = params.get('from');
    let fromHref = null, fromLabel = null;
    if (from && from.includes(':')) {
      const [c, t] = from.split(':');
      fromHref = resolveCourseHref(c, t);
      fromLabel = `${c.toUpperCase()} ${t}`;
    }
    switchTab('study', { unit: currentUnit, section: sec || null, fromHref, fromLabel, fromHash: true });
  } else if (h.startsWith('practice')) {
    const parts = h.split('/');
    switchTab('practice', { mode: parts[1] || 'all', unit: parts[2] || 'all', fromHash: true });
  } else if (h.startsWith('lab')) {
    const sub = h.startsWith('lab/') ? h.slice(4) : 'scope';
    switchTab('lab', { subtool: sub, fromHash: true });
  } else if (h === 'study') {
    switchTab('study', { fromHash: true });
  } else {
    switchTab('overview', { fromHash: true });
  }
}

window.addEventListener('hashchange', handleHash);
handleHash();
