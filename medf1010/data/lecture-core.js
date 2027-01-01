// Lecture topics, core concepts and mind maps (loaded on every MEDF1010 page; the question bank is separate)
export const TOPICS = [
    { id: 'L1', code: 'L01', title: 'The Ingredients of Life', mcqs: 2, saqPool: false, group: 'Pre-Midterm Core', source: '01 Slides - The Ingredients of Life (S14–S55)' },
    { id: 'L2', code: 'L02', title: 'Amino Acids & Proteins', mcqs: 2, saqPool: false, group: 'Pre-Midterm Core', source: '02 Slides - Amino Acids & Proteins (S04–S39)' },
    { id: 'L3', code: 'L03', title: 'Biocatalysis & Enzyme Kinetics', mcqs: 2, saqPool: false, group: 'Pre-Midterm Core', source: '03 Slides - Biocatalyst (S03–S65)' },
    { id: 'L4', code: 'L04', title: 'Carbohydrates & Derivatives', mcqs: 2, saqPool: false, group: 'Pre-Midterm Core', source: '04 Slides - Carbohydrates (S03–S52)' },
    { id: 'L5', code: 'L05', title: 'Bioenergetics & Metabolism (Cell I)', mcqs: 3, saqPool: false, group: 'Pre-Midterm Core', source: '05 Slides - Bioenergetics & Metabolism (S03–S38)' },
    { id: 'L6', code: 'L06', title: 'Lipids & Derivatives in Human Body', mcqs: 7, saqPool: true, group: 'High-Yield SAQ Pool', source: '06 Slides - Lipids (S03–S36)' },
    { id: 'L7', code: 'L07', title: 'Cell Membrane & Organelles (Cell II)', mcqs: 7, saqPool: true, group: 'High-Yield SAQ Pool', source: '07 Slides - Cell Membrane & Organelles (S03–S55)' },
    { id: 'L8', code: 'L08', title: 'Cellular Transport & Cytoskeleton (Cell III)', mcqs: 7, saqPool: true, group: 'High-Yield SAQ Pool', source: '08 Slides - Cellular Transport & Cytoskeleton (S02–S60)' },
    { id: 'L9', code: 'L09', title: 'DNA Replication, Cell Cycle & Death (Cell IV)', mcqs: 7, saqPool: true, group: 'High-Yield SAQ Pool', source: '09 Slides - DNA, Cell Cycle & Death (S03–S46)' },
    { id: 'L10', code: 'L10', title: 'Cell Signaling & Cellular Response (Cell V)', mcqs: 7, saqPool: true, group: 'High-Yield SAQ Pool', source: '11 Slides - Cell Signaling & Response (S03–S47)' },
    { id: 'L11', code: 'L11', title: 'Minerals & Vitamins', mcqs: 7, saqPool: true, group: 'High-Yield SAQ Pool', source: '10 Slides - Minerals & Vitamins 2026 (S03–S38)' },
    { id: 'L12', code: 'L12', title: 'Biology of Blood Cells (Heme & Immuno)', mcqs: 7, saqPool: true, group: 'High-Yield SAQ Pool', source: '12 Slides - Hematology & Immunology (S04–S52)' }
  ];
export const LEARN_CONCEPTS = [
    {
      id: 'c_l1_buffer', topicId: 'L1', title: 'Proton Hopping & Bicarbonate Buffer System',
      source: 'Revision 2026 · Slides 15–16',
      summary: 'Water rapidly translocates H+ via hydrogen-bond proton hopping, while blood pH ~7.4 is stabilized by the open bicarbonate buffer linked to lungs and kidneys.',
      core: 'Proton hopping transfers H+ across the H-bond network faster than Na+ or K+ diffusion (essential in cytosol and mitochondria). Blood H2CO3 equilibrates with a large CO2 gas reserve in lung air spaces, while kidneys reabsorb filtered HCO3- or excrete H+.',
      mechanism: 'Because CO2 can be blown off by ventilation (respiratory compensation) and HCO3-/H+ adjusted renally (metabolic compensation), the bicarbonate system acts as an open physiological buffer far stronger near pH 7.4 than a closed chemical buffer.',
      links: 'Prerequisite for L6 Diabetic Ketoacidosis (why metabolic acidosis triggers compensatory hyperventilation).',
      traps: 'Do not confuse proton hopping with covalent bond formation or assume water has low ionic conductivity for H+.',
      analogy: 'Like a bucket brigade passing a proton along a line of people instead of one person running the whole distance.',
      analogyBreak: 'Breaks down because no single physical proton travels the full distance—covalent and hydrogen bonds swap instantaneously across adjacent H2O molecules.',
      clinical: 'In Type 1 Diabetes ketoacidosis, accumulated keto-acids consume HCO3-, dropping blood pH; chemoreceptors drive hyperventilation to expel CO2 and pull the equilibrium left.'
    },
    {
      id: 'c_l2_protein', topicId: 'L2', title: 'α-Helix Stability, Disulfide Bonds & Sickle Cell HbS',
      source: 'Revision 2026 · Slides 19–21; Mock Exam Q1, Q3, Q4',
      summary: 'Protein folding depends on side-chain geometry, charge spacing, and covalent cysteine disulfide bridges; a single β-globin substitution (Glu6→Val6) causes sickle cell anemia.',
      core: 'Proteinogenic amino acids contain C, H, O, N, and S (no phosphorus). Proline is an α-helix breaker (rigid bulky ring); Glycine is too small; Trp/Tyr/Phe are too bulky; identical charges at positions n and n+4 cause electrostatic repulsion. Cysteine forms covalent disulfide linkages.',
      mechanism: 'In HbS, replacing polar negatively charged Glu at position 6 of the β-subunit with nonpolar Val creates a hydrophobic patch on deoxygenated hemoglobin, driving polymerization into rigid fibers.',
      links: 'Connects to L3 enzyme active-site specificity and L12 erythrocyte rheology.',
      traps: 'Only the β-subunit is mutated in HbS (the α-subunit is normal). Methionine contains sulfur but cannot form disulfide bonds like cysteine.',
      analogy: 'Proline in an α-helix is like a bent elbow pipe welded into a straight spiral staircase—it forces a kink.',
      analogyBreak: 'Proline also lacks an amide N–H hydrogen donor, so it breaks the repeating i to i+4 H-bond pattern in addition to steric rigidity.',
      clinical: 'Aggregated HbS distorts erythrocytes into sickle shapes, reducing O2-carrying capacity and occluding small blood vessels (vaso-occlusive crisis & hemolytic anemia).'
    },
    {
      id: 'c_l3_enzyme', topicId: 'L3', title: 'Michaelis-Menten Kinetics & Modes of Inhibition',
      source: 'Revision 2026 · Slides 23–24; Mock Exam Q5',
      summary: 'Enzymes accelerate reactions by lowering activation energy (Ea) without altering ΔG or equilibrium; Km and Vmax distinguish competitive from noncompetitive reversible inhibition.',
      core: 'Vmax is maximal velocity; Km is the substrate concentration at Vmax/2 and approximates enzyme-substrate dissociation (low Km = strong binding). Reversible inhibitors split into competitive (↑Km, unchanged Vmax) and noncompetitive (unchanged Km, ↓Vmax). Irreversible inhibitors permanently damage the enzyme.',
      mechanism: 'Competitive inhibitors compete for the active site, so saturating substrate can still reach Vmax (requiring higher [S], raising apparent Km). Noncompetitive inhibitors bind elsewhere and reduce functional enzyme concentration, lowering Vmax regardless of [S].',
      links: 'Directly tested in L6 Statins (competitive inhibitor of HMG-CoA reductase) and Mock Q5 (ethanol vs. methanol).',
      traps: 'Do not classify irreversible inhibitors as "competitive vs. noncompetitive". Multi-subunit/allosteric enzymes with multiple active sites do not follow standard Michaelis-Menten kinetics.',
      analogy: 'Competitive inhibition is musical chairs where adding more players (substrate) eventually fills every seat; noncompetitive inhibition is removing chairs from the room.',
      analogyBreak: 'Breaks down for uncompetitive or mixed inhibition where inhibitor binding alters both substrate affinity and catalytic turnover.',
      clinical: 'Ethanol treats methanol poisoning because ethanol has a much lower Km (higher affinity) for alcohol dehydrogenase, outcompeting methanol and preventing toxic metabolite formation.'
    },
    {
      id: 'c_l4_carbs', topicId: 'L4', title: 'Reducing Sugars, Enantiomers & Glycogen',
      source: 'Revision 2026 · Slides 26–28; Mock Exam Q6, Q7',
      summary: 'Fructose is a reducing sugar despite being a ketose due to base-catalyzed tautomerization; D- and L-glucose are non-superimposable 3D mirror images; glycogen stores branched glucose.',
      core: 'Aldoses are reducing sugars because their aldehyde group is easily oxidized. Fructose (ketose) reacts with base (OH-) to form an enediol intermediate and tautomerizes into glucose or mannose, turning Benedict’s reagent brown. Glycogen contains α-1,4 and α-1,6 bonds, is digested by α-amylases, and is synthesized via glycogenesis in liver and muscle.',
      mechanism: 'Because 3D stereocenters cannot be superimposed by flipping a 2D Fischer or Haworth drawing, D- and L-enantiomers are chemically distinct molecules with different enzyme recognition.',
      links: 'Links to L5 glycolysis/Krebs cycle and L6 fasting gluconeogenesis vs. ketogenesis.',
      traps: 'Muscle glycogen does NOT contribute directly to blood glucose during fasting (only liver glycogen does). Glycogen is not composed of amylose + amylopectin (that is starch).',
      analogy: 'D- and L-glucose are like your left and right hands: mirror images that cannot fit into the same glove.',
      analogyBreak: 'Applies cleanly to chirality, though monosaccharides also undergo ring mutarotation (α/β anomers) in aqueous solution.',
      clinical: 'Glycogen storage and mobilization differences explain why liver defects cause fasting hypoglycemia whereas muscle glycogen defects cause exercise intolerance/cramps.'
    },
    {
      id: 'c_l5_metab', topicId: 'L5', title: 'Krebs Cycle & Oxidative Phosphorylation (ETC)',
      source: 'Revision 2026 · Slides 30–32; Mock Exam Q8',
      summary: 'The Krebs cycle oxidizes acetyl-CoA in mitochondria to harvest NADH and FADH2, which feed the Electron Transport Chain to build a proton gradient for ATP synthesis.',
      core: 'Anabolic biosynthesis uses NADPH for reducing power. Per Krebs turn: OAA (C4) + Acetyl-CoA (C2) → Citrate (C6), yielding 3 NADH, 1 FADH2, and 1 ATP. In ETC: Complexes I & II oxidize NADH/FADH2 (regenerating NAD+/FAD) and reduce CoQ → CoQ reduces Cytochrome c (Fe3+→Fe2+) → Complex IV reduces O2 to H2O. Complexes I, III, and IV pump H+ from matrix to intermembrane space.',
      mechanism: 'Electron transfer down redox-potential steps releases energy used by Complexes I, III, and IV (NOT Complex II) to establish the electrochemical proton gradient driving ATP synthase.',
      links: 'Direct downstream consumer of acetyl-CoA from L4 glycolysis and L6 fatty acid β-oxidation.',
      traps: 'Complex II (succinate dehydrogenase) transfers electrons from FADH2 to CoQ but does NOT pump protons across the inner mitochondrial membrane.',
      analogy: 'The ETC is a hydroelectric cascade: electron flow pumps water (H+) uphill into the intermembrane reservoir so it can spin the ATP synthase turbine.',
      analogyBreak: 'Unlike gravity-driven water, proton-motive force combines both a chemical pH gradient (ΔpH) and an electrical membrane potential (Δψ).',
      clinical: 'Cyanide or hypoxia halts Complex IV O2 reduction, backing up the entire ETC, collapsing the H+ gradient, and stopping aerobic ATP production.'
    },
    {
      id: 'c_l6_lipids', topicId: 'L6', title: 'Lipoproteins, Citrate Shuttle, β-Oxidation & Ketogenesis',
      source: 'Revision 2026 · Slides 34–38 & Sample SAQ 2025-26',
      summary: 'Lipoprotein density is inversely proportional to lipid content and size; citrate shuttles acetyl-CoA out of mitochondria for FAS; β-oxidation cycles 4 steps to generate acetyl-CoA or ketone bodies.',
      core: 'Citrate shuttle: mitochondrial Acetyl-CoA (C2) + OAA (C4) → Citrate (C6) → cytosolic transporter → Citrate lyase cleaves back to Acetyl-CoA + OAA. Lipoproteins from largest/lowest density (highest lipid:protein) to smallest/highest density (highest protein:lipid): Chylomicron → VLDL → IDL → LDL (cholesterol-rich) → HDL (protein-rich). β-oxidation: (1) Dehydrogenase→FADH2, (2) Hydratase (+H2O), (3) Dehydrogenase→NADH, (4) Thiolase→Acetyl-CoA (C16 palmitate → 8 Acetyl-CoA).',
      mechanism: 'During starvation or T1DM (lack of insulin), active hepatic gluconeogenesis diverts OAA away from the Krebs cycle, so excess acetyl-CoA from β-oxidation is shunted into ketone bodies.',
      links: 'Integrates L3 competitive inhibition (statins on HMG-CoA reductase), L1 bicarbonate buffering (DKA hyperventilation), and L8 receptor-mediated endocytosis (LDL uptake).',
      traps: 'Do not invert size vs. density: higher lipid-to-protein ratio = LOWER density and LARGER size (Chylomicrons are largest and least dense; HDL is smallest and densest).',
      analogy: 'Lipoproteins are cargo ships: fat is lightweight foam and protein is heavy steel—more lipid makes a bigger, more buoyant (lower-density) ship.',
      analogyBreak: 'Lipoproteins also carry specific apolipoproteins that act as receptor ligands and enzyme cofactors, not just structural ballast.',
      clinical: 'Familial hypercholesterolemia (defective LDL receptor/metabolism) causes elevated LDL, cholesterol-rich yellow xanthomas on knees/tendons, and atherosclerosis. Statins competitively inhibit HMG-CoA reductase in liver cholesterol synthesis.'
    },
    {
      id: 'c_l7_cell2', topicId: 'L7', title: 'Fluid Mosaic Membrane & Organelle Specialization',
      source: 'Revision 2026 · Slides 40–41',
      summary: 'The plasma membrane is an amphipathic, asymmetric, mobile lipid-protein bilayer; eukaryotic organelles partition protein synthesis, lipid synthesis, sorting, digestion, and ATP generation.',
      core: 'Membrane proteins serve as receptors, adhesion molecules, enzymes, and transporters with differential permeability. Rough ER (ribosome-studded, continuous with outer nuclear membrane) synthesizes secreted/membrane proteins; Smooth ER synthesizes fatty acids, steroids, and lipids; Golgi modifies and packages proteins/lipids; Mitochondria (double membrane) generate ATP; Lysosomes/peroxisomes digest pathogens/old organelles and metabolize fatty acids.',
      mechanism: 'Membrane amphipathicity creates a hydrophobic core that blocks polar/charged ions unless mediated by specific transporters, while fluidity allows lateral receptor/protein diffusion.',
      links: 'Foundation for L8 vesicular trafficking (ER→Golgi→Lysosome/Secretion) and L10 membrane receptors.',
      traps: 'Rough ER is NOT the site of ALL protein synthesis—cytosolic proteins are made on free cytosolic ribosomes.',
      analogy: 'The cell is a factory: Rough ER is the assembly line for export goods, Golgi is the shipping & labeling depot, and Lysosomes are the recycling incinerator.',
      analogyBreak: 'Organelles dynamically fuse, bud, and remodel continuously rather than acting as rigid brick rooms.',
      clinical: 'Defects in lysosomal enzymes or targeting (e.g., M6P tag failure in I-cell disease) cause undigested substrates to accumulate inside cells.'
    },
    {
      id: 'c_l8_cell3', topicId: 'L8', title: 'Cellular Transport, Protein Sorting & Cytoskeleton',
      source: 'Revision 2026 · Slides 43–44',
      summary: 'Vesicular transport moves macromolecules via clathrin-mediated endocytosis and regulated/constitutive exocytosis; actin (ATP) and microtubules (GTP) power motility and mitosis.',
      core: 'Transport routes: transcellular, paracellular, transcytosis. Endocytosis: phagocytosis, pinocytosis, receptor-mediated endocytosis (clathrin, e.g., LDL). Exocytosis: constitutive vs. regulated. Sorting: Mannose 6-phosphate (M6P) targets lysosomal enzymes; insulin uses regulated secretory pathway. Cytoskeleton diameter: Microfilaments (G-actin→F-actin, needs ATP) < Intermediate filaments (mechanical support) < Microtubules (tubulin dimers, needs GTP; mitosis & organelle transport).',
      mechanism: 'Dynamic instability of microtubules (polymerization & depolymerization) is essential to align and pull chromosomes apart during mitosis.',
      links: 'Links directly to L6 LDL uptake, L9 mitosis/cell cycle, and L12 macrophage phagocytosis.',
      traps: 'Do NOT mix up NTP requirements (Actin = ATP; Tubulin/Microtubules = GTP) or anticancer drug mechanisms (Taxol stabilizes/inhibits depolymerization; Vincristine/Vinblastine inhibit polymerization).',
      analogy: 'Microtubules are dynamic railway tracks built with GTP bricks that must both extend and retract to pull mitotic cargo.',
      analogyBreak: 'Intermediate filaments are non-polar tensile cables that do NOT use ATP or GTP hydrolysis for assembly.',
      clinical: 'Anticancer agents halt tumor mitosis by freezing microtubule dynamics: Taxol (paclitaxel) blocks depolymerization, whereas Vincristine & Vinblastine block tubulin polymerization.'
    },
    {
      id: 'c_l9_cell4', topicId: 'L9', title: 'DNA Proofreading, Cyclin-Cdk Control & Cell Death',
      source: 'Revision 2026 · Slides 46–49 & Sample SAQ 2022-23',
      summary: 'DNA polymerase proofreads via 3\'→5\' exonuclease activity; oscillating cyclins activate constant Cdks at cell-cycle checkpoints; apoptosis is programmed and clean whereas necrosis is lytic.',
      core: 'Replication fork synthesizes leading (continuous) and lagging strands; DNA polymerase uses 3\'→5\' exonuclease activity to excise mismatched nucleotides. Cell cycle: G1 → S (DNA replication) → G2 (post-DNA replication, pre-mitosis) → M (mitosis) or G0. Cdks (enzymes) phosphorylate Ser/Thr on target proteins and remain roughly constant in level; Cyclins bind/activate Cdks and fluctuate (G1 cyclins drive G1→S; Mitotic cyclins drive G2→M).',
      mechanism: 'Periodic synthesis and ubiquitin-mediated destruction of specific cyclins ensures unidirectional progression through checkpoints so DNA replicates once per cycle before mitosis.',
      links: 'Links to L8 mitotic spindle drugs and Tutorial 3 (Cell cycle, apoptosis, and cancer).',
      traps: 'zero marks if you mix up Cyclin vs. Cdk! Cdk = constant enzyme (kinase); Cyclin = fluctuating regulatory protein. Also remember 3\'→5\' exonuclease (NOT 5\'→3\') for proofreading.',
      analogy: 'Cdk is a car engine always sitting under the hood (constant level), and Cyclin is the ignition key inserted only when it is time to enter the next phase.',
      analogyBreak: 'Cdk activation also requires activating phosphorylation and removal of inhibitory phosphates/CKIs, not merely cyclin binding alone.',
      clinical: 'Loss of cell-cycle checkpoint control or evasion of apoptosis drives oncogenesis; NK cells (L12) induce apoptosis in virus-infected and cancerous cells.'
    },
    {
      id: 'c_l10_cell5', topicId: 'L10', title: 'Cell Signaling Modes & GPCR vs. RTK Receptors',
      source: 'Cell V Slides () & Sample SAQ 2024-25',
      summary: 'Cells communicate across seven spatial modes using agonists/antagonists; β-adrenergic GPCRs trigger fast second-messenger cascades whereas insulin RTKs trigger slower autophosphorylation and gene/metabolic responses.',
      core: 'Modes: Intracrine (testosterone, acts inside same cell without secretion), Autocrine (cancer growth factors), Juxtacrine gap junction (cardiac myocytes), Juxtacrine direct (T-cell CD40), Paracrine (VEGF), Synaptic (serotonin), Endocrine (insulin). Agonists activate (ON); Antagonists block (OFF). β-Adrenergic receptor = GPCR (7-TM, G-protein → second messenger cAMP, rapid seconds, catecholamines). Insulin receptor = RTK (extracellular binding + single TM + intracellular tyrosine kinase domain, autophosphorylation, slower minutes/gene expression, insulin/EGF).',
      mechanism: 'GPCRs amplify signals rapidly via enzymatic second-messenger cascades (e.g., Gs → adenylyl cyclase → cAMP → PKA), whereas RTKs dimerize/autophosphorylate tyrosines to recruit docking proteins and remodel transcription/metabolism.',
      links: 'Directly connects to L12 β2-agonist albuterol in acute asthma and L6 insulin suppression of lipolysis/ketogenesis.',
      traps: 'Distinguish Intracrine (never released outside the cell, binds intracellular receptor) from Autocrine (secreted to bind own surface receptor).',
      analogy: 'GPCRs are like a quick light switch wired to a relay amplifier (seconds), while RTKs are like submitting a work order to remodel the factory floor (minutes to hours).',
      analogyBreak: 'Insulin RTK also has rapid metabolic effects (like GLUT4 translocation) in addition to slower transcriptional changes.',
      clinical: 'In acute asthma (L12), β2-adrenergic agonists (albuterol) act on airway smooth muscle GPCRs to promote bronchodilation; in T1DM, lack of insulin ligand halts RTK signaling.'
    },
    {
      id: 'c_l11_vitamins', topicId: 'L11', title: 'Fat-Soluble (A, D) & Water-Soluble Micronutrients',
      source: 'Minerals & Vitamins 2026 (Lecture emphasis, Slides 4–16)',
      summary: 'Fat-soluble vitamins (A, D, E, K) depend on lipid/chylomicron absorption and carry toxicity risk; Vitamin A drives vision and epithelial differentiation while Vitamin D requires liver+kidney hydroxylation for Ca2+ homeostasis.',
      core: 'Vitamins: Fat-soluble (A, D, E, K) vs. Water-soluble (C; B-complex: energy-releasing B1/B2/B3/B5/B7, hematopoietic B9/B12, AA metabolism B6). Vitamin A: 11-cis retinal + opsin = rhodopsin; retinoic acid regulates epithelial gene differentiation; transported via chylomicrons to liver, then circulating RBP + transthyretin (prevents glomerular filtration). Vitamin D: D2/D3 (inactive) → liver 25-hydroxylase → 25-OH D3 → kidney 1-hydroxylase → active 1,25-(OH)2 D3 (Calcitriol) → intestinal Calbindin (↑Ca2+ absorption) & osteoblast bone mineralization.',
      mechanism: 'Because RBP has a low molecular mass, binding transthyretin prevents loss into urine at the glomerulus. Because renal 1-hydroxylase performs the final activation of Vitamin D, chronic kidney disease causes functional Vitamin D deficiency.',
      links: 'Links to L6 chylomicrons (fat malabsorption causes A/D/E/K deficiency) and L10 intracellular nuclear receptors (retinoic acid & calcitriol).',
      traps: 'Do not reverse the hydroxylation organs: Liver = 25-hydroxylase FIRST; Kidney = 1-hydroxylase SECOND.',
      analogy: 'Vitamin D activation is a two-key launch code: the liver turns Key 25, and the kidney turns Key 1 to arm Calcitriol.',
      analogyBreak: 'Unlike a binary switch, 25-OH D3 is the main circulating storage/clinical lab marker, and renal 1-hydroxylase is tightly regulated by PTH and Ca2+/PO4.',
      clinical: 'Hypovitaminosis A → night blindness (nyctalopia) & corneal keratinization; Hypervitaminosis A → hair loss, dry skin, hepatomegaly, teratogenesis. Hypovitaminosis D / CKD → rickets (unmineralized soft pliable bone) & fractures; Hypervitaminosis D → hypercalcemia, muscle weakness, renal calculi.'
    },
    {
      id: 'c_l12_blood', topicId: 'L12', title: 'Blood Composition, ABO/Rh, Hemostasis & Immunity',
      source: 'Key Notes: Hematology & Immunology (YZ, pp. 1–5)',
      summary: 'Centrifuged blood separates into plasma (55%), buffy coat (<1%), and erythrocytes (45%); hemostasis stops bleeding in 3 coordinated steps, while innate and adaptive immunity clear pathogens.',
      core: 'Plasma (90–92% water, 7–8% albumin/globulins/fibrinogen). Hematopoiesis occurs mainly in red bone marrow. ABO: A has A-Ag/anti-B; B has B-Ag/anti-A; AB has A&B-Ag/no Ab (universal RBC recipient); O has no Ag/anti-A & anti-B (universal RBC donor). Rh(D): Rh- lacks natural anti-D until sensitized. Hemostasis: (1) Vascular spasm (endothelin), (2) Platelet plug (adhesion via vWF-collagen → activation releasing ADP/serotonin/TXA2 → aggregation), (3) Coagulation (fibrin mesh); Plasmin mediates fibrinolysis. Immunity: Innate (rapid, no memory: barriers, neutrophils, macrophages, NK cells; 5-step phagocytosis) vs. Adaptive (slower initial, memory: T-cell mediated, B-cell/plasma-cell antibodies; IgG most abundant & crosses placenta).',
      mechanism: 'Pretransfusion typing and cross-matching (recipient plasma + donor RBCs) prevent recipient antibodies from binding donor RBC antigens and triggering acute hemolytic transfusion reaction.',
      links: 'Connects to L10 β2-adrenergic agonists (albuterol in acute asthma) and L9 apoptosis (NK cells killing virus-infected/cancer cells).',
      traps: 'Platelets are cell fragments, NOT complete cells. Rh-negative individuals do NOT naturally possess anti-D antibodies without prior Rh+ exposure.',
      analogy: 'Platelet plug formation is piling sandbags into a levee breach (vWF is the mortar gluing sandbags to collagen), and coagulation is pouring concrete (fibrin) over the bags.',
      analogyBreak: 'Unlike static concrete, fibrin clots are actively remodeled and dissolved by plasmin (fibrinolysis) once the vessel heals.',
      clinical: 'Deep Vein Thrombosis (DVT: immobility, travel, injury, pregnancy) is diagnosed via D-dimer + lower-extremity venous ultrasound and treated with anticoagulants (rivaroxaban, warfarin) or catheter-directed thrombolysis.'
    }
  ];

export const MINDMAP_TREES = {
    L1: {
      id: 'L1',
      title: 'The Ingredients of Life',
      lecturer: 'Lecture emphasis',
      deck: '01 Slides - The Ingredients of Life (Core S14–S55)',
      root: {
        id: 'L1_root',
        label: 'L1: Ingredients of Life',
        sub: 'Chemistry, Water & 4 Biomolecules',
        slides: 'S14–S55',
        note: 'Biochemistry explains biological form and function in chemical terms: bonding, water/pH buffering, and the 4 core biomolecule classes.',
        bullets: [
          'Core elements of biomolecules: H, C, O, N (S15).',
          'Functional groups and 3D structure determine biological activity (S16).',
          'Four major classes: carbohydrates, proteins, lipids, and nucleic acids (S55).'
        ],
        keywords: ['water', 'buffer', 'bicarbonate', 'proton', 'bond', 'biomolecule']
      },
      branches: [
        {
          id: 'L1_b1',
          label: 'Chemical Bonds',
          sub: 'Covalent, Ionic & H-Bonds',
          slides: 'S17–S20',
          color: 'plum',
          note: 'Atoms form molecules via electron sharing (covalent), electron transfer (ionic), or dipole attractions (hydrogen bonds).',
          bullets: [
            'Covalent bond: sharing outer-shell electron pair(s) between atoms (S18).',
            'Ionic bond: electrostatic attraction after losing/gaining outer-shell electrons (S19).',
            'Hydrogen bond: H bonded to electronegative atom (O/N) attracted to another electronegative atom with lone pair (S20).'
          ],
          keywords: ['covalent', 'ionic', 'hydrogen bond', 'bond'],
          children: [
            {
              id: 'L1_b1_c1',
              label: 'Covalent vs Ionic',
              sub: 'Shared e⁻ vs Charged Ions',
              slides: 'S18–S19',
              note: 'Covalent compounds share outer-shell electrons; ionic compounds form positive/negative ions via electron transfer.',
              bullets: [
                'Atom is the smallest unit retaining elemental chemical properties (S17).',
                'Covalent bonds stabilize organic biomolecule backbones (S18).',
                'Ionic bonds dissociate readily in polar aqueous environments (S19).'
              ],
              keywords: ['covalent', 'ionic']
            },
            {
              id: 'L1_b1_c2',
              label: 'Hydrogen Bonding',
              sub: 'Special Dipole-Dipole',
              slides: 'S20',
              note: 'Individually weak, collectively vital for water cohesion, protein folding, and DNA base-pairing.',
              bullets: [
                'Requires H covalently bound to strongly electronegative atom (N, O) (S20).',
                'Forms dynamic network in liquid water enabling proton hopping (S20, S22).'
              ],
              keywords: ['hydrogen bond', 'h-bond']
            }
          ]
        },
        {
          id: 'L1_b2',
          label: 'Water & Blood Buffer',
          sub: 'Proton Hopping & pH 7.4',
          slides: 'S21–S25',
          color: 'sage',
          note: 'Water ionization drives ultra-fast proton hopping, while the bicarbonate system buffers blood plasma near pH 7.4.',
          bullets: [
            'Proton hopping: rapid H⁺ diffusion across H-bonded water network—faster than Na⁺ or K⁺ (S22–S23).',
            'Bicarbonate buffer: CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻ (S24–S25).',
            'Normal blood H₂CO₃ : HCO₃⁻ ratio is 1 : 20, maintaining pH ~7.4 (S25).'
          ],
          clinical: 'Blood pH stability relies on lungs (CO₂) and kidneys (HCO₃⁻) preserving the 1:20 ratio.',
          keywords: ['proton', 'hopping', 'bicarbonate', 'buffer', 'ph', '7.4', '1:20', 'water'],
          children: [
            {
              id: 'L1_b2_c1',
              label: 'Proton Hopping',
              sub: 'Fast H⁺ Transfer in Water',
              slides: 'S22–S23',
              note: 'Hydronium ions relay protons through H-bonded water chains without a single ion physically diffusing the whole distance.',
              bullets: [
                'Faster movement of H⁺ than dissolved Na⁺ or K⁺ ions (S23).',
                'Essential for rapid biological proton transfer reactions (S23).'
              ],
              keywords: ['proton', 'hopping', 'hydronium']
            },
            {
              id: 'L1_b2_c2',
              label: 'Bicarbonate Buffer',
              sub: '1:20 Ratio at Blood pH 7.4',
              slides: 'S24–S25',
              note: 'Effective physiological buffer near pH 7.4 because plasma H₂CO₃ equilibrates with dissolved CO₂.',
              bullets: [
                'Equilibrium: CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻ (S25).',
                'Normal ratio of carbonic acid to bicarbonate is 1 : 20 (S25).'
              ],
              keywords: ['bicarbonate', 'buffer', 'hco3', 'co2', 'ph']
            }
          ]
        },
        {
          id: 'L1_b3',
          label: 'Carbohydrates & Lipids',
          sub: 'Fuel & Structural Polymers',
          slides: 'S26–S30, S38–S45',
          color: 'ochre',
          note: 'Carbohydrates (C:H:O = 1:2:1) supply rapid glucose fuel and fiber; water-insoluble lipids yield >2× the energy of glucose.',
          bullets: [
            'Carbohydrates: Cn(H₂O)n; monosaccharides → disaccharides (dehydration) → polysaccharides (cellulose, starch, glycogen) (S27–S29).',
            'Lipids: water-insoluble organic compounds; fatty acid oxidation yields >2× energy vs glucose (S39–S40).',
            'Fatty acids classified by chain length and C=C double bonds (saturated vs unsaturated) (S41–S43).',
            'Acetyl-CoA (2C) is the central link between glycolysis, β-oxidation, and fatty acid synthesis (S44).'
          ],
          crossTopic: { topicId: 'L4', label: 'Deep dive: L4 Carbohydrates & L6 Lipids' },
          keywords: ['carbohydrate', 'disaccharide', 'polysaccharide', 'lipid', 'fatty acid', 'acetyl-coa'],
          children: [
            {
              id: 'L1_b3_c1',
              label: 'Carb Hierarchy',
              sub: 'Mono → Di → Polysaccharides',
              slides: 'S27–S30',
              note: 'Disaccharides form by dehydration and require specific enzymes to digest; cellulose provides structural fiber.',
              bullets: [
                'General formula Cn(H₂O)n with 1:2:1 C:H:O ratio (S27).',
                'Cellulose is a tough, elongated structural polysaccharide (S29).'
              ],
              crossTopic: { topicId: 'L4', label: 'Jump to L4 Carbohydrates' },
              keywords: ['carbohydrate', 'cellulose', 'disaccharide']
            },
            {
              id: 'L1_b3_c2',
              label: 'Fatty Acids & TAG',
              sub: '>2× Glucose Energy & Acetyl-CoA',
              slides: 'S39–S45',
              note: 'Saturated fats pack tightly (solid at room temp); unsaturated fats contain C=C double bonds.',
              bullets: [
                'Complete fatty acid oxidation yields >2× energy vs glucose (S40, S45).',
                'Acetyl-CoA (2C) is the key precursor for fatty acid synthesis (S44).'
              ],
              crossTopic: { topicId: 'L6', label: 'Jump to L6 Lipids' },
              keywords: ['fatty acid', 'saturated', 'unsaturated', 'triacylglycerol', 'acetyl-coa']
            }
          ]
        },
        {
          id: 'L1_b4',
          label: 'Proteins & Nucleic Acids',
          sub: '1°–4° Folding & DNA/RNA',
          slides: 'S31–S37, S46–S54',
          color: 'slate',
          note: 'Proteins fold from amino acid chains into functional 3D structures; nucleic acids store and transmit genetic information.',
          bullets: [
            'Proteins: amino acids linked by peptide bonds (condensation) folding through 1°→2°→3°→4°; misfolding causes disease (S32–S36).',
            'Nucleotide = 5C sugar + nitrogenous base + phosphate; Nucleoside = sugar + base only (S48–S49).',
            'DNA: anti-parallel double helix, phosphodiester backbone, H-bonds (A=T 2, G≡C 3), nucleus >20,000 genes (S50–S53).',
            'RNA: single-stranded with Uracil; destinations "M-T-R" (mRNA, tRNA, rRNA) (S52–S54).'
          ],
          crossTopic: { topicId: 'L2', label: 'Deep dive: L2 Proteins & L9 DNA' },
          keywords: ['protein', 'misfolding', 'nucleotide', 'nucleoside', 'dna', 'rna', 'phosphodiester'],
          children: [
            {
              id: 'L1_b4_c1',
              label: 'Protein Levels & Misfolding',
              sub: 'Peptide Bonds → 3D Function',
              slides: 'S32–S37',
              note: 'Genetic or environmental stress can misfold normal proteins into dysfunctional or toxic aggregates.',
              bullets: [
                '1° sequence (peptide bonds), 2° local folds, 3° globular 3D fold, 4° multi-subunit (S34–S35).',
                'Digested dietary proteins supply amino acids absorbed in GI tract (S37).'
              ],
              crossTopic: { topicId: 'L2', label: 'Jump to L2 Amino Acids & Proteins' },
              keywords: ['protein', 'peptide', 'misfolding']
            },
            {
              id: 'L1_b4_c2',
              label: 'DNA vs RNA & M-T-R',
              sub: 'Phosphodiester vs H-Bonds',
              slides: 'S47–S54',
              note: 'Distinguish nucleoside (no phosphate) vs nucleotide (with phosphate) and backbone phosphodiester vs inter-strand H-bonds.',
              bullets: [
                'A–T forms 2 H-bonds; G–C forms 3 H-bonds (S51).',
                'Nucleoside + phosphate = nucleotide; Deoxyribose in DNA vs Ribose in RNA (S49).'
              ],
              crossTopic: { topicId: 'L9', label: 'Jump to L9 DNA & Cell Cycle' },
              keywords: ['dna', 'rna', 'nucleotide', 'nucleoside', 'phosphodiester']
            }
          ]
        }
      ]
    },

    L2: {
      id: 'L2',
      title: 'Amino Acids & Proteins',
      lecturer: 'Lecture emphasis',
      deck: '02 Slides - Amino Acids & Proteins (Core S04–S39)',
      root: {
        id: 'L2_root',
        label: 'L2: Amino Acids & Proteins',
        sub: 'R-Groups, pI, 1°–4° Structure & Misfolding',
        slides: 'S04–S39',
        note: 'Amino acid R-group chemistry governs zwitterion charge (pI), folding across 4 structural levels, and clinical misfolding disorders.',
        bullets: [
          'Proteins act as enzymes, transporters, motors, receptors, and hormones (e.g., 51-AA insulin) (S04–S05).',
          'All human proteinogenic amino acids are L-isomers; all except Glycine are chiral (S07).',
          'Side-chain interactions drive 3D folding; mutations or prions cause misfolding pathology (S31–S38).'
        ],
        keywords: ['amino acid', 'protein', 'chirality', 'pi', 'helix', 'misfolding']
      },
      branches: [
        {
          id: 'L2_b1',
          label: 'Structure & R-Groups',
          sub: 'α-Carbon, L-Form & 3 Classes',
          slides: 'S06–S13',
          color: 'plum',
          note: 'Every amino acid shares an α-carbon bonded to –NH₃⁺, –COO⁻, –H, and a unique R group determining polarity.',
          bullets: [
            'Glycine is the only achiral amino acid; human proteins use L-amino acids (S07).',
            'Non-polar (hydrophobic): hydrocarbon R-groups buried in protein core (S09–S10).',
            'Polar uncharged (hydrophilic): exposed on surface, form H-bonds (S11).',
            'Polar charged (acidic/basic): protonated/deprotonated at cellular pH (S12).'
          ],
          keywords: ['glycine', 'chiral', 'hydrophobic', 'hydrophilic', 'polar', 'r group'],
          children: [
            {
              id: 'L2_b1_c1',
              label: 'Chiral α-Carbon',
              sub: 'L-Isomers (Except Glycine)',
              slides: 'S06–S07',
              note: 'Four different groups on the α-carbon create chirality; Glycine has two H atoms so it is achiral.',
              bullets: [
                'α-carbon links amino group, carboxyl group, H, and R side chain (S06).',
                'Only L-amino acids are incorporated into human proteins (S07).'
              ],
              keywords: ['chiral', 'glycine', 'alpha carbon']
            },
            {
              id: 'L2_b1_c2',
              label: 'Hydrophobic vs Hydrophilic',
              sub: 'Core Burial vs Surface Charge',
              slides: 'S09–S13',
              note: 'Hydrophobic side chains cluster inside globular proteins to maximize stability in water.',
              bullets: [
                'Non-polar R-groups lack O/N atoms and avoid water (S10).',
                'Polar charged R-groups carry electrostatic charges at physiological pH (S12).'
              ],
              keywords: ['hydrophobic', 'polar', 'charged']
            }
          ]
        },
        {
          id: 'L2_b2',
          label: 'Chemical Properties',
          sub: 'Zwitterion, pI & UV 280 nm',
          slides: 'S14–S18',
          color: 'sage',
          note: 'Isoelectric point (pI) determines net charge at blood pH 7.4; aromatic rings absorb UV at 280 nm.',
          bullets: [
            'At pH = pI, net charge is 0 (zwitterion) (S15).',
            'If pI > 7.4 (e.g., therapeutic antibodies pI 8.0–9.0), protein carries net positive charge in blood (S16–S17).',
            'Tyrosine & Tryptophan strongly absorb UV light at 280 nm due to aromatic rings (S18).'
          ],
          clinical: 'Therapeutic antibodies have pI 8.0–9.0, giving them positive charge at physiological pH 7.4 for pharmacokinetics/cellular uptake.',
          keywords: ['zwitterion', 'pi', 'isoelectric', '280', 'tyrosine', 'tryptophan', 'antibody'],
          children: [
            {
              id: 'L2_b2_c1',
              label: 'Isoelectric Point (pI)',
              sub: 'Net Charge vs Blood pH 7.4',
              slides: 'S15–S17',
              note: 'Below pI → net positive (+); above pI → net negative (−); at pI → neutral zwitterion.',
              bullets: [
                'Zwitterion has balanced positive and negative charges (S15).',
                'Therapeutic antibodies (pI 8.0–9.0) are positively charged at blood pH 7.4 (S17).'
              ],
              keywords: ['pi', 'isoelectric', 'zwitterion', 'antibody']
            },
            {
              id: 'L2_b2_c2',
              label: 'UV 280 nm Absorption',
              sub: 'Tyrosine & Tryptophan Rings',
              slides: 'S18',
              note: 'Used spectrophotometrically to quantify protein concentration in lab assays.',
              bullets: [
                'Aromatic side chains of Tyr and Trp strongly absorb at 280 nm (S18).'
              ],
              keywords: ['280', 'aromatic', 'tyrosine', 'tryptophan']
            }
          ]
        },
        {
          id: 'L2_b3',
          label: '4 Structural Levels',
          sub: '1° Peptide → 2° α/β → 3° → 4°',
          slides: 'S19–S33',
          color: 'ochre',
          note: 'Primary sequence dictates secondary α-helices/β-sheets, tertiary 3D folding, and quaternary multi-subunit assembly.',
          bullets: [
            '1° structure: linear AA sequence held by covalent peptide bonds (S21–S22).',
            '2° structure: backbone H-bonds—α-helix (C=O of n to –NH of n+4) & β-sheet; Proline & Glycine ("P&G") are helix breakers found in β-turns (S23–S28).',
            '3° structure: fibrous (repetitive 2°) vs globular (buried hydrophobic core); stabilized by R-group interactions (S30–S32).',
            '4° structure: multiple polypeptide subunits (e.g., hemoglobin α₂β₂, insulin 2 chains) (S05, S33).'
          ],
          keywords: ['primary', 'secondary', 'alpha helix', 'beta', 'proline', 'glycine', 'tertiary', 'quaternary'],
          children: [
            {
              id: 'L2_b3_c1',
              label: 'α-Helix & Helix Breakers',
              sub: 'n → n+4 H-Bond; Pro & Gly',
              slides: 'S24–S28',
              note: 'Proline introduces a rigid kink and lacks an amide H; Glycine is too flexible—both destabilize α-helices and favor β-turns.',
              bullets: [
                'α-helix stabilized by H-bond between residue n (C=O) and n+4 (–NH) (S24).',
                'Proline (P) and Glycine (G) act as "helix breakers" common in β-turns (S25, S28).'
              ],
              keywords: ['helix', 'proline', 'glycine', 'n+4', 'beta']
            },
            {
              id: 'L2_b3_c2',
              label: 'Tertiary & Quaternary',
              sub: 'Fibrous vs Globular; Subunits',
              slides: 'S30–S33',
              note: 'Folding buries hydrophobic side chains away from water to increase thermodynamic stability.',
              bullets: [
                'Unfolded proteins expose non-polar R-groups to water, lowering stability (S32).',
                '4° applies only to multimeric proteins made of ≥2 polypeptide subunits (S33).'
              ],
              keywords: ['tertiary', 'quaternary', 'fibrous', 'globular', 'subunit']
            }
          ]
        },
        {
          id: 'L2_b4',
          label: 'Misfolding Disorders',
          sub: 'Sickle Cell & Prion Disease',
          slides: 'S34–S38',
          color: 'slate',
          note: 'Altered primary sequence or conformational conversion from α-helix to β-sheet causes severe human disease.',
          bullets: [
            'Sickle Cell Anemia: genetic defect in hemoglobin β-subunit (α-subunit normal) distorts RBCs into sickles (S35).',
            'Spongiform Encephalopathy (Prion): infectious PrPˢᶜ converts normal neuronal α-helix-rich PrPᶜ into β-sheet-rich aggregates (S36–S38).'
          ],
          clinical: 'PrPᶜ (normal, α-helical surface glycoprotein) → PrPˢᶜ (misfolded β-conformation) causes sponge-like neurodegeneration.',
          keywords: ['sickle', 'prion', 'prpc', 'prpsc', 'spongiform', 'misfolding'],
          children: [
            {
              id: 'L2_b4_c1',
              label: 'Sickle Cell Anemia',
              sub: 'Abnormal Hb β-Subunit',
              slides: 'S35',
              note: 'Single amino acid mutation in the β-globin chain alters 3°/4° assembly and deforms RBC disc morphology.',
              bullets: [
                'Normal α-subunit; mutated β-subunit causes hemoglobin polymerization (S35).'
              ],
              keywords: ['sickle', 'hemoglobin', 'beta']
            },
            {
              id: 'L2_b4_c2',
              label: 'Prion Encephalopathy',
              sub: 'PrPᶜ (α) → PrPˢᶜ (β-Sheet)',
              slides: 'S36–S38',
              note: 'Ingested PrPˢᶜ templates conformational misfolding of normal neuronal PrPᶜ into insoluble β-sheet plaques.',
              bullets: [
                'Normal PrPᶜ protects neurons against oxidative stress and aids cell adhesion (S37).',
                'PrPˢᶜ ("Scrapie") induces α-to-β conversion causing spongiform brain damage (S38).'
              ],
              keywords: ['prion', 'prpc', 'prpsc', 'spongiform']
            }
          ]
        }
      ]
    },

    L3: {
      id: 'L3',
      title: 'Biocatalysis & Enzyme Kinetics',
      lecturer: 'Prof. Albert Cheung',
      deck: '03 Slides - Biocatalyst (Core S03–S65, excl. ref-only S59)',
      root: {
        id: 'L3_root',
        label: 'L3: Biocatalysis & Kinetics',
        sub: 'Catalysis, Michaelis-Menten, Inhibition & Regulation',
        slides: 'S03–S65',
        note: 'Enzymes accelerate reactions by lowering activation energy (ΔG‡) via binding energy, follow Michaelis-Menten kinetics, and are tightly regulated and targeted by drugs.',
        bullets: [
          '1 IU = enzyme catalyzing 1 µmol substrate/min; 7 EC classes with 4-digit codes (S04–S05).',
          'Enzymes lower ΔG‡ without changing reaction equilibrium (S15–S17).',
          'Kinetics, inhibition, and regulation underpin pharmacology and clinical diagnostics (S38–S65).'
        ],
        keywords: ['enzyme', 'km', 'vmax', 'inhibition', 'allosteric', 'kinetics']
      },
      branches: [
        {
          id: 'L3_b1',
          label: 'Enzyme Structure & Mechanism',
          sub: 'Active Site, Coenzymes & ΔG‡',
          slides: 'S04–S17',
          color: 'plum',
          note: 'Active sites bind substrates specifically (Induced Fit), releasing binding energy (ΔGB) to lower transition-state ΔG‡.',
          bullets: [
            'Active site is a small 3D cleft formed by residues from distant regions of the polypeptide (S07).',
            'Coenzymes (organic, e.g. Vit B6 PLP >100 reactions) & mineral cofactors (Fe, I); tightly bound = prosthetic group (S08–S11).',
            'Models: Lock-and-key vs Induced fit (conformational complementarity to transition state) (S14).',
            'Binding energy (ΔGB) from weak E–S interactions lowers activation energy ΔG‡ (S15–S17).'
          ],
          crossTopic: { topicId: 'L11', label: 'Link: L11 Vitamins & Minerals as Coenzymes' },
          keywords: ['active site', 'coenzyme', 'cofactor', 'prosthetic', 'induced fit', 'activation energy'],
          children: [
            {
              id: 'L3_b1_c1',
              label: 'Coenzymes & Cofactors',
              sub: 'Vitamins (B6) & Minerals (Fe/I)',
              slides: 'S08–S11',
              note: 'Transiently bound coenzymes carry functional groups; permanently bound ones are prosthetic groups.',
              bullets: [
                'Vitamin B6 deficiency causes neurologic symptoms (S09–S10).',
                'Mineral cofactors: Iron deficiency → anemia; Iodine → goiter (S11).'
              ],
              keywords: ['coenzyme', 'cofactor', 'vitamin b6', 'prosthetic']
            },
            {
              id: 'L3_b1_c2',
              label: 'Lowering ΔG‡ via ΔGB',
              sub: 'Induced Fit & Transition State',
              slides: 'S14–S17',
              note: 'Enzymes stabilize the transition state (‡) using weak non-covalent binding energy (ΔGB).',
              bullets: [
                'Induced fit optimizes alignment for transition-state stabilization (S14).',
                'ΔGB offsets the activation energy barrier ΔG‡ (S16–S17).'
              ],
              keywords: ['activation energy', 'induced fit', 'binding energy', 'transition state']
            }
          ]
        },
        {
          id: 'L3_b2',
          label: 'Michaelis-Menten Kinetics',
          sub: 'Km, Vmax, Lineweaver-Burk & kcat',
          slides: 'S18–S36',
          color: 'sage',
          note: 'Steady-state kinetics relates velocity V₀ to [S], yielding affinity (Km), capacity (Vmax), and catalytic efficiency (kcat/Km).',
          bullets: [
            'V₀ = Vmax[S] / (Km + [S]); steady-state assumes constant [ES] (S21–S25).',
            'Km = [S] at ½ Vmax; approximates Kd (lower Km = higher substrate affinity) (S26–S30).',
            'Lineweaver-Burk (1/V₀ vs 1/[S]): y-intercept = 1/Vmax, x-intercept = −1/Km, slope = Km/Vmax (S32–S33).',
            'Turnover number kcat = Vmax / [Etotal] (s⁻¹); kcat/Km measures catalytic efficiency (S34–S36).'
          ],
          keywords: ['michaelis', 'km', 'vmax', 'lineweaver', 'kcat', 'affinity'],
          children: [
            {
              id: 'L3_b2_c1',
              label: 'Km & Vmax Meaning',
              sub: 'Km = [S] at ½Vmax ≈ Kd',
              slides: 'S24–S30',
              note: 'When k₂ ≪ k₋₁, Km ≈ k₋₁/k₁ = dissociation constant of ES complex, inversely reflecting affinity.',
              bullets: [
                'Vmax = k₂[Et] when enzyme is 100% saturated ([ES] = [Et]) (S25, S34).',
                'Lower Km means higher affinity of enzyme for substrate (S30).'
              ],
              keywords: ['km', 'vmax', 'affinity', 'dissociation']
            },
            {
              id: 'L3_b2_c2',
              label: 'Lineweaver-Burk & kcat/Km',
              sub: 'Double-Reciprocal Linear Plot',
              slides: 'S32–S36',
              note: 'Double-reciprocal plotting turns hyperbolas into straight lines so inhibition patterns are visually distinct.',
              bullets: [
                '1/V₀ = (Km/Vmax)(1/[S]) + 1/Vmax (S33).',
                'kcat = turnover number (s⁻¹); kcat/Km compares catalytic efficiency (S35–S36).'
              ],
              keywords: ['lineweaver', 'reciprocal', 'kcat']
            }
          ]
        },
        {
          id: 'L3_b3',
          label: 'Enzyme Inhibition',
          sub: 'Competitive, Noncomp & Irreversible',
          slides: 'S38–S45, S60–S61',
          color: 'ochre',
          note: 'Inhibitors alter Km and/or Vmax depending on whether they compete at the active site or bind elsewhere/covalently.',
          bullets: [
            'Competitive: binds active site; ↑ apparent Km, Vmax unchanged (overcome by high [S]); e.g. Statins (S40–S42).',
            'Noncompetitive: binds allosteric/distinct site (E or ES); ↓ Vmax, Km unchanged (S43–S44).',
            'Irreversible: covalent modification of active site; lethal toxins include DIPF & Parathion (organophosphates) (S45, S60–S61).'
          ],
          clinical: 'Statins competitively inhibit HMG-CoA reductase; organophosphates (DIPF/Parathion) irreversibly inhibit AChE.',
          keywords: ['competitive', 'noncompetitive', 'irreversible', 'statin', 'dipf', 'inhibitor'],
          children: [
            {
              id: 'L3_b3_c1',
              label: 'Competitive Inhibition',
              sub: '↑Km, Same Vmax (Statins)',
              slides: 'S40–S42',
              note: 'Lines intersect on the y-axis (1/Vmax unchanged) on Lineweaver-Burk plot; high [S] outcompetes inhibitor.',
              bullets: [
                'Structural analog competes for active site (S40–S41).',
                'Statins inhibit de novo cholesterol synthesis to lower plasma cholesterol (S41).'
              ],
              keywords: ['competitive', 'statin', 'km']
            },
            {
              id: 'L3_b3_c2',
              label: 'Noncompetitive & Irreversible',
              sub: '↓Vmax Same Km | Covalent Toxins',
              slides: 'S43–S45, S60–S61',
              note: 'Noncompetitive lines intersect on x-axis (−1/Km unchanged); irreversible inhibitors form covalent bonds.',
              bullets: [
                'Noncompetitive binds distinct site on E or ES → lowers Vmax only (S43–S44).',
                'Irreversible covalent poisons: DIPF and Parathion (absorbed through skin/mucosa) (S45, S61).'
              ],
              keywords: ['noncompetitive', 'irreversible', 'dipf', 'parathion']
            }
          ]
        },
        {
          id: 'L3_b4',
          label: 'Regulation & Clinical Uses',
          sub: 'Allosteric, Covalent, Zymogens & Drugs',
          slides: 'S46–S65',
          color: 'slate',
          note: 'Cells prevent uncontrolled metabolic flux via 3 regulatory modes; medicine uses enzymes as drug targets, markers, and therapies.',
          bullets: [
            'Allosteric: multi-subunit enzymes (e.g., ATCase activated by ATP, inhibited by end-product CTP) (S48–S49).',
            'Reversible covalent modification: Kinases phosphorylate, Phosphatases dephosphorylate (e.g., glycogen phosphorylase) (S50–S52).',
            'Proteolytic cleavage: inactive zymogens activated on demand; premature activation causes acute pancreatitis (S53–S55).',
            'Clinical: Penicillin (transpeptidase), HIV protease inhibitors, diagnostic ALT (SGPT)/AST (SGOT), Alteplase/t-PA thrombolysis (S57–S65).'
          ],
          clinical: 'Premature zymogen activation in pancreatic ducts causes life-threatening acute pancreatitis; serum ALT/AST diagnose tissue damage.',
          keywords: ['allosteric', 'kinase', 'zymogen', 'pancreatitis', 'penicillin', 'alteplase', 't-pa', 'alt', 'ast'],
          children: [
            {
              id: 'L3_b4_c1',
              label: '3 Regulatory Modes',
              sub: 'Allosteric, Phosphorylation, Zymogens',
              slides: 'S48–S55',
              note: 'Fast fine-tuning (allosteric/phosphorylation) vs irreversible activation of stored digestive zymogens.',
              bullets: [
                'ATCase: ATP = positive effector, CTP = negative feedback (S49).',
                'Kinase adds phosphate; glycogen phosphorylase breaks down glycogen (S51–S52).',
                'Zymogen premature activation → pancreatic duct necrosis (acute pancreatitis) (S54–S55).'
              ],
              keywords: ['allosteric', 'atcase', 'kinase', 'zymogen', 'pancreatitis']
            },
            {
              id: 'L3_b4_c2',
              label: 'Drugs, Markers & t-PA',
              sub: 'Penicillin, ALT/AST, Alteplase',
              slides: 'S57–S65',
              note: 'Enzymes serve as antibiotic/antiviral targets, diagnostic serum biomarkers, and recombinant thrombolytics.',
              bullets: [
                'Penicillin inhibits bacterial transpeptidase (peptidoglycan cross-linking) (S57).',
                'Serum ALT (SGPT) & AST (SGOT) are clinical diagnostic markers (S62–S63).',
                'Alteplase (t-PA) is a serine protease thrombolytic activating plasminogen (S65).'
              ],
              crossTopic: { topicId: 'L12', label: 'Link: L12 Fibrinolysis (t-PA → Plasmin)' },
              keywords: ['penicillin', 'hiv', 'alt', 'ast', 'alteplase', 't-pa']
            }
          ]
        }
      ]
    },

    L4: {
      id: 'L4',
      title: 'Carbohydrates & Derivatives',
      lecturer: 'Prof. Albert Cheung',
      deck: '04 Slides - Carbohydrates (Core S03–S52, excl. ref-only S09, S35)',
      root: {
        id: 'L4_root',
        label: 'L4: Carbohydrates',
        sub: 'Stereochemistry, Linkages, Digestion & Non-Energy Roles',
        slides: 'S03–S52',
        note: 'Carbohydrates span chiral monosaccharides, glycosidic disaccharides/polysaccharides, brush-border digestion, and vital non-energy roles (glycoproteins, HbA1c, glucuronidation).',
        bullets: [
          'Formula (CH₂O)n (n ≥ 3); aldose (glucose) vs ketose (fructose) (S06–S08).',
          'Glycosidic bond stereochemistry (α vs β) dictates digestibility by human enzymes (S28–S33).',
          'Non-energy roles: ribose in coenzymes/DNA, ABO antigens, GAGs, HbA1c, and glucuronidation (S41–S52).'
        ],
        keywords: ['carbohydrate', 'monosaccharide', 'anomer', 'glycosidic', 'starch', 'glycogen', 'hba1c']
      },
      branches: [
        {
          id: 'L4_b1',
          label: 'Monosaccharides & Reactions',
          sub: 'Chirality, Mutarotation & Reducing Sugars',
          slides: 'S06–S26',
          color: 'plum',
          note: 'Monosaccharides form cyclic hemiacetals (α/β anomers) that interconvert by mutarotation and reduce Cu²⁺ in Benedict’s test.',
          bullets: [
            'Enantiomers (D/L mirror images; 1:1 = racemic) vs Diastereomers (non-mirror stereoisomers) (S10–S15).',
            'Cyclic Haworth rings form in ≥5C sugars; C1 –OH orientation defines α vs β anomers (S16–S18, S26).',
            'Mutarotation equilibrium of D-glucose: ~1/3 α, ~2/3 β, trace open-chain aldehyde (makes glucose a reducing sugar!) (S19, S24).',
            'Ketoses (fructose) are reducing sugars via tautomerization to aldoses; reduction yields alditols (sorbitol, xylitol) (S20–S25).'
          ],
          keywords: ['enantiomer', 'diastereomer', 'anomer', 'mutarotation', 'reducing', 'tautomerization', 'alditol'],
          children: [
            {
              id: 'L4_b1_c1',
              label: 'Stereoisomers & Anomers',
              sub: 'Fischer → Haworth; α vs β C1',
              slides: 'S10–S19, S26',
              note: 'Glucose has 4 chiral centers; cyclization creates a new anomeric center at C1.',
              bullets: [
                'α-D-glucose and β-D-glucose differ only at C1 –OH (anomers) (S26).',
                'Equilibrium: ~1/3 α-form, ~2/3 β-form via open-chain mutarotation (S19).'
              ],
              keywords: ['anomer', 'mutarotation', 'haworth', 'fischer', 'chiral']
            },
            {
              id: 'L4_b1_c2',
              label: 'Oxidation & Reduction',
              sub: 'Benedict’s Test & Alditols',
              slides: 'S20–S25',
              note: 'Aldoses oxidize to carboxylic acids (glucose → gluconic acid); Sucrose is non-reducing (no free anomeric C).',
              bullets: [
                'Fructose tautomerizes from ketose to aldose to give positive Benedict’s test (S22–S23).',
                'Reduction of C=O forms sugar alcohols (alditols: sorbitol, xylitol) (S25).'
              ],
              keywords: ['benedict', 'reducing', 'tautomerization', 'sucrose', 'sorbitol']
            }
          ]
        },
        {
          id: 'L4_b2',
          label: 'Di- & Polysaccharides',
          sub: 'Maltose/Lactose/Sucrose; Starch/Glycogen/Cellulose',
          slides: 'S27–S34',
          color: 'sage',
          note: 'Glycosidic bond linkage (α1→4, α1→6, β1→4) determines whether a polymer is energy storage or indigestible fiber.',
          bullets: [
            'Maltose = α-Glc + α-Glc; Lactose = β-Gal + β-Glc; Sucrose = α-Glc + β-Fru (non-reducing) (S21, S28).',
            'Starch (plants): Amylose (linear α1→4) + Amylopectin (branched α1→4 & α1→6) (S31–S32).',
            'Glycogen (animals): heavily branched α1→4 and α1→6 glucose polymer (S32).',
            'Cellulose: unbranched β(1→4) D-glucose; dietary fiber increases stool bulk, lowers transit time & dilutes gut carcinogens (S33–S34).'
          ],
          keywords: ['maltose', 'lactose', 'sucrose', 'amylose', 'amylopectin', 'glycogen', 'cellulose', 'fiber'],
          children: [
            {
              id: 'L4_b2_c1',
              label: '3 Key Disaccharides',
              sub: 'α vs β Glycosidic Bonds',
              slides: 'S27–S28',
              note: 'Condensation of hemiacetal –OH with another sugar’s –OH removes H₂O to form a glycosidic bond.',
              bullets: [
                'Maltose (α), Lactose (β), Sucrose (α-Glc + β-Fru, non-reducing) (S28).'
              ],
              keywords: ['maltose', 'lactose', 'sucrose', 'glycosidic']
            },
            {
              id: 'L4_b2_c2',
              label: 'Starch, Glycogen & Cellulose',
              sub: 'α(1→4)/α(1→6) vs β(1→4) Fiber',
              slides: 'S30–S34',
              note: 'Humans digest α-linkages for fuel but lack cellulase for β(1→4) cellulose, which serves as protective dietary fiber.',
              bullets: [
                'Amylose = unbranched α(1→4); Amylopectin & Glycogen = branched with α(1→6) (S31–S32).',
                'Dietary fiber cuts intestinal transit time and carcinogen contact (S34).'
              ],
              keywords: ['starch', 'glycogen', 'cellulose', 'amylopectin', 'fiber']
            }
          ]
        },
        {
          id: 'L4_b3',
          label: 'Digestion & Clinical Disorders',
          sub: 'α-Amylase, α-Glucosidase & Lactase',
          slides: 'S36–S40',
          color: 'ochre',
          note: 'Salivary/pancreatic α-amylases cleave α(1→4) only; brush-border enzymes finish hydrolysis and are targets in diabetes.',
          bullets: [
            'α-Amylase cleaves α(1→4) bonds (NOT α1→6), yielding maltose, maltotriose, and α-limit dextrins (S37).',
            'Brush-border enzymes: maltase, sucrase, glucoamylase, lactase (S38).',
            'α-Glucosidase inhibitors slow proximal small intestine carb breakdown to blunt post-meal glucose spikes in T2DM (S39).',
            'Lactose intolerance: age-related lactase decline → enteric bacterial fermentation → gas/bloating/diarrhea (S40).'
          ],
          clinical: 'α-Glucosidase inhibitors manage T2DM; lactase deficiency causes colonic bacterial fermentation of undigested lactose.',
          keywords: ['amylase', 'glucosidase', 'diabetes', 'lactase', 'lactose intolerance'],
          children: [
            {
              id: 'L4_b3_c1',
              label: 'Enzymatic Hydrolysis',
              sub: 'α-Amylase & Brush Border',
              slides: 'S37–S39',
              note: 'Blocking brush-border α-glucosidases delays glucose absorption in Type 2 diabetes.',
              bullets: [
                'α-Amylase leaves α(1→6) branch points intact (S37).',
                'Oral α-glucosidase inhibitors target proximal small intestine brush border (S39).'
              ],
              keywords: ['amylase', 'glucosidase', 'maltase', 'sucrase']
            },
            {
              id: 'L4_b3_c2',
              label: 'Lactose Intolerance',
              sub: 'Declining Lactase → Colonic Gas',
              slides: 'S40',
              note: 'Unabsorbed lactose reaches colon where enteric bacteria ferment it.',
              bullets: [
                'Lactase normally splits lactose into glucose + galactose in small intestine (S40).'
              ],
              keywords: ['lactose', 'lactase', 'intolerance']
            }
          ]
        },
        {
          id: 'L4_b4',
          label: 'Non-Energy Roles',
          sub: 'Ribose, ABO, GAGs, HbA1c & Glucuronidation',
          slides: 'S41–S52',
          color: 'slate',
          note: 'Beyond ATP, sugars build coenzymes, mediate immune/viral recognition, monitor glycemia (HbA1c), and detoxify drugs/bilirubin.',
          bullets: [
            'Ribose forms backbone of nucleic acids and coenzymes (NAD⁺, CoA) (S42).',
            'Glycoproteins & GAGs/proteoglycans: cell recognition, connective tissue, Influenza HA binding (S43–S46).',
            'ABO blood group terminal sugars: A = N-acetylgalactosamine, B = α-D-galactose, AB = both, O = neither (S45).',
            'HbA1c: non-enzymatic glycation of hemoglobin estimates average blood glucose over ~2–3 months (S47–S48).',
            'Glucuronidation (UGTs): conjugates insoluble drugs, steroids, and bilirubin into water-soluble glucuronides for excretion (S49–S51).'
          ],
          clinical: 'HbA1c tracks long-term glycemic control; UGT-mediated glucuronidation clears bilirubin and hydrophobic drugs.',
          crossTopic: { topicId: 'L12', label: 'Link: L12 ABO Blood Group Antigens' },
          keywords: ['ribose', 'glycoprotein', 'gag', 'abo', 'hba1c', 'glucuronidation', 'bilirubin'],
          children: [
            {
              id: 'L4_b4_c1',
              label: 'Glycoconjugates & ABO',
              sub: 'GAGs, Influenza HA & Terminal Sugars',
              slides: 'S43–S46',
              note: 'Heterogeneous surface oligosaccharides encode high-density recognition signals.',
              bullets: [
                'ABO terminal sugars: A = N-acetylgalactosamine; B = α-D-galactose (S45).',
                'Influenza hemagglutinin A (HA) recognizes host cell-surface glycoconjugates (S46).'
              ],
              keywords: ['abo', 'glycoprotein', 'gag', 'proteoglycan', 'hemagglutinin']
            },
            {
              id: 'L4_b4_c2',
              label: 'HbA1c & Glucuronidation',
              sub: 'Glycation Biomarker & UGT Detox',
              slides: 'S47–S51',
              note: 'Spontaneous glycation yields HbA1c; enzymatic glucuronidation increases water solubility for excretion.',
              bullets: [
                'HbA1c forms non-enzymatically in proportion to blood glucose (S47–S48).',
                'Glucuronidation is essential for drug detoxification, steroid excretion, and bilirubin clearance (S50–S51).'
              ],
              keywords: ['hba1c', 'glycated', 'glucuronidation', 'bilirubin', 'ugt']
            }
          ]
        }
      ]
    },

    L5: {
      id: 'L5',
      title: 'Bioenergetics & Metabolism (Cell I)',
      lecturer: 'Lecture emphasis',
      deck: '05 Slides - Bioenergetics & Metabolism (Core S03–S38)',
      root: {
        id: 'L5_root',
        label: 'L5: Bioenergetics & Metabolism',
        sub: 'ATP Generation, Glucose Homeostasis, Lipids & Urea Cycle',
        slides: 'S03–S38',
        note: 'Metabolism balances catabolism (energy release, e.g. glycogenolysis) and anabolism (biosynthesis, e.g. cholesterol synthesis), centered on cellular respiration and inter-organ cycles.',
        bullets: [
          'Aerobic oxidation of 1 glucose yields up to 38 ATP across Glycolysis, TCA cycle, and ETC (S06, S22–S23).',
          'Insulin (β-cells) vs Glucagon (α-cells) maintain blood glucose homeostasis (S28–S31).',
          'Inter-organ cycles: Cori cycle (muscle lactate → liver glucose) and Glucose-Alanine cycle (starvation) (S25–S26, S37).'
        ],
        keywords: ['metabolism', 'glycolysis', 'krebs', 'etc', 'atp', 'insulin', 'glucagon', 'cori', 'urea']
      },
      branches: [
        {
          id: 'L5_b1',
          label: 'Glycolysis & Pyruvate Fate',
          sub: 'Cytosol: 2 ATP + 2 NADH → PDH or Lactate',
          slides: 'S06–S14',
          color: 'plum',
          note: '10-step cytosolic pathway splits 6C glucose into two 3C pyruvates with investment (HK, PFK) and payoff phases.',
          bullets: [
            'Investment: 2 ATP spent via Hexokinase (Glc→G6P) and PFK (F6P→F1,6BP) (S08–S09).',
            'Payoff: 4 ATP (substrate-level) + 2 NADH → net 2 ATP + 2 NADH (S07, S10–S11).',
            'Anaerobic: pyruvate → lactate (regenerates NAD⁺; lactic acidosis causes muscle fatigue) (S12).',
            'Aerobic: Pyruvate Dehydrogenase (PDH) in mitochondria converts 3C pyruvate → 2C acetyl-CoA + NADH (S13–S14).'
          ],
          keywords: ['glycolysis', 'hexokinase', 'pfk', 'pyruvate', 'lactate', 'pdh', 'nadh'],
          children: [
            {
              id: 'L5_b1_c1',
              label: 'Investment vs Payoff',
              sub: 'HK & PFK (−2 ATP) → Net +2 ATP',
              slides: 'S07–S11',
              note: 'Substrate-level phosphorylation directly generates 4 ATP in payoff, netting 2 ATP + 2 NADH per glucose.',
              bullets: [
                'Hexokinase and PFK consume the 2 investment ATPs (S08).',
                'G3P → 1,3-BPG produces 2 NADH (S10).'
              ],
              keywords: ['hexokinase', 'pfk', 'substrate-level', 'glycolysis']
            },
            {
              id: 'L5_b1_c2',
              label: 'Anaerobic vs Aerobic Fate',
              sub: 'Lactate vs Mitochondrial Acetyl-CoA',
              slides: 'S12–S14',
              note: 'Without O₂, muscles form lactate (only 2 ATP); with O₂, PDH feeds acetyl-CoA into TCA cycle.',
              bullets: [
                'PDH converts 3C pyruvate → 2C acetyl-CoA + 1 NADH in mitochondria (S14).'
              ],
              keywords: ['lactate', 'pdh', 'pyruvate', 'acetyl-coa']
            }
          ]
        },
        {
          id: 'L5_b2',
          label: 'TCA Cycle & OxPhos',
          sub: 'ETC Complexes I–IV & Chemiosmosis (38 ATP)',
          slides: 'S15–S23',
          color: 'sage',
          note: 'Mitochondrial TCA cycle harvests NADH/FADH₂, which drive ETC proton pumping and ATP synthase chemiosmosis.',
          bullets: [
            'TCA Cycle (mitochondria): Acetyl-CoA condenses with oxaloacetate → citrate, generating NADH, FADH₂, GTP/ATP (S15).',
            'ETC: NADH enters Complex I, FADH₂ enters Complex II; Complexes I, III, IV pump H⁺ from matrix to intermembrane space (S17–S19).',
            'Chemiosmosis: proton-motive force drives H⁺ back through ATP synthase to synthesize ATP (S20–S21).',
            'Total aerobic yield: 38 ATP per glucose molecule (S22–S23).'
          ],
          keywords: ['tca', 'krebs', 'oxidative phosphorylation', 'etc', 'complex', 'chemiosmosis', 'atp synthase', '38'],
          children: [
            {
              id: 'L5_b2_c1',
              label: 'ETC Complexes I–IV',
              sub: 'H⁺ Pumped at I, III & IV Only',
              slides: 'S16–S19',
              note: 'Complex II oxidizes FADH₂ without pumping protons; O₂ is the terminal electron acceptor.',
              bullets: [
                'Oxidation of NADH (Complex I) and FADH₂ (Complex II) regenerates NAD⁺ and FAD (S17).',
                'Complexes I, III, IV build the electrochemical H⁺ gradient (S18).'
              ],
              keywords: ['complex', 'etc', 'nadh', 'fadh2', 'proton']
            },
            {
              id: 'L5_b2_c2',
              label: 'Chemiosmosis & 38 ATP',
              sub: 'Proton-Motive Force → ATP Synthase',
              slides: 'S20–S23',
              note: 'Intermembrane space becomes more acidic and positive, powering rotary ATP synthesis.',
              bullets: [
                'Combined yield across glycolysis + TCA + OxPhos = 38 ATP per glucose (S22–S23).'
              ],
              keywords: ['chemiosmosis', 'atp synthase', '38 atp']
            }
          ]
        },
        {
          id: 'L5_b3',
          label: 'Glucose Homeostasis & Cori',
          sub: 'Insulin vs Glucagon & Cori Cycle',
          slides: 'S24–S31',
          color: 'ochre',
          note: 'Liver and pancreas coordinate glycogenesis, glycogenolysis, gluconeogenesis, and lactate recycling.',
          bullets: [
            'Glycogenesis (build glycogen in liver/muscle) vs Glycogenolysis (break down) vs Gluconeogenesis (new glucose in liver) (S24).',
            'Cori cycle: muscle anaerobic lactate travels via blood to liver → gluconeogenesis → glucose back to muscle (S25–S26).',
            'Insulin (pancreatic β-cells, absorptive state): "spends" glucose (uptake, glycogenesis) (S28–S29).',
            'Glucagon (pancreatic α-cells, fasting): "promotes" glucose release (glycogenolysis, gluconeogenesis) (S30–S31).'
          ],
          keywords: ['cori', 'glycogenesis', 'glycogenolysis', 'gluconeogenesis', 'insulin', 'glucagon'],
          children: [
            {
              id: 'L5_b3_c1',
              label: 'Cori Cycle',
              sub: 'Muscle Lactate → Liver Glucose',
              slides: 'S25–S26',
              note: 'Prevents lactic acidosis during intense exercise by recycling lactate in the liver.',
              bullets: [
                'Lactate from anaerobic muscle glycolysis converts to glucose via hepatic gluconeogenesis (S25–S26).'
              ],
              keywords: ['cori', 'lactate', 'gluconeogenesis']
            },
            {
              id: 'L5_b3_c2',
              label: 'Insulin vs Glucagon',
              sub: 'β-Cell Fed vs α-Cell Fasting',
              slides: 'S28–S31',
              note: 'Absorptive state (2–4 h post-meal) triggers insulin; falling blood glucose triggers glucagon.',
              bullets: [
                'Opposite hormonal actions maintain steady-state blood glucose (S28–S31).'
              ],
              keywords: ['insulin', 'glucagon', 'absorptive']
            }
          ]
        },
        {
          id: 'L5_b4',
          label: 'Lipid & Protein Metabolism',
          sub: 'TAG Breakdown, Urea & Glucose-Alanine',
          slides: 'S32–S37',
          color: 'slate',
          note: 'Fats split into glycerol + fatty acids for massive ATP; amino acid catabolism excretes nitrogen safely via the Urea Cycle.',
          bullets: [
            'TAG = glycerol (→ G3P → pyruvate) + 3 fatty acids (→ β-oxidation → acetyl-CoA) (S32–S33).',
            '20 dietary amino acids: 9 essential (must come from diet) (S34).',
            'Urea Cycle (liver): disposes toxic NH₄⁺; consumes 2 ATP at argininosuccinate; Arginase splits arginine → urea + ornithine (S36).',
            'Glucose-Alanine Cycle: during starvation, muscle protein degrades to alanine → liver for gluconeogenesis & urea disposal (S37).'
          ],
          crossTopic: { topicId: 'L6', label: 'Deep dive: L6 Fatty Acid β-Oxidation' },
          keywords: ['urea cycle', 'arginase', 'alanine', 'essential amino acid', 'glycerol', 'starvation'],
          children: [
            {
              id: 'L5_b4_c1',
              label: 'Urea Cycle (Liver)',
              sub: 'Arginase → Urea + Ornithine',
              slides: 'S36',
              note: 'Converts toxic ammonia from amino acid deamination into water-soluble urea for renal excretion.',
              bullets: [
                '2 ATP consumed forming argininosuccinate; arginase yields urea + ornithine (S36).'
              ],
              keywords: ['urea', 'arginase', 'ornithine']
            },
            {
              id: 'L5_b4_c2',
              label: 'Glucose-Alanine Cycle',
              sub: 'Starvation Muscle → Liver Shuttle',
              slides: 'S37',
              note: 'Alanine carries both carbon skeletons (for gluconeogenesis) and amino nitrogen (for urea cycle) from muscle to liver.',
              bullets: [
                'Active amino acid exported from starving muscle is alanine (S37).'
              ],
              keywords: ['alanine', 'starvation', 'muscle']
            }
          ]
        }
      ]
    },

    L6: {
      id: 'L6',
      title: 'Lipids & Derivatives in Human Body',
      lecturer: 'Lecture emphasis',
      deck: '06 Slides - Lipids (Core S03–S36)',
      root: {
        id: 'L6_root',
        label: 'L6: Lipids & Derivatives',
        sub: 'FA Synthesis, Cholesterol/LDL, β-Oxidation & Ketones',
        slides: 'S03–S36',
        note: 'Lipid metabolism spans cytosolic fatty acid synthesis, hepatic cholesterol & lipoprotein transport, mitochondrial β-oxidation, and fasting ketogenesis.',
        bullets: [
          'Acetyl-CoA is the 2C hub linking carbohydrates, amino acids, FA synthesis, and ketogenesis (S03).',
          'Cholesterol (C27) requires lipoproteins (CM, VLDL, LDL, HDL) for blood transport (S15–S20).',
          'Palmitate (C16) β-oxidation generates 8 acetyl-CoA across 7 cycles, yielding >2× glucose ATP (S24–S28).'
        ],
        keywords: ['lipid', 'fatty acid', 'cholesterol', 'lipoprotein', 'ldl', 'beta-oxidation', 'ketone']
      },
      branches: [
        {
          id: 'L6_b1',
          label: 'Fatty Acid Synthesis & TAG',
          sub: 'Citrate Shuttle & FAS Cycle (Cytosol)',
          slides: 'S03–S11',
          color: 'plum',
          note: 'Mitochondrial acetyl-CoA exits as citrate to fuel cytosolic Fatty Acid Synthase (FAS) elongation and adipocyte TAG storage.',
          bullets: [
            'Citrate shuttle: mitochondrial citrate (C6) → cytosol → cleaved by citrate lyase into acetyl-CoA (C2) + OAA (C4) (S04–S05).',
            'FAS cycle adds 2C from 3C malonyl-CoA: Condensation (KS, −CO₂) → Reduction (KR) → Dehydration (HD) → Reduction (ER) → Translocation (AT) (S06–S09).',
            'Triacylglycerol (TAG) = 3 FAs esterified to glycerol; stored in abdominal & subcutaneous adipocytes (S10–S11).'
          ],
          keywords: ['citrate', 'malonyl', 'synthase', 'fas', 'elongation', 'triacylglycerol', 'adipocyte'],
          children: [
            {
              id: 'L6_b1_c1',
              label: 'Citrate Shuttle',
              sub: 'Mitochondria → Cytosolic Acetyl-CoA',
              slides: 'S04–S05',
              note: 'Acetyl-CoA cannot cross the inner mitochondrial membrane directly; it exports as citrate and is cleaved by citrate lyase.',
              bullets: [
                'Citrate (C6) → Acetyl-CoA (C2) + Oxaloacetate (C4) in cytosol (S05).'
              ],
              keywords: ['citrate', 'shuttle', 'acetyl-coa', 'cytosol']
            },
            {
              id: 'L6_b1_c2',
              label: 'FAS Elongation Cycle',
              sub: 'KS → KR → HD → ER → AT',
              slides: 'S06–S09',
              note: 'Each round extends the growing acyl chain by 2 carbons using malonyl-CoA and NADPH.',
              bullets: [
                'KS condenses acetyl + malonyl (eliminating CO₂); HD dehydrates; ER reduces C=C; AT translocates (S06–S09).'
              ],
              keywords: ['malonyl', 'ks', 'dehydratase', 'reductase', 'synthase']
            }
          ]
        },
        {
          id: 'L6_b2',
          label: 'Cholesterol & Lipoproteins',
          sub: 'C27 Synthesis, Classes & FH',
          slides: 'S13–S22',
          color: 'sage',
          note: 'Liver synthesizes C27 cholesterol (4 fused rings) in 4 stages and packages hydrophobic lipids into lipoproteins; LDL receptor defects cause FH.',
          bullets: [
            'Cholesterol (C27, 4 fused rings): membrane fluidity + precursor of steroid hormones, vitamin D, bile acids (S14–S15).',
            '4 stages in liver require acetyl-CoA, NADPH, and ATP (HMG-CoA reductase inhibited by statins) (S16).',
            'Lipoprotein shell (PL, free cholesterol, apoproteins) + hydrophobic core (TAG, cholesteryl esters): CM, VLDL, LDL, HDL (S18–S20).',
            'Familial Hypercholesterolemia (FH): LDL receptor mutations (Classes I–IV) → sky-high LDL & early coronary disease (S21–S22).'
          ],
          clinical: 'FH Class I = absent LDL receptors; Class II–IV = transport/binding/clustering defects → severe atherosclerosis.',
          crossTopic: { topicId: 'L8', label: 'Link: L8 LDL Receptor-Mediated Endocytosis' },
          keywords: ['cholesterol', 'lipoprotein', 'ldl', 'hdl', 'vldl', 'chylomicron', 'familial hypercholesterolemia', 'fh'],
          children: [
            {
              id: 'L6_b2_c1',
              label: 'Lipoprotein Structure & Classes',
              sub: 'TG-Rich (CM/VLDL) vs Protein-Rich (HDL)',
              slides: 'S18–S20',
              note: 'Amphipathic outer monolayer solubilizes hydrophobic TAG/cholesteryl ester core in plasma.',
              bullets: [
                'Chylomicrons & VLDL are TG-rich; LDL delivers cholesterol; HDL is protein-rich reverse transport (S19–S20).'
              ],
              keywords: ['lipoprotein', 'chylomicron', 'vldl', 'ldl', 'hdl']
            },
            {
              id: 'L6_b2_c2',
              label: 'Familial Hypercholesterolemia',
              sub: 'LDL Receptor Classes I–IV',
              slides: 'S21–S22',
              note: 'Genetic loss of functional LDL receptors blocks cellular cholesterol clearance.',
              bullets: [
                'High plasma cholesterol/LDL accelerates coronary artery disease (S21–S22).'
              ],
              keywords: ['familial', 'hypercholesterolemia', 'ldl receptor']
            }
          ]
        },
        {
          id: 'L6_b3',
          label: 'Fatty Acid β-Oxidation',
          sub: '4 Steps & Palmitate (C16) Yield',
          slides: 'S23–S28',
          color: 'ochre',
          note: 'Mitochondrial β-oxidation cleaves 2C acetyl-CoA units per cycle, releasing far more energy than glucose.',
          bullets: [
            '4 enzymatic steps per cycle: Dehydrogenase (→ FADH₂), Hydration, Dehydrogenase (→ NADH), Thiolase cleavage (S26).',
            'Palmitic acid (C16): 7 cycles of β-oxidation → 8 Acetyl-CoA + 7 FADH₂ + 7 NADH (S28).',
            'Complete fatty acid oxidation yields >2× caloric energy per gram compared with glucose (S24, S28).'
          ],
          keywords: ['beta-oxidation', 'palmitic', 'palmitate', 'fadh2', 'nadh', 'caloric'],
          children: [
            {
              id: 'L6_b3_c1',
              label: '4-Step β-Oxidation Cycle',
              sub: 'FADH₂ → H₂O → NADH → Acetyl-CoA',
              slides: 'S25–S26',
              note: 'Oxidation occurs at the β-carbon to release 2-carbon acetyl-CoA fragments.',
              bullets: [
                'Each cycle yields 1 FADH₂, 1 NADH, and shortens fatty acyl-CoA by 2 carbons (S26).'
              ],
              keywords: ['beta-oxidation', 'fadh2', 'dehydrogenase']
            },
            {
              id: 'L6_b3_c2',
              label: 'Palmitate vs Glucose',
              sub: '7 Cycles → 8 Acetyl-CoA (>2× Fuel)',
              slides: 'S27–S28',
              note: 'Direct comparison on Slide 28 highlights why lipids are the body’s densest long-term fuel.',
              bullets: [
                'Glucose (C6) → 2 Acetyl-CoA vs Palmitic acid (C16) → 8 Acetyl-CoA (S28).'
              ],
              keywords: ['palmitic', 'glucose', 'acetyl-coa', 'caloric']
            }
          ]
        },
        {
          id: 'L6_b4',
          label: 'Ketone Bodies & Organ Map',
          sub: 'Brain Fuel, Ketosis vs Ketoacidosis',
          slides: 'S29–S35',
          color: 'slate',
          note: 'During fasting or insulin deficiency, hepatic excess acetyl-CoA forms ketone bodies that cross the BBB to fuel the brain.',
          bullets: [
            'Ketogenesis occurs in liver mitochondria when β-oxidation acetyl-CoA exceeds TCA capacity (S30).',
            'Ketone bodies cross the blood-brain barrier as glucose substitute during fasting/starvation (S31).',
            'Hormonal control: Insulin inhibits ketogenesis; Glucagon activates lipolysis/ketogenesis (S32).',
            'Ketosis (physiological/low-carb) vs Diabetic Ketoacidosis (severe acidosis in Type 1 DM) (S33–S34).',
            'Organ integration (S35): RBCs lack mitochondria (glucose only); brain uses glucose/ketones; liver/adipose/muscle coordinate FA flux.'
          ],
          clinical: 'Diabetic ketoacidosis (DKA) in Type 1 DM results from unopposed ketogenesis without insulin.',
          keywords: ['ketone', 'ketogenesis', 'ketosis', 'ketoacidosis', 'bbb', 'brain', 'rbc'],
          children: [
            {
              id: 'L6_b4_c1',
              label: 'Ketogenesis & BBB Fuel',
              sub: 'Fasting Brain Substitute',
              slides: 'S30–S32',
              note: 'Unlike long-chain fatty acids, water-soluble ketone bodies cross the blood-brain barrier.',
              bullets: [
                'Insulin suppresses ketogenesis; glucagon/starvation activates it (S32).'
              ],
              keywords: ['ketone', 'ketogenesis', 'blood-brain']
            },
            {
              id: 'L6_b4_c2',
              label: 'Ketosis vs Ketoacidosis',
              sub: 'Low-Carb vs Severe Type 1 DM',
              slides: 'S33–S35',
              note: 'Distinguish controlled nutritional ketosis from life-threatening DKA.',
              bullets: [
                'Ketoacidosis is a severe, dangerous elevation of acidic ketone bodies in Type 1 diabetes (S34).'
              ],
              keywords: ['ketosis', 'ketoacidosis', 'diabetes']
            }
          ]
        }
      ]
    },

    L7: {
      id: 'L7',
      title: 'Cell Membrane & Organelles (Cell II)',
      lecturer: 'Prof. Bo Gao',
      deck: '07 Slides - Cell Membrane & Cell Organelles (Core S03–S28, S36–S55; excl. Glossary)',
      root: {
        id: 'L7_root',
        label: 'L7: Membrane & Organelles',
        sub: 'Fluid Mosaic Bilayer & Eukaryotic Organelles',
        slides: 'S03–S55',
        note: 'Plasma membranes combine amphipathic lipids and specialized proteins in a fluid asymmetric mosaic, while organelles compartmentalize genetic, synthetic, degradative, and ATP functions.',
        bullets: [
          'Part 1 (S06–S28): Membrane lipids, protein functions, asymmetry, mobility & Fluid Mosaic Model.',
          'Part 2 (S35–S55): Nucleus, cytoplasm, ER (sER/rER), Golgi, lysosomes, peroxisomes & mitochondria.',
          'Glossary slides (S30–S34, S56–S61) excluded from main focus per your request.'
        ],
        keywords: ['membrane', 'phospholipid', 'cholesterol', 'fluid mosaic', 'organelle', 'er', 'golgi', 'lysosome', 'mitochondria']
      },
      branches: [
        {
          id: 'L7_b1',
          label: 'Membrane Composition',
          sub: '3 Lipid Classes & Integral/Peripheral Proteins',
          slides: 'S08–S21',
          color: 'plum',
          note: 'Lipid-to-protein ratio varies by function (e.g., myelin is lipid-rich for electrical insulation), while proteins execute specific tasks.',
          bullets: [
            '3 membrane lipids: Glycerophospholipids (most abundant, 4 parts), Sphingolipids (3 parts), Cholesterol (bulky rigid ring) (S13–S15).',
            'Integral/intrinsic proteins span bilayer; peripheral/extrinsic proteins attach to surfaces (S10).',
            '4 protein functions: Receptors (insulin), Adhesion/anchoring junctions, Enzymes (sER G6Pase), Selective transport (S17–S21).'
          ],
          keywords: ['glycerophospholipid', 'sphingolipid', 'cholesterol', 'myelin', 'integral', 'peripheral', 'receptor'],
          children: [
            {
              id: 'L7_b1_c1',
              label: '3 Membrane Lipids',
              sub: 'Glycerophospholipids, Sphingolipids, Cholesterol',
              slides: 'S11–S15',
              note: 'Myelin has very high lipid content to insulate axons; cholesterol modulates rigidity.',
              bullets: [
                'Glycerophospholipids are most abundant (phosphate + glycerol + 2 FAs + head) (S13).',
                'Cholesterol is bulky and rigid compared to fatty acid tails (S15).'
              ],
              keywords: ['glycerophospholipid', 'sphingolipid', 'cholesterol', 'myelin']
            },
            {
              id: 'L7_b1_c2',
              label: '4 Protein Functions',
              sub: 'Receptor, Adhesion, Enzyme, Transport',
              slides: 'S17–S21',
              note: 'Bilayer gives barrier structure; proteins confer selective permeability and signaling.',
              bullets: [
                'Insulin receptors trigger glucose uptake; anchoring junctions link neighbors; G6Pase sits in sER membrane (S18–S20).'
              ],
              keywords: ['receptor', 'adhesion', 'g6pase', 'transport', 'selective']
            }
          ]
        },
        {
          id: 'L7_b2',
          label: 'Membrane Properties',
          sub: 'Asymmetry, Mobility & Fluid Mosaic',
          slides: 'S22–S28',
          color: 'sage',
          note: 'Amphipathic bilayers are asymmetric (sugars exclusively face outside) and fluid laterally, with virtually no spontaneous flip-flop.',
          bullets: [
            'Amphipathic bilayer: hydrophilic heads face water, hydrophobic tails face interior (S23).',
            'Asymmetry: inner vs outer leaflets differ; sugar side chains strictly on outer face (S24).',
            'Mobility: rapid lateral diffusion & rotation; very slow/rare transverse flip-flop (thermodynamic barrier) (S25, S28).',
            'Fluidity rises with shorter tails, more cis double bonds (unsaturated), and temperature; buffered by cholesterol (S26–S27).'
          ],
          keywords: ['amphipathic', 'asymmetry', 'flip-flop', 'lateral', 'fluid mosaic', 'fluidity'],
          children: [
            {
              id: 'L7_b2_c1',
              label: 'Asymmetry & Flip-Flop',
              sub: 'Outer Sugars; Rapid Lateral, Rare Flip-Flop',
              slides: 'S24–S25',
              note: 'Polar headgroups resist crossing the hydrophobic core, preserving leaflet asymmetry.',
              bullets: [
                'Carbohydrate chains appear only on the extracellular (outer) leaflet (S24).',
                'Lateral diffusion is fast; transverse flip-flop is thermodynamically unfavorable (S25).'
              ],
              keywords: ['asymmetry', 'flip-flop', 'lateral']
            },
            {
              id: 'L7_b2_c2',
              label: 'Fluid Mosaic Model',
              sub: 'Unsaturated Bonds ↑ Fluidity',
              slides: 'S26–S28',
              note: 'Double bonds introduce kinks that prevent tight packing, increasing membrane fluidity.',
              bullets: [
                'Membrane behaves like a 2D flowing sea of lipids and mobile proteins (S26).'
              ],
              keywords: ['fluid mosaic', 'double bond', 'fluidity']
            }
          ]
        },
        {
          id: 'L7_b3',
          label: 'Nucleus & Endomembrane',
          sub: 'sER, rER, Golgi & Lysosomes',
          slides: 'S37–S50',
          color: 'ochre',
          note: 'Double-membrane nucleus directs protein synthesis through rER → cis/trans Golgi → secretory vesicles or acidic lysosomes.',
          bullets: [
            'Cytoplasm = Cytosol (fluid) + Organelles; excludes Nucleus (double nuclear envelope continuous with rER) (S39–S40, S44).',
            'sER (no ribosomes): G6Pase glucose mobilization, Ca²⁺ storage (sarcoplasmic reticulum in muscle), hydroxylation/detox (S42–S43).',
            'rER (ribosomes): synthesizes secretory/membrane/lysosomal proteins; Golgi modifies & sorts from cis (CGN) to trans (S44–S47).',
            'Lysosomes: acidic lumen (pH 4.5–5.5 via H⁺ pump) digests macromolecules; I-cell disease = missing lysosomal enzyme targeting (S48–S50).'
          ],
          clinical: 'I-cell disease: defective Golgi tagging causes multiple lysosomal enzyme deficiencies and large intracellular inclusion bodies.',
          crossTopic: { topicId: 'L8', label: 'Link: L8 M6P Pathway & I-Cell Disease' },
          keywords: ['nucleus', 'cytosol', 'ser', 'rer', 'golgi', 'lysosome', 'i-cell', 'sarcoplasmic'],
          children: [
            {
              id: 'L7_b3_c1',
              label: 'sER vs rER & Golgi',
              sub: 'G6Pase/Ca²⁺/Detox vs Protein Sorting',
              slides: 'S41–S47',
              note: 'sER handles metabolic/Ca²⁺/detox roles; rER + Golgi form the protein maturation and targeting assembly line.',
              bullets: [
                'sER = sarcoplasmic reticulum in muscle (Ca²⁺ release) + hepatic G6Pase (S42–S43).',
                'Cis-Golgi network (CGN) receives ER vesicles for lumenal modification & targeting (S46–S47).'
              ],
              keywords: ['ser', 'rer', 'golgi', 'g6pase', 'sarcoplasmic']
            },
            {
              id: 'L7_b3_c2',
              label: 'Lysosomes & I-Cell Disease',
              sub: 'Acidic pH 4.5–5.5 H⁺ Pump',
              slides: 'S48–S50',
              note: 'Acid hydrolases stay inactive at neutral cytosolic pH, protecting the cell if a lysosome leaks.',
              bullets: [
                'H⁺ pump maintains pH 4.5–5.5 inside lysosomes (S48).',
                'I-cell disease causes large inclusion bodies from lysosomal enzyme deficiency (S50).'
              ],
              keywords: ['lysosome', 'ph', 'i-cell', 'inclusion']
            }
          ]
        },
        {
          id: 'L7_b4',
          label: 'Peroxisomes & Mitochondria',
          sub: 'VLCFA/Catalase & Cristae ATP/Apoptosis',
          slides: 'S51–S55',
          color: 'slate',
          note: 'Peroxisomes oxidize very long-chain fatty acids and neutralize H₂O₂; double-membrane mitochondria power ATP and apoptosis.',
          bullets: [
            'Peroxisomes: oxidize very long-chain fatty acids (VLCFAs) generating H₂O₂, neutralized by catalase into H₂O (S51).',
            'Mitochondria: double-membranous; inner membrane folds into cristae packed with OxPhos proteins (S53–S54).',
            'Mitochondria also trigger intrinsic programmed cell death (apoptosis) (S53).'
          ],
          crossTopic: { topicId: 'L9', label: 'Link: L9 Mitochondrial Apoptosis (Cytochrome c)' },
          keywords: ['peroxisome', 'catalase', 'vlcfa', 'h2o2', 'mitochondria', 'cristae'],
          children: [
            {
              id: 'L7_b4_c1',
              label: 'Peroxisomes',
              sub: 'VLCFA Oxidation + Catalase',
              slides: 'S51',
              note: 'Catalase prevents toxic hydrogen peroxide buildup from fatty acid oxidation.',
              bullets: [
                'Breaks down VLCFAs → H₂O₂ → catalase converts H₂O₂ to water (S51).'
              ],
              keywords: ['peroxisome', 'catalase', 'vlcfa']
            },
            {
              id: 'L7_b4_c2',
              label: 'Mitochondria',
              sub: 'Double Membrane, Cristae & Cell Death',
              slides: 'S52–S54',
              note: 'Cristae maximize surface area for ETC and ATP synthase.',
              bullets: [
                'Dual role: ATP powerhouse (OxPhos on cristae) + programmed cell death pathway (S53–S54).'
              ],
              keywords: ['mitochondria', 'cristae', 'apoptosis']
            }
          ]
        }
      ]
    },

    L8: {
      id: 'L8',
      title: 'Cellular Transport & Cytoskeleton (Cell III)',
      lecturer: 'Prof. Bo Gao',
      deck: '08 Slides - Cellular Transport & Cytoskeleton (Core S02–S28, S34–S60; excl. Glossary)',
      root: {
        id: 'L8_root',
        label: 'L8: Transport & Cytoskeleton',
        sub: 'Secretory/Endocytic Vesicles & 3 Cytoskeletal Filaments',
        slides: 'S02–S60',
        note: 'Macromolecules cross cells via vesicular exocytosis and endocytosis (clathrin/M6P), while microfilaments, intermediate filaments, and microtubules provide shape, strength, and motor tracks.',
        bullets: [
          'Part 1 (S02–S28): Transcellular vs Transcytosis; ER-Golgi secretion (M6P, insulin) & Endocytosis (LDL).',
          'Part 2 (S34–S60): Microfilaments (7 nm), Intermediate filaments (10 nm), Microtubules (25 nm).',
          'Glossary slides (S29–S32, S61–S66) excluded from main focus per your request.'
        ],
        keywords: ['transport', 'exocytosis', 'endocytosis', 'clathrin', 'm6p', 'cytoskeleton', 'actin', 'microtubule']
      },
      branches: [
        {
          id: 'L8_b1',
          label: 'Secretory Pathway (Exocytosis)',
          sub: 'ER Signal Peptide → Golgi → M6P / Insulin',
          slides: 'S02–S18',
          color: 'plum',
          note: 'Proteins with an ER signal peptide enter rER, mature in Golgi, and route to lysosomes (M6P) or constitutive/regulated exocytosis.',
          bullets: [
            'Transcellular (small ions/molecules via channels/pumps) vs Transcytosis (macromolecules via vesicles) (S02–S03).',
            'Mannose-6-phosphate (M6P) tags lysosomal enzymes in Golgi; missing M6P → enzymes secreted outside → I-cell disease (S13–S14).',
            'Insulin biosynthesis: Preproinsulin (signal peptide) → Proinsulin (ER/Golgi) → mature Insulin released by regulated exocytosis (S15–S16).',
            'Constitutive (continuous) vs Regulated (signal-triggered) exocytosis (S18, S27).'
          ],
          clinical: 'I-cell disease: without M6P tag, lysosomal hydrolases are misrouted out of the cell instead of into lysosomes.',
          keywords: ['secretory', 'exocytosis', 'm6p', 'mannose', 'i-cell', 'preproinsulin', 'insulin', 'constitutive', 'regulated'],
          children: [
            {
              id: 'L8_b1_c1',
              label: 'M6P Tag & I-Cell Disease',
              sub: 'Lysosomal Sorting Failure',
              slides: 'S13–S14',
              note: 'Golgi adds mannose-6-phosphate as the zip code for lysosomal delivery.',
              bullets: [
                'Lack of M6P causes lysosomal enzyme deficiency inside lysosomes (S14).'
              ],
              keywords: ['m6p', 'i-cell', 'lysosomal']
            },
            {
              id: 'L8_b1_c2',
              label: 'Insulin Secretion',
              sub: 'Preproinsulin → Regulated Exocytosis',
              slides: 'S15–S18',
              note: 'Signal peptide directs nascent preproinsulin to rER before packaging into secretory granules.',
              bullets: [
                'Stored vesicles fuse with plasma membrane upon physiological trigger (S15–S16).'
              ],
              keywords: ['preproinsulin', 'insulin', 'regulated', 'constitutive']
            }
          ]
        },
        {
          id: 'L8_b2',
          label: 'Endocytic Pathway',
          sub: 'Pino-, Phago- & Clathrin RME (LDL)',
          slides: 'S08, S19–S28',
          color: 'sage',
          note: 'Cells internalize fluids (pinocytosis), large particles (phagocytosis), or specific ligands via clathrin-coated pits (RME).',
          bullets: [
            '3 types: Pinocytosis ("cell drinking", all eukaryotes), Phagocytosis (pseudopods engulfing bacteria), Receptor-mediated endocytosis (RME) (S19–S22).',
            'RME steps: Ligand binds receptor → Adaptor proteins recruit Clathrin triskelions (3-legged) → coated pit → coated vesicle → uncoating → endosome (S23–S24).',
            'LDL uptake: LDL binds LDL-R → internalized in clathrin vesicle → acidic endosome releases LDL → LDL-R recycles to surface; LDL degraded in lysosome to free cholesterol (S25–S26).'
          ],
          crossTopic: { topicId: 'L6', label: 'Link: L6 Familial Hypercholesterolemia' },
          keywords: ['endocytosis', 'pinocytosis', 'phagocytosis', 'clathrin', 'triskelion', 'ldl', 'adaptor'],
          children: [
            {
              id: 'L8_b2_c1',
              label: '3 Endocytic Modes',
              sub: 'Pinocytosis, Phagocytosis, RME',
              slides: 'S19–S22',
              note: 'Phagocytosis uses actin-driven pseudopods (e.g., WBCs engulfing bacteria).',
              bullets: [
                'Pinocytosis ingests extracellular fluids/solutes in small vesicles (S19).',
                'RME concentrates specific macromolecules via surface receptors (S22–S23).'
              ],
              keywords: ['pinocytosis', 'phagocytosis', 'pseudopods', 'rme']
            },
            {
              id: 'L8_b2_c2',
              label: 'Clathrin & LDL Recycling',
              sub: 'Triskelion Pit → Receptor Recycled',
              slides: 'S23–S26',
              note: 'LDL receptor returns to plasma membrane while LDL particle is digested in the lysosome.',
              bullets: [
                'Clathrin triskelions polymerize into a lattice on cytosolic adaptor proteins (S23–S24).',
                'Acidic endosome dissociates LDL from receptor for recycling (S26).'
              ],
              keywords: ['clathrin', 'triskelion', 'ldl', 'endosome']
            }
          ]
        },
        {
          id: 'L8_b3',
          label: 'Micro- & Intermediate Filaments',
          sub: 'Actin (7 nm, ATP) & Tissue IFs (10 nm)',
          slides: 'S37–S52',
          color: 'ochre',
          note: 'Actin microfilaments drive cell shape/motility via cross-linkers; non-polar intermediate filaments provide tensile strength.',
          bullets: [
            'Size order: Microfilaments (7 nm) < Intermediate filaments (10 nm) < Microtubules (25 nm) (S37, S60).',
            'Microfilaments: G-actin polymerizes (+ATP) into polar F-actin (barbed end grows faster than pointed end) (S40–S41).',
            'Actin organization: small-rigid cross-linkers (fimbrin) → parallel bundles (intestinal microvilli); large-flexible → networks (cortex); drives pseudopods & cytokinesis (S43–S49).',
            'Intermediate filaments: rope-like non-polar mechanical strength (dimer → antiparallel tetramer → 8 protofilaments); tissue-specific: Keratin (epithelia), Vimentin (connective tissue) (S50–S52).'
          ],
          keywords: ['microfilament', 'actin', 'g-actin', 'f-actin', 'fimbrin', 'microvilli', 'intermediate filament', 'keratin', 'vimentin'],
          children: [
            {
              id: 'L8_b3_c1',
              label: 'Actin Microfilaments (7 nm)',
              sub: 'G→F-Actin (+ATP); Bundles vs Networks',
              slides: 'S40–S49',
              note: 'Cross-linking protein geometry dictates whether actin forms stiff microvilli bundles or mesh-like networks.',
              bullets: [
                'Barbed end elongates faster than pointed end (S41).',
                'Small-rigid (fimbrin) → microvilli bundles; large-flexible → 3D networks (S44–S48).'
              ],
              keywords: ['actin', 'fimbrin', 'microvilli', 'barbed']
            },
            {
              id: 'L8_b3_c2',
              label: 'Intermediate Filaments (10 nm)',
              sub: 'Mechanical Strength: Keratin / Vimentin',
              slides: 'S50–S52',
              note: 'Staggered antiparallel tetramers make IFs non-polar and resistant to stretching.',
              bullets: [
                'Not directly involved in cell movement; purely structural resilience (S50).',
                'Keratin = epithelial cells; Vimentin = connective tissue (S51).'
              ],
              keywords: ['intermediate', 'keratin', 'vimentin', 'tetramer']
            }
          ]
        },
        {
          id: 'L8_b4',
          label: 'Microtubules (25 nm)',
          sub: '13 Protofilaments, Kinesin/Dynein & Spindle',
          slides: 'S53–S60',
          color: 'slate',
          note: 'Hollow α/β-tubulin cylinders serve as polarized highways for axonal transport and chromosome separation during mitosis.',
          bullets: [
            'Built from α- and β-tubulin dimers arranged in 13 longitudinal protofilaments; fast-growing (+) end & slow (−) end (S53–S54).',
            'Motor proteins: Kinesin walks toward (+) end (anterograde axonal transport); Dynein walks toward (−) end (retrograde) (S55–S57).',
            'Forms mitotic spindle separating chromatids during cell division (S58).',
            'Drugs: Colchicine binds tubulin dimers to block assembly (and Taxol stabilizes against depolymerization) (S59).'
          ],
          clinical: 'Colchicine halts microtubule polymerization; Taxol locks microtubules to arrest dividing cancer cells.',
          keywords: ['microtubule', 'tubulin', 'kinesin', 'dynein', 'axonal', 'spindle', 'colchicine'],
          children: [
            {
              id: 'L8_b4_c1',
              label: 'Kinesin (+) vs Dynein (−)',
              sub: 'Polarized Axonal Transport',
              slides: 'S53–S57',
              note: 'Neurons synthesize proteins in the cell body and ship vesicles down axons along microtubule tracks.',
              bullets: [
                'Kinesins move toward (+) end; Dyneins move toward (−) end (S56).'
              ],
              keywords: ['kinesin', 'dynein', 'axonal', 'plus end']
            },
            {
              id: 'L8_b4_c2',
              label: 'Mitotic Spindle & Drugs',
              sub: 'Chromosome Separation & Colchicine',
              slides: 'S58–S59',
              note: 'Dynamic microtubule assembly/disassembly is essential for mitosis and targeted by antimitotic drugs.',
              bullets: [
                'Colchicine binds free tubulin dimers, preventing microtubule polymerization (S59).'
              ],
              keywords: ['spindle', 'colchicine', 'mitosis', 'tubulin']
            }
          ]
        }
      ]
    },

    L9: {
      id: 'L9',
      title: 'DNA Replication, Cell Cycle & Death (Cell IV)',
      lecturer: 'Lecture emphasis',
      deck: '09 Slides - DNA Replication, Cell Cycle & Programmed Cell Death (Core S03–S46)',
      root: {
        id: 'L9_root',
        label: 'L9: DNA, Cell Cycle & Apoptosis',
        sub: 'Major Groove, Replication, Cyclin-Cdk & Caspases',
        slides: 'S03–S46',
        note: 'Covers DNA 3D recognition & universal genetic code, semi-conservative prokaryotic replication & proofreading, Cyclin-Cdk cell cycle control, and Necrosis vs Apoptosis.',
        bullets: [
          'Major groove enables sequence-specific protein recognition (e.g., G-C pair); 61 codons encode 20 AAs (S05–S11).',
          'DNA synthesis is semi-conservative, bidirectional from oriC, strictly 5′→3′ with 3′→5′ proofreading (S13–S25).',
          'Cell cycle checkpoints (Cyclin-Cdk) and Apoptosis (FasL extrinsic vs Cytochrome c intrinsic) safeguard tissue integrity (S28–S45).'
        ],
        keywords: ['dna', 'major groove', 'replication', 'cell cycle', 'cdk', 'cyclin', 'apoptosis', 'necrosis', 'caspase']
      },
      branches: [
        {
          id: 'L9_b1',
          label: 'DNA 3D & Genetic Code',
          sub: 'Major Groove & Universal 61 Codons',
          slides: 'S03–S11',
          color: 'plum',
          note: 'DNA’s major groove exposes unique base-pair H-bond patterns; the universal codon table allows human insulin synthesis in E. coli.',
          bullets: [
            'Major groove is wider and chemically distinct, allowing DNA-binding proteins to read G–C vs A–T sequences (S05–S07).',
            'Central Dogma: DNA → (transcription) → mRNA → (translation) → Protein (S09).',
            '61 sense codons encode 20 amino acids; universality enables recombinant human insulin in E. coli (S10–S11).'
          ],
          keywords: ['major groove', 'minor groove', 'codon', '61', 'recombinant', 'insulin'],
          children: [
            {
              id: 'L9_b1_c1',
              label: 'Major vs Minor Groove',
              sub: 'Sequence-Specific Protein Binding',
              slides: 'S04–S07',
              note: 'Proteins read specific base-pair edges in the wider major groove without unwinding the helix.',
              bullets: [
                'G–C pairs are easily distinguished by proteins via major-groove chemical groups (S05–S06).'
              ],
              keywords: ['major groove', 'minor groove', 'g-c']
            },
            {
              id: 'L9_b1_c2',
              label: 'Universal Codon Table',
              sub: '61 Codons → E. coli Insulin',
              slides: 'S09–S11',
              note: 'Because bacteria and humans share the same genetic code, E. coli can translate human insulin mRNA.',
              bullets: [
                '3-letter mRNA codons (G, C, A, U): 61 code for 20 AAs (+ 3 stop) (S10–S11).'
              ],
              keywords: ['codon', 'e. coli', 'recombinant']
            }
          ]
        },
        {
          id: 'L9_b2',
          label: 'Prokaryotic Replication',
          sub: 'oriC, Leading/Lagging & 3′→5′ Proofreading',
          slides: 'S12–S25',
          color: 'sage',
          note: 'Bidirectional semi-conservative replication unwinds DNA via helicase/topoisomerase and proofreads via 3′→5′ exonuclease.',
          bullets: [
            'Semi-conservative, bidirectional from oriC (~5M bp E. coli); Topoisomerase relieves supercoiling, Helicase breaks H-bonds (S13–S18).',
            'DNA Polymerase synthesizes strictly 5′→3′: Leading strand (continuous) vs Lagging strand (discontinuous fragments) (S16–S21).',
            'Bacterial DNA Pol III inhibitor is an antimicrobial target against E. coli (S22).',
            'Proofreading: DNA polymerase 3′→5′ exonuclease removes mismatched nucleotides; mismatch repair fixes errors (S23–S25).'
          ],
          keywords: ['oric', 'helicase', 'topoisomerase', 'leading', 'lagging', 'proofreading', 'exonuclease', 'pol iii'],
          children: [
            {
              id: 'L9_b2_c1',
              label: 'Replication Fork',
              sub: 'Helicase, 5′→3′ Synthesis (Lead/Lag)',
              slides: 'S15–S22',
              note: 'Anti-parallel strands force one continuous leading strand and one discontinuous lagging strand.',
              bullets: [
                'Helicase unwinds H-bonds; DNA Pol extends 5′→3′ only (S18–S21).',
                'DNA Pol III is a selective antibacterial drug target (S22).'
              ],
              keywords: ['helicase', 'leading', 'lagging', '5\' to 3\'', 'pol iii']
            },
            {
              id: 'L9_b2_c2',
              label: 'Proofreading & Repair',
              sub: '3′→5′ Exonuclease Fidelity',
              slides: 'S23–S25',
              note: 'Polymerase backs up 3′→5′ to excise wrong bases before continuing synthesis.',
              bullets: [
                'DNA mismatch in daughter strand corrected by proofreading and mismatch repair (S23–S25).'
              ],
              keywords: ['proofreading', 'mismatch', 'exonuclease']
            }
          ]
        },
        {
          id: 'L9_b3',
          label: 'Cell Cycle & Checkpoints',
          sub: 'G1/S/G2/M/G0, FACS & Cyclin-Cdk',
          slides: 'S27–S38',
          color: 'ochre',
          note: 'Interphase (G1, S, G2) and Mitosis (PMAT + Cytokinesis) are governed by Cyclin-Cdk complexes and finite senescence limits.',
          bullets: [
            'Mitosis order: Prophase → Prometaphase → Metaphase → Anaphase → Telophase → Cytokinesis (S28–S30).',
            'G1 (longest, growth/monitoring), S (DNA synthesis), G2 (tubulin synthesis for microtubules), G0 (resting: heart/nerve cells) (S31–S33).',
            'FACS measures DNA-bound fluorescence (2N in G1 → 4N in G2/M) (S34).',
            'Cyclin-Cdk central control: G1 cyclins trigger S-phase entry; Mitotic cyclins drive G2→M; normal cells undergo senescence (S35–S38).'
          ],
          keywords: ['mitosis', 'g1', 'g2', 'g0', 'facs', 'checkpoint', 'cdk', 'cyclin', 'senescence'],
          children: [
            {
              id: 'L9_b3_c1',
              label: 'Phases & FACS Analysis',
              sub: 'G1→S→G2→M / G0; DNA Fluorescence',
              slides: 'S28–S34',
              note: 'FACS fluorescence intensity is directly proportional to cellular DNA content (G1 vs S vs G2/M peaks).',
              bullets: [
                'Heart and nerve cells exit to G0; G2 synthesizes tubulin for mitotic spindle (S32–S33).'
              ],
              keywords: ['facs', 'g0', 'g1', 'g2', 'mitosis']
            },
            {
              id: 'L9_b3_c2',
              label: 'Cyclin-Cdk & Senescence',
              sub: 'G1 & Mitotic Cyclins; Finite Doublings',
              slides: 'S35–S38',
              note: 'Cdk kinases phosphorylate target proteins only when bound to phase-specific cyclins.',
              bullets: [
                'G1 checkpoint verifies ATP/environment before committing to S phase (S35–S37).',
                'Normal cells stop proliferating after finite doublings (senescence) (S38).'
              ],
              keywords: ['cyclin', 'cdk', 'checkpoint', 'senescence']
            }
          ]
        },
        {
          id: 'L9_b4',
          label: 'Programmed Cell Death',
          sub: 'Necrosis vs Apoptosis; FasL & Cytochrome c',
          slides: 'S39–S45',
          color: 'slate',
          note: 'Unlike messy passive necrosis, apoptosis is an active caspase-mediated suicide triggered extrinsically (FasL) or intrinsically (mitochondria).',
          bullets: [
            'Necrosis: passive acute injury → cell swells & bursts → inflammation; Apoptosis: active programmed shrinkage without bursting (S40–S41).',
            'Caspases: cysteine proteases cleaving at aspartic acid residues; cascade cleaves nuclear lamin & key proteins (S42–S43).',
            'Extrinsic pathway: Lymphocyte Fas ligand binds target death receptor → activates initiator procaspases (S44).',
            'Intrinsic pathway: Mitochondria release Cytochrome c → binds Apaf-1 → activates caspase cascade (S45).'
          ],
          clinical: 'Caspase-mediated cleavage of nuclear lamins dismantles the nucleus cleanly during apoptosis without triggering tissue inflammation.',
          keywords: ['necrosis', 'apoptosis', 'caspase', 'fas', 'cytochrome c', 'apaf-1', 'lamin'],
          children: [
            {
              id: 'L9_b4_c1',
              label: 'Necrosis vs Apoptosis',
              sub: 'Passive Burst vs Active Caspases',
              slides: 'S40–S43',
              note: 'Caspases (cysteine active site, cleave at aspartate) amplify via proteolytic cascade.',
              bullets: [
                'Activated caspases cleave nuclear lamin and cytoskeletal proteins (S42–S43).'
              ],
              keywords: ['necrosis', 'apoptosis', 'caspase', 'lamin']
            },
            {
              id: 'L9_b4_c2',
              label: 'Extrinsic vs Intrinsic',
              sub: 'FasL/Death Receptor vs Cyto c/Apaf-1',
              slides: 'S44–S45',
              note: 'Two distinct upstream triggers converge on executioner caspases.',
              bullets: [
                'Extrinsic: lymphocyte FasL → death receptor (S44).',
                'Intrinsic: mitochondrial cytochrome c → Apaf-1 complex (S45).'
              ],
              keywords: ['fas', 'extrinsic', 'intrinsic', 'cytochrome c', 'apaf-1']
            }
          ]
        }
      ]
    },

    L10: {
      id: 'L10',
      title: 'Cell Signaling & Cellular Response (Cell V)',
      lecturer: '',
      deck: '11 Slides - Cell Signaling & Cellular Response (Core S03–S47)',
      root: {
        id: 'L10_root',
        label: 'L10: Cell Signaling (Cell V)',
        sub: 'Communication Modes, 4 Receptors & Transduction',
        slides: 'S03–S47',
        note: 'Cells communicate across short and long distances using ligands that bind 4 receptor superfamilies, amplifying signals via second messengers and phosphorylation cascades.',
        bullets: [
          '6 signaling distances: Intracrine, Autocrine, Juxtacrine (gap/direct), Paracrine, Synaptic, Endocrine (S05–S12).',
          '4 receptor classes span milliseconds (ion channels) to hours (nuclear receptors) (S18–S37).',
          'Clinical case: Calcium channel blockers inhibit Ca²⁺ entry in vascular smooth muscle to lower BP (S46–S47).'
        ],
        keywords: ['signaling', 'ligand', 'gpcr', 'camp', 'kinase', 'nuclear receptor', 'agonist', 'antagonist', 'calcium']
      },
      branches: [
        {
          id: 'L10_b1',
          label: 'Communication & Ligands',
          sub: '6 Modes + Agonist vs Antagonist',
          slides: 'S04–S17',
          color: 'plum',
          note: 'Signaling spans intracellular (intracrine) to bloodstream (endocrine); ligands act as agonists (ON) or antagonists (OFF).',
          bullets: [
            'Intracrine (testosterone acts inside same cell), Autocrine (growth factors), Juxtacrine (gap junctions or direct CD40–CD40R) (S06–S09).',
            'Paracrine (local neighbors), Synaptic (neurotransmitter + presynaptic autoreceptor), Endocrine (bloodstream hormones) (S10–S12).',
            'Agonists bind and activate receptors (System ON); antagonists block activation (S14–S17).'
          ],
          keywords: ['intracrine', 'autocrine', 'juxtacrine', 'paracrine', 'synaptic', 'endocrine', 'agonist', 'cd40'],
          children: [
            {
              id: 'L10_b1_c1',
              label: '6 Signaling Modes',
              sub: 'Intracrine → Juxtacrine → Endocrine',
              slides: 'S05–S12',
              note: 'Juxtacrine includes both gap-junction pores and direct membrane protein contact (CD40–CD40R).',
              bullets: [
                'Intracrine example: testosterone; Juxtacrine direct: CD40–CD40 receptor (S06, S09).',
                'Synaptic includes postsynaptic receptors and presynaptic autoreceptors (S11).'
              ],
              keywords: ['intracrine', 'juxtacrine', 'paracrine', 'synaptic', 'endocrine']
            },
            {
              id: 'L10_b1_c2',
              label: 'Ligands & Agonism',
              sub: 'Reversible/Irreversible; System ON/OFF',
              slides: 'S14–S17',
              note: 'Hormones (insulin, adrenaline) and neurotransmitters (dopamine) bind specific activating/inhibitory sites.',
              bullets: [
                'Endogenous agonists activate receptors; pharmacological blockers inhibit them (S15–S17).'
              ],
              keywords: ['ligand', 'agonist', 'antagonist']
            }
          ]
        },
        {
          id: 'L10_b2',
          label: 'Ion Channels & GPCRs',
          sub: 'Milliseconds (nAChR) vs Seconds (7-TM)',
          slides: 'S19–S28',
          color: 'sage',
          note: 'Ionotropic channels change membrane potential in milliseconds; 7-TM GPCRs generate second messengers (cAMP, IP₃, DAG, Ca²⁺) in seconds.',
          bullets: [
            'Ligand-gated ion channels (ionotropic, ms): 4–5 subunits forming pore → ion influx → depolarization/hyperpolarization; e.g. Nicotinic AChR (5 subunits) (S20–S22).',
            'GPCRs (metabotropic, seconds): largest superfamily, 7 transmembrane α-helices coupled to G-proteins (S23–S24).',
            'Gs pathway: Adenylyl cyclase → ↑cAMP → PKA → protein phosphorylation; e.g. β-adrenergic agonist (S25–S28).',
            'Key second messengers: cAMP, cGMP, IP₃, DAG, Ca²⁺ (S26).'
          ],
          keywords: ['ionotropic', 'nicotinic', 'gpcr', '7 transmembrane', 'camp', 'pka', 'second messenger', 'beta-adrenergic'],
          children: [
            {
              id: 'L10_b2_c1',
              label: 'Ligand-Gated Ion Channels',
              sub: 'Ionotropic (ms): Nicotinic AChR',
              slides: 'S20–S22',
              note: 'Fastest receptor class: ligand opens central pore of 4–5 homologous subunits.',
              bullets: [
                'Nicotinic AChR has 5 subunits arranged around a central ion pore (S22).'
              ],
              keywords: ['ionotropic', 'nicotinic', 'milliseconds']
            },
            {
              id: 'L10_b2_c2',
              label: 'GPCRs & 2nd Messengers',
              sub: '7-TM (sec): Gs → AC → cAMP → PKA',
              slides: 'S23–S28',
              note: 'Second messengers (cAMP, IP₃, DAG, Ca²⁺, cGMP) rapidly broadcast signals inside the cell.',
              bullets: [
                'β-adrenergic receptor agonist activates Gs → cAMP → PKA (S27–S28).'
              ],
              keywords: ['gpcr', 'camp', 'pka', 'ip3', 'dag']
            }
          ]
        },
        {
          id: 'L10_b3',
          label: 'Kinase & Nuclear Receptors',
          sub: 'Insulin RTK (min-hr) & Class I/II Nuclear (hr)',
          slides: 'S29–S37',
          color: 'ochre',
          note: 'Kinase-linked receptors dimerize and autophosphorylate tyrosines; nuclear receptors directly regulate gene transcription.',
          bullets: [
            'Kinase-linked receptors: ligand binding → dimerization → tyrosine autophosphorylation → docking sites → PI3K/AKT cascade; e.g. Insulin receptor → IRS → PI3K → AKT1/2 (S29–S33).',
            'Nuclear receptors: Ligand-binding domain (LBD) + DNA-binding domain (DBD) (S34).',
            'Class I Nuclear (steroids): ligand binds → moves to nucleus → binds promoter DNA → transcription (S35–S36).',
            'Class II Nuclear: already in nucleus; ligand dissociates corepressor & recruits coactivator → transcription (S37).'
          ],
          keywords: ['kinase-linked', 'rtk', 'insulin receptor', 'irs', 'pi3k', 'akt', 'nuclear receptor', 'class i', 'class ii'],
          children: [
            {
              id: 'L10_b3_c1',
              label: 'Kinase-Linked (Insulin)',
              sub: 'Dimerize → Autophosphorylate → PI3K/AKT',
              slides: 'S29–S33',
              note: 'Phosphorylated tyrosines act as recruitment scaffolds for intracellular signaling proteins.',
              bullets: [
                'Insulin receptor activates IRS → PI3K → AKT1/2 (S32–S33).'
              ],
              keywords: ['insulin receptor', 'irs', 'pi3k', 'akt', 'autophosphorylation']
            },
            {
              id: 'L10_b3_c2',
              label: 'Nuclear Class I vs II',
              sub: 'LBD + DBD; Corepressor → Coactivator',
              slides: 'S34–S37',
              note: 'Slowest timescale (hours) because they alter gene transcription and new protein synthesis.',
              bullets: [
                'Class I: steroid binding triggers nuclear translocation & promoter binding (S35–S36).',
                'Class II: ligand swaps corepressor for coactivator on DNA (S37).'
              ],
              keywords: ['nuclear', 'class i', 'class ii', 'corepressor', 'coactivator']
            }
          ]
        },
        {
          id: 'L10_b4',
          label: 'Transduction & Clinical Case',
          sub: 'Amplification, Cross-Talk & Ca²⁺ Blockers',
          slides: 'S38–S47',
          color: 'slate',
          note: 'Signal amplification and kinase/phosphatase cascades fine-tune metabolic, immune, and vascular muscle responses.',
          bullets: [
            'Signal amplification: 1 ligand → many G-proteins → AC → abundant cAMP → PKA → massive phosphorylation (S40).',
            'Phosphorylation cascades turned ON by protein kinases (PK) and OFF by protein phosphatases (PP); pathway cross-talk integrates cues (S39, S41–S42).',
            'Cellular responses: metabolic adaptation, immune activation, inflammation (S43–S45).',
            'Clinical Case: Voltage-gated Ca²⁺ influx triggers SR Ca²⁺ release → muscle contraction; Calcium Channel Blockers inhibit Ca²⁺ entry → lower blood pressure (S46–S47).'
          ],
          clinical: 'Calcium channel blockers prevent Ca²⁺ entry into vascular smooth muscle, causing vasodilation and lowering blood pressure.',
          keywords: ['amplification', 'cross-talk', 'phosphatase', 'calcium channel blocker', 'blood pressure'],
          children: [
            {
              id: 'L10_b4_c1',
              label: 'Amplification & Cascades',
              sub: 'Kinases ON vs Phosphatases OFF',
              slides: 'S39–S42',
              note: 'Sequential enzyme activation multiplies a tiny extracellular cue into a large intracellular response.',
              bullets: [
                'Cross-talk between pathways tailors outcomes to cellular context (S39–S42).'
              ],
              keywords: ['amplification', 'kinase', 'phosphatase', 'cross-talk']
            },
            {
              id: 'L10_b4_c2',
              label: 'Ca²⁺ Channel Blockers',
              sub: 'Block Ca²⁺ Entry → Lower BP',
              slides: 'S46–S47',
              note: 'Blocking voltage-gated Ca²⁺ channels prevents SR Ca²⁺ amplification and vascular contraction.',
              bullets: [
                'Used clinically as antihypertensives to reduce blood pressure (S47).'
              ],
              keywords: ['calcium', 'channel blocker', 'blood pressure']
            }
          ]
        }
      ]
    },

    L11: {
      id: 'L11',
      title: 'Minerals & Vitamins',
      lecturer: 'Lecture emphasis',
      deck: '10 Slides - Minerals and Vitamins 2026 (Core S03–S38)',
      root: {
        id: 'L11_root',
        label: 'L11: Minerals & Vitamins',
        sub: 'Fat-Soluble (A, D, K), B-Complex & Iron',
        slides: 'S03–S38',
        note: 'Micronutrients serve as visual pigments, hormonal calcium regulators, clotting cofactors, metabolic coenzymes, and hemoglobin iron.',
        bullets: [
          'Fat-soluble (A, D, K): stored in liver/tissues; risk of both deficiency and overdose (S05–S21).',
          'Water-soluble B-complex (B1, B2, B5, B9, B12): coenzymes for energy metabolism & erythropoiesis (S22–S31).',
          'Iron: heme Fe²⁺ vs non-heme Fe³⁺ absorption, splenic recycling, microcytic anemia (<20% transferrin sat) (S32–S38).'
        ],
        keywords: ['vitamin', 'mineral', 'retinol', 'calcitriol', 'warfarin', 'folate', 'b12', 'iron', 'anemia']
      },
      branches: [
        {
          id: 'L11_b1',
          label: 'Fat-Soluble: Vit A & D',
          sub: 'RBP-Transthyretin & Calcitriol',
          slides: 'S05–S16',
          color: 'plum',
          note: 'Vitamin A supports vision (rhodopsin) & epithelia; Vitamin D requires two hydroxylations to form active calcitriol for Ca²⁺ homeostasis.',
          bullets: [
            'Vitamin A (retinol/β-carotene): stored as retinyl ester in liver; transported by RBP + transthyretin (prevents glomerular filtration); RDA 700 µg F / 900 µg M (S06–S11).',
            'Vitamin D (D2 ergocalciferol / D3 cholecalciferol): inactive until 2 hydroxylations (liver + kidney) → Calcitriol; RDA 15–20 µg (S12–S16).',
            'Calcitriol binds nuclear receptor in small intestine → induces Ca²⁺-binding protein for Ca²⁺ absorption & acts on bone (S14).'
          ],
          clinical: 'RBP binds transthyretin in blood specifically to prevent kidney glomerular loss of retinol.',
          keywords: ['vitamin a', 'retinol', 'rbp', 'transthyretin', 'rhodopsin', 'vitamin d', 'calcitriol', 'hydroxylation'],
          children: [
            {
              id: 'L11_b1_c1',
              label: 'Vitamin A Transport',
              sub: 'Liver Retinyl Ester → RBP + Transthyretin',
              slides: 'S06–S11',
              note: 'Essential for rhodopsin visual pigment and epithelial differentiation; watch RDA 700/900 µg.',
              bullets: [
                'RBP–transthyretin complex prevents renal glomerular filtration (S08–S09).'
              ],
              keywords: ['vitamin a', 'retinol', 'rbp', 'transthyretin']
            },
            {
              id: 'L11_b1_c2',
              label: 'Vitamin D → Calcitriol',
              sub: '2 Hydroxylations → Intestinal Ca²⁺',
              slides: 'S12–S16',
              note: 'Inactive D2/D3 require sequential hydroxylations to activate intestinal Ca²⁺-binding protein gene transcription.',
              bullets: [
                'Calcitriol uses intracellular nuclear receptor to boost intestinal Ca²⁺ uptake (S13–S14).'
              ],
              keywords: ['vitamin d', 'calcitriol', 'hydroxylation', 'calcium']
            }
          ]
        },
        {
          id: 'L11_b2',
          label: 'Vitamin K & Warfarin',
          sub: 'Clotting Carboxylation & Epoxide Reductase',
          slides: 'S17–S21',
          color: 'sage',
          note: 'Vitamins K1 (phylloquinone) and K2 (menaquinone-4) enable hepatic γ-carboxylation of clotting factors; Warfarin blocks K recycling.',
          bullets: [
            'Hepatic synthesis of clotting factors requires Vitamin K-dependent carboxylation (adding –COO⁻) (S17–S18).',
            'Vitamin K cycles through oxidized Vitamin K epoxide back to active Vitamin K via Vitamin K epoxide reductase (S18–S19).',
            'Warfarin is a competitive inhibitor of Vitamin K epoxide reductase → anticoagulation (S19).'
          ],
          clinical: 'Warfarin competitively inhibits Vitamin K epoxide reductase, preventing activation of clotting factors.',
          crossTopic: { topicId: 'L12', label: 'Link: L12 Coagulation & DVT Anticoagulation' },
          keywords: ['vitamin k', 'phylloquinone', 'carboxylation', 'warfarin', 'epoxide reductase'],
          children: [
            {
              id: 'L11_b2_c1',
              label: 'Clotting Carboxylation',
              sub: 'K1/K2 Adds –COO⁻ in Liver',
              slides: 'S17–S18, S20',
              note: 'Carboxylation enables clotting factors to bind Ca²⁺ and assemble on platelet membranes.',
              bullets: [
                'Both K1 (phylloquinone) and K2 (menaquinone-4) support clotting (S17–S18).'
              ],
              keywords: ['vitamin k', 'carboxylation', 'clotting']
            },
            {
              id: 'L11_b2_c2',
              label: 'Warfarin Mechanism',
              sub: 'Competitively Inhibits Epoxide Reductase',
              slides: 'S19',
              note: 'Blocks regeneration of reduced Vitamin K from Vitamin K epoxide.',
              bullets: [
                'Classic clinical example of competitive enzyme inhibition (S19).'
              ],
              keywords: ['warfarin', 'epoxide reductase']
            }
          ]
        },
        {
          id: 'L11_b3',
          label: 'Water-Soluble B-Complex',
          sub: 'B1/B2/B5 Coenzymes + B9/B12 Anemia',
          slides: 'S22–S31',
          color: 'ochre',
          note: 'B1, B2, and B5 power central energy enzymes; B9 (folate) and B12 (cobalamin) are critical for DNA synthesis, RBC maturation, and neural tubes.',
          bullets: [
            'B1 (Thiamine → TPP for PDH), B2 (Riboflavin → FMN/FAD), B5 (Pantothenic acid → CoA acyl transfer) (S23–S25).',
            'B9 (Folate, dark green veggies): deficiency causes nutritional/megaloblastic anemia and Neural Tube Defects (spina bifida, anencephaly) (S26–S28).',
            'B12 (Cobalamin, animal-only; vegans need supplements): supports erythropoiesis, gut mucosa & nerve myelin; absorbed via stomach R-protein → Intrinsic Factor in GI tract (S29–S31).'
          ],
          clinical: 'Folate deficiency causes spina bifida/anencephaly; strict vegans or loss of gastric intrinsic factor risk B12 deficiency.',
          keywords: ['thiamine', 'tpp', 'riboflavin', 'fad', 'pantothenic', 'coa', 'folate', 'b9', 'ntd', 'spina bifida', 'b12', 'cobalamin', 'r-protein'],
          children: [
            {
              id: 'L11_b3_c1',
              label: 'Energy Coenzymes (B1/B2/B5)',
              sub: 'TPP, FMN/FAD, Coenzyme A',
              slides: 'S23–S25',
              note: 'Direct link to L5 glucose metabolism (PDH, TCA cycle, ETC).',
              bullets: [
                'B1 + ATP → TPP (PDH); B2 → FMN/FAD; B5 → CoA (S23–S25).'
              ],
              crossTopic: { topicId: 'L5', label: 'Link: L5 PDH & TCA Coenzymes' },
              keywords: ['b1', 'b2', 'b5', 'tpp', 'fad', 'coa']
            },
            {
              id: 'L11_b3_c2',
              label: 'Folate (B9) & B12 (Cobalamin)',
              sub: 'NTDs, Vegan Risk & GI Absorption',
              slides: 'S26–S31',
              note: 'Both cause nutritional anemia; B9 prevents NTDs, while B12 requires gastric R-protein + intrinsic factor.',
              bullets: [
                'B9 deficiency → spina bifida / anencephaly (S28).',
                'B12 is animal-source only; stomach R-protein protects B12 along GI tract (S29–S31).'
              ],
              keywords: ['b9', 'folate', 'b12', 'cobalamin', 'spina bifida', 'r-protein']
            }
          ]
        },
        {
          id: 'L11_b4',
          label: 'Iron Metabolism',
          sub: 'Heme Fe²⁺ vs Non-Heme Fe³⁺ & Anemia',
          slides: 'S32–S38',
          color: 'slate',
          note: 'Dietary heme (animal) and non-heme (plant) iron are absorbed, transported on transferrin, recycled by splenic macrophages, and depleted in microcytic anemia.',
          bullets: [
            'Two dietary forms: Heme-Fe²⁺ (animal sources, absorbed directly) vs Non-heme Fe³⁺ (plants) (S33–S36).',
            'Splenic macrophages break down senescent RBCs to recycle iron (S37).',
            'Iron deficiency → Microcytic anemia, clinically indicated by low transferrin saturation (<20%) (S38).'
          ],
          clinical: 'Iron deficiency produces microcytic anemia with transferrin saturation <20%.',
          keywords: ['iron', 'heme', 'non-heme', 'transferrin', 'microcytic', 'anemia', 'splenic'],
          children: [
            {
              id: 'L11_b4_c1',
              label: 'Heme vs Non-Heme Uptake',
              sub: 'Animal Fe²⁺ vs Plant Fe³⁺',
              slides: 'S33–S36',
              note: 'Different intestinal uptake pathways handle animal heme-Fe²⁺ versus plant non-heme Fe³⁺.',
              bullets: [
                'Iron is stored and transported in blood bound to transferrin (S34–S36).'
              ],
              keywords: ['heme', 'non-heme', 'iron']
            },
            {
              id: 'L11_b4_c2',
              label: 'Recycling & Microcytic Anemia',
              sub: 'Splenic Macrophages & Transferrin <20%',
              slides: 'S37–S38',
              note: 'Most daily iron comes from splenic macrophage recycling of old RBCs.',
              bullets: [
                'Deficiency causes microcytic anemia with transferrin saturation <20% (S38).'
              ],
              keywords: ['microcytic', 'transferrin', '20%', 'splenic']
            }
          ]
        }
      ]
    },

    L12: {
      id: 'L12',
      title: 'Biology of Blood Cells (Heme & Immuno)',
      lecturer: 'Dr. Yuhuan Zhou',
      deck: '12 Slides - Overview of Hematology & Immunology (Core S04–S52, excl. ref-only details)',
      root: {
        id: 'L12_root',
        label: 'L12: Blood, Hemostasis & Immunity',
        sub: 'Blood Groups, 3-Step Clotting, Innate/Adaptive & Asthma',
        slides: 'S04–S52',
        note: 'Three-part lecture covering Blood Components & ABO/Rh Transfusion, Hemostasis/Fibrinolysis/DVT, and Innate/Adaptive Immunity & Allergic Asthma.',
        bullets: [
          'Part 1 (S04–S15): Blood composition (55% plasma / <1% buffy / 45% RBC), marrow, ABO & Rh systems.',
          'Part 2 (S16–S31): Vascular spasm, 3-step platelet plug, coagulation, tPA/plasmin fibrinolysis & DVT.',
          'Part 3 (S32–S52): Innate (barriers, 5-step phagocytosis) vs Adaptive (B/IgG-A-E & T cells) & Asthma.'
        ],
        keywords: ['blood', 'abo', 'rh', 'hemostasis', 'platelet', 'fibrinolysis', 'dvt', 'innate', 'adaptive', 'antibody', 'asthma']
      },
      branches: [
        {
          id: 'L12_b1',
          label: 'Blood & Transfusion (ABO/Rh)',
          sub: '55/1/45 Split, Marrow & Hemolysis',
          slides: 'S04–S15',
          color: 'plum',
          note: 'Blood transports, regulates, and protects; mismatched ABO/Rh antibodies cause acute hemolytic transfusion reactions.',
          bullets: [
            'Centrifuged blood: 55% Plasma (water, albumin, globulins, fibrinogen), <1% Buffy coat (WBCs + platelets), 45% RBCs (S06–S07).',
            'Red bone marrow (ribs, pelvis, sternum, vertebrae) = hematopoiesis; Yellow marrow (long bone shafts) = fat storage (S09).',
            'ABO: RBC antigen defines type; plasma antibody defines incompatible donor RBCs → acute hemolytic lysis (S11–S12).',
            'Rh: D antigen defines Rh+/Rh−; Rh− lacks natural anti-D until foreign Rh+ exposure; prevent via typing & cross-matching (S13–S15).'
          ],
          clinical: 'Blood typing (ABO + Rh) and cross-matching (recipient plasma + donor RBCs) prevent fatal hemolytic reactions.',
          keywords: ['plasma', 'albumin', 'buffy coat', 'hematopoiesis', 'abo', 'rh', 'hemolysis', 'cross matching'],
          children: [
            {
              id: 'L12_b1_c1',
              label: 'Composition & Bone Marrow',
              sub: 'Plasma Proteins & Red vs Yellow Marrow',
              slides: 'S05–S09',
              note: 'Albumin (most abundant, osmotic pressure; low in cirrhosis/kidney disease), Globulins, Fibrinogen (clotting).',
              bullets: [
                'Red marrow produces new blood cells; yellow marrow stores adipocytes in limb long bones (S09).'
              ],
              keywords: ['albumin', 'globulin', 'fibrinogen', 'red bone marrow', 'hematopoiesis']
            },
            {
              id: 'L12_b1_c2',
              label: 'ABO & Rh Compatibility',
              sub: 'Lock-and-Key Lysis & Cross-Matching',
              slides: 'S11–S15',
              note: 'AB receives A/B/AB/O; O receives O only; Rh− forms anti-D only after prior D-antigen exposure.',
              bullets: [
                'Cross-matching mixes recipient plasma with donor RBCs before transfusion (S15).'
              ],
              keywords: ['abo', 'rh', 'anti-d', 'hemolysis', 'cross matching']
            }
          ]
        },
        {
          id: 'L12_b2',
          label: 'Hemostasis & Fibrinolysis',
          sub: 'Spasm → Platelet Plug → Coagulation → Plasmin',
          slides: 'S17–S28',
          color: 'sage',
          note: 'Three-step hemostasis stops bleeding, followed by tPA-driven plasmin fibrinolysis to limit clot size and allow repair.',
          bullets: [
            'Step 1 Vascular spasm: Endothelin (damaged endothelium), Serotonin (platelets), NA (pain reflex) constrict vessel (S19).',
            'Step 2 Platelet plug (3 steps): Adhesion (vWF bridges platelets to exposed collagen) → Activation (spiky shape, release ADP, 5-HT, TXA₂) → Positive-feedback Aggregation (S20–S23).',
            'Step 3 Coagulation: Intrinsic (collagen) + Extrinsic (Tissue Factor) → Prothrombin activator → Thrombin → Cross-linked fibrin mesh (S24–S25).',
            'Fibrinolysis: Endothelial tPA activates Plasminogen → Plasmin, which degrades fibrin mesh (S27–S28).'
          ],
          clinical: 'Normal endothelium secretes NO & PGI₂ to prevent platelet adhesion; vWF bridges platelets to collagen upon injury.',
          keywords: ['hemostasis', 'vascular spasm', 'vwf', 'platelet', 'adp', 'txa2', 'coagulation', 'thrombin', 'fibrinolysis', 'plasmin', 'tpa'],
          children: [
            {
              id: 'L12_b2_c1',
              label: '3-Step Platelet Plug',
              sub: 'vWF Adhesion → ADP/TXA₂ → +Feedback',
              slides: 'S20–S23',
              note: 'Adhesion via vWF triggers dense-granule release (ADP, 5-HT, TXA₂) driving positive-feedback aggregation.',
              bullets: [
                'Normal endothelium prevents adhesion via NO and PGI₂ (S20).',
                'ADP recruits platelets; TXA₂ & serotonin boost spasm + aggregation (S22–S23).'
              ],
              keywords: ['vwf', 'adhesion', 'activation', 'aggregation', 'adp', 'txa2']
            },
            {
              id: 'L12_b2_c2',
              label: 'Coagulation & Fibrinolysis',
              sub: 'TF/Collagen → Fibrin | tPA → Plasmin',
              slides: 'S24–S28',
              note: 'Once prothrombin activator forms, fibrin clot forms in 10–15 s; fibrinolysis begins within minutes.',
              bullets: [
                'Intrinsic (blood factors/collagen) & Extrinsic (Tissue Factor) converge on prothrombin activator (S25).',
                'Endothelial tPA converts plasminogen → active plasmin to degrade fibrin (S28).'
              ],
              keywords: ['coagulation', 'tissue factor', 'thrombin', 'fibrinolysis', 'tpa', 'plasmin']
            }
          ]
        },
        {
          id: 'L12_b3',
          label: 'Thrombotic Disorder: DVT',
          sub: 'Virchow Triad, D-Dimer & Anticoagulants',
          slides: 'S29–S30',
          color: 'ochre',
          note: 'Deep Vein Thrombosis arises from hypercoagulability, endothelial damage, and venous stasis in lower limbs.',
          bullets: [
            '3 Causes: Hypercoagulability, Endothelial damage, Venous stasis; Risks: immobilization/travel, pregnancy/OCPs, cancer, obesity (S29).',
            'Features: unilateral limb swelling/tightness, warmth/redness, pain worse walking & better with elevation (S30).',
            'Diagnosis: D-dimer (fibrin degradation product) + lower extremity venous ultrasound (S30).',
            'Treatment: Anticoagulants (Rivaroxaban, Warfarin) or catheter-directed thrombolysis (S30).'
          ],
          clinical: 'Elevated D-dimer signals recent clot formation and fibrinolytic breakdown; confirm with venous ultrasound.',
          keywords: ['dvt', 'deep vein thrombosis', 'stasis', 'd-dimer', 'rivaroxaban', 'warfarin', 'ultrasound'],
          children: [
            {
              id: 'L12_b3_c1',
              label: 'DVT Causes & Features',
              sub: 'Stasis/Damage/Hypercoag; Unilateral Swelling',
              slides: 'S29–S30',
              note: 'Immobilization, estrogen (pregnancy/OCP), intravascular devices, and cancer increase DVT risk.',
              bullets: [
                'Pain worsens with walking and improves with leg elevation (S30).'
              ],
              keywords: ['dvt', 'stasis', 'unilateral', 'swelling']
            },
            {
              id: 'L12_b3_c2',
              label: 'DVT Diagnosis & Therapy',
              sub: 'D-Dimer + Ultrasound; Rivaroxaban/Warfarin',
              slides: 'S30',
              note: 'Anticoagulation prevents clot propagation; catheter-directed thrombolysis delivers fibrinolytics locally.',
              bullets: [
                'D-dimer measures fibrin degradation products (S30).'
              ],
              keywords: ['d-dimer', 'ultrasound', 'rivaroxaban', 'thrombolysis']
            }
          ]
        },
        {
          id: 'L12_b4',
          label: 'Immunity & Allergic Asthma',
          sub: 'Innate/Phagocytosis, Adaptive Ig/T & β₂-Agonists',
          slides: 'S33–S51',
          color: 'slate',
          note: 'Immediate non-specific innate defenses partner with antigen-specific adaptive B/T memory; overreaction to harmless allergens drives asthma.',
          bullets: [
            'Innate 1st line: skin, mucus, cilia, stomach acid, tear/saliva enzymes; 2nd line: Neutrophils (first responder), Macrophages, NK cells (apoptosis) (S38–S40).',
            '5-Step Phagocytosis: PRR/TLR recognizes LPS → Adhere → Engulf (phagosome) → Fuse (phagolysosome) → Digest → Exocytosis; WBCs migrate via extravasation (S41–S42).',
            'Adaptive: T cells (cell-mediated) & B/Plasma cells (antibodies: Fab binds antigen, Fc activates defense; IgG crosses placenta/opsonizes, IgA secretions, IgE allergy) (S45–S48).',
            'Allergic Asthma: reversible airway inflammation/obstruction (night cough, end-expiratory wheeze); Dx = spirometry; Tx = β₂-adrenergic agonist (Albuterol) (S49–S51).'
          ],
          clinical: 'IgG is the ONLY antibody crossing the placenta; Albuterol (β₂-agonist) relaxes airway smooth muscle in acute asthma.',
          keywords: ['innate', 'adaptive', 'phagocytosis', 'tlr', 'neutrophil', 'nk cell', 'antibody', 'igg', 'iga', 'ige', 'asthma', 'albuterol', 'spirometer'],
          children: [
            {
              id: 'L12_b4_c1',
              label: 'Innate & 5-Step Phagocytosis',
              sub: 'Barriers, Neutrophils & TLR→Phagolysosome',
              slides: 'S38–S42',
              note: 'Immediate, no memory; macrophages recognize conserved microbial LPS via PRRs/TLRs.',
              bullets: [
                'Neutrophils arrive first; NK cells induce apoptosis of infected cells (S40).',
                'Adhere → Phagosome → Phagolysosome → Digest → Exocytosis (S41).'
              ],
              keywords: ['innate', 'phagocytosis', 'neutrophil', 'tlr', 'extravasation']
            },
            {
              id: 'L12_b4_c2',
              label: 'Adaptive Ig (G/A/E) & Asthma',
              sub: 'Fab/Fc, Placental IgG & Albuterol',
              slides: 'S45–S51',
              note: 'Adaptive immunity is slow (days) but specific with memory; IgE mediates allergic mast-cell degranulation.',
              bullets: [
                'IgG = most abundant + crosses placenta; IgA = secretions; IgE = allergy (S48).',
                'Asthma: spirometry + bronchodilator test; β₂-agonist Albuterol relaxes airway smooth muscle (S49–S51).'
              ],
              keywords: ['igg', 'iga', 'ige', 'fab', 'fc', 'asthma', 'albuterol', 'spirometer']
            }
          ]
        }
      ]
    }
  };
