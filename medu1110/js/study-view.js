// MEDU1110 Lecture-First Study View: Horizontal Chapter Strip, Lecture Figures, Export PDF & Split Assist
import { UNITS, UNITS_BY_ID } from '../data/units-index.js';
import { renderCrossLinksHtml, renderLecturePagerHtml } from '../../shared/js/shell.js';
import { formatStudyText } from '../../shared/js/format.js';
import { openPdfExportModal } from '../../shared/js/pdf-export.js';

let recallHide = false;
let activePaneEl = null;
let activeBlurBtnEl = null;
let activeScrollHandler = null;
let lastRailScrollLeft = null;

document.addEventListener('keydown', e => {
  if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
  if (e.key.toLowerCase() === 'b' && activePaneEl) {
    recallHide = !recallHide;
    activePaneEl.classList.toggle('recall-hide', recallHide);
    if (activeBlurBtnEl) activeBlurBtnEl.textContent = recallHide ? 'Reveal Key Terms [B]' : 'Hide Key Terms [B]';
  }
});

function formatCloze(text) {
  return formatStudyText(text);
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
    if (ev.key === 'Escape') {
      ev.preventDefault();
      close();
    }
  }
  lb.addEventListener('click', e => { if (e.target === lb || e.target.tagName === 'BUTTON') close(); });
  window.addEventListener('keydown', esc, true);
  document.body.appendChild(lb);
}

export function renderStudyView(container, { unitId = '01', store, onSelectUnit, onPracticeUnit, onOpenFullTool, initialTool = null, initialSection = null, fromHref = null, fromLabel = null }) {
  const unit = UNITS_BY_ID[unitId] || UNITS[0];
  store.state.lastTopic = unit.id;
  store.save();

  const chapterStripHtml = UNITS.map(u => `
    <button class="ch-pill ${u.id === unit.id ? 'is-active' : ''}" data-unit="${u.id}">
      <span class="mono" style="font-size:.74rem;opacity:.8">${u.id}</span>
      <span>${u.shortTitle}</span>
    </button>
  `).join('');

  const simTool = (unit.assistTools || []).find(t => t.type === 'simulator');
  const split3dTool = (unit.assistTools || []).find(t => t.type !== 'simulator');

  const inlineLabHtml = simTool ? `
    <section class="native-stage-card" id="sec-lab">
      <div class="native-stage-head">
        <div>
          <span class="pill pill-accent" style="margin-right:6px">Interactive Organ Lab</span>
          <strong style="font-size:.94rem">${simTool.label}</strong>
        </div>
        <div style="display:flex;gap:6px">
          ${split3dTool ? `<button class="btn btn-sm btn-secondary" id="btn-lab-split-3d">Split 3D</button>` : ''}
          <button class="btn btn-sm btn-secondary" id="btn-inline-lab-3d">3D-Synced ↗</button>
          <button class="btn btn-sm btn-primary" id="btn-inline-lab-toggle">Launch Lab</button>
        </div>
      </div>
      <div id="medu-inline-lab-body" class="hidden" style="padding:14px;background:var(--bg-ground);color:var(--ink-primary)"></div>
    </section>
  ` : '';

  const sectionsHtml = (unit.sections || []).map((sec, idx) => {
    const readKey = `${unit.id}_${idx}`;
    const secFigs = (unit.figures || []).filter(f => (f.secIdx ?? 0) === idx);
    const secTables = sec.tables || (sec.table ? [sec.table] : []);
    const tableHtml = secTables.map(tbl => `
      <div style="overflow-x:auto;margin-top:12px">
        <table class="med-table">
          <thead><tr>${(tbl.headers || []).map(h => `<th>${h}</th>`).join('')}</tr></thead>
          <tbody>${(tbl.rows || []).map(r => `<tr>${r.map(c => `<td>${formatCloze(c)}</td>`).join('')}</tr>`).join('')}</tbody>
        </table>
      </div>
    `).join('');
    const figsHtml = secFigs.length ? `
      <div class="sec-figures-wrap">
        <div class="figures-grid">
          ${secFigs.map(f => `
            <div class="figure-tile" data-zoom-src="${f.src}" data-zoom-cap="${f.caption}">
              <img src="${f.src}" alt="${f.caption}" loading="lazy" />
              <div class="figure-caption">${f.caption}</div>
            </div>
          `).join('')}
        </div>
      </div>
    ` : '';
    return `
      <section class="note-section" data-sec-key="${readKey}">
        <div class="note-section-head">
          <h3 class="note-section-title">${sec.title}</h3>
          <span class="note-cite">${sec.cite || ''}</span>
        </div>
        <ul class="note-bullets">
          ${(sec.bullets || []).map(b => `<li>${formatCloze(b)}</li>`).join('')}
        </ul>
        ${tableHtml}
        ${figsHtml}
        ${sec.pearl ? `
          <div class="callout-card is-pearl" style="margin-top:12px;margin-bottom:0">
            <div class="callout-title" style="color:var(--ochre)">${sec.pearl.title}</div>
            <div style="font-size:.9rem">${formatCloze(sec.pearl.body)}</div>
          </div>
        ` : ''}
      </section>
    `;
  }).join('');

  const outcomesHtml = (unit.learningOutcomes || []).length ? `
    <div class="callout-card" style="padding:12px 16px">
      <div class="callout-title" style="color:var(--accent)">2026–27 Learning Outcomes</div>
      <ul class="note-bullets" style="font-size:.88rem;color:var(--ink-secondary)">
        ${unit.learningOutcomes.map(o => `<li>${o}</li>`).join('')}
      </ul>
    </div>
  ` : '';

  const radarHtml = unit.examRadar ? `
    <section id="sec-radar">
      <div class="callout-card is-radar">
        <div class="callout-title" style="color:var(--accent)">Exam Radar</div>
        <ul class="note-bullets" style="font-size:.9rem">
          ${(unit.examRadar.patterns || []).map(p => `<li>${formatCloze(p)}</li>`).join('')}
        </ul>
      </div>
    </section>
  ` : '';

  const schematicHtml = unit.schematicSvg ? `
    <div class="note-section">
      <div class="note-section-head">
        <h3 class="note-section-title">${unit.schematicTitle || 'Schematic Overview'}</h3>
      </div>
      <div class="schematic-frame">${unit.schematicSvg}</div>
    </div>
  ` : '';



  const seniorHtml = (unit.seniorTips || []).length ? `
    <section class="callout-card is-pearl" id="sec-practical">
      <div class="callout-title" style="color:var(--ochre)">Practical Tips</div>
      <ul class="note-bullets" style="font-size:.9rem">
        ${unit.seniorTips.map(t => `<li>${formatCloze(t)}</li>`).join('')}
      </ul>
    </section>
  ` : '';

  const prevRail = container.querySelector('.chapter-pill-rail');
  if (prevRail) lastRailScrollLeft = prevRail.scrollLeft;

  container.innerHTML = `
    <div class="read-progress-track"><div class="read-progress-fill" id="medu-read-prog"></div></div>
    <div class="course-main">
      <div class="lecture-pane ${recallHide ? 'recall-hide' : ''}" id="medu-lecture-pane">
        <div class="lecture-inner" style="max-width:920px">
          <div class="chapter-pill-rail" role="navigation" aria-label="MEDU1110 Units">
            ${chapterStripHtml}
          </div>

          ${fromHref ? `<div class="lec-eyebrow"><a class="pill pill-ochre" href="${fromHref}">← Back to ${fromLabel}</a></div>` : ''}
          <div class="lec-title-row">
            <span class="lec-title-badge" aria-label="Unit ${unit.id}">${unit.id}</span>
            <h1 class="lec-title">${unit.title}</h1>
          </div>
          <p class="lec-sub">${unit.tagline || ''}</p>

          <div class="sec-jump-strip">
            <button class="sec-jump-pill" data-jump="#sec-radar">Exam Radar</button>
            ${simTool ? `<button class="sec-jump-pill" data-jump="#sec-lab">Lab</button>` : ''}
            <button class="sec-jump-pill" data-jump="#sec-notes">Notes</button>
            <button class="sec-jump-pill" data-jump="#sec-practical">Practical</button>
            ${split3dTool ? `<button class="btn btn-sm btn-secondary" id="btn-split-3d" style="margin-left:auto">Split 3D</button>` : ''}
            <button class="btn btn-sm ${recallHide ? 'btn-primary' : 'btn-secondary'}" id="btn-blur-toggle" ${split3dTool ? '' : 'style="margin-left:auto"'}>
              ${recallHide ? 'Reveal Key Terms [B]' : 'Hide Key Terms [B]'}
            </button>
            <button class="btn btn-sm btn-secondary" id="btn-export-pdf">Export PDF</button>
            <button class="btn btn-sm btn-primary" id="btn-quiz-unit">Practice Unit ${unit.id}</button>
          </div>

          ${outcomesHtml}
          ${radarHtml}
          ${schematicHtml}
          ${inlineLabHtml}
          <div id="sec-notes">${sectionsHtml}</div>
          ${seniorHtml}
          ${renderCrossLinksHtml('medu1110', unit.id)}
          ${renderLecturePagerHtml(UNITS, unit.id, u => `${u.id} · ${u.shortTitle}`)}
        </div>
      </div>

      <aside class="assist-drawer hidden" id="medu-assist-drawer">
        <div class="assist-drawer-head">
          <span id="assist-drawer-title">Interactive Assist</span>
          <div style="display:flex;gap:6px">
            <button class="btn btn-sm btn-secondary" id="assist-expand-btn">Expand</button>
            <button class="btn btn-sm btn-secondary" id="assist-close-btn">Close</button>
          </div>
        </div>
        <div class="assist-drawer-body" id="assist-drawer-body"></div>
      </aside>
    </div>
  `;

  const pane = container.querySelector('#medu-lecture-pane');
  activePaneEl = pane;
  activeBlurBtnEl = container.querySelector('#btn-blur-toggle');

  container.querySelectorAll('[data-unit]').forEach(btn => {
    btn.addEventListener('click', () => onSelectUnit(btn.dataset.unit));
  });
  container.querySelectorAll('[data-pager-id]').forEach(btn => {
    btn.addEventListener('click', () => onSelectUnit(btn.dataset.pagerId));
  });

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
          const target = Math.max(0, left - (rail.clientWidth - activePill.offsetWidth) / 2);
          rail.scrollTo({ left: target, behavior: 'smooth' });
        }
      }
    } else if (activePill) {
      rail.scrollLeft = Math.max(0, activePill.offsetLeft - (rail.clientWidth - activePill.offsetWidth) / 2);
    }
    lastRailScrollLeft = rail.scrollLeft;
    syncRailFade(rail);
    rail.addEventListener('scroll', () => {
      lastRailScrollLeft = rail.scrollLeft;
      syncRailFade(rail);
    }, { passive: true });
  }

  container.querySelectorAll('[data-jump]').forEach(b => {
    b.addEventListener('click', () => {
      const secId = b.dataset.jump.replace(/^#/, '');
      try { history.replaceState(null, '', `#unit/${unit.id}/${secId}`); } catch { /* ignore */ }
      container.querySelector(b.dataset.jump)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  if (initialSection) {
    requestAnimationFrame(() => {
      container.querySelector(`#${initialSection}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  container.querySelectorAll('[data-zoom-src]').forEach(tile => {
    tile.addEventListener('click', () => openLightbox(tile.dataset.zoomSrc, tile.dataset.zoomCap));
  });

  pane.addEventListener('click', e => {
    if (e.target.classList.contains('cloze-term')) {
      e.target.classList.toggle('is-revealed');
    }
  });
  activeBlurBtnEl.addEventListener('click', () => {
    recallHide = !recallHide;
    pane.classList.toggle('recall-hide', recallHide);
    activeBlurBtnEl.textContent = recallHide ? 'Reveal Key Terms [B]' : 'Hide Key Terms [B]';
  });

  container.querySelector('#btn-export-pdf').addEventListener('click', () => {
    const pdfItems = UNITS.map(u => ({
      id: u.id,
      badge: `Unit ${u.id}`,
      title: u.title,
      summary: u.tagline || '',
      outcomes: u.learningOutcomes || [],
      radar: u.examRadar?.patterns || [],
      sections: (u.sections || []).map((sec, idx) => ({
        title: sec.title,
        cite: sec.cite || '',
        bullets: sec.bullets || [],
        tables: sec.tables || (sec.table ? [sec.table] : []),
        figures: (u.figures || []).filter(f => (f.secIdx ?? 0) === idx),
        pearl: sec.pearl || null
      })),
      diagrams: u.schematicSvg ? [{ title: u.schematicTitle || 'Schematic Overview', svg: u.schematicSvg }] : [],
      callouts: (u.seniorTips || []).length ? [{ kind: 'pearl', title: 'Practical Tips', bullets: u.seniorTips }] : []
    }));
    openPdfExportModal({ courseCode: 'MEDU1110', items: pdfItems, currentId: unit.id });
  });
  container.querySelector('#btn-quiz-unit').addEventListener('click', () => onPracticeUnit(unit.id));

  const prog = container.querySelector('#medu-read-prog');
  if (activeScrollHandler) window.removeEventListener('scroll', activeScrollHandler);
  activeScrollHandler = () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    if (prog && h > 0) prog.style.width = `${Math.min(100, Math.round((window.scrollY / h) * 100))}%`;
  };
  window.addEventListener('scroll', activeScrollHandler, { passive: true });

  const drawer = container.querySelector('#medu-assist-drawer');
  const drawerBody = container.querySelector('#assist-drawer-body');
  const drawerTitle = container.querySelector('#assist-drawer-title');
  let currentTool = null;

  async function openAssist(tool) {
    currentTool = tool;
    drawerTitle.textContent = tool.label;
    drawer.classList.remove('hidden');
    drawerBody.innerHTML = `<div style="padding:24px;color:var(--stage-muted)">Loading ${tool.label}…</div>`;
    const host = await import('./tools-host.js');
    await host.mountSplitTool(drawerBody, tool);
  }

  const inlineLabBtn = container.querySelector('#btn-inline-lab-toggle');
  const inlineLab3dBtn = container.querySelector('#btn-inline-lab-3d');
  const inlineLabBody = container.querySelector('#medu-inline-lab-body');
  if (inlineLab3dBtn && simTool) {
    inlineLab3dBtn.addEventListener('click', () => onOpenFullTool(`sim:${simTool.simId}`));
  }
  if (inlineLabBtn && inlineLabBody && simTool) {
    let labOpen = false;
    let labMounted = false;
    inlineLabBtn.addEventListener('click', async () => {
      labOpen = !labOpen;
      inlineLabBody.classList.toggle('hidden', !labOpen);
      inlineLabBtn.textContent = labOpen ? 'Hide Lab' : 'Launch Lab';
      inlineLabBtn.className = `btn btn-sm ${labOpen ? 'btn-secondary' : 'btn-primary'}`;
      if (labOpen && !labMounted) {
        labMounted = true;
        inlineLabBody.innerHTML = `<div style="padding:16px;color:var(--ink-muted)">Loading ${simTool.label}…</div>`;
        const host = await import('./tools-host.js');
        await host.mountSplitTool(inlineLabBody, simTool);
      }
    });
  }

  if (split3dTool) {
    container.querySelector('#btn-split-3d')?.addEventListener('click', () => openAssist(split3dTool));
    container.querySelector('#btn-lab-split-3d')?.addEventListener('click', () => openAssist(split3dTool));
  }

  container.querySelector('#assist-close-btn').addEventListener('click', async () => {
    drawer.classList.add('hidden');
    const host = await import('./tools-host.js');
    host.cleanupTools();
  });

  container.querySelector('#assist-expand-btn').addEventListener('click', () => {
    if (!currentTool) return;
    if (currentTool.type === 'simulator') onOpenFullTool(`sim:${currentTool.simId}`);
    else onOpenFullTool(currentTool.systemId ? `atlas:${currentTool.systemId}` : 'atlas');
  });

  if (initialTool) {
    const match = (unit.assistTools || []).find(t =>
      (initialTool.startsWith('sim:') && t.simId === initialTool.split(':')[1]) ||
      t.type === initialTool
    );
    if (match) openAssist(match);
  }
}

export function cleanupStudyView() {
  if (activeScrollHandler) {
    window.removeEventListener('scroll', activeScrollHandler);
    activeScrollHandler = null;
  }
  activePaneEl = null;
  activeBlurBtnEl = null;
}
