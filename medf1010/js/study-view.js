// MEDF1010 lecture page: an article with contents on the left, models beside the text they explain
import { slidesButtonHtml } from '../../shared/js/slides.js';
import { LECTURES, LECTURES_BY_ID } from '../data/lectures-index.js';
import { LECTURE_BRIDGES } from '../../shared/js/lecture-bridges.js';
import { renderCrossLinksHtml, renderLecturePagerHtml, openLightbox } from '../../shared/js/shell.js';
import { rootsBySection, rootsHtml, rootsPrint } from '../../shared/js/roots.js';
import { formatStudyText, formatChunkedCore, cleanSourceRef, renderNotesHtml, renderSectionTablesHtml, LOAD_ERROR_HTML } from '../../shared/js/format.js';
import { renderLearnPrimerHtml } from '../../shared/js/learn-mode.js';
import { buildChecks, mountRecall, renderRecallHtml, renderRecallPanelHtml } from '../../shared/js/recall.js';
import { mindmapDiagrams, mountMindmap, renderMindmapHtml } from '../../shared/js/mindmap.js';
import { RECALL } from '../data/recall.js';
import { cleanupArticle, mountArticle, renderArticleNavHtml, renderThumbsHtml, sectionTitle } from '../../shared/js/article.js';
import { mountReader, renderHookHtml, renderRailHtml, renderStepBarHtml, renderStepNavHtml } from '../../shared/js/reader.js';
import { mountExplorables } from '../../shared/js/explorables.js';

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
  }), { rootMargin: '300px 0px' });
  el._mount = mount;
  labObserver.observe(el);
}

let recallHide = false;
let activePaneEl = null;
let activeBlurBtnEl = null;

// Which section (0-based) each model, graph and diagram sits in
const SCENE_AT = { L01_water: 2, L02_folding: 4, L02_hb: 6, L04_carbs: 3, L05_mito: 3, L07_membrane: 1, L07_cell: 1, L08_secretory: 2, L08_kinesin: 7, L09_dna: 1, L11_signaling: 5, L12_clot: 3, L12_immune: 7 };
const EXPLORE = { L1: { 3: 'bicarb', 4: 'buffer' }, L3: { 4: 'enzyme' }, L5: { 3: 'etc', 5: 'cori', 6: 'fuel' }, L6: { 3: 'lipo' }, L8: { 2: 'sorting' }, L9: { 6: 'cycle' }, L10: { 8: 'cascade' }, L11: { 4: 'b12', 6: 'iron' }, L12: { 4: 'clot' } };
const FIGURE_AT = { L1: 3, L2: 4, L3: 4, L4: 3, L5: 3, L6: 2, L7: 2, L8: 2, L9: 6, L10: 4, L11: 6, L12: 3 };

document.addEventListener('keydown', e => {
  if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
  if (e.key.toLowerCase() === 'b' && !e.metaKey && !e.ctrlKey && !e.altKey && activePaneEl) {
    recallHide = !recallHide;
    activePaneEl.classList.toggle('recall-hide', recallHide);
    if (activeBlurBtnEl) activeBlurBtnEl.textContent = recallHide ? 'Show key terms' : 'Hide key terms';
  }
});

export function renderStudyView(container, { lectureId = 'L6', store, onSelectLecture, onDrillLecture, onHudUpdate, initialSection = null, fromHref = null, fromLabel = null }) {
  cleanupLabs();
  const lec = LECTURES_BY_ID[lectureId] || LECTURES[0];
  store.state.lastTopic = lec.id;
  store.save();

  const num = (l) => (l.code || l.id).replace(/^L/i, '').replace(/^0/, '');
  const c = lec.concept || {};
  const scenesAt = (i) => (lec.scenes || []).filter(s => SCENE_AT[s.lab] === i);
  const prose = (text) => (text.length > 200 ? formatChunkedCore(text) : `<p style="margin:0;line-height:1.68">${formatStudyText(text)}</p>`);
  const part = (id, title, body) => `
    <section class="note-section" id="${id}">
      <div class="note-section-head"><h2 class="note-section-title">${title}</h2></div>
      ${body}
    </section>`;

  const coreHtml = c.core ? part('sec-core', 'Putting it together', `
    ${formatChunkedCore(c.core)}
    ${c.mechanism ? `<p style="margin:0;line-height:1.68"><strong>Mechanism:</strong> ${formatStudyText(c.mechanism)}</p>` : ''}
    ${c.source ? `<p class="sec-source">Source: ${cleanSourceRef(c.source)}</p>` : ''}`) : '';

  const roots = rootsBySection(lec.sections || []);
  const sectionsHtml = (lec.sections || []).map((sec, i) => {
    const explore = EXPLORE[lec.id]?.[i];
    return `
      <section class="note-section" id="note-${i + 1}">
        <div class="note-section-head"><h2 class="note-section-title">${sectionTitle(sec.title)}</h2></div>
        ${FIGURE_AT[lec.id] === i ? renderThumbsHtml(lec.figures) : ''}
        ${renderNotesHtml(sec, rootsHtml(roots[i]))}
        ${renderSectionTablesHtml(sec)}
        ${scenesAt(i).length ? `<div class="lab-slot scene-slot" data-scene-sec="${i}"></div>` : ''}
        ${explore ? `<div data-explore="${explore}"></div>` : ''}
        ${sec.cite ? `<p class="sec-source">Source: ${sec.cite}</p>` : ''}
        ${renderRecallHtml(RECALL, lec.id, i)}
      </section>`;
  }).join('');

  const clinical = [c.clinical && prose(c.clinical), lec.tutorialCase && `<h3 style="font-size:1rem;margin:16px 0 6px">${lec.tutorialCase.title}</h3>${prose(lec.tutorialCase.body)}`].filter(Boolean).join('');
  const traps = [c.traps && prose(c.traps), (lec.seniorTips || []).length && `<h3 style="font-size:1rem;margin:16px 0 6px">High-yield points</h3><ul class="note-bullets">${lec.seniorTips.map(t => `<li>${formatStudyText(t)}</li>`).join('')}</ul>`].filter(Boolean).join('');
  const tables = lec.tables || [];
  const extras = [
    ['sec-map', 'Mind map'], coreHtml && ['sec-core', 'Putting it together'], tables.length && ['sec-tables', 'Reference tables'], c.analogy && ['sec-hook', 'Memory hook'],
    clinical && ['sec-clinical', 'In the clinic'], traps && ['sec-traps', 'In the exam']
  ].filter(Boolean);

  container.innerHTML = `
    <div class="course-main article-layout">
      ${renderArticleNavHtml({
        kind: 'Lecture', current: lec.id, sections: lec.sections, extras,
        topics: LECTURES.map(l => ({ id: l.id, no: num(l), title: l.title.split('(')[0].trim() }))
      })}
      <div class="lecture-pane article ${recallHide ? 'recall-hide' : ''}" id="medf-lecture-pane">
        <article class="article-inner" id="article-top">
          ${renderStepBarHtml()}
          ${fromHref ? `<div class="lec-eyebrow"><a class="pill pill-ochre" href="${fromHref}">← Back to ${fromLabel}</a></div>` : ''}
          <h1 class="lec-title">${lec.title}</h1>
          <div class="article-tools">
            <button type="button" class="toc-link" data-toc-open>Contents</button>
            ${slidesButtonHtml('medf1010', lec.id)}
            <button type="button" id="btn-drill-lec">Practice questions</button>
            <button type="button" id="btn-blur-toggle">${recallHide ? 'Show key terms' : 'Hide key terms'}</button>
            <button type="button" id="btn-export-pdf">Download PDF</button>
          </div>
          <p class="lec-sub">${c.summary || ''}</p>
          ${renderHookHtml('medf1010', lec.id)}
          ${renderRecallPanelHtml(RECALL, lec.id)}
          ${renderLearnPrimerHtml('medf1010', lec.id).replace('deep-dive-drawer learn-primer-details', 'fold').replace(/<summary>[\s\S]*?<\/summary>/, '<summary>New to this? Start with the basics</summary>')}
          <div id="sec-notes">${sectionsHtml}</div>
          ${renderMindmapHtml('medf1010', lec.id)}
          ${coreHtml}
          ${tables.length ? part('sec-tables', 'Reference tables', renderSectionTablesHtml({ tables })) : ''}
          ${c.analogy ? part('sec-hook', 'Memory hook', `<p style="margin:0;line-height:1.68">${formatStudyText(c.analogy)}</p>${c.analogyBreak ? `<p style="margin:10px 0 0;line-height:1.68"><strong>Where it breaks down:</strong> ${formatStudyText(c.analogyBreak)}</p>` : ''}`) : ''}
          ${clinical ? part('sec-clinical', 'In the clinic', clinical) : ''}
          ${traps ? part('sec-traps', 'In the exam', traps) : ''}
          ${renderCrossLinksHtml('medf1010', lec.id)}
          ${renderLecturePagerHtml(LECTURES, lec.id, l => `${l.code} · ${l.title}`, LECTURE_BRIDGES.medf1010[lec.id])}
          ${renderStepNavHtml()}
        </article>
      </div>
      ${renderRailHtml()}
    </div>
  `;

  const pane = container.querySelector('#medf-lecture-pane');
  container.querySelectorAll('[data-pager-id]').forEach(b => b.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    onSelectLecture(b.dataset.pagerId);
  }));
  activePaneEl = pane;
  activeBlurBtnEl = container.querySelector('#btn-blur-toggle');

  mountExplorables(pane);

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
  mountRecall(pane, { store, checks: CHECKS, topic: lec.id, onHudUpdate });
  const layout = container.querySelector('.article-layout');
  mountMindmap(layout, 'medf1010', lec.id);
  mountReader(layout, { store, course: 'medf1010', topic: lec.id, hashBase: `lecture/${lec.id}`, initialSection });
  mountArticle(layout, { hashBase: `lecture/${lec.id}`, onSelect: onSelectLecture });
  activeBlurBtnEl.addEventListener('click', () => {
    recallHide = !recallHide;
    pane.classList.toggle('recall-hide', recallHide);
    activeBlurBtnEl.textContent = recallHide ? 'Show key terms' : 'Hide key terms';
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
          text: lc.core
        });
      }
      const roots = rootsBySection(l.sections || []);
      (l.sections || []).forEach((sec, i) => {
        secs.push({
          figures: FIGURE_AT[l.id] === i ? l.figures || [] : [],
          title: sec.title,
          cite: sec.cite || '',
          intro: sec.intro,
          roots: rootsPrint(roots[i]),
          heads: sec.heads,
          bullets: sec.bullets || [],
          tables: sec.tables || (sec.table ? [sec.table] : [])
        });
      });
      if (lc.mechanism) secs.push({ title: 'Putting it together', text: lc.mechanism });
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
        diagrams: [...mindmapDiagrams('medf1010', l.id), ...(l.diagramSvg ? [{ title: l.diagramTitle || 'Pathway Schematic', svg: l.diagramSvg }] : [])],
        callouts
      };
    });
    openPdfExportModal({ courseCode: 'MEDF1010', items: pdfItems, currentId: lec.id });
  });
  container.querySelector('#btn-drill-lec').addEventListener('click', () => onDrillLecture(lec.id));


  // One 3D stage is shared, so opening a second animation parks the first behind a button
  const slots = [...container.querySelectorAll('.scene-slot')];
  const show = (slot, labs) => {
    const other = slots.find(x => x !== slot && x.querySelector('.native-stage-card'));
    if (other) other.style.minHeight = `${other.offsetHeight}px`;
    const scenes = scenesAt(Number(slot.dataset.sceneSec));
    labs.mountNative3DScene(slot, { scenes, initialLab: scenes[0].lab, height: '380px' });
    slot.style.minHeight = '';
    if (!other) return;
    other.innerHTML = `<button type="button" class="btn scene-again">Show animation: ${scenesAt(Number(other.dataset.sceneSec))[0].label}</button>`;
    other.firstChild.addEventListener('click', () => show(other, labs));
  };
  slots.forEach(slot => mountWhenNear(slot, labs => show(slot, labs)));
}

export function cleanupStudyView() {
  cleanupArticle();
  cleanupLabs();
  activePaneEl = null;
  activeBlurBtnEl = null;
}
