// MEDF1010 Course Router & Overview
import { COURSES } from '../../shared/js/registry.js';
import { CourseStore } from '../../shared/js/fsrs.js';
import { mountShell } from '../../shared/js/shell.js';
import { LECTURES } from '../data/lectures-index.js';
import { BASE_ITEMS, EXTRA_SAQ_ITEMS } from '../data/extracted-bench.js';
import { renderStudyView } from './study-view.js';
import { renderPracticeView } from './practice-view.js';
import { mountUnifiedLabsStudio, cleanupMedf3D } from './labs-host.js';

const ALL_ITEMS = [...BASE_ITEMS, ...EXTRA_SAQ_ITEMS];
const courseMeta = COURSES.find(c => c.id === 'medf1010');
const store = new CourseStore(courseMeta.storageKey, courseMeta.legacyKey);
const main = document.getElementById('course-root');

let currentTab = 'overview';
let currentLecture = store.state.lastTopic || 'L6';

const shell = mountShell({
  courseId: 'medf1010',
  activeTab: currentTab,
  store,
  tabs: [
    { id: 'overview', label: 'Overview' },
    { id: 'study', label: 'Lecture' },
    { id: 'practice', label: 'Practice' },
    { id: 'tools', label: '3D & 2D Labs' }
  ],
  onTabChange: (tab) => switchTab(tab)
});

function renderOverview() {
  const due = store.getDueIds(ALL_ITEMS.map(i => i.id));
  const mistakes = store.getMistakeIds();
  const mastered = Object.values(store.state.cards).filter(c => c.s >= 3).length;

  const cardsHtml = LECTURES.map(l => `
    <article class="unit-card">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <span class="pill pill-accent">${l.code}</span>
        <span class="pill ${l.saqPool ? 'pill-ochre' : ''}">${l.saqPool ? `${l.mcqs} MCQ + SAQ` : `${l.mcqs} MCQ`}</span>
      </div>
      <h3 class="display" style="margin:2px 0 0;font-size:1.15rem">${l.title}</h3>
      <p style="margin:0;font-size:.84rem;color:var(--ink-secondary)">${l.concept?.summary || ''}</p>
      <div style="display:flex;gap:8px;margin-top:auto;padding-top:6px">
        <button class="btn btn-sm btn-primary" data-open-lec="${l.id}">Lecture</button>
        <button class="btn btn-sm btn-secondary" data-drill-lec="${l.id}">Practice</button>
      </div>
    </article>
  `).join('');

  main.innerHTML = `
    <div style="max-width:1100px;margin:0 auto;padding:28px 20px 64px">
      <section class="overview-hero">
        <div>
          <span class="pill pill-accent">MEDF1010 · Health Sciences I</span>
          <h1 class="display" style="margin:6px 0 4px;font-size:1.85rem">
            ${mistakes.length >= 3 ? `Clear ${mistakes.length} Mistake Notebook items` : due.length > 0 ? `Review ${due.length} Due FSRS Cards` : `Continue ${currentLecture} (High-Yield SAQ Pool)`}
          </h1>
          <p style="margin:0;color:var(--ink-secondary);font-size:.92rem">
            Final: 60 MCQs (L01–L05: 11, L06–L12: 49) + 4×10-mark SAQs (from L06–L12)
          </p>
        </div>
        <div style="display:flex;flex-direction:column;align-items:flex-end;gap:12px">
          <div class="hub-kpi-strip" aria-label="MEDF1010 Progress">
            <div class="hub-kpi-cell"><span class="hub-kpi-val">${due.length}</span><span class="hub-kpi-lbl">Due</span></div>
            <div class="hub-kpi-cell"><span class="hub-kpi-val">${mistakes.length}</span><span class="hub-kpi-lbl">Mistakes</span></div>
            <div class="hub-kpi-cell"><span class="hub-kpi-val">${mastered}/${ALL_ITEMS.length}</span><span class="hub-kpi-lbl">Mastered</span></div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn btn-primary" id="ov-drill-saq">Drill SAQ Pool (L06–L12)</button>
            <button class="btn btn-secondary" id="ov-open-3d">Open 3D Molecular Studio</button>
          </div>
        </div>
      </section>

      <div class="overview-grid">${cardsHtml}</div>
    </div>
  `;

  main.querySelector('#ov-drill-saq').addEventListener('click', () => switchTab('practice', { mode: 'saq' }));
  main.querySelector('#ov-open-3d').addEventListener('click', () => switchTab('tools'));
  main.querySelectorAll('[data-open-lec]').forEach(b => b.addEventListener('click', () => {
    currentLecture = b.dataset.openLec;
    switchTab('study');
  }));
  main.querySelectorAll('[data-drill-lec]').forEach(b => b.addEventListener('click', () => {
    switchTab('practice', { mode: 'drill', topic: b.dataset.drillLec });
  }));
}

function switchTab(tab, opts = {}) {
  if (tab !== 'study' && tab !== 'tools') cleanupMedf3D();
  currentTab = tab;
  shell.setActiveTab(tab);

  if (tab === 'overview') {
    renderOverview();
  } else if (tab === 'study') {
    renderStudyView(main, {
      lectureId: opts.lecture || currentLecture,
      store,
      initialTool: opts.tool || null,
      fromHref: opts.fromHref || null,
      fromLabel: opts.fromLabel || null,
      onSelectLecture: (lid) => { currentLecture = lid; switchTab('study', { lecture: lid }); },
      onDrillLecture: (lid) => switchTab('practice', { mode: 'drill', topic: lid })
    });
  } else if (tab === 'practice') {
    renderPracticeView(main, {
      store,
      mode: opts.mode || 'drill',
      topicFilter: opts.topic || 'all',
      onHudUpdate: () => shell.updateHud()
    });
  } else if (tab === 'tools') {
    mountUnifiedLabsStudio(main, { lectures: LECTURES, initialLab: opts.lab || 'L11_signaling' });
  }
}

function handleHash() {
  const h = location.hash.replace(/^#/, '');
  if (!h) { switchTab('overview'); return; }
  if (h.startsWith('lecture/')) {
    const [rest, qs] = h.slice(8).split('?');
    const params = new URLSearchParams(qs || '');
    currentLecture = rest || 'L6';
    const from = params.get('from');
    let fromHref = null;
    let fromLabel = null;
    if (from && from.includes(':')) {
      const [c, u] = from.split(':');
      fromHref = `/${c}/#unit/${u}`;
      fromLabel = `${c.toUpperCase()} Unit ${u}`;
    }
    switchTab('study', { lecture: currentLecture, tool: params.get('tool'), fromHref, fromLabel });
  } else if (h.startsWith('practice')) {
    const parts = h.split('/');
    switchTab('practice', { mode: parts[1] || 'drill' });
  } else if (h.startsWith('tools')) {
    switchTab('tools');
  } else if (h === 'study') {
    switchTab('study');
  } else {
    switchTab('overview');
  }
}

window.addEventListener('hashchange', handleHash);
handleHash();
