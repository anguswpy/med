// Native SceneManager & 2D Labs Host for MEDF1010 (Full Scenario, Legend, Telemetry, Guided Tour & Hover Support)
import { SceneManager } from '../atlas/src/engine/SceneManager.js';
import { ICONS } from '../../shared/js/icons.js';

// Each model downloads only when it is shown
const LABS_3D = {
  L01_water: () => import('../atlas/src/scenes/Sim_WaterHBonds.js').then(m => m.createWaterHBondsSim),
  L02_folding: () => import('../atlas/src/scenes/Sim_ProteinFolding.js').then(m => m.createProteinFoldingSim),
  L04_carbs: () => import('../atlas/src/scenes/Sim_Carbohydrates.js').then(m => m.createCarbohydratesSim),
  L07_membrane: () => import('../atlas/src/scenes/Sim_Membrane.js').then(m => m.createMembraneSim),
  L07_cell: () => import('../atlas/src/scenes/Sim_CellExplorer.js').then(m => m.createCellExplorerSim),
  L09_dna: () => import('../atlas/src/scenes/Sim_DNAHelix.js').then(m => m.createDNAHelixSim),
  L02_hb: () => import('../atlas/src/scenes/Sim_Hemoglobin.js').then(m => m.createHemoglobinSim),
  L05_mito: () => import('../atlas/src/scenes/Sim_Mitochondria.js').then(m => m.createMitochondriaSim),
  L08_kinesin: () => import('../atlas/src/scenes/Sim_Kinesin.js').then(m => m.createKinesinSim),
  L08_secretory: () => import('../atlas/src/scenes/Sim_Secretory.js').then(m => m.createSecretorySim),
  L11_signaling: () => import('../atlas/src/scenes/Sim_Signaling.js').then(m => m.createSignalingSim),
  L12_clot: () => import('../atlas/src/scenes/Sim_BloodClotting.js').then(m => m.createBloodClottingSim),
  L12_immune: () => import('../atlas/src/scenes/Sim_ImmuneHunt.js').then(m => m.createImmuneHuntSim)
};

let persistentMgr = null;
let persistentCanvas = null;
let activeMgr = null;
let activeSim = null;
let scrubCleanup = null;

export function cleanupMedf3D() {
  if (scrubCleanup) {
    try { scrubCleanup(); } catch { /* ignore */ }
    scrubCleanup = null;
  }
  if (persistentMgr) {
    try { persistentMgr.setSleeping(true); } catch { /* ignore */ }
  }
  activeMgr = null;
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
        <div id="medf-legend-bar" class="medf-legend-bar hidden"></div>
      </div>
      <div class="native-stage-viewport" id="medf-stage-viewport" style="height:${height}">
        <div id="medf-telemetry-row" class="medf-telemetry-row hidden"></div>
        <div id="medf-hover-tip" class="medf-hover-card hidden"></div>
      </div>
      <div class="sim-dock">
        <div class="native-stage-controls" id="medf-native-dock"></div>
        <div id="medf-tour-bar" class="sim-guided-inline hidden"></div>
      </div>
    </div>
  `;

  const viewport = container.querySelector('#medf-stage-viewport');
  const tip = container.querySelector('#medf-hover-tip');
  const dock = container.querySelector('#medf-native-dock');
  const telEl = container.querySelector('#medf-telemetry-row');
  const legEl = container.querySelector('#medf-legend-bar');
  const tourEl = container.querySelector('#medf-tour-bar');

  let scrubInput = null;
  let playBtnEl = null;
  let lastTickUi = 0;
  let isScrubbing = false;
  let lastIsPlaying = null;
  let hasTimeline = false;
  let tourPos = 0; // used when the steps are separate views, not moments on a timeline
  const timedTour = () => new Set((activeSim?.guidedTour || []).map(s => s.time || 0)).size > 1;

  const stopScrubbing = () => { isScrubbing = false; };
  window.addEventListener('pointerup', stopScrubbing);
  window.addEventListener('pointercancel', stopScrubbing);
  window.addEventListener('mouseup', stopScrubbing);
  window.addEventListener('touchend', stopScrubbing);
  scrubCleanup = () => {
    window.removeEventListener('pointerup', stopScrubbing);
    window.removeEventListener('pointercancel', stopScrubbing);
    window.removeEventListener('mouseup', stopScrubbing);
    window.removeEventListener('touchend', stopScrubbing);
  };

  function getActiveTourIdx() {
    const tour = activeSim?.guidedTour || [];
    if (!tour.length || !activeMgr) return -1;
    if (!timedTour()) return Math.min(tourPos, tour.length - 1);
    const t = activeMgr.state.time ?? 0;
    let best = 0;
    for (let i = 0; i < tour.length; i++) {
      if (t >= tour[i].time) best = i;
    }
    return best;
  }

  function syncTimelineUi(force = false) {
    if (!activeMgr || !activeSim) return;
    const t = Math.round(activeMgr.state.time ?? 0);
    if (hasTimeline && scrubInput && !isScrubbing && document.activeElement !== scrubInput) {
      scrubInput.value = String(Math.min(1000, Math.max(0, t)));
    }
    const isPlaying = !activeMgr.paused && (activeMgr.state.running !== false) && (!hasTimeline || t < 1000);
    if (playBtnEl && (force || isPlaying !== lastIsPlaying)) {
      lastIsPlaying = isPlaying;
      playBtnEl.innerHTML = isPlaying ? ICONS.pause : ICONS.play;
      playBtnEl.setAttribute('aria-label', isPlaying ? 'Pause' : 'Play');
      playBtnEl.title = isPlaying ? 'Pause simulation' : 'Play simulation';
      playBtnEl.classList.toggle('is-active', isPlaying);
    }
    const tour = activeSim.guidedTour || [];
    if (tour.length) {
      const idx = getActiveTourIdx();
      const curTime = Number(t || 0);
      dock.querySelectorAll('.sim-track-tick').forEach((d, i) => {
        const stTime = Number(tour[i]?.time || 0);
        d.classList.toggle('is-active', i === idx);
        d.classList.toggle('is-passed', i !== idx && curTime >= stTime);
      });
      const step = tour[idx];
      const titleEl = tourEl.querySelector('[data-gtitle]');
      const bodyEl = tourEl.querySelector('[data-gbody]');
      const badgeEl = dock.querySelector('[data-gbadge]') || tourEl.querySelector('[data-gbadge]');
      if (step && titleEl && bodyEl) {
        if (badgeEl) badgeEl.textContent = `${idx + 1}/${tour.length}`;
        titleEl.textContent = step.title;
        bodyEl.textContent = step.body;
      }
    }
  }

  const onTickHandler = () => {
    const now = performance.now();
    if (now - lastTickUi < 120) return;
    lastTickUi = now;
    renderTelemetry();
    syncTimelineUi();
  };
  const onHoverHandler = (info) => {
    if (!info) { tip.classList.add('hidden'); return; }
    const title = info.title || info.name || '';
    const body = info.body || info.desc || '';
    tip.classList.remove('hidden');
    tip.innerHTML = `<strong>${title}</strong>${body ? `<div style="color:var(--stage-muted);margin-top:3px;line-height:1.4">${body}</div>` : ''}`;
  };

  if (!persistentMgr) {
    persistentCanvas = document.createElement('canvas');
    persistentCanvas.id = 'medf-native-canvas';
    persistentCanvas.className = 'stage-canvas';
    viewport.prepend(persistentCanvas);
    persistentMgr = new SceneManager(persistentCanvas, onTickHandler, onHoverHandler);
  } else {
    persistentMgr.onTick = onTickHandler;
    persistentMgr.onHover = onHoverHandler;
    persistentMgr.mountTo(viewport);
    persistentMgr.setSleeping(false);
  }
  activeMgr = persistentMgr;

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

  function jumpToTourStep(nextIdx) {
    const tour = activeSim?.guidedTour || [];
    const target = tour[nextIdx];
    if (!target || !activeMgr) return;
    tourPos = nextIdx;
    if (timedTour()) {
      activeMgr.paused = true;
      activeMgr.state.running = false;
      activeMgr.setState({ time: target.time });
    }
    if (target.scenario) {
      activeMgr.setState({ scenario: target.scenario });
      dock.querySelectorAll('[data-sc]').forEach(b => b.classList.toggle('is-active', b.dataset.sc === target.scenario));
    }
    if (target.camera) activeMgr.focusCamera(target.camera.position, target.camera.target);
    renderTelemetry();
    syncTimelineUi(true);
  }

  function renderGuidedLearning() {
    const tour = activeSim?.guidedTour || [];
    if (!tour.length) {
      tourEl.classList.add('hidden');
      tourEl.innerHTML = '';
      return;
    }
    const idx = Math.max(0, getActiveTourIdx());
    const step = tour[idx];
    tourEl.classList.remove('hidden');
    tourEl.innerHTML = `
      <strong style="font-size:.82rem;color:var(--stage-ink)" data-gtitle>${step.title}</strong>
      <span style="font-size:.79rem;color:var(--stage-muted);line-height:1.4" data-gbody>${step.body}</span>
    `;
  }

  function buildControls() {
    dock.innerHTML = '';
    lastIsPlaying = null;
    const sim = activeSim;
    const mgr = activeMgr;
    if (!sim || !mgr) return;

    const tour = sim.guidedTour || [];
    tourPos = 0;
    hasTimeline = ('time' in (sim.defaultState || {})) || tour.some(s => s.time > 0);

    if (Array.isArray(sim.scenarios) && sim.scenarios.length) {
      const scWrap = document.createElement('div');
      scWrap.style.cssText = 'display:flex;flex-wrap:wrap;gap:5px;align-items:center;width:100%';
      scWrap.innerHTML = sim.scenarios.map(sc => `
        <button class="stage-chip ${mgr.state.scenario === sc.id ? 'is-active' : ''}" data-sc="${sc.id}">${sc.label}</button>
      `).join('');
      scWrap.querySelectorAll('[data-sc]').forEach(btn => btn.addEventListener('click', () => {
        mgr.state.scenario = btn.dataset.sc;
        scWrap.querySelectorAll('[data-sc]').forEach(b => b.classList.toggle('is-active', b === btn));
        sim.applyState?.(mgr.state);
        if (!timedTour()) {
          // A view without its own step keeps the text of the view before it
          for (let i = sim.scenarios.findIndex(x => x.id === btn.dataset.sc); i >= 0; i--) {
            const at = tour.findIndex(st => st.scenario === sim.scenarios[i].id);
            if (at < 0) continue;
            tourPos = at;
            const cam = tour[at].camera;
            if (cam) mgr.focusCamera(cam.position, cam.target);
            break;
          }
        }
        renderTelemetry();
        syncTimelineUi(true);
      }));
      dock.appendChild(scWrap);
    }

    const tl = document.createElement('div');
    tl.className = 'sim-timeline-bar';

    playBtnEl = document.createElement('button');
    playBtnEl.id = 'sim-play-btn';
    playBtnEl.type = 'button';
    playBtnEl.className = 'sim-play-btn is-active';
    playBtnEl.addEventListener('click', () => {
      const atEnd = hasTimeline && (mgr.state.time ?? 0) >= 995;
      if (atEnd) {
        mgr.setState({ time: 0, running: true });
        mgr.paused = false;
      } else {
        const currentlyPlaying = !mgr.paused && mgr.state.running !== false;
        const nextPlaying = !currentlyPlaying;
        mgr.paused = !nextPlaying;
        mgr.state.running = nextPlaying;
        if (typeof sim.applyState === 'function') sim.applyState(mgr.state);
      }
      syncTimelineUi(true);
    });
    tl.appendChild(playBtnEl);

    if (hasTimeline) {
      const scrubWrap = document.createElement('div');
      scrubWrap.className = 'sim-scrub-wrap';
      scrubInput = document.createElement('input');
      scrubInput.type = 'range';
      scrubInput.className = 'sim-scrub-range';
      scrubInput.min = '0';
      scrubInput.max = '1000';
      scrubInput.step = '1';
      scrubInput.value = String(Math.round(mgr.state.time ?? 0));
      scrubInput.setAttribute('aria-label', 'Simulation Progress');
      const beginScrub = () => { isScrubbing = true; };
      scrubInput.addEventListener('pointerdown', beginScrub);
      scrubInput.addEventListener('mousedown', beginScrub);
      scrubInput.addEventListener('touchstart', beginScrub, { passive: true });
      scrubInput.addEventListener('input', () => {
        mgr.paused = true;
        mgr.state.running = false;
        mgr.setState({ time: parseFloat(scrubInput.value) });
        renderTelemetry();
        syncTimelineUi(true);
      });
      scrubWrap.appendChild(scrubInput);

      if (timedTour()) {
        const ticks = document.createElement('div');
        ticks.className = 'sim-track-ticks';
        ticks.innerHTML = tour.map((st, i) => {
          const frac = Math.max(0, Math.min(1, Number(st.time || 0) / 1000));
          return `<button type="button" class="sim-track-tick" data-sdot="${i}" title="${st.title}" style="left:calc(7px + (100% - 14px) * ${frac.toFixed(4)})">${i + 1}</button>`;
        }).join('');
        ticks.querySelectorAll('[data-sdot]').forEach(btn => btn.addEventListener('click', () => {
          jumpToTourStep(parseInt(btn.dataset.sdot, 10));
        }));
        scrubWrap.appendChild(ticks);
      }
      tl.appendChild(scrubWrap);
    } else {
      scrubInput = null;
    }

    if (tour.length) {
      const stepNav = document.createElement('div');
      stepNav.className = 'sim-step-nav';
      stepNav.innerHTML = `
        <button type="button" class="stage-chip" id="sim-g-prev" title="Previous step">←</button>
        <span class="mono sim-step-count" data-gbadge>1/${tour.length}</span>
        <button type="button" class="stage-chip" id="sim-g-next" title="Next step">→</button>
      `;
      stepNav.querySelector('#sim-g-prev')?.addEventListener('click', () => {
        const cur = Math.max(0, getActiveTourIdx());
        jumpToTourStep((cur - 1 + tour.length) % tour.length);
      });
      stepNav.querySelector('#sim-g-next')?.addEventListener('click', () => {
        const cur = Math.max(0, getActiveTourIdx());
        jumpToTourStep((cur + 1) % tour.length);
      });
      tl.appendChild(stepNav);
    }

    dock.appendChild(tl);
    syncTimelineUi(true);
  }

  let wanted = null;
  async function loadLab(labKey) {
    wanted = labKey;
    const create = await LABS_3D[labKey]();
    if (wanted !== labKey || !container.isConnected || activeMgr !== persistentMgr) return;
    activeSim = create();
    activeMgr.paused = false;
    activeMgr.loadModule(activeSim);
    buildControls();
    renderTelemetry();
    renderLegend();
    renderGuidedLearning();
  }

  loadLab(firstLab);

  container.querySelectorAll('[data-slab]').forEach(btn => {
    btn.addEventListener('click', () => {
      container.querySelectorAll('[data-slab]').forEach(b => b.classList.toggle('is-active', b === btn));
      loadLab(btn.dataset.slab);
    });
  });
}
