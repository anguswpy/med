// MEDU1110 Lecture-First Study View: Collapsible Rail, Lecture Figures, Native 3D/Sim & Split Assist
import { UNITS, UNITS_BY_ID } from '../data/units-index.js';
import { getSettings, updateSettings } from '../../shared/js/settings.js';
import { renderCrossLinksHtml } from '../../shared/js/shell.js';
import { ICONS } from '../../shared/js/icons.js';

let blurActive = false;
let activePaneEl = null;
let activeBlurBtnEl = null;
let activeRailEl = null;
let activeReopenBtn = null;

document.addEventListener('keydown', e => {
  if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
  if (e.key.toLowerCase() === 'b' && activePaneEl) {
    blurActive = !blurActive;
    activePaneEl.classList.toggle('blur-active', blurActive);
    if (activeBlurBtnEl) activeBlurBtnEl.textContent = blurActive ? 'Reveal All [B]' : 'Active-Recall Blur [B]';
  }
  if (e.key === '[' && activeRailEl) {
    const next = !activeRailEl.classList.contains('is-collapsed');
    activeRailEl.classList.toggle('is-collapsed', next);
    if (activeReopenBtn) activeReopenBtn.classList.toggle('hidden', !next);
    updateSettings({ railCollapsed: next });
  }
});

function formatCloze(text) {
  return String(text || '').replace(/\{\{([^}]+)\}\}/g, '<span class="cloze-term" tabindex="0" role="button" title="Click to reveal">$1</span>');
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

export function renderStudyView(container, { unitId = '01', store, onSelectUnit, onPracticeUnit, onOpenFullTool, initialTool = null, fromHref = null, fromLabel = null }) {
  const unit = UNITS_BY_ID[unitId] || UNITS[0];
  store.state.lastTopic = unit.id;
  store.save();

  const collapsed = !!getSettings().railCollapsed;

  const railHtml = UNITS.map(u => `
    <button class="rail-item ${u.id === unit.id ? 'is-active' : ''}" data-unit="${u.id}">
      <span><span class="rail-code">${u.id}</span> ${u.shortTitle}</span>
      <span class="rail-badge">${u.examWeight || ''}</span>
    </button>
  `).join('');

  const assistBtns = (unit.assistTools || []).map((t, i) => `
    <button class="btn btn-sm btn-secondary" data-assist-idx="${i}">${t.label}</button>
  `).join('');

  const figuresHtml = (unit.figures || []).length ? `
    <section class="note-section" id="sec-figures">
      <div class="note-section-head">
        <h3 class="note-section-title">Official Lecture Figures</h3>
        <span class="note-cite">Click any figure to zoom</span>
      </div>
      <div class="figures-grid">
        ${unit.figures.map(f => `
          <div class="figure-tile" data-zoom-src="${f.src}" data-zoom-cap="${f.caption}">
            <img src="${f.src}" alt="${f.caption}" loading="lazy" />
            <div class="figure-caption">${f.caption}</div>
          </div>
        `).join('')}
      </div>
    </section>
  ` : '';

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
        <div class="callout-title" style="color:var(--accent)">Exam Radar · ${unit.primarySource || 'CUHK Past Papers'}</div>
        <ul class="note-bullets" style="font-size:.9rem">
          ${(unit.examRadar.patterns || []).map(p => `<li>${formatCloze(p)}</li>`).join('')}
        </ul>
      </div>
      ${unit.examRadar.cutWatch ? `
        <div class="callout-card is-cut">
          <div class="callout-title" style="color:var(--crimson)">Cut / Scope Watch</div>
          <div style="font-size:.88rem">${unit.examRadar.cutWatch}</div>
        </div>
      ` : ''}
    </section>
  ` : '';

  const schematicHtml = unit.schematicSvg ? `
    <div class="note-section">
      <div class="note-section-head">
        <h3 class="note-section-title">${unit.schematicTitle || 'Schematic Overview'}</h3>
        <span class="note-cite">Dual-Coding Diagram</span>
      </div>
      <div class="schematic-frame">${unit.schematicSvg}</div>
    </div>
  ` : '';

  const sectionsHtml = (unit.sections || []).map((sec, idx) => {
    const readKey = `${unit.id}_${idx}`;
    const isRead = !!store.state.readSections[readKey];
    return `
      <section class="note-section" data-sec-key="${readKey}">
        <div class="note-section-head">
          <h3 class="note-section-title">${sec.title}</h3>
          <div style="display:flex;align-items:center;gap:8px">
            <span class="note-cite">${sec.cite || ''}</span>
            <button class="btn btn-sm ${isRead ? 'btn-primary' : 'btn-secondary'}" data-mark-read="${readKey}">
              ${isRead ? '✓ Read' : 'Mark Read'}
            </button>
          </div>
        </div>
        <ul class="note-bullets">
          ${(sec.bullets || []).map(b => `<li>${formatCloze(b)}</li>`).join('')}
        </ul>
        ${sec.pearl ? `
          <div class="callout-card is-pearl" style="margin-top:12px;margin-bottom:0">
            <div class="callout-title" style="color:var(--ochre)">${sec.pearl.title}</div>
            <div style="font-size:.9rem">${formatCloze(sec.pearl.body)}</div>
          </div>
        ` : ''}
      </section>
    `;
  }).join('');

  const seniorHtml = (unit.seniorTips || []).length ? `
    <section class="callout-card is-pearl" id="sec-practical">
      <div class="callout-title" style="color:var(--ochre)">Practical & Senior Tips (Colman ’30 · Ander’s Practical)</div>
      <ul class="note-bullets" style="font-size:.9rem">
        ${unit.seniorTips.map(t => `<li>${t}</li>`).join('')}
      </ul>
    </section>
  ` : '';

  container.innerHTML = `
    <div class="read-progress-track"><div class="read-progress-fill" id="medu-read-prog"></div></div>
    <div class="course-shell">
      <aside class="course-rail ${collapsed ? 'is-collapsed' : ''}" id="medu-rail">
        <div class="rail-head-bar">
          <span class="mono" style="font-size:.72rem;font-weight:600;color:var(--ink-muted)">UNITS (00–07)</span>
          <button class="btn btn-sm btn-ghost" id="medu-rail-hide" title="Hide sidebar ([)">${ICONS.chevronLeft} Hide</button>
        </div>
        ${railHtml}
      </aside>
      <div class="course-main">
        <div class="lecture-pane ${blurActive ? 'blur-active' : ''}" id="medu-lecture-pane">
          <div class="lecture-inner">
            <div class="lec-eyebrow">
              <button class="btn btn-sm btn-secondary rail-mobile-btn ${collapsed ? '' : 'hidden'}" id="medu-rail-open">${ICONS.menu} Units</button>
              ${fromHref ? `<a class="pill pill-ochre" href="${fromHref}">← Back to ${fromLabel}</a>` : ''}
              <span class="pill pill-accent">Unit ${unit.id} · ${unit.shortTitle}</span>
              <span class="pill">${unit.examWeight || 'Core'}</span>
              <span class="mono" style="font-size:.76rem;color:var(--ink-muted)">${unit.subtitle || ''}</span>
            </div>
            <h1 class="lec-title">${unit.title}</h1>
            <p class="lec-sub">${unit.tagline || ''}</p>

            <div class="sec-jump-strip">
              <button class="sec-jump-pill" data-jump="#sec-radar">Exam Radar</button>
              ${(unit.figures || []).length ? `<button class="sec-jump-pill" data-jump="#sec-figures">Figures</button>` : ''}
              <button class="sec-jump-pill" data-jump="#sec-notes">Notes</button>
              <button class="sec-jump-pill" data-jump="#sec-practical">Practical</button>
              <button class="btn btn-sm ${blurActive ? 'btn-primary' : 'btn-secondary'}" id="btn-blur-toggle" style="margin-left:auto">
                ${blurActive ? 'Reveal All [B]' : 'Active-Recall Blur [B]'}
              </button>
              <button class="btn btn-sm btn-primary" id="btn-quiz-unit">Quiz Unit ${unit.id}</button>
            </div>

            <div class="assist-bar">
              ${assistBtns}
            </div>

            ${outcomesHtml}
            ${radarHtml}
            ${figuresHtml}
            ${schematicHtml}
            <div id="sec-notes">${sectionsHtml}</div>
            ${seniorHtml}
            ${renderCrossLinksHtml('medu1110', unit.id)}
          </div>
        </div>

        <aside class="assist-drawer hidden" id="medu-assist-drawer">
          <div class="assist-drawer-head">
            <span id="assist-drawer-title">Interactive Assist</span>
            <div style="display:flex;gap:6px">
              <button class="btn btn-sm btn-secondary" id="assist-expand-btn">Expand</button>
              <button class="btn btn-sm btn-secondary" id="assist-close-btn">✕</button>
            </div>
          </div>
          <div class="assist-drawer-body" id="assist-drawer-body"></div>
        </aside>
      </div>
    </div>
  `;

  const pane = container.querySelector('#medu-lecture-pane');
  const railEl = container.querySelector('#medu-rail');
  const reopenBtn = container.querySelector('#medu-rail-open');
  activePaneEl = pane;
  activeBlurBtnEl = container.querySelector('#btn-blur-toggle');
  activeRailEl = railEl;
  activeReopenBtn = reopenBtn;

  container.querySelector('#medu-rail-hide').addEventListener('click', () => {
    railEl.classList.add('is-collapsed');
    reopenBtn.classList.remove('hidden');
    updateSettings({ railCollapsed: true });
  });
  reopenBtn.addEventListener('click', () => {
    railEl.classList.remove('is-collapsed');
    railEl.classList.add('is-open');
    reopenBtn.classList.add('hidden');
    updateSettings({ railCollapsed: false });
  });

  container.querySelectorAll('[data-unit]').forEach(btn => {
    btn.addEventListener('click', () => onSelectUnit(btn.dataset.unit));
  });

  container.querySelectorAll('[data-jump]').forEach(b => {
    b.addEventListener('click', () => {
      container.querySelector(b.dataset.jump)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  container.querySelectorAll('[data-zoom-src]').forEach(tile => {
    tile.addEventListener('click', () => openLightbox(tile.dataset.zoomSrc, tile.dataset.zoomCap));
  });

  pane.addEventListener('click', e => {
    if (e.target.classList.contains('cloze-term')) {
      e.target.classList.toggle('is-revealed');
    }
  });
  activeBlurBtnEl.addEventListener('click', () => {
    blurActive = !blurActive;
    pane.classList.toggle('blur-active', blurActive);
    activeBlurBtnEl.textContent = blurActive ? 'Reveal All [B]' : 'Active-Recall Blur [B]';
  });

  container.querySelectorAll('[data-mark-read]').forEach(btn => {
    btn.addEventListener('click', () => {
      store.markSectionRead(btn.dataset.markRead);
      btn.className = 'btn btn-sm btn-primary';
      btn.textContent = '✓ Read';
    });
  });

  container.querySelector('#btn-quiz-unit').addEventListener('click', () => onPracticeUnit(unit.id));

  const prog = container.querySelector('#medu-read-prog');
  window.addEventListener('scroll', () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    if (prog && h > 0) prog.style.width = `${Math.min(100, Math.round((window.scrollY / h) * 100))}%`;
  }, { passive: true });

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

  container.querySelectorAll('[data-assist-idx]').forEach(btn => {
    btn.addEventListener('click', () => {
      const tool = unit.assistTools[parseInt(btn.dataset.assistIdx, 10)];
      if (tool) openAssist(tool);
    });
  });

  container.querySelector('#assist-close-btn').addEventListener('click', async () => {
    drawer.classList.add('hidden');
    const host = await import('./tools-host.js');
    host.cleanupTools();
  });

  container.querySelector('#assist-expand-btn').addEventListener('click', () => {
    if (!currentTool) return;
    if (currentTool.type === 'simulator') onOpenFullTool(`sim:${currentTool.simId}`);
    else onOpenFullTool('atlas');
  });

  if (initialTool) {
    const match = (unit.assistTools || []).find(t =>
      (initialTool.startsWith('sim:') && t.simId === initialTool.split(':')[1]) ||
      t.type === initialTool
    );
    if (match) openAssist(match);
  }
}
