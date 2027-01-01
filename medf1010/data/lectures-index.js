// Unified MEDF1010 Lectures Index + 2026-27 Enrichments (Exam Breakdown, Tutorials, Senior Tips, Tables, SVGs, Native 3D/2D)
import { TOPICS, LEARN_CONCEPTS, MINDMAP_TREES } from './lecture-core.js';
import { LECTURES as ATLAS_LECTURES } from '../atlas/src/data/lectures.js';
import { LECTURE_SECTIONS } from './lecture-notes.js';

const ATLAS_BY_ID = Object.fromEntries(ATLAS_LECTURES.map(a => [a.id, a]));

const LECTURE_META = {
  L1: {
    lab2d: { id: 'BloodBufferLab', label: 'Blood Buffer 2D Lab' },
    scenes: [{ ch: 'L01', lab: 'L01_water', label: 'Water H-Bonds & Proton Hopping' }],
    figures: [{ src: './assets/figures/l01_buffer.svg', w: 960, h: 540, caption: 'Open Bicarbonate Buffer System: Lungs (PaCO₂) & Kidneys (HCO₃⁻ / H⁺)' }],
    seniorTips: ['Open bicarbonate buffer works at pH 7.4 despite pKa 6.1 because lungs blow off CO₂ and kidneys regulate HCO₃⁻.'],
    cutWatch: 'Focus on physiological buffer & proton hopping; skip memorizing obscure pKa tables.'
  },
  L2: {
    scenes: [
      { ch: 'L02', lab: 'L02_folding', label: '1°–4° Protein Folding' },
      { ch: 'L02', lab: 'L02_hb', label: 'Hemoglobin HbA vs Sickle HbS' }
    ],
    figures: [{ src: './assets/figures/l02_hbs.svg', w: 960, h: 540, caption: 'Protein Folding Levels (1°→4°) & HbA vs. Sickle Cell HbS' }],
    tutorialCase: {
      title: 'Tutorial 1: Sickle Cell Anemia (HbS) & Prion Disease (CJD)',
      body: 'Glu6Val (hydrophilic → hydrophobic) on β-globin creates a sticky hydrophobic patch in deoxy-HbS → polymerizes into fibers → rigid sickled RBCs → vaso-occlusion & hemolysis. Prions: α-helix → β-sheet misfolding.'
    },
    seniorTips: ['Proline breaks α-helices (no amide H for H-bonding); Cysteine forms covalent disulfide bonds.']
  },
  L3: {
    lab2d: { id: 'EnzymeKineticsLab', label: 'Enzyme Kinetics 2D Lab' },
    scenes: [{ ch: 'L03', lab: 'L03_enzyme', label: 'Enzyme Catalysis & Inhibition' }],
    figures: [{ src: './assets/figures/l03_kinetics.svg', w: 960, h: 540, caption: 'Enzyme Kinetics: Michaelis–Menten & Lineweaver–Burk Inhibition Curves' }],
    tutorialCase: {
      title: 'Tutorial 2: Alcohol Dehydrogenase & Lineweaver-Burk',
      body: 'Ethanol treats methanol poisoning via competitive inhibition (higher affinity / lower Km for ADH). Competitive: Km↑, Vmax unchanged; Non-competitive: Km unchanged, Vmax↓.'
    },
    seniorTips: ['Enzymes lower activation energy (ΔG‡) without altering ΔG or equilibrium.']
  },
  L4: {
    scenes: [{ ch: 'L04', lab: 'L04_carbs', label: 'Glucose, Glycogen & Cellulose' }],
    figures: [{ src: './assets/figures/l04_polysaccharides.svg', w: 960, h: 540, caption: 'Glycogen (α-1,4 / α-1,6 Branched) vs. Cellulose (β-1,4 Linear Fiber)' }],
    seniorTips: ['Glycogen: α-1,4 + α-1,6 branches (compact energy store). Cellulose: β-1,4 linear chains (indigestible dietary fiber).']
  },
  L5: {
    scenes: [{ ch: 'L05', lab: 'L05_mito', label: 'Mitochondrial ETC & ATP Synthase' }],
    figures: [{ src: './assets/figures/l05_etc.jpg', w: 1663, h: 1153, caption: 'Electron Transport Chain, ATP Synthase & Cyanide Inhibition (S05 p.21)' }],
    seniorTips: ['Cyanide blocks Complex IV (cytochrome c oxidase); Uncouplers (DNP/UCP1) dissipate H⁺ gradient as heat without stopping O₂ consumption.']
  },
  L6: {
    scenes: [{ ch: 'L06', lab: 'L06_lipo', label: 'Chylomicron → VLDL → LDL → HDL' }],
    figures: [{ src: './assets/figures/l06_lipo.jpg', w: 1624, h: 997, caption: 'Properties of Lipoprotein Classes (S06 p.20)' }],
    seniorTips: ['2025–26 SAQ1: Familial Hypercholesterolemia = defective LDL receptor → high LDL (cholesterol-rich, lower density than HDL) → tendon/knee xanthomas; Statins competitively inhibit HMG-CoA reductase.']
  },
  L7: {
    scenes: [
      { ch: 'L07', lab: 'L07_membrane', label: 'Fluid Mosaic Bilayer' },
      { ch: 'L07', lab: 'L07_cell', label: '3D Eukaryotic Cell Explorer' }
    ],
    figures: [{ src: './assets/figures/l07_mem.jpg', w: 1310, h: 903, caption: 'Integral vs. Peripheral Membrane Proteins (S07 p.10)' }],
    seniorTips: ['Cholesterol acts as a bidirectional fluidity buffer: prevents tight packing at low temp, restrains acyl chains at high temp.']
  },
  L8: {
    scenes: [
      { ch: 'L08', lab: 'L08_secretory', label: 'Secretory Pathway & I-Cell Disease' },
      { ch: 'L08', lab: 'L08_kinesin', label: 'Kinesin Walking on Microtubule' }
    ],
    figures: [{ src: './assets/figures/l08_secretory.svg', w: 960, h: 540, caption: 'Secretory Pathway, M6P Lysosomal Tagging & I-Cell Disease' }],
    seniorTips: ['I-Cell Disease: defective GlcNAc phosphotransferase → no Mannose-6-Phosphate (M6P) tag → lysosomal enzymes secreted extracellularly instead of targeted to lysosomes.']
  },
  L9: {
    lab2d: { id: 'CellCycleLab', label: 'Cell Cycle & Cyclin-CDK Lab' },
    scenes: [{ ch: 'L09', lab: 'L09_dna', label: 'DNA Replication & Cell Cycle' }],
    figures: [{ src: './assets/figures/l09_cdk.jpg', w: 585, h: 817, caption: 'Cyclin–CDK Central Control Complex (S09 p.36)' }],
    tutorialCase: {
      title: 'Tutorial 3: Breast Cancer & Vincristine',
      body: 'Vincristine inhibits microtubule polymerization → arrests cells in G2/M (mitotic spindle checkpoint) → increases sub-G1 apoptotic fraction.'
    },
    seniorTips: ['2026–27 Mock SAQ2: Cyclin levels oscillate across phases while CDK levels remain constant; Cyclin-CDK phosphorylates Rb to release E2F for G1→S transition.']
  },
  L10: {
    scenes: [{ ch: 'L11', lab: 'L11_signaling', label: 'GPCR (β-Adrenergic) vs RTK (Insulin)' }],
    figures: [{ src: './assets/figures/l10_gpcr.jpg', w: 1422, h: 1283, caption: 'Beta-Adrenergic GPCR → Gs → cAMP Pathway (S11 p.27)' }],
    seniorTips: ['β-Adrenergic = 7-TM GPCR → Gs → Adenylyl cyclase → cAMP → PKA. Insulin = RTK dimer → autophosphorylation → IRS-1 → PI3K/Akt (GLUT4 translocation) & Ras/MAPK.']
  },
  L11: {
    scenes: [{ ch: 'L10', lab: 'L10_visual', label: 'Vitamin A Rhodopsin Visual Cycle' }],
    figures: [{ src: './assets/figures/l11_iron.jpg', w: 1344, h: 756, caption: 'Intestinal Iron Absorption (DMT1 / Ferroportin) & Hepcidin Regulation' }],
    seniorTips: [
      'Hepcidin (from liver) degrades basolateral Ferroportin to block iron absorption; HAMP loss-of-function → hemochromatosis.',
      'Fat-soluble (A, D, E, K) vs Water-soluble (B-complex, C): B12 requires Intrinsic Factor from gastric parietal cells.'
    ]
  },
  L12: {
    scenes: [
      { ch: 'L12', lab: 'L12_clot', label: 'Haemostasis & Fibrin Clot' },
      { ch: 'L12', lab: 'L12_immune', label: 'Antibodies & Immune Hunt' }
    ],
    figures: [{ src: './assets/figures/l12_platelet.jpg', w: 1013, h: 673, caption: 'Platelet Adhesion & Activation at Damaged Vessel (S12 p.22)' }],
    seniorTips: ['Plasma = ~92% water + ~7% proteins (Albumin for oncotic pressure, Globulins for immunity/transport, Fibrinogen for clotting).']
  }
};

export const LECTURES = TOPICS.map(t => {
  const concept = LEARN_CONCEPTS.find(c => c.topicId === t.id) || {};
  const meta = LECTURE_META[t.id] || {};
  const atlasId = t.id === 'L10' ? 'L11' : t.id === 'L11' ? 'L10' : t.code;
  const atlas = ATLAS_BY_ID[atlasId] || {};
  const tables = [
    ...(atlas.table ? [atlas.table] : []),
    ...(atlas.tables || [])
  ];
  return {
    ...t,
    concept,
    mindmap: MINDMAP_TREES[t.id] || null,
    sections: LECTURE_SECTIONS[t.id] || [],
    tables,
    diagramTitle: atlas.diagramTitle || null,
    diagramSvg: atlas.diagramSvg || null,
    ...meta
  };
});

export const LECTURES_BY_ID = Object.fromEntries(LECTURES.map(l => [l.id, l]));
