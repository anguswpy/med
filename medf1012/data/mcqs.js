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
  },
  // ── 2024–25 Midterm & Final Past-Paper Additions ─────────────────────────
  {
    id: 'f12-q28', topicId: 'L1', pastPaper: true, source: '2024–25 Midterm',
    stem: 'Which factor produces a larger absolute magnitude (either positive or negative) for the equilibrium potential of a single ion?',
    options: ['Higher membrane permeability to that ion', 'Greater ionic radius', 'Larger concentration gradient across the membrane', 'Higher density of leak channels', 'Lower temperature at constant ratio'],
    answer: 2,
    explain: 'By the Nernst equation (E_x = (61/z)·log₁₀([X]out/[X]in)), the equilibrium potential depends directly on the transmembrane concentration ratio and valence, not permeability.'
  },
  {
    id: 'f12-q29', topicId: 'L1', pastPaper: true, source: '2024–25 Midterm',
    stem: 'If resting membrane permeability of a typical neuron to K⁺ increases, which effect is MOST likely observed?',
    options: ['Resting membrane potential becomes more negative', 'Intracellular [K⁺] drops acutely by half', 'Action potential peak amplitude decreases sharply', 'The neuron becomes more excitable', 'Extracellular [K⁺] doubles immediately'],
    answer: 0,
    explain: 'Increasing P_K pulls RMP even closer to E_K (≈ −90 mV), hyperpolarizing the resting membrane potential and making it less excitable.'
  },
  {
    id: 'f12-q30', topicId: 'L1', pastPaper: true, source: '2024–25 Midterm',
    stem: 'The concentration gradient of which ion drives the MAJORITY of secondary active transport across mammalian plasma membranes?',
    options: ['H⁺', 'Na⁺', 'K⁺', 'Cl⁻', 'Ca²⁺'],
    answer: 1,
    explain: 'The Na⁺/K⁺-ATPase maintains a steep inward Na⁺ gradient that powers Na⁺-coupled symporters (e.g., SGLT) and antiporters (e.g., NCX, NHE).'
  },
  {
    id: 'f12-q31', topicId: 'L1', pastPaper: true, source: '2024–25 Midterm',
    stem: 'Which region of a myelinated neuron integrates summed EPSPs and IPSPs to decide whether to fire an action potential?',
    options: ['Dendritic spine', 'Soma', 'Axon hillock', 'Myelin internode', 'Axon terminal'],
    answer: 2,
    explain: 'The axon hillock (initial segment) has a high density of voltage-gated Na⁺ channels and acts as the neuronal trigger zone for AP initiation.'
  },
  {
    id: 'f12-q32', topicId: 'L1', pastPaper: true, source: '2024–25 Midterm',
    stem: 'Which postsynaptic permeability change generates an inhibitory postsynaptic potential (IPSP)?',
    options: ['Decreased permeability to K⁺', 'Decreased Na⁺/K⁺-ATPase activity', 'Increased permeability to Cl⁻', 'Increased permeability to Ca²⁺', 'Increased permeability to Na⁺'],
    answer: 2,
    explain: 'Opening Cl⁻ channels (e.g., GABA_A or glycine receptors) allows Cl⁻ influx, hyperpolarizing or clamping the membrane away from threshold.'
  },
  {
    id: 'f12-q33', topicId: 'L1', pastPaper: true, source: '2024–25 Midterm',
    stem: 'What occurs in a typical neuron when voltage-gated Na⁺ channels are PARTIALLY blocked by a drug?',
    options: ['Repolarization is markedly prolonged', 'Action potential amplitude becomes smaller', 'Rate of repolarization increases sharply', 'Time to reach peak shortens', 'Threshold potential becomes more negative'],
    answer: 1,
    explain: 'Partial Na⁺ channel blockade reduces inward Na⁺ current during Phase 0, slowing depolarization and reducing the action potential peak amplitude.'
  },
  {
    id: 'f12-q34', topicId: 'L1', pastPaper: true, source: '2024–25 Midterm',
    stem: 'In a myelinated axon, which site has the HIGHEST density of voltage-gated Na⁺ channels?',
    options: ['Dendrites', 'Nodes of Ranvier', 'Axon terminal', 'Soma', 'Schwann cell cytoplasm'],
    answer: 1,
    explain: 'Voltage-gated Na⁺ channels cluster densely at Nodes of Ranvier to regenerate the action potential during rapid saltatory conduction.'
  },
  {
    id: 'f12-q35', topicId: 'L2', pastPaper: true, source: '2024–25 Midterm',
    stem: 'In a homeostatic reflex arc, the sympathetic and parasympathetic divisions of the autonomic nervous system represent the:',
    options: ['Sensors / receptors', 'Afferent pathway', 'Integrating / control center', 'Efferent pathway', 'Target effectors'],
    answer: 3,
    explain: 'Autonomic motor fibers transmit commands from the CNS integrating center out to smooth muscle, cardiac muscle, and glands (efferent pathway).'
  },
  {
    id: 'f12-q36', topicId: 'L2', pastPaper: true, source: '2024–25 Midterm',
    stem: 'Which of the following is an example of a SOMATIC (rather than visceral) sensation?',
    options: ['Arterial blood pressure', 'Bladder fullness', 'Muscle length and tension', 'Hunger', 'Taste and smell'],
    answer: 2,
    explain: 'Proprioception (muscle length via spindles, tension via Golgi tendon organs) is a somatic sensation, whereas BP, bladder stretch, and hunger are visceral.'
  },
  {
    id: 'f12-q37', topicId: 'L2', pastPaper: true, source: '2024–25 Midterm',
    stem: 'Where are the cell bodies of preganglionic visceral (autonomic) motor neurons located in the spinal cord?',
    options: ['Lateral horn gray matter', 'Lateral funiculus white matter', 'Dorsal horn gray matter', 'Ventral horn gray matter', 'Dorsal root ganglion'],
    answer: 0,
    explain: 'Preganglionic sympathetic (T1–L2) and sacral parasympathetic (S2–S4) cell bodies reside in the lateral horn (intermediolateral gray column).'
  },
  {
    id: 'f12-q38', topicId: 'L2', pastPaper: true, source: '2024–25 Midterm',
    stem: 'Which statement accurately describes the structure and direction of PNS neurons?',
    options: ['Somatosensory neurons are bipolar neurons carrying signals to the CNS', 'Somatosensory neurons are multipolar neurons carrying signals to effectors', 'Somatosensory neurons are pseudounipolar neurons conveying sensory input to the CNS', 'Motor neurons are multipolar neurons conveying input from receptors to CNS', 'Motor neurons are unipolar neurons carrying signals to effectors'],
    answer: 2,
    explain: 'Most PNS somatosensory neurons are pseudounipolar (cell body in dorsal root ganglion) transmitting afferent input to the CNS; motor neurons are multipolar efferents.'
  },
  {
    id: 'f12-q39', topicId: 'L3', pastPaper: true, source: '2024–25 Midterm',
    stem: 'Which hypothalamic region serves as the primary thermoregulatory control center?',
    options: ['Thalamic nuclei', 'Prefrontal cortex', 'Preoptic area of anterior hypothalamus', 'Primary somatosensory cortex', 'Basal ganglia'],
    answer: 2,
    explain: 'The preoptic area of the anterior hypothalamus integrates core and peripheral temperature inputs to coordinate heat-loss and heat-gain responses.'
  },
  {
    id: 'f12-q40', topicId: 'L3', pastPaper: true, source: '2024–25 Midterm',
    stem: 'How does an endogenous pyrogen (e.g., IL-1, IL-6) trigger fever?',
    options: ['Directly lysing invading bacteria', 'Raising the hypothalamic thermoregulatory set-point via PGE₂', 'Causing cutaneous vasodilation to dissipate heat', 'Suppressing basal metabolic rate', 'Blocking skeletal muscle shivering'],
    answer: 1,
    explain: 'Endogenous pyrogens induce PGE₂ synthesis in the preoptic hypothalamus, raising the set-point so the body actively generates and conserves heat.'
  },
  {
    id: 'f12-q41', topicId: 'L3', pastPaper: true, source: '2024–25 Midterm',
    stem: 'Which of the following is a BEHAVIORAL adaptation for thermoregulation?',
    options: ['Cutaneous vasodilation', 'Cutaneous vasoconstriction', 'Eccrine sweating', 'Seeking shade', 'Involuntary shivering'],
    answer: 3,
    explain: 'Seeking shade, removing clothing, or turning on a fan are voluntary behavioral responses; vasodilation, sweating, and shivering are autonomic/involuntary.'
  },
  {
    id: 'f12-q42', topicId: 'L4', pastPaper: true, source: '2024–25 Midterm',
    stem: 'Which local metabolic change acts as a vasodilator of systemic arterioles?',
    options: ['Increased local ATP', 'Increased local O₂', 'Increased local K⁺', 'Decreased local H⁺ (alkalosis)', 'Decreased local CO₂'],
    answer: 2,
    explain: 'Active hyperemia causes arteriolar vasodilation via ↑CO₂, ↑H⁺ (↓pH), ↑K⁺, ↑adenosine, and ↓O₂.'
  },
  {
    id: 'f12-q43', topicId: 'L4', pastPaper: true, source: '2024–25 Midterm',
    stem: 'Compared with laminar flow, what is the key hemodynamic consequence of turbulent blood flow?',
    options: ['Flow increases at the same perfusion pressure', 'Resistance to blood flow decreases', 'More energy/pressure gradient is required to drive the same flow', 'Velocity profile becomes strictly parabolic', 'Blood viscosity decreases dramatically'],
    answer: 2,
    explain: 'Turbulent flow creates chaotic eddies that dissipate energy as heat and sound (murmurs/bruits), requiring a higher ΔP to maintain the same flow rate.'
  },
  {
    id: 'f12-q44', topicId: 'L4', pastPaper: true, source: '2024–25 Midterm',
    stem: 'What is the main driving force for blood flow across the entire systemic circulation?',
    options: ['Mean arterial pressure (MAP)', 'Left atrial pressure', 'Right ventricular pressure', 'Pulmonary arterial pressure', 'Central venous pressure'],
    answer: 0,
    explain: 'Systemic flow follows Q = (MAP − CVP) / TPR. Because CVP is near 0 mmHg, MAP is the primary driving pressure.'
  },
  {
    id: 'f12-q45', topicId: 'L5', pastPaper: true, source: '2024–25 Final',
    stem: 'Which component of the cardiac electrical conduction system conducts action potentials at the HIGHEST velocity?',
    options: ['SA node', 'AV node', 'Bundle of His', 'Left bundle branch', 'Purkinje fibers'],
    answer: 4,
    explain: 'Purkinje fibers have large diameters and abundant gap junctions (~2–4 m/s), ensuring rapid, synchronized ventricular contraction from apex to base.'
  },
  {
    id: 'f12-q46', topicId: 'L5', pastPaper: true, source: '2024–25 Final',
    stem: 'Which ion channel is primarily responsible for the RAPID depolarization (Phase 0) of an SA nodal pacemaker action potential?',
    options: ['Funny (If) Na⁺ channels', 'L-type Ca²⁺ channels', 'T-type Ca²⁺ channels', 'Fast voltage-gated Na⁺ channels', 'Delayed rectifier K⁺ channels'],
    answer: 1,
    explain: 'In SA/AV nodal cells, funny channels (If) and T-type Ca²⁺ channels drive slow Phase 4 prepotential drift, while L-type Ca²⁺ channels produce the Phase 0 upstroke.'
  },
  {
    id: 'f12-q47', topicId: 'L6', pastPaper: true, source: '2024–25 Final',
    stem: 'Which ion is predominantly located in the EXTRACELLULAR fluid (ECF) compartment?',
    options: ['K⁺', 'Mg²⁺', 'PO₄³⁻', 'Cl⁻', 'Intracellular proteins'],
    answer: 3,
    explain: 'ECF is rich in Na⁺, Cl⁻, and HCO₃⁻; ICF is rich in K⁺, Mg²⁺, PO₄³⁻, and negatively charged proteins.'
  },
  {
    id: 'f12-q48', topicId: 'L6', pastPaper: true, source: '2024–25 Final',
    stem: 'Which solution is MOST hypertonic relative to normal human plasma (~290 mOsm/L)?',
    options: ['100 mmol/L MgCl₂', '300 mmol/L NaCl', '400 mOsm/L albumin', '400 mOsm/L urea', '500 mOsm/L glucose'],
    answer: 1,
    explain: '300 mmol/L NaCl dissociates into 600 mOsm/L of non-penetrating ions (Na⁺ and Cl⁻). Urea crosses membranes freely and is an ineffective osmole.'
  },
  {
    id: 'f12-q49', topicId: 'L6', pastPaper: true, source: '2024–25 Final',
    stem: 'What is the approximate total body water (TBW) of a healthy 50 kg adult?',
    options: ['10 L', '15 L', '20 L', '25 L', '30 L'],
    answer: 4,
    explain: 'Total body water is approximately 60% of body weight (0.6 × 50 kg = 30 L): ~20 L ICF and ~10 L ECF.'
  },
  {
    id: 'f12-q50', topicId: 'L6', pastPaper: true, source: '2024–25 Final',
    stem: 'Which of the following causes an INCREASE in ECF volume with NO change in ECF osmolarity?',
    options: ['Drinking a large volume of pure water', 'Eating a high-salt meal without water', 'Infusing isotonic 0.9% NaCl (saline)', 'Replacing sweat loss with pure water', 'Water deprivation'],
    answer: 2,
    explain: 'Isotonic saline expands ECF volume exclusively without altering plasma osmolarity or shifting water into or out of ICF.'
  },
  {
    id: 'f12-q51', topicId: 'L7', pastPaper: true, source: '2024–25 Final',
    stem: 'Dilation of the renal afferent arteriole produces which changes in renal blood flow (RBF), GFR, and glomerular capillary hydrostatic pressure (P_GC)?',
    options: ['RBF ↑, GFR ↑, P_GC ↑', 'RBF ↓, GFR ↓, P_GC ↓', 'RBF ↑, GFR ↓, P_GC ↑', 'RBF ↑, GFR ↑, P_GC ↓', 'RBF unchanged, GFR ↑, P_GC unchanged'],
    answer: 0,
    explain: 'Afferent arteriolar dilation lowers upstream resistance, increasing blood flow into the glomerulus and raising RBF, P_GC, and GFR together.'
  },
  {
    id: 'f12-q52', topicId: 'L7', pastPaper: true, source: '2024–25 Final',
    stem: 'Which physiological action is mediated directly by angiotensin II?',
    options: ['Dilating the efferent arteriole', 'Inhibiting aldosterone release', 'Promoting renal Na⁺ excretion', 'Stimulating ADH release and thirst', 'Decreasing systemic vascular resistance'],
    answer: 3,
    explain: 'Angiotensin II constricts the efferent arteriole, stimulates aldosterone & ADH secretion, triggers thirst, and promotes Na⁺/H₂O reabsorption in the PCT.'
  },
  {
    id: 'f12-q53', topicId: 'L7', pastPaper: true, source: '2024–25 Final',
    stem: 'Which stimulus MOST directly increases the release of atrial natriuretic peptide (ANP)?',
    options: ['Fall in systemic arterial pressure', 'Atrial stretch from increased blood volume', 'Decreased plasma [Na⁺]', 'Renal ischemia', 'Sympathetic vasoconstriction'],
    answer: 1,
    explain: 'Elevated blood volume/venous return stretches atrial myocytes, releasing ANP to promote natriuresis, diuresis, and vasodilation.'
  },
  {
    id: 'f12-q54', topicId: 'L8', pastPaper: true, source: '2024–25 Final',
    stem: 'A 10-year-old boy with severe diarrhea has ABG: pH 7.32, PaCO₂ 22 mmHg, [HCO₃⁻] 11 mEq/L. What is the diagnosis?',
    options: ['Metabolic alkalosis with respiratory compensation', 'Metabolic acidosis with respiratory compensation', 'Acute respiratory acidosis', 'Respiratory acidosis with metabolic compensation', 'Respiratory alkalosis with metabolic compensation'],
    answer: 1,
    explain: 'Diarrhea causes GI HCO₃⁻ loss → acidemia (pH < 7.35) + low HCO₃⁻ (11 mEq/L) = primary metabolic acidosis. Hyperventilation lowers PaCO₂ to 22 mmHg (compensation).'
  },
  {
    id: 'f12-q55', topicId: 'L8', pastPaper: true, source: '2024–25 Final',
    stem: 'What does a HIGH pKa value indicate about an acid?',
    options: ['Strong acid with complete dissociation', 'High proton-donating strength', 'Weak acid with low dissociation tendency', 'Always functions as a physiological buffer at pH 7.4', 'Higher solubility in water'],
    answer: 2,
    explain: 'pKa = −log₁₀(Ka). A high pKa corresponds to a small Ka, meaning the acid dissociates weakly and holds onto its proton tightly.'
  },
  {
    id: 'f12-q56', topicId: 'L9', pastPaper: true, source: '2024–25 Final',
    stem: 'Which of the following conditions INCREASES static lung compliance?',
    options: ['Pulmonary fibrosis', 'Emphysema', 'Neonatal respiratory distress syndrome (surfactant deficiency)', 'Cystic fibrosis with severe scarring', 'Restrictive chest wall deformity'],
    answer: 1,
    explain: 'Emphysema destroys elastin fibers, reducing elastic recoil and increasing lung compliance (easier to inflate, harder to passively deflate).'
  },
  {
    id: 'f12-q57', topicId: 'L9', pastPaper: true, source: '2024–25 Final',
    stem: 'Which pressure values (P_alv | P_ip | P_tp in cmH₂O) best represent the END of a normal quiet inspiration (zero airflow)?',
    options: ['+1 | −5 | +6', '0 | −7 | +7', '−1 | −6 | +5', '0 | −4 | +4', '+2 | −2 | +4'],
    answer: 1,
    explain: 'At end-inspiration airflow stops so P_alv = 0 cmH₂O. Because the lung is expanded above FRC, P_ip is more negative (−7 cmH₂O), giving P_tp = P_alv − P_ip = +7 cmH₂O.'
  },
  {
    id: 'f12-q58', topicId: 'L9', pastPaper: true, source: '2024–25 Final',
    stem: 'In a healthy adult, the FEV₁/FVC ratio is typically:',
    options: ['> 60%', '> 70%', '> 80%', '> 90%', '100%'],
    answer: 2,
    explain: 'Normal healthy adults exhale > 80% of their forced vital capacity in the first second (FEV₁/FVC ≥ 0.80); obstructive lung disease lowers it (< 0.70).'
  },
  {
    id: 'f12-q59', topicId: 'L10', pastPaper: true, source: '2024–25 Final',
    stem: 'In a healthy person, arterial PO₂ has relatively little stimulatory effect on minute ventilation until it falls BELOW approximately:',
    options: ['95 mmHg', '80 mmHg', '70 mmHg', '60 mmHg', '40 mmHg'],
    answer: 3,
    explain: 'Peripheral chemoreceptors (carotid/aortic bodies) mount a steep hypoxic ventilatory drive only once arterial PO₂ drops below ~60 mmHg (steep part of Hb curve).'
  },
  {
    id: 'f12-q60', topicId: 'L10', pastPaper: true, source: '2024–25 Final',
    stem: 'During voluntary breath-holding underwater, the overwhelming urge to breathe is driven primarily by:',
    options: ['Auto-firing of diaphragmatic pacemaker cells', 'Rapid depletion of tissue O₂ alone', 'Elevated arterial PCO₂ and plasma [H⁺] detected by central chemoreceptors', 'Falling plasma [HCO₃⁻]', 'Rising blood pH'],
    answer: 2,
    explain: 'Central chemoreceptors in the medulla are exquisitely sensitive to CSF [H⁺] driven by rising CO₂, creating the primary drive to breathe.'
  },
  {
    id: 'f12-q61', topicId: 'L11', pastPaper: true, source: '2024–25 Final',
    stem: 'Inside enterocytes, re-esterified long-chain fatty acids and monoglycerides are packaged into chylomicrons and released primarily into the:',
    options: ['Portal blood capillary', 'Intestinal lacteal (lymphatic vessel)', 'Apical brush border lumen', 'Gastric mucosa', 'Hepatic artery'],
    answer: 1,
    explain: 'Chylomicrons are too large to cross blood capillary basement membranes, so they enter the central lacteal of the villus and travel via lymphatics to the thoracic duct.'
  },
  {
    id: 'f12-q62', topicId: 'L11', pastPaper: true, source: '2024–25 Final',
    stem: 'Which secretory cell of the gastrointestinal system produces bile salts?',
    options: ['Enterocyte', 'Hepatocyte', 'Gastric parietal cell', 'Gallbladder epithelium', 'Pancreatic ductal cell'],
    answer: 1,
    explain: 'Hepatocytes synthesize bile salts from cholesterol and secrete bile; the gallbladder only stores and concentrates it.'
  },
  {
    id: 'f12-q63', topicId: 'L11', pastPaper: true, source: '2024–25 Final',
    stem: 'In secretory diarrhea (e.g., cholera), how does elevated intracellular cAMP inside intestinal crypt cells cause watery diarrhea?',
    options: ['Increases goblet cell mucin alone', 'Inhibits CFTR channels in crypt cells', 'Increases Cl⁻ secretion via CFTR channels, pulling Na⁺ and water into the lumen', 'Enhances Na⁺/glucose cotransport', 'Blocks paracellular water movement'],
    answer: 2,
    explain: 'cAMP activates PKA, opening apical CFTR Cl⁻ channels in crypt cells; Cl⁻ exits into the lumen, drawing Na⁺ and water osmotically.'
  },
  {
    id: 'f12-q64', topicId: 'L12', pastPaper: true, source: '2024–25 Final',
    stem: 'Which hypothalamic releasing hormone stimulates secretion of TWO anterior pituitary hormones?',
    options: ['CRH (corticotropin-releasing hormone)', 'Dopamine', 'GHRH (growth hormone-releasing hormone)', 'GnRH (gonadotropin-releasing hormone)', 'Somatostatin'],
    answer: 3,
    explain: 'Pulsatile GnRH stimulates gonadotrophs in the anterior pituitary to release both LH and FSH.'
  },
  {
    id: 'f12-q65', topicId: 'L12', pastPaper: true, source: '2024–25 Final',
    stem: 'At which developmental time point do oogonia initiate their first meiotic division to become primary oocytes?',
    options: ['Start of each follicular phase', 'Onset of puberty', 'During fetal ovarian development', 'At ovulation', 'At fertilization'],
    answer: 2,
    explain: 'All oogonia enter meiosis I during fetal life and arrest at prophase I as primary oocytes until ovulation.'
  }
];
