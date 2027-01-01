import * as THREE from '../vendor/three/three.module.min.js';
import { renderKidneySim, stopKidneySim } from './kidney-sim.js';

export const LAB_SYSTEMS = new Set([
  'respiratory',
  'cardiovascular',
  'lymphatic',
  'nervous',
  'musculoskeletal',
  'digestive',
  'urogenital'
]);

let activeRaf = null;
let activeInterval = null;
let waveRaf = null;
let savedDiaphragmY = null;

export function stopActiveLab(viewer) {
  stopKidneySim();
  if (activeRaf) {
    cancelAnimationFrame(activeRaf);
    activeRaf = null;
  }
  if (waveRaf) {
    cancelAnimationFrame(waveRaf);
    waveRaf = null;
  }
  if (activeInterval) {
    clearInterval(activeInterval);
    activeInterval = null;
  }
  if (viewer) {
    viewer.resetPose?.();
    if (savedDiaphragmY !== null) {
      const list = viewer.meshIndex.get('diaphragm');
      if (list) list.forEach((m) => { m.position.y = savedDiaphragmY; });
      savedDiaphragmY = null;
    }
    viewer.guidedColorMap = new Map();
    viewer.translucentKeys = new Set();
    viewer.showOnlyFromLayer = null;
    viewer.guidedHideKeys.clear();
    viewer._needsRender = true;
  }
}

export function renderLab(systemId, containerEl, viewer) {
  stopActiveLab(viewer);
  if (systemId === 'respiratory') _renderRespiratoryLab(containerEl, viewer);
  else if (systemId === 'cardiovascular') _renderCardiovascularLab(containerEl, viewer);
  else if (systemId === 'lymphatic') _renderLymphaticLab(containerEl, viewer);
  else if (systemId === 'nervous') _renderNervousLab(containerEl, viewer);
  else if (systemId === 'musculoskeletal') _renderMusculoskeletalLab(containerEl, viewer);
  else if (systemId === 'digestive') _renderDigestiveLab(containerEl, viewer);
  else if (systemId === 'urogenital') _renderUrogenitalLab(containerEl, viewer);
}

/* ---------------- Shared Tri-Mode Workbench Helpers ---------------- */

function _createCommandBarHtml(mode, unit, showUnits = true) {
  return `
    <div class="lab-cmd-bar">
      <div class="lab-mode-tabs" role="tablist">
        <button type="button" data-lmode="simulate" class="${mode === 'simulate' ? 'active' : ''}">Simulate</button>
        <button type="button" data-lmode="experiment" class="${mode === 'experiment' ? 'active' : ''}">Experiment</button>
        <button type="button" data-lmode="quiz" class="${mode === 'quiz' ? 'active' : ''}">Quiz</button>
      </div>
      ${showUnits ? `
      <div class="lab-unit-toggle" title="Toggle SI / US units">
        <button type="button" data-lunit="SI" class="${unit === 'SI' ? 'active' : ''}">SI</button>
        <button type="button" data-lunit="US" class="${unit === 'US' ? 'active' : ''}">US</button>
      </div>` : ''}
    </div>
  `;
}

function _bindCommandBar(containerEl, state, onUpdate) {
  containerEl.querySelectorAll('[data-lmode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.mode = btn.dataset.lmode;
      onUpdate();
    });
  });
  containerEl.querySelectorAll('[data-lunit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.unit = btn.dataset.lunit;
      onUpdate();
    });
  });
}

function _applyScaffoldingForMode(viewer, mode) {
  if (!viewer) return;
  const show = mode !== 'experiment';
  viewer.showLabels = show;
  viewer.pinsEnabled = show;
  viewer._needsRender = true;
}

function _renderNotebookHtml(entries) {
  const rows = entries.length
    ? entries.map((e, i) => `<tr><td>${i + 1}</td><td>${e.time}</td><td>${e.condition}</td><td>${e.reading}</td></tr>`).join('')
    : `<tr><td colspan="4" class="muted" style="text-align:center;padding:8px">No measurements recorded yet. Adjust variables and click "Record Measurement".</td></tr>`;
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
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  });
}

function _renderQuizPanel(containerEl, questions, quizState, onRerender) {
  const q = questions[quizState.idx];
  const answered = quizState.selected !== null;
  const isCorrect = answered && quizState.selected === q.ans;
  containerEl.innerHTML += `
    <div class="lab-quiz-box">
      <div style="display:flex;justify-content:space-between;align-items:center;font-size:11.5px;margin-bottom:6px">
        <span class="badge-sys">Question ${quizState.idx + 1} / ${questions.length}</span>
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
        <div class="clinical-box" style="margin-top:8px;font-size:12px">
          <strong>${isCorrect ? 'Correct!' : 'Not quite.'}</strong> ${q.exp}
        </div>
        <div style="display:flex;gap:8px;margin-top:8px">
          <button type="button" class="btn-primary" id="lab-quiz-next" style="padding:4px 12px;font-size:12px">
            ${quizState.idx + 1 < questions.length ? 'Next Question →' : 'Restart Quiz'}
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

  containerEl.querySelector('#lab-quiz-next')?.addEventListener('click', () => {
    if (quizState.idx + 1 < questions.length) {
      quizState.idx += 1;
      quizState.selected = null;
    } else {
      quizState.idx = 0;
      quizState.selected = null;
      quizState.score = 0;
      quizState.answeredCount = 0;
    }
    onRerender();
  });
}

/* ---------------- 1. Cardiovascular Lab ---------------- */

function _renderCardiovascularLab(containerEl, viewer) {
  const CONDITIONS = {
    healthy: { label: 'Healthy', hr: 72, sv: 70, ef: 58, sbp: 120, dbp: 80, desc: 'Normal sinus rhythm, competent valves, and balanced preload/afterload.' },
    exercise: { label: 'Exercise', hr: 145, sv: 92, ef: 72, sbp: 155, dbp: 78, desc: 'Sympathetic surge increases heart rate, contractility (EF 72%), and venous return.' },
    htn: { label: 'Hypertension', hr: 78, sv: 64, ef: 54, sbp: 170, dbp: 105, desc: 'Elevated systemic vascular resistance (afterload) increases LV wall stress.' },
    as: { label: 'Aortic Stenosis', hr: 76, sv: 52, ef: 48, sbp: 102, dbp: 72, desc: 'Calcified aortic valve narrows outflow → crescendo-decrescendo systolic murmur &amp; narrow pulse pressure.' },
    mr: { label: 'Mitral Regurgitation', hr: 88, sv: 55, ef: 62, sbp: 112, dbp: 74, desc: 'Incompetent mitral valve leaks blood back into LA during systole → holosystolic murmur at apex.' },
    hf: { label: 'Heart Failure', hr: 98, sv: 42, ef: 32, sbp: 96, dbp: 68, desc: 'Reduced contractility (EF 32%) lowers stroke volume and cardiac output despite compensatory tachycardia.' },
    afib: { label: 'Atrial Fibrillation', hr: 118, sv: 58, ef: 50, sbp: 110, dbp: 76, desc: 'Irregularly irregular rhythm; loss of atrial kick reduces ventricular filling by ~20%.' }
  };

  const PHASES = [
    { id: 'atrial', label: '1. Atrial Systole', av: 'OPEN', sl: 'CLOSED', murmur: 'S4 gallop if stiff LV; Mitral/Tricuspid Stenosis accentuation.', desc: 'Atria contract to top up ventricular filling (20%). AV valves open; Semilunar closed.' },
    { id: 'isovol_c', label: '2. Isovol. Contraction (S1)', av: 'CLOSED', sl: 'CLOSED', murmur: 'S1 ("Lub") — mitral &amp; tricuspid closure.', desc: 'Ventricles contract; AV valves snap shut producing S1 ("Lub"). Papillary muscles tense.' },
    { id: 'ejection', label: '3. Ejection', av: 'CLOSED', sl: 'OPEN', murmur: 'Systolic murmurs: Aortic/Pulmonary Stenosis, Mitral/Tricuspid Regurgitation.', desc: 'Ventricular pressure exceeds aortic/pulmonary pressure; Semilunar valves open.' },
    { id: 'isovol_r', label: '4. Isovol. Relaxation (S2)', av: 'CLOSED', sl: 'CLOSED', murmur: 'S2 ("Dup") — aortic &amp; pulmonary valve closure.', desc: 'Ventricles relax; Semilunar valves snap shut producing S2 ("Dup").' },
    { id: 'filling', label: '5. Ventricular Filling', av: 'OPEN', sl: 'CLOSED', murmur: 'Diastolic murmurs: Aortic/Pulmonary Regurgitation, Mitral/Tricuspid Stenosis.', desc: 'AV valves open; blood flows passively from atria into ventricles.' }
  ];

  const AUSCULTATION = {
    aortic: { label: 'Aortic (2nd R ICS)', healthy: 'Crisp S2 > S1.', as: 'Harsh crescendo-decrescendo systolic murmur radiating to carotids.', mr: 'S1/S2 normal; murmur louder at apex.' },
    pulmonary: { label: 'Pulmonary (2nd L ICS)', healthy: 'Physiological split S2 on inspiration.', as: 'Transmitted systolic ejection murmur.', mr: 'Normal S2.' },
    tricuspid: { label: 'Tricuspid (4th L ICS)', healthy: 'Soft S1 > S2.', as: 'Quiet.', mr: 'Normal.' },
    mitral: { label: 'Mitral / Apex (5th L MCL)', healthy: 'Loud S1 ("Lub") > S2.', as: 'S4 gallop may be present.', mr: 'Holosystolic blowing murmur radiating to left axilla.' }
  };

  const DROP_PATH = [
    'SVC / IVC → Right Atrium (deoxygenated)',
    'Tricuspid Valve → Right Ventricle',
    'Pulmonary Valve → Pulmonary Trunk → Lungs (O₂ uptake)',
    'Pulmonary Veins → Left Atrium (oxygenated)',
    'Mitral (Bicuspid) Valve → Left Ventricle',
    'Aortic Valve → Ascending Aorta → Systemic Circulation'
  ];

  const QUIZ = [
    { q: 'Which heart sound is produced by closure of the mitral and tricuspid (AV) valves?', opts: ['S1 ("Lub")', 'S2 ("Dup")', 'S3 gallop', 'S4 gallop'], ans: 0, exp: 'S1 ("Lub") marks the start of ventricular systole when AV valves snap shut.' },
    { q: 'If Heart Rate is 80 bpm and Stroke Volume is 70 mL, what is Cardiac Output?', opts: ['4.2 L/min', '5.6 L/min', '6.4 L/min', '7.2 L/min'], ans: 1, exp: 'CO = HR × SV = 80 × 70 mL = 5,600 mL/min = 5.6 L/min.' },
    { q: 'Where is a mitral regurgitation murmur best heard with a stethoscope?', opts: ['2nd Right ICS', '2nd Left ICS', '4th Left ICS', '5th Left ICS, midclavicular line (Apex)'], ans: 3, exp: 'Mitral valve sounds radiate to the cardiac apex (5th left intercostal space, MCL) and left axilla.' }
  ];

  const state = {
    mode: 'simulate',
    unit: 'US',
    condKey: 'healthy',
    chartTab: 'ecg',
    hr: 72,
    idx: 1,
    speed: 1,
    ausc: 'mitral',
    dropStep: -1,
    notebook: [],
    quiz: { idx: 0, selected: null, score: 0, answeredCount: 0 }
  };

  viewer.clearGuidedDissection();
  viewer.setLayers(['cardiovascular'], [], []);
  viewer.showOnlyFromLayer = new Map([
    ['cardiovascular', new Set(['*atrium*', '*ventricle*', '*papillary*', '*leaflet*', '*valve*', 'ascending aorta', 'pulmonary trunk'])]
  ]);
  viewer.translucentKeys = new Set(['right atrium', 'left atrium', 'right ventricle', 'left ventricle']);
  viewer.focusByKeys(['anterior papillary muscle of right ventricle', 'anterior semilunar leaflet of pulmonary valve'], [0.06, 0.02, 0.36], false);

  const fmtP = (mmhg) => (state.unit === 'SI' ? `${(mmhg * 0.1333).toFixed(1)} kPa` : `${mmhg} mmHg`);

  const render = () => {
    if (activeInterval) {
      clearInterval(activeInterval);
      activeInterval = null;
    }
    _applyScaffoldingForMode(viewer, state.mode);
    const cond = CONDITIONS[state.condKey];

    containerEl.innerHTML = `
      <div class="lab-card">
        ${_createCommandBarHtml(state.mode, state.unit, true)}
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
          <h3 style="margin:0;font-family:var(--font-display)">Cardiac Cycle &amp; Output</h3>
          ${state.mode !== 'quiz' ? `<select id="lab-cv-cond" class="lab-select" aria-label="Condition">
            ${Object.entries(CONDITIONS).map(([k, v]) => `<option value="${k}" ${k === state.condKey ? 'selected' : ''}>${v.label}</option>`).join('')}
          </select>` : ''}
        </div>
        <div id="lab-cv-body"></div>
      </div>
    `;

    _bindCommandBar(containerEl, state, render);
    containerEl.querySelector('#lab-cv-cond')?.addEventListener('change', (e) => {
      state.condKey = e.target.value;
      state.hr = CONDITIONS[state.condKey].hr;
      render();
    });

    const bodyEl = containerEl.querySelector('#lab-cv-body');
    if (state.mode === 'quiz') {
      _renderQuizPanel(bodyEl, QUIZ, state.quiz, render);
      return;
    }

    const co = ((state.hr * cond.sv) / 1000).toFixed(1);
    const bpStr = `${fmtP(cond.sbp)} / ${fmtP(cond.dbp).split(' ')[0]}`;

    bodyEl.innerHTML = `
      ${state.mode === 'experiment' ? `
        <div class="clinical-box" style="font-size:12px;margin-bottom:8px">
          <strong>Experiment Mode:</strong> 3D labels are hidden. Adjust Heart Rate or switch Conditions, then record Cardiac Output &amp; BP into your Lab Notebook.
        </div>
      ` : ''}
      <div style="margin-bottom:6px">
        <div style="display:flex;justify-content:space-between;font-size:11.5px;margin-bottom:3px">
          <span>Heart Rate: <strong id="lab-cv-hr-val">${state.hr} bpm</strong></span>
          <div style="display:flex;gap:4px">
            <button type="button" class="btn-ghost" data-spd="1" style="padding:1px 6px;font-size:10.5px">1×</button>
            <button type="button" class="btn-ghost" data-spd="0.5" style="padding:1px 6px;font-size:10.5px">½×</button>
            <button type="button" class="btn-ghost" data-spd="0.25" style="padding:1px 6px;font-size:10.5px">¼×</button>
          </div>
        </div>
        <input type="range" id="lab-cv-hr" min="45" max="180" value="${state.hr}" style="width:100%;accent-color:var(--accent)" />
      </div>
      <div class="lab-metrics-grid">
        <div class="lab-metric-pill"><span>Cardiac Output</span><strong id="lab-cv-m-co">${co} L/min</strong></div>
        <div class="lab-metric-pill"><span>Stroke Vol / EF</span><strong>${cond.sv} mL (${cond.ef}%)</strong></div>
        <div class="lab-metric-pill"><span>Blood Pressure</span><strong>${bpStr}</strong></div>
        <div class="lab-metric-pill"><span>Condition</span><strong>${cond.label}</strong></div>
      </div>
      <div style="display:flex;gap:6px;margin:8px 0;flex-wrap:wrap">
        <button type="button" class="btn-primary" id="lab-cv-play" style="padding:4px 10px;font-size:11.5px">Play Cycle</button>
        <button type="button" class="btn-ghost" id="lab-cv-drop" style="padding:4px 10px;font-size:11.5px">Follow a Drop</button>
        ${state.mode === 'experiment' ? `<button type="button" class="btn-ghost" id="lab-cv-record" style="padding:4px 10px;font-size:11.5px">Record Measurement</button>` : ''}
      </div>
      ${state.dropStep >= 0 ? `
        <div class="clinical-box" style="font-size:11.5px;margin-bottom:8px">
          <strong>Blood Flow Step ${state.dropStep + 1}/${DROP_PATH.length}:</strong> ${DROP_PATH[state.dropStep]}
        </div>
      ` : ''}
      <div class="lab-phase-row" id="lab-cv-phases">
        ${PHASES.map((p, i) => `<button type="button" data-pidx="${i}" class="${i === state.idx ? 'active' : ''}">${p.label}</button>`).join('')}
      </div>
      <div class="lab-svg-box">
        <div class="lab-mode-tabs" style="margin-bottom:4px">
          <button type="button" data-cvchart="ecg" class="${state.chartTab !== 'pv' ? 'active' : ''}">Wiggers / ECG</button>
          <button type="button" data-cvchart="pv" class="${state.chartTab === 'pv' ? 'active' : ''}">PV Loop</button>
        </div>
        <canvas id="lab-cv-canvas" width="280" height="104" style="width:100%;height:104px;display:block"></canvas>
      </div>
      <div style="margin-top:6px">
        <span style="font-size:11px;color:var(--ink-muted)">Stethoscope Auscultation:</span>
        <div class="lab-ausc-row">
          ${Object.entries(AUSCULTATION).map(([k, v]) => `<button type="button" data-ausc="${k}" class="${k === state.ausc ? 'active' : ''}">${v.label.split(' ')[0]}</button>`).join('')}
        </div>
      </div>
      <div class="clinical-box" id="lab-cv-desc" style="font-size:12px;margin-top:6px"></div>
      ${state.mode === 'experiment' ? _renderNotebookHtml(state.notebook) : ''}
    `;

    const applyPhase = () => {
      const p = PHASES[state.idx];
      viewer.guidedColorMap = new Map();
      for (const m of viewer.allMeshes) {
        const k = m.userData.resolvedKey || '';
        if (k.includes('atrioventricular') || k.includes('mitral') || k.includes('tricuspid')) {
          viewer.guidedColorMap.set(m, new THREE.Color(p.av === 'OPEN' ? '#10B981' : '#EF4444'));
        } else if (k.includes('semilunar') || k.includes('pulmonary valve') || k.includes('aortic valve')) {
          viewer.guidedColorMap.set(m, new THREE.Color(p.sl === 'OPEN' ? '#10B981' : '#EF4444'));
        } else if (k.includes('papillary')) {
          viewer.guidedColorMap.set(m, new THREE.Color('#F59E0B'));
        }
      }
      viewer.applyVisibilityAndStyles();

      const auscInfo = AUSCULTATION[state.ausc];
      const auscText = auscInfo[state.condKey] || auscInfo.healthy;
      const desc = bodyEl.querySelector('#lab-cv-desc');
      if (desc) {
        desc.innerHTML = `<strong>${p.label}:</strong> ${p.desc}<br><span class="muted">AV: ${p.av} • Semilunar: ${p.sl}</span><br><strong>${auscInfo.label}:</strong> ${auscText}`;
      }
      const cur = bodyEl.querySelector('#lab-cv-cursor');
      if (cur) {
        const xs = [35, 78, 130, 185, 240];
        cur.setAttribute('x1', xs[state.idx]);
        cur.setAttribute('x2', xs[state.idx]);
      }
    };

    bodyEl.querySelector('#lab-cv-hr')?.addEventListener('input', (e) => {
      state.hr = parseInt(e.target.value, 10);
      const hrEl = bodyEl.querySelector('#lab-cv-hr-val');
      const coEl = bodyEl.querySelector('#lab-cv-m-co');
      if (hrEl) hrEl.textContent = `${state.hr} bpm`;
      if (coEl) coEl.textContent = `${((state.hr * cond.sv) / 1000).toFixed(1)} L/min`;
    });

    bodyEl.querySelectorAll('[data-spd]').forEach((b) => {
      b.addEventListener('click', () => {
        state.speed = parseFloat(b.dataset.spd);
      });
    });

    bodyEl.querySelector('#lab-cv-drop')?.addEventListener('click', () => {
      state.dropStep = (state.dropStep + 1) % DROP_PATH.length;
      render();
    });

    bodyEl.querySelectorAll('[data-ausc]').forEach((b) => {
      b.addEventListener('click', () => {
        state.ausc = b.dataset.ausc;
        bodyEl.querySelectorAll('[data-ausc]').forEach((x) => x.classList.remove('active'));
        b.classList.add('active');
        applyPhase();
      });
    });

    bodyEl.querySelectorAll('#lab-cv-phases button').forEach((b) => {
      b.addEventListener('click', () => {
        state.idx = parseInt(b.dataset.pidx, 10);
        bodyEl.querySelectorAll('#lab-cv-phases button').forEach((x) => x.classList.remove('active'));
        b.classList.add('active');
        applyPhase();
      });
    });

    bodyEl.querySelector('#lab-cv-play')?.addEventListener('click', (e) => {
      if (activeInterval) {
        clearInterval(activeInterval);
        activeInterval = null;
        e.currentTarget.textContent = 'Play Cycle';
      } else {
        e.currentTarget.textContent = 'Pause';
        const stepMs = Math.max(350, Math.round(((60000 / state.hr) * 1.4) / state.speed));
        activeInterval = setInterval(() => {
          state.idx = (state.idx + 1) % PHASES.length;
          bodyEl.querySelectorAll('#lab-cv-phases button').forEach((x, i) => x.classList.toggle('active', i === state.idx));
          applyPhase();
        }, stepMs);
      }
    });

    bodyEl.querySelector('#lab-cv-record')?.addEventListener('click', () => {
      state.notebook.push({
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        condition: cond.label,
        reading: `HR ${state.hr} bpm, CO ${((state.hr * cond.sv) / 1000).toFixed(1)} L/min, BP ${bpStr}`
      });
      render();
    });

    _bindNotebookExport(bodyEl, state.notebook, 'cardiovascular-lab-notebook.csv');
    bodyEl.querySelectorAll('[data-cvchart]').forEach((b) => {
      b.addEventListener('click', () => {
        state.chartTab = b.dataset.cvchart;
        render();
      });
    });
    _startCvCanvas(bodyEl.querySelector('#lab-cv-canvas'), state, cond);
    applyPhase();
  };

  render();
}

/* ---------------- 2. Respiratory Lab ---------------- */

function _renderRespiratoryLab(containerEl, viewer) {
  const CONDITIONS = {
    healthy: { label: 'Healthy Adult', rr: 12, tv: 500, spo2: 98, po2: 95, pco2: 40, fev1: 80, lesion: false, desc: 'Normal compliance and airway resistance. External intercostals &amp; diaphragm drive inspiration.' },
    asthma: { label: 'Asthma Attack', rr: 24, tv: 380, spo2: 91, po2: 64, pco2: 34, fev1: 54, lesion: false, desc: 'Bronchospasm narrows airways → prolonged expiration, wheezing, and reduced FEV1/FVC (54%).' },
    copd: { label: 'COPD (Emphysema)', rr: 20, tv: 420, spo2: 88, po2: 58, pco2: 52, fev1: 45, lesion: false, desc: 'Loss of elastic recoil &amp; alveolar destruction → air trapping, hypercapnia (PCO₂ 52 mmHg), barrel chest.' },
    fibrosis: { label: 'Pulmonary Fibrosis', rr: 26, tv: 310, spo2: 90, po2: 62, pco2: 36, fev1: 88, lesion: false, desc: 'Stiff lungs (low compliance) → rapid shallow breathing; FEV1/FVC ratio remains normal/high (88%).' },
    pneumothorax: { label: 'Pneumothorax', rr: 28, tv: 260, spo2: 85, po2: 54, pco2: 46, fev1: 75, lesion: false, desc: 'Air in pleural space abolishes negative intrapleural pressure → lung collapse on affected side.' },
    altitude: { label: 'High Altitude (3,500m)', rr: 18, tv: 560, spo2: 89, po2: 58, pco2: 32, fev1: 80, lesion: false, desc: 'Lower atmospheric PO₂ triggers hypoxic hyperventilation, lowering PCO₂ (respiratory alkalosis).' },
    everest: { label: 'Mt. Everest (8,848m)', rr: 30, tv: 620, spo2: 68, po2: 34, pco2: 20, fev1: 80, lesion: false, desc: 'Extreme hypobaric hypoxia; survival requires maximal hyperventilation or supplemental O₂.' },
    phrenic: { label: 'Phrenic Lesion (C3–C5)', rr: 20, tv: 340, spo2: 92, po2: 68, pco2: 44, fev1: 72, lesion: true, desc: 'Paralysed hemidiaphragm rises paradoxically on inspiration ("C3, 4, 5 keeps the diaphragm alive").' }
  };

  const QUIZ = [
    { q: 'Which nerve innervates the diaphragm?', opts: ['Vagus nerve (CN X)', 'Phrenic nerve (C3–C5)', 'Intercostal nerves (T1–T11)', 'Thoracodorsal nerve'], ans: 1, exp: 'The phrenic nerve arises from C3, C4, and C5 ("C3, 4, 5 keeps the diaphragm alive").' },
    { q: 'In obstructive lung disease (Asthma/COPD), what happens to the FEV1/FVC ratio?', opts: ['Increases (>85%)', 'Remains 80%', 'Decreases (<70%)', 'Becomes 0%'], ans: 2, exp: 'Airway narrowing slows forced expiration, reducing FEV1 disproportionately and lowering FEV1/FVC below 70%.' },
    { q: 'What is the primary stimulus for normal quiet breathing at sea level?', opts: ['Low arterial O₂', 'High arterial CO₂ (central chemoreceptors)', 'Low arterial pH', 'Lung stretch receptors'], ans: 1, exp: 'Central chemoreceptors in the medulla are exquisitely sensitive to PCO₂ (via CSF H⁺).' }
  ];

  const state = {
    mode: 'simulate',
    unit: 'US',
    condKey: 'healthy',
    o2Mask: false,
    ribMuscles: false,
    phase: 0,
    playing: false,
    notebook: [],
    quiz: { idx: 0, selected: null, score: 0, answeredCount: 0 }
  };

  viewer.clearGuidedDissection();
  viewer.setLayers(['muscular', 'visceral', 'skeleton'], ['skeleton'], []);
  const LUNGS = ['superior lobe of right lung', 'middle lobe of right lung', 'inferior lobe of right lung', 'superior lobe of left lung', 'inferior lobe of left lung'];
  const showChest = () => {
    viewer.showOnlyFromLayer = new Map([
      ['muscular', new Set(state.ribMuscles ? ['diaphragm', '*intercostal muscles*'] : ['diaphragm'])],
      ['visceral', new Set([...LUNGS, 'trachea', '*bronchus*'])]
    ]);
    viewer.translucentKeys = new Set(state.ribMuscles ? LUNGS : []);
    viewer.applyVisibilityAndStyles();
  };
  viewer.focusByKeys(['diaphragm', 'trachea', ...LUNGS], [0.16, 0.05, 0.8], false);
  showChest();
  const lungMeshes = LUNGS.flatMap((k) => viewer.meshIndex.get(k) || []);
  let lungTop = null;
  if (lungMeshes.length) {
    const box = new THREE.Box3();
    lungMeshes.forEach((m) => box.expandByObject(m));
    lungTop = box.getCenter(new THREE.Vector3());
    lungTop.y = box.max.y;
  }
  const dList = viewer.meshIndex.get('diaphragm');
  if (dList?.length) savedDiaphragmY = dList[0].position.y;

  const fmtGas = (mmhg) => (state.unit === 'SI' ? `${(mmhg * 0.1333).toFixed(1)} kPa` : `${mmhg} mmHg`);

  const render = () => {
    if (activeRaf) {
      cancelAnimationFrame(activeRaf);
      activeRaf = null;
    }
    _applyScaffoldingForMode(viewer, state.mode);
    const cond = CONDITIONS[state.condKey];
    const effSpo2 = state.o2Mask ? Math.min(99, cond.spo2 + 8) : cond.spo2;
    const effPo2 = state.o2Mask ? Math.min(120, cond.po2 + 28) : cond.po2;
    const mv = ((cond.rr * cond.tv) / 1000).toFixed(1);

    containerEl.innerHTML = `
      <div class="lab-card">
        ${_createCommandBarHtml(state.mode, state.unit, true)}
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
          <h3 style="margin:0;font-family:var(--font-display)">Respiratory &amp; Gas Exchange</h3>
          ${state.mode !== 'quiz' ? `<select id="lab-resp-cond" class="lab-select" aria-label="Condition">
            ${Object.entries(CONDITIONS).map(([k, v]) => `<option value="${k}" ${k === state.condKey ? 'selected' : ''}>${v.label}</option>`).join('')}
          </select>` : ''}
        </div>
        <div id="lab-resp-body"></div>
      </div>
    `;

    _bindCommandBar(containerEl, state, render);
    containerEl.querySelector('#lab-resp-cond')?.addEventListener('change', (e) => {
      state.condKey = e.target.value;
      render();
    });

    const bodyEl = containerEl.querySelector('#lab-resp-body');
    if (state.mode === 'quiz') {
      _renderQuizPanel(bodyEl, QUIZ, state.quiz, render);
      return;
    }

    bodyEl.innerHTML = `
      <div style="display:flex;gap:6px;align-items:center;margin-bottom:6px;flex-wrap:wrap">
        <button type="button" class="btn-primary" id="lab-resp-play" style="padding:4px 10px;font-size:11.5px">${state.playing ? 'Pause' : 'Play Cycle'}</button>
        <button type="button" class="btn-ghost ${state.o2Mask ? 'active' : ''}" id="lab-resp-o2" style="padding:4px 10px;font-size:11.5px">O₂ Mask (40%)</button>
        <button type="button" class="btn-ghost ${state.ribMuscles ? 'active' : ''}" id="lab-resp-ribs" aria-pressed="${state.ribMuscles}" style="padding:4px 10px;font-size:11.5px">Rib muscles</button>
        ${state.mode === 'experiment' ? `<button type="button" class="btn-ghost" id="lab-resp-record" style="padding:4px 10px;font-size:11.5px">Record</button>` : ''}
      </div>
      <div style="margin-bottom:6px">
        <div style="display:flex;justify-content:space-between;font-size:11.5px;margin-bottom:3px">
          <span>Breath Phase: <strong id="lab-resp-label">Quiet Expiration</strong></span>
          <span id="lab-resp-vol">FRC (2.40 L)</span>
        </div>
        <input type="range" id="lab-resp-slider" min="0" max="100" value="${state.phase}" style="width:100%;accent-color:var(--accent)" />
      </div>
      <div class="lab-metrics-grid">
        <div class="lab-metric-pill"><span>Minute Vent.</span><strong>${mv} L/min (${cond.rr}/m)</strong></div>
        <div class="lab-metric-pill"><span>SpO₂ / FEV1:FVC</span><strong>${effSpo2}% • ${cond.fev1}%</strong></div>
        <div class="lab-metric-pill"><span>Arterial PO₂</span><strong>${fmtGas(effPo2)}</strong></div>
        <div class="lab-metric-pill"><span>Arterial PCO₂</span><strong>${fmtGas(cond.pco2)}</strong></div>
      </div>
      <div class="lab-svg-box" style="margin-top:6px">
        <canvas id="lab-resp-canvas" width="280" height="86" style="width:100%;height:86px;display:block"></canvas>
      </div>
      <div class="clinical-box" style="font-size:12px;margin-top:6px">
        <strong>${cond.label}:</strong> ${cond.desc}
      </div>
      ${state.mode === 'experiment' ? _renderNotebookHtml(state.notebook) : ''}
    `;

    const applyPhase = () => {
      const insp = Math.sin((state.phase / 100) * Math.PI);
      const isInsp = state.phase > 5 && state.phase < 95;
      if (dList?.length && savedDiaphragmY !== null) {
        const offset = cond.lesion ? 0.015 : -insp * 0.032;
        dList.forEach((m) => { m.position.y = savedDiaphragmY + offset; });
      }
      if (lungTop) {
        const fill = insp * (cond.lesion ? 0.45 : 1);
        viewer.scaleAbout(lungMeshes, lungTop, new THREE.Vector3(1 + fill * 0.045, 1 + fill * 0.11, 1 + fill * 0.06));
      }
      viewer.guidedColorMap = new Map();
      for (const m of viewer.allMeshes) {
        const k = m.userData.resolvedKey || '';
        if (k === 'diaphragm') {
          viewer.guidedColorMap.set(m, new THREE.Color(cond.lesion ? '#EF4444' : (isInsp ? '#10B981' : '#3B82F6')));
        } else if (k.includes('external intercostal')) {
          viewer.guidedColorMap.set(m, new THREE.Color(isInsp ? '#F59E0B' : '#64748B'));
        } else if (k.includes('internal intercostal') || k.includes('innermost intercostal')) {
          viewer.guidedColorMap.set(m, new THREE.Color(!isInsp ? '#3B82F6' : '#64748B'));
        }
      }
      viewer.applyVisibilityAndStyles();
      const lbl = bodyEl.querySelector('#lab-resp-label');
      const vol = bodyEl.querySelector('#lab-resp-vol');
      const cur = bodyEl.querySelector('#lab-resp-cursor');
      if (lbl) lbl.textContent = cond.lesion ? 'Phrenic Lesion (Elevated)' : (state.phase < 50 ? 'Inspiration (Active)' : 'Expiration (Passive)');
      if (vol) vol.textContent = `${(2.4 + insp * (cond.tv / 1000)).toFixed(2)} L`;
      if (cur) {
        const x = 10 + (state.phase / 100) * 260;
        cur.setAttribute('x1', x);
        cur.setAttribute('x2', x);
      }
    };

    bodyEl.querySelector('#lab-resp-ribs')?.addEventListener('click', () => {
      state.ribMuscles = !state.ribMuscles;
      showChest();
      render();
    });
    const slider = bodyEl.querySelector('#lab-resp-slider');
    const pausePlaybackInPlace = () => {
      if (!state.playing) return;
      state.playing = false;
      if (activeRaf) {
        cancelAnimationFrame(activeRaf);
        activeRaf = null;
      }
      const playBtn = bodyEl.querySelector('#lab-resp-play');
      if (playBtn) playBtn.textContent = 'Play Cycle';
    };
    slider?.addEventListener('pointerdown', pausePlaybackInPlace);
    slider?.addEventListener('input', (e) => {
      pausePlaybackInPlace();
      state.phase = parseInt(e.target.value, 10);
      applyPhase();
    });

    bodyEl.querySelector('#lab-resp-o2')?.addEventListener('click', () => {
      state.o2Mask = !state.o2Mask;
      render();
    });

    bodyEl.querySelector('#lab-resp-play')?.addEventListener('click', () => {
      state.playing = !state.playing;
      render();
    });

    if (state.playing) {
      const tick = () => {
        if (!state.playing) return;
        state.phase = (state.phase + 0.65) % 101;
        if (slider) slider.value = String(Math.round(state.phase));
        applyPhase();
        activeRaf = requestAnimationFrame(tick);
      };
      activeRaf = requestAnimationFrame(tick);
    }

    bodyEl.querySelector('#lab-resp-record')?.addEventListener('click', () => {
      state.notebook.push({
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        condition: cond.label + (state.o2Mask ? ' + O₂' : ''),
        reading: `MV ${mv} L/min, SpO₂ ${effSpo2}%, PO₂ ${fmtGas(effPo2)}, PCO₂ ${fmtGas(cond.pco2)}`
      });
      render();
    });

    _bindNotebookExport(bodyEl, state.notebook, 'respiratory-lab-notebook.csv');
    _startRespCanvas(bodyEl.querySelector('#lab-resp-canvas'), cond);
    applyPhase();
  };

  render();
}

/* ---------------- 3. Nervous Lab ---------------- */

function _renderNervousLab(containerEl, viewer) {
  const CONDITIONS = {
    healthy: { label: 'Healthy Brain', meshes: ['corpus callosum', 'thalamus', 'hippocampus'], offset: [0.22, 0.03, 0.36], role: 'Intact CNS', desc: 'Normal cortical, subcortical, and brainstem integration.' },
    mca: { label: 'Left MCA Stroke', meshes: ['corpus callosum'], offset: [0.22, 0.03, 0.36], role: 'Lateral Cortex', desc: 'Contralateral face/arm weakness &amp; sensory loss + Broca/Wernicke aphasia (dominant hemisphere).' },
    aca: { label: 'Left ACA Stroke', meshes: ['corpus callosum'], offset: [0.22, 0.03, 0.36], role: 'Medial Frontal/Parietal', desc: 'Contralateral lower limb weakness &amp; sensory loss (paracentral lobule).' },
    pca: { label: 'Left PCA Stroke', meshes: ['thalamus'], offset: [0.22, 0.03, 0.34], role: 'Occipital / Thalamus', desc: 'Contralateral homonymous hemianopia with macular sparing.' },
    parkinson: { label: "Parkinson's Disease", meshes: ['caudate nucleus', 'putamen', 'globus pallidus'], offset: [0.22, 0.03, 0.34], role: 'Basal Ganglia', desc: 'Loss of nigrostriatal dopamine → bradykinesia, cogwheel rigidity, and resting pill-rolling tremor.' },
    alzheimer: { label: "Alzheimer's (Hippocampus)", meshes: ['hippocampus'], offset: [0.22, 0.03, 0.34], role: 'Limbic Memory', desc: 'Early hippocampal atrophy impairs consolidation of new declarative memories (anterograde amnesia).' },
    split: { label: 'Split Brain (Callosotomy)', meshes: ['corpus callosum'], offset: [0.22, 0.03, 0.34], role: 'Commissural Fibers', desc: 'Severed corpus callosum prevents interhemispheric transfer; left-hand objects cannot be named.' }
  };

  const DRUGS = {
    none: { label: 'No Drug', speed: (myelin) => (myelin ? '60 m/s (Saltatory)' : '2 m/s (Continuous)'), peak: '+40 mV', note: 'Normal voltage-gated Na⁺ influx (depolarisation) followed by K⁺ efflux (repolarisation).' },
    ttx: { label: 'TTX (Na⁺ Blocker)', speed: () => '0 m/s (Blocked)', peak: '-70 mV (Flat)', note: 'Tetrodotoxin blocks voltage-gated Na⁺ channels → no action potential can fire.' },
    tea: { label: 'TEA (K⁺ Blocker)', speed: (myelin) => (myelin ? '45 m/s (Prolonged)' : '1.5 m/s'), peak: '+40 mV (Delayed repol.)', note: 'Tetraethylammonium blocks K⁺ channels → prolonged action potential without hyperpolarisation.' }
  };

  const QUIZ = [
    { q: 'Which structure connects the left and right cerebral hemispheres?', opts: ['Thalamus', 'Corpus callosum', 'Cerebral aqueduct', 'Hippocampus'], ans: 1, exp: 'The corpus callosum is the largest commissural white-matter tract linking both hemispheres.' },
    { q: 'How does Tetrodotoxin (TTX) affect the neuronal action potential?', opts: ['Blocks voltage-gated K⁺ channels', 'Blocks voltage-gated Na⁺ channels', 'Destroys myelin', 'Increases resting potential'], ans: 1, exp: 'TTX blocks voltage-gated Na⁺ channels, preventing depolarisation.' },
    { q: 'Obstruction of the cerebral aqueduct in the midbrain causes:', opts: ['Non-communicating hydrocephalus', 'Parkinsonism', 'Broca aphasia', 'Horner syndrome'], ans: 0, exp: 'The narrow cerebral aqueduct connects the 3rd and 4th ventricles; blockage causes non-communicating hydrocephalus.' }
  ];

  const state = {
    mode: 'simulate',
    condKey: 'healthy',
    myelin: true,
    drug: 'none',
    notebook: [],
    quiz: { idx: 0, selected: null, score: 0, answeredCount: 0 }
  };

  const render = () => {
    _applyScaffoldingForMode(viewer, state.mode);
    const cond = CONDITIONS[state.condKey];
    const drug = DRUGS[state.drug];

    viewer.clearGuidedDissection();
    viewer.setLayers(['nervous', 'skeleton'], ['skeleton'], []);
    viewer.spotlightKeys(cond.meshes, cond.offset, false);

    containerEl.innerHTML = `
      <div class="lab-card">
        ${_createCommandBarHtml(state.mode, 'SI', false)}
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
          <h3 style="margin:0;font-family:var(--font-display)">Brain, Stroke &amp; Neuron Lab</h3>
          ${state.mode !== 'quiz' ? `<select id="lab-nerv-cond" class="lab-select" aria-label="Condition">
            ${Object.entries(CONDITIONS).map(([k, v]) => `<option value="${k}" ${k === state.condKey ? 'selected' : ''}>${v.label}</option>`).join('')}
          </select>` : ''}
        </div>
        <div id="lab-nerv-body"></div>
      </div>
    `;

    _bindCommandBar(containerEl, state, render);
    containerEl.querySelector('#lab-nerv-cond')?.addEventListener('change', (e) => {
      state.condKey = e.target.value;
      render();
    });

    const bodyEl = containerEl.querySelector('#lab-nerv-body');
    if (state.mode === 'quiz') {
      _renderQuizPanel(bodyEl, QUIZ, state.quiz, render);
      return;
    }

    const apPath = state.drug === 'ttx'
      ? 'M 10 56 L 270 56'
      : state.drug === 'tea'
        ? 'M 10 56 L 55 56 L 75 14 L 155 18 L 210 56 L 270 56'
        : 'M 10 56 L 55 56 L 72 14 L 95 66 L 120 56 L 270 56';

    bodyEl.innerHTML = `
      <div class="lab-metrics-grid" style="margin-bottom:6px">
        <div class="lab-metric-pill"><span>Target Region</span><strong>${cond.role}</strong></div>
        <div class="lab-metric-pill"><span>Conduction</span><strong>${drug.speed(state.myelin)}</strong></div>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px">
        <button type="button" class="btn-primary" id="lab-nerv-fire" style="padding:4px 10px;font-size:11.5px">Fire Impulse</button>
        <button type="button" class="btn-ghost ${state.myelin ? 'active' : ''}" id="lab-nerv-myelin" style="padding:4px 10px;font-size:11.5px">Myelin Sheath: ${state.myelin ? 'ON' : 'OFF'}</button>
        ${Object.entries(DRUGS).map(([k, d]) => `<button type="button" class="btn-ghost ${state.drug === k ? 'active' : ''}" data-drug="${k}" style="padding:4px 8px;font-size:11.5px">${d.label}</button>`).join('')}
        ${state.mode === 'experiment' ? `<button type="button" class="btn-ghost" id="lab-nerv-record" style="padding:4px 10px;font-size:11.5px">Record</button>` : ''}
      </div>
      <div id="lab-nerv-fire-msg" class="muted" style="font-size:11px;margin-bottom:4px;min-height:14px"></div>
      <div class="lab-svg-box">
        <canvas id="lab-nerv-canvas" width="280" height="84" style="width:100%;height:84px;display:block"></canvas>
      </div>
      <div class="clinical-box" style="font-size:12px;margin-top:6px">
        <strong>${cond.label}:</strong> ${cond.desc}<br>
        <span class="muted">${drug.note}</span>
      </div>
      ${state.mode === 'experiment' ? _renderNotebookHtml(state.notebook) : ''}
    `;

    bodyEl.querySelector('#lab-nerv-fire')?.addEventListener('click', () => {
      const msgEl = bodyEl.querySelector('#lab-nerv-fire-msg');
      if (state.drug === 'ttx') {
        if (msgEl) msgEl.textContent = 'Blocked by TTX (voltage-gated Na⁺ channels closed).';
      } else {
        if (msgEl) msgEl.textContent = `Impulse fired! Propagating at ${drug.speed(state.myelin)} (${drug.peak}).`;
        _startNervCanvas(bodyEl.querySelector('#lab-nerv-canvas'), state, drug);
      }
    });
    bodyEl.querySelector('#lab-nerv-myelin')?.addEventListener('click', () => {
      state.myelin = !state.myelin;
      render();
    });
    bodyEl.querySelectorAll('[data-drug]').forEach((b) => {
      b.addEventListener('click', () => {
        state.drug = b.dataset.drug;
        render();
      });
    });
    bodyEl.querySelector('#lab-nerv-record')?.addEventListener('click', () => {
      state.notebook.push({
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        condition: `${cond.label} (${drug.label})`,
        reading: `Myelin ${state.myelin ? 'ON' : 'OFF'}, Speed ${drug.speed(state.myelin)}, Peak ${drug.peak}`
      });
      render();
    });
    _bindNotebookExport(bodyEl, state.notebook, 'nervous-lab-notebook.csv');
    _startNervCanvas(bodyEl.querySelector('#lab-nerv-canvas'), state, drug);
  };

  render();
}

/* ---------------- 4. Lymphatic Lab ---------------- */

function _renderLymphaticLab(containerEl, viewer) {
  const TARGETS = [
    { id: 'rld', label: 'Right Lymphatic Duct', meshes: ['sup:right_lymphatic_duct'], offset: [0.16, 0.06, 0.55], territory: 'Right Upper 1/4', terminus: 'Right Venous Angle' },
    { id: 'td', label: 'Thoracic Duct & Cisterna Chyli', meshes: ['sup:thoracic_duct', 'sup:cisterna_chyli'], offset: [0.16, 0.06, 0.65], territory: 'Remaining 3/4', terminus: 'Left Venous Angle' },
    { id: 'organs', label: 'Spleen & Thymus', meshes: ['sup:spleen', 'sup:thymus'], offset: [0.18, 0.06, 0.65], territory: 'Primary & Secondary', terminus: 'T-Cells & Blood' },
    { id: 'tonsils', label: "Waldeyer's Ring", meshes: ['sup:tonsils'], offset: [0.18, 0.04, 0.38], territory: 'Aerodigestive Entry', terminus: 'Mucosal Defense' }
  ];

  const CONDITIONS = {
    healthy: { label: 'Healthy Surveillance', desc: 'Unidirectional lymph flow via semilunar valves &amp; skeletal muscle pump returns interstitial fluid to venous angles.' },
    infection: { label: 'Local Infection (Lymphadenopathy)', desc: 'Dendritic cells present antigen in lymph nodes → paracortex T-cell &amp; germinal center B-cell proliferation swells nodes.' },
    vaccine: { label: 'Vaccine / Booster', desc: 'Memory B &amp; T cells form in germinal centers, enabling rapid high-affinity IgG response on re-exposure.' },
    hiv: { label: 'HIV (CD4+ Depletion)', desc: 'Progressive loss of CD4+ helper T cells impairs both cell-mediated and humoral immunity.' },
    lymphedema: { label: 'Lymphedema (Obstruction)', desc: 'Blocked lymphatic drainage causes protein-rich interstitial fluid accumulation and non-pitting swelling.' }
  };

  const QUIZ = [
    { q: 'Where does the Thoracic Duct empty its lymph?', opts: ['Right venous angle', 'Left venous angle (left IJV + subclavian)', 'Inferior vena cava', 'Portal vein'], ans: 1, exp: 'The thoracic duct empties into the left venous angle; the right lymphatic duct empties into the right venous angle.' },
    { q: 'Which lymph node zone is primarily populated by T lymphocytes?', opts: ['Superficial cortex follicles', 'Paracortex (deep cortex)', 'Medullary cords', 'Subcapsular sinus'], ans: 1, exp: 'The paracortex is the T-cell zone; superficial cortex follicles house B cells.' }
  ];

  const state = { mode: 'simulate', targetId: 'td', condKey: 'healthy', notebook: [], quiz: { idx: 0, selected: null, score: 0, answeredCount: 0 } };

  const render = () => {
    _applyScaffoldingForMode(viewer, state.mode);
    const cur = TARGETS.find((t) => t.id === state.targetId) || TARGETS[1];
    const cond = CONDITIONS[state.condKey];

    viewer.clearGuidedDissection();
    viewer.setLayers(['skeleton', 'cardiovascular'], ['skeleton', 'cardiovascular'], ['lymphatic']);
    viewer.spotlightKeys(cur.meshes, cur.offset, false);

    containerEl.innerHTML = `
      <div class="lab-card">
        ${_createCommandBarHtml(state.mode, 'SI', false)}
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
          <h3 style="margin:0;font-family:var(--font-display)">Lymphatic &amp; Immune Lab</h3>
          ${state.mode !== 'quiz' ? `<select id="lab-lym-cond" class="lab-select" aria-label="Condition">
            ${Object.entries(CONDITIONS).map(([k, v]) => `<option value="${k}" ${k === state.condKey ? 'selected' : ''}>${v.label}</option>`).join('')}
          </select>` : ''}
        </div>
        <div id="lab-lym-body"></div>
      </div>
    `;

    _bindCommandBar(containerEl, state, render);
    containerEl.querySelector('#lab-lym-cond')?.addEventListener('change', (e) => {
      state.condKey = e.target.value;
      render();
    });

    const bodyEl = containerEl.querySelector('#lab-lym-body');
    if (state.mode === 'quiz') {
      _renderQuizPanel(bodyEl, QUIZ, state.quiz, render);
      return;
    }

    bodyEl.innerHTML = `
      <div class="lab-phase-row" id="lab-lym-targets">
        ${TARGETS.map((t) => `<button type="button" data-lid="${t.id}" class="${t.id === cur.id ? 'active' : ''}">${t.label}</button>`).join('')}
      </div>
      <div class="lab-metrics-grid">
        <div class="lab-metric-pill"><span>Territory</span><strong>${cur.territory}</strong></div>
        <div class="lab-metric-pill"><span>Terminus / Role</span><strong>${cur.terminus}</strong></div>
      </div>
      ${state.mode === 'experiment' ? `<button type="button" class="btn-ghost" id="lab-lym-record" style="padding:4px 10px;font-size:11.5px;margin-top:6px">Record</button>` : ''}
      <div class="clinical-box" style="font-size:12px;margin-top:6px">
        <strong>${cond.label}:</strong> ${cond.desc}
      </div>
      ${state.mode === 'experiment' ? _renderNotebookHtml(state.notebook) : ''}
    `;

    bodyEl.querySelectorAll('#lab-lym-targets button').forEach((b) => {
      b.addEventListener('click', () => {
        state.targetId = b.dataset.lid;
        render();
      });
    });
    bodyEl.querySelector('#lab-lym-record')?.addEventListener('click', () => {
      state.notebook.push({
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        condition: cond.label,
        reading: `${cur.label} (${cur.territory} → ${cur.terminus})`
      });
      render();
    });
    _bindNotebookExport(bodyEl, state.notebook, 'lymphatic-lab-notebook.csv');
  };

  render();
}

/* ---------------- 5. Musculoskeletal Lab ---------------- */

function _colourJoint(viewer, joint, angle) {
  const on = new THREE.Color('#10B981');
  const resting = new THREE.Color('#3B82F6');
  viewer.guidedColorMap = new Map();
  for (const m of viewer.allMeshes) {
    const k = m.userData.resolvedKey || '';
    if (/bursa|fascia/.test(k)) continue;
    // Supraspinatus and deltoid work together: the deltoid joins in after about 15 degrees
    if (k.includes(joint.agonist)) viewer.guidedColorMap.set(m, on);
    else if (k.includes(joint.antagonist)) viewer.guidedColorMap.set(m, joint.synergists && angle >= 15 ? on : resting);
  }
  viewer.applyVisibilityAndStyles();
}

const ARM_BONES = /^(radius|ulna)$|of hand|metacarpal bone|scaphoid|lunate|triquetr|pisiform|trapezi|trapezoid|capitate|hamate/;
const LEG_BONES = /^(tibia|fibula|patella|talus|calcaneus)$|of foot|navicular|cuboid|cuneiform|metatarsal bone/;

// Move the bones of both limbs to match the angle slider
export function poseJoint(viewer, joint, deg) {
  if (!viewer.poseBones) return;
  viewer.resetPose();
  const pivotBone = joint.id === 'knee' ? 'femur' : 'humerus';
  const moving = viewer.allMeshes.filter((m) => {
    const k = m.userData.resolvedKey || '';
    if (joint.id === 'knee') return LEG_BONES.test(k);
    if (joint.id === 'elbow') return m.userData.layerId === 'skeleton' && ARM_BONES.test(k);
    return m.userData.layerId === 'skeleton' && (k === 'humerus' || ARM_BONES.test(k));
  });
  const rad = (deg * Math.PI) / 180;
  const sideOf = (m) => Math.sign(viewer._bbox(m).getCenter(new THREE.Vector3()).x);
  for (const bone of viewer.meshIndex.get(pivotBone) || []) {
    const side = sideOf(bone);
    const box = viewer._bbox(bone);
    const pivot = box.getCenter(new THREE.Vector3());
    const mine = moving.filter((m) => sideOf(m) === side);
    if (joint.id === 'shoulder') {
      pivot.set(side > 0 ? box.min.x + 0.022 : box.max.x - 0.022, box.max.y - 0.022, pivot.z);
      viewer.poseBones(mine, pivot, new THREE.Vector3(0, 0, 1), side * rad);
      const delt = viewer.allMeshes.filter((m) => /part of deltoid/.test(m.userData.resolvedKey || '') && sideOf(m) === side);
      viewer.poseBones(delt, pivot, new THREE.Vector3(0, 0, 1), side * rad * 0.55);
    } else {
      const next = (viewer.meshIndex.get(joint.id === 'knee' ? 'tibia' : 'ulna') || []).find((m) => sideOf(m) === side);
      const top = next ? viewer._bbox(next) : box;
      if (joint.id === 'elbow') pivot.set(side > 0 ? box.max.x - 0.03 : box.min.x + 0.03, top.max.y - 0.022, top.max.z - 0.02);
      else pivot.set(top.getCenter(new THREE.Vector3()).x, box.min.y + 0.022, box.getCenter(new THREE.Vector3()).z);
      if (joint.id === 'elbow' && next) pivot.z = viewer._bbox(bone).getCenter(new THREE.Vector3()).z;
      viewer.poseBones(mine, pivot, new THREE.Vector3(1, 0, 0), joint.id === 'knee' ? rad : -rad);
    }
  }
}

function _renderMusculoskeletalLab(containerEl, viewer) {
  const JOINTS = [
    { id: 'elbow', label: 'Elbow Flexion', meshes: ['humerus', 'radius', 'ulna', '*biceps brachii*', '*triceps brachii*'], agonist: 'biceps brachii', antagonist: 'triceps brachii', offset: [0.72, 0.08, 0.72], lever: 'Class 3 Lever (MA ≈ 0.14)', nerve: 'Musculocutaneous vs Radial', note: 'Biceps brachii contracts as agonist; triceps brachii relaxes as antagonist.' },
    { id: 'shoulder', label: 'Shoulder Abduction', meshes: ['scapula', 'humerus', 'supraspinatus muscle', '*deltoid*'], agonist: 'supraspinatus', antagonist: 'deltoid', synergists: true, offset: [0.12, 0.06, 1.15], lever: 'Rotator Cuff + Deltoid', nerve: 'Suprascapular & Axillary', note: 'Supraspinatus initiates 0–15° abduction; deltoid powers 15–90°.' },
    { id: 'knee', label: 'Knee Extension', meshes: ['femur', 'tibia', '*rectus femoris*', '*biceps femoris*'], agonist: 'rectus femoris', antagonist: 'biceps femoris', offset: [0.28, 0.06, 0.85], lever: 'Patellar Pulley', nerve: 'Femoral vs Sciatic', note: 'Quadriceps femoris extends the knee; hamstrings act as antagonist.' }
  ];

  const QUIZ = [
    { q: 'Which muscle initiates the first 0–15° of shoulder abduction?', opts: ['Deltoid', 'Supraspinatus', 'Infraspinatus', 'Subscapularis'], ans: 1, exp: 'Supraspinatus (suprascapular nerve) initiates abduction; deltoid takes over from 15–90°.' },
    { q: 'Elbow flexion by the biceps brachii is an example of which lever class?', opts: ['Class 1', 'Class 2', 'Class 3', 'Not a lever'], ans: 2, exp: 'The effort (biceps insertion) lies between the fulcrum (elbow) and the load (hand) — a Class 3 lever.' }
  ];

  const state = { mode: 'simulate', unit: 'SI', jointId: 'elbow', angle: 45, loadKg: 5, notebook: [], quiz: { idx: 0, selected: null, score: 0, answeredCount: 0 } };

  const render = () => {
    _applyScaffoldingForMode(viewer, state.mode);
    const cur = JOINTS.find((j) => j.id === state.jointId) || JOINTS[0];

    viewer.clearGuidedDissection();
    viewer.resetPose?.();
    viewer.setLayers(['skeleton', 'muscular'], [], []);
    viewer.showOnlyFromLayer = new Map([['muscular', new Set([`*${cur.agonist}*`, `*${cur.antagonist}*`])]]);
    viewer.guidedHideKeys = new Set(['*bursa*', '*fascia*']);
    viewer.focusByKeys(cur.meshes, cur.offset, false);
    _colourJoint(viewer, cur, state.angle);
    poseJoint(viewer, cur, state.angle);

    const effortN = Math.round(state.loadKg * 9.81 * 7 * Math.sin(Math.max(0.2, (state.angle * Math.PI) / 180)));
    const forceStr = state.unit === 'SI' ? `${effortN} N` : `${(effortN * 0.2248).toFixed(1)} lbf`;
    const loadStr = state.unit === 'SI' ? `${state.loadKg} kg` : `${(state.loadKg * 2.205).toFixed(1)} lb`;

    containerEl.innerHTML = `
      <div class="lab-card">
        ${_createCommandBarHtml(state.mode, state.unit, true)}
        <h3 style="margin:0;font-family:var(--font-display)">Joint Leverage &amp; Antagonists</h3>
        <div id="lab-msk-body"></div>
      </div>
    `;

    _bindCommandBar(containerEl, state, render);
    const bodyEl = containerEl.querySelector('#lab-msk-body');
    if (state.mode === 'quiz') {
      _renderQuizPanel(bodyEl, QUIZ, state.quiz, render);
      return;
    }

    bodyEl.innerHTML = `
      <div class="lab-phase-row" id="lab-msk-joints">
        ${JOINTS.map((j) => `<button type="button" data-jid="${j.id}" class="${j.id === cur.id ? 'active' : ''}">${j.label}</button>`).join('')}
      </div>
      <div style="margin-bottom:6px">
        <div style="display:flex;justify-content:space-between;font-size:11.5px"><span>Joint Angle: <strong id="lab-msk-angle-val">${state.angle}°</strong></span><span>Load: <strong id="lab-msk-load-val">${loadStr}</strong></span></div>
        <input type="range" id="lab-msk-angle" min="0" max="120" value="${state.angle}" style="width:100%;accent-color:var(--accent)" />
        <input type="range" id="lab-msk-load" min="0" max="15" value="${state.loadKg}" style="width:100%;accent-color:var(--accent)" />
      </div>
      <div class="lab-metrics-grid">
        <div class="lab-metric-pill"><span>Muscle Effort</span><strong id="lab-msk-force">${forceStr}</strong></div>
        <div class="lab-metric-pill"><span>Innervation</span><strong>${cur.nerve}</strong></div>
      </div>
      ${state.mode === 'experiment' ? `<button type="button" class="btn-ghost" id="lab-msk-record" style="padding:4px 10px;font-size:11.5px;margin-top:6px">Record</button>` : ''}
      <p style="font-size:11.5px;color:var(--ink-muted);margin:6px 0 0">Green: working muscle. Blue: relaxing muscle. Move the angle slider to bend the joint.</p>
      <div class="clinical-box" style="font-size:12px;margin-top:6px">
        <strong>${cur.lever}:</strong> ${cur.note}
      </div>
      ${state.mode === 'experiment' ? _renderNotebookHtml(state.notebook) : ''}
    `;

    bodyEl.querySelectorAll('#lab-msk-joints button').forEach((b) => {
      b.addEventListener('click', () => {
        state.jointId = b.dataset.jid;
        render();
      });
    });
    const updateMskInPlace = () => {
      _colourJoint(viewer, cur, state.angle);
      poseJoint(viewer, cur, state.angle);
      const effN = Math.round(state.loadKg * 9.81 * 7 * Math.sin(Math.max(0.2, (state.angle * Math.PI) / 180)));
      const fStr = state.unit === 'SI' ? `${effN} N` : `${(effN * 0.2248).toFixed(1)} lbf`;
      const lStr = state.unit === 'SI' ? `${state.loadKg} kg` : `${(state.loadKg * 2.205).toFixed(1)} lb`;
      const angEl = bodyEl.querySelector('#lab-msk-angle-val');
      const ldEl = bodyEl.querySelector('#lab-msk-load-val');
      const frcEl = bodyEl.querySelector('#lab-msk-force');
      if (angEl) angEl.textContent = `${state.angle}°`;
      if (ldEl) ldEl.textContent = lStr;
      if (frcEl) frcEl.textContent = fStr;
    };

    bodyEl.querySelector('#lab-msk-angle')?.addEventListener('input', (e) => {
      state.angle = parseInt(e.target.value, 10);
      updateMskInPlace();
    });
    bodyEl.querySelector('#lab-msk-load')?.addEventListener('input', (e) => {
      state.loadKg = parseInt(e.target.value, 10);
      updateMskInPlace();
    });
    bodyEl.querySelector('#lab-msk-record')?.addEventListener('click', () => {
      state.notebook.push({
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        condition: cur.label,
        reading: `Angle ${state.angle}°, Load ${loadStr}, Effort ${forceStr}`
      });
      render();
    });
    _bindNotebookExport(bodyEl, state.notebook, 'musculoskeletal-lab-notebook.csv');
  };

  render();
}

/* ---------------- 6. Digestive Lab ---------------- */

function _renderDigestiveLab(containerEl, viewer) {
  const MEALS = {
    carb: { label: 'Carb Meal', focus: 'Salivary &amp; pancreatic amylase + brush-border maltase/lactase.' },
    fat: { label: 'High-Fat Meal', focus: 'CCK triggers gallbladder contraction; bile salts emulsify lipids for pancreatic lipase.' },
    protein: { label: 'Protein Meal', focus: 'Gastric pepsin (pH 1.5–2) + pancreatic trypsin/chymotrypsin.' }
  };

  const TRANSIT = [
    { id: 'stomach', label: '1. Stomach', keys: ['stomach'], ph: '1.5 – 2.0', enzymes: 'Pepsin, HCl, Intrinsic Factor', func: 'Mechanical churning &amp; protein denaturation; forms chyme.' },
    { id: 'duodenum', label: '2. Duodenum', keys: ['duodenum'], ph: '6.0 – 7.0', enzymes: 'Secretin, CCK, Brush-border', func: 'Neutralises acid chyme; receives bile &amp; pancreatic juice at Ampulla of Vater.' },
    { id: 'liver', label: '3. Liver &amp; GB', keys: ['liver', 'gallbladder', 'bile duct'], ph: '7.6 – 8.6', enzymes: 'Bile Salts (emulsification)', func: 'Emulsifies lipids into micelles; gallbladder concentrates &amp; stores bile.' },
    { id: 'pancreas', label: '4. Pancreas', keys: ['pancreas'], ph: '7.8 – 8.4', enzymes: 'Amylase, Lipase, Trypsin', func: 'Exocrine acini secrete HCO₃⁻ and digestive enzymes.' },
    { id: 'small', label: '5. Small Intestine', keys: ['jejunum'], ph: '7.0 – 7.5', enzymes: 'Maltase, Lactase, Peptidases', func: 'Primary site of nutrient absorption via villi &amp; microvilli.' },
    { id: 'large', label: '6. Large Intestine', keys: ['ascending colon', 'transverse colon', 'descending colon', 'sigmoid colon'], ph: '5.5 – 7.0', enzymes: 'Bacterial flora (Vit K, B12)', func: 'Reabsorbs water &amp; electrolytes; compacts faeces.' }
  ];

  const SITES = [
    { id: 'cystic', label: '1. Cystic Duct', keys: ['gallbladder'], note: '<strong>Biliary Colic / Acute Cholecystitis:</strong> Stone blocks gallbladder outflow; RUQ pain (Murphy sign), NO jaundice.' },
    { id: 'cbd', label: '2. Common Bile Duct', keys: ['bile duct', 'gallbladder', 'liver'], note: '<strong>Obstructive Jaundice:</strong> Blocks hepatic &amp; cystic bile flow → dark urine, pale stools.' },
    { id: 'ampulla', label: '3. Ampulla of Vater', keys: ['bile duct', 'pancreas', 'duodenum'], note: '<strong>Jaundice + Acute Pancreatitis:</strong> Blocks both common bile duct and main pancreatic duct.' }
  ];

  const QUIZ = [
    { q: 'Which hormone stimulates gallbladder contraction in response to a high-fat meal?', opts: ['Gastrin', 'Secretin', 'Cholecystokinin (CCK)', 'Insulin'], ans: 2, exp: 'CCK is released by duodenal I-cells in response to fats/amino acids, causing gallbladder contraction.' },
    { q: 'A gallstone impacted at the cystic duct typically causes:', opts: ['Painless jaundice', 'Biliary colic / cholecystitis without jaundice', 'Acute pancreatitis', 'Portal hypertension'], ans: 1, exp: 'Cystic duct obstruction spares the common hepatic/bile duct, so bile still drains from the liver without jaundice.' }
  ];

  const state = { mode: 'simulate', subView: 'transit', meal: 'fat', transitId: 'stomach', siteId: 'cystic', notebook: [], quiz: { idx: 0, selected: null, score: 0, answeredCount: 0 } };

  const render = () => {
    _applyScaffoldingForMode(viewer, state.mode);
    containerEl.innerHTML = `
      <div class="lab-card">
        ${_createCommandBarHtml(state.mode, 'SI', false)}
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
          <h3 style="margin:0;font-family:var(--font-display)">Digestion &amp; Biliary Lab</h3>
          ${state.mode !== 'quiz' ? `<select id="lab-dig-meal" class="lab-select" aria-label="Meal type">
            ${Object.entries(MEALS).map(([k, v]) => `<option value="${k}" ${k === state.meal ? 'selected' : ''}>${v.label}</option>`).join('')}
          </select>` : ''}
        </div>
        <div id="lab-dig-body"></div>
      </div>
    `;

    _bindCommandBar(containerEl, state, render);
    containerEl.querySelector('#lab-dig-meal')?.addEventListener('change', (e) => {
      state.meal = e.target.value;
      render();
    });

    const bodyEl = containerEl.querySelector('#lab-dig-body');
    if (state.mode === 'quiz') {
      _renderQuizPanel(bodyEl, QUIZ, state.quiz, render);
      return;
    }

    const curT = TRANSIT.find((t) => t.id === state.transitId) || TRANSIT[0];
    const curS = SITES.find((s) => s.id === state.siteId) || SITES[0];

    if (state.subView === 'transit') {
      viewer.clearGuidedDissection();
      viewer.setLayers(['visceral'], [], []);
      viewer.spotlightKeys(curT.keys, [0.2, 0.04, 0.62], false);
    } else {
      viewer.clearGuidedDissection();
      viewer.setLayers(['visceral'], [], []);
      viewer.showOnlyFromLayer = new Map([['visceral', new Set(['liver', '*segment of liver*', 'gallbladder', 'bile duct', 'duodenum', 'pancreas'])]]);
      viewer.spotlightKeys(curS.keys, [0.18, 0.04, 0.54], false);
    }

    bodyEl.innerHTML = `
      <div class="lab-mode-tabs" style="margin-bottom:6px">
        <button type="button" data-dsub="transit" class="${state.subView === 'transit' ? 'active' : ''}">Feed a Meal &amp; Transit</button>
        <button type="button" data-dsub="gallstone" class="${state.subView === 'gallstone' ? 'active' : ''}">Gallstone Obstruction</button>
      </div>
      ${state.subView === 'transit' ? `
        <div class="lab-phase-row" id="lab-dig-transit">
          ${TRANSIT.map((t) => `<button type="button" data-tid="${t.id}" class="${t.id === curT.id ? 'active' : ''}">${t.label}</button>`).join('')}
        </div>
        <div class="lab-metrics-grid">
          <div class="lab-metric-pill"><span>Local pH</span><strong>${curT.ph}</strong></div>
          <div class="lab-metric-pill"><span>Key Secretions</span><strong>${curT.enzymes}</strong></div>
        </div>
        <div class="clinical-box" style="font-size:12px;margin-top:6px">
          <strong>${MEALS[state.meal].label}:</strong> ${MEALS[state.meal].focus}<br>
          <span class="muted">${curT.func}</span>
        </div>
      ` : `
        <div class="lab-phase-row" id="lab-dig-sites">
          ${SITES.map((s) => `<button type="button" data-sid="${s.id}" class="${s.id === curS.id ? 'active' : ''}">${s.label}</button>`).join('')}
        </div>
        <div class="clinical-box" style="font-size:12px;margin-top:6px">
          ${curS.note}<br><span class="badge-sys" style="margin-top:4px;display:inline-block">Referred Pain: RUQ / Right Shoulder Tip (Phrenic C3–C5)</span>
        </div>
      `}
      ${state.mode === 'experiment' ? `<button type="button" class="btn-ghost" id="lab-dig-record" style="padding:4px 10px;font-size:11.5px;margin-top:6px">Record</button>${_renderNotebookHtml(state.notebook)}` : ''}
    `;

    bodyEl.querySelectorAll('[data-dsub]').forEach((b) => {
      b.addEventListener('click', () => {
        state.subView = b.dataset.dsub;
        render();
      });
    });
    bodyEl.querySelectorAll('[data-tid]').forEach((b) => {
      b.addEventListener('click', () => {
        state.transitId = b.dataset.tid;
        render();
      });
    });
    bodyEl.querySelectorAll('[data-sid]').forEach((b) => {
      b.addEventListener('click', () => {
        state.siteId = b.dataset.sid;
        render();
      });
    });
    bodyEl.querySelector('#lab-dig-record')?.addEventListener('click', () => {
      state.notebook.push({
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        condition: state.subView === 'transit' ? `${MEALS[state.meal].label} @ ${curT.label}` : `Gallstone @ ${curS.label}`,
        reading: state.subView === 'transit' ? `pH ${curT.ph}, ${curT.enzymes}` : curS.label
      });
      render();
    });
    _bindNotebookExport(bodyEl, state.notebook, 'digestive-lab-notebook.csv');
  };

  render();
}

/* ---------------- 7. Urogenital Lab ---------------- */

function _renderUrogenitalLab(containerEl, viewer) {
  renderKidneySim(containerEl, viewer);
}

/* ---------------- Live Animated Waveform Canvases ---------------- */

// Match the drawing size to the size on screen so the trace is not stretched or blurred
function fitCanvas(canvas) {
  const W = canvas.clientWidth || 280;
  const H = canvas.clientHeight || canvas.height;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  return { ctx, W, H };
}

function _startCvCanvas(canvas, state, cond) {
  if (!canvas) return;
  if (waveRaf) cancelAnimationFrame(waveRaf);
  const { ctx, W, H } = fitCanvas(canvas);
  let phase = 0;

  const ecg = (p) => {
    if (state.condKey !== 'afib' && p > 0.12 && p < 0.2) return -Math.sin(((p - 0.12) / 0.08) * Math.PI) * 6;
    if (p >= 0.24 && p < 0.27) return 5;
    if (p >= 0.27 && p < 0.31) return -22 * Math.sin(((p - 0.27) / 0.04) * Math.PI);
    if (p >= 0.31 && p < 0.35) return 7 * Math.sin(((p - 0.31) / 0.04) * Math.PI);
    if (p >= 0.46 && p < 0.58) return -Math.sin(((p - 0.46) / 0.12) * Math.PI) * 8;
    return 0;
  };

  const draw = () => {
    phase = (phase + (state.hr / 72) * 0.012) % 1;
    ctx.clearRect(0, 0, W, H);

    const lblColor = document.documentElement.classList.contains('dark') ? '#94a3b8' : '#475569';
    if (state.chartTab === 'pv') {
      ctx.fillStyle = lblColor;
      ctx.font = '9.5px sans-serif';
      ctx.fillText(`LV Pressure–Volume Loop · SV ${cond.sv} mL · EF ${cond.ef}%`, 6, 12);

      const edv = 120;
      const esv = Math.max(30, edv - cond.sv);
      const x0 = 55 + ((esv - 30) / 100) * 165;
      const x1 = 55 + ((edv - 30) / 100) * 165;
      const yBot = 86;
      const yTop = state.condKey === 'hf' ? 46 : (state.condKey === 'as' ? 20 : 28);

      ctx.strokeStyle = '#EF4444';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(x1, yBot);
      ctx.lineTo(x1, yTop + 6);
      ctx.quadraticCurveTo((x0 + x1) / 2, yTop - 6, x0, yTop + 4);
      ctx.lineTo(x0, yBot - 4);
      ctx.quadraticCurveTo((x0 + x1) / 2, yBot + 4, x1, yBot);
      ctx.stroke();

      // Moving dot
      const t = phase;
      let dx = x1; let dy = yBot;
      if (t < 0.25) { dx = x1; dy = yBot - (t / 0.25) * (yBot - yTop - 6); }
      else if (t < 0.5) { const u = (t - 0.25) / 0.25; dx = x1 - u * (x1 - x0); dy = yTop + 4; }
      else if (t < 0.75) { dx = x0; dy = yTop + 4 + ((t - 0.5) / 0.25) * (yBot - yTop - 8); }
      else { const u = (t - 0.75) / 0.25; dx = x0 + u * (x1 - x0); dy = yBot; }

      ctx.fillStyle = '#10B981';
      ctx.beginPath(); ctx.arc(dx, dy, 4.5, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.fillStyle = lblColor;
      ctx.font = '9.5px sans-serif';
      ctx.fillText(`Lead II ECG + LV Pressure (${state.hr} bpm)`, 6, 11);

      ctx.strokeStyle = '#10B981';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      for (let x = 6; x < W - 6; x++) {
        const p = ((x / 95) + phase) % 1;
        const y = 36 + ecg(p);
        if (x === 6) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      const amp = state.condKey === 'hf' ? 18 : (state.condKey === 'as' ? 38 : 30);
      ctx.strokeStyle = '#EF4444';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      for (let x = 6; x < W - 6; x++) {
        const p = ((x / 95) + phase) % 1;
        const sys = p > 0.28 && p < 0.56 ? Math.sin(((p - 0.28) / 0.28) * Math.PI) * amp : 0;
        const y = 92 - sys;
        if (x === 6) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    waveRaf = requestAnimationFrame(draw);
  };
  waveRaf = requestAnimationFrame(draw);
}

function _startRespCanvas(canvas, cond) {
  if (!canvas) return;
  if (waveRaf) cancelAnimationFrame(waveRaf);
  const { ctx, W, H } = fitCanvas(canvas);
  let phase = 0;

  const draw = () => {
    phase = (phase + (cond.rr / 12) * 0.008) % 1;
    ctx.clearRect(0, 0, W, H);

    ctx.fillStyle = document.documentElement.classList.contains('dark') ? '#94a3b8' : '#475569';
    ctx.font = '9.5px sans-serif';
    ctx.fillText(`Spirometer · ${cond.rr} /min · TV ${cond.tv} mL`, 6, 12);

    const amp = Math.min(38, (cond.tv / 500) * 26);
    ctx.strokeStyle = '#38BDF8';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (let x = 6; x < W - 6; x++) {
      const p = ((x / 110) + phase) % 1;
      const y = 66 - Math.sin(p * Math.PI * 2) * (amp * 0.5) - amp * 0.5;
      if (x === 6) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    waveRaf = requestAnimationFrame(draw);
  };
  waveRaf = requestAnimationFrame(draw);
}

function _startNervCanvas(canvas, state, drug) {
  if (!canvas) return;
  if (waveRaf) cancelAnimationFrame(waveRaf);
  const { ctx, W, H } = fitCanvas(canvas);
  let pos = 0;

  const draw = () => {
    const speedFactor = state.drug === 'ttx' ? 0 : (state.myelin ? 2.4 : 0.8);
    pos = (pos + speedFactor) % (W - 20);
    ctx.clearRect(0, 0, W, H);

    ctx.fillStyle = document.documentElement.classList.contains('dark') ? '#94a3b8' : '#475569';
    ctx.font = '9.5px sans-serif';
    ctx.fillText(`Action Potential (${drug.peak}) · ${drug.speed(state.myelin)}`, 6, 12);

    // Axon line + myelin segments
    const ay = 28;
    ctx.strokeStyle = '#64748B';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(10, ay); ctx.lineTo(W - 10, ay); ctx.stroke();

    if (state.myelin) {
      ctx.fillStyle = 'rgba(56, 189, 248, 0.35)';
      for (let x = 22; x < W - 40; x += 48) {
        ctx.fillRect(x, ay - 6, 36, 12);
      }
    }

    if (state.drug !== 'ttx') {
      ctx.fillStyle = '#F59E0B';
      ctx.beginPath(); ctx.arc(10 + pos, ay, 5.5, 0, Math.PI * 2); ctx.fill();
    }

    // Voltage trace
    ctx.strokeStyle = '#F59E0B';
    ctx.lineWidth = 2;
    ctx.beginPath();
    if (state.drug === 'ttx') {
      ctx.moveTo(10, 70); ctx.lineTo(W - 10, 70);
    } else if (state.drug === 'tea') {
      ctx.moveTo(10, 70); ctx.lineTo(60, 70); ctx.lineTo(80, 40); ctx.lineTo(170, 44); ctx.lineTo(220, 70); ctx.lineTo(W - 10, 70);
    } else {
      ctx.moveTo(10, 70); ctx.lineTo(60, 70); ctx.lineTo(76, 38); ctx.lineTo(98, 78); ctx.lineTo(122, 70); ctx.lineTo(W - 10, 70);
    }
    ctx.stroke();

    waveRaf = requestAnimationFrame(draw);
  };
  waveRaf = requestAnimationFrame(draw);
}
