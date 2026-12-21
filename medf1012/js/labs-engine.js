// MEDF1012 Interactive Physiology Labs (Theme-Aware Canvas Simulators)
// 1. ActionPotentialLab  2. CardiacCycleLab  3. FluidCompartmentLab  4. AcidBaseLab  5. O2HbMechanicsLab

function cssVar(name, fallback) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
}

function getThemeColors() {
  const dark = document.documentElement.classList.contains('dark');
  return {
    bg: cssVar('--bg-ground', dark ? '#090C10' : '#F6F5F1'),
    ink: cssVar('--ink-primary', dark ? '#F2F5F7' : '#141A1F'),
    muted: cssVar('--ink-muted', dark ? '#9FB0C2' : '#4D5B66'),
    grid: dark ? 'rgba(255,255,255,0.08)' : 'rgba(20,26,31,0.09)',
    accent: cssVar('--accent', dark ? '#52D6A8' : '#1E6B52'),
    crimson: cssVar('--crimson', dark ? '#FF857D' : '#B42318'),
    ochre: cssVar('--ochre', dark ? '#EAC06B' : '#9A6316'),
    blue: dark ? '#60A5FA' : '#1D4ED8'
  };
}

function prepHiDpiCanvas(canvas, cssW, cssH) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const bw = Math.round(cssW * dpr);
  const bh = Math.round(cssH * dpr);
  if (canvas.width !== bw || canvas.height !== bh) {
    canvas.width = bw;
    canvas.height = bh;
  }
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, W: cssW, H: cssH };
}

export const LAB_LIST = [
  { id: 'ActionPotentialLab', title: 'Action Potential & Nernst', unit: '01', desc: 'Explore how [K⁺]out, TTX, and TEA reshape RMP and AP phases.' },
  { id: 'CardiacCycleLab', title: 'Cardiac PV-Loop', unit: '05', desc: 'Adjust Preload, Afterload, and Contractility to see EDV, ESV, SV & EF.' },
  { id: 'FluidCompartmentLab', title: 'Darrow–Yannet Fluid Shifts', unit: '06', desc: 'Simulate isotonic/hypotonic/hypertonic saline & water intoxication.' },
  { id: 'AcidBaseLab', title: 'ABG & Davenport Diagram', unit: '08', desc: 'Interactive Henderson–Hasselbalch solver & compensation tracker.' },
  { id: 'O2HbMechanicsLab', title: 'O₂–Hb Bohr Shift', unit: '10', desc: 'Visualize P50 shifts with pH, PaCO₂, 2,3-BPG, and temperature.' }
];

export function mountPhysiologyLab(container, labId) {
  let redraw = () => {};
  const onTheme = () => redraw();
  window.addEventListener('med:settingschange', onTheme);

  if (labId === 'ActionPotentialLab') {
    const state = { kOut: 4.0, ttx: 0, tea: 0 };
    container.innerHTML = `
      <div class="phys-lab-card">
        <div class="phys-lab-head">
          <div><span class="pill pill-accent">01</span> <strong style="margin-left:6px">Action Potential &amp; Nernst Explorer</strong></div>
          <div class="phys-preset-row">
            <button class="stage-chip is-active" data-ap="norm">Normal</button>
            <button class="stage-chip" data-ap="hyperk">Hyperkalemia</button>
            <button class="stage-chip" data-ap="ttx">TTX (Na⁺ block)</button>
            <button class="stage-chip" data-ap="tea">TEA (K⁺ block)</button>
          </div>
        </div>
        <div class="phys-lab-body">
          <div class="phys-canvas-wrap"><canvas class="phys-canvas" width="560" height="300"></canvas></div>
          <div class="phys-ctrl-panel">
            <div class="phys-kpi-grid">
              <div class="phys-kpi"><span class="phys-kpi-val" data-k="ek">−94</span><span class="phys-kpi-lbl">E_K (mV)</span></div>
              <div class="phys-kpi"><span class="phys-kpi-val" data-k="rmp">−70</span><span class="phys-kpi-lbl">RMP (mV)</span></div>
              <div class="phys-kpi"><span class="phys-kpi-val" data-k="peak">+30</span><span class="phys-kpi-lbl">Peak (mV)</span></div>
            </div>
            <label class="phys-slider-row">
              <span class="phys-slider-head"><span>Extracellular [K⁺]</span><strong data-v="k">4.0 mM</strong></span>
              <input type="range" min="2" max="12" step="0.2" value="4" data-s="kOut" />
            </label>
            <label class="phys-slider-row">
              <span class="phys-slider-head"><span>Na⁺ Channel Block (TTX)</span><strong data-v="ttx">0%</strong></span>
              <input type="range" min="0" max="100" step="5" value="0" data-s="ttx" />
            </label>
            <label class="phys-slider-row">
              <span class="phys-slider-head"><span>K⁺ Channel Block (TEA)</span><strong data-v="tea">0%</strong></span>
              <input type="range" min="0" max="100" step="5" value="0" data-s="tea" />
            </label>
            <div class="phys-callout" data-note>Normal neuron AP: fast Na⁺ influx drives Phase 0; delayed K⁺ efflux repolarizes V_m toward E_K.</div>
          </div>
        </div>
      </div>
    `;
    const canvas = container.querySelector('canvas');
    const noteEl = container.querySelector('[data-note]');
    redraw = () => {
      const c = getThemeColors();
      const ek = 61 * Math.log10(state.kOut / 140);
      const rmp = (ek * 0.85 + 60 * 0.04) / 0.89;
      const peak = state.ttx > 75 ? rmp + 8 : (30 - state.ttx * 0.6);
      const widthMult = 1 + state.tea * 0.012;

      container.querySelector('[data-k="ek"]').textContent = `${ek.toFixed(0)}`;
      container.querySelector('[data-k="rmp"]').textContent = `${rmp.toFixed(0)}`;
      container.querySelector('[data-k="peak"]').textContent = `${peak.toFixed(0)}`;
      container.querySelector('[data-v="k"]').textContent = `${state.kOut.toFixed(1)} mM`;
      container.querySelector('[data-v="ttx"]').textContent = `${state.ttx}%`;
      container.querySelector('[data-v="tea"]').textContent = `${state.tea}%`;

      if (state.ttx > 70) noteEl.textContent = 'TTX blocks fast voltage-gated Na⁺ channels → Phase 0 upstroke is abolished while RMP stays near normal!';
      else if (state.kOut >= 6.5) noteEl.textContent = 'Hyperkalemia depolarizes RMP toward threshold, risking Na⁺ channel inactivation (accommodation block) and weakness.';
      else if (state.tea > 40) noteEl.textContent = 'TEA blocks delayed-rectifier K⁺ channels → repolarization slows and AP duration widens markedly.';
      else noteEl.textContent = 'Normal neuron AP: fast Na⁺ influx drives Phase 0; delayed K⁺ efflux repolarizes V_m toward E_K.';

      const { ctx, W, H } = prepHiDpiCanvas(canvas, 560, 300);
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = c.bg;
      ctx.fillRect(0, 0, W, H);
      const padL = 48, padR = 16, padT = 18, padB = 34;
      const toX = t => padL + (t / 6) * (W - padL - padR);
      const toY = v => padT + ((50 - v) / 150) * (H - padT - padB);

      ctx.strokeStyle = c.grid;
      ctx.lineWidth = 1;
      for (const mv of [40, 0, -55, -70, -90]) {
        ctx.beginPath(); ctx.moveTo(padL, toY(mv)); ctx.lineTo(W - padR, toY(mv)); ctx.stroke();
        ctx.fillStyle = c.muted; ctx.font = '11px IBM Plex Mono, monospace';
        ctx.fillText(`${mv}`, 8, toY(mv) + 4);
      }
      ctx.setLineDash([5, 5]); ctx.strokeStyle = c.ochre;
      ctx.beginPath(); ctx.moveTo(padL, toY(-55)); ctx.lineTo(W - padR, toY(-55)); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = c.ochre; ctx.fillText('Threshold (−55 mV)', W - 150, toY(-55) - 6);
      ctx.setLineDash([3, 4]); ctx.strokeStyle = c.blue;
      ctx.beginPath(); ctx.moveTo(padL, toY(ek)); ctx.lineTo(W - padR, toY(ek)); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = c.blue; ctx.fillText(`E_K (${ek.toFixed(0)} mV)`, W - 108, Math.min(H - padB - 4, toY(ek) - 5));
      ctx.fillStyle = c.muted; ctx.fillText(`RMP (${rmp.toFixed(0)} mV)`, W - 116, toY(rmp) - 5);

      ctx.strokeStyle = c.accent; ctx.lineWidth = 3;
      ctx.beginPath();
      for (let i = 0; i <= 240; i++) {
        const t = (i / 240) * 6;
        let v = rmp;
        if (t > 1.0 && t < 1.35) {
          v = rmp + ((peak - rmp) * (t - 1.0)) / 0.35;
        } else if (t >= 1.35 && t < 1.35 + 1.15 * widthMult) {
          const p = (t - 1.35) / (1.15 * widthMult);
          v = peak - (peak - (ek + 2)) * Math.pow(p, 0.85);
        } else if (t >= 1.35 + 1.15 * widthMult) {
          const p = Math.min(1, (t - (1.35 + 1.15 * widthMult)) / 1.8);
          v = (ek + 2) + (rmp - (ek + 2)) * p;
        }
        if (i === 0) ctx.moveTo(toX(t), toY(v));
        else ctx.lineTo(toX(t), toY(v));
      }
      ctx.stroke();
      ctx.fillStyle = c.muted; ctx.fillText('Time (ms)', W / 2 - 26, H - 10);
    };

    container.querySelectorAll('[data-s]').forEach(inp => inp.addEventListener('input', () => {
      state[inp.dataset.s] = parseFloat(inp.value);
      redraw();
    }));
    container.querySelectorAll('[data-ap]').forEach(btn => btn.addEventListener('click', () => {
      container.querySelectorAll('[data-ap]').forEach(b => b.classList.toggle('is-active', b === btn));
      const p = btn.dataset.ap;
      if (p === 'norm') Object.assign(state, { kOut: 4.0, ttx: 0, tea: 0 });
      if (p === 'hyperk') Object.assign(state, { kOut: 8.2, ttx: 0, tea: 0 });
      if (p === 'ttx') Object.assign(state, { kOut: 4.0, ttx: 90, tea: 0 });
      if (p === 'tea') Object.assign(state, { kOut: 4.0, ttx: 0, tea: 80 });
      container.querySelector('[data-s="kOut"]').value = state.kOut;
      container.querySelector('[data-s="ttx"]').value = state.ttx;
      container.querySelector('[data-s="tea"]').value = state.tea;
      redraw();
    }));
    redraw();
  } else if (labId === 'CardiacCycleLab') {
    const state = { preload: 120, afterload: 80, contractility: 1.0 };
    container.innerHTML = `
      <div class="phys-lab-card">
        <div class="phys-lab-head">
          <div><span class="pill pill-accent">05</span> <strong style="margin-left:6px">Left Ventricular PV-Loop Simulator</strong></div>
          <div class="phys-preset-row">
            <button class="stage-chip is-active" data-pv="norm">Normal</button>
            <button class="stage-chip" data-pv="pre">↑ Preload</button>
            <button class="stage-chip" data-pv="aft">↑ Afterload</button>
            <button class="stage-chip" data-pv="con">↑ Contractility</button>
          </div>
        </div>
        <div class="phys-lab-body">
          <div class="phys-canvas-wrap"><canvas class="phys-canvas" width="560" height="300"></canvas></div>
          <div class="phys-ctrl-panel">
            <div class="phys-kpi-grid">
              <div class="phys-kpi"><span class="phys-kpi-val" data-k="sv">70</span><span class="phys-kpi-lbl">SV (mL)</span></div>
              <div class="phys-kpi"><span class="phys-kpi-val" data-k="esv">50</span><span class="phys-kpi-lbl">ESV (mL)</span></div>
              <div class="phys-kpi"><span class="phys-kpi-val" data-k="ef">58%</span><span class="phys-kpi-lbl">EF (%)</span></div>
            </div>
            <label class="phys-slider-row">
              <span class="phys-slider-head"><span>Preload (EDV)</span><strong data-v="preload">120 mL</strong></span>
              <input type="range" min="90" max="165" step="5" value="120" data-s="preload" />
            </label>
            <label class="phys-slider-row">
              <span class="phys-slider-head"><span>Afterload (Diastolic BP)</span><strong data-v="afterload">80 mmHg</strong></span>
              <input type="range" min="60" max="130" step="5" value="80" data-s="afterload" />
            </label>
            <label class="phys-slider-row">
              <span class="phys-slider-head"><span>Contractility (Ees)</span><strong data-v="contractility">1.0×</strong></span>
              <input type="range" min="0.6" max="1.6" step="0.1" value="1.0" data-s="contractility" />
            </label>
            <div class="phys-callout">Compare the dashed normal loop against your active loop: ↑Preload widens right, ↑Afterload grows taller &amp; narrower, ↑Contractility pushes ESV left.</div>
          </div>
        </div>
      </div>
    `;
    const canvas = container.querySelector('canvas');
    const calc = (edv, dbp, con) => {
      const esv = Math.max(20, Math.min(edv - 15, (dbp + 38) / (2.35 * con)));
      const sv = Math.max(15, edv - esv);
      return { edv, esv, sv, ef: (sv / edv) * 100, sbp: dbp + 40 };
    };
    redraw = () => {
      const c = getThemeColors();
      const cur = calc(state.preload, state.afterload, state.contractility);
      const norm = calc(120, 80, 1.0);
      container.querySelector('[data-k="sv"]').textContent = `${cur.sv.toFixed(0)}`;
      container.querySelector('[data-k="esv"]').textContent = `${cur.esv.toFixed(0)}`;
      container.querySelector('[data-k="ef"]').textContent = `${cur.ef.toFixed(0)}%`;
      container.querySelector('[data-v="preload"]').textContent = `${state.preload} mL`;
      container.querySelector('[data-v="afterload"]').textContent = `${state.afterload} mmHg`;
      container.querySelector('[data-v="contractility"]').textContent = `${state.contractility.toFixed(1)}×`;

      const { ctx, W, H } = prepHiDpiCanvas(canvas, 560, 300);
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = c.bg; ctx.fillRect(0, 0, W, H);
      const padL = 50, padR = 20, padT = 20, padB = 36;
      const toX = v => padL + ((v - 10) / 170) * (W - padL - padR);
      const toY = p => padT + ((190 - p) / 190) * (H - padT - padB);

      ctx.strokeStyle = c.grid; ctx.lineWidth = 1;
      for (const p of [0, 40, 80, 120, 160]) {
        ctx.beginPath(); ctx.moveTo(padL, toY(p)); ctx.lineTo(W - padR, toY(p)); ctx.stroke();
        ctx.fillStyle = c.muted; ctx.font = '11px IBM Plex Mono, monospace';
        ctx.fillText(`${p}`, 12, toY(p) + 4);
      }
      const drawLoop = (d, color, dash) => {
        ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = dash ? 2 : 3;
        if (dash) ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.moveTo(toX(d.esv), toY(6));
        ctx.lineTo(toX(d.edv), toY(10));
        ctx.lineTo(toX(d.edv), toY(d.sbp - 40));
        ctx.quadraticCurveTo(toX((d.edv + d.esv) / 2), toY(d.sbp + 16), toX(d.esv), toY(d.sbp - 10));
        ctx.closePath();
        ctx.stroke(); ctx.restore();
      };
      drawLoop(norm, c.muted, true);
      drawLoop(cur, c.accent, false);
      ctx.fillStyle = c.muted; ctx.fillText('LV Volume (mL)', W / 2 - 42, H - 10);
    };
    container.querySelectorAll('[data-s]').forEach(inp => inp.addEventListener('input', () => {
      state[inp.dataset.s] = parseFloat(inp.value); redraw();
    }));
    container.querySelectorAll('[data-pv]').forEach(btn => btn.addEventListener('click', () => {
      container.querySelectorAll('[data-pv]').forEach(b => b.classList.toggle('is-active', b === btn));
      const p = btn.dataset.pv;
      if (p === 'norm') Object.assign(state, { preload: 120, afterload: 80, contractility: 1.0 });
      if (p === 'pre') Object.assign(state, { preload: 150, afterload: 80, contractility: 1.0 });
      if (p === 'aft') Object.assign(state, { preload: 120, afterload: 115, contractility: 1.0 });
      if (p === 'con') Object.assign(state, { preload: 120, afterload: 80, contractility: 1.4 });
      Object.keys(state).forEach(k => container.querySelector(`[data-s="${k}"]`).value = state[k]);
      redraw();
    }));
    redraw();
  } else if (labId === 'FluidCompartmentLab') {
    const PRESETS = {
      norm: { label: 'Normal (Baseline)', icfV: 28, ecfV: 14, osm: 300, note: 'Baseline 70 kg male (60-40-20 rule): TBW = 42 L, ICF = 28 L, ECF = 14 L, 300 mOsm/L.' },
      iso: { label: 'Isotonic NaCl (+2 L)', icfV: 28, ecfV: 16, osm: 300, note: '0.9% NaCl stays strictly in ECF → ECF +2 L, ICF unchanged, Osmolarity unchanged.' },
      water: { label: 'Water Intoxication (+2 L)', icfV: 29.33, ecfV: 14.67, osm: 286, note: 'Pure free water / D5W distributes 2:1 into ICF:ECF → BOTH expand & Osmolarity falls (hyponatremia).' },
      hyper: { label: 'Hypertonic NaCl (+2 L)', icfV: 25.4, ecfV: 18.6, osm: 330, note: '3% NaCl pulls water OUT of cells → ECF expands strongly, ICF shrinks, Osmolarity rises.' },
      sweat: { label: 'Severe Sweating (−3 L)', icfV: 26.6, ecfV: 12.4, osm: 315, note: 'Hypotonic sweat loss → BOTH ECF & ICF shrink and Osmolarity rises → strong ADH + thirst!' }
    };
    let cur = 'iso';
    container.innerHTML = `
      <div class="phys-lab-card">
        <div class="phys-lab-head">
          <div><span class="pill pill-accent">06</span> <strong style="margin-left:6px">Darrow–Yannet Fluid Shift Lab</strong></div>
          <div class="phys-preset-row">
            ${Object.entries(PRESETS).map(([k, v]) => `<button class="stage-chip ${k === cur ? 'is-active' : ''}" data-fl="${k}">${v.label}</button>`).join('')}
          </div>
        </div>
        <div class="phys-lab-body">
          <div class="phys-canvas-wrap"><canvas class="phys-canvas" width="560" height="290"></canvas></div>
          <div class="phys-ctrl-panel">
            <div class="phys-kpi-grid">
              <div class="phys-kpi"><span class="phys-kpi-val" data-k="icf">28.0 L</span><span class="phys-kpi-lbl">ICF Vol</span></div>
              <div class="phys-kpi"><span class="phys-kpi-val" data-k="ecf">16.0 L</span><span class="phys-kpi-lbl">ECF Vol</span></div>
              <div class="phys-kpi"><span class="phys-kpi-val" data-k="osm">300</span><span class="phys-kpi-lbl">mOsm/L</span></div>
            </div>
            <div class="phys-callout" data-note></div>
          </div>
        </div>
      </div>
    `;
    const canvas = container.querySelector('canvas');
    redraw = () => {
      const c = getThemeColors();
      const d = PRESETS[cur];
      container.querySelector('[data-k="icf"]').textContent = `${d.icfV.toFixed(1)} L`;
      container.querySelector('[data-k="ecf"]').textContent = `${d.ecfV.toFixed(1)} L`;
      container.querySelector('[data-k="osm"]').textContent = `${d.osm}`;
      container.querySelector('[data-note]').textContent = d.note;
      const { ctx, W, H } = prepHiDpiCanvas(canvas, 560, 290);
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = c.bg; ctx.fillRect(0, 0, W, H);
      const midX = 330, baseY = 250, scaleX = 9.5, scaleY = 0.56;
      const drawRect = (x, w, h, stroke, fill, dash) => {
        ctx.save();
        if (dash) ctx.setLineDash([5, 5]);
        ctx.fillStyle = fill; ctx.strokeStyle = stroke; ctx.lineWidth = dash ? 1.5 : 2.5;
        ctx.fillRect(x, baseY - h, w, h);
        ctx.strokeRect(x, baseY - h, w, h);
        ctx.restore();
      };
      drawRect(midX - 28 * scaleX, 28 * scaleX, 300 * scaleY, c.muted, 'transparent', true);
      drawRect(midX, 14 * scaleX, 300 * scaleY, c.muted, 'transparent', true);
      drawRect(midX - d.icfV * scaleX, d.icfV * scaleX, d.osm * scaleY, c.blue, 'rgba(96,165,250,0.22)', false);
      drawRect(midX, d.ecfV * scaleX, d.osm * scaleY, c.accent, 'rgba(82,214,168,0.22)', false);
      ctx.fillStyle = c.ink; ctx.font = 'bold 12px Plus Jakarta Sans, sans-serif';
      ctx.fillText('ICF', midX - d.icfV * scaleX / 2 - 12, baseY - d.osm * scaleY / 2);
      ctx.fillText('ECF', midX + d.ecfV * scaleX / 2 - 12, baseY - d.osm * scaleY / 2);
      ctx.fillStyle = c.muted; ctx.font = '11px IBM Plex Mono, monospace';
      ctx.fillText('Dashed = Normal baseline (ICF 28 L | ECF 14 L | 300 mOsm/L)', 20, H - 14);
    };
    container.querySelectorAll('[data-fl]').forEach(btn => btn.addEventListener('click', () => {
      cur = btn.dataset.fl;
      container.querySelectorAll('[data-fl]').forEach(b => b.classList.toggle('is-active', b === btn));
      redraw();
    }));
    redraw();
  } else if (labId === 'AcidBaseLab') {
    const state = { paco2: 40, hco3: 24 };
    container.innerHTML = `
      <div class="phys-lab-card">
        <div class="phys-lab-head">
          <div><span class="pill pill-accent">08</span> <strong style="margin-left:6px">ABG &amp; Henderson–Hasselbalch Solver</strong></div>
          <div class="phys-preset-row">
            <button class="stage-chip is-active" data-ab="norm">Normal</button>
            <button class="stage-chip" data-ab="ma">Met. Acidosis</button>
            <button class="stage-chip" data-ab="mk">Met. Alkalosis</button>
            <button class="stage-chip" data-ab="ra">Resp. Acidosis</button>
            <button class="stage-chip" data-ab="rk">Resp. Alkalosis</button>
          </div>
        </div>
        <div class="phys-lab-body">
          <div class="phys-canvas-wrap"><canvas class="phys-canvas" width="560" height="290"></canvas></div>
          <div class="phys-ctrl-panel">
            <div class="phys-kpi-grid">
              <div class="phys-kpi"><span class="phys-kpi-val" data-k="ph">7.40</span><span class="phys-kpi-lbl">Blood pH</span></div>
              <div class="phys-kpi"><span class="phys-kpi-val" data-k="win">—</span><span class="phys-kpi-lbl">Winter PaCO₂</span></div>
            </div>
            <label class="phys-slider-row">
              <span class="phys-slider-head"><span>PaCO₂ (Lungs)</span><strong data-v="paco2">40 mmHg</strong></span>
              <input type="range" min="15" max="80" step="1" value="40" data-s="paco2" />
            </label>
            <label class="phys-slider-row">
              <span class="phys-slider-head"><span>HCO₃⁻ (Kidneys)</span><strong data-v="hco3">24 mEq/L</strong></span>
              <input type="range" min="8" max="42" step="1" value="24" data-s="hco3" />
            </label>
            <div class="phys-callout" data-note></div>
          </div>
        </div>
      </div>
    `;
    const canvas = container.querySelector('canvas');
    redraw = () => {
      const c = getThemeColors();
      const ph = 6.1 + Math.log10(state.hco3 / (0.03 * state.paco2));
      const win = (1.5 * state.hco3 + 8).toFixed(0);
      container.querySelector('[data-k="ph"]').textContent = ph.toFixed(2);
      container.querySelector('[data-k="win"]').textContent = state.hco3 < 20 ? `${win}±2` : '—';
      container.querySelector('[data-v="paco2"]').textContent = `${state.paco2} mmHg`;
      container.querySelector('[data-v="hco3"]').textContent = `${state.hco3} mEq/L`;
      let dx = 'Normal Acid–Base Balance (pH 7.35–7.45).';
      if (ph < 7.35 && state.hco3 < 22) dx = `Metabolic Acidosis (check Winter’s formula: expected PaCO₂ ≈ ${win} ± 2 mmHg).`;
      else if (ph < 7.35 && state.paco2 > 45) dx = 'Respiratory Acidosis (hypoventilation → CO₂ retention).';
      else if (ph > 7.45 && state.hco3 > 26) dx = 'Metabolic Alkalosis (e.g., vomiting H⁺ loss or loop diuretics).';
      else if (ph > 7.45 && state.paco2 < 35) dx = 'Respiratory Alkalosis (hyperventilation → blowing off CO₂).';
      container.querySelector('[data-note]').textContent = dx;

      const { ctx, W, H } = prepHiDpiCanvas(canvas, 560, 290);
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = c.bg; ctx.fillRect(0, 0, W, H);
      const padL = 48, padR = 20, padT = 20, padB = 34;
      const toX = p => padL + ((p - 7.0) / 0.8) * (W - padL - padR);
      const toY = h => padT + ((46 - h) / 40) * (H - padT - padB);

      ctx.fillStyle = 'rgba(82,214,168,0.10)';
      ctx.fillRect(toX(7.35), padT, toX(7.45) - toX(7.35), H - padT - padB);
      ctx.fillStyle = c.accent; ctx.font = '10px IBM Plex Mono, monospace';
      ctx.fillText('Normal pH', toX(7.35) + 4, padT + 14);
      ctx.strokeStyle = c.grid;
      for (const co2 of [20, 40, 60, 80]) {
        ctx.beginPath();
        for (let i = 0; i <= 40; i++) {
          const p = 7.0 + (i / 40) * 0.8;
          const h = 0.03 * co2 * Math.pow(10, p - 6.1);
          if (i === 0) ctx.moveTo(toX(p), toY(h));
          else ctx.lineTo(toX(p), toY(h));
        }
        ctx.strokeStyle = co2 === 40 ? c.ochre : c.grid;
        ctx.lineWidth = co2 === 40 ? 2 : 1;
        ctx.stroke();
      }
      ctx.fillStyle = c.ochre; ctx.fillText('PaCO₂ = 40', toX(7.48), toY(0.03 * 40 * Math.pow(10, 7.48 - 6.1)) - 6);
      ctx.fillStyle = c.accent;
      ctx.beginPath(); ctx.arc(toX(Math.min(7.8, Math.max(7.0, ph))), toY(state.hco3), 8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = c.muted; ctx.font = '11px IBM Plex Mono, monospace';
      ctx.fillText('7.1', toX(7.1) - 10, H - 12);
      ctx.fillText('7.4', toX(7.4) - 10, H - 12);
      ctx.fillText('7.7', toX(7.7) - 10, H - 12);
      ctx.fillText('HCO₃⁻', 6, 30);
    };
    container.querySelectorAll('[data-s]').forEach(inp => inp.addEventListener('input', () => {
      state[inp.dataset.s] = parseFloat(inp.value); redraw();
    }));
    container.querySelectorAll('[data-ab]').forEach(btn => btn.addEventListener('click', () => {
      container.querySelectorAll('[data-ab]').forEach(b => b.classList.toggle('is-active', b === btn));
      const p = btn.dataset.ab;
      if (p === 'norm') Object.assign(state, { paco2: 40, hco3: 24 });
      if (p === 'ma') Object.assign(state, { paco2: 24, hco3: 11 });
      if (p === 'mk') Object.assign(state, { paco2: 48, hco3: 35 });
      if (p === 'ra') Object.assign(state, { paco2: 66, hco3: 26 });
      if (p === 'rk') Object.assign(state, { paco2: 24, hco3: 22 });
      container.querySelector('[data-s="paco2"]').value = state.paco2;
      container.querySelector('[data-s="hco3"]').value = state.hco3;
      redraw();
    }));
    redraw();
  } else {
    const state = { shift: 0 };
    container.innerHTML = `
      <div class="phys-lab-card">
        <div class="phys-lab-head">
          <div><span class="pill pill-accent">10</span> <strong style="margin-left:6px">O₂–Hb Dissociation Curve (Bohr Shift)</strong></div>
          <div class="phys-preset-row">
            <button class="stage-chip" data-bohr="-8">Left (HbF / ↑pH)</button>
            <button class="stage-chip is-active" data-bohr="0">Normal (P50 ≈ 27)</button>
            <button class="stage-chip" data-bohr="10">Right (Exercise / ↓pH)</button>
          </div>
        </div>
        <div class="phys-lab-body">
          <div class="phys-canvas-wrap"><canvas class="phys-canvas" width="560" height="290"></canvas></div>
          <div class="phys-ctrl-panel">
            <div class="phys-kpi-grid">
              <div class="phys-kpi"><span class="phys-kpi-val" data-k="p50">27</span><span class="phys-kpi-lbl">P50 (mmHg)</span></div>
              <div class="phys-kpi"><span class="phys-kpi-val" data-k="s40">75%</span><span class="phys-kpi-lbl">Sat @ 40 mmHg</span></div>
            </div>
            <label class="phys-slider-row">
              <span class="phys-slider-head"><span>Curve Shift (CADET ↔ Left)</span><strong data-v="shift">0 mmHg</strong></span>
              <input type="range" min="-12" max="16" step="1" value="0" data-s="shift" />
            </label>
            <div class="phys-callout"><strong>CADET, face Right!</strong> ↑CO₂, ↑Acid (↓pH), ↑2,3-BPG, ↑Exercise, ↑Temp raise P50 so Hb unloads O₂ more easily to active tissues.</div>
          </div>
        </div>
      </div>
    `;
    const canvas = container.querySelector('canvas');
    const sat = (po2, p50) => {
      const n = 2.7;
      return (Math.pow(po2, n) / (Math.pow(po2, n) + Math.pow(p50, n))) * 100;
    };
    redraw = () => {
      const c = getThemeColors();
      const p50 = 27 + state.shift;
      container.querySelector('[data-k="p50"]').textContent = `${p50.toFixed(0)}`;
      container.querySelector('[data-k="s40"]').textContent = `${sat(40, p50).toFixed(0)}%`;
      container.querySelector('[data-v="shift"]').textContent = `${state.shift >= 0 ? '+' : ''}${state.shift} mmHg`;
      const { ctx, W, H } = prepHiDpiCanvas(canvas, 560, 290);
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = c.bg; ctx.fillRect(0, 0, W, H);
      const padL = 46, padR = 20, padT = 20, padB = 34;
      const toX = p => padL + (p / 100) * (W - padL - padR);
      const toY = s => padT + ((100 - s) / 100) * (H - padT - padB);
      ctx.strokeStyle = c.grid;
      for (const s of [25, 50, 75, 100]) {
        ctx.beginPath(); ctx.moveTo(padL, toY(s)); ctx.lineTo(W - padR, toY(s)); ctx.stroke();
        ctx.fillStyle = c.muted; ctx.font = '11px IBM Plex Mono, monospace';
        ctx.fillText(`${s}%`, 8, toY(s) + 4);
      }
      ctx.setLineDash([5, 5]); ctx.strokeStyle = c.muted; ctx.lineWidth = 2;
      ctx.beginPath();
      for (let p = 0; p <= 100; p += 2) {
        if (p === 0) ctx.moveTo(toX(p), toY(sat(p, 27)));
        else ctx.lineTo(toX(p), toY(sat(p, 27)));
      }
      ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = c.accent; ctx.lineWidth = 3;
      ctx.beginPath();
      for (let p = 0; p <= 100; p += 2) {
        if (p === 0) ctx.moveTo(toX(p), toY(sat(p, p50)));
        else ctx.lineTo(toX(p), toY(sat(p, p50)));
      }
      ctx.stroke();
      ctx.setLineDash([4, 4]); ctx.strokeStyle = c.ochre; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(toX(p50), toY(50)); ctx.lineTo(toX(p50), H - padB); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = c.ochre;
      ctx.beginPath(); ctx.arc(toX(p50), toY(50), 5.5, 0, Math.PI * 2); ctx.fill();
      ctx.font = '11px IBM Plex Mono, monospace';
      ctx.fillText(`P50 ≈ ${p50.toFixed(0)}`, toX(p50) + 8, toY(50) + 14);
      ctx.fillStyle = c.muted; ctx.fillText('PO₂ (mmHg)', W / 2 - 30, H - 10);
    };
    container.querySelector('[data-s="shift"]').addEventListener('input', e => {
      state.shift = parseFloat(e.target.value); redraw();
    });
    container.querySelectorAll('[data-bohr]').forEach(btn => btn.addEventListener('click', () => {
      state.shift = parseFloat(btn.dataset.bohr);
      container.querySelector('[data-s="shift"]').value = state.shift;
      container.querySelectorAll('[data-bohr]').forEach(b => b.classList.toggle('is-active', b === btn));
      redraw();
    }));
    redraw();
  }

  return () => window.removeEventListener('med:settingschange', onTheme);
}
