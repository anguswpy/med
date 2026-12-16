import { LECTURES } from './data/lectures.js';
import { LABS_3D } from './scenes/index.js';
import { SceneManager } from './engine/SceneManager.js';
import { renderCourseOverview, renderChapterPage, renderFigureDock } from './ui/ChapterPage.js';
import { renderEnzymeKineticsLab } from './labs2d/EnzymeKineticsLab.js';
import { renderLipoproteinLab } from './labs2d/LipoproteinLab.js';
import { renderCellCycleLab } from './labs2d/CellCycleLab.js';
import { renderBloodBufferLab } from './labs2d/BloodBufferLab.js';

const shell = document.getElementById('atlas-shell');
const syllabusList = document.getElementById('syllabus-list');
const searchInput = document.getElementById('syllabus-search');
const overviewBtn = document.getElementById('overview-btn');
const chapterPage = document.getElementById('chapter-page');
const crumbCode = document.getElementById('crumb-code');
const crumbTitle = document.getElementById('crumb-title');
const fsModal = document.getElementById('fullscreen-modal');
const fsStage = document.getElementById('fs-stage');
const fsControls = document.getElementById('fs-controls');
const fsTitle = document.getElementById('fs-title');
const canvas = document.getElementById('three-canvas');
const hoverTooltip = document.getElementById('hover-tooltip');

let activeId = 'L12';
let activeLabKey = 'L12_clot';
let activeSim = null;
let tourActive = false;
let tourStepIdx = 0;
let labelsActive = false;
let xrayActive = false;
let sliceActive = false;
let sliceDepth = 0.2;
let quizActive = false;
let quizTargets = [];
let quizIdx = 0;
let quizScore = 0;
let quizFeedback = '';
let isFullscreen = false;

function stopQuiz() {
  quizActive = false;
  quizTargets = [];
  quizIdx = 0;
  quizScore = 0;
  quizFeedback = '';
  sceneManager.setQuizMode(false);
  sceneManager.setFocusPoint(null);
  document.getElementById('inline-tour-banner')?.classList.add('hidden');
  document.getElementById('fs-tour-banner')?.classList.add('hidden');
  const dockEl = isFullscreen ? fsControls : document.getElementById('inline-3d-dock');
  if (dockEl && activeSim) renderFigureDock(dockEl, activeSim, sceneManager, getHandlers(), isFullscreen, tourActive, false);
}

function renderQuizBanner() {
  const banner = document.getElementById(isFullscreen ? 'fs-tour-banner' : 'inline-tour-banner');
  const other = document.getElementById(isFullscreen ? 'inline-tour-banner' : 'fs-tour-banner');
  if (other) other.classList.add('hidden');
  if (!banner || !quizActive) return;
  banner.classList.remove('hidden');

  if (quizIdx >= quizTargets.length) {
    banner.innerHTML = `
      <div class="tour-banner-text">
        <span class="tour-step-badge">Complete</span>
        <strong>Quiz Score: ${quizScore} / ${quizTargets.length}</strong>
      </div>
      <div class="tour-banner-actions">
        <button class="tour-nav-btn primary" id="quiz-retry-btn">Retry</button>
        <button class="tour-nav-btn" id="quiz-close-btn" aria-label="Close quiz">×</button>
      </div>
    `;
    banner.querySelector('#quiz-retry-btn').addEventListener('click', startQuiz);
    banner.querySelector('#quiz-close-btn').addEventListener('click', stopQuiz);
    return;
  }

  const target = quizTargets[quizIdx];
  banner.innerHTML = `
    <div class="tour-banner-text">
      <span class="tour-step-badge">Quiz ${quizIdx + 1} / ${quizTargets.length}</span>
      <strong>Find &amp; click: ${target.title}</strong>
      ${quizFeedback ? `<span style="margin-left:8px;color:#fbbf24;">${quizFeedback}</span>` : ''}
    </div>
    <div class="tour-banner-actions">
      <span style="font-size:11.5px;color:#94a3b8;margin-right:4px;">Score: ${quizScore}</span>
      <button class="tour-nav-btn" id="quiz-skip-btn">Skip</button>
      <button class="tour-nav-btn" id="quiz-close-btn" aria-label="Close quiz">×</button>
    </div>
  `;
  banner.querySelector('#quiz-skip-btn').addEventListener('click', () => {
    quizFeedback = '';
    quizIdx += 1;
    renderQuizBanner();
  });
  banner.querySelector('#quiz-close-btn').addEventListener('click', stopQuiz);
}

function startQuiz() {
  const items = sceneManager.getTaggedStructures();
  if (!items.length) return;
  if (tourActive) stopTour();
  quizTargets = [...items].sort(() => Math.random() - 0.5).slice(0, 6);
  quizIdx = 0;
  quizScore = 0;
  quizFeedback = '';
  quizActive = true;
  sceneManager.setQuizMode(true);
  sceneManager.setFocusPoint(null);
  renderQuizBanner();
  const dockEl = isFullscreen ? fsControls : document.getElementById('inline-3d-dock');
  if (dockEl && activeSim) renderFigureDock(dockEl, activeSim, sceneManager, getHandlers(), isFullscreen, false, true);
}

function stopTour() {
  tourActive = false;
  tourStepIdx = 0;
  sceneManager.setFocusPoint(null);
  document.getElementById('inline-tour-banner')?.classList.add('hidden');
  document.getElementById('fs-tour-banner')?.classList.add('hidden');
  const dockEl = isFullscreen ? fsControls : document.getElementById('inline-3d-dock');
  if (dockEl && activeSim) renderFigureDock(dockEl, activeSim, sceneManager, getHandlers(), isFullscreen, false);
}

function goToTourStep(idx) {
  if (!activeSim?.guidedTour?.length) return;
  const steps = activeSim.guidedTour;
  tourStepIdx = Math.max(0, Math.min(steps.length - 1, idx));
  const step = steps[tourStepIdx];

  const patch = { running: step.running ?? (step.time === undefined) };
  if (step.scenario) {
    patch.scenario = step.scenario;
  } else if (activeSim.scenarios?.length === steps.length && (step.time === 0 || step.time === 500 || step.time === 900)) {
    patch.scenario = activeSim.scenarios[tourStepIdx].id;
  }
  sceneManager.setState(patch);
  if (step.time !== undefined) sceneManager.tweenTime(step.time, 0.85);

  if (step.camera) {
    sceneManager.focusCamera(step.camera.position, step.camera.target);
  } else {
    const preset = activeSim.cameraPresets?.[tourStepIdx] || activeSim.cameraPresets?.[0];
    if (preset) {
      const shift = tourStepIdx === 0 ? 0 : (tourStepIdx % 2 === 1 ? 0.9 : -0.9);
      sceneManager.focusCamera(
        [preset.position[0] + shift, preset.position[1], preset.position[2]],
        preset.target || [0, 0, 0]
      );
    }
  }
  sceneManager.setFocusPoint(step.focus || null);

  const banner = document.getElementById(isFullscreen ? 'fs-tour-banner' : 'inline-tour-banner');
  const other = document.getElementById(isFullscreen ? 'inline-tour-banner' : 'fs-tour-banner');
  if (other) other.classList.add('hidden');
  if (banner) {
    banner.classList.remove('hidden');
    const isLast = tourStepIdx === steps.length - 1;
    banner.innerHTML = `
      <div class="tour-banner-text">
        <span class="tour-step-badge">${tourStepIdx + 1} / ${steps.length}</span>
        <strong>${step.title}:</strong> ${step.body}
      </div>
      <div class="tour-banner-actions">
        <button class="tour-nav-btn" id="tour-prev-btn" ${tourStepIdx === 0 ? 'disabled' : ''}>Prev</button>
        <button class="tour-nav-btn primary" id="tour-next-btn">${isLast ? 'Finish' : 'Next'}</button>
        <button class="tour-nav-btn" id="tour-close-btn" aria-label="Close tour">×</button>
      </div>
    `;
    banner.querySelector('#tour-prev-btn').addEventListener('click', () => goToTourStep(tourStepIdx - 1));
    banner.querySelector('#tour-next-btn').addEventListener('click', () => (isLast ? stopTour() : goToTourStep(tourStepIdx + 1)));
    banner.querySelector('#tour-close-btn').addEventListener('click', stopTour);
  }

  const dockEl = isFullscreen ? fsControls : document.getElementById('inline-3d-dock');
  if (dockEl) renderFigureDock(dockEl, activeSim, sceneManager, getHandlers(), isFullscreen, true, quizActive, labelsActive);
}

function syncFloatingLabels() {
  const host = document.getElementById(isFullscreen ? 'fs-3d-labels' : 'inline-3d-labels');
  const other = document.getElementById(isFullscreen ? 'inline-3d-labels' : 'fs-3d-labels');
  if (other) other.innerHTML = '';
  if (!host) return;
  if (!labelsActive || quizActive || !activeSim) {
    if (host.childElementCount) host.innerHTML = '';
    return;
  }
  const labels = sceneManager.getProjectedLabels();
  host.innerHTML = labels.map((l) => `
    <div class="label-pin" style="transform:translate(${Math.round(l.x)}px,${Math.round(l.y)}px) translate(-50%,-100%);">
      <span class="swatch" style="background:${l.color || '#38bdf8'};"></span>
      <span>${l.title}</span>
    </div>
  `).join('');
}

function bindLegendHover() {
  document.querySelectorAll('.legend-chip').forEach((chip) => {
    chip.addEventListener('pointerenter', (e) => {
      if (quizActive) return;
      const label = chip.textContent.trim();
      const structures = sceneManager.getTaggedStructures();
      const match =
        structures.find((s) => s.title.toLowerCase().includes(label.toLowerCase())) ||
        structures.find((s) => s.title.toLowerCase().startsWith(label.toLowerCase().split(' ')[0]));
      const swatch = chip.querySelector('.swatch')?.style.background || '#38bdf8';
      hoverTooltip.classList.remove('hidden');
      hoverTooltip.innerHTML = `
        <div class="hover-tooltip-head">
          <span class="swatch" style="background:${match?.color || swatch};"></span>
          <span>${match ? match.title : label}</span>
        </div>
        <div class="hover-tooltip-body">${match ? match.body : `Highlighted in the 3D scene as ${label}.`}</div>
      `;
      const rect = chip.getBoundingClientRect();
      hoverTooltip.style.left = `${Math.max(8, Math.min(window.innerWidth - 285, rect.left))}px`;
      hoverTooltip.style.top = `${Math.max(8, rect.top - 78)}px`;
    });
    chip.addEventListener('pointerleave', () => {
      hoverTooltip.classList.add('hidden');
    });
  });
}

const sceneManager = new SceneManager(canvas, () => {
  if (!activeSim) return;
  const dockEl = isFullscreen ? fsControls : document.getElementById('inline-3d-dock');
  if (dockEl) {
    const t = sceneManager.state.time || 0;
    const scrubber = dockEl.querySelector('#dock-scrubber');
    if (scrubber) {
      scrubber.value = Math.round(t);
      scrubber.style.setProperty('--pct', `${(t / 1000) * 100}%`);
    }
    const teleEl = dockEl.querySelector('.dock-tele');
    if (teleEl && activeSim.getTelemetry) {
      const tele = activeSim.getTelemetry(sceneManager.state);
      teleEl.innerHTML = tele.map((x) => `<span><strong>${x.val}</strong> ${x.lbl}</span>`).join('');
    }
  }
  syncFloatingLabels();
}, (info, cx, cy) => {
  if (!info) {
    hoverTooltip.classList.add('hidden');
    return;
  }
  hoverTooltip.classList.remove('hidden');
  hoverTooltip.innerHTML = `
    <div class="hover-tooltip-head">
      <span class="swatch" style="background:${info.color || '#38bdf8'};"></span>
      <span>${info.title}</span>
    </div>
    <div class="hover-tooltip-body">${info.body}</div>
  `;
  const left = Math.min(window.innerWidth - 285, cx + 16);
  const top = Math.min(window.innerHeight - 120, cy + 16);
  hoverTooltip.style.left = `${Math.max(8, left)}px`;
  hoverTooltip.style.top = `${Math.max(8, top)}px`;
}, (info, center) => {
  if (!quizActive) return;
  if (quizIdx >= quizTargets.length) return;
  const target = quizTargets[quizIdx];
  if (info.title === target.title) {
    quizScore += 1;
    quizFeedback = '';
    if (center) sceneManager.setFocusPoint([center.x, center.y, center.z]);
    quizIdx += 1;
    renderQuizBanner();
  } else {
    quizFeedback = `That's ${info.title} — try again!`;
    renderQuizBanner();
  }
});

function renderSyllabus() {
  const q = searchInput.value.trim().toLowerCase();
  const filtered = LECTURES.filter((l) => !q || l.id.toLowerCase().includes(q) || l.title.toLowerCase().includes(q));

  syllabusList.innerHTML = filtered.map((l) => {
    const num = parseInt(l.id.slice(1), 10);
    return `
      <button class="rail-item ${l.id === activeId ? 'active' : ''}" data-id="${l.id}">
        <span class="rail-code">${num}</span>
        <span class="rail-title">${l.title}</span>
      </button>`;
  }).join('');
  syllabusList.querySelectorAll('.rail-item').forEach((b) => b.addEventListener('click', () => loadRoute(b.dataset.id)));
  overviewBtn.classList.toggle('active', activeId === 'overview');
}

function getHandlers() {
  return {
    onStartTour: () => {
      if (!activeSim?.guidedTour?.length) return;
      if (quizActive) stopQuiz();
      if (tourActive) {
        stopTour();
      } else {
        tourActive = true;
        goToTourStep(0);
      }
    },
    onToggleQuiz: () => {
      if (quizActive) stopQuiz();
      else {
        labelsActive = false;
        startQuiz();
      }
    },
    onToggleLabels: () => {
      labelsActive = !labelsActive;
      syncFloatingLabels();
      const dockEl = isFullscreen ? fsControls : document.getElementById('inline-3d-dock');
      if (dockEl) renderFigureDock(dockEl, activeSim, sceneManager, getHandlers(), isFullscreen, tourActive, quizActive, labelsActive, xrayActive);
    },
    onToggleXRay: () => {
      xrayActive = !xrayActive;
      sceneManager.setXRayMode(xrayActive);
      const dockEl = isFullscreen ? fsControls : document.getElementById('inline-3d-dock');
      if (dockEl) renderFigureDock(dockEl, activeSim, sceneManager, getHandlers(), isFullscreen, tourActive, quizActive, labelsActive, xrayActive, sliceActive, sliceDepth);
    },
    onToggleSlice: () => {
      sliceActive = !sliceActive;
      sceneManager.setSlice(sliceActive, sliceDepth);
      const dockEl = isFullscreen ? fsControls : document.getElementById('inline-3d-dock');
      if (dockEl) renderFigureDock(dockEl, activeSim, sceneManager, getHandlers(), isFullscreen, tourActive, quizActive, labelsActive, xrayActive, sliceActive, sliceDepth);
    },
    onSliceChange: (val) => {
      sliceDepth = val;
      sceneManager.setSlice(sliceActive, sliceDepth);
    },
    onScenarioChange: (scenario) => {
      sceneManager.setState({ scenario });
      if (quizActive) {
        startQuiz();
      } else {
        const dockEl = isFullscreen ? fsControls : document.getElementById('inline-3d-dock');
        if (dockEl) renderFigureDock(dockEl, activeSim, sceneManager, getHandlers(), isFullscreen, tourActive, quizActive);
      }
    },
    onResetView: () => {
      const cam = activeSim?.cameraPresets?.[0];
      if (cam) sceneManager.focusCamera(cam.position, cam.target);
    },
    onOpenFullscreen: () => {
      if (!activeSim) return;
      isFullscreen = true;
      fsModal.classList.remove('hidden');
      fsTitle.textContent = `${activeId} • ${activeSim.contextPill}`;
      sceneManager.mountTo(fsStage);
      renderFigureDock(fsControls, activeSim, sceneManager, getHandlers(), true, tourActive, quizActive);
      if (tourActive) goToTourStep(tourStepIdx);
      if (quizActive) renderQuizBanner();
    },
    onSwitch3DLab: (labKey) => {
      loadRoute(activeId, labKey);
    },
  };
}

function closeFullscreen() {
  if (!isFullscreen) return;
  isFullscreen = false;
  fsModal.classList.add('hidden');
  const inlineStage = document.getElementById('inline-3d-stage');
  if (inlineStage) sceneManager.mountTo(inlineStage);
  if (tourActive) goToTourStep(tourStepIdx);
  if (quizActive) renderQuizBanner();
}

function loadRoute(id, requestedLabKey = null) {
  closeFullscreen();
  tourActive = false;
  tourStepIdx = 0;
  labelsActive = false;
  xrayActive = false;
  sliceActive = false;
  sliceDepth = 0.2;
  quizActive = false;
  sceneManager.setQuizMode(false);
  activeId = id;
  window.location.hash = id;
  renderSyllabus();

  if (id === 'overview') {
    crumbCode.textContent = 'ALL';
    crumbTitle.textContent = 'Course Overview';
    activeSim = null;
    sceneManager.loadModule(null);
    renderCourseOverview(chapterPage, LECTURES, loadRoute);
    return;
  }

  const lec = LECTURES.find((l) => l.id === id) || LECTURES[11];
  crumbCode.textContent = `Chapter ${parseInt(lec.id.slice(1), 10)}`;
  crumbTitle.textContent = lec.title;

  if (lec.mode === '3d' && lec.labs3d?.length) {
    activeLabKey = requestedLabKey || lec.labs3d[0].key;
    activeSim = LABS_3D[activeLabKey]();
    sceneManager.loadModule(activeSim);
    renderChapterPage(chapterPage, lec, activeSim, sceneManager, getHandlers(), activeLabKey);
    bindLegendHover();
  } else {
    activeSim = null;
    sceneManager.loadModule(null);
    renderChapterPage(chapterPage, lec, null, sceneManager, getHandlers(), null);
  }

  if (lec.mode === '2d' || lec.lab2d) {
    const host = document.getElementById('inline-2d-host');
    if (lec.id === 'L01') renderBloodBufferLab(host, lec);
    else if (lec.id === 'L03') renderEnzymeKineticsLab(host, lec);
    else if (lec.id === 'L06') renderLipoproteinLab(host, lec);
    else if (lec.id === 'L09') renderCellCycleLab(host, lec);
  }
}

searchInput.addEventListener('input', renderSyllabus);
overviewBtn.addEventListener('click', () => loadRoute('overview'));
document.getElementById('fs-close-btn').addEventListener('click', closeFullscreen);
document.getElementById('theme-toggle-btn').addEventListener('click', () => {
  const isDark = !document.documentElement.classList.contains('dark-atlas');
  document.documentElement.classList.toggle('dark-atlas', isDark);
  document.body.classList.toggle('dark-atlas', isDark);
  localStorage.setItem('medf1010_theme', isDark ? 'dark' : 'light');
});
document.getElementById('rail-toggle-btn').addEventListener('click', () => {
  shell.classList.add('rail-collapsed');
  document.getElementById('rail-open-btn').classList.remove('hidden');
  localStorage.setItem('medf1010_rail', 'collapsed');
});
document.getElementById('rail-open-btn').addEventListener('click', () => {
  shell.classList.remove('rail-collapsed');
  document.getElementById('rail-open-btn').classList.add('hidden');
  localStorage.setItem('medf1010_rail', 'open');
});
if (localStorage.getItem('medf1010_rail') === 'collapsed' || window.innerWidth < 900) {
  shell.classList.add('rail-collapsed');
  document.getElementById('rail-open-btn').classList.remove('hidden');
}
document.getElementById('prev-ch-btn').addEventListener('click', () => {
  const idx = LECTURES.findIndex((l) => l.id === activeId);
  loadRoute(LECTURES[(idx - 1 + LECTURES.length) % LECTURES.length].id);
});
document.getElementById('next-ch-btn').addEventListener('click', () => {
  const idx = LECTURES.findIndex((l) => l.id === activeId);
  loadRoute(LECTURES[(idx + 1) % LECTURES.length].id);
});
window.addEventListener('resize', () => {
  if (window.innerWidth < 900 && !shell.classList.contains('rail-collapsed')) {
    shell.classList.add('rail-collapsed');
    document.getElementById('rail-open-btn').classList.remove('hidden');
  }
});
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeFullscreen();
  if (tourActive && e.key === 'ArrowRight') goToTourStep(tourStepIdx + 1);
  if (tourActive && e.key === 'ArrowLeft') goToTourStep(tourStepIdx - 1);
});
window.addEventListener('hashchange', () => {
  const h = window.location.hash.replace('#', '');
  if (h && h !== activeId) loadRoute(h);
});

window.addEventListener('storage', (e) => {
  if (e.key === 'med_settings_v1') {
    try {
      const s = JSON.parse(e.newValue || '{}');
      const isDark = s.theme !== 'light';
      document.documentElement.classList.toggle('dark-atlas', isDark);
      document.body.classList.toggle('dark-atlas', isDark);
    } catch { /* ignore */ }
  }
});

const urlParams = new URLSearchParams(window.location.search);
if (urlParams.get('embed') === '1') {
  shell.classList.add('rail-collapsed');
  document.getElementById('rail-open-btn')?.classList.remove('hidden');
}
const initCh = urlParams.get('ch');
const initLab = urlParams.get('lab');
const hash = window.location.hash.replace('#', '');
if (initLab) activeLabKey = initLab;
loadRoute(initCh || hash || 'L12');
