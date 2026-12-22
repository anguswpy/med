// MEDU1131 Study View: Edge-Fading Unit Rail, Real Micrographs, Spot Debriefing Traps & Export PDF
import { UNITS, UNITS_BY_ID } from '../data/units-index.js';
import { renderCrossLinksHtml, renderLecturePagerHtml, openLightbox } from '../../shared/js/shell.js';
import { formatStudyText } from '../../shared/js/format.js';
import { openPdfExportModal } from '../../shared/js/pdf-export.js';
import { renderModeToggleHtml, renderLearnPrimerHtml, bindModeToggle } from '../../shared/js/learn-mode.js';

let recallHide = false;
let activePaneEl = null;
let activeBlurBtnEl = null;
let activeScrollHandler = null;
let keyHandler = null;
let lastRailScrollLeft = null;

export function cleanupStudyView() {
  if (keyHandler) { document.removeEventListener('keydown', keyHandler); keyHandler = null; }
  if (activeScrollHandler) { window.removeEventListener('scroll', activeScrollHandler); activeScrollHandler = null; }
  activePaneEl = null;
  activeBlurBtnEl = null;
}

export function renderStudyView(container, { unitId = '01', store, onSelectUnit, onPracticeUnit, onOpenLab, initialSection = null, fromHref = null, fromLabel = null }) {
  const unit = UNITS_BY_ID[unitId] || UNITS[0];
  store.state.lastTopic = unit.id;
  store.save();

  const chapterStripHtml = UNITS.map(u => `
    <button class="ch-pill ${u.id === unit.id ? 'is-active' : ''}" data-unit="${u.id}">
      <span class="mono" style="font-size:.74rem;opacity:.8">${u.id}</span>
      <span>${u.shortTitle}</span>
    </button>
  `).join('');

  const sectionsHtml = (unit.sections || []).map(sec => `
    <section class="note-section">
      <div class="note-section-head">
        <h3 class="note-section-title">${sec.title}</h3>
        ${sec.cite ? `<span class="note-cite">${sec.cite}</span>` : ''}
      </div>
      <ul class="note-bullets">
        ${(sec.bullets || []).map(b => `<li>${formatStudyText(b)}</li>`).join('')}
      </ul>
    </section>
  `).join('');

  const figsHtml = (unit.figures || []).length ? `
    <section class="note-section" id="sec-figures">
      <h3 class="note-section-title" style="margin-bottom:10px">Photomicrographs &amp; Slides</h3>
      <div class="figures-grid">
        ${unit.figures.map(f => `
          <div class="figure-tile" data-zoom-src="${f.src}" data-zoom-cap="${f.caption}">
            <img src="${f.src}" alt="${f.caption}" loading="lazy" decoding="async" />
            <div class="figure-caption">${f.caption}</div>
          </div>
        `).join('')}
      </div>
    </section>
  ` : '';

  const tablesHtml = (unit.tables || []).map(tbl => `
    <section class="note-section" id="sec-tables">
      <h3 class="note-section-title" style="margin-bottom:8px">${tbl.title}</h3>
      <div class="med-table-wrap">
        <table class="med-table">
          <thead><tr>${tbl.headers.map(h => `<th>${h}</th>`).join('')}</tr></thead>
          <tbody>${tbl.rows.map(r => `<tr>${r.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody>
        </table>
      </div>
    </section>
  `).join('');

  const prevRail = container.querySelector('.chapter-pill-rail');
  if (prevRail) lastRailScrollLeft = prevRail.scrollLeft;

  container.innerHTML = `
    <div class="read-progress-track"><div class="read-progress-fill" id="medu1131-read-prog"></div></div>
    <div class="course-main">
      <div class="lecture-pane ${recallHide ? 'recall-hide' : ''}" id="medu1131-lecture-pane">
        <div class="lecture-inner" style="max-width:920px">
          <div class="chapter-pill-rail" role="navigation" aria-label="MEDU1131 Units">
            ${chapterStripHtml}
          </div>

          ${fromHref ? `<div class="lec-eyebrow"><a class="pill pill-ochre" href="${fromHref}">← Back to ${fromLabel}</a></div>` : ''}
          <div class="lec-title-row">
            <span class="lec-title-badge" aria-label="Unit ${unit.id}">${unit.id}</span>
            <h1 class="lec-title">${unit.title}</h1>
          </div>
          <p class="lec-sub">${unit.tagline}</p>

          <div class="sec-jump-strip">
            <button class="sec-jump-pill" data-jump="#sec-notes">Notes</button>
            ${unit.slideGuide ? `<button class="sec-jump-pill" data-jump="#sec-slideguide">Slide ID Guide</button>` : ''}
            <button class="sec-jump-pill" data-jump="#sec-figures">Micrographs</button>
            ${(unit.tables || []).length ? `<button class="sec-jump-pill" data-jump="#sec-tables">Tables</button>` : ''}
            <button class="sec-jump-pill" data-jump="#sec-traps">Spot Traps</button>
            ${renderModeToggleHtml()}
            <button class="btn btn-sm ${recallHide ? 'btn-primary' : 'btn-secondary'}" id="btn-blur-toggle" style="margin-left:auto">
              ${recallHide ? 'Reveal Key Terms [B]' : 'Hide Key Terms [B]'}
            </button>
            <button class="btn btn-sm btn-secondary" id="btn-open-spot">Spot Test</button>
            <button class="btn btn-sm btn-secondary" id="btn-export-pdf">Export PDF</button>
            <button class="btn btn-sm btn-primary" id="btn-quiz-unit">Practice ${unit.id}</button>
          </div>

          ${renderLearnPrimerHtml('medu1131', unit.id)}

          <div id="sec-notes">${sectionsHtml}</div>
          ${unit.slideGuide ? `
            <details class="deep-dive-drawer" id="sec-slideguide">
              <summary>
                <span class="deep-dive-summary-left">
                  <span class="deep-dive-tag">Slide ID Guide</span>
                  <span>${unit.slideGuide.title}</span>
                </span>
                <span class="deep-dive-chev" aria-hidden="true">▾</span>
              </summary>
              <div class="deep-dive-body">
                <ol class="deep-dive-steps">
                  ${(unit.slideGuide.steps || []).map(st => `<li>${formatStudyText(st)}</li>`).join('')}
                </ol>
              </div>
            </details>
          ` : ''}
          ${figsHtml}
          ${tablesHtml}
          ${unit.traps ? `
            <section class="callout-card is-trap" id="sec-traps">
              <div class="callout-title" style="color:var(--crimson)">Spot Test Debriefing Trap</div>
              <p style="margin:0;font-size:.9rem;line-height:1.58">${formatStudyText(unit.traps)}</p>
            </section>
          ` : ''}
          ${renderLecturePagerHtml(UNITS, unit.id, u => `${u.id} · ${u.shortTitle}`)}
          ${renderCrossLinksHtml('medu1131', unit.id)}
        </div>
      </div>
    </div>
  `;

  cleanupStudyView();
  const pane = container.querySelector('#medu1131-lecture-pane');
  bindModeToggle(container);
  activePaneEl = pane;
  activeBlurBtnEl = container.querySelector('#btn-blur-toggle');
  keyHandler = (e) => {
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
    if (e.key.toLowerCase() === 'b' && activePaneEl) {
      recallHide = !recallHide;
      activePaneEl.classList.toggle('recall-hide', recallHide);
      if (activeBlurBtnEl) activeBlurBtnEl.textContent = recallHide ? 'Reveal Key Terms [B]' : 'Hide Key Terms [B]';
    }
  };
  document.addEventListener('keydown', keyHandler);
  container.querySelectorAll('[data-pager-id]').forEach(b => b.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    onSelectUnit(b.dataset.pagerId);
  }));

  container.querySelectorAll('[data-unit]').forEach(b => b.addEventListener('click', () => onSelectUnit(b.dataset.unit)));

  const rail = container.querySelector('.chapter-pill-rail');
  const activePill = rail?.querySelector('.ch-pill.is-active');
  const syncRailFade = (el) => {
    if (!el) return;
    el.classList.toggle('fade-left', el.scrollLeft > 4);
    el.classList.toggle('fade-right', el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };
  if (rail) {
    if (lastRailScrollLeft !== null) {
      rail.scrollLeft = lastRailScrollLeft;
      if (activePill) {
        const left = activePill.offsetLeft;
        const right = left + activePill.offsetWidth;
        if (left < rail.scrollLeft + 12 || right > rail.scrollLeft + rail.clientWidth - 12) {
          rail.scrollTo({ left: Math.max(0, left - (rail.clientWidth - activePill.offsetWidth) / 2), behavior: 'smooth' });
        }
      }
    } else if (activePill) {
      rail.scrollLeft = Math.max(0, activePill.offsetLeft - (rail.clientWidth - activePill.offsetWidth) / 2);
    }
    lastRailScrollLeft = rail.scrollLeft;
    syncRailFade(rail);
    rail.addEventListener('scroll', () => { lastRailScrollLeft = rail.scrollLeft; syncRailFade(rail); }, { passive: true });
  }

  container.querySelectorAll('[data-jump]').forEach(b => b.addEventListener('click', () => {
    const secId = b.dataset.jump.replace(/^#/, '');
    const target = container.querySelector(b.dataset.jump);
    if (target && target.tagName === 'DETAILS') target.open = true;
    try { history.replaceState(null, '', `#unit/${unit.id}/${secId}`); } catch { /* ignore */ }
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }));
  if (initialSection) {
    requestAnimationFrame(() => container.querySelector(`#${initialSection}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  }

  container.querySelectorAll('[data-zoom-src]').forEach(t => t.addEventListener('click', () => openLightbox(t.dataset.zoomSrc, t.dataset.zoomCap)));

  activeBlurBtnEl.addEventListener('click', () => {
    recallHide = !recallHide;
    pane.classList.toggle('recall-hide', recallHide);
    activeBlurBtnEl.textContent = recallHide ? 'Reveal Key Terms [B]' : 'Hide Key Terms [B]';
  });
  pane.addEventListener('click', e => {
    if (e.target.classList.contains('cloze-term')) e.target.classList.toggle('is-revealed');
  });

  container.querySelector('#btn-open-spot')?.addEventListener('click', () => onOpenLab?.('spot'));
  container.querySelector('#btn-export-pdf').addEventListener('click', () => {
    const pdfItems = UNITS.map(u => ({
      id: u.id,
      badge: u.id,
      title: u.title,
      summary: u.tagline,
      outcomes: [],
      radar: [],
      sections: [
        ...(u.sections || []).map((s, idx) => ({ title: s.title, cite: s.cite || '', bullets: s.bullets || [], figures: idx === 0 ? (u.figures || []) : [] })),
        ...(u.tables || []).map(t => ({ title: t.title, table: t }))
      ],
      diagrams: [],
      callouts: [
        ...(u.slideGuide ? [{ kind: 'pearl', title: `Slide ID Guide: ${u.slideGuide.title}`, bullets: u.slideGuide.steps || [] }] : []),
        ...(u.traps ? [{ kind: 'trap', title: 'Spot Test Trap', body: u.traps }] : [])
      ]
    }));
    openPdfExportModal({ courseCode: 'MEDU1131', items: pdfItems, currentId: unit.id });
  });
  container.querySelector('#btn-quiz-unit').addEventListener('click', () => onPracticeUnit(unit.id));

  const prog = container.querySelector('#medu1131-read-prog');
  if (activeScrollHandler) window.removeEventListener('scroll', activeScrollHandler);
  activeScrollHandler = () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    if (prog && h > 0) prog.style.width = `${Math.min(100, Math.round((window.scrollY / h) * 100))}%`;
  };
  window.addEventListener('scroll', activeScrollHandler, { passive: true });
}
