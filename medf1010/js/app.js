// MEDF1010 Course Router & Overview
import { mountTerms } from '../../shared/js/terms.js';
import { COURSES, resolveCourseHref } from '../../shared/js/registry.js';
import { CourseStore } from '../../shared/js/fsrs.js';
import { mountShell } from '../../shared/js/shell.js';
import { LECTURES } from '../data/lectures-index.js';
import { QUESTION_IDS } from '../data/question-index.js';
import { renderStudyView, cleanupStudyView } from './study-view.js';
import { LOADING_HTML, LOAD_ERROR_HTML } from '../../shared/js/format.js';
import { buildChecks, mountRecallDue, recalledCount, renderRecallDueHtml } from '../../shared/js/recall.js';
import { mountPath, renderPathHtml } from '../../shared/js/path.js';
import { RECALL } from '../data/recall.js';

const CHECKS = buildChecks(RECALL, LECTURES, l => `Lecture ${l.id.slice(1)}`);

// The question bank (about 1 MB) loads only for Practice. Overview counts use the small generated id list.
let practiceMod = null;
const ALL_ITEMS = Object.entries(QUESTION_IDS).flatMap(([topicId, ids]) => ids.map(id => ({ id, topicId })));
async function loadPractice() {
  practiceMod ||= await import('./practice-view.js');
  return practiceMod;
}
let viewToken = 0;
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
    { id: 'practice', label: 'Practice' }
  ],
  onTabChange: (tab) => switchTab(tab)
});

function renderOverview() {
  const due = store.getDueIds(ALL_ITEMS.map(i => i.id));
  const mistakes = store.getMistakeIds();
  const mastered = Object.values(store.state.cards).filter(c => c.s >= 3).length;

  const cardsHtml = LECTURES.map(l => {
    const chItems = ALL_ITEMS.filter(i => i.topicId === l.id);
    const chMastered = chItems.filter(i => store.state.cards[i.id]?.s >= 3).length;
    const chMistakes = chItems.filter(i => store.state.mistakes[i.id]).length;
    const mine = CHECKS.filter(k => k.topic === l.id);
    const pct = chItems.length ? Math.round((chMastered / chItems.length) * 100) : 0;
    return `
    <article class="unit-card">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <span class="pill pill-accent">${(l.code || l.id).replace(/^L/i, '').padStart(2, '0')}</span>
        <span class="pill ${l.saqPool ? 'pill-ochre' : ''}">${l.saqPool ? `${l.mcqs} MCQ + SAQ` : `${l.mcqs} MCQ`}</span>
      </div>
      <h3 class="display" style="margin:2px 0 0;font-size:1.15rem">${l.title}</h3>
      <p style="margin:0;font-size:.84rem;color:var(--ink-secondary)">${l.concept?.summary || ''}</p>
      <div class="ch-mastery-wrap">
        <div class="ch-mastery-track"><div class="ch-mastery-fill" style="width:${pct}%"></div></div>
        <div class="ch-mastery-meta mono">
          <span>${chMastered}/${chItems.length} mastered</span>
          ${chMistakes ? `<span class="ch-mistake-tag">${chMistakes} mistake${chMistakes > 1 ? 's' : ''}</span>` : ''}
            <span>${recalledCount(store, mine)}/${mine.length} recalled</span>
        </div>
      </div>
      <div style="display:flex;gap:8px;margin-top:auto;padding-top:6px">
        <button class="btn btn-sm btn-primary" data-open-lec="${l.id}">Lecture</button>
        <button class="btn btn-sm btn-secondary" data-drill-lec="${l.id}">Practice</button>
      </div>
    </article>`;
  }).join('');

  main.innerHTML = `
    <div class="study-overview-wide" style="max-width:1100px;margin:0 auto;padding:38px 20px 64px">
      <section class="overview-hero">
        <div>
          <h1 class="display" style="margin:0 0 6px;font-size:clamp(1.9rem,3.2vw,2.5rem);line-height:1.1">
            MEDF1010 · Health Sciences I
          </h1>
          <div style="font-size:.94rem;font-weight:600;color:var(--accent);margin-bottom:4px">
            ${mistakes.length >= 3 ? `Clear ${mistakes.length} Mistake Notebook items` : due.length > 0 ? `Review ${due.length} Due Cards` : `Continue ${currentLecture}${LECTURES.find(l => l.id === currentLecture)?.saqPool ? ' (High-Yield SAQ Pool)' : ''}`}
          </div>
          <p style="margin:0;color:var(--ink-secondary);font-size:.88rem">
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
            <button class="btn btn-secondary" id="ov-open-lec">Open Lecture</button>
          </div>
        </div>
      </section>

      ${renderRecallDueHtml(store, CHECKS)}
      ${renderPathHtml()}
      <div class="overview-grid">${cardsHtml}</div>
    </div>
  `;

  const refreshPath = mountPath(main, {
    store, course: 'medf1010', checks: CHECKS, current: currentLecture,
    topics: LECTURES.map(t => {
      const items = ALL_ITEMS.filter(i => i.topicId === t.id);
      return {
        id: t.id, no: Number(t.id.slice(1)), title: t.title, questions: items.length,
        mastered: items.filter(i => store.state.cards[i.id]?.s >= 3).length,
        mistakes: items.filter(i => store.state.mistakes[i.id]).length
      };
    }),
    onOpen: (id, section) => { currentLecture = id; switchTab('study', { section }); },
    onPractice: (id) => switchTab('practice', { mode: 'drill', topic: id }),
    onExam: () => switchTab('practice')
  });
  mountRecallDue(main, { store, checks: CHECKS, onHudUpdate: () => { shell.updateHud(); refreshPath(); } });
  main.querySelector('#ov-drill-saq').addEventListener('click', () => switchTab('practice', { mode: 'saq' }));
  main.querySelector('#ov-open-lec').addEventListener('click', () => switchTab('study'));
  main.querySelectorAll('[data-open-lec]').forEach(b => b.addEventListener('click', () => {
    currentLecture = b.dataset.openLec;
    switchTab('study');
  }));
  main.querySelectorAll('[data-drill-lec]').forEach(b => b.addEventListener('click', () => {
    switchTab('practice', { mode: 'drill', topic: b.dataset.drillLec });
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
  currentTab = tab;
  shell.setActiveTab(tab);

  if (!opts.fromHash) {
    if (tab === 'overview') {
      syncHash('overview', opts.replace);
    } else if (tab === 'study') {
      const lecId = opts.lecture || currentLecture;
      const sec = opts.section ? `/${opts.section}` : '';
      syncHash(`lecture/${lecId}${sec}`, opts.replace);
    } else if (tab === 'practice') {
      const m = opts.mode || 'drill';
      const t = opts.topic && opts.topic !== 'all' ? `/${opts.topic}` : '';
      syncHash(m === 'drill' && !t ? 'practice' : `practice/${m}${t}`, opts.replace);
    }
  }

  if (tab === 'overview') {
    renderOverview();
  } else if (tab === 'study') {
    renderStudyView(main, {
      lectureId: opts.lecture || currentLecture,
      store,
      initialTool: opts.tool || null,
      initialSection: opts.section || null,
      fromHref: opts.fromHref || null,
      fromLabel: opts.fromLabel || null,
      onHudUpdate: () => shell.updateHud(),
      onSelectLecture: (lid) => { currentLecture = lid; switchTab('study', { lecture: lid }); },
      onDrillLecture: (lid) => switchTab('practice', { mode: 'drill', topic: lid })
    });
  } else if (tab === 'practice') {
    if (opts.mode === 'terms') { mountTerms(main, { course: 'medf1010', code: 'MEDF1010', lectures: LECTURES, group: opts.topic }); return; }
    if (!practiceMod) {
      main.innerHTML = LOADING_HTML;
      try { await loadPractice(); } catch { if (token === viewToken) main.innerHTML = LOAD_ERROR_HTML; return; }
      if (token !== viewToken) return;
    }
    practiceMod.renderPracticeView(main, {
      store,
      mode: opts.mode || 'drill',
      topicFilter: opts.topic || 'all',
      onHudUpdate: () => shell.updateHud()
    });
  } else if (tab === 'tools') {
    switchTab('study');
  }
}

function handleHash() {
  const h = location.hash.replace(/^#/, '');
  if (!h || h === 'overview') { switchTab('overview', { fromHash: true }); return; }
  if (h.startsWith('lecture/')) {
    const [rest, qs] = h.slice(8).split('?');
    const [lecId, sec] = rest.split('/');
    const params = new URLSearchParams(qs || '');
    currentLecture = lecId || 'L6';
    const from = params.get('from');
    let fromHref = null;
    let fromLabel = null;
    if (from && from.includes(':')) {
      const [c, u] = from.split(':');
      fromHref = resolveCourseHref(c, u);
      fromLabel = `${c.toUpperCase()} ${u}`;
    }
    switchTab('study', {
      lecture: currentLecture,
      section: sec || null,
      tool: params.get('tool'),
      fromHref,
      fromLabel,
      fromHash: true
    });
  } else if (h.startsWith('practice')) {
    const parts = h.split('/');
    switchTab('practice', {
      mode: parts[1] || 'drill',
      topic: parts[2] || 'all',
      fromHash: true
    });
  } else if (h.startsWith('tools')) {
    switchTab('tools', { fromHash: true });
  } else if (h === 'study') {
    switchTab('study', { fromHash: true });
  } else {
    switchTab('overview', { fromHash: true });
  }
}

window.addEventListener('hashchange', handleHash);
handleHash();
