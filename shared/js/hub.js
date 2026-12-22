// Root CUHK MED Study Hub Renderer (Clean Course Launcher)
import { COURSES } from './registry.js';
import { CourseStore } from './fsrs.js';
import { mountShell } from './shell.js';
import { getSettings } from './settings.js';

mountShell({ courseId: 'hub' });

const root = document.getElementById('hub-root');

function getCourseStats(course) {
  if (course.status !== 'active') return null;
  const store = new CourseStore(course.storageKey, course.legacyKey);
  const cards = Object.values(store.state.cards || {});
  const due = store.getDueIds().length;
  const mistakes = store.getMistakeIds().length;
  const mastered = cards.filter(c => c.s >= 3).length;
  return { due, mistakes, mastered };
}

let topDueCourse = null;
let topDueCount = -1;
let topMistakeCourse = null;
let topMistakeCount = -1;

function renderCourseCard(c) {
  const showPractice = c.hasPractice !== false;
  const st = showPractice ? getCourseStats(c) : null;
  if (showPractice) {
    totalDue += st.due;
    totalMistakes += st.mistakes;
    totalMastered += st.mastered;
    if (st.due > topDueCount) { topDueCount = st.due; topDueCourse = c; }
    if (st.mistakes > topMistakeCount) { topMistakeCount = st.mistakes; topMistakeCourse = c; }
  }
  const sec = c.secondaryAction || { hash: '#study', label: 'Lectures & Labs' };
  return `
    <article class="course-feature-card" data-course="${c.id}">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
        <span class="pill pill-accent">${c.code}</span>
        <span class="mono" style="font-size:.76rem;color:var(--ink-muted)">${c.term}</span>
      </div>
      <h2 class="display" style="margin:2px 0 0;font-size:1.5rem">${c.title}</h2>
      <p style="margin:0;color:var(--ink-secondary);font-size:.9rem">${c.description}</p>
      <div class="mono" style="font-size:.76rem;padding:8px 10px;border-radius:6px;background:var(--bg-ground);border:1px solid var(--border-rule);color:var(--ink-secondary)">
        ${c.examSummary}
      </div>
      ${showPractice ? `
        <div style="display:flex;gap:14px;font-size:.8rem;color:var(--ink-secondary)" class="mono">
          <span><strong>${st.due}</strong> due</span>
          <span><strong>${st.mistakes}</strong> mistakes</span>
          <span><strong>${st.mastered}</strong> mastered</span>
        </div>
      ` : ''}
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:auto;padding-top:6px">
        <a class="btn btn-primary" href="${c.path}">Open ${c.code}</a>
        ${showPractice
          ? `<a class="btn btn-secondary" href="${c.path}#practice">Practice</a>`
          : c.hasLectures !== false
            ? `<a class="btn btn-secondary" href="${c.path}#lecture">Lecture</a>`
            : ''}
        <a class="btn btn-secondary" href="${c.path}${sec.hash}">${sec.label}</a>
      </div>
    </article>
  `;
}

const activeCourses = COURSES.filter(c => c.status === 'active');
let totalDue = 0;
let totalMistakes = 0;
let totalMastered = 0;

const term1Courses = activeCourses.filter(c => (c.termGroup || 'Term 1') === 'Term 1');
const term2Courses = activeCourses.filter(c => c.termGroup === 'Term 2');

const term1Cards = term1Courses.map(renderCourseCard).join('');
const term2Cards = term2Courses.map(renderCourseCard).join('');

const plannedCards = COURSES.filter(c => c.status === 'planned').map(c => `
  <div class="planned-row">
    <div style="display:flex;align-items:center;gap:10px;min-width:0">
      <span class="pill">${c.code}</span>
      <span style="font-weight:600;font-size:.92rem">${c.title}</span>
      <span style="font-size:.84rem;color:var(--ink-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${c.description}</span>
    </div>
    <span class="mono" style="font-size:.74rem;color:var(--ink-muted);flex-shrink:0">${c.term}</span>
  </div>
`).join('');

let resumeHtml = '';
try {
  const lv = JSON.parse(localStorage.getItem('med_last_visit_v1') || 'null');
  const match = lv && COURSES.find(c => c.id === lv.courseId && c.status === 'active');
  if (match && typeof lv.href === 'string' && lv.href.startsWith('/') && !lv.href.startsWith('//')) {
    resumeHtml = `
      <a class="hub-resume-bar" href="${lv.href}">
        <div style="display:flex;align-items:center;gap:10px;min-width:0">
          <span class="course-dot" style="background:${match.accent};width:10px;height:10px"></span>
          <div style="min-width:0">
            <div class="mono" style="font-size:.68rem;color:var(--ink-muted);text-transform:uppercase;letter-spacing:.05em">Continue Studying</div>
            <div style="font-weight:600;font-size:.94rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${match.code} · ${match.title}</div>
          </div>
        </div>
        <span class="btn btn-sm btn-secondary">Resume →</span>
      </a>
    `;
  }
} catch { /* ignore */ }

function buildCountdownHtml() {
  const dates = getSettings().examDates || {};
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const chips = Object.entries(dates).map(([cid, iso]) => {
    const dt = new Date(`${iso}T00:00:00`);
    const days = Math.round((dt - today) / 86400000);
    if (!Number.isFinite(days) || days < 0) return '';
    return `<span class="hub-countdown-chip">${days === 0 ? 'Today' : `${days}d`} · ${cid.toUpperCase()}</span>`;
  }).filter(Boolean);
  return chips.length ? `<div class="hub-countdown-row">${chips.join('')}</div>` : '';
}

const dueHref = topDueCourse ? `${topDueCourse.path}#practice` : '/medu1110/#practice';
const mistakeHref = topMistakeCourse ? `${topMistakeCourse.path}#practice` : '/medu1110/#practice';

root.innerHTML = `
  <div class="hub-container">
    <section class="hub-masthead">
      <div>
        <h1 class="display" style="font-size:clamp(2.25rem,4.2vw,3.15rem);margin:0 0 8px;line-height:1.06">
          CUHK Medicine
        </h1>
        <p style="max-width:620px;color:var(--ink-secondary);margin:0;font-size:.98rem">
          Lecture notes, exam practice, 3D anatomy &amp; interactive labs.
        </p>
        <div id="hub-countdown-host">${buildCountdownHtml()}</div>
      </div>
      <div class="hub-kpi-strip" aria-label="Study Queue Summary">
        <a class="hub-kpi-cell" href="${dueHref}" title="${topDueCourse ? `Open ${topDueCourse.code} practice (${topDueCount} due)` : 'Open practice'}"><span class="hub-kpi-val">${totalDue}</span><span class="hub-kpi-lbl">Due</span></a>
        <a class="hub-kpi-cell" href="${mistakeHref}" title="${topMistakeCourse ? `Open ${topMistakeCourse.code} mistakes (${topMistakeCount})` : 'Open practice'}"><span class="hub-kpi-val">${totalMistakes}</span><span class="hub-kpi-lbl">Mistakes</span></a>
        <div class="hub-kpi-cell"><span class="hub-kpi-val">${totalMastered}</span><span class="hub-kpi-lbl">Mastered</span></div>
      </div>
    </section>

    ${resumeHtml}

    <section style="margin-bottom:32px">
      <div style="display:flex;align-items:baseline;justify-content:space-between;margin-bottom:12px">
        <h2 class="display" style="margin:0;font-size:1.35rem">Year 1 · Term 1</h2>
        <span class="mono" style="font-size:.74rem;color:var(--ink-muted)">${term1Courses.length} courses · 2026–27</span>
      </div>
      <div class="overview-grid" style="grid-template-columns:repeat(auto-fit,minmax(320px,1fr))">
        ${term1Cards}
      </div>
    </section>

    <section style="margin-bottom:32px">
      <div style="display:flex;align-items:baseline;justify-content:space-between;margin-bottom:12px">
        <h2 class="display" style="margin:0;font-size:1.35rem">Year 1 · Term 2</h2>
        <span class="mono" style="font-size:.74rem;color:var(--ink-muted)">${term2Courses.length} courses · 2025–26 Archive</span>
      </div>
      <div class="overview-grid" style="grid-template-columns:repeat(auto-fit,minmax(320px,1fr))">
        ${term2Cards}
      </div>
    </section>

    ${plannedCards ? `
    <section>
      <div style="display:flex;align-items:baseline;justify-content:space-between;margin-bottom:10px">
        <h2 class="display" style="margin:0;font-size:1.3rem">Upcoming Courses</h2>
      </div>
      <div class="planned-list">${plannedCards}</div>
    </section>` : ''}
  </div>
`;

window.addEventListener('med:settingschange', () => {
  const host = document.getElementById('hub-countdown-host');
  if (host) host.innerHTML = buildCountdownHtml();
});
