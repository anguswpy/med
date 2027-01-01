// MEDF1041 Visual Lab: 7 Interactive Clinical Simulators (Theme-Reactive, Zero CDN Deps)

export const LAB_LIST = [
  { id: 'vitals', unit: '04', title: 'BP & Vitals' },
  { id: 'cpr', unit: '07', title: 'CPR & AED' },
  { id: 'conflict', unit: '02', title: 'Conflict Matrix' },
  { id: 'tcm', unit: '05', title: 'TCM Syndromes' },
  { id: 'email', unit: '03', title: 'Email & SBAR' },
  { id: 'asepsis', unit: '06', title: 'Asepsis & Hands' },
  { id: 'medline', unit: '01/08', title: 'MEDLINE & Referrals' }
];

function classifyBP(sys, dia) {
  if (sys > 180 || dia > 120) return { label: 'Hypertensive Crisis', color: '#EF4444', note: 'Systolic > 180 AND/OR Diastolic > 120 — Consult doctor immediately' };
  if (sys < 90 || dia < 60) return { label: 'Hypotension', color: '#38BDF8', note: 'Systolic < 90 or Diastolic < 60 mmHg.' };
  if (sys >= 140 || dia >= 90) return { label: 'Hypertension Stage 2', color: '#F97316', note: 'Systolic ≥ 140 OR Diastolic ≥ 90 mmHg.' };
  if ((sys >= 130 && sys <= 139) || (dia >= 80 && dia <= 89)) return { label: 'Hypertension Stage 1', color: '#F59E0B', note: 'Systolic 130–139 OR Diastolic 80–89 mmHg.' };
  if (sys >= 120 && sys <= 129 && dia < 80) return { label: 'Elevated', color: '#EAB308', note: 'Systolic 120–129 AND Diastolic < 80 mmHg.' };
  return { label: 'Normal', color: '#10B981', note: 'Systolic < 120 AND Diastolic < 80 mmHg.' };
}

function bpNeedleAngle(sys, dia) {
  if (sys > 180 || dia > 120) return 76;
  if (sys >= 140 || dia >= 90) return 48 + Math.min(20, (Math.max(sys - 140, (dia - 90) * 1.5)) * 0.45);
  if (sys >= 130 || dia >= 80) return 18 + Math.min(22, (Math.max(sys - 130, (dia - 80) * 1.2)) * 2.0);
  if (sys >= 120 && dia < 80) return -10 + (sys - 120) * 2.2;
  if (sys < 90 || dia < 60) return -74;
  return -45 + ((sys - 90) / 30) * 26;
}

export function mountVisualLab(host, labId = 'vitals') {
  let cprInterval = null;
  let audioCtx = null;

  const state = {
    bpSys: 124,
    bpDia: 76,
    hrBpm: 76,
    pulseSite: 'apical',
    coPoisonTrap: false,
    cprRunning: false,
    cprBpm: 110,
    cprCount: 0,
    cprTapTimes: [],
    cprScen: 'arrest',
    cprVis: 'adult',
    conflictStyle: 'collaborating',
    tkQuizIdx: 0,
    tkQuizPicked: null,
    tcmMode: 'same-diff',
    tcmSelectedClues: [],
    emailMode: 'lint',
    emailFrom: 's1155123456@link.cuhk.edu.hk',
    emailTo: 'prof.chan@cuhk.edu.hk',
    emailCc: 'group4@link.cuhk.edu.hk',
    emailBcc: '',
    emailSubject: 'MEDF1041 Group 4 Slide Review Request',
    emailBody: 'Dear Prof. Chan,\n\nThank you for your feedback on our draft. We have updated Section 2 and would appreciate a brief review before Friday 5 pm.\n\nBest regards,\nAlex (MED1)',
    sbarSlots: { S: null, B: null, A: null, R: null },
    sbarSelectedFrag: null,
    whoChecks: {},
    sterileFlapsOpened: [],
    sterileError: '',
    medMapMesh: true,
    medExplode: false,
    medFocus: false,
    medTrunc: false,
    medBool: 'AND',
    triageIdx: 0,
    triageChoice: null,
    triageScore: 0
  };

  function playTone(freq = 540, dur = 0.05) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.05, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + dur);
    } catch { /* ignore audio blocks */ }
  }

  function stopCpr() {
    state.cprRunning = false;
    if (cprInterval) { clearInterval(cprInterval); cprInterval = null; }
  }

  function cleanup() {
    stopCpr();
    if (audioCtx && audioCtx.state !== 'closed') {
      audioCtx.close().catch(() => {});
      audioCtx = null;
    }
  }

  // ---- LAB 1: BP GAUGE, ECG PULSE & SpO2 CO TRAP ----
  function renderVitals() {
    const cls = classifyBP(state.bpSys, state.bpDia);
    const angle = bpNeedleAngle(state.bpSys, state.bpDia);
    const hrClass = state.hrBpm < 60
      ? { label: 'Bradycardia (< 60 bpm)', color: '#38bdf8' }
      : state.hrBpm > 100
        ? { label: 'Tachycardia (> 100 bpm)', color: '#f87171' }
        : { label: 'Normal Sinus (60–100 bpm)', color: '#10b981' };
    const ecgDur = ((60 / Math.max(40, state.hrBpm)) * 1.8).toFixed(2);

    host.innerHTML = `
      <div class="ip-lab-grid">
        <div class="ip-panel">
          <div class="ip-panel-head">
            <h2 class="ip-panel-title">Classify a blood pressure</h2>
            <span class="pill">L4</span>
          </div>
          <div class="ip-subbox" id="bp-box" style="text-align:center;border-color:${cls.color}">
            <svg viewBox="0 0 240 132" style="width:100%;max-width:280px;margin:0 auto;display:block;overflow:visible" aria-label="AHA Blood Pressure Gauge">
              <path d="M 28 115 A 92 92 0 0 1 48 58" fill="none" stroke="#38bdf8" stroke-width="14" stroke-linecap="round" opacity="0.85"/>
              <path d="M 55 51 A 92 92 0 0 1 94 27" fill="none" stroke="#10b981" stroke-width="14" opacity="0.85"/>
              <path d="M 101 25 A 92 92 0 0 1 139 25" fill="none" stroke="#eab308" stroke-width="14" opacity="0.85"/>
              <path d="M 146 27 A 92 92 0 0 1 185 51" fill="none" stroke="#f97316" stroke-width="14" opacity="0.85"/>
              <path d="M 192 58 A 92 92 0 0 1 207 88" fill="none" stroke="#f43f5e" stroke-width="14" opacity="0.85"/>
              <path d="M 209 94 A 92 92 0 0 1 212 115" fill="none" stroke="#dc2626" stroke-width="14" stroke-linecap="round"/>
              <text x="16" y="128" fill="#38bdf8" font-size="11" font-family="monospace">HYPO</text>
              <text x="58" y="18" fill="#10b981" font-size="11" font-family="monospace">NORM</text>
              <text x="148" y="18" fill="#f97316" font-size="11" font-family="monospace">STG 1-2</text>
              <text x="195" y="128" fill="#dc2626" font-size="11" font-family="monospace">CRISIS</text>
              <g id="bp-needle-g" class="bp-needle" style="transform: rotate(${angle}deg);">
                <line x1="120" y1="115" x2="120" y2="36" stroke="var(--ink-primary)" stroke-width="3.2" stroke-linecap="round"/>
                <circle cx="120" cy="115" r="7" fill="${cls.color}" id="bp-needle-hub"/>
                <circle cx="120" cy="115" r="3" fill="var(--bg-sheet)"/>
              </g>
            </svg>
            <div class="mono" style="font-size:1.9rem;font-weight:700;margin-top:4px" id="bp-readout">${state.bpSys} / ${state.bpDia} <span style="font-size:.82rem;color:var(--ink-muted)">mmHg</span></div>
            <div id="bp-badge" style="display:inline-block;margin-top:6px;padding:3px 12px;border-radius:999px;font-size:.78rem;font-weight:700;background:${cls.color}22;color:${cls.color}">${cls.label}</div>
            <p id="bp-note" style="margin:6px 0 0;font-size:.78rem;color:var(--ink-secondary)">${cls.note}</p>
          </div>
          <div>
            <div class="mono" style="display:flex;justify-content:space-between;font-size:.76rem;margin-bottom:4px"><span>Systolic</span><span id="sys-val">${state.bpSys} mmHg</span></div>
            <input id="sys-slider" class="ip-slider" type="range" min="70" max="210" value="${state.bpSys}" />
          </div>
          <div>
            <div class="mono" style="display:flex;justify-content:space-between;font-size:.76rem;margin-bottom:4px"><span>Diastolic</span><span id="dia-val">${state.bpDia} mmHg</span></div>
            <input id="dia-slider" class="ip-slider" type="range" min="40" max="135" value="${state.bpDia}" />
          </div>
          <div class="ip-chip-row">
            <button class="btn btn-sm btn-secondary" data-bp="84,54">84/54 Hypo</button>
            <button class="btn btn-sm btn-secondary" data-bp="116,74">116/74 Normal</button>
            <button class="btn btn-sm btn-secondary" data-bp="126,76">126/76 Elevated</button>
            <button class="btn btn-sm btn-secondary" data-bp="134,82">134/82 Stage 1</button>
            <button class="btn btn-sm btn-secondary" data-bp="148,94">148/94 Stage 2</button>
            <button class="btn btn-sm btn-secondary" data-bp="160,122">160/122 Crisis</button>
          </div>
        </div>

        <div class="ip-panel">
          <div class="ip-panel-head">
            <h2 class="ip-panel-title">Pulse, and when an oximeter lies</h2>
            <span class="pill">L4</span>
          </div>
          <div class="ip-subbox" style="border-color:${hrClass.color}66">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
              <span class="mono" style="font-size:1.5rem;font-weight:700;color:${hrClass.color}" id="hr-readout">${state.hrBpm} <small style="font-size:.76rem;color:var(--ink-muted)">bpm</small></span>
              <span id="hr-badge" style="padding:2px 10px;border-radius:999px;font-size:.72rem;font-weight:700;background:${hrClass.color}22;color:${hrClass.color}">${hrClass.label}</span>
            </div>
            <svg viewBox="0 0 240 44" style="width:100%;height:46px;display:block">
              <path id="ecg-live-path" class="ecg-path" style="--ecg-dur:${ecgDur}s" d="M0,26 L28,26 L34,21 L39,26 L48,26 L53,32 L59,6 L65,36 L71,26 L86,26 L94,18 L103,26 L148,26 L154,21 L159,26 L168,26 L173,32 L179,6 L185,36 L191,26 L206,26 L214,18 L223,26 L240,26" fill="none" stroke="${hrClass.color}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <input id="hr-slider" class="ip-slider" type="range" min="40" max="150" value="${state.hrBpm}" />
          </div>
          <div class="ip-mini-grid-3">
            <button class="btn btn-sm ${state.pulseSite === 'apical' ? 'btn-primary' : 'btn-secondary'}" data-ps="apical">Apical (5th ICS)</button>
            <button class="btn btn-sm ${state.pulseSite === 'brachial' ? 'btn-primary' : 'btn-secondary'}" data-ps="brachial">Brachial</button>
            <button class="btn btn-sm ${state.pulseSite === 'radial' ? 'btn-primary' : 'btn-secondary'}" data-ps="radial">Radial</button>
          </div>
          <div class="ip-subbox" id="pulse-site-detail" style="font-size:.84rem;line-height:1.52"></div>
          <div class="ip-subbox" id="co-box" style="border-color:${state.coPoisonTrap ? 'var(--crimson)' : 'var(--border-rule)'}">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px">
              <strong class="mono" style="font-size:.72rem;color:${state.coPoisonTrap ? 'var(--crimson)' : 'var(--accent-ink)'}">Carbon monoxide poisoning</strong>
              <button class="btn btn-sm ${state.coPoisonTrap ? 'btn-primary' : 'btn-secondary'}" id="co-trap-toggle">${state.coPoisonTrap ? 'Remove CO' : 'Add CO'}</button>
            </div>
            <div class="ip-mini-grid-2" style="text-align:center">
              <div style="padding:8px;border-radius:8px;background:var(--bg-sheet);border:1px solid var(--border-rule)">
                <div style="font-size:.7rem;color:var(--ink-muted)">Pulse Oximeter (SpO₂)</div>
                <div class="mono" style="font-size:1.3rem;font-weight:700;color:var(--sage)">${state.coPoisonTrap ? '99%' : '98%'}</div>
                <div style="font-size:.7rem;color:${state.coPoisonTrap ? 'var(--ochre)' : 'var(--ink-muted)'}">${state.coPoisonTrap ? 'Falsely normal' : 'Normal (95–100%)'}</div>
              </div>
              <div style="padding:8px;border-radius:8px;background:var(--bg-sheet);border:1px solid ${state.coPoisonTrap ? 'var(--crimson)' : 'var(--border-rule)'}">
                <div style="font-size:.7rem;color:var(--ink-muted)">CO-Oximeter (SaO₂)</div>
                <div class="mono" style="font-size:1.3rem;font-weight:700;color:${state.coPoisonTrap ? 'var(--crimson)' : 'var(--sage)'}">${state.coPoisonTrap ? '72%' : '98%'}</div>
                <div style="font-size:.7rem;color:${state.coPoisonTrap ? 'var(--crimson)' : 'var(--ink-muted)'}">${state.coPoisonTrap ? 'Severe hypoxaemia' : 'Measures all Hb'}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    const psInfo = {
      apical: '<strong>Apical (Auscultation):</strong> 5th left intercostal space, medial to mid-clavicular line. Always use this one if the rhythm is irregular (asked in 25/26 Q13).',
      brachial: '<strong>Brachial (Peripheral):</strong> Medially in antecubital fossa (inner elbow). Primary site for BP cuff auscultation.',
      radial: '<strong>Radial (Peripheral):</strong> Thumb side of inner wrist. Palpate with index &amp; middle finger pads — <strong>never thumb</strong>.'
    };
    host.querySelector('#pulse-site-detail').innerHTML = psInfo[state.pulseSite];

    // Smooth in-place BP slider updates (never rebuilds DOM)
    const updateBP = () => {
      const c = classifyBP(state.bpSys, state.bpDia);
      host.querySelector('#bp-needle-g').style.transform = `rotate(${bpNeedleAngle(state.bpSys, state.bpDia)}deg)`;
      host.querySelector('#bp-needle-hub').setAttribute('fill', c.color);
      host.querySelector('#bp-box').style.borderColor = c.color;
      host.querySelector('#bp-readout').innerHTML = `${state.bpSys} / ${state.bpDia} <span style="font-size:.82rem;color:var(--ink-muted)">mmHg</span>`;
      const badge = host.querySelector('#bp-badge');
      badge.textContent = c.label;
      badge.style.background = `${c.color}22`;
      badge.style.color = c.color;
      host.querySelector('#bp-note').textContent = c.note;
      host.querySelector('#sys-val').textContent = `${state.bpSys} mmHg`;
      host.querySelector('#dia-val').textContent = `${state.bpDia} mmHg`;
      host.querySelectorAll('[data-bp]').forEach(b => {
        const on = b.dataset.bp === `${state.bpSys},${state.bpDia}`;
        b.classList.toggle('btn-primary', on);
        b.classList.toggle('btn-secondary', !on);
      });
    };
    host.querySelector('#sys-slider').addEventListener('input', e => { state.bpSys = Number(e.target.value); updateBP(); });
    host.querySelector('#dia-slider').addEventListener('input', e => { state.bpDia = Number(e.target.value); updateBP(); });
    host.querySelectorAll('[data-bp]').forEach(b => b.addEventListener('click', () => {
      const [s, d] = b.dataset.bp.split(',').map(Number);
      state.bpSys = s; state.bpDia = d;
      host.querySelector('#sys-slider').value = s;
      host.querySelector('#dia-slider').value = d;
      updateBP(); playTone(560, 0.04);
    }));

    // Smooth in-place HR slider updates
    host.querySelector('#hr-slider').addEventListener('input', e => {
      state.hrBpm = Number(e.target.value);
      const hc = state.hrBpm < 60 ? { label: 'Bradycardia (< 60 bpm)', color: '#38bdf8' }
        : state.hrBpm > 100 ? { label: 'Tachycardia (> 100 bpm)', color: '#f87171' }
          : { label: 'Normal Sinus (60–100 bpm)', color: '#10b981' };
      const r = host.querySelector('#hr-readout');
      const b = host.querySelector('#hr-badge');
      const p = host.querySelector('#ecg-live-path');
      r.innerHTML = `${state.hrBpm} <small style="font-size:.76rem;color:var(--ink-muted)">bpm</small>`;
      r.style.color = hc.color;
      b.textContent = hc.label;
      b.style.background = `${hc.color}22`;
      b.style.color = hc.color;
      p.setAttribute('stroke', hc.color);
      p.style.setProperty('--ecg-dur', `${((60 / Math.max(40, state.hrBpm)) * 1.8).toFixed(2)}s`);
    });

    host.querySelectorAll('[data-ps]').forEach(b => b.addEventListener('click', () => {
      state.pulseSite = b.dataset.ps;
      host.querySelectorAll('[data-ps]').forEach(x => {
        x.classList.toggle('btn-primary', x.dataset.ps === state.pulseSite);
        x.classList.toggle('btn-secondary', x.dataset.ps !== state.pulseSite);
      });
      host.querySelector('#pulse-site-detail').innerHTML = psInfo[state.pulseSite];
    }));
    host.querySelector('#co-trap-toggle').addEventListener('click', () => {
      state.coPoisonTrap = !state.coPoisonTrap;
      playTone(state.coPoisonTrap ? 320 : 540, 0.05);
      renderVitals();
    });
  }

  // ---- LAB 2: CPR METRONOME, DEPTH PISTON, SCENARIOS & AED ----
  function renderCpr() {
    const cycleNum = Math.floor(state.cprCount / 30) + 1;
    const inCycle = state.cprCount % 30;
    const ringC = 2 * Math.PI * 50;
    const ringOffset = ringC * (1 - inCycle / 30);

    const SCENARIOS = {
      arrest: { badge: 'C-A-B · 30:2', color: 'var(--crimson)', title: 'Unresponsive + No Normal Breathing + No Pulse (≤10 s)', action: 'Verify scene safety → shout for help → delegate 999 + AED → start 30:2 CPR on a firm surface.', numbers: '100–120/min · 5–6 cm (2–2.4 in) · 1 s breaths (500–600 mL) · Switch every 5 cycles (~2 min).', trap: 'Gasping is NOT normal breathing, and NEVER palpate bilateral carotid pulses simultaneously.' },
      resp: { badge: 'RESCUE BREATHS', color: 'var(--accent-ink)', title: 'Unresponsive + Definite Pulse + Not Breathing', action: 'Open airway (head-tilt chin-lift) and give rescue breaths ONLY — do NOT compress.', numbers: '10 breaths/min (1 every 6 s), each over 1 s. Recheck pulse ≤10 s every 2 min.', trap: 'Avoid fast/forceful breaths (causes gastric inflation).' },
      recov: { badge: 'RECOVERY', color: 'var(--sage)', title: 'Unresponsive + Pulse Present + Normal Breathing', action: 'Roll victim TOWARDS you into recovery position to maintain patent airway.', numbers: 'Monitor consciousness, pulse & respiration continuously until EMS arrives.', trap: 'Roll TOWARDS you, not away.' },
      cspine: { badge: 'JAW-THRUST', color: 'var(--ochre)', title: 'Suspected Head, Neck, or Cervical Spine Trauma', action: 'Use JAW-THRUST maneuver (lift mandible forward without tilting head/neck).', numbers: 'Log-roll head, neck & back as a single unit if turning is essential.', trap: 'Avoid head-tilt chin-lift in suspected C-spine injury.' },
      aed: { badge: 'CLEAR & SHOCK', color: 'var(--accent-ink)', title: 'AED Prompts: "Shock Advised"', action: 'Shout "STAY CLEAR", press Shock, then IMMEDIATELY resume CPR.', numbers: 'Every minute of AED delay cuts survival by 7–10%.', trap: 'Do NOT pause after shock to feel for a pulse.' },
      drown: { badge: '5 CYCLES FIRST', color: 'var(--accent-ink)', title: 'Lone Rescuer + Unresponsive Drowning Victim', action: 'Give 5 cycles of CPR (30:2) BEFORE leaving victim to call 999.', numbers: '5 cycles ≈ 2 min first (hypoxic arrest).', trap: 'Opposite of standard adult witnessed collapse.' },
      rib: { badge: 'DO NOT STOP', color: 'var(--crimson)', title: 'Rib Crack / Suspected Fracture Mid-CPR', action: 'DO NOT stop CPR. Briefly verify hand placement & depth, then keep going.', numbers: 'Stop ONLY when EMS takes over or victim wakes up.', trap: 'Stopping compressions is fatal.' }
    };

    host.innerHTML = `
      <div class="ip-lab-grid">
        <div class="ip-panel">
          <div class="ip-panel-head">
            <h2 class="ip-panel-title">Keep the rhythm at 110 a minute</h2>
            <span class="pill">L7</span>
          </div>
          <div class="ip-subbox ip-mini-grid-2" style="align-items:center">
            <div style="text-align:center">
              <div style="position:relative;width:128px;height:128px;margin:0 auto">
                <svg viewBox="0 0 120 120" style="width:100%;height:100%;transform:rotate(-90deg)">
                  <circle cx="60" cy="60" r="50" fill="none" stroke="var(--border-strong)" stroke-width="8"/>
                  <circle id="cpr-ring" cx="60" cy="60" r="50" fill="none" stroke="var(--accent)" stroke-width="8" stroke-linecap="round" stroke-dasharray="${ringC.toFixed(1)}" stroke-dashoffset="${ringOffset.toFixed(1)}"/>
                </svg>
                <div class="mono" style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center">
                  <span id="cpr-count" style="font-size:1.9rem;font-weight:700">${inCycle}</span>
                  <span style="font-size:.75rem;color:var(--ink-muted)">/ 30, cycle <span id="cpr-cycle">${cycleNum}</span></span>
                </div>
              </div>
              <div class="pill pill-ochre" style="margin-top:8px">Swap after 5 cycles</div>
            </div>
            <div>
              <div class="mono" style="display:flex;justify-content:space-between;font-size:.72rem;margin-bottom:4px"><span>Depth</span><span style="color:var(--sage)">2–2.4 in</span></div>
              <div style="position:relative;height:130px;border-radius:10px;border:1px solid var(--border-strong);background:var(--bg-sheet);overflow:hidden;padding:6px">
                <div style="position:absolute;left:0;right:0;top:71%;height:14%;background:var(--sage-soft);border-top:1px dashed var(--sage);border-bottom:1px dashed var(--sage);font-size:.75rem;color:var(--sage);padding:0 6px" class="mono">5–6 cm</div>
                <div style="position:absolute;left:0;right:0;top:85%;border-top:1px dashed var(--crimson);font-size:.75rem;color:var(--crimson);padding:0 6px" class="mono">Too deep</div>
                <div id="cpr-piston" class="cpr-piston mono" style="width:52px;height:24px;margin:0 auto;border-radius:6px;background:var(--btn-primary-bg);color:var(--btn-primary-ink);font-size:.75rem;font-weight:700;display:flex;align-items:center;justify-content:center">PUSH</div>
              </div>
            </div>
          </div>
          <div style="display:flex;justify-content:center;gap:8px">
            <button class="btn btn-primary" id="cpr-toggle-btn">${state.cprRunning ? '■ Stop Metronome' : '▶ Start 110 BPM'}</button>
            <button class="btn btn-secondary" id="cpr-reset-btn">Reset</button>
          </div>
        </div>

        <div class="ip-panel">
          <div class="ip-panel-head">
            <h2 class="ip-panel-title">Test your own rate</h2>
            <span class="pill pill-accent">100–120 BPM</span>
          </div>
          <div class="ip-subbox" style="text-align:center">
            <div class="mono" style="font-size:2.3rem;font-weight:700" id="tap-bpm-val">-- <span style="font-size:.82rem;color:var(--ink-muted)">BPM</span></div>
            <div id="tap-bpm-status" style="font-size:.78rem;color:var(--ink-secondary);margin-bottom:10px">Tap repeatedly at compression rhythm</div>
            <button id="cpr-tap-btn" class="btn btn-primary" style="width:100%;padding:14px;font-size:.96rem">TAP TO COMPRESS</button>
          </div>
          <div class="ip-mini-grid-2" style="font-size:.8rem">
            <div class="ip-subbox"><strong style="color:var(--ochre)">1st Step (Q16):</strong> Verify scene safety FIRST before approaching.</div>
            <div class="ip-subbox"><strong style="color:var(--accent-ink)">Ratio:</strong> 30:2 compressions:breaths; full recoil, &lt;10 s pause.</div>
          </div>
        </div>
      </div>

      <div class="ip-lab-grid" style="margin-top:16px">
        <div class="ip-panel">
          <div class="ip-panel-head"><h2 class="ip-panel-title">What would you do?</h2><span class="pill">L7</span></div>
          <div class="ip-chip-row">
            ${Object.entries({ arrest: 'Cardiac Arrest', resp: 'Pulse+, No Breath', recov: 'Recovery', cspine: 'C-Spine', aed: 'AED Shock', drown: 'Drowning', rib: 'Rib Crack' })
              .map(([k, lbl]) => `<button class="btn btn-sm ${state.cprScen === k ? 'btn-primary' : 'btn-secondary'}" data-cpr-scen="${k}">${lbl}</button>`).join('')}
          </div>
          <div class="ip-subbox" id="cpr-scen-card" style="font-size:.84rem;line-height:1.55"></div>
        </div>
        <div class="ip-panel">
          <div class="ip-panel-head"><h2 class="ip-panel-title">Where the AED pads go</h2><span class="pill">L7</span></div>
          <div class="ip-mini-grid-3">
            <button class="btn btn-sm ${state.cprVis === 'adult' ? 'btn-primary' : 'btn-secondary'}" data-cpr-vis="adult">Adult (≥8y)</button>
            <button class="btn btn-sm ${state.cprVis === 'child' ? 'btn-primary' : 'btn-secondary'}" data-cpr-vis="child">Child (1–8y)</button>
            <button class="btn btn-sm ${state.cprVis === 'masks' ? 'btn-primary' : 'btn-secondary'}" data-cpr-vis="masks">3 Mask Grips</button>
          </div>
          <div class="ip-subbox" id="cpr-vis-panel" style="font-size:.84rem;line-height:1.55"></div>
        </div>
      </div>
    `;

    const drawScen = (k) => {
      const s = SCENARIOS[k];
      host.querySelector('#cpr-scen-card').innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px">
          <strong>${s.title}</strong>
          <span class="mono" style="font-size:.75rem;font-weight:700;color:${s.color}">${s.badge}</span>
        </div>
        <div><strong style="color:var(--accent-ink)">Action:</strong> ${s.action}</div>
        <div style="margin-top:4px"><strong>Numbers:</strong> <span class="mono">${s.numbers}</span></div>
        <div style="margin-top:6px;padding-top:6px;border-top:1px solid var(--border-rule);color:var(--ochre)"><strong>Easy to get wrong:</strong> ${s.trap}</div>
      `;
    };
    const drawVis = (m) => {
      const p = host.querySelector('#cpr-vis-panel');
      if (m === 'adult') {
        p.innerHTML = `<div class="ip-mini-grid-2" style="align-items:center">
          <svg viewBox="0 0 180 140" style="width:100%;max-width:165px;margin:0 auto">
            <path d="M55,22 C65,14 115,14 125,22 L145,42 L140,132 L40,132 L35,42 Z" fill="var(--bg-sheet)" stroke="var(--border-strong)" stroke-width="2"/>
            <rect x="46" y="40" width="32" height="24" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>
            <text x="62" y="55" text-anchor="middle" font-size="11" font-family="monospace" fill="var(--accent-ink)" font-weight="700">PAD 1</text>
            <rect x="106" y="78" width="30" height="30" rx="4" fill="var(--ochre-soft)" stroke="var(--ochre)" stroke-width="2"/>
            <text x="121" y="96" text-anchor="middle" font-size="11" font-family="monospace" fill="var(--ochre)" font-weight="700">PAD 2</text>
            <line x1="78" y1="58" x2="105" y2="82" stroke="var(--crimson)" stroke-width="2" stroke-dasharray="4 3"/>
          </svg>
          <div><strong>Adults &amp; ≥8 yrs:</strong> Pad 1 below right collarbone; Pad 2 below &amp; lateral to left nipple. Bare chest &amp; wipe dry.</div>
        </div>`;
      } else if (m === 'child') {
        p.innerHTML = `<div class="ip-mini-grid-2" style="align-items:center">
          <svg viewBox="0 0 210 140" style="width:100%;max-width:190px;margin:0 auto">
            <path d="M24,28 C32,22 68,22 76,28 L88,44 L84,122 L16,122 L12,44 Z" fill="var(--bg-sheet)" stroke="var(--border-strong)" stroke-width="2"/>
            <rect x="34" y="54" width="32" height="34" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>
            <text x="50" y="74" text-anchor="middle" font-size="11" font-family="monospace" fill="var(--accent-ink)" font-weight="700">FRONT</text>
            <path d="M134,28 C142,22 178,22 186,28 L198,44 L194,122 L126,122 L122,44 Z" fill="var(--bg-sheet)" stroke="var(--border-strong)" stroke-width="2"/>
            <rect x="144" y="54" width="32" height="34" rx="4" fill="var(--ochre-soft)" stroke="var(--ochre)" stroke-width="2"/>
            <text x="160" y="74" text-anchor="middle" font-size="11" font-family="monospace" fill="var(--ochre)" font-weight="700">BACK</text>
          </svg>
          <div><strong>Children 1–8 yrs:</strong> Child pads anterolateral. If only adult pads available, place <strong>anterior–posterior</strong> (center chest + center back).</div>
        </div>`;
      } else {
        p.innerHTML = `<div style="display:grid;gap:8px">
          <div><strong style="color:var(--accent-ink)">1. Lateral (1-rescuer pocket mask):</strong> Top thumb/index seal upper edge; lower thumb seals bottom while fingers lift jaw.</div>
          <div><strong style="color:var(--ochre)">2. Cephalic (2-rescuer pocket mask):</strong> Both thumbs &amp; index fingers seal mask edges; remaining fingers lift both jaw angles.</div>
          <div><strong style="color:var(--sage)">3. E-C Clamp (Bag-Mask):</strong> 3 fingers form "E" lifting jaw; thumb &amp; index form "C" sealing mask.</div>
        </div>`;
      }
    };

    drawScen(state.cprScen);
    drawVis(state.cprVis);

    host.querySelectorAll('[data-cpr-scen]').forEach(b => b.addEventListener('click', () => {
      state.cprScen = b.dataset.cprScen;
      host.querySelectorAll('[data-cpr-scen]').forEach(x => {
        x.classList.toggle('btn-primary', x.dataset.cprScen === state.cprScen);
        x.classList.toggle('btn-secondary', x.dataset.cprScen !== state.cprScen);
      });
      drawScen(state.cprScen);
    }));
    host.querySelectorAll('[data-cpr-vis]').forEach(b => b.addEventListener('click', () => {
      state.cprVis = b.dataset.cprVis;
      host.querySelectorAll('[data-cpr-vis]').forEach(x => {
        x.classList.toggle('btn-primary', x.dataset.cprVis === state.cprVis);
        x.classList.toggle('btn-secondary', x.dataset.cprVis !== state.cprVis);
      });
      drawVis(state.cprVis);
    }));

    host.querySelector('#cpr-toggle-btn').addEventListener('click', () => {
      if (state.cprRunning) { stopCpr(); renderCpr(); return; }
      state.cprRunning = true;
      host.querySelector('#cpr-toggle-btn').textContent = '■ Stop Metronome';
      const beatMs = Math.round(60000 / state.cprBpm);
      cprInterval = setInterval(() => {
        state.cprCount += 1;
        const cyc = Math.floor(state.cprCount / 30) + 1;
        const inc = state.cprCount % 30;
        const disp = inc === 0 ? 30 : inc;
        const cntEl = host.querySelector('#cpr-count');
        const cycEl = host.querySelector('#cpr-cycle');
        const ring = host.querySelector('#cpr-ring');
        const piston = host.querySelector('#cpr-piston');
        if (cntEl) cntEl.textContent = disp;
        if (cycEl) cycEl.textContent = inc === 0 ? cyc - 1 : cyc;
        if (ring) ring.style.strokeDashoffset = (ringC * (1 - disp / 30)).toFixed(1);
        if (piston) {
          piston.style.transform = 'translateY(76px)';
          setTimeout(() => { if (piston) piston.style.transform = 'translateY(0px)'; }, Math.round(beatMs * 0.42));
        }
        playTone(inc === 0 ? 880 : 520, 0.045);
      }, beatMs);
    });
    host.querySelector('#cpr-reset-btn').addEventListener('click', () => {
      stopCpr(); state.cprCount = 0; state.cprTapTimes = []; renderCpr();
    });
    host.querySelector('#cpr-tap-btn').addEventListener('click', () => {
      const now = performance.now();
      if (state.cprTapTimes.length && now - state.cprTapTimes[state.cprTapTimes.length - 1] > 2000) state.cprTapTimes = [];
      state.cprTapTimes.push(now);
      if (state.cprTapTimes.length > 6) state.cprTapTimes.shift();
      playTone(620, 0.04);
      if (state.cprTapTimes.length >= 2) {
        const span = state.cprTapTimes[state.cprTapTimes.length - 1] - state.cprTapTimes[0];
        const bpm = Math.round(((state.cprTapTimes.length - 1) / span) * 60000);
        const good = bpm >= 100 && bpm <= 120;
        const color = good ? 'var(--sage)' : (bpm < 100 ? '#38bdf8' : 'var(--crimson)');
        host.querySelector('#tap-bpm-val').innerHTML = `<span style="color:${color}">${bpm}</span> <span style="font-size:.82rem;color:var(--ink-muted)">BPM</span>`;
        const st = host.querySelector('#tap-bpm-status');
        st.textContent = good ? 'Good. You are between 100 and 120.' : (bpm < 100 ? 'Too slow. Push faster.' : 'Too fast. Let the chest rise fully.');
        st.style.color = color;
      }
    });
  }

  // ---- LAB 3: THOMAS-KILMANN 2D MATRIX ----
  function renderConflict() {
    const tkData = {
      competing: { name: 'Competing', x: 56, y: 44, axes: 'High Assertiveness · Low Cooperativeness', color: '#f87171', when: 'Quick decisive emergencies or unpopular safety rules.' },
      collaborating: { name: 'Collaborating', x: 224, y: 44, axes: 'High Assertiveness · High Cooperativeness', color: '#10b981', when: 'Complex care plans needing full win-win buy-in.' },
      compromising: { name: 'Compromising', x: 140, y: 110, axes: 'Moderate Assertiveness · Moderate Coop.', color: '#f59e0b', when: 'Temporary settlements under tight time pressure.' },
      avoiding: { name: 'Avoiding', x: 56, y: 176, axes: 'Low Assertiveness · Low Cooperativeness', color: '#94a3b8', when: 'Trivial issues or cooling emotions first.' },
      accommodating: { name: 'Accommodating', x: 224, y: 176, axes: 'Low Assertiveness · High Cooperativeness', color: '#38bdf8', when: 'Issue matters far more to the other party.' }
    };
    const tkQuizzes = [
      { q: 'Emergency code blue: senior doctor directs immediate defibrillation without holding a team vote.', ans: 'competing' },
      { q: 'Nurse, pharmacist & doctor redesign a complex discharge plan so every discipline’s safety concern is fully met.', ans: 'collaborating' },
      { q: 'A junior student accepts extra slides they barely have time for just to keep a dominant teammate happy.', ans: 'accommodating' }
    ];
    const active = tkData[state.conflictStyle];
    const qz = tkQuizzes[state.tkQuizIdx % tkQuizzes.length];

    host.innerHTML = `
      <div class="ip-lab-grid">
        <div class="ip-panel">
          <div class="ip-panel-head"><h2 class="ip-panel-title">Five ways to handle conflict</h2><span class="pill">L2</span></div>
          <div class="ip-subbox">
            <svg viewBox="0 0 280 220" style="width:100%;height:auto;display:block">
              <line x1="26" y1="196" x2="262" y2="196" stroke="var(--border-strong)" stroke-width="2"/>
              <line x1="26" y1="196" x2="26" y2="18" stroke="var(--border-strong)" stroke-width="2"/>
              <line x1="140" y1="24" x2="140" y2="196" stroke="var(--border-rule)" stroke-width="1" stroke-dasharray="3 3"/>
              <line x1="26" y1="110" x2="258" y2="110" stroke="var(--border-rule)" stroke-width="1" stroke-dasharray="3 3"/>
              <text x="144" y="213" text-anchor="middle" fill="var(--ink-muted)" font-size="11" font-family="monospace">COOPERATIVENESS →</text>
              <text x="12" y="110" text-anchor="middle" fill="var(--ink-muted)" font-size="11" font-family="monospace" transform="rotate(-90 12 110)">ASSERTIVENESS →</text>
              <g class="tk-cursor" style="transform: translate(${active.x}px, ${active.y}px)">
                <circle cx="0" cy="0" r="24" fill="${active.color}" opacity="0.2"/>
                <circle cx="0" cy="0" r="18" fill="none" stroke="${active.color}" stroke-width="2"/>
              </g>
              ${Object.entries(tkData).map(([k, v]) => `
                <g class="tk-node" data-tk="${k}" style="cursor:pointer">
                  <circle cx="${v.x}" cy="${v.y}" r="11" fill="${v.color}" opacity="${k === state.conflictStyle ? '1' : '0.45'}"/>
                  <text x="${v.x}" y="${v.y + 23}" text-anchor="middle" fill="${k === state.conflictStyle ? 'var(--ink-primary)' : 'var(--ink-muted)'}" font-size="11" font-weight="${k === state.conflictStyle ? '700' : '500'}">${v.name}</text>
                </g>
              `).join('')}
            </svg>
          </div>
          <div class="ip-subbox" style="border-color:${active.color}88">
            <div class="display" style="font-weight:700;font-size:1.05rem;color:${active.color}">${active.name}</div>
            <div class="mono" style="font-size:.72rem;color:var(--ink-muted)">${active.axes}</div>
            <p style="margin:6px 0 0;font-size:.86rem">${active.when}</p>
          </div>
        </div>

        <div class="ip-panel">
          <div class="ip-panel-head">
            <span class="pill pill-ochre">Scenario ${(state.tkQuizIdx % tkQuizzes.length) + 1}/${tkQuizzes.length}</span>
            <button class="btn btn-sm btn-secondary" id="tk-next-q">Next Scenario →</button>
          </div>
          <div class="ip-subbox" style="font-size:.96rem;font-weight:600;line-height:1.5">${qz.q}</div>
          <div class="ip-chip-row">
            ${Object.entries(tkData).map(([k, v]) => {
              const picked = state.tkQuizPicked === k;
              const right = state.tkQuizPicked && k === qz.ans;
              const wrong = picked && k !== qz.ans;
              return `<button class="btn btn-sm ${right ? 'btn-primary' : 'btn-secondary'}" style="${wrong ? 'border-color:var(--crimson);color:var(--crimson)' : ''}" data-tkq="${k}">${v.name}</button>`;
            }).join('')}
          </div>
          ${state.tkQuizPicked ? `
            <div class="ip-core-bar" style="margin:0;border-left-color:${state.tkQuizPicked === qz.ans ? 'var(--sage)' : 'var(--crimson)'};background:${state.tkQuizPicked === qz.ans ? 'var(--sage-soft)' : 'var(--crimson-soft)'}">
              <strong>${state.tkQuizPicked === qz.ans ? 'Right.' : `Answer: ${tkData[qz.ans].name}`}</strong> ${tkData[qz.ans].axes}
            </div>
          ` : ''}
        </div>
      </div>
    `;
    host.querySelectorAll('.tk-node').forEach(n => n.addEventListener('click', () => { state.conflictStyle = n.dataset.tk; playTone(520, 0.04); renderConflict(); }));
    host.querySelectorAll('[data-tkq]').forEach(b => b.addEventListener('click', () => { state.tkQuizPicked = b.dataset.tkq; state.conflictStyle = b.dataset.tkq; playTone(b.dataset.tkq === qz.ans ? 720 : 260, 0.05); renderConflict(); }));
    host.querySelector('#tk-next-q').addEventListener('click', () => { state.tkQuizIdx += 1; state.tkQuizPicked = null; renderConflict(); });
  }

  // ---- LAB 4: TCM SYNDROMES & HERB-DRUG TRAP ----
  function renderTcm() {
    const clues = [
      { id: 'c1', label: 'Aversion to cold', syn: 'cold' },
      { id: 'c2', label: 'Clear & thin phlegm', syn: 'cold' },
      { id: 'c3', label: 'No sweating', syn: 'cold' },
      { id: 'c4', label: 'Thin white tongue coat', syn: 'cold' },
      { id: 'h1', label: 'Fever & sore throat', syn: 'heat' },
      { id: 'h2', label: 'Yellow & thick phlegm', syn: 'heat' },
      { id: 'h3', label: 'Sweating present', syn: 'heat' },
      { id: 'h4', label: 'Thin yellow tongue coat', syn: 'heat' }
    ];
    const coldHits = state.tcmSelectedClues.filter(id => id.startsWith('c')).length;
    const heatHits = state.tcmSelectedClues.filter(id => id.startsWith('h')).length;

    host.innerHTML = `
      <div class="ip-panel">
        <div class="ip-panel-head">
          <div class="ip-chip-row">
            <button class="btn btn-sm ${state.tcmMode === 'same-diff' ? 'btn-primary' : 'btn-secondary'}" data-tcm="same-diff">同病異治 · Same Disease, Diff. Syndrome</button>
            <button class="btn btn-sm ${state.tcmMode === 'diff-same' ? 'btn-primary' : 'btn-secondary'}" data-tcm="diff-same">異病同治 · Diff. Diseases, Same Syndrome</button>
          </div>
          <span class="pill">L5</span>
        </div>
        ${state.tcmMode === 'same-diff' ? `
          <div class="ip-subbox">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;font-size:.76rem">
              <strong class="mono" style="color:var(--accent-ink)">Tap the signs your patient has</strong>
              ${state.tcmSelectedClues.length ? `<button class="btn btn-sm btn-ghost" id="tcm-clear">Clear</button>` : ''}
            </div>
            <div class="ip-chip-row">
              ${clues.map(cl => {
                const on = state.tcmSelectedClues.includes(cl.id);
                return `<button class="btn btn-sm ${on ? 'btn-primary' : 'btn-secondary'}" data-clue="${cl.id}">${cl.label}</button>`;
              }).join('')}
            </div>
          </div>
          ${coldHits + heatHits ? `<div class="ip-core-bar" style="margin:0" role="status">${coldHits && heatHits ? 'The signs disagree. One pattern should explain them all, so check your choices.' : `${coldHits + heatHits === 1 ? 'This points' : `All ${coldHits + heatHits} signs point`} to <strong>wind-${coldHits ? 'cold' : 'heat'}</strong>. Treat by ${coldHits ? 'expelling the cold' : 'removing the heat'}.`}</div>` : ''}
          <div class="ip-lab-grid">
            <div class="ip-subbox" style="border-color:${coldHits > heatHits ? '#38bdf8' : 'var(--border-rule)'}">
              <div class="mono" style="display:flex;justify-content:space-between;font-size:.72rem;color:#38bdf8"><span>WIND-COLD</span><span>${coldHits} clues</span></div>
              <strong style="display:block;margin:4px 0">Principle: Expel the Cold</strong>
              <p style="margin:0;font-size:.82rem;color:var(--ink-secondary)">Aversion to cold · Clear thin phlegm · No sweating · Thin white coat · Floating tight pulse.</p>
            </div>
            <div class="ip-subbox" style="border-color:${heatHits > coldHits ? 'var(--crimson)' : 'var(--border-rule)'}">
              <div class="mono" style="display:flex;justify-content:space-between;font-size:.72rem;color:var(--crimson)"><span>WIND-HEAT</span><span>${heatHits} clues</span></div>
              <strong style="display:block;margin:4px 0">Principle: Remove the Heat</strong>
              <p style="margin:0;font-size:.82rem;color:var(--ink-secondary)">Fever &amp; sore throat · Yellow thick phlegm · Sweating · Thin yellow coat · Floating rapid pulse.</p>
            </div>
          </div>
        ` : `
          <div class="ip-lab-grid">
            <div class="ip-subbox">
              <div class="mono" style="font-size:.72rem;color:var(--ink-muted);margin-bottom:8px">WESTERN MEDICINE (2 DISEASES)</div>
              <div class="ip-mini-grid-2">
                <div style="padding:10px;border-radius:8px;background:var(--bg-sheet);border:1px solid var(--border-rule)"><strong>Anemia</strong><div style="font-size:.78rem;color:var(--ink-secondary)">WM: Iron supplements</div></div>
                <div style="padding:10px;border-radius:8px;background:var(--bg-sheet);border:1px solid var(--border-rule)"><strong>Amenorrhea</strong><div style="font-size:.78rem;color:var(--ink-secondary)">WM: Hormone therapy</div></div>
              </div>
              <p style="margin:8px 0 0;font-size:.8rem;color:var(--ink-secondary)">Shared pattern: Pale face, dizziness, fatigue, numbness of limbs.</p>
            </div>
            <div class="ip-subbox" style="border-color:var(--accent);background:var(--accent-soft)">
              <div class="mono" style="font-size:.72rem;color:var(--accent-ink)">TCM · SAME SYNDROME</div>
              <strong style="display:block;font-size:1.15rem;margin:4px 0">Deficiency of Blood</strong>
              <p style="margin:0;font-size:.86rem">Treatment: <strong>Supplement Blood</strong> — identical therapeutic principle for both conditions.</p>
            </div>
          </div>
        `}
        <div class="ip-core-bar" style="margin:0;border-left-color:var(--ochre);background:var(--ochre-soft)">
          <strong>Herb and drug together (asked in 25/26 Q9):</strong> Avoid combining blood-circulating Chinese herbs (e.g. Danshen/Danggui) with Western anticoagulants (e.g. warfarin). The bleeding risk goes up.
        </div>
      </div>
    `;
    host.querySelectorAll('[data-tcm]').forEach(b => b.addEventListener('click', () => { state.tcmMode = b.dataset.tcm; renderTcm(); }));
    host.querySelectorAll('[data-clue]').forEach(b => b.addEventListener('click', () => {
      const id = b.dataset.clue;
      if (state.tcmSelectedClues.includes(id)) state.tcmSelectedClues = state.tcmSelectedClues.filter(x => x !== id);
      else state.tcmSelectedClues.push(id);
      playTone(540, 0.04);
      renderTcm();
    }));
    host.querySelector('#tcm-clear')?.addEventListener('click', () => { state.tcmSelectedClues = []; renderTcm(); });
  }

  // ---- LAB 5: EMAIL ETIQUETTE LINTER & SBAR BUILDER ----
  function renderEmail() {
    const sbarFrags = [
      { id: 'fA', slot: 'A', text: 'HR 118 bpm, BP 102/64 mmHg, RR 28/min; I am concerned about acute pulmonary embolism or deterioration.' },
      { id: 'fS', slot: 'S', text: 'I am calling about Mr Chan in Bed 12 who suddenly developed chest tightness and SpO₂ dropped to 89%.' },
      { id: 'fR', slot: 'R', text: 'Please review him within 10 min; should I start 4L O₂ and order an urgent ECG now?' },
      { id: 'fB', slot: 'B', text: 'He is a 68-year-old male admitted 2 days ago for hip arthroplasty, with COPD and penicillin allergy.' }
    ];

    const evalLint = () => {
      const subjWords = state.emailSubject.trim() ? state.emailSubject.trim().split(/\s+/).length : 0;
      const isOfficial = /@(link\.cuhk\.edu\.hk|cuhk\.edu\.hk|ha\.org\.hk|gov\.hk)$/i.test(state.emailFrom.trim());
      const subjGood = subjWords >= 2 && subjWords <= 10;
      const hasBlame = /(WHY|ASAP|ALWAYS LATE|ANNOYING|STUPID|FAULT|!!!|\?\!)/i.test(state.emailBody) || /[A-Z]{5,}/.test(state.emailBody);
      const hasSign = /(regards|sincerely|thanks|thank you|best)/i.test(state.emailBody);
      const score = (isOfficial ? 25 : 0) + (subjGood ? 25 : 0) + (!hasBlame && state.emailBody.trim().length > 15 ? 30 : 0) + (hasSign ? 20 : 0);
      return { subjWords, isOfficial, subjGood, hasBlame, hasSign, score };
    };

    const lintHtml = () => {
      const e = evalLint();
      const col = e.score >= 80 ? 'var(--sage)' : e.score >= 50 ? 'var(--ochre)' : 'var(--crimson)';
      return `
        <div class="ip-lab-grid is-asymmetric">
          <div class="ip-panel">
            <div class="ip-panel-head">
              <h2 class="ip-panel-title">Write a clinical email</h2>
              <div class="ip-chip-row">
                <button class="btn btn-sm btn-secondary" id="em-bad">Messy Example</button>
                <button class="btn btn-sm btn-primary" id="em-good">Model Example</button>
              </div>
            </div>
            <div class="ip-mini-grid-2">
              <div><label class="mono" style="font-size:.75rem;color:var(--ink-muted)">FROM</label><input id="em-from" class="ip-input" value="${state.emailFrom.replace(/"/g, '&quot;')}" /></div>
              <div><label class="mono" style="font-size:.75rem;color:var(--ink-muted)">TO</label><input id="em-to" class="ip-input" value="${state.emailTo.replace(/"/g, '&quot;')}" /></div>
              <div><label class="mono" style="font-size:.75rem;color:var(--ink-muted)">CC (FYI)</label><input id="em-cc" class="ip-input" value="${state.emailCc.replace(/"/g, '&quot;')}" /></div>
              <div><label class="mono" style="font-size:.75rem;color:var(--ink-muted)">BCC (Hidden)</label><input id="em-bcc" class="ip-input" value="${state.emailBcc.replace(/"/g, '&quot;')}" placeholder="Optional" /></div>
            </div>
            <div>
              <div class="mono" style="display:flex;justify-content:space-between;font-size:.75rem;color:var(--ink-muted)"><span>SUBJECT (≤10 words)</span><span id="em-wc" style="color:${e.subjGood ? 'var(--sage)' : 'var(--crimson)'}">${e.subjWords}/10</span></div>
              <input id="em-subject" class="ip-input" value="${state.emailSubject.replace(/"/g, '&quot;')}" />
            </div>
            <div>
              <label class="mono" style="font-size:.75rem;color:var(--ink-muted)">BODY</label>
              <textarea id="em-body" class="ip-textarea" rows="5">${state.emailBody}</textarea>
            </div>
          </div>
          <div class="ip-panel">
            <div class="ip-panel-head">
              <span class="mono" style="font-size:.74rem;color:var(--ink-muted)">Score</span>
              <span class="mono" id="em-score" style="font-size:1.5rem;font-weight:700;color:${col}">${e.score}/100</span>
            </div>
            <div class="ip-subbox" id="em-checks" style="display:grid;gap:8px;font-size:.82rem"></div>
            <div class="ip-subbox" style="font-size:.78rem;color:var(--ink-secondary)"><strong>Recall (L2):</strong> 5 etiquette factors = Power dynamics, Transactional value, Emotion, Urgency, Pressure.</div>
          </div>
        </div>
      `;
    };

    const sbarName = { S: 'Situation', B: 'Background', A: 'Assessment', R: 'Recommendation' };
    const sbarHtml = () => `
      <div class="ip-lab-grid">
        <div class="ip-panel">
          <div class="ip-panel-head"><h2 class="ip-panel-title">1. Tap a statement</h2><button class="btn btn-sm btn-secondary" id="sbar-reset">Reset</button></div>
          <div style="display:grid;gap:8px">
            ${sbarFrags.map(f => {
              const placed = Object.values(state.sbarSlots).includes(f.id);
              const sel = state.sbarSelectedFrag === f.id;
              return `<button class="sbar-slot ${sel ? 'is-ready' : ''}" data-frag="${f.id}" ${placed ? 'disabled' : ''} style="opacity:${placed ? '0.42' : '1'}">${f.text}</button>`;
            }).join('')}
          </div>
        </div>
        <div class="ip-panel">
          <h2 class="ip-panel-title">2. Tap where it belongs</h2>
          <p role="status" style="min-height:1.5em;margin:0;font-size:.88rem">${state.sbarMsg || ''}</p>
          <div style="display:grid;gap:8px">
            ${[
              { k: 'S', n: 'Situation', h: 'Patient + immediate problem' },
              { k: 'B', n: 'Background', h: 'History + allergies' },
              { k: 'A', n: 'Assessment', h: 'Vitals + clinical impression' },
              { k: 'R', n: 'Recommendation', h: 'Action + timeframe' }
            ].map(sl => {
              const frag = sbarFrags.find(x => x.id === state.sbarSlots[sl.k]);
              return `<button class="sbar-slot ${frag ? 'is-placed' : (state.sbarSelectedFrag ? 'is-ready' : '')}" data-slot="${sl.k}">
                <div class="mono" style="display:flex;justify-content:space-between;font-size:.74rem;font-weight:700"><span>${sl.k}: ${sl.n}</span><span style="color:var(--ink-muted)">${frag ? '✓ Placed' : sl.h}</span></div>
                ${frag ? `<div style="margin-top:4px;font-size:.82rem">${frag.text}</div>` : ''}
              </button>`;
            }).join('')}
          </div>
        </div>
      </div>
    `;

    host.innerHTML = `
      <div class="ip-chip-row" style="margin-bottom:12px">
        <button class="btn btn-sm ${state.emailMode === 'lint' ? 'btn-primary' : 'btn-secondary'}" data-em="lint">Check an email (L2)</button>
        <button class="btn btn-sm ${state.emailMode === 'sbar' ? 'btn-primary' : 'btn-secondary'}" data-em="sbar">Build a handover (L3)</button>
      </div>
      ${state.emailMode === 'lint' ? lintHtml() : sbarHtml()}
    `;

    host.querySelectorAll('[data-em]').forEach(b => b.addEventListener('click', () => { state.emailMode = b.dataset.em; renderEmail(); }));

    if (state.emailMode === 'lint') {
      const paintChecks = () => {
        const e = evalLint();
        const col = e.score >= 80 ? 'var(--sage)' : e.score >= 50 ? 'var(--ochre)' : 'var(--crimson)';
        const sc = host.querySelector('#em-score');
        if (sc) { sc.textContent = `${e.score}/100`; sc.style.color = col; }
        const wc = host.querySelector('#em-wc');
        if (wc) { wc.textContent = `${e.subjWords}/10`; wc.style.color = e.subjGood ? 'var(--sage)' : 'var(--crimson)'; }
        const bx = host.querySelector('#em-checks');
        if (bx) bx.innerHTML = `
          <div><strong style="color:${e.isOfficial ? 'var(--sage)' : 'var(--crimson)'}">${e.isOfficial ? '✓' : '✗'}</strong> Official CUHK/HA sender email</div>
          <div><strong style="color:${e.subjGood ? 'var(--sage)' : 'var(--crimson)'}">${e.subjGood ? '✓' : '✗'}</strong> Concise subject (2–10 words)</div>
          <div><strong style="color:${!e.hasBlame ? 'var(--sage)' : 'var(--crimson)'}">${!e.hasBlame ? '✓' : '✗'}</strong> Objective, calm tone (no blame/ALL CAPS)</div>
          <div><strong style="color:${e.hasSign ? 'var(--sage)' : 'var(--ochre)'}">${e.hasSign ? '✓' : '!'}</strong> Courteous sign-off</div>
        `;
      };
      paintChecks();
      [['em-from', 'emailFrom'], ['em-to', 'emailTo'], ['em-cc', 'emailCc'], ['em-bcc', 'emailBcc'], ['em-subject', 'emailSubject'], ['em-body', 'emailBody']].forEach(([id, key]) => {
        host.querySelector(`#${id}`)?.addEventListener('input', ev => { state[key] = ev.target.value; paintChecks(); });
      });
      host.querySelector('#em-bad')?.addEventListener('click', () => {
        state.emailFrom = 'cutiepie99@gmail.com';
        state.emailSubject = 'Urgent question regarding our MEDF1041 group project deadline and why nobody replied yesterday';
        state.emailBody = 'Hi, WHY DID NOBODY REPLY TO ME?! You guys are always late. Fix your slides ASAP.';
        renderEmail();
      });
      host.querySelector('#em-good')?.addEventListener('click', () => {
        state.emailFrom = 's1155123456@link.cuhk.edu.hk';
        state.emailSubject = 'MEDF1041 Group 4 Slide Review Request';
        state.emailBody = 'Dear Prof. Chan,\n\nThank you for your feedback on our draft. We have updated Section 2 and would appreciate a brief review before Friday 5 pm.\n\nBest regards,\nAlex (MED1)';
        playTone(680, 0.05); renderEmail();
      });
    } else {
      host.querySelectorAll('[data-frag]').forEach(b => b.addEventListener('click', () => { state.sbarSelectedFrag = b.dataset.frag; state.sbarMsg = ''; renderEmail(); }));
      host.querySelectorAll('[data-slot]').forEach(b => b.addEventListener('click', () => {
        if (!state.sbarSelectedFrag) return;
        const frag = sbarFrags.find(x => x.id === state.sbarSelectedFrag);
        if (frag && frag.slot === b.dataset.slot) {
          state.sbarSlots[b.dataset.slot] = frag.id;
          state.sbarSelectedFrag = null;
          state.sbarMsg = Object.values(state.sbarSlots).every(Boolean) ? 'Handover complete. Read it aloud from S to R.' : `Right, that is ${sbarName[b.dataset.slot]}.`;
          playTone(720, 0.05);
          renderEmail();
        } else {
          playTone(240, 0.08);
          state.sbarMsg = `Not ${sbarName[b.dataset.slot]}. Ask yourself: is this what is happening now, the history, your judgment, or your request?`;
          renderEmail();
        }
      }));
      host.querySelector('#sbar-reset')?.addEventListener('click', () => { state.sbarSlots = { S: null, B: null, A: null, R: null }; state.sbarSelectedFrag = null; state.sbarMsg = ''; renderEmail(); });
    }
  }

  // ---- LAB 6: WHO 5 MOMENTS & STERILE PACK ----
  function renderAsepsis() {
    const whoItems = [
      { id: 'w1', text: 'Before touching a patient to check radial pulse', valid: true, note: 'Moment 1 (Before touching a patient).' },
      { id: 'w2', text: 'Before inserting an IV cannula (clean/aseptic task)', valid: true, note: 'Moment 2 (Before clean/aseptic procedure).' },
      { id: 'w3', text: 'Before touching body fluid exposure risk', valid: false, note: 'The moment comes after exposure to body fluid (Moment 3), not before. Asked in 25/26 Q31.' },
      { id: 'w4', text: 'After touching only the bedside rail & IV stand', valid: true, note: 'Moment 5 (After touching patient surroundings).' },
      { id: 'w5', text: 'After removing gloves following blood draw', valid: true, note: 'Moment 3 (Gloves never replace hand hygiene).' }
    ];
    const opened = state.sterileFlapsOpened;
    const allOpened = opened.length === 4;

    host.innerHTML = `
      <div class="ip-lab-grid">
        <div class="ip-panel">
          <div class="ip-panel-head"><h2 class="ip-panel-title">Is this a hand hygiene moment?</h2><span class="pill">L6</span></div>
          <div style="display:grid;gap:8px">
            ${whoItems.map(it => {
              const ans = state.whoChecks[it.id];
              const judged = ans !== undefined;
              const ok = judged && ans === it.valid;
              return `<div class="ip-subbox" style="border-color:${judged ? (ok ? 'var(--sage)' : 'var(--crimson)') : 'var(--border-rule)'}">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:.82rem">
                  <span>${it.text}</span>
                  <div style="display:flex;gap:4px;flex-shrink:0">
                    <button class="btn btn-sm ${ans === true ? 'btn-primary' : 'btn-secondary'}" data-wid="${it.id}" data-val="true">Yes</button>
                    <button class="btn btn-sm ${ans === false ? 'btn-primary' : 'btn-secondary'}" data-wid="${it.id}" data-val="false">No</button>
                  </div>
                </div>
                ${judged ? `<div style="margin-top:6px;font-size:.76rem;color:${ok ? 'var(--sage)' : 'var(--crimson)'}"><strong>${ok ? '✓' : '✗'}</strong> ${it.note}</div>` : ''}
              </div>`;
            }).join('')}
          </div>
        </div>
        <div class="ip-panel">
          <div class="ip-panel-head"><h2 class="ip-panel-title">Open a sterile pack</h2><button class="btn btn-sm btn-secondary" id="sterile-reset">Reset Pack</button></div>
          <p style="margin:0;font-size:.82rem;color:var(--ink-secondary)">Open flaps so your arm never crosses the sterile centre (outer 1-inch border = contaminated).</p>
          <div class="ip-subbox" style="border-style:dashed;border-color:var(--crimson);text-align:center">
            <div class="mono" style="font-size:.75rem;color:var(--crimson)">Far side</div>
            <div class="sterile-grid">
              <div></div>
              <button class="btn btn-sm ${opened.includes('distal') ? 'btn-primary' : 'btn-secondary'}" data-flap="distal">${opened.includes('distal') ? '✓ Far' : 'Far'}</button>
              <div></div>
              <button class="btn btn-sm ${opened.includes('left') ? 'btn-primary' : 'btn-secondary'}" data-flap="left">${opened.includes('left') ? '✓ Left' : 'Left'}</button>
              <div class="pill ${allOpened ? 'pill-sage' : 'pill-accent'}" style="justify-content:center">${allOpened ? 'READY' : 'STERILE'}</div>
              <button class="btn btn-sm ${opened.includes('right') ? 'btn-primary' : 'btn-secondary'}" data-flap="right">${opened.includes('right') ? '✓ Right' : 'Right'}</button>
              <div></div>
              <button class="btn btn-sm ${opened.includes('near') ? 'btn-primary' : 'btn-secondary'}" data-flap="near">${opened.includes('near') ? '✓ Near' : 'Near'}</button>
              <div></div>
            </div>
            <div class="mono" style="font-size:.75rem;color:var(--ink-muted)">You stand here. Keep it above your waist.</div>
          </div>
          ${state.sterileError ? `<div class="ip-core-bar" style="margin:0;border-left-color:var(--crimson);background:var(--crimson-soft)">${state.sterileError}</div>` : ''}
          ${allOpened ? `<div class="ip-core-bar" style="margin:0;border-left-color:var(--sage);background:var(--sage-soft)"><strong>Still sterile.</strong> Far flap, then both sides, then the near one last.</div>` : ''}
        </div>
      </div>
    `;
    host.querySelectorAll('[data-wid]').forEach(b => b.addEventListener('click', () => { state.whoChecks[b.dataset.wid] = b.dataset.val === 'true'; playTone(560, 0.04); renderAsepsis(); }));
    host.querySelectorAll('[data-flap]').forEach(b => b.addEventListener('click', () => {
      const f = b.dataset.flap;
      if (opened.includes(f)) return;
      state.sterileError = '';
      if (opened.length === 0 && f !== 'distal') { state.sterileError = 'Contaminated. Lift the far flap first.'; playTone(230, 0.08); }
      else if ((opened.length === 1 || opened.length === 2) && f === 'near') { state.sterileError = 'Too early. Open both side flaps before the near one.'; playTone(230, 0.08); }
      else { state.sterileFlapsOpened = [...opened, f]; playTone(720, 0.05); }
      renderAsepsis();
    }));
    host.querySelector('#sterile-reset').addEventListener('click', () => { state.sterileFlapsOpened = []; state.sterileError = ''; renderAsepsis(); });
  }

  // ---- LAB 7: OVID MEDLINE & ALLIED HEALTH TRIAGE ----
  function renderMedline() {
    const mapOn = state.medMapMesh;
    const expOn = mapOn && state.medExplode;
    const focOn = mapOn && state.medFocus;
    const truncOn = state.medTrunc;
    const boolOp = state.medBool;

    let hits = mapOn ? 14200 : 28600;
    if (expOn) hits = 89400;
    if (focOn) hits = Math.round(hits * 0.42);
    if (boolOp === 'OR') hits = Math.round(hits * 1.65);
    else if (boolOp === 'AND') hits = Math.round(hits * 0.24);
    else hits = Math.round(hits * 0.82);
    if (truncOn) hits = Math.round(hits * 1.18);
    const barPct = Math.min(100, Math.max(6, Math.round((hits / 160000) * 100)));

    const term1 = mapOn ? `${focOn ? '*' : ''}${expOn ? 'exp ' : ''}Diabetes Mellitus/` : 'diabetes mellitus.mp.';
    const term2 = truncOn ? 'exercis*.mp.' : 'exercise.mp.';

    const CASES = [
      { v: 'A 72-year-old post-stroke patient walks safely but struggles to button shirts, cook meals & shower independently.', ans: 'OT', w: 'Occupational Therapy restores meaningful everyday activities (ADLs) & home safety.' },
      { v: 'A 65-year-old with COPD needs airway secretion clearance and graded cardiopulmonary exercise training.', ans: 'PT', w: 'Physiotherapy covers MSK, Cardiopulmonary & Neurological scopes.' },
      { v: 'A diabetic CKD patient needs MUAC assessment and a 1600 kcal low-Na/K diet prescription.', ans: 'DT', w: 'Dietitian uses ABCDE assessment & nutrition prescriptions (not drugs).' },
      { v: 'Six months after bereavement, a widowed spouse shows severe complicated grief needing specialist referral.', ans: 'MSW', w: 'Medical Social Worker handles Month 0 → 3 → 6 bereavement checkpoints.' }
    ];
    const tc = CASES[state.triageIdx % CASES.length];
    const roles = [
      { id: 'PT', l: 'Physiotherapist (PT)', s: 'Movement · MSK / Cardio / Neuro' },
      { id: 'OT', l: 'Occupational Therapist (OT)', s: 'ADLs · Play · Meaningful living' },
      { id: 'DT', l: 'Dietitian (DT)', s: 'ABCDE · Nutrition Rx' },
      { id: 'MSW', l: 'Medical Social Worker', s: 'Psychosocial · Bereavement' }
    ];

    host.innerHTML = `
      <div class="ip-lab-grid">
        <div class="ip-panel">
          <div class="ip-panel-head"><h2 class="ip-panel-title">Build a MEDLINE search</h2><span class="pill">L1</span></div>
          <div class="ip-subbox">
            <div class="mono" style="display:flex;justify-content:space-between;font-size:.72rem;color:var(--ink-muted)"><span>Your search (example counts)</span><strong style="color:var(--accent-ink)">${hits.toLocaleString()} hits</strong></div>
            <div class="mono" style="margin:6px 0;padding:8px 10px;border-radius:8px;background:var(--bg-sheet);border:1px solid var(--border-strong);color:var(--accent-ink);font-size:.82rem;font-weight:600">${term1} ${boolOp} ${term2}</div>
            <div class="ip-bp-track"><div class="ip-bp-fill" style="width:${barPct}%"></div></div>
          </div>
          <div class="ip-mini-grid-2">
            <button class="btn btn-sm ${mapOn ? 'btn-primary' : 'btn-secondary'}" id="med-map">Map to MeSH: ${mapOn ? 'ON' : 'OFF'}</button>
            <button class="btn btn-sm ${truncOn ? 'btn-primary' : 'btn-secondary'}" id="med-trunc">Truncation (*): ${truncOn ? 'ON' : 'OFF'}</button>
            <button class="btn btn-sm ${expOn ? 'btn-primary' : 'btn-secondary'}" id="med-exp" ${!mapOn ? 'disabled' : ''}>Explode: ${expOn ? 'ON' : 'OFF'}</button>
            <button class="btn btn-sm ${focOn ? 'btn-primary' : 'btn-secondary'}" id="med-foc" ${!mapOn ? 'disabled' : ''}>Focus (*): ${focOn ? 'ON' : 'OFF'}</button>
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between">
            <span class="mono" style="font-size:.72rem;color:var(--ink-muted)">Join the two ideas with</span>
            <div class="ip-chip-row">
              ${['OR', 'AND', 'NOT'].map(op => `<button class="btn btn-sm ${boolOp === op ? 'btn-primary' : 'btn-secondary'}" data-bop="${op}">${op}</button>`).join('')}
            </div>
          </div>
        </div>
        <div class="ip-panel">
          <div class="ip-panel-head">
            <h2 class="ip-panel-title">Who should you refer to?</h2>
            <span class="pill pill-accent">Score: ${state.triageScore}</span>
          </div>
          <div class="ip-subbox" style="font-size:.9rem;line-height:1.5">"${tc.v}"</div>
          <div class="ip-mini-grid-2">
            ${roles.map(r => {
              const ok = state.triageChoice && r.id === tc.ans;
              const wrong = state.triageChoice === r.id && r.id !== tc.ans;
              return `<button class="sbar-slot ${ok ? 'is-placed' : ''}" data-trole="${r.id}" ${state.triageChoice ? 'disabled' : ''} style="${wrong ? 'border-color:var(--crimson);background:var(--crimson-soft)' : ''}">
                <strong style="display:block;font-size:.82rem">${r.l}</strong>
                <span style="font-size:.72rem;color:var(--ink-muted)">${r.s}</span>
              </button>`;
            }).join('')}
          </div>
          ${state.triageChoice ? `<div class="ip-core-bar" style="margin:0;border-left-color:${state.triageChoice === tc.ans ? 'var(--sage)' : 'var(--crimson)'};background:${state.triageChoice === tc.ans ? 'var(--sage-soft)' : 'var(--crimson-soft)'}"><strong>${state.triageChoice === tc.ans ? 'Right.' : `Best match: ${tc.ans}`}</strong> ${tc.w}</div>` : ''}
          <div style="display:flex;justify-content:space-between">
            <button class="btn btn-sm btn-secondary" id="tri-reset">Reset</button>
            <button class="btn btn-sm btn-primary" id="tri-next">Next Case →</button>
          </div>
        </div>
      </div>
    `;
    host.querySelector('#med-map').addEventListener('click', () => { state.medMapMesh = !mapOn; renderMedline(); });
    host.querySelector('#med-trunc').addEventListener('click', () => { state.medTrunc = !truncOn; renderMedline(); });
    host.querySelector('#med-exp').addEventListener('click', () => { state.medExplode = !expOn; renderMedline(); });
    host.querySelector('#med-foc').addEventListener('click', () => { state.medFocus = !focOn; renderMedline(); });
    host.querySelectorAll('[data-bop]').forEach(b => b.addEventListener('click', () => { state.medBool = b.dataset.bop; renderMedline(); }));
    host.querySelectorAll('[data-trole]').forEach(b => b.addEventListener('click', () => {
      state.triageChoice = b.dataset.trole;
      if (b.dataset.trole === tc.ans) { state.triageScore += 1; playTone(720, 0.05); } else playTone(240, 0.08);
      renderMedline();
    }));
    host.querySelector('#tri-next').addEventListener('click', () => { state.triageIdx += 1; state.triageChoice = null; renderMedline(); });
    host.querySelector('#tri-reset').addEventListener('click', () => { state.triageIdx = 0; state.triageChoice = null; state.triageScore = 0; renderMedline(); });
  }

  const renderers = { vitals: renderVitals, cpr: renderCpr, conflict: renderConflict, tcm: renderTcm, email: renderEmail, asepsis: renderAsepsis, medline: renderMedline };
  (renderers[labId] || renderVitals)();
  return cleanup;
}
