// MEDU1140 Bioethics I — 7 Modules (No Term Exam · Case & Seminar Focus)
export const MODULES = [
  {
    id: 'M1',
    num: '01',
    shortTitle: 'Overview & Principles',
    title: 'Overview of Bioethics & Ethical Principles',
    summary: 'Foundations of biomedical ethics, professional vs bioethics, Beauchamp & Childress Four Principles & Jonsen’s Four-Quadrant Approach.',
    flow: ['Professional vs Bioethics', 'Four Principles', 'Four-Quadrant Method', 'Argument Evaluation'],
    figures: [{ src: './assets/figures/m01_frameworks.jpg', caption: 'Clinical Ethics Analysis: Jonsen’s Four-Quadrant Approach & Four Principles' }],
    caseId: 'case-overview',
    sections: [
      {
        title: 'Professional Ethics vs. Bioethics',
        cite: 'Module 1 · LEC',
        bullets: [
          '{{Professional Ethics}}: prescriptive and normative — grounded in codes defining professional values, conduct, and standards.',
          '{{Bioethics}}: analytical inquiry examining moral conflicts in clinical practice, biomedical research, and health policy.',
          'Goal: identify competing interests, articulate principles in tension, and build **clear, justified arguments**.'
        ]
      },
      {
        title: 'Four Principles (Beauchamp & Childress)',
        cite: 'Module 1 · Reading 2',
        bullets: [
          'Four **prima facie** (equally basic, non-absolute) principles balanced in context:',
          '{{Respect for Autonomy}}: respect the decision-making capacities of autonomous persons.',
          '{{Beneficence}}: obligation to provide benefits and act in the patient’s best interests.',
          '{{Non-maleficence}}: obligation to avoid causing net harm (*primum non nocere*).',
          '{{Justice}}: fair distribution of benefits, risks, and scarce healthcare resources.'
        ]
      },
      {
        title: 'Jonsen’s Four-Quadrant Approach',
        cite: 'Module 1 · Reading 1',
        bullets: [
          'Practical bedside framework organizing clinical facts before moral judgment:',
          '1. {{Medical Indications}} (Beneficence & Non-maleficence)',
          '2. {{Patient Preferences}} (Respect for Autonomy)',
          '3. {{Quality of Life}} (Beneficence, Non-maleficence, Autonomy)',
          '4. {{Contextual Features}} (Justice, law, family, culture, cost)'
        ]
      },
      {
        title: 'Key Historical Milestones in Bioethics',
        cite: 'Module 1 · LEC',
        bullets: [
          '**Nuremberg Code (1947)**: established **voluntary informed consent** as essential for human experimentation after WWII atrocities.',
          '**Declaration of Helsinki (1964, WMA)**: ethical principles for medical research involving human subjects.',
          '**Belmont Report (1979)**: articulated three research ethics pillars — **Respect for Persons, Beneficence, and Justice** (following the Tuskegee Syphilis Study).'
        ]
      }
    ],
    tables: [
      {
        title: 'Beauchamp & Childress Four Principles',
        headers: ['Principle', 'Core Obligation', 'Key Tension Example'],
        rows: [
          ['Autonomy', 'Respect informed self-determination', 'Jehovah’s Witness refusing life-saving transfusion'],
          ['Beneficence', 'Act positively in patient’s best interest', 'Paternalism overriding risky patient preference'],
          ['Non-maleficence', 'Avoid harm / unfavourable risk–benefit', 'Tube feeding burdens in advanced dementia'],
          ['Justice', 'Fairness & equitable allocation', 'Triaging scarce ventilators during pandemic']
        ]
      }
    ],
    takeaway: 'No single principle automatically trumps the others — each is **prima facie** binding until weighed against competing duties in a specific clinical case.'
  },
  {
    id: 'M2',
    num: '02',
    shortTitle: 'Beneficence & Harm',
    title: 'Beneficence & Non-maleficence: Best Interest vs. Harm',
    summary: 'Hippocratic tradition, risk–benefit ratio, enteral tube feeding vs comfort feeding only in advanced dementia & cultural considerations.',
    flow: ['Doing Good vs No Harm', 'Risk–Benefit Ratio', 'Advanced Dementia Feeding', 'Cultural Nuance'],
    caseId: 'case-dementia',
    sections: [
      {
        title: 'Beneficence vs. Non-maleficence in Clinical Care',
        cite: 'Module 2 · LEC',
        bullets: [
          '{{Beneficence}}: positive duty to help patients, relieve suffering, and promote best interests.',
          '{{Non-maleficence}}: negative duty to avoid unnecessary harm and ensure a **favourable risk–benefit ratio**.',
          'Unlike strict paternalism, modern best-interest decisions must incorporate the patient’s **known values and prior wishes**.'
        ]
      },
      {
        title: 'Case Focus: Tube Feeding vs. Comfort Feeding Only',
        cite: 'Module 2 · HA Guideline',
        bullets: [
          'In **advanced dementia**, enteral/NG tube feeding does **NOT** reliably prolong survival, prevent aspiration pneumonia, or improve comfort.',
          'Harms of tube feeding: physical restraint, agitation, discomfort, aspiration risk, loss of social enjoyment of tasting food.',
          '{{Comfort Feeding Only (CFO)}}: careful hand-feeding focused on patient comfort and human connection, stopping if signs of distress occur.',
          '**HA Guideline on Life-Sustaining Treatment**: carefully weigh **clinical benefit vs. burden** and involve family in shared decision-making while clarifying that withholding futile care is ethically permissible.',
          'Hong Kong cultural context: families often equate food with **filial piety (Xiao)** and love — requiring empathetic communication, not blunt refusal.'
        ]
      }
    ],
    takeaway: 'When a treatment carries clear burden without proven benefit, withholding it (e.g. choosing **Comfort Feeding Only**) upholds **non-maleficence** rather than abandoning care.'
  },
  {
    id: 'M3',
    num: '03',
    shortTitle: 'Autonomy & Consent',
    title: 'Respect for Autonomy: Choice, Capacity & Refusal',
    summary: 'Conditions of autonomous decision-making, informed consent, Jehovah’s Witnesses refusing blood, organ donation & public health limits.',
    flow: ['Conditions of Autonomy', 'Informed Consent', 'Treatment Refusal', 'Public Health Limits'],
    caseId: 'case-jw',
    sections: [
      {
        title: 'Three Conditions of Autonomous Action',
        cite: 'Module 3 · LEC',
        bullets: [
          'Respect for autonomy means respecting **competent, informed choices** — NOT blindly obeying every impulse.',
          'Three conditions: {{Intentionality}}, {{Understanding}} (disclosure + comprehension), and {{Non-control / Voluntariness}} (free from coercion).'
        ]
      },
      {
        title: 'Refusal of Blood Transfusion (Jehovah’s Witnesses)',
        cite: 'Module 3 · TUT',
        bullets: [
          'A **competent adult** has the legal and ethical right to refuse life-saving treatment (including blood transfusion), even if death results.',
          'Clinical duty: verify capacity, explore acceptable alternatives (e.g. bloodless surgery, erythropoietin, cell salvage), and document clearly.',
          '**Capacity assessment elements**: Understand relevant info, Appreciate consequences to oneself, Reason through options, and Communicate a consistent choice.',
          '**Broader applications**: **Organ donation** (valid explicit/informed consent vs. opt-out debates) and **public health limits** (autonomy may be constrained during serious **harm to others**, e.g. infectious isolation/quarantine).'
        ]
      }
    ],
    takeaway: 'Autonomy protects a **competent adult’s informed refusal**, not a right to demand futile treatment — and it is bounded by harm to third parties.'
  },
  {
    id: 'M4',
    num: '04',
    shortTitle: 'Justice & Allocation',
    title: 'Justice: Resource Allocation in Healthcare',
    summary: 'Distributive fairness under scarcity, Persad et al. (2009) allocation principles, ventilator triage & moral limits of each criterion.',
    flow: ['Scarcity Reality', 'Persad et al. Criteria', 'Ventilator Triage', 'Evaluating Fairness'],
    figures: [{ src: './assets/figures/m04_allocation.svg', caption: 'Persad et al. (2009) Resource Allocation Framework & Complete Lives System' }],
    caseId: 'case-ventilator',
    sections: [
      {
        title: 'Four Categories of Allocation Principles (Persad et al., 2009)',
        cite: 'Module 4 · Reading 1',
        bullets: [
          '{{Treating people equally}}: **lottery** (random chance), **first-come first-served**.',
          '{{Favouring the worst-off (Prioritarianism)}}: **sickest first**, **youngest first**.',
          '{{Maximising total benefits (Utilitarianism)}}: **saving the most lives**, **saving the most life-years / QALYs**.',
          '{{Promoting social usefulness}}: **instrumental value** (e.g. frontline workers during a pandemic), **reciprocity** (rewarding past contribution).',
          'Note: Persad et al. argue for the **Complete Lives System** (combining youngest-first, prognosis, save the most lives, lottery, and instrumental value).'
        ]
      },
      {
        title: 'Why No Single Criterion Suffices',
        cite: 'Module 4 · TUT',
        bullets: [
          'First-come first-served favours the **wealthy, well-connected, or those living closer** to hospitals.',
          'Sickest-first can waste scarce ventilators on patients unlikely to survive.',
          'Social-worth scoring risks **unfair discrimination** (as seen in the historic Seattle "God Committee").',
          'Fair allocation requires **transparent, multi-principle frameworks** with public accountability.'
        ]
      }
    ],
    tables: [
      {
        title: 'Persad et al. (2009) Allocation Criteria Comparison',
        headers: ['Category', 'Example Rule', 'Key Ethical Critique'],
        rows: [
          ['Equal treatment', 'Lottery / First-come', 'Ignores prognosis & urgency'],
          ['Worst-off first', 'Sickest / Youngest first', 'May save fewer total lives'],
          ['Maximise benefits', 'Most lives / Life-years', 'Can disadvantage elderly or disabled'],
          ['Social usefulness', 'Frontline workers / Reciprocity', 'Risk of subjective "social worth" bias']
        ]
      }
    ],
    takeaway: 'Every allocation rule embeds a value judgment — ethical triage combines **transparent, multi-principle criteria** while rejecting arbitrary social worth.'
  },
  {
    id: 'M5',
    num: '05',
    shortTitle: 'Beliefs & Bias',
    title: 'Health Beliefs & Implicit Bias in Medicine',
    summary: 'Patient vs physician subjectivity, labelling & stigma, implicit anti-fat/racial/gender bias & equitable communication.',
    flow: ['Subjective Perspectives', 'Stigma & Labelling', 'Implicit Bias Evidence', 'Mitigating Bias'],
    caseId: 'case-bias',
    sections: [
      {
        title: 'Subjectivity, Labelling & Stigma',
        cite: 'Module 5 · LEC',
        bullets: [
          'Both patients (cultural health beliefs, fears) and doctors (life/professional experience) bring **subjective frames** into the consultation.',
          'Harmful cascades: {{labelling}} (e.g. race/sexuality), {{stigma}} (e.g. HIV+, obesity, substance use), and {{misperception}} (e.g. reading an inquisitive patient as "distrustful").',
          'Explicit discrimination violates **Justice** and **Non-maleficence**.'
        ]
      },
      {
        title: 'Implicit Bias & Reflective Practice',
        cite: 'Module 5 · LEC',
        bullets: [
          '{{Implicit bias}} operates **unconsciously**, affecting clinical empathy, pain management, and diagnostic anchoring — even among well-intentioned clinicians.',
          'Survey finding cited in lecture: ~75% of first-year medical students exhibited implicit **anti-fat bias**.',
          '**Practical mitigation strategies**: **perspective-taking** (imagining the patient’s lived experience), **individuation** (seeing unique traits instead of group stereotypes), **counter-stereotypic imaging**, structured clinical checklists, and cultural humility.'
        ]
      }
    ],
    takeaway: 'Awareness alone does not eliminate bias — ethical doctors pair **self-reflection** with structured, non-judgmental clinical habits.'
  },
  {
    id: 'M6',
    num: '06',
    shortTitle: 'Moral Theories',
    title: 'Moral Theories in Biomedical Ethics',
    summary: 'Consequentialism (Utilitarianism), Deontology (Kantian duty), Care Ethics & Narrative Ethics — applied via healthcare trolley cases.',
    flow: ['Principles vs Theories', 'Utilitarianism', 'Deontology', 'Care & Narrative Ethics'],
    figures: [{ src: './assets/figures/m06_theories.svg', caption: 'Core Moral Theories Compared & Applied to the Transplant Case' }],
    caseId: 'case-trolley',
    sections: [
      {
        title: 'Why Moral Theories Matter Alongside Principles',
        cite: 'Module 6 · LEC',
        bullets: [
          'The Four Principles act as **mid-level tools**; moral theories explain *why* an action is right or wrong when principles conflict.',
          '{{Consequentialism / Utilitarianism}}: judges actions purely by **outcomes** (**Act Utilitarianism** evaluates each individual act; **Rule Utilitarianism** follows rules that generally maximise well-being).',
          '{{Deontology (Kant)}}: judges actions by **moral duty & rules** — follow the **Universalizability** test and **Humanity formula** (*never treat a person merely as a means to an end*).'
        ]
      },
      {
        title: 'Relational & Contextual Theories',
        cite: 'Module 6 · LEC',
        bullets: [
          '{{Care Ethics}}: centers relationships, vulnerability, empathy, and context over abstract universal rules.',
          '{{Narrative Ethics}}: treats the patient’s **lived story** and personal identity as central to ethical decision-making.',
          'Classic tension (Transplant Surgeon case): Utilitarianism might seem tempted to harvest 1 healthy person to save 5, whereas **Deontology** categorically forbids violating the innocent individual’s dignity and rights.'
        ]
      }
    ],
    tables: [
      {
        title: 'Core Moral Theories Compared',
        headers: ['Theory', 'Focus', 'Key Question'],
        rows: [
          ['Utilitarianism', 'Consequences / Outcomes', 'Which option produces the greatest net good?'],
          ['Deontology', 'Duty / Respect for persons', 'Does this uphold universal moral duty without using people as mere means?'],
          ['Care Ethics', 'Relationships / Vulnerability', 'What responds best to this person’s needs and trust?'],
          ['Narrative Ethics', 'Patient’s life story', 'What aligns with who this patient is and values?']
        ]
      }
    ],
    takeaway: 'Use moral theories as **complementary lenses in a toolbox**: consequentialism weighs outcomes, deontology guards inviolable rights, and care/narrative ethics preserve humanity.'
  },
  {
    id: 'M7',
    num: '07',
    shortTitle: 'Confidentiality',
    title: 'Confidentiality vs. Right to Know',
    summary: 'Genetic privacy (BRCA1/2 mutation disclosure), adult vs minor family members, duty to warn vs patient confidentiality.',
    flow: ['Duty of Confidentiality', 'BRCA Genetic Dilemma', 'Right to Know vs Not Know', 'Threshold for Breach'],
    caseId: 'case-brca',
    sections: [
      {
        title: 'Confidentiality & Its Justifications',
        cite: 'Module 7 · TUT',
        bullets: [
          'Medical {{confidentiality}} fosters **patient trust** so patients disclose sensitive symptoms honestly without fear of stigma.',
          'It is NOT absolute — exceptions may arise when there is a **serious, imminent, preventable risk of harm** to an identifiable third party.'
        ]
      },
      {
        title: 'Genetic Risk Dilemma (BRCA1/2 Mutation)',
        cite: 'Module 7 · TUT',
        bullets: [
          'Inherited **BRCA1/2** mutations carry substantially elevated lifetime **breast and ovarian cancer risk** (high penetrance, autosomal dominant — 50% chance to first-degree relatives).',
          'Creates tension between the index patient’s privacy and blood relatives’ **right to know** (and **right NOT to know**).',
          'For **adult relatives (e.g. 25-year-old)**: actionable screening/prevention exists — encourage **voluntary, supported family disclosure** first before even considering any breach.',
          'For **minors (e.g. 16-year-old)**: predictive testing/disclosure is usually deferred until adulthood unless immediate childhood medical intervention changes management — protecting the child’s **open future / future autonomy**.'
        ]
      }
    ],
    takeaway: 'Encourage voluntary, supported disclosure first; breaching confidentiality is strictly a **last resort** when serious, actionable harm cannot otherwise be prevented.'
  }
];

export const MODULES_BY_ID = Object.fromEntries(MODULES.map(m => [m.id, m]));
