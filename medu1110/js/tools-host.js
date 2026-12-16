// Lazy-loaded 3D Atlas, Guided Walkthrough, Organ Simulators & Interactive SVG Host
import * as THREE from 'three';
import { AnatomyLookup } from '../engine/anatomy-lookup.js';
import { AnatomyViewer, LAYER_DEFS } from '../engine/viewer3d.js';
import { renderDiagram } from '../engine/diagrams.js';
import { renderLab, stopActiveLab } from '../engine/labs.js';
import { renderSimulatorsHub, stopSimulatorsHub } from '../engine/simulators-hub.js';
import { RecallQuiz } from '../engine/quiz.js';
import { VIEW_PRESETS } from '../data/medu1110-curriculum.js';
import { getSettings } from '../../shared/js/settings.js';

const SIM_TO_SYSTEM = {
  resp: 'respiratory',
  cv: 'cardiovascular',
  lym: 'lymphatic',
  nerv: 'nervous',
  msk: 'musculoskeletal',
  gi: 'digestive',
  dig: 'digestive',
  kidney: 'urogenital',
  ug: 'urogenital'
};

let activeViewer = null;
let activeLookup = null;
let resizeObs = null;

const NOOP_VIEWER = new Proxy({
  allMeshes: [],
  selectedMeshes: new Set(),
  meshIndex: new Map(),
  layerGroups: new Map(),
  guidedHideKeys: new Set(),
  spotlightSubLayers: new Set(),
  showOnlyFromLayer: new Map(),
  translucentKeys: new Set()
}, {
  get(target, prop) {
    if (prop in target) return target[prop];
    return () => {};
  }
});

window.addEventListener('med:settingschange', e => {
  if (activeViewer) {
    activeViewer.setStageTheme(e.detail.theme === 'light' ? 'studio' : 'dark');
  }
});

export function cleanupTools() {
  stopActiveLab(activeViewer);
  stopSimulatorsHub();
  if (resizeObs) {
    resizeObs.disconnect();
    resizeObs = null;
  }
  if (activeViewer && typeof activeViewer.dispose === 'function') {
    try { activeViewer.dispose(); } catch { /* ignore */ }
  }
  activeViewer = null;
}

function applySystemPreset(viewer, systemId) {
  const p = VIEW_PRESETS[systemId];
  if (!p) {
    viewer.flyTo(new THREE.Vector3(0, 0.04, 2.75), new THREE.Vector3(0, 0, 0));
    return;
  }
  if (p.layers) {
    viewer.setLayers(p.layers, p.ghost || [], p.supplemental || []);
  }
  if (p.camera && p.target) {
    viewer.flyTo(new THREE.Vector3(...p.camera), new THREE.Vector3(...p.target));
  } else {
    viewer.flyTo(new THREE.Vector3(0, 0.04, 2.75), new THREE.Vector3(0, 0, 0));
  }
}

async function ensureViewer(canvas, callbacks = {}) {
  if (!activeLookup) activeLookup = new AnatomyLookup();
  await activeLookup.init();
  if (activeViewer) cleanupTools();
  activeViewer = new AnatomyViewer(canvas, activeLookup, callbacks);
  activeViewer.setStageTheme(getSettings().theme === 'light' ? 'studio' : 'dark');
  await activeViewer.loadAll();
  activeViewer.resize();
  activeViewer.applyVisibilityAndStyles();
  activeViewer.flyTo(new THREE.Vector3(0, 0.04, 2.75), new THREE.Vector3(0, 0, 0));
  resizeObs = new ResizeObserver(() => {
    if (activeViewer) activeViewer.resize();
  });
  if (canvas.parentElement) resizeObs.observe(canvas.parentElement);
  return activeViewer;
}

export async function mountSplitTool(container, tool) {
  cleanupTools();
  if (tool.type === 'diagram') {
    container.innerHTML = `<div id="split-diagram-wrap" style="padding:18px;background:var(--bg-sheet);color:var(--ink-primary);min-height:100%"></div>`;
    renderDiagram(tool.systemId, container.querySelector('#split-diagram-wrap'), () => {});
    return;
  }

  if (tool.type === 'simulator') {
    container.innerHTML = `<div id="split-sim-wrap" style="padding:16px;min-height:100%;background:var(--bg-ground);color:var(--ink-primary)"></div>`;
    const wrap = container.querySelector('#split-sim-wrap');
    if (tool.simId === 'hema' || tool.simId === 'hub') {
      renderSimulatorsHub(wrap, { onOpenSystemLab: (sysId) => renderLab(sysId, wrap, NOOP_VIEWER) });
    } else {
      const sysId = SIM_TO_SYSTEM[tool.simId] || tool.simId;
      renderLab(sysId, wrap, NOOP_VIEWER);
    }
    return;
  }

  container.innerHTML = `
    <div style="position:relative;width:100%;height:100%;min-height:460px">
      <div class="stage-overlay-controls" id="split-3d-controls">
        <button class="stage-chip is-active" data-layer="all">All Layers</button>
        ${LAYER_DEFS.map(l => `<button class="stage-chip" data-layer="${l.id}">${l.label}</button>`).join('')}
        <button class="stage-chip" id="split-reset-cam">Reset View</button>
      </div>
      <canvas id="split-3d-canvas" class="stage-canvas" style="width:100%;height:100%"></canvas>
    </div>
  `;
  const canvas = container.querySelector('#split-3d-canvas');
  const viewer = await ensureViewer(canvas);
  if (tool.systemId) applySystemPreset(viewer, tool.systemId);
  container.querySelector('#split-reset-cam').addEventListener('click', () => {
    if (tool.systemId) applySystemPreset(viewer, tool.systemId);
    else viewer.flyTo(new THREE.Vector3(0, 0.04, 2.75), new THREE.Vector3(0, 0, 0));
  });
  container.querySelectorAll('[data-layer]').forEach(btn => {
    btn.addEventListener('click', () => {
      const lid = btn.dataset.layer;
      container.querySelectorAll('[data-layer]').forEach(b => b.classList.toggle('is-active', b === btn));
      viewer.setLayers(lid === 'all' ? LAYER_DEFS.map(l => l.id) : [lid]);
    });
  });
}

export async function mountFullToolsHub(container, initialTool = 'atlas') {
  cleanupTools();
  container.innerHTML = `
    <div class="tools-shell">
      <div class="tools-toolbar">
        <button class="btn btn-sm ${initialTool === 'atlas' ? 'btn-primary' : 'btn-secondary'}" data-tmode="atlas">3D Z-Anatomy Atlas</button>
        <button class="btn btn-sm ${initialTool.startsWith('sim') ? 'btn-primary' : 'btn-secondary'}" data-tmode="sim">Organ Simulators</button>
        <button class="btn btn-sm ${initialTool === 'recall' ? 'btn-primary' : 'btn-secondary'}" data-tmode="recall">3D Recall Drill</button>
      </div>
      <div id="tools-stage" class="tools-stage"></div>
    </div>
  `;

  const stage = container.querySelector('#tools-stage');

  async function openMode(mode) {
    cleanupTools();
    container.querySelectorAll('[data-tmode]').forEach(b => {
      const active = b.dataset.tmode === (mode.startsWith('sim') ? 'sim' : mode);
      b.className = `btn btn-sm ${active ? 'btn-primary' : 'btn-secondary'}`;
    });

    if (mode.startsWith('sim')) {
      stage.innerHTML = `<div id="full-sim-host" style="padding:20px;max-width:1160px;margin:0 auto"></div>`;
      const host = stage.querySelector('#full-sim-host');
      const simId = mode.includes(':') ? mode.split(':')[1] : null;
      if (simId && simId !== 'hema') {
        const sysId = SIM_TO_SYSTEM[simId] || simId;
        renderLab(sysId, host, NOOP_VIEWER);
      } else {
        renderSimulatorsHub(host, {
          onOpenSystemLab: (sysId) => openMode(`sim:${sysId}`)
        });
      }
      return;
    }

    if (mode === 'recall') {
      stage.innerHTML = `
        <div style="display:flex;height:100%;min-height:520px">
          <div style="flex:1;position:relative;min-height:520px"><canvas id="full-3d-canvas" class="stage-canvas"></canvas></div>
          <div id="full-quiz-panel" style="width:340px;padding:18px;background:var(--bg-sheet);color:var(--ink-primary);border-left:1px solid var(--border-rule);overflow-y:auto"></div>
        </div>
      `;
      const viewer = await ensureViewer(stage.querySelector('#full-3d-canvas'));
      const quiz = new RecallQuiz(viewer, stage.querySelector('#full-quiz-panel'));
      quiz.startQuestion();
      return;
    }

    stage.innerHTML = `
      <div style="position:relative;width:100%;height:100%;min-height:520px">
        <div class="stage-overlay-controls">
          ${LAYER_DEFS.map(l => `<button class="stage-chip ${l.defaultOn ? 'is-active' : ''}" data-alayer="${l.id}">${l.label}</button>`).join('')}
          <select id="atlas-clip-axis" class="stage-chip">
            <option value="none">Slicer: Off</option>
            <option value="x">Sagittal</option>
            <option value="z">Coronal</option>
            <option value="y">Transverse</option>
          </select>
          <input id="atlas-clip-range" type="range" min="-0.8" max="0.8" step="0.02" value="0" class="hidden" style="width:120px" />
          <button class="stage-chip" id="atlas-reset-cam">Reset View</button>
        </div>
        <div id="atlas-loading" class="atlas-loading-pill">Loading 3D Z-Anatomy Atlas…</div>
        <div id="atlas-hover-tip" class="atlas-hover-tip hidden"></div>
        <aside id="atlas-inspector" class="atlas-inspector hidden" aria-live="polite"></aside>
        <canvas id="full-3d-canvas" class="stage-canvas"></canvas>
      </div>
    `;
    const loadEl = stage.querySelector('#atlas-loading');
    const tipEl = stage.querySelector('#atlas-hover-tip');
    const inspEl = stage.querySelector('#atlas-inspector');
    let lastSelectedMesh = null;

    const viewer = await ensureViewer(stage.querySelector('#full-3d-canvas'), {
      onHover(info, x, y) {
        if (!info || !info.label) {
          tipEl.classList.add('hidden');
          return;
        }
        tipEl.textContent = info.label;
        tipEl.style.left = `${Math.min(x + 14, window.innerWidth - 220)}px`;
        tipEl.style.top = `${Math.max(y - 34, 60)}px`;
        tipEl.classList.remove('hidden');
      },
      onSelect(info, mesh) {
        lastSelectedMesh = mesh || null;
        if (!info) {
          inspEl.classList.add('hidden');
          return;
        }
        const notes = info.clinical || info.summary || info.description || '';
        inspEl.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px">
            <div>
              ${info.system ? `<div class="mono" style="font-size:.68rem;color:var(--accent);font-weight:600;text-transform:uppercase">${info.system}</div>` : ''}
              <div style="font-weight:700;font-size:.96rem;margin-top:2px">${info.label || info.key || 'Structure'}</div>
            </div>
            <button class="btn btn-sm btn-ghost" id="insp-clear" style="padding:2px 6px">×</button>
          </div>
          ${notes ? `<p style="margin:8px 0 0;font-size:.82rem;color:var(--stage-muted);line-height:1.45">${notes}</p>` : ''}
          <div style="display:flex;gap:6px;margin-top:10px">
            <button class="btn btn-sm btn-primary" id="insp-focus">Focus</button>
            <button class="btn btn-sm btn-secondary" id="insp-reset">Reset</button>
          </div>
        `;
        inspEl.classList.remove('hidden');
        inspEl.querySelector('#insp-clear')?.addEventListener('click', () => {
          viewer.clearSelection();
          inspEl.classList.add('hidden');
        });
        inspEl.querySelector('#insp-focus')?.addEventListener('click', () => {
          if (lastSelectedMesh) viewer.focusOnMesh?.(lastSelectedMesh);
        });
        inspEl.querySelector('#insp-reset')?.addEventListener('click', () => {
          viewer.clearSelection();
          viewer.flyTo(new THREE.Vector3(0, 0.04, 2.75), new THREE.Vector3(0, 0, 0));
          inspEl.classList.add('hidden');
        });
      }
    });
    if (loadEl) loadEl.remove();

    stage.querySelector('#atlas-reset-cam')?.addEventListener('click', () => {
      viewer.clearSelection();
      inspEl.classList.add('hidden');
      viewer.flyTo(new THREE.Vector3(0, 0.04, 2.75), new THREE.Vector3(0, 0, 0));
    });
    stage.querySelectorAll('[data-alayer]').forEach(btn => {
      btn.addEventListener('click', () => {
        btn.classList.toggle('is-active');
        const activeIds = [...stage.querySelectorAll('[data-alayer].is-active')].map(b => b.dataset.alayer);
        viewer.setLayers(activeIds);
      });
    });
    const axisSel = stage.querySelector('#atlas-clip-axis');
    const rangeEl = stage.querySelector('#atlas-clip-range');
    axisSel.addEventListener('change', () => {
      const ax = axisSel.value;
      rangeEl.classList.toggle('hidden', ax === 'none');
      viewer.setClipping(ax, parseFloat(rangeEl.value));
    });
    rangeEl.addEventListener('input', () => {
      viewer.setClipping(axisSel.value, parseFloat(rangeEl.value));
    });
  }

  container.querySelectorAll('[data-tmode]').forEach(b => {
    b.addEventListener('click', () => openMode(b.dataset.tmode));
  });

  await openMode(initialTool);
}
