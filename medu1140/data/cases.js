// MEDU1140 Bioethics I — Interactive Case Dilemmas & Moral Theory Comparator
export const CASES = [
  {
    id: 'case-dementia',
    moduleId: 'M2',
    title: 'Advanced Dementia: Tube Feeding vs. Comfort Feeding',
    prompt: 'An 86-year-old patient with advanced dementia has lost swallowing safety and lacks decision-making capacity. Her family insists on inserting an NG tube "so she doesn’t starve."',
    quadrants: {
      medical: 'Evidence shows NG/PEG feeding in advanced dementia does NOT prevent aspiration pneumonia or prolong survival, and increases agitation/restraint.',
      preferences: 'Patient lacks current capacity; explore any prior expressed wishes or values about life-prolonging interventions.',
      qol: 'Tube feeding impairs comfort and dignity; hand-feeding preserves taste, warmth, and social contact.',
      context: 'Chinese cultural emphasis on filial piety (Xiao) equates feeding with love; empathetic family meetings are essential.'
    },
    principles: [
      { name: 'Beneficence', stance: 'Supports comfort & family care' },
      { name: 'Non-maleficence', stance: 'Strongly favours avoiding burdensome NG tube' },
      { name: 'Autonomy', stance: 'Use substituted judgment (prior wishes)' },
      { name: 'Justice', stance: 'Avoid futile invasive interventions' }
    ],
    walkthrough: 'Explain gently that **Comfort Feeding Only (CFO)** is NOT "starving" the patient — it provides careful, dignified hand-feeding focused on comfort without the harms of tubes and restraints.'
  },
  {
    id: 'case-jw',
    moduleId: 'M3',
    title: 'Jehovah’s Witness Refusing Blood Transfusion',
    prompt: 'A 38-year-old competent Jehovah’s Witness requires urgent surgery and explicitly refuses all blood transfusions due to religious belief, understanding the risk of death.',
    quadrants: {
      medical: 'Surgery carries significant bleeding risk; bloodless surgical strategies (cell salvage if acceptable, hemostatic agents, erythropoietin) must be prepared.',
      preferences: 'Patient clearly, voluntarily, and repeatedly refuses blood products with documented capacity.',
      qol: 'To the patient, violating deeply held faith is viewed as a grave spiritual harm worse than death.',
      context: 'Common law protects competent adults’ right to refuse treatment; verify absence of undue family coercion.'
    },
    principles: [
      { name: 'Autonomy', stance: 'Decisive for competent adult refusal' },
      { name: 'Beneficence', stance: 'Respect patient’s own definition of benefit' },
      { name: 'Non-maleficence', stance: 'Use safest bloodless techniques available' },
      { name: 'Justice', stance: 'Provide equal standard of non-blood care' }
    ],
    walkthrough: 'Confirm capacity, explore acceptable blood-fraction alternatives privately, document the signed refusal, and provide the **best possible bloodless care** without abandoning the patient.'
  },
  {
    id: 'case-ventilator',
    moduleId: 'M4',
    title: 'Scarce Ventilator Allocation in a Pandemic',
    prompt: 'Only 1 ICU ventilator remains for 3 critically ill patients: a 28-year-old frontline nurse (good prognosis), a 74-year-old retired teacher (moderate prognosis), and a 40-year-old with terminal metastatic cancer (poor prognosis).',
    quadrants: {
      medical: 'Short-term survival probability is highest for the nurse, moderate for the teacher, and very low for the cancer patient.',
      preferences: 'All three desire maximal life-saving therapy.',
      qol: 'Long-term life-years saved differ markedly between patients.',
      context: 'Triage must follow a pre-published, transparent, non-discriminatory institutional policy — never arbitrary personal judgment.'
    },
    principles: [
      { name: 'Utilitarianism', stance: 'Favours highest survival / life-years saved' },
      { name: 'Prioritarianism', stance: 'Considers worst-off / youngest first' },
      { name: 'Reciprocity', stance: 'Recognises frontline nurse’s service & risk' },
      { name: 'Non-discrimination', stance: 'Prohibits social-worth bias' }
    ],
    walkthrough: 'Ethical triage uses **multi-principle transparent criteria** (prognosis, life-years, and fair tie-breakers) and ensures **palliative comfort care** for patients who do not receive a ventilator.'
  },
  {
    id: 'case-brca',
    moduleId: 'M7',
    title: 'BRCA1 Genetic Mutation & Family Disclosure',
    prompt: 'A patient tests positive for a hereditary BRCA1 mutation and asks whether to disclose the result to her 25-year-old sister and her 16-year-old daughter — or keep it completely secret.',
    quadrants: {
      medical: 'BRCA1 raises breast/ovarian cancer risk; actionable surveillance/prevention begins in adulthood, not adolescence.',
      preferences: 'Index patient holds right to confidentiality, balanced against relatives’ right to know (and right NOT to know).',
      qol: 'Early adult knowledge enables life-saving screening; premature adolescent testing can cause anxiety without medical benefit.',
      context: 'Encourage supported family communication first; breaching confidentiality is strictly a last resort.'
    },
    principles: [
      { name: 'Autonomy (Patient)', stance: 'Protects privacy of genetic test result' },
      { name: 'Autonomy (Minor)', stance: 'Defer 16yo’s testing to preserve future choice' },
      { name: 'Beneficence', stance: 'Adult relatives benefit from screening' },
      { name: 'Non-maleficence', stance: 'Avoid needless psychological harm' }
    ],
    walkthrough: 'Offer genetic counselling to help the patient voluntarily inform her **25-year-old sister** (actionable adult risk), while generally deferring testing for the **16-year-old** until adulthood.'
  },
  {
    id: 'case-trolley',
    moduleId: 'M6',
    title: 'Transplant Dilemma: 1 Healthy Person vs. 5 Dying Patients',
    prompt: 'Five patients need five different organs to survive today. A healthy patient is sleeping in the next room for a routine checkup. Would moral theory permit harvesting his organs?',
    quadrants: {
      medical: 'Medically possible to save 5 lives by sacrificing 1 healthy life.',
      preferences: 'The healthy patient has NOT consented to organ donation.',
      qol: 'Five lives gained vs. one innocent life deliberately ended.',
      context: 'Violating patient trust would collapse public willingness to visit hospitals (rule-utilitarian disaster).'
    },
    principles: [
      { name: 'Act Utilitarianism', stance: 'Seemingly 5 > 1 (naive calculation)' },
      { name: 'Rule Utilitarianism', stance: 'Forbids — destroys trust in medicine' },
      { name: 'Deontology (Kant)', stance: 'Strictly forbids using person as mere means' },
      { name: 'Care Ethics', stance: 'Violates fiduciary duty of care' }
    ],
    walkthrough: 'Shows why **Deontology** (inviolable dignity/rights) and **Rule Utilitarianism** (preserving societal trust in healthcare) both categorically condemn sacrificing the innocent patient.'
  },
  {
    id: 'case-bias',
    moduleId: 'M5',
    title: 'Implicit Bias & Dismissing Symptoms',
    prompt: 'A patient with severe obesity repeatedly reports worsening knee pain and shortness of breath. The doctor attributes all symptoms to weight without ordering basic cardiopulmonary evaluation.',
    quadrants: {
      medical: 'Diagnostic anchoring risks missing serious pathology (e.g. heart failure, PE, OA requiring workup).',
      preferences: 'Patient feels judged, unheard, and reluctant to return for care.',
      qol: 'Delayed diagnosis worsens morbidity and damages therapeutic trust.',
      context: 'Implicit anti-fat bias is documented in ~75% of surveyed medical students; structural humility counters it.'
    },
    principles: [
      { name: 'Justice', stance: 'Equal diagnostic rigour regardless of body size' },
      { name: 'Non-maleficence', stance: 'Prevents missed diagnosis from anchoring bias' },
      { name: 'Beneficence', stance: 'Addresses actual underlying medical need' },
      { name: 'Respect for Persons', stance: 'Validate symptoms without stigma' }
    ],
    walkthrough: 'Pause and ask: *"Would I order this workup if this patient had a normal BMI?"* Use neutral, respectful language and complete an unbiased differential diagnosis.'
  },
  {
    id: 'case-overview',
    moduleId: 'M1',
    title: 'Applying the Four Principles to a Bedside Conflict',
    prompt: 'A patient requests an unapproved herbal supplement alongside prescribed chemotherapy. You must balance respect for their choice with potential drug toxicity and fairness to other clinic patients.',
    quadrants: {
      medical: 'Check known herb–drug interactions (e.g. liver metabolism or bleeding risk) before advising.',
      preferences: 'Explore why the patient values the supplement (hope, control, cultural belief).',
      qol: 'Consider symptom relief vs. treatment delay or severe toxicity.',
      context: 'Coordinate openly with oncology and registered Chinese medicine practitioners where appropriate.'
    },
    principles: [
      { name: 'Autonomy', stance: 'Explore beliefs & support informed choice' },
      { name: 'Non-maleficence', stance: 'Screen for dangerous drug interactions' },
      { name: 'Beneficence', stance: 'Preserve effective cancer therapy' },
      { name: 'Justice', stance: 'Provide transparent evidence-based guidance' }
    ],
    walkthrough: 'Use **Jonsen’s Four Quadrants** to map facts, then weigh the **Four Principles** transparently instead of dismissing the patient’s request outright.'
  }
];

export const THEORIES = [
  { id: 'principlism', name: 'Principlism (4 Principles)', lens: 'Mid-level Prima Facie Norms', rule: 'Balance Autonomy, Beneficence, Non-maleficence & Justice in context.', limit: 'Does not specify an automatic ranking when principles clash.' },
  { id: 'utilitarian', name: 'Utilitarianism (Consequentialism)', lens: 'Outcomes & Net Well-being', rule: 'Choose the action producing the greatest good for the greatest number.', limit: 'May overlook minority/individual rights if applied simplistically.' },
  { id: 'deontology', name: 'Deontology (Kantian Duty)', lens: 'Universal Duties & Dignity', rule: 'Never treat a person merely as a means to an end; respect autonomy.', limit: 'Can feel rigid when strict duties conflict in emergencies.' },
  { id: 'care', name: 'Care Ethics', lens: 'Relationships & Vulnerability', rule: 'Prioritise empathy, attentiveness, and responsibility in concrete relationships.', limit: 'Harder to apply to large-scale anonymous resource allocation.' },
  { id: 'narrative', name: 'Narrative Ethics', lens: 'Patient’s Lived Story', rule: 'Ground decisions in the patient’s identity, values, and personal story.', limit: 'Requires time and reflective listening; complements formal rules.' }
];
