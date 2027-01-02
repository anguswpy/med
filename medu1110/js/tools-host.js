// Complete Anatomy–Inspired 3D Atlas, Guided Dissections, 3D-Synced Organ Simulators & Split 3D Host
import * as THREE from 'three';
import { AnatomyLookup } from '../engine/anatomy-lookup.js';
import { AnatomyViewer, LAYER_DEFS } from '../engine/viewer3d.js';
import { mountSim, simMenuHtml, simId } from './sims.js';
import { RecallQuiz } from '../engine/quiz.js';
import { AtlasSearch, mountAtlasSearch } from './atlas-search.js';
import { mountRoute, routeMenuHtml } from './journeys.js';
import { ROUTES } from '../data/routes.js';
import { mountTour, tourMenuHtml, savedStop } from './tour.js';
import { SYSTEMS, LECTURE_STRUCTURES } from '../data/medu1110-curriculum.js';
import { getSettings } from '../../shared/js/settings.js';

const SEX_ICONS = {
  male: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10" cy="14" r="5.5"/><path d="M19 5l-5.2 5.2M15 5h4v4"/></svg>`,
  female: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="9" r="5.5"/><path d="M12 14.5V21M9 18h6"/></svg>`
};

const HUD_ICONS = {
  pin: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/></svg>`,
  lecture: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/></svg>`,
  slicer: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/></svg>`,
  reset: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>`
};

const CA_ICONS = {
  joints: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3v4a5 4 0 0 0 10 0V3M7 21v-3a5 4 0 0 1 10 0v3M5 8v9M19 8v9"/></svg>`,
  skeleton: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="4" rx="1.5"/><rect x="8" y="10" width="8" height="4" rx="1.5"/><rect x="9" y="17" width="6" height="4" rx="1.5"/><path d="M12 7v3M12 14v3"/></svg>`,
  muscular: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 17c3.5-6 12.5-6 16 0"/><path d="M4 12c3.5-5 12.5-5 16 0"/><path d="M6 7c3-3 9-3 12 0"/></svg>`,
  cardiovascular: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-4.5-9-9.2C1.6 8.3 3.8 5 7.3 5c2 0 3.7 1 4.7 2.5C13 6 14.7 5 16.7 5c3.5 0 5.7 3.3 4.3 6.8C19 16.5 12 21 12 21z"/></svg>`,
  visceral: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v7"/><path d="M12 10c-2 0-5 2-6 5.5S7 21 9.5 20.5 11.5 17 12 14"/><path d="M12 10c2 0 5 2 6 5.5S17 21 14.5 20.5 12.5 17 12 14"/></svg>`,
  nervous: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M12 9V3M12 21v-6M9.5 10.5 4.5 7M19.5 17l-5-3.5M9.5 13.5 4.5 17M19.5 7l-5 3.5"/></svg>`,
  lymphatic: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="5" r="2"/><circle cx="6.5" cy="13" r="2"/><circle cx="17.5" cy="13" r="2"/><circle cx="12" cy="19.5" r="2"/><path d="M12 7v10.5M10.5 10.5 8 11.8M13.5 10.5l2.5 1.3"/></svg>`
};

const CA_LAYERS = [
  {
    id: 'skeleton',
    label: 'Skeleton',
    color: '#E8E0D2',
    groups: [
      {
        label: 'Axial',
        subs: [
          { id: 'skel_skull', label: 'Skull' },
          { id: 'skel_spine', label: 'Spine & Pelvis' },
          { id: 'skel_thorax', label: 'Thoracic Cage' },
          { id: 'skel_cartilage', label: 'Cartilage & Discs' }
        ]
      },
      {
        label: 'Appendicular',
        subs: [
          { id: 'skel_upper', label: 'Upper Limb' },
          { id: 'skel_lower', label: 'Lower Limb' }
        ]
      }
    ]
  },
  {
    id: 'joints',
    label: 'Ligaments',
    color: '#E0B864',
    groups: [
      { label: 'Ligaments', subs: [{ id: 'joint_trunk', label: 'Spine, Neck & Pelvis' }, { id: 'joint_upper', label: 'Upper Limb' }, { id: 'joint_lower', label: 'Lower Limb' }] },
      { label: 'Coverings', subs: [{ id: 'joint_capsule', label: 'Joint capsules', optional: true }] }
    ]
  },
  {
    id: 'muscular',
    label: 'Muscular',
    color: '#C25248',
    groups: [
      {
        label: 'Trunk & Neck',
        subs: [
          { id: 'musc_head_neck', label: 'Head & Neck' },
          { id: 'musc_superficial', label: 'Superficial' },
          { id: 'musc_deep_trunk', label: 'Deep & Diaphragm' }
        ]
      },
      {
        label: 'Limbs',
        subs: [
          { id: 'musc_upper_limb', label: 'Upper Limb' },
          { id: 'musc_lower_limb', label: 'Lower Limb' }
        ]
      },
      { label: 'Coverings', subs: [{ id: 'musc_fascia', label: 'Fascia (hides the muscles)', optional: true }] }
    ]
  },
  {
    id: 'cardiovascular',
    label: 'Cardiovascular',
    color: '#E11D48',
    groups: [
      { label: 'Heart', subs: [{ id: 'heart', label: 'Heart & Valves' }] },
      {
        label: 'Arterial',
        subs: [
          { id: 'arteries_major', label: 'Major Arteries' },
          { id: 'arteries_periph', label: 'Peripheral Arteries' }
        ]
      },
      {
        label: 'Venous',
        subs: [
          { id: 'veins_major', label: 'Major Veins' },
          { id: 'veins_periph', label: 'Peripheral Veins' }
        ]
      }
    ]
  },
  {
    id: 'visceral',
    label: 'Visceral',
    color: '#D98A8C',
    groups: [
      {
        label: 'Thorax & GI',
        subs: [
          { id: 'respiratory', label: 'Respiratory' },
          { id: 'digestive', label: 'Digestive' }
        ]
      },
      {
        label: 'Urogenital',
        subs: [
          { id: 'uro_urinary', label: 'Urinary' },
          { id: 'uro_repro', label: 'Reproductive' }
        ]
      }
    ]
  },
  {
    id: 'nervous',
    label: 'Nervous',
    color: '#F59E0B',
    groups: [
      {
        label: 'CNS',
        subs: [
          { id: 'nerv_brain', label: 'Brain & Brainstem' },
          { id: 'nerv_cord', label: 'Spinal Cord' }
        ]
      },
      {
        label: 'PNS',
        subs: [
          { id: 'nerv_cranial', label: 'Cranial Nerves' },
          { id: 'nerv_spinal', label: 'Spinal Nerves & Plexuses' }
        ]
      }
    ]
  },
  {
    id: 'lymphatic',
    label: 'Lymphatics',
    color: '#10B981',
    isSupplemental: true,
    groups: []
  }
];

const VERTEBRAL_JUMPS = [
  { label: 'T4 Carina', key: 'vertebra t4' },
  { label: 'T8 IVC', key: 'vertebra t8' },
  { label: 'T10 Oesoph', key: 'vertebra t10' },
  { label: 'T12 Aorta', key: 'vertebra t12' },
  { label: 'L1 Conus', key: 'vertebra l1' },
  { label: 'L4 Bifurc', key: 'vertebra l4' }
];

let activeViewer = null;
let activeLookup = null;
let resizeObs = null;
let activeQuiz = null;
let mountSeq = 0;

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

let activeTourStop = null;
export function cleanupTools() {
  activeTourStop?.();
  activeTourStop = null;
  if (activeQuiz && typeof activeQuiz.destroy === 'function') {
    activeQuiz.destroy();
  }
  activeQuiz = null;
  kidneyStop?.();
  kidneyStop = null;
  if (resizeObs) {
    resizeObs.disconnect();
    resizeObs = null;
  }
  if (activeViewer && typeof activeViewer.dispose === 'function') {
    try { activeViewer.dispose(); } catch { /* ignore */ }
  }
  activeViewer = null;
}

// What each system view should leave out, so the organs being studied are not covered
const SYSTEM_VIEWS = {
  respiratory: { subs: ['respiratory'], only: { muscular: ['diaphragm'] } },
  digestive: { subs: ['digestive'], hide: ['*omentum*'] },
  urogenital: { subs: ['uro_urinary', 'uro_repro'], hide: ['*omentum*'] }
};

export function getActiveViewer() {
  return activeViewer;
}

function applySystemPreset(viewer, systemId) {
  const sys = SYSTEMS.find(s => s.id === systemId);
  if (sys) {
    viewer.clearGuidedDissection();
    viewer.setLayers(sys.layers, sys.ghostLayers || [], sys.supplemental || []);
    if (sys.focusMeshes?.length) {
      viewer.focusByKeys(sys.focusMeshes, sys.cameraOffset || [0.18, 0.08, 0.85], false);
    } else {
      viewer.flyTo(new THREE.Vector3(...(sys.cameraOffset || [0, 0.08, 2.35])), new THREE.Vector3(0, 0, 0));
    }
    const view = SYSTEM_VIEWS[systemId];
    if (view) viewer.refineView(view);
    return;
  }
  viewer.resetView();
}

async function ensureViewer(canvas, callbacks = {}, onProgress = null, expectedSeq = null) {
  if (!activeLookup) activeLookup = new AnatomyLookup();
  await activeLookup.init();
  if (expectedSeq !== null && expectedSeq !== mountSeq) return null;
  if (activeViewer) cleanupTools();
  if (!canvas || !canvas.isConnected) return null;
  activeViewer = new AnatomyViewer(canvas, activeLookup, callbacks);
  activeViewer.setStageTheme(getSettings().theme === 'light' ? 'studio' : 'dark');
  const allLecKeys = LECTURE_STRUCTURES.flatMap(s => s.meshKeys || []);
  activeViewer.setLectureKeys(allLecKeys);
  await activeViewer.loadAll(onProgress);
  if ((expectedSeq !== null && expectedSeq !== mountSeq) || !activeViewer) return null;
  activeViewer.resize();
  activeViewer.applyVisibilityAndStyles();
  activeViewer.resetView();
  resizeObs = new ResizeObserver(() => {
    requestAnimationFrame(() => {
      if (activeViewer) activeViewer.resize();
    });
  });
  if (canvas.parentElement) resizeObs.observe(canvas.parentElement);
  return activeViewer;
}

// Names stand beside the model, never on it: a thin line joins each name to its part.
const pinSides = new WeakMap();
function renderPinsOverlay(pinsEl, projected) {
  if (!pinsEl) return;
  const W = pinsEl.clientWidth || 800, H = pinsEl.clientHeight || 500, GAP = 27;
  const list = (projected || []).filter(p => p.visible).map(p => ({ ...p, w: Math.min(W * 0.46, p.label.length * 7.4 + 30) }));
  if (!list.length) { pinsEl.innerHTML = ''; return; }
  const held = pinSides.get(pinsEl) || new Map();
  pinSides.set(pinsEl, held);
  const xs = list.map(p => p.x).sort((a, b) => a - b), mid = list.length > 1 ? (xs[0] + xs.at(-1)) / 2 : W / 2;
  const cols = { l: [], r: [] };
  for (const p of list) {
    // A name keeps its side while its part is near the middle, so it does not jump as the model turns
    const was = held.get(p.id), side = Math.abs(p.x - mid) < 22 && was ? was : p.x < mid || (p.x === mid && cols.l.length <= cols.r.length) ? 'l' : 'r';
    held.set(p.id, side);
    cols[side].push(p);
  }
  // Keep both columns about equally long
  const [big, small] = cols.l.length > cols.r.length ? ['l', 'r'] : ['r', 'l'];
  while (cols[big].length - cols[small].length > 2) {
    cols[big].sort((a, b) => Math.abs(a.x - mid) - Math.abs(b.x - mid));
    const p = cols[big].shift(); held.set(p.id, small); cols[small].push(p);
  }
  const out = Math.min(72, W * 0.1), lines = [], names = [];
  for (const side of ['l', 'r']) {
    const c = cols[side].sort((a, b) => a.y - b.y);
    if (!c.length) continue;
    const edge = side === 'l' ? Math.min(...list.map(p => p.x)) - out : Math.max(...list.map(p => p.x)) + out;
    let y = 16;
    for (const p of c) { p.ly = Math.max(y, p.y); y = p.ly + GAP; }
    for (let i = c.length - 1, low = H - 16; i >= 0; i--) { c[i].ly = Math.min(c[i].ly, low); low = c[i].ly - GAP; }
    for (const p of c) {
      const inner = side === 'l' ? Math.min(W - 8, Math.max(p.w + 6, edge)) : Math.max(8, Math.min(W - p.w - 6, edge));
      names.push(`<div class="atlas-pin is-${side}" style="left:${inner.toFixed(1)}px;top:${p.ly.toFixed(1)}px;max-width:${p.w.toFixed(0)}px">${p.label}</div>`);
      lines.push(`<path d="M${p.x.toFixed(1)} ${p.y.toFixed(1)}L${inner.toFixed(1)} ${p.ly.toFixed(1)}"/><circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="2.6"/>`);
    }
  }
  pinsEl.innerHTML = `<svg aria-hidden="true">${lines.join('')}</svg>${names.join('')}`;
}

// The card for the part in hand: what it is, its pieces, and how the rest of the body should look around it
function renderInspectorHtml(info, viewer, parts = []) {
  const title = info.en || info.label || info.key || 'Anatomical structure';
  const lec = info.lecture;
  const unit = lec && SYSTEMS.find(s => s.id === lec.systemId);
  const around = viewer.around;
  return `
    <div class="insp-head">
      <div>
        <p class="insp-sys">${info.sys || ''}</p>
        <h2>${info.side ? `${info.side} ` : ''}${title}</h2>
        ${info.la || info.zh ? `<p class="insp-la">${[info.la, info.zh].filter(Boolean).join(' · ')}</p>` : ''}
      </div>
      <button type="button" class="insp-x" id="insp-clear" aria-label="Close and show the body as before">×</button>
    </div>
    <div class="insp-more">
      ${lec && lec.name !== title ? `<p class="insp-of">From your lectures: <strong>${lec.name}</strong></p>` : ''}
      ${lec?.summary ? `<p>${lec.summary}</p>` : ''}
      ${lec?.spatialRelations ? `<p><strong>Where it lies:</strong> ${lec.spatialRelations}</p>` : ''}
      ${lec?.clinicalPearl ? `<p class="insp-clin"><strong>Clinical:</strong> ${lec.clinicalPearl}</p>` : ''}
      ${parts.length > 1 ? `<p class="insp-label">Parts, tap one to see it alone</p><div class="insp-parts">${inOrder(parts).map(p => `<button type="button" data-part="${p.key}">${p.en}</button>`).join('')}</div>` : ''}
      ${unit ? `<a class="insp-go" href="#unit/${unit.code}">Read ${unit.title.replace(' System', '')} in the lecture</a>` : ''}
    </div>
    <div class="insp-foot">
      <div class="insp-seg" role="group" aria-label="Rest of the body">
        ${[['solid', 'Solid'], ['ghost', 'See-through'], ['hide', 'Hidden']].map(([k, l]) => `<button type="button" data-around="${k}" aria-pressed="${around === k}">${l}</button>`).join('')}
      </div>
      <button type="button" class="insp-hide" id="insp-hide">Hide part</button>
    </div>
  `;
}

export async function mountSplitTool(container, tool) {
  cleanupTools();
  if (tool.type === 'simulator') return tool.simId === 'kidney' ? openKidney(container) : mountSimPlayer(container, { id: simId(tool.simId) });

  // Full Complete Anatomy-powered Split 3D Specimen Drawer
  await mountAnatomyStage(container, { initialSystemId: tool.systemId || 'all', compact: true });
}

// One 3D view inside a lecture section. Returns a function that moves it to another step.
export async function mountStepViewer(stage, step) {
  cleanupTools();
  const seq = ++mountSeq;
  stage.innerHTML = `<canvas class="sec3d-canvas" aria-label="3D model. Drag to turn it, pinch or scroll to zoom."></canvas><div class="atlas-pins-layer"></div>${createLoaderHtml('sec3d-loader', 'Opening the 3D model')}`;
  const loader = stage.querySelector('#sec3d-loader');
  const pins = stage.querySelector('.atlas-pins-layer');
  const viewer = await ensureViewer(stage.querySelector('canvas'), { onPinsUpdate: p => renderPinsOverlay(pins, p) }, bindLoaderProgress(loader), seq);
  if (!viewer) return null;
  finishLoader(loader);
  // Steps with a beat play the opened heart; all others are still views
  let undo = null;
  const show = async (next) => {
    undo?.(); undo = null;
    if (!next.beat) return viewer.focusGuidedStep(next);
    const { playHeart } = await import('./heart-steps.js');
    undo = playHeart(viewer, next, stage);
  };
  await show(step);
  return show;
}

// The guided tour player with its own 3D model
export function mountTourPlayer(stage, opts) {
  cleanupTools();
  const seq = ++mountSeq;
  return mountTour(stage, {
    ...opts,
    async openViewer(canvas, pins, box) {
      box.innerHTML = createLoaderHtml('tour-loader', 'Opening the 3D model');
      const viewer = await ensureViewer(canvas, { onPinsUpdate: p => renderPinsOverlay(pins, p) }, bindLoaderProgress(box.firstElementChild), seq);
      return viewer;
    }
  }).then(t => { if (t && seq === mountSeq) activeTourStop = t.stop; else t?.stop(); return t; });
}

// One simulator with its own 3D model
export function mountSimPlayer(stage, opts) {
  cleanupTools();
  const seq = ++mountSeq;
  return mountSim(stage, {
    ...opts,
    async openViewer(canvas, pins, box) {
      box.innerHTML = createLoaderHtml('sim-loader', 'Opening the 3D model');
      return ensureViewer(canvas, { onPinsUpdate: p => renderPinsOverlay(pins, p) }, bindLoaderProgress(box.firstElementChild), seq);
    }
  }).then(t => { if (t && seq === mountSeq) activeTourStop = t.stop; else t?.stop(); return t; });
}

// Ribs and discs read from top to bottom; other groups keep their order
const ORDINAL = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth', 'eleventh', 'twelfth'];
function inOrder(parts) {
  const rank = (p) => { const d = p.en.match(/\b([CTLS])(\d+)/); return d ? 'CTLS'.indexOf(d[1]) * 20 + +d[2] : ORDINAL.indexOf(p.en.toLowerCase().split(' ')[0]); };
  return parts.every(p => rank(p) >= 0) ? [...parts].sort((a, b) => rank(a) - rank(b)) : parts;
}

// One route to trace with its own 3D model
function mountRoutePlayer(stage, opts) {
  cleanupTools();
  const seq = ++mountSeq;
  return mountRoute(stage, {
    ...opts,
    async openViewer(canvas, pins, box) {
      box.innerHTML = createLoaderHtml('route-loader', 'Opening the 3D model');
      return ensureViewer(canvas, { onPinsUpdate: p => renderPinsOverlay(pins, p) }, bindLoaderProgress(box.firstElementChild), seq);
    }
  }).then(t => { if (t && seq === mountSeq) activeTourStop = t.stop; else t?.stop(); return t; });
}

// The nephron is too small for the 3D body, so this one is a flat drawing
let kidneyStop = null;
async function openKidney(host) {
  const k = await import('../engine/kidney-sim.js');
  kidneyStop = k.stopKidneySim;
  k.renderKidneySim(host, NOOP_VIEWER);
}

function createLoaderHtml(id, title) {
  return `
    <div id="${id}" class="atlas-loader" role="status" aria-live="polite">
      <div class="atlas-loader-head">
        <span class="atlas-loader-orb" aria-hidden="true"></span>
        <span class="atlas-loader-title">${title}</span>
      </div>
      <div class="atlas-loader-bar"><div class="atlas-loader-fill" data-lfill></div></div>
      <div class="atlas-loader-meta">
        <span data-lstep>Initializing…</span>
        <span data-lpct>0%</span>
      </div>
    </div>
  `;
}

function bindLoaderProgress(el) {
  const fill = el?.querySelector('[data-lfill]');
  const step = el?.querySelector('[data-lstep]');
  const pctEl = el?.querySelector('[data-lpct]');
  return (ratio, label) => {
    const pct = Math.max(5, Math.min(100, Math.round(ratio * 100)));
    if (fill) fill.style.width = `${pct}%`;
    if (step && label) step.textContent = `Loading ${label}…`;
    if (pctEl) pctEl.textContent = `${pct}%`;
  };
}

function finishLoader(el) {
  if (!el) return;
  const fill = el.querySelector('[data-lfill]');
  const step = el.querySelector('[data-lstep]');
  const pctEl = el.querySelector('[data-lpct]');
  if (fill) fill.style.width = '100%';
  if (step) step.textContent = 'Ready';
  if (pctEl) pctEl.textContent = '100%';
  el.classList.add('is-done');
  setTimeout(() => el.remove(), 250);
}

export async function mountFullToolsHub(container, initialTool = 'atlas') {
  cleanupTools();
  const isAtlasInit = initialTool === 'atlas' || initialTool.startsWith('atlas:');
  const initSysId = initialTool.startsWith('atlas:') ? initialTool.split(':')[1] : 'all';

  container.innerHTML = `
    <div class="tools-shell">
      <div class="tools-toolbar">
        <div class="tools-seg-track" role="tablist" aria-label="Anatomy Lab Mode">
          <div id="tools-tab-indicator" class="tab-indicator"></div>
          <button class="course-tab ${initialTool.startsWith('tour') ? 'is-active' : ''}" data-tmode="tour">Tours</button>
          <button class="course-tab ${initialTool.startsWith('route') ? 'is-active' : ''}" data-tmode="route">Routes</button>
          <button class="course-tab ${isAtlasInit ? 'is-active' : ''}" data-tmode="atlas">3D Body</button>
          <button class="course-tab ${initialTool.startsWith('sim') ? 'is-active' : ''}" data-tmode="sim">Simulators</button>
          <button class="course-tab ${initialTool === 'recall' ? 'is-active' : ''}" data-tmode="recall">Recall</button>
        </div>
        <div id="tools-toolbar-extra" class="tools-toolbar-extra"></div>
      </div>
      <div id="tools-stage" class="tools-stage"></div>
    </div>
  `;

  const stage = container.querySelector('#tools-stage');
  const toolbarExtra = container.querySelector('#tools-toolbar-extra');

  function moveToolsIndicator(btn) {
    const ind = container.querySelector('#tools-tab-indicator');
    if (!ind || !btn) return;
    ind.style.width = `${btn.offsetWidth}px`;
    ind.style.transform = `translateX(${btn.offsetLeft}px)`;
  }

  async function openMode(mode) {
    const mySeq = ++mountSeq;
    cleanupTools();
    if (toolbarExtra) toolbarExtra.innerHTML = '';
    const targetMode = mode.startsWith('sim') ? 'sim' : mode.startsWith('atlas') ? 'atlas' : mode.startsWith('tour') ? 'tour' : mode.startsWith('route') ? 'route' : mode;
    container.querySelectorAll('[data-tmode]').forEach(b => {
      const active = b.dataset.tmode === targetMode;
      b.classList.toggle('is-active', active);
      if (active) moveToolsIndicator(b);
    });

    if (mode.startsWith('tour')) {
      const [, sys, stop] = mode.split(':');
      const go = (id) => { location.hash = `#anatomy/${id ? `tour:${id}` : 'tour'}`; };
      if (!sys) {
        stage.innerHTML = tourMenuHtml();
        stage.querySelectorAll('[data-tour]').forEach(b => b.addEventListener('click', () => go(b.dataset.tour)));
        return;
      }
      await mountTourPlayer(stage, { system: sys, start: stop ? +stop - 1 : savedStop(sys), onExit: () => go(''), onNextSystem: go, onLecture: u => { location.hash = `#unit/${u}`; } });
      return;
    }

    if (mode.startsWith('route')) {
      const rid = mode.split(':')[1], go = (id) => { location.hash = `#anatomy/${id ? `route:${id}` : 'route'}`; };
      if (!ROUTES[rid]) {
        stage.innerHTML = routeMenuHtml();
        stage.querySelectorAll('[data-route]').forEach(b => b.addEventListener('click', () => go(b.dataset.route)));
        return;
      }
      await mountRoutePlayer(stage, { id: rid, onExit: () => go(''), onNext: go, onLecture: u => { location.hash = `#unit/${u}`; } });
      return;
    }

    if (mode.startsWith('sim')) {
      const raw = mode.split(':')[1];
      if (!raw || raw === 'hema') {
        stage.innerHTML = simMenuHtml();
        stage.querySelectorAll('[data-sim-open]').forEach(b => b.addEventListener('click', () => { location.hash = `#anatomy/sim:${b.dataset.simOpen}`; }));
        return;
      }
      if (raw === 'kidney') {
        stage.innerHTML = '<div class="sim-flat"></div>';
        return openKidney(stage.firstElementChild);
      }
      await mountSimPlayer(stage, { id: simId(raw), full: true, onExit: () => { location.hash = '#anatomy/sim'; }, onLecture: h => { location.hash = h; } });
      return;
    }

    if (mode === 'recall') {
      stage.innerHTML = `
        <div class="recall-workspace" style="display:flex;height:100%;min-height:520px;box-sizing:border-box">
          <div style="flex:1;position:relative;min-height:520px">
            ${createLoaderHtml('recall-loading', 'Preparing 3D Recall')}
            <div id="recall-pins-layer" class="atlas-pins-layer"></div>
            <canvas id="full-3d-canvas" class="stage-canvas"></canvas>
          </div>
          <div id="full-quiz-panel" style="width:350px;padding:18px;background:var(--bg-sheet);color:var(--ink-primary);border-left:1px solid var(--border-rule);overflow-y:auto"></div>
        </div>
      `;
      const recallPinsEl = stage.querySelector('#recall-pins-layer');
      const recallLoadEl = stage.querySelector('#recall-loading');
      const viewer = await ensureViewer(stage.querySelector('#full-3d-canvas'), {
        onSelect(info, mesh) {
          if (activeQuiz?.quizMode === 'speed') activeQuiz.handleSpeedClick(info, mesh);
        },
        onPinsUpdate(proj) {
          renderPinsOverlay(recallPinsEl, proj);
        }
      }, bindLoaderProgress(recallLoadEl), mySeq);
      if (!viewer || mySeq !== mountSeq) return;
      finishLoader(recallLoadEl);
      const qPanel = stage.querySelector('#full-quiz-panel');
      if (!qPanel || !qPanel.isConnected) return;
      activeQuiz = new RecallQuiz(viewer, qPanel);
      activeQuiz.startQuestion();
      return;
    }

    // Complete Anatomy-Inspired Full-Bleed 3D Atlas
    const activeSysId = mode.startsWith('atlas:') ? mode.split(':')[1] : 'all';
    await mountAnatomyStage(stage, { initialSystemId: activeSysId, compact: false, toolbarExtraEl: toolbarExtra, expectedSeq: mySeq });
  }

  container.querySelectorAll('[data-tmode]').forEach(b => {
    b.addEventListener('click', () => openMode(b.dataset.tmode));
  });

  requestAnimationFrame(() => moveToolsIndicator(container.querySelector('[data-tmode].is-active')));
  window.addEventListener('resize', () => moveToolsIndicator(container.querySelector('[data-tmode].is-active')));

  await openMode(initialTool);
}

async function mountAnatomyStage(stage, { initialSystemId = 'all', compact = false, toolbarExtraEl = null, expectedSeq = null } = {}) {
    let activeSysId = initialSystemId || 'all';
    let openLayerPop = null;
    let slicerOpen = false;

    const topControlsHtml = `
      <div class="ca-glass-group ca-search-group">
        <div class="atlas-search-wrap">
          <input id="atlas-search-input" class="atlas-search-input" type="search" placeholder="Find a part: kidney, biceps, CN X" aria-label="Find a part of the body" role="combobox" aria-expanded="false" aria-controls="atlas-search-results" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" />
          <div id="atlas-search-results" class="atlas-search-results hidden" role="listbox" aria-label="Parts found"></div>
        </div>
        <select id="ca-system-select" class="ca-select" aria-label="System Focus">
          <option value="all" ${activeSysId === 'all' ? 'selected' : ''}>All Systems</option>
          ${SYSTEMS.map(s => `<option value="${s.id}" ${activeSysId === s.id ? 'selected' : ''}>${s.code} · ${s.title.replace(' System', '')}</option>`).join('')}
        </select>
      </div>
      <div class="ca-glass-group ca-icon-group">
        <button class="stage-icon-btn" id="ca-sex-toggle" title="Switch specimen sex (Male / Female)" aria-label="Switch specimen sex">${SEX_ICONS.male}</button>
        <button class="stage-icon-btn hidden" id="ca-pins-btn" title="Toggle 3D Pins" aria-label="Toggle 3D Pins">${HUD_ICONS.pin}</button>
        <button class="stage-icon-btn" id="ca-leconly-btn" title="Lecture-Only high-yield structures" aria-label="Lecture-Only">${HUD_ICONS.lecture}</button>
        <button class="stage-icon-btn" id="ca-slicer-btn" title="Cross-Sectional Slicer" aria-label="Cross-Sectional Slicer">${HUD_ICONS.slicer}</button>
        <button class="stage-icon-btn" id="atlas-reset-cam" title="Reset View" aria-label="Reset View">${HUD_ICONS.reset}</button>
      </div>
    `;

    if (toolbarExtraEl && !compact) {
      toolbarExtraEl.innerHTML = topControlsHtml;
    }
    const hudScope = (toolbarExtraEl && !compact) ? toolbarExtraEl : stage;

    stage.innerHTML = `
      <div class="ca-stage ${compact ? 'is-compact' : ''}" style="${compact ? 'min-height:480px;height:100%' : ''}">
        <div class="ca-top-hud">
          <div class="ca-hud-left" style="flex-direction:column;align-items:flex-start">
            ${(!toolbarExtraEl || compact) ? topControlsHtml.replace('<div class="ca-glass-group ca-icon-group">', '</div><div class="ca-hud-right"><div class="ca-glass-group ca-icon-group">') : ''}
            <div id="ca-subfocus-row" class="ca-subfocus-row"></div>
          ${(!toolbarExtraEl || compact) ? '</div>' : '</div>'}
        </div>

        <div id="ca-slicer-popover" class="ca-slicer-popover" role="dialog" aria-label="Cross-Sectional Slicer">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
            <span class="mono" style="font-size:.7rem;font-weight:600;text-transform:uppercase;color:var(--stage-muted)">Cross-Sectional Slicer</span>
            <button class="btn btn-sm btn-ghost" id="ca-slicer-close" style="padding:1px 6px">×</button>
          </div>
          <div style="display:flex;gap:6px">
            <select id="atlas-clip-axis" class="ca-select" style="flex:1">
              <option value="none">Slicer: Off</option>
              <option value="x">Sagittal (X)</option>
              <option value="z">Coronal (Z)</option>
              <option value="y">Transverse (Y)</option>
            </select>
            <button class="btn btn-sm btn-secondary hidden" id="atlas-clip-flip">Flip</button>
          </div>
          <div class="ctx-drawer" id="ca-slicer-body-drawer">
            <div class="ctx-inner" style="padding-top:8px">
              <input id="atlas-clip-range" type="range" min="-0.85" max="0.85" step="0.005" value="0" style="width:100%;accent-color:var(--accent)" />
              <div class="ctx-drawer" id="ca-transverse-drawer">
                <div class="ctx-inner" style="padding-top:8px">
                  <div style="display:flex;flex-wrap:wrap;gap:4px">
                    ${VERTEBRAL_JUMPS.map(v => `<button class="btn btn-sm btn-secondary" data-vjump="${v.key}" style="font-size:.7rem;padding:3px 7px">${v.label}</button>`).join('')}
                  </div>
                </div>
              </div>
              <div style="margin-top:10px">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">
                  <span class="mono" style="font-size:.68rem;color:var(--stage-muted)">Cross-Section Preview</span>
                  <button class="btn btn-sm btn-secondary hidden" id="atlas-slab-ct" style="font-size:.7rem;padding:2px 7px">CT Mode</button>
                </div>
                <div class="slab-preview-wrap" id="slab-preview-wrap">
                  <div id="atlas-slab-hint" class="slab-empty-hint">Drag slider to inspect slice</div>
                  <span class="ct-orient ct-a">A</span>
                  <span class="ct-orient ct-p">P</span>
                  <span class="ct-orient ct-r">R</span>
                  <span class="ct-orient ct-l">L</span>
                  <canvas id="slab-canvas" width="268" height="175" style="width:100%;height:175px;border-radius:8px;background:var(--stage-bg);border:1px solid var(--stage-border);display:block"></canvas>
                </div>
              </div>
            </div>
          </div>
        </div>

        ${createLoaderHtml('atlas-loading', compact ? 'Preparing 3D Specimen' : 'Preparing 3D Body')}
        <div id="atlas-pins-layer" class="atlas-pins-layer"></div>
        <div id="atlas-hover-tip" class="atlas-hover-tip hidden"></div>
        <aside id="atlas-inspector" class="atlas-inspector hidden" aria-live="polite"></aside>

        <div class="ca-dock-wrap">
          <div id="ca-hidden-bar" class="ca-hidden-bar hidden" role="status"></div>
          <div id="ca-liquid-dock" class="ca-liquid-dock"></div>
        </div>

        <canvas id="full-3d-canvas" class="stage-canvas"></canvas>
      </div>
    `;

    const loadEl = stage.querySelector('#atlas-loading');
    const pinsEl = stage.querySelector('#atlas-pins-layer');
    const tipEl = stage.querySelector('#atlas-hover-tip');
    const inspEl = stage.querySelector('#atlas-inspector');
    const subfocusRow = stage.querySelector('#ca-subfocus-row');
    const dockEl = stage.querySelector('#ca-liquid-dock');
    const slicerPop = stage.querySelector('#ca-slicer-popover');
    const slicerBtn = hudScope.querySelector('#ca-slicer-btn');

    const hiddenBar = stage.querySelector('#ca-hidden-bar');
    let partKeys = [];

    function syncHidden() {
      const n = viewer.hiddenCount;
      hiddenBar.classList.toggle('hidden', !n);
      hiddenBar.innerHTML = n ? `<span>${n} hidden</span><button type="button" data-undo>Undo</button><button type="button" data-all>Show all</button>` : '';
    }
    hiddenBar.addEventListener('click', e => {
      if (e.target.closest('[data-undo]')) viewer.undoHide();
      else if (e.target.closest('[data-all]')) { viewer.revealAll(); renderDock(); }
      else return;
      syncHidden();
    });

    function closeInspector(goBack = false) {
      partKeys = [];
      viewer.closePart(goBack);
      inspEl.classList.add('hidden');
      renderDock();
    }

    function updateInspector(info, keys = []) {
      if (!info) return closeInspector();
      partKeys = keys;
      slicerOpen = false;
      slicerPop.classList.remove('is-open');
      slicerBtn.classList.remove('is-active');
      const parts = keys.length > 1 ? keys.slice(0, 40).map(k => ({ key: k, en: activeLookup.catalog[k]?.en || viewer.partName(k) })) : [];
      inspEl.innerHTML = renderInspectorHtml(info, viewer, parts);
      inspEl.classList.remove('hidden');
      inspEl.scrollTop = 0;
      inspEl.querySelector('#insp-clear').addEventListener('click', () => { if (searchInp) searchInp.value = ''; closeInspector(true); });
      inspEl.querySelectorAll('[data-around]').forEach(b => b.addEventListener('click', () => {
        viewer.setAround(b.dataset.around);
        inspEl.querySelectorAll('[data-around]').forEach(o => o.setAttribute('aria-pressed', o === b));
      }));
      inspEl.querySelector('#insp-hide').addEventListener('click', () => {
        viewer.hideSelected();
        closeInspector();
        syncHidden();
      });
      inspEl.querySelectorAll('[data-part]').forEach(b => b.addEventListener('click', () => {
        viewer.showPart([b.dataset.part]);
        inspEl.querySelectorAll('[data-part]').forEach(o => o.setAttribute('aria-pressed', o === b));
        inspEl.querySelectorAll('[data-around]').forEach(o => o.setAttribute('aria-pressed', o.dataset.around === 'ghost'));
      }));
    }

    const viewer = await ensureViewer(stage.querySelector('#full-3d-canvas'), {
      canProximity: () => false,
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
        if (!activeViewer?.pinsEnabled) {
          pinsEl.innerHTML = '';
          return;
        }
        renderPinsOverlay(pinsEl, (proj || []).slice(0, 4));
      }
    }, bindLoaderProgress(loadEl), expectedSeq);
    if (!viewer || (expectedSeq !== null && expectedSeq !== mountSeq)) return;
    finishLoader(loadEl);
    viewer.pinsEnabled = false;
    viewer.setSlabEnabled(true);

    function renderSubFocus() {
      const sys = SYSTEMS.find(s => s.id === activeSysId);
      if (!sys || !(sys.subFocus || []).length) {
        subfocusRow.innerHTML = '';
        return;
      }
      subfocusRow.innerHTML = sys.subFocus.map((sf, i) => `
        <button class="stage-chip" data-subf="${i}">${sf.label}</button>
      `).join('');
      subfocusRow.querySelectorAll('[data-subf]').forEach(b => b.addEventListener('click', () => {
        const sf = sys.subFocus[parseInt(b.dataset.subf, 10)];
        if (!sf) return;
        if (sf.enableFemalePelvis) {
          viewer.setFemalePelvisMode(true);
          syncSexBtn();
        }
        viewer.focusByKeys(sf.meshes, sf.offset, false);
      }));
    }

    // A layer switch ends see-through mode, so the card must say so
    function syncAround() {
      inspEl.querySelectorAll('[data-around]').forEach(o => o.setAttribute('aria-pressed', o.dataset.around === viewer.around));
    }

    let morphTimer = null;
    function morphDock(updateFn, shouldMorph = true) {
      if (!dockEl) return;
      if (morphTimer) { clearTimeout(morphTimer); morphTimer = null; }
      const before = shouldMorph ? dockEl.getBoundingClientRect() : null;
      dockEl.style.width = '';
      dockEl.style.height = '';
      dockEl.style.borderRadius = '';

      updateFn();

      if (!shouldMorph || !before || before.width === 0) return;
      const after = dockEl.getBoundingClientRect();
      if (Math.abs(before.width - after.width) < 4 && Math.abs(before.height - after.height) < 4) return;

      const prevTransition = dockEl.style.transition;
      dockEl.style.transition = 'none';
      dockEl.style.width = `${before.width}px`;
      dockEl.style.height = `${before.height}px`;
      dockEl.style.borderRadius = openLayerPop ? '16px' : '22px';
      void dockEl.offsetHeight;

      dockEl.style.transition = prevTransition;
      dockEl.style.width = `${after.width}px`;
      dockEl.style.height = `${after.height}px`;
      dockEl.style.borderRadius = openLayerPop ? '22px' : '16px';

      const clearInline = () => {
        dockEl.style.width = '';
        dockEl.style.height = '';
        dockEl.style.borderRadius = '';
      };
      morphTimer = setTimeout(clearInline, 360);
    }

    function renderDock({ animate = false } = {}) {
      morphDock(() => {
        if (openLayerPop) {
          const def = CA_LAYERS.find(l => l.id === openLayerPop);
          if (def && def.groups?.length) {
            dockEl.classList.add('is-expanded');
            viewer._dropView();
            const isGhost = viewer.ghostLayers.has(def.id);
            const allLayerSubs = def.groups.flatMap(g => g.subs).filter(s => !s.optional);
            const allLayerOn = allLayerSubs.every(s => viewer.activeSubLayers.has(s.id));
            const groupsHtml = def.groups.map((grp, gi) => {
              const main = grp.subs.some(s => !s.optional) ? grp.subs.filter(s => !s.optional) : grp.subs;
              const onCount = main.filter(s => viewer.activeSubLayers.has(s.id)).length;
              const stateCls = onCount === main.length ? 'is-on' : onCount === 0 ? 'is-off' : 'is-partial';
              const stateLabel = onCount === main.length ? 'On' : onCount === 0 ? 'Off' : 'Some';
              const chipsHtml = grp.subs.map(sub => {
                const isOn = viewer.activeSubLayers.has(sub.id);
                return `<button class="ch-pill ${isOn ? 'is-active' : ''}" data-subid="${sub.id}" style="padding:4px 10px;font-size:.74rem">${sub.label}</button>`;
              }).join('');
              return `
                <div class="ca-subgroup">
                  <button class="ca-subgroup-head ${stateCls}" data-gidx="${gi}" title="Toggle all ${grp.label}">
                    <span>${grp.label}</span>
                    <span class="mono" style="font-size:.66rem;opacity:.82">${stateLabel}</span>
                  </button>
                  <div class="ca-sublayer-grid">${chipsHtml}</div>
                </div>
              `;
            }).join('');

            dockEl.innerHTML = `
              <div class="ca-glass-inner">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px">
                  <div style="display:flex;align-items:center;gap:7px">
                    <span class="ca-layer-icon" style="--lc:${def.color}">${CA_ICONS[def.id] || ''}</span>
                    <strong style="font-size:.88rem">${def.label}</strong>
                  </div>
                  <div style="display:flex;gap:6px;align-items:center">
                    <button class="btn btn-sm ${allLayerOn ? 'btn-secondary' : 'btn-primary'}" id="subpop-all" style="font-size:.72rem;padding:3px 8px">${allLayerOn ? 'All Off' : 'All On'}</button>
                    <button class="btn btn-sm ${isGhost ? 'btn-primary' : 'btn-secondary'}" id="subpop-ghost" aria-pressed="${isGhost}" style="font-size:.72rem;padding:3px 8px">See-through</button>
                    <button class="btn btn-sm btn-ghost" id="subpop-close" style="padding:2px 7px" title="Back to dock">←</button>
                  </div>
                </div>
                <div style="display:flex;flex-direction:column;gap:8px">${groupsHtml}</div>
              </div>
            `;

            dockEl.querySelector('#subpop-close')?.addEventListener('click', () => {
              openLayerPop = null;
              renderDock({ animate: true });
            });
            dockEl.querySelector('#subpop-all')?.addEventListener('click', () => {
              const turnOn = !allLayerOn;
              allLayerSubs.forEach(s => viewer.toggleSubLayer(s.id, turnOn));
              renderDock({ animate: false });
            });
            dockEl.querySelector('#subpop-ghost').addEventListener('click', () => {
              viewer.setLayerSeeThrough(def.id, !isGhost);
              renderDock({ animate: false });
            });
            dockEl.querySelectorAll('[data-gidx]').forEach(btn => btn.addEventListener('click', () => {
              const grp = def.groups[parseInt(btn.dataset.gidx, 10)];
              if (!grp) return;
              const turnOn = !grp.subs.every(s => viewer.activeSubLayers.has(s.id));
              grp.subs.forEach(s => viewer.toggleSubLayer(s.id, turnOn));
              renderDock({ animate: false });
            }));
            dockEl.querySelectorAll('[data-subid]').forEach(btn => btn.addEventListener('click', () => {
              const sid = btn.dataset.subid;
              viewer.toggleSubLayer(sid, !viewer.activeSubLayers.has(sid));
              renderDock({ animate: false });
            }));
            return;
          }
          openLayerPop = null;
        }

        dockEl.classList.remove('is-expanded');
        const layerPills = CA_LAYERS.map(def => {
          const isOn = def.isSupplemental
            ? viewer.activeSupplemental.has(def.id)
            : viewer.activeLayers.has(def.id);
          const allSubs = (def.groups || []).flatMap(g => g.subs).filter(s => !s.optional);
          const onSubs = allSubs.filter(s => viewer.activeSubLayers.has(s.id)).length;
          const isPartial = !def.isSupplemental && allSubs.length > 0 && onSubs > 0 && onSubs < allSubs.length;
          const isGhost = !def.isSupplemental && viewer.ghostLayers.has(def.id);
          const iconSvg = CA_ICONS[def.id] || '<span class="ca-layer-dot"></span>';
          return `
            <div class="ca-layer-group ${isPartial ? 'is-partial' : isOn ? 'is-on' : ''} ${isGhost ? 'is-ghost' : ''}" style="--lc:${def.color}">
              <button class="ca-layer-btn" data-dlayer="${def.id}">
                <span class="ca-layer-icon">${iconSvg}</span>
                <span>${def.label}</span>
              </button>
              ${def.groups?.length ? `<button class="ca-layer-caret" data-dcaret="${def.id}" title="${def.label} sub-divisions">▾</button>` : ''}
            </div>
          `;
        }).join('');

        dockEl.innerHTML = `
          <div class="ca-dock-bar">
            ${layerPills}
          </div>
        `;

        dockEl.querySelectorAll('[data-dlayer]').forEach(btn => btn.addEventListener('click', () => {
          const id = btn.dataset.dlayer;
          const def = CA_LAYERS.find(l => l.id === id);
          if (!def) return;
          if (def.isSupplemental) {
            if (viewer.activeSupplemental.has(id)) viewer.activeSupplemental.delete(id);
            else viewer.activeSupplemental.add(id);
            viewer.applyVisibilityAndStyles();
          } else {
            viewer.setLayerOn(id, !viewer.activeLayers.has(id));
            syncAround();
          }
          renderDock({ animate: false });
        }));

        dockEl.querySelectorAll('[data-dcaret]').forEach(btn => btn.addEventListener('click', e => {
          e.stopPropagation();
          const id = btn.dataset.dcaret;
          openLayerPop = openLayerPop === id ? null : id;
          renderDock({ animate: true });
        }));
      }, animate);
    }

    const pinsBtn = hudScope.querySelector('#ca-pins-btn');

    function syncSystemPins() {
      if (activeSysId === 'all') {
        pinsBtn?.classList.add('hidden');
        viewer.pinsEnabled = false;
        viewer.pins = [];
        pinsEl.innerHTML = '';
        return;
      }
      pinsBtn?.classList.remove('hidden');
      pinsBtn?.classList.toggle('is-active', !!viewer.pinsEnabled);
      if (!viewer.pinsEnabled) {
        pinsEl.innerHTML = '';
        return;
      }
      const sys = SYSTEMS.find(s => s.id === activeSysId);
      if (sys?.focusMeshes?.length) viewer.setPinsFromKeys(sys.focusMeshes.slice(0, 4));
    }

    // Apply initial system preset if launched from Split 3D or hash
    if (activeSysId !== 'all') {
      applySystemPreset(viewer, activeSysId);
      viewer.pinsEnabled = true;
    }
    syncSystemPins();

    // Top HUD Controls
    hudScope.querySelector('#ca-system-select')?.addEventListener('change', e => {
      activeSysId = e.target.value;
      if (searchInp) searchInp.value = '';
      inspEl.classList.add('hidden');
      viewer.resetBody();
      syncSexBtn();
      syncHidden();
      if (activeSysId !== 'all') {
        applySystemPreset(viewer, activeSysId);
        viewer.pinsEnabled = true;
      }
      syncSystemPins();
      renderSubFocus();
      renderDock();
    });

    const sexToggleBtn = hudScope.querySelector('#ca-sex-toggle');
    const syncSexBtn = () => {
      if (!sexToggleBtn) return;
      const isFem = !!viewer.femalePelvisMode;
      sexToggleBtn.innerHTML = isFem ? SEX_ICONS.female : SEX_ICONS.male;
      sexToggleBtn.title = isFem ? 'Specimen: Female (click for Male)' : 'Specimen: Male (click for Female)';
    };
    syncSexBtn();
    sexToggleBtn?.addEventListener('click', () => {
      viewer.setFemalePelvisMode(!viewer.femalePelvisMode);
      syncSexBtn();
    });

    pinsBtn?.addEventListener('click', () => {
      viewer.pinsEnabled = !viewer.pinsEnabled;
      syncSystemPins();
      viewer._needsRender = true;
    });

    const lecOnlyBtn = hudScope.querySelector('#ca-leconly-btn');
    lecOnlyBtn?.addEventListener('click', () => {
      viewer.setLectureOnlyMode(!viewer.lectureOnlyMode);
      lecOnlyBtn.classList.toggle('is-active', viewer.lectureOnlyMode);
    });

    slicerBtn?.addEventListener('click', () => {
      slicerOpen = !slicerOpen;
      slicerPop.classList.toggle('is-open', slicerOpen);
      slicerBtn.classList.toggle('is-active', slicerOpen);
      if (slicerOpen) {
        inspEl.classList.add('hidden');
        requestAnimationFrame(() => { viewer._needsRender = true; });
      }
    });
    stage.querySelector('#ca-slicer-close')?.addEventListener('click', () => {
      slicerOpen = false;
      slicerPop.classList.remove('is-open');
      slicerBtn.classList.remove('is-active');
    });

    const axisSel = stage.querySelector('#atlas-clip-axis');
    const rangeEl = stage.querySelector('#atlas-clip-range');
    const flipBtn = stage.querySelector('#atlas-clip-flip');
    const slicerBodyDrawer = stage.querySelector('#ca-slicer-body-drawer');
    const transverseDrawer = stage.querySelector('#ca-transverse-drawer');
    const slabHintEl = stage.querySelector('#atlas-slab-hint');
    const slabCtBtn = stage.querySelector('#atlas-slab-ct');
    const slabWrap = stage.querySelector('#slab-preview-wrap');
    const syncSlicerUi = (ax) => {
      const isOn = ax !== 'none';
      const isTrans = ax === 'y';
      slicerBodyDrawer?.classList.toggle('open', isOn);
      transverseDrawer?.classList.toggle('open', isTrans);
      flipBtn?.classList.toggle('hidden', !isOn);
      slabCtBtn?.classList.toggle('hidden', !isTrans);
      slabHintEl?.classList.toggle('hidden', isOn);
      if (!isTrans && viewer.slabCtMode) {
        viewer.setSlabCtMode?.(false);
        slabWrap?.classList.remove('is-ct-mode');
        slabCtBtn?.classList.remove('btn-primary');
        slabCtBtn?.classList.add('btn-secondary');
      }
    };
    axisSel?.addEventListener('change', () => {
      const ax = axisSel.value;
      viewer.setClipping(ax, parseFloat(rangeEl.value), viewer.clipState.flip, true);
      viewer.setSlabEnabled?.(ax !== 'none');
      syncSlicerUi(ax);
    });
    rangeEl?.addEventListener('input', () => {
      const wasNone = axisSel.value === 'none';
      if (wasNone) axisSel.value = 'y';
      viewer.setClipping(axisSel.value, parseFloat(rangeEl.value), viewer.clipState.flip, false);
      if (wasNone) {
        viewer.setSlabEnabled?.(true);
        syncSlicerUi('y');
      }
    });
    flipBtn?.addEventListener('click', () => {
      viewer.setClipping(axisSel.value, parseFloat(rangeEl.value), !viewer.clipState.flip, false);
    });
    stage.querySelectorAll('[data-vjump]').forEach(b => b.addEventListener('click', () => {
      const y = viewer.jumpToVertebralLevel(b.dataset.vjump);
      axisSel.value = 'y';
      rangeEl.value = String(y);
      viewer.setSlabEnabled?.(true);
      syncSlicerUi('y');
    }));
    slabCtBtn?.addEventListener('click', () => {
      const next = !viewer.slabCtMode;
      if (next && axisSel.value !== 'y') {
        const y = viewer.jumpToVertebralLevel('vertebra t4');
        axisSel.value = 'y';
        rangeEl.value = String(y);
        viewer.setSlabEnabled?.(true);
        syncSlicerUi('y');
      }
      viewer.setSlabCtMode?.(next);
      slabWrap?.classList.toggle('is-ct-mode', next);
      slabCtBtn.classList.toggle('btn-primary', next);
      slabCtBtn.classList.toggle('btn-secondary', !next);
    });

    hudScope.querySelector('#atlas-reset-cam')?.addEventListener('click', () => {
      openLayerPop = null;
      slicerOpen = false;
      slicerPop?.classList.remove('is-open');
      slicerBtn?.classList.remove('is-active');
      if (searchInp) searchInp.value = '';
      searchRes?.classList.add('hidden');
      if (axisSel) axisSel.value = 'none';
      syncSlicerUi('none');
      inspEl.classList.add('hidden');
      viewer.resetBody();
      if (viewer.lectureOnlyMode) viewer.setLectureOnlyMode(false);
      lecOnlyBtn?.classList.remove('is-active');
      syncSexBtn();
      syncHidden();
      if (activeSysId !== 'all') applySystemPreset(viewer, activeSysId);
      syncSystemPins();
      renderDock();
    });

    const searchInp = hudScope.querySelector('#atlas-search-input');
    const searchRes = hudScope.querySelector('#atlas-search-results');
    const search = mountAtlasSearch(searchInp, searchRes, new AtlasSearch(activeLookup, viewer.meshIndex), {
      system: () => activeSysId,
      onPick(item) {
        viewer.showPart(item.keys);
        if (viewer.clipState.axis !== 'none') { viewer.setClipping('none'); if (axisSel) axisSel.value = 'none'; syncSlicerUi('none'); }
        syncHidden();
        updateInspector({ en: item.label, la: item.la, zh: item.zh, sys: item.sub, lecture: item.lecture }, item.keys);
        renderDock();
      }
    });
    dockEl?.addEventListener('click', e => e.stopPropagation());
    document.addEventListener('click', e => {
      if (!stage.isConnected) return;
      if (!e.target.closest('.atlas-search-wrap')) search.close();
      if (openLayerPop && !e.composedPath().includes(dockEl) && !e.target.closest('[data-dcaret]')) {
        openLayerPop = null;
        renderDock({ animate: true });
      }
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && openLayerPop && stage.isConnected) {
        openLayerPop = null;
        renderDock({ animate: true });
      }
    });

    renderSubFocus();
    renderDock();
}

// Lets the router clean up without downloading this module just to find out it was never used.
window.__meduToolsCleanup = cleanupTools;
