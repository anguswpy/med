export const LECTURES = [
  {
    id: 'L01', mode: '3d', labs3d: [{ key: 'L01_water', label: 'Water & H-Bonds' }], title: 'The Ingredients of Life', subtitle: 'Chemical logic, H-bonding & Grotthuss proton hopping',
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
    id: 'L02', mode: '3d', labs3d: [{ key: 'L02_hb', label: 'Hemoglobin & HbS' }, { key: 'L02_folding', label: '1°–3° Protein Folding' }], title: 'Amino Acids & Proteins', subtitle: 'Chirality, 4 structural levels, folding & Sickle-Cell HbS',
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
    tables: [
      {
        title: '20 Amino Acids by R-Group Classification',
        headers: ['R-Group Class', 'Amino Acids', 'Key Property & Clinical/Structural Role'],
        rows: [
          ['Nonpolar Aliphatic', 'Gly, Ala, Val, Leu, Ile, Met, Pro', 'Hydrophobic core; Proline (imino ring) kinks α-helices; Glycine allows tight turns'],
          ['Aromatic', 'Phe, Tyr, Trp', 'UV absorbance at 280 nm; Tyr is a phosphorylation & catecholamine precursor'],
          ['Polar Uncharged', 'Ser, Thr, Cys, Asn, Gln', 'H-bonding; Ser/Thr/Tyr phosphorylated; Cys forms disulfide bonds (-S-S-)'],
          ['Positively Charged (Basic)', 'Lys, Arg, His', 'Protonated at pH 7.4; Histidine (pKₐ ≈ 6.0) buffers blood & coordinates heme Fe²⁺'],
          ['Negatively Charged (Acidic)', 'Asp, Glu', 'Deprotonated at pH 7.4; β6 Glu→Val mutation causes HbS polymerization'],
        ],
      },
    ],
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
    diagramTitle: 'Fed vs Fasting Liver Metabolism Flowchart',
    diagramSvg: `
      <svg viewBox="0 0 760 270" width="100%" style="max-width:760px;height:auto;display:block;margin:8px 0;font-family:inherit;">
        <defs>
          <marker id="arr-l05" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
          </marker>
        </defs>
        <!-- Fed State Column -->
        <rect x="16" y="14" width="348" height="242" rx="10" fill="rgba(16,185,129,0.08)" stroke="#10b981" stroke-width="1.5"/>
        <text x="190" y="38" text-anchor="middle" fill="#10b981" font-size="13" font-weight="700">FED STATE (High Insulin / Glucagon ↓)</text>
        <rect x="40" y="54" width="300" height="36" rx="6" fill="#0f172a" stroke="#10b981"/>
        <text x="190" y="76" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="600">Blood Glucose ↑ → Hepatocyte Uptake (GLUT2)</text>
        <line x1="190" y1="90" x2="190" y2="112" stroke="#64748b" stroke-width="1.5" marker-end="url(#arr-l05)"/>
        <rect x="40" y="114" width="140" height="52" rx="6" fill="#0f172a" stroke="#38bdf8"/>
        <text x="110" y="136" text-anchor="middle" fill="#38bdf8" font-size="11.5" font-weight="700">Glycogenesis ↑</text>
        <text x="110" y="154" text-anchor="middle" fill="#cbd5e1" font-size="10.5">Glycogen Synthase (+)</text>
        <rect x="200" y="114" width="140" height="52" rx="6" fill="#0f172a" stroke="#38bdf8"/>
        <text x="270" y="136" text-anchor="middle" fill="#38bdf8" font-size="11.5" font-weight="700">Glycolysis &amp; PDH ↑</text>
        <text x="270" y="154" text-anchor="middle" fill="#cbd5e1" font-size="10.5">Acetyl-CoA → Lipogenesis</text>
        <line x1="270" y1="166" x2="270" y2="188" stroke="#64748b" stroke-width="1.5" marker-end="url(#arr-l05)"/>
        <rect x="40" y="190" width="300" height="48" rx="6" fill="#0f172a" stroke="#10b981"/>
        <text x="190" y="211" text-anchor="middle" fill="#f8fafc" font-size="11.5" font-weight="600">VLDL Export &amp; Energy Storage</text>
        <text x="190" y="227" text-anchor="middle" fill="#94a3b8" font-size="10.5">Malonyl-CoA inhibits CPT-1 (β-oxidation OFF)</text>

        <!-- Fasting State Column -->
        <rect x="396" y="14" width="348" height="242" rx="10" fill="rgba(245,158,11,0.08)" stroke="#f59e0b" stroke-width="1.5"/>
        <text x="570" y="38" text-anchor="middle" fill="#f59e0b" font-size="13" font-weight="700">FASTING STATE (High Glucagon / Insulin ↓)</text>
        <rect x="420" y="54" width="300" height="36" rx="6" fill="#0f172a" stroke="#f59e0b"/>
        <text x="570" y="76" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="600">cAMP / PKA Activation → Mobilize Fuels</text>
        <line x1="570" y1="90" x2="570" y2="112" stroke="#64748b" stroke-width="1.5" marker-end="url(#arr-l05)"/>
        <rect x="420" y="114" width="140" height="52" rx="6" fill="#0f172a" stroke="#fb923c"/>
        <text x="490" y="136" text-anchor="middle" fill="#fb923c" font-size="11.5" font-weight="700">Glycogenolysis ↑</text>
        <text x="490" y="154" text-anchor="middle" fill="#cbd5e1" font-size="10.5">First 12–24h Glucose</text>
        <rect x="580" y="114" width="140" height="52" rx="6" fill="#0f172a" stroke="#fb923c"/>
        <text x="650" y="136" text-anchor="middle" fill="#fb923c" font-size="11.5" font-weight="700">Gluconeogenesis ↑</text>
        <text x="650" y="154" text-anchor="middle" fill="#cbd5e1" font-size="10.5">Lactate, Ala, Glycerol</text>
        <line x1="650" y1="166" x2="650" y2="188" stroke="#64748b" stroke-width="1.5" marker-end="url(#arr-l05)"/>
        <rect x="420" y="190" width="300" height="48" rx="6" fill="#0f172a" stroke="#f59e0b"/>
        <text x="570" y="211" text-anchor="middle" fill="#f8fafc" font-size="11.5" font-weight="600">β-Oxidation ↑ → Ketogenesis</text>
        <text x="570" y="227" text-anchor="middle" fill="#94a3b8" font-size="10.5">Ketone bodies exported to Brain &amp; Muscle</text>
      </svg>
    `,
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
    tables: [
      {
        title: 'Selective Membrane Permeability',
        headers: ['Molecule Class', 'Examples', 'Bilayer Permeability', 'Transport Mechanism'],
        rows: [
          ['Small Nonpolar Gases', 'O₂, CO₂, N₂', 'Freely permeable', 'Simple diffusion down concentration gradient'],
          ['Small Uncharged Polar', 'H₂O, Urea, Glycerol', 'Partially permeable', 'Slow simple diffusion; rapid via Aquaporins (H₂O)'],
          ['Large Uncharged Polar', 'Glucose, Sucrose', 'Impermeable', 'Facilitated diffusion (GLUT) or Na⁺-linked symport (SGLT)'],
          ['Charged Ions', 'Na⁺, K⁺, Ca²⁺, Cl⁻, H⁺', 'Impermeable', 'Ion channels (passive) or ATPase pumps (active)'],
        ],
      },
    ],
  },
  {
    id: 'L08', mode: '3d', labs3d: [{ key: 'L08_kinesin', label: 'Kinesin & Cytoskeleton' }, { key: 'L08_secretory', label: 'Secretory & I-Cell' }], title: 'Cellular Transport & Cytoskeleton', subtitle: 'Kinesin motor on 13-protofilament Microtubule & M6P sorting',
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
    tables: [
      {
        title: 'Six Modes of Intercellular Signaling',
        headers: ['Mode', 'Distance', 'Signal Carrier', 'Example'],
        rows: [
          ['Endocrine', 'Long-range (systemic)', 'Hormones via bloodstream', 'Insulin from β-cells to liver/muscle'],
          ['Paracrine', 'Local (adjacent cells)', 'Diffusible local mediators', 'Histamine, NO, growth factors'],
          ['Autocrine', 'Self-signaling', 'Secreted ligand binds own receptor', 'IL-2 in activated T-cells'],
          ['Synaptic', 'Across synaptic cleft (~20 nm)', 'Neurotransmitters', 'Acetylcholine at neuromuscular junction'],
          ['Juxtacrine (Contact)', 'Direct cell–cell contact', 'Membrane-bound ligand & receptor', 'Notch–Delta, MHC–TCR'],
          ['Intracrine', 'Intracellular', 'Lipophilic ligand crosses membrane', 'Cortisol, Thyroid hormone (T₃)'],
        ],
      },
    ],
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
    diagramTitle: 'Primary vs Secondary Haemostasis Cascade Flowchart',
    diagramSvg: `
      <svg viewBox="0 0 760 250" width="100%" style="max-width:760px;height:auto;display:block;margin:8px 0;font-family:inherit;">
        <defs>
          <marker id="arr-l12" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
          </marker>
        </defs>
        <!-- Primary Haemostasis -->
        <rect x="16" y="14" width="348" height="222" rx="10" fill="rgba(244,63,94,0.08)" stroke="#f43f5e" stroke-width="1.5"/>
        <text x="190" y="38" text-anchor="middle" fill="#f43f5e" font-size="13" font-weight="700">PRIMARY HAEMOSTASIS (Platelet Plug)</text>
        <rect x="40" y="54" width="300" height="36" rx="6" fill="#0f172a" stroke="#f43f5e"/>
        <text x="190" y="76" text-anchor="middle" fill="#f8fafc" font-size="11.5" font-weight="600">Endothelial Injury → Vasoconstriction + vWF</text>
        <line x1="190" y1="90" x2="190" y2="110" stroke="#64748b" stroke-width="1.5" marker-end="url(#arr-l12)"/>
        <rect x="40" y="112" width="300" height="44" rx="6" fill="#0f172a" stroke="#fb7185"/>
        <text x="190" y="131" text-anchor="middle" fill="#fb7185" font-size="11.5" font-weight="700">Adhesion &amp; Activation</text>
        <text x="190" y="147" text-anchor="middle" fill="#cbd5e1" font-size="10.5">GpIb–vWF binding → ADP &amp; TXA₂ release</text>
        <line x1="190" y1="156" x2="190" y2="176" stroke="#64748b" stroke-width="1.5" marker-end="url(#arr-l12)"/>
        <rect x="40" y="178" width="300" height="44" rx="6" fill="#0f172a" stroke="#f43f5e"/>
        <text x="190" y="197" text-anchor="middle" fill="#f8fafc" font-size="11.5" font-weight="600">Aggregation (GpIIb/IIIa + Fibrinogen)</text>
        <text x="190" y="213" text-anchor="middle" fill="#94a3b8" font-size="10.5">Forms temporary, unstable platelet plug</text>

        <!-- Secondary Haemostasis -->
        <rect x="396" y="14" width="348" height="222" rx="10" fill="rgba(59,130,246,0.08)" stroke="#3b82f6" stroke-width="1.5"/>
        <text x="570" y="38" text-anchor="middle" fill="#3b82f6" font-size="13" font-weight="700">SECONDARY HAEMOSTASIS (Fibrin Clot)</text>
        <rect x="420" y="54" width="142" height="42" rx="6" fill="#0f172a" stroke="#38bdf8"/>
        <text x="491" y="72" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">Intrinsic (aPTT)</text>
        <text x="491" y="88" text-anchor="middle" fill="#cbd5e1" font-size="10">XII → XI → IX → VIII</text>
        <rect x="578" y="54" width="142" height="42" rx="6" fill="#0f172a" stroke="#38bdf8"/>
        <text x="649" y="72" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">Extrinsic (PT/INR)</text>
        <text x="649" y="88" text-anchor="middle" fill="#cbd5e1" font-size="10">Tissue Factor + VII</text>
        <line x1="491" y1="96" x2="550" y2="114" stroke="#64748b" stroke-width="1.5" marker-end="url(#arr-l12)"/>
        <line x1="649" y1="96" x2="590" y2="114" stroke="#64748b" stroke-width="1.5" marker-end="url(#arr-l12)"/>
        <rect x="420" y="116" width="300" height="42" rx="6" fill="#0f172a" stroke="#60a5fa"/>
        <text x="570" y="134" text-anchor="middle" fill="#60a5fa" font-size="11.5" font-weight="700">Common Pathway: Factor X + V</text>
        <text x="570" y="150" text-anchor="middle" fill="#cbd5e1" font-size="10.5">Prothrombin (II) → Thrombin (IIa)</text>
        <line x1="570" y1="158" x2="570" y2="176" stroke="#64748b" stroke-width="1.5" marker-end="url(#arr-l12)"/>
        <rect x="420" y="178" width="300" height="44" rx="6" fill="#0f172a" stroke="#3b82f6"/>
        <text x="570" y="197" text-anchor="middle" fill="#f8fafc" font-size="11.5" font-weight="600">Fibrinogen (I) → Fibrin Mesh (XIIIa)</text>
        <text x="570" y="213" text-anchor="middle" fill="#94a3b8" font-size="10.5">Cross-linked stable clot</text>
      </svg>
    `,
  },
];
