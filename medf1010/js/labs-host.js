// Native SceneManager & 2D Labs Host for MEDF1010 (Full Scenario, Legend, Telemetry, Guided Tour & Hover Support)
import { SceneManager } from '../atlas/src/engine/SceneManager.js';
import { LABS_3D } from '../atlas/src/scenes/index.js';
import { ICONS } from '../../shared/js/icons.js';

const LAB_LOADERS = {
  BloodBufferLab: () => import('../atlas/src/labs2d/BloodBufferLab.js'),
  EnzymeKineticsLab: () => import('../atlas/src/labs2d/EnzymeKineticsLab.js'),
  LipoproteinLab: () => import('../atlas/src/labs2d/LipoproteinLab.js'),
  CellCycleLab: () => import('../atlas/src/labs2d/CellCycleLab.js')
};

let activeMgr = null;
let activeSim = null;

export function cleanupMedf3D() {
  if (activeMgr) {
    try { activeMgr.dispose(); } catch { /* ignore */ }
    activeMgr = null;
  }
  activeSim = null;
}

export function mountNative3DScene(container, { scenes = [], initialLab = null, height = '400px' }) {
  cleanupMedf3D();
  const firstLab = initialLab || scenes[0]?.lab;
  if (!firstLab || !LABS_3D[firstLab]) {
    container.innerHTML = `<div style="padding:20px;color:var(--stage-muted)">3D model not available.</div>`;
    return;
  }

  const switchPills = scenes.length > 1
    ? scenes.map(s => `<button class="stage-chip ${s.lab === firstLab ? 'is-active' : ''}" data-slab="${s.lab}">${s.label}</button>`).join('')
    : `<span style="font-size:.86rem;font-weight:600">${scenes[0]?.label || '3D Molecular Model'}</span>`;

  container.innerHTML = `
    <div class="native-stage-card">
      <div class="native-stage-head">
        <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center">${switchPills}</div>
        <span class="mono" id="medf-context-pill" style="font-size:.7rem;color:var(--stage-muted)">Drag: orbit · Scroll: zoom · Hover: inspect</span>
      </div>
      <div class="native-stage-viewport" style="height:${height};background:var(--stage-bg)">
        <canvas id="medf-native-canvas" class="stage-canvas"></canvas>
        <div id="medf-hover-tip" class="medf-hover-card hidden"></div>
      </div>
      <div class="native-stage-controls" id="medf-native-dock"></div>
      <div id="medf-telemetry-row" class="medf-telemetry-row hidden"></div>
      <div id="medf-legend-bar" class="medf-legend-bar hidden"></div>
      <div id="medf-tour-bar" class="medf-tour-bar hidden"></div>
    </div>
  `;

  const canvas = container.querySelector('#medf-native-canvas');
  const tip = container.querySelector('#medf-hover-tip');
  const dock = container.querySelector('#medf-native-dock');
  const ctxPill = container.querySelector('#medf-context-pill');
  const telEl = container.querySelector('#medf-telemetry-row');
  const legEl = container.querySelector('#medf-legend-bar');
  const tourEl = container.querySelector('#medf-tour-bar');

  activeMgr = new SceneManager(
    canvas,
    () => {},
    (info) => {
      if (!info) { tip.classList.add('hidden'); return; }
      const title = info.title || info.name || '';
      const body = info.body || info.desc || '';
      tip.classList.remove('hidden');
      tip.innerHTML = `<strong>${title}</strong>${body ? `<div style="color:var(--stage-muted);margin-top:3px;line-height:1.4">${body}</div>` : ''}`;
    }
  );

  function renderTelemetry() {
    if (!activeSim?.getTelemetry || !activeMgr) {
      telEl.classList.add('hidden');
      return;
    }
    const items = activeSim.getTelemetry(activeMgr.state) || [];
    if (!items.length) {
      telEl.classList.add('hidden');
      return;
    }
    telEl.innerHTML = items.map(it => `
      <div class="medf-tel-item">
        <span class="medf-tel-val">${it.val}</span>
        <span class="medf-tel-lbl">${it.lbl}</span>
      </div>
    `).join('');
    telEl.classList.remove('hidden');
  }

  function renderLegend() {
    const leg = activeSim?.legend || [];
    if (!leg.length) {
      legEl.classList.add('hidden');
      return;
    }
    legEl.innerHTML = leg.map(l => `
      <span class="medf-leg-chip">
        <span class="medf-leg-dot" style="background:${l.color}"></span>
        <span>${l.label}</span>
      </span>
    `).join('');
    legEl.classList.remove('hidden');
  }

  function renderTour() {
    const tour = activeSim?.guidedTour || [];
    if (!tour.length) {
      tourEl.classList.add('hidden');
      return;
    }
    let activeStep = -1;
    const draw = () => {
      const note = activeStep >= 0 && tour[activeStep]
        ? `<div class="medf-tour-note"><strong>${tour[activeStep].title}:</strong> ${tour[activeStep].body}</div>`
        : '';
      tourEl.innerHTML = `
        <div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px">
          <span class="mono" style="font-size:.68rem;color:var(--stage-muted);text-transform:uppercase">Tour</span>
          ${tour.map((t, i) => `<button class="stage-chip ${i === activeStep ? 'is-active' : ''}" data-tstep="${i}">${t.title}</button>`).join('')}
        </div>
        ${note}
      `;
      tourEl.querySelectorAll('[data-tstep]').forEach(btn => btn.addEventListener('click', () => {
        activeStep = parseInt(btn.dataset.tstep, 10);
        const step = tour[activeStep];
        if (step && activeMgr) activeMgr.tweenTime(step.time);
        draw();
      }));
    };
    tourEl.classList.remove('hidden');
    draw();
  }

  function buildControls() {
    dock.innerHTML = '';
    const sim = activeSim;
    const mgr = activeMgr;
    if (!sim || !mgr) return;

    // 1. Scenarios (most MEDF1010 models rely on sim.scenarios!)
    if (Array.isArray(sim.scenarios) && sim.scenarios.length) {
      const scWrap = document.createElement('div');
      scWrap.style.cssText = 'display:flex;flex-wrap:wrap;gap:5px;align-items:center';
      scWrap.innerHTML = sim.scenarios.map(sc => `
        <button class="stage-chip ${mgr.state.scenario === sc.id ? 'is-active' : ''}" data-sc="${sc.id}">${sc.label}</button>
      `).join('');
      scWrap.querySelectorAll('[data-sc]').forEach(btn => btn.addEventListener('click', () => {
        mgr.state.scenario = btn.dataset.sc;
        scWrap.querySelectorAll('[data-sc]').forEach(b => b.classList.toggle('is-active', b === btn));
        sim.applyState?.(mgr.state);
        renderTelemetry();
      }));
      dock.appendChild(scWrap);
    }

    // 2. Primary Action / Play-Pause
    if (sim.primaryAction) {
      const actBtn = document.createElement('button');
      const syncActLabel = () => {
        actBtn.textContent = mgr.state.running ? (sim.primaryAction.labelRunning || 'Pause') : (sim.primaryAction.labelIdle || 'Run');
        actBtn.classList.toggle('is-active', !!mgr.state.running);
      };
      actBtn.className = 'stage-chip';
      syncActLabel();
      actBtn.addEventListener('click', () => {
        sim.primaryAction.onTrigger?.(mgr.state);
        syncActLabel();
        renderTelemetry();
      });
      dock.appendChild(actBtn);
    } else {
      const playBtn = document.createElement('button');
      playBtn.className = 'stage-chip is-active';
      playBtn.innerHTML = `${ICONS.pause} <span>Pause</span>`;
      playBtn.addEventListener('click', () => {
        mgr.paused = !mgr.paused;
        playBtn.innerHTML = mgr.paused ? `${ICONS.play} <span>Play</span>` : `${ICONS.pause} <span>Pause</span>`;
        playBtn.classList.toggle('is-active', !mgr.paused);
      });
      dock.appendChild(playBtn);
    }

    // 3. X-Ray, Slice & Reset Camera
    const xrayBtn = document.createElement('button');
    xrayBtn.className = 'stage-chip';
    xrayBtn.textContent = 'X-Ray';
    xrayBtn.addEventListener('click', () => {
      mgr.setXRayMode(!mgr.xrayMode);
      xrayBtn.classList.toggle('is-active', mgr.xrayMode);
    });
    dock.appendChild(xrayBtn);

    const sliceBtn = document.createElement('button');
    sliceBtn.className = 'stage-chip';
    sliceBtn.textContent = 'Slice';
    sliceBtn.addEventListener('click', () => {
      mgr.setSlice(!mgr.sliceActive, 0.2);
      sliceBtn.classList.toggle('is-active', mgr.sliceActive);
    });
    dock.appendChild(sliceBtn);

    const resetBtn = document.createElement('button');
    resetBtn.className = 'stage-chip';
    resetBtn.innerHTML = `${ICONS.reset} <span>Reset</span>`;
    resetBtn.addEventListener('click', () => mgr.resetCamera());
    dock.appendChild(resetBtn);
  }

  function loadLab(labKey) {
    if (!LABS_3D[labKey] || !activeMgr) return;
    activeSim = LABS_3D[labKey]();
    activeMgr.loadModule(activeSim);
    if (ctxPill && activeSim.contextPill) ctxPill.textContent = activeSim.contextPill;
    buildControls();
    renderTelemetry();
    renderLegend();
    renderTour();
  }

  loadLab(firstLab);

  container.querySelectorAll('[data-slab]').forEach(btn => {
    btn.addEventListener('click', () => {
      container.querySelectorAll('[data-slab]').forEach(b => b.classList.toggle('is-active', b === btn));
      loadLab(btn.dataset.slab);
    });
  });
}

export async function mount2DLab(container, labId) {
  const loader = LAB_LOADERS[labId];
  if (!loader) {
    container.innerHTML = `<div style="padding:20px;color:var(--stage-muted)">Lab "${labId}" not found.</div>`;
    return;
  }
  container.innerHTML = `<div class="native-stage-card" style="background:var(--bg-sheet);color:var(--ink-primary)"><div id="lab2d-mount" class="lab2d-host"></div></div>`;
  const mod = await loader();
  const mount = container.querySelector('#lab2d-mount');
  const fn = Object.values(mod).find(v => typeof v === 'function');
  if (fn) fn(mount);
}
