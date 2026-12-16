// Native SceneManager & 2D Labs Host for MEDF1010 (Zero Iframes)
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

function buildControlsDock(dockEl, sim, mgr) {
  dockEl.innerHTML = '';
  const playBtn = document.createElement('button');
  playBtn.className = 'stage-chip is-active';
  playBtn.innerHTML = `${ICONS.pause} <span>Pause</span>`;
  playBtn.addEventListener('click', () => {
    mgr.paused = !mgr.paused;
    playBtn.innerHTML = mgr.paused ? `${ICONS.play} <span>Play</span>` : `${ICONS.pause} <span>Pause</span>`;
    playBtn.classList.toggle('is-active', !mgr.paused);
  });
  dockEl.appendChild(playBtn);

  const resetBtn = document.createElement('button');
  resetBtn.className = 'stage-chip';
  resetBtn.innerHTML = `${ICONS.reset} <span>Reset</span>`;
  resetBtn.addEventListener('click', () => mgr.resetCamera());
  dockEl.appendChild(resetBtn);

  for (const ctrl of (sim?.controls || [])) {
    if (ctrl.type === 'toggle' || ctrl.type === 'button') {
      const b = document.createElement('button');
      b.className = `stage-chip ${mgr.state[ctrl.key] ? 'is-active' : ''}`;
      b.textContent = ctrl.label;
      b.addEventListener('click', () => {
        if (ctrl.type === 'toggle') {
          mgr.state[ctrl.key] = !mgr.state[ctrl.key];
          b.classList.toggle('is-active', !!mgr.state[ctrl.key]);
        } else {
          mgr.state[ctrl.key] = ctrl.value ?? true;
        }
        sim.applyState?.(mgr.state);
      });
      dockEl.appendChild(b);
    } else if (ctrl.type === 'select' && Array.isArray(ctrl.options)) {
      const sel = document.createElement('select');
      sel.className = 'stage-chip';
      sel.innerHTML = ctrl.options.map(o => {
        const val = typeof o === 'object' ? o.value : o;
        const lbl = typeof o === 'object' ? o.label : o;
        return `<option value="${val}" ${mgr.state[ctrl.key] === val ? 'selected' : ''}>${lbl}</option>`;
      }).join('');
      sel.addEventListener('change', () => {
        mgr.state[ctrl.key] = sel.value;
        sim.applyState?.(mgr.state);
      });
      dockEl.appendChild(sel);
    } else if (ctrl.type === 'range') {
      const wrap = document.createElement('label');
      wrap.style.cssText = 'display:inline-flex;align-items:center;gap:6px;color:var(--stage-muted)';
      wrap.textContent = ctrl.label;
      const inp = document.createElement('input');
      inp.type = 'range';
      inp.min = ctrl.min ?? 0;
      inp.max = ctrl.max ?? 1;
      inp.step = ctrl.step ?? 0.05;
      inp.value = mgr.state[ctrl.key] ?? ctrl.default ?? 0.5;
      inp.addEventListener('input', () => {
        mgr.state[ctrl.key] = parseFloat(inp.value);
        sim.applyState?.(mgr.state);
      });
      wrap.appendChild(inp);
      dockEl.appendChild(wrap);
    }
  }
}

export function mountNative3DScene(container, { scenes = [], initialLab = null, height = '380px' }) {
  cleanupMedf3D();
  const firstLab = initialLab || scenes[0]?.lab;
  if (!firstLab || !LABS_3D[firstLab]) {
    container.innerHTML = `<div style="padding:20px;color:var(--stage-muted)">3D model not available.</div>`;
    return;
  }

  const switchPills = scenes.length > 1
    ? scenes.map(s => `<button class="stage-chip ${s.lab === firstLab ? 'is-active' : ''}" data-slab="${s.lab}">${s.label}</button>`).join('')
    : `<span style="font-size:.84rem;font-weight:600">${scenes[0]?.label || '3D Molecular Model'}</span>`;

  container.innerHTML = `
    <div class="native-stage-card">
      <div class="native-stage-head">
        <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center">${switchPills}</div>
        <span class="mono" style="font-size:.72rem;color:var(--stage-muted)">Drag: orbit · Scroll: zoom · Hover: inspect</span>
      </div>
      <div class="native-stage-viewport" style="height:${height}">
        <canvas id="medf-native-canvas" class="stage-canvas"></canvas>
        <div id="medf-hover-tip" class="hidden" style="position:absolute;bottom:12px;left:12px;max-width:300px;padding:8px 11px;border-radius:8px;background:rgba(13,18,22,0.92);border:1px solid var(--stage-border);font-size:.78rem;pointer-events:none"></div>
      </div>
      <div class="native-stage-controls" id="medf-native-dock"></div>
    </div>
  `;

  const canvas = container.querySelector('#medf-native-canvas');
  const tip = container.querySelector('#medf-hover-tip');
  const dock = container.querySelector('#medf-native-dock');

  activeMgr = new SceneManager(
    canvas,
    () => {},
    (info) => {
      if (!info) { tip.classList.add('hidden'); return; }
      tip.classList.remove('hidden');
      tip.innerHTML = `<strong>${info.title || info.name || ''}</strong>${info.desc ? `<div style="color:var(--stage-muted);margin-top:2px">${info.desc}</div>` : ''}`;
    }
  );

  function loadLab(labKey) {
    if (!LABS_3D[labKey] || !activeMgr) return;
    activeSim = LABS_3D[labKey]();
    activeMgr.loadModule(activeSim);
    buildControlsDock(dock, activeSim, activeMgr);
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

export function mountUnifiedLabsStudio(container, { lectures, initialLab = 'L11_signaling' }) {
  cleanupMedf3D();
  const allScenes = lectures.flatMap(l => (l.scenes || []).map(s => ({ ...s, code: l.code })));
  const all2DLabs = lectures.filter(l => l.lab2d).map(l => ({ ...l.lab2d, code: l.code }));

  container.innerHTML = `
    <div style="max-width:1180px;margin:0 auto;padding:20px 20px 48px">
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px">
        ${allScenes.map(s => `<button class="btn btn-sm ${s.lab === initialLab ? 'btn-primary' : 'btn-secondary'}" data-stlab="${s.lab}">${s.code}: ${s.label}</button>`).join('')}
        ${all2DLabs.map(d => `<button class="btn btn-sm btn-secondary" data-st2d="${d.id}">${d.code}: ${d.label}</button>`).join('')}
      </div>
      <div id="medf-studio-stage"></div>
    </div>
  `;

  const stage = container.querySelector('#medf-studio-stage');
  mountNative3DScene(stage, { scenes: [{ lab: initialLab, label: allScenes.find(s => s.lab === initialLab)?.label || '3D Scene' }], initialLab, height: '520px' });

  container.querySelectorAll('[data-stlab]').forEach(btn => {
    btn.addEventListener('click', () => {
      container.querySelectorAll('[data-stlab],[data-st2d]').forEach(b => b.className = 'btn btn-sm btn-secondary');
      btn.className = 'btn btn-sm btn-primary';
      const lab = btn.dataset.stlab;
      mountNative3DScene(stage, { scenes: [{ lab, label: btn.textContent }], initialLab: lab, height: '520px' });
    });
  });

  container.querySelectorAll('[data-st2d]').forEach(btn => {
    btn.addEventListener('click', () => {
      cleanupMedf3D();
      container.querySelectorAll('[data-stlab],[data-st2d]').forEach(b => b.className = 'btn btn-sm btn-secondary');
      btn.className = 'btn btn-sm btn-primary';
      mount2DLab(stage, btn.dataset.st2d);
    });
  });
}
