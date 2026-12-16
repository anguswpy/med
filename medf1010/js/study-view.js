// MEDF1010 Lecture-First Study View: Horizontal Chapter Strip, Slide-Grounded Notes, Export PDF & Native 3D/2D
import { LECTURES, LECTURES_BY_ID } from '../data/lectures-index.js';
import { renderCrossLinksHtml } from '../../shared/js/shell.js';
import { formatStudyText } from '../../shared/js/format.js';
import { mountNative3DScene, mount2DLab, cleanupMedf3D } from './labs-host.js';

let recallHide = false;
let activePaneEl = null;
let activeBlurBtnEl = null;

document.addEventListener('keydown', e => {
  if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
  if (e.key.toLowerCase() === 'b' && activePaneEl) {
    recallHide = !recallHide;
    activePaneEl.classList.toggle('recall-hide', recallHide);
    if (activeBlurBtnEl) activeBlurBtnEl.textContent = recallHide ? 'Reveal Key Terms [B]' : 'Hide Key Terms [B]';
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

export function renderStudyView(container, { lectureId = 'L6', store, onSelectLecture, onDrillLecture, fromHref = null, fromLabel = null }) {
  cleanupMedf3D();
  const lec = LECTURES_BY_ID[lectureId] || LECTURES[0];
  store.state.lastTopic = lec.id;
  store.save();

  const chapterStripHtml = LECTURES.map(l => `
    <button class="ch-pill ${l.id === lec.id ? 'is-active' : ''}" data-lec="${l.id}">
      <span class="mono" style="font-size:.74rem;opacity:.8">${l.code}</span>
      <span>${l.title.split('(')[0].trim()}</span>
    </button>
  `).join('');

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
    <div class="course-main">
      <div class="lecture-pane ${recallHide ? 'recall-hide' : ''}" id="medf-lecture-pane">
        <div class="lecture-inner" style="max-width:920px">
          <div class="chapter-pill-rail" role="navigation" aria-label="MEDF1010 Lectures">
            ${chapterStripHtml}
          </div>

          <div class="lec-eyebrow">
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
            <button class="btn btn-sm ${recallHide ? 'btn-primary' : 'btn-secondary'}" id="btn-blur-toggle" style="margin-left:auto">
              ${recallHide ? 'Reveal Key Terms [B]' : 'Hide Key Terms [B]'}
            </button>
            <button class="btn btn-sm btn-secondary" id="btn-export-pdf">Export PDF</button>
            <button class="btn btn-sm btn-primary" id="btn-drill-lec">Practice ${lec.code}</button>
          </div>

          ${c.core ? `
            <section class="note-section" id="sec-core">
              <div class="note-section-head">
                <h3 class="note-section-title">${c.title || 'Core Mechanism'}</h3>
                <span class="note-cite">${c.source || ''}</span>
              </div>
              <p style="margin:0 0 10px;line-height:1.7">${formatStudyText(c.core)}</p>
              ${c.mechanism ? `<p style="margin:0;color:var(--ink-secondary);font-size:.93rem;line-height:1.68"><strong>Mechanism:</strong> ${formatStudyText(c.mechanism)}</p>` : ''}
            </section>
          ` : ''}

          ${(lec.scenes || []).length ? `<section id="sec-3d" style="margin-bottom:18px"><div id="medf-inline-3d"></div></section>` : ''}
          ${lec.lab2d ? `<section id="sec-2d" style="margin-bottom:18px"><div id="medf-inline-2d"></div></section>` : ''}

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
              <div style="font-size:.92rem;line-height:1.68">${formatStudyText(c.analogy)}</div>
              ${c.analogyBreak ? `
                <button class="btn btn-sm btn-ghost" id="btn-analogy-toggle" style="margin-top:6px;padding-left:0">Where this analogy breaks down ▾</button>
                <div class="ctx-drawer" id="analogy-drawer"><div class="ctx-inner"><div style="padding-top:6px;font-size:.85rem;color:var(--ink-secondary)">${formatStudyText(c.analogyBreak)}</div></div></div>
              ` : ''}
            </div>
          ` : ''}

          ${c.clinical ? `
            <div class="callout-card is-tutorial">
              <div class="callout-title" style="color:var(--sage)">Clinical Correlation</div>
              <div style="font-size:.9rem;line-height:1.68">${formatStudyText(c.clinical)}</div>
            </div>
          ` : ''}

          ${lec.tutorialCase ? `
            <div class="callout-card is-tutorial">
              <div class="callout-title" style="color:var(--sage)">${lec.tutorialCase.title}</div>
              <div style="font-size:.9rem;line-height:1.68">${formatStudyText(lec.tutorialCase.body)}</div>
            </div>
          ` : ''}

          <section id="sec-traps">
            ${c.traps ? `
              <div class="callout-card is-cut">
                <div class="callout-title" style="color:var(--crimson)">Exam Trap</div>
                <div style="font-size:.9rem;line-height:1.68">${formatStudyText(c.traps)}</div>
              </div>
            ` : ''}
            ${(lec.seniorTips || []).length ? `
              <div class="callout-card is-pearl">
                <div class="callout-title" style="color:var(--ochre)">High-Yield Takeaways</div>
                <ul class="note-bullets" style="font-size:.9rem">${lec.seniorTips.map(t => `<li>${formatStudyText(t)}</li>`).join('')}</ul>
              </div>
            ` : ''}
          </section>

          ${lec.mindmap ? `
            <div class="note-section">
              <button class="btn btn-sm btn-ghost" id="btn-mindmap-toggle" style="padding-left:0;font-weight:600;font-size:.96rem">Concept Mindmap ▾</button>
              <div class="ctx-drawer" id="mindmap-drawer">
                <div class="ctx-inner">
                  <ul class="mindmap-list" style="margin-top:10px">${renderMindmapNode(lec.mindmap)}</ul>
                </div>
              </div>
            </div>
          ` : ''}

          ${renderCrossLinksHtml('medf1010', lec.id)}
        </div>
      </div>
    </div>
  `;

  const pane = container.querySelector('#medf-lecture-pane');
  activePaneEl = pane;
  activeBlurBtnEl = container.querySelector('#btn-blur-toggle');

  container.querySelectorAll('[data-lec]').forEach(b => {
    b.addEventListener('click', () => onSelectLecture(b.dataset.lec));
  });

  container.querySelectorAll('[data-jump]').forEach(b => {
    b.addEventListener('click', () => {
      container.querySelector(b.dataset.jump)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  activeBlurBtnEl.addEventListener('click', () => {
    recallHide = !recallHide;
    pane.classList.toggle('recall-hide', recallHide);
    activeBlurBtnEl.textContent = recallHide ? 'Reveal Key Terms [B]' : 'Hide Key Terms [B]';
  });

  container.querySelector('#btn-export-pdf').addEventListener('click', () => window.print());
  container.querySelector('#btn-drill-lec').addEventListener('click', () => onDrillLecture(lec.id));

  container.querySelector('#btn-analogy-toggle')?.addEventListener('click', () => {
    container.querySelector('#analogy-drawer')?.classList.toggle('open');
  });
  container.querySelector('#btn-mindmap-toggle')?.addEventListener('click', () => {
    container.querySelector('#mindmap-drawer')?.classList.toggle('open');
  });

  const prog = container.querySelector('#medf-read-prog');
  window.addEventListener('scroll', () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    if (prog && h > 0) prog.style.width = `${Math.min(100, Math.round((window.scrollY / h) * 100))}%`;
  }, { passive: true });

  const inline3d = container.querySelector('#medf-inline-3d');
  if (inline3d && (lec.scenes || []).length) {
    mountNative3DScene(inline3d, { scenes: lec.scenes, initialLab: lec.scenes[0].lab, height: '380px' });
  }
  const inline2d = container.querySelector('#medf-inline-2d');
  if (inline2d && lec.lab2d) {
    mount2DLab(inline2d, lec.lab2d.id);
  }
}
