// MEDF1041 Course Router & Overview
import { COURSES, resolveCourseHref } from '../../shared/js/registry.js';
import { CourseStore } from '../../shared/js/fsrs.js';
import { mountShell } from '../../shared/js/shell.js';
import { MODULES } from '../data/modules.js';
import { MCQS } from '../data/mcqs.js';
import { FLASHCARDS } from '../data/flashcards.js';
import { CHECKS, renderStudyView, cleanupStudyView } from './study-view.js';
import { mountRecallDue, recalledCount, renderRecallDueHtml } from '../../shared/js/recall.js';
import { mountPath, renderPathHtml } from '../../shared/js/path.js';
import { renderPracticeView, cleanupPracticeView } from './practice-view.js';
import { LAB_LIST, mountVisualLab } from './visual-lab.js';

const ALL_IDS = [...MCQS.map(m => m.id), ...FLASHCARDS.map(f => f.id)];
const courseMeta = COURSES.find(c => c.id === 'medf1041');
const store = new CourseStore(courseMeta.storageKey, courseMeta.legacyKey);
const main = document.getElementById('course-root');

let currentTab = 'overview';
let currentLecture = store.state.lastTopic || 'L1';
let activeLabCleanup = null;

const shell = mountShell({
  courseId: 'medf1041',
  activeTab: currentTab,
  store,
  tabs: [
    { id: 'overview', label: 'Overview' },
    { id: 'study', label: 'Lecture' },
    { id: 'practice', label: 'Practice' },
    { id: 'lab', label: 'Visual Lab' }
  ],
  onTabChange: (tab) => switchTab(tab)
});

function syncHash(hash, replace = false) {
  const next = hash ? `#${hash}` : '';
  if (location.hash === next) return;
  try { history[replace ? 'replaceState' : 'pushState'](null, '', next || location.pathname + location.search); }
  catch { if (next) location.hash = next; }
}

function teardownViews() {
  if (activeLabCleanup) { activeLabCleanup(); activeLabCleanup = null; }
  cleanupStudyView();
  cleanupPracticeView();
}

function renderOverview() {
  const due = store.getDueIds(ALL_IDS);
  const mistakes = store.getMistakeIds();
  const mastered = Object.values(store.state.cards).filter(c => c.s >= 3).length;

  const cardsHtml = MODULES.map(m => {
    const mItems = MCQS.filter(q => q.lecture === m.id);
    const mMastered = mItems.filter(i => store.state.cards[i.id]?.s >= 3).length;
    const mMistakes = mItems.filter(i => store.state.mistakes[i.id]).length;
    const pct = mItems.length ? Math.round((mMastered / mItems.length) * 100) : 0;
    return `
    <article class="unit-card">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
        <span class="pill pill-accent">${m.num}</span>
        <span class="mono" style="font-size:.72rem;color:var(--ink-muted)">${m.weight} exam weight</span>
      </div>
      <h3 class="display" style="margin:2px 0 0;font-size:1.15rem">${m.title}</h3>
      <p style="margin:0;font-size:.84rem;color:var(--ink-secondary)">${m.flow.join(' → ')}</p>
      <div class="ch-mastery-wrap">
        <div class="ch-mastery-track"><div class="ch-mastery-fill" style="width:${pct}%"></div></div>
        <div class="ch-mastery-meta mono">
          <span>${mMastered}/${mItems.length} mastered</span>
          <span>${recalledCount(store, CHECKS.filter(k => k.topic === m.id))}/${CHECKS.filter(k => k.topic === m.id).length} recalled</span>
          ${mMistakes ? `<span class="ch-mistake-tag">${mMistakes} mistake${mMistakes > 1 ? 's' : ''}</span>` : ''}
        </div>
      </div>
      <div style="display:flex;gap:8px;margin-top:auto;padding-top:6px">
        <button class="btn btn-sm btn-primary" data-open-lec="${m.id}">Lecture</button>
        <button class="btn btn-sm btn-secondary" data-drill-lec="${m.id}">Practice</button>
      </div>
    </article>`;
  }).join('');

  main.innerHTML = `
    <div class="study-overview-wide" style="max-width:1100px;margin:0 auto;padding:38px 20px 64px">
      <section class="overview-hero">
        <div>
          <h1 class="display" style="margin:0 0 6px;font-size:clamp(1.9rem,3.2vw,2.5rem);line-height:1.1">
            MEDF1041 · Interprofessional Healthcare I
          </h1>
          <p style="margin:0;color:var(--ink-secondary);font-size:.88rem">
            Foundations &amp; EBM, Teamwork, Communication, Vitals, TCM &amp; Safety, Asepsis, CPR &amp; AED, Allied Health
          </p>
        </div>
        <div style="display:flex;flex-direction:column;align-items:flex-end;gap:12px">
          <div class="hub-kpi-strip">
            <div class="hub-kpi-cell"><span class="hub-kpi-val">${due.length}</span><span class="hub-kpi-lbl">Due</span></div>
            <div class="hub-kpi-cell"><span class="hub-kpi-val">${mistakes.length}</span><span class="hub-kpi-lbl">Mistakes</span></div>
            <div class="hub-kpi-cell"><span class="hub-kpi-val">${mastered}/${ALL_IDS.length}</span><span class="hub-kpi-lbl">Mastered</span></div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn btn-primary" id="ov-open-lab">Open Visual Lab</button>
            <button class="btn btn-secondary" id="ov-open-lec">Continue Lecture</button>
            <button class="btn btn-secondary" id="ov-open-prac">Practice MCQs</button>
          </div>
        </div>
      </section>
      ${renderRecallDueHtml(store, CHECKS)}
      ${renderPathHtml()}
      <div class="overview-grid">${cardsHtml}</div>
    </div>
  `;

  const refreshPath = mountPath(main, {
    store, course: 'medf1041', checks: CHECKS, current: currentLecture,
    topics: MODULES.map(t => {
      const items = MCQS.filter(i => i.lecture === t.id);
      return {
        id: t.id, no: Number(t.num), title: t.title, questions: items.length,
        mastered: items.filter(i => store.state.cards[i.id]?.s >= 3).length,
        mistakes: items.filter(i => store.state.mistakes[i.id]).length
      };
    }),
    onOpen: (id, section) => { currentLecture = id; switchTab('study', { lecture: id, section }); },
    onPractice: (id) => switchTab('practice', { mode: 'mcq', topic: id }),
    onExam: () => switchTab('practice', { mode: 'mcq' })
  });
  mountRecallDue(main, { store, checks: CHECKS, onHudUpdate: () => { shell.updateHud(); refreshPath(); } });
  main.querySelector('#ov-open-lab').addEventListener('click', () => switchTab('lab'));
  main.querySelector('#ov-open-lec').addEventListener('click', () => switchTab('study'));
  main.querySelector('#ov-open-prac').addEventListener('click', () => switchTab('practice', { mode: 'mcq' }));
  main.querySelectorAll('[data-open-lec]').forEach(b => b.addEventListener('click', () => { currentLecture = b.dataset.openLec; switchTab('study'); }));
  main.querySelectorAll('[data-drill-lec]').forEach(b => b.addEventListener('click', () => switchTab('practice', { mode: 'mcq', topic: b.dataset.drillLec })));
}

function renderLabsHub(labId = LAB_LIST[0].id) {
  if (activeLabCleanup) { activeLabCleanup(); activeLabCleanup = null; }
  const active = LAB_LIST.find(l => l.id === labId) ? labId : LAB_LIST[0].id;
  main.innerHTML = `
    <div class="ip-labs-shell">
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:12px;margin-bottom:16px">
        <div>
          <h1 class="display" style="margin:0 0 4px;font-size:1.85rem">Visual Lab</h1>
          <p style="margin:0;color:var(--ink-secondary);font-size:.9rem">Seven short practice tools, one for each skill in the lectures.</p>
        </div>
        <div class="chapter-pill-rail" role="tablist" aria-label="Visual Lab Simulators" style="max-width:100%">
          ${LAB_LIST.map(l => `<button class="ch-pill ${l.id === active ? 'is-active' : ''}" data-pick-lab="${l.id}"><span class="mono" style="opacity:.75">${l.unit}</span> ${l.title}</button>`).join('')}
        </div>
      </div>
      <div id="ip-lab-host"></div>
    </div>
  `;
  const rail = main.querySelector('.chapter-pill-rail'), pill = rail?.querySelector('.is-active');
  if (pill) rail.scrollLeft = pill.offsetLeft - rail.offsetLeft - (rail.clientWidth - pill.offsetWidth) / 2;
  activeLabCleanup = mountVisualLab(main.querySelector('#ip-lab-host'), active);
  main.querySelectorAll('[data-pick-lab]').forEach(b => b.addEventListener('click', () => switchTab('lab', { lab: b.dataset.pickLab })));
}

function switchTab(tab, opts = {}) {
  teardownViews();
  currentTab = tab;
  shell.setActiveTab(tab);

  if (!opts.fromHash) {
    if (tab === 'overview') syncHash('overview', opts.replace);
    else if (tab === 'study') syncHash(`lecture/${opts.lecture || currentLecture}${opts.section ? '/' + opts.section : ''}`, opts.replace);
    else if (tab === 'practice') {
      const m = opts.mode || 'mcq';
      const t = opts.topic && opts.topic !== 'all' ? `/${opts.topic}` : '';
      syncHash(m === 'mcq' && !t ? 'practice' : `practice/${m}${t}`, opts.replace);
    } else if (tab === 'lab') syncHash(opts.lab ? `lab/${opts.lab}` : 'lab', opts.replace);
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
      onDrillLecture: (lid) => switchTab('practice', { mode: 'mcq', topic: lid }),
      onOpenLab: (labId) => switchTab('lab', { lab: labId })
    });
  } else if (tab === 'practice') {
    renderPracticeView(main, {
      store,
      mode: opts.mode || 'mcq',
      topicFilter: opts.topic || 'all',
      onHudUpdate: () => shell.updateHud(),
      onModeChange: (m) => syncHash(m === 'mcq' ? 'practice' : `practice/${m}`, true)
    });
  } else if (tab === 'lab') {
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
  } else if (h === 'cards') {
    switchTab('practice', { mode: 'cards', fromHash: true });
  } else if (h.startsWith('practice')) {
    const parts = h.split('/');
    switchTab('practice', { mode: parts[1] === 'cards' ? 'cards' : 'mcq', topic: parts[2] || 'all', fromHash: true });
  } else if (h.startsWith('lab')) {
    const lab = h.startsWith('lab/') ? h.slice(4) : LAB_LIST[0].id;
    switchTab('lab', { lab, fromHash: true });
  } else if (h === 'study') {
    switchTab('study', { fromHash: true });
  } else {
    switchTab('overview', { fromHash: true });
  }
}

window.addEventListener('hashchange', handleHash);
handleHash();
