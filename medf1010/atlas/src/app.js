import { LECTURES } from './data/lectures.js';
import { LABS_3D } from './scenes/index.js';
import { SceneManager } from './engine/SceneManager.js';
import { renderCourseOverview, renderChapterPage, renderFigureDock } from './ui/ChapterPage.js';
import { renderEnzymeKineticsLab } from './labs2d/EnzymeKineticsLab.js';
import { renderLipoproteinLab } from './labs2d/LipoproteinLab.js';
import { renderCellCycleLab } from './labs2d/CellCycleLab.js';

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
let lastTourStepIdx = -1;
let isFullscreen = false;

function syncTourBanner(t) {
  const banner = document.getElementById(isFullscreen ? 'fs-tour-banner' : 'inline-tour-banner');
  const other = document.getElementById(isFullscreen ? 'inline-tour-banner' : 'fs-tour-banner');
  if (other) other.classList.add('hidden');
  if (!tourActive || !activeSim?.guidedTour?.length) {
    if (banner) banner.classList.add('hidden');
    return;
  }
  if (banner && banner.dataset.stepFor !== String(lastTourStepIdx) && lastTourStepIdx === -1) banner.classList.add('hidden');
  const steps = activeSim.guidedTour;
  let idx = 0;
  for (let i = 0; i < steps.length; i++) {
    if (t >= steps[i].time) idx = i;
  }
  if (idx !== lastTourStepIdx) {
    lastTourStepIdx = idx;
    const step = steps[idx];
    if (banner) {
      banner.classList.remove('hidden');
      banner.innerHTML = `<strong>${step.title}:</strong> ${step.body}`;
    }
    if (step.camera) {
      sceneManager.focusCamera(step.camera.position, step.camera.target);
    }
  }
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
    syncTourBanner(t);
  }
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
});

function renderSyllabus() {
  const q = searchInput.value.trim().toLowerCase();
  const filtered = LECTURES.filter((l) => !q || l.id.toLowerCase().includes(q) || l.title.toLowerCase().includes(q));
  const part1 = filtered.filter((l) => LECTURES.indexOf(l) < 6);
  const part2 = filtered.filter((l) => LECTURES.indexOf(l) >= 6);

  const renderGroup = (label, items) => {
    if (!items.length) return '';
    return `<div class="rail-group">${label}</div>` + items.map((l) => {
      const num = parseInt(l.id.slice(1), 10);
      return `
      <button class="rail-item ${l.id === activeId ? 'active' : ''}" data-id="${l.id}">
        <span class="rail-code">${num}</span>
        <span class="rail-title">${l.title}</span>
      </button>`;
    }).join('');
  };

  syllabusList.innerHTML = renderGroup('Biomolecules & Metabolism', part1) + renderGroup('Living Cell & Blood Biology', part2);
  syllabusList.querySelectorAll('.rail-item').forEach((b) => b.addEventListener('click', () => loadRoute(b.dataset.id)));
  overviewBtn.classList.toggle('active', activeId === 'overview');
}

function getHandlers() {
  return {
    onStartTour: () => {
      if (!activeSim?.guidedTour?.length) return;
      tourActive = !tourActive;
      lastTourStepIdx = -1;
      if (tourActive) {
        const curT = sceneManager.state.time || 0;
        sceneManager.setState({ time: curT >= 980 ? 0 : curT, running: true });
      }
      syncTourBanner(sceneManager.state.time || 0);
      const dockEl = isFullscreen ? fsControls : document.getElementById('inline-3d-dock');
      if (dockEl) renderFigureDock(dockEl, activeSim, sceneManager, getHandlers(), isFullscreen, tourActive);
    },
    onResetView: () => {
      const cam = activeSim?.cameraPresets?.[0];
      if (cam) sceneManager.focusCamera(cam.position, cam.target);
    },
    onOpenFullscreen: () => {
      if (!activeSim) return;
      isFullscreen = true;
      lastTourStepIdx = -1;
      fsModal.classList.remove('hidden');
      fsTitle.textContent = `${activeId} • ${activeSim.contextPill}`;
      sceneManager.mountTo(fsStage);
      renderFigureDock(fsControls, activeSim, sceneManager, getHandlers(), true);
    },
    onSwitch3DLab: (labKey) => {
      loadRoute(activeId, labKey);
    },
  };
}

function closeFullscreen() {
  if (!isFullscreen) return;
  isFullscreen = false;
  lastTourStepIdx = -1;
  fsModal.classList.add('hidden');
  const inlineStage = document.getElementById('inline-3d-stage');
  if (inlineStage) sceneManager.mountTo(inlineStage);
}

function loadRoute(id, requestedLabKey = null) {
  closeFullscreen();
  tourActive = false;
  lastTourStepIdx = -1;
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
  } else {
    activeSim = null;
    sceneManager.loadModule(null);
    renderChapterPage(chapterPage, lec, null, sceneManager, getHandlers(), null);
  }

  if (lec.mode === '2d' || lec.lab2d) {
    const host = document.getElementById('inline-2d-host');
    if (lec.id === 'L03') renderEnzymeKineticsLab(host, lec);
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
});
window.addEventListener('hashchange', () => {
  const h = window.location.hash.replace('#', '');
  if (h && h !== activeId) loadRoute(h);
});

const hash = window.location.hash.replace('#', '');
loadRoute(hash || 'L12');
