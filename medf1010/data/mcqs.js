// CUHK MEDF1010 — 60 Exam-Authentic 5-Option (A–E) MCQs aligned to 2026–27 Blueprint & Past Papers
export const MEDF_MCQS = [
  // L01: The Ingredients of Life (2 MCQs)
  {
    id: 'MEDF-MCQ-01',
    topicId: 'L1',
    prompt: 'Proton hopping explains:',
    options: [
      'the formation of covalent bonds between hydrogen and oxygen in a water molecule.',
      'the formation of hydrogen bonds between water molecules.',
      'the translocation of hydrogen ions through the hydrogen bond network between water molecules.',
      'why sodium can be dissolved in water.',
      'why water has a low conductivity.'
    ],
    answer: 2,
    source: '2026–27 Mock Exam Q2',
    model: {
      core: 'Proton hopping rapidly translocates H+ across the hydrogen-bond network between water molecules faster than simple diffusion of Na+ or K+.',
      mechanism: 'Adjacent water molecules swap covalent O–H and hydrogen bonds, relaying a proton charge down the chain.'
    }
  },
  {
    id: 'MEDF-MCQ-02',
    topicId: 'L1',
    prompt: 'Why is the blood bicarbonate buffer system (CO2 + H2O ⇌ H2CO3 ⇌ H+ + HCO3-) far more effective at stabilizing blood pH around 7.4 than a closed chemical buffer with pKa 6.1?',
    options: [
      'It is an open system coupled to pulmonary CO2 exhalation and renal HCO3-/H+ regulation.',
      'Bicarbonate ions covalently bind all metabolic acids in plasma.',
      'Hemoglobin converts carbonic acid directly into ATP.',
      'Its pKa shifts automatically to 7.4 inside erythrocytes.',
      'Carbon dioxide is completely insoluble in alveolar air.'
    ],
    answer: 0,
    source: 'Revision 2026 · L01',
    model: {
      core: 'The bicarbonate buffer is an open physiological system: lungs adjust Pco2 via ventilation and kidneys reabsorb/regenerate HCO3- and excrete H+.',
      mechanism: 'In metabolic acidosis (e.g., DKA), hyperventilation blows off CO2 to pull the equilibrium left and raise pH.'
    }
  },

  // L02: Amino Acids & Proteins (2 MCQs)
  {
    id: 'MEDF-MCQ-03',
    topicId: 'L2',
    prompt: 'Which of the following elements is absent in proteinogenic amino acids?',
    options: ['Carbon', 'Hydrogen', 'Oxygen', 'Phosphorus', 'Sulphur'],
    answer: 3,
    source: '2026–27 Mock Exam Q1',
    model: {
      core: 'Standard proteinogenic amino acids contain C, H, O, N, and S (in cysteine and methionine), but NOT phosphorus.',
      mechanism: 'Phosphate groups are added post-translationally (e.g., phosphorylation of Ser/Thr/Tyr), not as part of the free amino acid.'
    }
  },
  {
    id: 'MEDF-MCQ-04',
    topicId: 'L2',
    prompt: 'Which of the following mutations within an α-helical part of a protein would MOST likely give rise to a disruption of the α-helix structure?',
    options: [
      'Alanine → Serine',
      'Arginine → Lysine',
      'Aspartate → Glutamate',
      'Glutamate → Proline',
      'Phenylalanine → Valine'
    ],
    answer: 3,
    source: '2026–27 Mock Exam Q3',
    model: {
      core: 'Proline is an α-helix breaker because its rigid cyclic pyrrolidine ring restricts backbone rotation and lacks an amide N–H hydrogen donor.',
      mechanism: 'Without an amide hydrogen, proline cannot form the stabilizing i to i+4 intra-helical hydrogen bond.'
    }
  },

  // L03: Biocatalysis & Enzyme Kinetics (2 MCQs)
  {
    id: 'MEDF-MCQ-05',
    topicId: 'L3',
    prompt: 'The treatment with ethanol is useful for methanol poisoning because:',
    options: [
      'ethanol binds to alcohol dehydrogenase irreversibly.',
      'ethanol has lower affinity to alcohol dehydrogenase than methanol.',
      'ethanol has much lower Km to alcohol dehydrogenase than methanol.',
      'ethanol is cheaper.',
      'ethanol converts formaldehyde directly to glucose.'
    ],
    answer: 2,
    source: '2026–27 Mock Exam Q5',
    model: {
      core: 'Ethanol acts as a competitive inhibitor with a much lower Km (higher affinity) for alcohol dehydrogenase than methanol.',
      mechanism: 'Ethanol outcompetes methanol at the active site, preventing formation of toxic formaldehyde and formic acid.'
    }
  },
  {
    id: 'MEDF-MCQ-06',
    topicId: 'L3',
    prompt: 'Which of the following about competitive inhibition of enzymes is CORRECT assuming the enzyme follows the Michaelis–Menten model?',
    options: [
      'Km is unchanged because Km is a constant.',
      'Vmax is unchanged while apparent Km increases.',
      'Km decreases while Vmax is unchanged.',
      'Both Km and Vmax are unchanged.',
      'Both Km and Vmax decrease.'
    ],
    answer: 1,
    ppYears: ['20-21 Q35'],
    source: 'Past Paper 2020–21 Q35',
    model: {
      core: 'Competitive inhibitors bind reversibly to the active site, raising apparent Km without altering Vmax.',
      mechanism: 'Adding saturating substrate outcompetes the inhibitor so maximal velocity (Vmax) can still be reached.'
    }
  },

  // L04: Carbohydrates & Derivatives (2 MCQs)
  {
    id: 'MEDF-MCQ-07',
    topicId: 'L4',
    prompt: 'Which of the following statements about glycogen is CORRECT?',
    options: [
      'It contains only one kind of glycosidic linkage, namely α-1,4-glycosidic bond.',
      'It is the major carbohydrate in the human diet.',
      'Glycogen can be digested by α-amylases in the human digestive system.',
      'Glycogen contains two types of molecules, namely amylose and amylopectin.',
      'Muscle glycogen contributes significantly to blood glucose level during fasting.'
    ],
    answer: 2,
    source: '2026–27 Mock Exam Q6',
    model: {
      core: 'Glycogen is a branched polymer (α-1,4 and α-1,6 bonds) digested by α-amylases; only liver glycogen maintains fasting blood glucose.',
      mechanism: 'Amylose + amylopectin describe plant starch, not animal glycogen.'
    }
  },
  {
    id: 'MEDF-MCQ-08',
    topicId: 'L4',
    prompt: 'Which of the following statements about glycogenesis is CORRECT?',
    options: [
      'To break down glycogen and form glucose in liver and muscle.',
      'To break down glycerol and form pyruvate in liver and muscle.',
      'To build up glucose from non-carbohydrate precursors in liver and kidney.',
      'To build up glucose from alanine in liver and muscle.',
      'To build up glycogen from glucose in liver and muscle.'
    ],
    answer: 4,
    source: '2026–27 Mock Exam Q7',
    model: {
      core: 'Glycogenesis is the synthesis of glycogen from glucose in liver and skeletal muscle (stimulated by insulin).',
      mechanism: 'Do not confuse glycogenesis (glycogen synthesis) with gluconeogenesis (glucose synthesis from non-carbohydrate precursors in liver/kidney).'
    }
  },

  // L05: Bioenergetics & Metabolism (3 MCQs)
  {
    id: 'MEDF-MCQ-09',
    topicId: 'L5',
    prompt: 'Anabolic pathways involve the input of reducing power for the biosynthesis of certain molecules. Such reducing power is usually supplied in the form of:',
    options: ['acetyl CoA', 'ATP', 'Citrate', 'NADPH', 'ribose'],
    answer: 3,
    source: '2026–27 Mock Exam Q8',
    model: {
      core: 'NADPH (generated largely by the pentose phosphate pathway) supplies reducing power for anabolic biosynthesis such as fatty acid synthesis.',
      mechanism: 'NADH is primarily oxidized in the mitochondrial ETC for ATP production.'
    }
  },
  {
    id: 'MEDF-MCQ-10',
    topicId: 'L5',
    prompt: 'Which of the following enzymes converts pyruvate into acetyl-CoA in mitochondria?',
    options: [
      'Phosphoglycerate kinase',
      'Enolase',
      'Pyruvate kinase',
      'Pyruvate dehydrogenase',
      'Pyruvate carboxylase'
    ],
    answer: 3,
    ppYears: ['20-21 Q1'],
    source: 'Past Paper 2020–21 Q1',
    model: {
      core: 'Pyruvate dehydrogenase (PDH) catalyzes irreversible oxidative decarboxylation of pyruvate to acetyl-CoA in the mitochondrial matrix.',
      mechanism: 'Produces 1 NADH and 1 CO2 per pyruvate, linking glycolysis to the Krebs cycle.'
    }
  },
  {
    id: 'MEDF-MCQ-11',
    topicId: 'L5',
    prompt: 'Which of the following derives free energy for the synthesis of ATP by ATP synthase?',
    options: [
      'Proton gradient across the inner mitochondrial membrane',
      'Proton gradient across the outer mitochondrial membrane',
      'Substrate-level phosphorylation across the inner mitochondrial membrane',
      'Substrate-level phosphorylation across the outer mitochondrial membrane',
      'Oxidative decarboxylation across the inner mitochondrial membrane'
    ],
    answer: 0,
    ppYears: ['20-21 Q2'],
    source: 'Past Paper 2020–21 Q2',
    model: {
      core: 'Complexes I, III, and IV pump H+ across the inner mitochondrial membrane to build the electrochemical proton gradient driving ATP synthase.',
      mechanism: 'Complex II (succinate dehydrogenase) transfers electrons from FADH2 to CoQ without pumping protons.'
    }
  },

  // L06: Lipids & Derivatives (7 MCQs)
  {
    id: 'MEDF-MCQ-12',
    topicId: 'L6',
    prompt: 'Statin is a competitive inhibitor of:',
    options: [
      'HMG-CoA dehydrogenase',
      'HMG-CoA hydratase',
      'HMG-CoA isomerase',
      'HMG-CoA reductase',
      'HMG-CoA synthase'
    ],
    answer: 3,
    ppYears: ['20-21 Q6'],
    source: 'Past Paper 2020–21 Q6',
    model: {
      core: 'Statins competitively inhibit HMG-CoA reductase, the rate-limiting enzyme of hepatic cholesterol biosynthesis.',
      mechanism: 'Lower intracellular cholesterol upregulates hepatic LDL receptors, clearing LDL from plasma.'
    }
  },
  {
    id: 'MEDF-MCQ-13',
    topicId: 'L6',
    prompt: 'Which plasma lipoprotein has the HIGHEST protein-to-lipid ratio and the SMALLEST particle diameter?',
    options: ['Chylomicron', 'VLDL', 'IDL', 'LDL', 'HDL'],
    answer: 4,
    source: 'Revision 2026 · L06',
    model: {
      core: 'Lipoprotein density is directly proportional to protein content and inversely proportional to size and lipid content.',
      mechanism: 'Order from largest/lowest density to smallest/highest density: Chylomicron → VLDL → IDL → LDL → HDL.'
    }
  },
  {
    id: 'MEDF-MCQ-14',
    topicId: 'L6',
    prompt: 'How is cytosolic fatty acid synthesis supplied with acetyl-CoA from the mitochondrial matrix?',
    options: [
      'Acetyl-CoA diffuses freely across the inner mitochondrial membrane.',
      'Acetyl-CoA combines with oxaloacetate to form citrate, which is exported and cleaved by citrate lyase.',
      'Carnitine shuttles acetyl-CoA directly out of the matrix for fatty acid synthesis.',
      'Pyruvate dehydrogenase exports acetyl-CoA via porins.',
      'Malonyl-CoA carries acetyl groups across the outer membrane.'
    ],
    answer: 1,
    source: 'Revision 2026 · L06',
    model: {
      core: 'The citrate shuttle exports mitochondrial acetyl-CoA (as citrate) to the cytosol, where ATP-citrate lyase regenerates acetyl-CoA + OAA.',
      mechanism: 'The inner mitochondrial membrane is impermeable to acetyl-CoA.'
    }
  },
  {
    id: 'MEDF-MCQ-15',
    topicId: 'L6',
    prompt: 'Complete β-oxidation of one molecule of palmitate (C16 saturated fatty acid) in the mitochondrial matrix yields:',
    options: [
      '8 acetyl-CoA, 7 FADH2, and 7 NADH',
      '8 acetyl-CoA, 8 FADH2, and 8 NADH',
      '7 acetyl-CoA, 7 FADH2, and 7 NADH',
      '16 acetyl-CoA, 7 FADH2, and 7 NADH',
      '8 acetyl-CoA, 7 NADPH, and 7 FADH2'
    ],
    answer: 0,
    source: 'Revision 2026 · L06',
    model: {
      core: 'C16 palmitate undergoes 7 cycles of β-oxidation, generating 8 acetyl-CoA, 7 FADH2, and 7 NADH.',
      mechanism: 'Each cycle has 4 steps: dehydrogenase (FADH2), hydratase, dehydrogenase (NADH), and thiolase (acetyl-CoA).'
    }
  },
  {
    id: 'MEDF-MCQ-16',
    topicId: 'L6',
    prompt: 'Why does uncontrolled Type 1 diabetes mellitus lead to excessive ketogenesis in the liver?',
    options: [
      'Insulin excess activates hepatic fatty acid synthesis.',
      'Active gluconeogenesis depletes oxaloacetate, shunting excess acetyl-CoA from β-oxidation into ketone bodies.',
      'Chylomicrons directly convert into acetoacetate in plasma.',
      'Citrate lyase is hyperactivated by glucagon.',
      'Muscle glycogenolysis floods the liver with pyruvate.'
    ],
    answer: 1,
    source: 'Revision 2026 · L06',
    model: {
      core: 'During insulin deficiency, lipolysis and hepatic β-oxidation surge while gluconeogenesis consumes OAA, diverting acetyl-CoA to ketogenesis.',
      mechanism: 'Ketone bodies are acidic, consuming HCO3- and causing diabetic ketoacidosis (DKA).'
    }
  },
  {
    id: 'MEDF-MCQ-17',
    topicId: 'L6',
    prompt: 'A patient with familial hypercholesterolemia develops yellow xanthomas on the knees and tendons. What is the primary lipid accumulated in these lesions?',
    options: [
      'Triacylglycerol from chylomicrons',
      'Free fatty acids bound to albumin',
      'Cholesterol and cholesteryl esters from elevated LDL',
      'Ketone bodies from hepatic ketogenesis',
      'Sphingomyelin from erythrocyte membranes'
    ],
    answer: 2,
    source: '2026–27 Mock Exam Part B Q1',
    model: {
      core: 'Defective LDL receptor-mediated endocytosis causes marked plasma LDL elevation and cholesterol deposition in skin/tendons (xanthomas).',
      mechanism: 'LDL is the primary cholesterol-delivering lipoprotein to peripheral tissues.'
    }
  },
  {
    id: 'MEDF-MCQ-18',
    topicId: 'L6',
    prompt: 'Which structural property allows bile salts to emulsify dietary triacylglycerols in the small intestine?',
    options: [
      'They are purely hydrophobic steroids derived from squalene.',
      'They are amphipathic derivatives of cholesterol with both hydrophilic and hydrophobic faces.',
      'They covalently hydrolyze ester bonds on triacylglycerols.',
      'They are packaged inside chylomicrons in enterocytes.',
      'They convert fatty acids directly into ketone bodies.'
    ],
    answer: 1,
    source: 'Revision 2026 · L06',
    model: {
      core: 'Amphipathic bile salts break large lipid droplets into small micelles, increasing surface area for pancreatic lipase.',
      mechanism: 'Bile salts are synthesized from cholesterol in the liver and stored/concentrated in the gallbladder.'
    }
  },

  // L07: Cell Membrane & Organelles (7 MCQs)
  {
    id: 'MEDF-MCQ-19',
    topicId: 'L7',
    prompt: 'Which of the following statements best describes the plasma membrane?',
    options: [
      'It is freely permeable to all substances.',
      'It is selectively permeable to certain substances.',
      'It is non-permeable to all substances.',
      'It is freely permeable to all ions.',
      'It is non-permeable to urea and carbon dioxide.'
    ],
    answer: 1,
    source: 'Mock Exam 2021 Q7',
    model: {
      core: 'The amphipathic phospholipid bilayer is selectively permeable: small nonpolar gases cross freely, while polar/charged solutes require transporters.',
      mechanism: 'Hydrophobic fatty acyl tails form a barrier against ions and large polar molecules.'
    }
  },
  {
    id: 'MEDF-MCQ-20',
    topicId: 'L7',
    prompt: 'Which of the following molecules is the core component of sphingolipids?',
    options: ['Carbohydrate', 'Ceramide', 'Choline', 'Phosphate group', 'Serine'],
    answer: 1,
    ppYears: ['20-21 Q13'],
    source: 'Past Paper 2020–21 Q13',
    model: {
      core: 'Sphingosine linked to a fatty acid forms ceramide, the core component of all sphingolipids.',
      mechanism: 'Adding a phosphate + head group yields sphingomyelin; adding sugar yields glycosphingolipids.'
    }
  },
  {
    id: 'MEDF-MCQ-21',
    topicId: 'L7',
    prompt: 'Which of the following best describes the mobility of phospholipid molecules in a biological membrane?',
    options: [
      'Lipid molecules move rapidly across the bilayer without enzymes.',
      'Phospholipids flip-flop readily between inner and outer leaflets.',
      'Hydrogen bonds form between the fatty acid tails of phospholipids.',
      'Phospholipids and sphingolipids can rotate and diffuse laterally within a monolayer.',
      'Membrane fluidity always increases linearly as cholesterol increases at all temperatures.'
    ],
    answer: 3,
    ppYears: ['20-21 Q15'],
    source: 'Past Paper 2020–21 Q15',
    model: {
      core: 'Lipids rotate and diffuse laterally rapidly within their own leaflet, whereas transverse flip-flop is very slow without flippases.',
      mechanism: 'Lateral mobility supports the Fluid Mosaic Model.'
    }
  },
  {
    id: 'MEDF-MCQ-22',
    topicId: 'L7',
    prompt: 'Zellweger syndrome is caused by:',
    options: [
      'deficiency of lysosomal acid hydrolases.',
      'deficiency of hexosaminidase A.',
      'defect in biodegradation of ganglioside GM2.',
      'mutation in genes involved in the formation of peroxisomes.',
      'absence of cytosolic ribosomes.'
    ],
    answer: 3,
    ppYears: ['20-21 Q16'],
    source: 'Past Paper 2020–21 Q16',
    model: {
      core: 'Zellweger syndrome is a peroxisomal biogenesis disorder (mutations in PEX genes), impairing very-long-chain fatty acid oxidation.',
      mechanism: 'Tay–Sachs disease (hexosaminidase A deficiency / GM2 accumulation) is a lysosomal storage disorder.'
    }
  },
  {
    id: 'MEDF-MCQ-23',
    topicId: 'L7',
    prompt: 'The rough endoplasmic reticulum is responsible for the synthesis of:',
    options: [
      'cytoplasmic soluble proteins.',
      'lysosomal and secreted proteins.',
      'mitochondrial matrix enzymes.',
      'steroid hormones.',
      'membrane phospholipids.'
    ],
    answer: 1,
    ppYears: ['20-21 Q17'],
    source: 'Past Paper 2020–21 Q17',
    model: {
      core: 'Ribosomes on the Rough ER synthesize secreted, plasma membrane, ER/Golgi, and lysosomal proteins.',
      mechanism: 'Cytosolic and nuclear proteins are synthesized on free cytosolic ribosomes; steroids/lipids are synthesized in Smooth ER.'
    }
  },
  {
    id: 'MEDF-MCQ-24',
    topicId: 'L7',
    prompt: 'Which of the following is the best description of the cytoplasm vs. cytosol?',
    options: [
      'Cytosol includes everything inside the plasma membrane, including the nucleus.',
      'Cytosol is the aqueous intracellular fluid excluding membrane-bound organelles.',
      'Cytosol contains only genomic DNA and histones.',
      'Cytoplasm excludes all membranous organelles.',
      'Cytosol is located inside the mitochondrial matrix.'
    ],
    answer: 1,
    ppYears: ['20-21 Q18'],
    source: 'Past Paper 2020–21 Q18',
    model: {
      core: 'Cytoplasm comprises everything between the plasma membrane and nuclear envelope; cytosol is the fluid phase excluding organelles.',
      mechanism: 'Glycolysis and fatty acid synthesis occur in the cytosol.'
    }
  },
  {
    id: 'MEDF-MCQ-25',
    topicId: 'L7',
    prompt: 'Which organelle is specialized for steroid hormone synthesis, lipid metabolism, and detoxification?',
    options: [
      'Rough endoplasmic reticulum',
      'Smooth endoplasmic reticulum',
      'Nucleolus',
      'Lysosome',
      'Proteasome'
    ],
    answer: 1,
    source: 'Revision 2026 · L07',
    model: {
      core: 'Smooth ER lacks ribosomes and synthesizes fatty acids, phospholipids, and steroid hormones, plus detoxifies drugs in hepatocytes.',
      mechanism: 'Adrenal cortex, Leydig cells, and hepatocytes are rich in Smooth ER.'
    }
  },

  // L08: Cellular Transport & Cytoskeleton (7 MCQs)
  {
    id: 'MEDF-MCQ-26',
    topicId: 'L8',
    prompt: 'Which of the following descriptions about nuclear proteins is CORRECT?',
    options: [
      'They are glycosylated in the Rough ER.',
      'An ER signal sequence is found on the N-terminus of their precursor.',
      'They are synthesized on free ribosomes in the cytoplasm and imported via nuclear pores.',
      'They are transported to the nucleus in clathrin-coated vesicles.',
      'They do not require targeting sequences to enter the nucleus.'
    ],
    answer: 2,
    ppYears: ['20-21 Q19'],
    source: 'Past Paper 2020–21 Q19',
    model: {
      core: 'Nuclear proteins are translated on free cytosolic ribosomes and carry a nuclear localization signal (NLS) for import through nuclear pore complexes.',
      mechanism: 'They do NOT enter the ER–Golgi secretory pathway.'
    }
  },
  {
    id: 'MEDF-MCQ-27',
    topicId: 'L8',
    prompt: 'Transcytosis is a cellular transport mechanism that:',
    options: [
      'transports small ions through protein channels.',
      'involves vesicular endocytosis on one side of a cell and exocytosis on the opposite side.',
      'moves ions through gap junctions between adjacent cells.',
      'moves solutes passively via tight junctions (paracellular).',
      'transports glucose via facilitated diffusion.'
    ],
    answer: 1,
    ppYears: ['20-21 Q20'],
    source: 'Past Paper 2020–21 Q20',
    model: {
      core: 'Transcytosis moves macromolecules across polarized epithelial or endothelial cells via membrane-bound vesicles.',
      mechanism: 'Combines endocytosis at one pole with exocytosis at the opposite pole (e.g., maternal IgG transport).'
    }
  },
  {
    id: 'MEDF-MCQ-28',
    topicId: 'L8',
    prompt: 'In the mannose 6-phosphate (M6P) lysosomal targeting pathway:',
    options: [
      'mannose on lysosomal enzymes is phosphorylated in the Rough ER.',
      'M6P receptors in the trans-Golgi network sort enzymes into clathrin-coated vesicles toward late endosomes.',
      'lysosomal enzymes are delivered directly from Rough ER to lysosomes.',
      'high pH in late endosomes causes dissociation of M6P receptors.',
      'ER signal sequences are cleaved in the trans-Golgi network.'
    ],
    answer: 1,
    source: 'Mock Exam 1920 Q13 · Revision 2026',
    model: {
      core: 'Lysosomal hydrolases receive M6P tags in the cis-Golgi and bind M6P receptors in the trans-Golgi network for clathrin-vesicle delivery to endosomes.',
      mechanism: 'Acidic pH in the late endosome dissociates the enzyme from the M6P receptor, which recycles back to the Golgi.'
    }
  },
  {
    id: 'MEDF-MCQ-29',
    topicId: 'L8',
    prompt: 'Which of the following molecules is the intermediate filament protein characteristic of epithelial cells?',
    options: ['Dynein', 'G-actin', 'Keratin', 'Lamin', 'Vimentin'],
    answer: 2,
    ppYears: ['20-21 Q23'],
    source: 'Past Paper 2020–21 Q23',
    model: {
      core: 'Keratin forms intermediate filaments in epithelial cells; vimentin is mesenchymal and lamins line the inner nuclear envelope.',
      mechanism: 'Intermediate filaments provide mechanical tensile strength without requiring ATP or GTP hydrolysis.'
    }
  },
  {
    id: 'MEDF-MCQ-30',
    topicId: 'L8',
    prompt: 'Which cytoskeletal filament is assembled from tubulin dimers and requires GTP hydrolysis for dynamic instability during mitosis?',
    options: [
      'Microfilaments (F-actin)',
      'Intermediate filaments (keratin)',
      'Microtubules',
      'Nuclear lamins',
      'Collagen fibrils'
    ],
    answer: 2,
    source: 'Revision 2026 · L08',
    model: {
      core: 'Microtubules (~25 nm) are hollow polymers of α/β-tubulin dimers that bind and hydrolyze GTP to drive mitotic spindle assembly.',
      mechanism: 'Actin microfilaments (~7 nm) use ATP, whereas intermediate filaments (~10 nm) use neither ATP nor GTP.'
    }
  },
  {
    id: 'MEDF-MCQ-31',
    topicId: 'L8',
    prompt: 'How do the anticancer drugs Taxol (paclitaxel) and Vincristine arrest dividing tumor cells?',
    options: [
      'Both inhibit actin polymerization at the cleavage furrow.',
      'Taxol stabilizes microtubules (blocking depolymerization), whereas Vincristine inhibits tubulin polymerization.',
      'Taxol inhibits tubulin polymerization, whereas Vincristine stabilizes microtubules.',
      'Both cross-link nuclear DNA during S phase.',
      'Both block clathrin-coated pit assembly.'
    ],
    answer: 1,
    source: 'Revision 2026 · L08',
    model: {
      core: 'Mitotic spindle function requires dynamic microtubule assembly and disassembly: Taxol freezes microtubules against depolymerization; Vincristine blocks polymerization.',
      mechanism: 'Both halt chromosome segregation at metaphase, triggering mitotic arrest.'
    }
  },
  {
    id: 'MEDF-MCQ-32',
    topicId: 'L8',
    prompt: 'Which of the following proteins cross-links actin microfilaments into three-dimensional cortical networks?',
    options: ['α-actinin', 'Filamin', 'Fimbrin', 'Myosin', 'Vimentin'],
    answer: 1,
    ppYears: ['20-21 Q24'],
    source: 'Past Paper 2020–21 Q24',
    model: {
      core: 'Filamin is a flexible V-shaped dimer that cross-links F-actin into orthogonal gel-like networks, whereas fimbrin/α-actinin form parallel bundles.',
      mechanism: 'Cortical actin networks support plasma membrane shape and cell migration.'
    }
  },

  // L09: DNA Replication, Cell Cycle & Death (7 MCQs)
  {
    id: 'MEDF-MCQ-33',
    topicId: 'L9',
    prompt: 'Concerning the cell cycle, the phase after DNA replication but before mitosis is:',
    options: ['G0 phase', 'G1 phase', 'G2 phase', 'M phase', 'S phase'],
    answer: 2,
    source: '2026–27 Mock Exam Q9',
    model: {
      core: 'The eukaryotic cell cycle proceeds G1 → S (DNA replication) → G2 (post-replication preparation) → M (mitosis).',
      mechanism: 'The G2/M checkpoint verifies DNA replication is complete and undamaged before entering mitosis.'
    }
  },
  {
    id: 'MEDF-MCQ-34',
    topicId: 'L9',
    prompt: 'Which of the following molecules rises and falls in concentration at specific stages of the cell cycle?',
    options: [
      'Cyclin',
      'Cyclin-dependent kinase (Cdk)',
      'Growth factor',
      'Growth factor receptor',
      'Caspase'
    ],
    answer: 0,
    ppYears: ['20-21 Q8'],
    source: 'Past Paper 2020–21 Q8',
    model: {
      core: 'Cyclin levels oscillate via periodic synthesis and ubiquitin-proteasome degradation, whereas Cdk enzyme levels remain relatively constant.',
      mechanism: 'Cyclin binding activates Cdk, which phosphorylates Ser/Thr residues on target proteins to drive phase transitions.'
    }
  },
  {
    id: 'MEDF-MCQ-35',
    topicId: 'L9',
    prompt: 'Which amino acid residues are primarily phosphorylated by cyclin-dependent kinases (Cdks)?',
    options: ['Aspartic acid', 'Cysteine', 'Glycine', 'Serine and Threonine', 'Valine'],
    answer: 3,
    ppYears: ['20-21 Q12'],
    source: 'Past Paper 2020–21 Q12',
    model: {
      core: 'Cdks are serine/threonine protein kinases that transfer phosphate from ATP to Ser/Thr side chains on cell-cycle substrates.',
      mechanism: 'Phosphorylation alters substrate activity, driving nuclear envelope breakdown, chromosome condensation, and S-phase entry.'
    }
  },
  {
    id: 'MEDF-MCQ-36',
    topicId: 'L9',
    prompt: 'Which of the following is NOT a characteristic of apoptosis?',
    options: [
      'The cell shrinks and condenses.',
      'The cytoskeleton collapses.',
      'The cell swells, bursts, and releases all cellular contents.',
      'The nuclear envelope disassembles.',
      'The nuclear DNA breaks up into fragments.'
    ],
    answer: 2,
    source: 'Mock Exam 2021 Q9',
    model: {
      core: 'Cell swelling, lysis, and inflammatory leakage are hallmarks of NECROSIS, whereas apoptosis forms membrane-bound apoptotic bodies cleared cleanly by phagocytes.',
      mechanism: 'Apoptosis is programmed cell death without triggering tissue inflammation.'
    }
  },
  {
    id: 'MEDF-MCQ-37',
    topicId: 'L9',
    prompt: 'Which molecule is released from mitochondria to trigger the intrinsic pathway of apoptosis?',
    options: [
      'Caspase 8',
      'Cytochrome c',
      'Fas ligand',
      'Death receptor',
      'Cyclin-dependent kinase'
    ],
    answer: 1,
    ppYears: ['20-21 Q9'],
    source: 'Past Paper 2020–21 Q9',
    model: {
      core: 'Mitochondrial outer membrane permeabilization releases cytochrome c into the cytosol, activating the apoptosome and Caspase-9.',
      mechanism: 'Fas ligand, death receptors, and Caspase-8 mediate the extrinsic pathway.'
    }
  },
  {
    id: 'MEDF-MCQ-38',
    topicId: 'L9',
    prompt: 'Which enzyme relieves torsional supercoiling ahead of the replication fork by breaking and rejoining DNA strands?',
    options: ['Telomerase', 'DNA polymerase', 'Helicase', 'Topoisomerase', 'Ligase'],
    answer: 3,
    ppYears: ['20-21 Q10'],
    source: 'Past Paper 2020–21 Q10',
    model: {
      core: 'Topoisomerase cuts and rejoins DNA strands to relieve supercoiling tension created by helicase unwinding.',
      mechanism: 'Bacterial topoisomerase (DNA gyrase) inhibitors treat bacterial infections such as urinary tract infections.'
    }
  },
  {
    id: 'MEDF-MCQ-39',
    topicId: 'L9',
    prompt: 'How does DNA polymerase correct mismatched nucleotides immediately during DNA replication?',
    options: [
      'Using 5′→3′ endonuclease activity',
      'Using 3′→5′ exonuclease proofreading activity',
      'Using DNA ligase sealing',
      'Using telomerase reverse transcription',
      'Using RNA primase excision'
    ],
    answer: 1,
    source: 'Revision 2026 · L09',
    model: {
      core: 'DNA polymerase synthesizes DNA in the 5′→3′ direction and proofreads mispaired bases via its 3′→5′ exonuclease activity.',
      mechanism: 'Removes the mismatched 3′ nucleotide before resuming 5′→3′ polymerization.'
    }
  },

  // L10: Cell Signaling & Cellular Response (7 MCQs)
  {
    id: 'MEDF-MCQ-40',
    topicId: 'L10',
    prompt: 'Activation of the α-subunit of the Gq protein results in:',
    options: [
      'an increase in intracellular cAMP level.',
      'the production of inositol trisphosphate (IP3) and diacylglycerol (DAG).',
      'the opening of nuclear hormone response elements.',
      'a decrease in intracellular cGMP level.',
      'direct protein dephosphorylation.'
    ],
    answer: 1,
    source: 'Mock Exam 1920 Q18 · Past Paper 20-21 Q57',
    model: {
      core: 'Gqα activates phospholipase C (PLC), which cleaves PIP2 into IP3 (releasing ER Ca2+) and DAG (activating PKC).',
      mechanism: 'Gsα activates adenylyl cyclase to raise cAMP; Giα inhibits adenylyl cyclase.'
    }
  },
  {
    id: 'MEDF-MCQ-41',
    topicId: 'L10',
    prompt: 'Which receptor type is NOT localized to a cell membrane compartment?',
    options: [
      'G-protein coupled receptor (GPCR)',
      'Ionotropic receptor',
      'Kinase-linked receptor',
      'Ligand-gated ion channel',
      'Nuclear receptor'
    ],
    answer: 4,
    source: 'Mock Exam 1920 Q19',
    model: {
      core: 'Nuclear receptors reside in the cytosol or nucleus and bind lipophilic ligands (e.g., steroid or thyroid hormones) that diffuse across the plasma membrane.',
      mechanism: 'Ligand-bound nuclear receptors act directly as transcription factors.'
    }
  },
  {
    id: 'MEDF-MCQ-42',
    topicId: 'L10',
    prompt: 'Which of the following is used directly as the phosphate donor to activate receptor tyrosine kinases (RTKs) upon dimerization?',
    options: ['GDP', 'GTP', 'DAG', 'ATP', 'cAMP'],
    answer: 3,
    ppYears: ['20-21 Q54'],
    source: 'Past Paper 2020–21 Q54',
    model: {
      core: 'Ligand binding induces RTK dimerization and cross-autophosphorylation of intracellular tyrosine residues using ATP.',
      mechanism: 'Phosphorylated tyrosines recruit SH2-domain adaptor proteins (e.g., in the insulin receptor pathway).'
    }
  },
  {
    id: 'MEDF-MCQ-43',
    topicId: 'L10',
    prompt: 'Ligand-gated ion channels are also called:',
    options: [
      'hydrophilic ion channels.',
      'metabotropic receptors.',
      'ionotropic receptors.',
      'nuclear receptors.',
      'voltage-gated ion channels.'
    ],
    answer: 2,
    ppYears: ['20-21 Q58'],
    source: 'Past Paper 2020–21 Q58',
    model: {
      core: 'Ligand-gated ion channels are ionotropic receptors that open rapidly upon neurotransmitter binding to alter membrane potential.',
      mechanism: 'GPCRs are metabotropic receptors acting through second messengers.'
    }
  },
  {
    id: 'MEDF-MCQ-44',
    topicId: 'L10',
    prompt: 'Which signaling mode occurs when a cell secretes a chemical messenger that binds receptors on the SAME cell?',
    options: [
      'Paracrine signaling',
      'Juxtacrine signaling',
      'Synaptic signaling',
      'Autocrine signaling',
      'Endocrine signaling'
    ],
    answer: 3,
    ppYears: ['20-21 Q56'],
    source: 'Past Paper 2020–21 Q56',
    model: {
      core: 'Autocrine signaling targets the secreting cell itself; paracrine targets nearby cells; endocrine travels via blood to distant targets.',
      mechanism: 'Common in immune cell activation (e.g., IL-2) and tumor growth signaling.'
    }
  },
  {
    id: 'MEDF-MCQ-45',
    topicId: 'L10',
    prompt: 'Inside a cell, the activation of a GPCR by its ligand suppresses another activated RTK pathway. This is an example of:',
    options: [
      'signal amplification.',
      'signal crosstalk.',
      'signal initiation.',
      'signal termination.',
      'receptor dimerization.'
    ],
    answer: 1,
    ppYears: ['20-21 Q59'],
    source: 'Past Paper 2020–21 Q59',
    model: {
      core: 'Signal crosstalk occurs when components of one signaling pathway modulate (activate or inhibit) another distinct signaling pathway.',
      mechanism: 'Allows cells to integrate multiple simultaneous extracellular cues.'
    }
  },
  {
    id: 'MEDF-MCQ-46',
    topicId: 'L10',
    prompt: 'What is the biochemical nature of an estrogen-responsive element (ERE)?',
    options: ['Polypeptide', 'Lipid', 'Nucleic acid (DNA sequence)', 'Monosaccharide', 'Steroid hormone'],
    answer: 2,
    ppYears: ['20-21 Q60'],
    source: 'Past Paper 2020–21 Q60',
    model: {
      core: 'An estrogen-responsive element is a specific short DNA (nucleic acid) sequence in the promoter/enhancer region of target genes.',
      mechanism: 'The estrogen–receptor complex binds EREs to regulate gene transcription.'
    }
  },

  // L11: Minerals & Vitamins (7 MCQs)
  {
    id: 'MEDF-MCQ-47',
    topicId: 'L11',
    prompt: 'Which hepatic peptide hormone regulates systemic iron homeostasis by inducing lysosomal degradation of ferroportin when plasma iron is high?',
    options: ['Transferrin', 'Ferritin', 'Hepcidin', 'Ceruloplasmin', 'Erythropoietin'],
    answer: 2,
    source: '10 Slides p.37 · Revision 2026',
    model: {
      core: 'High plasma Fe3+ stimulates hepatic hepcidin secretion, which degrades basolateral ferroportin on enterocytes to reduce dietary iron absorption.',
      mechanism: 'Low iron suppresses hepcidin, preserving ferroportin so more iron enters the bloodstream.'
    }
  },
  {
    id: 'MEDF-MCQ-48',
    topicId: 'L11',
    prompt: 'Vitamin K serves as an essential cofactor for γ-carboxylation of glutamate residues on which blood-clotting proteins?',
    options: [
      'Fibrinogen and plasminogen',
      'Prothrombin (II), VII, IX, and X',
      'von Willebrand factor and collagen',
      'Albumin and transferrin',
      'Hemoglobin and myoglobin'
    ],
    answer: 1,
    source: '10 Slides · L11',
    model: {
      core: 'Vitamin K-dependent γ-carboxylation allows clotting factors II, VII, IX, and X to bind Ca2+ on phospholipid surfaces.',
      mechanism: 'Warfarin antagonizes Vitamin K recycling, inhibiting synthesis of active clotting factors.'
    }
  },
  {
    id: 'MEDF-MCQ-49',
    topicId: 'L11',
    prompt: 'Deficiency of Vitamin C (ascorbic acid) causes scurvy (bleeding gums and poor wound healing) primarily because it is required for:',
    options: [
      'iodination of thyroglobulin.',
      'hydroxylation of proline and lysine residues during collagen synthesis.',
      'γ-carboxylation of prothrombin.',
      'synthesis of rhodopsin in retinal rods.',
      'DNA thymidine methylation.'
    ],
    answer: 1,
    source: '10 Slides · L11',
    model: {
      core: 'Vitamin C keeps prolyl and lysyl hydroxylases active (iron in Fe2+ state) to stabilize the collagen triple helix.',
      mechanism: 'Defective collagen weakens capillary walls and connective tissue.'
    }
  },
  {
    id: 'MEDF-MCQ-50',
    topicId: 'L11',
    prompt: 'Which vitamin deficiency in chronic alcoholism leads to Wernicke encephalopathy (ataxia, ophthalmoplegia, confusion) due to impaired pyruvate dehydrogenase and α-ketoglutarate dehydrogenase?',
    options: [
      'Vitamin B1 (Thiamine)',
      'Vitamin B2 (Riboflavin)',
      'Vitamin B3 (Niacin)',
      'Vitamin B6 (Pyridoxine)',
      'Vitamin D (Cholecalciferol)'
    ],
    answer: 0,
    source: '10 Slides · L11',
    model: {
      core: 'Thiamine (Vitamin B1, as TPP) is a cofactor for pyruvate dehydrogenase and α-ketoglutarate dehydrogenase in cerebral energy metabolism.',
      mechanism: 'Always administer thiamine before IV glucose in malnourished patients.'
    }
  },
  {
    id: 'MEDF-MCQ-51',
    topicId: 'L11',
    prompt: 'Why does deficiency of either Vitamin B12 or Folate (Vitamin B9) cause megaloblastic anemia?',
    options: [
      'Both are required for heme iron oxidation.',
      'Both are essential for DNA nucleotide (thymidine) synthesis, impairing nuclear maturation of erythroblasts.',
      'Both are structural components of hemoglobin α-chains.',
      'Both directly stimulate hepatic hepcidin release.',
      'Both cross-link collagen fibers in bone marrow.'
    ],
    answer: 1,
    source: '10 Slides · L11',
    model: {
      core: 'Folate and Vitamin B12 are required for purine/dTMP synthesis; deficiency slows DNA replication while cytoplasmic RNA/hemoglobin synthesis continues, producing large megaloblasts.',
      mechanism: 'Vitamin B12 deficiency also causes neurological demyelination, unlike isolated folate deficiency.'
    }
  },
  {
    id: 'MEDF-MCQ-52',
    topicId: 'L11',
    prompt: 'What is the primary physiological role of active Vitamin D (calcitriol, 1,25-(OH)2D3) in mineral homeostasis?',
    options: [
      'Inhibits intestinal calcium absorption.',
      'Increases intestinal absorption of dietary calcium and phosphate.',
      'Converts Fe3+ to Fe2+ in the stomach.',
      'Promotes renal excretion of calcium.',
      'Blocks parathyroid hormone action on bone.'
    ],
    answer: 1,
    source: '10 Slides · L11',
    model: {
      core: 'Calcitriol stimulates intestinal Ca2+ and phosphate absorption to maintain serum calcium for bone mineralization.',
      mechanism: 'Deficiency causes rickets in children and osteomalacia in adults.'
    }
  },
  {
    id: 'MEDF-MCQ-53',
    topicId: 'L11',
    prompt: 'In what form is dietary non-heme iron transported across the apical membrane of duodenal enterocytes via DMT1?',
    options: [
      'Ferric iron (Fe3+) directly',
      'Ferrous iron (Fe2+), after reduction aided by Vitamin C',
      'Ferritin complexes',
      'Transferrin-bound iron',
      'Hepcidin-bound iron'
    ],
    answer: 1,
    source: '10 Slides · L11',
    model: {
      core: 'Non-heme Fe3+ must be reduced to Fe2+ (enhanced by Vitamin C and duodenal cytochrome b) before entering enterocytes via DMT1.',
      mechanism: 'Heme-Fe2+ is absorbed via a separate heme carrier pathway.'
    }
  },

  // L12: Biology of Blood Cells (7 MCQs)
  {
    id: 'MEDF-MCQ-54',
    topicId: 'L12',
    prompt: 'Which of the following immune cells differentiate into macrophages when they migrate from the bloodstream into tissues?',
    options: ['Neutrophils', 'Monocytes', 'Basophils', 'Eosinophils', 'T-lymphocytes'],
    answer: 1,
    source: 'Mock Exam 2021 Q10',
    model: {
      core: 'Circulating monocytes exit blood vessels into tissues and differentiate into tissue macrophages.',
      mechanism: 'Macrophages perform phagocytosis and present antigens to adaptive immune cells.'
    }
  },
  {
    id: 'MEDF-MCQ-55',
    topicId: 'L12',
    prompt: 'The administration of Rh immune globulin (anti-D IgG) to an Rh-negative pregnant mother is used to:',
    options: [
      'increase the production of D antigens in the fetus.',
      'increase the production of D antigens in the mother.',
      'inhibit the production of anti-D antibodies in the fetus.',
      'prevent maternal sensitization and anti-D antibody production.',
      'stimulate IgM production against ABO antigens.'
    ],
    answer: 3,
    ppYears: ['20-21 Q25'],
    source: 'Past Paper 2020–21 Q25',
    model: {
      core: 'Anti-D IgG clears any Rh+ fetal RBCs in maternal circulation before the Rh- mother’s immune system becomes sensitized and makes anti-D IgG.',
      mechanism: 'Prevents hemolytic disease of the newborn in subsequent Rh+ pregnancies.'
    }
  },
  {
    id: 'MEDF-MCQ-56',
    topicId: 'L12',
    prompt: 'Which of the following statements about the innate immune response is CORRECT?',
    options: [
      'Secondary exposure to the same antigen is markedly stronger due to memory.',
      'It relies primarily on B-lymphocyte antibody secretion.',
      'It relies primarily on T-lymphocyte clonal expansion.',
      'It requires prior sensitization over 7–14 days.',
      'It is a rapid, non-specific first/second-line defense without immunological memory.'
    ],
    answer: 4,
    ppYears: ['20-21 Q28'],
    source: 'Past Paper 2020–21 Q28',
    model: {
      core: 'Innate immunity responds rapidly within minutes to hours using barriers and phagocytes, without antigen-specific memory.',
      mechanism: 'Adaptive immunity (B and T cells) is slower initially but generates immunological memory.'
    }
  },
  {
    id: 'MEDF-MCQ-57',
    topicId: 'L12',
    prompt: 'Why is the adaptive immune response faster and stronger upon secondary exposure to the same pathogen?',
    options: [
      'Memory B and T cells rapidly proliferate and produce high-affinity antibodies.',
      'Neutrophils develop antigen-specific receptors.',
      'Erythrocytes secrete complement proteins.',
      'Physical skin barriers thicken permanently.',
      'Platelets release IgG antibodies.'
    ],
    answer: 0,
    ppYears: ['20-21 Q29'],
    source: 'Past Paper 2020–21 Q29',
    model: {
      core: 'Memory B and T lymphocytes formed during primary exposure persist and mount a rapid, amplified secondary response upon re-exposure.',
      mechanism: 'This is the immunological basis of vaccination.'
    }
  },
  {
    id: 'MEDF-MCQ-58',
    topicId: 'L12',
    prompt: 'Which of the following best describes a core protective function of antibodies (immunoglobulins)?',
    options: [
      'They amplify bacterial toxins.',
      'They precipitate soluble antigens, neutralize toxins/viruses, and opsonize pathogens for phagocytosis.',
      'They directly lyse erythrocytes in healthy blood.',
      'They inhibit the complement system completely.',
      'They degrade fibrin clots during fibrinolysis.'
    ],
    answer: 1,
    ppYears: ['20-21 Q26'],
    source: 'Past Paper 2020–21 Q26',
    model: {
      core: 'Antibodies bind specific antigens to neutralize pathogens/toxins, agglutinate/precipitate antigens, activate complement, and enhance phagocytosis.',
      mechanism: 'IgG is the most abundant serum immunoglobulin and crosses the placenta.'
    }
  },
  {
    id: 'MEDF-MCQ-59',
    topicId: 'L12',
    prompt: 'A patient with blood group O (Rh-negative) requires an emergency red blood cell transfusion. Which donor RBCs can be safely transfused, and why?',
    options: [
      'Group AB RBCs, because they carry both A and B antigens.',
      'Group A RBCs, because Group O plasma lacks anti-A antibodies.',
      'Group O Rh-negative RBCs, because they lack A, B, and D surface antigens.',
      'Group B RBCs, because Group O RBCs lack surface antibodies.',
      'Any ABO group, provided the donor is Rh-positive.'
    ],
    answer: 2,
    source: '12 Slides · Past Paper SAQ Pattern',
    model: {
      core: 'Group O plasma contains both anti-A and anti-B antibodies, so a Group O recipient can only receive Group O RBCs (which lack A and B antigens).',
      mechanism: 'Cross-matching mixes recipient plasma with donor RBCs to prevent acute hemolytic transfusion reaction.'
    }
  },
  {
    id: 'MEDF-MCQ-60',
    topicId: 'L12',
    prompt: 'During hemostasis, which enzyme converts soluble fibrinogen into an insoluble fibrin mesh, and which enzyme later dissolves the clot during fibrinolysis?',
    options: [
      'Plasmin forms fibrin; Thrombin dissolves fibrin.',
      'Thrombin converts fibrinogen to fibrin; Plasmin mediates fibrinolysis.',
      'von Willebrand factor converts fibrinogen to fibrin; Heparin dissolves fibrin.',
      'Endothelin forms fibrin; Collagen dissolves fibrin.',
      'Albumin forms fibrin; Fibrinogen dissolves fibrin.'
    ],
    answer: 1,
    source: '12 Slides · Revision 2026',
    model: {
      core: 'Thrombin cleaves soluble fibrinogen into insoluble fibrin strands to stabilize the platelet plug; plasmin later breaks down fibrin (fibrinolysis) as the vessel heals.',
      mechanism: 'von Willebrand factor (vWF) bridges platelets to exposed subendothelial collagen during primary platelet adhesion.'
    }
  },
  // ── 2024–25 Midterm & Final Past-Paper Additions ─────────────────────────
  {
    id: 'MEDF-MCQ-61',
    topicId: 'L1',
    prompt: 'A nucleoside is composed of which two chemical components?',
    options: [
      'A 5-carbon sugar and a nitrogenous base',
      'A 6-carbon sugar and a nitrogenous base',
      'A 5-carbon sugar and a phosphate group',
      'A 6-carbon sugar and a phosphate group',
      'A nitrogenous base, pentose sugar, and phosphate group'
    ],
    answer: 0,
    source: '2024–25 Midterm Q1',
    model: {
      core: 'Nucleoside = pentose (5-carbon) sugar + nitrogenous base. Adding one or more phosphate groups converts it into a nucleotide.',
      mechanism: 'RNA contains ribose; DNA contains 2′-deoxyribose.'
    }
  },
  {
    id: 'MEDF-MCQ-62',
    topicId: 'L2',
    prompt: 'Which amino acid’s side chain is present at the specific peptide cleavage (hydrolysis) site of trypsin?',
    options: [
      'Aspartic acid',
      'Glycine',
      'Lysine',
      'Phenylalanine',
      'Serine'
    ],
    answer: 2,
    source: '2024–25 Final Q4',
    model: {
      core: 'Trypsin cleaves peptide bonds on the C-terminal side of positively charged (basic) residues: Lysine (Lys) and Arginine (Arg).',
      mechanism: 'A negatively charged Asp residue at the bottom of trypsin’s substrate-binding pocket stabilizes Lys/Arg side chains.'
    }
  },
  {
    id: 'MEDF-MCQ-63',
    topicId: 'L2',
    prompt: 'Which condition is associated with a POSITIVE nitrogen balance (nitrogen intake > nitrogen excretion)?',
    options: [
      'Prolonged starvation',
      'Severe intestinal malabsorption',
      'Active growth and tissue repair',
      'Chronic protein malnutrition (kwashiorkor)',
      'Advanced cancer cachexia'
    ],
    answer: 2,
    source: '2024–25 Midterm Q5',
    model: {
      core: 'Positive nitrogen balance occurs during anabolic states: childhood growth, pregnancy, lactation, and wound/tissue repair.',
      mechanism: 'Starvation, severe illness, and malabsorption cause negative nitrogen balance (net protein catabolism).'
    }
  },
  {
    id: 'MEDF-MCQ-64',
    topicId: 'L2',
    prompt: 'A higher melting temperature (Tm) of a double-stranded DNA helix is caused by a higher proportion of which base pairs?',
    options: [
      'A–G pairs',
      'U–C pairs',
      'A–U pairs',
      'A–T pairs',
      'G–C pairs'
    ],
    answer: 4,
    source: '2024–25 Midterm Q4',
    model: {
      core: 'G–C pairs form 3 hydrogen bonds (and stronger base-stacking interactions), whereas A–T pairs form only 2 hydrogen bonds.',
      mechanism: 'Therefore, GC-rich DNA requires more thermal energy (higher Tm) to denature.'
    }
  },
  {
    id: 'MEDF-MCQ-65',
    topicId: 'L2',
    prompt: 'Sugar-free products sweetened with aspartame are NOT recommended for individuals with a metabolic disorder involving which amino acid?',
    options: [
      'Glycine',
      'Proline',
      'Phenylalanine',
      'Alanine',
      'Histidine'
    ],
    answer: 2,
    source: '2024–25 Midterm Q6',
    model: {
      core: 'Aspartame is metabolized into phenylalanine, aspartic acid, and methanol — unsafe in phenylketonuria (PKU), where phenylalanine hydroxylase is deficient.',
      mechanism: 'Phenylalanine accumulation causes neurotoxicity and intellectual disability if untreated.'
    }
  },
  {
    id: 'MEDF-MCQ-66',
    topicId: 'L3',
    prompt: 'How does penicillin irreversibly inhibit bacterial transpeptidase?',
    options: [
      'It increases Km without changing Vmax',
      'It decreases Km by half',
      'It keeps Km and Vmax unchanged',
      'It covalently inactivates the active site, dropping Vmax toward zero',
      'It acts strictly as a reversible allosteric activator'
    ],
    answer: 3,
    source: '2024–25 Midterm Q11',
    model: {
      core: 'Penicillin is a suicide/irreversible inhibitor: its β-lactam ring covalently binds the active-site serine of transpeptidase, permanently decreasing active enzyme concentration ([E]_total) and driving Vmax toward zero.',
      mechanism: 'Unlike competitive inhibitors (which raise apparent Km), irreversible inhibitors reduce effective Vmax.'
    }
  },
  {
    id: 'MEDF-MCQ-67',
    topicId: 'L3',
    prompt: 'Vitamin B6 (pyridoxal phosphate, PLP) serves primarily as a coenzyme that transfers which chemical group?',
    options: [
      'Protons (H⁺)',
      'Electrons (e⁻)',
      'Acyl groups',
      'Amino groups (transamination)',
      'Methyl groups'
    ],
    answer: 3,
    source: '2024–25 Midterm Q9',
    model: {
      core: 'PLP (active Vitamin B6) is an essential cofactor for aminotransferases (transamination) and decarboxylases in amino acid metabolism.',
      mechanism: 'It forms a transient Schiff base intermediate with the amino acid substrate.'
    }
  },
  {
    id: 'MEDF-MCQ-68',
    topicId: 'L4',
    prompt: 'What does a patient’s glycosylated hemoglobin (HbA1c) test measure?',
    options: [
      'Acute hypoglycemia over the past 2 hours',
      'Average blood glucose over the past 3–5 days',
      'Average blood glucose over the past 2–3 months',
      'Serum iron-binding capacity',
      'Total plasma albumin concentration'
    ],
    answer: 2,
    source: '2024–25 Final Q7',
    model: {
      core: 'Non-enzymatic glycation of hemoglobin reflects average blood glucose over the ~120-day lifespan of red blood cells (roughly 2–3 months).',
      mechanism: 'Glucose condenses reversibly (Schiff base) then irreversibly (Amadori product) with the N-terminal valine of the Hb β-chain.'
    }
  },
  {
    id: 'MEDF-MCQ-69',
    topicId: 'L5',
    prompt: 'Which enzyme catalyzes the key committed, rate-limiting step of the investment (preparatory) phase of glycolysis?',
    options: [
      'ATP synthase',
      'Phosphofructokinase-1 (PFK-1)',
      'Phosphoglycerate kinase',
      'Pyruvate dehydrogenase',
      'Succinate dehydrogenase'
    ],
    answer: 1,
    source: '2024–25 Final Q9',
    model: {
      core: 'PFK-1 converts fructose-6-phosphate to fructose-1,6-bisphosphate, consuming 1 ATP and committing glucose to glycolysis.',
      mechanism: 'Activated by AMP and fructose-2,6-bisphosphate; inhibited by ATP and citrate.'
    }
  },
  {
    id: 'MEDF-MCQ-70',
    topicId: 'L5',
    prompt: 'The Cori cycle describes the transport of lactate back to the liver for gluconeogenesis primarily from which tissue?',
    options: [
      'Skeletal muscle during vigorous exercise',
      'Brain cortex',
      'Cardiac myocytes at rest',
      'Pulmonary alveoli',
      'Renal glomeruli'
    ],
    answer: 0,
    source: '2024–25 Midterm Q24',
    model: {
      core: 'Anaerobic glycolysis in exercising skeletal muscle (and RBCs) exports lactate to the blood; the liver converts it back to glucose via gluconeogenesis (costing 6 ATP) and returns glucose to muscle.',
      mechanism: 'Shifts the metabolic burden of ATP regeneration from muscle to liver.'
    }
  },
  {
    id: 'MEDF-MCQ-71',
    topicId: 'L6',
    prompt: 'What is the direct carbon source for endogenous cholesterol biosynthesis in hepatocytes?',
    options: [
      'Acetyl-CoA',
      'Ketone bodies directly',
      'Lactate',
      'Malonyl-CoA',
      'Serine'
    ],
    answer: 0,
    source: '2024–25 Final Q13',
    model: {
      core: 'All 27 carbons of cholesterol originate from cytosolic acetyl-CoA, with HMG-CoA reductase catalyzing the rate-limiting step (inhibited by statins).',
      mechanism: 'Fatty acid synthesis uses malonyl-CoA for chain elongation, whereas cholesterol synthesis proceeds via mevalonate and isoprene units.'
    }
  },
  {
    id: 'MEDF-MCQ-72',
    topicId: 'L6',
    prompt: 'Which structural core molecule defines all sphingolipids (e.g., sphingomyelin, cerebrosides, gangliosides)?',
    options: [
      'Ceramide',
      'Glycerol-3-phosphate',
      'Choline',
      'Cholesterol',
      'Pyruvate'
    ],
    answer: 0,
    source: '2024–25 Final Q19',
    model: {
      core: 'Ceramide (sphingosine + one fatty acid in amide linkage) is the hydrophobic backbone of all sphingolipids.',
      mechanism: 'Adding phosphocholine yields sphingomyelin; adding sugars yields glycolipids (cerebrosides/gangliosides).'
    }
  },
  {
    id: 'MEDF-MCQ-73',
    topicId: 'L7',
    prompt: 'Which cellular defect causes Zellweger syndrome?',
    options: [
      'Absence of cytosolic ribosomes',
      'Hexosaminidase A deficiency',
      'Impaired degradation of ganglioside GM2',
      'Mutations impairing peroxisome biogenesis and protein import',
      'Mitochondrial Complex I deletion'
    ],
    answer: 3,
    source: '2024–25 Final Q23',
    model: {
      core: 'Zellweger syndrome is a severe peroxisomal biogenesis disorder (PEX gene mutations), preventing β-oxidation of very-long-chain fatty acids (VLCFAs).',
      mechanism: 'Hexosaminidase A deficiency causes Tay–Sachs disease (lysosomal GM2 accumulation).'
    }
  },
  {
    id: 'MEDF-MCQ-74',
    topicId: 'L8',
    prompt: 'Which intermediate filament forms the structural meshwork lining the INNER surface of the nuclear envelope?',
    options: [
      'Nuclear lamin',
      'Keratin',
      'Vimentin',
      'Desmin',
      'Neurofilament'
    ],
    answer: 0,
    source: '2024–25 Final Q28',
    model: {
      core: 'Nuclear lamins form the nuclear lamina providing mechanical support to the nucleus and anchoring chromatin. Phosphorylation by CDK1 disassembles the lamina during mitosis.',
      mechanism: 'Keratins occur in epithelia; vimentin in mesenchymal cells.'
    }
  },
  {
    id: 'MEDF-MCQ-75',
    topicId: 'L9',
    prompt: 'Which molecule is released from mitochondria into the cytosol to trigger the INTRINSIC pathway of apoptosis?',
    options: [
      'Caspase-8',
      'Cytochrome c',
      'Fas ligand',
      'Death receptor',
      'Cyclin-dependent kinase 2'
    ],
    answer: 1,
    source: '2024–25 Final Q35',
    model: {
      core: 'Cytochrome c leaks through BAX/BAK pores in the outer mitochondrial membrane, binds Apaf-1 to form the apoptosome, and activates initiator caspase-9.',
      mechanism: 'Fas ligand, death receptors, and caspase-8 belong to the extrinsic apoptosis pathway.'
    }
  },
  {
    id: 'MEDF-MCQ-76',
    topicId: 'L11',
    prompt: 'Warfarin produces its anticoagulant effect by directly inhibiting which enzyme?',
    options: [
      'Thrombin',
      'Vitamin K epoxide reductase (VKOR)',
      'Plasminogen activator',
      'Cyclooxygenase-1 (COX-1)',
      'HMG-CoA reductase'
    ],
    answer: 1,
    source: '2024–25 Final Q42',
    model: {
      core: 'Warfarin inhibits VKOR, preventing recycling of oxidized vitamin K back to its reduced form required for γ-carboxylation of clotting factors II, VII, IX, and X.',
      mechanism: 'Without γ-carboxylated Gla residues, these factors cannot bind Ca²⁺ and platelet phospholipid surfaces.'
    }
  }
];
