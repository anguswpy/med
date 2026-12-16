// MEDU1110 Course Router & Overview
import { COURSES } from '../../shared/js/registry.js';
import { CourseStore } from '../../shared/js/fsrs.js';
import { mountShell } from '../../shared/js/shell.js';
import { UNITS } from '../data/units-index.js';
import { MCQS } from '../data/mcqs.js';
import { SAQS } from '../data/saqs.js';
import { renderStudyView } from './study-view.js';
import { renderPracticeView } from './practice-view.js';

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
    { id: 'tools', label: '3D Atlas & Labs' }
  ],
  onTabChange: (tab) => switchTab(tab)
});

async function cleanup3DIfLeaving(nextTab) {
  if (nextTab !== 'tools') {
    try {
      const host = await import('./tools-host.js');
      host.cleanupTools();
    } catch { /* not loaded yet */ }
  }
}

function renderOverview() {
  const due = store.getDueIds(MCQS.map(m => m.id));
  const mistakes = store.getMistakeIds();
  const mastered = Object.values(store.state.cards).filter(c => c.s >= 3).length;

  const cardsHtml = UNITS.map(u => {
    const uMcqs = MCQS.filter(m => m.unit === u.id);
    const doneSec = (u.sections || []).filter((_, i) => store.state.readSections[`${u.id}_${i}`]).length;
    const pct = Math.round((doneSec / Math.max(1, (u.sections || []).length)) * 100);
    return `
      <article class="unit-card">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <span class="pill pill-accent">Unit ${u.id}</span>
          <span class="mono" style="font-size:.74rem;color:var(--ink-muted)">${uMcqs.length} MCQs · ${u.examWeight || ''}</span>
        </div>
        <h3 class="display" style="margin:2px 0 0;font-size:1.2rem">${u.shortTitle}</h3>
        <p style="margin:0;font-size:.85rem;color:var(--ink-secondary)">${u.tagline || ''}</p>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
        <div style="display:flex;gap:8px;margin-top:auto;padding-top:4px">
          <button class="btn btn-sm btn-primary" data-open-unit="${u.id}">Lecture</button>
          <button class="btn btn-sm btn-secondary" data-quiz-unit="${u.id}">Practice</button>
        </div>
      </article>
    `;
  }).join('');

  main.innerHTML = `
    <div style="max-width:1100px;margin:0 auto;padding:28px 20px 64px">
      <section class="overview-hero">
        <div>
          <span class="pill pill-accent">MEDU1110 · Systemic Anatomy</span>
          <h1 class="display" style="margin:6px 0 4px;font-size:1.85rem">
            ${mistakes.length >= 3 ? `Clear ${mistakes.length} Mistake Notebook items` : due.length > 0 ? `Review ${due.length} Due FSRS Cards` : `Continue Unit ${currentUnit}`}
          </h1>
          <p style="margin:0;color:var(--ink-secondary);font-size:.92rem">
            End-of-Term: 60 MCQs + 4 SAQs (2 hrs, 80%) · Midterm: 25 MCQs + 1 SAQ (20%)
          </p>
        </div>
        <div style="display:flex;flex-direction:column;align-items:flex-end;gap:12px">
          <div class="hub-kpi-strip" aria-label="MEDU1110 Progress">
            <div class="hub-kpi-cell"><span class="hub-kpi-val">${due.length}</span><span class="hub-kpi-lbl">Due</span></div>
            <div class="hub-kpi-cell"><span class="hub-kpi-val">${mistakes.length}</span><span class="hub-kpi-lbl">Mistakes</span></div>
            <div class="hub-kpi-cell"><span class="hub-kpi-val">${mastered}/${MCQS.length}</span><span class="hub-kpi-lbl">Mastered</span></div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn btn-primary" id="ov-start-practice">Start Practice</button>
            <button class="btn btn-secondary" id="ov-open-atlas">Open 3D Atlas</button>
          </div>
        </div>
      </section>

      <div class="overview-grid">${cardsHtml}</div>
    </div>
  `;

  main.querySelector('#ov-start-practice').addEventListener('click', () => switchTab('practice'));
  main.querySelector('#ov-open-atlas').addEventListener('click', () => switchTab('tools', { tool: 'atlas' }));
  main.querySelectorAll('[data-open-unit]').forEach(b => b.addEventListener('click', () => {
    currentUnit = b.dataset.openUnit;
    switchTab('study');
  }));
  main.querySelectorAll('[data-quiz-unit]').forEach(b => b.addEventListener('click', () => {
    switchTab('practice', { unit: b.dataset.quizUnit });
  }));
}

async function switchTab(tab, opts = {}) {
  await cleanup3DIfLeaving(tab);
  currentTab = tab;
  shell.setActiveTab(tab);

  if (tab === 'overview') {
    renderOverview();
  } else if (tab === 'study') {
    renderStudyView(main, {
      unitId: opts.unit || currentUnit,
      store,
      initialTool: opts.tool || null,
      fromHref: opts.fromHref || null,
      fromLabel: opts.fromLabel || null,
      onSelectUnit: (uid) => { currentUnit = uid; switchTab('study', { unit: uid }); },
      onPracticeUnit: (uid) => switchTab('practice', { mode: 'mcq', unit: uid }),
      onOpenFullTool: (tool) => switchTab('tools', { tool })
    });
  } else if (tab === 'practice') {
    renderPracticeView(main, {
      store,
      mode: opts.mode || 'mcq',
      unitFilter: opts.unit || 'all',
      onHudUpdate: () => shell.updateHud()
    });
  } else if (tab === 'tools') {
    main.innerHTML = `<div style="padding:32px;text-align:center;color:var(--ink-secondary)">Loading 3D Atlas & Simulators…</div>`;
    const host = await import('./tools-host.js');
    await host.mountFullToolsHub(main, opts.tool || 'atlas');
  }
}

function handleHash() {
  const h = location.hash.replace(/^#/, '');
  if (!h) { switchTab('overview'); return; }
  if (h.startsWith('unit/')) {
    const [rest, qs] = h.slice(5).split('?');
    const params = new URLSearchParams(qs || '');
    currentUnit = rest || '01';
    const from = params.get('from');
    let fromHref = null;
    let fromLabel = null;
    if (from && from.includes(':')) {
      const [c, t] = from.split(':');
      fromHref = `/${c}/#lecture/${t}`;
      fromLabel = `${c.toUpperCase()} ${t}`;
    }
    switchTab('study', { unit: currentUnit, tool: params.get('tool'), fromHref, fromLabel });
  } else if (h.startsWith('practice')) {
    const parts = h.split('/');
    switchTab('practice', { mode: parts[1] || 'mcq' });
  } else if (h.startsWith('tools')) {
    const parts = h.split('/');
    switchTab('tools', { tool: parts[1] || 'atlas' });
  } else {
    switchTab('overview');
  }
}

window.addEventListener('hashchange', handleHash);
handleHash();
