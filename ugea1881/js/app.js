// UGEA1881 Everyday Chinese Medicine — Router & Overview
import { COURSES, resolveCourseHref } from '../../shared/js/registry.js';
import { CourseStore } from '../../shared/js/fsrs.js';
import { mountShell } from '../../shared/js/shell.js';
import { LECTURES } from '../data/lectures.js';
import { MCQS } from '../data/practice.js';
import { CHECKS, renderStudyView, cleanupStudyView } from './study-view.js';
import { mountRecallDue, recalledCount, renderRecallDueHtml } from '../../shared/js/recall.js';
import { mountPath, renderPathHtml } from '../../shared/js/path.js';
import { renderPracticeView, cleanupPracticeView } from './practice-view.js';
import { renderStudioView } from './studio-view.js';

const ALL_IDS = MCQS.map(m => m.id);
const courseMeta = COURSES.find(c => c.id === 'ugea1881');
const store = new CourseStore(courseMeta.storageKey, courseMeta.legacyKey);
const main = document.getElementById('course-root');

let currentTab = 'overview';
let currentLecture = store.state.lastTopic || 'L6';

const shell = mountShell({
  courseId: 'ugea1881',
  activeTab: currentTab,
  store,
  tabs: [
    { id: 'overview', label: 'Overview' },
    { id: 'study', label: 'Lecture' },
    { id: 'practice', label: 'Practice' },
    { id: 'studio', label: 'TCM Studio' }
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
  const mistakes = store.getMistakeIds();
  const mastered = Object.values(store.state.cards).filter(c => c.s >= 3).length;

  const cardsHtml = LECTURES.map(l => {
    const lItems = MCQS.filter(m => m.topicId === l.id);
    const lMastered = lItems.filter(i => store.state.cards[i.id]?.s >= 3).length;
    const lMistakes = lItems.filter(i => store.state.mistakes[i.id]).length;
    const pct = lItems.length ? Math.round((lMastered / lItems.length) * 100) : 0;
    return `
    <article class="unit-card">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <span class="pill pill-accent">${l.num}</span>
        <span class="mono" style="font-size:.72rem;color:var(--ink-muted)">${l.shortTitle}</span>
      </div>
      <h3 class="display" style="margin:2px 0 0;font-size:1.15rem">${l.title}</h3>
      <p style="margin:0;font-size:.84rem;color:var(--ink-secondary)">${l.summary}</p>
      <div class="ch-mastery-wrap">
        <div class="ch-mastery-track"><div class="ch-mastery-fill" style="width:${pct}%"></div></div>
        <div class="ch-mastery-meta mono">
          <span>${lMastered}/${lItems.length} mastered</span>
          <span>${recalledCount(store, CHECKS.filter(k => k.topic === l.id))}/${CHECKS.filter(k => k.topic === l.id).length} recalled</span>
          ${lMistakes ? `<span class="ch-mistake-tag">${lMistakes} mistake${lMistakes > 1 ? 's' : ''}</span>` : ''}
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
          <span class="archive-banner" style="margin-bottom:10px">2025–26 Archive · Update when new slides arrive</span>
          <h1 class="display" style="margin:0 0 6px;font-size:clamp(1.9rem,3.2vw,2.5rem);line-height:1.1">
            UGEA1881 · Everyday Chinese Medicine
          </h1>
          <p style="margin:0;color:var(--ink-secondary);font-size:.88rem">
            Herbal Formulation, Acupuncture &amp; Meridians, Bone Setting &amp; Tuina, Baduanjin / Mind-Body, CM vs WM
          </p>
        </div>
        <div style="display:flex;flex-direction:column;align-items:flex-end;gap:12px">
          <div class="hub-kpi-strip">
            <div class="hub-kpi-cell"><span class="hub-kpi-val">${due.length}</span><span class="hub-kpi-lbl">Due</span></div>
            <div class="hub-kpi-cell"><span class="hub-kpi-val">${mistakes.length}</span><span class="hub-kpi-lbl">Mistakes</span></div>
            <div class="hub-kpi-cell"><span class="hub-kpi-val">${mastered}/${ALL_IDS.length}</span><span class="hub-kpi-lbl">Mastered</span></div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn btn-primary" id="ov-open-studio">Open TCM Studio</button>
            <button class="btn btn-secondary" id="ov-open-prac">Practice Final MCQs</button>
          </div>
        </div>
      </section>
      ${renderRecallDueHtml(store, CHECKS)}
      ${renderPathHtml()}
      <div class="overview-grid">${cardsHtml}</div>
    </div>
  `;
  const refreshPath = mountPath(main, {
    store, course: 'ugea1881', checks: CHECKS, current: currentLecture,
    topics: LECTURES.map(t => {
      const items = MCQS.filter(i => i.topicId === t.id);
      return {
        id: t.id, no: t.num.startsWith('F') ? t.num : Number(t.num), title: t.title, questions: items.length,
        mastered: items.filter(i => store.state.cards[i.id]?.s >= 3).length,
        mistakes: items.filter(i => store.state.mistakes[i.id]).length
      };
    }),
    onOpen: (id, section) => { currentLecture = id; switchTab('study', { lecture: id, section }); },
    onPractice: (id) => switchTab('practice', { topic: id }),
    onExam: () => switchTab('practice')
  });
  mountRecallDue(main, { store, checks: CHECKS, onHudUpdate: () => { shell.updateHud(); refreshPath(); } });
  main.querySelector('#ov-open-studio').addEventListener('click', () => switchTab('studio'));
  main.querySelector('#ov-open-prac').addEventListener('click', () => switchTab('practice'));
  main.querySelectorAll('[data-open-lec]').forEach(b => b.addEventListener('click', () => { currentLecture = b.dataset.openLec; switchTab('study'); }));
  main.querySelectorAll('[data-drill-lec]').forEach(b => b.addEventListener('click', () => switchTab('practice', { topic: b.dataset.drillLec })));
}

function switchTab(tab, opts = {}) {
  cleanupStudyView();
  cleanupPracticeView();
  currentTab = tab;
  shell.setActiveTab(tab);

  if (!opts.fromHash) {
    if (tab === 'overview') syncHash('overview', opts.replace);
    else if (tab === 'study') syncHash(`lecture/${opts.lecture || currentLecture}${opts.section ? '/' + opts.section : ''}`, opts.replace);
    else if (tab === 'practice') syncHash(opts.topic && opts.topic !== 'all' ? `practice/${opts.topic}` : 'practice', opts.replace);
    else if (tab === 'studio') syncHash('studio', opts.replace);
  }

  if (tab === 'overview') renderOverview();
  else if (tab === 'study') {
    renderStudyView(main, {
      lectureId: opts.lecture || currentLecture,
      store,
      fromHref: opts.fromHref || null,
      fromLabel: opts.fromLabel || null,
      onSelectLecture: (lid) => { currentLecture = lid; switchTab('study', { lecture: lid }); },
      initialSection: opts.section || null,
      onHudUpdate: () => shell.updateHud(),
      onDrillLecture: (lid) => switchTab('practice', { topic: lid }),
      onOpenStudio: () => switchTab('studio')
    });
  } else if (tab === 'practice') {
    renderPracticeView(main, { store, topicFilter: opts.topic || 'all', onHudUpdate: () => shell.updateHud() });
  } else if (tab === 'studio') {
    renderStudioView(main);
  }
}

function handleHash() {
  const h = location.hash.replace(/^#/, '');
  if (!h || h === 'overview') { switchTab('overview', { fromHash: true }); return; }
  if (h.startsWith('lecture/')) {
    const [rest, qs] = h.slice(8).split('?');
    const [lecId, sec] = rest.split('/');
    currentLecture = lecId || 'L6';
    const from = new URLSearchParams(qs || '').get('from');
    let fromHref = null, fromLabel = null;
    if (from && from.includes(':')) {
      const [c, u] = from.split(':');
      fromHref = resolveCourseHref(c, u);
      fromLabel = `${c.toUpperCase()} ${u}`;
    }
    switchTab('study', { lecture: currentLecture, section: sec || null, fromHref, fromLabel, fromHash: true });
  } else if (h.startsWith('practice')) {
    switchTab('practice', { topic: h.split('/')[1] || 'all', fromHash: true });
  } else if (h === 'studio') {
    switchTab('studio', { fromHash: true });
  } else {
    switchTab('overview', { fromHash: true });
  }
}

window.addEventListener('hashchange', handleHash);
handleHash();
