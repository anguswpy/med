// Unified MEDF1010 Lectures Index + 2026-27 Enrichments (Exam Breakdown, Tutorials, Senior Tips, 3D/2D Assist Tools)
import { TOPICS, LEARN_CONCEPTS, MINDMAP_TREES } from './extracted-bench.js';

const LECTURE_META = {
  L1: {
    studio: './01/',
    lab2d: { id: 'BloodBufferLab', label: 'Blood Buffer 2D Lab' },
    scenes: [{ id: 'water', label: 'Water H-Bonds & Proton Hopping' }],
    seniorTips: ['Open bicarbonate buffer works at pH 7.4 despite pKa 6.1 because lungs blow off CO₂ and kidneys regulate HCO₃⁻.'],
    cutWatch: 'Focus on physiological buffer & proton hopping; skip memorizing obscure pKa tables.'
  },
  L2: {
    studio: './02/',
    scenes: [
      { id: 'protein', label: '1°–4° Protein Folding' },
      { id: 'hemoglobin', label: 'Hemoglobin HbA vs Sickle HbS' }
    ],
    tutorialCase: {
      title: 'Tutorial 1: Sickle Cell Anemia (HbS) & Prion Disease (CJD)',
      body: 'Glu6Val (hydrophilic → hydrophobic) on β-globin creates a sticky hydrophobic patch in deoxy-HbS → polymerizes into fibers → rigid sickled RBCs → vaso-occlusion & hemolysis. Prions: α-helix → β-sheet misfolding.'
    },
    seniorTips: ['Proline breaks α-helices (no amide H for H-bonding); Cysteine forms covalent disulfide bonds.']
  },
  L3: {
    studio: './03/',
    lab2d: { id: 'EnzymeKineticsLab', label: 'Enzyme Kinetics 2D Lab' },
    scenes: [{ id: 'biocatalysis', label: 'Enzyme Catalysis & Inhibition' }],
    tutorialCase: {
      title: 'Tutorial 2: Alcohol Dehydrogenase & Lineweaver-Burk',
      body: 'Ethanol treats methanol poisoning via competitive inhibition (higher affinity / lower Km for ADH). Competitive: Km↑, Vmax unchanged; Non-competitive: Km unchanged, Vmax↓.'
    },
    seniorTips: ['Enzymes lower activation energy (ΔG‡) without altering ΔG or equilibrium.']
  },
  L4: {
    studio: './04/',
    scenes: [{ id: 'carbs', label: 'Glucose, Glycogen & Cellulose' }],
    seniorTips: ['Glycogen: α-1,4 + α-1,6 branches (compact energy store). Cellulose: β-1,4 linear chains (indigestible dietary fiber).']
  },
  L5: {
    studio: './05/',
    scenes: [{ id: 'mitochondria', label: 'Mitochondrial ETC & ATP Synthase' }],
    seniorTips: ['Cyanide blocks Complex IV (cytochrome c oxidase); Uncouplers (DNP/UCP1) dissipate H⁺ gradient as heat without stopping O₂ consumption.']
  },
  L6: {
    studio: './06/',
    lab2d: { id: 'LipoproteinLab', label: 'Lipoprotein Size & Density Lab' },
    scenes: [{ id: 'lipoprotein', label: 'Chylomicron → VLDL → LDL → HDL' }],
    seniorTips: ['2025–26 SAQ1: Familial Hypercholesterolemia = defective LDL receptor → high LDL (cholesterol-rich, lower density than HDL) → tendon/knee xanthomas; Statins competitively inhibit HMG-CoA reductase.']
  },
  L7: {
    studio: './07/',
    scenes: [
      { id: 'membrane', label: 'Fluid Mosaic Bilayer' },
      { id: 'cell', label: '3D Eukaryotic Cell Explorer' }
    ],
    seniorTips: ['Cholesterol acts as a bidirectional fluidity buffer: prevents tight packing at low temp, restrains acyl chains at high temp.']
  },
  L8: {
    studio: './08/',
    scenes: [
      { id: 'secretory', label: 'Secretory Pathway & I-Cell Disease' },
      { id: 'kinesin', label: 'Kinesin Walking on Microtubule' }
    ],
    seniorTips: ['I-Cell Disease: defective GlcNAc phosphotransferase → no Mannose-6-Phosphate (M6P) tag → lysosomal enzymes secreted extracellularly instead of targeted to lysosomes.']
  },
  L9: {
    studio: './09/',
    lab2d: { id: 'CellCycleLab', label: 'Cell Cycle & Cyclin-CDK Lab' },
    scenes: [{ id: 'dna', label: 'DNA Replication & Cell Cycle' }],
    tutorialCase: {
      title: 'Tutorial 3: Breast Cancer & Vincristine',
      body: 'Vincristine inhibits microtubule polymerization → arrests cells in G2/M (mitotic spindle checkpoint) → increases sub-G1 apoptotic fraction.'
    },
    seniorTips: ['2026–27 Mock SAQ2: Cyclin levels oscillate across phases while CDK levels remain constant; Cyclin-CDK phosphorylates Rb to release E2F for G1→S transition.']
  },
  L10: {
    studio: './11/', // Note: folder 11/ is Cell Signaling
    scenes: [{ id: 'signaling', label: 'GPCR (β-Adrenergic) vs RTK (Insulin)' }],
    seniorTips: ['Colman ’30: β-Adrenergic = 7-TM GPCR → Gs → Adenylyl cyclase → cAMP → PKA. Insulin = RTK dimer → autophosphorylation → IRS-1 → PI3K/Akt (GLUT4 translocation) & Ras/MAPK.']
  },
  L11: {
    studio: './10/', // Note: folder 10/ is Minerals & Vitamins
    scenes: [{ id: 'visual', label: 'Vitamin A Rhodopsin Visual Cycle' }],
    seniorTips: [
      'Jeff ’30 & Colman ’30: Hepcidin (from liver) degrades basolateral Ferroportin to block iron absorption; HAMP loss-of-function → hemochromatosis.',
      'Fat-soluble (A, D, E, K) vs Water-soluble (B-complex, C): B12 requires Intrinsic Factor from gastric parietal cells.'
    ]
  },
  L12: {
    studio: './12/',
    scenes: [
      { id: 'clotting', label: 'Haemostasis & Fibrin Clot' },
      { id: 'immune', label: 'Antibodies & Immune Hunt' }
    ],
    seniorTips: ['Plasma = ~92% water + ~7% proteins (Albumin for oncotic pressure, Globulins for immunity/transport, Fibrinogen for clotting).']
  }
};

export const LECTURES = TOPICS.map(t => {
  const concept = LEARN_CONCEPTS.find(c => c.topicId === t.id) || {};
  const meta = LECTURE_META[t.id] || {};
  return {
    ...t,
    concept,
    mindmap: MINDMAP_TREES[t.id] || null,
    ...meta
  };
});

export const LECTURES_BY_ID = Object.fromEntries(LECTURES.map(l => [l.id, l]));
