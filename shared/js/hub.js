// Root CUHK MED Study Hub Renderer
import { COURSES, CROSS_LINKS } from './registry.js';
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
  return { due, mistakes, mastered, reviewed: cards.length, xpToday: store.state.xpToday || 0 };
}

const activeCards = COURSES.filter(c => c.status === 'active').map(c => {
  const st = getCourseStats(c);
  return `
    <article class="unit-card" style="border-top:4px solid ${c.accent}">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
        <span class="pill" style="background:color-mix(in srgb, ${c.accent} 14%, transparent);color:${c.accent}">${c.code}</span>
        <span class="mono" style="font-size:.76rem;color:var(--ink-muted)">${c.term}</span>
      </div>
      <h2 class="display" style="margin:4px 0 0;font-size:1.5rem">${c.title}</h2>
      <p style="margin:0;color:var(--ink-secondary);font-size:.9rem">${c.description}</p>
      <div class="mono" style="font-size:.76rem;padding:8px 10px;border-radius:6px;background:var(--bg-ground);color:var(--ink-secondary)">
        ${c.examSummary}
      </div>
      <div style="display:flex;gap:12px;font-size:.8rem;color:var(--ink-secondary)" class="mono">
        <span>${st.due} due</span>
        <span>${st.mistakes} mistakes</span>
        <span>${st.mastered} mastered</span>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:auto;padding-top:6px">
        <a class="btn btn-primary" style="background:${c.accent}" href="${c.path}">Open ${c.code}</a>
        <a class="btn btn-secondary" href="${c.path}#practice">Exam Practice</a>
        <a class="btn btn-secondary" href="${c.path}#tools">${c.id === 'medu1110' ? '3D Atlas & Labs' : '3D & 2D Labs'}</a>
      </div>
    </article>
  `;
}).join('');

const plannedCards = COURSES.filter(c => c.status === 'planned').map(c => `
  <article class="unit-card" style="opacity:.72;border-style:dashed">
    <div style="display:flex;justify-content:space-between;align-items:center">
      <span class="pill">${c.code}</span>
      <span class="mono" style="font-size:.74rem;color:var(--ink-muted)">${c.term}</span>
    </div>
    <h3 class="display" style="margin:2px 0 0;font-size:1.2rem">${c.title}</h3>
    <p style="margin:0;font-size:.85rem;color:var(--ink-secondary)">${c.description}</p>
  </article>
`).join('');

const crossRows = CROSS_LINKS.map(l => `
  <div class="unit-card" style="gap:6px">
    <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap">
      <a href="/medu1110/#unit/${l.medu.unit}" style="font-weight:600;font-size:.86rem;color:#145E6E">${l.medu.label}</a>
      <span style="color:var(--ink-muted)">↔</span>
      <a href="/medf1010/#lecture/${l.medf.topic}" style="font-weight:600;font-size:.86rem;color:#6B2146">${l.medf.label}</a>
    </div>
    <div style="font-size:.84rem;color:var(--ink-secondary)">${l.why}</div>
  </div>
`).join('');

root.innerHTML = `
  <div style="max-width:1120px;margin:0 auto;padding:32px 20px 64px">
    <section style="margin-bottom:28px">
      <span class="pill pill-accent">CUHK MBChB · Year 1</span>
      <h1 class="display" style="font-size:clamp(1.9rem,3.4vw,2.7rem);margin:8px 0 8px;line-height:1.15">
        Editorial Clinical Study Hub
      </h1>
      <p style="max-width:680px;color:var(--ink-secondary);margin:0;font-size:1rem">
        Lecture-notes-first & exam-oriented workspaces for each course, backed by FSRS-4.5 active recall, past-paper radars, 3D anatomy & molecular models, and physiological simulators.
      </p>
    </section>

    <section class="overview-grid" style="grid-template-columns:repeat(auto-fit,minmax(320px,1fr));margin-bottom:36px">
      ${activeCards}
    </section>

    <section style="margin-bottom:36px">
      <div style="display:flex;align-items:baseline;justify-content:space-between;margin-bottom:12px">
        <h2 class="display" style="margin:0;font-size:1.45rem">Macro ↔ Micro Cross-Course Bridges</h2>
        <span class="mono" style="font-size:.76rem;color:var(--ink-muted)">MEDU1110 ↔ MEDF1010</span>
      </div>
      <div class="overview-grid">${crossRows}</div>
    </section>

    <section>
      <div style="display:flex;align-items:baseline;justify-content:space-between;margin-bottom:12px">
        <h2 class="display" style="margin:0;font-size:1.35rem">Upcoming Courses</h2>
        <span class="mono" style="font-size:.76rem;color:var(--ink-muted)">Extensible via shared/js/registry.js</span>
      </div>
      <div class="overview-grid">${plannedCards}</div>
    </section>
  </div>
`;
