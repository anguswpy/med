// MEDF1012 Study View: Edge-Fading Chapter Rail, Editorial Index Title, Inline Physiology Labs & Export PDF
import { LECTURES, LECTURES_BY_ID } from '../data/lectures-index.js';
import { renderCrossLinksHtml, renderLecturePagerHtml } from '../../shared/js/shell.js';
import { formatStudyText } from '../../shared/js/format.js';
import { openPdfExportModal } from '../../shared/js/pdf-export.js';
import { mountPhysiologyLab } from './labs-engine.js';

let recallHide = false;
let activePaneEl = null;
let activeBlurBtnEl = null;
let activeScrollHandler = null;
let lastRailScrollLeft = null;
let labCleanup = null;
let keyHandler = null;

export function cleanupStudyView() {
  if (labCleanup) { labCleanup(); labCleanup = null; }
  if (keyHandler) { document.removeEventListener('keydown', keyHandler); keyHandler = null; }
  if (activeScrollHandler) { window.removeEventListener('scroll', activeScrollHandler); activeScrollHandler = null; }
  activePaneEl = null;
  activeBlurBtnEl = null;
}

function openLightbox(src, caption) {
  const lb = document.createElement('div');
  lb.className = 'med-lightbox';
  lb.innerHTML = `
    <img src="${src}" alt="${caption}" />
    <div style="color:#EDF1F3;margin-top:12px;font-size:.9rem;text-align:center">${caption}</div>
    <button class="btn btn-sm btn-secondary" style="margin-top:12px">Close (ESC)</button>
  `;
  const close = () => {
    lb.remove();
    window.removeEventListener('keydown', esc, true);
  };
  function esc(ev) {
    if (ev.key === 'Escape') { ev.preventDefault(); close(); }
  }
  lb.addEventListener('click', e => { if (e.target === lb || e.target.tagName === 'BUTTON') close(); });
  window.addEventListener('keydown', esc, true);
  document.body.appendChild(lb);
}

export function renderStudyView(container, { lectureId = 'L1', store, onSelectLecture, onDrillLecture, onOpenLab, initialSection = null, fromHref = null, fromLabel = null }) {
  if (labCleanup) { labCleanup(); labCleanup = null; }
  const lec = LECTURES_BY_ID[lectureId] || LECTURES[0];
  store.state.lastTopic = lec.id;
  store.save();

  const chapterStripHtml = LECTURES.map(l => `
    <button class="ch-pill ${l.id === lec.id ? 'is-active' : ''}" data-lec="${l.id}">
      <span class="mono" style="font-size:.74rem;opacity:.8">${l.num}</span>
      <span>${l.shortTitle}</span>
    </button>
  `).join('');

  const sectionsHtml = (lec.sections || []).map(sec => `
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

  const figsHtml = (lec.figures || []).length ? `
    <section class="note-section" id="sec-figures">
      <div class="figures-grid">
        ${lec.figures.map(f => `
          <div class="figure-tile" data-zoom-src="${f.src}" data-zoom-cap="${f.caption}">
            <img src="${f.src}" alt="${f.caption}" loading="lazy" />
            <div class="figure-caption">${f.caption}</div>
          </div>
        `).join('')}
      </div>
    </section>
  ` : '';

  const tablesHtml = (lec.tables || []).map(tbl => `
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
    <div class="read-progress-track"><div class="read-progress-fill" id="medf12-read-prog"></div></div>
    <div class="course-main">
      <div class="lecture-pane ${recallHide ? 'recall-hide' : ''}" id="medf12-lecture-pane">
        <div class="lecture-inner" style="max-width:920px">
          <div class="chapter-pill-rail" role="navigation" aria-label="MEDF1012 Lectures">
            ${chapterStripHtml}
          </div>

          ${fromHref ? `<div class="lec-eyebrow"><a class="pill pill-ochre" href="${fromHref}">← Back to ${fromLabel}</a></div>` : ''}
          <div class="lec-title-row">
            <span class="lec-title-badge" aria-label="Lecture ${lec.num}">${lec.num}</span>
            <h1 class="lec-title">${lec.title}</h1>
          </div>
          <p class="lec-sub">${lec.summary}</p>

          <div class="sec-jump-strip">
            <button class="sec-jump-pill" data-jump="#sec-notes">Notes</button>
            ${lec.labId ? `<button class="sec-jump-pill" data-jump="#sec-lab">Interactive Lab</button>` : ''}
            ${(lec.figures || []).length ? `<button class="sec-jump-pill" data-jump="#sec-figures">Figures</button>` : ''}
            ${(lec.tables || []).length ? `<button class="sec-jump-pill" data-jump="#sec-tables">Tables</button>` : ''}
            <button class="sec-jump-pill" data-jump="#sec-traps">Exam Traps</button>
            <button class="btn btn-sm ${recallHide ? 'btn-primary' : 'btn-secondary'}" id="btn-blur-toggle" style="margin-left:auto">
              ${recallHide ? 'Reveal Key Terms [B]' : 'Hide Key Terms [B]'}
            </button>
            <button class="btn btn-sm btn-secondary" id="btn-export-pdf">Export PDF</button>
            <button class="btn btn-sm btn-primary" id="btn-drill-lec">Practice ${lec.num}</button>
          </div>

          <div id="sec-notes">${sectionsHtml}</div>
          ${figsHtml}
          ${lec.labId ? `
            <section id="sec-lab" style="margin:18px 0">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
                <strong style="font-size:.94rem">${lec.labLabel}</strong>
                <button class="btn btn-sm btn-secondary" id="btn-open-full-lab">Open in Labs ↗</button>
              </div>
              <div id="medf12-inline-lab"></div>
            </section>
          ` : ''}
          ${tablesHtml}
          ${lec.tutorialCase ? `
            <section class="callout-card is-pearl">
              <div class="callout-title" style="color:var(--accent)">${lec.tutorialCase.title}</div>
              <p style="margin:0;font-size:.9rem;line-height:1.58">${formatStudyText(lec.tutorialCase.body)}</p>
            </section>
          ` : ''}
          ${lec.traps ? `
            <section class="callout-card is-trap" id="sec-traps">
              <div class="callout-title" style="color:var(--crimson)">Exam Trap</div>
              <p style="margin:0;font-size:.9rem;line-height:1.58">${formatStudyText(lec.traps)}</p>
            </section>
          ` : ''}
          ${renderLecturePagerHtml(LECTURES, lec.id)}
          ${renderCrossLinksHtml('medf1012', lec.id)}
        </div>
      </div>
    </div>
  `;

  if (keyHandler) { document.removeEventListener('keydown', keyHandler); keyHandler = null; }
  const pane = container.querySelector('#medf12-lecture-pane');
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
    onSelectLecture(b.dataset.pagerId);
  }));

  container.querySelectorAll('[data-lec]').forEach(b => b.addEventListener('click', () => onSelectLecture(b.dataset.lec)));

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
    try { history.replaceState(null, '', `#lecture/${lec.id}/${secId}`); } catch { /* ignore */ }
    container.querySelector(b.dataset.jump)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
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

  container.querySelector('#btn-export-pdf').addEventListener('click', () => {
    const pdfItems = LECTURES.map(l => ({
      id: l.id,
      badge: l.num,
      title: l.title,
      summary: l.summary,
      outcomes: [],
      radar: [],
      sections: (l.sections || []).map(s => ({ title: s.title, cite: s.cite || '', bullets: s.bullets || [], figures: [] })),
      diagrams: [],
      callouts: [
        ...(l.tutorialCase ? [{ kind: 'pearl', title: l.tutorialCase.title, body: l.tutorialCase.body }] : []),
        ...(l.traps ? [{ kind: 'trap', title: 'Exam Trap', body: l.traps }] : [])
      ]
    }));
    openPdfExportModal({ courseCode: 'MEDF1012', items: pdfItems, currentId: lec.id });
  });
  container.querySelector('#btn-drill-lec').addEventListener('click', () => onDrillLecture(lec.id));
  container.querySelector('#btn-open-full-lab')?.addEventListener('click', () => onOpenLab?.(lec.labId));

  const inlineLab = container.querySelector('#medf12-inline-lab');
  if (inlineLab && lec.labId) {
    labCleanup = mountPhysiologyLab(inlineLab, lec.labId);
  }

  const prog = container.querySelector('#medf12-read-prog');
  if (activeScrollHandler) window.removeEventListener('scroll', activeScrollHandler);
  activeScrollHandler = () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    if (prog && h > 0) prog.style.width = `${Math.min(100, Math.round((window.scrollY / h) * 100))}%`;
  };
  window.addEventListener('scroll', activeScrollHandler, { passive: true });
}
