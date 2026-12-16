// Root CUHK MED Study Hub Renderer (Clean Course Launcher)
import { COURSES } from './registry.js';
import { CourseStore } from './fsrs.js';
import { mountShell } from './shell.js';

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

const activeCourses = COURSES.filter(c => c.status === 'active');
let totalDue = 0;
let totalMistakes = 0;
let totalMastered = 0;

const activeCards = activeCourses.map(c => {
  const st = getCourseStats(c);
  totalDue += st.due;
  totalMistakes += st.mistakes;
  totalMastered += st.mastered;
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
      <div style="display:flex;gap:14px;font-size:.8rem;color:var(--ink-secondary)" class="mono">
        <span><strong>${st.due}</strong> due</span>
        <span><strong>${st.mistakes}</strong> mistakes</span>
        <span><strong>${st.mastered}</strong> mastered</span>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:auto;padding-top:6px">
        <a class="btn btn-primary" href="${c.path}">Open ${c.code}</a>
        <a class="btn btn-secondary" href="${c.path}#practice">Practice</a>
        <a class="btn btn-secondary" href="${c.id === 'medu1110' ? `${c.path}#tools` : `${c.path}#study`}">${c.id === 'medu1110' ? '3D Atlas' : 'Lectures & Labs'}</a>
      </div>
    </article>
  `;
}).join('');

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

root.innerHTML = `
  <div class="hub-container">
    <section class="hub-masthead">
      <div>
        <span class="pill pill-accent">CUHK MBChB · Year 1</span>
        <h1 class="display" style="font-size:clamp(1.9rem,3.4vw,2.65rem);margin:8px 0 8px;line-height:1.12">
          Editorial Clinical Study Hub
        </h1>
        <p style="max-width:620px;color:var(--ink-secondary);margin:0;font-size:.98rem">
          Lecture-first &amp; exam-oriented workspaces for each course, backed by FSRS-4.5 active recall, past-paper radars, 3D anatomy &amp; molecular models, and physiological simulators.
        </p>
      </div>
      <div class="hub-kpi-strip" aria-label="Study Queue Summary">
        <div class="hub-kpi-cell"><span class="hub-kpi-val">${totalDue}</span><span class="hub-kpi-lbl">Due</span></div>
        <div class="hub-kpi-cell"><span class="hub-kpi-val">${totalMistakes}</span><span class="hub-kpi-lbl">Mistakes</span></div>
        <div class="hub-kpi-cell"><span class="hub-kpi-val">${totalMastered}</span><span class="hub-kpi-lbl">Mastered</span></div>
      </div>
    </section>

    <section class="overview-grid" style="grid-template-columns:repeat(auto-fit,minmax(320px,1fr));margin-bottom:36px">
      ${activeCards}
    </section>

    <section>
      <div style="display:flex;align-items:baseline;justify-content:space-between;margin-bottom:10px">
        <h2 class="display" style="margin:0;font-size:1.3rem">Upcoming Courses</h2>
        <span class="mono" style="font-size:.74rem;color:var(--ink-muted)">Extensible via shared/js/registry.js</span>
      </div>
      <div class="planned-list">${plannedCards}</div>
    </section>
  </div>
`;
