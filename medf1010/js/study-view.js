// MEDF1010 lecture page: an article with contents on the left, models beside the text they explain
import { LECTURES, LECTURES_BY_ID } from '../data/lectures-index.js';
import { LECTURE_BRIDGES } from '../../shared/js/lecture-bridges.js';
import { renderCrossLinksHtml, renderLecturePagerHtml, openLightbox } from '../../shared/js/shell.js';
import { formatStudyText, formatChunkedCore, cleanSourceRef, renderNotesHtml, renderSectionTablesHtml, LOAD_ERROR_HTML } from '../../shared/js/format.js';
import { renderLearnPrimerHtml } from '../../shared/js/learn-mode.js';
import { buildChecks, mountRecall, renderRecallHtml, renderRecallPanelHtml, renderRecallSummaryHtml } from '../../shared/js/recall.js';
import { RECALL } from '../data/recall.js';
import { cleanupArticle, mountArticle, renderArticleNavHtml, renderThumbsHtml, sectionTitle } from '../../shared/js/article.js';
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
  }), { rootMargin: '700px 0px' });
  el._mount = mount;
  labObserver.observe(el);
}

let recallHide = false;
let activePaneEl = null;
let activeBlurBtnEl = null;
let activeScrollHandler = null;

// Which section (0-based) each model, graph and diagram sits in
const SCENE_AT = { L1: 2, L2: 4, L3: 0, L4: 3, L5: 3, L6: 2, L7: 1, L8: 2, L9: 1, L10: 5, L11: 1, L12: 3 };
const LAB_AT = { L1: 4 };
const EXPLORE = { L3: { 4: 'enzyme' }, L9: { 6: 'cycle' } };
const FIGURE_AT = { L1: 3, L2: 4, L3: 4, L4: 3, L5: 3, L6: 2, L7: 2, L8: 2, L9: 6, L10: 4, L11: 6, L12: 3 };
const DIAGRAM_AT = { L5: 6, L6: 2, L12: 4 };

document.addEventListener('keydown', e => {
  if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
  if (e.key.toLowerCase() === 'b' && !e.metaKey && !e.ctrlKey && !e.altKey && activePaneEl) {
    recallHide = !recallHide;
    activePaneEl.classList.toggle('recall-hide', recallHide);
    if (activeBlurBtnEl) activeBlurBtnEl.textContent = recallHide ? 'Show key terms' : 'Hide key terms';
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

  const num = (l) => (l.code || l.id).replace(/^L/i, '').replace(/^0/, '');
  const c = lec.concept || {};
  const figure3d = (lec.scenes || []).length ? '<div id="sec-3d"><div id="medf-inline-3d" class="lab-slot"></div></div>' : '';
  const figure2d = lec.lab2d && LAB_AT[lec.id] !== undefined ? '<div id="sec-2d"><div id="medf-inline-2d" class="lab-slot"></div></div>' : '';
  const diagramHtml = lec.diagramSvg ? `<div id="sec-svg" role="group" aria-label="${lec.diagramTitle || 'Diagram'}" style="overflow-x:auto;margin:16px 0">${lec.diagramSvg}</div>` : '';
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

  const sectionsHtml = (lec.sections || []).map((sec, i) => {
    const explore = EXPLORE[lec.id]?.[i];
    return `
      <section class="note-section" id="note-${i + 1}">
        <div class="note-section-head"><h2 class="note-section-title">${sectionTitle(sec.title)}</h2></div>
        ${FIGURE_AT[lec.id] === i ? renderThumbsHtml(lec.figures) : ''}
        ${renderNotesHtml(sec)}
        ${renderSectionTablesHtml(sec)}
        ${SCENE_AT[lec.id] === i ? figure3d : ''}
        ${LAB_AT[lec.id] === i ? figure2d : ''}
        ${explore ? `<div id="sec-2d" data-explore="${explore}"></div>` : ''}
        ${DIAGRAM_AT[lec.id] === i ? diagramHtml : ''}
        ${sec.cite ? `<p class="sec-source">Source: ${sec.cite}</p>` : ''}
        ${renderRecallHtml(RECALL, lec.id, i)}
      </section>`;
  }).join('');

  const clinical = [c.clinical && prose(c.clinical), lec.tutorialCase && `<h3 style="font-size:1rem;margin:16px 0 6px">${lec.tutorialCase.title}</h3>${prose(lec.tutorialCase.body)}`].filter(Boolean).join('');
  const traps = [c.traps && prose(c.traps), (lec.seniorTips || []).length && `<h3 style="font-size:1rem;margin:16px 0 6px">High-yield points</h3><ul class="note-bullets">${lec.seniorTips.map(t => `<li>${formatStudyText(t)}</li>`).join('')}</ul>`].filter(Boolean).join('');
  const tables = lec.tables || [];
  const extras = [
    coreHtml && ['sec-core', 'Putting it together'], ['sec-recall', 'Recall summary'], tables.length && ['sec-tables', 'Reference tables'], c.analogy && ['sec-hook', 'Memory hook'],
    clinical && ['sec-clinical', 'In the clinic'], traps && ['sec-traps', 'In the exam'], lec.mindmap && ['sec-mindmap', 'Concept map']
  ].filter(Boolean);

  container.innerHTML = `
    <div class="read-progress-track"><div class="read-progress-fill" id="medf-read-prog"></div></div>
    <div class="course-main article-layout">
      ${renderArticleNavHtml({
        kind: 'Lecture', current: lec.id, sections: lec.sections, extras,
        topics: LECTURES.map(l => ({ id: l.id, no: num(l), title: l.title.split('(')[0].trim() }))
      })}
      <div class="lecture-pane article ${recallHide ? 'recall-hide' : ''}" id="medf-lecture-pane">
        <article class="article-inner" id="article-top">
          ${fromHref ? `<div class="lec-eyebrow"><a class="pill pill-ochre" href="${fromHref}">← Back to ${fromLabel}</a></div>` : ''}
          <h1 class="lec-title">${lec.title}</h1>
          <div class="article-tools">
            <button type="button" class="toc-link" data-toc-open>Contents</button>
            <button type="button" id="btn-drill-lec">Practice questions</button>
            <button type="button" id="btn-blur-toggle">${recallHide ? 'Show key terms' : 'Hide key terms'}</button>
            <button type="button" id="btn-export-pdf">Export PDF</button>
          </div>
          <p class="lec-sub">${c.summary || ''}</p>
          ${renderRecallPanelHtml(RECALL, lec.id)}
          ${renderLearnPrimerHtml('medf1010', lec.id).replace('deep-dive-drawer learn-primer-details', 'fold').replace(/<summary>[\s\S]*?<\/summary>/, '<summary>New to this? Start with the basics</summary>')}
          <div id="sec-notes">${sectionsHtml}</div>
          ${coreHtml}
          ${renderRecallSummaryHtml(RECALL, lec.id)}
          ${tables.length ? part('sec-tables', 'Reference tables', renderSectionTablesHtml({ tables })) : ''}
          ${c.analogy ? part('sec-hook', 'Memory hook', `<p style="margin:0;line-height:1.68">${formatStudyText(c.analogy)}</p>${c.analogyBreak ? `<p style="margin:10px 0 0;line-height:1.68"><strong>Where it breaks down:</strong> ${formatStudyText(c.analogyBreak)}</p>` : ''}`) : ''}
          ${clinical ? part('sec-clinical', 'In the clinic', clinical) : ''}
          ${traps ? part('sec-traps', 'In the exam', traps) : ''}
          ${lec.mindmap ? `<details class="fold" id="sec-mindmap"><summary>Concept map</summary><div>${renderConceptMindmap(lec.mindmap)}</div></details>` : ''}
          ${renderCrossLinksHtml('medf1010', lec.id)}
          ${renderLecturePagerHtml(LECTURES, lec.id, l => `${l.code} · ${l.title}`, LECTURE_BRIDGES.medf1010[lec.id])}
        </article>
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

  mountArticle(container.querySelector('.article-layout'), { hashBase: `lecture/${lec.id}`, onSelect: onSelectLecture });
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
  mountRecall(pane, { store, checks: CHECKS, topic: lec.id, onPractice: () => onDrillLecture(lec.id), onHudUpdate });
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
      (l.sections || []).forEach((sec, i) => {
        secs.push({
          figures: FIGURE_AT[l.id] === i ? l.figures || [] : [],
          title: sec.title,
          cite: sec.cite || '',
          intro: sec.intro,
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
        diagrams: l.diagramSvg ? [{ title: l.diagramTitle || 'Pathway Schematic', svg: l.diagramSvg }] : [],
        callouts
      };
    });
    openPdfExportModal({ courseCode: 'MEDF1010', items: pdfItems, currentId: lec.id });
  });
  container.querySelector('#btn-drill-lec').addEventListener('click', () => onDrillLecture(lec.id));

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
  cleanupArticle();
  cleanupLabs();
  if (activeScrollHandler) {
    window.removeEventListener('scroll', activeScrollHandler);
    activeScrollHandler = null;
  }
  activePaneEl = null;
  activeBlurBtnEl = null;
}
