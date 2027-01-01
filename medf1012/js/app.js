// MEDF1012 Course Router & Overview
import { COURSES, resolveCourseHref } from '../../shared/js/registry.js';
import { CourseStore } from '../../shared/js/fsrs.js';
import { mountShell } from '../../shared/js/shell.js';
import { LECTURES } from '../data/lectures-index.js';
import { MCQS } from '../data/mcqs.js';
import { SAQS } from '../data/saqs.js';
import { CHECKS, renderStudyView, cleanupStudyView } from './study-view.js';
import { mountRecallDue, recalledCount, renderRecallDueHtml } from '../../shared/js/recall.js';
import { mountPath, renderPathHtml } from '../../shared/js/path.js';
import { renderPracticeView, cleanupPracticeView } from './practice-view.js';
import { LAB_LIST, labId as resolveLab, mountPhysiologyLab } from './labs-engine.js';

const ALL_IDS = [...MCQS.map(m => m.id), ...SAQS.map(s => s.id)];
const courseMeta = COURSES.find(c => c.id === 'medf1012');
const store = new CourseStore(courseMeta.storageKey, courseMeta.legacyKey);
const main = document.getElementById('course-root');

let currentTab = 'overview';
let currentLecture = store.state.lastTopic || 'L1';
let activeLabCleanup = null;

const shell = mountShell({
  courseId: 'medf1012',
  activeTab: currentTab,
  store,
  tabs: [
    { id: 'overview', label: 'Overview' },
    { id: 'study', label: 'Lecture' },
    { id: 'practice', label: 'Practice' },
    { id: 'labs', label: 'Physiology Labs' }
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
    const lItems = [...MCQS.filter(m => m.topicId === l.id), ...SAQS.filter(s => s.topicId === l.id)];
    const lMastered = lItems.filter(i => store.state.cards[i.id]?.s >= 3).length;
    const lMistakes = lItems.filter(i => store.state.mistakes[i.id]).length;
    const mine = CHECKS.filter(k => k.topic === l.id);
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
          <span>${recalledCount(store, mine)}/${mine.length} recalled</span>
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
    <div style="max-width:1100px;margin:0 auto;padding:38px 20px 64px">
      <section class="overview-hero">
        <div>
          <span class="archive-banner" style="margin-bottom:10px">2025–26 Archive · Update when new slides arrive</span>
          <h1 class="display" style="margin:0 0 6px;font-size:clamp(1.9rem,3.2vw,2.5rem);line-height:1.1">
            MEDF1012 · Health Sciences II
          </h1>
          <p style="margin:0;color:var(--ink-secondary);font-size:.88rem">
            Neurophysiology, Thermoregulation, Hemodynamics, CVS, Body Fluids, Acid–Base, Respiration, GI &amp; Endocrine
          </p>
        </div>
        <div style="display:flex;flex-direction:column;align-items:flex-end;gap:12px">
          <div class="hub-kpi-strip">
            <div class="hub-kpi-cell"><span class="hub-kpi-val">${due.length}</span><span class="hub-kpi-lbl">Due</span></div>
            <div class="hub-kpi-cell"><span class="hub-kpi-val">${mistakes.length}</span><span class="hub-kpi-lbl">Mistakes</span></div>
            <div class="hub-kpi-cell"><span class="hub-kpi-val">${mastered}/${ALL_IDS.length}</span><span class="hub-kpi-lbl">Mastered</span></div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn btn-primary" id="ov-open-labs">Open Physiology Labs</button>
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
    store, course: 'medf1012', checks: CHECKS, current: currentLecture,
    topics: LECTURES.map(t => {
      const items = [...MCQS, ...SAQS].filter(i => i.topicId === t.id);
      return {
        id: t.id, no: Number(t.num), title: t.title, questions: items.length,
        mastered: items.filter(i => store.state.cards[i.id]?.s >= 3).length,
        mistakes: items.filter(i => store.state.mistakes[i.id]).length
      };
    }),
    onOpen: (id, section) => { currentLecture = id; switchTab('study', { lecture: id, section }); },
    onPractice: (id) => switchTab('practice', { topic: id }),
    onExam: () => switchTab('practice')
  });
  mountRecallDue(main, { store, checks: CHECKS, onHudUpdate: () => { shell.updateHud(); refreshPath(); } });
  main.querySelector('#ov-open-labs').addEventListener('click', () => switchTab('labs'));
  main.querySelector('#ov-open-lec').addEventListener('click', () => switchTab('study'));
  main.querySelectorAll('[data-open-lec]').forEach(b => b.addEventListener('click', () => { currentLecture = b.dataset.openLec; switchTab('study'); }));
  main.querySelectorAll('[data-drill-lec]').forEach(b => b.addEventListener('click', () => switchTab('practice', { topic: b.dataset.drillLec })));
}

function renderLabsHub(wanted = LAB_LIST[0].id) {
  if (activeLabCleanup) { activeLabCleanup(); activeLabCleanup = null; }
  const active = LAB_LIST.find(l => l.id === resolveLab(wanted))?.id || LAB_LIST[0].id;
  main.innerHTML = `
    <div class="phys-labs-shell">
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:12px;margin-bottom:16px">
        <div>
          <h1 class="display" style="margin:0 0 4px;font-size:1.85rem">Physiology models</h1>
          <p style="margin:0;color:var(--ink-secondary);font-size:.9rem">Every model from the lectures in one place. Each one has a question to answer.</p>
        </div>
        <div class="chapter-pill-rail" role="tablist" aria-label="Physiology Labs" style="max-width:100%;margin-bottom:0">
          ${LAB_LIST.map(l => `<button class="ch-pill ${l.id === active ? 'is-active' : ''}" data-pick-lab="${l.id}"><span class="mono" style="opacity:.75">${l.unit}</span> ${l.title}</button>`).join('')}
        </div>
      </div>
      <div id="phys-lab-host"></div>
    </div>
  `;
  const rail = main.querySelector('.chapter-pill-rail');
  const syncFade = (el) => {
    if (!el) return;
    el.classList.toggle('fade-left', el.scrollLeft > 4);
    el.classList.toggle('fade-right', el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };
  if (rail) {
    const pill = rail.querySelector('.is-active');
    rail.scrollLeft = pill ? pill.offsetLeft - rail.offsetLeft - (rail.clientWidth - pill.offsetWidth) / 2 : 0;
    syncFade(rail);
    rail.addEventListener('scroll', () => syncFade(rail), { passive: true });
  }
  activeLabCleanup = mountPhysiologyLab(main.querySelector('#phys-lab-host'), active);
  main.querySelectorAll('[data-pick-lab]').forEach(b => b.addEventListener('click', () => switchTab('labs', { lab: b.dataset.pickLab })));
}

function switchTab(tab, opts = {}) {
  if (tab !== 'labs' && activeLabCleanup) { activeLabCleanup(); activeLabCleanup = null; }
  cleanupStudyView();
  cleanupPracticeView();
  currentTab = tab;
  shell.setActiveTab(tab);

  if (!opts.fromHash) {
    if (tab === 'overview') syncHash('overview', opts.replace);
    else if (tab === 'study') syncHash(`lecture/${opts.lecture || currentLecture}${opts.section ? '/' + opts.section : ''}`, opts.replace);
    else if (tab === 'practice') {
      const m = opts.mode || 'all';
      const t = opts.topic && opts.topic !== 'all' ? `/${opts.topic}` : '';
      syncHash(m === 'all' && !t ? 'practice' : `practice/${m}${t}`, opts.replace);
    } else if (tab === 'labs') syncHash(opts.lab ? `labs/${opts.lab}` : 'labs', opts.replace);
  }

  if (tab === 'overview') renderOverview();
  else if (tab === 'study') {
    renderStudyView(main, {
      lectureId: opts.lecture || currentLecture,
      store,
      initialSection: opts.section || null,
      fromHref: opts.fromHref || null,
      fromLabel: opts.fromLabel || null,
      onSelectLecture: (lid) => { currentLecture = lid; switchTab('study', { lecture: lid }); },
      onHudUpdate: () => shell.updateHud(),
      onDrillLecture: (lid) => switchTab('practice', { topic: lid }),
      onOpenLab: (labId) => switchTab('labs', { lab: labId })
    });
  } else if (tab === 'practice') {
    renderPracticeView(main, { store, mode: opts.mode || 'all', topicFilter: opts.topic || 'all', onHudUpdate: () => shell.updateHud() });
  } else if (tab === 'labs') {
    renderLabsHub(opts.lab || LAB_LIST[0].id);
  }
}

function handleHash() {
  const h = location.hash.replace(/^#/, '');
  if (!h || h === 'overview') { switchTab('overview', { fromHash: true }); return; }
  if (h.startsWith('lecture/')) {
    const [rest, qs] = h.slice(8).split('?');
    const [lecId, sec] = rest.split('/');
    const params = new URLSearchParams(qs || '');
    currentLecture = lecId || 'L1';
    const from = params.get('from');
    let fromHref = null, fromLabel = null;
    if (from && from.includes(':')) {
      const [c, u] = from.split(':');
      fromHref = resolveCourseHref(c, u);
      fromLabel = `${c.toUpperCase()} ${u}`;
    }
    switchTab('study', { lecture: currentLecture, section: sec || null, fromHref, fromLabel, fromHash: true });
  } else if (h.startsWith('practice')) {
    const parts = h.split('/');
    switchTab('practice', { mode: parts[1] || 'all', topic: parts[2] || 'all', fromHash: true });
  } else if (h.startsWith('labs')) {
    const lab = h.startsWith('labs/') ? h.slice(5) : LAB_LIST[0].id;
    switchTab('labs', { lab, fromHash: true });
  } else if (h === 'study') {
    switchTab('study', { fromHash: true });
  } else {
    switchTab('overview', { fromHash: true });
  }
}

window.addEventListener('hashchange', handleHash);
handleHash();
