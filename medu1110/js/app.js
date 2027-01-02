// MEDU1110 Course Router & Overview
import { COURSES, resolveCourseHref } from '../../shared/js/registry.js';
import { CourseStore } from '../../shared/js/fsrs.js';
import { mountShell } from '../../shared/js/shell.js';
import { UNITS } from '../data/units-index.js';
import { QUESTION_IDS } from '../data/question-index.js';
import { renderStudyView, cleanupStudyView } from './study-view.js';
import { LOADING_HTML, LOAD_ERROR_HTML } from '../../shared/js/format.js';
import { buildChecks, mountRecallDue, recalledCount, renderRecallDueHtml } from '../../shared/js/recall.js';
import { mountPath, renderPathHtml } from '../../shared/js/path.js';
import { RECALL } from '../data/recall.js';

const CHECKS = buildChecks(RECALL, UNITS, u => `Unit ${u.id}`);

// Questions and 3D tools load only when needed. Overview counts use the small generated id list.
let practiceMod = null;
const ALL_ITEMS = Object.entries(QUESTION_IDS).flatMap(([unit, ids]) => ids.map(id => ({ id, unit })));
async function loadPractice() {
  practiceMod ||= await import('./practice-view.js');
  return practiceMod;
}
let viewToken = 0;

const courseMeta = COURSES.find(c => c.id === 'medu1110');
const store = new CourseStore(courseMeta.storageKey, courseMeta.legacyKey);
const main = document.getElementById('course-root');

let currentTab = 'overview';
let currentUnit = store.state.lastTopic || '01';

const shell = mountShell({
  courseId: 'medu1110',
  activeTab: currentTab,
  store,
  tabs: [
    { id: 'overview', label: 'Overview' },
    { id: 'study', label: 'Lecture' },
    { id: 'practice', label: 'Practice' },
    { id: 'tools', label: 'Anatomy Lab' }
  ],
  onTabChange: (tab) => switchTab(tab)
});

function cleanup3DIfLeaving(nextTab) {
  if (nextTab !== 'tools') window.__meduToolsCleanup?.();
}

function renderOverview() {
  const due = store.getDueIds(ALL_ITEMS.map(i => i.id));
  const mistakes = store.getMistakeIds();
  const mastered = Object.values(store.state.cards).filter(c => c.s >= 3).length;

  const cardsHtml = UNITS.map(u => {
    const uItems = ALL_ITEMS.filter(i => i.unit === u.id);
    const uMastered = uItems.filter(i => store.state.cards[i.id]?.s >= 3).length;
    const uMistakes = uItems.filter(i => store.state.mistakes[i.id]).length;
    const mine = CHECKS.filter(k => k.topic === u.id);
    const pct = uItems.length ? Math.round((uMastered / uItems.length) * 100) : 0;
    return `
      <article class="unit-card">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <span class="pill pill-accent">${u.id}</span>
          <span class="mono" style="font-size:.74rem;color:var(--ink-muted)">${uItems.length} questions · ${u.examWeight || ''}</span>
        </div>
        <h3 class="display" style="margin:2px 0 0;font-size:1.2rem">${u.shortTitle}</h3>
        <p style="margin:0;font-size:.85rem;color:var(--ink-secondary)">${u.tagline || ''}</p>
        <div class="ch-mastery-wrap">
          <div class="ch-mastery-track"><div class="ch-mastery-fill" style="width:${pct}%"></div></div>
          <div class="ch-mastery-meta mono">
            <span>${uMastered}/${uItems.length} mastered</span>
            ${uMistakes ? `<span class="ch-mistake-tag">${uMistakes} mistake${uMistakes > 1 ? 's' : ''}</span>` : ''}
            <span>${recalledCount(store, mine)}/${mine.length} recalled</span>
          </div>
        </div>
        <div style="display:flex;gap:8px;margin-top:auto;padding-top:6px">
          <button class="btn btn-sm btn-primary" data-open-unit="${u.id}">Lecture</button>
          <button class="btn btn-sm btn-secondary" data-quiz-unit="${u.id}">Practice</button>
        </div>
      </article>
    `;
  }).join('');

  main.innerHTML = `
    <div class="study-overview-wide" style="max-width:1100px;margin:0 auto;padding:38px 20px 64px">
      <section class="overview-hero">
        <div>
          <h1 class="display" style="margin:0 0 6px;font-size:clamp(1.9rem,3.2vw,2.5rem);line-height:1.1">
            MEDU1110 · Systemic Anatomy
          </h1>
          <div style="font-size:.94rem;font-weight:600;color:var(--accent);margin-bottom:4px">
            ${mistakes.length >= 3 ? `Clear ${mistakes.length} Mistake Notebook items` : due.length > 0 ? `Review ${due.length} Due Cards` : `Continue Unit ${currentUnit}`}
          </div>
          <p style="margin:0;color:var(--ink-secondary);font-size:.88rem">
            End-of-Term: 60 MCQs + 4 SAQs (2 hrs, 80%) · Midterm: 25 MCQs + 1 SAQ (20%)
          </p>
        </div>
        <div style="display:flex;flex-direction:column;align-items:flex-end;gap:12px">
          <div class="hub-kpi-strip" aria-label="MEDU1110 Progress">
            <div class="hub-kpi-cell"><span class="hub-kpi-val">${due.length}</span><span class="hub-kpi-lbl">Due</span></div>
            <div class="hub-kpi-cell"><span class="hub-kpi-val">${mistakes.length}</span><span class="hub-kpi-lbl">Mistakes</span></div>
            <div class="hub-kpi-cell"><span class="hub-kpi-val">${mastered}/${ALL_ITEMS.length}</span><span class="hub-kpi-lbl">Mastered</span></div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn btn-primary" id="ov-start-practice">Start Practice</button>
            <button class="btn btn-secondary" id="ov-open-atlas">Guided 3D tours</button>
          </div>
        </div>
      </section>

      ${renderRecallDueHtml(store, CHECKS)}
      ${renderPathHtml()}
      <div class="overview-grid">${cardsHtml}</div>
    </div>
  `;

  const refreshPath = mountPath(main, {
    store, course: 'medu1110', checks: CHECKS, current: currentUnit,
    topics: UNITS.map(t => {
      const items = ALL_ITEMS.filter(i => i.unit === t.id);
      return {
        id: t.id, no: t.id, title: t.shortTitle, questions: items.length,
        mastered: items.filter(i => store.state.cards[i.id]?.s >= 3).length,
        mistakes: items.filter(i => store.state.mistakes[i.id]).length
      };
    }),
    onOpen: (id, section) => { currentUnit = id; switchTab('study', { section }); },
    onPractice: (id) => switchTab('practice', { unit: id }),
    onExam: () => switchTab('practice')
  });
  mountRecallDue(main, { store, checks: CHECKS, onHudUpdate: () => { shell.updateHud(); refreshPath(); } });
  main.querySelector('#ov-start-practice').addEventListener('click', () => switchTab('practice'));
  main.querySelector('#ov-open-atlas').addEventListener('click', () => switchTab('tools', { tool: 'tour' }));
  main.querySelectorAll('[data-open-unit]').forEach(b => b.addEventListener('click', () => {
    currentUnit = b.dataset.openUnit;
    switchTab('study');
  }));
  main.querySelectorAll('[data-quiz-unit]').forEach(b => b.addEventListener('click', () => {
    switchTab('practice', { unit: b.dataset.quizUnit });
  }));
}

function syncHash(hash, replace = false) {
  const next = hash ? `#${hash}` : '';
  if (location.hash === next) return;
  try {
    history[replace ? 'replaceState' : 'pushState'](null, '', next || location.pathname + location.search);
  } catch {
    if (next) location.hash = next;
  }
}

async function switchTab(tab, opts = {}) {
  const token = ++viewToken;
  if (tab !== 'study') cleanupStudyView();
  if (tab !== 'practice') practiceMod?.cleanupPracticeView();
  cleanup3DIfLeaving(tab);
  currentTab = tab;
  shell.setActiveTab(tab);

  if (!opts.fromHash) {
    if (tab === 'overview') {
      syncHash('overview', opts.replace);
    } else if (tab === 'study') {
      const unitId = opts.unit || currentUnit;
      const sec = opts.section ? `/${opts.section}` : '';
      syncHash(`unit/${unitId}${sec}`, opts.replace);
    } else if (tab === 'practice') {
      const m = opts.mode || 'mcq';
      const u = opts.unit && opts.unit !== 'all' ? `/${opts.unit}` : '';
      syncHash(m === 'mcq' && !u ? 'practice' : `practice/${m}${u}`, opts.replace);
    } else if (tab === 'tools') {
      const t = opts.tool && opts.tool !== 'tour' ? `/${opts.tool}` : '';
      syncHash(`anatomy${t}`, opts.replace);
    }
  }

  if (tab === 'overview') {
    renderOverview();
  } else if (tab === 'study') {
    renderStudyView(main, {
      unitId: opts.unit || currentUnit,
      store,
      initialTool: opts.tool || null,
      initialSection: opts.section || null,
      fromHref: opts.fromHref || null,
      fromLabel: opts.fromLabel || null,
      onHudUpdate: () => shell.updateHud(),
      onSelectUnit: (uid) => { currentUnit = uid; switchTab('study', { unit: uid }); },
      onPracticeUnit: (uid) => switchTab('practice', { mode: 'mcq', unit: uid }),
      onOpenFullTool: (tool) => switchTab('tools', { tool })
    });
  } else if (tab === 'practice') {
    if (!practiceMod) {
      main.innerHTML = LOADING_HTML;
      try { await loadPractice(); } catch { if (token === viewToken) main.innerHTML = LOAD_ERROR_HTML; return; }
      if (token !== viewToken) return;
    }
    practiceMod.renderPracticeView(main, {
      store,
      mode: opts.mode || 'mcq',
      unitFilter: opts.unit || 'all',
      onHudUpdate: () => shell.updateHud()
    });
  } else if (tab === 'tools') {
    main.innerHTML = `<div style="padding:32px;text-align:center;color:var(--ink-secondary)">Loading 3D Atlas & Simulators…</div>`;
    let host;
    try { host = await import('./tools-host.js'); } catch { if (token === viewToken) main.innerHTML = LOAD_ERROR_HTML; return; }
    if (token !== viewToken) return;
    await host.mountFullToolsHub(main, opts.tool || 'tour');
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
    let fromHref = null;
    let fromLabel = null;
    if (from && from.includes(':')) {
      const [c, t] = from.split(':');
      fromHref = resolveCourseHref(c, t);
      fromLabel = `${c.toUpperCase()} ${t}`;
    }
    switchTab('study', {
      unit: currentUnit,
      section: sec || null,
      tool: params.get('tool'),
      fromHref,
      fromLabel,
      fromHash: true
    });
  } else if (h.startsWith('practice')) {
    const parts = h.split('/');
    switchTab('practice', {
      mode: parts[1] || 'mcq',
      unit: parts[2] || 'all',
      fromHash: true
    });
  } else if (h.startsWith('anatomy')) {
    const rest = h.startsWith('anatomy/') ? h.slice(8) : 'tour';
    switchTab('tools', { tool: rest || 'tour', fromHash: true });
  } else if (h.startsWith('tools')) {
    const rest = h.startsWith('tools/') ? h.slice(6) : 'atlas';
    switchTab('tools', { tool: rest || 'atlas', fromHash: true });
  } else if (h.startsWith('atlas')) {
    const rest = h.startsWith('atlas/') ? `atlas:${h.slice(6)}` : 'atlas';
    switchTab('tools', { tool: rest, fromHash: true });
  } else if (h === 'study') {
    switchTab('study', { fromHash: true });
  } else {
    switchTab('overview', { fromHash: true });
  }
}

window.addEventListener('hashchange', handleHash);
handleHash();
