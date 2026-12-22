// MEDU1140 Bioethics I Study View (No exam Practice clutter)
import { MODULES, MODULES_BY_ID } from '../data/lectures.js';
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

export function renderStudyView(container, { moduleId = 'M1', onSelectModule, onOpenCase, fromHref = null, fromLabel = null }) {
  cleanupStudyView();
  const mod = MODULES_BY_ID[moduleId] || MODULES[0];

  const railHtml = MODULES.map(m => `
    <button class="ch-pill ${m.id === mod.id ? 'is-active' : ''}" data-mod="${m.id}">
      <span class="mono" style="font-size:.74rem;opacity:.8">${m.num}</span>
      <span>${m.shortTitle}</span>
    </button>
  `).join('');

  const flowHtml = mod.flow.length ? `
    <div class="eth-flow-bar">
      ${mod.flow.map((s, i) => `<span class="eth-flow-step">${s}</span>${i < mod.flow.length - 1 ? '<span class="eth-flow-arrow">→</span>' : ''}`).join('')}
    </div>
  ` : '';

  const sectionsHtml = mod.sections.map(sec => `
    <section class="note-section">
      <div class="note-section-head">
        <h3 class="note-section-title">${sec.title}</h3>
        ${sec.cite ? `<span class="note-cite">${sec.cite}</span>` : ''}
      </div>
      <ul class="note-bullets">
        ${sec.bullets.map(b => `<li>${formatStudyText(b)}</li>`).join('')}
      </ul>
    </section>
  `).join('');

  const tablesHtml = (mod.tables || []).map(tbl => `
    <section class="note-section">
      <h3 class="note-section-title" style="margin-bottom:8px">${tbl.title}</h3>
      <div class="med-table-wrap">
        <table class="med-table">
          <thead><tr>${tbl.headers.map(h => `<th>${h}</th>`).join('')}</tr></thead>
          <tbody>${tbl.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>
        </table>
      </div>
    </section>
  `).join('');

  const figsHtml = (mod.figures || []).length ? `
    <section class="note-section" id="sec-figures">
      <div class="figures-grid">
        ${mod.figures.map(f => `
          <div class="figure-tile" data-zoom-src="${f.src}" data-zoom-cap="${f.caption}">
            <img src="${f.src}" alt="${f.caption}" loading="lazy" decoding="async" />
            <div class="figure-caption">${f.caption}</div>
          </div>
        `).join('')}
      </div>
    </section>
  ` : '';

  const prevRail = container.querySelector('.chapter-pill-rail');
  if (prevRail) lastRailScrollLeft = prevRail.scrollLeft;

  container.innerHTML = `
    <div class="read-progress-track"><div class="read-progress-fill" id="eth-read-prog"></div></div>
    <div class="course-main">
      <div class="lecture-pane ${recallHide ? 'recall-hide' : ''}" id="eth-lecture-pane">
        <div class="lecture-inner" style="max-width:920px">
          <div class="chapter-pill-rail" role="navigation" aria-label="Bioethics Modules">${railHtml}</div>
          ${fromHref ? `<div class="lec-eyebrow"><a class="pill pill-ochre" href="${fromHref}">← Back to ${fromLabel}</a></div>` : ''}
          <div class="lec-title-row">
            <span class="lec-title-badge">${mod.num}</span>
            <h1 class="lec-title">${mod.title}</h1>
          </div>
          ${flowHtml}
          <div class="sec-jump-strip">
            ${renderModeToggleHtml()}
            <button class="btn btn-sm ${recallHide ? 'btn-primary' : 'btn-secondary'}" id="btn-blur-toggle">${recallHide ? 'Reveal Key Terms [B]' : 'Hide Key Terms [B]'}</button>
            <button class="btn btn-sm btn-secondary" id="btn-export-pdf" style="margin-left:auto">Export PDF</button>
            <button class="btn btn-sm btn-primary" id="btn-open-case">Open Case in Ethics Studio →</button>
          </div>
          ${renderLearnPrimerHtml('medu1140', mod.id)}
          ${sectionsHtml}
          ${figsHtml}
          ${tablesHtml}
          ${mod.takeaway ? `<div class="eth-callout" style="margin:16px 0"><strong>Core Takeaway:</strong> ${formatStudyText(mod.takeaway)}</div>` : ''}
          ${renderLecturePagerHtml(MODULES, mod.id)}
          ${renderCrossLinksHtml('medu1140', mod.id)}
        </div>
      </div>
    </div>
  `;

  activePaneEl = container.querySelector('#eth-lecture-pane');
  bindModeToggle(container);
  container.querySelectorAll('[data-pager-id]').forEach(b => b.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    onSelectModule(b.dataset.pagerId);
  }));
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

  container.querySelectorAll('[data-mod]').forEach(b => b.addEventListener('click', () => onSelectModule(b.dataset.mod)));
  container.querySelectorAll('[data-zoom-src]').forEach(tile => {
    tile.addEventListener('click', () => openLightbox(tile.dataset.zoomSrc, tile.dataset.zoomCap));
  });
  const rail = container.querySelector('.chapter-pill-rail');
  const activePill = rail?.querySelector('.ch-pill.is-active');
  const syncFade = (el) => {
    if (!el) return;
    el.classList.toggle('fade-left', el.scrollLeft > 4);
    el.classList.toggle('fade-right', el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };
  if (rail) {
    if (lastRailScrollLeft !== null) rail.scrollLeft = lastRailScrollLeft;
    else if (activePill) rail.scrollLeft = Math.max(0, activePill.offsetLeft - (rail.clientWidth - activePill.offsetWidth) / 2);
    lastRailScrollLeft = rail.scrollLeft;
    syncFade(rail);
    rail.addEventListener('scroll', () => { lastRailScrollLeft = rail.scrollLeft; syncFade(rail); }, { passive: true });
  }

  activeBlurBtnEl.addEventListener('click', () => {
    recallHide = !recallHide;
    activePaneEl.classList.toggle('recall-hide', recallHide);
    activeBlurBtnEl.textContent = recallHide ? 'Reveal Key Terms [B]' : 'Hide Key Terms [B]';
  });
  activePaneEl.addEventListener('click', e => {
    if (e.target.classList.contains('cloze-term')) e.target.classList.toggle('is-revealed');
  });

  container.querySelector('#btn-open-case')?.addEventListener('click', () => onOpenCase?.(mod.caseId));
  container.querySelector('#btn-export-pdf')?.addEventListener('click', () => {
    openPdfExportModal({
      courseCode: 'MEDU1140',
      items: MODULES.map(m => ({
        id: m.id, badge: m.num, title: m.title, summary: m.summary, outcomes: [], radar: [],
        sections: [
          ...m.sections.map((s, idx) => ({ title: s.title, cite: s.cite || '', bullets: s.bullets, figures: idx === 0 ? (m.figures || []) : [] })),
          ...(m.tables || []).map(t => ({ title: t.title, table: t }))
        ],
        diagrams: [],
        callouts: m.takeaway ? [{ kind: 'pearl', title: 'Core Takeaway', body: m.takeaway }] : []
      })),
      currentId: mod.id
    });
  });

  const prog = container.querySelector('#eth-read-prog');
  activeScrollHandler = () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    if (prog && h > 0) prog.style.width = `${Math.min(100, Math.round((window.scrollY / h) * 100))}%`;
  };
  window.addEventListener('scroll', activeScrollHandler, { passive: true });
}
