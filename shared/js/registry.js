// Central Course Registry & Macro <-> Micro Cross-Course Bridges
export const COURSES = [
  {
    id: 'medu1110',
    code: 'MEDU1110',
    title: 'Systemic Anatomy',
    term: 'Year 1 · Term 1 (2026–27)',
    path: '/medu1110/',
    accent: '#145E6E',
    status: 'active',
    examSummary: 'Midterm 20% (25 MCQ + 1 SAQ) · Final 80% (60 MCQ + 4 SAQ)',
    description: '8 organ systems (00–07), practical specimen checklists, 3D Z-Anatomy atlas with clipping slicer, 8 organ simulators & 3D Recall.',
    storageKey: 'med_progress_v2_medu1110',
    legacyKey: 'medu1110_platform_v1'
  },
  {
    id: 'medf1010',
    code: 'MEDF1010',
    title: 'Health Sciences I',
    term: 'Year 1 · Term 1 (2026–27)',
    path: '/medf1010/',
    accent: '#6B2146',
    status: 'active',
    examSummary: 'Final: 60 MCQ (L01–L05: 11, L06–L12: 49) + 4×10-mark SAQ (L06–L12)',
    description: '12 molecular & cellular lectures, 3 SAQ tutorials, ~991+ FSRS drill items, 16 3D molecular scenes, 4 2D labs & 12 Mastery Studios.',
    storageKey: 'med_progress_v2_medf1010',
    legacyKey: 'medf1010_study_bench_v1'
  },
  {
    id: 'medf1020',
    code: 'MEDF1020',
    title: 'Health Sciences II',
    term: 'Year 1 · Term 2 (Planned)',
    path: '/medf1020/',
    accent: '#2A6F55',
    status: 'planned',
    examSummary: 'Physiology, GI, Endocrine & Reproduction',
    description: 'Ready for Term 2 expansion using the shared MED shell, FSRS-4.5 engine, and cross-course links.'
  },
  {
    id: 'medu1120',
    code: 'MEDU1120',
    title: 'Cells & Tissues',
    term: 'Year 1 · Term 2 (Planned)',
    path: '/medu1120/',
    accent: '#8E5B13',
    status: 'planned',
    examSummary: 'Histology & Tissue Organization',
    description: 'Ready for Term 2 histology slides, microscopy atlas, and FSRS-4.5 drills.'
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
    return CROSS_LINKS.filter(l => l.medu.unit === itemId);
  }
  if (courseId === 'medf1010') {
    return CROSS_LINKS.filter(l => l.medf.topic === itemId);
  }
  return CROSS_LINKS;
}
