// Interactive Human Body Simulators Hub + Live Hematopoiesis Simulator
// Inspired by VisualizeBiology (https://visualizebiology.com/human-body/)

let hubRaf = null;
let hemaRaf = null;

export function stopSimulatorsHub() {
  if (hubRaf) {
    cancelAnimationFrame(hubRaf);
    hubRaf = null;
  }
  if (hemaRaf) {
    cancelAnimationFrame(hemaRaf);
    hemaRaf = null;
  }
}

const SIMULATORS = [
  {
    id: 'cv',
    systemId: 'cardiovascular',
    topic: 'Heart & Blood',
    badge: '3D · 2D',
    icon: '01',
    title: 'Heart: Cardiac Cycle, ECG & PV Loop',
    desc: 'Follow blood step-by-step, inspect 3D valve states, auscultate 4 stethoscope sites, and watch live Lead II ECG & PV loops across 7 conditions.'
  },
  {
    id: 'hema',
    systemId: null,
    topic: 'Heart & Blood',
    badge: '2D Live',
    icon: '02',
    title: 'Hematopoiesis: Bone Marrow & Blood Cells',
    desc: 'Watch living red bone marrow niches produce RBCs, platelets, and WBCs. Trigger blood loss, infection, anemia, or leukemia and inspect the spun hematocrit.'
  },
  {
    id: 'resp',
    systemId: 'respiratory',
    topic: 'Lungs',
    badge: '3D · 2D',
    icon: '03',
    title: 'Respiratory: Breathing, Spirometry & Altitude',
    desc: 'Observe 3D diaphragm & intercostal mechanics, live spirometer curves, and arterial PO₂/PCO₂/SpO₂ across Asthma, COPD, Fibrosis, and Mt. Everest.'
  },
  {
    id: 'lym',
    systemId: 'lymphatic',
    topic: 'Immunity',
    badge: '3D · 2D',
    icon: '04',
    title: 'Lymphatic & Immune Defense',
    desc: 'Explore the Thoracic Duct, Right Lymphatic Duct, Spleen, Thymus, and Waldeyer’s Ring under infection, vaccination, HIV, and lymphedema.'
  },
  {
    id: 'nerv',
    systemId: 'nervous',
    topic: 'Brain & Nerves',
    badge: '3D · 2D',
    icon: '05',
    title: 'Brain, Stroke & Hodgkin–Huxley Neuron',
    desc: 'Localize MCA/ACA/PCA strokes in 3D and fire a live action potential along myelinated vs unmyelinated axons with TTX and TEA channel blockers.'
  },
  {
    id: 'dig',
    systemId: 'digestive',
    topic: 'Digestion',
    badge: '3D · 2D',
    icon: '06',
    title: 'Digestive Transit, Enzymes & Biliary Tree',
    desc: 'Feed a Carb, High-Fat, or Protein meal from stomach to colon, or drop gallstones into the cystic duct, CBD, and Ampulla of Vater.'
  },
  {
    id: 'ug',
    systemId: 'urogenital',
    topic: 'Kidneys',
    badge: '3D · 2D',
    icon: '07',
    title: 'Kidney Filtration, ADH & Ureteric Stones',
    desc: 'Adjust hydration & ADH levels to observe collecting duct reabsorption and urine osmolarity, or trace calculi through the 3 ureteric constrictions.'
  },
  {
    id: 'msk',
    systemId: 'musculoskeletal',
    topic: 'Muscles & Bones',
    badge: '3D · 2D',
    icon: '08',
    title: 'Musculoskeletal Leverage & Antagonists',
    desc: 'Scrub joint angle and held load to calculate Class 3 lever muscle effort and watch agonist vs antagonist muscles color-code in 3D.'
  }
];

const TOPIC_FILTERS = [
  'All',
  'Heart & Blood',
  'Lungs',
  'Immunity',
  'Brain & Nerves',
  'Digestion',
  'Kidneys',
  'Muscles & Bones'
];

const LOOKUP_ROWS = [
  { topic: 'Cardiac Cycle, Wiggers Diagram & Murmurs', simId: 'cv', label: 'Heart: Cardiac Cycle, ECG & PV Loop' },
  { topic: 'Red Bone Marrow, EPO, G-CSF & Hematocrit', simId: 'hema', label: 'Hematopoiesis: Bone Marrow & Blood Cells' },
  { topic: 'Spirometry, FEV1/FVC & Phrenic Nerve (C3–C5)', simId: 'resp', label: 'Respiratory: Breathing, Spirometry & Altitude' },
  { topic: 'Thoracic Duct, Lymph Nodes & Adaptive Immunity', simId: 'lym', label: 'Lymphatic & Immune Defense' },
  { topic: 'Circle of Willis Strokes & Action Potentials', simId: 'nerv', label: 'Brain, Stroke & Hodgkin–Huxley Neuron' },
  { topic: 'GI Enzymes, Bile Emulsification & Jaundice', simId: 'dig', label: 'Digestive Transit, Enzymes & Biliary Tree' },
  { topic: 'ADH Regulation & Ureteric Constrictions', simId: 'ug', label: 'Kidney Filtration, ADH & Ureteric Stones' },
  { topic: 'Rotator Cuff, Class 3 Levers & Innervation', simId: 'msk', label: 'Musculoskeletal Leverage & Antagonists' }
];

export function renderSimulatorsHub(containerEl, { onOpenSystemLab }) {
  stopSimulatorsHub();
  let activeTopic = 'All';
  let activeInlineSim = null; // null | 'hema'

  const launchSimulator = (simId) => {
    const sim = SIMULATORS.find((s) => s.id === simId);
    if (!sim) return;
    if (sim.id === 'hema') {
      activeInlineSim = 'hema';
      render();
    } else if (sim.systemId && onOpenSystemLab) {
      stopSimulatorsHub();
      onOpenSystemLab(sim.systemId);
    }
  };

  const render = () => {
    stopSimulatorsHub();
    if (activeInlineSim === 'hema') {
      _renderHematopoiesisSim(containerEl, () => {
        activeInlineSim = null;
        render();
      });
      return;
    }

    const filtered = activeTopic === 'All'
      ? SIMULATORS
      : SIMULATORS.filter((s) => s.topic === activeTopic);

    containerEl.innerHTML = `
      <div class="sim-hub-inner">
        <section class="sim-hero">
          <div class="sim-hero-copy">
            <span class="badge-sys">MEDU1110 Physiology &amp; Anatomy</span>
            <h1>Interactive <span class="sim-accent">Human Body</span> Simulators</h1>
            <p class="muted">
              Every simulator runs on a live physiology model: change a condition, hormone, or load and watch both the 3D/2D anatomy and every clinical readout respond in real time.
            </p>
            <div class="sim-stats-strip">
              <span><strong>8</strong> Simulators</span>
              <span>•</span>
              <span><strong>7</strong> Body Systems</span>
              <span>•</span>
              <span><strong>3D + Live 2D</strong></span>
            </div>
          </div>
          <div class="sim-hero-visual">
            <canvas id="sim-hero-canvas" width="320" height="128"></canvas>
            <div class="sim-hero-caption">Live Lead II ECG · 72 bpm · Sinus Rhythm</div>
          </div>
        </section>

        <div class="sim-filter-bar" role="tablist" aria-label="Filter simulators by topic">
          ${TOPIC_FILTERS.map((t) => `<button type="button" class="sim-filter-pill ${t === activeTopic ? 'active' : ''}" data-topic="${t}">${t}</button>`).join('')}
        </div>

        <div class="sim-card-grid">
          ${filtered.map((s) => `
            <article class="sim-card" data-simid="${s.id}">
              <div class="sim-card-icon">${s.icon}</div>
              <div class="sim-card-body">
                <div class="sim-card-top">
                  <span class="sim-card-badge">${s.badge}</span>
                  <span class="sim-card-topic">${s.topic}</span>
                </div>
                <h3>${s.title}</h3>
                <p>${s.desc}</p>
                <button type="button" class="btn-primary sim-open-btn" data-open="${s.id}">Open simulator →</button>
              </div>
            </article>
          `).join('')}
        </div>

        <section class="sim-lookup-section">
          <h2>Which Simulator for Which MEDU1110 Topic</h2>
          <table class="sim-lookup-table">
            <thead>
              <tr><th>Curriculum Topic</th><th>Recommended Simulator</th><th></th></tr>
            </thead>
            <tbody>
              ${LOOKUP_ROWS.map((r) => `
                <tr>
                  <td>${r.topic}</td>
                  <td><strong>${r.label}</strong></td>
                  <td><button type="button" class="btn-ghost sim-open-btn" data-open="${r.simId}" style="padding:3px 10px;font-size:11.5px">Launch</button></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </section>
      </div>
    `;

    containerEl.querySelectorAll('[data-topic]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTopic = btn.dataset.topic;
        render();
      });
    });

    containerEl.querySelectorAll('[data-open]').forEach((btn) => {
      btn.addEventListener('click', () => launchSimulator(btn.dataset.open));
    });

    _startHeroEcg(containerEl.querySelector('#sim-hero-canvas'));
  };

  render();
}

function _startHeroEcg(canvas) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;
  let offset = 0;

  const ecgSample = (phase) => {
    // phase in [0, 1)
    if (phase > 0.12 && phase < 0.2) return -Math.sin(((phase - 0.12) / 0.08) * Math.PI) * 8; // P
    if (phase >= 0.24 && phase < 0.27) return 6; // Q
    if (phase >= 0.27 && phase < 0.31) return -34 * Math.sin(((phase - 0.27) / 0.04) * Math.PI); // R
    if (phase >= 0.31 && phase < 0.35) return 10 * Math.sin(((phase - 0.31) / 0.04) * Math.PI); // S
    if (phase >= 0.46 && phase < 0.58) return -Math.sin(((phase - 0.46) / 0.12) * Math.PI) * 11; // T
    return 0;
  };

  const draw = () => {
    offset = (offset + 0.008) % 1;
    ctx.clearRect(0, 0, W, H);

    // Subtle grid
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.12)';
    ctx.lineWidth = 1;
    for (let x = 0; x < W; x += 20) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
    }
    for (let y = 0; y < H; y += 20) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    }

    // Pulsing heart icon on left
    const pulse = 1 + 0.14 * Math.max(0, Math.sin(offset * Math.PI * 2));
    ctx.save();
    ctx.translate(38, H / 2);
    ctx.scale(pulse, pulse);
    ctx.fillStyle = '#E11D48';
    ctx.beginPath();
    ctx.moveTo(0, 8);
    ctx.bezierCurveTo(-18, -6, -18, -20, 0, -10);
    ctx.bezierCurveTo(18, -20, 18, -6, 0, 8);
    ctx.fill();
    ctx.restore();

    // Scrolling ECG trace
    const baseY = H * 0.6;
    ctx.strokeStyle = '#10B981';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (let x = 72; x < W - 8; x++) {
      const p = ((x - 72) / 115 + offset) % 1;
      const y = baseY + ecgSample(p);
      if (x === 72) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    hubRaf = requestAnimationFrame(draw);
  };

  hubRaf = requestAnimationFrame(draw);
}

/* ---------------- Inline Hematopoiesis (Bone Marrow) Simulator ---------------- */

function _renderHematopoiesisSim(containerEl, onBack) {
  const CONDITIONS = {
    healthy: {
      label: 'Healthy Marrow',
      rbc: '5.0 M/µL', wbc: '7.2 K/µL', plt: '250 K/µL', hct: 44, buffy: 1,
      epo: 'Normal (10 mU/mL)', gcsf: 'Baseline',
      rbcRate: 1.0, wbcRate: 1.0, pltRate: 1.0, blastMode: false,
      desc: 'Balanced trilineage hematopoiesis: erythroblastic islands around nurse macrophages bud reticulocytes, megakaryocytes shed platelets into sinusoids, and myeloid/lymphoid progenitors mature normally.'
    },
    bloodloss: {
      label: 'Acute Blood Loss (EPO ↑↑)',
      rbc: '3.6 M/µL', wbc: '8.4 K/µL', plt: '310 K/µL', hct: 32, buffy: 1,
      epo: 'Very High (180 mU/mL)', gcsf: 'Baseline',
      rbcRate: 2.4, wbcRate: 1.1, pltRate: 1.3, blastMode: false,
      desc: 'Renal peritubular cells sense hypoxia and surge Erythropoietin (EPO). Erythroblastic islands expand rapidly to accelerate RBC production and reticulocyte release.'
    },
    infection: {
      label: 'Bacterial Infection (G-CSF ↑)',
      rbc: '4.8 M/µL', wbc: '19.5 K/µL', plt: '280 K/µL', hct: 42, buffy: 3,
      epo: 'Normal', gcsf: 'Elevated (↑↑)',
      rbcRate: 0.9, wbcRate: 2.6, pltRate: 1.1, blastMode: false,
      desc: 'G-CSF drives granulopoiesis (neutrophil left shift) in bone marrow niches, expanding the buffy coat and flooding sinusoids with phagocytic WBCs.'
    },
    iron: {
      label: 'Iron-Deficiency Anemia',
      rbc: '3.8 M/µL (Microcytic)', wbc: '6.8 K/µL', plt: '340 K/µL', hct: 30, buffy: 1,
      epo: 'High (95 mU/mL)', gcsf: 'Baseline',
      rbcRate: 0.65, wbcRate: 1.0, pltRate: 1.2, blastMode: false,
      desc: 'Despite elevated EPO, depleted iron stores limit hemoglobin synthesis → small, pale (microcytic, hypochromic) RBCs and low hematocrit.'
    },
    leukemia: {
      label: 'Leukemia (Blast Overgrowth)',
      rbc: '2.9 M/µL', wbc: '68.0 K/µL (Blasts)', plt: '45 K/µL', hct: 26, buffy: 8,
      epo: 'Compensatory ↑', gcsf: 'Dysregulated',
      rbcRate: 0.4, wbcRate: 3.2, pltRate: 0.35, blastMode: true,
      desc: 'Clonal proliferation of immature leukemic blasts crowds out normal erythroid and megakaryocytic niches, causing anemia and thrombocytopenia.'
    }
  };

  let condKey = 'healthy';

  const render = () => {
    if (hemaRaf) {
      cancelAnimationFrame(hemaRaf);
      hemaRaf = null;
    }
    const c = CONDITIONS[condKey];
    const plasmaPct = Math.max(20, 100 - c.hct - c.buffy);

    containerEl.innerHTML = `
      <div class="hema-workbench">
        <div class="hema-header">
          <button type="button" class="btn-ghost" id="hema-back">← Back to Simulators Hub</button>
          <div>
            <h2 style="margin:0;font-family:var(--font-display)">Hematopoiesis: Red Bone Marrow Simulator</h2>
            <p class="muted" style="margin:2px 0 0;font-size:12.5px">Observe HSCs, erythroblastic islands, megakaryocytes, and sinusoid migration in real time.</p>
          </div>
          <select id="hema-cond" class="lab-select" aria-label="Marrow Condition">
            ${Object.entries(CONDITIONS).map(([k, v]) => `<option value="${k}" ${k === condKey ? 'selected' : ''}>${v.label}</option>`).join('')}
          </select>
        </div>

        <div class="hema-grid">
          <div class="hema-canvas-card">
            <canvas id="hema-canvas" class="hema-canvas" width="680" height="320"></canvas>
            <div class="hema-legend">
              <span><i style="background:#A855F7"></i>HSC / Progenitor</span>
              <span><i style="background:#EF4444"></i>Erythroblast → RBC</span>
              <span><i style="background:#F59E0B"></i>Megakaryocyte → Platelets</span>
              <span><i style="background:#38BDF8"></i>WBC / Granulocyte</span>
            </div>
          </div>

          <div class="hema-side">
            <div class="lab-metrics-grid">
              <div class="lab-metric-pill"><span>RBC Count</span><strong>${c.rbc}</strong></div>
              <div class="lab-metric-pill"><span>WBC Count</span><strong>${c.wbc}</strong></div>
              <div class="lab-metric-pill"><span>Platelets</span><strong>${c.plt}</strong></div>
              <div class="lab-metric-pill"><span>Hematocrit</span><strong>${c.hct}%</strong></div>
              <div class="lab-metric-pill"><span>EPO Signal</span><strong>${c.epo}</strong></div>
              <div class="lab-metric-pill"><span>G-CSF Signal</span><strong>${c.gcsf}</strong></div>
            </div>

            <div class="hema-hct-box">
              <div style="display:flex;justify-content:space-between;font-size:11.5px;margin-bottom:4px">
                <strong>Spun Hematocrit Tube</strong>
                <span class="muted">Plasma ${plasmaPct}% · Buffy ${c.buffy}% · RBC ${c.hct}%</span>
              </div>
              <div class="hema-hct-bar">
                <div style="width:${plasmaPct}%;background:#FDE047" title="Plasma"></div>
                <div style="width:${c.buffy}%;background:#E2E8F0" title="Buffy Coat (WBC + Platelets)"></div>
                <div style="width:${c.hct}%;background:#DC2626" title="Packed RBCs"></div>
              </div>
            </div>

            <div class="clinical-box" style="font-size:12.5px">
              <strong>${c.label}:</strong> ${c.desc}
            </div>
          </div>
        </div>
      </div>
    `;

    containerEl.querySelector('#hema-back')?.addEventListener('click', onBack);
    containerEl.querySelector('#hema-cond')?.addEventListener('change', (e) => {
      condKey = e.target.value;
      render();
    });

    _startHemaCanvas(containerEl.querySelector('#hema-canvas'), c);
  };

  render();
}

function _startHemaCanvas(canvas, cond) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;
  const sinusoidY = H * 0.72;

  const particles = [];
  const rbcCount = Math.round(14 * cond.rbcRate);
  const wbcCount = Math.round(7 * cond.wbcRate);
  const pltCount = Math.round(12 * cond.pltRate);

  for (let i = 0; i < rbcCount; i++) {
    particles.push({ type: 'rbc', x: Math.random() * W, y: sinusoidY + 14 + Math.random() * 52, vx: 1.2 + Math.random() * 0.8 });
  }
  for (let i = 0; i < wbcCount; i++) {
    particles.push({ type: 'wbc', x: Math.random() * W, y: sinusoidY + 14 + Math.random() * 52, vx: 0.9 + Math.random() * 0.6 });
  }
  for (let i = 0; i < pltCount; i++) {
    particles.push({ type: 'plt', x: Math.random() * W, y: sinusoidY + 10 + Math.random() * 58, vx: 1.5 + Math.random() * 0.9 });
  }

  let t = 0;
  const draw = () => {
    t += 0.03;
    ctx.clearRect(0, 0, W, H);

    // Marrow stroma background
    ctx.fillStyle = 'rgba(127, 29, 29, 0.14)';
    ctx.fillRect(0, 0, W, sinusoidY);

    // Sinusoid vessel
    ctx.fillStyle = 'rgba(185, 28, 28, 0.25)';
    ctx.fillRect(0, sinusoidY, W, H - sinusoidY);
    ctx.strokeStyle = 'rgba(248, 113, 113, 0.45)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, sinusoidY); ctx.lineTo(W, sinusoidY); ctx.stroke();

    ctx.fillStyle = document.documentElement.classList.contains('dark') ? '#94a3b8' : '#475569';
    ctx.font = '11px sans-serif';
    ctx.fillText('Red Bone Marrow Niche (HSCs, Erythroblastic Islands, Megakaryocytes)', 14, 20);
    ctx.fillText('Marrow Sinusoid → Systemic Circulation', 14, sinusoidY + 16);

    // HSCs
    for (let i = 0; i < 3; i++) {
      const x = 90 + i * 220;
      const y = 75 + Math.sin(t + i) * 4;
      ctx.fillStyle = '#A855F7';
      ctx.beginPath(); ctx.arc(x, y, 14, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 9px sans-serif';
      ctx.fillText('HSC', x - 10, y + 3);
    }

    // Erythroblastic island
    const ix = 200;
    const iy = 155;
    ctx.fillStyle = 'rgba(239, 68, 68, 0.25)';
    ctx.beginPath(); ctx.arc(ix, iy, 34, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#FCA5A5';
    ctx.beginPath(); ctx.arc(ix, iy, 12, 0, Math.PI * 2); ctx.fill();
    for (let a = 0; a < 6; a++) {
      const ang = (a / 6) * Math.PI * 2 + t * 0.4;
      ctx.fillStyle = '#EF4444';
      ctx.beginPath();
      ctx.arc(ix + Math.cos(ang) * 24, iy + Math.sin(ang) * 24, 6, 0, Math.PI * 2);
      ctx.fill();
    }

    // Megakaryocyte
    const mx = 480;
    const my = 165;
    ctx.fillStyle = '#F59E0B';
    ctx.beginPath(); ctx.arc(mx, my, 24 + Math.sin(t * 2) * 1.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1E293B';
    ctx.font = 'bold 9px sans-serif';
    ctx.fillText('Mega', mx - 13, my + 3);

    // Moving blood cells in sinusoid
    for (const p of particles) {
      p.x += p.vx;
      if (p.x > W + 12) p.x = -12;
      if (p.type === 'rbc') {
        ctx.fillStyle = '#EF4444';
        ctx.beginPath(); ctx.ellipse(p.x, p.y, 7, 4.5, 0, 0, Math.PI * 2); ctx.fill();
      } else if (p.type === 'wbc') {
        ctx.fillStyle = cond.blastMode ? '#C084FC' : '#38BDF8';
        ctx.beginPath(); ctx.arc(p.x, p.y, cond.blastMode ? 10 : 8, 0, Math.PI * 2); ctx.fill();
      } else {
        ctx.fillStyle = '#FBBF24';
        ctx.beginPath(); ctx.arc(p.x, p.y, 3, 0, Math.PI * 2); ctx.fill();
      }
    }

    hemaRaf = requestAnimationFrame(draw);
  };

  hemaRaf = requestAnimationFrame(draw);
}
