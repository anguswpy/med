// VisualizeBiology-inspired Interactive Kidney & Nephron Simulator
// Integrated into MEDU1110 "07 Urogenital -> Simulators"

let kidneyRaf = null;

export function stopKidneySim() {
  if (kidneyRaf) {
    cancelAnimationFrame(kidneyRaf);
    kidneyRaf = null;
  }
}

const CONDITIONS = {
  healthy: {
    label: 'Healthy Kidneys',
    map: 93, glucose: 5.5, adhBase: 2.2, aqpScale: 1.0, gfrScale: 1.0,
    leakProtein: false, leakBlood: false, ketones: false,
    desc: 'Normal autoregulation (GFR ~125 mL/min), 100% PCT glucose reabsorption, and balanced ADH-regulated collecting duct water permeability.'
  },
  dehydrated: {
    label: 'Dehydrated',
    map: 86, glucose: 5.5, adhBase: 7.5, aqpScale: 1.0, gfrScale: 0.94,
    leakProtein: false, leakBlood: false, ketones: false,
    desc: 'High plasma osmolality stimulates posterior pituitary ADH surge → maximal Aquaporin-2 insertion → concentrated, dark-amber urine.'
  },
  overhydrated: {
    label: 'Overhydrated',
    map: 96, glucose: 5.4, adhBase: 0.2, aqpScale: 1.0, gfrScale: 1.03,
    leakProtein: false, leakBlood: false, ketones: false,
    desc: 'Hypotonic plasma suppresses ADH → Aquaporin-2 channels withdrawn → collecting duct impermeable to water → pale, dilute, high-volume urine.'
  },
  diabetes: {
    label: 'Diabetes Mellitus',
    map: 98, glucose: 18.0, adhBase: 3.5, aqpScale: 1.0, gfrScale: 1.05,
    leakProtein: false, leakBlood: false, ketones: true,
    desc: 'Blood glucose exceeds the ~10 mmol/L (180 mg/dL) renal threshold → SGLT2 transporters saturate (Tm ≈ 2.1 mmol/min) → glucosuria &amp; osmotic diuresis.'
  },
  di: {
    label: 'Diabetes Insipidus (No ADH)',
    map: 88, glucose: 5.5, adhBase: 0.0, aqpScale: 1.0, gfrScale: 0.98,
    leakProtein: false, leakBlood: false, ketones: false,
    desc: 'Absent pituitary ADH prevents Aquaporin-2 insertion → massive polyuria (>4 L/day) with persistently dilute urine (<150 mOsm/kg).'
  },
  ndi: {
    label: 'Nephrogenic DI (ADH Resistant)',
    map: 89, glucose: 5.5, adhBase: 8.0, aqpScale: 0.0, gfrScale: 0.98,
    leakProtein: false, leakBlood: false, ketones: false,
    desc: 'Plasma ADH is high, but collecting duct V2 receptors/AQP2 fail to respond → polyuria and dilute urine despite elevated ADH.'
  },
  gn: {
    label: 'Glomerulonephritis',
    map: 118, glucose: 5.5, adhBase: 3.0, aqpScale: 1.0, gfrScale: 0.52,
    leakProtein: true, leakBlood: true, ketones: false,
    desc: 'Inflamed glomerular basement membrane &amp; podocytes leak RBCs (hematuria) and albumin (proteinuria) into Bowman’s space; GFR drops.'
  },
  ckd: {
    label: 'CKD (Stage 4)',
    map: 128, glucose: 5.8, adhBase: 3.2, aqpScale: 0.7, gfrScale: 0.18,
    leakProtein: true, leakBlood: false, ketones: false,
    desc: 'Severe nephron loss reduces GFR to ~22 mL/min → impaired urea/creatinine clearance, proteinuria, and reduced concentrating ability.'
  },
  hemorrhage: {
    label: 'Hemorrhage (Low BP)',
    map: 62, glucose: 6.0, adhBase: 9.0, aqpScale: 1.0, gfrScale: 0.75,
    leakProtein: false, leakBlood: false, ketones: false,
    desc: 'MAP falls below the 80 mmHg autoregulation floor → glomerular capillary pressure &amp; GFR plummet (oliguria) while ADH surges to conserve water.'
  }
};

const STONES = [
  { id: 'puj', label: '1. PUJ', keys: ['renal pelvis', 'kidney'], note: '<strong>Pelvi-Ureteric Junction:</strong> Proximal obstruction → hydronephrosis and flank (loin) pain.' },
  { id: 'brim', label: '2. Pelvic Brim', keys: ['ureter', '*common iliac*'], note: '<strong>Pelvic Brim (Iliac Crossing):</strong> Ureter crosses anterior to common iliac bifurcation → loin-to-groin colic.' },
  { id: 'vuj', label: '3. VUJ (Narrowest)', keys: ['ureter', 'urinary bladder'], note: '<strong>Vesico-Ureteric Junction:</strong> Narrowest site; causes referred pain to groin/scrotum/labia + dysuria.' }
];

const QUIZ = [
  { q: 'Which Starling pressure drives glomerular ultrafiltration out of the capillary into Bowman’s space?', opts: ['Bowman’s capsule hydrostatic pressure (P_BC)', 'Glomerular capillary hydrostatic pressure (P_GC)', 'Plasma colloid osmotic pressure (π_GC)', 'Medullary interstitial pressure'], ans: 1, exp: 'Net Filtration Pressure = P_GC (~55 mmHg) − P_BC (~15 mmHg) − π_GC (~30 mmHg) ≈ +10 mmHg.' },
  { q: 'Where does ADH act to insert Aquaporin-2 water channels into the apical membrane?', opts: ['Proximal convoluted tubule', 'Thick ascending limb of Henle', 'Collecting duct principal cells', 'Glomerular podocytes'], ans: 2, exp: 'ADH binds V2 receptors on collecting duct principal cells → cAMP → AQP2 vesicle insertion.' },
  { q: 'How does the loop diuretic Furosemide increase urine output?', opts: ['Blocks SGLT2 in PCT', 'Blocks NKCC2 in the thick ascending limb, washing out the medullary gradient', 'Blocks V2 receptors directly', 'Dilates the efferent arteriole'], ans: 1, exp: 'Inhibiting NKCC2 in the thick ascending limb reduces medullary hypertonicity, impairing water reabsorption in the collecting duct.' },
  { q: 'Above roughly what blood glucose concentration does glucose begin appearing in urine (renal threshold)?', opts: ['4.0 mmol/L (72 mg/dL)', '5.5 mmol/L (100 mg/dL)', '10.0 mmol/L (180 mg/dL)', '22.0 mmol/L (400 mg/dL)'], ans: 2, exp: 'At ~10 mmol/L (180 mg/dL), filtered glucose begins exceeding PCT SGLT2 transport maximum (Tm ≈ 2.1 mmol/min).' },
  { q: 'Which anatomical constriction of the ureter is narrowest and most commonly traps renal calculi?', opts: ['Pelvi-ureteric junction (PUJ)', 'Pelvic brim (iliac crossing)', 'Vesico-ureteric junction (VUJ)', 'Renal hilum'], ans: 2, exp: 'The vesico-ureteric junction (VUJ) where the ureter pierces the bladder wall obliquely is the narrowest point.' }
];

function computeKidneyState(state) {
  const c = CONDITIONS[state.condKey] || CONDITIONS.healthy;

  let mapFactor = 1.0;
  if (state.mapMmHg < 80) mapFactor = Math.max(0.12, (state.mapMmHg - 35) / 45);
  else if (state.mapMmHg > 160) mapFactor = 1.0 + (state.mapMmHg - 160) * 0.006;

  const gfr = Math.max(8, Math.round(125 * mapFactor * c.gfrScale));
  const pGC = Math.round(55 * (state.mapMmHg < 80 ? state.mapMmHg / 80 : (state.mapMmHg > 160 ? 1 + (state.mapMmHg - 160) * 0.004 : 1)));
  const pBC = 15;
  const piGC = 30;
  const nfp = Math.max(1, pGC - pBC - piGC);

  const effAdh = Math.max(0, +(c.adhBase + state.adhOffset).toFixed(1));
  const aqpFrac = Math.min(1, (effAdh / 6.5)) * c.aqpScale;
  const aqpOpen = Math.round(aqpFrac * 6);

  const maxMedulla = state.furosemide ? 540 : Math.round(920 + Math.min(280, effAdh * 35));

  const gluFiltered = +((gfr / 1000) * state.glucoseMmol).toFixed(2);
  const gluTm = 2.1 * c.gfrScale;
  const gluReabs = +Math.min(gluFiltered, gluTm).toFixed(2);
  const gluExcreted = +Math.max(0, gluFiltered - gluReabs).toFixed(2);

  const osmoticLoad = gluExcreted > 0.05 ? 0.35 : 0;
  const furoFactor = state.furosemide ? 0.45 : 0;
  const effectivePerm = Math.max(0.05, aqpFrac * (1 - furoFactor));
  const urineOsm = Math.round(85 + effectivePerm * (maxMedulla - 110));
  const sg = (1.001 + (urineOsm / 1200) * 0.031).toFixed(3);

  const baseRate = (gfr / 125) * (0.45 + (1 - effectivePerm) * 5.2 + osmoticLoad * 4.5 + (state.furosemide ? 2.4 : 0));
  const urineRate = +Math.max(0.25, baseRate).toFixed(2);

  let urineColor = '#FDE047';
  let urineColorName = 'Straw yellow';
  if (c.leakBlood) {
    urineColor = '#E11D48';
    urineColorName = 'Smoky pink-red (hematuria)';
  } else if (urineOsm < 220) {
    urineColor = '#FEF9C3';
    urineColorName = 'Pale clear';
  } else if (urineOsm > 850) {
    urineColor = '#D97706';
    urineColorName = 'Deep amber (concentrated)';
  }

  return {
    cond: c,
    gfr, pGC, pBC, piGC, nfp,
    effAdh, aqpOpen, aqpFrac, maxMedulla,
    gluFiltered, gluReabs, gluExcreted,
    urineOsm, sg, urineRate,
    urineColor, urineColorName,
    dipGlucose: gluExcreted > 0.05 ? '+++ Positive' : 'Negative',
    dipProtein: c.leakProtein ? '++ Positive' : 'Negative',
    dipBlood: c.leakBlood ? '+++ Positive' : 'Negative',
    dipKetones: c.ketones ? '++ Positive' : 'Negative',
    dipPh: state.condKey === 'diabetes' ? '5.2 (Acidic)' : '6.0 (Normal)'
  };
}

export function renderKidneySim(containerEl, viewer) {
  stopKidneySim();

  const state = {
    mode: 'simulate',
    unit: 'SI',
    view: 'nephron',
    panelTab: 'controls',
    graphTab: 'nephron',
    condKey: 'healthy',
    mapMmHg: 93,
    glucoseMmol: 5.5,
    adhOffset: 0,
    furosemide: false,
    stoneId: 'puj',
    notebook: [],
    quiz: { idx: 0, selected: null, score: 0, answeredCount: 0 }
  };

  const fmtP = (mmhg) => (state.unit === 'SI' ? `${(mmhg * 0.1333).toFixed(1)} kPa` : `${mmhg} mmHg`);
  const fmtGlu = (mmol) => (state.unit === 'SI' ? `${mmol.toFixed(1)} mmol/L` : `${Math.round(mmol * 18)} mg/dL`);

  const sync3D = () => {
    if (!viewer) return;
    const show = state.mode !== 'experiment';
    viewer.showLabels = show;
    viewer.pinsEnabled = show;

    viewer.clearGuidedDissection();
    viewer.setLayers(['visceral', 'cardiovascular', 'skeleton'], ['skeleton'], []);
    if (state.view === 'stones') {
      const curStone = STONES.find((s) => s.id === state.stoneId) || STONES[0];
      viewer.showOnlyFromLayer = new Map([
        ['visceral', new Set(['kidney', 'renal pelvis', 'ureter', 'urinary bladder'])],
        ['cardiovascular', new Set(['*common iliac*'])]
      ]);
      viewer.spotlightKeys(curStone.keys, [0.16, 0.04, 0.56], false);
    } else {
      viewer.showOnlyFromLayer = new Map([
        ['visceral', new Set(['kidney', 'renal pelvis', 'ureter', 'urinary bladder'])],
        ['cardiovascular', new Set(['*renal artery*', '*renal vein*'])]
      ]);
      viewer.spotlightKeys(['kidney', 'renal pelvis', 'ureter', 'urinary bladder'], [0.16, 0.04, 0.56], false);
    }
    if (show) viewer.setPinsFromKeys(['kidney', 'ureter', 'urinary bladder']);
    viewer._needsRender = true;
  };

  const render = () => {
    stopKidneySim();
    sync3D();
    const k = computeKidneyState(state);

    containerEl.innerHTML = `
      <div class="lab-card">
        <div class="lab-cmd-bar">
          <div class="lab-mode-tabs" role="tablist">
            <button type="button" data-kmode="simulate" class="${state.mode === 'simulate' ? 'active' : ''}">Simulate</button>
            <button type="button" data-kmode="experiment" class="${state.mode === 'experiment' ? 'active' : ''}">Experiment</button>
            <button type="button" data-kmode="quiz" class="${state.mode === 'quiz' ? 'active' : ''}">Quiz</button>
          </div>
          <div class="lab-unit-toggle" title="Toggle SI / US units">
            <button type="button" data-kunit="SI" class="${state.unit === 'SI' ? 'active' : ''}">SI</button>
            <button type="button" data-kunit="US" class="${state.unit === 'US' ? 'active' : ''}">US</button>
          </div>
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">
          <h3 style="margin:0;font-family:var(--font-display)">Kidney &amp; Nephron Simulator</h3>
          ${state.mode !== 'quiz' ? `
            <select id="ksim-cond" class="lab-select" aria-label="Kidney Condition">
              ${Object.entries(CONDITIONS).map(([id, v]) => `<option value="${id}" ${id === state.condKey ? 'selected' : ''}>${v.label}</option>`).join('')}
            </select>
          ` : ''}
        </div>

        <div id="ksim-body"></div>
      </div>
    `;

    containerEl.querySelectorAll('[data-kmode]').forEach((b) => {
      b.addEventListener('click', () => { state.mode = b.dataset.kmode; render(); });
    });
    containerEl.querySelectorAll('[data-kunit]').forEach((b) => {
      b.addEventListener('click', () => { state.unit = b.dataset.kunit; render(); });
    });
    containerEl.querySelector('#ksim-cond')?.addEventListener('change', (e) => {
      state.condKey = e.target.value;
      const c = CONDITIONS[state.condKey];
      state.mapMmHg = c.map;
      state.glucoseMmol = c.glucose;
      state.adhOffset = 0;
      state.furosemide = false;
      render();
    });

    const bodyEl = containerEl.querySelector('#ksim-body');
    if (state.mode === 'quiz') {
      _renderKidneyQuiz(bodyEl, state.quiz, render);
      return;
    }

    const curStone = STONES.find((s) => s.id === state.stoneId) || STONES[0];

    bodyEl.innerHTML = `
      <div class="kidney-view-tabs" role="tablist">
        <button type="button" data-kview="kidney" class="${state.view === 'kidney' ? 'active' : ''}">Inside Kidney</button>
        <button type="button" data-kview="nephron" class="${state.view === 'nephron' ? 'active' : ''}">Nephron</button>
        <button type="button" data-kview="filter" class="${state.view === 'filter' ? 'active' : ''}">Filter</button>
        <button type="button" data-kview="duct" class="${state.view === 'duct' ? 'active' : ''}">Collecting Duct</button>
        <button type="button" data-kview="stones" class="${state.view === 'stones' ? 'active' : ''}">Ureteric Stones</button>
      </div>

      ${state.view === 'stones' ? `
        <div class="lab-phase-row" id="ksim-stones">
          ${STONES.map((s) => `<button type="button" data-sid="${s.id}" class="${s.id === curStone.id ? 'active' : ''}">${s.label}</button>`).join('')}
        </div>
        <div class="clinical-box" style="font-size:12px;margin-bottom:8px">
          ${curStone.note}<br><span class="badge-sys" style="margin-top:4px;display:inline-block">Referred Pain: Loin → Groin (T11–L2)</span>
        </div>
      ` : `
        <div class="lab-svg-box" style="padding:4px">
          <canvas id="ksim-main-canvas" class="kidney-canvas" width="420" height="215"></canvas>
        </div>
      `}

      <div class="lab-mode-tabs" style="margin:8px 0 6px">
        <button type="button" data-kptab="controls" class="${state.panelTab === 'controls' ? 'active' : ''}">Controls</button>
        <button type="button" data-kptab="urine" class="${state.panelTab === 'urine' ? 'active' : ''}">Urine &amp; Dipstick</button>
        <button type="button" data-kptab="graphs" class="${state.panelTab === 'graphs' ? 'active' : ''}">Graphs</button>
      </div>

      <div id="ksim-subpanel"></div>
      ${state.mode === 'experiment' ? `
        <div style="margin-top:6px">
          <button type="button" class="btn-ghost" id="ksim-record" style="padding:4px 10px;font-size:11.5px">Record Measurement</button>
          ${_renderNotebookHtml(state.notebook)}
        </div>
      ` : ''}
    `;

    bodyEl.querySelectorAll('[data-kview]').forEach((b) => {
      b.addEventListener('click', () => { state.view = b.dataset.kview; render(); });
    });
    bodyEl.querySelectorAll('[data-sid]').forEach((b) => {
      b.addEventListener('click', () => { state.stoneId = b.dataset.sid; render(); });
    });
    bodyEl.querySelectorAll('[data-kptab]').forEach((b) => {
      b.addEventListener('click', () => { state.panelTab = b.dataset.kptab; render(); });
    });

    const subEl = bodyEl.querySelector('#ksim-subpanel');
    if (state.panelTab === 'controls') {
      subEl.innerHTML = `
        <div class="kidney-actions">
          <button type="button" class="btn-ghost" data-kact="water">Drink 1 L</button>
          <button type="button" class="btn-ghost" data-kact="salt">Salty Snack</button>
          <button type="button" class="btn-ghost" data-kact="sugar">Sugary Drink</button>
          <button type="button" class="btn-ghost" data-kact="exercise">Exercise</button>
          <button type="button" class="btn-ghost ${state.furosemide ? 'active' : ''}" data-kact="furo">Furosemide</button>
          <button type="button" class="btn-ghost" data-kact="reset">Reset</button>
        </div>
        <div style="margin:6px 0">
          <div style="display:flex;justify-content:space-between;font-size:11.5px;margin-bottom:2px">
            <span>Mean Arterial Pressure: <strong id="ksim-map-val">${fmtP(state.mapMmHg)}</strong></span>
            <span class="muted">Autoreg: ${fmtP(80)}–${fmtP(160)}</span>
          </div>
          <input type="range" id="ksim-map" min="40" max="180" value="${state.mapMmHg}" style="width:100%;accent-color:var(--accent)" />
          <div style="display:flex;justify-content:space-between;font-size:11.5px;margin:4px 0 2px">
            <span>Blood Glucose: <strong id="ksim-glu-val">${fmtGlu(state.glucoseMmol)}</strong></span>
            <span class="muted">Threshold: ${fmtGlu(10)}</span>
          </div>
          <input type="range" id="ksim-glu" min="3" max="25" step="0.5" value="${state.glucoseMmol}" style="width:100%;accent-color:var(--accent)" />
        </div>
        <div class="lab-metrics-grid">
          <div class="lab-metric-pill"><span>GFR</span><strong id="ksim-m-gfr">${k.gfr} mL/min</strong></div>
          <div class="lab-metric-pill"><span>Urine Rate</span><strong id="ksim-m-rate">${k.urineRate} mL/min</strong></div>
          <div class="lab-metric-pill"><span>Urine Osmolarity</span><strong id="ksim-m-osm">${k.urineOsm} mOsm/kg</strong></div>
          <div class="lab-metric-pill"><span>Plasma ADH</span><strong id="ksim-m-adh">${k.effAdh} pg/mL</strong></div>
          <div class="lab-metric-pill"><span>AQP2 Channels</span><strong id="ksim-m-aqp">${k.aqpOpen} / 6 open</strong></div>
          <div class="lab-metric-pill"><span>Glucose Excreted</span><strong id="ksim-m-glu">${k.gluExcreted} mmol/min</strong></div>
        </div>
        <div class="clinical-box" id="ksim-note" style="font-size:12px;margin-top:6px">
          <strong>${k.cond.label}:</strong> ${k.cond.desc}
        </div>
      `;

      const updateInPlace = () => {
        const nk = computeKidneyState(state);
        const set = (id, txt) => { const el = subEl.querySelector(id); if (el) el.textContent = txt; };
        set('#ksim-map-val', fmtP(state.mapMmHg));
        set('#ksim-glu-val', fmtGlu(state.glucoseMmol));
        set('#ksim-m-gfr', `${nk.gfr} mL/min`);
        set('#ksim-m-rate', `${nk.urineRate} mL/min`);
        set('#ksim-m-osm', `${nk.urineOsm} mOsm/kg`);
        set('#ksim-m-adh', `${nk.effAdh} pg/mL`);
        set('#ksim-m-aqp', `${nk.aqpOpen} / 6 open`);
        set('#ksim-m-glu', `${nk.gluExcreted} mmol/min`);
      };

      subEl.querySelector('#ksim-map')?.addEventListener('input', (e) => {
        state.mapMmHg = parseInt(e.target.value, 10);
        updateInPlace();
      });
      subEl.querySelector('#ksim-glu')?.addEventListener('input', (e) => {
        state.glucoseMmol = parseFloat(e.target.value);
        updateInPlace();
      });
      subEl.querySelectorAll('[data-kact]').forEach((b) => {
        b.addEventListener('click', () => {
          const act = b.dataset.kact;
          if (act === 'water') state.adhOffset = Math.max(-5, state.adhOffset - 2.0);
          else if (act === 'salt') state.adhOffset = Math.min(6, state.adhOffset + 2.2);
          else if (act === 'sugar') state.glucoseMmol = Math.min(25, state.glucoseMmol + 4.5);
          else if (act === 'exercise') { state.adhOffset = Math.min(6, state.adhOffset + 3.0); state.mapMmHg = Math.min(180, state.mapMmHg + 12); }
          else if (act === 'furo') state.furosemide = !state.furosemide;
          else if (act === 'reset') {
            const c = CONDITIONS[state.condKey];
            state.mapMmHg = c.map; state.glucoseMmol = c.glucose; state.adhOffset = 0; state.furosemide = false;
          }
          render();
        });
      });
    } else if (state.panelTab === 'urine') {
      subEl.innerHTML = `
        <div class="kidney-beaker-row">
          <div class="kidney-beaker">
            <div class="kidney-beaker-liquid" style="height:${Math.min(90, Math.max(20, Math.round(k.urineRate * 16)))}%;background:${k.urineColor}"></div>
          </div>
          <div style="flex:1;font-size:12px">
            <strong>Urine Sample: ${k.urineColorName}</strong>
            <div class="muted">${k.urineOsm} mOsm/kg · SG ${k.sg} · ${k.urineRate} mL/min</div>
            <div class="kidney-dipstick">
              <span class="kidney-dip-pad ${k.gluExcreted > 0.05 ? 'pos' : ''}">Glucose: ${k.dipGlucose}</span>
              <span class="kidney-dip-pad ${k.cond.leakProtein ? 'pos' : ''}">Protein: ${k.dipProtein}</span>
              <span class="kidney-dip-pad ${k.cond.leakBlood ? 'pos' : ''}">Blood: ${k.dipBlood}</span>
              <span class="kidney-dip-pad ${k.cond.ketones ? 'pos' : ''}">Ketones: ${k.dipKetones}</span>
              <span class="kidney-dip-pad">pH: ${k.dipPh}</span>
              <span class="kidney-dip-pad">SG: ${k.sg}</span>
            </div>
          </div>
        </div>
        <table class="kidney-table">
          <thead><tr><th>Substance</th><th>Plasma</th><th>Filtrate</th><th>Urine</th></tr></thead>
          <tbody>
            <tr><td>Glucose</td><td>${fmtGlu(state.glucoseMmol)}</td><td>${fmtGlu(state.glucoseMmol)}</td><td>${k.gluExcreted > 0.05 ? fmtGlu(state.glucoseMmol * 1.4) : '0'}</td></tr>
            <tr><td>Urea</td><td>5.0 mmol/L</td><td>5.0 mmol/L</td><td>${Math.round(k.urineOsm * 0.38)} mmol/L</td></tr>
            <tr><td>Sodium</td><td>142 mmol/L</td><td>142 mmol/L</td><td>${state.furosemide ? '165' : '85'} mmol/L</td></tr>
            <tr><td>Protein</td><td>70 g/L</td><td>${k.cond.leakProtein ? '4.2 g/L' : '≈ 0'}</td><td>${k.cond.leakProtein ? '3.8 g/L' : '≈ 0'}</td></tr>
            <tr><td>Cells</td><td>RBC, WBC</td><td>${k.cond.leakBlood ? 'RBCs' : 'None'}</td><td>${k.cond.leakBlood ? 'RBCs' : 'None'}</td></tr>
          </tbody>
        </table>
      `;
    } else {
      subEl.innerHTML = `
        <div class="lab-phase-row" style="margin-bottom:6px">
          <button type="button" data-kgraph="nephron" class="${state.graphTab === 'nephron' ? 'active' : ''}">Nephron Osmolality</button>
          <button type="button" data-kgraph="glucose" class="${state.graphTab === 'glucose' ? 'active' : ''}">Glucose Tm</button>
          <button type="button" data-kgraph="pressure" class="${state.graphTab === 'pressure' ? 'active' : ''}">BP Autoregulation</button>
        </div>
        <div class="lab-svg-box" style="padding:4px">
          <canvas id="ksim-graph-canvas" width="380" height="140" style="width:100%;height:140px;display:block"></canvas>
        </div>
      `;
      subEl.querySelectorAll('[data-kgraph]').forEach((b) => {
        b.addEventListener('click', () => { state.graphTab = b.dataset.kgraph; render(); });
      });
      _drawKidneyGraph(subEl.querySelector('#ksim-graph-canvas'), state, k, fmtP, fmtGlu);
    }

    bodyEl.querySelector('#ksim-record')?.addEventListener('click', () => {
      const nk = computeKidneyState(state);
      state.notebook.push({
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        condition: nk.cond.label + (state.furosemide ? ' + Furosemide' : ''),
        reading: `GFR ${nk.gfr}, Osm ${nk.urineOsm} mOsm/kg, Rate ${nk.urineRate} mL/min, AQP2 ${nk.aqpOpen}/6`
      });
      render();
    });
    _bindNotebookExport(bodyEl, state.notebook, 'kidney-lab-notebook.csv');

    const mainCanvas = bodyEl.querySelector('#ksim-main-canvas');
    if (mainCanvas) _startKidneyCanvas(mainCanvas, state, fmtP);
  };

  render();
}

function _startKidneyCanvas(canvas, state, fmtP) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;
  let t = 0;

  const isDark = () => document.documentElement.classList.contains('dark');

  const draw = () => {
    t += 0.025;
    const dark = isDark();
    const bgHex = dark ? '#0C1016' : '#EFEEE9';
    const inkHex = dark ? '#e2e8f0' : '#141A1F';
    const mutedHex = dark ? '#cbd5e1' : '#334155';
    const k = computeKidneyState(state);
    ctx.clearRect(0, 0, W, H);

    if (state.view === 'kidney') {
      ctx.fillStyle = bgHex;
      ctx.fillRect(0, 0, W, H);

      ctx.fillStyle = '#B91C1C';
      ctx.beginPath();
      ctx.ellipse(190, 108, 105, 84, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#FCA5A5';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ctx.fillStyle = bgHex;
      ctx.beginPath();
      ctx.ellipse(275, 108, 36, 46, 0, 0, Math.PI * 2);
      ctx.fill();

      const pyrs = [
        [155, 58, -0.5], [120, 88, -0.15], [120, 128, 0.15], [155, 158, 0.5], [202, 48, -1.1], [202, 168, 1.1]
      ];
      ctx.fillStyle = '#7F1D1D';
      for (const [px, py, rot] of pyrs) {
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(rot);
        ctx.beginPath();
        ctx.moveTo(-18, -12); ctx.lineTo(18, 0); ctx.lineTo(-18, 12); ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      ctx.strokeStyle = k.urineColor;
      ctx.lineWidth = 10;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(190, 108); ctx.quadraticCurveTo(255, 108, 285, 130); ctx.lineTo(295, 205);
      ctx.stroke();

      ctx.strokeStyle = '#EF4444'; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(225, 92); ctx.lineTo(395, 86); ctx.stroke();
      ctx.strokeStyle = '#3B82F6'; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(225, 104); ctx.lineTo(395, 104); ctx.stroke();

      for (let i = 0; i < 4; i++) {
        const u = (t * (0.4 + k.urineRate * 0.12) + i * 0.25) % 1;
        const ux = 285 + u * 10;
        const uy = 130 + u * 75;
        ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.arc(ux, uy, 3, 0, Math.PI * 2); ctx.fill();
      }

      ctx.fillStyle = inkHex;
      ctx.font = 'bold 10px sans-serif';
      ctx.fillText('Cortex', 108, 36);
      ctx.fillText('Medullary Pyramids', 8, 202);
      ctx.fillText('Renal Artery', 322, 78);
      ctx.fillText('Renal Vein', 322, 118);
      ctx.fillText('Renal Pelvis', 200, 136);
      ctx.fillText(`Ureter (${k.urineRate} mL/min)`, 304, 188);
    } else if (state.view === 'nephron') {
      ctx.fillStyle = dark ? '#161F2C' : '#E3E8EE';
      ctx.fillRect(0, 0, W, 92);
      const medGrad = ctx.createLinearGradient(0, 92, 0, H);
      medGrad.addColorStop(0, dark ? '#293548' : '#D5DCE4');
      medGrad.addColorStop(1, dark ? '#7c2d12' : '#D9A78B');
      ctx.fillStyle = medGrad;
      ctx.fillRect(0, 92, W, H - 92);

      ctx.strokeStyle = dark ? 'rgba(255,255,255,0.22)' : 'rgba(20,26,31,0.18)';
      ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(0, 92); ctx.lineTo(W, 92); ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = mutedHex; ctx.font = 'bold 10px sans-serif';
      ctx.fillText('CORTEX (300 mOsm/kg)', 10, 16);
      ctx.fillText('MEDULLA', 10, 108);
      ctx.font = '9.5px sans-serif';
      ctx.fillText(`300 → ${k.maxMedulla} mOsm/kg`, 10, 121);

      ctx.strokeStyle = '#F59E0B'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(54, 52, 18, 0.3, Math.PI * 1.85); ctx.stroke();
      ctx.fillStyle = '#EF4444';
      ctx.beginPath(); ctx.arc(54, 52, 11, 0, Math.PI * 2); ctx.fill();

      ctx.strokeStyle = '#38BDF8'; ctx.lineWidth = 7; ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(72, 52);
      ctx.bezierCurveTo(95, 32, 115, 72, 140, 52);
      ctx.lineTo(148, 188);
      ctx.quadraticCurveTo(176, 206, 204, 188);
      ctx.lineTo(212, 52);
      ctx.bezierCurveTo(235, 34, 260, 68, 290, 52);
      ctx.lineTo(310, 52);
      ctx.lineTo(310, 198);
      ctx.stroke();

      const pts = [[72,52],[106,52],[140,52],[148,140],[176,196],[208,140],[212,52],[258,52],[310,52],[310,130],[310,196]];
      for (let i = 0; i < 6; i++) {
        const u = (t * 0.35 + i / 6) % 1;
        const idx = Math.min(pts.length - 2, Math.floor(u * (pts.length - 1)));
        const frac = u * (pts.length - 1) - idx;
        const px = pts[idx][0] + (pts[idx + 1][0] - pts[idx][0]) * frac;
        const py = pts[idx][1] + (pts[idx + 1][1] - pts[idx][1]) * frac;
        ctx.fillStyle = idx >= 8 ? k.urineColor : '#FEF08A';
        ctx.beginPath(); ctx.arc(px, py, 3.8, 0, Math.PI * 2); ctx.fill();
      }

      ctx.fillStyle = dark ? '#93C5FD' : '#1D4ED8'; ctx.font = '9.5px sans-serif';
      ctx.fillText('H₂O out', 102, 148);
      ctx.fillStyle = dark ? '#FCD34D' : '#9A6316';
      ctx.fillText(state.furosemide ? 'NKCC2 BLOCKED' : 'Na⁺Cl⁻ out', 218, 148);
      ctx.fillStyle = dark ? '#34D399' : '#1B6B56';
      ctx.fillText(`AQP2: ${k.aqpOpen}/6`, 322, 142);
      ctx.fillText(`Urine: ${k.urineOsm}`, 322, 196);
      ctx.fillStyle = inkHex;
      ctx.fillText('PCT', 96, 36);
      ctx.fillText('DCT', 248, 36);
      ctx.fillText('Collecting Duct', 318, 52);
    } else if (state.view === 'filter') {
      ctx.fillStyle = bgHex; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = 'rgba(220, 38, 38, 0.25)'; ctx.fillRect(0, 0, W, 76);
      ctx.fillStyle = '#F59E0B'; ctx.fillRect(0, 86, W, 10);
      ctx.fillStyle = '#FCA5A5';
      for (let x = 10; x < W; x += 38) ctx.fillRect(x, 76, 26, 8);
      ctx.fillStyle = '#A855F7';
      for (let x = 16; x < W; x += 36) ctx.fillRect(x, 98, 22, 12);
      ctx.fillStyle = 'rgba(56, 189, 248, 0.14)'; ctx.fillRect(0, 112, W, H - 112);

      for (let i = 0; i < 8; i++) {
        const u = (t * (0.4 + k.gfr / 250) + i * 0.125) % 1;
        const x = 35 + i * 48;
        const y = 30 + u * 165;
        ctx.fillStyle = i % 2 === 0 ? '#38BDF8' : '#34D399';
        ctx.beginPath(); ctx.arc(x, y, 4, 0, Math.PI * 2); ctx.fill();
      }
      for (let i = 0; i < 3; i++) {
        const x = ((t * 50 + i * 140) % (W + 20)) - 10;
        const leakY = k.cond.leakBlood && i === 1 ? 38 + ((t * 35) % 140) : 38;
        ctx.fillStyle = '#EF4444';
        ctx.beginPath(); ctx.ellipse(x, leakY, 12, 7, 0, 0, Math.PI * 2); ctx.fill();
      }

      ctx.fillStyle = inkHex; ctx.font = 'bold 10px sans-serif';
      ctx.fillText('Glomerular Capillary (RBCs & Albumin)', 10, 16);
      ctx.fillText('Podocyte Slits & Basement Membrane', 10, 126);
      ctx.fillText(`Bowman's Space · GFR ${k.gfr} mL/min`, 10, 185);
      ctx.fillStyle = dark ? '#FCD34D' : '#9A6316';
      ctx.fillText(`NFP = ${fmtP(k.pGC)} − ${fmtP(k.pBC)} − ${fmtP(k.piGC)} = ${fmtP(k.nfp)}`, 10, 204);
    } else if (state.view === 'duct') {
      ctx.fillStyle = bgHex; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = 'rgba(56, 189, 248, 0.2)'; ctx.fillRect(0, 0, 115, H);
      ctx.fillStyle = 'rgba(251, 191, 36, 0.16)'; ctx.fillRect(120, 18, 175, H - 36);
      ctx.strokeStyle = '#F59E0B'; ctx.lineWidth = 2; ctx.strokeRect(120, 18, 175, H - 36);
      ctx.fillStyle = 'rgba(185, 28, 28, 0.24)'; ctx.fillRect(300, 0, W - 300, H);

      for (let i = 0; i < 6; i++) {
        const isOpen = i < k.aqpOpen;
        const y = 36 + i * 28;
        ctx.fillStyle = isOpen ? '#10B981' : '#64748B';
        ctx.fillRect(isOpen ? 115 : 165, y - 5, 14, 10);
        if (isOpen) {
          const wx = 40 + ((t * 95 + i * 35) % 290);
          ctx.fillStyle = '#38BDF8';
          ctx.beginPath(); ctx.arc(wx, y, 4, 0, Math.PI * 2); ctx.fill();
        }
      }

      if (k.effAdh > 0.2) {
        ctx.fillStyle = '#C084FC';
        for (let i = 0; i < 3; i++) {
          ctx.beginPath(); ctx.arc(298, 60 + i * 45, 5.5, 0, Math.PI * 2); ctx.fill();
        }
      }

      ctx.fillStyle = inkHex; ctx.font = 'bold 10px sans-serif';
      ctx.fillText('Tubule Lumen', 14, 16);
      ctx.fillText(`Principal Cell (${k.aqpOpen}/6 AQP2)`, 136, 14);
      ctx.fillText('Salty Medulla', 318, 16);
      ctx.fillStyle = dark ? '#C084FC' : '#7E22CE';
      ctx.fillText(`ADH ${k.effAdh} pg/mL`, 312, 198);
      ctx.fillStyle = dark ? '#38BDF8' : '#0369A1';
      ctx.fillText(`Urine ${k.urineOsm} mOsm`, 12, 198);
    }

    kidneyRaf = requestAnimationFrame(draw);
  };

  kidneyRaf = requestAnimationFrame(draw);
}

function _drawKidneyGraph(canvas, state, k, fmtP, fmtGlu) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;
  const dark = document.documentElement.classList.contains('dark');
  const titleInk = dark ? '#cbd5e1' : '#334155';
  const lblInk = dark ? '#94a3b8' : '#475569';
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = dark ? '#0C1016' : '#EFEEE9';
  ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = dark ? 'rgba(148,163,184,0.25)' : 'rgba(20,26,31,0.20)';
  ctx.beginPath(); ctx.moveTo(36, 16); ctx.lineTo(36, H - 22); ctx.lineTo(W - 14, H - 22); ctx.stroke();

  if (state.graphTab === 'nephron') {
    ctx.fillStyle = titleInk; ctx.font = '10px sans-serif';
    ctx.fillText('Osmolality along Nephron (mOsm/kg)', 42, 14);
    const segs = [
      { lbl: 'PCT', v: 300 },
      { lbl: 'Loop', v: k.maxMedulla },
      { lbl: 'TAL', v: 120 },
      { lbl: 'DCT', v: 100 },
      { lbl: 'Urine', v: k.urineOsm }
    ];
    ctx.strokeStyle = '#38BDF8'; ctx.lineWidth = 2.4; ctx.beginPath();
    segs.forEach((s, i) => {
      const x = 52 + i * 74;
      const y = H - 24 - (s.v / 1300) * (H - 44);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();
    segs.forEach((s, i) => {
      const x = 52 + i * 74;
      const y = H - 24 - (s.v / 1300) * (H - 44);
      ctx.fillStyle = '#F59E0B'; ctx.beginPath(); ctx.arc(x, y, 4, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = lblInk; ctx.font = '9px sans-serif';
      ctx.fillText(s.lbl, x - 12, H - 8);
      ctx.fillText(String(s.v), x - 10, y - 7);
    });
  } else if (state.graphTab === 'glucose') {
    ctx.fillStyle = titleInk; ctx.font = '10px sans-serif';
    ctx.fillText(`Glucose Filtration vs Reabsorption (Now: ${fmtGlu(state.glucoseMmol)})`, 42, 14);
    ctx.strokeStyle = '#38BDF8'; ctx.lineWidth = 2; ctx.beginPath();
    ctx.moveTo(36, H - 22); ctx.lineTo(W - 18, 22); ctx.stroke();
    ctx.strokeStyle = '#10B981'; ctx.lineWidth = 2; ctx.beginPath();
    ctx.moveTo(36, H - 22); ctx.lineTo(160, 62); ctx.lineTo(W - 18, 62); ctx.stroke();
    ctx.strokeStyle = '#EF4444'; ctx.lineWidth = 2; ctx.beginPath();
    ctx.moveTo(36, H - 22); ctx.lineTo(160, H - 22); ctx.lineTo(W - 18, 62); ctx.stroke();

    const gx = 36 + ((state.glucoseMmol - 3) / 22) * (W - 54);
    ctx.strokeStyle = '#F59E0B'; ctx.setLineDash([3, 3]);
    ctx.beginPath(); ctx.moveTo(gx, 18); ctx.lineTo(gx, H - 22); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = lblInk; ctx.font = '9px sans-serif';
    ctx.fillText('Threshold ~10 mmol/L', 132, H - 8);
  } else {
    ctx.fillStyle = titleInk; ctx.font = '10px sans-serif';
    ctx.fillText(`GFR vs Mean Arterial Pressure (Now: ${fmtP(state.mapMmHg)}, ${k.gfr} mL/min)`, 42, 14);
    const yPlateau = H - 24 - (125 / 150) * (H - 46);
    ctx.fillStyle = 'rgba(16, 185, 129, 0.14)';
    ctx.fillRect(128, 22, 175, H - 44);
    ctx.strokeStyle = '#10B981'; ctx.lineWidth = 2.2; ctx.beginPath();
    ctx.moveTo(36, H - 24); ctx.lineTo(128, yPlateau); ctx.lineTo(303, yPlateau); ctx.lineTo(W - 18, yPlateau - 12); ctx.stroke();
    const mx = 36 + ((state.mapMmHg - 40) / 140) * (W - 54);
    const my = H - 24 - (k.gfr / 150) * (H - 46);
    ctx.fillStyle = '#F59E0B'; ctx.beginPath(); ctx.arc(mx, my, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = lblInk; ctx.font = '9px sans-serif';
    ctx.fillText('Autoregulation Plateau', 160, H - 8);
  }
}

function _renderNotebookHtml(entries) {
  const rows = entries.length
    ? entries.map((e, i) => `<tr><td>${i + 1}</td><td>${e.time}</td><td>${e.condition}</td><td>${e.reading}</td></tr>`).join('')
    : `<tr><td colspan="4" class="muted" style="text-align:center;padding:8px">No measurements recorded yet.</td></tr>`;
  return `
    <div class="lab-notebook">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
        <strong style="font-size:12px">Lab Notebook (${entries.length})</strong>
        <button type="button" class="btn-ghost" id="lab-export-csv" style="padding:2px 8px;font-size:11px" ${entries.length ? '' : 'disabled'}>Export CSV</button>
      </div>
      <table class="lab-notebook-table">
        <thead><tr><th>#</th><th>Time</th><th>Condition</th><th>Reading</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  `;
}

function _bindNotebookExport(containerEl, entries, filename) {
  containerEl.querySelector('#lab-export-csv')?.addEventListener('click', () => {
    if (!entries.length) return;
    const header = 'Index,Time,Condition,Reading\n';
    const body = entries.map((e, i) => `${i + 1},"${e.time}","${e.condition.replace(/"/g, '""')}","${e.reading.replace(/"/g, '""')}"`).join('\n');
    const blob = new Blob([header + body], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename; a.click();
    URL.revokeObjectURL(url);
  });
}

function _renderKidneyQuiz(containerEl, quizState, onRerender) {
  const q = QUIZ[quizState.idx];
  const answered = quizState.selected !== null;
  const isCorrect = answered && quizState.selected === q.ans;
  containerEl.innerHTML = `
    <div class="lab-quiz-box">
      <div style="display:flex;justify-content:space-between;align-items:center;font-size:11.5px;margin-bottom:6px">
        <span class="badge-sys">Question ${quizState.idx + 1} / ${QUIZ.length}</span>
        <strong>Score: ${quizState.score} / ${quizState.answeredCount}</strong>
      </div>
      <p style="margin:0 0 8px;font-size:13px;font-weight:600">${q.q}</p>
      <div class="lab-quiz-opts">
        ${q.opts.map((opt, i) => {
          let cls = 'lab-quiz-opt';
          if (answered) {
            if (i === q.ans) cls += ' correct';
            else if (i === quizState.selected) cls += ' wrong';
          }
          return `<button type="button" class="${cls}" data-qopt="${i}" ${answered ? 'disabled' : ''}>${opt}</button>`;
        }).join('')}
      </div>
      ${answered ? `
        <div class="clinical-box ${isCorrect ? 'success' : ''}" style="margin-top:8px;font-size:12px">
          <strong>${isCorrect ? 'Correct!' : 'Not quite.'}</strong> ${q.exp}
        </div>
        <div style="margin-top:8px">
          <button type="button" class="btn-primary" id="ksim-qnext" style="padding:4px 12px;font-size:12px">
            ${quizState.idx + 1 < QUIZ.length ? 'Next Question →' : 'Restart Quiz'}
          </button>
        </div>
      ` : ''}
    </div>
  `;
  containerEl.querySelectorAll('[data-qopt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (quizState.selected !== null) return;
      const choice = parseInt(btn.dataset.qopt, 10);
      quizState.selected = choice;
      quizState.answeredCount += 1;
      if (choice === q.ans) quizState.score += 1;
      onRerender();
    });
  });
  containerEl.querySelector('#ksim-qnext')?.addEventListener('click', () => {
    if (quizState.idx + 1 < QUIZ.length) { quizState.idx += 1; quizState.selected = null; }
    else { quizState.idx = 0; quizState.selected = null; quizState.score = 0; quizState.answeredCount = 0; }
    onRerender();
  });
}
