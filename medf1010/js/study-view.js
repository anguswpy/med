// MEDF1010 Lecture-First Study View + Split-Screen 3D/2D Assist Drawer
import { LECTURES, LECTURES_BY_ID } from '../data/lectures-index.js';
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

export function renderStudyView(container, { lectureId = 'L6', store, onSelectLecture, onDrillLecture, initialTool = null, fromHref = null, fromLabel = null }) {
  const lec = LECTURES_BY_ID[lectureId] || LECTURES[0];
  store.state.lastTopic = lec.id;
  store.save();

  const coreGroup = LECTURES.filter(l => !l.saqPool);
  const saqGroup = LECTURES.filter(l => l.saqPool);

  const renderRailBtn = l => `
    <button class="rail-item ${l.id === lec.id ? 'is-active' : ''}" data-lec="${l.id}">
      <span><span class="rail-code">${l.code}</span> ${l.title.split('(')[0].trim()}</span>
      <span class="rail-badge ${l.saqPool ? 'is-saq' : ''}">${l.saqPool ? `${l.mcqs}+SAQ` : `${l.mcqs}Q`}</span>
    </button>
  `;

  const sceneBtns = (lec.scenes || []).map(s => `
    <button class="btn btn-sm btn-secondary" data-open-3d="1" data-ch="${s.ch}" data-lab="${s.lab}">${s.label}</button>
  `).join('');

  const labBtn = lec.lab2d ? `<button class="btn btn-sm btn-secondary" data-open-2d="${lec.lab2d.id}">${lec.lab2d.label}</button>` : '';
  const studioBtn = lec.studio ? `<a class="btn btn-sm btn-secondary" href="${lec.studio}">Mastery Studio ↗</a>` : '';

  const c = lec.concept || {};

  container.innerHTML = `
    <div class="course-shell">
      <aside class="course-rail" id="medf-rail">
        <div class="rail-group-label">Pre-Midterm Core (L01–L05)</div>
        ${coreGroup.map(renderRailBtn).join('')}
        <div class="rail-group-label">High-Yield SAQ Pool (L06–L12)</div>
        ${saqGroup.map(renderRailBtn).join('')}
      </aside>
      <div class="course-main">
        <div class="lecture-pane ${blurActive ? 'blur-active' : ''}" id="medf-lecture-pane">
          <div class="lecture-inner">
            <div class="lec-eyebrow">
              <button class="btn btn-sm btn-secondary" id="medf-rail-toggle" style="display:none">☰ Lectures</button>
              ${fromHref ? `<a class="pill pill-ochre" href="${fromHref}">← Back to ${fromLabel}</a>` : ''}
              <span class="pill pill-accent">${lec.code} · ${lec.mcqs} MCQs</span>
              ${lec.saqPool ? `<span class="pill pill-ochre">High-Yield SAQ Pool</span>` : `<span class="pill">Pre-Midterm Core</span>`}
              <span class="mono" style="font-size:.76rem;color:var(--ink-muted)">${lec.source || ''}</span>
            </div>
            <h1 class="lec-title">${lec.title}</h1>
            <p class="lec-sub">${c.summary || ''}</p>

            <div class="assist-bar">
              ${sceneBtns}
              ${labBtn}
              ${studioBtn}
              <button class="btn btn-sm ${blurActive ? 'btn-primary' : 'btn-secondary'}" id="btn-blur-toggle">
                ${blurActive ? 'Reveal All [B]' : 'Active-Recall Blur [B]'}
              </button>
              <button class="btn btn-sm btn-primary" id="btn-drill-lec">Drill ${lec.code}</button>
            </div>

            ${lec.cutWatch ? `
              <div class="callout-card is-cut">
                <div class="callout-title" style="color:var(--crimson)">Scope Watch</div>
                <div style="font-size:.88rem">${lec.cutWatch}</div>
              </div>
            ` : ''}

            ${c.core ? `
              <section class="note-section">
                <div class="note-section-head">
                  <h3 class="note-section-title">${c.title || 'Core Concept'}</h3>
                  <span class="note-cite">${c.source || ''}</span>
                </div>
                <p style="margin:0 0 10px">${c.core}</p>
                ${c.mechanism ? `<p style="margin:0;color:var(--ink-secondary);font-size:.93rem"><strong>Mechanism:</strong> ${c.mechanism}</p>` : ''}
              </section>
            ` : ''}

            ${lec.tutorialCase ? `
              <div class="callout-card is-tutorial">
                <div class="callout-title" style="color:var(--sage)">${lec.tutorialCase.title}</div>
                <div style="font-size:.9rem">${lec.tutorialCase.body}</div>
              </div>
            ` : ''}

            ${(lec.seniorTips || []).length ? `
              <div class="callout-card is-pearl">
                <div class="callout-title" style="color:var(--ochre)">High-Yield Exam & Senior Tips</div>
                <ul class="note-bullets" style="font-size:.9rem">
                  ${lec.seniorTips.map(t => `<li>${t}</li>`).join('')}
                </ul>
              </div>
            ` : ''}

            ${renderCrossLinksHtml('medf1010', lec.id)}
          </div>
        </div>

        <aside class="assist-drawer hidden" id="medf-assist-drawer">
          <div class="assist-drawer-head">
            <span id="medf-drawer-title">Interactive Assist</span>
            <button class="btn btn-sm btn-secondary" id="medf-drawer-close">✕</button>
          </div>
          <div class="assist-drawer-body" id="medf-drawer-body"></div>
        </aside>
      </div>
    </div>
  `;

  container.querySelectorAll('[data-lec]').forEach(b => {
    b.addEventListener('click', () => onSelectLecture(b.dataset.lec));
  });

  const pane = container.querySelector('#medf-lecture-pane');
  activePaneEl = pane;
  activeBlurBtnEl = container.querySelector('#btn-blur-toggle');
  const railEl = container.querySelector('#medf-rail');
  const railToggle = container.querySelector('#medf-rail-toggle');
  if (window.innerWidth <= 960 && railToggle) railToggle.style.display = 'inline-flex';
  railToggle?.addEventListener('click', () => railEl.classList.toggle('is-open'));
  container.querySelector('#btn-blur-toggle').addEventListener('click', () => {
    blurActive = !blurActive;
    pane.classList.toggle('blur-active', blurActive);
    container.querySelector('#btn-blur-toggle').textContent = blurActive ? 'Reveal All [B]' : 'Active-Recall Blur [B]';
  });

  container.querySelector('#btn-drill-lec').addEventListener('click', () => onDrillLecture(lec.id));

  const drawer = container.querySelector('#medf-assist-drawer');
  const drawerBody = container.querySelector('#medf-drawer-body');
  const drawerTitle = container.querySelector('#medf-drawer-title');

  async function open3D(ch, lab, label) {
    drawerTitle.textContent = label;
    drawer.classList.remove('hidden');
    const host = await import('./labs-host.js');
    host.mount3DAtlasIframe(drawerBody, ch, lab);
  }

  async function open2D(labId, label) {
    drawerTitle.textContent = label;
    drawer.classList.remove('hidden');
    const host = await import('./labs-host.js');
    await host.mount2DLab(drawerBody, labId);
  }

  container.querySelectorAll('[data-open-3d]').forEach(b => {
    b.addEventListener('click', () => open3D(b.getAttribute('data-ch'), b.getAttribute('data-lab'), b.textContent));
  });
  container.querySelectorAll('[data-open-2d]').forEach(b => {
    b.addEventListener('click', () => open2D(b.getAttribute('data-open-2d'), b.textContent));
  });
  container.querySelector('#medf-drawer-close').addEventListener('click', () => {
    drawer.classList.add('hidden');
    drawerBody.innerHTML = '';
  });

  if (initialTool === 'lab2d' && lec.lab2d) {
    open2D(lec.lab2d.id, lec.lab2d.label);
  }
}
