// MEDF1010 Health Sciences I — Comprehensive Slide-Grounded Lecture Notes (L1–L12)
// Structured with slide citations, {{cloze}} key terms, comparison tables & clinical pearls.

export const LECTURE_SECTIONS = {
  "L1": [
    {
      "title": "1. Atoms, Compounds & Bonds",
      "cite": "S01 p.15–20",
      "intro": "Everything in this course is built from a few elements and held together by a few kinds of bond, so start there.",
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
      "title": "2. Water & Weak Forces",
      "cite": "S01 p.20–21",
      "intro": "Life happens in water. One bent, polar molecule explains most of the weak forces that shape cells.",
      "heads": {
        "0": "Why water is special",
        "2": "Forces that hold biomolecules"
      },
      "bullets": [
        "Water (H₂O) is a bent **polar molecule** (bond angle ~104.5°) with partial negative charge (δ−) on oxygen and partial positive charges (δ+) on hydrogens → forms up to **4 transient {{hydrogen bonds}}** per molecule.",
        "{{Hydrogen bond}} network gives water high specific heat capacity, high heat of vaporization (sweat cooling), cohesion/surface tension, and lower solid density (ice floats).",
        "Non-covalent forces stabilizing biomolecules: {{hydrogen bonds}}, {{ionic (electrostatic) interactions}}, {{van der Waals forces}}, and the {{hydrophobic effect}}.",
        "{{Amphipathic molecules}} (e.g., phospholipids, fatty acids, bile salts) self-assemble into micelles, bilayers, or liposomes driven by entropy gain when water is released from nonpolar surfaces."
      ]
    },
    {
      "title": "3. Water Splits: Protons & pH",
      "cite": "S01 p.22–23",
      "intro": "Water also breaks apart a little, and the protons it releases are what pH measures.",
      "bullets": [
        "Auto-ionization of water: H₂O ⇌ H⁺ + OH⁻; ion product constant {{K_w = [H⁺][OH⁻] = 10⁻¹⁴ M²}} at 25°C (neutral pH = 7.0).",
        "pH is logarithmic: **pH = −log₁₀[H⁺]**, so a **1-unit drop in pH = 10-fold rise in [H⁺]**.",
        "{{Proton hopping (Grotthuss mechanism)}}: H⁺ jumps rapidly along hydrogen-bonded chains of water molecules by swapping covalent and H-bonds — far faster than Na⁺ or K⁺ ionic diffusion."
      ]
    },
    {
      "title": "4. Weak Acids & Buffers",
      "cite": "S01 p.24–25",
      "intro": "Cells tolerate only small pH changes. Weak acids and their partners absorb the extra H⁺.",
      "heads": {
        "0": "What a buffer does",
        "2": "Buffers in the body"
      },
      "bullets": [
        "A {{buffer}} resists pH change when acid or base is added (S01 p.24).",
        "{{Henderson–Hasselbalch equation}}: **pH = pKₐ + log₁₀([A⁻] / [HA])**. Buffering capacity is maximal when **pH ≈ pKₐ** (±1 pH unit).",
        "{{Open bicarbonate buffer system}}: CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻ (effective pKₐ ≈ **6.1**).",
        "It still holds blood pH at **7.35–7.45** because both ends are open: lungs blow off CO₂ (respiratory compensation), and kidneys {{reabsorb or excrete}} HCO₃⁻ and regulate H⁺ (metabolic compensation) (S01 p.24).",
        "Other physiological buffers: {{phosphate buffer}} (H₂PO₄⁻/HPO₄²⁻, pKₐ ≈ 6.8 — major intracellular & urinary buffer) and {{protein/hemoglobin buffers}} (histidine imidazole side chain, pKₐ ≈ 6.0)."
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
      "title": "5. When Blood pH Goes Wrong",
      "cite": "S01 p.15, p.24–25",
      "intro": "The same equation predicts what happens when a lung, kidney or stomach problem pushes it to one side.",
      "bullets": [
        "{{Acidemia}} (blood pH < 7.35): CNS depression, coma; {{alkalemia}} (pH > 7.45): neuromuscular hyperexcitability, tetany.",
        "Normal blood keeps acid to bicarbonate at about {{1 : 20}}. Retained CO₂ (e.g. severe {{asthma}}) pushes the equation toward H⁺ and the ratio falls → acidosis (S01 p.25).",
        "In **diabetic ketoacidosis (DKA)**, keto-acids consume HCO₃⁻ → metabolic acidosis → chemoreceptors stimulate deep rapid breathing (**Kussmaul respiration**) to expel CO₂ and shift equilibrium left.",
        "{{Vomiting}} loses H⁺ and Cl⁻. With less Cl⁻, blood keeps another negative ion, {{HCO₃⁻}} → {{hypochloremic metabolic alkalosis}} (extra note on hypochloremic alkalosis)."
      ]
    },
    {
      "title": "6. Macromolecules & Carbohydrates",
      "cite": "S01 p.15, p.24–25, p.27–30",
      "intro": "With atoms, water and pH in place, move up to the large molecules. Most are chains made by removing water.",
      "heads": {
        "0": "Four classes",
        "1": "Carbohydrates"
      },
      "bullets": [
        "Four classes of macromolecules built by **condensation (dehydration)** and broken by **hydrolysis**: proteins (amino acids), carbohydrates (monosaccharides), lipids (fatty acids/glycerol — non-polymeric), and nucleic acids (nucleotides).",
        "General formula {{Cₙ(H₂O)ₙ}}, C:H:O = {{1:2:1}} for simple sugars (S01 p.27).",
        "Dietary sugars are digested to monosaccharides, then oxidized for energy, finishing in {{mitochondria}} (S01 p.30).",
        "{{Cellulose}} = straight, tough fibers for plant support. {{Glycogen}} = branched glucose store in liver and muscle (S01 p.29)."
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
      "title": "7. Proteins & Misfolding",
      "cite": "S01 p.32–37",
      "intro": "Sugars mainly store energy and give support. Proteins do most of the work, and their shape decides what they can do.",
      "bullets": [
        "{{20 amino acids}} share an amino group and a carboxyl group and differ in the {{R group}}; condensation joins them by {{peptide bonds}} (S01 p.32).",
        "Structure: {{1°}} sequence → {{2°}} α-helix or β-sheet → {{3°}} 3D fold → {{4°}} two or more chains (S01 p.34–35).",
        "Gene or environmental fault → **misfolded protein** → {{aggregation}} → wrong location and inflammation. Examples: {{Alzheimer’s, Huntington’s and Parkinson’s}} diseases (S01 p.36)."
      ]
    },
    {
      "title": "8. Lipids & Fatty Acids",
      "cite": "S01 p.39–45",
      "intro": "Lipids are the exception: they are not polymers, and they avoid water.",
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
      "title": "9. Nucleic Acids",
      "cite": "S01 p.47–54",
      "intro": "The last class stores the instructions for making the proteins.",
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
      "intro": "Begin with the jobs. The rest of the lecture explains how a chain of amino acids can do them.",
      "bullets": [
        "Proteins act as {{enzymes}}, membrane transporters, motors, {{receptors}} and hormones (S02 p.4).",
        "{{Insulin}}: 51 amino acids, two chains joined by {{disulfide bonds}}, made by pancreatic β-cells to control blood glucose after meals (S02 p.5)."
      ]
    },
    {
      "title": "2. Amino Acids: The Building Blocks",
      "cite": "S02 p.6–13",
      "intro": "All twenty share one backbone. Only the side chain differs, and it decides where each one sits.",
      "heads": {
        "0": "Shared structure",
        "3": "Grouped by side chain"
      },
      "bullets": [
        "All 20 proteinogenic α-amino acids share a central α-carbon bonded to −NH₃⁺, −COO⁻, −H, and a unique **R-group** (contains C, H, O, N, and sometimes S — **no phosphorus**).",
        "All except {{glycine}} (R = H) are chiral (**L-enantiomers** in human proteins).",
        "{{L}} = laevus, left; {{D}} = dexter, right. They are mirror images; the body uses the L-form (S02 p.7).",
        "{{Nonpolar/hydrophobic}}: Gly, Ala, Val, Leu, Ile, Met, Pro, Phe, Trp. {{Polar uncharged}}: Ser, Thr, Cys, Asn, Gln, Tyr.",
        "{{Acidic (negatively charged at pH 7.4)}}: Asp, Glu. {{Basic (positively charged at pH 7.4)}}: Lys, Arg, His (imidazole pKₐ ≈ 6.0 — acts as physiological buffer).",
        "Location follows chemistry: {{nonpolar}} side chains face membrane interiors or protein cores; {{polar and charged}} ones face water (S02 p.10–12)."
      ]
    },
    {
      "title": "3. Charge, pH & Isoelectric Point",
      "cite": "S02 p.15–17",
      "intro": "Amino and carboxyl groups gain or lose H⁺, so the charge of an amino acid depends on the pH around it.",
      "bullets": [
        "At physiological pH, free amino acids exist predominantly as dipolar {{zwitterions}} (net charge = 0 when pH = pI).",
        "More H⁺ around (low pH) → amino acid becomes {{positive}}; more OH⁻ (high pH) → {{negative}} (S02 p.15).",
        "{{Isoelectric point (pI)}}: average of the two pKₐ values flanking the neutral species. At pH < pI, net charge is **positive**; at pH > pI, net charge is **negative**.",
        "Therapeutic antibodies often have {{pI 8–9}}, above blood pH 7.4, so they carry a {{positive charge}} and are attracted to the {{negative}} outer cell surface (S02 p.17)."
      ]
    },
    {
      "title": "4. Measuring Protein with UV Light",
      "cite": "S02 p.18",
      "intro": "Side chains have one more useful property: the aromatic ones absorb UV light.",
      "bullets": [
        "{{Tyrosine and tryptophan}} absorb strongly at {{280 nm}} because of aromatic rings; {{phenylalanine}} absorbs near 260 nm.",
        "Protein concentration is found by comparing a sample’s absorbance with {{known standards}}."
      ]
    },
    {
      "title": "5. From Chain to Shape: Four Levels",
      "cite": "S02 p.15–17, p.20–33",
      "intro": "Now join the amino acids. Each level of structure is built on the one before.",
      "heads": {
        "0": "The bond and 1°",
        "2": "2° structure",
        "5": "3° structure",
        "7": "4° structure"
      },
      "bullets": [
        "{{Peptide bond}} (amide linkage, −CO−NH−): partial double-bond character from resonance → **rigid, planar, typically *trans*** configuration.",
        "**1° (Primary)**: linear amino acid sequence, numbered {{N-terminus → C-terminus}}. It is set by the {{gene}} and encoded by mRNA, not random assembly, and determines all higher-order folding (S02 p.21–22).",
        "**2° (Secondary)**: local backbone H-bonding — {{α-helix}} (3.6 residues/turn, *i* → *i*+4 H-bonds; **disrupted by Pro** [rigid ring, no amide H], Gly [too flexible], bulky Trp/Tyr/Phe, or like charges at *i* and *i*+4) and {{β-pleated sheet}} (parallel vs antiparallel strands).",
        "{{MALEK}} (Met, Ala, Leu, Glu, Lys) favours α-helices. {{P and G}} are helix breakers, often found in {{β-turns}} (S02 p.28).",
        "In β-strands, R groups alternate {{above and below}} the backbone. {{Antiparallel}} strands run in opposite directions (S02 p.26).",
        "**3° (Tertiary)**: overall 3D fold of a single polypeptide stabilized by the **hydrophobic core**, H-bonds, ionic salt bridges, van der Waals forces, and covalent disulfide bonds.",
        "{{Cysteine}} (−SH thiol) oxidizes to form covalent **{{disulfide bonds}}** (S–S, cystine) that stabilize extracellular/secreted protein 3D folds. {{Methionine}} has sulfur (thioether) but **cannot** form disulfide bonds.",
        "**4° (Quaternary)**: assembly of multiple folded subunits (e.g., Hemoglobin α₂β₂, collagen triple helix).",
        "{{Homomeric}} = identical subunits; {{heteromeric}} = different subunits. Hemoglobin α₂β₂ is heteromeric (S02 p.33)."
      ]
    },
    {
      "title": "6. Why the Fold Matters",
      "cite": "S02 p.30–38",
      "intro": "A correct fold gives a protein its solubility, its strength or its active site. Lose the fold and you lose the function.",
      "heads": {
        "0": "What folding achieves",
        "2": "Long or compact",
        "4": "Losing and helping the fold"
      },
      "bullets": [
        "Folding hides {{nonpolar}} side chains inside and leaves {{polar}} ones outside, so the protein suits watery blood and cytosol (S02 p.32).",
        "The fold also creates the {{active site}} where an enzyme binds its substrate (S02 p.32).",
        "{{Fibrous}} = long, repetitive structure; {{globular}} = compact fold (S02 p.30).",
        "{{Collagen}}: fibrous structural protein; repeating **Gly–X–Y** motif (X often Pro, Y often **hydroxyproline/hydroxylysine** requiring **Vitamin C**). Failure → scurvy (fragile vessels, bleeding gums).",
        "**Protein denaturation** (heat, extreme pH, urea) breaks non-covalent bonds (and reducing agents like β-ME break S–S bonds) while preserving 1° sequence. {{Molecular chaperones}} (e.g., Hsp70) assist proper folding."
      ]
    },
    {
      "title": "7. When Folding Goes Wrong: Sickle Cell & Prions",
      "cite": "S02 p.30–38",
      "intro": "Two diseases show the rule from both sides: one starts with a changed sequence, the other with a changed shape.",
      "heads": {
        "0": "Sickle cell disease",
        "2": "Prion disease"
      },
      "bullets": [
        "{{Hemoglobin (HbA, α₂β₂)}}: tetrameric O₂ carrier; **Sickle Cell Anemia (HbS)** = single β-globin point mutation **{{Glu6 → Val6}}** (hydrophilic → hydrophobic) → sticky hydrophobic patch in deoxy-HbS → polymerizes into rigid fibers → sickled RBCs, hemolysis & vaso-occlusive crisis.",
        "Sickle cell: only the {{β subunit}} is abnormal. HbS aggregates → sickled cells carry less oxygen and block small vessels (S02 p.35).",
        "{{Prion}} = proteinaceous infectious particle, not a bacterium, virus or parasite. PrPᶜ on neurons normally aids adhesion and protects against oxidative stress (S02 p.36–37).",
        "{{Prion diseases (CJD)}}: infectious protein misfolding where normal α-helix-rich **PrPᶜ** converts to β-sheet-rich **PrPˢᶜ** aggregates resistant to proteases.",
        "Eating infected cattle brain or spinal cord brings in **PrPˢᶜ**, which converts normal PrPᶜ → neuron death and “sponge-like” holes: {{spongiform encephalopathy}} (S02 p.36–38)."
      ]
    }
  ],
  "L3": [
    {
      "title": "1. How an Enzyme Speeds Up a Reaction",
      "cite": "S03 p.3–17",
      "intro": "An enzyme lowers the barrier to a reaction. Start with that idea and the pocket where it happens.",
      "heads": {
        "0": "The barrier",
        "2": "The active site"
      },
      "bullets": [
        "Enzymes accelerate reaction rates by **lowering {{activation energy (ΔG‡ / Eₐ)}}** and stabilizing the **transition state** — they do **NOT** change ΔG or equilibrium constant (K_eq).",
        "{{Binding energy}} released by weak enzyme–substrate interactions helps pay for the transition state (S03 p.17).",
        "{{Active site}}: a small cleft built from amino acids far apart in the sequence but close together after folding (S03 p.7).",
        "Active site models: **Lock-and-Key** (rigid complementarity) vs. **{{Induced Fit}}** (conformational change upon substrate binding optimizes transition-state stabilization).",
        "Specificity varies: {{urease and catalase}} accept one substrate; {{serine proteases}} (trypsin, chymotrypsin, elastase) each favour different peptide bonds (S03 p.6)."
      ]
    },
    {
      "title": "2. Enzyme Classes & Units",
      "cite": "S03 p.4–11",
      "intro": "Enzymes are sorted by the job they do and measured by how fast they do it.",
      "bullets": [
        "**Seven** enzyme classes; each enzyme has a four-part code, e.g. hexokinase 2.7.1.1. Translocases were added in 2018 (S03 p.5).",
        "{{1 IU}} = 1 µmol substrate converted per minute. {{1 katal}} = 1 mol per second, so 1 IU ≈ 16.7 nkat. {{Specific activity}} = IU per mg protein (S03 p.4)."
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
      "title": "3. Helpers: Cofactors, Coenzymes & Vitamins",
      "cite": "S03 p.3–17",
      "intro": "Many enzymes cannot work alone, which is why lacking a vitamin or mineral causes disease.",
      "heads": {
        "0": "Names for helpers",
        "2": "Vitamins and minerals"
      },
      "bullets": [
        "{{Apoenzyme}} (inactive protein only) + {{cofactor}} (metal ion or organic {{coenzyme}}, often vitamin-derived) = active **{{holoenzyme}}**.",
        "On these slides {{coenzyme}} = organic helper; {{cofactor}} = inorganic ion (Ca²⁺, Fe, Cu, Mn). A tightly bound helper is a {{prosthetic group}} (S03 p.8).",
        "Most **B vitamins** matter because the body converts them into helper molecules for enzymes.",
        "{{Vitamin B6}} carries amino groups in amino acid metabolism; need rises with protein intake. Lack → neurologic symptoms and anemia (S03 p.9–10).",
        "Mineral lack also causes disease: {{iron → anemia}}, {{iodine → goiter}} (S03 p.11)."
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
      "title": "4. Enzyme Kinetics: V_max, K_m & k_cat",
      "cite": "S03 p.19–44",
      "intro": "Add more substrate and the reaction speeds up, until every enzyme is busy. Two numbers describe that curve.",
      "heads": {
        "0": "The curve",
        "4": "The straight-line version",
        "5": "What K_m and k_cat tell you"
      },
      "bullets": [
        "{{Michaelis–Menten equation}}: **v = (V_max [S]) / (K_m + [S])** (hyperbolic curve for non-allosteric enzymes).",
        "At [S] = 0, v = 0. As **[S] rises**, v approaches {{V_max}}. K_m has the {{same unit as [S]}} (S03 p.21, p.25).",
        "{{V_max}}: maximal velocity when all enzyme active sites are saturated with substrate (proportional to [E]_total).",
        "{{K_m}}: substrate concentration yielding **½ V_max** — inverse measure of apparent affinity (**low K_m = high affinity**).",
        "{{Lineweaver–Burk plot}} (1/v vs 1/[S]): straight line with **y-intercept = 1/V_max**, **x-intercept = −1/K_m**, and **slope = K_m/V_max**.",
        "E + S ⇌ ES → E + P. If product release is slow, **K_m** ≈ {{dissociation constant}} of ES, so a small K_m means tight binding (S03 p.28–30).",
        "Brain {{hexokinase}} binds glucose far better than fructose: K_m {{0.05 mM}} vs. 1.5 mM (S03 p.31).",
        "{{k_cat}} = V_max ÷ [E]total: substrate molecules converted per second by one saturated enzyme (S03 p.34–35).",
        "{{k_cat / K_m}} = catalytic efficiency, combining fast conversion with good binding (S03 p.36)."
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
      "title": "5. Reversible Inhibition",
      "cite": "S03 p.19–44",
      "intro": "An inhibitor changes V_max, K_m or both, and the pattern tells you how it binds.",
      "bullets": [
        "Adding more substrate overcomes {{competitive}} inhibition, but not non-competitive inhibition (S03 p.40–44)."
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
      "title": "6. Drugs & Poisons That Block Enzymes",
      "cite": "S03 p.40–45, p.57–61",
      "intro": "Many medicines are inhibitors. Sort them by whether the enzyme can recover.",
      "heads": {
        "0": "Competitive, so reversible",
        "3": "Irreversible"
      },
      "bullets": [
        "Competitive inhibition in toxicology: **{{ethanol}}** treats methanol/ethylene glycol poisoning by outcompeting methanol at **alcohol dehydrogenase (ADH)** (lower K_m / higher affinity) to prevent toxic formic acid buildup.",
        "{{Statins}} (e.g., atorvastatin) competitively inhibit **HMG-CoA reductase** (rate-limiting enzyme of cholesterol synthesis).",
        "{{HIV protease inhibitors}} mimic the transition state (S03 p.58–59).",
        "{{Irreversible inhibitors}} covalently modify/destroy active-site residues (e.g., **aspirin** acetylating COX-1/2, **organophosphates** blocking AChE, **penicillin** inhibiting bacterial transpeptidase).",
        "{{Suicide inactivators}} start the normal reaction, then lock onto the enzyme permanently (S03 p.45).",
        "{{Penicillin}}: its β-lactam ring opens and bonds to an active-site {{serine}} of transpeptidase → weak bacterial wall (S03 p.57).",
        "{{Organophosphates}} (DIPF, parathion) block acetylcholinesterase and enter through skin (S03 p.45, p.61)."
      ]
    },
    {
      "title": "7. How the Body Controls Its Enzymes",
      "cite": "S03 p.46–55",
      "intro": "Cells also turn their own enzymes up and down, using the same kinds of binding.",
      "heads": {
        "0": "Allosteric control",
        "2": "Switching by cutting or phosphate"
      },
      "bullets": [
        "{{Allosteric enzymes}} have multiple subunits, show **sigmoidal** kinetics (do NOT obey Michaelis–Menten), and switch between low-activity **T-state** and high-activity **R-state**.",
        "{{ATCase}} (first committed step of pyrimidine synthesis): {{ATP activates}}, end product {{CTP inhibits}} = feedback inhibition (S03 p.49).",
        "{{Covalent modification}}: reversible phosphorylation/dephosphorylation by **kinases** vs. **phosphatases** switches metabolic enzymes ON/OFF rapidly (e.g., glycogen synthase vs. phosphorylase).",
        "{{Zymogens (proenzymes)}}: synthesized inactive to prevent autodigestion (e.g., **trypsinogen → trypsin** via enterokinase; pepsinogen; clotting factors).",
        "{{Acute pancreatitis}}: trypsinogen is activated inside the pancreas, so the organ digests itself. Serum {{antitrypsin}} normally restrains trypsin (S03 p.55)."
      ]
    },
    {
      "title": "8. Enzymes in Diagnosis & Treatment",
      "cite": "S03 p.62–65",
      "intro": "Because each tissue has its own enzymes, finding them in blood points to where cells are damaged.",
      "bullets": [
        "**Cell damage** leaks enzymes into blood. {{ALT}} was called SGPT and {{AST}} was called SGOT (S03 p.62–63).",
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
      "intro": "Start with why the body wants sugar: oxidizing it releases energy.",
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
      "title": "2. Monosaccharides & Their Mirror Images",
      "cite": "S04 p.6–19, p.26",
      "intro": "The smallest sugars share a formula, so the details of shape are what tell them apart.",
      "heads": {
        "0": "Naming by size and group",
        "3": "Same formula, different shape",
        "7": "Open chain and ring"
      },
      "bullets": [
        "Formula **(CH₂O)_n**; classified by carbonyl group (**aldose** e.g., glucose, galactose vs. **ketose** e.g., fructose) and carbon count (triose, pentose, hexose).",
        "Smallest sugars have 3 carbons: {{glyceraldehyde}} (aldose) and {{dihydroxyacetone}} (ketose). {{Ribose}} builds ATP and RNA (S04 p.7–8).",
        "{{Ribose}} is also part of the coenzymes {{NAD⁺}} and {{coenzyme A}}, as well as nucleic acids (S04 p.42).",
        "Glucose has {{4 stereocenters}} (C2–C5) → 2⁴ = {{16 stereoisomers}}, 8 D and 8 L (S04 p.13–14).",
        "{{Enantiomers}} (**D- vs L-sugars**): non-superimposable 3D mirror images; human enzymes metabolize **D-sugars**.",
        "{{Diastereomers}} are stereoisomers that are not mirror images, e.g. D-mannose and D-galactose (S04 p.15).",
        "{{Epimers}}: differ at **one** chiral carbon (glucose vs. galactose at **C4**; glucose vs. mannose at **C2**).",
        "{{Fischer}} (open chain): OH on the highest-numbered stereocenter right = D, left = L. {{Haworth}} (ring): C6 up = D (S04 p.17–18).",
        "Ring closure forms hemiacetal/hemiketal and creates an {{anomeric carbon}} (**α** = −OH down in Haworth; **β** = −OH up). Spontaneous interconversion = **{{mutarotation}}**.",
        "At equilibrium, D-glucose is about {{1/3 α and 2/3 β}}, with a trace of open chain (S04 p.19)."
      ]
    },
    {
      "title": "3. Disaccharides & Reducing Sugars",
      "cite": "S04 p.20–28",
      "intro": "Join two sugars through the ring carbon. Whether one ring can still open decides if the sugar is reducing.",
      "heads": {
        "0": "Making the bond",
        "1": "Reducing or not",
        "4": "Other reactions of the C=O group"
      },
      "bullets": [
        "{{Condensation}} removes water to form a glycosidic bond; {{hydrolysis}} adds water to break it (S04 p.27).",
        "{{Reducing sugars}} have a **free anomeric carbon** capable of reducing Cu²⁺ (Benedict’s/Fehling’s blue → brick-red/brown): glucose, galactose, fructose, maltose, lactose.",
        "Non-reducing disaccharide: **{{sucrose}}** (Glc α1→2β Fru — both anomeric carbons locked in glycosidic bond).",
        "**Fructose trap**: although a ketose, fructose undergoes **base-catalyzed {{enediol tautomerization}}** into glucose/mannose → gives a **positive** reducing sugar test!",
        "{{Oxidation}}: aldose CHO → COOH, e.g. glucose → gluconic acid. {{Tollens’ test}} deposits silver; Benedict’s forms Cu₂O (S04 p.20–21).",
        "{{Reduction}}: C=O → OH gives {{alditols}} such as sorbitol and xylitol; mouth bacteria do not use them, so they suit sugar-free gum (S04 p.25)."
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
      "title": "4. Polysaccharides: Storage vs. Structure",
      "cite": "S04 p.30–33",
      "intro": "Keep joining glucose. The type of bond decides whether you get fuel or fiber.",
      "heads": {
        "0": "Two kinds of chain",
        "1": "Storage",
        "3": "Structure"
      },
      "bullets": [
        "{{Homopolysaccharide}} = one sugar type; {{heteropolysaccharide}} = several (S04 p.30).",
        "{{Glycogen}} (animal glucose storage): **α(1→4)** linear chains + frequent **α(1→6) branches** (every 8–12 residues). Stored in **liver** (maintains blood glucose in fasting) and **skeletal muscle** (local ATP only — lacks glucose-6-phosphatase!).",
        "{{Starch}} (plant storage): linear **amylose** (α-1,4) + branched **amylopectin** (α-1,4 + α-1,6 every 24–30 residues). Digested by salivary/pancreatic **α-amylase**.",
        "{{Cellulose}} (plant cell wall): unbranched **β(1→4)** chains stabilized by H-bonds → humans lack cellulase, so it acts as **insoluble dietary fiber**.",
        "In cellulose, glucose units flip {{up-down-up}}, making straight strong fibers; α-linked starch coils into a helix (S04 p.33)."
      ]
    },
    {
      "title": "5. Digestion, Fiber & Lactose Intolerance",
      "cite": "S04 p.34–40",
      "intro": "Enzymes must cut those bonds before the sugar can be absorbed. Bonds we cannot cut become fiber, or food for bacteria.",
      "bullets": [
        "{{α-Amylase}} (saliva, pancreas) cuts α(1→4) but not α(1→6), leaving branched {{dextrins}} (S04 p.37).",
        "{{Brush-border enzymes}} finish the job: maltase, sucrase, glucoamylase, isomaltase and lactase (S04 p.38).",
        "{{Acarbose}} inhibits α-glucosidases → slower absorption → lower after-meal glucose in type 2 diabetes (S04 p.39).",
        "{{Lactose intolerance}}: low lactase → colon bacteria ferment lactose → gas and acids → bloating, cramps and diarrhea (S04 p.40).",
        "{{Dietary fiber}}: bulks stool and speeds transit, dilutes carcinogens, binds cholesterol and slows gastric emptying (S04 p.34)."
      ]
    },
    {
      "title": "6. Glycosaminoglycans & Proteoglycans",
      "cite": "S04 p.43–46",
      "intro": "Sugars are not only fuel. Long charged chains hold water and cushion joints.",
      "bullets": [
        "{{GAGs}} (e.g., **hyaluronic acid, chondroitin sulfate, heparan sulfate**): long negatively charged repeating disaccharides that trap water → compressible shock-absorbing gel in cartilage & ECM.",
        "**GAGs** are found in bone, cartilage, tendon, cornea, skin and {{synovial fluid}} (S04 p.44).",
        "{{Proteoglycans}}: core protein + covalently linked GAG chains (e.g., **aggrecan** in articular cartilage)."
      ]
    },
    {
      "title": "7. Sugars as Cell Labels: Blood Groups & Infection",
      "cite": "S04 p.43–46",
      "intro": "Short sugar chains on the cell surface act as labels, which the immune system reads and microbes exploit.",
      "heads": {
        "0": "Labels on our cells",
        "3": "Used by microbes"
      },
      "bullets": [
        "{{Glycoproteins & Glycolipids}}: short branched oligosaccharides mediating cell recognition — e.g., **ABO blood group antigens** differ by their terminal sugar on RBC surface (O = fucose only, A = +GalNAc, B = +Gal).",
        "**Wrong blood type** → {{immune reaction}} → clumping, blocked vessels and hemolysis (S04 p.45).",
        "{{Glycosphingolipids}} are abundant in neurons and help nerve conduction and myelin (S04 p.43).",
        "Influenza {{hemagglutinin (HA)}} binds {{sialic acid}} → entry. {{Neuraminidase (NA)}} cuts sialic acid → release of new virus (S04 p.46).",
        "{{Cholera toxin}} binds ganglioside {{GM1}} to enter intestinal cells (S04 p.46)."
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
      "intro": "Two last reactions attach a sugar to something else. One helps doctors track diabetes; the other helps the body clear drugs and bilirubin.",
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
      "title": "1. Energy: Why Some Reactions Need Help",
      "cite": "S05 p.3–6",
      "intro": "Some reactions release energy and others need it. Metabolism pairs them, with ATP in between.",
      "bullets": [
        "{{Gibbs free energy}}: **ΔG = ΔH − TΔS**. **Exergonic (ΔG < 0)** = spontaneous; **endergonic (ΔG > 0)** = requires energy input (coupled to **ATP hydrolysis**, ΔG°′ ≈ −30.5 kJ/mol).",
        "{{Catabolism}} (oxidative breakdown → generates **ATP & NADH**); {{Anabolism}} (reductive biosynthesis → consumes **ATP & NADPH**).",
        "Three stages of catabolism: (1) Digestion to monomers, (2) Conversion to **Acetyl-CoA**, (3) **Krebs cycle + ETC/Oxidative Phosphorylation**.",
        "Examples: {{glycogenolysis}} is catabolic. {{Cholesterol synthesis}} is anabolic; its rate-limiting enzyme HMG-CoA reductase is blocked by {{statins}} (S05 p.4–5)."
      ]
    },
    {
      "title": "2. Glycolysis & the Fate of Pyruvate",
      "cite": "S05 p.7–14",
      "intro": "The first stage of burning glucose happens in the cytosol and needs no oxygen.",
      "heads": {
        "0": "The pathway",
        "4": "Where pyruvate goes"
      },
      "bullets": [
        "Occurs in **cytosol**; converts 1 **glucose (6C) → 2 pyruvate (3C)** with net yield **2 ATP** (substrate-level phosphorylation) + **2 NADH**.",
        "{{Investment phase}} uses 2 ATP; {{payoff phase}} makes 4 ATP and 2 NADH → net {{2 ATP + 2 NADH}} (S05 p.8–10).",
        "{{Substrate-level phosphorylation}} = phosphate passed directly from a substrate to ADP (S05 p.11).",
        "Three irreversible committed steps: **Hexokinase / Glucokinase**, **{{PFK-1}}** (major rate-limiting step; inhibited by ATP/citrate, activated by AMP/fructose-2,6-bisphosphate), and **Pyruvate kinase**.",
        "Aerobic fate: **Pyruvate Dehydrogenase (PDH)** in mitochondrial matrix converts pyruvate → **Acetyl-CoA + CO₂ + NADH**.",
        "Anaerobic fate (hypoxia / RBCs lacking mitochondria): **Lactate dehydrogenase** reduces pyruvate → **lactate**, regenerating **{{NAD⁺}}** to keep glycolysis running."
      ]
    },
    {
      "title": "3. Citric Acid (Krebs) Cycle",
      "cite": "S05 p.14–15",
      "intro": "With oxygen, acetyl-CoA enters the mitochondrial matrix. Most of its energy leaves as NADH and FADH₂, not ATP.",
      "bullets": [
        "Occurs in **mitochondrial matrix**; condenses **Acetyl-CoA (2C) + OAA (4C) → Citrate (6C)**.",
        "Yield **per turn (per Acetyl-CoA)**: **3 NADH, 1 FADH₂, 1 GTP (ATP), 2 CO₂** (double for 1 glucose!).",
        "Key regulated enzymes: citrate synthase, **isocitrate dehydrogenase**, and **α-ketoglutarate dehydrogenase**."
      ]
    },
    {
      "title": "4. Electron Transport Chain & ATP Synthase",
      "cite": "S05 p.16–21; ETC extra slides",
      "intro": "NADH and FADH₂ now hand over their electrons. The energy released pumps protons, and the protons make ATP.",
      "heads": {
        "0": "Electrons move, protons are pumped",
        "2": "Protons come back and make ATP",
        "5": "Poisons and uncouplers"
      },
      "bullets": [
        "Order of electron carriers: NADH / FADH₂ → {{CoQ}} → {{cytochrome c}} (Fe³⁺ → Fe²⁺) → {{O₂}} (S05 p.17).",
        "Inner mitochondrial membrane complexes: **Complex I** (NADH → CoQ; pumps 4 H⁺), **Complex II** (FADH₂/succinate → CoQ; **pumps NO H⁺!**), **Complex III** (CoQ → Cyt c; pumps 4 H⁺), **Complex IV** (Cyt c → **O₂ → H₂O**; pumps 2 H⁺).",
        "The intermembrane space becomes {{more acidic and more positive}} than the matrix. This {{proton-motive force}} (chemical ΔpH + electrical Δψ) is the stored energy (S05 p.20–21).",
        "H⁺ returns through **{{ATP synthase (Complex V)}}** and drives its rotary catalysis = {{chemiosmosis}} (S05 p.20–21).",
        "Course model: about {{3 H⁺ per ATP}} made by ATP synthase (ETC extra slides p.4).",
        "Classic **ETC inhibitors**: **Rotenone** (I), **Antimycin A** (III), **{{Cyanide / CO}}** (IV — halts O₂ consumption & ATP), **Oligomycin** (V — blocks H⁺ channel directly).",
        "{{Uncouplers}} (**DNP, brown-fat UCP1/thermogenin**): make inner membrane permeable to H⁺ → dissipates gradient as **heat** while **↑ O₂ consumption** (no ATP made)."
      ]
    },
    {
      "title": "5. Counting 38 ATP from One Glucose",
      "cite": "S05 p.22–23; Key Notes p.1–2",
      "intro": "Add up the three stages to see where the ATP really comes from.",
      "bullets": [
        "The lecture uses {{1 NADH = 3 ATP}} and {{1 FADH₂ = 2 ATP}}. The total is 38, or {{36}} when moving cytosolic NADH into mitochondria costs 2 ATP.",
        "Modern textbooks using 2.5 and 1.5 ATP give about **30–32**. Use the lecture’s 38 for this course unless told otherwise."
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
      "title": "6. Storing & Making Glucose: The Cori Cycle",
      "cite": "S05 p.24–26; Key Notes p.2",
      "intro": "Not all glucose is burned at once. The body stores it, releases it and can rebuild it from lactate.",
      "bullets": [
        "{{Glycogenesis}} builds glycogen; {{glycogenolysis}} breaks it; {{gluconeogenesis}} makes glucose from lactate, glycerol and amino acids, except {{leucine and lysine}} (S05 p.24).",
        "{{Cori cycle}}: muscle glucose → lactate → blood → liver → glucose → muscle (S05 p.25–26).",
        "Glycolysis makes 2 ATP; **gluconeogenesis uses 6** → net cost {{4 ATP}}. Its benefit is clearing lactate from muscle (S05 p.25–26)."
      ]
    },
    {
      "title": "7. Insulin vs. Glucagon",
      "cite": "S05 p.28–31",
      "intro": "Two hormones decide which of those pathways runs: one for after a meal, one for fasting.",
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
      "title": "8. Fat & Protein as Fuel",
      "cite": "S05 p.32–37; Key Notes p.2",
      "intro": "When glucose runs short, fat and amino acids join the same central pathway.",
      "bullets": [
        "**Triglyceride** → {{glycerol}} (enters glycolysis) + 3 fatty acids (β-oxidation → acetyl-CoA). Palmitic acid gives {{129 ATP}} (S05 p.32–33).",
        "Amino acids: {{9 essential}}, 11 non-essential. The {{amino group}} must be removed before the carbon skeleton is burned (S05 p.34).",
        "{{Urea cycle}} (liver): NH₄⁺ + HCO₃⁻ → carbamoyl phosphate (2 ATP) → … → argininosuccinate (2 ATP equivalents) → arginine → {{urea + ornithine}} by {{arginase}} (S05 p.36).",
        "{{Glucose–alanine cycle}} in starvation: muscle protein → {{alanine}} → liver pyruvate → glucose → muscle (S05 p.37)."
      ]
    },
    {
      "title": "9. When Lactate Builds Up: Acidosis & Hyperkalemia",
      "cite": "S05 p.27; Hyperkalemia extra slides",
      "intro": "Finish with what happens when glycolysis makes lactate faster than the Cori cycle clears it.",
      "bullets": [
        "Chain (lecture model): lactic acidosis → H⁺ enters cells → {{K⁺ leaves}} to balance charge → {{hyperkalemia}} → abnormal heart action potentials → possible {{cardiac arrest}} (S05 p.27).",
        "Normal plasma K⁺: {{3.5–5.0 mmol/L}} (Hyperkalemia extra p.1).",
        "Acute treatment: {{calcium gluconate}} stabilizes the heart membrane; {{insulin + dextrose}} moves K⁺ into cells without hypoglycemia. Chronic: {{hemodialysis}} (Hyperkalemia extra p.2)."
      ]
    }
  ],
  "L6": [
    {
      "title": "1. Fatty Acids, Triglycerides & Cholesterol",
      "cite": "S06 p.10–15",
      "intro": "Meet the molecules first. Their shapes explain how they pack, store energy and travel.",
      "heads": {
        "0": "Fatty acids",
        "2": "Triglycerides and cholesterol"
      },
      "bullets": [
        "Fatty acids: hydrocarbon chain + carboxyl group. **Saturated** (no C=C, straight, packs tightly → solid); ***cis*-unsaturated** (kinked, ↑ fluidity); ***trans*-unsaturated** (straight like saturated → raises LDL, lowers HDL).",
        "Essential polyunsaturated FAs (humans cannot synthesize beyond Δ9): **ω-6 (linoleic)** and **ω-3 (α-linolenic)**.",
        "{{Triglycerides (TAGs)}} = glycerol + 3 FAs (compact anhydrous energy store). {{Cholesterol}} = 4-ring steroid core (membrane fluidity buffer; precursor for **bile acids, steroid hormones & Vitamin D**).",
        "**TAG** is made mainly in {{liver, adipose tissue and intestine}}; most molecules mix saturated and unsaturated chains (S06 p.10).",
        "**Adipocytes** store TAG as droplets. Fasting → {{lipolysis}}; energy excess → {{TAG synthesis}}. Liver TAG is packed into lipoproteins (S06 p.11)."
      ]
    },
    {
      "title": "2. How Cholesterol Is Made",
      "cite": "S06 p.14–16",
      "intro": "The liver builds cholesterol from the same two-carbon unit that feeds the Krebs cycle.",
      "bullets": [
        "The **liver** makes about {{1 g per day}}, ~70% of the body’s total. Inputs: {{acetyl-CoA, NADPH and ATP}} (S06 p.14, p.16).",
        "27 carbons: 17 in four rings, 2 methyl groups and 8 in the side chain (S06 p.15).",
        "Carbon count through four stages: {{mevalonate C6}} → C15 → C30 (ring closure) → {{cholesterol C27}} (S06 p.16)."
      ]
    },
    {
      "title": "3. Lipid Digestion & Lipoproteins",
      "cite": "S06 p.17–22",
      "intro": "Fat does not dissolve in blood, so it travels inside particles with a water-friendly shell.",
      "heads": {
        "0": "From gut to blood",
        "1": "The particles"
      },
      "bullets": [
        "**Dietary lipids** are emulsified by **bile salts**, hydrolyzed by pancreatic lipase, absorbed into enterocytes, and packaged into **{{chylomicrons}}** → lymphatics (lacteals) → thoracic duct → bloodstream.",
        "Lipoprotein shell: {{phospholipid, free cholesterol and protein}}. Core: {{TAG and cholesteryl ester}} (S06 p.19).",
        "Lipoprotein **density** rises and **diameter** shrinks as **protein:lipid ratio increases**: **Chylomicron < VLDL < IDL < LDL < HDL**.",
        "{{LDL}} (cholesterol-rich, ApoB-100) delivers cholesterol to peripheral tissues via **clathrin receptor-mediated endocytosis**. {{HDL}} (protein-rich, ApoA-I) performs **reverse cholesterol transport** back to liver.",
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
      "title": "4. When LDL Is Not Cleared: FH & Statins",
      "cite": "S06 p.21–22",
      "intro": "LDL leaves the blood only through its receptor. That one step explains both an inherited disease and a common drug.",
      "heads": {
        "0": "Familial hypercholesterolemia",
        "2": "Statins"
      },
      "bullets": [
        "{{Familial Hypercholesterolemia (FH)}}: defective **LDL receptor** → markedly elevated plasma LDL → yellow cholesterol **xanthomas** (Achilles tendon, knees) & premature coronary artery disease.",
        "All four receptor defect classes (table below) leave LDL in blood. Oxidized cholesterol then drives inflammation → {{tendon xanthomas}} and {{atherosclerosis}} (athero = fatty plaque; sclerosis = hardening).",
        "{{Statins}} competitively inhibit **HMG-CoA reductase** → ↓ intracellular cholesterol → ↑ SREBP-mediated **LDL receptor** expression → clears plasma LDL."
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
    },
    {
      "title": "5. Making Fatty Acids (Fed State)",
      "cite": "S06 p.3–9, p.25–28",
      "intro": "After a meal, spare acetyl-CoA is turned into fat in the cytosol.",
      "heads": {
        "0": "Getting started",
        "1": "The repeating loop"
      },
      "bullets": [
        "**FA synthesis** (fed state, cytosol, uses **NADPH**): mitochondrial **Acetyl-CoA + OAA → Citrate** exits via **{{citrate shuttle}}** → **ATP-citrate lyase** regenerates Acetyl-CoA → **ACC** (rate-limiting, activated by insulin/citrate) converts to **malonyl-CoA** → Fatty Acid Synthase.",
        "Load acetyl (2C) and malonyl (3C) onto the enzyme’s two {{–SH groups}} (S06 p.6).",
        "Four-step loop: {{condense}} (releases CO₂) → {{reduce}} (NADPH) → {{dehydrate}} → {{reduce}} (NADPH) (S06 p.7–8).",
        "**Each loop** adds {{2 carbons}}; the chain is released at {{C16 palmitic acid}} (S06 p.9)."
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
      "title": "6. Burning Fatty Acids: β-Oxidation (Fasting)",
      "cite": "S06 p.3–9, p.25–28",
      "intro": "Fasting runs the process nearly in reverse, in the mitochondrion, two carbons at a time.",
      "bullets": [
        "**β-Oxidation** (fasting state, mitochondrial matrix): long-chain FAs enter via **{{carnitine shuttle}}** (inhibited by malonyl-CoA to prevent futile cycling). Each 4-step cycle yields **1 FADH₂, 1 NADH, 1 Acetyl-CoA** (Palmitate C16 → **8 Acetyl-CoA**).",
        "Steps per cycle: (1) Acyl-CoA dehydrogenase (→ FADH₂), (2) Enoyl-CoA hydratase (+H₂O), (3) 3-OH-acyl-CoA dehydrogenase (→ NADH), (4) **Thiolase** (cleaves Acetyl-CoA).",
        "{{α-oxidation}}: peroxisomes, no cellular energy. {{β-oxidation}}: mainly mitochondria, makes energy. {{ω-oxidation}}: ER, backup when β fails (S06 p.25)."
      ]
    },
    {
      "title": "7. Why Fat Holds More Energy",
      "cite": "S06 p.24, p.27–28",
      "intro": "Count the products of those cycles and the advantage of fat becomes clear.",
      "bullets": [
        "Palmitic acid: 7 cycles → {{8 acetyl-CoA}}, 7 NADH and 7 FADH₂ (S06 p.28).",
        "Tally: 31 NADH × 3 + 15 FADH₂ × 2 + 8 GTP = 131; minus 2 for activation = {{129 ATP}} (worked from S06 p.28).",
        "Per gram: fat ~0.5 mol ATP vs glucose ~0.2. Yet {{brain}} (blood–brain barrier) and {{red cells}} (no mitochondria) do not rely on fatty acids (S06 p.28)."
      ]
    },
    {
      "title": "8. Ketone Bodies",
      "cite": "S06 p.29–34",
      "intro": "When β-oxidation makes more acetyl-CoA than the Krebs cycle can take, the liver exports the rest as ketones.",
      "heads": {
        "0": "Why they form",
        "2": "Who uses them",
        "3": "Three words to tell apart"
      },
      "bullets": [
        "In prolonged fasting or **T1DM**, gluconeogenesis depletes hepatic **OAA** → excess Acetyl-CoA from β-oxidation is diverted into **{{ketone bodies}}** (acetoacetate, β-hydroxybutyrate, acetone) → fuels brain/heart, but excess causes **DKA**.",
        "{{Insulin}} inhibits ketogenesis; {{glucagon and adrenaline}} promote it (S06 p.32).",
        "**Ketone bodies** cross the {{blood–brain barrier}}. The liver makes them but {{cannot use them}}; heart, brain and muscle can (S06 p.31).",
        "{{Ketosis}} = using ketones for fuel (e.g. low-carbohydrate diet). {{Ketonuria}} = ketones in urine. {{Ketoacidosis}} = severe acid build-up, mostly type 1 diabetes, with hyperventilation to remove CO₂ (S06 p.33–34)."
      ]
    }
  ],
  "L7": [
    {
      "title": "1. Cells & Membrane Lipids",
      "cite": "S07 p.3, p.8–16",
      "intro": "Every cell begins with a boundary, and that boundary is mostly lipid.",
      "bullets": [
        "Cell theory: all living organisms are made of {{one or more cells}} (S07 p.3).",
        "{{Ceramide}} = sphingosine + fatty acid, the core of every sphingolipid (S07 p.14).",
        "Head groups: phosphatidyl{{inositol}}, -{{serine}} and -{{choline}} are built on glycerol. {{Sphingomyelin}} (choline) and {{galactocerebroside}} (galactose) are built on sphingosine (S07 p.16).",
        "Membranes differ: {{myelin}} is lipid-rich (insulation); {{mitochondrial membranes}} are protein-rich (metabolism) (S07 p.11)."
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
      "title": "2. The Fluid Membrane",
      "cite": "S07 p.8, p.23–26",
      "intro": "Put those lipids in water and they form a bilayer that is not rigid. Its fluidity can be tuned.",
      "heads": {
        "0": "Arrangement",
        "3": "What changes fluidity"
      },
      "bullets": [
        "Plasma membrane = **amphipathic phospholipid bilayer** with laterally mobile proteins and **leaflet asymmetry** (glycolipids strictly extracellular; **phosphatidylserine** strictly inner leaflet — flips outward during **apoptosis** as an \"eat-me\" signal!).",
        "**Sugar chains** point {{outward}} as glycolipids and glycoproteins (S07 p.24).",
        "Lipids {{rotate and move sideways}} quickly but flip between layers ({{flip-flop}}) very slowly. Proteins also drift sideways (S07 p.25).",
        "Fluidity rises with {{higher temperature}}, **shorter acyl chains** & more ***cis*-double bonds**; long saturated chains decrease it. The slide also lists “less cholesterol” as raising fluidity, which applies at {{body temperature}} (S07 p.26).",
        "{{Cholesterol}} = **bidirectional fluidity buffer**: prevents tight crystalline packing at **low** temperature (keeps fluid) and restrains excessive acyl-chain motion at **high** temperature (reduces fluidity)."
      ]
    },
    {
      "title": "3. Membrane Proteins & What Crosses Without Them",
      "cite": "S07 p.10, p.17–21",
      "intro": "Lipids make the barrier. Proteins give it jobs, including letting chosen molecules through.",
      "heads": {
        "0": "How they sit in the membrane",
        "1": "Four jobs"
      },
      "bullets": [
        "{{Integral (transmembrane) proteins}}: span hydrophobic core (α-helices/β-barrels); require detergents to extract. {{Peripheral proteins}}: loosely bound to surface via electrostatic/H-bonds.",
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
      "title": "4. Transport Across the Membrane",
      "cite": "S07 p.10, p.17–21",
      "intro": "The bilayer blocks most polar molecules, so ask two questions: does it need a protein, and does it need energy?",
      "bullets": [
        "**Passive diffusion** (no ATP, down gradient): small nonpolar gases (O₂, CO₂), lipophilic molecules.",
        "**Facilitated diffusion** (no ATP, down gradient): channels & carriers (e.g., **GLUT** glucose transporters).",
        "**Active transport** (requires ATP, against gradient): **Primary** (direct ATP hydrolysis, e.g., **Na⁺/K⁺-ATPase** — 3 Na⁺ out, 2 K⁺ in) vs. **Secondary** (driven by Na⁺ gradient, e.g., **SGLT1** Na⁺/glucose symporter)."
      ]
    },
    {
      "title": "5. Organelles & the Route of a Protein",
      "cite": "S07 p.37–54",
      "intro": "Inside the cell, more membranes divide the work into compartments.",
      "heads": {
        "0": "Inside the plasma membrane",
        "1": "From gene to Golgi",
        "7": "Breaking things down"
      },
      "bullets": [
        "{{Cytoplasm}} = cytosol + organelles. {{Cytosol}} = only the fluid. {{Ribosomes and cytoskeleton}} have no membrane (S07 p.37, p.40).",
        "{{Nucleus}}: double-membrane envelope with **nuclear pores** (selective Ran-GTP transport of proteins/RNA); nucleolus synthesizes rRNA.",
        "{{Nucleolus}} makes ribosomal subunits; the nucleus holds 23 chromosome pairs (S07 p.39).",
        "{{Rough ER}} (ribosomes attached, continuous with outer nuclear membrane): synthesizes **secreted, membrane, and lysosomal proteins** (cytosolic proteins made on **free ribosomes**!).",
        "{{Smooth ER}}: synthesizes lipids, phospholipids, steroid hormones; detoxifies drugs (CYP450); stores intracellular **Ca²⁺**.",
        "{{Golgi apparatus}}: *cis* (receives from ER) → *medial* → *trans* (sorts/glycosylates/packages for secretion or lysosomes).",
        "Protein route: nucleus (mRNA) → {{rough ER}} ribosome → ER lumen folding → vesicle → {{cis-Golgi}} → {{trans-Golgi}} → destination (S07 p.45–47).",
        "{{Lysosomes}}: acidic (pH ~4.5–5 via V-ATPase) hydrolytic degradation. {{Peroxisomes}}: β-oxidation of **very-long-chain fatty acids (VLCFAs)** & catalase breakdown of H₂O₂."
      ]
    },
    {
      "title": "6. Inside the Mitochondrion",
      "cite": "S07 p.52–54",
      "intro": "One organelle needs a closer look, because its membranes are where most ATP is made.",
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
      "intro": "Test what you know of each organelle by asking what happens when one part fails.",
      "bullets": [
        "**Lysosome enzymes** work at {{pH 4.5–5.5}}; an H⁺ pump keeps it acidic. They digest old organelles ({{autophagy}}) and material taken in (S07 p.48–49)."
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
      "title": "1. Crossing & Joining Epithelial Cells",
      "cite": "S08 p.2–3; S07 p.19",
      "intro": "Start at the cell surface: how substances cross a sheet of cells, and what holds the sheet together.",
      "bullets": [
        "Transport routes: {{transcellular}} (across apical & basolateral membranes), {{paracellular}} (between cells), and {{transcytosis}} (vesicular shuttle across cell).",
        "{{Tight junctions (zonula occludens)}}: claudins & occludins seal paracellular gaps (**barrier**) AND prevent lipid/protein mixing between apical & basolateral domains (**fence** for cell polarity).",
        "{{Adherens junctions}} (cadherins + actin) & {{Desmosomes}} (cadherins + intermediate filaments) resist mechanical shear. {{Gap junctions}} (connexons) pass ions/small signals directly (e.g., cardiac synchrony)."
      ]
    },
    {
      "title": "2. Where Does a New Protein Go?",
      "cite": "S08 p.6–26",
      "intro": "Inside the cell, a short signal on each new protein decides its destination.",
      "heads": {
        "0": "Reading the signal",
        "2": "Leaving the cell"
      },
      "bullets": [
        "{{ER signal sequence present}} → rough ER → Golgi → secretion, membrane or lysosome (S08 p.18).",
        "{{No ER signal}} → made on free ribosomes → stays in cytosol, or a targeting sequence sends it to {{mitochondria, nucleus or peroxisomes}} (S08 p.18).",
        "Exocytosis: **constitutive** (continuous secretion of ECM/plasma membrane) vs. **regulated** (stored in secretory granules, released upon signal e.g., **insulin** after ↑glucose/Ca²⁺).",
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
      "title": "3. Sorting to Lysosomes & Taking Things In",
      "cite": "S08 p.6–8, p.13–16, p.19–26",
      "intro": "Lysosomes receive cargo from two directions: new enzymes from the Golgi, and material brought in from outside.",
      "heads": {
        "0": "From the Golgi",
        "2": "From outside"
      },
      "bullets": [
        "Protein sorting: **{{Mannose-6-phosphate (M6P)}}** tag added in *cis*-Golgi directs soluble hydrolases to **lysosomes**.",
        "**I-Cell Disease**: defective **GlcNAc phosphotransferase** → no M6P tag → lysosomal enzymes are **secreted extracellularly** instead of reaching lysosomes → swollen inclusion bodies.",
        "Endocytosis: {{phagocytosis}} (large particles/bacteria), {{pinocytosis}} (fluid-phase), and {{clathrin-mediated receptor endocytosis}} (selective, e.g., **LDL uptake**).",
        "{{Phagocytosis}} is done by macrophages and neutrophils using {{pseudopods}}; {{pinocytosis}} occurs in all eukaryotic cells (S08 p.19–21)."
      ]
    },
    {
      "title": "4. LDL Uptake Step by Step",
      "cite": "S08 p.22–26",
      "intro": "LDL is the best example of receptor-mediated endocytosis, so follow one particle all the way in.",
      "bullets": [
        "1) LDL binds its receptor → 2) {{adaptor}} and {{clathrin}} form a coated pit → 3) coated vesicle forms.",
        "4) Clathrin coat comes off → 5) low pH in the {{late endosome}} frees LDL → 6) receptor {{recycles}} → 7) {{lysosome}} breaks LDL into amino acids, cholesterol and fatty acids.",
        "**Clathrin unit** = {{triskelion}}, three heavy + three light chains; {{36}} form one cage (S08 p.24, p.32)."
      ]
    },
    {
      "title": "5. The Cytoskeleton: Three Filaments",
      "cite": "S08 p.37–54",
      "intro": "Vesicles need tracks and cells need a frame. Three kinds of filament provide them.",
      "bullets": [
        "{{Actin}}: G-actin → dimer → trimer → filament. The plus ({{barbed}}) end grows faster than the minus ({{pointed}}) end (S08 p.41).",
        "{{Intermediate filaments}}: staggered antiparallel dimers → tetramers → about 8 protofilaments. Both ends are the same, so there is {{no polarity}} (S08 p.52).",
        "{{Microtubule}} = 13 protofilaments around a hollow center; {{β-tubulin}} is exposed at the plus end, α-tubulin at the minus end (S08 p.53–54).",
        "NTP requirements (a frequent exam trap): **Actin = {{ATP}}**, **Microtubules = {{GTP}}**, **Intermediate filaments = NO nucleotide**!"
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
      "title": "6. What the Cytoskeleton Does",
      "cite": "S08 p.39, p.49, p.55–58",
      "intro": "Structure explains function: polar filaments can move things, and the non-polar one holds firm.",
      "bullets": [
        "{{Microfilaments}}: membrane shape, pseudopods, crawling and muscle contraction (S08 p.49).",
        "{{Microtubules}}: {{axonal transport}}, mitotic spindle, and sperm flagella (S08 p.55–58).",
        "{{Intermediate filaments}}: mechanical strength, not movement (S08 p.50)."
      ]
    },
    {
      "title": "7. Actin Bundles & Intermediate Filament Types",
      "cite": "S08 p.43–51",
      "intro": "Look closer at two of them. Actin changes with its cross-linker, intermediate filaments change with the tissue.",
      "bullets": [
        "{{α-Actinin}}: loose {{contractile bundle}}, so myosin fits in. {{Fimbrin}}: tight {{parallel bundle}}, so myosin is kept out (S08 p.47).",
        "Use the **tissue** to recall the intermediate filament; pathologists use the same logic to trace a tumor’s origin (application)."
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
      "title": "8. Microtubules, Motors & Anticancer Drugs",
      "cite": "S08 p.53–59",
      "intro": "The third filament constantly grows and shrinks, and that is its weak point during cell division.",
      "heads": {
        "0": "Growth",
        "1": "Motors",
        "2": "Drugs"
      },
      "bullets": [
        "**Microtubules** grow from the **MTOC**: the {{centrosome}} in most cells, the {{basal body}} in cilia and flagella. Minus (−) ends are anchored and plus (+) ends radiate outward, undergoing **dynamic instability** (S08 p.53).",
        "Motor directions: **{{Kinesin}}** walks toward **plus (+) / cell periphery** (anterograde); **{{Dynein}}** walks toward **minus (−) / nucleus** (retrograde) & drives ciliary beating.",
        "Anticancer mitotic inhibitors: **{{Taxol (paclitaxel)}}** stabilizes microtubules (**blocks depolymerization**); **{{Vincristine / Vinblastine}}** bind tubulin (**block polymerization**) → G2/M arrest & apoptosis.",
        "{{Colchicine}} (used in gout) also blocks tubulin assembly (S08 p.59, p.61)."
      ]
    }
  ],
  "L9": [
    {
      "title": "1. DNA Shape & the Genetic Code",
      "cite": "S09 p.4–11",
      "intro": "Before a cell divides it must copy its DNA. Start with what the molecule looks like and what it encodes.",
      "heads": {
        "0": "Shape",
        "2": "Information"
      },
      "bullets": [
        "**Bases** sit {{inside}}, protected; the negative {{sugar–phosphate backbone}} is outside (S09 p.4).",
        "**Proteins read DNA** mostly in the {{major groove}}, where the pattern differs for each base pair: G–C reads {{AADH}} (A acceptor, D donor, H hydrogen). Minor groove G–C reads ADA in both directions (S09 p.5–7).",
        "{{Central dogma}}: DNA → (transcription) → mRNA → (translation) → protein. {{Reverse transcription}} goes RNA → DNA (S09 p.9).",
        "{{61 codons}} code for 20 amino acids; {{AUG}} starts; three codons stop. {{Met and Trp}} have only one codon each (S09 p.10).",
        "The code is **nearly universal**, so {{E. coli}} can make human insulin. Mitochondria use some different codons (S09 p.11)."
      ]
    },
    {
      "title": "2. Copying DNA",
      "cite": "S09 p.13–24",
      "intro": "Each strand can act as a template for the other, so copying begins by pulling them apart.",
      "heads": {
        "0": "The rules",
        "3": "The enzymes",
        "5": "Two strands, two methods",
        "7": "Clinical use"
      },
      "bullets": [
        "DNA replicates **semi-conservatively**: each new DNA has one parental and one new strand (S09 p.13–14).",
        "New DNA is made **5′ → 3′**, reading the template 3′ → 5′.",
        "E. coli: ~5 million base pairs, one origin ({{oriC}}), replicated in {{both directions}} (S09 p.15).",
        "Key enzymes: **Helicase** (unwinds duplex), **Topoisomerase** (relieves supercoiling), **Primase** (lays RNA primer), **DNA Polymerase** (5′→3′ synthesis + **{{3′→5′ exonuclease proofreading}}** to excise mismatches), **Telomerase** (extends ends of linear chromosomes).",
        "{{Single-strand binding proteins}} stop the strands rejoining and protect them from nucleases (S09 p.18).",
        "**Leading strand**: continuous synthesis toward the fork. **Lagging strand**: discontinuous **{{Okazaki fragments}}**.",
        "Okazaki steps: {{primase}} lays RNA → polymerase adds DNA → RNA is replaced with DNA → {{ligase}} joins the fragments (S09 p.20–21).",
        "Targets of antibiotics: bacterial {{topoisomerase}} (ciprofloxacin), DNA polymerase III and helicase (S09 p.22)."
      ]
    },
    {
      "title": "3. How Polymerase Fixes a Mistake",
      "cite": "S09 p.23–25",
      "intro": "Copying this fast makes errors, so the enzyme checks its own work.",
      "bullets": [
        "A **wrong pair**, e.g. {{G–T}}, distorts the helix → {{3′→5′ exonuclease}} removes the wrong base → polymerase adds the correct one (S09 p.23–24).",
        "**Proofreading** removes the base just added at the {{growing 3′ end}}, so the daughter strand is corrected. In later E. coli mismatch repair, {{methylation}} marks the parental strand (answer not printed on S09 p.25; general knowledge)."
      ]
    },
    {
      "title": "4. The Cell Cycle & Its Checkpoints",
      "cite": "S09 p.31–35",
      "intro": "Replication is one phase of a longer cycle. Checkpoints stop the cell before it passes on a mistake.",
      "heads": {
        "0": "The phases",
        "3": "The checkpoints",
        "5": "The limit"
      },
      "bullets": [
        "Sequence: **G₁** (growth, organelle duplication) → **S** (**DNA replication**) → **G₂** (prep for mitosis) → **M** (mitosis + cytokinesis), or exit to quiescent **G₀** (e.g., mature neurons).",
        "{{G₁}} is usually the longest and most variable phase: hours to years. {{Tubulin}} is made in G₂ (S09 p.31–32).",
        "**Heart and nerve cells** stay in {{G₀}}; {{liver cells}} can re-enter the cycle with growth factors (S09 p.33).",
        "Three key checkpoints: **G₁/S (Restriction point)** — checks DNA integrity/growth factors; **G₂/M** — confirms complete DNA replication; **Spindle assembly checkpoint (M)** — confirms kinetochore attachment.",
        "Checkpoint questions: G₁ — enough {{ATP}}? G₂ — all {{DNA replicated}}? M — all {{chromosomes aligned}}? (S09 p.35).",
        "{{Cell senescence}}: after a limited number of divisions, normal cells stop permanently, even when well nourished (S09 p.38)."
      ]
    },
    {
      "title": "5. Stages of Mitosis",
      "cite": "S09 p.28–30",
      "intro": "In M phase the copied chromosomes are shared between two cells.",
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
      "title": "6. Measuring the Cycle by DNA Content",
      "cite": "S09 p.34",
      "intro": "DNA doubles in S phase and halves at division, so its amount tells you where a cell is.",
      "bullets": [
        "In {{FACS}}, a fluorescent dye binds DNA, so brightness = amount of DNA.",
        "{{G₀/G₁}} peak = 1×; {{S}} = between; {{G₂/M}} peak = 2×."
      ]
    },
    {
      "title": "7. What Drives the Cycle: Cyclins, CDKs & Tumor Suppressors",
      "cite": "S09 p.36–37",
      "intro": "The phases are driven by kinases that switch on in turn, and braked by proteins that are often lost in cancer.",
      "heads": {
        "0": "The engine",
        "2": "The brakes"
      },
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
      "intro": "If damage cannot be repaired, the cell is removed. How it dies decides whether the tissue becomes inflamed.",
      "heads": {
        "0": "Two ways to die",
        "2": "How apoptosis runs"
      },
      "bullets": [
        "{{Apoptosis}} (programmed cell death): active ATP-dependent process with cell shrinkage, chromatin condensation, PS flip, **apoptotic bodies** cleanly phagocytosed → **NO inflammation**.",
        "{{Necrosis}}: accidental/acute injury → cell swelling, organelle rupture, membrane lysis → leaks intracellular contents → **strong inflammation**.",
        "{{Caspases}} have cysteine in the active site and cut after {{aspartic acid}}. They start as {{procaspases}} and activate each other in an irreversible cascade (S09 p.42–43).",
        "Two apoptotic pathways: **Intrinsic (mitochondrial)** — cellular stress → **cytochrome c** release → apoptosome → **Caspase-9 → 3**; **Extrinsic (death receptor)** — FasL/TNF → **Caspase-8 → 3**.",
        "**Intrinsic complex** = cytochrome c + {{Apaf-1}} → procaspase-9. Extrinsic = {{Fas ligand}} from lymphocytes → procaspase-8 (S09 p.44–45).",
        "Some **caspases** cut {{nuclear lamin}} and free {{DNAse}} to cut DNA (S09 p.43)."
      ]
    }
  ],
  "L10": [
    {
      "title": "1. The Three Steps of Signaling",
      "cite": "S11 p.4, p.13, p.38",
      "intro": "Every pathway in this lecture follows the same three steps, so learn them once.",
      "bullets": [
        "{{Reception}} (ligand binds receptor) → {{transduction}} (signal converted and passed on) → {{response}}.",
        "The **same ligand** can give different responses, depending on the receptor and cell context (S11 p.19, p.39)."
      ]
    },
    {
      "title": "2. How Far Signals Travel & Drug Terms",
      "cite": "S11 p.5–17",
      "intro": "First sort signals by the distance between sender and receiver.",
      "heads": {
        "0": "The signal molecule",
        "1": "By distance",
        "4": "Drug terms"
      },
      "bullets": [
        "{{Ligands}}: hormones, neurotransmitters, growth factors, cytokines, nutrients or drugs. Binding can be reversible or {{irreversible}} (S11 p.14–15).",
        "{{Intracrine}}: acts **inside the same cell** without secretion (e.g., testosterone). {{Autocrine}}: **secreted** to act on the same cell’s surface receptor (e.g., tumor growth factors).",
        "{{Juxtacrine}}: direct contact via **gap junctions** (cardiac myocytes) or membrane ligands (T-cell CD40). {{Paracrine}}: local diffusion (e.g., VEGF, histamine). {{Synaptic}}: neurotransmitter across cleft. {{Endocrine}}: hormone via bloodstream (e.g., insulin).",
        "{{Synaptic}} signaling is a specialized form of paracrine signaling; {{VEGF}} is paracrine and grows new capillaries (S11 p.10–11).",
        "{{Agonist}} binds & activates receptor (ON); {{Antagonist}} binds & blocks endogenous ligand (OFF)."
      ]
    },
    {
      "title": "3. Four Receptor Families by Speed",
      "cite": "S11 p.18–37",
      "intro": "Next sort the receivers. This table is the map for the next four sections, from fastest to slowest.",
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
      "title": "4. Fastest: Ligand-Gated Ion Channels",
      "cite": "S11 p.20–22",
      "intro": "Here the receptor is the channel, so there is nothing to pass on and the response is immediate.",
      "bullets": [
        "Also called {{ionotropic}} receptors; 4–5 subunits form a pore (S11 p.20).",
        "Ligand binds → channel opens → ions move → {{depolarization or hyperpolarization}} (S11 p.20–21).",
        "{{Nicotinic ACh receptor}}: five subunits; ACh binds at both {{α subunits}} → Na⁺ enters → depolarization (S11 p.22)."
      ]
    },
    {
      "title": "5. Seconds: G-Protein Coupled Receptors",
      "cite": "S11 p.23–28",
      "intro": "The next family is slower because it passes the signal to a G protein, then to an enzyme.",
      "heads": {
        "0": "How they work",
        "2": "Three G proteins"
      },
      "bullets": [
        "Largest receptor family: **7-transmembrane (7-TM) α-helices** coupled to heterotrimeric **Gαβγ** protein.",
        "Ligand binding → GDP exchanged for **GTP on Gα** → dissociates from Gβγ → modulates effector enzyme (rapid **seconds** response).",
        "**β-Adrenergic pathway**: Epinephrine/Noradrenaline → β-AR → **{{G_s → Adenylyl Cyclase → ↑cAMP → PKA}}** (heart ↑HR/contractility; airways β₂ bronchodilation via albuterol).",
        "**G_i**: inhibits adenylyl cyclase (↓cAMP). **G_q**: activates **PLC → IP₃** (releases ER Ca²⁺) + **DAG** (activates PKC)."
      ]
    },
    {
      "title": "6. Minutes: Receptor Tyrosine Kinases",
      "cite": "S11 p.29–33",
      "intro": "This family carries its own enzyme, which adds phosphates and builds a docking platform.",
      "bullets": [
        "Single-TM receptors with intrinsic intracellular **tyrosine kinase** domain. Ligand binding triggers **dimerization & cross-autophosphorylation**.",
        "Phosphorylated tyrosines act as {{docking sites}} for three routes: {{MAPK/ERK}} (growth), {{PI3K/Akt}} (survival, metabolism) and {{STAT}} (cytokines) (S11 p.31).",
        "**Insulin RTK pathway**: Insulin → IR → **IRS-1** → (a) **{{PI3K → Akt → GLUT4 translocation}}** (glucose uptake) & glycogen synthesis; (b) **{{Ras → Raf → MEK → ERK (MAPK)}}** (gene expression, cell growth)."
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
      "title": "7. Hours: Nuclear Receptors",
      "cite": "S11 p.34–42",
      "intro": "The slowest family has no need of the cell surface. Its ligands cross the membrane and change gene transcription.",
      "bullets": [
        "**Lipophilic hormones** (steroids, thyroid, **retinoic acid, calcitriol**) diffuse across plasma membrane → bind **intracellular/nuclear receptors** → directly regulate **gene transcription** (slow, sustained).",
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
      "title": "8. Amplification & Cell Responses",
      "cite": "S11 p.39–47",
      "intro": "Whichever receptor starts it, the signal usually grows as it is passed on.",
      "bullets": [
        "{{Amplification}}: one receptor → many cAMP → many PKA targets. {{Kinases}} add phosphate and {{phosphatases}} remove it (S11 p.39–42).",
        "{{Cross-talk}}: pathways affect one another, fine-tuning the result (S11 p.39).",
        "Responses: metabolism, gene expression, growth, {{apoptosis}}, immunity, inflammation, movement and stress protection (S11 p.43–45).",
        "Case: Ca²⁺ enters muscle → more Ca²⁺ leaves the SR → contraction. {{Calcium channel blockers}} reduce this → lower blood pressure (S11 p.46–47, for information)."
      ]
    },
    {
      "title": "9. Switching the Signal Off",
      "cite": "S11 p.34–42",
      "intro": "A signal is useful only if it can stop. Each step has its own off switch.",
      "bullets": [
        "**Intrinsic Gα GTPase** turns GTP → GDP, so the G protein switches itself off.",
        "**Phosphodiesterases (PDEs)** break down cAMP.",
        "**Protein phosphatases** remove phosphates.",
        "**Receptor internalization/desensitization** (β-arrestin) stops the receptor responding."
      ]
    }
  ],
  "L11": [
    {
      "title": "1. Fat-Soluble vs. Water-Soluble Vitamins",
      "cite": "S10 p.4–21",
      "intro": "One property, what the vitamin dissolves in, predicts how it is absorbed, stored and overdosed.",
      "bullets": [
        "{{Fat-soluble (A, D, E, K)}}: absorbed with dietary fats via **chylomicrons**, stored in liver/adipose → **toxicity risk** in excess (especially A & D); deficiency in fat malabsorption.",
        "{{Water-soluble (B-complex, C)}}: excreted in urine (low toxicity risk, need regular intake). B-groups act as **coenzymes**: energy-releasing (B1, B2, B3, B5, B7), hematopoietic (B9 folate, B12 cobalamin), amino acid metabolism (B6)."
      ]
    },
    {
      "title": "2. Vitamins A & D",
      "cite": "S10 p.6–16",
      "intro": "Start with the fat-soluble group. A and D act partly like hormones, and both must be converted before they work.",
      "heads": {
        "0": "Vitamin A",
        "4": "Vitamin D"
      },
      "bullets": [
        "{{β-Carotene}} (vegetables) → retinal → retinol; {{retinyl ester}} (animal food) → retinol. Liver stores retinyl ester (S10 p.7).",
        "**{{Vitamin A}}**: **11-*cis* retinal + opsin = rhodopsin** (night vision); **retinoic acid** controls epithelial cell differentiation & gene expression. Stored in liver; travels bound to **RBP + transthyretin** (prevents glomerular filtration loss!). Deficiency → **night blindness (nyctalopia)**; Excess → hair loss, hepatomegaly, **teratogenicity**.",
        "**Light** turns {{11-cis retinal → all-trans retinal}}, which separates from opsin; it is then recycled (S10 p.8).",
        "**Lack of A** also {{keratinizes the cornea}} → vision loss (S10 p.10). Adult RDA: 700 μg (F), 900 μg (M) (S10 p.10).",
        "{{D₂}} mainly from plants; {{D₃}} from animals and skin. Both are inactive until hydroxylated twice. RDA 15–20 μg (S10 p.12–15).",
        "**{{Vitamin D}}**: skin 7-dehydrocholesterol + UVB → D₃ (or diet D₂/D₃) → **LIVER 25-hydroxylase** → 25(OH)D₃ (main storage/lab form) → **KIDNEY 1α-hydroxylase** (activated by PTH) → active **{{1,25-(OH)₂D₃ (Calcitriol)}}** → induces intestinal **Calbindin** (↑Ca²⁺ absorption) & bone mineralization.",
        "**Deficiency** / **Chronic Kidney Disease (CKD)** → **rickets** (children) / **osteomalacia** (adults); Excess → hypercalcemia & kidney stones."
      ]
    },
    {
      "title": "3. Vitamins E & K, and a Fat-Soluble Summary",
      "cite": "S10 p.10–21, p.29–31, p.35",
      "intro": "The other two fat-soluble vitamins have narrower jobs: one protects membranes, the other lets blood clot.",
      "heads": {
        "0": "Vitamin E",
        "1": "Vitamin K",
        "4": "All four together"
      },
      "bullets": [
        "**Vitamin E**: lipid-phase **antioxidant** protecting membrane PUFAs from free-radical peroxidation.",
        "**Vitamin K**: cofactor for **γ-carboxylation** of clotting factors **{{II, VII, IX, X}}** (+ proteins C & S). Antagonized by **warfarin**.",
        "{{K₁}} from green vegetables; {{K₂}} from gut bacteria. {{VKOR}} recycles vitamin K and is the enzyme blocked by warfarin (S10 p.17–19).",
        "**Newborns** have a {{sterile intestine}} and little vitamin K → one {{vitamin K injection}} prevents hemorrhage. Antibiotics can also cause lack (S10 p.20).",
        "All four fat-soluble vitamins (A, D, E, K) need **dietary fat** to be absorbed; the slides cover A, D and K in detail."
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
      "title": "4. Vitamin C & the B Vitamins",
      "cite": "S10 p.17–20, p.23–31, p.35",
      "intro": "Now the water-soluble group. Most of them help enzymes, so a lack shows up as a failed reaction.",
      "bullets": [
        "**Vitamin C**: cofactor for **prolyl/lysyl hydroxylase** stabilizing collagen triple helix (deficiency → **scurvy**); enhances non-heme iron absorption.",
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
      "title": "5. How Vitamin B12 Is Absorbed",
      "cite": "S10 p.17–20, p.29–31, p.35",
      "intro": "B12 has the longest route of any B vitamin, so there are more places for it to fail.",
      "bullets": [
        "{{B12 route}}: R-protein protects it in the stomach → pancreatic proteases remove R-protein in the duodenum → {{intrinsic factor}} binds → {{ileum}} absorbs (S10 p.31).",
        "**Vitamin B12**: requires **{{Intrinsic Factor (IF)}}** from gastric parietal cells for ileal absorption; deficiency → **megaloblastic (pernicious) anemia** + neuropathy.",
        "**B12** is only in {{animal foods}}, so strict vegans need supplements. Gastrectomy or autoimmune loss of parietal cells → {{pernicious anemia}} (S10 p.29–30)."
      ]
    },
    {
      "title": "6. Folate, DNA & Two Kinds of Anemia",
      "cite": "S10 p.26–28",
      "intro": "B12 and folate work together to make DNA. Lack of either shows first in red cells.",
      "bullets": [
        "**Folate** → {{THF}} takes one-carbon units from {{serine, glycine, histidine}} to build amino acids, purines and pyrimidines (S10 p.26).",
        "**No folate or B12** → DNA cannot be made → cells grow but do not divide → {{megaloblasts}} (S10 p.27).",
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
      "title": "7. Minerals & the Route of Iron",
      "cite": "S10 p.32–38",
      "intro": "Red cells also need iron. It is hard to excrete, so the body controls it at the point of absorption.",
      "heads": {
        "0": "Key minerals",
        "2": "Where iron comes from",
        "4": "Crossing the gut wall and traveling",
        "6": "The control"
      },
      "bullets": [
        "Other key minerals: **Ca²⁺** (bone, coagulation, signaling), **I⁻** (thyroid T₃/T₄), **Zn²⁺** (enzyme cofactor, wound healing), **Cu²⁺** (cytochrome c oxidase, lysyl oxidase).",
        "**Iron** is used in {{hemoglobin, myoglobin}}, cytochromes (complex III) and {{iron–sulfur proteins}} (complex I) (S10 p.33).",
        "About {{90%}} of iron needs come from recycled red cells (by {{splenic macrophages}}) and 10% from diet (S10 p.33, p.37).",
        "{{Heme iron}} (animal, Fe²⁺): heme carrier protein → heme oxygenase frees Fe²⁺. {{Non-heme}} (plant, Fe³⁺): duodenal cytochrome b + {{vitamin C}} → Fe²⁺ → DMT1 (S10 p.34–35).",
        "Iron absorption in duodenum: Fe³⁺ reduced to **Fe²⁺** → enters enterocyte via **DMT1** → stored as **ferritin** OR exported via **{{ferroportin}}** → carried in blood by **transferrin**.",
        "**In blood** Fe²⁺ is oxidized and travels as {{Fe³⁺ on transferrin}}; stored as Fe³⁺ in {{ferritin}} (S10 p.34).",
        "**{{Hepcidin}}** (secreted by liver when iron stores/inflammation are high): binds and **degrades ferroportin** → blocks intestinal iron export. Loss-of-function → **hereditary hemochromatosis** (iron overload)."
      ]
    },
    {
      "title": "8. Iron Deficiency vs. Overload",
      "cite": "S10 p.33, p.37–38",
      "intro": "When that control fails or the supply runs low, one blood test separates too little from too much.",
      "bullets": [],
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
      "intro": "Blood has three jobs, and the lecture takes them in turn: carrying, stopping leaks, and defending.",
      "bullets": [
        "{{Transport}}: gases, nutrients, waste and hormones.",
        "{{Regulation}}: temperature, pH and water balance.",
        "{{Protection}}: white cells fight infection; clotting stops bleeding."
      ]
    },
    {
      "title": "2. What Blood Is Made Of",
      "cite": "S12 p.6–15",
      "intro": "Spin a tube of blood and it separates into layers. Each layer does one of those jobs.",
      "heads": {
        "0": "The layers",
        "3": "Making blood cells"
      },
      "bullets": [
        "Centrifuged blood: **Plasma (~55%)**, **Buffy coat (<1%: WBCs + platelets)**, **Erythrocytes/RBCs (~45% = hematocrit)**.",
        "Plasma (~92% water, ~7% proteins): **Albumin** (oncotic pressure & carrier), **Globulins** (antibodies/transport), **Fibrinogen** (clotting).",
        "{{Low albumin}} suggests chronic liver disease or kidney damage (S12 p.7).",
        "{{Red marrow}} (ribs, pelvis, sternum, vertebrae) makes blood; {{yellow marrow}} (long-bone shafts) stores fat (S12 p.9).",
        "**Hematopoiesis** occurs mainly in **red bone marrow**; **EPO** (from kidney) drives erythropoiesis. Mature RBCs are anucleate **biconcave discs** (~120-day lifespan)."
      ]
    },
    {
      "title": "3. Blood Groups & Transfusion",
      "cite": "S12 p.6–15",
      "intro": "Red cells carry surface antigens, so giving blood safely means matching them.",
      "heads": {
        "0": "The rule",
        "2": "When it goes wrong",
        "4": "Before transfusion"
      },
      "bullets": [
        "{{Antigen}} on red cells decides the blood group; {{antibody}} in plasma decides what cannot be received (S12 p.12).",
        "**ABO & Rh(D)**: **O** = universal RBC donor (no A/B Ag); **AB** = universal RBC recipient (no anti-A/B Ab). **Rh−** individuals lack natural anti-D until sensitized → **cross-match** before transfusion.",
        "Wrong blood: recipient antibodies bind donor red cells → {{acute hemolytic transfusion reaction}} (S12 p.11–12).",
        "{{Hemolytic disease of the newborn}}: an Rh− mother exposed to D antigen makes anti-D; the IgG crosses the placenta and destroys a later Rh+ baby’s red cells (listed as an objective on S12 p.4; mechanism added from general knowledge).",
        "Before transfusion: {{type}} ABO and Rh → {{cross-match}} recipient plasma with donor red cells → screen donor for infection and antibodies (S12 p.15)."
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
      "title": "4. Stopping a Bleed: Three Steps",
      "cite": "S12 p.18–30",
      "intro": "Next, blood must seal a leak. Three steps overlap, from fast and weak to slow and strong.",
      "heads": {
        "0": "Before injury",
        "1": "Step 1: spasm",
        "2": "Step 2: platelet plug",
        "4": "Step 3: coagulation"
      },
      "bullets": [
        "**Healthy endothelium** releases {{NO and PGI₂}}, so platelets do not stick (S12 p.20).",
        "**Vascular spasm**: immediate smooth muscle constriction (neural reflex plus {{endothelin}}, serotonin and noradrenaline). It slows but does not stop bleeding (S12 p.19).",
        "**Platelet plug formation**: **platelets** (cell fragments from megakaryocytes) **adhere** to exposed collagen via **{{vWF}}** → **activate** (release ADP, serotonin, **TXA₂**) → **aggregate** into temporary plug.",
        "**ADP** {{recruits}} platelets; TXA₂ and serotonin increase spasm and aggregation → {{positive feedback}} (S12 p.23).",
        "**Coagulation (secondary hemostasis)**: intrinsic + extrinsic pathways converge at **Factor X → Thrombin (IIa) → Fibrinogen → cross-linked {{fibrin mesh}}**."
      ]
    },
    {
      "title": "5. Coagulation & Clot Breakdown",
      "cite": "S12 p.24–28",
      "intro": "Look closer at the third step: how the fibrin mesh forms, and how it is removed once the vessel heals.",
      "bullets": [
        "1) Intrinsic and extrinsic pathways → {{prothrombin activator}} → 2) prothrombin → {{thrombin}} → 3) fibrinogen → {{fibrin}}, then cross-linked.",
        "After prothrombin activator forms, a clot appears in {{10–15 seconds}} (S12 p.25).",
        "**Fibrinolysis**: endothelial {{tPA}} turns plasminogen into **{{plasmin}}**, which cuts fibrin and dissolves healed clots. It starts in minutes and finishes over days to weeks (S12 p.27–28)."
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
      "title": "6. Too Much or Too Little Clotting",
      "cite": "S12 p.17, p.29–31",
      "intro": "The balance can fail either way: a clot where none is needed, or bleeding that does not stop.",
      "heads": {
        "0": "Too much: DVT",
        "4": "Too little: von Willebrand disease"
      },
      "bullets": [
        "**DVT causes** ({{Virchow’s triad}}, name added): {{hypercoagulability, endothelial damage, venous stasis}} (S12 p.29).",
        "Risks for **DVT**: immobility, leg injury, long travel, pregnancy, oral contraceptives, intravascular devices, obesity and cancer (S12 p.29).",
        "Signs: {{one swollen}}, warm, red, painful leg; worse walking and better raised (S12 p.30).",
        "Tests: {{D-dimer}} and leg {{venous ultrasound}}. Treatment: {{anticoagulants}} (**warfarin, rivaroxaban**); advanced cases may need catheter-directed thrombolysis (S12 p.30).",
        "{{Von Willebrand disease}}: low or faulty vWF → poor platelet adhesion → nosebleeds, easy bruising, heavy periods. Treatment: desmopressin or vWF concentrate (an objective on S12 p.17, but not explained in the slides; general knowledge)."
      ]
    },
    {
      "title": "7. Two Arms of Immunity",
      "cite": "S12 p.38, p.45",
      "intro": "The last job is defense. Compare the two arms first, then take each in detail.",
      "bullets": [
        "The two arms work together: macrophages digest pathogens and can present antigen to T cells."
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
      "title": "8. Innate Immunity & Phagocytosis",
      "cite": "S12 p.38–44",
      "intro": "The innate arm is always present and acts first.",
      "heads": {
        "0": "Who responds",
        "3": "How a microbe is found and eaten"
      },
      "bullets": [
        "{{First line}}: skin, mucous membranes, cilia, stomach acid, and enzymes in tears, saliva and sweat. {{Second line}}: neutrophils, macrophages, NK cells (S12 p.39–40).",
        "Rapid, non-specific, **NO immunological memory**: physical/chemical barriers, complement, **neutrophils** (first responders), **macrophages** (APC + phagocytosis), **eosinophils** (parasites/allergy), **basophils/mast cells** (histamine), **NK cells** (induce **apoptosis** in virus-infected & tumor cells).",
        "{{Extravasation}}: white cells leave the blood to reach infected tissue. {{Monocytes}} become macrophages in tissue (S12 p.42, p.44).",
        "**Macrophages** use {{pattern recognition receptors}} such as toll-like receptors to detect microbial patterns such as {{LPS}} (S12 p.41).",
        "Phagocytosis in 5 steps: {{attach}} → {{engulf}} (phagosome) → {{fuse}} with lysosome (phagolysosome) → {{digest}} (residual body) → {{exocytosis}} of waste (S12 p.41)."
      ]
    },
    {
      "title": "9. Adaptive Immunity: B Cells, T Cells & Antibodies",
      "cite": "S12 p.45–48",
      "intro": "If the innate arm is not enough, the slower arm makes a precise response and remembers it.",
      "heads": {
        "1": "Antibodies",
        "4": "T cells"
      },
      "bullets": [
        "Slower initial onset, antigen-specific, generates **immunological memory**.",
        "**Humoral (B cells → plasma cells)**: secrete antibodies (**{{IgG}}** most abundant, crosses placenta; **IgA** mucosal/breast milk; **IgM** first response pentamer; **IgE** allergy/parasites; **IgD** BCR).",
        "{{Antibody}} = Y shape: two {{Fab}} arms bind antigen; the {{Fc}} stem activates host defense (S12 p.48).",
        "**IgG** {{opsonizes}} pathogens and is the only class to cross the placenta; IgE triggers {{mast cell}} degranulation (S12 p.48).",
        "**Cell-mediated (T cells)**: **CD4⁺ Helper T cells** (recognize **MHC II** on APCs; coordinate immune response) and **CD8⁺ Cytotoxic T cells** (recognize **MHC I** on all nucleated cells; kill infected/tumor cells)."
      ]
    },
    {
      "title": "10. When Immunity Overreacts: Allergy & Asthma",
      "cite": "S12 p.49–52",
      "intro": "The same defenses can respond to something harmless.",
      "bullets": [
        "{{Allergy}} = immune overreaction to a harmless {{allergen}} (S12 p.49).",
        "{{Acute asthma}}: reversible airway inflammation and narrowing that can become life-threatening (S12 p.49).",
        "Features: dry cough worse at {{night}}, end-expiratory {{wheeze}}, breathlessness, chest tightness (S12 p.51).",
        "Diagnosis: {{spirometry}} with bronchodilator response. Treatment: {{β₂ agonist}} (albuterol) relaxes airway smooth muscle (S12 p.51)."
      ]
    }
  ]
};
