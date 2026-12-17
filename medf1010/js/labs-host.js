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
let scrubCleanup = null;

export function cleanupMedf3D() {
  if (scrubCleanup) {
    try { scrubCleanup(); } catch { /* ignore */ }
    scrubCleanup = null;
  }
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

  let scrubInput = null;
  let playBtnEl = null;
  let lastTickUi = 0;
  let isScrubbing = false;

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
    const t = activeMgr.state.time ?? 0;
    let best = 0;
    for (let i = 0; i < tour.length; i++) {
      if (t >= tour[i].time) best = i;
    }
    return best;
  }

  function syncTimelineUi() {
    if (!activeMgr || !activeSim) return;
    const t = Math.round(activeMgr.state.time ?? 0);
    if (scrubInput && !isScrubbing && document.activeElement !== scrubInput) {
      scrubInput.value = String(Math.min(1000, Math.max(0, t)));
    }
    const isPlaying = !activeMgr.paused && (activeMgr.state.running !== false) && t < 1000;
    if (playBtnEl) {
      playBtnEl.innerHTML = isPlaying ? `${ICONS.pause} <span>Pause</span>` : `${ICONS.play} <span>Play</span>`;
      playBtnEl.classList.toggle('is-active', isPlaying);
    }
    const tour = activeSim.guidedTour || [];
    if (tour.length) {
      const idx = getActiveTourIdx();
      tourEl.querySelectorAll('.sim-step-dot').forEach((d, i) => d.classList.toggle('is-active', i === idx));
      const step = tour[idx];
      const titleEl = tourEl.querySelector('[data-gtitle]');
      const bodyEl = tourEl.querySelector('[data-gbody]');
      const badgeEl = tourEl.querySelector('[data-gbadge]');
      if (step && titleEl && bodyEl && badgeEl) {
        badgeEl.textContent = `Step ${idx + 1}/${tour.length}`;
        titleEl.textContent = step.title;
        bodyEl.textContent = step.body;
      }
    }
  }

  activeMgr = new SceneManager(
    canvas,
    () => {
      const now = performance.now();
      if (now - lastTickUi < 120) return;
      lastTickUi = now;
      renderTelemetry();
      syncTimelineUi();
    },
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

  function renderGuidedLearning() {
    const tour = activeSim?.guidedTour || [];
    if (!tour.length) {
      tourEl.classList.add('hidden');
      tourEl.innerHTML = '';
      return;
    }
    const idx = Math.max(0, getActiveTourIdx());
    const step = tour[idx];
    tourEl.className = 'sim-guided-card';
    tourEl.innerHTML = `
      <div style="flex:1;min-width:220px">
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:3px">
          <span class="pill pill-accent" data-gbadge>Step ${idx + 1}/${tour.length}</span>
          <strong style="font-size:.86rem" data-gtitle>${step.title}</strong>
        </div>
        <div style="font-size:.8rem;color:var(--stage-muted);line-height:1.45" data-gbody>${step.body}</div>
      </div>
      <div style="display:flex;gap:6px;flex-shrink:0">
        <button class="stage-chip" id="sim-g-prev">← Prev</button>
        <button class="stage-chip" id="sim-g-next">Next →</button>
      </div>
    `;
    const jumpTo = (nextIdx) => {
      const target = tour[nextIdx];
      if (!target || !activeMgr) return;
      activeMgr.paused = true;
      activeMgr.state.running = false;
      activeMgr.setState({ time: target.time });
      if (target.scenario) activeMgr.setState({ scenario: target.scenario });
      if (target.camera) activeMgr.focusCamera(target.camera.position, target.camera.target);
      renderTelemetry();
      syncTimelineUi();
    };
    tourEl.querySelector('#sim-g-prev')?.addEventListener('click', () => {
      const cur = Math.max(0, getActiveTourIdx());
      jumpTo((cur - 1 + tour.length) % tour.length);
    });
    tourEl.querySelector('#sim-g-next')?.addEventListener('click', () => {
      const cur = Math.max(0, getActiveTourIdx());
      jumpTo((cur + 1) % tour.length);
    });
  }

  function buildControls() {
    dock.innerHTML = '';
    const sim = activeSim;
    const mgr = activeMgr;
    if (!sim || !mgr) return;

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
        renderTelemetry();
      }));
      dock.appendChild(scWrap);
    }

    const tl = document.createElement('div');
    tl.className = 'sim-timeline-bar';

    playBtnEl = document.createElement('button');
    playBtnEl.className = 'stage-chip is-active';
    playBtnEl.addEventListener('click', () => {
      const atEnd = (mgr.state.time ?? 0) >= 995;
      if (atEnd) {
        mgr.setState({ time: 0, running: true });
        mgr.paused = false;
      } else {
        const currentlyPlaying = !mgr.paused && mgr.state.running !== false;
        mgr.paused = currentlyPlaying;
        mgr.state.running = !currentlyPlaying;
      }
      syncTimelineUi();
    });
    tl.appendChild(playBtnEl);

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
      syncTimelineUi();
    });
    scrubWrap.appendChild(scrubInput);

    const tour = sim.guidedTour || [];
    if (tour.length) {
      const dots = document.createElement('div');
      dots.className = 'sim-step-dots';
      dots.innerHTML = tour.map((st, i) => `<button type="button" class="sim-step-dot" data-sdot="${i}" title="${st.title}">${i + 1}</button>`).join('');
      dots.querySelectorAll('[data-sdot]').forEach(btn => btn.addEventListener('click', () => {
        const st = tour[parseInt(btn.dataset.sdot, 10)];
        if (!st) return;
        mgr.paused = true;
        mgr.state.running = false;
        mgr.setState({ time: st.time });
        if (st.camera) mgr.focusCamera(st.camera.position, st.camera.target);
        renderTelemetry();
        syncTimelineUi();
      }));
      scrubWrap.appendChild(dots);
    }

    tl.appendChild(scrubWrap);
    dock.appendChild(tl);
    syncTimelineUi();
  }

  function loadLab(labKey) {
    if (!LABS_3D[labKey] || !activeMgr) return;
    activeSim = LABS_3D[labKey]();
    activeMgr.paused = false;
    activeMgr.loadModule(activeSim);
    if (ctxPill && activeSim.contextPill) ctxPill.textContent = activeSim.contextPill;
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
