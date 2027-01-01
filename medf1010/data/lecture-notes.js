// MEDF1010 Health Sciences I — Comprehensive Slide-Grounded Lecture Notes (L1–L12)
// Structured with slide citations, {{cloze}} key terms, comparison tables & clinical pearls.

export const LECTURE_SECTIONS = {
  "L1": [
    {
      "title": "1. Atoms, Compounds & Bonds",
      "cite": "S01 p.15–20",
      "bullets": [
        "Six key elements of biomolecules: {{C, H, O, N, P, S}} (S01 p.15).",
        "{{Element}} = one type of atom; {{compound}} = two or more different atoms or ions chemically bonded (S01 p.17–18)."
      ],
      "table": {
        "title": "Three bonds to tell apart",
        "headers": [
          "Bond",
          "What happens",
          "Example"
        ],
        "rows": [
          [
            "Covalent",
            "Atoms share outer-shell electrons",
            "Cholesterol (27 carbons; precursor of bile acids and steroid hormones)"
          ],
          [
            "Ionic",
            "Electrons are lost or gained; opposite charges attract",
            "NaCl"
          ],
          [
            "Hydrogen",
            "H attached to an electronegative atom is attracted to a lone pair on another",
            "Water, proteins, DNA"
          ]
        ]
      }
    },
    {
      "title": "2. Water Structure, Polarity & Non-Covalent Interactions",
      "cite": "S01 p.20–21",
      "bullets": [
        "Water (H₂O) is a bent **polar molecule** (bond angle ~104.5°) with partial negative charge (δ−) on oxygen and partial positive charges (δ+) on hydrogens → forms up to **4 transient {{hydrogen bonds}}** per molecule.",
        "{{Hydrogen bond}} network gives water high specific heat capacity, high heat of vaporization (sweat cooling), cohesion/surface tension, and lower solid density (ice floats).",
        "Non-covalent forces stabilizing biomolecules: {{hydrogen bonds}}, {{ionic (electrostatic) interactions}}, {{van der Waals forces}}, and the {{hydrophobic effect}}.",
        "{{Amphipathic molecules}} (e.g., phospholipids, fatty acids, bile salts) self-assemble into micelles, bilayers, or liposomes driven by entropy gain when water is released from nonpolar surfaces."
      ]
    },
    {
      "title": "3. Proton Hopping & Water Ionization",
      "cite": "S01 p.22–23",
      "bullets": [
        "{{Proton hopping (Grotthuss mechanism)}}: H⁺ jumps rapidly along hydrogen-bonded chains of water molecules by swapping covalent and H-bonds — far faster than Na⁺ or K⁺ ionic diffusion.",
        "Auto-ionization of water: H₂O ⇌ H⁺ + OH⁻; ion product constant {{K_w = [H⁺][OH⁻] = 10⁻¹⁴ M²}} at 25°C (neutral pH = 7.0).",
        "pH is logarithmic: **pH = −log₁₀[H⁺]**, so a **1-unit drop in pH = 10-fold rise in [H⁺]**."
      ]
    },
    {
      "title": "4. Weak Acids, Henderson–Hasselbalch & Physiological Buffers",
      "cite": "S01 p.24–25",
      "bullets": [
        "{{Henderson–Hasselbalch equation}}: **pH = pKₐ + log₁₀([A⁻] / [HA])**. Buffering capacity is maximal when **pH ≈ pKₐ** (±1 pH unit).",
        "{{Open bicarbonate buffer system}}: CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻ (effective pKₐ ≈ **6.1**). Still stabilizes blood pH at **7.35–7.45** because lungs blow off CO₂ (respiratory compensation) and kidneys regulate HCO₃⁻/H⁺ (metabolic compensation).",
        "Other physiological buffers: {{phosphate buffer}} (H₂PO₄⁻/HPO₄²⁻, pKₐ ≈ 6.8 — major intracellular & urinary buffer) and {{protein/hemoglobin buffers}} (histidine imidazole side chain, pKₐ ≈ 6.0).",
        "A {{buffer}} resists pH change when acid or base is added. Kidneys either {{reabsorb or excrete}} filtered bicarbonate (S01 p.24).",
        "Normal blood keeps acid to bicarbonate at about {{1 : 20}}. Retained CO₂ (e.g. severe {{asthma}}) pushes the equation toward H⁺ and the ratio falls → acidosis (S01 p.25).",
        "{{Vomiting}} loses H⁺ and Cl⁻. With less Cl⁻, blood keeps another negative ion, {{HCO₃⁻}} → {{hypochloremic metabolic alkalosis}} (extra note on hypochloremic alkalosis)."
      ],
      "table": {
        "title": "Major Physiological Buffer Systems",
        "headers": [
          "Buffer System",
          "Primary Compartment",
          "pKₐ",
          "Open / Closed"
        ],
        "rows": [
          [
            "Bicarbonate (HCO₃⁻/CO₂)",
            "Extracellular fluid / blood",
            "6.1",
            "Open (lungs + kidneys)"
          ],
          [
            "Phosphate (HPO₄²⁻/H₂PO₄⁻)",
            "Intracellular fluid & renal tubular urine",
            "6.8",
            "Closed"
          ],
          [
            "Proteins (His residues, Hb)",
            "Intracellular & plasma / RBCs",
            "~6.0",
            "Closed"
          ]
        ]
      }
    },
    {
      "title": "5. Acid–Base Disturbances & Biological Macromolecules",
      "cite": "S01 p.15, p.24–25",
      "bullets": [
        "{{Acidemia}} (blood pH < 7.35): CNS depression, coma; {{alkalemia}} (pH > 7.45): neuromuscular hyperexcitability, tetany.",
        "In **diabetic ketoacidosis (DKA)**, keto-acids consume HCO₃⁻ → metabolic acidosis → chemoreceptors stimulate deep rapid breathing (**Kussmaul respiration**) to expel CO₂ and shift equilibrium left.",
        "Four classes of macromolecules built by **condensation (dehydration)** and broken by **hydrolysis**: proteins (amino acids), carbohydrates (monosaccharides), lipids (fatty acids/glycerol — non-polymeric), and nucleic acids (nucleotides)."
      ]
    },
    {
      "title": "6. Carbohydrates Overview",
      "cite": "S01 p.27–30",
      "bullets": [
        "General formula {{Cₙ(H₂O)ₙ}}, C:H:O = {{1:2:1}} for simple sugars (S01 p.27).",
        "{{Cellulose}} = straight, tough fibers for plant support. {{Glycogen}} = branched glucose store in liver and muscle (S01 p.29).",
        "Dietary sugars are digested to monosaccharides, then oxidized for energy, finishing in {{mitochondria}} (S01 p.30)."
      ],
      "table": {
        "title": "Disaccharides and their enzymes",
        "headers": [
          "Sugar",
          "Enzyme",
          "Products"
        ],
        "rows": [
          [
            "Sucrose",
            "Sucrase",
            "Glucose + fructose"
          ],
          [
            "Lactose",
            "Lactase",
            "Glucose + galactose"
          ],
          [
            "Maltose",
            "Maltase",
            "Glucose + glucose"
          ]
        ]
      }
    },
    {
      "title": "7. Proteins Overview & Misfolding",
      "cite": "S01 p.32–37",
      "bullets": [
        "{{20 amino acids}} share an amino group and a carboxyl group and differ in the {{R group}}; condensation joins them by {{peptide bonds}} (S01 p.32).",
        "Structure: {{1°}} sequence → {{2°}} α-helix or β-sheet → {{3°}} 3D fold → {{4°}} two or more chains (S01 p.34–35).",
        "Gene or environmental fault → misfolded protein → {{aggregation}} → wrong location and inflammation. Examples: {{Alzheimer’s, Huntington’s and Parkinson’s}} diseases (S01 p.36)."
      ]
    },
    {
      "title": "8. Lipids & Fatty Acids Overview",
      "cite": "S01 p.39–45",
      "bullets": [
        "Lipids are diverse and {{insoluble in water}}; they store energy and build membranes (S01 p.39).",
        "Energy comparison: glucose 36–38 ATP vs {{palmitic acid (C16) 129 ATP}} per mole (S01 p.40).",
        "Chain length: short {{C2–C4}}, medium {{C6–C10}}, long {{C12 or more}} (S01 p.41).",
        "Notation {{18:1}} = 18 carbons, one C=C. Each {{cis double bond}} bends the chain → looser packing → lower melting point (S01 p.41–42).",
        "{{Acetyl-CoA (2C)}} is the crossroads: from carbohydrates, fatty acids and amino acids; to the TCA cycle, fatty acid synthesis (via {{malonyl-CoA}}) or cholesterol (via {{HMG-CoA}}) (S01 p.44)."
      ],
      "table": {
        "title": "More double bonds, lower melting point",
        "headers": [
          "Fatty acid",
          "Notation",
          "Melting point",
          "Type"
        ],
        "rows": [
          [
            "Stearic",
            "18:0",
            "69.3 °C",
            "Saturated"
          ],
          [
            "Oleic (omega-9)",
            "18:1",
            "13.4 °C",
            "Monounsaturated"
          ],
          [
            "Linoleic",
            "18:2",
            "−5.0 °C",
            "Polyunsaturated"
          ]
        ]
      }
    },
    {
      "title": "9. Nucleic Acids Overview",
      "cite": "S01 p.47–54",
      "bullets": [
        "{{Nucleoside}} = sugar + base. {{Nucleotide}} = sugar + base + {{phosphate}} (S01 p.48–49).",
        "{{Purines}} (two rings): A, G. {{Pyrimidines}} (one ring): C, U, T (S01 p.48).",
        "{{Phosphodiester bonds}} join nucleotides along a strand; {{hydrogen bonds}} join strands. A–T has 2 and {{G–C has 3}}, so G–C-rich DNA is more stable (S01 p.51).",
        "RNA roles “M-T-R”: {{mRNA}} carries the message, {{tRNA}} brings amino acids, {{rRNA}} forms ribosomes (S01 p.53–54)."
      ],
      "table": {
        "title": "DNA vs RNA",
        "headers": [
          "Feature",
          "DNA",
          "RNA"
        ],
        "rows": [
          [
            "Sugar",
            "Deoxyribose",
            "Ribose"
          ],
          [
            "Bases",
            "A, T, G, C",
            "A, U, G, C"
          ],
          [
            "Strands",
            "Two, antiparallel helix",
            "Usually one"
          ],
          [
            "Location",
            "Nucleus (over 20,000 genes); mitochondria (37 genes)",
            "Nucleus, cytoplasm, mitochondria, ribosomes"
          ]
        ]
      }
    }
  ],
  "L2": [
    {
      "title": "1. What Proteins Do",
      "cite": "S02 p.4–5",
      "bullets": [
        "Proteins act as {{enzymes}}, membrane transporters, motors, {{receptors}} and hormones (S02 p.4).",
        "{{Insulin}}: 51 amino acids, two chains joined by {{disulfide bonds}}, made by pancreatic β-cells to control blood glucose after meals (S02 p.5)."
      ]
    },
    {
      "title": "2. Amino Acid Structure, Chirality & Classification",
      "cite": "S02 p.6–13",
      "bullets": [
        "All 20 proteinogenic α-amino acids share a central α-carbon bonded to −NH₃⁺, −COO⁻, −H, and a unique **R-group** (contains C, H, O, N, and sometimes S — **no phosphorus**).",
        "All except {{glycine}} (R = H) are chiral (**L-enantiomers** in human proteins).",
        "{{Nonpolar/hydrophobic}}: Gly, Ala, Val, Leu, Ile, Met, Pro, Phe, Trp. {{Polar uncharged}}: Ser, Thr, Cys, Asn, Gln, Tyr.",
        "{{Acidic (negatively charged at pH 7.4)}}: Asp, Glu. {{Basic (positively charged at pH 7.4)}}: Lys, Arg, His (imidazole pKₐ ≈ 6.0 — acts as physiological buffer).",
        "{{L}} = laevus, left; {{D}} = dexter, right. They are mirror images; the body uses the L-form (S02 p.7).",
        "Location follows chemistry: {{nonpolar}} side chains face membrane interiors or protein cores; {{polar and charged}} ones face water (S02 p.10–12)."
      ]
    },
    {
      "title": "3. Zwitterions, Titration & Isoelectric Point (pI)",
      "cite": "S02 p.15–17",
      "bullets": [
        "At physiological pH, free amino acids exist predominantly as dipolar {{zwitterions}} (net charge = 0 when pH = pI).",
        "{{Isoelectric point (pI)}}: average of the two pKₐ values flanking the neutral species. At pH < pI, net charge is **positive**; at pH > pI, net charge is **negative**.",
        "{{Cysteine}} (−SH thiol) oxidizes to form covalent **{{disulfide bonds}}** (S–S, cystine) that stabilize extracellular/secreted protein 3D folds. {{Methionine}} has sulfur (thioether) but **cannot** form disulfide bonds.",
        "More H⁺ around (low pH) → amino acid becomes {{positive}}; more OH⁻ (high pH) → {{negative}} (S02 p.15).",
        "Therapeutic antibodies often have {{pI 8–9}}, above blood pH 7.4, so they carry a {{positive charge}} and are attracted to the {{negative}} outer cell surface (S02 p.17)."
      ]
    },
    {
      "title": "4. Measuring Protein with UV Light",
      "cite": "S02 p.18",
      "bullets": [
        "{{Tyrosine and tryptophan}} absorb strongly at {{280 nm}} because of aromatic rings; {{phenylalanine}} absorbs near 260 nm.",
        "Protein concentration is found by comparing a sample’s absorbance with {{known standards}}."
      ]
    },
    {
      "title": "5. Peptide Bond & Levels of Protein Structure (1°–4°)",
      "cite": "S02 p.20–33",
      "bullets": [
        "{{Peptide bond}} (amide linkage, −CO−NH−): partial double-bond character from resonance → **rigid, planar, typically *trans*** configuration.",
        "**1° (Primary)**: linear N→C amino acid sequence encoded by mRNA. Determines all higher-order folding.",
        "**2° (Secondary)**: local backbone H-bonding — {{α-helix}} (3.6 residues/turn, *i* → *i*+4 H-bonds; **disrupted by Pro** [rigid ring, no amide H], Gly [too flexible], bulky Trp/Tyr/Phe, or like charges at *i* and *i*+4) and {{β-pleated sheet}} (parallel vs antiparallel strands).",
        "**3° (Tertiary)**: overall 3D fold of a single polypeptide stabilized by the **hydrophobic core**, H-bonds, ionic salt bridges, van der Waals forces, and covalent disulfide bonds.",
        "**4° (Quaternary)**: assembly of multiple folded subunits (e.g., Hemoglobin α₂β₂, collagen triple helix).",
        "Sequence is set by the {{gene}}, not random assembly; numbering runs {{N-terminus → C-terminus}} (S02 p.21–22).",
        "{{MALEK}} (Met, Ala, Leu, Glu, Lys) favours α-helices. {{P and G}} are helix breakers, often found in {{β-turns}} (S02 p.28).",
        "In β-strands, R groups alternate {{above and below}} the backbone. {{Antiparallel}} strands run in opposite directions (S02 p.26).",
        "{{Homomeric}} = identical subunits; {{heteromeric}} = different subunits. Hemoglobin α₂β₂ is heteromeric (S02 p.33)."
      ]
    },
    {
      "title": "6. Why the Tertiary Fold Matters",
      "cite": "S02 p.30–32",
      "bullets": [
        "{{Fibrous}} = long, repetitive structure; {{globular}} = compact fold (S02 p.30).",
        "Folding hides {{nonpolar}} side chains inside and leaves {{polar}} ones outside, so the protein suits watery blood and cytosol (S02 p.32).",
        "The fold also creates the {{active site}} where an enzyme binds its substrate (S02 p.32)."
      ]
    },
    {
      "title": "7. Fibrous vs. Globular Proteins, Misfolding & Hemoglobin",
      "cite": "S02 p.30–38",
      "bullets": [
        "{{Collagen}}: fibrous structural protein; repeating **Gly–X–Y** motif (X often Pro, Y often **hydroxyproline/hydroxylysine** requiring **Vitamin C**). Failure → scurvy (fragile vessels, bleeding gums).",
        "{{Hemoglobin (HbA, α₂β₂)}}: tetrameric O₂ carrier; **Sickle Cell Anemia (HbS)** = single β-globin point mutation **{{Glu6 → Val6}}** (hydrophilic → hydrophobic) → sticky hydrophobic patch in deoxy-HbS → polymerizes into rigid fibers → sickled RBCs, hemolysis & vaso-occlusive crisis.",
        "Protein denaturation (heat, extreme pH, urea) breaks non-covalent bonds (and reducing agents like β-ME break S–S bonds) while preserving 1° sequence. {{Molecular chaperones}} (e.g., Hsp70) assist proper folding.",
        "{{Prion diseases (CJD)}}: infectious protein misfolding where normal α-helix-rich **PrPᶜ** converts to β-sheet-rich **PrPˢᶜ** aggregates resistant to proteases.",
        "Sickle cell: only the {{β subunit}} is abnormal. HbS aggregates → sickled cells carry less oxygen and block small vessels (S02 p.35).",
        "{{Prion}} = proteinaceous infectious particle, not a bacterium, virus or parasite. PrPᶜ on neurons normally aids adhesion and protects against oxidative stress (S02 p.36–37).",
        "Eating infected cattle brain or spinal cord brings in PrPˢᶜ, which converts normal PrPᶜ → neuron death and “sponge-like” holes: {{spongiform encephalopathy}} (S02 p.36–38)."
      ]
    }
  ],
  "L3": [
    {
      "title": "1. Catalysis, Activation Energy & Cofactors",
      "cite": "S03 p.3–17",
      "bullets": [
        "Enzymes accelerate reaction rates by **lowering {{activation energy (ΔG‡ / Eₐ)}}** and stabilizing the **transition state** — they do **NOT** change ΔG or equilibrium constant (K_eq).",
        "{{Apoenzyme}} (inactive protein only) + {{cofactor}} (metal ion or organic {{coenzyme}}, often vitamin-derived) = active **{{holoenzyme}}**.",
        "Active site models: **Lock-and-Key** (rigid complementarity) vs. **{{Induced Fit}}** (conformational change upon substrate binding optimizes transition-state stabilization).",
        "**Seven** enzyme classes; each enzyme has a four-part code, e.g. hexokinase 2.7.1.1. Translocases were added in 2018 (S03 p.5).",
        "{{Active site}}: a small cleft built from amino acids far apart in the sequence but close together after folding (S03 p.7).",
        "{{Binding energy}} released by weak enzyme–substrate interactions helps pay for the transition state (S03 p.17).",
        "Specificity varies: {{urease and catalase}} accept one substrate; {{serine proteases}} (trypsin, chymotrypsin, elastase) each favour different peptide bonds (S03 p.6)."
      ]
    },
    {
      "title": "2. Enzyme Classes, Units & Coenzymes",
      "cite": "S03 p.4–11",
      "bullets": [
        "{{1 IU}} = 1 µmol substrate converted per minute. {{1 katal}} = 1 mol per second, so 1 IU ≈ 16.7 nkat. {{Specific activity}} = IU per mg protein (S03 p.4).",
        "On these slides {{coenzyme}} = organic helper; {{cofactor}} = inorganic ion (Ca²⁺, Fe, Cu, Mn). A tightly bound helper is a {{prosthetic group}} (S03 p.8).",
        "Mineral lack also causes disease: {{iron → anemia}}, {{iodine → goiter}} (S03 p.11).",
        "{{Vitamin B6}} carries amino groups in amino acid metabolism; need rises with protein intake. Lack → neurologic symptoms and anemia (S03 p.9–10)."
      ],
      "table": {
        "title": "Seven classes: “Over The HILL + T”",
        "headers": [
          "Class",
          "Job",
          "Example"
        ],
        "rows": [
          [
            "1 Oxidoreductase",
            "Moves electrons",
            "Dehydrogenases"
          ],
          [
            "2 Transferase",
            "Moves a group",
            "Hexokinase, transaminases"
          ],
          [
            "3 Hydrolase",
            "Cuts using water",
            "Trypsin"
          ],
          [
            "4 Lyase",
            "Cuts or adds without water or oxidation",
            "Fumarase"
          ],
          [
            "5 Isomerase",
            "Rearranges within a molecule",
            "Triose phosphate isomerase"
          ],
          [
            "6 Ligase",
            "Joins molecules using ATP",
            "DNA ligase"
          ],
          [
            "7 Translocase",
            "Moves ions or molecules across membranes",
            "NADH:ubiquinone reductase"
          ]
        ]
      }
    },
    {
      "title": "3. Vitamins That Become Coenzymes",
      "cite": "S03 p.9–10",
      "bullets": [
        "Most B vitamins matter because the body converts them into helper molecules for enzymes."
      ],
      "table": {
        "title": "Vitamin to active form",
        "headers": [
          "Vitamin",
          "Coenzyme"
        ],
        "rows": [
          [
            "B1 thiamine",
            "Thiamine pyrophosphate (TPP)"
          ],
          [
            "B2 riboflavin",
            "FMN (and FAD)"
          ],
          [
            "Niacin (B3)",
            "NAD⁺"
          ],
          [
            "Pantothenic acid (B5)",
            "Coenzyme A"
          ],
          [
            "B6",
            "Pyridoxal phosphate (PLP)"
          ],
          [
            "Biotin (B7)",
            "Biocytin"
          ],
          [
            "B12",
            "Deoxyadenosylcobalamin"
          ]
        ]
      }
    },
    {
      "title": "4. Michaelis–Menten & Lineweaver–Burk Kinetics",
      "cite": "S03 p.19–44",
      "bullets": [
        "{{Michaelis–Menten equation}}: **v = (V_max [S]) / (K_m + [S])** (hyperbolic curve for non-allosteric enzymes).",
        "{{V_max}}: maximal velocity when all enzyme active sites are saturated with substrate (proportional to [E]_total).",
        "{{K_m}}: substrate concentration yielding **½ V_max** — inverse measure of apparent affinity (**low K_m = high affinity**).",
        "{{Lineweaver–Burk plot}} (1/v vs 1/[S]): straight line with **y-intercept = 1/V_max**, **x-intercept = −1/K_m**, and **slope = K_m/V_max**.",
        "At [S] = 0, v = 0. As [S] rises, v approaches {{V_max}}. K_m has the {{same unit as [S]}} (S03 p.21, p.25)."
      ],
      "table": {
        "title": "Reversible Enzyme Inhibition Summary",
        "headers": [
          "Inhibitor Type",
          "Binding Site",
          "Apparent K_m",
          "V_max",
          "Lineweaver–Burk Change"
        ],
        "rows": [
          [
            "Competitive",
            "Active site (competes with S)",
            "↑ (higher)",
            "Unchanged",
            "Lines intersect on y-axis"
          ],
          [
            "Non-competitive",
            "Allosteric site (E or ES)",
            "Unchanged",
            "↓ (lower)",
            "Lines intersect on x-axis"
          ],
          [
            "Uncompetitive",
            "ES complex only",
            "↓ (lower)",
            "↓ (lower)",
            "Parallel lines (same slope)"
          ]
        ]
      }
    },
    {
      "title": "5. Irreversible Inhibition & Clinical Examples",
      "cite": "S03 p.40–45, p.57–61",
      "bullets": [
        "{{Irreversible inhibitors}} covalently modify/destroy active-site residues (e.g., **aspirin** acetylating COX-1/2, **organophosphates** blocking AChE, **penicillin** inhibiting bacterial transpeptidase).",
        "Competitive inhibition in toxicology: **{{ethanol}}** treats methanol/ethylene glycol poisoning by outcompeting methanol at **alcohol dehydrogenase (ADH)** (lower K_m / higher affinity) to prevent toxic formic acid buildup.",
        "{{Statins}} (e.g., atorvastatin) competitively inhibit **HMG-CoA reductase** (rate-limiting enzyme of cholesterol synthesis).",
        "Adding more substrate overcomes {{competitive}} inhibition, but not non-competitive inhibition (S03 p.40–44).",
        "{{Suicide inactivators}} start the normal reaction, then lock onto the enzyme permanently (S03 p.45).",
        "{{Penicillin}}: its β-lactam ring opens and bonds to an active-site {{serine}} of transpeptidase → weak bacterial wall (S03 p.57).",
        "{{HIV protease inhibitors}} mimic the transition state (S03 p.58–59). {{Organophosphates}} (DIPF, parathion) block acetylcholinesterase and enter through skin (S03 p.45, p.61)."
      ]
    },
    {
      "title": "6. Turnover Number & Catalytic Efficiency",
      "cite": "S03 p.28–36",
      "bullets": [
        "E + S ⇌ ES → E + P. If product release is slow, K_m ≈ {{dissociation constant}} of ES, so a small K_m means tight binding (S03 p.28–30).",
        "{{k_cat}} = V_max ÷ [E]total: substrate molecules converted per second by one saturated enzyme (S03 p.34–35).",
        "{{k_cat / K_m}} = catalytic efficiency, combining fast conversion with good binding (S03 p.36).",
        "Brain {{hexokinase}} binds glucose far better than fructose: K_m {{0.05 mM}} vs. 1.5 mM (S03 p.31)."
      ],
      "table": {
        "title": "k_cat of some enzymes (unit: s⁻¹; S03 p.35)",
        "headers": [
          "Enzyme",
          "Substrate",
          "k_cat"
        ],
        "rows": [
          [
            "{{Catalase}}",
            "H₂O₂",
            "40,000,000"
          ],
          [
            "{{Carbonic anhydrase}}",
            "HCO₃⁻",
            "400,000"
          ],
          [
            "Acetylcholinesterase",
            "Acetylcholine",
            "14,000"
          ],
          [
            "β-Lactamase",
            "Benzylpenicillin",
            "2,000"
          ],
          [
            "Fumarase",
            "Fumarate",
            "800"
          ],
          [
            "RecA (an ATPase)",
            "ATP",
            "0.5"
          ]
        ]
      }
    },
    {
      "title": "7. Enzyme Regulation: Allostery, Zymogens & Covalent Modification",
      "cite": "S03 p.46–55",
      "bullets": [
        "{{Allosteric enzymes}} have multiple subunits, show **sigmoidal** kinetics (do NOT obey Michaelis–Menten), and switch between low-activity **T-state** and high-activity **R-state**.",
        "{{Zymogens (proenzymes)}}: synthesized inactive to prevent autodigestion (e.g., **trypsinogen → trypsin** via enterokinase; pepsinogen; clotting factors).",
        "{{Covalent modification}}: reversible phosphorylation/dephosphorylation by **kinases** vs. **phosphatases** switches metabolic enzymes ON/OFF rapidly (e.g., glycogen synthase vs. phosphorylase).",
        "{{ATCase}} (first committed step of pyrimidine synthesis): {{ATP activates}}, end product {{CTP inhibits}} = feedback inhibition (S03 p.49).",
        "{{Acute pancreatitis}}: trypsinogen is activated inside the pancreas, so the organ digests itself. Serum {{antitrypsin}} normally restrains trypsin (S03 p.55)."
      ]
    },
    {
      "title": "8. Enzymes in Diagnosis & Treatment",
      "cite": "S03 p.62–65",
      "bullets": [
        "Cell damage leaks enzymes into blood. {{ALT}} was called SGPT and {{AST}} was called SGOT (S03 p.62–63).",
        "{{Alteplase (t-PA)}}: a serine protease that binds fibrin and dissolves clots, given intravenously for acute ischemic stroke and myocardial infarction (S03 p.65).",
        "Industrial uses: detergents, biofuels, food and drink, animal feed, medicines, diagnostics and research (S03 p.64).",
        "The slide lists AST, CPK and LDH for heart attack; hospitals now mainly use {{troponin}}, which is not an enzyme (general knowledge)."
      ],
      "table": {
        "title": "Enzymes used in diagnosis (S03 p.63)",
        "headers": [
          "Enzyme",
          "Tissue source",
          "Points to"
        ],
        "rows": [
          [
            "{{AST}} (SGOT)",
            "Heart, skeletal muscle, liver, brain",
            "Myocardial infarction"
          ],
          [
            "{{ALT}} (SGPT)",
            "Liver",
            "Hepatitis, hepatoma (ALT > AST)"
          ],
          [
            "{{Amylase}}",
            "Pancreas, salivary gland",
            "Acute pancreatitis, bile duct obstruction"
          ],
          [
            "{{Lipase}}",
            "Pancreas",
            "Acute pancreatitis, bile duct obstruction"
          ],
          [
            "{{CPK}}",
            "Skeletal muscle, heart, brain",
            "Muscular dystrophy, myocardial infarction"
          ],
          [
            "{{GGT}}",
            "Liver",
            "Hepatitis, malignant tumor"
          ],
          [
            "{{LDH}}",
            "Heart (LDH₁), liver (LDH₅)",
            "Myocardial infarction, hepatitis"
          ],
          [
            "{{Alkaline phosphatase}}",
            "Osteoblast",
            "Some bone diseases, bone tumor"
          ],
          [
            "{{Acid phosphatase}}",
            "Prostate",
            "Prostate cancer"
          ]
        ]
      }
    }
  ],
  "L4": [
    {
      "title": "1. Dietary Carbohydrates & Energy",
      "cite": "S04 p.3–7",
      "bullets": [
        "C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + energy. Glucose is {{oxidized}} and oxygen is {{reduced}} (S04 p.4).",
        "Blood glucose is controlled mainly by {{insulin}} and {{glucagon}} (S04 p.7)."
      ],
      "table": {
        "title": "Classes and food sources",
        "headers": [
          "Class",
          "Members",
          "Sources"
        ],
        "rows": [
          [
            "Monosaccharides",
            "Glucose, fructose, galactose",
            "Fruit, honey, corn syrup; galactose from lactose"
          ],
          [
            "Disaccharides",
            "Sucrose, lactose, maltose",
            "Table sugar, milk, starch digestion"
          ],
          [
            "Polysaccharides",
            "Starch, glycogen, fiber",
            "Grains and potatoes; liver and meat; whole plants"
          ]
        ]
      }
    },
    {
      "title": "2. Monosaccharides, Stereochemistry & Mutarotation",
      "cite": "S04 p.6–19, p.26",
      "bullets": [
        "Formula **(CH₂O)_n**; classified by carbonyl group (**aldose** e.g., glucose, galactose vs. **ketose** e.g., fructose) and carbon count (triose, pentose, hexose).",
        "{{Enantiomers}} (**D- vs L-sugars**): non-superimposable 3D mirror images; human enzymes metabolize **D-sugars**.",
        "{{Epimers}}: differ at **one** chiral carbon (glucose vs. galactose at **C4**; glucose vs. mannose at **C2**).",
        "Ring closure forms hemiacetal/hemiketal and creates an {{anomeric carbon}} (**α** = −OH down in Haworth; **β** = −OH up). Spontaneous interconversion = **{{mutarotation}}**.",
        "Smallest sugars have 3 carbons: {{glyceraldehyde}} (aldose) and {{dihydroxyacetone}} (ketose). {{Ribose}} builds ATP and RNA (S04 p.7–8).",
        "Glucose has {{4 stereocenters}} (C2–C5) → 2⁴ = {{16 stereoisomers}}, 8 D and 8 L (S04 p.13–14).",
        "{{Diastereomers}} are stereoisomers that are not mirror images, e.g. D-mannose and D-galactose (S04 p.15).",
        "{{Fischer}} (open chain): OH on the highest-numbered stereocenter right = D, left = L. {{Haworth}} (ring): C6 up = D (S04 p.17–18).",
        "At equilibrium, D-glucose is about {{1/3 α and 2/3 β}}, with a trace of open chain (S04 p.19)."
      ]
    },
    {
      "title": "3. Reducing Sugars & Disaccharides",
      "cite": "S04 p.20–28",
      "bullets": [
        "{{Reducing sugars}} have a **free anomeric carbon** capable of reducing Cu²⁺ (Benedict’s/Fehling’s blue → brick-red/brown): glucose, galactose, fructose, maltose, lactose.",
        "**Fructose trap**: although a ketose, fructose undergoes **base-catalyzed {{enediol tautomerization}}** into glucose/mannose → gives a **positive** reducing sugar test!",
        "Non-reducing disaccharide: **{{sucrose}}** (Glc α1→2β Fru — both anomeric carbons locked in glycosidic bond).",
        "{{Oxidation}}: aldose CHO → COOH, e.g. glucose → gluconic acid. {{Tollens’ test}} deposits silver; Benedict’s forms Cu₂O (S04 p.20–21).",
        "{{Reduction}}: C=O → OH gives {{alditols}} such as sorbitol and xylitol; mouth bacteria do not use them, so they suit sugar-free gum (S04 p.25).",
        "{{Condensation}} removes water to form a glycosidic bond; {{hydrolysis}} adds water to break it (S04 p.27)."
      ],
      "table": {
        "title": "Key Disaccharides & Glycosidic Bonds",
        "headers": [
          "Disaccharide",
          "Monomers",
          "Bond",
          "Reducing?"
        ],
        "rows": [
          [
            "Maltose",
            "Glucose + Glucose",
            "α(1→4)",
            "Yes"
          ],
          [
            "Lactose",
            "Galactose + Glucose",
            "β(1→4)",
            "Yes"
          ],
          [
            "Sucrose",
            "Glucose + Fructose",
            "α(1→2)β",
            "No"
          ]
        ]
      }
    },
    {
      "title": "4. Polysaccharides: Storage vs. Structural",
      "cite": "S04 p.30–33",
      "bullets": [
        "{{Glycogen}} (animal glucose storage): **α(1→4)** linear chains + frequent **α(1→6) branches** (every 8–12 residues). Stored in **liver** (maintains blood glucose in fasting) and **skeletal muscle** (local ATP only — lacks glucose-6-phosphatase!).",
        "{{Starch}} (plant storage): linear **amylose** (α-1,4) + branched **amylopectin** (α-1,4 + α-1,6 every 24–30 residues). Digested by salivary/pancreatic **α-amylase**.",
        "{{Cellulose}} (plant cell wall): unbranched **β(1→4)** chains stabilized by H-bonds → humans lack cellulase, so it acts as **insoluble dietary fiber**.",
        "{{Homopolysaccharide}} = one sugar type; {{heteropolysaccharide}} = several (S04 p.30).",
        "In cellulose, glucose units flip {{up-down-up}}, making straight strong fibers; α-linked starch coils into a helix (S04 p.33)."
      ]
    },
    {
      "title": "5. Digestion, Fiber & Lactose Intolerance",
      "cite": "S04 p.34–40",
      "bullets": [
        "{{α-Amylase}} (saliva, pancreas) cuts α(1→4) but not α(1→6), leaving branched {{dextrins}} (S04 p.37).",
        "{{Brush-border enzymes}} finish the job: maltase, sucrase, glucoamylase, isomaltase and lactase (S04 p.38).",
        "{{Acarbose}} inhibits α-glucosidases → slower absorption → lower after-meal glucose in type 2 diabetes (S04 p.39).",
        "{{Lactose intolerance}}: low lactase → colon bacteria ferment lactose → gas and acids → bloating, cramps and diarrhea (S04 p.40).",
        "{{Dietary fiber}}: bulks stool and speeds transit, dilutes carcinogens, binds cholesterol and slows gastric emptying (S04 p.34)."
      ]
    },
    {
      "title": "6. Glycosaminoglycans (GAGs), Proteoglycans & Blood Groups",
      "cite": "S04 p.43–46",
      "bullets": [
        "{{GAGs}} (e.g., **hyaluronic acid, chondroitin sulfate, heparan sulfate**): long negatively charged repeating disaccharides that trap water → compressible shock-absorbing gel in cartilage & ECM.",
        "{{Proteoglycans}}: core protein + covalently linked GAG chains (e.g., **aggrecan** in articular cartilage).",
        "{{Glycoproteins & Glycolipids}}: short branched oligosaccharides mediating cell recognition — e.g., **ABO blood group antigens** differ by their terminal sugar on RBC surface (O = fucose only, A = +GalNAc, B = +Gal).",
        "GAGs are found in bone, cartilage, tendon, cornea, skin and {{synovial fluid}} (S04 p.44).",
        "{{Glycosphingolipids}} are abundant in neurons and help nerve conduction and myelin (S04 p.43).",
        "Wrong blood type → {{immune reaction}} → clumping, blocked vessels and hemolysis (S04 p.45)."
      ]
    },
    {
      "title": "7. Sugars, Infection & Cell Recognition",
      "cite": "S04 p.43–46",
      "bullets": [
        "Influenza {{hemagglutinin (HA)}} binds {{sialic acid}} → entry. {{Neuraminidase (NA)}} cuts sialic acid → release of new virus (S04 p.46).",
        "{{Cholera toxin}} binds ganglioside {{GM1}} to enter intestinal cells (S04 p.46).",
        "{{Ribose}} is also part of the coenzymes {{NAD⁺}} and {{coenzyme A}}, as well as nucleic acids (S04 p.42)."
      ],
      "table": {
        "title": "Three glycoconjugates",
        "headers": [
          "Type",
          "Built from",
          "Role"
        ],
        "rows": [
          [
            "Glycoprotein",
            "Protein + short sugar chains",
            "Recognition, binding"
          ],
          [
            "Glycosphingolipid",
            "Sphingolipid + sugar",
            "Recognition, nerve function"
          ],
          [
            "Proteoglycan",
            "Protein + long GAG chains",
            "Extracellular matrix"
          ]
        ]
      }
    },
    {
      "title": "8. HbA1c & Glucuronidation",
      "cite": "S04 p.47–51",
      "bullets": [
        "{{HbA1c}}: glucose attaches to hemoglobin without an enzyme. It reflects average glucose over {{2–3 months}} because red cells live ~120 days (S04 p.47–48).",
        "{{Glucuronidation}}: {{UGT}} enzymes add glucuronic acid → compounds become less active and more water-soluble → leave in bile or urine (S04 p.49–50).",
        "UGT also conjugates {{bilirubin}}, a heme breakdown product. It matures days to weeks after birth → {{physiological jaundice}} in newborns (S04 p.51)."
      ],
      "table": {
        "title": "HbA1c cut-offs",
        "headers": [
          "HbA1c",
          "Meaning"
        ],
        "rows": [
          [
            "Below 5.7%",
            "Normal"
          ],
          [
            "5.7–6.4%",
            "Prediabetes"
          ],
          [
            "6.5% or higher",
            "Diabetes"
          ]
        ]
      }
    }
  ],
  "L5": [
    {
      "title": "1. Bioenergetics, Free Energy & Coupled Reactions",
      "cite": "S05 p.3–6",
      "bullets": [
        "{{Gibbs free energy}}: **ΔG = ΔH − TΔS**. **Exergonic (ΔG < 0)** = spontaneous; **endergonic (ΔG > 0)** = requires energy input (coupled to **ATP hydrolysis**, ΔG°′ ≈ −30.5 kJ/mol).",
        "{{Catabolism}} (oxidative breakdown → generates **ATP & NADH**); {{Anabolism}} (reductive biosynthesis → consumes **ATP & NADPH**).",
        "Three stages of catabolism: (1) Digestion to monomers, (2) Conversion to **Acetyl-CoA**, (3) **Krebs cycle + ETC/Oxidative Phosphorylation**.",
        "Examples: {{glycogenolysis}} is catabolic. {{Cholesterol synthesis}} is anabolic; its rate-limiting enzyme HMG-CoA reductase is blocked by {{statins}} (S05 p.4–5)."
      ]
    },
    {
      "title": "2. Glycolysis & Pyruvate Fate",
      "cite": "S05 p.7–14",
      "bullets": [
        "Occurs in **cytosol**; converts 1 **glucose (6C) → 2 pyruvate (3C)** with net yield **2 ATP** (substrate-level phosphorylation) + **2 NADH**.",
        "Three irreversible committed steps: **Hexokinase / Glucokinase**, **{{PFK-1}}** (major rate-limiting step; inhibited by ATP/citrate, activated by AMP/fructose-2,6-bisphosphate), and **Pyruvate kinase**.",
        "Aerobic fate: **Pyruvate Dehydrogenase (PDH)** in mitochondrial matrix converts pyruvate → **Acetyl-CoA + CO₂ + NADH**.",
        "Anaerobic fate (hypoxia / RBCs lacking mitochondria): **Lactate dehydrogenase** reduces pyruvate → **lactate**, regenerating **{{NAD⁺}}** to keep glycolysis running.",
        "{{Investment phase}} uses 2 ATP; {{payoff phase}} makes 4 ATP and 2 NADH → net {{2 ATP + 2 NADH}} (S05 p.8–10).",
        "{{Substrate-level phosphorylation}} = phosphate passed directly from a substrate to ADP (S05 p.11)."
      ]
    },
    {
      "title": "3. Citric Acid (Krebs) Cycle",
      "cite": "S05 p.14–15",
      "bullets": [
        "Occurs in **mitochondrial matrix**; condenses **Acetyl-CoA (2C) + OAA (4C) → Citrate (6C)**.",
        "Yield **per turn (per Acetyl-CoA)**: **3 NADH, 1 FADH₂, 1 GTP (ATP), 2 CO₂** (double for 1 glucose!).",
        "Key regulated enzymes: citrate synthase, **isocitrate dehydrogenase**, and **α-ketoglutarate dehydrogenase**."
      ]
    },
    {
      "title": "4. Electron Transport Chain, Chemiosmosis & Inhibitors",
      "cite": "S05 p.16–21; ETC extra slides",
      "bullets": [
        "Inner mitochondrial membrane complexes: **Complex I** (NADH → CoQ; pumps 4 H⁺), **Complex II** (FADH₂/succinate → CoQ; **pumps NO H⁺!**), **Complex III** (CoQ → Cyt c; pumps 4 H⁺), **Complex IV** (Cyt c → **O₂ → H₂O**; pumps 2 H⁺).",
        "{{Proton-motive force}} (chemical ΔpH + electrical Δψ across inner membrane) drives **{{ATP synthase (Complex V)}}** rotary catalysis.",
        "Classic **ETC inhibitors**: **Rotenone** (I), **Antimycin A** (III), **{{Cyanide / CO}}** (IV — halts O₂ consumption & ATP), **Oligomycin** (V — blocks H⁺ channel directly).",
        "{{Uncouplers}} (**DNP, brown-fat UCP1/thermogenin**): make inner membrane permeable to H⁺ → dissipates gradient as **heat** while **↑ O₂ consumption** (no ATP made).",
        "Order of electron carriers: NADH / FADH₂ → {{CoQ}} → {{cytochrome c}} (Fe³⁺ → Fe²⁺) → {{O₂}} (S05 p.17).",
        "The intermembrane space becomes {{more acidic and more positive}} than the matrix; H⁺ returns through ATP synthase = {{chemiosmosis}} (S05 p.20–21).",
        "Course model: about {{3 H⁺ per ATP}} made by ATP synthase (ETC extra slides p.4)."
      ]
    },
    {
      "title": "5. Counting 38 ATP from One Glucose",
      "cite": "S05 p.22–23; Key Notes p.1–2",
      "bullets": [
        "The lecture uses {{1 NADH = 3 ATP}} and {{1 FADH₂ = 2 ATP}}. The total is 38, or {{36}} when moving cytosolic NADH into mitochondria costs 2 ATP.",
        "Modern textbooks using 2.5 and 1.5 ATP give about 30–32. Use the lecture’s 38 for this course unless told otherwise."
      ],
      "table": {
        "title": "ATP tally",
        "headers": [
          "Stage",
          "Products",
          "ATP"
        ],
        "rows": [
          [
            "Glycolysis",
            "2 ATP + 2 NADH",
            "2 + 6 = 8"
          ],
          [
            "2 pyruvate → 2 acetyl-CoA",
            "2 NADH",
            "6"
          ],
          [
            "Krebs cycle × 2",
            "6 NADH + 2 FADH₂ + 2 GTP",
            "18 + 4 + 2 = 24"
          ],
          [
            "Total",
            "",
            "38"
          ]
        ]
      }
    },
    {
      "title": "6. Glucose Interconversions & Cori Cycle",
      "cite": "S05 p.24–26; Key Notes p.2",
      "bullets": [
        "{{Glycogenesis}} builds glycogen; {{glycogenolysis}} breaks it; {{gluconeogenesis}} makes glucose from lactate, glycerol and amino acids, except {{leucine and lysine}} (S05 p.24).",
        "{{Cori cycle}}: muscle glucose → lactate → blood → liver → glucose → muscle (S05 p.25–26).",
        "Glycolysis makes 2 ATP; gluconeogenesis uses 6 → net cost {{4 ATP}}. Its benefit is clearing lactate from muscle (S05 p.25–26)."
      ]
    },
    {
      "title": "7. Insulin vs. Glucagon",
      "cite": "S05 p.28–31",
      "bullets": [
        "{{Absorptive state}} = 2–4 hours after a meal: glucose, amino acids and triacylglycerols rise briefly (S05 p.28)."
      ],
      "table": {
        "title": "Opposite hormones",
        "headers": [
          "Feature",
          "Insulin",
          "Glucagon"
        ],
        "rows": [
          [
            "Cell",
            "Pancreatic β-cell",
            "Pancreatic α-cell"
          ],
          [
            "Trigger",
            "High glucose",
            "Low glucose"
          ],
          [
            "Glycogen",
            "Builds it",
            "Breaks it"
          ],
          [
            "Gluconeogenesis",
            "Suppresses",
            "Promotes"
          ],
          [
            "Fat and protein",
            "Promotes synthesis",
            "Promotes lipolysis"
          ]
        ]
      }
    },
    {
      "title": "8. Acidosis & Hyperkalemia",
      "cite": "S05 p.27; Hyperkalemia extra slides",
      "bullets": [
        "Chain (lecture model): lactic acidosis → H⁺ enters cells → {{K⁺ leaves}} to balance charge → {{hyperkalemia}} → abnormal heart action potentials → possible {{cardiac arrest}} (S05 p.27).",
        "Normal plasma K⁺: {{3.5–5.0 mmol/L}} (Hyperkalemia extra p.1).",
        "Acute treatment: {{calcium gluconate}} stabilizes the heart membrane; {{insulin + dextrose}} moves K⁺ into cells without hypoglycemia. Chronic: {{hemodialysis}} (Hyperkalemia extra p.2)."
      ]
    },
    {
      "title": "9. Fat & Protein as Fuel",
      "cite": "S05 p.32–37; Key Notes p.2",
      "bullets": [
        "Triglyceride → {{glycerol}} (enters glycolysis) + 3 fatty acids (β-oxidation → acetyl-CoA). Palmitic acid gives {{129 ATP}} (S05 p.32–33).",
        "Amino acids: {{9 essential}}, 11 non-essential. The {{amino group}} must be removed before the carbon skeleton is burned (S05 p.34).",
        "{{Urea cycle}} (liver): NH₄⁺ + HCO₃⁻ → carbamoyl phosphate (2 ATP) → … → argininosuccinate (2 ATP equivalents) → arginine → {{urea + ornithine}} by {{arginase}} (S05 p.36).",
        "{{Glucose–alanine cycle}} in starvation: muscle protein → {{alanine}} → liver pyruvate → glucose → muscle (S05 p.37)."
      ]
    }
  ],
  "L6": [
    {
      "title": "1. Fatty Acids, Triglycerides & Cholesterol",
      "cite": "S06 p.10–15",
      "bullets": [
        "Fatty acids: hydrocarbon chain + carboxyl group. **Saturated** (no C=C, straight, packs tightly → solid); ***cis*-unsaturated** (kinked, ↑ fluidity); ***trans*-unsaturated** (straight like saturated → raises LDL, lowers HDL).",
        "Essential polyunsaturated FAs (humans cannot synthesize beyond Δ9): **ω-6 (linoleic)** and **ω-3 (α-linolenic)**.",
        "{{Triglycerides (TAGs)}} = glycerol + 3 FAs (compact anhydrous energy store). {{Cholesterol}} = 4-ring steroid core (membrane fluidity buffer; precursor for **bile acids, steroid hormones & Vitamin D**).",
        "TAG is made mainly in {{liver, adipose tissue and intestine}}; most molecules mix saturated and unsaturated chains (S06 p.10).",
        "Adipocytes store TAG as droplets. Fasting → {{lipolysis}}; energy excess → {{TAG synthesis}}. Liver TAG is packed into lipoproteins (S06 p.11)."
      ]
    },
    {
      "title": "2. How Cholesterol Is Made",
      "cite": "S06 p.14–16",
      "bullets": [
        "The liver makes about {{1 g per day}}, ~70% of the body’s total. Inputs: {{acetyl-CoA, NADPH and ATP}} (S06 p.14, p.16).",
        "27 carbons: 17 in four rings, 2 methyl groups and 8 in the side chain (S06 p.15).",
        "Carbon count through four stages: {{mevalonate C6}} → C15 → C30 (ring closure) → {{cholesterol C27}} (S06 p.16)."
      ]
    },
    {
      "title": "3. Lipid Digestion & Lipoprotein Transport",
      "cite": "S06 p.17–22",
      "bullets": [
        "Dietary lipids are emulsified by **bile salts**, hydrolyzed by pancreatic lipase, absorbed into enterocytes, and packaged into **{{chylomicrons}}** → lymphatics (lacteals) → thoracic duct → bloodstream.",
        "Lipoprotein **density** rises and **diameter** shrinks as **protein:lipid ratio increases**: **Chylomicron < VLDL < IDL < LDL < HDL**.",
        "{{LDL}} (cholesterol-rich, ApoB-100) delivers cholesterol to peripheral tissues via **clathrin receptor-mediated endocytosis**. {{HDL}} (protein-rich, ApoA-I) performs **reverse cholesterol transport** back to liver.",
        "Lipoprotein shell: {{phospholipid, free cholesterol and protein}}. Core: {{TAG and cholesteryl ester}} (S06 p.19).",
        "{{ACAT}} esterifies cholesterol in liver for storage; {{LCAT}} esterifies it on lipoproteins for delivery (S06 p.18)."
      ],
      "table": {
        "title": "Plasma Lipoprotein Classes",
        "headers": [
          "Class",
          "Primary Lipid",
          "Density / Size",
          "Key Role"
        ],
        "rows": [
          [
            "Chylomicron",
            "Dietary TAG",
            "Lowest / Largest",
            "Intestine → tissues (exogenous)"
          ],
          [
            "VLDL",
            "Endogenous TAG",
            "Very Low / Large",
            "Liver → tissues (endogenous)"
          ],
          [
            "LDL",
            "Cholesteryl Esters",
            "Low / Medium",
            "Delivers cholesterol (atherogenic if ↑)"
          ],
          [
            "HDL",
            "Protein + Phospholipid",
            "Highest / Smallest",
            "Reverse cholesterol transport to liver"
          ]
        ]
      }
    },
    {
      "title": "4. Fatty Acid Synthesis, Citrate Shuttle & β-Oxidation",
      "cite": "S06 p.3–9, p.25–28",
      "bullets": [
        "**FA synthesis** (fed state, cytosol, uses **NADPH**): mitochondrial **Acetyl-CoA + OAA → Citrate** exits via **{{citrate shuttle}}** → **ATP-citrate lyase** regenerates Acetyl-CoA → **ACC** (rate-limiting, activated by insulin/citrate) converts to **malonyl-CoA** → Fatty Acid Synthase.",
        "**β-Oxidation** (fasting state, mitochondrial matrix): long-chain FAs enter via **{{carnitine shuttle}}** (inhibited by malonyl-CoA to prevent futile cycling). Each 4-step cycle yields **1 FADH₂, 1 NADH, 1 Acetyl-CoA** (Palmitate C16 → **8 Acetyl-CoA**).",
        "Steps per cycle: (1) Acyl-CoA dehydrogenase (→ FADH₂), (2) Enoyl-CoA hydratase (+H₂O), (3) 3-OH-acyl-CoA dehydrogenase (→ NADH), (4) **Thiolase** (cleaves Acetyl-CoA).",
        "{{α-oxidation}}: peroxisomes, no cellular energy. {{β-oxidation}}: mainly mitochondria, makes energy. {{ω-oxidation}}: ER, backup when β fails (S06 p.25)."
      ]
    },
    {
      "title": "5. Fatty Acid Synthase Step by Step",
      "cite": "S06 p.4–9",
      "bullets": [
        "Load acetyl (2C) and malonyl (3C) onto the enzyme’s two {{–SH groups}} (S06 p.6).",
        "Four-step loop: {{condense}} (releases CO₂) → {{reduce}} (NADPH) → {{dehydrate}} → {{reduce}} (NADPH) (S06 p.7–8).",
        "Each loop adds {{2 carbons}}; the chain is released at {{C16 palmitic acid}} (S06 p.9)."
      ],
      "table": {
        "title": "Synthesis is the near-reverse of β-oxidation",
        "headers": [
          "Feature",
          "Synthesis",
          "β-Oxidation"
        ],
        "rows": [
          [
            "Place",
            "Cytosol",
            "Mitochondria"
          ],
          [
            "Coenzyme",
            "Uses NADPH",
            "Makes NADH and FADH₂"
          ],
          [
            "Steps",
            "Condense → reduce → dehydrate → reduce",
            "Oxidize → hydrate → oxidize → cleave"
          ],
          [
            "State",
            "Fed",
            "Fasting"
          ]
        ]
      }
    },
    {
      "title": "6. Why Fat Holds More Energy",
      "cite": "S06 p.24, p.27–28",
      "bullets": [
        "Palmitic acid: 7 cycles → {{8 acetyl-CoA}}, 7 NADH and 7 FADH₂ (S06 p.28).",
        "Tally: 31 NADH × 3 + 15 FADH₂ × 2 + 8 GTP = 131; minus 2 for activation = {{129 ATP}} (worked from S06 p.28).",
        "Per gram: fat ~0.5 mol ATP vs glucose ~0.2. Yet {{brain}} (blood–brain barrier) and {{red cells}} (no mitochondria) do not rely on fatty acids (S06 p.28)."
      ]
    },
    {
      "title": "7. Ketogenesis, Familial Hypercholesterolemia & Statins",
      "cite": "S06 p.21–22, p.29–34",
      "bullets": [
        "In prolonged fasting or **T1DM**, gluconeogenesis depletes hepatic **OAA** → excess Acetyl-CoA from β-oxidation is diverted into **{{ketone bodies}}** (acetoacetate, β-hydroxybutyrate, acetone) → fuels brain/heart, but excess causes **DKA**.",
        "{{Familial Hypercholesterolemia (FH)}}: defective **LDL receptor** → markedly elevated plasma LDL → yellow cholesterol **xanthomas** (Achilles tendon, knees) & premature coronary artery disease.",
        "{{Statins}} competitively inhibit **HMG-CoA reductase** → ↓ intracellular cholesterol → ↑ SREBP-mediated **LDL receptor** expression → clears plasma LDL.",
        "Ketone bodies cross the {{blood–brain barrier}}. The liver makes them but {{cannot use them}}; heart, brain and muscle can (S06 p.31).",
        "{{Insulin}} inhibits ketogenesis; {{glucagon and adrenaline}} promote it (S06 p.32).",
        "{{Ketosis}} = using ketones for fuel (e.g. low-carbohydrate diet). {{Ketonuria}} = ketones in urine. {{Ketoacidosis}} = severe acid build-up, mostly type 1 diabetes, with hyperventilation to remove CO₂ (S06 p.33–34)."
      ]
    },
    {
      "title": "8. Four LDL Receptor Defects",
      "cite": "S06 p.21–22",
      "bullets": [
        "All four leave LDL in blood. Oxidized cholesterol then drives inflammation → {{tendon xanthomas}} and {{atherosclerosis}} (athero = fatty plaque; sclerosis = hardening)."
      ],
      "table": {
        "title": "Familial hypercholesterolemia classes",
        "headers": [
          "Class",
          "Problem"
        ],
        "rows": [
          [
            "I",
            "No receptor made"
          ],
          [
            "II",
            "Made but cannot reach the membrane"
          ],
          [
            "III",
            "Cannot bind LDL"
          ],
          [
            "IV",
            "Cannot cluster with clathrin"
          ]
        ]
      }
    }
  ],
  "L7": [
    {
      "title": "1. Membrane Lipids & Composition",
      "cite": "S07 p.3, p.8–16",
      "bullets": [
        "Cell theory: all living organisms are made of {{one or more cells}} (S07 p.3).",
        "Membranes differ: {{myelin}} is lipid-rich (insulation); {{mitochondrial membranes}} are protein-rich (metabolism) (S07 p.11).",
        "{{Ceramide}} = sphingosine + fatty acid, the core of every sphingolipid (S07 p.14).",
        "Head groups: phosphatidyl{{inositol}}, -{{serine}} and -{{choline}} are built on glycerol. {{Sphingomyelin}} (choline) and {{galactocerebroside}} (galactose) are built on sphingosine (S07 p.16)."
      ],
      "table": {
        "title": "Three membrane lipids",
        "headers": [
          "Lipid",
          "Built from",
          "Key point"
        ],
        "rows": [
          [
            "Glycerophospholipid",
            "Glycerol + 2 fatty acids + phosphate + head group",
            "Most abundant"
          ],
          [
            "Sphingolipid",
            "Sphingosine + fatty acid ± phosphate head or sugar",
            "With sugar = glycosphingolipid"
          ],
          [
            "Cholesterol",
            "Rigid four-ring structure",
            "Controls fluidity"
          ]
        ]
      }
    },
    {
      "title": "2. Fluid Mosaic Model, Asymmetry & Fluidity",
      "cite": "S07 p.8, p.23–26",
      "bullets": [
        "Plasma membrane = **amphipathic phospholipid bilayer** with laterally mobile proteins and **leaflet asymmetry** (glycolipids strictly extracellular; **phosphatidylserine** strictly inner leaflet — flips outward during **apoptosis** as an \"eat-me\" signal!).",
        "Fluidity factors: **shorter acyl chains** & ***cis*-double bonds** increase fluidity; long saturated chains decrease fluidity.",
        "{{Cholesterol}} = **bidirectional fluidity buffer**: prevents tight crystalline packing at **low** temperature (keeps fluid) and restrains excessive acyl-chain motion at **high** temperature (reduces fluidity).",
        "Lipids {{rotate and move sideways}} quickly but flip between layers ({{flip-flop}}) very slowly. Proteins also drift sideways (S07 p.25).",
        "Fluidity rises with {{higher temperature}}, shorter tails and more double bonds; the slide lists “less cholesterol” as raising fluidity, which applies at {{body temperature}} (S07 p.26).",
        "Sugar chains point {{outward}} as glycolipids and glycoproteins (S07 p.24)."
      ]
    },
    {
      "title": "3. Membrane Proteins & Transport Overview",
      "cite": "S07 p.10, p.17–21",
      "bullets": [
        "{{Integral (transmembrane) proteins}}: span hydrophobic core (α-helices/β-barrels); require detergents to extract. {{Peripheral proteins}}: loosely bound to surface via electrostatic/H-bonds.",
        "**Passive diffusion** (no ATP, down gradient): small nonpolar gases (O₂, CO₂), lipophilic molecules.",
        "**Facilitated diffusion** (no ATP, down gradient): channels & carriers (e.g., **GLUT** glucose transporters).",
        "**Active transport** (requires ATP, against gradient): **Primary** (direct ATP hydrolysis, e.g., **Na⁺/K⁺-ATPase** — 3 Na⁺ out, 2 K⁺ in) vs. **Secondary** (driven by Na⁺ gradient, e.g., **SGLT1** Na⁺/glucose symporter)."
      ]
    },
    {
      "title": "4. Four Jobs of Membrane Proteins & Permeability",
      "cite": "S07 p.18–21",
      "bullets": [
        "{{Receptors}}: e.g. insulin receptor → more glucose uptake (S07 p.18).",
        "{{Adhesion}}: anchoring junctions join cells and give strength (S07 p.19).",
        "{{Enzymes}}: e.g. glucose-6-phosphatase in the smooth ER (S07 p.20).",
        "{{Transport}}: channels, transporters and pumps (S07 p.21)."
      ],
      "table": {
        "title": "What crosses a bare lipid bilayer?",
        "headers": [
          "Molecule",
          "Crosses directly?",
          "Examples"
        ],
        "rows": [
          [
            "Gases",
            "Yes",
            "O₂, CO₂, N₂"
          ],
          [
            "Very small uncharged",
            "Yes",
            "Water, urea, ethanol"
          ],
          [
            "Large uncharged",
            "Almost none",
            "Glucose"
          ],
          [
            "Ions",
            "No",
            "H⁺, Na⁺, K⁺, Cl⁻"
          ]
        ]
      }
    },
    {
      "title": "5. Organelle Specialization & Endomembrane System",
      "cite": "S07 p.37–54",
      "bullets": [
        "{{Nucleus}}: double-membrane envelope with **nuclear pores** (selective Ran-GTP transport of proteins/RNA); nucleolus synthesizes rRNA.",
        "{{Rough ER}} (ribosomes attached, continuous with outer nuclear membrane): synthesizes **secreted, membrane, and lysosomal proteins** (cytosolic proteins made on **free ribosomes**!).",
        "{{Smooth ER}}: synthesizes lipids, phospholipids, steroid hormones; detoxifies drugs (CYP450); stores intracellular **Ca²⁺**.",
        "{{Golgi apparatus}}: *cis* (receives from ER) → *medial* → *trans* (sorts/glycosylates/packages for secretion or lysosomes).",
        "{{Lysosomes}}: acidic (pH ~4.5–5 via V-ATPase) hydrolytic degradation. {{Peroxisomes}}: β-oxidation of **very-long-chain fatty acids (VLCFAs)** & catalase breakdown of H₂O₂.",
        "{{Cytoplasm}} = cytosol + organelles. {{Cytosol}} = only the fluid. {{Ribosomes and cytoskeleton}} have no membrane (S07 p.37, p.40).",
        "Protein route: nucleus (mRNA) → {{rough ER}} ribosome → ER lumen folding → vesicle → {{cis-Golgi}} → {{trans-Golgi}} → destination (S07 p.45–47).",
        "{{Nucleolus}} makes ribosomal subunits; the nucleus holds 23 chromosome pairs (S07 p.39)."
      ]
    },
    {
      "title": "6. Inside the Mitochondrion",
      "cite": "S07 p.52–54",
      "bullets": [
        "{{mtDNA}} encodes 13 proteins for electron transport and ATP synthesis, and is inherited from the {{mother}} (S07 p.54)."
      ],
      "table": {
        "title": "Part by part",
        "headers": [
          "Part",
          "Feature",
          "Job"
        ],
        "rows": [
          [
            "Outer membrane",
            "Porin",
            "Lets molecules under 5000 Da through"
          ],
          [
            "Intermembrane space",
            "Cytochrome c",
            "Electron transport; triggers apoptosis if released"
          ],
          [
            "Inner membrane",
            "Cristae",
            "Electron transport chain and ATP synthesis"
          ],
          [
            "Matrix",
            "Enzymes, mtDNA",
            "Krebs cycle, fatty acid breakdown"
          ]
        ]
      }
    },
    {
      "title": "7. Organelle Diseases",
      "cite": "S07 p.42, p.50–51",
      "bullets": [
        "Lysosome enzymes work at {{pH 4.5–5.5}}; an H⁺ pump keeps it acidic. They digest old organelles ({{autophagy}}) and material taken in (S07 p.48–49)."
      ],
      "table": {
        "title": "Match the disease to the organelle",
        "headers": [
          "Disease",
          "Organelle",
          "Defect",
          "Result"
        ],
        "rows": [
          [
            "von Gierke’s (GSD type 1)",
            "Smooth ER",
            "Glucose-6-phosphatase",
            "Glycogen build-up, large liver"
          ],
          [
            "I-cell disease",
            "Lysosome",
            "Several lysosomal enzymes missing",
            "Large inclusion bodies"
          ],
          [
            "Tay–Sachs",
            "Lysosome",
            "Hexosaminidase A",
            "GM2 builds up in neurons"
          ],
          [
            "Zellweger syndrome",
            "Peroxisome",
            "Peroxisomes few or absent",
            "Very-long-chain fatty acids build up; fatal"
          ]
        ]
      }
    }
  ],
  "L8": [
    {
      "title": "1. Epithelial Transport Routes & Intercellular Junctions",
      "cite": "S08 p.2–3; S07 p.19",
      "bullets": [
        "Transport routes: {{transcellular}} (across apical & basolateral membranes), {{paracellular}} (between cells), and {{transcytosis}} (vesicular shuttle across cell).",
        "{{Tight junctions (zonula occludens)}}: claudins & occludins seal paracellular gaps (**barrier**) AND prevent lipid/protein mixing between apical & basolateral domains (**fence** for cell polarity).",
        "{{Adherens junctions}} (cadherins + actin) & {{Desmosomes}} (cadherins + intermediate filaments) resist mechanical shear. {{Gap junctions}} (connexons) pass ions/small signals directly (e.g., cardiac synchrony)."
      ]
    },
    {
      "title": "2. Vesicular Traffic, Exocytosis & Lysosomal Sorting",
      "cite": "S08 p.6–8, p.13–16, p.19–26",
      "bullets": [
        "Endocytosis: {{phagocytosis}} (large particles/bacteria), {{pinocytosis}} (fluid-phase), and {{clathrin-mediated receptor endocytosis}} (selective, e.g., **LDL uptake**).",
        "Exocytosis: **constitutive** (continuous secretion of ECM/plasma membrane) vs. **regulated** (stored in secretory granules, released upon signal e.g., **insulin** after ↑glucose/Ca²⁺).",
        "Protein sorting: **{{Mannose-6-phosphate (M6P)}}** tag added in *cis*-Golgi directs soluble hydrolases to **lysosomes**.",
        "**I-Cell Disease**: defective **GlcNAc phosphotransferase** → no M6P tag → lysosomal enzymes are **secreted extracellularly** instead of reaching lysosomes → swollen inclusion bodies.",
        "{{Phagocytosis}} is done by macrophages and neutrophils using {{pseudopods}}; {{pinocytosis}} occurs in all eukaryotic cells (S08 p.19–21)."
      ]
    },
    {
      "title": "3. Where Does a New Protein Go?",
      "cite": "S08 p.9–18",
      "bullets": [
        "{{ER signal sequence present}} → rough ER → Golgi → secretion, membrane or lysosome (S08 p.18).",
        "{{No ER signal}} → made on free ribosomes → stays in cytosol, or a targeting sequence sends it to {{mitochondria, nucleus or peroxisomes}} (S08 p.18).",
        "{{Insulin}}: preproinsulin → signal peptide removed in ER and disulfide bonds form → {{proinsulin}} → {{C-peptide}} cut out → insulin stored until glucose rises (S08 p.15–16)."
      ],
      "table": {
        "title": "Two secretory pathways",
        "headers": [
          "Pathway",
          "When",
          "Example"
        ],
        "rows": [
          [
            "Constitutive",
            "All the time",
            "Extracellular matrix proteins"
          ],
          [
            "Regulated",
            "After a signal",
            "Insulin, digestive enzymes"
          ]
        ]
      }
    },
    {
      "title": "4. LDL Uptake Step by Step",
      "cite": "S08 p.22–26",
      "bullets": [
        "1) LDL binds its receptor → 2) {{adaptor}} and {{clathrin}} form a coated pit → 3) coated vesicle forms.",
        "4) Clathrin coat comes off → 5) low pH in the {{late endosome}} frees LDL → 6) receptor {{recycles}} → 7) {{lysosome}} breaks LDL into amino acids, cholesterol and fatty acids.",
        "Clathrin unit = {{triskelion}}, three heavy + three light chains; {{36}} form one cage (S08 p.24, p.32)."
      ]
    },
    {
      "title": "5. Cytoskeleton Architecture & Motor Proteins",
      "cite": "S08 p.37–54",
      "bullets": [
        "Compare NTP requirements carefully — frequent exam trap: **Actin = {{ATP}}**, **Microtubules = {{GTP}}**, **Intermediate filaments = NO nucleotide**!",
        "{{Actin}}: G-actin → dimer → trimer → filament. The plus ({{barbed}}) end grows faster than the minus ({{pointed}}) end (S08 p.41).",
        "{{Intermediate filaments}}: staggered antiparallel dimers → tetramers → about 8 protofilaments. Both ends are the same, so there is {{no polarity}} (S08 p.52).",
        "{{Microtubule}} = 13 protofilaments around a hollow center; {{β-tubulin}} is exposed at the plus end, α-tubulin at the minus end (S08 p.53–54)."
      ],
      "table": {
        "title": "Cytoskeleton Filaments Compared",
        "headers": [
          "Filament",
          "Subunit / Diameter",
          "NTP Needed",
          "Motors & Key Roles"
        ],
        "rows": [
          [
            "Microfilaments",
            "G-actin → F-actin (~7 nm)",
            "ATP",
            "Myosin · contraction, migration, microvilli, cytokinesis"
          ],
          [
            "Intermediate Filaments",
            "Keratin, vimentin, lamins (~10 nm)",
            "None",
            "No motor · tensile strength, desmosomes, nuclear lamina"
          ],
          [
            "Microtubules",
            "α/β-tubulin dimers (~25 nm)",
            "GTP",
            "Kinesin (+ end), Dynein (− end) · mitotic spindle, cilia (9+2)"
          ]
        ]
      }
    },
    {
      "title": "6. Actin Organization & Intermediate Filament Types",
      "cite": "S08 p.43–51",
      "bullets": [
        "Use the tissue to recall the intermediate filament; pathologists use the same logic to trace a tumor’s origin (application).",
        "{{α-Actinin}}: loose {{contractile bundle}}, so myosin fits in. {{Fimbrin}}: tight {{parallel bundle}}, so myosin is kept out (S08 p.47)."
      ],
      "tables": [
        {
          "title": "Actin cross-linkers",
          "headers": [
            "Protein",
            "Arrangement",
            "Where"
          ],
          "rows": [
            [
              "Fimbrin",
              "Tight bundle",
              "Intestinal microvilli"
            ],
            [
              "α-Actinin",
              "Wider bundle; leaves room for myosin",
              "Muscle contraction"
            ],
            [
              "Filamin",
              "Flexible network",
              "Cell support"
            ]
          ]
        },
        {
          "title": "Intermediate filaments by tissue",
          "headers": [
            "Filament",
            "Location"
          ],
          "rows": [
            [
              "Keratin",
              "Epithelial cells"
            ],
            [
              "Vimentin",
              "Connective tissue, muscle, glia"
            ],
            [
              "Neurofilament",
              "Nerve cells"
            ],
            [
              "Nuclear lamin",
              "Inner nuclear membrane of nucleated cells"
            ]
          ]
        }
      ]
    },
    {
      "title": "7. Dynamic Instability & Anticancer Microtubule Drugs",
      "cite": "S08 p.53–59",
      "bullets": [
        "Microtubules grow from the **MTOC (centrosome)** with minus (−) ends anchored and plus (+) ends radiating outward undergoing **dynamic instability**.",
        "Motor directions: **{{Kinesin}}** walks toward **plus (+) / cell periphery** (anterograde); **{{Dynein}}** walks toward **minus (−) / nucleus** (retrograde) & drives ciliary beating.",
        "Anticancer mitotic inhibitors: **{{Taxol (paclitaxel)}}** stabilizes microtubules (**blocks depolymerization**); **{{Vincristine / Vinblastine}}** bind tubulin (**block polymerization**) → G2/M arrest & apoptosis.",
        "MTOC = {{centrosome}} in most cells and {{basal body}} in cilia and flagella (S08 p.53).",
        "{{Colchicine}} (used in gout) also blocks tubulin assembly (S08 p.59, p.61)."
      ]
    },
    {
      "title": "8. What the Cytoskeleton Does",
      "cite": "S08 p.39, p.49, p.55–58",
      "bullets": [
        "{{Microfilaments}}: membrane shape, pseudopods, crawling and muscle contraction (S08 p.49).",
        "{{Microtubules}}: {{axonal transport}}, mitotic spindle, and sperm flagella (S08 p.55–58).",
        "{{Intermediate filaments}}: mechanical strength, not movement (S08 p.50)."
      ]
    }
  ],
  "L9": [
    {
      "title": "1. DNA Shape & the Genetic Code",
      "cite": "S09 p.4–11",
      "bullets": [
        "Bases sit {{inside}}, protected; the negative {{sugar–phosphate backbone}} is outside (S09 p.4).",
        "Proteins read DNA mostly in the {{major groove}}, where the pattern differs for each base pair: G–C reads {{AADH}} (A acceptor, D donor, H hydrogen). Minor groove G–C reads ADA in both directions (S09 p.5–7).",
        "{{Central dogma}}: DNA → (transcription) → mRNA → (translation) → protein. {{Reverse transcription}} goes RNA → DNA (S09 p.9).",
        "{{61 codons}} code for 20 amino acids; {{AUG}} starts; three codons stop. {{Met and Trp}} have only one codon each (S09 p.10).",
        "The code is nearly universal, so {{E. coli}} can make human insulin. Mitochondria use some different codons (S09 p.11)."
      ]
    },
    {
      "title": "2. Semi-Conservative DNA Replication & Core Enzymes",
      "cite": "S09 p.13–24",
      "bullets": [
        "DNA replicates **semi-conservatively** in the **5′ → 3′ direction** (reads template 3′ → 5′).",
        "**Leading strand**: continuous synthesis toward fork; **Lagging strand**: discontinuous **{{Okazaki fragments}}** joined by **DNA ligase**.",
        "Key enzymes: **Helicase** (unwinds duplex), **Topoisomerase** (relieves supercoiling), **Primase** (lays RNA primer), **DNA Polymerase** (5′→3′ synthesis + **{{3′→5′ exonuclease proofreading}}** to excise mismatches), **Telomerase** (extends ends of linear chromosomes).",
        "{{Semi-conservative}}: each new DNA has one parental and one new strand (S09 p.13–14).",
        "E. coli: ~5 million base pairs, one origin ({{oriC}}), replicated in {{both directions}} (S09 p.15).",
        "{{Single-strand binding proteins}} stop the strands rejoining and protect them from nucleases (S09 p.18).",
        "Okazaki steps: {{primase}} lays RNA → polymerase adds DNA → RNA is replaced with DNA → {{ligase}} joins the fragments (S09 p.20–21).",
        "Targets of antibiotics: bacterial {{topoisomerase}} (ciprofloxacin), DNA polymerase III and helicase (S09 p.22)."
      ]
    },
    {
      "title": "3. How Polymerase Fixes a Mistake",
      "cite": "S09 p.23–25",
      "bullets": [
        "A wrong pair, e.g. {{G–T}}, distorts the helix → {{3′→5′ exonuclease}} removes the wrong base → polymerase adds the correct one (S09 p.23–24).",
        "Proofreading removes the base just added at the {{growing 3′ end}}, so the daughter strand is corrected. In later E. coli mismatch repair, {{methylation}} marks the parental strand (answer not printed on S09 p.25; general knowledge)."
      ]
    },
    {
      "title": "4. Cell Cycle Phases & Checkpoints",
      "cite": "S09 p.31–35",
      "bullets": [
        "Sequence: **G₁** (growth, organelle duplication) → **S** (**DNA replication**) → **G₂** (prep for mitosis) → **M** (mitosis + cytokinesis), or exit to quiescent **G₀** (e.g., mature neurons).",
        "Three key checkpoints: **G₁/S (Restriction point)** — checks DNA integrity/growth factors; **G₂/M** — confirms complete DNA replication; **Spindle assembly checkpoint (M)** — confirms kinetochore attachment.",
        "{{G₁}} is usually the longest and most variable phase: hours to years. {{Tubulin}} is made in G₂ (S09 p.31–32).",
        "Heart and nerve cells stay in {{G₀}}; {{liver cells}} can re-enter the cycle with growth factors (S09 p.33).",
        "Checkpoint questions: G₁ — enough {{ATP}}? G₂ — all {{DNA replicated}}? M — all {{chromosomes aligned}}? (S09 p.35).",
        "{{Cell senescence}}: after a limited number of divisions, normal cells stop permanently, even when well nourished (S09 p.38)."
      ]
    },
    {
      "title": "5. Stages of Mitosis",
      "cite": "S09 p.28–30",
      "bullets": [
        "Order: {{PPMAT}} = Prophase, Prometaphase, Metaphase, Anaphase, Telophase, then cytokinesis."
      ],
      "table": {
        "title": "One key picture per stage",
        "headers": [
          "Stage",
          "What you see"
        ],
        "rows": [
          [
            "Prophase",
            "Chromosomes condense; nuclear envelope breaks down"
          ],
          [
            "Prometaphase",
            "Microtubules attach; centrosomes move to poles"
          ],
          [
            "Metaphase",
            "Chromosomes line up in the middle"
          ],
          [
            "Anaphase",
            "Chromatids pulled apart; cell lengthens"
          ],
          [
            "Telophase",
            "New nuclear envelopes; spindle disappears"
          ],
          [
            "Cytokinesis",
            "Cytoplasm divides into two cells"
          ]
        ]
      }
    },
    {
      "title": "6. Measuring the Cell Cycle by DNA Content",
      "cite": "S09 p.34",
      "bullets": [
        "In {{FACS}}, a fluorescent dye binds DNA, so brightness = amount of DNA.",
        "{{G₀/G₁}} peak = 1×; {{S}} = between; {{G₂/M}} peak = 2×."
      ]
    },
    {
      "title": "7. Cyclin–CDK Control & Tumor Suppressors",
      "cite": "S09 p.36–37",
      "bullets": [
        "{{CDKs (Cyclin-Dependent Kinases)}}: Ser/Thr kinase **enzymes** present at **relatively CONSTANT levels** across the cycle — inactive without a cyclin partner.",
        "{{Cyclins}}: regulatory proteins that **OSCILLATE** via timed synthesis and **ubiquitin–proteasome degradation** (G₁/S cyclins drive G₁→S; mitotic Cyclin B activates CDK1 for G₂→M).",
        "**{{Rb / E2F pathway}}**: active (hypophosphorylated) Rb binds E2F to block S-phase entry; Cyclin–CDK phosphorylates Rb → releases **E2F** → transcribes S-phase genes.",
        "**{{p53}}** (\"guardian of the genome\"): activated by DNA damage → induces **p21** (CDK inhibitor) for G₁ arrest, or triggers **apoptosis** if irreparable."
      ]
    },
    {
      "title": "8. Apoptosis vs. Necrosis",
      "cite": "S09 p.40–45",
      "bullets": [
        "{{Apoptosis}} (programmed cell death): active ATP-dependent process with cell shrinkage, chromatin condensation, PS flip, **apoptotic bodies** cleanly phagocytosed → **NO inflammation**.",
        "Two apoptotic pathways: **Intrinsic (mitochondrial)** — cellular stress → **cytochrome c** release → apoptosome → **Caspase-9 → 3**; **Extrinsic (death receptor)** — FasL/TNF → **Caspase-8 → 3**.",
        "{{Necrosis}}: accidental/acute injury → cell swelling, organelle rupture, membrane lysis → leaks intracellular contents → **strong inflammation**.",
        "{{Caspases}} have cysteine in the active site and cut after {{aspartic acid}}. They start as {{procaspases}} and activate each other in an irreversible cascade (S09 p.42–43).",
        "Some caspases cut {{nuclear lamin}} and free {{DNAse}} to cut DNA (S09 p.43).",
        "Intrinsic complex = cytochrome c + {{Apaf-1}} → procaspase-9. Extrinsic = {{Fas ligand}} from lymphocytes → procaspase-8 (S09 p.44–45)."
      ]
    }
  ],
  "L10": [
    {
      "title": "1. The Three Steps of Signaling",
      "cite": "S11 p.4, p.13, p.38",
      "bullets": [
        "{{Reception}} (ligand binds receptor) → {{transduction}} (signal converted and passed on) → {{response}}.",
        "The same ligand can give different responses, depending on the receptor and cell context (S11 p.19, p.39)."
      ]
    },
    {
      "title": "2. Seven Modes of Cell Signaling & Drug Terms",
      "cite": "S11 p.5–17",
      "bullets": [
        "{{Intracrine}}: acts **inside the same cell** without secretion (e.g., testosterone). {{Autocrine}}: **secreted** to act on the same cell’s surface receptor (e.g., tumor growth factors).",
        "{{Juxtacrine}}: direct contact via **gap junctions** (cardiac myocytes) or membrane ligands (T-cell CD40). {{Paracrine}}: local diffusion (e.g., VEGF, histamine). {{Synaptic}}: neurotransmitter across cleft. {{Endocrine}}: hormone via bloodstream (e.g., insulin).",
        "{{Agonist}} binds & activates receptor (ON); {{Antagonist}} binds & blocks endogenous ligand (OFF).",
        "{{Ligands}}: hormones, neurotransmitters, growth factors, cytokines, nutrients or drugs. Binding can be reversible or {{irreversible}} (S11 p.14–15).",
        "{{Synaptic}} signaling is a specialized form of paracrine signaling; {{VEGF}} is paracrine and grows new capillaries (S11 p.10–11)."
      ]
    },
    {
      "title": "3. Four Receptor Families by Speed",
      "cite": "S11 p.18–37",
      "bullets": [
        "Memory line: {{Ions in an instant, G in a second, Kinase in minutes, Nucleus in hours}}."
      ],
      "table": {
        "title": "Compare the families",
        "headers": [
          "Receptor",
          "How it works",
          "Speed",
          "Example"
        ],
        "rows": [
          [
            "Ligand-gated ion channel",
            "Opens a pore",
            "Milliseconds",
            "Nicotinic ACh receptor"
          ],
          [
            "GPCR",
            "G-protein and second messenger",
            "Seconds",
            "β-adrenergic receptor"
          ],
          [
            "Kinase-linked",
            "Dimerizes and phosphorylates",
            "Minutes",
            "Insulin receptor"
          ],
          [
            "Nuclear",
            "Changes gene transcription",
            "Hours",
            "Steroid receptors"
          ]
        ]
      }
    },
    {
      "title": "4. Ligand-Gated Ion Channels",
      "cite": "S11 p.20–22",
      "bullets": [
        "Also called {{ionotropic}} receptors; 4–5 subunits form a pore (S11 p.20).",
        "Ligand binds → channel opens → ions move → {{depolarization or hyperpolarization}} (S11 p.20–21).",
        "{{Nicotinic ACh receptor}}: five subunits; ACh binds at both {{α subunits}} → Na⁺ enters → depolarization (S11 p.22)."
      ]
    },
    {
      "title": "5. G-Protein Coupled Receptors (GPCRs)",
      "cite": "S11 p.23–28",
      "bullets": [
        "Largest receptor family: **7-transmembrane (7-TM) α-helices** coupled to heterotrimeric **Gαβγ** protein.",
        "Ligand binding → GDP exchanged for **GTP on Gα** → dissociates from Gβγ → modulates effector enzyme (rapid **seconds** response).",
        "**β-Adrenergic pathway**: Epinephrine/Noradrenaline → β-AR → **{{G_s → Adenylyl Cyclase → ↑cAMP → PKA}}** (heart ↑HR/contractility; airways β₂ bronchodilation via albuterol).",
        "**G_i**: inhibits adenylyl cyclase (↓cAMP). **G_q**: activates **PLC → IP₃** (releases ER Ca²⁺) + **DAG** (activates PKC)."
      ]
    },
    {
      "title": "6. Receptor Tyrosine Kinases (RTKs) — Insulin & Growth Factors",
      "cite": "S11 p.29–33",
      "bullets": [
        "Single-TM receptors with intrinsic intracellular **tyrosine kinase** domain. Ligand binding triggers **dimerization & cross-autophosphorylation**.",
        "**Insulin RTK pathway**: Insulin → IR → **IRS-1** → (a) **{{PI3K → Akt → GLUT4 translocation}}** (glucose uptake) & glycogen synthesis; (b) **{{Ras → Raf → MEK → ERK (MAPK)}}** (gene expression, cell growth).",
        "Phosphorylated tyrosines act as {{docking sites}} for three routes: {{MAPK/ERK}} (growth), {{PI3K/Akt}} (survival, metabolism) and {{STAT}} (cytokines) (S11 p.31)."
      ],
      "table": {
        "title": "GPCR (β-Adrenergic) vs. RTK (Insulin)",
        "headers": [
          "Feature",
          "GPCR (β-Adrenergic)",
          "RTK (Insulin)"
        ],
        "rows": [
          [
            "Transmembrane Domains",
            "7-TM helices",
            "1-TM (dimerizes)"
          ],
          [
            "Signal Mechanism",
            "G-protein → 2nd messenger (cAMP)",
            "Autophosphorylation → docking/kinase cascade"
          ],
          [
            "Typical Speed",
            "Rapid (seconds)",
            "Slower (minutes–hours; metabolic & gene)"
          ],
          [
            "Clinical Drug Example",
            "Albuterol (β₂ agonist) / β-blockers",
            "Insulin / tyrosine kinase inhibitors (TKIs)"
          ]
        ]
      }
    },
    {
      "title": "7. Nuclear Receptors & Signal Termination",
      "cite": "S11 p.34–42",
      "bullets": [
        "Lipophilic hormones (steroids, thyroid, **retinoic acid, calcitriol**) diffuse across plasma membrane → bind **intracellular/nuclear receptors** → directly regulate **gene transcription** (slow, sustained).",
        "Signal termination mechanisms: **intrinsic Gα GTPase** (GTP → GDP), **phosphodiesterases (PDEs)** breaking down cAMP, **protein phosphatases** removing phosphates, and **receptor internalization/desensitization** (β-arrestin)."
      ]
    },
    {
      "title": "8. Class I vs. Class II Nuclear Receptors",
      "cite": "S11 p.34–37",
      "bullets": [
        "Three domains: {{ligand-binding}}, {{DNA-binding}} and {{transactivation}} (S11 p.34)."
      ],
      "table": {
        "title": "Two classes",
        "headers": [
          "Feature",
          "Class I",
          "Class II"
        ],
        "rows": [
          [
            "Starts in",
            "Cytoplasm, held by heat shock proteins",
            "Nucleus, held by a corepressor"
          ],
          [
            "Works as",
            "Homodimer",
            "Heterodimer"
          ],
          [
            "Ligand",
            "Mainly endocrine, e.g. steroids",
            "Mainly lipids"
          ],
          [
            "After binding",
            "Leaves HSP → enters nucleus → DNA",
            "Corepressor leaves → coactivator joins"
          ]
        ]
      }
    },
    {
      "title": "9. Amplification & Cell Responses",
      "cite": "S11 p.39–47",
      "bullets": [
        "{{Amplification}}: one receptor → many cAMP → many PKA targets. {{Kinases}} add phosphate and {{phosphatases}} remove it (S11 p.39–42).",
        "{{Cross-talk}}: pathways affect one another, fine-tuning the result (S11 p.39).",
        "Responses: metabolism, gene expression, growth, {{apoptosis}}, immunity, inflammation, movement and stress protection (S11 p.43–45).",
        "Case: Ca²⁺ enters muscle → more Ca²⁺ leaves the SR → contraction. {{Calcium channel blockers}} reduce this → lower blood pressure (S11 p.46–47, for information)."
      ]
    }
  ],
  "L11": [
    {
      "title": "1. Fat-Soluble vs. Water-Soluble Vitamins",
      "cite": "S10 p.4–21",
      "bullets": [
        "{{Fat-soluble (A, D, E, K)}}: absorbed with dietary fats via **chylomicrons**, stored in liver/adipose → **toxicity risk** in excess (especially A & D); deficiency in fat malabsorption.",
        "{{Water-soluble (B-complex, C)}}: excreted in urine (low toxicity risk, need regular intake). B-groups act as **coenzymes**: energy-releasing (B1, B2, B3, B5, B7), hematopoietic (B9 folate, B12 cobalamin), amino acid metabolism (B6)."
      ]
    },
    {
      "title": "2. B Vitamins at a Glance",
      "cite": "S10 p.23–30",
      "bullets": [
        "{{Transamination}} = moving an amino group to a keto-acid to form a new amino acid (S10 p.25)."
      ],
      "table": {
        "title": "Name, active form and lack",
        "headers": [
          "Vitamin",
          "Active form / job",
          "When lacking"
        ],
        "rows": [
          [
            "B1 thiamine",
            "TPP for pyruvate dehydrogenase",
            "Beriberi; Wernicke–Korsakoff (chronic alcohol use)"
          ],
          [
            "B2 riboflavin",
            "FMN, FAD",
            "—"
          ],
          [
            "B3 niacin",
            "NAD⁺, NADP⁺",
            "—"
          ],
          [
            "B5 pantothenic acid",
            "Coenzyme A",
            "—"
          ],
          [
            "B6 pyridoxine",
            "PLP; transamination",
            "Microcytic anemia"
          ],
          [
            "B7 biotin",
            "Carboxylation (CO₂ transfer)",
            "—"
          ],
          [
            "B9 folate",
            "THF; carries one-carbon units",
            "Macrocytic anemia, neural tube defects"
          ],
          [
            "B12 cobalamin",
            "Keeps THF available; cell division",
            "Macrocytic (pernicious) anemia"
          ]
        ]
      }
    },
    {
      "title": "3. Vitamin A & Vitamin D (High-Yield Pathways)",
      "cite": "S10 p.6–16",
      "bullets": [
        "**{{Vitamin A}}**: **11-*cis* retinal + opsin = rhodopsin** (night vision); **retinoic acid** controls epithelial cell differentiation & gene expression. Stored in liver; travels bound to **RBP + transthyretin** (prevents glomerular filtration loss!). Deficiency → **night blindness (nyctalopia)**; Excess → hair loss, hepatomegaly, **teratogenicity**.",
        "**{{Vitamin D}}**: skin 7-dehydrocholesterol + UVB → D₃ (or diet D₂/D₃) → **LIVER 25-hydroxylase** → 25(OH)D₃ (main storage/lab form) → **KIDNEY 1α-hydroxylase** (activated by PTH) → active **{{1,25-(OH)₂D₃ (Calcitriol)}}** → induces intestinal **Calbindin** (↑Ca²⁺ absorption) & bone mineralization.",
        "Deficiency / **Chronic Kidney Disease (CKD)** → **rickets** (children) / **osteomalacia** (adults); Excess → hypercalcemia & kidney stones.",
        "{{β-Carotene}} (vegetables) → retinal → retinol; {{retinyl ester}} (animal food) → retinol. Liver stores retinyl ester (S10 p.7).",
        "Light turns {{11-cis retinal → all-trans retinal}}, which separates from opsin; it is then recycled (S10 p.8).",
        "Lack of A also {{keratinizes the cornea}} → vision loss (S10 p.10). Adult RDA: 700 μg (F), 900 μg (M) (S10 p.10).",
        "{{D₂}} mainly from plants; {{D₃}} from animals and skin. Both are inactive until hydroxylated twice. RDA 15–20 μg (S10 p.12–15)."
      ]
    },
    {
      "title": "4. Fat-Soluble Vitamin Summary",
      "cite": "S10 p.10–21",
      "bullets": [
        "All four need dietary fat to be absorbed; the slides cover A, D and K in detail."
      ],
      "table": {
        "title": "Too little or too much",
        "headers": [
          "Vitamin",
          "Main job",
          "Too little",
          "Too much"
        ],
        "rows": [
          [
            "A",
            "Vision, epithelial differentiation",
            "Night blindness, keratinized cornea",
            "Hair loss, dry skin, liver enlargement, fetal defects"
          ],
          [
            "D",
            "Raises calcium, mineralizes bone",
            "Rickets, fractures",
            "Hypercalcemia, weakness, kidney stones"
          ],
          [
            "K",
            "Activates factors II, VII, IX, X",
            "Bleeding, especially newborns",
            "Very rare"
          ]
        ]
      }
    },
    {
      "title": "5. Vitamins E, K, C & B12",
      "cite": "S10 p.17–20, p.29–31, p.35",
      "bullets": [
        "**Vitamin E**: lipid-phase **antioxidant** protecting membrane PUFAs from free-radical peroxidation.",
        "**Vitamin K**: cofactor for **γ-carboxylation** of clotting factors **{{II, VII, IX, X}}** (+ proteins C & S). Antagonized by **warfarin**.",
        "**Vitamin C**: cofactor for **prolyl/lysyl hydroxylase** stabilizing collagen triple helix (deficiency → **scurvy**); enhances non-heme iron absorption.",
        "**Vitamin B12**: requires **{{Intrinsic Factor (IF)}}** from gastric parietal cells for ileal absorption; deficiency → **megaloblastic (pernicious) anemia** + neuropathy.",
        "{{K₁}} from green vegetables; {{K₂}} from gut bacteria. {{VKOR}} recycles vitamin K and is the enzyme blocked by warfarin (S10 p.17–19).",
        "Newborns have a {{sterile intestine}} and little vitamin K → one {{vitamin K injection}} prevents hemorrhage. Antibiotics can also cause lack (S10 p.20).",
        "{{B12 route}}: R-protein protects it in the stomach → pancreatic proteases remove R-protein in the duodenum → {{intrinsic factor}} binds → {{ileum}} absorbs (S10 p.31).",
        "B12 is only in {{animal foods}}, so strict vegans need supplements. Gastrectomy or autoimmune loss of parietal cells → {{pernicious anemia}} (S10 p.29–30)."
      ]
    },
    {
      "title": "6. Folate, DNA & Two Kinds of Anemia",
      "cite": "S10 p.26–28",
      "bullets": [
        "Folate → {{THF}} takes one-carbon units from {{serine, glycine, histidine}} to build amino acids, purines and pyrimidines (S10 p.26).",
        "No folate or B12 → DNA cannot be made → cells grow but do not divide → {{megaloblasts}} (S10 p.27).",
        "{{Neural tube defects}}: spina bifida (spine) and anencephaly (skull and brain) (S10 p.28)."
      ],
      "table": {
        "title": "Use MCV to decide",
        "headers": [
          "Type",
          "MCV",
          "Lack of",
          "Problem"
        ],
        "rows": [
          [
            "Microcytic",
            "Low",
            "Iron, B6, vitamin C",
            "Hemoglobin synthesis"
          ],
          [
            "Macrocytic",
            "High",
            "B9, B12",
            "DNA synthesis"
          ]
        ]
      }
    },
    {
      "title": "7. Essential Minerals & Iron Homeostasis",
      "cite": "S10 p.32–38",
      "bullets": [
        "Iron absorption in duodenum: Fe³⁺ reduced to **Fe²⁺** → enters enterocyte via **DMT1** → stored as **ferritin** OR exported via **{{ferroportin}}** → carried in blood by **transferrin**.",
        "**{{Hepcidin}}** (secreted by liver when iron stores/inflammation are high): binds and **degrades ferroportin** → blocks intestinal iron export. Loss-of-function → **hereditary hemochromatosis** (iron overload).",
        "Other key minerals: **Ca²⁺** (bone, coagulation, signaling), **I⁻** (thyroid T₃/T₄), **Zn²⁺** (enzyme cofactor, wound healing), **Cu²⁺** (cytochrome c oxidase, lysyl oxidase).",
        "About {{90%}} of iron needs come from recycled red cells (by {{splenic macrophages}}) and 10% from diet (S10 p.33, p.37).",
        "{{Heme iron}} (animal, Fe²⁺): heme carrier protein → heme oxygenase frees Fe²⁺. {{Non-heme}} (plant, Fe³⁺): duodenal cytochrome b + {{vitamin C}} → Fe²⁺ → DMT1 (S10 p.34–35).",
        "In blood Fe²⁺ is oxidized and travels as {{Fe³⁺ on transferrin}}; stored as Fe³⁺ in {{ferritin}} (S10 p.34)."
      ]
    },
    {
      "title": "8. Iron Deficiency vs. Overload",
      "cite": "S10 p.33, p.37–38",
      "bullets": [
        "Iron is used in {{hemoglobin, myoglobin}}, cytochromes (complex III) and {{iron–sulfur proteins}} (complex I) (S10 p.33)."
      ],
      "table": {
        "title": "Read transferrin saturation",
        "headers": [
          "State",
          "Saturation",
          "Cause",
          "Result"
        ],
        "rows": [
          [
            "Deficiency",
            "Below 20%",
            "Low intake or blood loss",
            "Microcytic anemia"
          ],
          [
            "Overload",
            "Above 50%",
            "Hepcidin or ferroportin mutation; repeated transfusion; hemolysis",
            "Deposits in liver, heart and endocrine organs"
          ]
        ]
      }
    }
  ],
  "L12": [
    {
      "title": "1. What Blood Does",
      "cite": "S12 p.5",
      "bullets": [
        "{{Transport}}: gases, nutrients, waste and hormones.",
        "{{Regulation}}: temperature, pH and water balance.",
        "{{Protection}}: white cells fight infection; clotting stops bleeding."
      ]
    },
    {
      "title": "2. Blood Composition, Hematopoiesis & ABO/Rh Typing",
      "cite": "S12 p.6–15",
      "bullets": [
        "Centrifuged blood: **Plasma (~55%)**, **Buffy coat (<1%: WBCs + platelets)**, **Erythrocytes/RBCs (~45% = hematocrit)**.",
        "Plasma (~92% water, ~7% proteins): **Albumin** (oncotic pressure & carrier), **Globulins** (antibodies/transport), **Fibrinogen** (clotting).",
        "**Hematopoiesis** occurs mainly in **red bone marrow**; **EPO** (from kidney) drives erythropoiesis. Mature RBCs are anucleate **biconcave discs** (~120-day lifespan).",
        "**ABO & Rh(D)**: **O** = universal RBC donor (no A/B Ag); **AB** = universal RBC recipient (no anti-A/B Ab). **Rh−** individuals lack natural anti-D until sensitized → **cross-match** before transfusion.",
        "{{Red marrow}} (ribs, pelvis, sternum, vertebrae) makes blood; {{yellow marrow}} (long-bone shafts) stores fat (S12 p.9).",
        "{{Low albumin}} suggests chronic liver disease or kidney damage (S12 p.7)."
      ]
    },
    {
      "title": "3. Who Can Receive Which Red Cells?",
      "cite": "S12 p.11–15",
      "bullets": [
        "{{Antigen}} on red cells decides the blood group; {{antibody}} in plasma decides what cannot be received (S12 p.12).",
        "Wrong blood: recipient antibodies bind donor red cells → {{acute hemolytic transfusion reaction}} (S12 p.11–12).",
        "Before transfusion: {{type}} ABO and Rh → {{cross-match}} recipient plasma with donor red cells → screen donor for infection and antibodies (S12 p.15).",
        "{{Hemolytic disease of the newborn}}: an Rh− mother exposed to D antigen makes anti-D; the IgG crosses the placenta and destroys a later Rh+ baby’s red cells (listed as an objective on S12 p.4; mechanism added from general knowledge)."
      ],
      "table": {
        "title": "Red cell transfusion",
        "headers": [
          "Group",
          "Antigen",
          "Plasma antibody",
          "Can receive"
        ],
        "rows": [
          [
            "A",
            "A",
            "Anti-B",
            "A, O"
          ],
          [
            "B",
            "B",
            "Anti-A",
            "B, O"
          ],
          [
            "AB",
            "A and B",
            "None",
            "A, B, AB, O"
          ],
          [
            "O",
            "None",
            "Anti-A and anti-B",
            "O only"
          ],
          [
            "Rh+",
            "D",
            "None",
            "Rh+, Rh−"
          ],
          [
            "Rh−",
            "No D",
            "Anti-D only after exposure",
            "Rh− only"
          ]
        ]
      }
    },
    {
      "title": "4. Three-Step Hemostasis & Fibrinolysis",
      "cite": "S12 p.18–30",
      "bullets": [
        "1. **Vascular spasm**: immediate smooth muscle constriction (endothelin + neural reflex).",
        "2. **Platelet plug formation**: **platelets** (cell fragments from megakaryocytes) **adhere** to exposed collagen via **{{vWF}}** → **activate** (release ADP, serotonin, **TXA₂**) → **aggregate** into temporary plug.",
        "3. **Coagulation (secondary hemostasis)**: intrinsic + extrinsic pathways converge at **Factor X → Thrombin (IIa) → Fibrinogen → cross-linked {{fibrin mesh}}**.",
        "**Fibrinolysis**: **{{plasmin}}** (from plasminogen via tPA) dissolves healed clots. Clinical: **DVT** (immobility, injury, pregnancy) diagnosed via **D-dimer + venous ultrasound**; treated with anticoagulants (**warfarin, rivaroxaban**).",
        "{{Endothelin}}, serotonin and noradrenaline cause the first vascular spasm, which slows but does not stop bleeding (S12 p.19).",
        "Healthy endothelium releases {{NO and PGI₂}}, so platelets do not stick (S12 p.20).",
        "ADP {{recruits}} platelets; TXA₂ and serotonin increase spasm and aggregation → {{positive feedback}} (S12 p.23)."
      ]
    },
    {
      "title": "5. Coagulation in Three Phases",
      "cite": "S12 p.24–28",
      "bullets": [
        "1) Intrinsic and extrinsic pathways → {{prothrombin activator}} → 2) prothrombin → {{thrombin}} → 3) fibrinogen → {{fibrin}}, then cross-linked.",
        "After prothrombin activator forms, a clot appears in {{10–15 seconds}} (S12 p.25).",
        "Breakdown: endothelial {{tPA}} turns plasminogen into {{plasmin}}, which cuts fibrin. It starts in minutes and finishes over days to weeks (S12 p.27–28)."
      ],
      "table": {
        "title": "Two ways to start",
        "headers": [
          "Pathway",
          "Trigger",
          "Where factors are"
        ],
        "rows": [
          [
            "Intrinsic",
            "Negatively charged surface, e.g. collagen",
            "In blood"
          ],
          [
            "Extrinsic",
            "Tissue factor",
            "Outside blood, on smooth muscle and fibroblasts"
          ]
        ]
      }
    },
    {
      "title": "6. Clotting Disorders: DVT & von Willebrand Disease",
      "cite": "S12 p.17, p.29–31",
      "bullets": [
        "DVT causes ({{Virchow’s triad}}, name added): {{hypercoagulability, endothelial damage, venous stasis}} (S12 p.29).",
        "Risks: immobility, leg injury, long travel, pregnancy, oral contraceptives, intravascular devices, obesity and cancer (S12 p.29).",
        "Signs: {{one swollen}}, warm, red, painful leg; worse walking and better raised (S12 p.30).",
        "Tests: {{D-dimer}} and leg {{venous ultrasound}}. Treatment: {{anticoagulants}}; advanced cases may need catheter-directed thrombolysis (S12 p.30).",
        "{{Von Willebrand disease}}: low or faulty vWF → poor platelet adhesion → nosebleeds, easy bruising, heavy periods. Treatment: desmopressin or vWF concentrate (an objective on S12 p.17, but not explained in the slides; general knowledge)."
      ]
    },
    {
      "title": "7. Innate Immunity & Phagocytosis",
      "cite": "S12 p.38–44",
      "bullets": [
        "Rapid, non-specific, **NO immunological memory**: physical/chemical barriers, complement, **neutrophils** (first responders), **macrophages** (APC + phagocytosis), **eosinophils** (parasites/allergy), **basophils/mast cells** (histamine), **NK cells** (induce **apoptosis** in virus-infected & tumor cells).",
        "Phagocytosis in 5 steps: {{attach}} → {{engulf}} (phagosome) → {{fuse}} with lysosome (phagolysosome) → {{digest}} (residual body) → {{exocytosis}} of waste (S12 p.41).",
        "{{First line}}: skin, mucous membranes, cilia, stomach acid, and enzymes in tears, saliva and sweat. {{Second line}}: neutrophils, macrophages, NK cells (S12 p.39–40).",
        "Macrophages use {{pattern recognition receptors}} such as toll-like receptors to detect microbial patterns such as {{LPS}} (S12 p.41).",
        "{{Extravasation}}: white cells leave the blood to reach infected tissue. {{Monocytes}} become macrophages in tissue (S12 p.42, p.44)."
      ]
    },
    {
      "title": "8. Innate vs. Adaptive Immunity",
      "cite": "S12 p.38, p.45",
      "bullets": [
        "Both work together: macrophages digest pathogens and can present antigen to T cells."
      ],
      "table": {
        "title": "Quick comparison",
        "headers": [
          "Feature",
          "Innate",
          "Adaptive"
        ],
        "rows": [
          [
            "Present",
            "From birth",
            "After exposure"
          ],
          [
            "Speed",
            "Fast",
            "Slow (days)"
          ],
          [
            "Target",
            "Non-specific",
            "Specific antigen"
          ],
          [
            "Memory",
            "No",
            "Yes"
          ],
          [
            "Main parts",
            "Barriers, phagocytes, NK cells",
            "T cells, B cells, antibodies"
          ]
        ]
      }
    },
    {
      "title": "9. Adaptive Immunity: T Cells, B Cells & Antibodies",
      "cite": "S12 p.45–48",
      "bullets": [
        "Slower initial onset, antigen-specific, generates **immunological memory**.",
        "**Humoral (B cells → plasma cells)**: secrete antibodies (**{{IgG}}** most abundant, crosses placenta; **IgA** mucosal/breast milk; **IgM** first response pentamer; **IgE** allergy/parasites; **IgD** BCR).",
        "**Cell-mediated (T cells)**: **CD4⁺ Helper T cells** (recognize **MHC II** on APCs; coordinate immune response) and **CD8⁺ Cytotoxic T cells** (recognize **MHC I** on all nucleated cells; kill infected/tumor cells).",
        "{{Antibody}} = Y shape: two {{Fab}} arms bind antigen; the {{Fc}} stem activates host defense (S12 p.48).",
        "IgG {{opsonizes}} pathogens and is the only class to cross the placenta; IgE triggers {{mast cell}} degranulation (S12 p.48)."
      ]
    },
    {
      "title": "10. Allergy & Acute Asthma",
      "cite": "S12 p.49–52",
      "bullets": [
        "{{Allergy}} = immune overreaction to a harmless {{allergen}} (S12 p.49).",
        "{{Acute asthma}}: reversible airway inflammation and narrowing that can become life-threatening (S12 p.49).",
        "Features: dry cough worse at {{night}}, end-expiratory {{wheeze}}, breathlessness, chest tightness (S12 p.51).",
        "Diagnosis: {{spirometry}} with bronchodilator response. Treatment: {{β₂ agonist}} (albuterol) relaxes airway smooth muscle (S12 p.51)."
      ]
    }
  ]
};
