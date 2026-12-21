// MEDF1010 Health Sciences I — Comprehensive Slide-Grounded Lecture Notes (L1–L12)
// Structured with slide citations, {{cloze}} key terms, comparison tables & clinical pearls.

export const LECTURE_SECTIONS = {
  L1: [
    {
      title: '1. Water Structure, Polarity & Non-Covalent Interactions',
      cite: 'S01 p.14–22',
      bullets: [
        'Water (H₂O) is a bent **polar molecule** (bond angle ~104.5°) with partial negative charge (δ−) on oxygen and partial positive charges (δ+) on hydrogens → forms up to **4 transient {{hydrogen bonds}}** per molecule.',
        '{{Hydrogen bond}} network gives water high specific heat capacity, high heat of vaporization (sweat cooling), cohesion/surface tension, and lower solid density (ice floats).',
        'Non-covalent forces stabilizing biomolecules: {{hydrogen bonds}}, {{ionic (electrostatic) interactions}}, {{van der Waals forces}}, and the {{hydrophobic effect}}.',
        '{{Amphipathic molecules}} (e.g., phospholipids, fatty acids, bile salts) self-assemble into micelles, bilayers, or liposomes driven by entropy gain when water is released from nonpolar surfaces.'
      ]
    },
    {
      title: '2. Proton Hopping & Water Ionization',
      cite: 'S01 p.23–29',
      bullets: [
        '{{Proton hopping (Grotthuss mechanism)}}: H⁺ jumps rapidly along hydrogen-bonded chains of water molecules by swapping covalent and H-bonds — far faster than Na⁺ or K⁺ ionic diffusion.',
        'Auto-ionization of water: H₂O ⇌ H⁺ + OH⁻; ion product constant {{K_w = [H⁺][OH⁻] = 10⁻¹⁴ M²}} at 25°C (neutral pH = 7.0).',
        'pH is logarithmic: **pH = −log₁₀[H⁺]**, so a **1-unit drop in pH = 10-fold rise in [H⁺]**.'
      ]
    },
    {
      title: '3. Weak Acids, Henderson–Hasselbalch & Physiological Buffers',
      cite: 'S01 p.30–44',
      bullets: [
        '{{Henderson–Hasselbalch equation}}: **pH = pKₐ + log₁₀([A⁻] / [HA])**. Buffering capacity is maximal when **pH ≈ pKₐ** (±1 pH unit).',
        '{{Open bicarbonate buffer system}}: CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻ (effective pKₐ ≈ **6.1**). Still stabilizes blood pH at **7.35–7.45** because lungs blow off CO₂ (respiratory compensation) and kidneys regulate HCO₃⁻/H⁺ (metabolic compensation).',
        'Other physiological buffers: {{phosphate buffer}} (H₂PO₄⁻/HPO₄²⁻, pKₐ ≈ 6.8 — major intracellular & urinary buffer) and {{protein/hemoglobin buffers}} (histidine imidazole side chain, pKₐ ≈ 6.0).'
      ],
      table: {
        title: 'Major Physiological Buffer Systems',
        headers: ['Buffer System', 'Primary Compartment', 'pKₐ', 'Open / Closed'],
        rows: [
          ['Bicarbonate (HCO₃⁻/CO₂)', 'Extracellular fluid / blood', '6.1', 'Open (lungs + kidneys)'],
          ['Phosphate (HPO₄²⁻/H₂PO₄⁻)', 'Intracellular fluid & renal tubular urine', '6.8', 'Closed'],
          ['Proteins (His residues, Hb)', 'Intracellular & plasma / RBCs', '~6.0', 'Closed']
        ]
      }
    },
    {
      title: '4. Acid–Base Disturbances & Biological Macromolecules',
      cite: 'S01 p.45–55',
      bullets: [
        '{{Acidemia}} (blood pH < 7.35): CNS depression, coma; {{alkalemia}} (pH > 7.45): neuromuscular hyperexcitability, tetany.',
        'In **diabetic ketoacidosis (DKA)**, keto-acids consume HCO₃⁻ → metabolic acidosis → chemoreceptors stimulate deep rapid breathing (**Kussmaul respiration**) to expel CO₂ and shift equilibrium left.',
        'Four classes of macromolecules built by **condensation (dehydration)** and broken by **hydrolysis**: proteins (amino acids), carbohydrates (monosaccharides), lipids (fatty acids/glycerol — non-polymeric), and nucleic acids (nucleotides).'
      ]
    }
  ],

  L2: [
    {
      title: '1. Amino Acid Structure, Chirality & Classification',
      cite: 'S02 p.4–14',
      bullets: [
        'All 20 proteinogenic α-amino acids share a central α-carbon bonded to −NH₃⁺, −COO⁻, −H, and a unique **R-group** (contains C, H, O, N, and sometimes S — **no phosphorus**).',
        'All except {{glycine}} (R = H) are chiral (**L-enantiomers** in human proteins).',
        '{{Nonpolar/hydrophobic}}: Gly, Ala, Val, Leu, Ile, Met, Pro, Phe, Trp. {{Polar uncharged}}: Ser, Thr, Cys, Asn, Gln, Tyr.',
        '{{Acidic (negatively charged at pH 7.4)}}: Asp, Glu. {{Basic (positively charged at pH 7.4)}}: Lys, Arg, His (imidazole pKₐ ≈ 6.0 — acts as physiological buffer).'
      ]
    },
    {
      title: '2. Zwitterions, Titration & Isoelectric Point (pI)',
      cite: 'S02 p.15–21',
      bullets: [
        'At physiological pH, free amino acids exist predominantly as dipolar {{zwitterions}} (net charge = 0 when pH = pI).',
        '{{Isoelectric point (pI)}}: average of the two pKₐ values flanking the neutral species. At pH < pI, net charge is **positive**; at pH > pI, net charge is **negative**.',
        '{{Cysteine}} (−SH thiol) oxidizes to form covalent **{{disulfide bonds}}** (S–S, cystine) that stabilize extracellular/secreted protein 3D folds. {{Methionine}} has sulfur (thioether) but **cannot** form disulfide bonds.'
      ]
    },
    {
      title: '3. Peptide Bond & Levels of Protein Structure (1°–4°)',
      cite: 'S02 p.22–31',
      bullets: [
        '{{Peptide bond}} (amide linkage, −CO−NH−): partial double-bond character from resonance → **rigid, planar, typically *trans*** configuration.',
        '**1° (Primary)**: linear N→C amino acid sequence encoded by mRNA. Determines all higher-order folding.',
        '**2° (Secondary)**: local backbone H-bonding — {{α-helix}} (3.6 residues/turn, *i* → *i*+4 H-bonds; **disrupted by Pro** [rigid ring, no amide H], Gly [too flexible], bulky Trp/Tyr/Phe, or like charges at *i* and *i*+4) and {{β-pleated sheet}} (parallel vs antiparallel strands).',
        '**3° (Tertiary)**: overall 3D fold of a single polypeptide stabilized by the **hydrophobic core**, H-bonds, ionic salt bridges, van der Waals forces, and covalent disulfide bonds.',
        '**4° (Quaternary)**: assembly of multiple folded subunits (e.g., Hemoglobin α₂β₂, collagen triple helix).'
      ]
    },
    {
      title: '4. Fibrous vs. Globular Proteins, Misfolding & Hemoglobin',
      cite: 'S02 p.32–39',
      bullets: [
        '{{Collagen}}: fibrous structural protein; repeating **Gly–X–Y** motif (X often Pro, Y often **hydroxyproline/hydroxylysine** requiring **Vitamin C**). Failure → scurvy (fragile vessels, bleeding gums).',
        '{{Hemoglobin (HbA, α₂β₂)}}: tetrameric O₂ carrier; **Sickle Cell Anemia (HbS)** = single β-globin point mutation **{{Glu6 → Val6}}** (hydrophilic → hydrophobic) → sticky hydrophobic patch in deoxy-HbS → polymerizes into rigid fibers → sickled RBCs, hemolysis & vaso-occlusive crisis.',
        'Protein denaturation (heat, extreme pH, urea) breaks non-covalent bonds (and reducing agents like β-ME break S–S bonds) while preserving 1° sequence. {{Molecular chaperones}} (e.g., Hsp70) assist proper folding.',
        '{{Prion diseases (CJD)}}: infectious protein misfolding where normal α-helix-rich **PrPᶜ** converts to β-sheet-rich **PrPˢᶜ** aggregates resistant to proteases.'
      ]
    }
  ],

  L3: [
    {
      title: '1. Catalysis, Activation Energy & Cofactors',
      cite: 'S03 p.3–18',
      bullets: [
        'Enzymes accelerate reaction rates by **lowering {{activation energy (ΔG‡ / Eₐ)}}** and stabilizing the **transition state** — they do **NOT** change ΔG or equilibrium constant (K_eq).',
        '{{Apoenzyme}} (inactive protein only) + {{cofactor}} (metal ion or organic {{coenzyme}}, often vitamin-derived) = active **{{holoenzyme}}**.',
        'Active site models: **Lock-and-Key** (rigid complementarity) vs. **{{Induced Fit}}** (conformational change upon substrate binding optimizes transition-state stabilization).',
        'Six EC enzyme classes: Oxidoreductases, Transferases, Hydrolases, Lyases, Isomerases, Ligases.'
      ]
    },
    {
      title: '2. Michaelis–Menten & Lineweaver–Burk Kinetics',
      cite: 'S03 p.19–35',
      bullets: [
        '{{Michaelis–Menten equation}}: **v = (V_max [S]) / (K_m + [S])** (hyperbolic curve for non-allosteric enzymes).',
        '{{V_max}}: maximal velocity when all enzyme active sites are saturated with substrate (proportional to [E]_total).',
        '{{K_m}}: substrate concentration yielding **½ V_max** — inverse measure of apparent affinity (**low K_m = high affinity**).',
        '{{Lineweaver–Burk plot}} (1/v vs 1/[S]): straight line with **y-intercept = 1/V_max**, **x-intercept = −1/K_m**, and **slope = K_m/V_max**.'
      ],
      table: {
        title: 'Reversible Enzyme Inhibition Summary',
        headers: ['Inhibitor Type', 'Binding Site', 'Apparent K_m', 'V_max', 'Lineweaver–Burk Change'],
        rows: [
          ['Competitive', 'Active site (competes with S)', '↑ (higher)', 'Unchanged', 'Lines intersect on y-axis'],
          ['Non-competitive', 'Allosteric site (E or ES)', 'Unchanged', '↓ (lower)', 'Lines intersect on x-axis'],
          ['Uncompetitive', 'ES complex only', '↓ (lower)', '↓ (lower)', 'Parallel lines (same slope)']
        ]
      }
    },
    {
      title: '3. Irreversible Inhibition & Clinical Examples',
      cite: 'S03 p.36–48',
      bullets: [
        '{{Irreversible inhibitors}} covalently modify/destroy active-site residues (e.g., **aspirin** acetylating COX-1/2, **organophosphates** blocking AChE, **penicillin** inhibiting bacterial transpeptidase).',
        'Competitive inhibition in toxicology: **{{ethanol}}** treats methanol/ethylene glycol poisoning by outcompeting methanol at **alcohol dehydrogenase (ADH)** (lower K_m / higher affinity) to prevent toxic formic acid buildup.',
        '{{Statins}} (e.g., atorvastatin) competitively inhibit **HMG-CoA reductase** (rate-limiting enzyme of cholesterol synthesis).'
      ]
    },
    {
      title: '4. Enzyme Regulation: Allostery, Zymogens & Covalent Modification',
      cite: 'S03 p.49–65',
      bullets: [
        '{{Allosteric enzymes}} have multiple subunits, show **sigmoidal** kinetics (do NOT obey Michaelis–Menten), and switch between low-activity **T-state** and high-activity **R-state**.',
        '{{Zymogens (proenzymes)}}: synthesized inactive to prevent autodigestion (e.g., **trypsinogen → trypsin** via enterokinase; pepsinogen; clotting factors).',
        '{{Covalent modification}}: reversible phosphorylation/dephosphorylation by **kinases** vs. **phosphatases** switches metabolic enzymes ON/OFF rapidly (e.g., glycogen synthase vs. phosphorylase).'
      ]
    }
  ],

  L4: [
    {
      title: '1. Monosaccharides, Stereochemistry & Mutarotation',
      cite: 'S04 p.3–18',
      bullets: [
        'Formula **(CH₂O)_n**; classified by carbonyl group (**aldose** e.g., glucose, galactose vs. **ketose** e.g., fructose) and carbon count (triose, pentose, hexose).',
        '{{Enantiomers}} (**D- vs L-sugars**): non-superimposable 3D mirror images; human enzymes metabolize **D-sugars**.',
        '{{Epimers}}: differ at **one** chiral carbon (glucose vs. galactose at **C4**; glucose vs. mannose at **C2**).',
        'Ring closure forms hemiacetal/hemiketal and creates an {{anomeric carbon}} (**α** = −OH down in Haworth; **β** = −OH up). Spontaneous interconversion = **{{mutarotation}}**.'
      ]
    },
    {
      title: '2. Reducing Sugars & Disaccharides',
      cite: 'S04 p.19–28',
      bullets: [
        '{{Reducing sugars}} have a **free anomeric carbon** capable of reducing Cu²⁺ (Benedict’s/Fehling’s blue → brick-red/brown): glucose, galactose, fructose, maltose, lactose.',
        '**Fructose trap**: although a ketose, fructose undergoes **base-catalyzed {{enediol tautomerization}}** into glucose/mannose → gives a **positive** reducing sugar test!',
        'Non-reducing disaccharide: **{{sucrose}}** (Glc α1→2β Fru — both anomeric carbons locked in glycosidic bond).'
      ],
      table: {
        title: 'Key Disaccharides & Glycosidic Bonds',
        headers: ['Disaccharide', 'Monomers', 'Bond', 'Reducing?'],
        rows: [
          ['Maltose', 'Glucose + Glucose', 'α(1→4)', 'Yes'],
          ['Lactose', 'Galactose + Glucose', 'β(1→4)', 'Yes'],
          ['Sucrose', 'Glucose + Fructose', 'α(1→2)β', 'No']
        ]
      }
    },
    {
      title: '3. Polysaccharides: Storage vs. Structural',
      cite: 'S04 p.29–42',
      bullets: [
        '{{Glycogen}} (animal glucose storage): **α(1→4)** linear chains + frequent **α(1→6) branches** (every 8–12 residues). Stored in **liver** (maintains blood glucose in fasting) and **skeletal muscle** (local ATP only — lacks glucose-6-phosphatase!).',
        '{{Starch}} (plant storage): linear **amylose** (α-1,4) + branched **amylopectin** (α-1,4 + α-1,6 every 24–30 residues). Digested by salivary/pancreatic **α-amylase**.',
        '{{Cellulose}} (plant cell wall): unbranched **β(1→4)** chains stabilized by H-bonds → humans lack cellulase, so it acts as **insoluble dietary fiber**.'
      ]
    },
    {
      title: '4. Glycosaminoglycans (GAGs), Proteoglycans & Blood Groups',
      cite: 'S04 p.43–52',
      bullets: [
        '{{GAGs}} (e.g., **hyaluronic acid, chondroitin sulfate, heparan sulfate**): long negatively charged repeating disaccharides that trap water → compressible shock-absorbing gel in cartilage & ECM.',
        '{{Proteoglycans}}: core protein + covalently linked GAG chains (e.g., **aggrecan** in articular cartilage).',
        '{{Glycoproteins & Glycolipids}}: short branched oligosaccharides mediating cell recognition — e.g., **ABO blood group antigens** differ by their terminal sugar on RBC surface (O = fucose only, A = +GalNAc, B = +Gal).'
      ]
    }
  ],

  L5: [
    {
      title: '1. Bioenergetics, Free Energy & Coupled Reactions',
      cite: 'S05 p.3–12',
      bullets: [
        '{{Gibbs free energy}}: **ΔG = ΔH − TΔS**. **Exergonic (ΔG < 0)** = spontaneous; **endergonic (ΔG > 0)** = requires energy input (coupled to **ATP hydrolysis**, ΔG°′ ≈ −30.5 kJ/mol).',
        '{{Catabolism}} (oxidative breakdown → generates **ATP & NADH**); {{Anabolism}} (reductive biosynthesis → consumes **ATP & NADPH**).',
        'Three stages of catabolism: (1) Digestion to monomers, (2) Conversion to **Acetyl-CoA**, (3) **Krebs cycle + ETC/Oxidative Phosphorylation**.'
      ]
    },
    {
      title: '2. Glycolysis & Pyruvate Fate',
      cite: 'S05 p.13–20',
      bullets: [
        'Occurs in **cytosol**; converts 1 **glucose (6C) → 2 pyruvate (3C)** with net yield **2 ATP** (substrate-level phosphorylation) + **2 NADH**.',
        'Three irreversible committed steps: **Hexokinase / Glucokinase**, **{{PFK-1}}** (major rate-limiting step; inhibited by ATP/citrate, activated by AMP/fructose-2,6-bisphosphate), and **Pyruvate kinase**.',
        'Aerobic fate: **Pyruvate Dehydrogenase (PDH)** in mitochondrial matrix converts pyruvate → **Acetyl-CoA + CO₂ + NADH**.',
        'Anaerobic fate (hypoxia / RBCs lacking mitochondria): **Lactate dehydrogenase** reduces pyruvate → **lactate**, regenerating **{{NAD⁺}}** to keep glycolysis running.'
      ]
    },
    {
      title: '3. Citric Acid (Krebs) Cycle',
      cite: 'S05 p.21–26',
      bullets: [
        'Occurs in **mitochondrial matrix**; condenses **Acetyl-CoA (2C) + OAA (4C) → Citrate (6C)**.',
        'Yield **per turn (per Acetyl-CoA)**: **3 NADH, 1 FADH₂, 1 GTP (ATP), 2 CO₂** (double for 1 glucose!).',
        'Key regulated enzymes: citrate synthase, **isocitrate dehydrogenase**, and **α-ketoglutarate dehydrogenase**.'
      ]
    },
    {
      title: '4. Electron Transport Chain, Chemiosmosis & Inhibitors',
      cite: 'S05 p.27–38',
      bullets: [
        'Inner mitochondrial membrane complexes: **Complex I** (NADH → CoQ; pumps 4 H⁺), **Complex II** (FADH₂/succinate → CoQ; **pumps NO H⁺!**), **Complex III** (CoQ → Cyt c; pumps 4 H⁺), **Complex IV** (Cyt c → **O₂ → H₂O**; pumps 2 H⁺).',
        '{{Proton-motive force}} (chemical ΔpH + electrical Δψ across inner membrane) drives **{{ATP synthase (Complex V)}}** rotary catalysis.',
        'Classic **ETC inhibitors**: **Rotenone** (I), **Antimycin A** (III), **{{Cyanide / CO}}** (IV — halts O₂ consumption & ATP), **Oligomycin** (V — blocks H⁺ channel directly).',
        '{{Uncouplers}} (**DNP, brown-fat UCP1/thermogenin**): make inner membrane permeable to H⁺ → dissipates gradient as **heat** while **↑ O₂ consumption** (no ATP made).'
      ]
    }
  ],

  L6: [
    {
      title: '1. Fatty Acids, Triglycerides & Cholesterol',
      cite: 'S06 p.3–12',
      bullets: [
        'Fatty acids: hydrocarbon chain + carboxyl group. **Saturated** (no C=C, straight, packs tightly → solid); ***cis*-unsaturated** (kinked, ↑ fluidity); ***trans*-unsaturated** (straight like saturated → raises LDL, lowers HDL).',
        'Essential polyunsaturated FAs (humans cannot synthesize beyond Δ9): **ω-6 (linoleic)** and **ω-3 (α-linolenic)**.',
        '{{Triglycerides (TAGs)}} = glycerol + 3 FAs (compact anhydrous energy store). {{Cholesterol}} = 4-ring steroid core (membrane fluidity buffer; precursor for **bile acids, steroid hormones & Vitamin D**).'
      ]
    },
    {
      title: '2. Lipid Digestion & Lipoprotein Transport',
      cite: 'S06 p.13–24',
      bullets: [
        'Dietary lipids are emulsified by **bile salts**, hydrolyzed by pancreatic lipase, absorbed into enterocytes, and packaged into **{{chylomicrons}}** → lymphatics (lacteals) → thoracic duct → bloodstream.',
        'Lipoprotein **density** rises and **diameter** shrinks as **protein:lipid ratio increases**: **Chylomicron < VLDL < IDL < LDL < HDL**.',
        '{{LDL}} (cholesterol-rich, ApoB-100) delivers cholesterol to peripheral tissues via **clathrin receptor-mediated endocytosis**. {{HDL}} (protein-rich, ApoA-I) performs **reverse cholesterol transport** back to liver.'
      ],
      table: {
        title: 'Plasma Lipoprotein Classes',
        headers: ['Class', 'Primary Lipid', 'Density / Size', 'Key Role'],
        rows: [
          ['Chylomicron', 'Dietary TAG', 'Lowest / Largest', 'Intestine → tissues (exogenous)'],
          ['VLDL', 'Endogenous TAG', 'Very Low / Large', 'Liver → tissues (endogenous)'],
          ['LDL', 'Cholesteryl Esters', 'Low / Medium', 'Delivers cholesterol (atherogenic if ↑)'],
          ['HDL', 'Protein + Phospholipid', 'Highest / Smallest', 'Reverse cholesterol transport to liver']
        ]
      }
    },
    {
      title: '3. Fatty Acid Synthesis, Citrate Shuttle & β-Oxidation',
      cite: 'S06 p.25–32',
      bullets: [
        '**FA synthesis** (fed state, cytosol, uses **NADPH**): mitochondrial **Acetyl-CoA + OAA → Citrate** exits via **{{citrate shuttle}}** → **ATP-citrate lyase** regenerates Acetyl-CoA → **ACC** (rate-limiting, activated by insulin/citrate) converts to **malonyl-CoA** → Fatty Acid Synthase.',
        '**β-Oxidation** (fasting state, mitochondrial matrix): long-chain FAs enter via **{{carnitine shuttle}}** (inhibited by malonyl-CoA to prevent futile cycling). Each 4-step cycle yields **1 FADH₂, 1 NADH, 1 Acetyl-CoA** (Palmitate C16 → **8 Acetyl-CoA**).',
        'Steps per cycle: (1) Acyl-CoA dehydrogenase (→ FADH₂), (2) Enoyl-CoA hydratase (+H₂O), (3) 3-OH-acyl-CoA dehydrogenase (→ NADH), (4) **Thiolase** (cleaves Acetyl-CoA).'
      ]
    },
    {
      title: '4. Ketogenesis, Familial Hypercholesterolemia & Statins',
      cite: 'S06 p.33–36',
      bullets: [
        'In prolonged fasting or **T1DM**, gluconeogenesis depletes hepatic **OAA** → excess Acetyl-CoA from β-oxidation is diverted into **{{ketone bodies}}** (acetoacetate, β-hydroxybutyrate, acetone) → fuels brain/heart, but excess causes **DKA**.',
        '{{Familial Hypercholesterolemia (FH)}}: defective **LDL receptor** → markedly elevated plasma LDL → yellow cholesterol **xanthomas** (Achilles tendon, knees) & premature coronary artery disease.',
        '{{Statins}} competitively inhibit **HMG-CoA reductase** → ↓ intracellular cholesterol → ↑ SREBP-mediated **LDL receptor** expression → clears plasma LDL.'
      ]
    }
  ],

  L7: [
    {
      title: '1. Fluid Mosaic Model, Asymmetry & Fluidity',
      cite: 'S07 p.3–18',
      bullets: [
        'Plasma membrane = **amphipathic phospholipid bilayer** with laterally mobile proteins and **leaflet asymmetry** (glycolipids strictly extracellular; **phosphatidylserine** strictly inner leaflet — flips outward during **apoptosis** as an "eat-me" signal!).',
        'Fluidity factors: **shorter acyl chains** & ***cis*-double bonds** increase fluidity; long saturated chains decrease fluidity.',
        '{{Cholesterol}} = **bidirectional fluidity buffer**: prevents tight crystalline packing at **low** temperature (keeps fluid) and restrains excessive acyl-chain motion at **high** temperature (reduces fluidity).'
      ]
    },
    {
      title: '2. Membrane Proteins & Transport Overview',
      cite: 'S07 p.19–34',
      bullets: [
        '{{Integral (transmembrane) proteins}}: span hydrophobic core (α-helices/β-barrels); require detergents to extract. {{Peripheral proteins}}: loosely bound to surface via electrostatic/H-bonds.',
        '**Passive diffusion** (no ATP, down gradient): small nonpolar gases (O₂, CO₂), lipophilic molecules.',
        '**Facilitated diffusion** (no ATP, down gradient): channels & carriers (e.g., **GLUT** glucose transporters).',
        '**Active transport** (requires ATP, against gradient): **Primary** (direct ATP hydrolysis, e.g., **Na⁺/K⁺-ATPase** — 3 Na⁺ out, 2 K⁺ in) vs. **Secondary** (driven by Na⁺ gradient, e.g., **SGLT1** Na⁺/glucose symporter).'
      ]
    },
    {
      title: '3. Organelle Specialization & Endomembrane System',
      cite: 'S07 p.35–55',
      bullets: [
        '{{Nucleus}}: double-membrane envelope with **nuclear pores** (selective Ran-GTP transport of proteins/RNA); nucleolus synthesizes rRNA.',
        '{{Rough ER}} (ribosomes attached, continuous with outer nuclear membrane): synthesizes **secreted, membrane, and lysosomal proteins** (cytosolic proteins made on **free ribosomes**!).',
        '{{Smooth ER}}: synthesizes lipids, phospholipids, steroid hormones; detoxifies drugs (CYP450); stores intracellular **Ca²⁺**.',
        '{{Golgi apparatus}}: *cis* (receives from ER) → *medial* → *trans* (sorts/glycosylates/packages for secretion or lysosomes).',
        '{{Lysosomes}}: acidic (pH ~4.5–5 via V-ATPase) hydrolytic degradation. {{Peroxisomes}}: β-oxidation of **very-long-chain fatty acids (VLCFAs)** & catalase breakdown of H₂O₂.'
      ]
    }
  ],

  L8: [
    {
      title: '1. Epithelial Transport Routes & Intercellular Junctions',
      cite: 'S08 p.2–16',
      bullets: [
        'Transport routes: {{transcellular}} (across apical & basolateral membranes), {{paracellular}} (between cells), and {{transcytosis}} (vesicular shuttle across cell).',
        '{{Tight junctions (zonula occludens)}}: claudins & occludins seal paracellular gaps (**barrier**) AND prevent lipid/protein mixing between apical & basolateral domains (**fence** for cell polarity).',
        '{{Adherens junctions}} (cadherins + actin) & {{Desmosomes}} (cadherins + intermediate filaments) resist mechanical shear. {{Gap junctions}} (connexons) pass ions/small signals directly (e.g., cardiac synchrony).'
      ]
    },
    {
      title: '2. Vesicular Traffic, Exocytosis & Lysosomal Sorting',
      cite: 'S08 p.17–34',
      bullets: [
        'Endocytosis: {{phagocytosis}} (large particles/bacteria), {{pinocytosis}} (fluid-phase), and {{clathrin-mediated receptor endocytosis}} (selective, e.g., **LDL uptake**).',
        'Exocytosis: **constitutive** (continuous secretion of ECM/plasma membrane) vs. **regulated** (stored in secretory granules, released upon signal e.g., **insulin** after ↑glucose/Ca²⁺).',
        'Protein sorting: **{{Mannose-6-phosphate (M6P)}}** tag added in *cis*-Golgi directs soluble hydrolases to **lysosomes**.',
        '**I-Cell Disease**: defective **GlcNAc phosphotransferase** → no M6P tag → lysosomal enzymes are **secreted extracellularly** instead of reaching lysosomes → swollen inclusion bodies.'
      ]
    },
    {
      title: '3. Cytoskeleton Architecture & Motor Proteins',
      cite: 'S08 p.35–54',
      bullets: [
        'Compare NTP requirements carefully — frequent exam trap: **Actin = {{ATP}}**, **Microtubules = {{GTP}}**, **Intermediate filaments = NO nucleotide**!'
      ],
      table: {
        title: 'Cytoskeleton Filaments Compared',
        headers: ['Filament', 'Subunit / Diameter', 'NTP Needed', 'Motors & Key Roles'],
        rows: [
          ['Microfilaments', 'G-actin → F-actin (~7 nm)', 'ATP', 'Myosin · contraction, migration, microvilli, cytokinesis'],
          ['Intermediate Filaments', 'Keratin, vimentin, lamins (~10 nm)', 'None', 'No motor · tensile strength, desmosomes, nuclear lamina'],
          ['Microtubules', 'α/β-tubulin dimers (~25 nm)', 'GTP', 'Kinesin (+ end), Dynein (− end) · mitotic spindle, cilia (9+2)']
        ]
      }
    },
    {
      title: '4. Dynamic Instability & Anticancer Microtubule Drugs',
      cite: 'S08 p.55–60',
      bullets: [
        'Microtubules grow from the **MTOC (centrosome)** with minus (−) ends anchored and plus (+) ends radiating outward undergoing **dynamic instability**.',
        'Motor directions: **{{Kinesin}}** walks toward **plus (+) / cell periphery** (anterograde); **{{Dynein}}** walks toward **minus (−) / nucleus** (retrograde) & drives ciliary beating.',
        'Anticancer mitotic inhibitors: **{{Taxol (paclitaxel)}}** stabilizes microtubules (**blocks depolymerization**); **{{Vincristine / Vinblastine}}** bind tubulin (**block polymerization**) → G2/M arrest & apoptosis.'
      ]
    }
  ],

  L9: [
    {
      title: '1. Semi-Conservative DNA Replication & Core Enzymes',
      cite: 'S09 p.3–18',
      bullets: [
        'DNA replicates **semi-conservatively** in the **5′ → 3′ direction** (reads template 3′ → 5′).',
        '**Leading strand**: continuous synthesis toward fork; **Lagging strand**: discontinuous **{{Okazaki fragments}}** joined by **DNA ligase**.',
        'Key enzymes: **Helicase** (unwinds duplex), **Topoisomerase** (relieves supercoiling), **Primase** (lays RNA primer), **DNA Polymerase** (5′→3′ synthesis + **{{3′→5′ exonuclease proofreading}}** to excise mismatches), **Telomerase** (extends ends of linear chromosomes).'
      ]
    },
    {
      title: '2. Cell Cycle Phases & Checkpoints',
      cite: 'S09 p.19–30',
      bullets: [
        'Sequence: **G₁** (growth, organelle duplication) → **S** (**DNA replication**) → **G₂** (prep for mitosis) → **M** (mitosis + cytokinesis), or exit to quiescent **G₀** (e.g., mature neurons).',
        'Three key checkpoints: **G₁/S (Restriction point)** — checks DNA integrity/growth factors; **G₂/M** — confirms complete DNA replication; **Spindle assembly checkpoint (M)** — confirms kinetochore attachment.'
      ]
    },
    {
      title: '3. Cyclin–CDK Control & Tumor Suppressors',
      cite: 'S09 p.31–38',
      bullets: [
        '{{CDKs (Cyclin-Dependent Kinases)}}: Ser/Thr kinase **enzymes** present at **relatively CONSTANT levels** across the cycle — inactive without a cyclin partner.',
        '{{Cyclins}}: regulatory proteins that **OSCILLATE** via timed synthesis and **ubiquitin–proteasome degradation** (G₁/S cyclins drive G₁→S; mitotic Cyclin B activates CDK1 for G₂→M).',
        '**{{Rb / E2F pathway}}**: active (hypophosphorylated) Rb binds E2F to block S-phase entry; Cyclin–CDK phosphorylates Rb → releases **E2F** → transcribes S-phase genes.',
        '**{{p53}}** ("guardian of the genome"): activated by DNA damage → induces **p21** (CDK inhibitor) for G₁ arrest, or triggers **apoptosis** if irreparable.'
      ]
    },
    {
      title: '4. Apoptosis vs. Necrosis',
      cite: 'S09 p.39–46',
      bullets: [
        '{{Apoptosis}} (programmed cell death): active ATP-dependent process with cell shrinkage, chromatin condensation, PS flip, **apoptotic bodies** cleanly phagocytosed → **NO inflammation**.',
        'Two apoptotic pathways: **Intrinsic (mitochondrial)** — cellular stress → **cytochrome c** release → apoptosome → **Caspase-9 → 3**; **Extrinsic (death receptor)** — FasL/TNF → **Caspase-8 → 3**.',
        '{{Necrosis}}: accidental/acute injury → cell swelling, organelle rupture, membrane lysis → leaks intracellular contents → **strong inflammation**.'
      ]
    }
  ],

  L10: [
    {
      title: '1. Seven Modes of Cell Signaling & Drug Terms',
      cite: 'S11 p.3–15',
      bullets: [
        '{{Intracrine}}: acts **inside the same cell** without secretion (e.g., testosterone). {{Autocrine}}: **secreted** to act on the same cell’s surface receptor (e.g., tumor growth factors).',
        '{{Juxtacrine}}: direct contact via **gap junctions** (cardiac myocytes) or membrane ligands (T-cell CD40). {{Paracrine}}: local diffusion (e.g., VEGF, histamine). {{Synaptic}}: neurotransmitter across cleft. {{Endocrine}}: hormone via bloodstream (e.g., insulin).',
        '{{Agonist}} binds & activates receptor (ON); {{Antagonist}} binds & blocks endogenous ligand (OFF).'
      ]
    },
    {
      title: '2. G-Protein Coupled Receptors (GPCRs)',
      cite: 'S11 p.16–29',
      bullets: [
        'Largest receptor family: **7-transmembrane (7-TM) α-helices** coupled to heterotrimeric **Gαβγ** protein.',
        'Ligand binding → GDP exchanged for **GTP on Gα** → dissociates from Gβγ → modulates effector enzyme (rapid **seconds** response).',
        '**β-Adrenergic pathway**: Epinephrine/Noradrenaline → β-AR → **{{G_s → Adenylyl Cyclase → ↑cAMP → PKA}}** (heart ↑HR/contractility; airways β₂ bronchodilation via albuterol).',
        '**G_i**: inhibits adenylyl cyclase (↓cAMP). **G_q**: activates **PLC → IP₃** (releases ER Ca²⁺) + **DAG** (activates PKC).'
      ]
    },
    {
      title: '3. Receptor Tyrosine Kinases (RTKs) — Insulin & Growth Factors',
      cite: 'S11 p.30–39',
      bullets: [
        'Single-TM receptors with intrinsic intracellular **tyrosine kinase** domain. Ligand binding triggers **dimerization & cross-autophosphorylation**.',
        '**Insulin RTK pathway**: Insulin → IR → **IRS-1** → (a) **{{PI3K → Akt → GLUT4 translocation}}** (glucose uptake) & glycogen synthesis; (b) **{{Ras → Raf → MEK → ERK (MAPK)}}** (gene expression, cell growth).'
      ],
      table: {
        title: 'GPCR (β-Adrenergic) vs. RTK (Insulin)',
        headers: ['Feature', 'GPCR (β-Adrenergic)', 'RTK (Insulin)'],
        rows: [
          ['Transmembrane Domains', '7-TM helices', '1-TM (dimerizes)'],
          ['Signal Mechanism', 'G-protein → 2nd messenger (cAMP)', 'Autophosphorylation → docking/kinase cascade'],
          ['Typical Speed', 'Rapid (seconds)', 'Slower (minutes–hours; metabolic & gene)'],
          ['Clinical Drug Example', 'Albuterol (β₂ agonist) / β-blockers', 'Insulin / tyrosine kinase inhibitors (TKIs)']
        ]
      }
    },
    {
      title: '4. Nuclear Receptors & Signal Termination',
      cite: 'S11 p.40–47',
      bullets: [
        'Lipophilic hormones (steroids, thyroid, **retinoic acid, calcitriol**) diffuse across plasma membrane → bind **intracellular/nuclear receptors** → directly regulate **gene transcription** (slow, sustained).',
        'Signal termination mechanisms: **intrinsic Gα GTPase** (GTP → GDP), **phosphodiesterases (PDEs)** breaking down cAMP, **protein phosphatases** removing phosphates, and **receptor internalization/desensitization** (β-arrestin).'
      ]
    }
  ],

  L11: [
    {
      title: '1. Fat-Soluble vs. Water-Soluble Vitamins',
      cite: 'S10 p.3–9',
      bullets: [
        '{{Fat-soluble (A, D, E, K)}}: absorbed with dietary fats via **chylomicrons**, stored in liver/adipose → **toxicity risk** in excess (especially A & D); deficiency in fat malabsorption.',
        '{{Water-soluble (B-complex, C)}}: excreted in urine (low toxicity risk, need regular intake). B-groups act as **coenzymes**: energy-releasing (B1, B2, B3, B5, B7), hematopoietic (B9 folate, B12 cobalamin), amino acid metabolism (B6).'
      ]
    },
    {
      title: '2. Vitamin A & Vitamin D (High-Yield Pathways)',
      cite: 'S10 p.10–21',
      bullets: [
        '**{{Vitamin A}}**: **11-*cis* retinal + opsin = rhodopsin** (night vision); **retinoic acid** controls epithelial cell differentiation & gene expression. Stored in liver; travels bound to **RBP + transthyretin** (prevents glomerular filtration loss!). Deficiency → **night blindness (nyctalopia)**; Excess → hair loss, hepatomegaly, **teratogenicity**.',
        '**{{Vitamin D}}**: skin 7-dehydrocholesterol + UVB → D₃ (or diet D₂/D₃) → **LIVER 25-hydroxylase** → 25(OH)D₃ (main storage/lab form) → **KIDNEY 1α-hydroxylase** (activated by PTH) → active **{{1,25-(OH)₂D₃ (Calcitriol)}}** → induces intestinal **Calbindin** (↑Ca²⁺ absorption) & bone mineralization.',
        'Deficiency / **Chronic Kidney Disease (CKD)** → **rickets** (children) / **osteomalacia** (adults); Excess → hypercalcemia & kidney stones.'
      ]
    },
    {
      title: '3. Vitamins E, K, C & B12',
      cite: 'S10 p.22–28',
      bullets: [
        '**Vitamin E**: lipid-phase **antioxidant** protecting membrane PUFAs from free-radical peroxidation.',
        '**Vitamin K**: cofactor for **γ-carboxylation** of clotting factors **{{II, VII, IX, X}}** (+ proteins C & S). Antagonized by **warfarin**.',
        '**Vitamin C**: cofactor for **prolyl/lysyl hydroxylase** stabilizing collagen triple helix (deficiency → **scurvy**); enhances non-heme iron absorption.',
        '**Vitamin B12**: requires **{{Intrinsic Factor (IF)}}** from gastric parietal cells for ileal absorption; deficiency → **megaloblastic (pernicious) anemia** + neuropathy.'
      ]
    },
    {
      title: '4. Essential Minerals & Iron Homeostasis',
      cite: 'S10 p.29–38',
      bullets: [
        'Iron absorption in duodenum: Fe³⁺ reduced to **Fe²⁺** → enters enterocyte via **DMT1** → stored as **ferritin** OR exported via **{{ferroportin}}** → carried in blood by **transferrin**.',
        '**{{Hepcidin}}** (secreted by liver when iron stores/inflammation are high): binds and **degrades ferroportin** → blocks intestinal iron export. Loss-of-function → **hereditary hemochromatosis** (iron overload).',
        'Other key minerals: **Ca²⁺** (bone, coagulation, signaling), **I⁻** (thyroid T₃/T₄), **Zn²⁺** (enzyme cofactor, wound healing), **Cu²⁺** (cytochrome c oxidase, lysyl oxidase).'
      ]
    }
  ],

  L12: [
    {
      title: '1. Blood Composition, Hematopoiesis & ABO/Rh Typing',
      cite: 'S12 p.4–17',
      bullets: [
        'Centrifuged blood: **Plasma (~55%)**, **Buffy coat (<1%: WBCs + platelets)**, **Erythrocytes/RBCs (~45% = hematocrit)**.',
        'Plasma (~92% water, ~7% proteins): **Albumin** (oncotic pressure & carrier), **Globulins** (antibodies/transport), **Fibrinogen** (clotting).',
        '**Hematopoiesis** occurs mainly in **red bone marrow**; **EPO** (from kidney) drives erythropoiesis. Mature RBCs are anucleate **biconcave discs** (~120-day lifespan).',
        '**ABO & Rh(D)**: **O** = universal RBC donor (no A/B Ag); **AB** = universal RBC recipient (no anti-A/B Ab). **Rh−** individuals lack natural anti-D until sensitized → **cross-match** before transfusion.'
      ]
    },
    {
      title: '2. Three-Step Hemostasis & Fibrinolysis',
      cite: 'S12 p.18–30',
      bullets: [
        '1. **Vascular spasm**: immediate smooth muscle constriction (endothelin + neural reflex).',
        '2. **Platelet plug formation**: **platelets** (cell fragments from megakaryocytes) **adhere** to exposed collagen via **{{vWF}}** → **activate** (release ADP, serotonin, **TXA₂**) → **aggregate** into temporary plug.',
        '3. **Coagulation (secondary hemostasis)**: intrinsic + extrinsic pathways converge at **Factor X → Thrombin (IIa) → Fibrinogen → cross-linked {{fibrin mesh}}**.',
        '**Fibrinolysis**: **{{plasmin}}** (from plasminogen via tPA) dissolves healed clots. Clinical: **DVT** (immobility, injury, pregnancy) diagnosed via **D-dimer + venous ultrasound**; treated with anticoagulants (**warfarin, rivaroxaban**).'
      ]
    },
    {
      title: '3. Innate Immunity & Phagocytosis',
      cite: 'S12 p.31–40',
      bullets: [
        'Rapid, non-specific, **NO immunological memory**: physical/chemical barriers, complement, **neutrophils** (first responders), **macrophages** (APC + phagocytosis), **eosinophils** (parasites/allergy), **basophils/mast cells** (histamine), **NK cells** (induce **apoptosis** in virus-infected & tumor cells).',
        '5 steps of phagocytosis: chemotaxis → adherence → ingestion (phagosome) → digestion (phagolysosome + ROS) → exocytosis of debris.'
      ]
    },
    {
      title: '4. Adaptive Immunity: T Cells, B Cells & Antibodies',
      cite: 'S12 p.41–52',
      bullets: [
        'Slower initial onset, antigen-specific, generates **immunological memory**.',
        '**Humoral (B cells → plasma cells)**: secrete antibodies (**{{IgG}}** most abundant, crosses placenta; **IgA** mucosal/breast milk; **IgM** first response pentamer; **IgE** allergy/parasites; **IgD** BCR).',
        '**Cell-mediated (T cells)**: **CD4⁺ Helper T cells** (recognize **MHC II** on APCs; coordinate immune response) and **CD8⁺ Cytotoxic T cells** (recognize **MHC I** on all nucleated cells; kill infected/tumor cells).'
      ]
    }
  ]
};
