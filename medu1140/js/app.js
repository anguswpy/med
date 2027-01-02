// MEDU1140 Bioethics I — Router & Overview (3 Tabs ONLY: No Practice Tab)
import { mountShell } from '../../shared/js/shell.js';
import { MODULES } from '../data/lectures.js';
import { COURSES } from '../../shared/js/registry.js';
import { CourseStore } from '../../shared/js/fsrs.js';
import { CHECKS, renderStudyView, cleanupStudyView } from './study-view.js';
import { mountRecallDue, recalledCount, renderRecallDueHtml } from '../../shared/js/recall.js';
import { mountPath, renderPathHtml } from '../../shared/js/path.js';
import { renderStudioView } from './studio-view.js';

const main = document.getElementById('course-root');
let currentTab = 'overview';
const courseMeta = COURSES.find(c => c.id === 'medu1140');
const store = new CourseStore(courseMeta.storageKey, courseMeta.legacyKey);
let currentModule = store.state.lastTopic || 'M1';

const shell = mountShell({
  courseId: 'medu1140',
  activeTab: currentTab,
  store,
  tabs: [
    { id: 'overview', label: 'Overview' },
    { id: 'study', label: 'Lecture' },
    { id: 'studio', label: 'Ethics Studio' }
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
  const cardsHtml = MODULES.map(m => `
    <article class="unit-card">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <span class="pill pill-accent">${m.num}</span>
        <span class="mono" style="font-size:.72rem;color:var(--ink-muted)">${m.shortTitle}</span>
      </div>
      <h3 class="display" style="margin:2px 0 0;font-size:1.15rem">${m.title}</h3>
      <p style="margin:0;font-size:.84rem;color:var(--ink-secondary)">${m.summary}</p>
      <div style="display:flex;gap:8px;margin-top:auto;padding-top:6px">
        <button class="btn btn-sm btn-primary" data-open-mod="${m.id}">Lecture</button>
        <button class="btn btn-sm btn-secondary" data-open-case="${m.caseId}">Case Studio</button>
      </div>
    </article>
  `).join('');

  main.innerHTML = `
    <div class="study-overview-wide" style="max-width:1100px;margin:0 auto;padding:38px 20px 64px">
      <section class="overview-hero">
        <div>
          <span class="pill pill-accent" style="margin-bottom:10px">Pass/Fail GE · No Term Exam</span>
          <h1 class="display" style="margin:0 0 6px;font-size:clamp(1.9rem,3.2vw,2.5rem);line-height:1.1">
            MEDU1140 · Bioethics I
          </h1>
          <p style="margin:0;color:var(--ink-secondary);font-size:.88rem">
            Four Principles, Dementia Feeding, Autonomy &amp; Refusal, Resource Allocation, Implicit Bias, Moral Theories &amp; Confidentiality
          </p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
          <button class="btn btn-primary" id="ov-open-studio">Open Ethics Studio</button>
          <button class="btn btn-secondary" id="ov-open-lec">Continue Lecture</button>
        </div>
      </section>
      ${renderRecallDueHtml(store, CHECKS)}
      ${renderPathHtml()}
      <div class="overview-grid">${cardsHtml}</div>
    </div>
  `;
  const refreshPath = mountPath(main, {
    store, course: 'medu1140', checks: CHECKS, current: currentModule,
    topics: MODULES.map(t => ({ id: t.id, no: Number(t.num), title: t.title })),
    onOpen: (id, section) => { currentModule = id; switchTab('study', { module: id, section }); },
    practiceLabel: 'Case',
    end: ['Ethics Studio', 'Work through a full case'],
    onPractice: (id) => switchTab('studio', { caseId: MODULES.find(m => m.id === id).caseId }),
    onExam: () => switchTab('studio')
  });
  mountRecallDue(main, { store, checks: CHECKS, onHudUpdate: () => { shell.updateHud(); refreshPath(); } });
  main.querySelector('#ov-open-studio').addEventListener('click', () => switchTab('studio'));
  main.querySelector('#ov-open-lec').addEventListener('click', () => switchTab('study'));
  main.querySelectorAll('[data-open-mod]').forEach(b => b.addEventListener('click', () => { currentModule = b.dataset.openMod; switchTab('study'); }));
  main.querySelectorAll('[data-open-case]').forEach(b => b.addEventListener('click', () => switchTab('studio', { caseId: b.dataset.openCase })));
}

function switchTab(tab, opts = {}) {
  cleanupStudyView();
  currentTab = tab;
  shell.setActiveTab(tab);

  if (!opts.fromHash) {
    if (tab === 'overview') syncHash('overview', opts.replace);
    else if (tab === 'study') syncHash(`lecture/${opts.module || currentModule}${opts.section ? '/' + opts.section : ''}`, opts.replace);
    else if (tab === 'studio') syncHash(opts.caseId ? `studio/${opts.caseId}` : 'studio', opts.replace);
  }

  if (tab === 'overview') renderOverview();
  else if (tab === 'study') {
    renderStudyView(main, {
      moduleId: opts.module || currentModule,
      store,
      initialSection: opts.section || null,
      onHudUpdate: () => shell.updateHud(),
      fromHref: opts.fromHref || null,
      fromLabel: opts.fromLabel || null,
      onSelectModule: (mid) => { currentModule = mid; switchTab('study', { module: mid }); },
      onOpenCase: (cid) => switchTab('studio', { caseId: cid })
    });
  } else if (tab === 'studio') {
    renderStudioView(main, {
      initialCaseId: opts.caseId || null,
      onCaseChange: (cid) => syncHash(`studio/${cid}`, true)
    });
  }
}

function handleHash() {
  const h = location.hash.replace(/^#/, '');
  if (!h || h === 'overview') { switchTab('overview', { fromHash: true }); return; }
  if (h.startsWith('lecture/')) {
    const [rest, qs] = h.slice(8).split('?');
    const [modId, sec] = rest.split('/');
    currentModule = modId || 'M1';
    const from = new URLSearchParams(qs || '').get('from');
    let fromHref = null, fromLabel = null;
    if (from && from.includes(':')) {
      const [c, u] = from.split(':');
      fromHref = `/${c}/#${c === 'medu1110' || c === 'medu1131' ? 'unit' : 'lecture'}/${u}`;
      fromLabel = `${c.toUpperCase()} ${u}`;
    }
    switchTab('study', { module: currentModule, section: sec || null, fromHref, fromLabel, fromHash: true });
  } else if (h === 'lecture' || h === 'study') {
    switchTab('study', { module: currentModule, fromHash: true });
  } else if (h.startsWith('studio')) {
    switchTab('studio', { caseId: h.split('/')[1] || null, fromHash: true });
  } else {
    switchTab('overview', { fromHash: true });
  }
}

window.addEventListener('hashchange', handleHash);
handleHash();
