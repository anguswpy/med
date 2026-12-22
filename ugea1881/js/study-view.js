// UGEA1881 Study View: Edge-Fading Chapter Rail, Editorial Title, [B] Cloze Toggle, Quick Check & Export PDF
import { LECTURES, LECTURES_BY_ID } from '../data/lectures.js';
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

export function renderStudyView(container, { lectureId = 'L1', store, onSelectLecture, onDrillLecture, onOpenStudio, fromHref = null, fromLabel = null }) {
  cleanupStudyView();
  const lec = LECTURES_BY_ID[lectureId] || LECTURES[0];
  store.state.lastTopic = lec.id;
  store.save();

  const railHtml = LECTURES.map(l => `
    <button class="ch-pill ${l.id === lec.id ? 'is-active' : ''}" data-lec="${l.id}">
      <span class="mono" style="font-size:.74rem;opacity:.8">${l.num}</span>
      <span>${l.shortTitle}</span>
    </button>
  `).join('');

  const flowHtml = lec.flow.length ? `
    <div class="tcm-flow-bar">
      ${lec.flow.map((s, i) => `<span class="tcm-flow-step">${s}</span>${i < lec.flow.length - 1 ? '<span class="tcm-flow-arrow">→</span>' : ''}`).join('')}
    </div>
  ` : '';

  const sectionsHtml = lec.sections.map(sec => `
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

  const tablesHtml = (lec.tables || []).map(tbl => `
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

  const figsHtml = (lec.figures || []).length ? `
    <section class="note-section" id="sec-figures">
      <div class="figures-grid">
        ${lec.figures.map(f => `
          <div class="figure-tile" data-zoom-src="${f.src}" data-zoom-cap="${f.caption}">
            <img src="${f.src}" alt="${f.caption}" loading="lazy" decoding="async" />
            <div class="figure-caption">${f.caption}</div>
          </div>
        `).join('')}
      </div>
    </section>
  ` : '';

  const qcHtml = lec.quickCheck ? `
    <section class="tcm-panel tcm-qc-card" style="margin:18px 0">
      <div><span class="pill pill-ochre">Quick Check · ${lec.num}</span></div>
      <div style="font-weight:600;font-size:.98rem;line-height:1.45">${lec.quickCheck.q}</div>
      <div style="display:grid;gap:8px">
        ${lec.quickCheck.options.map((o, i) => `<button type="button" class="mcq-opt" data-qc-opt="${i}"><span class="mono" style="font-weight:700;opacity:.7">${String.fromCharCode(65 + i)}.</span><span>${o}</span></button>`).join('')}
      </div>
      <div id="qc-feedback" class="hidden"></div>
    </section>
  ` : '';

  const prevRail = container.querySelector('.chapter-pill-rail');
  if (prevRail) lastRailScrollLeft = prevRail.scrollLeft;

  container.innerHTML = `
    <div class="read-progress-track"><div class="read-progress-fill" id="ugea-read-prog"></div></div>
    <div class="course-main">
      <div class="lecture-pane ${recallHide ? 'recall-hide' : ''}" id="ugea-lecture-pane">
        <div class="lecture-inner" style="max-width:920px">
          <div class="chapter-pill-rail" role="navigation" aria-label="UGEA1881 Lectures">${railHtml}</div>
          ${fromHref ? `<div class="lec-eyebrow"><a class="pill pill-ochre" href="${fromHref}">← Back to ${fromLabel}</a></div>` : ''}
          <div class="lec-title-row">
            <span class="lec-title-badge">${lec.num}</span>
            <h1 class="lec-title">${lec.title}</h1>
          </div>
          ${flowHtml}
          <div class="sec-jump-strip">
            ${renderModeToggleHtml()}
            <button class="btn btn-sm ${recallHide ? 'btn-primary' : 'btn-secondary'}" id="btn-blur-toggle">${recallHide ? 'Reveal Key Terms [B]' : 'Hide Key Terms [B]'}</button>
            <button class="btn btn-sm btn-secondary" id="btn-open-studio">TCM Studio ↗</button>
            <button class="btn btn-sm btn-secondary" id="btn-export-pdf" style="margin-left:auto">Export PDF</button>
            <button class="btn btn-sm btn-primary" id="btn-drill-lec">Practice ${lec.num}</button>
          </div>
          ${renderLearnPrimerHtml('ugea1881', lec.id)}
          ${sectionsHtml}
          ${figsHtml}
          ${tablesHtml}
          ${lec.traps ? `<section class="callout-card is-trap"><div class="callout-title" style="color:var(--crimson)">Exam Trap</div><p style="margin:0;font-size:.9rem;line-height:1.56">${formatStudyText(lec.traps)}</p></section>` : ''}
          ${qcHtml}
          ${renderLecturePagerHtml(LECTURES, lec.id)}
          ${renderCrossLinksHtml('ugea1881', lec.id)}
        </div>
      </div>
    </div>
  `;

  activePaneEl = container.querySelector('#ugea-lecture-pane');
  bindModeToggle(container);
  container.querySelectorAll('[data-pager-id]').forEach(b => b.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    onSelectLecture(b.dataset.pagerId);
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

  container.querySelectorAll('[data-lec]').forEach(b => b.addEventListener('click', () => onSelectLecture(b.dataset.lec)));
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

  container.querySelector('#btn-open-studio')?.addEventListener('click', () => onOpenStudio?.());
  container.querySelector('#btn-drill-lec')?.addEventListener('click', () => onDrillLecture(lec.id));
  container.querySelector('#btn-export-pdf')?.addEventListener('click', () => {
    openPdfExportModal({
      courseCode: 'UGEA1881',
      items: LECTURES.map(l => ({
        id: l.id, badge: l.num, title: l.title, summary: l.summary, outcomes: [], radar: [],
        sections: [
          ...l.sections.map((s, idx) => ({ title: s.title, cite: s.cite || '', bullets: s.bullets, figures: idx === 0 ? (l.figures || []) : [] })),
          ...(l.tables || []).map(t => ({ title: t.title, table: t }))
        ],
        diagrams: [],
        callouts: l.traps ? [{ kind: 'trap', title: 'Exam Trap', body: l.traps }] : []
      })),
      currentId: lec.id
    });
  });

  container.querySelectorAll('[data-qc-opt]').forEach(btn => btn.addEventListener('click', () => {
    const picked = Number(btn.dataset.qcOpt);
    const ok = picked === lec.quickCheck.ans;
    container.querySelectorAll('[data-qc-opt]').forEach((b, i) => {
      b.disabled = true;
      if (i === lec.quickCheck.ans) b.classList.add('is-correct');
      else if (i === picked && !ok) b.classList.add('is-wrong');
    });
    const fb = container.querySelector('#qc-feedback');
    if (fb) {
      fb.classList.remove('hidden');
      fb.innerHTML = `<div class="tcm-callout" style="border-left-color:${ok ? 'var(--sage)' : 'var(--crimson)'};background:${ok ? 'var(--sage-soft)' : 'var(--crimson-soft)'}"><strong>${ok ? 'Correct!' : 'Review:'}</strong> ${lec.quickCheck.explain}</div>`;
    }
  }));

  const prog = container.querySelector('#ugea-read-prog');
  activeScrollHandler = () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    if (prog && h > 0) prog.style.width = `${Math.min(100, Math.round((window.scrollY / h) * 100))}%`;
  };
  window.addEventListener('scroll', activeScrollHandler, { passive: true });
}
