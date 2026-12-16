// MEDF1010 Lecture-First Study View: Collapsible Rail, Slide-Grounded Notes, Visuals & Native 3D/2D
import { LECTURES, LECTURES_BY_ID } from '../data/lectures-index.js';
import { getSettings, updateSettings } from '../../shared/js/settings.js';
import { renderCrossLinksHtml } from '../../shared/js/shell.js';
import { mountNative3DScene, mount2DLab, cleanupMedf3D } from './labs-host.js';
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

function renderMindmapNode(node) {
  if (!node) return '';
  if (typeof node === 'string') return `<li>${node}</li>`;
  const list = node.branches || node.children || [];
  const kids = list.map(renderMindmapNode).join('');
  const sub = node.sub ? ` <span style="color:var(--ink-secondary);font-size:.84rem">— ${node.sub}</span>` : '';
  const slides = node.slides ? ` <span class="mono" style="font-size:.72rem;color:var(--ink-muted)">(${node.slides})</span>` : '';
  return `<li><strong>${node.label || node.title || ''}</strong>${sub}${slides}${kids ? `<ul class="mindmap-list">${kids}</ul>` : ''}</li>`;
}

export function renderStudyView(container, { lectureId = 'L6', store, onSelectLecture, onDrillLecture, initialTool = null, fromHref = null, fromLabel = null }) {
  cleanupMedf3D();
  const lec = LECTURES_BY_ID[lectureId] || LECTURES[0];
  store.state.lastTopic = lec.id;
  store.save();

  const collapsed = !!getSettings().railCollapsed;
  const coreGroup = LECTURES.filter(l => !l.saqPool);
  const saqGroup = LECTURES.filter(l => l.saqPool);

  const renderRailBtn = l => `
    <button class="rail-item ${l.id === lec.id ? 'is-active' : ''}" data-lec="${l.id}">
      <span><span class="rail-code">${l.code}</span> ${l.title.split('(')[0].trim()}</span>
      <span class="rail-badge ${l.saqPool ? 'is-saq' : ''}">${l.saqPool ? `${l.mcqs}+SAQ` : `${l.mcqs}Q`}</span>
    </button>
  `;

  const c = lec.concept || {};
  const tablesHtml = (lec.tables || []).map(tbl => `
    <section class="note-section">
      <div class="note-section-head">
        <h3 class="note-section-title">${tbl.title}</h3>
        <span class="note-cite">High-Yield Table</span>
      </div>
      <div class="med-table-wrap">
        <table class="med-table">
          <thead><tr>${tbl.headers.map(h => `<th>${h}</th>`).join('')}</tr></thead>
          <tbody>${tbl.rows.map(r => `<tr>${r.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody>
        </table>
      </div>
    </section>
  `).join('');

  container.innerHTML = `
    <div class="read-progress-track"><div class="read-progress-fill" id="medf-read-prog"></div></div>
    <div class="course-shell">
      <aside class="course-rail ${collapsed ? 'is-collapsed' : ''}" id="medf-rail">
        <div class="rail-head-bar">
          <span class="mono" style="font-size:.72rem;font-weight:600;color:var(--ink-muted)">LECTURES (L01–L12)</span>
          <button class="btn btn-sm btn-ghost" id="medf-rail-hide" title="Hide sidebar ([)">${ICONS.chevronLeft} Hide</button>
        </div>
        <div class="rail-group-label">Pre-Midterm Core (L01–L05)</div>
        ${coreGroup.map(renderRailBtn).join('')}
        <div class="rail-group-label">High-Yield SAQ Pool (L06–L12)</div>
        ${saqGroup.map(renderRailBtn).join('')}
      </aside>
      <div class="course-main">
        <div class="lecture-pane ${blurActive ? 'blur-active' : ''}" id="medf-lecture-pane">
          <div class="lecture-inner">
            <div class="lec-eyebrow">
              <button class="btn btn-sm btn-secondary rail-mobile-btn ${collapsed ? '' : 'hidden'}" id="medf-rail-open">${ICONS.menu} Lectures</button>
              ${fromHref ? `<a class="pill pill-ochre" href="${fromHref}">← Back to ${fromLabel}</a>` : ''}
              <span class="pill pill-accent">${lec.code} · ${lec.mcqs} MCQs</span>
              ${lec.saqPool ? `<span class="pill pill-ochre">High-Yield SAQ Pool</span>` : `<span class="pill">Pre-Midterm Core</span>`}
              <span class="mono" style="font-size:.76rem;color:var(--ink-muted)">${lec.source || ''}</span>
            </div>
            <h1 class="lec-title">${lec.title}</h1>
            <p class="lec-sub">${c.summary || ''}</p>

            <div class="sec-jump-strip">
              <button class="sec-jump-pill" data-jump="#sec-core">Core</button>
              ${(lec.scenes || []).length ? `<button class="sec-jump-pill" data-jump="#sec-3d">3D Model</button>` : ''}
              ${lec.lab2d ? `<button class="sec-jump-pill" data-jump="#sec-2d">2D Lab</button>` : ''}
              ${lec.diagramSvg ? `<button class="sec-jump-pill" data-jump="#sec-svg">Diagram</button>` : ''}
              ${(lec.tables || []).length ? `<button class="sec-jump-pill" data-jump="#sec-tables">Tables</button>` : ''}
              <button class="sec-jump-pill" data-jump="#sec-traps">Exam Traps</button>
              <button class="btn btn-sm ${blurActive ? 'btn-primary' : 'btn-secondary'}" id="btn-blur-toggle" style="margin-left:auto">
                ${blurActive ? 'Reveal All [B]' : 'Active-Recall Blur [B]'}
              </button>
              <button class="btn btn-sm btn-primary" id="btn-drill-lec">Drill ${lec.code}</button>
              ${lec.studio ? `<a class="btn btn-sm btn-secondary" href="${lec.studio}">Mastery Studio ↗</a>` : ''}
            </div>

            ${c.core ? `
              <section class="note-section" id="sec-core">
                <div class="note-section-head">
                  <h3 class="note-section-title">${c.title || 'Core Mechanism'}</h3>
                  <span class="note-cite">${c.source || ''}</span>
                </div>
                <p style="margin:0 0 10px">${c.core}</p>
                ${c.mechanism ? `<p style="margin:0;color:var(--ink-secondary);font-size:.93rem"><strong>Mechanism:</strong> ${c.mechanism}</p>` : ''}
              </section>
            ` : ''}

            ${(lec.scenes || []).length ? `
              <section id="sec-3d" style="margin-bottom:18px">
                <div id="medf-inline-3d"></div>
              </section>
            ` : ''}

            ${lec.lab2d ? `
              <section id="sec-2d" style="margin-bottom:18px">
                <div id="medf-inline-2d"></div>
              </section>
            ` : ''}

            ${lec.diagramSvg ? `
              <section class="note-section" id="sec-svg">
                <div class="note-section-head">
                  <h3 class="note-section-title">${lec.diagramTitle || 'Pathway Schematic'}</h3>
                  <span class="note-cite">Visual Flow</span>
                </div>
                <div style="overflow-x:auto">${lec.diagramSvg}</div>
              </section>
            ` : ''}

            <div id="sec-tables">${tablesHtml}</div>

            ${c.analogy ? `
              <div class="callout-card" style="border-left:4px solid var(--accent)">
                <div class="callout-title" style="color:var(--accent)">Memory Hook</div>
                <div style="font-size:.92rem">${c.analogy}</div>
                ${c.analogyBreak ? `<details style="margin-top:8px;font-size:.84rem;color:var(--ink-secondary)"><summary style="cursor:pointer">Where this analogy breaks down</summary><div style="margin-top:4px">${c.analogyBreak}</div></details>` : ''}
              </div>
            ` : ''}

            ${c.clinical ? `
              <div class="callout-card is-tutorial">
                <div class="callout-title" style="color:var(--sage)">Clinical Correlation</div>
                <div style="font-size:.9rem">${c.clinical}</div>
              </div>
            ` : ''}

            ${lec.tutorialCase ? `
              <div class="callout-card is-tutorial">
                <div class="callout-title" style="color:var(--sage)">${lec.tutorialCase.title}</div>
                <div style="font-size:.9rem">${lec.tutorialCase.body}</div>
              </div>
            ` : ''}

            <section id="sec-traps">
              ${c.traps ? `
                <div class="callout-card is-cut">
                  <div class="callout-title" style="color:var(--crimson)">Exam Trap</div>
                  <div style="font-size:.9rem">${c.traps}</div>
                </div>
              ` : ''}
              ${(lec.seniorTips || []).length ? `
                <div class="callout-card is-pearl">
                  <div class="callout-title" style="color:var(--ochre)">High-Yield Senior Tips</div>
                  <ul class="note-bullets" style="font-size:.9rem">${lec.seniorTips.map(t => `<li>${t}</li>`).join('')}</ul>
                </div>
              ` : ''}
            </section>

            ${lec.mindmap ? `
              <details class="note-section">
                <summary style="cursor:pointer;font-weight:600;font-size:.96rem">Concept Mindmap</summary>
                <ul class="mindmap-list" style="margin-top:10px">${renderMindmapNode(lec.mindmap)}</ul>
              </details>
            ` : ''}

            ${renderCrossLinksHtml('medf1010', lec.id)}
          </div>
        </div>
      </div>
    </div>
  `;

  const pane = container.querySelector('#medf-lecture-pane');
  const railEl = container.querySelector('#medf-rail');
  const reopenBtn = container.querySelector('#medf-rail-open');
  activePaneEl = pane;
  activeBlurBtnEl = container.querySelector('#btn-blur-toggle');
  activeRailEl = railEl;
  activeReopenBtn = reopenBtn;

  container.querySelector('#medf-rail-hide').addEventListener('click', () => {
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

  container.querySelectorAll('[data-lec]').forEach(b => {
    b.addEventListener('click', () => onSelectLecture(b.dataset.lec));
  });

  container.querySelectorAll('[data-jump]').forEach(b => {
    b.addEventListener('click', () => {
      container.querySelector(b.dataset.jump)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  activeBlurBtnEl.addEventListener('click', () => {
    blurActive = !blurActive;
    pane.classList.toggle('blur-active', blurActive);
    activeBlurBtnEl.textContent = blurActive ? 'Reveal All [B]' : 'Active-Recall Blur [B]';
  });

  container.querySelector('#btn-drill-lec').addEventListener('click', () => onDrillLecture(lec.id));

  // Reading progress bar
  const prog = container.querySelector('#medf-read-prog');
  window.addEventListener('scroll', () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    if (prog && h > 0) prog.style.width = `${Math.min(100, Math.round((window.scrollY / h) * 100))}%`;
  }, { passive: true });

  // Mount native 3D scene & 2D lab inline
  const inline3d = container.querySelector('#medf-inline-3d');
  if (inline3d && (lec.scenes || []).length) {
    mountNative3DScene(inline3d, { scenes: lec.scenes, initialLab: lec.scenes[0].lab, height: '380px' });
  }
  const inline2d = container.querySelector('#medf-inline-2d');
  if (inline2d && lec.lab2d) {
    mount2DLab(inline2d, lec.lab2d.id);
  }
}
