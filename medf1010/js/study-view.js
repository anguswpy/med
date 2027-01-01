// MEDF1010 Lecture-First Study View: Horizontal Chapter Strip, Slide-Grounded Notes, Export PDF & Native 3D/2D
import { LECTURES, LECTURES_BY_ID } from '../data/lectures-index.js';
import { renderCrossLinksHtml, renderLecturePagerHtml, openLightbox } from '../../shared/js/shell.js';
import { formatStudyText, formatChunkedCore, cleanSourceRef, renderContentsHtml, renderSectionTablesHtml, LOAD_ERROR_HTML } from '../../shared/js/format.js';
import { renderLearnPrimerHtml } from '../../shared/js/learn-mode.js';
import { buildChecks, mountRecall, renderRecallHtml, renderRecallPanelHtml, renderRecallSummaryHtml } from '../../shared/js/recall.js';
import { RECALL } from '../data/recall.js';

const CHECKS = buildChecks(RECALL, LECTURES, l => `Lecture ${l.id.slice(1)}`);

// The 3D engine downloads only when a model or lab is about to scroll into view.
let labsMod = null;
let labObserver = null;
const loadLabs = async () => (labsMod ||= await import('./labs-host.js'));
function cleanupLabs() {
  labObserver?.disconnect();
  labObserver = null;
  labsMod?.cleanupMedf3D();
}
function mountWhenNear(el, mount) {
  labObserver ||= new IntersectionObserver((entries) => entries.forEach(async (en) => {
    if (!en.isIntersecting) return;
    labObserver?.unobserve(en.target);
    try {
      const labs = await loadLabs();
      if (en.target.isConnected) en.target._mount(labs);
    } catch { en.target.innerHTML = LOAD_ERROR_HTML; }
  }), { rootMargin: '700px 0px' });
  el._mount = mount;
  labObserver.observe(el);
}

let recallHide = false;
let activePaneEl = null;
let activeBlurBtnEl = null;
let activeScrollHandler = null;
let lastRailScrollLeft = null;

document.addEventListener('keydown', e => {
  if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
  if (e.key.toLowerCase() === 'b' && !e.metaKey && !e.ctrlKey && !e.altKey && activePaneEl) {
    recallHide = !recallHide;
    activePaneEl.classList.toggle('recall-hide', recallHide);
    if (activeBlurBtnEl) activeBlurBtnEl.textContent = recallHide ? 'Reveal Key Terms [B]' : 'Hide Key Terms [B]';
  }
});

function renderConceptMindmap(mm) {
  if (!mm) return '';
  if (!mm.root && !mm.branches) return '';
  const root = mm.root || {};
  const branches = mm.branches || [];
  const colorMap = {
    plum: '#a855f7',
    sage: 'var(--sage)',
    ochre: 'var(--ochre)',
    slate: 'var(--accent)'
  };
  const rootHtml = `
    <div class="mm-root-card">
      <div class="mm-root-head">
        <strong>${root.label || mm.title || ''}</strong>
        ${root.slides ? `<span class="cite-tag">${root.slides}</span>` : ''}
      </div>
      ${root.sub ? `<div class="mm-sub">${root.sub}</div>` : ''}
      ${root.note ? `<div class="mm-note">${formatStudyText(root.note)}</div>` : ''}
      ${(root.bullets || []).length ? `<ul class="note-bullets mm-bullets">${root.bullets.map(b => `<li>${formatStudyText(b)}</li>`).join('')}</ul>` : ''}
    </div>
  `;
  const branchesHtml = branches.map(b => {
    const col = colorMap[b.color] || 'var(--accent)';
    const kidsHtml = (b.children || []).length ? `
      <details class="mm-children">
        <summary>Sub-topics (${b.children.length})</summary>
        <div class="mm-child-list">
          ${b.children.map(ch => `
            <div class="mm-child-item">
              <div class="mm-child-head">
                <strong>${ch.label || ''}</strong>
                ${ch.slides ? `<span class="cite-tag">${ch.slides}</span>` : ''}
              </div>
              ${ch.sub ? `<div class="mm-sub">${ch.sub}</div>` : ''}
              ${ch.note ? `<div class="mm-note">${formatStudyText(ch.note)}</div>` : ''}
              ${(ch.bullets || []).length ? `<ul class="note-bullets mm-bullets">${ch.bullets.map(x => `<li>${formatStudyText(x)}</li>`).join('')}</ul>` : ''}
            </div>
          `).join('')}
        </div>
      </details>
    ` : '';
    return `
      <div class="mm-branch-card" style="--mc:${col}">
        <div class="mm-branch-head">
          <strong>${b.label || ''}</strong>
          ${b.slides ? `<span class="cite-tag">${b.slides}</span>` : ''}
        </div>
        ${b.sub ? `<div class="mm-sub">${b.sub}</div>` : ''}
        ${b.note ? `<div class="mm-note">${formatStudyText(b.note)}</div>` : ''}
        ${(b.bullets || []).length ? `<ul class="note-bullets mm-bullets">${b.bullets.map(x => `<li>${formatStudyText(x)}</li>`).join('')}</ul>` : ''}
        ${b.clinical ? `<div class="mm-clinical"><strong>Clinical:</strong> ${formatStudyText(b.clinical)}</div>` : ''}
        ${kidsHtml}
      </div>
    `;
  }).join('');
  return `${rootHtml}<div class="mm-grid">${branchesHtml}</div>`;
}

export function renderStudyView(container, { lectureId = 'L6', store, onSelectLecture, onDrillLecture, onHudUpdate, initialSection = null, fromHref = null, fromLabel = null }) {
  cleanupLabs();
  const lec = LECTURES_BY_ID[lectureId] || LECTURES[0];
  store.state.lastTopic = lec.id;
  store.save();

  const formatNum = (item) => (item.code || item.id).replace(/^L/i, '').padStart(2, '0');
  const lecNum = formatNum(lec);

  const chapterStripHtml = LECTURES.map(l => `
    <button class="ch-pill ${l.id === lec.id ? 'is-active' : ''}" data-lec="${l.id}">
      <span class="mono" style="font-size:.74rem;opacity:.8">${formatNum(l)}</span>
      <span>${l.title.split('(')[0].trim()}</span>
    </button>
  `).join('');

  const c = lec.concept || {};
  const tablesHtml = (lec.tables || []).map(tbl => `
    <section class="note-section">
      <div class="note-section-head">
        <h3 class="note-section-title">${tbl.title}</h3>
      </div>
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
    <div class="read-progress-track"><div class="read-progress-fill" id="medf-read-prog"></div></div>
    <div class="course-main">
      <div class="lecture-pane ${recallHide ? 'recall-hide' : ''}" id="medf-lecture-pane">
        <div class="lecture-inner" style="max-width:920px">
          <div class="chapter-pill-rail" role="navigation" aria-label="MEDF1010 Lectures">
            ${chapterStripHtml}
          </div>

          ${fromHref ? `<div class="lec-eyebrow"><a class="pill pill-ochre" href="${fromHref}">← Back to ${fromLabel}</a></div>` : ''}
          <div class="lec-title-row">
            <span class="lec-title-badge" aria-label="Lecture ${lecNum}">${lecNum}</span>
            <h1 class="lec-title">${lec.title}</h1>
          </div>
          <p class="lec-sub">${c.summary || ''}</p>

          <div class="sec-jump-strip">
            <button class="sec-jump-pill" data-jump="#sec-core">Core</button>
            ${(lec.sections || []).length ? `<button class="sec-jump-pill" data-jump="#sec-notes">Lecture Notes</button><button class="sec-jump-pill" data-jump="#sec-recall">Recall</button>` : ''}
            ${(lec.scenes || []).length ? `<button class="sec-jump-pill" data-jump="#sec-3d">3D Model</button>` : ''}
            ${lec.lab2d ? `<button class="sec-jump-pill" data-jump="#sec-2d">2D Lab</button>` : ''}
            ${lec.diagramSvg ? `<button class="sec-jump-pill" data-jump="#sec-svg">Diagram</button>` : ''}
            ${(lec.tables || []).length ? `<button class="sec-jump-pill" data-jump="#sec-tables">Tables</button>` : ''}
            ${lec.mindmap ? `<button class="sec-jump-pill" data-jump="#sec-mindmap">Mindmap</button>` : ''}
            <button class="sec-jump-pill" data-jump="#sec-traps">Exam Traps</button>
            <button class="btn btn-sm ${recallHide ? 'btn-primary' : 'btn-secondary'}" id="btn-blur-toggle" style="margin-left:auto">
              ${recallHide ? 'Reveal Key Terms [B]' : 'Hide Key Terms [B]'}
            </button>
            <button class="btn btn-sm btn-secondary" id="btn-export-pdf">Export PDF</button>
            <button class="btn btn-sm btn-primary" id="btn-drill-lec">Practice ${lec.code}</button>
          </div>

          ${renderRecallPanelHtml(RECALL, lec.id)}
          ${renderContentsHtml(lec.sections)}
          ${renderLearnPrimerHtml('medf1010', lec.id)}

          ${c.core ? `
            <section class="note-section" id="sec-core">
              <div class="note-section-head">
                <h3 class="note-section-title">${c.title || 'Core Mechanism'}</h3>
                <span class="note-cite">${cleanSourceRef(c.source)}</span>
              </div>
              <div style="margin-bottom:10px">${formatChunkedCore(c.core)}</div>
              ${c.mechanism ? `<p style="margin:0;color:var(--ink-secondary);font-size:.93rem;line-height:1.68"><strong>Mechanism:</strong> ${formatStudyText(c.mechanism)}</p>` : ''}
              ${(lec.figures || []).length ? `
                <div class="sec-figures-wrap">
                  <div class="figures-grid">
                    ${lec.figures.map(f => `
                      <div class="figure-tile" data-zoom-src="${f.src}" data-zoom-cap="${f.caption}">
                        <img src="${f.src}" width="${f.w}" height="${f.h}" alt="${f.caption}" loading="lazy" decoding="async" />
                        <div class="figure-caption">${f.caption}</div>
                      </div>
                    `).join('')}
                  </div>
                </div>
              ` : ''}
            </section>
          ` : ''}

          ${(lec.sections || []).length ? `
            <div id="sec-notes">
              ${lec.sections.map((sec, i) => `
                <section class="note-section" id="note-${i + 1}">
                  <div class="note-section-head">
                    <h3 class="note-section-title">${sec.title}</h3>
                    ${sec.cite ? `<span class="note-cite">${sec.cite}</span>` : ''}
                  </div>
                  <ul class="note-bullets">
                    ${(sec.bullets || []).map(b => `<li>${formatStudyText(b)}</li>`).join('')}
                  </ul>
                  ${renderSectionTablesHtml(sec)}
                  ${renderRecallHtml(RECALL, lec.id, i)}
                </section>
              `).join('')}
            </div>
            ${renderRecallSummaryHtml(RECALL, lec.id)}
          ` : ''}

          ${(lec.scenes || []).length ? `<section id="sec-3d" style="margin-bottom:18px"><div id="medf-inline-3d" class="lab-slot"></div></section>` : ''}
          ${lec.lab2d ? `<section id="sec-2d" style="margin-bottom:18px"><div id="medf-inline-2d" class="lab-slot"></div></section>` : ''}

          ${lec.diagramSvg ? `
            <section class="note-section" id="sec-svg">
              <div class="note-section-head">
                <h3 class="note-section-title">${lec.diagramTitle || 'Pathway Schematic'}</h3>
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
              <div style="font-size:.9rem;line-height:1.68">${c.clinical.length > 200 ? formatChunkedCore(c.clinical) : formatStudyText(c.clinical)}</div>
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
                <div style="font-size:.9rem;line-height:1.68">${c.traps.length > 200 ? formatChunkedCore(c.traps) : formatStudyText(c.traps)}</div>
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
            <section class="note-section" id="sec-mindmap" style="margin-top:18px">
              <div class="note-section-head">
                <div>
                  <h3 class="note-section-title">Concept Mindmap</h3>
                  <div style="font-size:.78rem;color:var(--ink-muted);margin-top:2px">Visual tree overview — expand for quick big-picture review</div>
                </div>
                <button class="btn btn-sm btn-secondary" id="btn-mindmap-toggle">Show ▾</button>
              </div>
              <div class="ctx-drawer" id="mindmap-drawer">
                <div class="ctx-inner">
                  ${renderConceptMindmap(lec.mindmap)}
                </div>
              </div>
            </section>
          ` : ''}

          ${renderLecturePagerHtml(LECTURES, lec.id, l => `${l.code} · ${l.title}`)}
          ${renderCrossLinksHtml('medf1010', lec.id)}
        </div>
      </div>
    </div>
  `;

  const pane = container.querySelector('#medf-lecture-pane');
  container.querySelectorAll('[data-pager-id]').forEach(b => b.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    onSelectLecture(b.dataset.pagerId);
  }));
  activePaneEl = pane;
  activeBlurBtnEl = container.querySelector('#btn-blur-toggle');

  container.querySelectorAll('[data-lec]').forEach(b => {
    b.addEventListener('click', () => onSelectLecture(b.dataset.lec));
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
      if (secId === 'sec-mindmap') {
        const dr = container.querySelector('#mindmap-drawer');
        const tbtn = container.querySelector('#btn-mindmap-toggle');
        if (dr && !dr.classList.contains('open')) {
          dr.classList.add('open');
          if (tbtn) tbtn.textContent = 'Hide ▴';
        }
      }
      try { history.replaceState(null, '', `#lecture/${lec.id}/${secId}`); } catch { /* ignore */ }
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
    if (e.target.classList.contains('cloze-term')) e.target.classList.toggle('is-revealed');
  });
  mountRecall(pane, { store, checks: CHECKS, topic: lec.id, onPractice: () => onDrillLecture(lec.id), onHudUpdate });
  activeBlurBtnEl.addEventListener('click', () => {
    recallHide = !recallHide;
    pane.classList.toggle('recall-hide', recallHide);
    activeBlurBtnEl.textContent = recallHide ? 'Reveal Key Terms [B]' : 'Hide Key Terms [B]';
  });

  container.querySelector('#btn-export-pdf').addEventListener('click', async () => {
    const { openPdfExportModal } = await import('../../shared/js/pdf-export.js');
    const pdfItems = LECTURES.map(l => {
      const lc = l.concept || {};
      const secs = [];
      if (lc.core) {
        secs.push({
          title: lc.title || 'Core Mechanism',
          cite: lc.source || '',
          text: lc.core,
          subtext: lc.mechanism || '',
          figures: l.figures || []
        });
      }
      (l.sections || []).forEach(sec => {
        secs.push({
          title: sec.title,
          cite: sec.cite || '',
          bullets: sec.bullets || [],
          tables: sec.tables || (sec.table ? [sec.table] : [])
        });
      });
      (l.tables || []).forEach(tbl => {
        secs.push({ title: tbl.title, table: tbl });
      });
      const callouts = [];
      if (lc.analogy) callouts.push({ kind: 'pearl', title: 'Memory Hook', body: lc.analogy });
      if (lc.clinical) callouts.push({ kind: 'pearl', title: 'Clinical Correlation', body: lc.clinical });
      if (l.tutorialCase) callouts.push({ kind: 'pearl', title: l.tutorialCase.title, body: l.tutorialCase.body });
      if (lc.traps) callouts.push({ kind: 'trap', title: 'Exam Trap', body: lc.traps });
      if ((l.seniorTips || []).length) callouts.push({ kind: 'pearl', title: 'High-Yield Takeaways', bullets: l.seniorTips });
      return {
        id: l.id,
        badge: l.code,
        title: l.title,
        summary: lc.summary || '',
        outcomes: [],
        radar: [],
        sections: secs,
        diagrams: l.diagramSvg ? [{ title: l.diagramTitle || 'Pathway Schematic', svg: l.diagramSvg }] : [],
        callouts
      };
    });
    openPdfExportModal({ courseCode: 'MEDF1010', items: pdfItems, currentId: lec.id });
  });
  container.querySelector('#btn-drill-lec').addEventListener('click', () => onDrillLecture(lec.id));

  container.querySelector('#btn-analogy-toggle')?.addEventListener('click', () => {
    container.querySelector('#analogy-drawer')?.classList.toggle('open');
  });
  container.querySelector('#btn-mindmap-toggle')?.addEventListener('click', (e) => {
    const dr = container.querySelector('#mindmap-drawer');
    if (!dr) return;
    const isOpen = dr.classList.toggle('open');
    e.currentTarget.textContent = isOpen ? 'Hide ▴' : 'Show ▾';
  });

  const prog = container.querySelector('#medf-read-prog');
  if (activeScrollHandler) window.removeEventListener('scroll', activeScrollHandler);
  activeScrollHandler = () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    if (prog && h > 0) prog.style.width = `${Math.min(100, Math.round((window.scrollY / h) * 100))}%`;
  };
  window.addEventListener('scroll', activeScrollHandler, { passive: true });

  const inline3d = container.querySelector('#medf-inline-3d');
  if (inline3d && (lec.scenes || []).length) {
    mountWhenNear(inline3d, labs => labs.mountNative3DScene(inline3d, { scenes: lec.scenes, initialLab: lec.scenes[0].lab, height: '380px' }));
  }
  const inline2d = container.querySelector('#medf-inline-2d');
  if (inline2d && lec.lab2d) {
    mountWhenNear(inline2d, labs => labs.mount2DLab(inline2d, lec.lab2d.id));
  }
}

export function cleanupStudyView() {
  cleanupLabs();
  if (activeScrollHandler) {
    window.removeEventListener('scroll', activeScrollHandler);
    activeScrollHandler = null;
  }
  activePaneEl = null;
  activeBlurBtnEl = null;
}
