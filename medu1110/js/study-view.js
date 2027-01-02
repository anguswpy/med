// MEDU1110 lecture page: an article with contents on the left, figures beside the text they explain
import { slidesButtonHtml } from '../../shared/js/slides.js';
import { UNITS, UNITS_BY_ID } from '../data/units-index.js';
import { LECTURE_BRIDGES } from '../../shared/js/lecture-bridges.js';
import { renderCrossLinksHtml, renderLecturePagerHtml, openLightbox } from '../../shared/js/shell.js';
import { rootsBySection, rootsHtml, rootsPrint, allRootsHtml } from '../../shared/js/roots.js';
import { formatStudyText, renderNotesHtml, renderSectionTablesHtml } from '../../shared/js/format.js';
import { renderLearnPrimerHtml } from '../../shared/js/learn-mode.js';
import { buildChecks, mountRecall, renderRecallHtml, renderRecallPanelHtml } from '../../shared/js/recall.js';
import { mindmapDiagrams, mountMindmap, renderMindmapHtml } from '../../shared/js/mindmap.js';
import { RECALL } from '../data/recall.js';
import { cleanupArticle, mountArticle, renderArticleNavHtml, renderThumbsHtml, sectionTitle } from '../../shared/js/article.js';
import { mountReader, renderHookHtml, renderRailHtml, renderStepBarHtml, renderStepNavHtml } from '../../shared/js/reader.js';
import { closeSection3d, mountSection3d, SYSTEM_OF, renderSection3dHtml } from './section-3d.js';
import { mountExplorables } from '../../shared/js/explorables.js';

const CHECKS = buildChecks(RECALL, UNITS, u => `Unit ${u.id}`);

let recallHide = false;
let activePaneEl = null;
let activeBlurBtnEl = null;

// Which section (0-based) each interactive figure and overview diagram sits in
const EXPLORE = { '00': { 3: 'planes' }, '01': { 6: 'breathing' }, '02': { 0: 'heart' }, '03': { 1: 'lymph' }, '04': { 3: 'tracts' }, '05': { 7: 'elbow' }, '06': { 6: 'portal' }, '07': { 5: 'canal' } };
const KIDNEY_AT = 1;

document.addEventListener('keydown', e => {
  if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
  if (e.key.toLowerCase() === 'b' && !e.metaKey && !e.ctrlKey && !e.altKey && activePaneEl) {
    recallHide = !recallHide;
    activePaneEl.classList.toggle('recall-hide', recallHide);
    if (activeBlurBtnEl) activeBlurBtnEl.textContent = recallHide ? 'Show key terms' : 'Hide key terms';
  }
});

function formatCloze(text) {
  return formatStudyText(text);
}

export function renderStudyView(container, { unitId = '01', store, onSelectUnit, onPracticeUnit, onOpenFullTool, onHudUpdate, initialTool = null, initialSection = null, fromHref = null, fromLabel = null }) {
  const unit = UNITS_BY_ID[unitId] || UNITS[0];
  store.state.lastTopic = unit.id;
  store.save();

  const simTool = unit.id === '07' ? (unit.assistTools || []).find(t => t.type === 'simulator') : null;
  const split3dTool = (unit.assistTools || []).find(t => t.type !== 'simulator');

  const labHtml = simTool ? `
    <div class="native-stage-card" id="sec-lab">
      <div class="native-stage-head">
        <strong style="font-size:.94rem">Kidney and nephron lab</strong>
        <button class="btn btn-sm btn-primary" id="btn-inline-lab-toggle" aria-expanded="false">Open lab</button>
      </div>
      <div id="medu-inline-lab-body" class="hidden" style="padding:14px;background:var(--bg-ground);color:var(--ink-primary)"></div>
    </div>` : '';

  const roots = rootsBySection(unit.sections || []);
  const sectionsHtml = (unit.sections || []).map((sec, idx) => {
    const readKey = `${unit.id}_${idx}`;
    const secFigs = (unit.figures || []).filter(f => (f.secIdx ?? 0) === idx);
    const tableHtml = renderSectionTablesHtml(sec);
    const explore = EXPLORE[unit.id]?.[idx];
    return `
      <section class="note-section" id="note-${idx + 1}" data-sec-key="${readKey}">
        <div class="note-section-head"><h2 class="note-section-title">${sectionTitle(sec.title)}</h2></div>
        ${renderThumbsHtml(secFigs)}
        ${renderNotesHtml(sec, rootsHtml(roots[idx]))}
        ${tableHtml}
        ${renderSection3dHtml(unit.id, idx)}
        ${explore ? `<div ${unit.id === '07' ? '' : 'id="sec-lab"'} data-explore="${explore}"></div>` : ''}
        ${simTool && idx === KIDNEY_AT ? labHtml : ''}
        ${sec.pearl ? `<p class="pearl"><strong>${sec.pearl.title.replace(/([^?!.])$/, '$1.')}</strong> ${formatCloze(sec.pearl.body)}</p>` : ''}
        ${sec.cite ? `<p class="sec-source">Source: ${sec.cite}</p>` : ''}
        ${renderRecallHtml(RECALL, unit.id, idx)}
      </section>
    `;
  }).join('');

  const outcomesHtml = (unit.learningOutcomes || []).length ? `
    <details class="fold">
      <summary>What you should be able to do</summary>
      <ul class="note-bullets">${unit.learningOutcomes.map(o => `<li>${o}</li>`).join('')}</ul>
    </details>` : '';

  const listSection = (id, title, items) => (items || []).length ? `
    <section class="note-section" id="${id}">
      <div class="note-section-head"><h2 class="note-section-title">${title}</h2></div>
      <ul class="note-bullets">${items.map(t => `<li>${formatCloze(t)}</li>`).join('')}</ul>
    </section>` : '';

  container.innerHTML = `
    <div class="course-main article-layout">
      ${renderArticleNavHtml({
        kind: 'Unit', current: unit.id, sections: unit.sections,
        topics: UNITS.map(u => ({ id: u.id, no: u.id, title: u.shortTitle })),
        extras: [['sec-map', 'Mind map'], ...(unit.examRadar?.patterns?.length ? [['sec-radar', 'In the exam']] : []), ...(unit.seniorTips?.length ? [['sec-practical', 'Practical tips']] : [])]
      })}
      <div class="lecture-pane article ${recallHide ? 'recall-hide' : ''}" id="medu-lecture-pane">
        <article class="article-inner" id="article-top">
          ${renderStepBarHtml()}
          ${fromHref ? `<div class="lec-eyebrow"><a class="pill pill-ochre" href="${fromHref}">← Back to ${fromLabel}</a></div>` : ''}
          <h1 class="lec-title">${unit.title}</h1>
          <div class="article-tools">
            <button type="button" class="toc-link" data-toc-open>Contents</button>
            ${slidesButtonHtml('medu1110', unit.id)}
            <button type="button" id="btn-quiz-unit">Practice questions</button>
            <button type="button" id="btn-tour">Guided 3D tour</button>
            ${split3dTool ? `<button type="button" id="btn-split-3d">3D body</button>` : ''}
            <button type="button" id="btn-blur-toggle">${recallHide ? 'Show key terms' : 'Hide key terms'}</button>
            <button type="button" id="btn-export-pdf">Download PDF</button>
          </div>
          <p class="lec-sub">${unit.tagline || ''}</p>
          ${renderHookHtml('medu1110', unit.id)}
          ${renderRecallPanelHtml(RECALL, unit.id)}
          ${renderLearnPrimerHtml('medu1110', unit.id).replace('deep-dive-drawer learn-primer-details', 'fold').replace(/<summary>[\s\S]*?<\/summary>/, '<summary>New to this? Start with the basics</summary>')}
          ${outcomesHtml}
          <div id="sec-notes">${sectionsHtml}</div>
          ${renderMindmapHtml('medu1110', unit.id)}
          ${listSection('sec-radar', 'In the exam', unit.examRadar?.patterns)}
          ${listSection('sec-practical', 'Practical tips', unit.seniorTips)}
          ${unit.id === '00' ? allRootsHtml() : ''}
          ${renderCrossLinksHtml('medu1110', unit.id)}
          ${renderLecturePagerHtml(UNITS, unit.id, u => `${u.id} · ${u.shortTitle}`, LECTURE_BRIDGES.medu1110[unit.id])}
          ${renderStepNavHtml()}
        </article>
      </div>
      ${renderRailHtml()}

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
  mountRecall(pane, { store, checks: CHECKS, topic: unit.id, onHudUpdate });
  const layout = container.querySelector('.article-layout');
  mountMindmap(layout, 'medu1110', unit.id);
  mountReader(layout, { store, course: 'medu1110', topic: unit.id, hashBase: `unit/${unit.id}`, initialSection });
  mountArticle(layout, { hashBase: `unit/${unit.id}`, onSelect: onSelectUnit });

  mountExplorables(pane);
  mountSection3d(pane, { onOpenFullTool });
  container.querySelector('#btn-tour').addEventListener('click', () => onOpenFullTool(`tour:${SYSTEM_OF[unit.id]}`));

  container.querySelectorAll('[data-pager-id]').forEach(btn => {
    btn.addEventListener('click', () => onSelectUnit(btn.dataset.pagerId));
  });

  if (initialSection) {
    requestAnimationFrame(() => {
      if (initialSection === 'word-parts-all') container.querySelector('#word-parts-all')?.setAttribute('open', '');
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
    activeBlurBtnEl.textContent = recallHide ? 'Show key terms' : 'Hide key terms';
  });

  container.querySelector('#btn-export-pdf').addEventListener('click', async () => {
    const { openPdfExportModal } = await import('../../shared/js/pdf-export.js');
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
        intro: sec.intro,
        roots: rootsPrint(rootsBySection(u.sections)[idx]),
        heads: sec.heads,
        bullets: sec.bullets || [],
        tables: sec.tables || (sec.table ? [sec.table] : []),
        figures: (u.figures || []).filter(f => (f.secIdx ?? 0) === idx),
        pearl: sec.pearl || null
      })),
      diagrams: mindmapDiagrams('medu1110', u.id),
      callouts: (u.seniorTips || []).length ? [{ kind: 'pearl', title: 'Practical Tips', bullets: u.seniorTips }] : []
    }));
    openPdfExportModal({ courseCode: 'MEDU1110', items: pdfItems, currentId: unit.id });
  });
  container.querySelector('#btn-quiz-unit').addEventListener('click', () => onPracticeUnit(unit.id));


  const drawer = container.querySelector('#medu-assist-drawer');
  const drawerBody = container.querySelector('#assist-drawer-body');
  const drawerTitle = container.querySelector('#assist-drawer-title');
  let currentTool = null;

  async function openAssist(tool) {
    closeSection3d();
    currentTool = tool;
    drawerTitle.textContent = tool.label;
    drawer.classList.remove('hidden');
    drawerBody.innerHTML = `<div style="padding:24px;color:var(--stage-muted)">Loading ${tool.label}…</div>`;
    const host = await import('./tools-host.js');
    await host.mountSplitTool(drawerBody, tool);
  }

  const inlineLabBtn = container.querySelector('#btn-inline-lab-toggle');
  const inlineLabBody = container.querySelector('#medu-inline-lab-body');
  if (inlineLabBtn && inlineLabBody && simTool) {
    let labOpen = false;
    let labMounted = false;
    inlineLabBtn.addEventListener('click', async () => {
      labOpen = !labOpen;
      inlineLabBody.classList.toggle('hidden', !labOpen);
      inlineLabBtn.textContent = labOpen ? 'Close lab' : 'Open lab';
      inlineLabBtn.setAttribute('aria-expanded', labOpen);
      inlineLabBtn.className = `btn btn-sm ${labOpen ? 'btn-secondary' : 'btn-primary'}`;
      if (labOpen && !labMounted) {
        labMounted = true;
        closeSection3d();
        inlineLabBody.innerHTML = `<div style="padding:16px;color:var(--ink-muted)">Loading ${simTool.label}…</div>`;
        const host = await import('./tools-host.js');
        await host.mountSplitTool(inlineLabBody, simTool);
      }
    });
  }

  if (split3dTool) {
    container.querySelector('#btn-split-3d')?.addEventListener('click', () => openAssist(split3dTool));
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
  closeSection3d();
  cleanupArticle();
  activePaneEl = null;
  activeBlurBtnEl = null;
}
