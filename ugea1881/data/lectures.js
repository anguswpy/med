// Lecture list. The notes themselves are in lessons/lessons.js
import { LESSONS } from './lessons.js';

export const LECTURES = [
  {
    "id": "L6",
    "num": "F1",
    "shortTitle": "Basic CM Theory",
    "title": "Foundations: Yin-Yang, Five Elements & Zang-Fu",
    "summary": "Core theoretical pillars: Yin-Yang balance, Five Elements generating/controlling cycles, Zang vs Fu organs & Qi/Blood.",
    "traps": "Zang organs are solid and **store** essence (Yin); Fu organs are hollow and **transport/transform** (Yang).",
    "quickCheck": {
      "q": "In the Five Elements generating (Sheng) cycle, which element is generated directly by Wood?",
      "options": [
        "Earth",
        "Fire",
        "Metal",
        "Water",
        "Air"
      ],
      "ans": 1,
      "explain": "Wood generates Fire, Fire generates Earth, Earth generates Metal, Metal generates Water, and Water generates Wood."
    }
  },
  {
    "id": "L7",
    "num": "F2",
    "shortTitle": "Diagnostics & Herbs",
    "title": "TCM Diagnostics, Eight Principles & Materia Medica",
    "summary": "Four diagnostic methods (Si Zhen), Eight Principles (Ba Gang), Four Natures, Five Flavors & Meridian Tropism.",
    "traps": "Tongue inspection and pulse palpation are core parts of the Four Diagnostics; **Bitter** drains Heat & dampness, while **Sweet** tonifies and harmonizes.",
    "quickCheck": {
      "q": "Which herb flavor is primarily associated with dispersing exterior pathogens and moving Qi?",
      "options": [
        "Sweet",
        "Sour",
        "Bitter",
        "Pungent",
        "Salty"
      ],
      "ans": 3,
      "explain": "Pungent (acrid) herbs disperse exterior pathogens and promote the movement of Qi and Blood (e.g., Ma Huang)."
    }
  },
  {
    "id": "L1",
    "num": "01",
    "shortTitle": "Herbal Formulation",
    "title": "Chinese Herbal Formulation & Eight Methods",
    "summary": "Formula construction (Chief / Deputy / Assistant / Envoy), 8 treatment methods, Ma Huang Tang, dosage forms & Fu Zi decoction safety.",
    "traps": "Tonifying treats **deficiency (reinforces vital qi)**, not excess (evil qi). Envoy [E] guides to the meridian/region. Fu Zi must be pre-boiled **1.5–2 hours**.",
    "quickCheck": {
      "q": "Which formula component is responsible for guiding the herbal action to the intended meridian or region?",
      "options": [
        "Chief CM (Jun)",
        "Deputy CM (Chen)",
        "Assistant CM (Zuo)",
        "Envoy CM (Shi)",
        "Supporting CM"
      ],
      "ans": 3,
      "explain": "Envoy CM (Shi) directs the action to the intended meridian/region and harmonizes the formula."
    }
  },
  {
    "id": "L2",
    "num": "02",
    "shortTitle": "Acupuncture & Meridians",
    "title": "Acupuncture, Meridian System & Safety",
    "summary": "Channels (Jing) vs Collaterals (Luo), 12 regular meridians (3 Yin / 3 Yang), 8 extraordinary vessels, Deqi & needling safety.",
    "traps": "Remember: **Yin = medial (5 Zang + Pericardium)**, **Yang = lateral (6 Fu)**. Channels (Jing) = deep/vertical; Collaterals (Luo) = superficial/horizontal.",
    "quickCheck": {
      "q": "Which statement correctly contrasts Yin and Yang regular meridians?",
      "options": [
        "Yin originates from 6 Fu organs on the lateral limb",
        "Yang originates from 5 Zang organs on the medial limb",
        "Yin originates from 5 Zang + Pericardium on the medial aspect",
        "All 12 meridians run unilaterally",
        "Pericardium is a Yang meridian"
      ],
      "ans": 2,
      "explain": "Yin meridians belong to the 5 Zang + Pericardium and travel on the medial side of the limbs."
    }
  },
  {
    "id": "L3",
    "num": "03",
    "shortTitle": "Bone Setting & Tuina",
    "title": "Bone Setting (O&T) & Tuina Manipulation",
    "summary": "Three HK registered CM streams, 8 methods of bone setting (Yizong Jinjian), fracture management & history of Tuina.",
    "traps": "Two distinct \"Mo\" methods exist: one assesses by feeling the injury; the second rubs to disperse swelling. Do not confuse **Jie** (joining bones) with **Duan** (straightening).",
    "quickCheck": {
      "q": "In Yizong Jinjian’s Eight Methods of Bone Setting, which method lifts up sunken or depressed bone parts?",
      "options": [
        "Mo (摸)",
        "Jie (接)",
        "Duan (端)",
        "Ti (提)",
        "Na (拿)"
      ],
      "ans": 3,
      "explain": "Ti (提) lifts up sunken parts; Jie joins broken bones; Duan straightens fractures/dislocations."
    }
  },
  {
    "id": "L4",
    "num": "04",
    "shortTitle": "Mind-Body & Baduanjin",
    "title": "Mind-Body Self-Care, Brainwaves & Baduanjin",
    "summary": "Brainwave bands (Alpha/Theta/Beta/Gamma/Delta), Baduanjin 8 movements mapped to organs, Wuqinxi & Six Healing Sounds (Liuzijue).",
    "traps": "Asked in the 25/26 exam: **San Jiao = Two Hands Hold up the Heavens**; **Lung = Drawing the Bow to Shoot the Eagle**; **all** listed Alpha wave benefits are correct (\"All of the above\").",
    "quickCheck": {
      "q": "Which Baduanjin movement specifically benefits the Lung and its meridian?",
      "options": [
        "Separate Heaven and Earth",
        "Two Hands Hold the Feet",
        "Clench the Fists and Glare Fiercely",
        "Drawing the Bow to Shoot the Eagle",
        "Wise Owl Gazes Backwards"
      ],
      "ans": 3,
      "explain": "Drawing the Bow to Shoot the Eagle strengthens the Lung & its meridian; Two Hands Hold up the Heavens regulates San Jiao."
    }
  },
  {
    "id": "L5",
    "num": "05",
    "shortTitle": "CM vs WM Integration",
    "title": "Comparison of Chinese & Western Medicine",
    "summary": "Philosophical foundations, commonalities (medical ethics), disease vs syndrome differentiation, Koch’s postulates & integrative medicine.",
    "traps": "Neither \"syndrome differentiation\" nor \"EBM/disease differentiation\" is shared by both — the **shared** pillar is **medical ethics**.",
    "quickCheck": {
      "q": "Which of the following is a commonality shared by both Chinese medicine and Western medicine?",
      "options": [
        "Both emphasize medical ethics",
        "Both rely exclusively on Koch’s postulates",
        "Both use syndrome differentiation exclusively",
        "Both reject anatomical evidence",
        "Both use the Five Elements theory"
      ],
      "ans": 0,
      "explain": "Medical ethics is the core shared commonality between Chinese medicine and Western medicine."
    }
  }
].map(t => ({ ...t, sections: LESSONS[t.id].sections }));
