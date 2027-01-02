// Lecture page shared by every course except MEDU1110 and MEDF1010: an article with models and pictures beside the text they explain
import { slidesButtonHtml } from './slides.js';
import { LECTURE_BRIDGES } from './lecture-bridges.js';
import { renderCrossLinksHtml, renderLecturePagerHtml, openLightbox } from './shell.js';
import { rootsBySection, rootsHtml, rootsPrint } from './roots.js';
import { formatStudyText, renderNotesHtml, renderSectionTablesHtml } from './format.js';
import { renderLearnPrimerHtml } from './learn-mode.js';
import { buildChecks, mountRecall, renderRecallHtml, renderRecallPanelHtml } from './recall.js';
import { mindmapDiagrams, mountMindmap, renderMindmapHtml } from './mindmap.js';
import { cleanupArticle, mountArticle, renderArticleNavHtml, renderThumbsHtml, sectionTitle } from './article.js';
import { closeBody, mountBodies, renderBodyHtml } from './body3d.js';
import { closeScene, mountScenes, renderSceneHtml } from './scene3d.js';
import { mountReader, renderHookHtml, renderRailHtml, renderStepBarHtml, renderStepNavHtml } from './reader.js';

// kind: "Lecture" or "Unit". route: the hash before the id. extras(t): closing parts as [id, title, html].
// mount(pane): starts the course's own models. links(t): extra buttons as [label, action].
export function createLessonView({ course, code, kind, route, topics, recall, no, extras, mount, links = () => [], practiceLabel = 'Practice questions', note = 'Based on the 2025–26 slides. Check against the new ones when they come out.' }) {
  const checks = buildChecks(recall, topics, t => `${kind} ${no(t)}`);
  const byId = Object.fromEntries(topics.map(t => [t.id, t]));
  let hide = false;
  let pane = null;
  let hideBtn = null;
  let stopModels = null;

  const toggleHide = () => {
    hide = !hide;
    pane.classList.toggle('recall-hide', hide);
    hideBtn.textContent = hide ? 'Show key terms' : 'Hide key terms';
  };
  document.addEventListener('keydown', e => {
    if (!pane?.isConnected || ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
    if (e.key.toLowerCase() === 'b' && !e.metaKey && !e.ctrlKey && !e.altKey) toggleHide();
  });

  function cleanup() {
    cleanupArticle();
    stopModels?.();
    closeBody();
    closeScene();
    stopModels = pane = hideBtn = null;
  }

  function pdfItem(t) {
    const roots = rootsBySection(t.sections);
    return {
      id: t.id, badge: no(t), title: t.title, summary: t.summary || t.tagline || '', outcomes: [], radar: [],
      sections: t.sections.map((s, i) => ({ roots: rootsPrint(roots[i]), title: s.title, cite: s.cite || '', intro: s.intro, heads: s.heads, bullets: s.bullets, tables: s.tables || [], figures: s.figures || [] })),
      diagrams: mindmapDiagrams(course, t.id),
      callouts: extras(t).map(x => x.print).filter(Boolean)
    };
  }

  function render(container, { topicId, store, onSelect, onPractice, onHudUpdate, initialSection = null, fromHref = null, fromLabel = null }) {
    cleanup();
    const t = byId[topicId] || topics[0];
    store.state.lastTopic = t.id;
    store.save();
    const ends = extras(t);
    const actions = links(t);
    const roots = rootsBySection(t.sections);

    container.innerHTML = `
      <div class="course-main article-layout">
        ${renderArticleNavHtml({
          kind, current: t.id, sections: t.sections,
          extras: [['sec-map', 'Mind map'], ...ends.map(x => [x.id, x.title])],
          topics: topics.map(x => ({ id: x.id, no: no(x), title: x.title }))
        })}
        <div class="lecture-pane article ${hide ? 'recall-hide' : ''}">
          <article class="article-inner" id="article-top">
            ${renderStepBarHtml()}
            ${fromHref ? `<div class="lec-eyebrow"><a class="pill pill-ochre" href="${fromHref}">← Back to ${fromLabel}</a></div>` : ''}
            <h1 class="lec-title">${t.title}</h1>
            <div class="article-tools">
              <button type="button" class="toc-link" data-toc-open>Contents</button>
              ${slidesButtonHtml(course, t.id)}
              <button type="button" id="btn-practice">${practiceLabel}</button>
              ${actions.map(([label], i) => `<button type="button" data-action="${i}">${label}</button>`).join('')}
              <button type="button" id="btn-blur-toggle">${hide ? 'Show key terms' : 'Hide key terms'}</button>
              <button type="button" id="btn-export-pdf">Download PDF</button>
            </div>
            <p class="lec-sub">${t.summary || t.tagline || ''}</p>
            ${note ? `<p class="lesson-year">${note}</p>` : ''}
            ${renderHookHtml(course, t.id)}
            ${renderRecallPanelHtml(recall, t.id)}
            ${renderLearnPrimerHtml(course, t.id).replace('deep-dive-drawer learn-primer-details', 'fold').replace(/<summary>[\s\S]*?<\/summary>/, '<summary>New to this? Start with the basics</summary>')}
            <div id="sec-notes">${t.sections.map((sec, i) => `
              <section class="note-section" id="note-${i + 1}">
                <div class="note-section-head"><h2 class="note-section-title">${sectionTitle(sec.title)}</h2></div>
                ${renderThumbsHtml(sec.figures)}
                ${renderNotesHtml(sec, rootsHtml(roots[i]))}
                ${renderSectionTablesHtml(sec)}
                ${(sec.scenes || []).map(renderSceneHtml).join('')}
                ${(sec.bodies || []).map(renderBodyHtml).join('')}
                ${(sec.models || []).map(id => `<div data-model="${id}"></div>`).join('')}
                ${sec.cite ? `<p class="sec-source">Source: ${sec.cite}</p>` : ''}
                ${renderRecallHtml(recall, t.id, i)}
              </section>`).join('')}</div>
            ${renderMindmapHtml(course, t.id)}
            ${ends.map(x => `<section class="note-section" id="${x.id}"><div class="note-section-head"><h2 class="note-section-title">${x.title}</h2></div>${x.html}</section>`).join('')}
            ${renderCrossLinksHtml(course, t.id)}
            ${renderLecturePagerHtml(topics, t.id, x => `${no(x)} · ${x.title}`, LECTURE_BRIDGES[course]?.[t.id])}
            ${renderStepNavHtml()}
          </article>
        </div>
        ${renderRailHtml()}
      </div>`;

    pane = container.querySelector('.lecture-pane');
    hideBtn = container.querySelector('#btn-blur-toggle');
    hideBtn.addEventListener('click', toggleHide);
    pane.addEventListener('click', e => {
      if (e.target.classList.contains('cloze-term')) e.target.classList.toggle('is-revealed');
    });
    container.querySelectorAll('[data-pager-id]').forEach(b => b.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'auto' });
      onSelect(b.dataset.pagerId);
    }));
    container.querySelectorAll('[data-zoom-src]').forEach(b => b.addEventListener('click', () => openLightbox(b.dataset.zoomSrc, b.dataset.zoomCap)));
    container.querySelectorAll('[data-action]').forEach(b => b.addEventListener('click', () => actions[b.dataset.action][1]()));
    container.querySelector('#btn-practice').addEventListener('click', () => onPractice(t.id));
    container.querySelector('#btn-export-pdf').addEventListener('click', async () => {
      const { openPdfExportModal } = await import('./pdf-export.js');
      openPdfExportModal({ courseCode: code, items: topics.map(pdfItem), currentId: t.id });
    });

    stopModels = mount?.(pane) || null;
    mountBodies(pane);
    mountScenes(pane);
    if (initialSection) requestAnimationFrame(() => container.querySelector(`#${CSS.escape(initialSection)}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    const hashBase = `${route}/${t.id}`;
    const layout = container.querySelector('.article-layout');
    mountRecall(pane, { store, checks, topic: t.id, onHudUpdate });
    mountMindmap(layout, course, t.id);
    mountReader(layout, { store, course, topic: t.id, hashBase, initialSection });
    mountArticle(layout, { hashBase, onSelect });
  }

  return { render, cleanup, checks };
}

export const proseHtml = (s) => `<p style="margin:0;line-height:1.68">${formatStudyText(s, false)}</p>`;
export const stepsHtml = (steps) => `<ol class="note-bullets">${steps.map(s => `<li>${formatStudyText(s)}</li>`).join('')}</ol>`;
