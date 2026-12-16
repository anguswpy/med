// MEDU1110 Lecture-First Study View + Split-Screen 3D/Simulator Assist Drawer
import { UNITS, UNITS_BY_ID } from '../data/units-index.js';
import { renderCrossLinksHtml } from '../../shared/js/shell.js';

let blurActive = false;
let activePaneEl = null;
let activeBlurBtnEl = null;

document.addEventListener('keydown', e => {
  if (e.key.toLowerCase() === 'b' && activePaneEl && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) {
    blurActive = !blurActive;
    activePaneEl.classList.toggle('blur-active', blurActive);
    if (activeBlurBtnEl) activeBlurBtnEl.textContent = blurActive ? 'Reveal All [B]' : 'Active-Recall Blur [B]';
  }
});

function formatCloze(text) {
  return String(text || '').replace(/\{\{([^}]+)\}\}/g, '<span class="cloze-term" tabindex="0" role="button" title="Click to reveal">$1</span>');
}

export function renderStudyView(container, { unitId = '01', store, onSelectUnit, onPracticeUnit, onOpenFullTool, initialTool = null, fromHref = null, fromLabel = null }) {
  const unit = UNITS_BY_ID[unitId] || UNITS[0];
  store.state.lastTopic = unit.id;
  store.save();

  const railHtml = UNITS.map(u => `
    <button class="rail-item ${u.id === unit.id ? 'is-active' : ''}" data-unit="${u.id}">
      <span><span class="rail-code">${u.id}</span> ${u.shortTitle}</span>
      <span class="rail-badge">${u.examWeight || ''}</span>
    </button>
  `).join('');

  const assistBtns = (unit.assistTools || []).map((t, i) => `
    <button class="btn btn-sm btn-secondary" data-assist-idx="${i}">${t.label}</button>
  `).join('');

  const outcomesHtml = (unit.learningOutcomes || []).length ? `
    <div class="callout-card" style="padding:12px 16px">
      <div class="callout-title" style="color:var(--accent)">2026–27 Learning Outcomes</div>
      <ul class="note-bullets" style="font-size:.88rem;color:var(--ink-secondary)">
        ${unit.learningOutcomes.map(o => `<li>${o}</li>`).join('')}
      </ul>
    </div>
  ` : '';

  const radarHtml = unit.examRadar ? `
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
  ` : '';

  const schematicHtml = unit.schematicSvg ? `
    <div class="note-section">
      <div class="note-section-head">
        <h3 class="note-section-title">${unit.schematicTitle || 'Schematic Overview'}</h3>
        <span class="note-cite">Dual-Coding Diagram</span>
      </div>
      <div style="overflow-x:auto">${unit.schematicSvg}</div>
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
    <div class="callout-card is-pearl">
      <div class="callout-title" style="color:var(--ochre)">Practical & Senior Tips (Colman ’30 · Ander’s Practical)</div>
      <ul class="note-bullets" style="font-size:.9rem">
        ${unit.seniorTips.map(t => `<li>${t}</li>`).join('')}
      </ul>
    </div>
  ` : '';

  container.innerHTML = `
    <div class="course-shell">
      <aside class="course-rail" id="medu-rail">
        <div class="rail-group-label">MEDU1110 Units (00–07)</div>
        ${railHtml}
      </aside>
      <div class="course-main">
        <div class="lecture-pane ${blurActive ? 'blur-active' : ''}" id="medu-lecture-pane">
          <div class="lecture-inner">
            <div class="lec-eyebrow">
              <button class="btn btn-sm btn-secondary" id="medu-rail-toggle" style="display:none">☰ Units</button>
              ${fromHref ? `<a class="pill pill-ochre" href="${fromHref}">← Back to ${fromLabel}</a>` : ''}
              <span class="pill pill-accent">Unit ${unit.id} · ${unit.shortTitle}</span>
              <span class="pill">${unit.examWeight || 'Core'}</span>
              <span class="mono" style="font-size:.76rem;color:var(--ink-muted)">${unit.subtitle || ''}</span>
            </div>
            <h1 class="lec-title">${unit.title}</h1>
            <p class="lec-sub">${unit.tagline || ''}</p>

            <div class="assist-bar">
              ${assistBtns}
              <button class="btn btn-sm ${blurActive ? 'btn-primary' : 'btn-secondary'}" id="btn-blur-toggle">
                ${blurActive ? 'Reveal All [B]' : 'Active-Recall Blur [B]'}
              </button>
              <button class="btn btn-sm btn-primary" id="btn-quiz-unit">Quiz Unit ${unit.id}</button>
            </div>

            ${outcomesHtml}
            ${radarHtml}
            ${schematicHtml}
            ${sectionsHtml}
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

  container.querySelectorAll('[data-unit]').forEach(btn => {
    btn.addEventListener('click', () => onSelectUnit(btn.dataset.unit));
  });

  const pane = container.querySelector('#medu-lecture-pane');
  activePaneEl = pane;
  activeBlurBtnEl = container.querySelector('#btn-blur-toggle');
  const railEl = container.querySelector('#medu-rail');
  const railToggle = container.querySelector('#medu-rail-toggle');
  if (window.innerWidth <= 960 && railToggle) railToggle.style.display = 'inline-flex';
  railToggle?.addEventListener('click', () => railEl.classList.toggle('is-open'));
  pane.addEventListener('click', e => {
    if (e.target.classList.contains('cloze-term')) {
      e.target.classList.toggle('is-revealed');
    }
  });
  container.querySelector('#btn-blur-toggle').addEventListener('click', () => {
    blurActive = !blurActive;
    pane.classList.toggle('blur-active', blurActive);
    container.querySelector('#btn-blur-toggle').textContent = blurActive ? 'Reveal All [B]' : 'Active-Recall Blur [B]';
  });

  container.querySelectorAll('[data-mark-read]').forEach(btn => {
    btn.addEventListener('click', () => {
      store.markSectionRead(btn.dataset.markRead);
      btn.className = 'btn btn-sm btn-primary';
      btn.textContent = '✓ Read';
    });
  });

  container.querySelector('#btn-quiz-unit').addEventListener('click', () => onPracticeUnit(unit.id));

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
