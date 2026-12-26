// MEDF1012 Past-Paper Style Multi-Part SAQ Bank (2025–26 Archive)
export const SAQS = [
  {
    id: 'f12-saq1', topicId: 'L1', pastPaper: true, source: 'T01 / PP Style',
    prompt: 'A patient presents with severe hyperkalemia (serum [K⁺] = 7.2 mM).\n(a) Explain using the Nernst and GHK equations how hyperkalemia alters the resting membrane potential (RMP). [3 marks]\n(b) Why can severe hyperkalemia paradoxically reduce skeletal muscle excitability and cause paralysis? [3 marks]',
    answer: '(a) Elevated [K⁺]out reduces the outward K⁺ concentration gradient, making E_K less negative (e.g., from −90 mV toward −70 mV). Because P_K >> P_Na at rest, GHK weighting pulls RMP closer to the less-negative E_K (depolarization).\n(b) Sustained depolarization keeps fast voltage-gated Na⁺ channel inactivation gates closed (accommodation block), preventing the Na⁺ channels from resetting to regenerate Phase 0 action potentials.'
  },
  {
    id: 'f12-saq2', topicId: 'L5', pastPaper: true, source: 'PP 24-25 / 25-26 Style',
    prompt: 'A medical student stands up rapidly after lying supine for 10 minutes.\n(a) State the immediate mechanical effect on venous return, EDV, SV, and MAP. [3 marks]\n(b) Outline the baroreceptor reflex steps that restore MAP within seconds. [5 marks]',
    answer: '(a) Gravity causes venous pooling in the legs → ↓central venous pressure (CVP) → ↓venous return → ↓EDV → ↓SV (Frank–Starling) → ↓CO → acute drop in MAP.\n(b) ↓MAP stretches carotid sinus and aortic arch baroreceptors less → ↓afferent firing to medulla (NTS) → ↓parasympathetic (vagal) outflow and ↑sympathetic outflow → (i) ↑SA node HR, (ii) ↑ventricular contractility (↑SV), (iii) arteriolar vasoconstriction (↑TPR), (iv) venoconstriction (↑venous return).'
  },
  {
    id: 'f12-saq3', topicId: 'L6', pastPaper: true, source: 'T02 / T03 Fluid Shift',
    prompt: 'A 70 kg adult (TBW = 42 L, ICF = 28 L, ECF = 14 L, osmolarity = 300 mOsm/L) receives 2 L of 0.9% isotonic NaCl (300 mOsm/L) IV.\n(a) Calculate the final ECF volume, ICF volume, and osmolarity after equilibration. [4 marks]\n(b) Contrast this with infusing 2 L of 5% dextrose (D5W) after glucose is metabolized. [4 marks]',
    answer: '(a) Isotonic NaCl remains in the ECF: ECF = 14 + 2 = 16 L; ICF = 28 L (unchanged); Osmolarity = 300 mOsm/L (unchanged).\n(b) Once dextrose is oxidized to CO₂ + H₂O, D5W behaves as 2 L of pure free water distributed across TBW (2/3 to ICF, 1/3 to ECF): ICF expands by ~1.33 L (~29.33 L), ECF expands by ~0.67 L (~14.67 L), and final osmolarity falls (300 × 42 / 44 ≈ 286 mOsm/L).'
  },
  {
    id: 'f12-saq4', topicId: 'L8', pastPaper: true, source: 'PP Style ABG',
    prompt: 'A patient with uncontrolled diabetes mellitus has ABG: pH = 7.22, PaCO₂ = 24 mmHg, HCO₃⁻ = 10 mEq/L.\n(a) Identify the primary acid-base disorder and verify whether respiratory compensation is appropriate using Winter’s formula. [4 marks]\n(b) Describe how the kidneys assist in long-term correction of this disorder. [4 marks]',
    answer: '(a) Primary metabolic acidosis (pH < 7.35, low HCO₃⁻). Winter’s formula: Expected PaCO₂ = 1.5 × (10) + 8 ± 2 = 23 ± 2 (21–25 mmHg). Measured PaCO₂ (24 mmHg) falls inside 21–25 mmHg → appropriate respiratory compensation.\n(b) Renal proximal tubule cells reabsorb all filtered HCO₃⁻; distal/intercalated cells secrete excess H⁺ buffered by phosphate (titratable acid) and ammonia/NH₄⁺ while generating new HCO₃⁻ returned to blood.'
  },
  {
    id: 'f12-saq5', topicId: 'L9', pastPaper: true, source: 'T04 / PP Style',
    prompt: 'A premature infant develops Neonatal Respiratory Distress Syndrome (NRDS) due to inadequate surfactant.\n(a) Explain using Laplace’s law why smaller alveoli collapse prematurely. [4 marks]\n(b) State how surfactant alters work of breathing and lung compliance. [3 marks]',
    answer: '(a) Laplace’s law: P = 2T / r. Without surfactant, surface tension (T) is high and equal across alveoli; smaller alveoli (smaller r) generate much higher collapsing pressure (P) and empty into larger alveoli (atelectasis).\n(b) Surfactant reduces surface tension proportionally more in smaller alveoli, equalizing P, increasing lung compliance (ΔV/ΔP), and sharply lowering the inspiratory work of breathing.'
  },
  {
    id: 'f12-saq6', topicId: 'L10', pastPaper: true, source: 'PP Style',
    prompt: 'Explain the Bohr effect during strenuous skeletal muscle exercise and state three local factors that cause it. [5 marks]',
    answer: 'During heavy exercise, active skeletal muscle produces ↑CO₂, ↑H⁺ (lactic acid / ↓pH), ↑temperature, and ↑2,3-BPG. These shift the O₂–Hb dissociation curve to the RIGHT (↑P50, reduced O₂ affinity), promoting rapid O₂ unloading directly at metabolically active tissues.'
  },
  {
    id: 'f12-saq7', topicId: 'L11', pastPaper: false, source: 'Mock',
    prompt: 'Compare the hormonal stimuli and target actions of Gastrin, CCK, and Secretin. [6 marks]',
    answer: 'Gastrin (antral G cells): stimulated by peptides/distension/vagus → ↑HCl secretion (via ECL histamine & parietal H⁺/K⁺-ATPase) and gastric motility.\nCCK (duodenal I cells): stimulated by fatty acids/amino acids → gallbladder contraction, pancreatic enzyme secretion, ↓gastric emptying.\nSecretin (duodenal S cells): stimulated by acidic chyme → pancreatic ductal HCO₃⁻ secretion to neutralize acid.'
  },
  {
    id: 'f12-saq8', topicId: 'L12', pastPaper: true, source: 'PP Style',
    prompt: 'Explain how the ovarian cycle transitions from negative feedback to positive feedback around Day 12–14, and state the physiological consequence. [5 marks]',
    answer: 'During the early follicular phase, moderate estrogen exerts negative feedback on FSH/LH. As the dominant follicle matures, sustained high estrogen (>200 pg/mL for ~48 h) flips to positive feedback on the hypothalamus and anterior pituitary → triggers the LH surge (with smaller FSH surge) → induces ovulation ~24–36 hours later.'
  },
  // ── 2024–25 Final Exam SAQ Additions ─────────────────────────────────────
  {
    id: 'f12-saq9', topicId: 'L8', pastPaper: true, source: '2024–25 Final SQ2',
    prompt: 'A patient presents with uncontrolled diabetic ketoacidosis (DKA).\n(a) Write the Henderson–Hasselbalch equation for the blood bicarbonate buffer system. [2 marks]\n(b) Using a clear step-by-step flow chart, explain how the respiratory and renal systems respond to compensate for ketoacidosis. [6 marks]\n(c) State why metabolic acidosis from DKA cannot be fully corrected by respiration alone. [2 marks]',
    answer: '(a) pH = 6.1 + log₁₀([HCO₃⁻] / (0.03 × PaCO₂)).\n(b) Excess ketoacids (β-hydroxybutyrate, acetoacetate) → ↑[H⁺] buffers with HCO₃⁻ → ↓[HCO₃⁻] & ↓pH → peripheral/central chemoreceptors stimulate medullary respiratory center → hyperventilation (Kussmaul breathing) → ↓PaCO₂ → pulls [HCO₃⁻]/PaCO₂ ratio back toward normal. Over hours–days, kidneys reabsorb filtered HCO₃⁻ and secrete excess H⁺ (titratable acid & NH₄⁺) while generating new HCO₃⁻.\n(c) Hyperventilation lowers PaCO₂ but cannot regenerate depleted HCO₃⁻ or eliminate fixed non-volatile ketoacids; full correction requires insulin to stop ketogenesis plus renal HCO₃⁻ regeneration.'
  },
  {
    id: 'f12-saq10', topicId: 'L7', pastPaper: true, source: '2024–25 Final SQ3',
    prompt: 'A patient presents with dark, scanty (concentrated) urine after spending several hours outdoors in summer.\n(a) Name the primary hormone responsible for conserving water in this scenario and state its site of synthesis and release. [3 marks]\n(b) Briefly describe its mechanism of action on the renal collecting duct. [3 marks]\n(c) Give TWO clinical conditions that can produce dark, concentrated urine. [2 marks]',
    answer: '(a) Antidiuretic hormone (ADH / vasopressin): synthesized in the supraoptic and paraventricular nuclei of the hypothalamus and released from the posterior pituitary.\n(b) ADH binds V2 receptors on principal cells of the late distal tubule and collecting duct → Gs/cAMP/PKA cascade → insertion of aquaporin-2 (AQP2) water channels into the apical membrane → water is reabsorbed along the hyperosmotic medullary gradient, yielding small volumes of concentrated urine.\n(c) Dehydration / heat-related fluid loss, acute hemorrhage or hypovolemia, heart failure, or SIADH (also note dark urine from jaundice/cholestasis or rhabdomyolysis as differential).'
  },
  {
    id: 'f12-saq11', topicId: 'L12', pastPaper: true, source: '2024–25 Final SQ4',
    prompt: 'Define neuroendocrine integration and describe ONE named physiological example showing: stimulus, sensory afferent, hypothalamic/pituitary mediator, target organ, and effector response. [6 marks]',
    answer: 'Neuroendocrine integration couples neural sensory input directly to endocrine hormone release to coordinate systemic homeostasis.\nExample — Milk let-down reflex: Stimulus = infant suckling at nipple → Sensory afferent = mechanoreceptors send impulses to the hypothalamus (paraventricular/supraoptic nuclei) → Neurohormone = oxytocin released from the posterior pituitary into blood → Target = mammary myoepithelial cells → Response = contraction of myoepithelial cells causing milk ejection (positive feedback loop until suckling stops).'
  }
];
