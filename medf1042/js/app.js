// MEDF1042 Interprofessional Healthcare II — Outline Preview Router
import { mountShell, renderCrossLinksHtml } from '../../shared/js/shell.js';
import { openPdfExportModal } from '../../shared/js/pdf-export.js';
import { COURSE_INFO, SUBUNITS, SCHEDULE, ASSESSMENT, HUMANITIES_RUBRIC, MUSEUM_VENUES } from '../data/outline.js';

const main = document.getElementById('course-root');
let currentTab = 'overview';

const shell = mountShell({
  courseId: 'medf1042',
  activeTab: currentTab,
  store: null,
  tabs: [
    { id: 'overview', label: 'Overview' },
    { id: 'syllabus', label: 'Course Outline' },
    { id: 'assessment', label: 'Assessment' }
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
  const cards = SUBUNITS.map(s => `
    <article class="unit-card">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
        <span class="pill pill-accent">${s.num}</span>
        <span class="mono" style="font-size:.72rem;color:var(--ink-muted)">${s.hours}</span>
      </div>
      <h3 class="display" style="margin:2px 0 0;font-size:1.15rem">${s.title}</h3>
      <ul class="ip2-outcome-list">
        ${s.outcomes.slice(0, 3).map(o => `<li>${o}</li>`).join('')}
      </ul>
      <div style="margin-top:auto;padding-top:6px">
        <button class="btn btn-sm btn-secondary" data-go="syllabus">View Schedule →</button>
      </div>
    </article>
  `).join('');

  main.innerHTML = `
    <div class="ip2-shell">
      <section class="overview-hero">
        <div>
          <span class="archive-banner" style="margin-bottom:10px">2025–26 Outline Preview · Slides not yet provided</span>
          <h1 class="display" style="margin:0 0 6px;font-size:clamp(1.9rem,3.2vw,2.5rem);line-height:1.1">
            ${COURSE_INFO.code} · ${COURSE_INFO.title}
          </h1>
          <p style="margin:0;color:var(--ink-secondary);font-size:.9rem;max-width:680px">
            ${COURSE_INFO.overview}
          </p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
          <button class="btn btn-primary" data-go="syllabus">Course Outline</button>
          <button class="btn btn-secondary" data-go="assessment">Assessment Scheme</button>
        </div>
      </section>
      <div class="overview-grid">${cards}</div>
      ${renderCrossLinksHtml('medf1042', 'overview')}
    </div>
  `;
  main.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => switchTab(b.dataset.go)));
}

function renderSyllabus() {
  main.innerHTML = `
    <div class="ip2-shell">
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:12px;margin-bottom:16px">
        <div>
          <h1 class="display" style="margin:0 0 4px;font-size:1.85rem">Course Outline &amp; Schedule</h1>
          <p style="margin:0;color:var(--ink-secondary);font-size:.9rem">${COURSE_INFO.units} · ${COURSE_INFO.term}</p>
        </div>
        <button class="btn btn-sm btn-secondary" id="btn-export-outline">Download PDF</button>
      </div>

      <section class="ip2-panel">
        <h2 class="display" style="margin:0 0 10px;font-size:1.25rem">15-Week Teaching Schedule</h2>
        <div class="med-table-wrap">
          <table class="med-table">
            <thead><tr><th>Week</th><th>Subunit</th><th>Format</th><th>Topic</th></tr></thead>
            <tbody>
              ${SCHEDULE.map(r => `<tr><td class="mono" style="white-space:nowrap">${r.wk}</td><td class="mono">${r.unit}</td><td style="white-space:nowrap">${r.type}</td><td>${r.topic}</td></tr>`).join('')}
            </tbody>
          </table>
        </div>
        <div class="ip2-note-banner">Lecture notes and practice questions will be added once the 2026–27 slides are released.</div>
      </section>

      <section class="ip2-panel">
        <h2 class="display" style="margin:0 0 4px;font-size:1.25rem">Museum Visit Venues (Subunit III)</h2>
        <div class="ip2-visit-grid">
          ${MUSEUM_VENUES.map(v => `<div class="ip2-visit-card"><strong>${v.name}</strong><div style="color:var(--ink-secondary);font-size:.78rem;margin-top:3px">${v.note}</div></div>`).join('')}
        </div>
      </section>

      <section class="ip2-panel">
        <h2 class="display" style="margin:0 0 10px;font-size:1.25rem">Subunit Learning Outcomes</h2>
        ${SUBUNITS.map(s => `
          <div style="margin-bottom:12px">
            <strong style="font-size:.94rem">${s.num} · ${s.title}</strong>
            <span class="mono" style="font-size:.74rem;color:var(--ink-muted);margin-left:6px">${s.hours}</span>
            <ul class="ip2-outcome-list">${s.outcomes.map(o => `<li>${o}</li>`).join('')}</ul>
          </div>
        `).join('')}
      </section>
    </div>
  `;
  main.querySelector('#btn-export-outline').addEventListener('click', () => {
    openPdfExportModal({
      courseCode: 'MEDF1042',
      items: SUBUNITS.map(s => ({
        id: s.id,
        badge: s.num,
        title: s.title,
        summary: s.hours,
        outcomes: s.outcomes,
        radar: [],
        sections: [{ title: 'Learning Outcomes', cite: '2025–26 Outline', bullets: s.outcomes, figures: [] }],
        diagrams: [],
        callouts: []
      })),
      currentId: 'S1'
    });
  });
}

function renderAssessment() {
  main.innerHTML = `
    <div class="ip2-shell">
      <div style="margin-bottom:16px">
        <h1 class="display" style="margin:0 0 4px;font-size:1.85rem">Assessment Scheme</h1>
        <p style="margin:0;color:var(--ink-secondary);font-size:.9rem">Based on the official 2025–26 Course Outline &amp; Introduction (no written final exam).</p>
      </div>

      <section class="ip2-panel">
        <h2 class="display" style="margin:0 0 8px;font-size:1.25rem">Weighting Breakdown (100%)</h2>
        ${ASSESSMENT.map(a => `
          <div class="ip2-bar-row">
            <div><strong style="font-size:.9rem">${a.name}</strong></div>
            <div class="ip2-bar-track"><div class="ip2-bar-fill" style="width:${Math.min(100, a.weight * 2.2)}%"></div></div>
            <div class="mono" style="text-align:right;font-weight:700;color:var(--accent-ink)">${a.weight}%</div>
          </div>
          <p style="margin:4px 0 12px;font-size:.82rem;color:var(--ink-secondary)">${a.detail}</p>
        `).join('')}
      </section>

      <section class="ip2-panel">
        <h2 class="display" style="margin:0 0 8px;font-size:1.25rem">Humanities Group Assignment Rubric (40%)</h2>
        <div class="med-table-wrap">
          <table class="med-table">
            <thead><tr><th>Criterion</th><th>Weight</th></tr></thead>
            <tbody>
              ${HUMANITIES_RUBRIC.map(([c, w]) => `<tr><td>${c}</td><td class="mono">${w}</td></tr>`).join('')}
            </tbody>
          </table>
        </div>
        <div class="ip2-note-banner"><strong>Important Rule:</strong> No AI tools are permitted in the Humanities creative group work; only original work is accepted. Late submissions incur −5% per calendar day.</div>
      </section>
    </div>
  `;
}

function switchTab(tab, opts = {}) {
  currentTab = tab;
  shell.setActiveTab(tab);
  if (!opts.fromHash) syncHash(tab, opts.replace);
  if (tab === 'syllabus') renderSyllabus();
  else if (tab === 'assessment') renderAssessment();
  else renderOverview();
}

function handleHash() {
  const h = location.hash.replace(/^#/, '');
  if (h === 'syllabus') switchTab('syllabus', { fromHash: true });
  else if (h === 'assessment') switchTab('assessment', { fromHash: true });
  else switchTab('overview', { fromHash: true });
}

window.addEventListener('hashchange', handleHash);
handleHash();
