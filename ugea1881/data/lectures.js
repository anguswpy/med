// UGEA1881 Everyday Chinese Medicine — Structured Lectures (Weeks 8–15 Exam Core + CM Foundations)
export const LECTURES = [
  {
    id: 'L1',
    num: '01',
    shortTitle: 'Herbal Formulation',
    title: 'Chinese Herbal Formulation & Eight Methods',
    summary: 'Formula construction (Chief / Deputy / Assistant / Envoy), 8 treatment methods, Ma Huang Tang, dosage forms & Fu Zi decoction safety.',
    flow: ['8 Treatment Methods', 'C / D / A / E Roles', 'Ma Huang Tang', 'Dosage Forms & Safety'],
    figures: [{ src: './assets/figures/l01_cdae.jpg', caption: 'Chinese Herbal Formula C/D/A/E Hierarchy — Ma Huang Tang' }],
    sections: [
      {
        title: 'Eight Treatment Methods (Ba Fa)',
        cite: 'Wk 8 · Lec 1',
        bullets: [
          'Reinforcing **vital qi** (deficiency / cold): {{Tonifying (Bu)}} and {{Warming}}.',
          'Eliminating **evil qi** (excess / heat): {{Diaphoresis}} (sweating), {{Emesis}} (vomiting), {{Purgation}}, {{Resolving}}, {{Clearing}}, and {{Harmonizing}}.',
          'Earliest formula record: {{Formula for Fifty-Two Diseases}} (Han Dynasty).'
        ]
      },
      {
        title: 'Formula Composition — C / D / A / E',
        cite: 'Wk 8 · Lec 1',
        bullets: [
          '{{Chief CM (Jun)}}: targets the **principal pathogenesis** and main symptoms.',
          '{{Deputy CM (Chen)}}: strengthens the Chief and treats co-existing syndromes.',
          '{{Assistant CM (Zuo)}}: treats secondary symptoms, moderates toxicity/harshness of C & D, or opposes the Chief for balance.',
          '{{Envoy CM (Shi)}}: **guides** the formula to the target meridian/region and harmonizes all other herbs.'
        ]
      },
      {
        title: 'Decoction Prep & Dosage Form Rules',
        cite: 'Wk 8 · Lec 1',
        bullets: [
          '{{Decoction}}: absorbed quickly with strong, immediate effects and easily modified clinically — but time-consuming to prepare and often bitter (NOT sweet).',
          '**Special decoction rules**: Toxic aconite {{Fu Zi}} must be **decocted first for 1.5–2 hours** to reduce aconitine toxicity; aromatic volatile herbs like {{Bo He (peppermint)}} are **added last** (last 5–10 min) so essential oils do not evaporate.',
          'Other common dosage forms: **pills** (slow, gentle, chronic care), **powders** (faster than pills, convenient), **granules** (standardized modern extract), **tinctures/plasters** (external/topical).',
          'Classic Exterior Wind-Cold formula: {{Ma Huang Tang}} — Ma Huang (C, 9 g), Gui Zhi (D, 6 g), Xing Ren (A, 6 g), Gan Cao (E, 3 g).'
        ]
      }
    ],
    tables: [
      {
        title: 'Ma Huang Tang Composition (Exterior Wind-Cold)',
        headers: ['Role', 'Herb', 'Dose', 'Nature / Flavour', 'Key Action'],
        rows: [
          ['Chief [C]', 'Ma Huang (Ephedra)', '9 g', 'Pungent, Warm', 'Induces sweating, opens lung qi'],
          ['Deputy [D]', 'Gui Zhi (Cinnamon twig)', '6 g', 'Pungent, Sweet, Warm', 'Assists diaphoresis, warms channels'],
          ['Assistant [A]', 'Xing Ren (Apricot kernel)', '6 g', 'Bitter, Warm', 'Relieves cough & laboured breathing'],
          ['Envoy [E]', 'Gan Cao (Licorice)', '3 g', 'Sweet, Warm', 'Harmonizes herbs, moderates Ma Huang']
        ]
      }
    ],
    traps: 'Exam trap: Tonifying treats **deficiency (reinforces vital qi)**, NOT excess (evil qi). Envoy [E] guides to the meridian/region. Fu Zi must be pre-boiled **1.5–2 hours**.',
    quickCheck: {
      q: 'Which formula component is responsible for guiding the herbal action to the intended meridian or region?',
      options: ['Chief CM (Jun)', 'Deputy CM (Chen)', 'Assistant CM (Zuo)', 'Envoy CM (Shi)', 'Supporting CM'],
      ans: 3,
      explain: 'Envoy CM (Shi) directs the action to the intended meridian/region and harmonizes the formula.'
    }
  },
  {
    id: 'L2',
    num: '02',
    shortTitle: 'Acupuncture & Meridians',
    title: 'Acupuncture, Meridian System & Safety',
    summary: 'Channels (Jing) vs Collaterals (Luo), 12 regular meridians (3 Yin / 3 Yang), 8 extraordinary vessels, Deqi & needling safety.',
    flow: ['Jing vs Luo', '12 Regular Meridians', '8 Extra Vessels', 'Acupuncture Safety'],
    figures: [{ src: './assets/figures/l02_meridians.svg', caption: 'Twelve Regular Meridians (Yin Medial vs. Yang Lateral) & Classic Acupoints' }],
    sections: [
      {
        title: 'Channels (Jing) vs. Collaterals (Luo)',
        cite: 'Wk 9–10 · Lec 2',
        bullets: [
          '{{Channels (Jing)}} = **deep, vertical** main pathways transporting qi, blood, and body fluids.',
          '{{Collaterals (Luo)}} = **superficial, horizontal** branching networks linking tissues into an organic whole.',
          'Core functions: nourish organs, connect interior Zang-Fu with exterior limbs/joints, and link upper with lower body.'
        ]
      },
      {
        title: '12 Regular Meridians & 8 Extraordinary Vessels',
        cite: 'Wk 9–10 · Lec 2',
        bullets: [
          'Each limb carries **3 Yin + 3 Yang** regular channels, symmetrically paired on both sides.',
          '{{Yin meridians}} (5 Zang + Pericardium) run on the **medial** aspect of hand, foot, chest & abdomen.',
          '{{Yang meridians}} (6 Fu) run on the **lateral** aspect of hand, foot, head, face & trunk.',
          '8 Extraordinary vessels include {{Du vessel}} (Governing), {{Ren vessel}} (Conception), Penetrating, Girdling, Yin/Yang Motility, and Yin/Yang Linking vessels.'
        ]
      },
      {
        title: 'Acupuncture Practice & Safety Essentials',
        cite: 'Wk 10 · Practical',
        bullets: [
          '{{Deqi}} (arrival of qi): soreness, numbness, distension, or heaviness felt at the needling site — distinct from sharp pain.',
          '**Classic high-yield acupoints**: {{LI4 (Hegu)}} (head/face pain, analgesia), {{ST36 (Zusanli)}} (digestive support, tonifying Qi), {{PC6 (Neiguan)}} (nausea, motion sickness, palpitations), {{SP6 (Sanyinjiao)}} (gynecology, Yin-tonifying), {{GV20 (Baihui)}} (clearing mind, calming Shen).',
          '{{Moxibustion}}: warming acupoints with burning **mugwort (Artemisia)** to expel Cold and invigorate Yang.',
          'Avoid deep/perpendicular needling over the **thorax/apex of lung** (pneumothorax risk), major vessels, and contraindicated points during pregnancy. Always use **single-use sterile disposable needles**.'
        ]
      }
    ],
    tables: [
      {
        title: 'Twelve Regular Meridians Summary',
        headers: ['Region', 'Yin (Medial)', 'Yang (Lateral)'],
        rows: [
          ['Hand (Upper)', 'Lung (Taiyin) · Pericardium (Jueyin) · Heart (Shaoyin)', 'Large Intestine (Yangming) · Sanjiao (Shaoyang) · Small Intestine (Taiyang)'],
          ['Foot (Lower)', 'Spleen (Taiyin) · Liver (Jueyin) · Kidney (Shaoyin)', 'Stomach (Yangming) · Gallbladder (Shaoyang) · Bladder (Taiyang)']
        ]
      }
    ],
    traps: 'Remember: **Yin = medial (5 Zang + Pericardium)**, **Yang = lateral (6 Fu)**. Channels (Jing) = deep/vertical; Collaterals (Luo) = superficial/horizontal.',
    quickCheck: {
      q: 'Which statement correctly contrasts Yin and Yang regular meridians?',
      options: ['Yin originates from 6 Fu organs on the lateral limb', 'Yang originates from 5 Zang organs on the medial limb', 'Yin originates from 5 Zang + Pericardium on the medial aspect', 'All 12 meridians run unilaterally', 'Pericardium is a Yang meridian'],
      ans: 2,
      explain: 'Yin meridians belong to the 5 Zang + Pericardium and travel on the medial side of the limbs.'
    }
  },
  {
    id: 'L3',
    num: '03',
    shortTitle: 'Bone Setting & Tuina',
    title: 'Bone Setting (O&T) & Tuina Manipulation',
    summary: 'Three HK registered CM streams, 8 methods of bone setting (Yizong Jinjian), fracture management & history of Tuina.',
    flow: ['3 HK CM Streams', '8 Bone-Setting Methods', 'Tuina History', 'Safety & Indications'],
    figures: [{ src: './assets/figures/l03_bonesetting.svg', caption: 'Eight Methods of Bone Setting (Yizong Jinjian) — Structural & Soft-Tissue' }],
    sections: [
      {
        title: 'Bone Setting as Chinese Medicine O&T',
        cite: 'Wk 11 · Lec 3',
        bullets: [
          'Three registered CM practice streams in Hong Kong: {{General practice}}, {{Acupuncture}}, and {{Bone-setting}}.',
          'Bone setting covers **Orthopedics & Traumatology (O&T)** — Osteology (malformations, osteomyelitis, degenerative joint disease, tumors) and Traumatology (fractures, dislocations, tendon/muscle injury).',
          'External therapy pillars: topical medicine, {{manipulation}}, functional exercise, and {{fixation}} (splintage, plaster, continuous traction).'
        ]
      },
      {
        title: 'Eight Methods of Bone Setting (Yizong Jinjian)',
        cite: 'Wk 11 · Lec 3',
        bullets: [
          '{{Mo (摸)}}: feel the injured spot to assess the injury.',
          '{{Jie (接)}}: **join** broken bones.',
          '{{Duan (端)}}: **straighten** out fractures and dislocations (setting).',
          '{{Ti (提)}}: lift up sunken bone fragments/parts.',
          '{{An (按)}}, {{Mo (摩)}}, {{Tui (推)}}, {{Na (拿)}}: pressing, rubbing, pushing, and grasping to **dissipate swelling and contusions**.'
        ]
      },
      {
        title: 'Tuina Manipulation & Historical Milestones',
        cite: 'Wk 11 · Lec 3',
        bullets: [
          'Ancient names for Tuina: {{An Mo}} or {{An Qiao}} (>2,000 years of history).',
          '**475–221 BC**: *Yellow Emperor’s Internal Classic* (Huangdi Neijing) first recorded An Mo.',
          '**220–420 AD (Wei–Jin)**: Tuina applied in **emergency medicine**.',
          'Contraindications include acute open fractures, malignancy over manipulation site, severe osteoporosis, and bleeding disorders.'
        ]
      }
    ],
    tables: [
      {
        title: 'Eight Methods of Bone Setting (Yizong Jinjian)',
        headers: ['Method', 'Primary Function'],
        rows: [
          ['Mo (摸)', 'Palpate / feel injured site for assessment'],
          ['Jie (接)', 'Join separated fracture ends'],
          ['Duan (端)', 'Straighten fractures & dislocations'],
          ['Ti (提)', 'Lift up depressed/sunken fragments'],
          ['An / Mo / Tui / Na', 'Press, rub, push & grasp to dissipate swelling & contusions']
        ]
      }
    ],
    traps: 'Two distinct "Mo" methods exist: one assesses by feeling the injury; the second rubs to disperse swelling. Do not confuse **Jie** (joining bones) with **Duan** (straightening).',
    quickCheck: {
      q: 'In Yizong Jinjian’s Eight Methods of Bone Setting, which method lifts up sunken or depressed bone parts?',
      options: ['Mo (摸)', 'Jie (接)', 'Duan (端)', 'Ti (提)', 'Na (拿)'],
      ans: 3,
      explain: 'Ti (提) lifts up sunken parts; Jie joins broken bones; Duan straightens fractures/dislocations.'
    }
  },
  {
    id: 'L4',
    num: '04',
    shortTitle: 'Mind-Body & Baduanjin',
    title: 'Mind-Body Self-Care, Brainwaves & Baduanjin',
    summary: 'Brainwave bands (Alpha/Theta/Beta/Gamma/Delta), Baduanjin 8 movements mapped to organs, Wuqinxi & Six Healing Sounds (Liuzijue).',
    flow: ['Brainwave Bands', 'Alpha Benefits', 'Baduanjin 8 Moves', 'Wuqinxi & Liuzijue'],
    figures: [{ src: './assets/figures/l04_baduanjin.svg', caption: 'Baduanjin Eight Movements & Brainwave Frequency Bands' }],
    sections: [
      {
        title: 'Mind-Body Interaction & Brainwaves',
        cite: 'Wk 12–13 · Lec 4',
        bullets: [
          'Mind-body interventions focus on the **brain–body–behaviour** axis using slow breathing to increase {{Alpha (8–13 Hz)}} and {{Theta (4–8 Hz)}} waves.',
          '**Alpha wave benefits** (high-yield exam item!): better studying habits, better sleep, ↑ creativity, ↑ pain tolerance, ↑ stress resilience, ↓ depression, ↓ anxiety, boosted immunity, relaxed mind & body.'
        ]
      },
      {
        title: 'Baduanjin (Eight Pieces of Brocade)',
        cite: 'Wk 12–13 · Lec 4',
        bullets: [
          'Low-intensity traditional Chinese mind-body aerobic qigong dating to the **Song Dynasty** (*The Pivot of the Way*, ~1150 AD).',
          'Integrates **three regulations**: body posture (*Tiao Shen*), slow breathing (*Tiao Xi*), and calm focused mind (*Tiao Xin*).',
          'Most frequently tested pairs: **{{Two Hands Hold up the Heavens}} → San Jiao**; **{{Drawing the Bow to Shoot the Eagle}} → Lung**; **{{Separate Heaven and Earth}} → Spleen & Stomach**.'
        ]
      },
      {
        title: 'Wuqinxi & Six Healing Sounds (Liuzijue)',
        cite: 'Wk 13 · Lec 4',
        bullets: [
          '{{Wuqinxi}} (Five Animal Mimic Exercise): Monkey, Bear, Crane, Deer, and Tiger.',
          '{{Liuzijue}} (Six Healing Sounds): Liver = **SHHHHHH**, Heart = **HAWWWW**, Spleen = **WHHOOOO**, Lungs = **SSSSSSSSSS**, Kidneys = **HOOOOOO**, Sanjiao/GB = **HHEEEEEEE**.'
        ]
      }
    ],
    tables: [
      {
        title: 'Complete Eight Baduanjin Movements & Target Organs',
        headers: ['#', 'Movement', 'Primary Target Organ / Benefit'],
        rows: [
          ['1', 'Two Hands Hold up the Heavens', 'San Jiao (Triple Burner) & its meridian'],
          ['2', 'Drawing the Bow to Shoot the Eagle', 'Lung & its meridian (chest/upper back)'],
          ['3', 'Separate Heaven and Earth', 'Spleen & Stomach (digestion)'],
          ['4', 'Wise Owl Gazes Backwards', 'Five Strains & Seven Impairments (cervical/eyes)'],
          ['5', 'Sway the Head and Shake the Tail', 'Extinguishes Heart Fire (stress relief)'],
          ['6', 'Two Hands Hold the Feet', 'Strengthens Kidneys & lumbar region'],
          ['7', 'Clench the Fists and Glare Fiercely', 'Liver Qi, vitality & muscular strength'],
          ['8', 'Bouncing on the Toes', 'Releases tension & shakes off 100 illnesses']
        ]
      },
      {
        title: 'Human Brainwave Frequency Bands',
        headers: ['Band', 'Frequency', 'Mental State'],
        rows: [
          ['Gamma', '> 35 Hz', 'High awareness / peak cognition'],
          ['Beta', '13–35 Hz', 'Active problem solving'],
          ['Alpha', '8–13 Hz', 'Relaxed reflection (boosted by slow breathing)'],
          ['Theta', '4–8 Hz', 'Meditation & creativity'],
          ['Delta', '0.5–4 Hz', 'Deep sleep']
        ]
      }
    ],
    traps: 'High-yield 25/26 exam hits: **San Jiao = Two Hands Hold up the Heavens**; **Lung = Drawing the Bow to Shoot the Eagle**; **ALL** listed Alpha wave benefits are correct ("All of the above").',
    quickCheck: {
      q: 'Which Baduanjin movement specifically benefits the Lung and its meridian?',
      options: ['Separate Heaven and Earth', 'Two Hands Hold the Feet', 'Clench the Fists and Glare Fiercely', 'Drawing the Bow to Shoot the Eagle', 'Wise Owl Gazes Backwards'],
      ans: 3,
      explain: 'Drawing the Bow to Shoot the Eagle strengthens the Lung & its meridian; Two Hands Hold up the Heavens regulates San Jiao.'
    }
  },
  {
    id: 'L5',
    num: '05',
    shortTitle: 'CM vs WM Integration',
    title: 'Comparison of Chinese & Western Medicine',
    summary: 'Philosophical foundations, commonalities (medical ethics), disease vs syndrome differentiation, Koch’s postulates & integrative medicine.',
    flow: ['Ancient Roots', 'CM vs WM Commonalities', 'Diagnostic Paradigms', 'Integrative Future'],
    sections: [
      {
        title: 'Core Commonalities & Philosophical Divergences',
        cite: 'Wk 14–15 · Lec 5',
        bullets: [
          'Key **commonality** between CM and WM: **both emphasize {{medical ethics}}** (tested directly in 25/26 Q3!).',
          '**Chinese Medicine**: holistic view, unity between nature & humans, {{syndrome differentiation}} (*Bian Zheng Lun Zhi*) & Zang-Fu functional networks.',
          '**Western Medicine**: anatomical/molecular reductionism, {{disease differentiation}}, EBM, and {{Koch’s postulates}} (exact causal science).'
        ]
      },
      {
        title: 'Ancient Medicine Roots & Scientific Transition',
        cite: 'Wk 14–15 · Lec 5',
        bullets: [
          'Ancient Western medicine featured multiple competing schools (e.g. Hippocratic four humours, Galen) before evolving into modern biomedical science.',
          'Microbiology & {{Koch’s postulates}} cemented exact cause–effect infectious disease criteria in Western medicine.',
          'Modern **Integrative Medicine** combines CM’s holistic/functional symptom care with WM’s diagnostics, acute care, and EBM standards — while carefully checking **herb–drug safety**.'
        ]
      }
    ],
    tables: [
      {
        title: 'Chinese Medicine vs. Western Medicine at a Glance',
        headers: ['Dimension', 'Chinese Medicine (CM)', 'Western Medicine (WM)'],
        rows: [
          ['Primary Lens', 'Holistic · functional relationships', 'Analytical / reductionist · structure'],
          ['Diagnostic Focus', 'Syndrome differentiation (Bian Zheng)', 'Disease differentiation (pathology/etiology)'],
          ['Core Shared Value', 'Medical ethics & patient welfare', 'Medical ethics & patient welfare'],
          ['Strengths', 'Chronic care, balance, mind-body, prevention', 'Acute emergencies, surgery, targeted pharmacology']
        ]
      }
    ],
    traps: 'Exam trap (25/26 Q3): Neither "syndrome differentiation" nor "EBM/disease differentiation" is shared by both — the **shared** pillar is **medical ethics**.',
    quickCheck: {
      q: 'Which of the following is a commonality shared by both Chinese medicine and Western medicine?',
      options: ['Both emphasize medical ethics', 'Both rely exclusively on Koch’s postulates', 'Both use syndrome differentiation exclusively', 'Both reject anatomical evidence', 'Both use the Five Elements theory'],
      ans: 0,
      explain: 'Medical ethics is the core shared commonality between Chinese medicine and Western medicine.'
    }
  },
  {
    id: 'L6',
    num: '06',
    shortTitle: 'Basic CM Theory',
    title: 'Foundations: Yin-Yang, Five Elements & Zang-Fu',
    summary: 'Core theoretical pillars (Weeks 1–4): Yin-Yang balance, Five Elements generating/controlling cycles, Zang vs Fu organs & Qi/Blood.',
    flow: ['Yin-Yang Theory', 'Five Elements', 'Zang-Fu Organs', 'Qi, Blood & Fluids'],
    figures: [{ src: './assets/figures/l06_wuxing.jpg', caption: 'Five Elements (Wu Xing) Generating & Controlling Cycles with Zang-Fu Organs' }],
    sections: [
      {
        title: 'Yin-Yang & Five Elements (Wu Xing)',
        cite: 'Wk 1–3 · Foundation',
        bullets: [
          '{{Yin-Yang}}: dynamic interdependent opposites — **Yin** (cool, quiet, interior, substance, dark) vs. **Yang** (warm, active, exterior, function, bright). Health = dynamic balance; disease = excess or deficiency.',
          '{{Five Elements}}: **Wood** (Liver) → **Fire** (Heart) → **Earth** (Spleen) → **Metal** (Lung) → **Water** (Kidney).',
          'Generating (*Sheng*) cycle nourishes the next element; Controlling (*Ke*) cycle restrains over-activity (Wood controls Earth, Earth controls Water, Water controls Fire, Fire controls Metal, Metal controls Wood).'
        ]
      },
      {
        title: 'Zang-Fu Organs & Vital Substances',
        cite: 'Wk 3–4 · Foundation',
        bullets: [
          '{{Five Zang (Yin)}} solid organs **store** vital essence: **Heart, Lung, Spleen, Liver, Kidney**.',
          '{{Six Fu (Yang)}} hollow organs **transform & transport**: **Small Intestine, Large Intestine, Stomach, Gallbladder, Urinary Bladder, San Jiao**.',
          '{{Qi}} (vital energy/function) commands {{Blood}} (*"Qi is the commander of Blood; Blood is the mother of Qi"*).'
        ]
      }
    ],
    tables: [
      {
        title: 'Five Elements & Organ Correspondences',
        headers: ['Element', 'Zang (Yin)', 'Fu (Yang)', 'Emotion', 'Season'],
        rows: [
          ['Wood', 'Liver', 'Gallbladder', 'Anger', 'Spring'],
          ['Fire', 'Heart', 'Small Intestine', 'Joy', 'Summer'],
          ['Earth', 'Spleen', 'Stomach', 'Worry / Pensiveness', 'Late Summer'],
          ['Metal', 'Lung', 'Large Intestine', 'Grief / Sadness', 'Autumn'],
          ['Water', 'Kidney', 'Urinary Bladder', 'Fear', 'Winter']
        ]
      }
    ],
    traps: 'Zang organs are solid and **store** essence (Yin); Fu organs are hollow and **transport/transform** (Yang).',
    quickCheck: {
      q: 'In the Five Elements generating (Sheng) cycle, which element is generated directly by Wood?',
      options: ['Earth', 'Fire', 'Metal', 'Water', 'Air'],
      ans: 1,
      explain: 'Wood generates Fire, Fire generates Earth, Earth generates Metal, Metal generates Water, and Water generates Wood.'
    }
  },
  {
    id: 'L7',
    num: '07',
    shortTitle: 'Diagnostics & Herbs',
    title: 'TCM Diagnostics, Eight Principles & Materia Medica',
    summary: 'Four diagnostic methods (Si Zhen), Eight Principles (Ba Gang), Four Natures, Five Flavours & Meridian Tropism.',
    flow: ['Four Diagnostics', 'Eight Principles', 'Four Natures & Five Flavours', 'Meridian Tropism'],
    sections: [
      {
        title: 'Four Diagnostic Methods & Eight Principles',
        cite: 'Wk 5–6 · Foundation',
        bullets: [
          '{{Four Diagnostics (Si Zhen)}}: **Inspection** (tongue coating/colour), **Auscultation & Olfaction** (voice, cough, breath), **Inquiry** (Ten Questions), and **Palpation** (pulse diagnosis).',
          '{{Eight Principles (Ba Gang)}}: four diagnostic pairs — **Interior / Exterior**, **Cold / Heat**, **Deficiency / Excess**, summarized under **Yin / Yang**.'
        ]
      },
      {
        title: 'Materia Medica: Four Natures & Five Flavours',
        cite: 'Wk 6–7 · Foundation',
        bullets: [
          '{{Four Natures (Si Qi)}}: **Cold, Cool, Warm, Hot** (plus Neutral) — Cold/Cool clears Heat; Warm/Hot expels Cold.',
          '{{Five Flavours (Wu Wei)}}: **Pungent** (disperses/moves Qi), **Sweet** (tonifies/harmonizes), **Sour** (astringes/retains), **Bitter** (drains Heat/dries damp), **Salty** (softens hardness/purges).'
        ]
      }
    ],
    traps: 'Tongue inspection and pulse palpation are core parts of the Four Diagnostics; **Bitter** drains Heat & dampness, while **Sweet** tonifies and harmonizes.',
    quickCheck: {
      q: 'Which herb flavour is primarily associated with dispersing exterior pathogens and moving Qi?',
      options: ['Sweet', 'Sour', 'Bitter', 'Pungent', 'Salty'],
      ans: 3,
      explain: 'Pungent (acrid) herbs disperse exterior pathogens and promote the movement of Qi and Blood (e.g., Ma Huang).'
    }
  }
];

export const LECTURES_BY_ID = Object.fromEntries(LECTURES.map(l => [l.id, l]));
