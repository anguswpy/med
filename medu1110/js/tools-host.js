// Lazy-loaded 3D Atlas, Guided Walkthrough, 3D-Synced Organ Simulators & Interactive Schematics Host
import * as THREE from 'three';
import { AnatomyLookup } from '../engine/anatomy-lookup.js';
import { AnatomyViewer, LAYER_DEFS } from '../engine/viewer3d.js';
import { renderDiagram } from '../engine/diagrams.js';
import { renderLab, stopActiveLab } from '../engine/labs.js';
import { renderSimulatorsHub, stopSimulatorsHub } from '../engine/simulators-hub.js';
import { RecallQuiz } from '../engine/quiz.js';
import { SYSTEMS, LECTURE_STRUCTURES, GUIDED_STEPS, VIEW_PRESETS } from '../data/medu1110-curriculum.js';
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

const VERTEBRAL_JUMPS = [
  { label: 'T4 (Carina)', key: 'vertebra t4' },
  { label: 'T8 (IVC)', key: 'vertebra t8' },
  { label: 'T10 (Oesoph)', key: 'vertebra t10' },
  { label: 'T12 (Aorta)', key: 'vertebra t12' },
  { label: 'L1 (Conus)', key: 'vertebra l1' },
  { label: 'L4 (Aortic Bif)', key: 'vertebra l4' }
];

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
  if (p.layers) viewer.setLayers(p.layers, p.ghost || [], p.supplemental || []);
  if (p.camera && p.target) viewer.flyTo(new THREE.Vector3(...p.camera), new THREE.Vector3(...p.target));
  else viewer.flyTo(new THREE.Vector3(0, 0.04, 2.75), new THREE.Vector3(0, 0, 0));
}

async function ensureViewer(canvas, callbacks = {}) {
  if (!activeLookup) activeLookup = new AnatomyLookup();
  await activeLookup.init();
  if (activeViewer) cleanupTools();
  activeViewer = new AnatomyViewer(canvas, activeLookup, callbacks);
  activeViewer.setStageTheme(getSettings().theme === 'light' ? 'studio' : 'dark');
  const allLecKeys = LECTURE_STRUCTURES.flatMap(s => s.meshKeys || []);
  activeViewer.setLectureKeys(allLecKeys);
  await activeViewer.loadAll();
  activeViewer.resize();
  activeViewer.applyVisibilityAndStyles();
  activeViewer.flyTo(new THREE.Vector3(0, 0.04, 2.75), new THREE.Vector3(0, 0, 0));
  resizeObs = new ResizeObserver(() => {
    requestAnimationFrame(() => {
      if (activeViewer) activeViewer.resize();
    });
  });
  if (canvas.parentElement) resizeObs.observe(canvas.parentElement);
  return activeViewer;
}

function renderPinsOverlay(pinsEl, projected, onPinClick) {
  if (!pinsEl) return;
  pinsEl.innerHTML = (projected || [])
    .filter(p => p.visible)
    .map(p => `<button class="atlas-pin" style="left:${p.x}px;top:${p.y}px;pointer-events:auto" data-pin-id="${p.id}">${p.label}</button>`)
    .join('');
  if (onPinClick) {
    pinsEl.querySelectorAll('[data-pin-id]').forEach(btn => {
      btn.addEventListener('click', () => onPinClick(btn.dataset.pinId));
    });
  }
}

function renderInspectorHtml(info, viewer) {
  if (!info) return '';
  const title = info.en || info.label || info.key || 'Anatomical Structure';
  const sidePrefix = info.side ? `${info.side} ` : '';
  const lec = info.lecture;
  const prox = (viewer?.proximityList || []).slice(0, 6);
  return `
    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px">
      <div>
        ${info.sys ? `<div class="mono" style="font-size:.68rem;color:var(--accent);font-weight:600;text-transform:uppercase">${info.sys}</div>` : ''}
        <div style="font-weight:700;font-size:.98rem;margin-top:2px">${sidePrefix}${title}</div>
        ${info.la ? `<div style="font-size:.76rem;color:var(--stage-muted);font-style:italic">${info.la}</div>` : ''}
      </div>
      <button class="btn btn-sm btn-ghost" id="insp-clear" style="padding:2px 6px">×</button>
    </div>
    ${lec?.summary ? `<p style="margin:8px 0 0;font-size:.82rem;color:var(--stage-ink);line-height:1.45">${lec.summary}</p>` : ''}
    ${lec?.spatialRelations ? `<p style="margin:6px 0 0;font-size:.78rem;color:var(--stage-muted);line-height:1.4"><strong>Relations:</strong> ${lec.spatialRelations}</p>` : ''}
    ${lec?.clinicalPearl ? `<div style="margin-top:7px;padding:6px 8px;border-radius:7px;background:var(--ochre-soft);color:var(--ochre);font-size:.76rem;line-height:1.4"><strong>Clinical:</strong> ${lec.clinicalPearl}</div>` : ''}
    ${prox.length ? `
      <div style="margin-top:8px;font-size:.74rem;color:var(--stage-muted)">
        <strong>Nearby:</strong> ${prox.map(p => `${p.name} (${p.dir})`).join(' · ')}
      </div>
    ` : ''}
    <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:10px">
      <button class="btn btn-sm btn-primary" id="insp-isolate">${viewer?.isolateMode ? 'Un-isolate' : 'Isolate'}</button>
      <button class="btn btn-sm btn-secondary" id="insp-hide">Hide</button>
      <button class="btn btn-sm btn-secondary" id="insp-undo">Undo</button>
      <button class="btn btn-sm btn-secondary" id="insp-reveal">Reveal All</button>
    </div>
  `;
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
      <div id="split-pins-layer" class="atlas-pins-layer"></div>
      <canvas id="split-3d-canvas" class="stage-canvas" style="width:100%;height:100%"></canvas>
    </div>
  `;
  const canvas = container.querySelector('#split-3d-canvas');
  const pinsEl = container.querySelector('#split-pins-layer');
  const viewer = await ensureViewer(canvas, {
    onPinsUpdate: (proj) => renderPinsOverlay(pinsEl, proj)
  });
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
      const simId = mode.includes(':') ? mode.split(':')[1] : null;
      if (simId && simId !== 'hema') {
        const sysId = SIM_TO_SYSTEM[simId] || simId;
        stage.innerHTML = `
          <div class="sim-split-workspace">
            <div style="position:relative;min-height:480px">
              <div class="stage-overlay-controls">
                <button class="stage-chip" id="sim-back-hub">← All Simulators</button>
                <button class="stage-chip" id="sim-reset-cam">Reset 3D</button>
              </div>
              <div id="sim-3d-pins" class="atlas-pins-layer"></div>
              <div id="sim-3d-loading" class="atlas-loading-pill">Loading 3D Specimen…</div>
              <canvas id="sim-3d-canvas" class="stage-canvas"></canvas>
            </div>
            <div id="sim-lab-pane" style="padding:16px;overflow-y:auto;background:var(--bg-ground);border-left:1px solid var(--border-rule)"></div>
          </div>
        `;
        stage.querySelector('#sim-back-hub')?.addEventListener('click', () => openMode('sim'));
        const pinsEl = stage.querySelector('#sim-3d-pins');
        const viewer = await ensureViewer(stage.querySelector('#sim-3d-canvas'), {
          onPinsUpdate: (proj) => renderPinsOverlay(pinsEl, proj)
        });
        stage.querySelector('#sim-3d-loading')?.remove();
        applySystemPreset(viewer, sysId);
        stage.querySelector('#sim-reset-cam')?.addEventListener('click', () => applySystemPreset(viewer, sysId));
        renderLab(sysId, stage.querySelector('#sim-lab-pane'), viewer);
      } else {
        stage.innerHTML = `<div id="full-sim-host" style="padding:20px;max-width:1160px;margin:0 auto"></div>`;
        const host = stage.querySelector('#full-sim-host');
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

    // Full-Featured 3D Z-Anatomy Atlas
    stage.innerHTML = `
      <div class="atlas-workspace" id="atlas-workspace">
        <aside class="atlas-sidebar">
          <div class="atlas-tabs">
            <button class="atlas-tab-btn is-active" data-atab="systems">Systems</button>
            <button class="atlas-tab-btn" data-atab="layers">Layers &amp; Slice</button>
            <button class="atlas-tab-btn" data-atab="diagram">Diagram</button>
          </div>
          <div class="atlas-sidebar-body" id="atlas-sidebar-body"></div>
        </aside>
        <div style="position:relative;width:100%;height:100%;min-height:540px">
          <div class="stage-overlay-controls">
            <button class="stage-chip" id="atlas-toggle-panel">Panel</button>
            <div class="atlas-search-wrap">
              <input id="atlas-search-input" class="atlas-search-input" type="search" placeholder="Search 3D structures…" autocomplete="off" />
              <div id="atlas-search-results" class="atlas-search-results hidden"></div>
            </div>
            <button class="stage-chip" id="atlas-reset-cam">Reset View</button>
          </div>
          <div id="atlas-loading" class="atlas-loading-pill">Loading 3D Z-Anatomy Atlas…</div>
          <div id="atlas-pins-layer" class="atlas-pins-layer"></div>
          <div id="atlas-hover-tip" class="atlas-hover-tip hidden"></div>
          <aside id="atlas-inspector" class="atlas-inspector hidden" aria-live="polite"></aside>
          <canvas id="full-3d-canvas" class="stage-canvas"></canvas>
        </div>
      </div>
    `;

    const ws = stage.querySelector('#atlas-workspace');
    const sbBody = stage.querySelector('#atlas-sidebar-body');
    const loadEl = stage.querySelector('#atlas-loading');
    const pinsEl = stage.querySelector('#atlas-pins-layer');
    const tipEl = stage.querySelector('#atlas-hover-tip');
    const inspEl = stage.querySelector('#atlas-inspector');
    let activeSidebarTab = 'systems';
    let activeSysId = 'respiratory';
    let guidedIdx = 0;

    function updateInspector(info) {
      if (!info) { inspEl.classList.add('hidden'); return; }
      inspEl.innerHTML = renderInspectorHtml(info, viewer);
      inspEl.classList.remove('hidden');
      inspEl.querySelector('#insp-clear')?.addEventListener('click', () => {
        viewer.clearSelection();
        inspEl.classList.add('hidden');
      });
      inspEl.querySelector('#insp-isolate')?.addEventListener('click', () => {
        viewer.setIsolateMode(!viewer.isolateMode);
        updateInspector(info);
      });
      inspEl.querySelector('#insp-hide')?.addEventListener('click', () => {
        viewer.hideSelected();
        inspEl.classList.add('hidden');
      });
      inspEl.querySelector('#insp-undo')?.addEventListener('click', () => viewer.undoHide());
      inspEl.querySelector('#insp-reveal')?.addEventListener('click', () => viewer.revealAll());
    }

    const viewer = await ensureViewer(stage.querySelector('#full-3d-canvas'), {
      onHover(info, x, y) {
        if (!info || !(info.en || info.label)) { tipEl.classList.add('hidden'); return; }
        tipEl.textContent = `${info.side ? `${info.side} ` : ''}${info.en || info.label}`;
        tipEl.style.left = `${Math.min(x + 14, window.innerWidth - 220)}px`;
        tipEl.style.top = `${Math.max(y - 34, 60)}px`;
        tipEl.classList.remove('hidden');
      },
      onSelect(info) {
        updateInspector(info);
      },
      onPinsUpdate(proj) {
        renderPinsOverlay(pinsEl, proj);
      }
    });
    if (loadEl) loadEl.remove();

    function renderSidebar() {
      if (activeSidebarTab === 'systems') {
        const sys = SYSTEMS.find(s => s.id === activeSysId) || SYSTEMS[1];
        const steps = GUIDED_STEPS[sys.id] || [];
        const step = steps[guidedIdx] || null;
        sbBody.innerHTML = `
          <div>
            <div class="mono" style="font-size:.68rem;color:var(--ink-muted);text-transform:uppercase;margin-bottom:6px">System Focus</div>
            <div style="display:flex;flex-wrap:wrap;gap:5px">
              ${SYSTEMS.map(s => `<button class="ch-pill ${s.id === sys.id ? 'is-active' : ''}" data-asys="${s.id}" style="padding:4px 9px;font-size:.75rem">${s.code} ${s.title.replace(' System', '')}</button>`).join('')}
            </div>
          </div>
          ${(sys.subFocus || []).length ? `
            <div>
              <div class="mono" style="font-size:.68rem;color:var(--ink-muted);text-transform:uppercase;margin-bottom:6px">Quick Camera</div>
              <div style="display:flex;flex-wrap:wrap;gap:5px">
                ${sys.subFocus.map((sf, i) => `<button class="btn btn-sm btn-secondary" data-subf="${i}" style="font-size:.74rem">${sf.label}</button>`).join('')}
              </div>
            </div>
          ` : ''}
          ${steps.length ? `
            <div class="lab-card" style="padding:12px">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
                <span class="mono" style="font-size:.7rem;color:var(--accent);font-weight:600">GUIDED STEP ${guidedIdx + 1}/${steps.length}</span>
                <div style="display:flex;gap:4px">
                  <button class="btn btn-sm btn-secondary" id="gstep-prev" ${guidedIdx === 0 ? 'disabled' : ''}>←</button>
                  <button class="btn btn-sm btn-primary" id="gstep-next">${guidedIdx + 1 < steps.length ? 'Next →' : 'Restart'}</button>
                </div>
              </div>
              <div style="font-weight:700;font-size:.88rem;margin-bottom:4px">${step.title}</div>
              <p style="margin:0 0 6px;font-size:.8rem;color:var(--ink-secondary);line-height:1.45">${step.concept}</p>
              ${step.bullets?.length ? `<ul class="note-bullets" style="font-size:.78rem;padding-left:16px">${step.bullets.map(b => `<li>${b}</li>`).join('')}</ul>` : ''}
              ${step.clinicalPearl ? `<div class="clinical-box" style="font-size:.76rem;margin-top:8px">${step.clinicalPearl}</div>` : ''}
              <button class="btn btn-sm btn-secondary" id="gstep-clear" style="margin-top:8px;width:100%">Exit Guided Dissection</button>
            </div>
          ` : ''}
        `;
        sbBody.querySelectorAll('[data-asys]').forEach(b => b.addEventListener('click', () => {
          activeSysId = b.dataset.asys;
          guidedIdx = 0;
          const nextSys = SYSTEMS.find(s => s.id === activeSysId);
          viewer.clearGuidedDissection();
          if (nextSys) {
            viewer.setLayers(nextSys.layers, nextSys.ghostLayers || [], nextSys.supplemental || []);
            if (nextSys.focusMeshes?.length) viewer.focusByKeys(nextSys.focusMeshes, nextSys.cameraOffset, false);
          }
          renderSidebar();
        }));
        sbBody.querySelectorAll('[data-subf]').forEach(b => b.addEventListener('click', () => {
          const sf = sys.subFocus[parseInt(b.dataset.subf, 10)];
          if (!sf) return;
          if (sf.enableFemalePelvis) viewer.setFemalePelvisMode(true);
          viewer.focusByKeys(sf.meshes, sf.offset, false);
        }));
        sbBody.querySelector('#gstep-prev')?.addEventListener('click', () => {
          guidedIdx = Math.max(0, guidedIdx - 1);
          viewer.focusGuidedStep(steps[guidedIdx]);
          renderSidebar();
        });
        sbBody.querySelector('#gstep-next')?.addEventListener('click', () => {
          guidedIdx = guidedIdx + 1 < steps.length ? guidedIdx + 1 : 0;
          viewer.focusGuidedStep(steps[guidedIdx]);
          renderSidebar();
        });
        sbBody.querySelector('#gstep-clear')?.addEventListener('click', () => {
          viewer.clearGuidedDissection();
          viewer.resetView();
        });
      } else if (activeSidebarTab === 'layers') {
        sbBody.innerHTML = `
          <div>
            <div class="mono" style="font-size:.68rem;color:var(--ink-muted);text-transform:uppercase;margin-bottom:6px">Anatomical Layers</div>
            <div style="display:flex;flex-wrap:wrap;gap:5px">
              ${LAYER_DEFS.map(l => `<button class="ch-pill ${viewer.activeLayers.has(l.id) ? 'is-active' : ''}" data-alayer="${l.id}" style="padding:4px 9px;font-size:.76rem">${l.label}</button>`).join('')}
            </div>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:6px">
            <button class="btn btn-sm ${viewer.lectureOnlyMode ? 'btn-primary' : 'btn-secondary'}" id="layer-lec-only">Lecture-Only</button>
            <button class="btn btn-sm ${viewer.femalePelvisMode ? 'btn-primary' : 'btn-secondary'}" id="layer-fem-pelvis">Female Pelvis</button>
            <button class="btn btn-sm ${viewer.pinsEnabled ? 'btn-primary' : 'btn-secondary'}" id="layer-pins">3D Labels</button>
          </div>
          <div class="atlas-slab-card">
            <div class="mono" style="font-size:.68rem;color:var(--ink-muted);text-transform:uppercase;margin-bottom:6px">Cross-Sectional Slicer &amp; CT Slab</div>
            <div style="display:flex;gap:6px;margin-bottom:8px">
              <select id="atlas-clip-axis" class="lab-select" style="flex:1">
                <option value="none" ${viewer.clipState.axis === 'none' ? 'selected' : ''}>Slicer: Off</option>
                <option value="x" ${viewer.clipState.axis === 'x' ? 'selected' : ''}>Sagittal (X)</option>
                <option value="z" ${viewer.clipState.axis === 'z' ? 'selected' : ''}>Coronal (Z)</option>
                <option value="y" ${viewer.clipState.axis === 'y' ? 'selected' : ''}>Transverse (Y)</option>
              </select>
              <button class="btn btn-sm btn-secondary" id="atlas-clip-flip">Flip</button>
            </div>
            <input id="atlas-clip-range" type="range" min="-0.85" max="0.85" step="0.02" value="${viewer.clipState.pos || 0}" style="width:100%;accent-color:var(--accent)" />
            <div style="display:flex;flex-wrap:wrap;gap:4px;margin-top:8px">
              ${VERTEBRAL_JUMPS.map(v => `<button class="btn btn-sm btn-secondary" data-vjump="${v.key}" style="font-size:.7rem;padding:3px 7px">${v.label}</button>`).join('')}
            </div>
            <div style="margin-top:10px">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">
                <span class="mono" style="font-size:.68rem;color:var(--ink-muted)">CT Slab View</span>
                <button class="btn btn-sm ${viewer.slabCtMode ? 'btn-primary' : 'btn-secondary'}" id="atlas-slab-ct" style="font-size:.7rem;padding:2px 7px">CT Mode</button>
              </div>
              <canvas id="atlas-slab-canvas" width="276" height="170" style="width:100%;height:170px;border-radius:8px;background:var(--stage-bg);border:1px solid var(--border-rule);display:block"></canvas>
            </div>
          </div>
        `;
        const slabCanvas = sbBody.querySelector('#atlas-slab-canvas');
        if (slabCanvas && viewer.setSlabCanvas) {
          viewer.setSlabCanvas(slabCanvas);
          viewer.setSlabEnabled(viewer.clipState.axis !== 'none');
        }
        sbBody.querySelectorAll('[data-alayer]').forEach(btn => btn.addEventListener('click', () => {
          btn.classList.toggle('is-active');
          const activeIds = [...sbBody.querySelectorAll('[data-alayer].is-active')].map(b => b.dataset.alayer);
          viewer.setLayers(activeIds);
        }));
        sbBody.querySelector('#layer-lec-only')?.addEventListener('click', () => {
          viewer.setLectureOnlyMode(!viewer.lectureOnlyMode);
          renderSidebar();
        });
        sbBody.querySelector('#layer-fem-pelvis')?.addEventListener('click', () => {
          viewer.setFemalePelvisMode(!viewer.femalePelvisMode);
          renderSidebar();
        });
        sbBody.querySelector('#layer-pins')?.addEventListener('click', () => {
          viewer.pinsEnabled = !viewer.pinsEnabled;
          viewer._needsRender = true;
          renderSidebar();
        });
        const axisSel = sbBody.querySelector('#atlas-clip-axis');
        const rangeEl = sbBody.querySelector('#atlas-clip-range');
        axisSel?.addEventListener('change', () => {
          const ax = axisSel.value;
          viewer.setClipping(ax, parseFloat(rangeEl.value), viewer.clipState.flip, true);
          viewer.setSlabEnabled?.(ax !== 'none');
        });
        rangeEl?.addEventListener('input', () => {
          if (axisSel.value === 'none') axisSel.value = 'y';
          viewer.setClipping(axisSel.value, parseFloat(rangeEl.value), viewer.clipState.flip, false);
          viewer.setSlabEnabled?.(true);
        });
        sbBody.querySelector('#atlas-clip-flip')?.addEventListener('click', () => {
          viewer.setClipping(axisSel.value, parseFloat(rangeEl.value), !viewer.clipState.flip, false);
        });
        sbBody.querySelectorAll('[data-vjump]').forEach(b => b.addEventListener('click', () => {
          const y = viewer.jumpToVertebralLevel(b.dataset.vjump);
          axisSel.value = 'y';
          rangeEl.value = String(y);
          viewer.setSlabEnabled?.(true);
        }));
        sbBody.querySelector('#atlas-slab-ct')?.addEventListener('click', () => {
          viewer.setSlabCtMode?.(!viewer.slabCtMode);
          renderSidebar();
        });
      } else {
        sbBody.innerHTML = `<div id="atlas-diag-host"></div>`;
        renderDiagram(activeSysId, sbBody.querySelector('#atlas-diag-host'), (lecId, planeId) => {
          if (planeId) {
            viewer.activePlaneId = planeId;
            viewer.setLayers(['skeleton'], ['skeleton'], ['planes']);
            viewer.flyTo(new THREE.Vector3(0.45, 0.12, 2.2), new THREE.Vector3(0, 0, 0));
            return;
          }
          const lec = LECTURE_STRUCTURES.find(s => s.id === lecId);
          if (lec?.meshKeys?.length) {
            viewer.spotlightKeys(lec.meshKeys);
            updateInspector({ en: lec.name, la: lec.latin, sys: lec.subregion, lecture: lec });
          }
        });
      }
    }

    stage.querySelectorAll('[data-atab]').forEach(b => b.addEventListener('click', () => {
      activeSidebarTab = b.dataset.atab;
      stage.querySelectorAll('[data-atab]').forEach(x => x.classList.toggle('is-active', x === b));
      renderSidebar();
    }));

    stage.querySelector('#atlas-toggle-panel')?.addEventListener('click', () => {
      ws.classList.toggle('is-collapsed');
      setTimeout(() => viewer.resize(), 180);
    });

    stage.querySelector('#atlas-reset-cam')?.addEventListener('click', () => {
      viewer.clearGuidedDissection();
      viewer.clearSelection();
      inspEl.classList.add('hidden');
      viewer.resetView();
    });

    const searchInp = stage.querySelector('#atlas-search-input');
    const searchRes = stage.querySelector('#atlas-search-results');
    searchInp?.addEventListener('input', () => {
      const q = searchInp.value.trim().toLowerCase();
      if (!q) { searchRes.classList.add('hidden'); return; }
      const matches = [];
      for (const s of LECTURE_STRUCTURES) {
        if (s.name.toLowerCase().includes(q) || (s.aliases || []).some(a => a.includes(q))) {
          matches.push({ label: s.name, sub: s.subregion, keys: s.meshKeys, lecture: s });
        }
      }
      for (const [k, entry] of Object.entries(activeLookup.catalog || {})) {
        if (matches.length >= 16) break;
        if ((entry.en || k).toLowerCase().includes(q)) {
          matches.push({ label: entry.en || k, la: entry.la || '', sub: entry.sys || '', keys: [k], lecture: activeLookup.lectureByMeshKey.get(k) });
        }
      }
      if (!matches.length) {
        searchRes.innerHTML = `<div style="padding:8px;font-size:.76rem;color:var(--ink-muted)">No structures found.</div>`;
      } else {
        searchRes.innerHTML = matches.slice(0, 14).map((m, i) => `
          <button class="atlas-search-item" data-sidx="${i}">
            <div style="font-weight:600">${m.label}</div>
            <div style="font-size:.7rem;color:var(--ink-muted)">${m.sub}</div>
          </button>
        `).join('');
        searchRes.querySelectorAll('[data-sidx]').forEach(btn => btn.addEventListener('click', () => {
          const item = matches[parseInt(btn.dataset.sidx, 10)];
          if (!item) return;
          viewer.spotlightKeys(item.keys);
          updateInspector({ en: item.label, la: item.lecture?.latin || item.la || '', sys: item.sub, lecture: item.lecture });
          searchRes.classList.add('hidden');
        }));
      }
      searchRes.classList.remove('hidden');
    });

    renderSidebar();
  }

  container.querySelectorAll('[data-tmode]').forEach(b => {
    b.addEventListener('click', () => openMode(b.dataset.tmode));
  });

  await openMode(initialTool);
}
