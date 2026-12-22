// MEDF1012 Health Sciences II — 12 Lecture Modules (2025–26 Archive)
export const LECTURES = [
  {
    id: 'L1',
    num: '01',
    code: 'L01',
    title: 'Electrochemical Signals of Excitable Cells',
    shortTitle: 'Excitable Cells',
    summary: 'Resting membrane potential, Nernst & GHK equations, gated channels, action potential phases, and refractory periods.',
    labId: 'ActionPotentialLab',
    labLabel: 'Action Potential & Nernst Lab',
    examWeight: 'High',
    tutorialCase: {
      title: 'T01: Membrane Excitability & Hyperkalemia',
      body: 'Moderate hyperkalemia (↑[K⁺]out) depolarizes resting membrane potential (less negative E_K), bringing it closer to threshold initially, then inactivates voltage-gated Na⁺ channels (accommodation block) → weakness & fatal arrhythmia.'
    },
    figures: [
      { src: './assets/figures/l01_ap_phases.jpg', caption: 'Action Potential Structure and Phases (S01 p.35)' }
    ],
    sections: [
      {
        title: '1. Ion Gradients, Nernst & Resting Membrane Potential',
        cite: 'S01 p.15–31',
        bullets: [
          'Intracellular vs. extracellular: {{[K⁺]in ≈ 140 mM}} (high inside), {{[Na⁺]in ≈ 15 mM}} (high outside: ~145 mM), {{[Ca²⁺]in ≈ 0.1 μM}} (very low inside). Maintained by {{Na⁺/K⁺-ATPase}} (3 Na⁺ out, 2 K⁺ in; electrogenic).',
          '{{Nernst equation}} calculates the equilibrium potential (E_x) for a SINGLE ion: at 37°C, E_x ≈ (61/z) · log₁₀([X]out/[X]in). For K⁺ ≈ {{−90 mV}}; for Na⁺ ≈ {{+60 mV}}.',
          '{{GHK equation}} determines resting membrane potential (RMP ≈ −70 mV) weighted by relative membrane permeability (P_K >> P_Na). Because K⁺ leak channels dominate at rest, RMP sits closest to E_K.'
        ]
      },
      {
        title: '2. Action Potential Phases & Refractory Periods',
        cite: 'S01 p.33–42',
        bullets: [
          '{{Depolarization}} (rising phase): threshold (−55 mV) triggers rapid opening of {{voltage-gated Na⁺ channels}} (positive feedback) → V_m shoots toward E_Na (+30 mV).',
          '{{Repolarization}}: Na⁺ channel inactivation gates close + slow {{voltage-gated K⁺ channels}} open → K⁺ efflux drives V_m back down, briefly overshooting to E_K ({{after-hyperpolarization}}).',
          '{{Absolute refractory period}}: Na⁺ activation/inactivation gates cannot re-open → limits max firing frequency & ensures unidirectional propagation. {{Relative refractory period}}: requires a stronger-than-normal stimulus while K⁺ conductance remains high.'
        ]
      },
      {
        title: '3. Action Potential Propagation & Myelination',
        cite: 'S01 p.43–52',
        bullets: [
          'Local current spreads passively down the axon to depolarize adjacent membrane to threshold (all-or-none amplitude, unchanged over distance).',
          'Conduction velocity increases with **larger axon diameter** (lower internal resistance r_i) and **{{myelination}}** (higher membrane resistance r_m, lower capacitance c_m).',
          '{{Saltatory conduction}}: voltage-gated Na⁺ channels cluster at **Nodes of Ranvier** → AP jumps node-to-node faster and uses less ATP for Na⁺/K⁺-ATPase.'
        ]
      }
    ],
    tables: [
      {
        title: 'Ion Equilibrium Potentials & Channel Blockers',
        headers: ['Ion / Channel', 'E_eq (approx)', 'Effect / Blocker'],
        rows: [
          ['K⁺ (Leak + Delayed Rectifier)', '−90 mV', 'TEA blocks K⁺ → prolonged repolarization'],
          ['Na⁺ (Fast Voltage-Gated)', '+60 mV', 'TTX / Lidocaine blocks Na⁺ → no AP upstroke'],
          ['Cl⁻ (Ligand-Gated GABA_A)', '−70 mV', 'Cl⁻ influx → IPSP (stabilizes/hyperpolarizes)'],
          ['Ca²⁺ (L-type / Presynaptic)', '+120 mV', 'Triggers vesicle exocytosis & cardiac plateau']
        ]
      }
    ],
    traps: 'Remember: changing [Na⁺]out has minimal effect on RMP because P_Na is tiny at rest, whereas even small changes in [K⁺]out dramatically shift RMP!',
    deepDive: {
      title: 'Nernst (E_K) & Hyperkalemia Accommodation Block',
      steps: [
        '**Normal [K⁺]**: `[K⁺]in = 140 mM`, `[K⁺]out = 4 mM` → `E_K = 61 × log₁₀(4 / 140) = 61 × (−1.54) ≈ −94 mV`.',
        '**Moderate Hyperkalemia (`[K⁺]out = 8 mM`)**: `E_K = 61 × log₁₀(8 / 140) = 61 × (−1.24) ≈ −76 mV` — resting potential depolarizes significantly!',
        '**Why weakness follows**: Initial depolarization moves V_m closer to threshold (brief irritability), then sustained depolarization **locks voltage-gated Na⁺ inactivation gates shut** → fewer activatable channels → accommodation block & flaccid paralysis.'
      ]
    }
  },
  {
    id: 'L2',
    num: '02',
    code: 'L02',
    title: 'Integration of Signals & Body Control',
    shortTitle: 'Nervous System',
    summary: 'EPSPs vs IPSPs, spatial & temporal summation, chemical synapses, neurotransmitters, and reflex arc integration.',
    figures: [
      { src: './assets/figures/l02_integration.jpg', caption: 'Integration of Excitatory and Inhibitory Signals (S02 p.20)' }
    ],
    sections: [
      {
        title: '1. Graded Potentials & Neural Summation',
        cite: 'S02 p.12–22',
        bullets: [
          '{{EPSP}} (excitatory): opens Na⁺/non-selective cation channels → small depolarization toward threshold. {{IPSP}} (inhibitory): opens K⁺ or Cl⁻ channels → hyperpolarization away from threshold.',
          '{{Spatial summation}}: simultaneous inputs from multiple presynaptic terminals converge at the {{axon hillock}} (trigger zone).',
          '{{Temporal summation}}: rapid successive stimuli from a single presynaptic neuron add before the previous graded potential decays.'
        ]
      },
      {
        title: '2. Chemical Synapses & Major Neurotransmitters',
        cite: 'S02 p.23–36',
        bullets: [
          'AP arrives at axon terminal → opens {{voltage-gated Ca²⁺ channels}} → Ca²⁺ influx triggers SNARE-mediated exocytosis of synaptic vesicles.',
          '{{Glutamate}} (major CNS excitatory), {{GABA / Glycine}} (major CNS inhibitory), {{Acetylcholine}} (NMJ, all preganglionic autonomic, postganglionic parasympathetic), {{Noradrenaline}} (postganglionic sympathetic).',
          'Signal termination occurs via {{reuptake}} (e.g., SSRIs block serotonin reuptake), {{enzymatic breakdown}} (AChE), or diffusion.'
        ]
      },
      {
        title: '3. Reflex Arcs & Electrical vs. Chemical Synapses',
        cite: 'S02 p.37–46',
        bullets: [
          '{{Electrical synapses}} (gap junctions): bidirectional, zero synaptic delay, rapid synchronization (e.g., cardiac muscle, some CNS interneurons).',
          '{{Chemical synapses}}: unidirectional, ~0.5–1 ms synaptic delay, allow signal amplification, divergence/convergence, and plasticity.',
          '5 components of a reflex arc: sensory receptor → afferent neuron → CNS integrating center (**monosynaptic** e.g., knee-jerk stretch reflex vs. **polysynaptic** e.g., withdrawal reflex) → efferent neuron → effector.'
        ]
      }
    ],
    tables: [
      {
        title: 'Autonomic Nervous System: Sympathetic vs Parasympathetic',
        headers: ['Feature', 'Sympathetic', 'Parasympathetic'],
        rows: [
          ['Pre-ganglionic NT', 'ACh (nicotinic)', 'ACh (nicotinic)'],
          ['Post-ganglionic NT', 'Noradrenaline (α/β)', 'ACh (muscarinic)'],
          ['Heart (SA node)', '↑ HR & contractility (β1)', '↓ HR (M2)'],
          ['Airways (bronchioles)', 'Bronchodilation (β2)', 'Bronchoconstriction (M3)']
        ]
      }
    ],
    traps: 'Sweat glands are innervated by sympathetic postganglionic fibers that unusually release ACh (acting on muscarinic receptors) rather than noradrenaline.',
    deepDive: {
      title: 'Summation & Autonomic Receptor Reasoning',
      steps: [
        '**Check threshold at the axon hillock**: Suppose RMP = `−70 mV`, threshold = `−55 mV` (need `+15 mV` net depolarization).',
        '**Spatial summation**: Synapse A (`+10 mV` EPSP) + Synapse B (`+10 mV` EPSP) − Synapse C (`−6 mV` IPSP) = `+14 mV` (`−56 mV` → **NO AP**).',
        '**Temporal summation**: Add a second rapid pulse from Synapse A before the first decays → pushes past `−55 mV` → **all-or-none AP fires**. Always sum algebraic potentials before deciding!'
      ]
    }
  },
  {
    id: 'L3',
    num: '03',
    code: 'L03',
    title: 'Thermoregulation & Heat Balance',
    shortTitle: 'Thermoregulation',
    summary: 'Core vs shell temperature, conduction/convection/radiation/evaporation, hypothalamic set-point, fever, and heat stroke.',
    figures: [
      { src: './assets/figures/l03_heat_exchange.jpg', caption: 'Heat Exchange Mechanisms with the Environment (S03 p.15)' }
    ],
    sections: [
      {
        title: '1. Four Modes of Heat Exchange',
        cite: 'S03 p.13–24',
        bullets: [
          '{{Radiation}} (~60% at rest indoors): infrared emission without direct contact. {{Conduction}}: direct contact transfer. {{Convection}}: airflow/water carries warmed boundary layer away.',
          '{{Evaporation}} (sweat): ONLY heat-loss mechanism available when ambient temperature exceeds skin temperature (>35°C). Fails in high humidity.'
        ]
      },
      {
        title: '2. Fever vs. Hyperthermia (Heat Stroke)',
        cite: 'S03 p.28–42',
        bullets: [
          '{{Fever}}: exogenous pyrogens (e.g., LPS) → macrophages release {{IL-1, IL-6, TNF-α}} → ↑ {{PGE₂}} in anterior hypothalamus → {{raises set-point}}. Patient feels cold and shivers to reach the new set-point.',
          '{{Heat stroke (hyperthermia)}}: thermoregulatory failure with {{NORMAL set-point}}. Core temp >40°C + CNS dysfunction. Antipyretics (paracetamol/NSAIDs) work for fever (inhibit COX → ↓PGE₂) but NOT for heat stroke.'
        ]
      },
      {
        title: '3. Cold vs. Heat Physiological Responses',
        cite: 'S03 p.25–27',
        bullets: [
          '**Cold defense**: cutaneous vasoconstriction (sympathetic α₁), **shivering thermogenesis** (involuntary skeletal muscle heat), and **non-shivering thermogenesis** (brown adipose tissue via **UCP1/thermogenin**).',
          '**Heat defense**: cutaneous vasodilation (↓sympathetic tone) + **eccrine sweating** (sympathetic cholinergic M3; cools via latent heat of vaporization).'
        ]
      }
    ],
    traps: 'During the chill phase of fever, actual core temperature is BELOW the elevated hypothalamic set-point, causing cutaneous vasoconstriction and shivering.',
    deepDive: {
      title: 'Clinical Triage: Fever vs. Heat Stroke',
      steps: [
        '**Step 1 (Check set-point)**: Fever = **elevated set-point** (e.g., 39.5°C via IL-1/IL-6 → COX → PGE₂). Heat stroke = **normal set-point** (37°C) with overwhelmed cooling.',
        '**Step 2 (Check mental status & skin)**: Heat stroke shows core temp `>40°C` + **CNS dysfunction** (confusion, seizure, coma); skin is hot and often dry (classic) or sweaty (exertional).',
        '**Step 3 (Why antipyretics differ)**: Paracetamol/NSAIDs inhibit COX → lower PGE₂ → **effective in fever**, **useless in heat stroke** (treat heat stroke with immediate **evaporative/ice-water cooling**!).'
      ]
    }
  },
  {
    id: 'L4',
    num: '04',
    code: 'L04',
    title: 'Pressure, Force & Elasticity I (Hemodynamics)',
    shortTitle: 'Hemodynamics',
    summary: 'Poiseuille’s law, vascular resistance, Windkessel elastic arteries, laminar vs turbulent flow, and venous return.',
    figures: [
      { src: './assets/figures/l04_venous_pump.jpg', caption: 'Skeletal Muscle Pump & One-Way Venous Valves (S04 p.40)' }
    ],
    sections: [
      {
        title: '1. Flow, Pressure & Poiseuille’s Law',
        cite: 'S04 p.8–28',
        bullets: [
          '{{Q = ΔP / R}} (Ohm’s law for flow). {{R = 8ηL / πr⁴}} (Poiseuille’s law): halving vessel radius increases resistance {{16-fold}}!',
          '{{Arterioles}} are the primary resistance vessels (highest pressure drop & smooth muscle tone control via sympathetic + local metabolic hyperemia).',
          '{{Reynolds number}} predicts turbulence (bruits/murmurs): ↑ with velocity, diameter, and density; ↓ with viscosity (anemia lowers viscosity → flow murmur).'
        ]
      },
      {
        title: '2. Arterial Elasticity & Venous Return',
        cite: 'S04 p.32–44',
        bullets: [
          '{{Windkessel effect}}: elastic arteries store energy in systole and recoil in diastole, maintaining continuous forward flow and diastolic BP.',
          'Veins are {{capacitance vessels}} (~60–70% of blood volume). Venous return relies on the {{skeletal muscle pump}}, {{respiratory pump}}, one-way valves, and sympathetic venoconstriction.'
        ]
      },
      {
        title: '3. Series vs. Parallel Resistance & Pulse Pressure',
        cite: 'S04 p.29–35',
        bullets: [
          'Systemic organ beds are arranged in **parallel**: adding a new parallel bed **decreases** total peripheral resistance (1/R_total = Σ 1/R_i).',
          '{{Pulse pressure (PP = SBP − DBP)}} increases with **↑stroke volume** or **↓arterial compliance** (stiff atherosclerotic arteries in aging).',
          '{{MAP ≈ DBP + ⅓ (SBP − DBP)}} (diastole lasts ~2/3 of the cardiac cycle at resting HR).'
        ]
      }
    ],
    traps: 'Velocity (v = Q / A) is LOWEST in capillaries despite small individual radius because total cross-sectional area (A) is greatest there!',
    deepDive: {
      title: 'Worked Poiseuille Resistance & MAP Calculations',
      steps: [
        '**Poiseuille radius test**: If an arteriole constricts from radius `r` to `0.5r`, resistance changes by `(1 / 0.5⁴) = 1 / 0.0625 = 16×` increase (assuming constant length & viscosity).',
        '**Flow drop**: At constant pressure gradient `ΔP`, flow `Q = ΔP / R` falls to **`1/16` (6.25%)** of baseline!',
        '**MAP example**: For BP `120 / 80 mmHg` → `PP = 120 − 80 = 40 mmHg`; `MAP ≈ 80 + (1/3 × 40) = 93.3 mmHg`.'
      ]
    }
  },
  {
    id: 'L5',
    num: '05',
    code: 'L05',
    title: 'Body Circulation — Cardiovascular System',
    shortTitle: 'Cardiovascular',
    summary: 'Cardiac cycle, pressure-volume loops, SA nodal vs ventricular action potentials, EC coupling, and baroreceptor reflex.',
    labId: 'CardiacCycleLab',
    labLabel: 'PV-Loop & Baroreceptor Lab',
    examWeight: 'Very High',
    figures: [
      { src: './assets/figures/l05_nodal_ap.jpg', caption: 'SA Nodal Action Potential (3 Phases) (S05 p.35)' },
      { src: './assets/figures/l05_cardiac_cycle.jpg', caption: 'Mechanical Events in the Cardiac Cycle (S05 p.40)' }
    ],
    sections: [
      {
        title: '1. Cardiac Action Potentials & EC Coupling',
        cite: 'S05 p.24–38',
        bullets: [
          '{{SA nodal AP}} (pacemaker): Phase 4 spontaneous depolarization via {{funny current (I_f, Na⁺ influx)}} + T-type Ca²⁺; Phase 0 upstroke via {{L-type Ca²⁺ influx}} (NOT Na⁺!).',
          '{{Ventricular myocyte AP}}: Phase 0 rapid {{Na⁺ influx}}; Phase 2 plateau balances {{Ca²⁺ influx}} vs K⁺ efflux (long refractory period prevents tetanus!).',
          '{{EC coupling}}: Ca²⁺ enters via L-type channels → triggers {{Ca²⁺-induced Ca²⁺ release (CICR)}} from SR via ryanodine receptors (RyR2).'
        ]
      },
      {
        title: '2. Cardiac Output, Ejection Fraction & Baroreceptor Reflex',
        cite: 'S05 p.8–22',
        bullets: [
          '{{MAP = CO × TPR}}, where {{CO = HR × SV}} and {{SV = EDV − ESV}}. Ejection fraction ({{EF = SV / EDV}}, normal 55–70%) rises with ↓ESV.',
          '{{Supine → Standing}}: gravitational venous pooling → ↓CVP, ↓venous return, ↓SV, ↓MAP → {{↓baroreceptor firing}} → ↑sympathetic + ↓parasympathetic → ↑HR, ↑contractility, ↑TPR (vasoconstriction).'
        ]
      },
      {
        title: '3. ECG Waves, Wiggers Cycle & Heart Sounds',
        cite: 'S05 p.40–48',
        bullets: [
          'Conduction order: SA node → internodal tracts → **AV node** (delay ~0.1 s allows ventricular filling) → Bundle of His → R/L bundle branches → Purkinje fibers.',
          'ECG: **P wave** (atrial depolarization), **PR interval** (0.12–0.20 s; AV delay), **QRS complex** (ventricular depolarization), **ST segment** (plateau; elevation = transmural ischemia/STEMI), **T wave** (ventricular repolarization).',
          '4 mechanical phases: (1) Isovolumetric contraction (**S₁**: AV valves close), (2) Ventricular ejection, (3) Isovolumetric relaxation (**S₂**: semilunar valves close), (4) Ventricular filling.'
        ]
      }
    ],
    tables: [
      {
        title: 'PV-Loop Changes',
        headers: ['Intervention', 'EDV', 'ESV', 'SV', 'EF'],
        rows: [
          ['↑ Preload', '↑', '≈', '↑', '↑'],
          ['↑ Afterload', '≈ (slightly ↑)', '↑', '↓', '↓'],
          ['↑ Contractility', '≈', '↓', '↑', '↑']
        ]
      }
    ],
    traps: 'Remember 2025–26 MCQ #4: Rapid depolarization of VENTRICULAR muscle = Na⁺ influx; rapid depolarization of SA node = Ca²⁺ influx!',
    deepDive: {
      title: 'Worked CO, EF & Orthostatic Baroreceptor Reflex',
      steps: [
        '**Given**: `EDV = 120 mL`, `ESV = 50 mL`, `HR = 70 bpm`.',
        '**Calculate**: `SV = 120 − 50 = 70 mL`; `EF = 70 / 120 = 58.3%` (normal 55–70%); `CO = 70 × 70 = 4,900 mL/min (4.9 L/min)`.',
        '**Standing up**: ~500 mL pools in leg veins → ↓venous return → ↓EDV → ↓SV → ↓MAP → carotid sinus/aortic arch stretch falls → **↓CN IX/X firing** → medulla increases sympathetic & decreases vagal tone → **↑HR, ↑contractility, ↑TPR** restores MAP.'
      ]
    }
  },
  {
    id: 'L6',
    num: '06',
    code: 'L06',
    title: 'Water, Electrolytes & Body Fluids I',
    shortTitle: 'Body Fluids I',
    summary: 'TBW/ICF/ECF volumes (60–40–20 rule), osmolarity vs tonicity, and Darrow–Yannet fluid shifts.',
    labId: 'FluidCompartmentLab',
    labLabel: 'Darrow–Yannet Fluid Shift Lab',
    examWeight: 'High',
    tutorialCase: {
      title: 'T02 & T03: Water Intoxication & Saline Infusions',
      body: 'Pure water ingestion lowers ECF osmolarity → water enters ICF → BOTH ECF and ICF expand (hyponatremia → cerebral edema). Isotonic NaCl stays strictly in ECF → ECF expands, ICF unchanged, osmolarity unchanged!'
    },
    figures: [
      { src: './assets/figures/l06_isotonic_nacl.jpg', caption: 'Infusion of Isotonic NaCl (Darrow–Yannet Shift) (S06 p.40)' }
    ],
    sections: [
      {
        title: '1. Body Fluid Compartments (70 kg Male)',
        cite: 'S06 p.12–22',
        bullets: [
          '{{60–40–20 rule}}: Total Body Water (TBW) ≈ {{60%}} body weight (42 L); {{ICF ≈ 40%}} (28 L, K⁺-rich); {{ECF ≈ 20%}} (14 L, Na⁺-rich: ~11 L interstitial + ~3 L plasma).',
          '{{Electroneutrality}} holds in every compartment. {{Na⁺}} is the main determinant of ECF osmolarity and effective circulating volume.'
        ]
      },
      {
        title: '2. Osmolarity vs. Tonicity',
        cite: 'S06 p.24–44',
        bullets: [
          '{{Osmolarity}} counts ALL solute particles (penetrating + non-penetrating, ~285–295 mOsm/L).',
          '{{Tonicity}} counts ONLY {{non-penetrating (effective) solutes}} that determine water movement across cell membranes (e.g., 1.8% urea is isosmotic but {{hypotonic}} → RBC lysis!).'
        ]
      },
      {
        title: '3. Glomerular Filtration (GFR) & Autoregulation',
        cite: 'S06 p.45–54',
        bullets: [
          'Normal **GFR ≈ 125 mL/min (~180 L/day)**; >99% of filtered water is reabsorbed along the nephron.',
          'Starling forces driving GFR: **P_GC** (favours filtration; afferent constriction ↓GFR, efferent constriction moderately ↑GFR) opposed by **π_GC** and Bowman’s **P_BS**.',
          'Renal autoregulation keeps GFR stable across MAP 80–180 mmHg via **myogenic mechanism** and **tubuloglomerular feedback (macula densa)**.'
        ]
      }
    ],
    traps: 'Infusing isotonic 5% dextrose (D5W) acts like pure FREE WATER once glucose is metabolized by cells — it expands BOTH ICF and ECF and lowers serum [Na⁺]!',
    deepDive: {
      title: 'Worked Darrow–Yannet Fluid Shift (70 kg Male)',
      steps: [
        '**Baseline**: `TBW = 42 L` (`ICF = 28 L`, `ECF = 14 L`), osmolarity = `290 mOsm/L` (total solute: `ICF = 8,120`, `ECF = 4,060 mOsm`).',
        '**Infuse 2 L isotonic NaCl (0.9%)**: Adds `580 mOsm` strictly to ECF (non-penetrating Na⁺) → **ECF expands to 16 L**, **ICF stays 28 L**, osmolarity unchanged (`290 mOsm/L`).',
        '**Infuse 2 L D5W (pure free water after metabolism)**: Adds `0` effective solute → equilibrates across both compartments (`2/3` ICF, `1/3` ECF) → **ECF +0.67 L, ICF +1.33 L**, new osmolarity = `12,180 / 44 ≈ 277 mOsm/L` (**hyponatremia**).'
      ]
    }
  },
  {
    id: 'L7',
    num: '07',
    code: 'L07',
    title: 'Water, Electrolytes & Body Fluids II',
    shortTitle: 'Fluids II & Edema',
    summary: 'Renal ADH & RAAS regulation, thirst, sweating compensation, capillary Starling forces, and mechanisms of edema.',
    figures: [
      { src: './assets/figures/l07_starling_forces.jpg', caption: 'Capillary Starling Forces & Bulk Flow (S07 p.25)' }
    ],
    sections: [
      {
        title: '1. ADH, Thirst & RAAS',
        cite: 'S07 p.8–22',
        bullets: [
          '{{ADH (vasopressin)}}: triggered strongly by ↑ECF osmolarity (osmoreceptors) or severe ↓volume (baroreceptors) → inserts {{AQP2}} channels in collecting duct → pure water reabsorption.',
          '{{RAAS}}: ↓renal perfusion → renin → Ang II (vasoconstriction, thirst, aldosterone) → {{aldosterone}} increases Na⁺ reabsorption & K⁺/H⁺ excretion in principal/intercalated cells.'
        ]
      },
      {
        title: '2. Starling Forces & 4 Causes of Edema',
        cite: 'S07 p.24–33',
        bullets: [
          'Net Filtration Pressure = {{(P_c − P_i) − σ(π_c − π_i)}}. Arteriolar end filters; venular end reabsorbs; excess (~3 L/day) cleared by lymphatics.',
          'Edema arises from: (1) {{↑P_c}} (heart failure, DVT), (2) {{↓π_c}} (nephrotic syndrome, cirrhosis), (3) {{↑permeability}} (inflammation/histamine), (4) {{lymphatic obstruction}} (filariasis/mastectomy).'
        ]
      },
      {
        title: '3. Nephron Segment Transport & Renal Clearance',
        cite: 'S07 p.34–48',
        bullets: [
          '{{PCT}} reabsorbs ~65% of filtered Na⁺/water (**isosmotic**), 100% of glucose & amino acids (SGLT2/SGLT1), and ~85% of HCO₃⁻.',
          '{{Loop of Henle}}: thin descending limb is water-permeable (concentrates filtrate); **thick ascending limb (TAL)** pumps Na⁺-K⁺-2Cl⁻ (NKCC2, **water-impermeable**) to build the corticomedullary gradient.',
          '{{DCT & Collecting Duct}}: fine-tuning via **aldosterone** (ENaC/ROMK on principal cells) and **ADH** (V₂ → cAMP → AQP2 insertion).',
          'Clearance formula: {{C_x = (U_x × V) / P_x}}. **Inulin** ≈ GFR; **creatinine** slightly overestimates GFR (minor secretion); **PAH** estimates Renal Plasma Flow (RPF).'
        ]
      }
    ],
    tables: [
      {
        title: 'Key Nephron Segments & Hormones',
        headers: ['Segment', 'Primary Function', 'Major Hormone / Drug'],
        rows: [
          ['PCT', '65% Na⁺/H₂O, 100% glucose/AA, ~85% HCO₃⁻', 'Ang II, PTH (↓Pi)'],
          ['Thick Ascending Limb', 'NKCC2 active salt pump; impermeable to H₂O', 'Loop diuretics (furosemide)'],
          ['Early DCT', 'Na⁺-Cl⁻ cotransporter (NCC); Ca²⁺ reabs.', 'Thiazides, PTH (↑Ca²⁺)'],
          ['Collecting Duct', 'Fine-tuning Na⁺/K⁺/H⁺ & free water', 'Aldosterone, ADH, ANP']
        ]
      }
    ],
    traps: 'Sweat is HYPOTONIC relative to plasma — severe sweating raises plasma osmolarity (hypernatremic dehydration), shrinking ICF and activating BOTH thirst and ADH.',
    deepDive: {
      title: 'Worked Renal Clearance (C = U×V / P)',
      steps: [
        '**Given**: Urine flow `V = 1 mL/min`, Plasma inulin `P_in = 1 mg/mL`, Urine inulin `U_in = 120 mg/mL`.',
        '**GFR**: `C_in = (120 × 1) / 1 = 120 mL/min` (freely filtered, neither reabsorbed nor secreted).',
        '**Interpret other solutes**: If `C_x < 120 mL/min`, there is **net reabsorption** (e.g., glucose = `0 mL/min`). If `C_x > 120 mL/min`, there is **net secretion** (e.g., PAH ≈ `600 mL/min` → estimates RPF).'
      ]
    }
  },
  {
    id: 'L8',
    num: '08',
    code: 'L08',
    title: 'Acids, Bases & ABG Compensation',
    shortTitle: 'Acids & Bases',
    summary: 'Henderson–Hasselbalch, chemical buffers, Davenport diagram, metabolic vs respiratory disturbances, and compensation.',
    labId: 'AcidBaseLab',
    labLabel: 'ABG & Davenport Diagram Lab',
    examWeight: 'Very High',
    figures: [
      { src: './assets/figures/l08_acidbase.jpg', caption: 'Three Lines of Acid-Base Defense & Anion Gap Gamblegram' }
    ],
    sections: [
      {
        title: '1. Henderson–Hasselbalch & Buffers',
        cite: 'S08 p.12–30',
        bullets: [
          '{{pH = 6.1 + log₁₀([HCO₃⁻] / (0.03 × PaCO₂))}}. Normal: pH {{7.35–7.45}}, PaCO₂ {{35–45 mmHg}}, HCO₃⁻ {{22–26 mEq/L}}.',
          'Bicarbonate buffer is the most important ECF buffer because it is an {{OPEN system}}: lungs rapidly regulate PaCO₂; kidneys slowly regulate HCO₃⁻ (reabsorb filtered HCO₃⁻ + excrete H⁺ as NH₄⁺ and titratable acid).'
        ]
      },
      {
        title: '2. Primary Disturbances & Compensation',
        cite: 'S08 p.34–47',
        bullets: [
          '{{Metabolic acidosis}} (↓HCO₃⁻): rapid hyperventilation (↓PaCO₂). Check {{Winter’s formula}}: Expected PaCO₂ = 1.5 × [HCO₃⁻] + 8 ± 2.',
          '{{Metabolic alkalosis}} (↑HCO₃⁻): hypoventilation (↑PaCO₂). {{Respiratory acidosis}} (↑PaCO₂): renal ↑HCO₃⁻ retention. {{Respiratory alkalosis}} (↓PaCO₂): renal HCO₃⁻ excretion.',
          'Compensation shifts pH toward normal but {{rarely overcompensates}} (if pH is completely normal with wildly abnormal HCO₃⁻ & PaCO₂, suspect a mixed disorder!).'
        ]
      },
      {
        title: '3. Three Lines of Defense & Anion Gap (AG)',
        cite: 'S08 p.48–56',
        bullets: [
          '**3 lines of acid-base defense**: (1) **Chemical buffers** (seconds: HCO₃⁻, phosphate, proteins/Hb), (2) **Respiratory** (minutes: central chemoreceptors adjust ventilation/PaCO₂), (3) **Renal** (hours–days: reclaim filtered HCO₃⁻, secrete H⁺ as titratable acid & NH₄⁺).',
          '{{Anion Gap = [Na⁺] − ([Cl⁻] + [HCO₃⁻])}} (normal **8–12 mEq/L**; corrects for hypoalbuminemia).',
          '**High-AG metabolic acidosis** (**MUDPILES**): Methanol, Uremia, DKA, Propylene glycol, Isoniazid/Iron, **Lactic acidosis**, Ethylene glycol, Salicylates.',
          '**Normal-AG (hyperchloremic) metabolic acidosis**: GI HCO₃⁻ loss (**diarrhea**), Renal Tubular Acidosis (RTA), saline overload.'
        ]
      }
    ],
    tables: [
      {
        title: 'Quick ABG Pattern Guide',
        headers: ['Disorder', 'pH', 'Primary Change', 'Compensation'],
        rows: [
          ['Metabolic Acidosis', '↓', '↓ HCO₃⁻', '↓ PaCO₂ (hyperventilation)'],
          ['Metabolic Alkalosis', '↑', '↑ HCO₃⁻', '↑ PaCO₂ (hypoventilation)'],
          ['Respiratory Acidosis', '↓', '↑ PaCO₂', '↑ HCO₃⁻ (renal)'],
          ['Respiratory Alkalosis', '↑', '↓ PaCO₂', '↓ HCO₃⁻ (renal)']
        ]
      }
    ],
    traps: 'Intracellular buffering via hemoglobin (deoxy-Hb binds H⁺ better than oxy-Hb) and bone/phosphate plays a major acute role alongside bicarbonate.',
    deepDive: {
      title: 'Worked 3-Step ABG Problem (DKA Example)',
      steps: [
        '**Labs**: `pH = 7.22`, `PaCO₂ = 26 mmHg`, `HCO₃⁻ = 10 mEq/L`, `Na⁺ = 138`, `Cl⁻ = 100`.',
        '**Step 1 (Primary disorder)**: `pH < 7.35` = acidemia; `HCO₃⁻` is low (`10 < 22`) → **Primary Metabolic Acidosis**.',
        '**Step 2 (Winter’s formula)**: Expected `PaCO₂ = (1.5 × 10) + 8 ± 2 = 21–25 mmHg`. Measured `26 mmHg` sits right above upper limit → mild concurrent respiratory retention (or near-appropriate compensation).',
        '**Step 3 (Anion Gap)**: `AG = 138 − (100 + 10) = 28 mEq/L` (`> 12` = **High-AG Metabolic Acidosis** → suspect DKA / lactic acidosis).'
      ]
    }
  },
  {
    id: 'L9',
    num: '09',
    code: 'L09',
    title: 'Pressure, Force & Elasticity II (Lung Mechanics)',
    shortTitle: 'Lung Mechanics',
    summary: 'Intrapleural & transpulmonary pressures, Laplace’s law, surfactant, compliance, and airway resistance.',
    figures: [
      { src: './assets/figures/l09_laplace_surfactant.jpg', caption: 'Alveolar Size, Laplace’s Law & Surfactant (S09 p.35)' }
    ],
    sections: [
      {
        title: '1. Pleural & Transpulmonary Pressures',
        cite: 'S09 p.9–24',
        bullets: [
          '{{P_tp = P_alv − P_ip}} (transpulmonary pressure keeps alveoli open). At FRC (rest), P_alv = 0, P_ip ≈ {{−5 cmH₂O}}, so P_tp = +5 cmH₂O.',
          'In {{pneumothorax}}, air enters pleural space → P_ip becomes 0 → P_tp = 0 → lung collapses inward while chest wall springs outward!'
        ]
      },
      {
        title: '2. Laplace’s Law, Surfactant & Compliance',
        cite: 'S09 p.32–44',
        bullets: [
          '{{Laplace’s law: P = 2T / r}}. Without surfactant, smaller alveoli have higher collapsing pressure and empty into larger alveoli.',
          '{{Surfactant}} (dipalmitoylphosphatidylcholine from Type II pneumocytes) lowers surface tension T proportionally more in {{smaller alveoli}} → equalizes pressure, increases compliance, prevents atelectasis.',
          '{{Compliance (ΔV / ΔP)}}: ↓ in pulmonary fibrosis & NRDS; ↑ in emphysema (loss of elastic recoil → air trapping).'
        ]
      },
      {
        title: '3. Airway Resistance & Spirometry (Obstructive vs. Restrictive)',
        cite: 'S09 p.45–54',
        bullets: [
          '**Poiseuille’s law**: {{R = 8ηL / πr⁴}} — halving airway radius increases resistance **16-fold** (medium-sized bronchi are the major site of resistance!).',
          '{{Dynamic compression}} during forced expiration: high positive pleural pressure narrows small airways lacking cartilage in emphysema/COPD.',
          '{{Obstructive}} (asthma, COPD): **FEV₁ ↓ markedly**, FVC normal/↓ → **FEV₁/FVC < 70%**, ↑RV/TLC.',
          '{{Restrictive}} (fibrosis, scoliosis): **FEV₁ ↓ and FVC ↓ proportionally** → **FEV₁/FVC normal or > 80%**, ↓TLC.'
        ]
      }
    ],
    tables: [
      {
        title: 'Spirometry: Obstructive vs. Restrictive',
        headers: ['Metric', 'Obstructive (Asthma/COPD)', 'Restrictive (Fibrosis)'],
        rows: [
          ['FEV₁', 'Markedly ↓', '↓'],
          ['FVC', 'Normal or mildly ↓', 'Markedly ↓'],
          ['FEV₁ / FVC', '< 70% (decreased)', '≥ 80% (normal or increased)'],
          ['TLC / RV', '↑ (air trapping)', '↓']
        ]
      }
    ],
    traps: 'A common MCQ trap: emphysema INCREASES lung compliance (easier to inflate), NOT decreases it — the problem is impaired elastic recoil during exhalation.',
    deepDive: {
      title: 'Worked Laplace’s Law & Spirometry Check',
      steps: [
        '**Without surfactant (`T` constant)**: Small alveolus (`r = 1`) has `P = 2T / 1 = 2T`; large alveolus (`r = 2`) has `P = 2T / 2 = T`. Higher pressure pushes air from small → large → **small alveolus collapses (atelectasis)**.',
        '**With surfactant**: Type II pneumocytes pack surfactant denser inside the smaller alveolus, halving `T` → both alveoli equalize at `P = T`!',
        '**Spirometry shortcut**: Always look at **`FEV₁ / FVC` FIRST**: `< 70%` = **Obstructive** (asthma/COPD); `≥ 80%` with low FVC = **Restrictive** (fibrosis).'
      ]
    }
  },
  {
    id: 'L10',
    num: '10',
    code: 'L10',
    title: 'Gaseous Exchange — Respiratory System',
    shortTitle: 'Respiratory',
    summary: 'Lung volumes & capacities, alveolar ventilation vs dead space, O₂–Hb dissociation curve, and CO₂ transport.',
    labId: 'O2HbMechanicsLab',
    labLabel: 'O₂–Hb Bohr Shift & Laplace Lab',
    tutorialCase: {
      title: 'T04: Respiratory Physiology & Exercise-Induced Asthma',
      body: 'During asthma/bronchospasm, airway resistance rises markedly (R ∝ 1/r⁴), reducing FEV₁/FVC ratio (<70%, obstructive pattern). Rapid shallow breathing increases dead-space ventilation fraction and wastes effort.'
    },
    figures: [
      { src: './assets/figures/l10_lung_capacities.jpg', caption: 'Lung Volumes & Capacities (S10 p.15)' }
    ],
    sections: [
      {
        title: '1. Alveolar Ventilation & Dead Space',
        cite: 'S10 p.12–24',
        bullets: [
          '{{V_A = f × (V_T − V_D)}}. Anatomical dead space ≈ 150 mL (conducting zone). Deep slow breathing raises V_A far more effectively than rapid shallow breathing at the same minute ventilation (V_E).',
          'Spirometry cannot measure {{Residual Volume (RV)}}, {{FRC}}, or {{TLC}} directly.'
        ]
      },
      {
        title: '2. O₂–Hb Curve & CO₂ Transport',
        cite: 'S10 p.26–40',
        bullets: [
          '{{Right shift (↑P50, easier O₂ unloading)}}: **CADET, face Right!** — ↑CO₂, ↑Acid (↓pH), ↑2,3-BPG, ↑Exercise, ↑Temperature.',
          '{{Left shift (↓P50, tighter O₂ binding)}}: ↓CO₂, ↑pH, ↓temp, {{HbF}} (fetal), {{CO poisoning}} (also lowers O₂ carrying capacity!).',
          'CO₂ transport: {{70% as HCO₃⁻}} (via carbonic anhydrase + chloride shift), 20–23% carbaminohemoglobin, 7–10% dissolved.'
        ]
      },
      {
        title: '3. V/Q Matching, Haldane Effect & Control of Breathing',
        cite: 'S10 p.41–55',
        bullets: [
          'Normal overall **V/Q ≈ 0.8**. Upright lung: **apex** has higher V/Q (~3, more dead-space-like); **base** has lower V/Q (~0.6, more shunt-like) because gravity increases perfusion more than ventilation.',
          '{{Hypoxic pulmonary vasoconstriction}}: unlike systemic vessels, pulmonary arterioles **constrict** in local hypoxia to divert blood away from poorly ventilated alveoli.',
          '{{Haldane effect}}: oxygenation of Hb in the lungs promotes **CO₂ unloading** (oxy-Hb has lower affinity for H⁺ and CO₂).',
          'Ventilatory drive: {{central chemoreceptors}} (medulla) respond mainly to CSF **H⁺ (via PaCO₂)**; {{peripheral chemoreceptors}} (carotid & aortic bodies) respond to **↓PaO₂ (<60 mmHg)**, ↑PaCO₂, and ↓pH.'
        ]
      }
    ],
    traps: 'Severe anemia lowers arterial O₂ CONTENT (mL O₂/dL) dramatically, yet PaO₂ and %SpO₂ remain completely normal!',
    deepDive: {
      title: 'Worked Alveolar Ventilation (V_A) Comparison',
      steps: [
        '**Both patients have identical Minute Ventilation (`V_E = 6,000 mL/min`) and dead space (`V_D = 150 mL`)**:',
        '**Normal breathing** (`f = 12`, `V_T = 500 mL`): `V_A = 12 × (500 − 150) = 4,200 mL/min` reaches alveoli.',
        '**Rapid shallow breathing** (`f = 30`, `V_T = 200 mL`): `V_A = 30 × (200 − 150) = 1,500 mL/min` — **64% less fresh alveolar air** despite identical total ventilation!'
      ]
    }
  },
  {
    id: 'L11',
    num: '11',
    code: 'L11',
    title: 'Food Intake & Waste Elimination — Digestive System',
    shortTitle: 'Digestive',
    summary: 'GI motility, gastric acid regulation, pancreatic/biliary secretions, carbohydrate/protein/lipid absorption, and enteric nervous system.',
    figures: [
      { src: './assets/figures/l11_gi_hormones.jpg', caption: 'GI Hormone Triad (Gastrin, CCK, Secretin) & Enterohepatic Circulation' }
    ],
    sections: [
      {
        title: '1. Secretions & Hormonal Control',
        cite: 'S12 p.10–28',
        bullets: [
          '{{Gastrin}} (G cells, antrum): ↑HCl secretion (via ECL histamine → parietal H⁺/K⁺-ATPase) & gastric motility.',
          '{{CCK}} (I cells, duodenum): responds to fat/protein → gallbladder contraction, pancreatic enzyme secretion, ↓gastric emptying.',
          '{{Secretin}} (S cells, duodenum): responds to duodenal acid → pancreatic {{HCO₃⁻ secretion}} to neutralize chyme.'
        ]
      },
      {
        title: '2. Digestion & Absorption',
        cite: 'S12 p.29–42',
        bullets: [
          'Carbohydrates: absorbed as glucose/galactose via {{SGLT1}} (Na⁺-cotransport) and fructose via {{GLUT5}} (facilitated diffusion); exit via GLUT2.',
          'Lipids: emulsified by bile salts → micelles → diffuse across apical membrane → re-esterified into {{chylomicrons}} → exit via {{lacteals}} (lymphatics, bypassing portal vein initially!).',
          'Proteins: pancreatic {{zymogens}} (trypsinogen → trypsin by {{enterokinase}}) prevent autodigestion.'
        ]
      },
      {
        title: '3. GI Wall Layers, ENS & Bile Acid Circulation',
        cite: 'S12 p.43–56',
        bullets: [
          'Four GI wall layers (inner → outer): **Mucosa → Submucosa → Muscularis externa → Serosa/Adventitia**.',
          '{{Enteric Nervous System (ENS)}}: **Meissner’s (submucosal) plexus** regulates secretion & local blood flow; **Auerbach’s (myenteric) plexus** drives **peristalsis & motility**.',
          '**Gastric acid parietal cell triggers**: {{ACh}} (vagus, M₃), {{Histamine}} (ECL, H₂ — strongest!), and {{Gastrin}} (G cells, CCK-B); inhibited by **somatostatin** (D cells) and **prostaglandins** (PGE₂).',
          '{{Enterohepatic circulation}}: >95% of conjugated bile salts are actively reabsorbed in the **terminal ileum** and recycled to the liver via the portal vein.'
        ]
      }
    ],
    tables: [
      {
        title: 'Major GI Hormones Summary',
        headers: ['Hormone', 'Source Cell / Site', 'Primary Stimulus', 'Key Action'],
        rows: [
          ['Gastrin', 'G cells (antrum)', 'Peptides, distension, vagus', '↑ HCl, ↑ gastric motility'],
          ['CCK', 'I cells (duodenum)', 'Fatty acids, peptides', 'Gallbladder contraction, ↑ enzymes, ↓ emptying'],
          ['Secretin', 'S cells (duodenum)', 'Duodenal acid (pH <4.5)', '↑ pancreatic & biliary HCO₃⁻'],
          ['GIP / GLP-1', 'K / L cells (gut)', 'Oral glucose / fat', '↑ insulin (incretin effect), ↓ acid']
        ]
      }
    ],
    traps: 'Loss of terminal ileum impairs BOTH vitamin B₁₂ (IF–B₁₂ complex) and bile salt reabsorption (steatorrhea & gallstones).',
    deepDive: {
      title: 'Step-by-Step: Terminal Ileum Resection Sequelae',
      steps: [
        '**Step 1 (Bile salt depletion)**: >95% of bile salts recycle in the terminal ileum. Resection breaks enterohepatic circulation → hepatic synthesis cannot keep up.',
        '**Step 2 (Fat malabsorption)**: Insufficient bile salts → poor micelle formation → **steatorrhea** & fat-soluble vitamin (**A, D, E, K**) deficiency.',
        '**Step 3 (Cholesterol gallstones & B₁₂ anemia)**: Low bile salt pool supersaturates bile with cholesterol (**gallstones**); loss of **IF–B₁₂** receptors leads to **megaloblastic anemia** after liver stores deplete (~2–5 years).'
      ]
    }
  },
  {
    id: 'L12',
    num: '12',
    code: 'L12',
    title: 'Homeostasis & Perpetuation of Life — Endocrine & Reproductive',
    shortTitle: 'Endocrine & Repro',
    summary: 'HPO/HPA/HPT axes, negative feedback, insulin vs glucagon, ovarian/menstrual cycle, and LH surge.',
    figures: [
      { src: './assets/figures/l12_menstrual.jpg', caption: 'Ovarian & Menstrual Cycle Hormones (28-Day Synchronized Profile)' }
    ],
    sections: [
      {
        title: '1. Hypothalamic–Pituitary Axes & Negative Feedback',
        cite: 'S13 p.5–28',
        bullets: [
          '{{Anterior pituitary}} (adenohypophysis) is regulated by hypothalamic releasing/inhibiting hormones via the hypophyseal portal system (FSH, LH, TSH, ACTH, GH, Prolactin).',
          '{{Posterior pituitary}} (neurohypophysis) stores and releases hypothalamic {{ADH}} and {{oxytocin}} directly from axon terminals.',
          '{{Peptide hormones}} bind surface receptors (fast, second messenger); {{steroid/thyroid hormones}} cross membrane to nuclear receptors (slow, gene transcription).'
        ]
      },
      {
        title: '2. Menstrual Cycle & Positive Feedback',
        cite: 'S13 p.30–53',
        bullets: [
          '{{Follicular phase}}: rising FSH → follicle growth → rising estrogen (negative feedback at low levels).',
          '{{Ovulation}}: sustained high estrogen (>200 pg/mL for ~48 h) flips to {{POSITIVE feedback}} → {{LH surge}} → ovulation ~24–36 h later.',
          '{{Luteal phase}}: corpus luteum secretes {{progesterone}} (maintains secretory endometrium, raises basal body temp). Without fertilization, hCG is absent → corpus luteum regresses → menses.'
        ]
      },
      {
        title: '3. Metabolic & Calcium Homeostasis (Pancreas, Thyroid, Adrenal)',
        cite: 'S13 p.54–68',
        bullets: [
          '{{Insulin}} (β cells, **fed state**): ↑GLUT4 uptake (muscle/adipose), ↑glycogenesis, ↑lipogenesis, ↑protein synthesis; **inhibits** glycogenolysis & ketogenesis.',
          '{{Glucagon}} (α cells, **fasting state**): ↑hepatic glycogenolysis, ↑gluconeogenesis, ↑lipolysis & ketogenesis.',
          '{{HPA axis}} (CRH → ACTH → **Cortisol**): permissive for catecholamines, ↑gluconeogenesis, anti-inflammatory; **HPT axis** (TRH → TSH → T₄/T₃): ↑BMR, ↑heat, ↑β₁ expression.',
          '{{Ca²⁺ homeostasis}}: **PTH** (↑serum Ca²⁺, ↓Pi via bone resorption, renal Ca²⁺ reabsorption & active 1,25-(OH)₂D₃) opposes **calcitonin** (minor lowering effect).'
        ]
      }
    ],
    tables: [
      {
        title: 'Hormone Receptor & Signaling Classes',
        headers: ['Class', 'Examples', 'Receptor Location', 'Typical Speed'],
        rows: [
          ['Peptide / Protein', 'Insulin, PTH, LH/FSH, ADH', 'Cell membrane (GPCR / RTK)', 'Seconds–minutes'],
          ['Catecholamines', 'Epinephrine, NE', 'Cell membrane (α/β GPCR)', 'Seconds'],
          ['Steroid', 'Cortisol, Aldosterone, Estrogen', 'Intracellular / Nuclear', 'Hours–days'],
          ['Thyroid', 'T₃, T₄', 'Nuclear (TR)', 'Hours–days']
        ]
      }
    ],
    traps: 'The LH surge is the classic endocrine POSITIVE feedback loop — don’t confuse it with normal tonic estrogen negative feedback during early follicular growth!',
    deepDive: {
      title: 'Step-by-Step: Ovarian Feedback Flip (Days 1–28)',
      steps: [
        '**Days 1–12 (Negative feedback)**: Low-to-moderate estrogen from developing follicles inhibits GnRH/FSH/LH → only the **dominant follicle** survives.',
        '**Days 12–14 (POSITIVE feedback flip)**: Sustained high estrogen (`>200 pg/mL` for ~48 hrs) switches pituitary sensitivity → **massive LH surge** → ovulation ~24–36 hrs later.',
        '**Days 15–28 (Luteal phase)**: Corpus luteum secretes **progesterone** + estrogen (restores negative feedback). Without fertilization/hCG, corpus luteum regresses → hormone withdrawal → **menses**.'
      ]
    }
  }
];

export const LECTURES_BY_ID = Object.fromEntries(LECTURES.map(l => [l.id, l]));
