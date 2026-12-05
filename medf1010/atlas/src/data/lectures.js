export const LECTURES = [
  {
    id: 'L01', mode: '3d', labs3d: [{ key: 'L01_water', label: 'Water & H-Bonds' }], title: 'The Ingredients of Life', subtitle: 'Chemical logic, H-bonding & Grotthuss proton hopping',
    diagramTitle: 'Animated Grotthuss Proton Hopping (H₃O⁺ → H₂O)',
    diagramSvg: `
      <svg viewBox="0 0 680 150" width="100%" style="background:#080d18;border-radius:12px;">
        <defs><radialGradient id="pg"><stop offset="0%" stop-color="#fff"/><stop offset="50%" stop-color="#38bdf8"/><stop offset="100%" stop-color="transparent"/></radialGradient></defs>
        <line x1="110" y1="75" x2="250" y2="75" stroke="#38bdf8" stroke-width="2" stroke-dasharray="6 5" opacity="0.6"/>
        <line x1="250" y1="75" x2="390" y2="75" stroke="#38bdf8" stroke-width="2" stroke-dasharray="6 5" opacity="0.6"/>
        <line x1="390" y1="75" x2="530" y2="75" stroke="#38bdf8" stroke-width="2" stroke-dasharray="6 5" opacity="0.6"/>
        <circle cx="110" cy="75" r="22" fill="#ef4444"/><text x="110" y="80" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">H₃O⁺</text>
        <circle cx="250" cy="75" r="20" fill="#dc2626"/><text x="250" y="80" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">H₂O</text>
        <circle cx="390" cy="75" r="20" fill="#dc2626"/><text x="390" y="80" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">H₂O</text>
        <circle cx="530" cy="75" r="20" fill="#dc2626"/><text x="530" y="80" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">H₂O</text>
        <circle r="11" cy="75" fill="url(#pg)">
          <animate attributeName="cx" values="110;250;390;530" dur="2.2s" repeatCount="indefinite"/>
        </circle>
        <text x="340" y="132" text-anchor="middle" fill="#94a3b8" font-size="11">H⁺ cascades across H-bonds far faster than Na⁺ or K⁺ ion diffusion</text>
      </svg>`,
    table: {
      title: 'Organic Functional Groups & Chemical Bonds',
      headers: ['Group / Bond', 'Formula / Mechanism', 'Biological Significance'],
      rows: [
        ['Hydroxyl', '-OH (polar)', 'Forms H-bonds; alcohols & sugars'],
        ['Carboxyl', '-COOH ⇌ -COO⁻ + H⁺', 'Acidic; amino acids & fatty acids'],
        ['Amino', '-NH₂ + H⁺ ⇌ -NH₃⁺', 'Basic; amino acids & nucleotides'],
        ['Phosphate', '-PO₄²⁻', 'High-energy ATP & DNA backbone'],
      ],
    },
  },
  {
    id: 'L02', mode: '3d', labs3d: [{ key: 'L02_hb', label: 'Hemoglobin & HbS' }], title: 'Amino Acids & Proteins', subtitle: 'Chirality, 4 structural levels, folding & Sickle-Cell HbS',
    table: {
      title: 'Four Levels of Protein Structure',
      headers: ['Level', 'Stabilizing Bonds', 'Example'],
      rows: [
        ['1° Primary', 'Covalent peptide bonds', 'Linear amino acid sequence'],
        ['2° Secondary', 'Backbone H-bonds', 'α-Helix & β-Pleated Sheet'],
        ['3° Tertiary', 'Hydrophobic, ionic, disulfide (S–S)', 'Myoglobin globular fold'],
        ['4° Quaternary', 'Non-covalent subunit interactions', 'Hemoglobin (α₂β₂ + 4 Heme)'],
      ],
    },
  },
  {
    id: 'L03', mode: '3d', labs3d: [{ key: 'L03_enzyme', label: '3D Enzyme & Inhibition' }], lab2d: 'L03', title: 'Biocatalysis (Enzymes)', subtitle: 'Induced fit, Lineweaver-Burk kinetics & inhibition',
    table: {
      title: 'Enzyme Inhibition Kinetics',
      headers: ['Type', 'Binding Site', 'Vmax', 'Apparent Km', 'Clinical Example'],
      rows: [
        ['Competitive', 'Active site (reversible)', 'Unchanged', 'Increases (↑)', 'Ethanol vs Methanol; Statins'],
        ['Non-Competitive', 'Allosteric site', 'Decreases (↓)', 'Unchanged', 'Heavy metals / allosteric drugs'],
      ],
    },
  },
  {
    id: 'L04', mode: '3d', labs3d: [{ key: 'L04_carbs', label: 'D-Glucose & Polysaccharides' }], title: 'Carbohydrates', subtitle: 'α/β-Anomers, reducing sugars & polysaccharides',
    diagramTitle: 'Glycogen (Branched α-1,4 / α-1,6) vs Cellulose (Linear β-1,4)',
    diagramSvg: `
      <svg viewBox="0 0 680 155" width="100%" style="background:#080d18;border-radius:12px;">
        <text x="170" y="26" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="700">Glycogen (α-1,4 + α-1,6 Branch)</text>
        <g fill="#38bdf8"><circle cx="60" cy="70" r="10"/><circle cx="95" cy="70" r="10"/><circle cx="130" cy="70" r="10"/><circle cx="165" cy="70" r="10"/><circle cx="200" cy="70" r="10"/><circle cx="235" cy="70" r="10"/></g>
        <g fill="#2dd4bf"><circle cx="165" cy="105" r="9"/><circle cx="200" cy="118" r="9"/><circle cx="235" cy="118" r="9"/></g>
        <text x="510" y="26" text-anchor="middle" fill="#34d399" font-size="12" font-weight="700">Cellulose (β-1,4 H-Bonded Sheets)</text>
        <g fill="#34d399"><rect x="400" y="55" width="24" height="14" rx="3"/><rect x="435" y="55" width="24" height="14" rx="3"/><rect x="470" y="55" width="24" height="14" rx="3"/><rect x="505" y="55" width="24" height="14" rx="3"/><rect x="540" y="55" width="24" height="14" rx="3"/></g>
        <g fill="#34d399"><rect x="400" y="95" width="24" height="14" rx="3"/><rect x="435" y="95" width="24" height="14" rx="3"/><rect x="470" y="95" width="24" height="14" rx="3"/><rect x="505" y="95" width="24" height="14" rx="3"/><rect x="540" y="95" width="24" height="14" rx="3"/></g>
        <line x1="412" y1="69" x2="412" y2="95" stroke="#38bdf8" stroke-dasharray="3 3"/><line x1="482" y1="69" x2="482" y2="95" stroke="#38bdf8" stroke-dasharray="3 3"/><line x1="552" y1="69" x2="552" y2="95" stroke="#38bdf8" stroke-dasharray="3 3"/>
      </svg>`,
    table: {
      title: 'Carbohydrate & Disaccharide Reference',
      headers: ['Sugar', 'Composition', 'Reducing?', 'Key Feature'],
      rows: [
        ['Maltose', 'Glc (α-1,4) Glc', 'Yes', 'Free anomeric C1-OH'],
        ['Lactose', 'Gal (β-1,4) Glc', 'Yes', 'Cleaved by intestinal lactase'],
        ['Sucrose', 'Glc (α-1,2β) Fru', 'No', 'Both anomeric carbons locked'],
      ],
    },
  },
  {
    id: 'L05', mode: '3d', labs3d: [{ key: 'L05_mito', label: 'Mitochondria & ETC' }], title: 'Bioenergetics & Metabolism', subtitle: 'ETC Complexes I–IV, chemiosmosis & ATP Synthase',
    table: {
      title: 'Oxidative Phosphorylation Inhibitors & Uncouplers',
      headers: ['Agent', 'Target', 'O₂ Consumption', 'ATP Synthesis'],
      rows: [
        ['Cyanide / CO', 'Complex IV', 'Halts (0%)', 'Halts (0 ATP)'],
        ['DNP (Uncoupler)', 'IMM H⁺ Leak', 'Continues / Increases', 'Halts (Heat released)'],
      ],
    },
  },
  {
    id: 'L06', mode: '3d', labs3d: [{ key: 'L06_lipo', label: 'Lipoprotein Cutaway' }], title: 'Lipids & Derivatives', subtitle: 'Lipoproteins, β-oxidation & Familial Hypercholesterolemia',
    diagramTitle: 'Ultracentrifugation Density Gradient & Composition (%TG / %Chol / %Protein)',
    diagramSvg: `
      <svg viewBox="0 0 680 155" width="100%" style="background:#080d18;border-radius:12px;">
        <text x="15" y="24" fill="#94a3b8" font-size="11" font-weight="700">LOWEST DENSITY (TOP)</text>
        <text x="15" y="142" fill="#94a3b8" font-size="11" font-weight="700">HIGHEST DENSITY (BOTTOM)</text>
        <text x="200" y="34" fill="#fbbf24" font-size="12" font-weight="700">Chylomicron</text>
        <rect x="300" y="22" width="260" height="16" rx="4" fill="#fbbf24"/><rect x="562" y="22" width="18" height="16" rx="2" fill="#fb7185"/><rect x="582" y="22" width="8" height="16" rx="2" fill="#a78bfa"/>
        <text x="200" y="66" fill="#38bdf8" font-size="12" font-weight="700">VLDL</text>
        <rect x="300" y="54" width="170" height="16" rx="4" fill="#fbbf24"/><rect x="472" y="54" width="60" height="16" rx="2" fill="#fb7185"/><rect x="534" y="54" width="26" height="16" rx="2" fill="#a78bfa"/>
        <text x="200" y="98" fill="#fb7185" font-size="12" font-weight="700">LDL</text>
        <rect x="300" y="86" width="26" height="16" rx="2" fill="#fbbf24"/><rect x="328" y="86" width="150" height="16" rx="4" fill="#fb7185"/><rect x="480" y="86" width="66" height="16" rx="4" fill="#a78bfa"/>
        <text x="200" y="130" fill="#34d399" font-size="12" font-weight="700">HDL</text>
        <rect x="300" y="118" width="14" height="16" rx="2" fill="#fbbf24"/><rect x="316" y="118" width="60" height="16" rx="2" fill="#fb7185"/><rect x="378" y="118" width="150" height="16" rx="4" fill="#a78bfa"/>
      </svg>`,
    table: {
      title: 'Human Plasma Lipoproteins',
      headers: ['Class', 'Diameter', 'Density', 'Primary Role'],
      rows: [
        ['Chylomicron', '75–1200 nm', '< 0.95 g/mL', 'Dietary TG transport'],
        ['VLDL', '30–80 nm', '0.95–1.006 g/mL', 'Endogenous TG from liver'],
        ['LDL', '18–25 nm', '1.019–1.063 g/mL', 'Delivers cholesterol (ApoB-100)'],
        ['HDL', '5–12 nm', '1.063–1.21 g/mL', 'Reverse cholesterol transport'],
      ],
    },
  },
  {
    id: 'L07', mode: '3d', labs3d: [{ key: 'L07_cell', label: '3D Cell Explorer' }, { key: 'L07_membrane', label: 'Fluid Mosaic Bilayer' }], title: 'Cell Membrane & Organelles', subtitle: 'Fluid mosaic bilayer, selective permeability & organelles',
    table: {
      title: 'Membranous vs Non-Membranous Organelles',
      headers: ['Category', 'Examples', 'Primary Function'],
      rows: [
        ['Membranous', 'Nucleus, rER, sER, Golgi, Mitochondria, Lysosome', 'Compartmentalized synthesis, sorting & ATP'],
        ['Non-Membranous', 'Ribosomes, Centrosome, Cytoskeleton', 'Translation, spindle & mechanical support'],
      ],
    },
  },
  {
    id: 'L08', mode: '3d', labs3d: [{ key: 'L08_kinesin', label: 'Kinesin on Microtubule' }], title: 'Cellular Transport & Cytoskeleton', subtitle: 'Kinesin motor on 13-protofilament Microtubule & M6P sorting',
    table: {
      title: 'Cytoskeletal Filaments',
      headers: ['Filament', 'Diameter', 'Subunit', 'Motor / Role'],
      rows: [
        ['Microtubules', '25 nm', 'α/β-Tubulin', 'Kinesin (+), Dynein (-); vesicular transport'],
        ['Intermediate', '10 nm', 'Keratin / Lamin', 'Mechanical tensile strength (no motor)'],
        ['Microfilaments', '7 nm', 'Actin', 'Myosin; cell cortex & cytokinesis'],
      ],
    },
  },
  {
    id: 'L09', mode: '3d', labs3d: [{ key: 'L09_dna', label: 'DNA Double Helix & Replication' }], lab2d: 'L09', title: 'DNA, Cell Cycle & Apoptosis', subtitle: 'DNA replication fork, Cyclin-CDK checkpoints & p53',
    table: {
      title: 'Cyclin vs CDK & Cell Cycle Checkpoints',
      headers: ['Component', 'Cellular Level', 'Role'],
      rows: [
        ['CDK', 'Constant', 'Ser/Thr kinase enzyme'],
        ['Cyclin', 'Oscillates', 'Regulatory subunit activating CDK at G1/S & G2/M'],
        ['p53 → p21', 'Induced on DNA damage', 'Inhibits Cyclin-CDK → G1 arrest or apoptosis'],
      ],
    },
  },
  {
    id: 'L10', mode: '3d', labs3d: [{ key: 'L10_visual', label: 'Rhodopsin Visual Cycle' }], title: 'Minerals & Vitamins', subtitle: 'Rhodopsin visual cycle, ADEK vs B/C & trace metals',
    diagramTitle: 'Vitamin A Visual Cycle: Photon-Triggered 11-cis → all-trans Retinal',
    diagramSvg: `
      <svg viewBox="0 0 680 140" width="100%" style="background:#080d18;border-radius:12px;">
        <rect x="60" y="35" width="170" height="70" rx="12" fill="#1e293b" stroke="#8b5cf6" stroke-width="2"/>
        <text x="145" y="65" text-anchor="middle" fill="#f1f5f9" font-size="13" font-weight="700">11-cis Retinal</text>
        <text x="145" y="85" text-anchor="middle" fill="#a78bfa" font-size="11">+ Opsin (Rhodopsin)</text>
        <line x1="240" y1="70" x2="410" y2="70" stroke="#fbbf24" stroke-width="2.5" stroke-dasharray="6 4"/>
        <circle r="7" cy="70" fill="#fde047"><animate attributeName="cx" values="245;405" dur="1.4s" repeatCount="indefinite"/></circle>
        <text x="325" y="54" text-anchor="middle" fill="#fde047" font-size="11" font-weight="700">Photon (Light)</text>
        <rect x="420" y="35" width="190" height="70" rx="12" fill="#1e293b" stroke="#34d399" stroke-width="2"/>
        <text x="515" y="65" text-anchor="middle" fill="#f1f5f9" font-size="13" font-weight="700">all-trans Retinal</text>
        <text x="515" y="85" text-anchor="middle" fill="#34d399" font-size="11">Triggers Visual Impulse</text>
      </svg>`,
    table: {
      title: 'Vitamins & Minerals: Functions, Hypo- & Hyper-Effects',
      headers: ['Micronutrient', 'Key Functions', 'Deficiency (Hypo-)', 'Excess / Toxicity (Hyper-)'],
      rows: [
        ['Vitamin A', 'Visual cycle (11-cis retinal in rhodopsin); epithelial differentiation (retinoic acid)', 'Night blindness (nyctalopia); xerophthalmia & corneal keratinization', 'Hepatomegaly, alopecia, dry skin, teratogenicity'],
        ['Vitamin D', 'Intestinal Ca²⁺ & PO₄³⁻ absorption; bone mineralization', 'Rickets (children); Osteomalacia (adults)', 'Hypercalcemia, nephrocalcinosis, vascular calcification'],
        ['Vitamin E', 'Lipid-soluble membrane antioxidant (protects PUFAs)', 'Hemolytic anemia; peripheral neuropathy', 'Impaired Vitamin K clotting (bleeding risk)'],
        ['Vitamin K', 'γ-Carboxylation of clotting factors II, VII, IX, X & proteins C/S', 'Prolonged PT/INR; hemorrhage / newborn bleeding', 'Rare; hemolytic anemia & kernicterus (synthetic K₃)'],
        ['Vitamin B1 (Thiamine)', 'Coenzyme (TPP) in pyruvate & α-KG dehydrogenase', 'Beriberi (wet: heart failure; dry: neuropathy); Wernicke-Korsakoff', 'Rare (water-soluble, excreted in urine)'],
        ['Vitamin B3 (Niacin)', 'Precursor of NAD⁺ / NADP⁺ redox coenzymes', 'Pellagra (3 Ds: Dermatitis, Diarrhea, Dementia)', 'Cutaneous flushing, hepatotoxicity, hyperuricemia'],
        ['Vitamin B6 (Pyridoxine)', 'Coenzyme (PLP) in amino acid transamination & heme synthesis', 'Microcytic anemia, peripheral neuropathy, glossitis', 'Sensory neuropathy (high-dose supplements)'],
        ['Vitamin B9 (Folate)', '1-carbon transfer for purine & thymidylate (DNA) synthesis', 'Megaloblastic anemia; neural tube defects (spina bifida)', 'Masks Vitamin B12 neurological deficiency'],
        ['Vitamin B12', 'DNA synthesis (homocysteine → methionine); myelin maintenance', 'Megaloblastic anemia + subacute combined degeneration', 'Rare (water-soluble)'],
        ['Vitamin C', 'Collagen proline/lysine hydroxylation; iron absorption; antioxidant', 'Scurvy (bleeding gums, poor wound healing, petechiae)', 'GI upset, oxalate kidney stones'],
        ['Iron (Fe²⁺)', 'Heme O₂ transport (Hb & Myoglobin); ETC cytochromes & catalase', 'Microcytic hypochromic anemia, fatigue, koilonychia', 'Hemochromatosis (cirrhosis, cardiomyopathy, bronze diabetes)'],
        ['Calcium (Ca²⁺)', 'Bone/tooth hydroxyapatite; muscle contraction; neurotransmitter release; Factor IV', 'Hypocalcemic tetany, Chvostek/Trousseau signs, osteopenia', 'Hypercalcemia (kidney stones, bone pain, arrhythmias)'],
      ],
    },
  },
  {
    id: 'L11', mode: '3d', labs3d: [{ key: 'L11_signaling', label: 'GPCR vs RTK' }], title: 'Cell Signaling (Cell V)', subtitle: 'β-Adrenergic GPCR (cAMP) vs Insulin RTK cascade',
    table: {
      title: 'β-Adrenergic Receptor (GPCR) vs Insulin Receptor (RTK)',
      headers: ['Feature', 'β-Adrenergic (GPCR)', 'Insulin Receptor (RTK)'],
      rows: [
        ['Structure', '7-TM domains', 'Single-TM dimer'],
        ['Activation', 'Gαs-GTP dissociates', 'Dimerization & Tyr autophosphorylation'],
        ['Pathway', 'Adenylyl Cyclase → cAMP → PKA', 'Ras/MAPK & PI3K/Akt'],
        ['Response Time', 'Rapid (seconds)', 'Slower (minutes–hours)'],
        ['Ligands', 'Epinephrine / Norepinephrine', 'Insulin / Growth Factors'],
      ],
    },
  },
  {
    id: 'L12', mode: '3d', labs3d: [{ key: 'L12_clot', label: 'Blood Clotting & Haemostasis' }, { key: 'L12_immune', label: 'White Blood Cell Hunt' }], title: 'The Biology of Blood Cells', subtitle: 'Haemostasis clotting cascade, RBCs, platelets & immune hunt',
    table: {
      title: 'Haemostasis & Blood Cell Reference',
      headers: ['Component', 'Size / Type', 'Role in Haemostasis / Immunity'],
      rows: [
        ['Erythrocytes (RBC)', '7.5 µm biconcave', 'O₂ / CO₂ transport via Hemoglobin'],
        ['Platelets', '2.5 µm disc → spiky', 'Primary haemostasis: adhesion & platelet plug'],
        ['Fibrin Mesh', 'Insoluble polymer', 'Secondary haemostasis: stabilizes clot'],
        ['Leukocytes (WBC)', 'Innate & Adaptive', 'Phagocytosis (Neutrophil/Macrophage) & Antibodies (B-cell)'],
      ],
    },
  },
];
