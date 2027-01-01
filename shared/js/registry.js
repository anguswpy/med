// Central Course Registry & Macro <-> Micro Cross-Course Bridges
export function resolveCourseHref(courseId, topicId) {
  const c = String(courseId || '').toLowerCase();
  const route = (c === 'medu1110' || c === 'medu1131') ? 'unit' : 'lecture';
  return `/${c}/#${route}/${topicId}`;
}

export const COURSES = [
  // ── Year 1 · Term 1 ──────────────────────────────────────────────────────
  {
    id: 'medu1110',
    code: 'MEDU1110',
    title: 'Systemic Anatomy',
    term: 'Year 1 · Term 1 (2026–27)',
    termGroup: 'Term 1',
    path: '/medu1110/',
    accent: '#145E6E',
    status: 'active',
    hasPractice: true,
    secondaryAction: { hash: '#anatomy', label: 'Anatomy Lab' },
    examSummary: 'Midterm 20% (25 MCQ + 1 SAQ) · Final 80% (60 MCQ + 4 SAQ)',
    description: '8 organ systems (00–07), practical specimen checklists, 3D Body with cross-section slicer, 8 organ simulators & 3D Recall.',
    storageKey: 'med_progress_v2_medu1110',
    legacyKey: 'medu1110_platform_v1'
  },
  {
    id: 'medf1010',
    code: 'MEDF1010',
    title: 'Health Sciences I',
    term: 'Year 1 · Term 1 (2026–27)',
    termGroup: 'Term 1',
    path: '/medf1010/',
    accent: '#6B2146',
    status: 'active',
    hasPractice: true,
    secondaryAction: { hash: '#study', label: 'Lectures & Labs' },
    examSummary: 'Final: 60 MCQ (L01–L05: 11, L06–L12: 49) + 4×10-mark SAQ (L06–L12)',
    description: '12 molecular & cellular lectures, 3 SAQ tutorials, 440+ practice questions, 10 interactive figures & 6 3D molecular models.',
    storageKey: 'med_progress_v2_medf1010',
    legacyKey: 'medf1010_study_bench_v1'
  },
  {
    id: 'medf1041',
    code: 'MEDF1041',
    title: 'Interprofessional Healthcare I',
    term: 'Year 1 · Term 1 (2026–27)',
    termGroup: 'Term 1',
    path: '/medf1041/',
    accent: '#4338CA',
    status: 'active',
    hasPractice: true,
    secondaryAction: { hash: '#lab', label: 'Visual Lab' },
    examSummary: 'Final MCQ Exam (40 MCQs, 60 min · 40% of grade · L5 27%, L1/L8 15%, L6/L2–3 12%, L4/L7 9%)',
    description: '8 interprofessional modules (L1–L8), Beyond Revision cards, 7 interactive clinical labs, 146 MCQs & 38 flashcards.',
    storageKey: 'med_progress_v2_medf1041',
    legacyKey: 'medf1041_studio_v1'
  },
  {
    id: 'medu1140',
    code: 'MEDU1140',
    title: 'Bioethics I',
    term: 'Year 1 · Term 1 (2026–27)',
    termGroup: 'Term 1',
    path: '/medu1140/',
    accent: '#5B3A8C',
    status: 'active',
    hasPractice: false,
    secondaryAction: { hash: '#studio', label: 'Ethics Studio' },
    examSummary: 'Pass/Fail GE · No term exam (Participation, Tutorial, Module Exercise & Essay)',
    description: '7 bioethics modules (Four Principles, Resource Allocation, Bias, Moral Theories, Confidentiality) & interactive Case Dilemma Studio.',
    storageKey: 'med_progress_v2_medu1140',
    legacyKey: 'medu1140_v1'
  },
  // ── Year 1 · Term 2 (2025–26 Archive) ────────────────────────────────────
  {
    id: 'medf1012',
    code: 'MEDF1012',
    title: 'Health Sciences II',
    term: 'Year 1 · Term 2 (2025–26 Archive)',
    termGroup: 'Term 2',
    path: '/medf1012/',
    accent: '#1E6B52',
    status: 'active',
    hasPractice: true,
    secondaryAction: { hash: '#labs', label: 'Physiology Labs' },
    examSummary: 'Final: MCQs + Multi-Part SAQs (Neuro, CVS, Fluids, Acid-Base, Resp, GI, Endo)',
    description: '12 physiology lectures (excitable cells to endocrine), 4 tutorials, 5 interactive physiology labs, 65 MCQs & 11 SAQs.',
    storageKey: 'med_progress_v2_medf1012',
    legacyKey: 'medf1012_v1'
  },
  {
    id: 'medu1131',
    code: 'MEDU1131',
    title: 'Cells & Tissues',
    term: 'Year 1 · Term 2 (2025–26 Archive)',
    termGroup: 'Term 2',
    path: '/medu1131/',
    accent: '#8E5316',
    status: 'active',
    hasPractice: true,
    secondaryAction: { hash: '#lab', label: 'Histology Lab' },
    examSummary: 'Spot Test (Identify / Example / Function) + MCQ (8 Core Tissue Units)',
    description: '8 histology units with real micrographs, Virtual Spot Test simulator, 14 Look-Alikes, Stain Matrix & 32 MCQs.',
    storageKey: 'med_progress_v2_medu1131',
    legacyKey: 'medu1131_v1'
  },
  {
    id: 'medf1042',
    code: 'MEDF1042',
    title: 'Interprofessional Healthcare II',
    term: 'Year 1 · Term 2 (2025–26 Outline)',
    termGroup: 'Term 2',
    path: '/medf1042/',
    accent: '#1D5B9E',
    status: 'active',
    hasPractice: false,
    hasLectures: false,
    secondaryAction: { hash: '#syllabus', label: 'Course Outline' },
    examSummary: 'No final exam · Humanities Project 40% · In-class Quizzes 30% · Tutorials 20% · Injection Lab 10%',
    description: '4 subunits (Public Health & Ethics, AI Ethics & Professionalism, Medical Humanities & Sociology, Vaccination Lab) — outline preview, slides pending.',
    storageKey: 'med_progress_v2_medf1042',
    legacyKey: 'medf1042_v1'
  },
  {
    id: 'ugea1881',
    code: 'UGEA1881',
    title: 'Everyday Chinese Medicine',
    term: 'Year 1 · Term 2 (2025–26 Archive)',
    termGroup: 'Term 2',
    path: '/ugea1881/',
    accent: '#9F2B2B',
    status: 'active',
    hasPractice: true,
    secondaryAction: { hash: '#studio', label: 'TCM Studio' },
    examSummary: 'Final Exam 50% (60 MCQs, 90 min · Wk 8–15) · Coursera 25% · Group Project 25%',
    description: 'Herbal formulation (C/D/A/E), Meridians & Acupuncture, Bone-setting & Tuina, Baduanjin/Mind-Body, CM vs WM & 78 MCQs.',
    storageKey: 'med_progress_v2_ugea1881',
    legacyKey: 'ugea1881_v1'
  }
];

// Bidirectional Macro (MEDU1110) <-> Micro (MEDF1010) Cross-Course Bridges
export const CROSS_LINKS = [
  {
    id: 'resp-buffer',
    medu: { unit: '01', label: 'Unit 01 · Respiratory System', detail: 'Alveolar gas exchange & respiratory acidosis' },
    medf: { topic: 'L1', label: 'L01 · Bicarbonate Buffer & Proton Hopping', detail: 'Open CO₂/HCO₃⁻ physiological buffer' },
    why: 'Ventilation blows off CO₂ to shift the Henderson–Hasselbalch equilibrium in real time.'
  },
  {
    id: 'resp-etc',
    medu: { unit: '01', label: 'Unit 01 · Respiratory & Spirometry', detail: 'O₂ delivery & hypoxia' },
    medf: { topic: 'L5', label: 'L05 · Mitochondrial ETC & ATP Synthase', detail: 'O₂ as final electron acceptor at Complex IV' },
    why: 'Cyanide/hypoxia halts Complex IV, collapsing the proton motive force.'
  },
  {
    id: 'cv-heme',
    medu: { unit: '02', label: 'Unit 02 · Cardiovascular & Hematopoiesis', detail: 'Heart, vessels & bone marrow' },
    medf: { topic: 'L12', label: 'L12 · Biology of Blood Cells & Haemostasis', detail: 'RBCs, fibrin clot & ABO/Rh' },
    why: 'Connects gross cardiac chambers & marrow niches to biconcave RBCs and coagulation cascades.'
  },
  {
    id: 'cv-hb-lipids',
    medu: { unit: '02', label: 'Unit 02 · Coronary Arteries & Atherosclerosis', detail: 'Myocardial blood supply' },
    medf: { topic: 'L6', label: 'L06 · Lipoproteins (LDL/HDL) & Statins', detail: 'Cholesterol transport & FH' },
    why: 'LDL oxidation drives coronary plaque; Hemoglobin (L02) governs O₂ unloading in myocardium.'
  },
  {
    id: 'lym-immune',
    medu: { unit: '03', label: 'Unit 03 · Lymphatic System', detail: 'Thoracic duct, spleen, thymus & MALT' },
    medf: { topic: 'L12', label: 'L12 · Humoral & Cellular Immunity', detail: 'Antibodies, B/T cells & complement' },
    why: 'Lymphoid organs provide the anatomical staging ground for lymphocyte activation.'
  },
  {
    id: 'nerv-signal',
    medu: { unit: '04', label: 'Unit 04 · Nervous System', detail: 'Autonomic sympathetic/parasympathetic & CN' },
    medf: { topic: 'L10', label: 'L10 · Cell Signaling (GPCR vs RTK)', detail: 'β-adrenergic Gs/cAMP cascade' },
    why: 'Sympathetic noradrenaline acts via GPCRs to modulate heart rate and airway tone.'
  },
  {
    id: 'msk-vitd',
    medu: { unit: '05', label: 'Unit 05 · Musculoskeletal System', detail: 'Bone remodeling, joints & myofilaments' },
    medf: { topic: 'L11', label: 'L11 · Vitamin D, Calcium & Collagen', detail: 'Calcitriol & hydroxyproline' },
    why: 'Vitamin D regulates Ca²⁺ absorption for bone mineralization; Vitamin C hydroxylates collagen.'
  },
  {
    id: 'gi-enzymes',
    medu: { unit: '06', label: 'Unit 06 · Digestive System', detail: 'Pancreas, liver, gallbladder & enterocytes' },
    medf: { topic: 'L3', label: 'L03 · Zymogens & Biocatalysis', detail: 'Trypsinogen activation & pancreatitis' },
    why: 'Pancreatic zymogens prevent autodigestion; bile salts emulsify lipids for Chylomicrons (L06).'
  },
  {
    id: 'uro-renal',
    medu: { unit: '07', label: 'Unit 07 · Urogenital & Kidney', detail: 'Nephron filtration & collecting duct' },
    medf: { topic: 'L8', label: 'L08 · Membrane Transport & Polarity', detail: 'Na⁺/K⁺-ATPase & tight junction fence' },
    why: 'Renal tubular reabsorption depends on epithelial polarity and metabolic HCO₃⁻ compensation (L01).'
  }
];

export function getCrossLinksFor(courseId, itemId) {
  if (courseId === 'medu1110') {
    const out = CROSS_LINKS.filter(l => l.medu.unit === itemId).map(l => ({
      course: 'medf1010',
      tag: 'MEDF1010 · Molecular/Cellular',
      label: l.medf.label,
      href: `/medf1010/#lecture/${l.medf.topic}?from=medu1110:${itemId}`,
      why: l.why
    }));
    const map1012 = {
      '01': { id: 'L10', label: '10 · Gaseous Exchange & Respiratory Mechanics' },
      '02': { id: 'L5', label: '05 · Cardiac Cycle, PV-Loop & Baroreceptors' },
      '04': { id: 'L2', label: '02 · Nervous System Signal Integration' },
      '06': { id: 'L11', label: '11 · Digestive System Physiology' },
      '07': { id: 'L6', label: '06 · Water, Electrolytes & Body Fluids' }
    };
    if (map1012[itemId]) {
      out.push({
        course: 'medf1012',
        tag: 'MEDF1012 · Physiology',
        label: map1012[itemId].label,
        href: `/medf1012/#lecture/${map1012[itemId].id}?from=medu1110:${itemId}`,
        why: 'Pairs gross anatomical structure with quantitative physiological mechanics.'
      });
    }
    return out;
  }
  if (courseId === 'medf1010') {
    return CROSS_LINKS.filter(l => l.medf.topic === itemId).map(l => ({
      course: 'medu1110',
      tag: 'MEDU1110 · Gross Anatomy',
      label: l.medu.label,
      href: `/medu1110/#unit/${l.medu.unit}?from=medf1010:${itemId}`,
      why: l.why
    }));
  }
  if (courseId === 'medf1012') {
    const out = [];
    const mapU = {
      L1: { id: '04', label: '04 · Nervous System Anatomy' },
      L2: { id: '04', label: '04 · Nervous System Anatomy' },
      L4: { id: '02', label: '02 · Cardiovascular System' },
      L5: { id: '02', label: '02 · Cardiovascular System' },
      L6: { id: '07', label: '07 · Urogenital & Renal System' },
      L7: { id: '07', label: '07 · Urogenital & Renal System' },
      L9: { id: '01', label: '01 · Respiratory System' },
      L10: { id: '01', label: '01 · Respiratory System' },
      L11: { id: '06', label: '06 · Digestive System' },
      L12: { id: '07', label: '07 · Urogenital & Reproductive System' }
    };
    const mapH = {
      L1: { id: '05', label: '05 · Nervous Tissues (Histology)' },
      L2: { id: '05', label: '05 · Nervous Tissues (Histology)' },
      L5: { id: '04', label: '04 · Muscular Tissues (Cardiac)' },
      L8: { id: '02', label: '02 · Epithelial & Glandular Tissues' },
      L11: { id: '02', label: '02 · Epithelial & Glandular Tissues' }
    };
    if (mapU[itemId]) {
      out.push({
        course: 'medu1110',
        tag: 'MEDU1110 · Gross Anatomy',
        label: mapU[itemId].label,
        href: `/medu1110/#unit/${mapU[itemId].id}?from=medf1012:${itemId}`,
        why: 'Review the gross anatomical structures underlying this physiological system.'
      });
    }
    if (mapH[itemId]) {
      out.push({
        course: 'medu1131',
        tag: 'MEDU1131 · Histology',
        label: mapH[itemId].label,
        href: `/medu1131/#unit/${mapH[itemId].id}?from=medf1012:${itemId}`,
        why: 'See the microscopic tissue architecture driving this function.'
      });
    }
    if (itemId === 'L8') {
      out.push({
        course: 'medf1010',
        tag: 'MEDF1010 · Biochemistry',
        label: 'L01 · Bicarbonate Buffer & Proton Hopping',
        href: `/medf1010/#lecture/L1?from=medf1012:L8`,
        why: 'Builds directly on Henderson–Hasselbalch and open CO₂/HCO₃⁻ buffering.'
      });
    }
    return out;
  }
  if (courseId === 'medu1131') {
    const out = [];
    const mapU = {
      '04': { id: '05', label: '05 · Musculoskeletal System' },
      '05': { id: '04', label: '04 · Nervous System' },
      '07': { id: '05', label: '05 · Musculoskeletal System' },
      '08': { id: '05', label: '05 · Musculoskeletal System' }
    };
    const map1012 = {
      '04': { id: 'L5', label: '05 · Cardiac Cycle & Excitation-Contraction' },
      '05': { id: 'L1', label: '01 · Electrochemical Signals & Action Potential' },
      '06': { id: 'L3', label: '03 · Thermoregulation & Skin Heat Exchange' }
    };
    if (mapU[itemId]) {
      out.push({
        course: 'medu1110',
        tag: 'MEDU1110 · Gross Anatomy',
        label: mapU[itemId].label,
        href: `/medu1110/#unit/${mapU[itemId].id}?from=medu1131:${itemId}`,
        why: 'Connect the microscopic tissue features to macroscopic organ anatomy.'
      });
    }
    if (map1012[itemId]) {
      out.push({
        course: 'medf1012',
        tag: 'MEDF1012 · Physiology',
        label: map1012[itemId].label,
        href: `/medf1012/#lecture/${map1012[itemId].id}?from=medu1131:${itemId}`,
        why: 'Understand how this tissue executes its physiological role.'
      });
    }
    return out;
  }
  if (courseId === 'medf1041') {
    const out = [];
    if (itemId === 'L4') {
      out.push(
        {
          course: 'medf1012',
          tag: 'MEDF1012 · Physiology',
          label: '05 · Cardiac Cycle, PV-Loop & Baroreceptors',
          href: `/medf1012/#lecture/L5?from=medf1041:L4`,
          why: 'Links bedside BP categories, pulse sites, and SpO₂ readings to underlying cardiovascular physiology.'
        },
        {
          course: 'medu1110',
          tag: 'MEDU1110 · Gross Anatomy',
          label: '02 · Cardiovascular System',
          href: `/medu1110/#unit/02?from=medf1041:L4`,
          why: 'Review brachial, radial, and apical surface landmarks on the 3D body.'
        }
      );
    } else if (itemId === 'L5') {
      out.push({
        course: 'medf1010',
        tag: 'MEDF1010 · Molecular/Cellular',
        label: 'L12 · Biology of Blood Cells & Haemostasis',
        href: `/medf1010/#lecture/L12?from=medf1041:L5`,
        why: 'Understand why blood-invigorating Chinese herbs potentiate warfarin bleeding risk.'
      });
    } else if (itemId === 'L7') {
      out.push(
        {
          course: 'medu1110',
          tag: 'MEDU1110 · Gross Anatomy',
          label: '01 · Respiratory System',
          href: `/medu1110/#unit/01?from=medf1041:L7`,
          why: 'Connect airway patency maneuvers and rescue breaths to upper airway anatomy.'
        },
        {
          course: 'medf1012',
          tag: 'MEDF1012 · Physiology',
          label: '05 · Cardiac Cycle & Hemodynamics',
          href: `/medf1012/#lecture/L5?from=medf1041:L7`,
          why: 'See why full chest recoil restores venous return and myocardial perfusion during CPR.'
        }
      );
    }
    return out;
  }
  if (courseId === 'medu1140') {
    const out = [];
    if (['M1', 'M2', 'M3', 'M5', 'M7'].includes(itemId)) {
      out.push({
        course: 'medf1041',
        tag: 'MEDF1041 · Interprofessional Healthcare',
        label: itemId === 'M7' ? '03 · Communication & SBAR Handover' : '05 · Patient Safety & Clinical Care',
        href: `/medf1041/#lecture/${itemId === 'M7' ? 'L3' : 'L5'}?from=medu1140:${itemId}`,
        why: 'Pairs bioethical reasoning with real-world clinical communication and patient safety.'
      });
    }
    return out;
  }
  if (courseId === 'ugea1881') {
    const out = [];
    if (['L1', 'L5'].includes(itemId)) {
      out.push({
        course: 'medf1041',
        tag: 'MEDF1041 · Interprofessional Healthcare',
        label: '05 · TCM & Western Medicine Integration',
        href: `/medf1041/#lecture/L5?from=ugea1881:${itemId}`,
        why: 'Connects Chinese herbal formulation & CM/WM comparison to herb–drug safety (e.g. warfarin).'
      });
    }
    return out;
  }
  if (courseId === 'medf1042') {
    return [
      {
        course: 'medf1041',
        tag: 'MEDF1041 · Interprofessional Healthcare I',
        label: '01–08 · Term 1 Foundations',
        href: '/medf1041/#overview',
        why: 'Directly precedes MEDF1042 in teamwork, communication, patient safety & clinical skills.'
      },
      {
        course: 'medu1140',
        tag: 'MEDU1140 · Bioethics I',
        label: '01 · Four Principles & Ethical Analysis',
        href: '/medu1140/#lecture/M1',
        why: 'Provides the principlist framework used in MEDF1042 Subunit I & II discussions.'
      }
    ];
  }
  return [];
}
