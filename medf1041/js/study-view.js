// MEDF1041 Study View: Speed Path, Beyond Revision, eg Popovers, Context Drawers, Quick Check & Export PDF
import { MODULES, MODULES_BY_ID, INLINE_EXAMPLES } from '../data/modules.js';
import { renderCrossLinksHtml, renderLecturePagerHtml } from '../../shared/js/shell.js';
import { openPdfExportModal } from '../../shared/js/pdf-export.js';

let recallHide = false;
let showBeyond = false;
let expandAllCtx = false;
let activePaneEl = null;
let activeBlurBtnEl = null;
let activeScrollHandler = null;
let lastRailScrollLeft = null;

let egCleanup = null;
let keyHandler = null;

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

function ensureEgPopover() {
  let pop = document.getElementById('eg-popover');
  if (pop) return pop;
  pop = document.createElement('div');
  pop.id = 'eg-popover';
  pop.setAttribute('aria-hidden', 'true');
  pop.innerHTML = `
    <div class="eg-pop-head">
      <div class="eg-pop-title" id="eg-pop-title"></div>
      <button type="button" class="eg-pop-close" id="eg-pop-close" aria-label="Close example">×</button>
    </div>
    <div class="eg-pop-body" id="eg-pop-body"></div>
    <div class="eg-pop-hint" id="eg-pop-hint"><span>Hover or tap to pin</span></div>
  `;
  document.body.appendChild(pop);
  return pop;
}

function mountEgController() {
  if (egCleanup) egCleanup();
  const pop = ensureEgPopover();
  const titleEl = pop.querySelector('#eg-pop-title');
  const bodyEl = pop.querySelector('#eg-pop-body');
  const hintEl = pop.querySelector('#eg-pop-hint span');
  const closeBtn = pop.querySelector('#eg-pop-close');

  let activeTrigger = null;
  let pinned = false;
  let showTimer = null;
  let hideTimer = null;

  function position(trigger) {
    const r = trigger.getBoundingClientRect();
    const popW = Math.min(360, window.innerWidth - 24);
    pop.style.width = `${popW}px`;
    const popH = pop.offsetHeight || 130;
    let left = r.left + r.width / 2 - popW / 2;
    left = Math.max(12, Math.min(window.innerWidth - popW - 12, left));
    const spaceBelow = window.innerHeight - r.bottom;
    const top = (spaceBelow >= popH + 16 || r.top < popH + 16)
      ? Math.min(window.innerHeight - popH - 12, r.bottom + 8)
      : Math.max(12, r.top - popH - 8);
    pop.style.left = `${left}px`;
    pop.style.top = `${top}px`;
  }

  function openEg(trigger, shouldPin = false) {
    const data = INLINE_EXAMPLES[trigger.dataset.eg];
    if (!data) return;
    clearTimeout(hideTimer);
    if (activeTrigger && activeTrigger !== trigger) activeTrigger.setAttribute('aria-expanded', 'false');
    activeTrigger = trigger;
    pinned = shouldPin;
    trigger.setAttribute('aria-expanded', 'true');
    titleEl.textContent = data.title;
    bodyEl.innerHTML = data.body;
    if (hintEl) hintEl.textContent = pinned ? 'Pinned · tap outside to close' : 'Hover or tap to pin';
    pop.setAttribute('aria-hidden', 'false');
    pop.classList.add('is-visible');
    requestAnimationFrame(() => position(trigger));
  }

  function closeEg(force = false) {
    if (pinned && !force) return;
    clearTimeout(showTimer);
    clearTimeout(hideTimer);
    pinned = false;
    if (activeTrigger) activeTrigger.setAttribute('aria-expanded', 'false');
    activeTrigger = null;
    pop.classList.remove('is-visible');
    pop.setAttribute('aria-hidden', 'true');
  }

  const onOver = e => {
    const trg = e.target.closest?.('.eg-trigger');
    if (trg) {
      clearTimeout(hideTimer);
      if (pinned && activeTrigger === trg) return;
      clearTimeout(showTimer);
      showTimer = setTimeout(() => openEg(trg, false), 65);
    } else if (e.target.closest?.('#eg-popover')) {
      clearTimeout(hideTimer);
    }
  };
  const onOut = e => {
    const trg = e.target.closest?.('.eg-trigger');
    const inPop = e.target.closest?.('#eg-popover');
    if ((trg || inPop) && !pinned) {
      clearTimeout(showTimer);
      const rel = e.relatedTarget;
      if (rel && (rel.closest?.('#eg-popover') || rel.closest?.('.eg-trigger'))) return;
      hideTimer = setTimeout(() => closeEg(false), 140);
    }
  };
  const onClick = e => {
    const trg = e.target.closest?.('.eg-trigger');
    if (trg) {
      e.stopPropagation();
      if (pinned && activeTrigger === trg) closeEg(true);
      else openEg(trg, true);
      return;
    }
    if (!e.target.closest?.('#eg-popover')) closeEg(true);
  };
  const onCloseBtn = () => closeEg(true);
  const onRepos = () => { if (activeTrigger && pop.classList.contains('is-visible')) position(activeTrigger); };

  document.addEventListener('mouseover', onOver);
  document.addEventListener('mouseout', onOut);
  document.addEventListener('click', onClick);
  closeBtn.addEventListener('click', onCloseBtn);
  window.addEventListener('scroll', onRepos, { passive: true });
  window.addEventListener('resize', onRepos);

  egCleanup = () => {
    closeEg(true);
    document.removeEventListener('mouseover', onOver);
    document.removeEventListener('mouseout', onOut);
    document.removeEventListener('click', onClick);
    closeBtn.removeEventListener('click', onCloseBtn);
    window.removeEventListener('scroll', onRepos);
    window.removeEventListener('resize', onRepos);
  };
}

export function cleanupStudyView() {
  if (egCleanup) { egCleanup(); egCleanup = null; }
  if (keyHandler) { document.removeEventListener('keydown', keyHandler); keyHandler = null; }
  if (activeScrollHandler) { window.removeEventListener('scroll', activeScrollHandler); activeScrollHandler = null; }
  activePaneEl = null;
  activeBlurBtnEl = null;
}

function renderCardHtml(c, isBeyond = false) {
  const badges = [
    isBeyond ? `<span class="pill pill-accent">Beyond Revision</span>` : '',
    c.slide ? `<span class="mono" style="font-size:.72rem;color:var(--ink-muted)">${c.slide}</span>` : '',
    c.pastPaper ? `<span class="pill pill-ochre">${c.pastPaper}</span>` : ''
  ].filter(Boolean).join('');

  return `
    <article class="ip-card ${isBeyond ? 'is-beyond' : ''}">
      <div class="ip-card-head">
        <h3 class="ip-card-title">${c.title}</h3>
        <div class="ip-card-badges">${badges}</div>
      </div>
      ${c.core ? `<div class="ip-core-bar">${c.core}</div>` : ''}
      <ul class="ip-card-bullets">
        ${(c.bullets || []).map(b => `<li>${b}</li>`).join('')}
      </ul>
      ${c.slideImage?.src ? `
        <figure class="ip-figure" data-zoom-src="${c.slideImage.src}" data-zoom-cap="${(c.slideImage.caption || c.title).replace(/"/g, '&quot;')}">
          <img src="${c.slideImage.src}" alt="${(c.slideImage.caption || c.title).replace(/"/g, '&quot;')}" loading="lazy" />
          <figcaption>${c.slideImage.caption || c.title}</figcaption>
        </figure>
      ` : ''}
      ${c.context ? `
        <details class="ip-ctx-details" ${expandAllCtx ? 'open' : ''}>
          <summary>Explain &amp; Remember</summary>
          <div class="ip-ctx-body">
            <div><strong>Why it clicks:</strong> ${c.context.why}</div>
            ${c.context.hook ? `<div class="ip-ctx-hook"><strong>Memory Hook:</strong> ${c.context.hook}</div>` : ''}
          </div>
        </details>
      ` : ''}
    </article>
  `;
}

export function renderStudyView(container, { lectureId = 'L1', store, onSelectLecture, onDrillLecture, onOpenLab, initialSection = null, fromHref = null, fromLabel = null }) {
  cleanupStudyView();
  const mod = MODULES_BY_ID[lectureId] || MODULES[0];
  store.state.lastTopic = mod.id;
  store.save();

  const chapterStripHtml = MODULES.map(m => `
    <button class="ch-pill ${m.id === mod.id ? 'is-active' : ''}" data-lec="${m.id}">
      <span class="mono" style="font-size:.74rem;opacity:.8">${m.num}</span>
      <span>${m.shortTitle}</span>
    </button>
  `).join('');

  const flowHtml = mod.flow.length ? `
    <div class="ip-flow-bar" aria-label="Module flow">
      ${mod.flow.map((step, i) => `<span class="ip-flow-step">${step}</span>${i < mod.flow.length - 1 ? '<span class="ip-flow-arrow">→</span>' : ''}`).join('')}
    </div>
  ` : '';

  const beyondCount = (mod.beyondCards || []).length;
  const revHtml = (mod.cards || []).map(c => renderCardHtml(c, false)).join('');
  const beyondHtml = showBeyond && beyondCount
    ? `<div id="sec-beyond" style="margin-top:20px"><h2 class="display" style="margin:0 0 10px;font-size:1.3rem">Beyond Revision (${beyondCount})</h2>${mod.beyondCards.map(c => renderCardHtml(c, true)).join('')}</div>`
    : '';

  const qcHtml = mod.quickCheck ? `
    <section class="ip-qc-card" id="sec-qc">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px">
        <span class="pill pill-ochre">Quick Check · ${mod.num}</span>
      </div>
      <div style="font-weight:600;font-size:.98rem;line-height:1.45">${mod.quickCheck.q}</div>
      <div class="ip-qc-opts">
        ${mod.quickCheck.options.map((o, i) => `<button type="button" class="mcq-opt" data-qc-opt="${i}"><span class="mono" style="font-weight:700;opacity:.7">${String.fromCharCode(65 + i)}.</span><span>${o}</span></button>`).join('')}
      </div>
      <div id="qc-feedback" class="hidden" style="margin-top:10px"></div>
    </section>
  ` : '';

  const prevRail = container.querySelector('.chapter-pill-rail');
  if (prevRail) lastRailScrollLeft = prevRail.scrollLeft;

  container.innerHTML = `
    <div class="read-progress-track"><div class="read-progress-fill" id="medf41-read-prog"></div></div>
    <div class="course-main">
      <div class="lecture-pane ${recallHide ? 'recall-hide' : ''}" id="medf41-lecture-pane">
        <div class="lecture-inner" style="max-width:920px">
          <div class="chapter-pill-rail" role="navigation" aria-label="MEDF1041 Modules">
            ${chapterStripHtml}
          </div>

          ${fromHref ? `<div class="lec-eyebrow"><a class="pill pill-ochre" href="${fromHref}">← Back to ${fromLabel}</a></div>` : ''}
          <div class="lec-title-row">
            <span class="lec-title-badge" aria-label="Module ${mod.num}">${mod.num}</span>
            <h1 class="lec-title">${mod.title}</h1>
          </div>
          ${flowHtml}

          <div class="sec-jump-strip">
            ${beyondCount ? `<button class="btn btn-sm ${showBeyond ? 'btn-primary' : 'btn-secondary'}" id="btn-beyond-toggle">${showBeyond ? 'Hide' : 'Show'} Beyond Revision (+${beyondCount})</button>` : ''}
            <button class="btn btn-sm ${expandAllCtx ? 'btn-primary' : 'btn-secondary'}" id="btn-ctx-toggle">${expandAllCtx ? 'Collapse Context' : 'Expand Context'}</button>
            <button class="btn btn-sm ${recallHide ? 'btn-primary' : 'btn-secondary'}" id="btn-blur-toggle">${recallHide ? 'Reveal Key Terms [B]' : 'Hide Key Terms [B]'}</button>
            ${mod.labId ? `<button class="btn btn-sm btn-secondary" id="btn-open-lab">Visual Lab ↗</button>` : ''}
            <button class="btn btn-sm btn-secondary" id="btn-export-pdf" style="margin-left:auto">Export PDF</button>
            <button class="btn btn-sm btn-primary" id="btn-drill-lec">Practice ${mod.num}</button>
          </div>

          <div id="sec-notes">${revHtml}</div>
          ${beyondHtml}
          ${qcHtml}
          ${renderLecturePagerHtml(MODULES, mod.id)}
          ${renderCrossLinksHtml('medf1041', mod.id)}
        </div>
      </div>
    </div>
  `;

  const pane = container.querySelector('#medf41-lecture-pane');
  container.querySelectorAll('[data-pager-id]').forEach(b => b.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    onSelectLecture(b.dataset.pagerId);
  }));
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
  mountEgController();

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

  if (initialSection) {
    requestAnimationFrame(() => container.querySelector(`#${initialSection}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  }

  container.querySelectorAll('[data-zoom-src]').forEach(fig => fig.addEventListener('click', () => openLightbox(fig.dataset.zoomSrc, fig.dataset.zoomCap)));

  container.querySelector('#btn-beyond-toggle')?.addEventListener('click', () => {
    showBeyond = !showBeyond;
    renderStudyView(container, { lectureId: mod.id, store, onSelectLecture, onDrillLecture, onOpenLab, fromHref, fromLabel });
  });

  container.querySelector('#btn-ctx-toggle')?.addEventListener('click', (e) => {
    expandAllCtx = !expandAllCtx;
    container.querySelectorAll('.ip-ctx-details').forEach(d => { d.open = expandAllCtx; });
    e.currentTarget.textContent = expandAllCtx ? 'Collapse Context' : 'Expand Context';
    e.currentTarget.classList.toggle('btn-primary', expandAllCtx);
    e.currentTarget.classList.toggle('btn-secondary', !expandAllCtx);
  });

  activeBlurBtnEl.addEventListener('click', () => {
    recallHide = !recallHide;
    pane.classList.toggle('recall-hide', recallHide);
    activeBlurBtnEl.textContent = recallHide ? 'Reveal Key Terms [B]' : 'Hide Key Terms [B]';
  });

  pane.addEventListener('click', e => {
    if (e.target.classList.contains('cloze-term')) e.target.classList.toggle('is-revealed');
  });

  container.querySelector('#btn-open-lab')?.addEventListener('click', () => onOpenLab?.(mod.labId));
  container.querySelector('#btn-drill-lec').addEventListener('click', () => onDrillLecture(mod.id));

  container.querySelector('#btn-export-pdf').addEventListener('click', () => {
    const stripEg = s => String(s || '').replace(/\s*<button[^>]*class="eg-trigger"[^>]*>.*?<\/button>/gi, '');
    const pdfItems = MODULES.map(m => {
      const allCards = showBeyond ? [...m.cards, ...m.beyondCards] : m.cards;
      return {
        id: m.id,
        badge: m.num,
        title: m.title,
        summary: m.flow.join(' → '),
        outcomes: [],
        radar: [],
        sections: allCards.map(c => ({
          title: c.title,
          cite: c.slide || '',
          bullets: [c.core, ...(c.bullets || [])].filter(Boolean).map(stripEg),
          figures: c.slideImage?.src ? [{ src: c.slideImage.src, caption: c.slideImage.caption || c.title }] : []
        })),
        diagrams: [],
        callouts: m.quickCheck ? [{
          kind: 'pearl',
          title: `Quick Check · ${m.num}`,
          body: `${m.quickCheck.q} — Ans (${String.fromCharCode(65 + m.quickCheck.ans)}): ${m.quickCheck.explain || m.quickCheck.why || ''}`
        }] : []
      };
    });
    openPdfExportModal({ courseCode: 'MEDF1041', items: pdfItems, currentId: mod.id });
  });

  // Quick Check handler
  container.querySelectorAll('[data-qc-opt]').forEach(btn => btn.addEventListener('click', () => {
    const picked = parseInt(btn.dataset.qcOpt, 10);
    const ans = mod.quickCheck.ans;
    const ok = picked === ans;
    container.querySelectorAll('[data-qc-opt]').forEach((b, i) => {
      b.disabled = true;
      if (i === ans) b.classList.add('is-correct');
      else if (i === picked && !ok) b.classList.add('is-wrong');
    });
    const fb = container.querySelector('#qc-feedback');
    if (fb) {
      fb.classList.remove('hidden');
      fb.innerHTML = `<div class="ip-core-bar" style="margin:0;border-left-color:${ok ? 'var(--sage)' : 'var(--crimson)'};background:${ok ? 'var(--sage-soft)' : 'var(--crimson-soft)'}"><strong>${ok ? 'Correct!' : 'Review:'}</strong> ${mod.quickCheck.explain || mod.quickCheck.why || ''}</div>`;
    }
  }));

  const prog = container.querySelector('#medf41-read-prog');
  activeScrollHandler = () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    if (prog && h > 0) prog.style.width = `${Math.min(100, Math.round((window.scrollY / h) * 100))}%`;
  };
  window.addEventListener('scroll', activeScrollHandler, { passive: true });
}
