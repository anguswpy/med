// MEDF1012 Past-Paper & High-Yield MCQ Bank (2025–26 Archive)
export const MCQS = [
  {
    id: 'f12-q01', topicId: 'L1', pastPaper: true, source: 'PP 25-26 Style',
    stem: 'Which ion concentration change outside an excitable neuron causes the GREATEST depolarization of resting membrane potential (RMP)?',
    options: ['Increasing extracellular [Na⁺] from 145 to 160 mM', 'Increasing extracellular [K⁺] from 4 to 8 mM', 'Increasing extracellular [Ca²⁺] from 1.2 to 2.4 mM', 'Decreasing extracellular [Cl⁻] by 5%'],
    answer: 1,
    explain: 'At rest, P_K >> P_Na, so RMP sits closest to E_K (GHK equation). Doubling [K⁺]out from 4 to 8 mM markedly shifts E_K less negative and depolarizes RMP.'
  },
  {
    id: 'f12-q02', topicId: 'L1', pastPaper: true, source: 'T01 Membrane Excitability',
    stem: 'Tetrodotoxin (TTX) selectively blocks voltage-gated Na⁺ channels. What happens to a neuron’s action potential after TTX exposure?',
    options: ['Resting membrane potential becomes +30 mV', 'Depolarizing upstroke is abolished while RMP remains near −70 mV', 'Repolarization phase is prolonged without affecting the upstroke', 'Absolute refractory period disappears'],
    answer: 1,
    explain: 'RMP depends on leak K⁺ channels, so it remains near −70 mV. Blocking fast voltage-gated Na⁺ channels prevents Phase 0 depolarization.'
  },
  {
    id: 'f12-q03', topicId: 'L1', pastPaper: true, source: 'PP Style',
    stem: 'During which period can a SECOND action potential be initiated ONLY if a stronger-than-normal depolarizing stimulus is applied?',
    options: ['Absolute refractory period', 'Relative refractory period', 'Threshold latency', 'Phase 0 upstroke'],
    answer: 1,
    explain: 'During the relative refractory period, some Na⁺ channels have recovered from inactivation, but K⁺ conductance remains elevated (after-hyperpolarization), requiring a larger stimulus.'
  },
  {
    id: 'f12-q04', topicId: 'L2', pastPaper: true, source: 'PP Style',
    stem: 'A single presynaptic neuron fires 5 rapid impulses in succession, pushing the postsynaptic axon hillock past threshold. This is an example of:',
    options: ['Spatial summation', 'Temporal summation', 'Presynaptic inhibition', 'Saltatory conduction'],
    answer: 1,
    explain: 'Temporal summation adds rapid successive graded potentials from the same presynaptic terminal before the previous potential decays.'
  },
  {
    id: 'f12-q05', topicId: 'L2', pastPaper: false, source: 'Mock',
    stem: 'Which autonomic receptor–neurotransmitter pairing mediates bronchoconstriction?',
    options: ['Noradrenaline on β2 receptors', 'Acetylcholine on M3 muscarinic receptors', 'Noradrenaline on α1 receptors', 'Acetylcholine on nicotinic Nm receptors'],
    answer: 1,
    explain: 'Parasympathetic postganglionic fibers release ACh acting on M3 muscarinic receptors to contract airway smooth muscle.'
  },
  {
    id: 'f12-q06', topicId: 'L3', pastPaper: true, source: 'PP Style',
    stem: 'When ambient temperature exceeds skin temperature (e.g., 40°C indoors), which mechanism is the ONLY way the body can lose heat?',
    options: ['Radiation', 'Conduction', 'Convection', 'Evaporation of sweat'],
    answer: 3,
    explain: 'When T_ambient > T_skin, radiation, conduction, and convection all gain heat; only evaporation can dissipate heat (and it fails at 100% humidity).'
  },
  {
    id: 'f12-q07', topicId: 'L3', pastPaper: true, source: 'PP Style',
    stem: 'During the early chill phase of bacterial fever, why does a febrile patient shiver and feel cold?',
    options: ['Hypothalamic set-point is normal, but core temperature dropped', 'Hypothalamic set-point is raised by PGE₂ above current core temperature', 'Antipyretics have suppressed IL-1 release', 'Peripheral sweat glands are blocked'],
    answer: 1,
    explain: 'Pyrogens → cytokines (IL-1/IL-6/TNF-α) → PGE₂ in anterior hypothalamus raise the set-point above actual core temperature, triggering heat conservation and shivering.'
  },
  {
    id: 'f12-q08', topicId: 'L4', pastPaper: true, source: 'PP Style',
    stem: 'According to Poiseuille’s law, if arteriolar radius is halved (assuming constant ΔP and viscosity), blood flow through that vessel:',
    options: ['Decreases to 1/2', 'Decreases to 1/4', 'Decreases to 1/8', 'Decreases to 1/16'],
    answer: 3,
    explain: 'R ∝ 1/r⁴. Halving r increases resistance 16-fold, so Q = ΔP/R drops to 1/16 of its original value.'
  },
  {
    id: 'f12-q09', topicId: 'L4', pastPaper: true, source: 'PP Style',
    stem: 'In which segment of the systemic vasculature is blood FLOW VELOCITY lowest?',
    options: ['Aorta', 'Arterioles', 'Capillaries', 'Venules'],
    answer: 2,
    explain: 'Velocity = Q / total cross-sectional area. Capillaries have the largest combined cross-sectional area, giving slow flow ideal for diffusion.'
  },
  {
    id: 'f12-q10', topicId: 'L5', pastPaper: true, source: 'PP 25-26 Q1',
    stem: 'A man turns from a supine position to a standing position. What is the IMMEDIATE (pre-compensatory) response?',
    options: ['Increase in cardiac output', 'Increase in central venous pressure', 'Increase in total peripheral resistance', 'Increase in stroke volume', 'Increase in venous pooling'],
    answer: 4,
    explain: 'Gravity immediately increases venous pooling in the lower limbs → ↓CVP → ↓venous return → ↓SV & ↓CO → triggers the baroreceptor reflex.'
  },
  {
    id: 'f12-q11', topicId: 'L5', pastPaper: true, source: 'PP 25-26 Q2',
    stem: 'Which of the following DECREASES when the ejection fraction of a person increases (at constant EDV)?',
    options: ['Cardiac output', 'End-diastolic volume', 'End-systolic volume', 'Stroke volume', 'Venous return'],
    answer: 2,
    explain: 'EF = SV / EDV = (EDV − ESV) / EDV. At constant EDV, higher EF means more blood is ejected each beat, leaving a smaller end-systolic volume (ESV).'
  },
  {
    id: 'f12-q12', topicId: 'L5', pastPaper: true, source: 'PP 25-26 Q3',
    stem: 'When there is a decrease in mean arterial pressure (MAP), which immediate compensatory response is elicited?',
    options: ['Decreased conductance of AV node', 'Decreased baroreceptor firing', 'Decreased frequency of SA node firing', 'Decreased venous return', 'Decreased heart rate'],
    answer: 1,
    explain: 'Lower MAP causes less stretch on carotid sinus/aortic arch baroreceptors → decreased baroreceptor afferent firing → ↑sympathetic & ↓parasympathetic outflow.'
  },
  {
    id: 'f12-q13', topicId: 'L5', pastPaper: true, source: 'PP 25-26 Q4',
    stem: 'Which phase is mainly caused by rapid INFLUX of sodium ions (Na⁺)?',
    options: ['Rapid depolarization of SA node', 'Rapid depolarization of ventricular muscle cell', 'Small repolarization of ventricular cardiac cell', 'Plateau of ventricular cardiac cell', 'Pacemaker potential of SA node'],
    answer: 1,
    explain: 'Ventricular myocytes have fast voltage-gated Na⁺ channels for Phase 0. SA nodal Phase 0 depolarization is driven by L-type Ca²⁺ influx.'
  },
  {
    id: 'f12-q14', topicId: 'L6', pastPaper: true, source: 'T02 Fluid Compartments',
    stem: 'A healthy 70 kg man receives 1 L of ISOTONIC NaCl (0.9%) intravenously. After equilibration, what happens to ICF volume and ECF osmolarity?',
    options: ['ICF ↑, ECF osmolarity ↓', 'ICF unchanged, ECF osmolarity unchanged', 'ICF ↓, ECF osmolarity ↑', 'ICF unchanged, ECF osmolarity ↑'],
    answer: 1,
    explain: 'Isotonic NaCl stays strictly in the ECF (Na⁺ is an effective non-penetrating solute), expanding ECF volume by +1 L with zero change in osmolarity or ICF volume.'
  },
  {
    id: 'f12-q15', topicId: 'L6', pastPaper: true, source: 'T03 Water Intoxication',
    stem: 'Why does rapid ingestion of a huge volume of pure water cause cerebral edema?',
    options: ['ECF becomes hypertonic, pulling water out of neurons', 'ECF becomes hypotonic, driving water into brain ICF', 'Plasma proteins increase capillary oncotic pressure', 'Na⁺ shifts from plasma into CSF directly'],
    answer: 1,
    explain: 'Free water dilutes ECF [Na⁺] (hyponatremia/hypotonicity) → water moves osmotically down its gradient into brain cells (ICF swelling).'
  },
  {
    id: 'f12-q16', topicId: 'L7', pastPaper: true, source: 'PP Style',
    stem: 'Which Starling force change explains edema in nephrotic syndrome (severe proteinuria / hypoalbuminemia)?',
    options: ['Increased capillary hydrostatic pressure (P_c)', 'Decreased capillary oncotic pressure (π_c)', 'Increased interstitial hydrostatic pressure (P_i)', 'Decreased capillary permeability'],
    answer: 1,
    explain: 'Loss of plasma albumin decreases capillary colloid osmotic (oncotic) pressure (π_c), reducing fluid reabsorption and promoting interstitial edema.'
  },
  {
    id: 'f12-q17', topicId: 'L7', pastPaper: true, source: 'PP Style',
    stem: 'After severe prolonged sweating without water replacement, which hormone changes occur?',
    options: ['↓ADH, ↓Aldosterone', '↑ADH, ↑Aldosterone', '↑ADH, ↓Aldosterone', '↓ADH, ↑Aldosterone'],
    answer: 1,
    explain: 'Sweat is hypotonic → ECF volume falls (activating RAAS/aldosterone) AND ECF osmolarity rises (activating osmoreceptors → ↑ADH & thirst).'
  },
  {
    id: 'f12-q18', topicId: 'L8', pastPaper: true, source: 'PP Style',
    stem: 'ABG shows: pH 7.28, PaCO₂ 28 mmHg, HCO₃⁻ 13 mEq/L. What is the primary acid-base disturbance?',
    options: ['Primary respiratory acidosis with metabolic compensation', 'Primary metabolic acidosis with respiratory compensation', 'Primary respiratory alkalosis', 'Primary metabolic alkalosis'],
    answer: 1,
    explain: 'pH < 7.35 (acidemia) with low HCO₃⁻ (13 mEq/L) = primary metabolic acidosis. PaCO₂ 28 mmHg matches Winter’s formula (1.5×13 + 8 ± 2 = 27.5 ± 2) → appropriate respiratory compensation.'
  },
  {
    id: 'f12-q19', topicId: 'L8', pastPaper: true, source: 'PP Style',
    stem: 'A patient with severe opioid overdose hypoventilates (PaCO₂ = 62 mmHg, pH = 7.24, HCO₃⁻ = 25 mEq/L). What is this?',
    options: ['Acute respiratory acidosis', 'Chronic compensated respiratory acidosis', 'Metabolic acidosis', 'Acute respiratory alkalosis'],
    answer: 0,
    explain: 'Low pH + elevated PaCO₂ with near-normal HCO₃⁻ (renal compensation hasn’t had days to raise HCO₃⁻) = acute uncompensated respiratory acidosis.'
  },
  {
    id: 'f12-q20', topicId: 'L9', pastPaper: true, source: 'PP Style',
    stem: 'In a traumatic open pneumothorax, air enters the pleural space. What happens to the lung and chest wall immediately?',
    options: ['Both collapse inward', 'Lung collapses inward; chest wall springs outward', 'Both spring outward', 'Lung expands outward; chest wall collapses inward'],
    answer: 1,
    explain: 'P_ip rises to atmospheric (0), abolishing transpulmonary pressure (P_tp = 0). The lung’s elastic recoil collapses it inward, and the chest wall springs outward.'
  },
  {
    id: 'f12-q21', topicId: 'L9', pastPaper: true, source: 'PP Style',
    stem: 'How does pulmonary surfactant prevent small alveoli from collapsing into large alveoli (Laplace’s law: P = 2T/r)?',
    options: ['By increasing alveolar radius directly', 'By lowering surface tension (T) proportionally more in smaller alveoli', 'By raising intrapleural pressure', 'By increasing elastic recoil in small airways'],
    answer: 1,
    explain: 'Surfactant molecules pack more densely in smaller alveoli, lowering surface tension T more sharply there and equalizing collapsing pressure across sizes.'
  },
  {
    id: 'f12-q22', topicId: 'L10', pastPaper: true, source: 'T04 Respiratory',
    stem: 'Which condition causes a RIGHT shift (increased P50) of the oxyhemoglobin dissociation curve?',
    options: ['Decreased temperature (hypothermia)', 'Fetal hemoglobin (HbF)', 'Acute metabolic acidosis (↓pH) & ↑2,3-BPG', 'Carbon monoxide (CO) poisoning'],
    answer: 2,
    explain: 'CADET, face Right: ↑CO₂, ↑Acid (↓pH), ↑2,3-BPG, ↑Exercise, ↑Temperature all decrease Hb O₂ affinity (↑P50) to promote O₂ unloading in tissues.'
  },
  {
    id: 'f12-q23', topicId: 'L10', pastPaper: false, source: 'Mock',
    stem: 'What fraction of total blood CO₂ is transported in the form of bicarbonate (HCO₃⁻)?',
    options: ['~7–10%', '~20–23%', '~50%', '~70%'],
    answer: 3,
    explain: 'Roughly 70% of CO₂ is converted by RBC carbonic anhydrase into H⁺ + HCO₃⁻ (exported via chloride shift band 3).'
  },
  {
    id: 'f12-q24', topicId: 'L11', pastPaper: true, source: 'PP Style',
    stem: 'Which hormone is released by duodenal S cells in response to acidic chyme and stimulates pancreatic HCO₃⁻ secretion?',
    options: ['Gastrin', 'CCK', 'Secretin', 'Somatostatin'],
    answer: 2,
    explain: 'Secretin responds to low duodenal pH and drives pancreatic ductal HCO₃⁻ secretion to neutralize gastric acid.'
  },
  {
    id: 'f12-q25', topicId: 'L11', pastPaper: true, source: 'PP Style',
    stem: 'Resection of the terminal ileum directly causes deficiency of which vitamin and impaired absorption of which lipid factor?',
    options: ['Vitamin C & chylomicrons', 'Vitamin B₁₂ & bile salts', 'Vitamin D & glucose', 'Folate & iron'],
    answer: 1,
    explain: 'The terminal ileum is the exclusive site for Intrinsic Factor–B₁₂ complex absorption and enterohepatic bile salt recycling.'
  },
  {
    id: 'f12-q26', topicId: 'L12', pastPaper: true, source: 'PP Style',
    stem: 'Which hormonal event triggers ovulation in the human menstrual cycle?',
    options: ['Sharp drop in progesterone from the corpus luteum', 'Sustained high estrogen switching to positive feedback to trigger an LH surge', 'Direct surge of oxytocin from the anterior pituitary', 'Suppression of FSH by inhibin B'],
    answer: 1,
    explain: 'Sustained high estrogen (>200 pg/mL for ~48 h) switches from negative to positive feedback on the hypothalamus/pituitary, producing the LH surge.'
  },
  {
    id: 'f12-q27', topicId: 'L12', pastPaper: false, source: 'Mock',
    stem: 'Which two hormones are synthesized in the hypothalamus and released directly from axon terminals in the POSTERIOR pituitary?',
    options: ['FSH and LH', 'TSH and ACTH', 'ADH and Oxytocin', 'GH and Prolactin'],
    answer: 2,
    explain: 'The posterior pituitary (neurohypophysis) stores and secretes ADH (vasopressin) and oxytocin made in the supraoptic and paraventricular nuclei.'
  }
];
