// MEDF1010 question bank (loaded on demand, never on lecture pages)
export const BASE_ITEMS = [
  {
    "id": "q_l6_fh_saq",
    "topicId": "L6",
    "mode": "drill",
    "type": "free_recall",
    "isSaq": true,
    "highYield": true,
    "prereqId": "c_l3_enzyme",
    "source": "06 Slides (pp. 19, 22) · 06 Key Notes (p. 1)",
    "prompt": "A patient with Familial Hypercholesterolemia has yellow spots (xanthomas) on the knees and is prescribed a statin. (1) Name the lipoprotein involved and explain how its composition determines its density and size. (2) What accumulates in the yellow spots? (3) Explain the exact enzymatic mechanism of statins.",
    "placeholder": "Write your structured answer from memory (lipoprotein, lipid:protein ratio → density/size, xanthoma content, statin target & inhibition type)...",
    "conceptUnits": [
      {
        "id": "ldl",
        "label": "Identifies LDL (low-density lipoprotein)",
        "groups": [
          [
            "ldl",
            "low density lipoprotein",
            "low-density lipoprotein"
          ]
        ]
      },
      {
        "id": "ratio",
        "label": "Explains lipid-to-protein ratio → higher lipid lowers density and increases size (opposite relationship)",
        "groups": [
          [
            "lipid",
            "cholesterol",
            "protein"
          ],
          [
            "density",
            "dense",
            "lighter",
            "size",
            "diameter",
            "opposite",
            "inverse"
          ]
        ]
      },
      {
        "id": "xanthoma",
        "label": "Identifies cholesterol / excessive LDL accumulation in yellow spots",
        "groups": [
          [
            "cholesterol",
            "ldl"
          ]
        ]
      },
      {
        "id": "hmg",
        "label": "Names HMG-CoA reductase in hepatic endogenous cholesterol synthesis",
        "groups": [
          [
            "hmg-coa",
            "hmg coa",
            "hmgcoa"
          ],
          [
            "reductase",
            "cholesterol synthesis",
            "liver",
            "hepatic"
          ]
        ]
      },
      {
        "id": "comp",
        "label": "Specifies competitive inhibition by statin",
        "groups": [
          [
            "competitive",
            "competitively",
            "inhibit",
            "inhibitor",
            "suppress"
          ]
        ]
      }
    ],
    "misconceptions": [
      {
        "regex": {},
        "warning": "HDL mentioned as FH cause",
        "whyWrong": "HDL (\"good cholesterol\") is protein-rich and clears excess cholesterol; Familial Hypercholesterolemia is caused by defective metabolism/uptake of cholesterol-rich LDL."
      },
      {
        "regex": {},
        "warning": "Inverted density–size relationship",
        "whyWrong": "Lipids are less dense than proteins: more lipid lowers density and increases particle size (size and density are inversely related)."
      }
    ],
    "model": {
      "core": "(a) Low-density lipoprotein (LDL). (b) Lipoprotein density depends on the lipid-to-protein ratio: higher lipid content gives lower density, and particle size is inversely related to density; LDL is cholesterol-rich with intermediate-low density and smaller size than chylomicrons/VLDL but larger than HDL. (c) Accumulation of excessive cholesterol-rich LDL (cholesterol deposits/xanthomas). (d) Statins act as competitive inhibitors of HMG-CoA reductase, suppressing endogenous cholesterol synthesis in the liver.",
      "mechanism": "Lowering intracellular hepatic cholesterol via HMG-CoA reductase inhibition triggers upregulation of hepatic LDL receptors, pulling more circulating LDL out of plasma.",
      "clinical": "Tendon and knee xanthomas are classic physical signs of severe hypercholesterolemia and high premature atherosclerosis risk."
    },
    "followUp": "Quick check: Rank Chylomicron, VLDL, LDL, and HDL from LOWEST to HIGHEST density and state why."
  },
  {
    "id": "q_l6_citrate_seq",
    "topicId": "L6",
    "mode": "drill",
    "type": "sequence",
    "highYield": true,
    "prereqId": "c_l5_metab",
    "source": "06 Slides (p. 5) · 06 Key Notes (p. 1)",
    "prompt": "Reconstruct the Citrate Shuttle transporting mitochondrial Acetyl-CoA to the cytosol for fatty acid synthesis, AND explain WHY Acetyl-CoA cannot cross directly and what cleaves citrate.",
    "steps": [
      "Mitochondrial Acetyl-CoA (C2) condenses with mitochondrial oxaloacetate (C4) to form citrate (C6).",
      "Mitochondrial citrate is exported across the inner mitochondrial membrane via the citrate transporter into the cytosol.",
      "Cytosolic citrate (C6) is cleaved by citrate lyase into cytosolic Acetyl-CoA (C2) and oxaloacetate (C4).",
      "Cytosolic Acetyl-CoA enters fatty acid synthesis (using NADPH reducing power)."
    ],
    "whyPlaceholder": "State WHY this shuttle is required and which enzyme cleaves cytosolic citrate...",
    "conceptUnits": [
      {
        "id": "impermeable",
        "label": "Inner mitochondrial membrane is impermeable to Acetyl-CoA",
        "groups": [
          [
            "impermeable",
            "cannot cross",
            "cant cross",
            "membrane",
            "no transporter"
          ]
        ]
      },
      {
        "id": "lyase",
        "label": "Cytosolic citrate lyase cleaves citrate back into Acetyl-CoA + OAA",
        "groups": [
          [
            "citrate lyase",
            "lyase",
            "cleave"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "1. Mitochondrial Acetyl-CoA (C2) + OAA (C4) → Citrate (C6). 2. Citrate exits via the citrate transporter to the cytosol. 3. Cytosolic citrate lyase cleaves citrate (C6) into Acetyl-CoA (C2) + OAA (C4). 4. Cytosolic Acetyl-CoA fuels fatty acid synthesis.",
      "mechanism": "The inner mitochondrial membrane lacks a direct transporter for Acetyl-CoA, so condensing it into citrate provides a transportable C6 carrier.",
      "clinical": "High insulin/fed state favors citrate export to cytosol for lipogenesis, whereas fasting shifts hepatic metabolism toward β-oxidation and ketogenesis."
    }
  },
  {
    "id": "q_l6_betaox_seq",
    "topicId": "L6",
    "mode": "drill",
    "type": "sequence",
    "highYield": true,
    "source": "06 Slides (p. 26) · 06 Key Notes (pp. 1, 2)",
    "prompt": "Order the 4 repeating enzymatic reactions of fatty acid β-oxidation, AND state how many Acetyl-CoA molecules are produced from one C16 palmitic acid.",
    "steps": [
      "Dehydrogenase oxidizes fatty acyl-CoA, generating FADH2 (creating a trans double bond).",
      "Hydratase adds a water molecule (H2O) across the –C=C– double bond.",
      "Second dehydrogenase oxidizes the hydroxyl group, generating NADH.",
      "Thiolase cleaves off a 2-carbon Acetyl-CoA unit, shortening the acyl-CoA chain by 2 carbons."
    ],
    "whyPlaceholder": "How many Acetyl-CoA come from C16 palmitic acid, and how many cycles does it take?",
    "conceptUnits": [
      {
        "id": "eight",
        "label": "Produces 8 Acetyl-CoA from C16 palmitic acid",
        "groups": [
          [
            "8",
            "eight"
          ]
        ]
      },
      {
        "id": "seven",
        "label": "Requires 7 cycles of β-oxidation (optional bonus detail)",
        "groups": [
          [
            "7",
            "seven",
            "cycle",
            "16/2",
            "two carbon",
            "2-carbon"
          ]
        ],
        "optional": true
      }
    ],
    "misconceptions": [
      {
        "regex": {},
        "warning": "16 Acetyl-CoA is double the real yield",
        "whyWrong": "Each Acetyl-CoA contains 2 carbons, so a 16-carbon palmitic acid yields 16 / 2 = 8 Acetyl-CoA (in 7 cleavage cycles)."
      }
    ],
    "model": {
      "core": "Sequence: (1) Dehydrogenase → FADH2, (2) Hydratase (+H2O to break –C=C–), (3) Dehydrogenase → NADH, (4) Thiolase → Acetyl-CoA. One C16 palmitic acid yields 8 Acetyl-CoA (via 7 cycles).",
      "mechanism": "Each cycle removes 2 carbons from the β-carbon end, generating 1 FADH2 and 1 NADH that feed the ETC, plus Acetyl-CoA for the Krebs cycle (or ketogenesis in fasting).",
      "clinical": "Defects in β-oxidation enzymes impair fasting energy generation and cause hypoketotic hypoglycemia."
    }
  },
  {
    "id": "q_l6_lipoprotein_spatial",
    "topicId": "L6",
    "mode": "drill",
    "type": "spatial",
    "highYield": true,
    "diagramId": "lipoproteins",
    "source": "06 Slides (pp. 19, 20) · 06 Key Notes (p. 1)",
    "prompt": "Spatial & Functional Spectrum: Click the lipoprotein class that is MOST cholesterol-rich and implicated in Familial Hypercholesterolemia, AND click the smallest, most protein-rich (\"good cholesterol\") lipoprotein, then explain the trend.",
    "targetIds": [
      "ldl",
      "hdl"
    ],
    "whyPlaceholder": "Explain how lipid-to-protein ratio governs size vs. density across Chylomicron → VLDL → IDL → LDL → HDL...",
    "conceptUnits": [
      {
        "id": "trend",
        "label": "Higher lipid:protein = larger size & lower density; higher protein:lipid = smaller size & higher density",
        "groups": [
          [
            "lipid",
            "protein",
            "triglyceride"
          ],
          [
            "density",
            "size",
            "smaller",
            "larger",
            "inverse",
            "opposite"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "LDL is cholesterol-rich (defective clearance causes Familial Hypercholesterolemia). HDL is the smallest, densest, most protein-rich lipoprotein (\"good cholesterol\"). Chylomicrons are largest and least dense (triglyceride-rich).",
      "mechanism": "As triglycerides are unloaded in tissues, particle diameter shrinks and the relative protein proportion rises, increasing hydrated density.",
      "clinical": "Elevated LDL promotes arterial plaque deposition, whereas HDL mediates reverse cholesterol transport back to the liver."
    }
  },
  {
    "id": "q_l6_dka_apply",
    "topicId": "L6",
    "mode": "apply",
    "type": "free_recall",
    "highYield": true,
    "prereqId": "c_l1_buffer",
    "source": "06 Slides (p. 34) · 06 Key Notes (p. 2)",
    "prompt": "PERTURBATION SCENARIO: A Type 1 Diabetes patient misses insulin doses. Fatty acid mobilization surges and hepatic gluconeogenesis is maximally active. Trace the biochemical chain leading to (1) ketoacidosis and (2) rapid deep hyperventilation.",
    "placeholder": "Trace: lack of insulin → lipolysis/β-oxidation → Acetyl-CoA fate → keto-acids → blood pH → respiratory compensation...",
    "conceptUnits": [
      {
        "id": "catab",
        "label": "Lack of insulin drives fatty acid/protein catabolism and high β-oxidation",
        "groups": [
          [
            "insulin",
            "lipolysis",
            "fatty acid",
            "beta-oxidation",
            "beta oxidation",
            "catabol"
          ]
        ]
      },
      {
        "id": "shunt",
        "label": "Excess Acetyl-CoA shunted to ketone bodies (active gluconeogenesis)",
        "groups": [
          [
            "acetyl-coa",
            "acetyl coa"
          ],
          [
            "ketone",
            "ketoacid",
            "gluconeogenesis",
            "oaa",
            "oxaloacetate"
          ]
        ]
      },
      {
        "id": "acidosis",
        "label": "Elevated circulating keto-acids cause metabolic acidosis (drop in pH / HCO3-)",
        "groups": [
          [
            "metabolic acidosis",
            "acidosis",
            "acid",
            "ph",
            "bicarbonate",
            "hco3"
          ]
        ]
      },
      {
        "id": "hypervent",
        "label": "Compensatory hyperventilation blows off CO2 to raise blood pH",
        "groups": [
          [
            "hyperventilation",
            "co2",
            "carbon dioxide",
            "lungs",
            "blow off",
            "exhale",
            "respiratory"
          ]
        ]
      }
    ],
    "misconceptions": [
      {
        "regex": {},
        "warning": "CO2 retention worsens acidosis",
        "whyWrong": "Retaining CO2 shifts H2O + CO2 ⇌ H2CO3 ⇌ H+ + HCO3- right, producing MORE H+. The body hyperventilates to expel CO2 and reduce H+."
      }
    ],
    "model": {
      "core": "Lack of insulin causes fatty acids and proteins to be catabolized for energy while hepatic gluconeogenesis is highly active. Excess Acetyl-CoA from β-oxidation is converted into ketone bodies. Elevated keto-acids in blood cause metabolic acidosis, triggering compensatory hyperventilation.",
      "mechanism": "Hyperventilation lowers arterial PCO2, pulling the bicarbonate equilibrium (H+ + HCO3- ⇌ H2CO3 ⇌ H2O + CO2) to the right to consume excess H+ and partially restore blood pH.",
      "clinical": "Classic presentation of Diabetic Ketoacidosis (DKA) with Kussmaul deep rapid breathing and fruity acetone breath."
    }
  },
  {
    "id": "q_l9_cyclin_saq",
    "topicId": "L9",
    "mode": "drill",
    "type": "compare",
    "isSaq": true,
    "highYield": true,
    "source": "09 Slides (pp. 36, 37) · 09 Key Notes (p. 3)",
    "prompt": "DISCRIMINATION DRILL (Past SAQ): Distinguish Cyclins vs. Cyclin-Dependent Kinases (Cdks), and explain how G1 cyclins and Mitotic cyclins drive the eukaryotic cell cycle control system.",
    "pairA": "Cyclin-Dependent Kinases (Cdks)",
    "pairB": "Cyclins",
    "fields": [
      {
        "key": "role",
        "label": "Molecular Role / Catalytic Activity",
        "placeholderA": "What enzymatic reaction do Cdks perform & on which residues?",
        "placeholderB": "What is the regulatory role of cyclins?"
      },
      {
        "key": "level",
        "label": "Cellular Concentration Across Cycle",
        "placeholderA": "Constant or fluctuating?",
        "placeholderB": "Constant or fluctuating?"
      },
      {
        "key": "checkpoints",
        "label": "Checkpoint Pairing (G1→S vs. G2→M)",
        "placeholderA": "How do Cdks trigger phase transitions?",
        "placeholderB": "Which cyclins drive G1→S and G2→M?"
      }
    ],
    "conceptUnits": [
      {
        "id": "cdk_enz",
        "label": "Cdks are protein kinases that phosphorylate target proteins on Ser/Thr",
        "groups": [
          [
            "kinase",
            "phosphorylat"
          ],
          [
            "serine",
            "threonine",
            "ser",
            "thr",
            "target protein",
            "enzyme"
          ]
        ]
      },
      {
        "id": "cyc_reg",
        "label": "Cyclins bind Cdks to activate/control their phosphorylation ability",
        "groups": [
          [
            "bind",
            "activat",
            "control",
            "regulat"
          ],
          [
            "cdk"
          ]
        ]
      },
      {
        "id": "levels",
        "label": "Cdk levels stay roughly constant while Cyclin levels vary/fluctuate",
        "groups": [
          [
            "constant",
            "stable",
            "unchanged"
          ],
          [
            "vary",
            "fluctuat",
            "oscillat",
            "change",
            "rise",
            "fall"
          ]
        ]
      },
      {
        "id": "phases",
        "label": "G1 cyclins bind Cdk for G1→S entry; Mitotic cyclins bind Cdk during G2 for entry into M (mitosis)",
        "groups": [
          [
            "g1",
            "s phase",
            "s-phase"
          ],
          [
            "mitotic",
            "g2",
            "mitosis",
            "m phase"
          ]
        ]
      }
    ],
    "misconceptions": [
      {
        "regex": {},
        "warning": "Swapped Cyclin vs. Cdk concentration!",
        "whyWrong": "Cyclins are named for their CYCLING (fluctuating) levels across the cell cycle; Cdks are the biocatalyst enzymes whose levels stay roughly constant. Mixing them up costs full marks in MEDF1010 SAQs!"
      },
      {
        "regex": {},
        "warning": "Cdks do not drive control by fluctuating concentration",
        "whyWrong": "Cdk protein levels remain roughly constant; their kinase activity switches on and off depending on cyclin binding."
      }
    ],
    "model": {
      "core": "Cdks (cyclin-dependent protein kinases) are enzymes that trigger cell-cycle events by phosphorylating target proteins on serine and threonine residues; their cellular levels stay roughly constant. Cyclins are regulatory proteins whose levels fluctuate across the cell cycle; they bind Cdks to control their kinase activity. G1 cyclins bind Cdks in G1 to drive S-phase entry; Mitotic cyclins bind Cdks in G2 to drive entry into mitosis (M phase).",
      "mechanism": "Targeted proteolysis of mitotic cyclins at anaphase inactivates M-Cdk, allowing mitotic exit and resetting the cycle for a new G1.",
      "clinical": "Overexpression of G1 cyclins (e.g., Cyclin D1) or loss of Cdk inhibitors drives unchecked proliferation in human cancers."
    }
  },
  {
    "id": "q_l9_proofread_fb",
    "topicId": "L9",
    "mode": "drill",
    "type": "fill_blank",
    "highYield": true,
    "source": "09 Slides (pp. 23, 24) · 09 Key Notes (p. 2)",
    "prompt": "Targeted Recall: Fill in the exact mechanistic terms for DNA replication proofreading and cell cycle phase order.",
    "blanks": [
      {
        "id": "b1",
        "before": "DNA polymerase proofreads and removes mismatched nucleotides using its",
        "after": "exonuclease activity.",
        "answers": [
          "3' to 5'",
          "3'-to-5'",
          "3'->5'",
          "3'→5'",
          "3 to 5",
          "3-5",
          "3->5",
          "3'-5'"
        ]
      },
      {
        "id": "b2",
        "before": "The two newly synthesized strands at the replication fork are the",
        "after": "strand (continuous) and the lagging strand.",
        "answers": [
          "leading"
        ]
      },
      {
        "id": "b3",
        "before": "In the cell cycle, the phase AFTER DNA replication (S phase) and BEFORE mitosis (M phase) is the",
        "after": "phase.",
        "answers": [
          "g2",
          "g2 phase"
        ]
      }
    ],
    "conceptUnits": [],
    "misconceptions": [],
    "model": {
      "core": "DNA polymerase proofreads via 3'→5' exonuclease activity (\"exo\" = from the end, \"nuclease\" = removes nucleotide). The replication fork forms a leading strand and a lagging strand. G2 phase follows S phase and precedes M phase.",
      "mechanism": "Because DNA synthesis proceeds 5'→3', backing up one base to excise a wrong nucleotide requires 3'→5' directionality.",
      "clinical": "Impaired DNA proofreading or mismatch repair increases somatic mutation burden and cancer predisposition."
    }
  },
  {
    "id": "q_l9_cellcycle_spatial",
    "topicId": "L9",
    "mode": "drill",
    "type": "spatial",
    "highYield": true,
    "diagramId": "cellcycle",
    "source": "09 Slides (p. 41) · 09 Key Notes (p. 3)",
    "prompt": "Spatial Ring Drill: Click the phase where DNA is replicated AND the phase where Mitotic Cyclins bind Cdk to trigger entry into Mitosis, then explain the difference between Apoptosis and Necrosis.",
    "targetIds": [
      "s_phase",
      "g2_phase"
    ],
    "whyPlaceholder": "Contrast Apoptosis vs. Necrosis (programmed vs accidental, inflammation, membrane integrity)...",
    "conceptUnits": [
      {
        "id": "apop",
        "label": "Apoptosis is programmed/controlled cell death without inflammation (membrane intact/apoptotic bodies)",
        "groups": [
          [
            "apoptosis",
            "programmed",
            "controlled",
            "no inflammation",
            "clean",
            "shrink"
          ]
        ]
      },
      {
        "id": "necr",
        "label": "Necrosis is unprogrammed/accidental lytic cell death causing inflammation/spillage",
        "groups": [
          [
            "necrosis",
            "lytic",
            "rupture",
            "burst",
            "inflammation",
            "swell",
            "accidental",
            "injury"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "S phase = DNA replication. G2 phase = post-replication phase where Mitotic cyclins bind Cdk to trigger M phase (mitosis). Apoptosis is programmed, energy-dependent cell death (cell shrinkage, intact membrane, phagocytosed cleanly); Necrosis is traumatic/uncontrolled cell swelling and rupture releasing intracellular contents and triggering inflammation.",
      "mechanism": "Caspase cascades dismantle the cell from inside during apoptosis without leaking DAMPs into surrounding tissue.",
      "clinical": "Ischemic infarction causes coagulative necrosis with inflammation, whereas viral/tumor clearance by NK cells induces apoptosis."
    }
  },
  {
    "id": "q_l10_gpcr_rtk_saq",
    "topicId": "L10",
    "mode": "drill",
    "type": "compare",
    "isSaq": true,
    "highYield": true,
    "source": "11 Slides (Cell V) (pp. 23, 29) · 11 Key Notes (Cell V) (pp. 1, 2)",
    "prompt": "DISCRIMINATION DRILL (Past 10-mark SAQ): Compare the β-Adrenergic Receptor vs. the Insulin Receptor across all 5 exam criteria (Structure, Activation, Signaling Pathway, Response Time, Ligands).",
    "pairA": "β-Adrenergic Receptor (GPCR)",
    "pairB": "Insulin Receptor (RTK)",
    "fields": [
      {
        "key": "struct",
        "label": "1. Receptor Class & Transmembrane Structure",
        "placeholderA": "Class & TM domains...",
        "placeholderB": "Class & domains (extracellular, TM, intracellular)..."
      },
      {
        "key": "act",
        "label": "2. Activation Mechanism",
        "placeholderA": "What happens to G-protein upon ligand binding?",
        "placeholderB": "What happens to intracellular kinase domain?"
      },
      {
        "key": "path",
        "label": "3. Signaling Pathway / Second Messengers",
        "placeholderA": "Key second messenger...",
        "placeholderB": "Phosphorylation cascade / gene expression..."
      },
      {
        "key": "time_lig",
        "label": "4 & 5. Response Time + Example Ligands",
        "placeholderA": "Speed + ligands...",
        "placeholderB": "Speed + ligands..."
      }
    ],
    "conceptUnits": [
      {
        "id": "classes",
        "label": "β-adrenergic = GPCR (7-TM); Insulin = RTK (kinase-linked, single TM + intracellular kinase domain)",
        "groups": [
          [
            "gpcr",
            "g-protein coupled",
            "g protein coupled",
            "7",
            "seven"
          ],
          [
            "rtk",
            "tyrosine kinase",
            "kinase-linked",
            "kinase linked",
            "intracellular kinase"
          ]
        ]
      },
      {
        "id": "act",
        "label": "GPCR activates G-protein (GDP→GTP); RTK undergoes tyrosine autophosphorylation",
        "groups": [
          [
            "g-protein",
            "g protein",
            "gtp",
            "gdp"
          ],
          [
            "autophosphorylation",
            "tyrosine",
            "phosphorylat"
          ]
        ]
      },
      {
        "id": "path",
        "label": "GPCR uses second messengers (cAMP / PKA); RTK phosphorylates downstream signaling proteins / alters gene expression",
        "groups": [
          [
            "camp",
            "second messenger",
            "adenylyl cyclase",
            "pka"
          ],
          [
            "downstream",
            "gene expression",
            "mapk",
            "pi3k",
            "irs",
            "transcription"
          ]
        ]
      },
      {
        "id": "speed",
        "label": "GPCR = rapid response (seconds); RTK = slower response (minutes, gene expression)",
        "groups": [
          [
            "rapid",
            "fast",
            "quick",
            "second"
          ],
          [
            "slow",
            "minute",
            "hour",
            "gene"
          ]
        ]
      },
      {
        "id": "ligands",
        "label": "Ligands: Adrenaline/epinephrine/noradrenaline (β-AR) vs. Insulin/growth factors like EGF (RTK)",
        "groups": [
          [
            "adrenaline",
            "epinephrine",
            "noradrenaline",
            "norepinephrine",
            "albuterol"
          ],
          [
            "insulin",
            "egf",
            "growth factor"
          ]
        ]
      }
    ],
    "misconceptions": [
      {
        "regex": {},
        "warning": "Swapped receptor families!",
        "whyWrong": "β-adrenergic receptors are 7-TM G-Protein Coupled Receptors (GPCRs); Insulin receptors are Receptor Tyrosine Kinases (RTKs)."
      }
    ],
    "model": {
      "core": "β-Adrenergic Receptor = GPCR (7 transmembrane domains) | Insulin Receptor = Receptor Tyrosine Kinase (extracellular ligand-binding, single TM, intracellular tyrosine kinase domain). Activation: GPCR activates heterotrimeric G-protein (GDP→GTP) | RTK activates intracellular kinase domain for tyrosine autophosphorylation. Pathway: GPCR generates second messengers (e.g., cAMP) | RTK phosphorylates downstream signaling proteins and alters gene expression. Speed: GPCR is rapid (seconds) | RTK is slower (minutes). Ligands: Adrenaline/noradrenaline vs. Insulin (and growth factors like EGF).",
      "mechanism": "Second-messenger cascades amplify a single ligand-GPCR event exponentially in seconds, whereas RTK signaling coordinates sustained metabolic and transcriptional programs.",
      "clinical": "β2-agonists (albuterol) rapidly relax airway smooth muscle in acute asthma; insulin resistance impairs RTK signaling in Type 2 Diabetes."
    }
  },
  {
    "id": "q_l10_modes_fb",
    "topicId": "L10",
    "mode": "drill",
    "type": "fill_blank",
    "highYield": true,
    "source": "11 Slides (Cell V) (pp. 5, 9) · 11 Key Notes (Cell V) (p. 1)",
    "prompt": "Targeted Recall: Identify the exact cell-cell signaling mode and ligand pharmacology terms.",
    "blanks": [
      {
        "id": "b1",
        "before": "Signaling where a hormone (e.g., testosterone) acts on intracellular receptors inside the SAME cell without ever being released outside is called",
        "after": "signaling.",
        "answers": [
          "intracrine"
        ]
      },
      {
        "id": "b2",
        "before": "Direct cell-to-cell communication via gap junctions (cardiac muscle) or surface protein contact (T-cell CD40) is called",
        "after": "signaling.",
        "answers": [
          "juxtacrine"
        ]
      },
      {
        "id": "b3",
        "before": "VEGF released into the extracellular space acting on nearby endothelial cells in the same tissue is an example of",
        "after": "signaling.",
        "answers": [
          "paracrine"
        ]
      },
      {
        "id": "b4",
        "before": "A ligand that binds a receptor and prevents activation by agonists (System OFF) is called an",
        "after": ".",
        "answers": [
          "antagonist"
        ]
      }
    ],
    "conceptUnits": [],
    "misconceptions": [],
    "model": {
      "core": "Intracrine = synthesized and acts within the same cell without secretion (testosterone). Juxtacrine = direct contact via gap junctions (cardiac myocytes) or surface proteins (CD40). Paracrine = acts on nearby cells in same tissue (VEGF). Antagonist = binds receptor and blocks agonist activation (System OFF).",
      "mechanism": "Autocrine differs from intracrine because autocrine signals (e.g., cancer growth factors) ARE secreted outside the cell to bind the cell’s own surface receptors.",
      "clinical": "Pharmacologic antagonists (e.g., β-blockers) competitively occupy receptors without triggering conformational activation."
    }
  },
  {
    "id": "q_l11_vitd_seq",
    "topicId": "L11",
    "mode": "drill",
    "type": "sequence",
    "highYield": true,
    "source": "10 Slides (Minerals & Vitamins) (pp. 13, 14) · 10 Key Notes (Minerals & Vitamins) (p. 1)",
    "prompt": "Reconstruct the Vitamin D activation pathway from inactive D2/D3 to bone mineralization, AND explain WHY Chronic Kidney Disease (CKD) causes rickets/osteomalacia.",
    "steps": [
      "Inactive Vitamin D2 (ergocalciferol) or D3 (cholecalciferol, diet or skin sunlight) enters circulation.",
      "First hydroxylation occurs in the LIVER by 25-hydroxylase to form 25-OH Vitamin D3.",
      "Second hydroxylation occurs in the KIDNEYS by 1-hydroxylase to form active 1,25-(OH)2 Vitamin D3 (Calcitriol).",
      "Calcitriol binds intracellular nuclear receptors in small intestine to induce Calbindin (↑Ca2+ absorption) and promotes osteoblast mineralization of bone."
    ],
    "whyPlaceholder": "Explain WHY Chronic Kidney Disease impairs bone mineralization...",
    "conceptUnits": [
      {
        "id": "ckd_enz",
        "label": "CKD impairs renal 1-hydroxylase (blocks second hydroxylation)",
        "groups": [
          [
            "1-hydroxylase",
            "1 hydroxylase",
            "second hydroxylation",
            "kidney",
            "renal"
          ]
        ]
      },
      {
        "id": "calcitriol",
        "label": "Reduces active Calcitriol → reduced Calbindin/Ca2+ absorption & poor bone mineralization",
        "groups": [
          [
            "calcitriol",
            "1,25",
            "calbindin",
            "calcium",
            "ca2+",
            "mineralization"
          ]
        ]
      }
    ],
    "misconceptions": [
      {
        "regex": {},
        "warning": "Swapped liver vs. kidney hydroxylases!",
        "whyWrong": "LIVER performs the 1st hydroxylation (25-hydroxylase → 25-OH D3); KIDNEY performs the 2nd hydroxylation (1-hydroxylase → active 1,25-(OH)2 D3 / Calcitriol)."
      }
    ],
    "model": {
      "core": "D2/D3 (inactive) → Liver 25-hydroxylase → 25-OH D3 → Kidney 1-hydroxylase → Active 1,25-(OH)2 D3 (Calcitriol) → activates nuclear receptor → intestinal Calbindin ↑Ca2+ absorption & osteoblast Ca2+ mineralization. In CKD, failing kidneys cannot perform 1-hydroxylation, causing Calcitriol deficiency and incomplete bone mineralization (soft, pliable bones / fractures).",
      "mechanism": "Even with adequate dietary Vitamin D or sun exposure, loss of renal 1-hydroxylase traps Vitamin D in its inactive 25-OH form.",
      "clinical": "Hypovitaminosis D causes Rickets (collagen matrix forms but Ca2+ mineralization fails); Hypervitaminosis D causes hypercalcemia, muscle weakness, and renal calculi (kidney stones)."
    }
  },
  {
    "id": "q_l11_vita_apply",
    "topicId": "L11",
    "mode": "apply",
    "type": "free_recall",
    "highYield": true,
    "prereqId": "c_l6_lipids",
    "source": "10 Slides (Minerals & Vitamins) (pp. 10, 11) · 10 Key Notes (Minerals & Vitamins) (p. 1)",
    "prompt": "CLINICAL & MECHANISTIC SCENARIO: (1) Why does circulating Retinol-Binding Protein (RBP) bind Transthyretin in blood? (2) Contrast the ocular signs of Hypovitaminosis A vs. the systemic/teratogenic signs of Hypervitaminosis A.",
    "placeholder": "Explain RBP+transthyretin filtration mechanism, 11-cis retinal/rhodopsin + retinoic acid deficiency signs, and overdose signs...",
    "conceptUnits": [
      {
        "id": "ttr",
        "label": "RBP + Transthyretin prevents glomerular filtration (RBP has low molecular mass)",
        "groups": [
          [
            "glomerular",
            "filtration",
            "kidney",
            "urine",
            "low molecular"
          ],
          [
            "transthyretin",
            "rbp"
          ]
        ]
      },
      {
        "id": "hypo_eye",
        "label": "Deficiency: Night blindness (nyctalopia via 11-cis retinal/rhodopsin) & corneal keratinization (retinoic acid epithelial differentiation)",
        "groups": [
          [
            "night blindness",
            "nyctalopia",
            "rhodopsin",
            "11-cis"
          ],
          [
            "cornea",
            "keratin",
            "epithel",
            "blind"
          ]
        ]
      },
      {
        "id": "hyper",
        "label": "Toxicity: Hair loss, dry skin, hepatomegaly (liver toxicity), teratogenesis",
        "groups": [
          [
            "teratogen",
            "fetus",
            "hepatomegaly",
            "liver",
            "hair loss",
            "dry skin"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "RBP has a low molecular mass, so binding liver-synthesized transthyretin prevents loss via glomerular filtration. Hypovitaminosis A (dietary lack or lipoprotein/fat malabsorption) causes (1) night blindness (nyctalopia — 11-cis retinal + opsin = rhodopsin) and (2) abnormal keratinization of non-squamous corneal epithelium causing vision loss (lack of retinoic acid for epithelial differentiation). Hypervitaminosis A causes hair loss, dry skin, hepatomegaly, and teratogenesis.",
      "mechanism": "Retinoic acid acts on intracellular nuclear receptors to regulate epithelial differentiation genes, explaining why both deficiency and excess disrupt skin/corneal keratinization.",
      "clinical": "Because Vitamin A is fat-soluble and stored in the liver via chylomicrons, excess supplements accumulate to toxic/teratogenic levels (critical counseling in pregnancy)."
    }
  },
  {
    "id": "q_l12_hemostasis_seq",
    "topicId": "L12",
    "mode": "drill",
    "type": "sequence",
    "highYield": true,
    "source": "12 Slides (Hematology & Immunology) (pp. 19, 20) · 12 Key Notes (p. 3)",
    "prompt": "Order the complete Hemostasis & Fibrinolysis sequence after vascular injury, AND specify the molecules bridging platelets to collagen and reinforcing aggregation.",
    "steps": [
      "Vascular spasm: immediate smooth muscle vasoconstriction triggered by vasoconstrictors such as endothelin.",
      "Platelet adhesion: platelets adhere to exposed collagen via von Willebrand factor (vWF) forming a bridge.",
      "Platelet activation & aggregation: platelets develop spiked processes, become stickier, and clump together to form a platelet plug.",
      "Coagulation: fibrin strands reinforce the platelet plug, converting blood from liquid into a stable gel.",
      "Fibrinolysis: plasmin degrades fibrin once repair proceeds, limiting clot size and preventing vessel blockage."
    ],
    "whyPlaceholder": "Name the bridge molecule for adhesion, the 3 activation mediators, and the clot-dissolving enzyme...",
    "conceptUnits": [
      {
        "id": "vwf",
        "label": "von Willebrand factor (vWF) bridges platelets to exposed collagen",
        "groups": [
          [
            "vwf",
            "von willebrand"
          ],
          [
            "collagen",
            "adhesion",
            "bridge"
          ]
        ]
      },
      {
        "id": "med",
        "label": "Activated platelets release ADP, serotonin, and thromboxane A2",
        "groups": [
          [
            "adp"
          ],
          [
            "txa2",
            "thromboxane",
            "serotonin"
          ]
        ]
      },
      {
        "id": "plasmin",
        "label": "Plasmin degrades fibrin during fibrinolysis",
        "groups": [
          [
            "plasmin",
            "fibrinolysis"
          ]
        ]
      }
    ],
    "misconceptions": [
      {
        "regex": {},
        "warning": "Thrombin forms fibrin; Plasmin degrades it!",
        "whyWrong": "Thrombin drives coagulation (fibrinogen → fibrin), whereas PLASMIN mediates fibrinolysis (degrading fibrin clots)."
      }
    ],
    "model": {
      "core": "1. Vascular spasm (endothelin). 2. Platelet plug: Adhesion (vWF bridges platelets to collagen) → Activation (release ADP, serotonin, thromboxane A2) → Aggregation (ADP recruits platelets; TXA2/serotonin enhance aggregation & spasm). 3. Coagulation (fibrin strands reinforce plug). 4. Fibrinolysis (plasmin degrades fibrin).",
      "mechanism": "Positive feedback from ADP and TXA2 rapidly seals the breach, while fibrinolysis prevents pathological thrombosis.",
      "clinical": "In Deep Vein Thrombosis (DVT), elevated D-dimer reflects fibrin breakdown; treatment uses anticoagulants (rivaroxaban, warfarin) or catheter-directed thrombolysis."
    }
  },
  {
    "id": "q_l12_blood_spatial",
    "topicId": "L12",
    "mode": "drill",
    "type": "spatial",
    "highYield": true,
    "diagramId": "blood",
    "source": "12 Slides (Hematology & Immunology) (pp. 6, 7) · 12 Key Notes (p. 1)",
    "prompt": "Spatial Layer Drill: Click the centrifuged blood layer containing LEUKOCYTES & PLATELETS (<1%) AND the densest layer (~45%), then state the 3 major plasma proteins.",
    "targetIds": [
      "buffy",
      "rbc"
    ],
    "whyPlaceholder": "State the % of plasma, water %, and the 3 major plasma proteins...",
    "conceptUnits": [
      {
        "id": "proteins",
        "label": "Major plasma proteins: Albumin, Globulins, and Fibrinogen",
        "groups": [
          [
            "albumin"
          ],
          [
            "globulin"
          ],
          [
            "fibrinogen"
          ]
        ]
      },
      {
        "id": "plasma_pct",
        "label": "Plasma is ~55% of whole blood (90–92% water, 7–8% proteins)",
        "groups": [
          [
            "55",
            "90",
            "92",
            "water"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Centrifuged whole blood: Plasma (~55% — 90–92% water, 7–8% plasma proteins: albumin, globulins, fibrinogen), Buffy coat (<1% — leukocytes and platelets; note platelets are cell fragments), Erythrocytes (~45% — densest layer). Hematopoiesis occurs predominantly in red bone marrow.",
      "mechanism": "Erythrocytes pack at the bottom due to high hemoglobin density, leaving the thin white buffy coat at the plasma–RBC interface.",
      "clinical": "Hematocrit approximates the erythrocyte layer (~45%); low albumin reduces plasma oncotic pressure and causes edema."
    }
  },
  {
    "id": "q_l12_transfusion_apply",
    "topicId": "L12",
    "mode": "apply",
    "type": "free_recall",
    "highYield": true,
    "source": "12 Slides (Hematology & Immunology) (pp. 11, 12) · 12 Key Notes (p. 2)",
    "prompt": "CLINICAL PERTURBATION: A Group O, Rh-negative patient accidentally receives Group A, Rh-positive erythrocytes. (1) Predict the immediate transfusion reaction and its immune mechanism. (2) What happens regarding anti-D antibodies? (3) Which pretransfusion test directly checks recipient plasma against donor RBCs?",
    "placeholder": "Explain Group O antibodies attacking A-antigen, acute hemolytic reaction, Rh-D sensitization, and cross-matching...",
    "conceptUnits": [
      {
        "id": "abo_ab",
        "label": "Group O recipient has both anti-A and anti-B antibodies → binds donor A antigen",
        "groups": [
          [
            "anti-a",
            "anti a",
            "antibodies"
          ],
          [
            "a antigen",
            "antigen a",
            "donor"
          ]
        ]
      },
      {
        "id": "ahtr",
        "label": "Causes acute hemolytic transfusion reaction & donor RBC destruction",
        "groups": [
          [
            "hemolytic",
            "haemolytic",
            "destruction",
            "lysis",
            "destroy"
          ]
        ]
      },
      {
        "id": "rhd",
        "label": "Rh-negative lacks natural anti-D, but Rh+ exposure stimulates anti-D production (sensitization)",
        "groups": [
          [
            "anti-d",
            "anti d",
            "d antigen"
          ],
          [
            "natural",
            "sensitiz",
            "stimulat",
            "produce",
            "exposure"
          ]
        ]
      },
      {
        "id": "cross",
        "label": "Cross-matching mixes recipient plasma with donor erythrocytes",
        "groups": [
          [
            "cross-match",
            "crossmatch",
            "cross match"
          ]
        ]
      }
    ],
    "misconceptions": [
      {
        "regex": {},
        "warning": "Rh-negative does NOT have natural anti-D!",
        "whyWrong": "Unlike ABO antibodies, Rh-negative individuals do NOT naturally possess anti-D antibodies; anti-D develops only after prior exposure to Rh-positive erythrocytes."
      }
    ],
    "model": {
      "core": "(1) Group O individuals possess anti-A and anti-B antibodies; recipient anti-A binds donor Group A erythrocytes, causing an acute hemolytic transfusion reaction and donor RBC destruction. (2) Rh-negative individuals lack natural anti-D, but exposure to Rh-positive (D-antigen) RBCs stimulates anti-D antibody production. (3) Cross-matching mixes recipient plasma with donor erythrocytes (alongside blood typing).",
      "mechanism": "Group O RBCs lack both A and B antigens (can only receive O), whereas Group AB has both A and B antigens and neither antibody (can receive all four ABO types).",
      "clinical": "Cross-matching is a mandatory final safety barrier before transfusion to detect clinically significant recipient antibodies."
    }
  },
  {
    "id": "q_l12_immunity_compare",
    "topicId": "L12",
    "mode": "drill",
    "type": "compare",
    "highYield": true,
    "source": "12 Slides (Hematology & Immunology) (pp. 38, 40) · 12 Key Notes (pp. 4, 5)",
    "prompt": "DISCRIMINATION DRILL: Compare Innate Immunity vs. Adaptive Immunity (speed, memory, key cells, and the unique properties of IgG).",
    "pairA": "Innate Immunity",
    "pairB": "Adaptive Immunity",
    "fields": [
      {
        "key": "speed_mem",
        "label": "Onset Speed & Immunological Memory",
        "placeholderA": "Present from birth? Speed? Memory?",
        "placeholderB": "Initial speed? Memory?"
      },
      {
        "key": "cells",
        "label": "Key Cells & Effector Mechanisms",
        "placeholderA": "Barriers + 3 key leukocytes (Neutrophils, Macrophages, NK)...",
        "placeholderB": "Cell-mediated vs. Antibody-mediated cells + IgG..."
      }
    ],
    "conceptUnits": [
      {
        "id": "innate_prop",
        "label": "Innate: present from birth, rapid response, NO immunological memory",
        "groups": [
          [
            "rapid",
            "fast",
            "birth"
          ],
          [
            "no memory",
            "lack",
            "without memory"
          ]
        ]
      },
      {
        "id": "innate_cells",
        "label": "Innate cells: Neutrophils (first responders/phagocytosis), Macrophages, NK cells (induce apoptosis in virus/cancer)",
        "groups": [
          [
            "neutrophil",
            "macrophage",
            "nk",
            "natural killer"
          ]
        ]
      },
      {
        "id": "adapt_prop",
        "label": "Adaptive: slower initial response, specific antigens, produces immunological memory",
        "groups": [
          [
            "slow",
            "specific"
          ],
          [
            "memory"
          ]
        ]
      },
      {
        "id": "adapt_cells",
        "label": "Adaptive: T lymphocytes (cell-mediated), B lymphocytes/plasma cells (antibodies); IgG most abundant & crosses placenta",
        "groups": [
          [
            "t cell",
            "t lymphocyte",
            "b cell",
            "plasma cell",
            "antibody",
            "igg"
          ],
          [
            "placenta",
            "abundant",
            "cell-mediated",
            "humoral",
            "antibody-mediated"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Innate: present from birth, rapid, no memory; 1st line = skin/mucosa/cilia/gastric acid/enzymes; 2nd line = Neutrophils (first at bacterial/fungal sites, phagocytosis), Macrophages (engulf debris/pathogens), NK cells (induce apoptosis in virus-infected & cancer cells). Adaptive: antigen-specific, slower initial onset, generates memory; Cell-mediated (T lymphocytes) & Antibody-mediated (B lymphocytes/plasma cells). IgG is the most abundant circulating immunoglobulin and the only class crossing the placenta.",
      "mechanism": "Phagocytosis follows 5 stages: (1) Attachment → (2) Engulfment/phagosome → (3) Phagolysosome fusion → (4) Enzymatic digestion/residual body → (5) Exocytosis.",
      "clinical": "Maternal IgG crossing the placenta provides passive immunity to newborns during early life."
    }
  },
  {
    "id": "q_l7_organelle_spatial",
    "topicId": "L7",
    "mode": "drill",
    "type": "spatial",
    "highYield": true,
    "diagramId": "cell",
    "source": "07 Slides (p. 55) · 07 Key Notes (p. 3)",
    "prompt": "Spatial Cell Architecture Drill: Click the organelle that synthesizes FATTY ACIDS, STEROIDS & LIPIDS (no ribosomes) AND the organelle that modifies & packages proteins/lipids (adding M6P tags for lysosomes), then state the 3 defining characteristics of the cell membrane.",
    "targetIds": [
      "ser",
      "golgi"
    ],
    "whyPlaceholder": "State the 3 characteristics of the Fluid Mosaic cell membrane & the lysosomal sorting tag...",
    "conceptUnits": [
      {
        "id": "mosaic",
        "label": "Cell membrane is amphipathic, asymmetric, and mobile (fluid mosaic)",
        "groups": [
          [
            "amphipathic",
            "asymmetric",
            "mobile",
            "fluid"
          ]
        ]
      },
      {
        "id": "m6p",
        "label": "Mannose 6-phosphate (M6P) pathway targets lysosomal enzymes",
        "groups": [
          [
            "mannose 6-phosphate",
            "mannose-6-phosphate",
            "m6p"
          ]
        ]
      }
    ],
    "misconceptions": [
      {
        "regex": {},
        "warning": "Smooth ER (not Rough ER) makes steroids/lipids",
        "whyWrong": "Rough ER is ribosome-studded for protein synthesis; Smooth ER lacks ribosomes and synthesizes fatty acids, steroids, and lipids."
      }
    ],
    "model": {
      "core": "Smooth ER synthesizes fatty acids, steroids, and lipids. Golgi apparatus modifies and packages proteins & lipids (including the Mannose 6-phosphate [M6P] tag for lysosomal enzymes). Cell membrane is amphipathic, asymmetric, and mobile (fluid mosaic model).",
      "mechanism": "Membrane proteins act as receptors, adhesion molecules, enzymes, and transporters creating selective permeability.",
      "clinical": "Clathrin-mediated receptor-mediated endocytosis internalizes LDL particles; failure causes hypercholesterolemia."
    }
  },
  {
    "id": "q_l8_cyto_apply",
    "topicId": "L8",
    "mode": "apply",
    "type": "compare",
    "highYield": true,
    "source": "08 Slides (p. 60) · 08 Key Notes (p. 3)",
    "prompt": "PERTURBATION & DISCRIMINATION: Compare Microfilaments vs. Microtubules (diameter order, NTP required for assembly, functions) AND contrast how Taxol vs. Vincristine/Vinblastine block cancer cell division.",
    "pairA": "Microfilaments & Vincristine/Vinblastine",
    "pairB": "Microtubules & Taxol",
    "fields": [
      {
        "key": "ntp",
        "label": "Monomer & NTP Required (ATP vs. GTP)",
        "placeholderA": "Microfilament monomer + NTP...",
        "placeholderB": "Microtubule monomer + NTP..."
      },
      {
        "key": "func",
        "label": "Size Order & Primary Cellular Functions",
        "placeholderA": "Relative size + functions...",
        "placeholderB": "Relative size + functions..."
      },
      {
        "key": "drug",
        "label": "Anticancer Drug Mechanism (Vincristine vs. Taxol)",
        "placeholderA": "How do Vincristine & Vinblastine act?",
        "placeholderB": "How does Taxol act?"
      }
    ],
    "conceptUnits": [
      {
        "id": "actin",
        "label": "Microfilaments: G-actin → F-actin requires ATP; smallest; cell support, movement, muscle contraction",
        "groups": [
          [
            "actin",
            "g-actin",
            "f-actin"
          ],
          [
            "atp"
          ]
        ]
      },
      {
        "id": "mt",
        "label": "Microtubules: tubulin dimers require GTP; largest; cell division & intracellular organelle transport",
        "groups": [
          [
            "tubulin",
            "dimer"
          ],
          [
            "gtp"
          ]
        ]
      },
      {
        "id": "vinca",
        "label": "Vincristine & Vinblastine inhibit tubulin POLYMERIZATION",
        "groups": [
          [
            "vincristine",
            "vinblastine",
            "polymerization",
            "prevent assembly",
            "inhibit polymerization"
          ]
        ]
      },
      {
        "id": "taxol",
        "label": "Taxol inhibits microtubule DEPOLYMERIZATION (freezes/stabilizes)",
        "groups": [
          [
            "taxol",
            "depolymerization",
            "stabiliz",
            "inhibit depolymerization"
          ]
        ]
      }
    ],
    "misconceptions": [
      {
        "regex": {},
        "warning": "Swapped Taxol vs. Vincristine!",
        "whyWrong": "Taxol inhibits microtubule DEPOLYMERIZATION (locks tracks frozen); Vincristine & Vinblastine inhibit tubulin POLYMERIZATION (prevents tracks from forming)."
      },
      {
        "regex": {},
        "warning": "Swapped ATP vs. GTP!",
        "whyWrong": "ATP is required to assemble G-actin into F-actin microfilaments; GTP is required to assemble tubulin dimers into microtubules."
      }
    ],
    "model": {
      "core": "Diameter: Microfilaments < Intermediate filaments (mechanical support) < Microtubules. Microfilaments use ATP to assemble G-actin → F-actin (support, movement, muscle contraction). Microtubules use GTP to assemble tubulin dimers (cell division, organelle transport). Taxol inhibits microtubule depolymerization; Vincristine & Vinblastine inhibit tubulin polymerization.",
      "mechanism": "Both freezing (Taxol) and preventing assembly (Vinca alkaloids) abolish spindle dynamics, arresting rapidly dividing tumor cells in mitosis.",
      "clinical": "Because microtubules also mediate axonal transport in neurons, both Taxol and Vincristine commonly cause peripheral neuropathy."
    }
  },
  {
    "id": "q_l2_hbs_apply",
    "topicId": "L2",
    "mode": "apply",
    "type": "free_recall",
    "highYield": false,
    "source": "02 Slides (p. 35) · 02 Key Notes (pp. 2, 3)",
    "prompt": "PERTURBATION: (1) Why does a Glutamate → Proline mutation disrupt an α-helix? (2) Explain the exact molecular defect in Sickle Cell Anemia (subunit, position, amino acid swap) and how misfolding leads to vessel blockage.",
    "placeholder": "Explain Proline rigid ring, HbS β-subunit Glu6→Val6, aggregation, and microvessel occlusion...",
    "conceptUnits": [
      {
        "id": "pro",
        "label": "Proline is a \"helix breaker\" due to its bulky, rigid ring",
        "groups": [
          [
            "proline",
            "helix breaker",
            "rigid",
            "ring",
            "kink"
          ]
        ]
      },
      {
        "id": "hbs_mut",
        "label": "HbS: abnormal β-subunit (α is normal), Glu6 → Val6",
        "groups": [
          [
            "beta",
            "β"
          ],
          [
            "glu",
            "glutamate"
          ],
          [
            "val",
            "valine"
          ],
          [
            "6",
            "sixth"
          ]
        ]
      },
      {
        "id": "agg",
        "label": "HbS sickles RBCs, lowers O2 capacity, aggregates and blocks small blood vessels",
        "groups": [
          [
            "aggregate",
            "stick",
            "polymer"
          ],
          [
            "block",
            "occlud",
            "vessel",
            "oxygen",
            "o2"
          ]
        ]
      }
    ],
    "misconceptions": [
      {
        "regex": {},
        "warning": "α-subunit is NORMAL in HbS!",
        "whyWrong": "Sickle cell anemia is caused by a Glu6→Val6 mutation in the β-subunit of hemoglobin; the α-subunit is normal."
      }
    ],
    "model": {
      "core": "(1) Proline is a \"helix breaker\" with a rigid ring that destabilizes the α-helix. (2) Sickle cell anemia results from an abnormal β-subunit (α-subunit is normal) where Glu at position 6 is replaced by Val. Sickled HbS aggregates, lowering O2-carrying capacity and blocking small blood vessels.",
      "mechanism": "Replacing hydrophilic Glu with hydrophobic Val creates sticky surface patches on deoxy-HbS that polymerize into rigid fibers.",
      "clinical": "Microvascular occlusion causes painful vaso-occlusive crises and chronic hemolytic anemia."
    }
  },
  {
    "id": "q_l4_fructose_fb",
    "topicId": "L4",
    "mode": "drill",
    "type": "fill_blank",
    "highYield": false,
    "source": "04 Slides (pp. 5, 17) · 04 Key Notes (p. 2)",
    "prompt": "Targeted Recall: Carbohydrates — reducing sugar mechanism, stereoisomers, and glycogen metabolism.",
    "blanks": [
      {
        "id": "b1",
        "before": "Fructose is a ketose yet acts as a reducing sugar because base (OH-) converts it via an enediol intermediate into glucose/mannose in a process called",
        "after": ".",
        "answers": [
          "tautomerization",
          "tautomerisation"
        ]
      },
      {
        "id": "b2",
        "before": "D-glucose and L-glucose are non-superimposable mirror images known as",
        "after": ".",
        "answers": [
          "enantiomers",
          "enantiomer"
        ]
      },
      {
        "id": "b3",
        "before": "The pathway that builds up glycogen from glucose in liver and muscle is called",
        "after": ".",
        "answers": [
          "glycogenesis"
        ]
      }
    ],
    "conceptUnits": [],
    "misconceptions": [],
    "model": {
      "core": "Fructose undergoes base-catalyzed tautomerization (via enediol) to glucose/mannose, giving a positive brown Benedict’s test. D- and L-glucose are enantiomers (distinct 3D molecules). Glycogenesis builds glycogen from glucose in liver and muscle.",
      "mechanism": "Glycogen contains α-1,4 and α-1,6 glycosidic bonds and is digested by α-amylases; only liver glycogen maintains fasting blood glucose.",
      "clinical": "Understanding glycogenesis vs. glycogenolysis vs. gluconeogenesis prevents classic MCQ traps."
    }
  },
  {
    "id": "q_l5_etc_seq",
    "topicId": "L5",
    "mode": "drill",
    "type": "sequence",
    "highYield": false,
    "source": "05 Slides (p. 17) · 05 Key Notes (p. 1)",
    "prompt": "Order the Oxidative Phosphorylation Electron Transport Chain flow, AND state which Complexes pump H+ and which molecule supplies anabolic reducing power.",
    "steps": [
      "Complexes I and II oxidize NADH and FADH2 (regenerating NAD+ and FAD) and reduce Coenzyme Q (CoQ).",
      "CoQ is oxidized, passing electrons through Complex III to reduce Cytochrome c (Fe3+ → Fe2+).",
      "Complex IV oxidizes Cytochrome c and transfers electrons to reduce O2 into H2O.",
      "Complexes I, III, and IV pump H+ from mitochondrial matrix to intermembrane space, generating the proton gradient for ATP synthesis."
    ],
    "whyPlaceholder": "Which Complexes pump H+, what are the Krebs outputs per turn, and what supplies anabolic reducing power?",
    "conceptUnits": [
      {
        "id": "pumps",
        "label": "Complexes I, III, and IV pump H+ (NOT Complex II)",
        "groups": [
          [
            "i, iii",
            "1, 3",
            "complex i",
            "iii",
            "iv"
          ]
        ]
      },
      {
        "id": "nadph",
        "label": "NADPH supplies reducing power for anabolic pathways",
        "groups": [
          [
            "nadph"
          ]
        ]
      }
    ],
    "misconceptions": [
      {
        "regex": {},
        "warning": "Complex II does NOT pump protons!",
        "whyWrong": "Only Complexes I, III, and IV pump H+ from the matrix to the intermembrane space; Complex II transfers electrons from FADH2 to CoQ without pumping H+."
      }
    ],
    "model": {
      "core": "ETC: NADH/FADH2 oxidized at Complex I/II → CoQ reduced (NAD+/FAD regenerated) → Cytochrome c reduced (Fe3+→Fe2+) → O2 reduced to H2O. Complexes I, III, and IV pump H+ from matrix to intermembrane space. Krebs per turn: 3 NADH, 1 FADH2, 1 ATP. Anabolic reducing power = NADPH.",
      "mechanism": "Because FADH2 enters at Complex II (bypassing Complex I H+ pumping), FADH2 yields less ATP per molecule than NADH.",
      "clinical": "Uncouplers dissipate the proton gradient as heat rather than ATP."
    }
  },
  {
    "id": "q_l12_asthma_apply",
    "topicId": "L12",
    "mode": "apply",
    "type": "free_recall",
    "highYield": true,
    "prereqId": "c_l10_cell5",
    "source": "12 Slides (Hematology & Immunology) (p. 51) · 12 Key Notes (p. 5)",
    "prompt": "INTEGRATED SCENARIO (L10 + L12): A patient presents with an acute asthma attack. (1) What is the pathophysiology and how is it diagnosed? (2) Name the first-line receptor-targeted bronchodilator class/example and trace its receptor family & effect on airway smooth muscle.",
    "placeholder": "Describe reversible airway obstruction, spirometry, β2-adrenergic agonist (albuterol), GPCR activation, smooth muscle relaxation...",
    "conceptUnits": [
      {
        "id": "patho",
        "label": "Reversible worsening of airway inflammation and obstruction",
        "groups": [
          [
            "reversible",
            "inflammation",
            "obstruction",
            "bronchoconstriction",
            "airway"
          ]
        ]
      },
      {
        "id": "diag",
        "label": "Diagnosed via spirometry & bronchodilator-responsiveness testing",
        "groups": [
          [
            "spirometry",
            "bronchodilator"
          ]
        ]
      },
      {
        "id": "b2",
        "label": "β2-adrenergic receptor agonist (e.g., albuterol) acts on GPCR to relax airway smooth muscle (bronchodilation)",
        "groups": [
          [
            "beta2",
            "beta-2",
            "β2",
            "albuterol",
            "salbutamol"
          ],
          [
            "relax",
            "bronchodilat",
            "smooth muscle",
            "gpcr",
            "agonist"
          ]
        ]
      }
    ],
    "misconceptions": [
      {
        "regex": {},
        "warning": "Antagonists/β-blockers worsen bronchoconstriction!",
        "whyWrong": "Acute asthma requires a β2-adrenergic AGONIST (like albuterol) to activate GPCR signaling and relax airway smooth muscle."
      }
    ],
    "model": {
      "core": "Acute asthma is a reversible worsening of airway inflammation and obstruction. Diagnosis uses spirometry and bronchodilator-responsiveness testing. β2-adrenergic receptor agonists (e.g., albuterol) relax airway smooth muscle and promote bronchodilation.",
      "mechanism": "As a GPCR agonist, albuterol activates Gs → adenylyl cyclase → ↑cAMP → smooth muscle relaxation within minutes.",
      "clinical": "Non-selective β-blockers (antagonists) are contraindicated in asthma because they block β2-mediated bronchodilation."
    }
  },
  {
    "id": "q_l11_vitk_warfarin_apply",
    "topicId": "L11",
    "mode": "apply",
    "type": "free_recall",
    "highYield": true,
    "prereqId": "c_l3_enzyme",
    "source": "10 Slides (Minerals & Vitamins) (pp. 18, 19) · 10 Key Notes (Minerals & Vitamins) (p. 2)",
    "prompt": "CLINICAL PERTURBATION (Vitamin K & Warfarin): (1) Contrast dietary sources of Vitamin K1 vs. K2. (2) Explain the exact hepatic reaction catalyzed by γ-glutamyl carboxylase and name the 4 dependent clotting factors. (3) Explain how Warfarin prevents blood clotting and why newborns receive an IM Vitamin K shot.",
    "placeholder": "Contrast K1 (plants) vs K2 (gut bacteria), factors II/VII/IX/X carboxylation, Warfarin competitive inhibition of VKOR, sterile newborn gut...",
    "conceptUnits": [
      {
        "id": "k1k2",
        "label": "K1 (phylloquinone) from plants/dark green vegetables; K2 (menaquinone-4) from intestinal bacteria",
        "groups": [
          [
            "k1",
            "phylloquinone",
            "plant",
            "vegetable"
          ],
          [
            "k2",
            "menaquinone",
            "bacteria",
            "intestin"
          ]
        ]
      },
      {
        "id": "factors",
        "label": "Activates hepatic clotting factors II, VII, IX, and X via γ-carboxylation of glutamyl residues",
        "groups": [
          [
            "ii",
            "vii",
            "ix",
            "x",
            "2, 7, 9, 10"
          ],
          [
            "carboxylat",
            "glutamyl"
          ]
        ]
      },
      {
        "id": "warfarin",
        "label": "Warfarin competitively inhibits Vitamin K epoxide reductase (VKOR), blocking Vitamin K regeneration",
        "groups": [
          [
            "warfarin",
            "competitive"
          ],
          [
            "vkor",
            "epoxide reductase",
            "reductase"
          ]
        ]
      },
      {
        "id": "newborn",
        "label": "Newborns have sterile intestines lacking bacteria to synthesize Vitamin K → IM shot prevents hemorrhagic disease",
        "groups": [
          [
            "sterile",
            "bacteria",
            "newborn"
          ],
          [
            "hemorrhag",
            "haemorrhag",
            "bleed",
            "injection",
            "shot"
          ]
        ]
      }
    ],
    "misconceptions": [
      {
        "regex": {},
        "warning": "Warfarin inhibits VKOR, not γ-glutamyl carboxylase directly!",
        "whyWrong": "Warfarin is a competitive inhibitor of Vitamin K epoxide reductase (VKOR), preventing oxidized Vitamin K from being recycled to its active reduced form."
      }
    ],
    "model": {
      "core": "Vitamin K1 (phylloquinone) comes from dark green plants; K2 (menaquinone-4) is synthesized by intestinal bacteria. In liver, γ-glutamyl carboxylase adds –COO- to glutamyl residues to mature clotting factors II, VII, IX, and X. Warfarin competitively inhibits Vitamin K epoxide reductase (VKOR), preventing clot formation. Newborns have sterile intestines lacking Vitamin K-producing bacteria, so they receive a single IM Vitamin K injection against hemorrhagic disease.",
      "mechanism": "γ-carboxyglutamyl residues chelate Ca2+ ions so clotting factors can anchor onto phospholipid surfaces at injury sites.",
      "clinical": "Broad-spectrum antibiotics or warfarin both cause hypovitaminosis K; hypervitaminosis K is very rare."
    }
  },
  {
    "id": "q_l11_bcomplex_fb",
    "topicId": "L11",
    "mode": "drill",
    "type": "fill_blank",
    "highYield": true,
    "source": "10 Slides (Minerals & Vitamins) (pp. 4, 24) · 10 Key Notes (Minerals & Vitamins) (p. 2)",
    "prompt": "Targeted Coenzyme Drill: Match each B-complex vitamin to its exact active coenzyme form and metabolic role.",
    "blanks": [
      {
        "id": "b1",
        "before": "Vitamin B1 (thiamine) is charged by ATP to form",
        "after": ", a coenzyme for pyruvate dehydrogenase (deficiency causes beri-beri & Wernicke-Korsakoff).",
        "answers": [
          "tpp",
          "thiamine pyrophosphate"
        ]
      },
      {
        "id": "b2",
        "before": "Vitamin B2 (riboflavin) forms FMN and",
        "after": ", while Vitamin B3 (niacin) generates NAD+ and NADP+.",
        "answers": [
          "fad",
          "flavin adenine dinucleotide"
        ]
      },
      {
        "id": "b3",
        "before": "Vitamin B5 (pantothenic acid) is an essential component of",
        "after": "for acyl-group transfer.",
        "answers": [
          "coa",
          "coenzyme a"
        ]
      },
      {
        "id": "b4",
        "before": "Vitamin B6 (pyridoxine) forms",
        "after": "for amino acid transamination, while Vitamin B7 (biotin) transfers CO2 in carboxylation.",
        "answers": [
          "plp",
          "pyridoxal phosphate"
        ]
      }
    ],
    "conceptUnits": [],
    "misconceptions": [],
    "model": {
      "core": "B1 (thiamine) → TPP (pyruvate dehydrogenase; beri-beri, Wernicke-Korsakoff in chronic alcoholism). B2 (riboflavin) → FMN & FAD. B3 (niacin) → NAD+ & NADP+. B5 (pantothenic acid) → Coenzyme A (CoA). B6 (pyridoxine) → PLP (transamination). B7 (biotin) → carboxylation (CO2 transfer).",
      "mechanism": "Water-soluble B vitamins act primarily as enzyme cofactors in energy release, one-carbon transfer, and amino acid metabolism.",
      "clinical": "Chronic alcoholism impairs B1 absorption, precipitating Wernicke-Korsakoff syndrome."
    }
  },
  {
    "id": "q_l11_anemia_compare",
    "topicId": "L11",
    "mode": "drill",
    "type": "compare",
    "highYield": true,
    "source": "10 Slides (Minerals & Vitamins) (pp. 27, 30) · 10 Key Notes (Minerals & Vitamins) (p. 2)",
    "prompt": "DISCRIMINATION DRILL: Compare Macrocytic Anemia (B9/B12 deficiency) vs. Microcytic Anemia (Iron/B6/C deficiency) across MCV, cellular defect, and key clinical complications.",
    "pairA": "Macrocytic Anemia (B9 / B12)",
    "pairB": "Microcytic Anemia (Iron / B6 / C)",
    "fields": [
      {
        "key": "mcv",
        "label": "MCV & Red Blood Cell Morphology",
        "placeholderA": "MCV high or low? Cell size & precursor name...",
        "placeholderB": "MCV high or low? Cell size..."
      },
      {
        "key": "mech",
        "label": "Underlying Biochemical Defect",
        "placeholderA": "DNA synthesis / THF / division defect...",
        "placeholderB": "Hemoglobin synthesis defect..."
      },
      {
        "key": "clin",
        "label": "Specific Clinical Hallmarks",
        "placeholderA": "Neural tube defects (B9) & Pernicious anemia (B12)...",
        "placeholderB": "Transferrin saturation (<20%) & dietary/recycling..."
      }
    ],
    "conceptUnits": [
      {
        "id": "macro_mcv",
        "label": "Macrocytic: MCV > normal, larger RBCs, immature megaloblasts unable to make DNA and divide",
        "groups": [
          [
            "macrocytic",
            "high mcv",
            "mcv >",
            "bigger",
            "larger",
            "megaloblast"
          ],
          [
            "dna",
            "divide",
            "thf",
            "tetrahydrofolate"
          ]
        ]
      },
      {
        "id": "micro_mcv",
        "label": "Microcytic: MCV < normal, smaller RBCs, impaired hemoglobin synthesis (iron/B6/C)",
        "groups": [
          [
            "microcytic",
            "low mcv",
            "mcv <",
            "smaller"
          ],
          [
            "hemoglobin",
            "haemoglobin",
            "iron"
          ]
        ]
      },
      {
        "id": "ntd_pa",
        "label": "B9 deficiency causes neural tube defects (spina bifida/anencephaly); B12 causes pernicious anemia (autoimmune parietal cell / IF loss)",
        "groups": [
          [
            "neural tube",
            "spina bifida",
            "anencephaly"
          ],
          [
            "pernicious",
            "intrinsic factor",
            "parietal",
            "vegan"
          ]
        ]
      }
    ],
    "misconceptions": [
      {
        "regex": {},
        "warning": "Swapped Macrocytic vs. Microcytic causes!",
        "whyWrong": "B9 (folate) and B12 (cobalamin) impair DNA synthesis → large immature megaloblasts (MACROCYTIC, high MCV). Iron, B6, and C impair hemoglobin synthesis → small RBCs (MICROCYTIC, low MCV)."
      }
    ],
    "model": {
      "core": "Macrocytic (MCV > normal): Vitamin B9 (folate → THF for purine/pyrimidine synthesis) and/or B12 (cobalamin, maintains THF bioavailability) deficiency causes immature megaloblasts unable to synthesize DNA and divide. B9 deficiency causes neural tube defects (spina bifida, anencephaly); B12 malabsorption from autoimmune parietal cell loss / gastrectomy (lack of intrinsic factor) causes pernicious anemia. Microcytic (MCV < normal): Iron, B6, and/or Vitamin C deficiency impairs hemoglobin synthesis (iron deficiency shows transferrin saturation <20%).",
      "mechanism": "Without adequate DNA synthesis, erythroblast nuclear division stalls while cytoplasm keeps growing, producing oversized RBCs.",
      "clinical": "Strict vegans require B12 supplementation because B12 is found exclusively in animal-derived foods."
    }
  },
  {
    "id": "q_l11_b12_seq",
    "topicId": "L11",
    "mode": "drill",
    "type": "sequence",
    "highYield": true,
    "source": "10 Slides (Minerals & Vitamins) (pp. 30, 31) · 10 Key Notes (Minerals & Vitamins) (p. 2)",
    "prompt": "Order the GI absorption pathway of Vitamin B12 from stomach to ileum, AND explain why gastrectomy or autoimmune parietal cell destruction causes pernicious anemia.",
    "steps": [
      "In the stomach, dietary Vitamin B12 binds R-protein (glycoprotein) to protect it from degradation, while gastric parietal cells secrete Intrinsic Factor (IF).",
      "The R-protein–Vitamin B12 complex and Intrinsic Factor arrive in the duodenum.",
      "Pancreatic proteases cleave and release R-protein from Vitamin B12 in the duodenum.",
      "Free Vitamin B12 binds Intrinsic Factor to form the IF–Vitamin B12 complex.",
      "The IF–Vitamin B12 complex travels to the ileum for absorption."
    ],
    "whyPlaceholder": "Why does partial/complete gastrectomy or autoimmune parietal cell destruction cause B12 deficiency?",
    "conceptUnits": [
      {
        "id": "parietal_if",
        "label": "Gastric parietal cells secrete Intrinsic Factor (IF); their loss prevents IF–B12 complex formation and ileal absorption",
        "groups": [
          [
            "parietal",
            "gastrectomy"
          ],
          [
            "intrinsic factor",
            "if"
          ],
          [
            "ileum",
            "absor"
          ]
        ]
      }
    ],
    "misconceptions": [
      {
        "regex": {},
        "warning": "B12 is absorbed in the ILEUM, not stomach or duodenum!",
        "whyWrong": "R-protein is cleaved in the duodenum so IF can bind B12, and the IF–B12 complex is absorbed specifically in the ILEUM."
      }
    ],
    "model": {
      "core": "Stomach: B12 binds R-protein (protection) while parietal cells release Intrinsic Factor (IF). Duodenum: pancreatic proteases release R-protein → IF binds B12. Ileum: IF–B12 complex is absorbed. Autoimmune destruction of gastric parietal cells or partial/complete gastrectomy eliminates IF, causing B12 malabsorption (pernicious anemia).",
      "mechanism": "R-protein has higher affinity for B12 at acidic gastric pH, whereas IF binds B12 only after pancreatic proteases digest R-protein in the alkaline duodenum.",
      "clinical": "Patients with pernicious anemia or total gastrectomy require parenteral/high-dose B12 replacement because oral dietary B12 cannot be absorbed without IF."
    }
  },
  {
    "id": "q_l11_iron_apply",
    "topicId": "L11",
    "mode": "apply",
    "type": "free_recall",
    "highYield": true,
    "source": "10 Slides (Minerals & Vitamins) (pp. 34, 35) · 10 Key Notes (Minerals & Vitamins) (p. 3)",
    "prompt": "PERTURBATION SCENARIO (Iron Homeostasis): (1) Contrast how enterocytes absorb animal Heme-Fe2+ vs. plant Non-heme Fe3+ (naming the Vitamin C-dependent enzyme and transporter). (2) Predict what happens to Ferroportin and iron absorption when plasma Fe3+ rises (Hepcidin axis). (3) Name the 3 main organs damaged in iron overload (transferrin saturation >50%).",
    "placeholder": "Compare heme carrier/heme oxygenase vs duodenal cytochrome b (Vit C) + DMT1; explain high plasma Fe3+ → ↑hepcidin → ferroportin degradation; name target organs...",
    "conceptUnits": [
      {
        "id": "heme",
        "label": "Heme-Fe2+ enters via heme carrier protein; heme oxygenase releases Fe2+",
        "groups": [
          [
            "heme carrier",
            "heme oxygenase"
          ]
        ]
      },
      {
        "id": "nonheme",
        "label": "Non-heme Fe3+ is reduced to Fe2+ by duodenal cytochrome b (Vitamin C coenzyme) and enters via divalent metal transporter (DMT)",
        "groups": [
          [
            "cytochrome b",
            "vitamin c",
            "vit c"
          ],
          [
            "divalent metal transporter",
            "dmt"
          ]
        ]
      },
      {
        "id": "hepcidin",
        "label": "High plasma Fe3+ → ↑Hepcidin (from liver) → lysosomal degradation of Ferroportin → ↓iron absorption",
        "groups": [
          [
            "hepcidin"
          ],
          [
            "ferroportin"
          ],
          [
            "degrad",
            "decrease",
            "lower",
            "block",
            "reduce"
          ]
        ]
      },
      {
        "id": "overload",
        "label": "Iron overload (>50% transferrin saturation) deposits in Liver, Heart, and Endocrine organs (pancreas)",
        "groups": [
          [
            "liver",
            "hepatic"
          ],
          [
            "heart",
            "cardiac"
          ],
          [
            "pancrea",
            "endocrine"
          ]
        ]
      }
    ],
    "misconceptions": [
      {
        "regex": {},
        "warning": "Hepcidin DECREASES iron absorption!",
        "whyWrong": "High plasma Fe3+ stimulates hepatic hepcidin release, which triggers lysosomal degradation of basolateral ferroportin, REDUCING iron export into blood."
      }
    ],
    "model": {
      "core": "(1) Animal Heme-Fe2+ enters via heme carrier protein and heme oxygenase releases Fe2+. Plant non-heme Fe3+ is reduced to Fe2+ by duodenal cytochrome b (Vitamin C as coenzyme) and enters via divalent metal transporter (DMT). Inside enterocytes, Fe is stored as Fe3+ in ferritin or exported via basolateral ferroportin → oxidized by ferroxidase → bound as Fe3+ to plasma transferrin. (2) High plasma Fe3+ → ↑hepatic hepcidin → ↑lysosomal degradation of ferroportin → ↓iron absorption. (3) Iron overload (transferrin saturation >50%) deposits in liver, heart, and endocrine organs (pancreas).",
      "mechanism": "~90% of daily iron is recycled from old RBCs by splenic macrophages; only ~10% comes from diet. Iron serves in heme proteins (Hb, myoglobin, ETC Complex III) and non-heme iron-sulfur proteins (ETC Complex I).",
      "clinical": "Primary iron overload arises from hepcidin/ferroportin gene mutations; secondary overload arises from frequent blood transfusions (e.g., thalassemia) or hemolysis."
    }
  },
  {
    "id": "q_l10_gproteins_compare",
    "topicId": "L10",
    "mode": "drill",
    "type": "compare",
    "highYield": true,
    "source": "11 Slides (Cell V) (p. 25) · 11 Key Notes (Cell V) (p. 2)",
    "prompt": "DISCRIMINATION DRILL: Contrast Gs vs. Gi vs. Gq G-protein signaling cascades (effector enzyme, second messenger, and downstream protein kinase).",
    "pairA": "Gs vs. Gi (cAMP Pathway)",
    "pairB": "Gq (PLC / IP3 / Ca2+ Pathway)",
    "fields": [
      {
        "key": "eff",
        "label": "Membrane Effector Enzyme",
        "placeholderA": "Effect of Gs vs Gi on adenylyl cyclase...",
        "placeholderB": "Enzyme activated by Gq..."
      },
      {
        "key": "sm",
        "label": "Second Messenger(s) & Kinase",
        "placeholderA": "cAMP level & PKA phosphorylation...",
        "placeholderB": "IP3, Ca2+, DAG & PKC..."
      }
    ],
    "conceptUnits": [
      {
        "id": "gs",
        "label": "Gs stimulates adenylyl cyclase → ↑cAMP → activates PKA (↑protein phosphorylation)",
        "groups": [
          [
            "gs",
            "stimulat",
            "activat"
          ],
          [
            "adenylyl cyclase",
            "adenylate cyclase",
            "camp",
            "pka"
          ]
        ]
      },
      {
        "id": "gi",
        "label": "Gi inhibits adenylyl cyclase → ↓cAMP → ↓PKA protein phosphorylation",
        "groups": [
          [
            "gi",
            "inhibit"
          ],
          [
            "decrease",
            "lower",
            "less",
            "↓",
            "camp"
          ]
        ]
      },
      {
        "id": "gq",
        "label": "Gq activates phospholipase C (PLC) → IP3 → ↑intracellular Ca2+ → activates PKC",
        "groups": [
          [
            "gq",
            "phospholipase c",
            "plc"
          ],
          [
            "ip3",
            "inositol",
            "calcium",
            "ca2+",
            "pkc"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Gs activates adenylyl cyclase → ↑cAMP → activates PKA (↑protein phosphorylation; e.g., β-adrenergic receptor). Gi inhibits adenylyl cyclase → ↓cAMP → ↓protein phosphorylation. Gq activates phospholipase C (PLC) → generates IP3 → ↑intracellular Ca2+ and activates PKC.",
      "mechanism": "All three couple to 7-TM metabotropic GPCRs and act rapidly within seconds via intracellular second-messenger amplification.",
      "clinical": "Knowing Gs vs. Gi vs. Gq predicts physiological effects of autonomic drugs across heart, airways, and blood vessels."
    }
  },
  {
    "id": "q_l10_insulin_seq",
    "topicId": "L10",
    "mode": "drill",
    "type": "sequence",
    "highYield": true,
    "source": "11 Slides (Cell V) (pp. 31, 33) · 11 Key Notes (Cell V) (p. 2)",
    "prompt": "Order the Insulin Receptor (RTK) signaling cascade from insulin binding to cellular glucose uptake, AND name the other two major RTK pathways (proliferation vs. cytokines).",
    "steps": [
      "Insulin binds the extracellular domain of the insulin receptor, inducing a conformational change that activates its intrinsic intracellular tyrosine kinase.",
      "The activated kinase domains undergo autophosphorylation on tyrosine residues.",
      "Phosphorylated tyrosines serve as docking sites to recruit and phosphorylate Insulin Receptor Substrates (IRS).",
      "Activated IRS triggers the PI3K/Akt signaling pathway.",
      "PI3K/Akt promotes translocation of GLUT4 vesicles to the plasma membrane, facilitating glucose entry into the cell."
    ],
    "whyPlaceholder": "Name the RTK pathway for cell proliferation/differentiation and the pathway for cytokines...",
    "conceptUnits": [
      {
        "id": "mapk",
        "label": "MAPK/ERK pathway mediates cell proliferation and differentiation",
        "groups": [
          [
            "mapk",
            "erk"
          ]
        ]
      },
      {
        "id": "stat",
        "label": "STAT pathway mediates responses to certain cytokines",
        "groups": [
          [
            "stat"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Insulin binding → conformational change activates intrinsic kinase → tyrosine autophosphorylation → IRS docking & phosphorylation → PI3K/Akt pathway → GLUT4 translocation to membrane → glucose uptake. Other RTK pathways: MAPK/ERK (proliferation & differentiation) and STAT (cytokine responses).",
      "mechanism": "Kinase-linked receptors typically act over minutes (slower than ion channels [ms] and GPCRs [s], faster than nuclear receptors [hours]).",
      "clinical": "Impaired IRS/PI3K/Akt signaling causes insulin resistance and reduced GLUT4 translocation in Type 2 Diabetes."
    }
  },
  {
    "id": "q_l10_nuclear_compare",
    "topicId": "L10",
    "mode": "drill",
    "type": "compare",
    "highYield": true,
    "source": "11 Slides (Cell V) (pp. 34, 37) · 11 Key Notes (Cell V) (p. 2)",
    "prompt": "DISCRIMINATION DRILL: Compare Class I vs. Class II Intracellular/Nuclear Receptors (location, dimer type, ligand class, and activation mechanism).",
    "pairA": "Class I Nuclear Receptors",
    "pairB": "Class II Nuclear Receptors",
    "fields": [
      {
        "key": "loc",
        "label": "Resting Location, Dimerization & Ligands",
        "placeholderA": "Cytoplasm or nucleus? Homo/heterodimer? Ligands...",
        "placeholderB": "Cytoplasm or nucleus? Homo/heterodimer? Ligands..."
      },
      {
        "key": "mech",
        "label": "Activation Step (HSP vs. Corepressor)",
        "placeholderA": "What dissociates upon ligand binding?",
        "placeholderB": "What dissociates & what is recruited?"
      }
    ],
    "conceptUnits": [
      {
        "id": "c1",
        "label": "Class I: cytoplasm, homodimers, endocrine/steroid ligands; dissociates from Heat Shock Proteins (HSPs) and translocates to nucleus",
        "groups": [
          [
            "cytoplasm",
            "homodimer",
            "steroid",
            "endocrine"
          ],
          [
            "hsp",
            "heat shock",
            "translocat"
          ]
        ]
      },
      {
        "id": "c2",
        "label": "Class II: already in nucleus, heterodimers, lipid ligands; dissociates corepressor and recruits coactivator for transcription",
        "groups": [
          [
            "nucleus",
            "heterodimer",
            "lipid"
          ],
          [
            "corepressor",
            "coactivator"
          ]
        ]
      },
      {
        "id": "time",
        "label": "Timescale: hours (transcriptional regulation via LBD, DBD, transactivation domain)",
        "groups": [
          [
            "hour",
            "transcription",
            "gene",
            "dbd",
            "lbd"
          ]
        ],
        "optional": true
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Class I: located in cytoplasm, form homodimers, bind mainly endocrine/steroid hormones (cortisol, estrogen, testosterone); ligand binding dissociates heat shock proteins (HSPs) → nuclear translocation → binds DNA promoters. Class II: already in nucleus, form heterodimers, bind mainly lipid ligands; ligand binding dissociates corepressor → recruits coactivator & RNA polymerase → gene expression (hours).",
      "mechanism": "Both share three modular domains: Ligand-Binding Domain (LBD), DNA-Binding Domain (DBD), and Transactivation Domain.",
      "clinical": "Retinoic acid (Vitamin A) and Calcitriol (Vitamin D) both act via nuclear receptors to control epithelial differentiation and Calbindin transcription."
    }
  },
  {
    "id": "q_l10_ionchannel_fb",
    "topicId": "L10",
    "mode": "drill",
    "type": "fill_blank",
    "highYield": true,
    "source": "11 Slides (Cell V) (pp. 20, 22) · 11 Key Notes (Cell V) (p. 1)",
    "prompt": "Targeted Recall: Ligand-gated ion channels (ionotropic receptors) and receptor speed hierarchy.",
    "blanks": [
      {
        "id": "b1",
        "before": "Ligand-gated ion channels are also called",
        "after": "receptors and generate tissue responses within milliseconds.",
        "answers": [
          "ionotropic"
        ]
      },
      {
        "id": "b2",
        "before": "The nicotinic acetylcholine receptor consists of",
        "after": "subunits arranged around a central cation pore permeable to Na+.",
        "answers": [
          "5",
          "five"
        ]
      },
      {
        "id": "b3",
        "before": "The nicotinic ACh receptor has two acetylcholine binding sites, one on each",
        "after": "subunit, triggering membrane depolarization.",
        "answers": [
          "alpha",
          "α"
        ]
      }
    ],
    "conceptUnits": [],
    "misconceptions": [],
    "model": {
      "core": "Ligand-gated ion channels (ionotropic receptors) have 4–5 homologous subunits forming a pore and act in milliseconds. The nicotinic ACh receptor has 5 subunits with 2 ACh binding sites (one on each α subunit); ACh binding opens the cation pore (Na+ influx) → depolarization.",
      "mechanism": "Speed hierarchy: Ionotropic channels (ms) > GPCRs (s) > Kinase-linked RTKs (min) > Nuclear receptors (hours).",
      "clinical": "Neuromuscular blockers antagonize nicotinic ACh receptors at the motor end plate to induce muscle relaxation during surgery."
    }
  },
  {
    "id": "q_l12_phagocytosis_seq",
    "topicId": "L12",
    "mode": "drill",
    "type": "sequence",
    "highYield": true,
    "source": "12 Slides (Hematology & Immunology) (pp. 40, 41) · 12 Key Notes (pp. 4, 5)",
    "prompt": "Order the 5 stages of Phagocytosis by neutrophils/macrophages, AND state which leukocyte arrives FIRST at bacterial/fungal infection sites vs. which kills virus-infected/cancer cells.",
    "steps": [
      "Attachment of the pathogen or cellular debris to the phagocyte surface.",
      "Engulfment of the pathogen and formation of a phagosome.",
      "Fusion of the lysosome with the phagosome to form a phagolysosome.",
      "Enzymatic digestion of the pathogen and residual-body formation.",
      "Exocytosis of residual undigested material."
    ],
    "whyPlaceholder": "Which innate cell arrives first at bacterial sites, and which induces apoptosis in virus-infected/cancer cells?",
    "conceptUnits": [
      {
        "id": "neut",
        "label": "Neutrophils arrive first at bacterial or fungal infection sites",
        "groups": [
          [
            "neutrophil"
          ]
        ]
      },
      {
        "id": "nk",
        "label": "Natural killer (NK) cells induce apoptosis in virus-infected and cancerous cells",
        "groups": [
          [
            "nk",
            "natural killer"
          ],
          [
            "apoptosis",
            "virus",
            "cancer"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "5 stages of phagocytosis: (1) Attachment → (2) Engulfment & phagosome formation → (3) Lysosome-phagosome fusion (phagolysosome) → (4) Enzymatic digestion & residual body → (5) Exocytosis. Neutrophils arrive first at bacterial/fungal sites; Macrophages engulf pathogens/debris; NK cells induce apoptosis in virus-infected and cancerous cells.",
      "mechanism": "Lysosomal hydrolases and reactive oxygen species inside the phagolysosome destroy engulfed microbes safely inside a membrane-bound compartment.",
      "clinical": "Neutropenia (low neutrophil count after chemotherapy) dramatically increases risk of severe bacterial and fungal infections."
    }
  },
  {
    "id": "q_l12_abo_fb",
    "topicId": "L12",
    "mode": "drill",
    "type": "fill_blank",
    "highYield": true,
    "source": "12 Slides (Hematology & Immunology) (pp. 11, 12) · 12 Key Notes (p. 2)",
    "prompt": "Targeted Recall: Hematopoiesis, ABO antigens/antibodies, and RBC transfusion compatibility.",
    "blanks": [
      {
        "id": "b1",
        "before": "Production of new blood cells (hematopoiesis) occurs predominantly in",
        "after": ".",
        "answers": [
          "red bone marrow",
          "bone marrow"
        ]
      },
      {
        "id": "b2",
        "before": "Blood Group AB has both A and B antigens and neither anti-A nor anti-B antibodies, so for RBC transfusion it can receive",
        "after": "ABO types.",
        "answers": [
          "all",
          "all four",
          "a, b, ab, o",
          "any"
        ]
      },
      {
        "id": "b3",
        "before": "Blood Group O has neither A nor B antigens, possesses both anti-A and anti-B antibodies, and can receive ONLY Group",
        "after": "erythrocytes.",
        "answers": [
          "o",
          "group o"
        ]
      },
      {
        "id": "b4",
        "before": "Of the >50 Rh antigens identified, the",
        "after": "antigen is the most clinically important.",
        "answers": [
          "d",
          "d antigen"
        ]
      }
    ],
    "conceptUnits": [],
    "misconceptions": [],
    "model": {
      "core": "Hematopoiesis occurs mainly in red bone marrow. Group A (A-Ag, anti-B) receives A/O; Group B (B-Ag, anti-A) receives B/O; Group AB (A&B-Ag, no Ab) receives all four ABO types; Group O (no Ag, anti-A & anti-B) receives only O. Rh D antigen is the most clinically important Rh antigen.",
      "mechanism": "Recipient plasma antibodies dictate which donor RBC antigens are safe to transfuse.",
      "clinical": "Group O Rh-negative packed RBCs are used in life-threatening emergencies when patient typing is unavailable."
    }
  },
  {
    "id": "q_l12_dvt_apply",
    "topicId": "L12",
    "mode": "apply",
    "type": "free_recall",
    "highYield": true,
    "source": "12 Slides (Hematology & Immunology) (p. 30) · 12 Key Notes (p. 4)",
    "prompt": "CLINICAL SCENARIO (DVT): A patient develops unilateral calf swelling and pain after a 14-hour flight following lower-limb injury. (1) Name the condition and list 3+ lecture risk factors. (2) State the two primary diagnostic methods. (3) Name two anticoagulants and the advanced interventional option.",
    "placeholder": "Name DVT, risk factors, D-dimer + venous ultrasound, rivaroxaban/warfarin, catheter-directed thrombolysis...",
    "conceptUnits": [
      {
        "id": "dvt",
        "label": "Deep Vein Thrombosis (DVT) — clot in a deep lower-extremity vein",
        "groups": [
          [
            "dvt",
            "deep vein thrombosis"
          ]
        ]
      },
      {
        "id": "rf",
        "label": "Risk factors: immobilization, hospitalization, long-distance travel, lower-limb injury, pregnancy",
        "groups": [
          [
            "immobil",
            "hospital",
            "travel",
            "injury",
            "pregnancy"
          ]
        ]
      },
      {
        "id": "dx",
        "label": "Diagnostics: D-dimer test and lower-extremity venous ultrasound",
        "groups": [
          [
            "d-dimer",
            "d dimer"
          ],
          [
            "ultrasound",
            "doppler"
          ]
        ]
      },
      {
        "id": "tx",
        "label": "Treatment: Anticoagulants (rivaroxaban, warfarin) or catheter-directed thrombolysis in advanced cases",
        "groups": [
          [
            "rivaroxaban",
            "warfarin",
            "anticoagulant"
          ],
          [
            "thrombolysis",
            "catheter"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Deep Vein Thrombosis (DVT): clot in a deep vein (usually lower extremity). Risk factors: immobilization, hospitalization, long-distance travel, lower-limb injury, pregnancy. Diagnosis: D-dimer test & lower-extremity venous ultrasound. Treatment: anticoagulants (rivaroxaban, warfarin); advanced cases may require catheter-directed thrombolysis.",
      "mechanism": "Venous stasis + endothelial injury + hypercoagulability (Virchow’s triad) drive thrombus propagation; D-dimer detects fibrin degradation products.",
      "clinical": "Untreated lower-limb DVT can embolize to the pulmonary arteries, causing life-threatening pulmonary embolism."
    }
  },
  {
    "id": "q_l8_transport_compare",
    "topicId": "L8",
    "mode": "drill",
    "type": "compare",
    "highYield": true,
    "source": "08 Slides (pp. 27, 28) · 08 Key Notes (p. 1)",
    "prompt": "DISCRIMINATION DRILL: Contrast (1) Phagocytosis vs. Pinocytosis vs. Receptor-Mediated Endocytosis (RME), AND (2) Constitutive vs. Regulated Exocytosis.",
    "pairA": "Endocytosis (Phago / Pino / RME)",
    "pairB": "Exocytosis (Constitutive vs. Regulated)",
    "fields": [
      {
        "key": "endo",
        "label": "3 Endocytosis Types & Key Coat Protein/Example",
        "placeholderA": "Cell eating vs drinking vs specific cargo (clathrin + LDL)...",
        "placeholderB": "Continuous secretion vs signal-triggered secretion (insulin)..."
      },
      {
        "key": "sort",
        "label": "Protein Sorting Pathways",
        "placeholderA": "Transcellular vs paracellular vs transcytosis...",
        "placeholderB": "Mannose 6-phosphate (lysosomes) vs secretory granules..."
      }
    ],
    "conceptUnits": [
      {
        "id": "endo3",
        "label": "3 Endocytosis types: Phagocytosis, Pinocytosis, and Receptor-mediated endocytosis (clathrin-coated, e.g., LDL)",
        "groups": [
          [
            "phagocytosis",
            "pinocytosis"
          ],
          [
            "receptor-mediated",
            "clathrin",
            "ldl"
          ]
        ]
      },
      {
        "id": "exo2",
        "label": "Exocytosis: Constitutive (continuous/unregulated) vs. Regulated (requires trigger/signal, e.g., insulin)",
        "groups": [
          [
            "constitutive"
          ],
          [
            "regulated",
            "insulin"
          ]
        ]
      },
      {
        "id": "m6p",
        "label": "Mannose 6-phosphate (M6P) pathway directs lysosomal enzymes",
        "groups": [
          [
            "mannose 6-phosphate",
            "mannose-6-phosphate",
            "m6p",
            "lysosom"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Transport routes: transcellular (through cell), paracellular (between cells), transcytosis (endo+exocytosis across cell). Endocytosis: phagocytosis (large particles/bacteria), pinocytosis (fluid/solutes), receptor-mediated endocytosis (specific cargo via clathrin, e.g., LDL). Exocytosis: constitutive (continuous) vs. regulated (signal-triggered, e.g., insulin biosynthesis). Lysosomal enzymes are sorted via the mannose 6-phosphate (M6P) pathway.",
      "mechanism": "Clathrin triskelions assemble a cage on the cytosolic face of the plasma membrane to invaginate ligand-bound receptors selectively.",
      "clinical": "Defective LDL receptor internalization disrupts clathrin-mediated RME, causing familial hypercholesterolemia (L6)."
    }
  },
  {
    "id": "q_l7_membrane_fb",
    "topicId": "L7",
    "mode": "drill",
    "type": "fill_blank",
    "highYield": true,
    "source": "07 Slides (p. 55) · 07 Key Notes (p. 3)",
    "prompt": "Targeted Recall: Plasma membrane properties and organelle functions.",
    "blanks": [
      {
        "id": "b1",
        "before": "The three defining characteristics of the cell membrane in the fluid mosaic model are amphipathic, mobile, and",
        "after": ".",
        "answers": [
          "asymmetric",
          "asymmetrical"
        ]
      },
      {
        "id": "b2",
        "before": "The four major functional classes of membrane proteins are receptors, adhesion molecules, enzymes, and",
        "after": ".",
        "answers": [
          "transporters",
          "transporter",
          "channels"
        ]
      },
      {
        "id": "b3",
        "before": "Membrane tubules continuous with the outer nuclear membrane and studded with ribosomes form the",
        "after": ".",
        "answers": [
          "rough er",
          "rough endoplasmic reticulum",
          "rer"
        ]
      },
      {
        "id": "b4",
        "before": "Membrane-bound enzyme vesicles that digest bacteria/old organelles and metabolize fatty acids are lysosomes and",
        "after": ".",
        "answers": [
          "peroxisomes",
          "peroxisome"
        ]
      }
    ],
    "conceptUnits": [],
    "misconceptions": [],
    "model": {
      "core": "Cell membrane: amphipathic, asymmetric, mobile (fluid mosaic). Membrane protein roles: receptors, adhesion molecules, enzymes, transporters. Rough ER is continuous with outer nuclear membrane and edged with ribosomes (protein synthesis — not all proteins). Lysosomes & peroxisomes digest bacteria/old organelles and metabolize fatty acids.",
      "mechanism": "Membrane asymmetry (e.g., glycoproteins on outer leaflet, phosphatidylserine on inner leaflet) is critical for signaling and apoptosis recognition.",
      "clinical": "Flipping of phosphatidylserine to the outer leaflet acts as an \"eat-me\" signal for macrophages during apoptosis."
    }
  },
  {
    "id": "q_l8_cyto_fb",
    "topicId": "L8",
    "mode": "drill",
    "type": "fill_blank",
    "highYield": true,
    "source": "08 Slides (p. 60) · 08 Key Notes (p. 3)",
    "prompt": "Targeted Recall: Cytoskeleton hierarchy, nucleotide triphosphates, and mechanical roles.",
    "blanks": [
      {
        "id": "b1",
        "before": "Ordered from smallest to largest diameter: microfilaments <",
        "after": "< microtubules.",
        "answers": [
          "intermediate filaments",
          "intermediate filament"
        ]
      },
      {
        "id": "b2",
        "before": "Assembling G-actin monomers into F-actin microfilaments requires",
        "after": ".",
        "answers": [
          "atp"
        ]
      },
      {
        "id": "b3",
        "before": "Assembling tubulin dimers into microtubules requires",
        "after": ".",
        "answers": [
          "gtp"
        ]
      },
      {
        "id": "b4",
        "before": "The cytoskeleton filament type specialized primarily for mechanical support of the cell is",
        "after": ".",
        "answers": [
          "intermediate filament",
          "intermediate filaments"
        ]
      }
    ],
    "conceptUnits": [],
    "misconceptions": [],
    "model": {
      "core": "Microfilaments < Intermediate filaments < Microtubules. ATP assembles G-actin → F-actin (support, movement, muscle contraction). Intermediate filaments provide mechanical support. GTP assembles tubulin dimers → microtubules (cell division, intracellular organelle transport).",
      "mechanism": "Polarity of actin filaments and microtubules allows directional motor proteins (myosin, kinesin, dynein) to move cargo.",
      "clinical": "Mutations in intermediate filament genes (e.g., keratins) cause skin blistering disorders due to loss of mechanical integrity."
    }
  },
  {
    "id": "q_l9_necrosis_apop_compare",
    "topicId": "L9",
    "mode": "drill",
    "type": "compare",
    "highYield": true,
    "source": "09 Slides (p. 41) · 09 Key Notes (p. 3)",
    "prompt": "DISCRIMINATION DRILL: Compare Apoptosis vs. Necrosis across trigger, energy requirement, morphological changes, plasma membrane integrity, and tissue inflammation.",
    "pairA": "Apoptosis",
    "pairB": "Necrosis",
    "fields": [
      {
        "key": "trig",
        "label": "Control, Energy & Cell Size",
        "placeholderA": "Programmed or accidental? Shrinkage or swelling?",
        "placeholderB": "Accidental/injury? Shrinkage or swelling?"
      },
      {
        "key": "mem",
        "label": "Plasma Membrane & Inflammation",
        "placeholderA": "Membrane intact? Apoptotic bodies? Inflammation?",
        "placeholderB": "Membrane rupture? Leakage? Inflammation?"
      }
    ],
    "conceptUnits": [
      {
        "id": "apop_core",
        "label": "Apoptosis: programmed, energy-dependent, cell shrinkage, intact membrane forming apoptotic bodies, NO inflammation",
        "groups": [
          [
            "programmed",
            "controlled",
            "shrink"
          ],
          [
            "intact",
            "apoptotic bod",
            "no inflammation",
            "phagocyt"
          ]
        ]
      },
      {
        "id": "necr_core",
        "label": "Necrosis: uncontrolled/injury-induced, cell swelling, plasma membrane rupture/lysis, leaks contents causing inflammation",
        "groups": [
          [
            "swell",
            "rupture",
            "lysis",
            "burst",
            "leak"
          ],
          [
            "inflammation",
            "inflam"
          ]
        ]
      }
    ],
    "misconceptions": [
      {
        "regex": {},
        "warning": "Apoptosis does NOT trigger inflammation!",
        "whyWrong": "Because the plasma membrane stays intact and fragments are packaged into apoptotic bodies for clean phagocytosis, apoptosis avoids inflammation—unlike lytic necrosis."
      }
    ],
    "model": {
      "core": "Apoptosis is programmed cell death: cell shrinks, chromatin condenses, membrane remains intact forming apoptotic bodies cleared by phagocytes with NO inflammation. Necrosis is accidental/pathological cell death: cell swells, organelles break down, plasma membrane ruptures releasing intracellular contents and causing inflammation.",
      "mechanism": "Apoptosis requires ATP to run caspase cascades; severe ATP depletion (e.g., ischemia) forces cells into necrosis instead.",
      "clinical": "Physiological apoptosis shapes digits during development and removes autoreactive lymphocytes or virus-infected cells (via NK cells)."
    }
  },
  {
    "id": "q_l1_proton_buffer_fb",
    "topicId": "L1",
    "mode": "drill",
    "type": "fill_blank",
    "highYield": false,
    "source": "01 Slides (p. 24) · 01 Key Notes (p. 1)",
    "prompt": "Targeted Recall: Water proton hopping and the physiological bicarbonate buffer system.",
    "blanks": [
      {
        "id": "b1",
        "before": "Rapid translocation of H+ ions through the hydrogen-bond network between water molecules is called",
        "after": ".",
        "answers": [
          "proton hopping"
        ]
      },
      {
        "id": "b2",
        "before": "The effective physiological buffer maintaining blood near pH 7.4 is the",
        "after": "buffer system.",
        "answers": [
          "bicarbonate",
          "carbonic acid-bicarbonate",
          "hco3-"
        ]
      },
      {
        "id": "b3",
        "before": "In addition to the lungs regulating CO2 gas reserve, the",
        "after": "maintain the buffer by reabsorbing filtered HCO3- or excreting H+.",
        "answers": [
          "kidneys",
          "kidney"
        ]
      }
    ],
    "conceptUnits": [],
    "misconceptions": [],
    "model": {
      "core": "Proton hopping explains fast H+ translocation through the water H-bond network (faster than Na+ or K+; vital in cytosol & mitochondria). The bicarbonate buffer maintains blood pH ~7.4 via lung CO2 equilibrium and renal HCO3- reabsorption / H+ excretion.",
      "mechanism": "A buffer resists pH changes upon acid/base addition; physiological coupling to lungs and kidneys gives bicarbonate massive open-system buffering capacity.",
      "clinical": "Respiratory failure retains CO2 (respiratory acidosis), whereas renal failure impairs H+ excretion and HCO3- recovery (metabolic acidosis)."
    }
  },
  {
    "id": "q_l2_aa_fb",
    "topicId": "L2",
    "mode": "drill",
    "type": "fill_blank",
    "highYield": false,
    "source": "02 Slides (p. 25) · 02 Key Notes (pp. 1, 2)",
    "prompt": "Targeted Recall (Mock Exam Q1, Q3, Q4): Proteinogenic amino acids, disulfide bonds, and α-helix destabilizers.",
    "blanks": [
      {
        "id": "b1",
        "before": "Among C, H, O, N, S, and P, the element ABSENT in standard proteinogenic amino acids is",
        "after": ".",
        "answers": [
          "phosphorus",
          "p"
        ]
      },
      {
        "id": "b2",
        "before": "The amino acid residue that stabilizes protein tertiary structure by forming covalent disulfide linkages is",
        "after": ".",
        "answers": [
          "cysteine",
          "cys"
        ]
      },
      {
        "id": "b3",
        "before": "Within an α-helix, mutating Glutamate to",
        "after": "(the \"helix breaker\") most disrupts the helix.",
        "answers": [
          "proline",
          "pro"
        ]
      },
      {
        "id": "b4",
        "before": "Having two identically charged R groups at positions n and",
        "after": "destabilizes an α-helix via electrostatic repulsion.",
        "answers": [
          "n+4",
          "n + 4",
          "n+4th"
        ]
      }
    ],
    "conceptUnits": [],
    "misconceptions": [],
    "model": {
      "core": "Proteinogenic amino acids contain C, H, O, N, and S (phosphorus is absent unless post-translationally phosphorylated). Cysteine forms covalent disulfide bonds. Proline is a rigid \"helix breaker\"; Glycine is too small; Trp/Tyr/Phe are bulky; identical charges at n and n+4 repel.",
      "mechanism": "Because one α-helix turn spans ~3.6 residues, positions n and n+4 stack directly on the same face of the helix.",
      "clinical": "Disulfide bonds are essential for stabilizing extracellular secreted proteins such as insulin and antibodies (IgG)."
    }
  },
  {
    "id": "q_l3_inhib_compare",
    "topicId": "L3",
    "mode": "drill",
    "type": "compare",
    "highYield": false,
    "source": "03 Slides (pp. 2, 42) · 03 Key Notes (p. 3)",
    "prompt": "DISCRIMINATION DRILL: Compare Reversible Competitive Inhibition vs. Reversible Noncompetitive Inhibition (binding site, effect on Km, effect on Vmax, and why irreversible inhibitors are NOT split this way).",
    "pairA": "Reversible Competitive Inhibition",
    "pairB": "Reversible Noncompetitive Inhibition",
    "fields": [
      {
        "key": "km_vmax",
        "label": "Effect on Apparent Km & Vmax",
        "placeholderA": "Km change? Vmax change? Can high [S] overcome it?",
        "placeholderB": "Km change? Vmax change? Can high [S] overcome it?"
      },
      {
        "key": "irrev",
        "label": "Binding Site & Irreversible Note",
        "placeholderA": "Where does it bind? Example (statin/ethanol)...",
        "placeholderB": "Where does it bind? Why is irreversible inhibition separate?"
      }
    ],
    "conceptUnits": [
      {
        "id": "comp",
        "label": "Competitive: binds active site, ↑Km, Vmax unchanged (overcome by high [S])",
        "groups": [
          [
            "active site",
            "increase km",
            "↑km",
            "higher km",
            "raises km"
          ],
          [
            "vmax unchanged",
            "same vmax",
            "no change"
          ]
        ]
      },
      {
        "id": "noncomp",
        "label": "Noncompetitive: binds allosteric/separate site, Km unchanged, ↓Vmax",
        "groups": [
          [
            "km unchanged",
            "same km"
          ],
          [
            "decrease vmax",
            "↓vmax",
            "lower vmax",
            "reduces vmax"
          ]
        ]
      },
      {
        "id": "irrev",
        "label": "Irreversible inhibitors permanently damage/inactivate the enzyme, so competitive/noncompetitive distinction is not used",
        "groups": [
          [
            "irreversible",
            "permanent",
            "damage"
          ]
        ]
      }
    ],
    "misconceptions": [
      {
        "regex": {},
        "warning": "Competitive inhibition does NOT lower Vmax!",
        "whyWrong": "Excess substrate outcompetes a competitive inhibitor so Vmax is still reached—only apparent Km increases."
      }
    ],
    "model": {
      "core": "Competitive reversible inhibition: binds active site → ↑Km, Vmax unchanged (Lineweaver-Burk lines intersect on y-axis). Noncompetitive reversible inhibition: binds separate site → Km unchanged, ↓Vmax (lines intersect on x-axis). Irreversible inhibitors permanently damage the enzyme, so we do not classify them as competitive vs. noncompetitive.",
      "mechanism": "Lineweaver-Burk (1/v vs. 1/[S]) shows y-intercept = 1/Vmax and x-intercept = -1/Km.",
      "clinical": "Statins (HMG-CoA reductase), Warfarin (VKOR), and Ethanol (ADH) are all high-yield MEDF1010 competitive inhibitors."
    }
  },
  {
    "id": "q_l4_glycogen_apply",
    "topicId": "L4",
    "mode": "apply",
    "type": "free_recall",
    "highYield": false,
    "source": "04 Slides (pp. 30, 31) · 04 Key Notes (p. 2)",
    "prompt": "CONCEPT CHECK (Mock Exam Q6–Q7): (1) What two glycosidic bonds exist in glycogen, and which digestive enzyme breaks it down? (2) Why does LIVER glycogen maintain fasting blood glucose whereas MUSCLE glycogen does not? (3) Distinguish glycogenesis vs. gluconeogenesis.",
    "placeholder": "Name α-1,4 & α-1,6 bonds, α-amylase, liver vs muscle glycogen role during fasting, glycogenesis vs gluconeogenesis...",
    "conceptUnits": [
      {
        "id": "bonds",
        "label": "Glycogen has both α-1,4 and α-1,6 glycosidic bonds and is digested by α-amylases",
        "groups": [
          [
            "1,4",
            "1-4"
          ],
          [
            "1,6",
            "1-6"
          ],
          [
            "amylase"
          ]
        ]
      },
      {
        "id": "muscle_trap",
        "label": "Muscle glycogen is used locally for muscle contraction and does NOT contribute significantly to blood glucose during fasting",
        "groups": [
          [
            "muscle"
          ],
          [
            "not",
            "local",
            "liver"
          ]
        ]
      },
      {
        "id": "paths",
        "label": "Glycogenesis builds glycogen from glucose (liver/muscle); Gluconeogenesis builds glucose from non-carbohydrate precursors (liver/kidney)",
        "groups": [
          [
            "glycogenesis",
            "from glucose"
          ],
          [
            "gluconeogenesis",
            "non-carbohydrate",
            "non carbohydrate"
          ]
        ]
      }
    ],
    "misconceptions": [
      {
        "regex": {},
        "warning": "Classic MEDF1010 Mock Q6 trap!",
        "whyWrong": "Skeletal muscle lacks glucose-6-phosphatase, so muscle glycogen cannot release free glucose into blood during fasting—only liver glycogen does."
      }
    ],
    "model": {
      "core": "Glycogen contains α-1,4 (linear) and α-1,6 (branch) glycosidic bonds and can be digested by human α-amylases. Muscle glycogen does NOT contribute significantly to blood glucose during fasting (used locally). Glycogenesis builds glycogen from glucose in liver and muscle; gluconeogenesis builds glucose from non-carbohydrate precursors in liver and kidney.",
      "mechanism": "Branching (α-1,6) increases solubility and provides many non-reducing ends for rapid enzymatic mobilization.",
      "clinical": "During fasting (L6), hepatic gluconeogenesis consumes oxaloacetate, diverting β-oxidation acetyl-CoA into ketogenesis."
    }
  },
  {
    "id": "q_l5_krebs_fb",
    "topicId": "L5",
    "mode": "drill",
    "type": "fill_blank",
    "highYield": false,
    "source": "05 Slides (pp. 15, 16) · 05 Key Notes (p. 1)",
    "prompt": "Targeted Recall: Krebs (TCA) Cycle inputs, per-turn yields, and cellular location.",
    "blanks": [
      {
        "id": "b1",
        "before": "The Krebs cycle takes place in the",
        "after": "and begins when 4-carbon oxaloacetate condenses with 2-carbon Acetyl-CoA to form 6-carbon citrate.",
        "answers": [
          "mitochondria",
          "mitochondrion",
          "mitochondrial matrix",
          "matrix"
        ]
      },
      {
        "id": "b2",
        "before": "Each turn of the Krebs cycle produces 1 ATP, 1 FADH2, and",
        "after": "molecules of NADH.",
        "answers": [
          "3",
          "three"
        ]
      },
      {
        "id": "b3",
        "before": "For anabolic biosynthesis pathways (such as fatty acid synthesis), reducing power is supplied primarily by",
        "after": ".",
        "answers": [
          "nadph"
        ]
      }
    ],
    "conceptUnits": [],
    "misconceptions": [],
    "model": {
      "core": "Krebs cycle occurs in mitochondria: OAA (C4) + Acetyl-CoA (C2) → Citrate (C6); per turn yields 3 NADH, 1 FADH2, and 1 ATP. Anabolic reducing power is supplied by NADPH.",
      "mechanism": "NADH and FADH2 donate electrons to ETC Complexes I and II to drive oxidative phosphorylation.",
      "clinical": "Because one glucose yields 2 pyruvate → 2 Acetyl-CoA, total Krebs output per glucose is 6 NADH, 2 FADH2, and 2 ATP."
    }
  },
  {
    "id": "q_l6_lipoprotein_fb",
    "topicId": "L6",
    "mode": "drill",
    "type": "fill_blank",
    "highYield": true,
    "source": "06 Slides (p. 20) · 06 Key Notes (p. 1)",
    "prompt": "Targeted Recall: Match each lipoprotein class to its defining composition and density rank.",
    "blanks": [
      {
        "id": "b1",
        "before": "The largest, lowest-density, triglyceride-rich lipoprotein transporting dietary fat from intestine to tissues/liver is the",
        "after": ".",
        "answers": [
          "chylomicron",
          "chylomicrons"
        ]
      },
      {
        "id": "b2",
        "before": "The cholesterol-rich lipoprotein whose defective receptor clearance causes familial hypercholesterolemia is",
        "after": ".",
        "answers": [
          "ldl",
          "low-density lipoprotein",
          "low density lipoprotein"
        ]
      },
      {
        "id": "b3",
        "before": "The smallest, highest-density, most protein-rich lipoprotein (\"good cholesterol\") is",
        "after": ".",
        "answers": [
          "hdl",
          "high-density lipoprotein",
          "high density lipoprotein"
        ]
      }
    ],
    "conceptUnits": [],
    "misconceptions": [],
    "model": {
      "core": "From largest/lowest density to smallest/highest density: Chylomicron (triglyceride-rich) → VLDL (triglyceride-rich) → IDL → LDL (cholesterol-rich) → HDL (protein-rich, \"good cholesterol\").",
      "mechanism": "Density is directly proportional to protein:lipid ratio and inversely proportional to particle diameter.",
      "clinical": "Chylomicrons also transport absorbed fat-soluble vitamins (A, D, E, K) to the liver (L11)."
    }
  },
  {
    "id": "q_l1_02",
    "topicId": "L1",
    "mode": "drill",
    "type": "free_recall",
    "highYield": false,
    "isSaq": false,
    "prereqId": null,
    "source": "01 Slides (pp. 19, 20) · 01 Key Notes (p. 1)",
    "prompt": "Explain why water is a polar molecule and how hydrogen bonding gives water a high boiling point and high specific heat capacity.",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Oxygen is more electronegative than hydrogen, creating partial dipoles (δ- on O, δ+ on H)",
        "groups": [
          [
            "electronegativ",
            "dipole",
            "partial",
            "polar"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Intermolecular hydrogen bonds require substantial thermal energy to break",
        "groups": [
          [
            "hydrogen bond",
            "h-bond",
            "h bond"
          ],
          [
            "energy",
            "heat",
            "boiling"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Water’s bent geometry and high oxygen electronegativity create permanent dipoles that form extensive intermolecular hydrogen bonds, elevating boiling point and heat capacity.",
      "mechanism": "Each water molecule can form up to 4 H-bonds (2 donors, 2 acceptors), stabilizing liquid structure and buffering body temperature.",
      "clinical": "High heat of vaporization allows evaporative cooling via sweating to prevent hyperthermia."
    }
  },
  {
    "id": "q_l1_03",
    "topicId": "L1",
    "mode": "drill",
    "type": "fill_blank",
    "highYield": false,
    "source": "01 Slides (pp. 24, 25) · 01 Key Notes (p. 1)",
    "prompt": "Targeted Recall: Quantitative fundamentals of water ionization and pH.",
    "blanks": [
      {
        "id": "b1",
        "before": "At 25°C, the ion product of pure water (Kw = [H+][OH-]) equals",
        "after": ".",
        "answers": [
          "10^-14",
          "1e-14",
          "1 x 10^-14",
          "10-14"
        ]
      },
      {
        "id": "b2",
        "before": "A decrease of 1 pH unit corresponds to a",
        "after": "-fold increase in [H+] concentration.",
        "answers": [
          "10",
          "ten"
        ]
      },
      {
        "id": "b3",
        "before": "Normal arterial blood pH is tightly maintained around",
        "after": ".",
        "answers": [
          "7.4",
          "7.35-7.45",
          "7.35 to 7.45"
        ]
      }
    ],
    "conceptUnits": [],
    "misconceptions": [],
    "model": {
      "core": "Kw = 10^-14 at 25°C; pH = -log[H+] so each 1-unit drop equals a 10-fold rise in [H+]; physiological blood pH is ~7.4 (7.35–7.45).",
      "mechanism": "Logarithmic pH scaling compresses wide [H+] ranges into manageable numbers.",
      "clinical": "Blood pH < 7.35 defines acidemia and > 7.45 defines alkalemia; extreme pH denatures enzymes."
    }
  },
  {
    "id": "q_l1_05",
    "topicId": "L1",
    "mode": "drill",
    "type": "compare",
    "highYield": false,
    "source": "01 Slides (pp. 19, 55) · 01 Key Notes (pp. 1, 3)",
    "prompt": "Compare Ionic (Electrostatic) Bonds vs. Hydrophobic Effect in aqueous biological environments.",
    "pairA": "Ionic / Electrostatic Interactions",
    "pairB": "Hydrophobic Effect",
    "fields": [
      {
        "key": "f0",
        "label": "Driving Force & Water Sensitivity",
        "placeholderA": "Attraction between opposite charges; effect of high water dielectric...",
        "placeholderB": "Exclusion of nonpolar groups by water entropy..."
      }
    ],
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Ionic bonds occur between oppositely charged groups and are weakened in water due to solvation/dielectric screening",
        "groups": [
          [
            "opposite",
            "charge",
            "electrostatic"
          ],
          [
            "water",
            "weaken",
            "screen",
            "dielectric",
            "salt"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Hydrophobic effect clusters nonpolar molecules together to minimize ordered water cages and maximize water entropy",
        "groups": [
          [
            "nonpolar",
            "hydrophobic",
            "cluster"
          ],
          [
            "entropy",
            "water",
            "cage",
            "exclude"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Ionic bonds form between opposite charges (stronger in buried nonpolar protein cores than exposed to water). The hydrophobic effect drives nonpolar groups together so surrounding water increases entropy.",
      "mechanism": "The hydrophobic effect is entropy-driven (ΔS > 0 of solvent water), not a direct attraction between lipids.",
      "clinical": "Hydrophobic clustering drives lipid bilayer assembly and protein folding; disruption causes misfolding."
    }
  },
  {
    "id": "q_l1_06",
    "topicId": "L1",
    "mode": "drill",
    "type": "fill_blank",
    "highYield": false,
    "source": "01 Key Notes (p. 3)",
    "prompt": "Targeted Recall: Core non-covalent forces and physiological buffers.",
    "blanks": [
      {
        "id": "b1",
        "before": "Weak, short-range attractive forces arising from transient dipole fluctuations between nearby atoms are",
        "after": "interactions.",
        "answers": [
          "van der waals",
          "london dispersion"
        ]
      },
      {
        "id": "b2",
        "before": "The major intracellular buffer (pKa ~6.86, close to intracellular pH) is the",
        "after": "buffer system.",
        "answers": [
          "phosphate",
          "h2po4-/hpo42-"
        ]
      },
      {
        "id": "b3",
        "before": "Molecules containing both hydrophilic (polar) and hydrophobic (nonpolar) regions are termed",
        "after": ".",
        "answers": [
          "amphipathic",
          "amphiphilic"
        ]
      }
    ],
    "conceptUnits": [],
    "misconceptions": [],
    "model": {
      "core": "Van der Waals forces arise from transient induced dipoles; phosphate (pKa ~6.86) buffers intracellular fluid and urine; amphipathic molecules have both polar and nonpolar domains.",
      "mechanism": "Although individually weak, cumulative non-covalent bonds stabilize macromolecular complexes reversibly.",
      "clinical": "Phospholipids and bile salts rely on amphipathicity to form membranes and emulsify dietary lipids."
    }
  },
  {
    "id": "q_l1_07",
    "topicId": "L1",
    "mode": "apply",
    "type": "free_recall",
    "highYield": false,
    "isSaq": false,
    "prereqId": null,
    "source": "01 Slides (pp. 24, 25) · 01 Key Notes (p. 1)",
    "prompt": "PERTURBATION: A patient with severe panic hyperventilates rapidly for 10 minutes. Trace how blowing off excess CO2 shifts the bicarbonate equilibrium and alters arterial blood pH.",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Hyperventilation lowers arterial PCO2",
        "groups": [
          [
            "co2",
            "pco2"
          ],
          [
            "drop",
            "decreas",
            "low",
            "blow off",
            "exhale"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Shifts H+ + HCO3- ⇌ H2CO3 ⇌ H2O + CO2 to the right, consuming H+",
        "groups": [
          [
            "shift",
            "right",
            "consum",
            "decreas"
          ],
          [
            "h+",
            "proton"
          ]
        ]
      },
      {
        "id": "u2",
        "label": "Arterial blood pH rises (respiratory alkalosis)",
        "groups": [
          [
            "alkalosis",
            "ph rises",
            "higher ph",
            "increase ph",
            "alkalemia"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Hyperventilation expels CO2, pulling H+ + HCO3- ⇌ H2CO3 ⇌ H2O + CO2 right, consuming H+ and raising blood pH (respiratory alkalosis).",
      "mechanism": "Because CO2 is volatile, alveolar ventilation alters arterial pH within minutes.",
      "clinical": "Respiratory alkalosis increases Ca2+ binding to albumin, lowering free ionized Ca2+ and causing perioral tingling or carpopedal spasm."
    }
  },
  {
    "id": "q_l1_10",
    "topicId": "L1",
    "mode": "drill",
    "type": "free_recall",
    "highYield": false,
    "isSaq": false,
    "prereqId": null,
    "source": "01 Slides (pp. 24, 53) · 01 Key Notes (pp. 1, 4)",
    "prompt": "Explain how ionization of carboxyl (–COOH) vs. amino (–NH2) groups changes across physiological pH 7.4, and why histidine (side-chain pKa ~6.0) is uniquely effective as a protein buffer.",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "At pH 7.4, –COOH (pKa ~2) is deprotonated (–COO-) and –NH2 (pKa ~9–10) is protonated (–NH3+)",
        "groups": [
          [
            "coo-",
            "deprotonat"
          ],
          [
            "nh3+",
            "protonat"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Histidine imidazole side chain has pKa ~6.0, closest to physiological pH 7.4",
        "groups": [
          [
            "histidine",
            "imidazole"
          ],
          [
            "pka",
            "6",
            "7.4",
            "buffer"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "At pH 7.4, carboxyl groups exist as –COO- (pH > pKa) and amino groups as –NH3+ (pH < pKa). Histidine’s side-chain pKa (~6.0) is closest to physiological pH, allowing reversible proton buffering.",
      "mechanism": "Groups with pKa far from 7.4 remain locked in one charge state and cannot buffer near neutrality.",
      "clinical": "Hemoglobin’s abundant histidine residues provide major non-bicarbonate buffering of blood H+."
    }
  },
  {
    "id": "q_l1_11",
    "topicId": "L1",
    "mode": "drill",
    "type": "fill_blank",
    "highYield": false,
    "source": "01 Slides (p. 33) · 01 Key Notes (p. 3)",
    "prompt": "Targeted Recall (Revision Slide 17): Match specialized amino-acid-derived molecules to their physiological roles.",
    "blanks": [
      {
        "id": "b1",
        "before": "The inflammatory mediator released in allergic responses (derived from histidine decarboxylation) is",
        "after": ".",
        "answers": [
          "histamine"
        ]
      },
      {
        "id": "b2",
        "before": "The amino acid derivative abundant in skeletal muscles for rapid ATP regeneration (or buffering) is",
        "after": "(or carnosine/creatine).",
        "answers": [
          "creatine",
          "carnosine",
          "glutamine"
        ]
      },
      {
        "id": "b3",
        "before": "The two non-proteinogenic amino acids that serve as key intermediates in the hepatic urea cycle are ornithine and",
        "after": ".",
        "answers": [
          "citrulline"
        ]
      }
    ],
    "conceptUnits": [],
    "misconceptions": [],
    "model": {
      "core": "Histamine mediates allergic responses; creatine/carnosine are abundant in muscle; ornithine and citrulline are urea cycle intermediates; aspartame is a dipeptide artificial sweetener.",
      "mechanism": "Amino acids serve not only as protein monomers but also as precursors for neurotransmitters, vasodilators, and nitrogen disposal.",
      "clinical": "Antihistamines block H1 receptors to relieve allergic symptoms."
    }
  },
  {
    "id": "q_l1_13",
    "topicId": "L1",
    "mode": "drill",
    "type": "compare",
    "highYield": false,
    "source": "01 Slides (pp. 20, 51) · 01 Key Notes (pp. 1, 4)",
    "prompt": "Compare Covalent Bonds vs. Hydrogen Bonds in biological macromolecules (bond strength, reversibility, and biological role).",
    "pairA": "Covalent Bonds",
    "pairB": "Hydrogen Bonds",
    "fields": [
      {
        "key": "f0",
        "label": "Bond Energy & Reversibility",
        "placeholderA": "Strong/electron-sharing; requires enzymes to break...",
        "placeholderB": "Weak/electrostatic dipole; rapidly breaks & reforms..."
      }
    ],
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Covalent bonds share electrons, are strong (~350–450 kJ/mol), and form macromolecular backbones",
        "groups": [
          [
            "share",
            "strong",
            "backbone",
            "peptide",
            "phosphodiester"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Hydrogen bonds are weaker (~10–25 kJ/mol), electrostatic, reversible, and stabilize DNA base pairs / protein secondary structure",
        "groups": [
          [
            "weak",
            "reversib",
            "dna",
            "alpha helix",
            "secondary",
            "base pair"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Covalent bonds share electrons to build stable backbones (peptide, glycosidic, phosphodiester). Hydrogen bonds are individually weak and reversible, enabling DNA unzipping and dynamic protein folding.",
      "mechanism": "Collectively, thousands of H-bonds confer high stability while still permitting local enzymatic separation.",
      "clinical": "Heat or urea disrupts H-bonds (denaturing proteins/DNA) without breaking covalent peptide/phosphodiester backbones."
    }
  },
  {
    "id": "q_l1_14",
    "topicId": "L1",
    "mode": "drill",
    "type": "free_recall",
    "highYield": false,
    "isSaq": false,
    "prereqId": null,
    "source": "01 Slides (pp. 22, 23) · 01 Key Notes (p. 1)",
    "prompt": "Why do H+ ions exhibit far higher ionic mobility in aqueous solution than Na+ or K+ ions, and why does this matter in mitochondria?",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Proton hopping relays H+ across H-bonded water chains without a single ion physically diffusing the whole distance",
        "groups": [
          [
            "proton hopping",
            "h-bond",
            "hydrogen bond",
            "relay",
            "network"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Supports rapid biological proton transfer reactions in cytosol and mitochondrial oxidative phosphorylation",
        "groups": [
          [
            "mitochondria",
            "cytosol",
            "proton transfer",
            "atp"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "H+ moves via proton hopping through the H-bond network of water much faster than bulky hydrated Na+ or K+ ions can diffuse, enabling rapid proton transfers in cytosol and mitochondria.",
      "mechanism": "A covalent O–H bond converts to an H-bond while an adjacent H-bond converts to a covalent O–H bond, propagating the positive charge rapidly.",
      "clinical": "Fast proton translocation underpins mitochondrial proton-motive force and enzyme acid-base catalysis."
    }
  },
  {
    "id": "q_l1_15",
    "topicId": "L1",
    "mode": "drill",
    "type": "fill_blank",
    "highYield": false,
    "source": "01 Slides (pp. 24, 42) · 01 Key Notes (p. 1)",
    "prompt": "Targeted Recall: Acid strength (Ka/pKa) and water solvent properties.",
    "blanks": [
      {
        "id": "b1",
        "before": "A stronger weak acid has a higher Ka and a",
        "after": "pKa value.",
        "answers": [
          "lower",
          "smaller"
        ]
      },
      {
        "id": "b2",
        "before": "When blood pH equals the pKa of a weak acid buffer, the ratio [A-]/[HA] equals",
        "after": ".",
        "answers": [
          "1",
          "1:1",
          "one"
        ]
      },
      {
        "id": "b3",
        "before": "Ionic crystals like NaCl dissolve readily in water because polar water molecules form",
        "after": "shells around Na+ and Cl-.",
        "answers": [
          "hydration",
          "solvation"
        ]
      }
    ],
    "conceptUnits": [],
    "misconceptions": [],
    "model": {
      "core": "Stronger acids have higher Ka and lower pKa; at pH = pKa, [A-]/[HA] = 1; water dissolves salts by forming hydration shells that shield electrostatic attraction.",
      "mechanism": "Hydration entropy and ion-dipole stabilization overcome the NaCl crystal lattice energy.",
      "clinical": "Electrolyte homeostasis depends on water’s high dielectric constant keeping Na+, K+, Cl-, and Ca2+ dissociated in plasma."
    }
  },
  {
    "id": "q_l1_17",
    "topicId": "L1",
    "mode": "drill",
    "type": "sequence",
    "highYield": false,
    "source": "01 Slides (p. 24) · 01 Key Notes (pp. 1, 2)",
    "prompt": "Order the physiological defense sequence when excess metabolic acid (H+) enters the bloodstream.",
    "steps": [
      "Blood HCO3- immediately binds excess H+ to form H2CO3.",
      "Carbonic anhydrase / equilibrium converts H2CO3 into H2O and CO2.",
      "Central and peripheral chemoreceptors detect falling pH and stimulate rapid deep breathing (hyperventilation).",
      "Lungs exhale excess CO2, lowering PCO2 and pulling the equilibrium toward lower [H+].",
      "Kidneys excrete H+ in urine and regenerate new HCO3- to restore plasma bicarbonate reserves."
    ],
    "whyPlaceholder": "Why can the bicarbonate buffer still function at pH 7.4 despite having pKa 6.1?",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "It is an open system where lungs expel CO2 and kidneys regulate HCO3-",
        "groups": [
          [
            "open",
            "lungs",
            "co2",
            "kidney",
            "hco3"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Immediate HCO3- buffering → H2CO3 → CO2 → chemoreceptor-driven hyperventilation → renal H+ excretion & HCO3- regeneration.",
      "mechanism": "Open-system removal of volatile CO2 prevents H2CO3 buildup that would otherwise exhaust a closed buffer.",
      "clinical": "Classic defense mechanism in DKA, lactic acidosis, and renal tubular acidosis."
    }
  },
  {
    "id": "q_l1_18",
    "topicId": "L1",
    "mode": "drill",
    "type": "compare",
    "highYield": false,
    "source": "01 Slides (p. 24) · 01 Key Notes (pp. 1, 2)",
    "prompt": "Compare the Extracellular Bicarbonate Buffer vs. Intracellular Phosphate & Protein Buffers.",
    "pairA": "Bicarbonate Buffer (ECF)",
    "pairB": "Phosphate & Protein Buffers (ICF)",
    "fields": [
      {
        "key": "f0",
        "label": "pKa & Primary Compartment",
        "placeholderA": "pKa ~6.1; blood plasma/ECF, open system...",
        "placeholderB": "Phosphate pKa ~6.86 & Histidine pKa ~6.0; ICF & urine..."
      }
    ],
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Bicarbonate dominates ECF because of high concentration (~24 mM) and open lung/kidney regulation",
        "groups": [
          [
            "ecf",
            "blood",
            "plasma",
            "open",
            "lung",
            "kidney"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Phosphate (pKa ~6.86) and proteins (histidine) dominate ICF because their pKa is close to intracellular pH (~7.0)",
        "groups": [
          [
            "icf",
            "intracellular",
            "phosphate",
            "6.86",
            "protein",
            "histidine"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Bicarbonate buffers ECF via open respiratory/renal control; phosphate (pKa ~6.86) and intracellular proteins (histidine) buffer ICF and renal tubular fluid.",
      "mechanism": "Buffer effectiveness depends on both pKa proximity to local pH and total molar concentration.",
      "clinical": "Urinary phosphate acts as a titratable acid allowing kidneys to excrete net H+ daily."
    }
  },
  {
    "id": "q_l1_20",
    "topicId": "L1",
    "mode": "drill",
    "type": "free_recall",
    "highYield": false,
    "isSaq": false,
    "prereqId": null,
    "source": "01 Slides (pp. 24, 55) · 01 Key Notes (pp. 1, 3)",
    "prompt": "Explain why glucose dissolves readily in blood plasma while triacylglycerols require lipoprotein carriers (chylomicrons/VLDL).",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Glucose has multiple polar –OH groups that form hydrogen bonds with water",
        "groups": [
          [
            "polar",
            "oh",
            "hydroxyl",
            "hydrogen bond",
            "hydrophilic"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Triacylglycerols are nonpolar hydrophobic lipids that cluster away from water and require amphipathic lipoprotein shells",
        "groups": [
          [
            "nonpolar",
            "hydrophobic",
            "lipoprotein",
            "amphipathic"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Glucose’s abundant –OH groups form H-bonds with water (hydrophilic), whereas triacylglycerols are nonpolar hydrophobic molecules requiring amphipathic lipoprotein transport.",
      "mechanism": "Solubility follows 'like dissolves like' governed by solute-water H-bonding vs. solvent entropy cost.",
      "clinical": "Links directly to L6 lipoprotein transport of triglycerides and cholesterol in plasma."
    }
  },
  {
    "id": "q_l2_03",
    "topicId": "L2",
    "mode": "drill",
    "type": "compare",
    "highYield": false,
    "source": "02 Slides (p. 15) · 02 Key Notes (p. 1)",
    "prompt": "Predict the net charge of an amino acid when environmental pH is BELOW its pI vs. ABOVE its pI.",
    "pairA": "pH < pI (Acidic relative to pI)",
    "pairB": "pH > pI (Basic relative to pI)",
    "fields": [
      {
        "key": "f0",
        "label": "Protonation State & Net Charge",
        "placeholderA": "Abundant H+ → net positive or negative?",
        "placeholderB": "Abundant OH- → net positive or negative?"
      }
    ],
    "conceptUnits": [
      {
        "id": "u0",
        "label": "When pH < pI (many H+), groups are protonated giving a NET POSITIVE (+) charge",
        "groups": [
          [
            "positive",
            "+",
            "cation",
            "protonat"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "When pH > pI (many OH-), groups are deprotonated giving a NET NEGATIVE (-) charge",
        "groups": [
          [
            "negative",
            "-",
            "anion",
            "deprotonat"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "At pH = pI, net charge is 0 (zwitterion). At pH < pI (many H+), net charge is positive (+). At pH > pI (many OH-), net charge is negative (-).",
      "mechanism": "Basic amino acids (Lys, Arg, His) have pI > 7.4 so they are positively charged at blood pH 7.4; acidic amino acids (Asp, Glu) have pI < 7.4 so they are negatively charged.",
      "clinical": "Protein charge differences enable serum protein electrophoresis (e.g., separating HbA from HbS, where Glu→Val removes a negative charge)."
    }
  },
  {
    "id": "q_l2_04",
    "topicId": "L2",
    "mode": "apply",
    "type": "free_recall",
    "highYield": false,
    "isSaq": false,
    "prereqId": null,
    "source": "02 Slides (pp. 15, 35) · 02 Key Notes (pp. 1, 2)",
    "prompt": "PERTURBATION (Clinical Lab): In Sickle Cell Anemia (β-globin Glu6 → Val6), predict how HbS migrates relative to normal HbA on alkaline gel electrophoresis (pH ~8.6) toward the positive anode, and explain why.",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Glutamate is negatively charged at pH 8.6 while Valine is neutral/nonpolar",
        "groups": [
          [
            "glutamate",
            "negative",
            "valine",
            "neutral",
            "nonpolar"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "HbS loses negative charge (less negative than HbA), so HbS migrates SLOWER toward the positive anode",
        "groups": [
          [
            "less negative",
            "slower",
            "anode",
            "positive"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Replacing negatively charged Glu with neutral Val makes HbS less negatively charged than HbA, so HbS migrates more slowly toward the positive anode at alkaline pH.",
      "mechanism": "Both β-chains are mutated (2 charges lost per hemoglobin tetramer), producing a clean electrophoretic separation.",
      "clinical": "Hemoglobin electrophoresis distinguishes HbAA (normal), HbAS (sickle trait), and HbSS (sickle cell disease)."
    }
  },
  {
    "id": "q_l2_05",
    "topicId": "L2",
    "mode": "drill",
    "type": "fill_blank",
    "highYield": false,
    "source": "02 Slides (pp. 26, 30) · 02 Key Notes (pp. 2, 3)",
    "prompt": "Targeted Recall: Bonds stabilizing the four hierarchical levels of protein structure.",
    "blanks": [
      {
        "id": "b1",
        "before": "Primary structure is the linear amino acid sequence held together by covalent",
        "after": "bonds.",
        "answers": [
          "peptide"
        ]
      },
      {
        "id": "b2",
        "before": "Secondary structures (α-helix and β-pleated sheet) are stabilized primarily by backbone",
        "after": "bonds.",
        "answers": [
          "hydrogen",
          "h-bonds",
          "h"
        ]
      },
      {
        "id": "b3",
        "before": "A functional protein composed of multiple polypeptide subunits (such as hemoglobin α2β2) exhibits",
        "after": "structure.",
        "answers": [
          "quaternary"
        ]
      }
    ],
    "conceptUnits": [],
    "misconceptions": [],
    "model": {
      "core": "Primary = covalent peptide bonds; Secondary = backbone H-bonds; Tertiary = R-group interactions (hydrophobic, ionic, H-bonds, disulfide); Quaternary = multi-subunit assembly.",
      "mechanism": "Peptide bonds have partial double-bond character (rigid and planar, usually trans).",
      "clinical": "Disrupting quaternary or tertiary contacts abolishes cooperative O2 binding in hemoglobin."
    }
  },
  {
    "id": "q_l2_06",
    "topicId": "L2",
    "mode": "drill",
    "type": "free_recall",
    "highYield": false,
    "isSaq": false,
    "prereqId": null,
    "source": "02 Slides (pp. 21, 26) · 02 Key Notes (p. 2)",
    "prompt": "Why is the peptide bond (C–N) rigid and planar rather than freely rotatable, and which backbone bonds actually allow polypeptide folding?",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Resonance gives the C–N peptide bond partial double-bond character, restricting rotation",
        "groups": [
          [
            "resonance",
            "partial double",
            "double bond",
            "planar",
            "rigid"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Rotation occurs around the flanking N–Cα (phi, φ) and Cα–C (psi, ψ) single bonds",
        "groups": [
          [
            "phi",
            "psi",
            "c-alpha",
            "cα",
            "single bond",
            "flank"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Resonance delocalization gives the C–N peptide bond partial double-bond character (rigid, planar, trans). Polypeptide folding relies on rotation around the flanking φ (N–Cα) and ψ (Cα–C) single bonds.",
      "mechanism": "Planar peptide units drastically narrow the conformational search space so proteins fold reliably.",
      "clinical": "Steric clashes in φ/ψ space (Ramachandran plot) explain why Proline restricts helices and Glycine allows tight turns."
    }
  },
  {
    "id": "q_l2_07",
    "topicId": "L2",
    "mode": "drill",
    "type": "compare",
    "highYield": false,
    "source": "02 Slides (p. 26) · 02 Key Notes (p. 2)",
    "prompt": "Compare α-Helix vs. β-Pleated Sheet secondary structures (H-bond pattern and R-group orientation).",
    "pairA": "α-Helix",
    "pairB": "β-Pleated Sheet",
    "fields": [
      {
        "key": "f0",
        "label": "Hydrogen Bonding Pattern",
        "placeholderA": "Intrachain (i to i+4) parallel to axis...",
        "placeholderB": "Interstrand (parallel or antiparallel) perpendicular to strands..."
      },
      {
        "key": "f1",
        "label": "R-Group Orientation",
        "placeholderA": "Pointing outward from helical cylinder...",
        "placeholderB": "Alternating above and below the pleated plane..."
      }
    ],
    "conceptUnits": [
      {
        "id": "u0",
        "label": "α-helix: intrachain H-bonds between C=O of residue i and N–H of i+4; R-groups project outward",
        "groups": [
          [
            "i+4",
            "intrachain",
            "outward"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "β-sheet: H-bonds between adjacent parallel/antiparallel strands; R-groups alternate above and below plane",
        "groups": [
          [
            "strand",
            "parallel",
            "antiparallel",
            "alternat",
            "above",
            "below"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "α-helices use intrachain i→i+4 backbone H-bonds with R-groups projecting outward. β-sheets use interstrand H-bonds (parallel or antiparallel) with R-groups alternating above and below the sheet.",
      "mechanism": "Antiparallel β-sheets have linear (stronger) H-bonds than parallel β-sheets.",
      "clinical": "Misfolding of α-helical proteins into insoluble cross-β amyloid fibrils underlies Alzheimer’s and prion diseases."
    }
  },
  {
    "id": "q_l2_08",
    "topicId": "L2",
    "mode": "drill",
    "type": "free_recall",
    "highYield": false,
    "isSaq": false,
    "prereqId": null,
    "source": "02 Slides (pp. 9, 11) · 02 Key Notes (p. 1)",
    "prompt": "Explain where hydrophobic (nonpolar) vs. hydrophilic (polar/charged) amino acid side chains typically localize in (1) a soluble globular cytosolic protein vs. (2) a transmembrane membrane protein.",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Globular cytosolic protein: nonpolar R-groups bury inside the hydrophobic core; polar/charged R-groups face exterior water",
        "groups": [
          [
            "core",
            "interior",
            "inside",
            "nonpolar"
          ],
          [
            "surface",
            "exterior",
            "polar",
            "water"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Transmembrane protein: nonpolar R-groups face the hydrophobic lipid bilayer exterior; polar groups line aqueous pores/extracellular loops",
        "groups": [
          [
            "transmembrane",
            "bilayer",
            "lipid",
            "nonpolar"
          ],
          [
            "pore",
            "channel",
            "aqueous",
            "polar"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "In soluble globular proteins, nonpolar residues bury in the core while polar residues face water. In transmembrane helices, nonpolar residues face the hydrophobic lipid tails while polar residues line aqueous pores or surface loops.",
      "mechanism": "Both arrangements maximize solvent entropy and minimize unfavorable polar-lipid contacts.",
      "clinical": "Replacing a surface polar Glu with nonpolar Val in HbS creates a pathological sticky hydrophobic patch on the outside of hemoglobin."
    }
  },
  {
    "id": "q_l2_10",
    "topicId": "L2",
    "mode": "apply",
    "type": "free_recall",
    "highYield": false,
    "isSaq": false,
    "prereqId": null,
    "source": "02 Slides (pp. 23, 30) · 02 Key Notes (p. 2)",
    "prompt": "PERTURBATION: High fever (42°C) or strong urea/pH extremes denature a globular enzyme. Which levels of protein structure are disrupted, which level remains intact, and why does catalytic activity vanish?",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Disrupts secondary, tertiary, and quaternary structures (non-covalent bonds)",
        "groups": [
          [
            "secondary",
            "tertiary",
            "quaternary",
            "non-covalent",
            "hydrogen"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Primary structure (covalent peptide bonds) remains intact",
        "groups": [
          [
            "primary",
            "peptide",
            "intact"
          ]
        ]
      },
      {
        "id": "u2",
        "label": "Loss of 3D active-site geometry abolishes substrate binding and catalysis",
        "groups": [
          [
            "active site",
            "3d",
            "shape",
            "catalys",
            "function"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Denaturation disrupts non-covalent bonds (2°, 3°, 4° structures) while leaving covalent peptide bonds (1° structure) intact. Destroying the precise 3D active-site cleft abolishes enzymatic activity.",
      "mechanism": "Disulfide bridges require reducing agents (e.g., β-mercaptoethanol/DTT) rather than heat alone to break.",
      "clinical": "Extreme hyperthermia (>41–42°C) causes widespread cellular enzyme denaturation and multi-organ failure."
    }
  },
  {
    "id": "q_l2_11",
    "topicId": "L2",
    "mode": "drill",
    "type": "fill_blank",
    "highYield": false,
    "source": "02 Slides (pp. 7, 18) · 02 Key Notes (p. 1)",
    "prompt": "Targeted Recall: Distinctive side-chain properties of key amino acids.",
    "blanks": [
      {
        "id": "b1",
        "before": "The only standard amino acid that is achiral (no chiral α-carbon, R = H) is",
        "after": ".",
        "answers": [
          "glycine",
          "gly"
        ]
      },
      {
        "id": "b2",
        "before": "The two sulfur-containing proteinogenic amino acids are cysteine and",
        "after": ".",
        "answers": [
          "methionine",
          "met"
        ]
      },
      {
        "id": "b3",
        "before": "The three aromatic amino acids with bulky rings that can cause irregular α-helical turns are phenylalanine, tyrosine, and",
        "after": ".",
        "answers": [
          "tryptophan",
          "trp"
        ]
      }
    ],
    "conceptUnits": [],
    "misconceptions": [],
    "model": {
      "core": "Glycine (R=H) is achiral and very small; Cysteine and Methionine contain sulfur (only Cysteine forms disulfide bridges); Phe, Tyr, and Trp are bulky aromatic residues.",
      "mechanism": "Aromatic rings (especially Trp and Tyr) absorb UV light at 280 nm, enabling spectrophotometric protein quantification.",
      "clinical": "Phenylketonuria (PKU) results from defective conversion of Phenylalanine to Tyrosine."
    }
  },
  {
    "id": "q_l2_13",
    "topicId": "L2",
    "mode": "drill",
    "type": "compare",
    "highYield": false,
    "source": "02 Slides (pp. 30, 31) · 02 Key Notes (p. 2)",
    "prompt": "Compare Fibrous Proteins (e.g., collagen, keratin) vs. Globular Proteins (e.g., enzymes, hemoglobin).",
    "pairA": "Fibrous Proteins",
    "pairB": "Globular Proteins",
    "fields": [
      {
        "key": "f0",
        "label": "Shape & Solubility",
        "placeholderA": "Elongated strands/sheets; water-insoluble...",
        "placeholderB": "Compact spherical; generally water-soluble..."
      },
      {
        "key": "f1",
        "label": "Primary Function",
        "placeholderA": "Structural/mechanical strength...",
        "placeholderB": "Dynamic catalysis, transport, signaling..."
      }
    ],
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Fibrous: elongated, repetitive sequence, water-insoluble, structural support (collagen, keratin)",
        "groups": [
          [
            "elongat",
            "insoluble",
            "structural",
            "collagen",
            "keratin"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Globular: compact spherical, water-soluble, functional roles (enzymes, transport, antibodies)",
        "groups": [
          [
            "compact",
            "spherical",
            "soluble",
            "enzyme",
            "transport",
            "hemoglobin"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Fibrous proteins (collagen, keratin) are elongated, insoluble structural cables; globular proteins (enzymes, hemoglobin, antibodies) are compact, soluble functional machines.",
      "mechanism": "Collagen’s triple helix requires Glycine at every 3rd position (Gly-X-Y) because only Glycine fits inside the tight central core.",
      "clinical": "Vitamin C deficiency impairs collagen proline/lysine hydroxylation, weakening triple helices and causing scurvy."
    }
  },
  {
    "id": "q_l2_16",
    "topicId": "L2",
    "mode": "drill",
    "type": "fill_blank",
    "highYield": false,
    "source": "02 Slides (pp. 5, 30) · 02 Key Notes (pp. 1, 3)",
    "prompt": "Targeted Recall: Sulfur amino acids, protein folding helpers, and post-translational modification.",
    "blanks": [
      {
        "id": "b1",
        "before": "Two cysteine thiol (–SH) groups undergo oxidation to form a covalent",
        "after": "bridge (–S–S–) called cystine.",
        "answers": [
          "disulfide",
          "disulphide"
        ]
      },
      {
        "id": "b2",
        "before": "Specialized proteins that shield exposed hydrophobic segments to prevent aggregation during folding are molecular",
        "after": ".",
        "answers": [
          "chaperones",
          "chaperone",
          "hsp"
        ]
      },
      {
        "id": "b3",
        "before": "The addition of a phosphate group to Ser, Thr, or Tyr residues by kinases is an example of",
        "after": "modification.",
        "answers": [
          "post-translational",
          "post translational",
          "covalent"
        ]
      }
    ],
    "conceptUnits": [],
    "misconceptions": [],
    "model": {
      "core": "Oxidation of two Cys –SH groups yields a covalent disulfide bond; molecular chaperones prevent misfolding/aggregation; phosphorylation is a reversible post-translational modification.",
      "mechanism": "Phosphorylation introduces a bulky -2 charge that induces rapid conformational switches (e.g., Cdk targets, RTK signaling).",
      "clinical": "Disulfide bridges are formed in the oxidizing lumen of the Rough ER, not the reducing cytosol."
    }
  },
  {
    "id": "q_l2_18",
    "topicId": "L2",
    "mode": "drill",
    "type": "compare",
    "highYield": false,
    "source": "02 Slides (p. 12) · 02 Key Notes (p. 1)",
    "prompt": "Compare Acidic Amino Acids (Asp, Glu) vs. Basic Amino Acids (Lys, Arg) at physiological blood pH 7.4.",
    "pairA": "Acidic AAs (Asp, Glu)",
    "pairB": "Basic AAs (Lys, Arg)",
    "fields": [
      {
        "key": "f0",
        "label": "Side-Chain pKa vs. pH 7.4",
        "placeholderA": "pKa ~4 (< 7.4) → charge state...",
        "placeholderB": "pKa ~10.5–12.5 (> 7.4) → charge state..."
      }
    ],
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Asp and Glu (side-chain pKa ~4) are deprotonated and NEGATIVELY charged (-1) at pH 7.4",
        "groups": [
          [
            "asp",
            "glu",
            "negative",
            "deprotonat"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Lys and Arg (side-chain pKa > 10) are protonated and POSITIVELY charged (+1) at pH 7.4",
        "groups": [
          [
            "lys",
            "arg",
            "positive",
            "protonat"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "At pH 7.4, Asp/Glu carry negative (-1) side chains (pKa ~4 < 7.4) while Lys/Arg carry positive (+1) side chains (pKa >10 > 7.4).",
      "mechanism": "Oppositely charged Asp/Glu and Lys/Arg form stabilizing salt bridges; identical charges at n and n+4 repel and destabilize α-helices.",
      "clinical": "Positively charged Lys/Arg residues on histones bind negatively charged DNA phosphate backbones."
    }
  },
  {
    "id": "q_l2_20",
    "topicId": "L2",
    "mode": "drill",
    "type": "free_recall",
    "highYield": false,
    "isSaq": false,
    "prereqId": null,
    "source": "02 Slides (p. 25) · 02 Key Notes (pp. 1, 2)",
    "prompt": "List ALL four structural factors from L2 Revision Slide 20 that destabilize an α-helix and briefly state why each does so.",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Proline: bulky rigid ring ('helix breaker')",
        "groups": [
          [
            "proline",
            "rigid",
            "ring",
            "helix breaker"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Glycine: too small (excess conformational flexibility)",
        "groups": [
          [
            "glycine",
            "small"
          ]
        ]
      },
      {
        "id": "u2",
        "label": "Trp / Tyr / Phe: bulky aromatic side chains cause steric crowding/irregular turns",
        "groups": [
          [
            "tryptophan",
            "tyrosine",
            "phenylalanine",
            "bulky",
            "large"
          ]
        ]
      },
      {
        "id": "u3",
        "label": "Same-charged R groups at positions n and n+4 cause electrostatic repulsion",
        "groups": [
          [
            "n+4",
            "same charge",
            "repulsion",
            "electrostatic"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "1. Proline (bulky rigid ring, helix breaker). 2. Glycine (too small). 3. Trp/Tyr/Phe (too bulky → irregular turns). 4. Identically charged residues at n and n+4 (electrostatic repulsion).",
      "mechanism": "Together these rules predict which point mutations disrupt helical domains.",
      "clinical": "Tested directly in MEDF1010 Mock Exam Q3 (Glutamate → Proline mutation)."
    }
  },
  {
    "id": "q_l3_03",
    "topicId": "L3",
    "mode": "drill",
    "type": "free_recall",
    "highYield": false,
    "isSaq": false,
    "prereqId": null,
    "source": "03 Slides (p. 17) · 03 Key Notes (p. 2)",
    "prompt": "Explain precisely how an enzyme accelerates a biochemical reaction by 10^6-fold or more WITHOUT altering the reaction’s final equilibrium or ΔG.",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Binds and stabilizes the high-energy transition state, lowering activation energy (Ea / ΔG‡)",
        "groups": [
          [
            "transition state",
            "activation energy",
            "ea",
            "lower"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Accelerates forward and reverse rates equally; ΔG depends only on initial substrate and final product free energies",
        "groups": [
          [
            "equilibrium",
            "delta g",
            "Δg",
            "forward",
            "reverse",
            "unchanged"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Enzymes stabilize the transition state to lower activation energy (Ea), speeding both forward and reverse reactions equally without changing ΔG or the equilibrium constant (Keq).",
      "mechanism": "Thermodynamics (ΔG) dictates IF a reaction is spontaneous; kinetics (Ea) dictates HOW FAST it proceeds.",
      "clinical": "Transition-state analog drugs bind enzymes thousands of times tighter than normal substrates."
    }
  },
  {
    "id": "q_l3_04",
    "topicId": "L3",
    "mode": "drill",
    "type": "fill_blank",
    "highYield": false,
    "source": "03 Slides (pp. 26, 30) · 03 Key Notes (p. 3)",
    "prompt": "Targeted Recall: Michaelis-Menten parameters and Lineweaver-Burk intercepts.",
    "blanks": [
      {
        "id": "b1",
        "before": "Km is defined as the substrate concentration [S] at which initial reaction velocity equals",
        "after": ".",
        "answers": [
          "vmax/2",
          "half vmax",
          "1/2 vmax",
          "0.5 vmax"
        ]
      },
      {
        "id": "b2",
        "before": "A LOW Km indicates",
        "after": "binding affinity between enzyme and substrate.",
        "answers": [
          "strong",
          "high"
        ]
      },
      {
        "id": "b3",
        "before": "On a Lineweaver-Burk double-reciprocal plot (1/v vs 1/[S]), the y-intercept equals",
        "after": "and the x-intercept equals -1/Km.",
        "answers": [
          "1/vmax"
        ]
      }
    ],
    "conceptUnits": [],
    "misconceptions": [],
    "model": {
      "core": "Km = [S] at Vmax/2; low Km = strong affinity; Lineweaver-Burk y-intercept = 1/Vmax and x-intercept = -1/Km.",
      "mechanism": "Km also approximates physiological in cellulo substrate concentration for many metabolic enzymes.",
      "clinical": "Comparing Km values explains why hepatic glucokinase (high Km) acts only after meals while brain hexokinase (low Km) captures glucose even during fasting."
    }
  },
  {
    "id": "q_l3_05",
    "topicId": "L3",
    "mode": "apply",
    "type": "free_recall",
    "highYield": false,
    "isSaq": false,
    "prereqId": null,
    "source": "03 Slides (pp. 3, 30) · 03 Key Notes (p. 3)",
    "prompt": "PERTURBATION: Hexokinase (most tissues) has a very low Km (~0.1 mM) for glucose, whereas liver Glucokinase has a high Km (~10 mM). Predict how each enzyme responds when blood glucose spikes from 5 mM to 12 mM after a carbohydrate meal.",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Hexokinase is already saturated (near Vmax) at 5 mM, so its rate barely changes at 12 mM",
        "groups": [
          [
            "hexokinase",
            "saturat",
            "vmax",
            "unchanged",
            "already"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Glucokinase velocity rises sharply as [glucose] rises toward/above its Km (~10 mM), clearing post-meal glucose into liver glycogen",
        "groups": [
          [
            "glucokinase",
            "increas",
            "rise",
            "liver",
            "glycogen",
            "clear"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Low-Km hexokinase is already saturated at fasting glucose (protecting brain/muscle supply), whereas high-Km liver glucokinase speeds up proportionally during postprandial hyperglycemia to store excess glucose.",
      "mechanism": "High Km lets an enzyme act as a physiological glucose sensor whose rate tracks blood glucose concentration.",
      "clinical": "Glucokinase mutations cause MODY2 (maturity-onset diabetes of the young) due to impaired β-cell glucose sensing."
    }
  },
  {
    "id": "q_l3_06",
    "topicId": "L3",
    "mode": "drill",
    "type": "compare",
    "highYield": false,
    "source": "03 Slides (p. 48) · 03 Key Notes (pp. 2, 3)",
    "prompt": "Compare Michaelis-Menten Enzymes vs. Allosteric (Multi-subunit) Enzymes (curve shape, active sites, and regulation).",
    "pairA": "Michaelis-Menten Enzymes",
    "pairB": "Allosteric Enzymes",
    "fields": [
      {
        "key": "f0",
        "label": "Velocity vs. [S] Curve & Active Sites",
        "placeholderA": "Hyperbolic; typically single active site / non-cooperative...",
        "placeholderB": "Sigmoidal; multiple subunits/active sites + cooperativity..."
      },
      {
        "key": "f1",
        "label": "Regulation Mode",
        "placeholderA": "Regulated mainly by [S] or active-site/noncompetitive inhibitors...",
        "placeholderB": "Modulated by allosteric activators/inhibitors shifting K0.5..."
      }
    ],
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Michaelis-Menten: hyperbolic v vs [S] curve; enzymes with multiple active sites or substrates do NOT follow this model",
        "groups": [
          [
            "hyperbolic",
            "single",
            "not follow"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Allosteric: sigmoidal curve, multiple subunits/cooperative binding, regulated by allosteric effectors (activators/inhibitors)",
        "groups": [
          [
            "sigmoidal",
            "multiple",
            "cooperat",
            "allosteric",
            "activator",
            "inhibitor"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Michaelis-Menten enzymes display hyperbolic kinetics; multi-subunit allosteric enzymes do not follow Michaelis-Menten kinetics and show sigmoidal cooperative curves modulated by allosteric effectors.",
      "mechanism": "Allosteric enzymes usually catalyze committed, rate-limiting steps of metabolic pathways (e.g., PFK-1 in glycolysis).",
      "clinical": "Feedback inhibition by downstream pathway products (e.g., ATP/citrate inhibiting PFK-1) prevents wasteful overproduction."
    }
  },
  {
    "id": "q_l3_07",
    "topicId": "L3",
    "mode": "drill",
    "type": "fill_blank",
    "highYield": false,
    "source": "03 Slides (p. 8) · 03 Key Notes (p. 2)",
    "prompt": "Targeted Recall: Enzyme helper molecules and inactive precursors.",
    "blanks": [
      {
        "id": "b1",
        "before": "An inactive enzyme lacking its required non-protein cofactor is an apoenzyme; bound to its cofactor it becomes a catalytically active",
        "after": ".",
        "answers": [
          "holoenzyme"
        ]
      },
      {
        "id": "b2",
        "before": "Small organic molecules (often derived from B vitamins) that assist enzyme catalysis are called",
        "after": ".",
        "answers": [
          "coenzymes",
          "coenzyme"
        ]
      },
      {
        "id": "b3",
        "before": "An inactive enzyme precursor activated by irreversible proteolytic cleavage (e.g., trypsinogen → trypsin, clotting factors) is a",
        "after": ".",
        "answers": [
          "zymogen",
          "proenzyme"
        ]
      }
    ],
    "conceptUnits": [],
    "misconceptions": [],
    "model": {
      "core": "Apoenzyme + cofactor = active holoenzyme; vitamin-derived organic helpers = coenzymes; proteolytically activated precursors = zymogens.",
      "mechanism": "Zymogen activation prevents digestive enzymes and coagulation proteases from damaging the tissues that synthesize them.",
      "clinical": "Premature trypsinogen activation inside the pancreas causes acute pancreatitis (autodigestion)."
    }
  },
  {
    "id": "q_l3_09",
    "topicId": "L3",
    "mode": "drill",
    "type": "compare",
    "highYield": false,
    "source": "03 Slides (pp. 14, 48) · 03 Key Notes (p. 2)",
    "prompt": "Compare the Lock-and-Key Model vs. the Induced Fit Model of enzyme-substrate binding.",
    "pairA": "Lock-and-Key Model",
    "pairB": "Induced Fit Model",
    "fields": [
      {
        "key": "f0",
        "label": "Active-Site Flexibility & Transition State",
        "placeholderA": "Rigid pre-formed complementarity to substrate...",
        "placeholderB": "Flexible active site reshapes upon binding to stabilize transition state..."
      }
    ],
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Lock-and-key assumes a rigid active site complementary to the ground-state substrate",
        "groups": [
          [
            "rigid",
            "pre-formed",
            "exact",
            "substrate"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Induced fit: binding induces conformational change aligning catalytic groups and straining substrate toward transition state",
        "groups": [
          [
            "conformational",
            "flexible",
            "reshape",
            "transition state"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Lock-and-key posits a rigid complementary pocket, whereas induced fit recognizes that substrate binding triggers a conformational change that aligns catalytic residues and stabilizes the transition state.",
      "mechanism": "If an enzyme were rigidly complementary to the ground-state substrate, it would trap the substrate in an energy well instead of catalyzing conversion.",
      "clinical": "Hexokinase closes around glucose via induced fit, excluding water so ATP is not wastefully hydrolyzed."
    }
  },
  {
    "id": "q_l3_10",
    "topicId": "L3",
    "mode": "apply",
    "type": "free_recall",
    "highYield": false,
    "isSaq": false,
    "prereqId": null,
    "source": "03 Slides (pp. 2, 34) · 03 Key Notes (p. 3)",
    "prompt": "EXPERIMENTAL DATA: Adding Drug X to an enzyme assay leaves the Lineweaver-Burk y-intercept (1/Vmax) UNCHANGED, while moving the x-intercept (-1/Km) closer to zero. Identify the mode of inhibition and predict what happens if you add 100x excess substrate.",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Unchanged 1/Vmax = unchanged Vmax; x-intercept closer to 0 = larger Km → Reversible COMPETITIVE inhibition",
        "groups": [
          [
            "competitive",
            "increase km",
            "larger km",
            "vmax unchanged"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "100x excess substrate outcompetes Drug X and restores velocity toward Vmax",
        "groups": [
          [
            "outcompet",
            "overcome",
            "restore",
            "vmax"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Unchanged y-intercept (Vmax unchanged) + x-intercept shifting toward zero (apparent Km increased) = Reversible Competitive Inhibition. Massive excess substrate overcomes the inhibitor.",
      "mechanism": "Because -1/Km moves closer to 0, |1/Km| shrinks, meaning Km has increased (lower apparent affinity).",
      "clinical": "Classic MEDF1010 kinetics analysis for distinguishing statins/ethanol from noncompetitive toxins."
    }
  },
  {
    "id": "q_l3_11",
    "topicId": "L3",
    "mode": "apply",
    "type": "free_recall",
    "highYield": false,
    "isSaq": false,
    "prereqId": null,
    "source": "03 Slides (pp. 30, 42) · 03 Key Notes (p. 3)",
    "prompt": "EXPERIMENTAL DATA: Adding Toxin Y to an enzyme assay shifts the Lineweaver-Burk y-intercept (1/Vmax) UPWARD while the x-intercept (-1/Km) stays fixed. Identify the mode of inhibition and explain why flooding with substrate cannot rescue Vmax.",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Higher 1/Vmax = LOWER Vmax; fixed x-intercept = unchanged Km → Reversible NONCOMPETITIVE inhibition",
        "groups": [
          [
            "noncompetitive",
            "lower vmax",
            "decrease vmax",
            "km unchanged"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Binds a site distinct from the active site, reducing functional enzyme concentration regardless of [S]",
        "groups": [
          [
            "distinct",
            "allosteric",
            "separate",
            "cannot overcome",
            "regardless"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Upward y-intercept (↓Vmax) with unchanged x-intercept (unchanged Km) = Reversible Noncompetitive Inhibition. Because Toxin Y does not compete for the active site, adding more substrate cannot restore Vmax.",
      "mechanism": "Noncompetitive inhibitors bind equally well to free E and ES complex, lowering active enzyme pool.",
      "clinical": "Heavy metals (e.g., Pb2+, Hg2+) often inhibit enzymes noncompetitively or irreversibly by binding thiol groups outside active sites."
    }
  },
  {
    "id": "q_l3_12",
    "topicId": "L3",
    "mode": "drill",
    "type": "fill_blank",
    "highYield": false,
    "source": "03 Slides (pp. 21, 34) · 03 Key Notes (p. 3)",
    "prompt": "Targeted Recall: Environmental factors shaping enzyme reaction velocity.",
    "blanks": [
      {
        "id": "b1",
        "before": "Increasing temperature initially raises enzyme velocity via greater kinetic collisions until thermal",
        "after": "unfolds the active site.",
        "answers": [
          "denaturation"
        ]
      },
      {
        "id": "b2",
        "before": "The gastric protease pepsin has an optimal pH near",
        "after": ", whereas intestinal trypsin peaks near pH 8.",
        "answers": [
          "2",
          "1.5-2",
          "1.5",
          "2.0"
        ]
      },
      {
        "id": "b3",
        "before": "The turnover number (kcat) equals Vmax divided by total",
        "after": "concentration ([E]total).",
        "answers": [
          "enzyme"
        ]
      }
    ],
    "conceptUnits": [],
    "misconceptions": [],
    "model": {
      "core": "Velocity rises with temperature until denaturation; pepsin peaks at pH ~2 (stomach) vs. trypsin at pH ~8 (duodenum); kcat = Vmax/[E]t measures catalytic events per second per active site.",
      "mechanism": "pH alters ionization states of catalytic side chains (e.g., Asp, His) and substrate groups.",
      "clinical": "Catalytic efficiency is measured by kcat/Km."
    }
  },
  {
    "id": "q_l3_13",
    "topicId": "L3",
    "mode": "drill",
    "type": "free_recall",
    "highYield": false,
    "isSaq": false,
    "prereqId": null,
    "source": "03 Slides (pp. 5, 51) · 03 Key Notes (p. 1)",
    "prompt": "Compare reversible phosphorylation (protein kinases vs. phosphatases) with allosteric regulation in terms of speed, mechanism, and amplification.",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Kinases transfer phosphate from ATP to Ser/Thr/Tyr (phosphatases remove it), switching enzyme conformation/activity",
        "groups": [
          [
            "kinase",
            "phosphatase",
            "atp",
            "ser",
            "thr",
            "tyr",
            "phosphorylat"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Allosteric regulation is instantaneous and local; phosphorylation cascades (e.g., GPCR→PKA) allow huge hormonal signal amplification",
        "groups": [
          [
            "allosteric",
            "local",
            "amplif",
            "cascade",
            "hormone"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Protein kinases phosphorylate Ser/Thr/Tyr using ATP (reversed by phosphatases) to switch activity, enabling massive hormonal amplification (L10), whereas allosteric effectors provide instant local metabolic feedback.",
      "mechanism": "Adding a doubly negative phosphate group disrupts or creates electrostatic interactions inside the enzyme.",
      "clinical": "Glucagon activates PKA via cAMP to phosphorylate glycogen phosphorylase (ON) and glycogen synthase (OFF) simultaneously."
    }
  },
  {
    "id": "q_l3_14",
    "topicId": "L3",
    "mode": "drill",
    "type": "sequence",
    "highYield": false,
    "source": "03 Slides (pp. 16, 17) · 03 Key Notes (p. 3)",
    "prompt": "Order the microscopic steps of Michaelis-Menten single-substrate catalysis (E + S ⇌ ES → E + P).",
    "steps": [
      "Free enzyme (E) collides with substrate (S) and forms the reversible enzyme-substrate complex (ES).",
      "Induced fit aligns catalytic residues and lowers the activation energy barrier to form the transition state (ES‡).",
      "Chemical bond cleavage/formation converts bound substrate into bound product (EP).",
      "Product (P) dissociates, regenerating unaltered free enzyme (E) for the next catalytic cycle."
    ],
    "whyPlaceholder": "What steady-state assumption does the Michaelis-Menten equation make about [ES]?",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Rate of ES formation equals rate of ES breakdown ([ES] remains constant during initial velocity)",
        "groups": [
          [
            "steady state",
            "constant",
            "formation",
            "breakdown",
            "equal"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "E + S ⇌ ES → ES‡ → EP → E + P. Steady-state assumes d[ES]/dt = 0 while measuring initial velocity (v0) before product accumulates.",
      "mechanism": "Measuring initial velocity (v0) avoids reverse reaction (P → S) and product inhibition.",
      "clinical": "When [S] >> Km, virtually all E is in the ES form and velocity plateaus at Vmax (zero-order kinetics)."
    }
  },
  {
    "id": "q_l3_16",
    "topicId": "L3",
    "mode": "drill",
    "type": "free_recall",
    "highYield": false,
    "isSaq": false,
    "prereqId": null,
    "source": "03 Slides (p. 49) · 03 Key Notes (pp. 1, 3)",
    "prompt": "Define end-product feedback inhibition and explain why the inhibited enzyme is almost always the FIRST committed step of the pathway.",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "The final pathway product allosterically inhibits an early enzyme when product is abundant",
        "groups": [
          [
            "product",
            "allosteric",
            "inhibit",
            "early"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Blocking the first committed step prevents wasteful accumulation of intermediates and conserves ATP/precursors",
        "groups": [
          [
            "committed",
            "waste",
            "intermediate",
            "conserve",
            "energy"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "In feedback inhibition, an accumulating end product allosterically inhibits the first committed enzyme, conserving energy and preventing toxic intermediate buildup.",
      "mechanism": "Once a substrate passes the committed step, it is irreversibly dedicated to that pathway.",
      "clinical": "Cholesterol feedback-inhibits HMG-CoA reductase expression/activity in liver (L6)."
    }
  },
  {
    "id": "q_l3_17",
    "topicId": "L3",
    "mode": "drill",
    "type": "fill_blank",
    "highYield": false,
    "source": "03 Slides (p. 5) · 03 Key Notes (p. 1)",
    "prompt": "Targeted Recall: Major enzyme classes and clinical serum enzyme markers.",
    "blanks": [
      {
        "id": "b1",
        "before": "Enzymes that catalyze oxidation-reduction reactions using NAD+/FAD (e.g., in β-oxidation & Krebs) are",
        "after": ".",
        "answers": [
          "oxidoreductases",
          "dehydrogenases",
          "dehydrogenase"
        ]
      },
      {
        "id": "b2",
        "before": "Enzymes that transfer a phosphate group from ATP to a substrate (e.g., Cdk, PKA, hexokinase) are",
        "after": ".",
        "answers": [
          "kinases",
          "kinase",
          "transferases"
        ]
      },
      {
        "id": "b3",
        "before": "Elevated plasma levels of intracellular enzymes like ALT/AST or cardiac troponin/CK-MB indicate",
        "after": "damage/necrosis.",
        "answers": [
          "tissue",
          "cell",
          "organ",
          "hepatocyte",
          "myocardial"
        ]
      }
    ],
    "conceptUnits": [],
    "misconceptions": [],
    "model": {
      "core": "Dehydrogenases/oxidoreductases catalyze redox transfers; kinases transfer phosphate from ATP; intracellular enzymes leaking into plasma signal cell necrosis.",
      "mechanism": "Enzymes are classified into 6–7 EC classes: oxidoreductases, transferases, hydrolases, lyases, isomerases, ligases.",
      "clinical": "ALT/AST elevation indicates hepatocellular injury (e.g., hypervitaminosis A hepatotoxicity or viral hepatitis)."
    }
  },
  {
    "id": "q_l3_18",
    "topicId": "L3",
    "mode": "apply",
    "type": "free_recall",
    "highYield": false,
    "isSaq": false,
    "prereqId": null,
    "source": "03 Slides (pp. 41, 42) · 03 Key Notes (p. 3)",
    "prompt": "PERTURBATION: Statins are structural analogs of HMG-CoA that bind HMG-CoA reductase reversibly. (1) Predict how statin therapy changes the apparent Km and Vmax of HMG-CoA reductase. (2) What happens if intracellular HMG-CoA accumulates?",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Competitive inhibition increases apparent Km while Vmax remains unchanged",
        "groups": [
          [
            "competitive",
            "increase km",
            "↑km",
            "vmax unchanged"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Higher HMG-CoA can partially compete, so therapeutic statin levels must stay high enough (low Ki) to suppress cholesterol synthesis",
        "groups": [
          [
            "compete",
            "ki",
            "affinity",
            "suppress"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Statins competitively inhibit HMG-CoA reductase (↑apparent Km, unchanged Vmax). Because statins have nanomolar affinity (much tighter than HMG-CoA), they effectively suppress hepatic cholesterol synthesis.",
      "mechanism": "Lower hepatic cholesterol activates SREBP, upregulating LDL receptors on hepatocytes.",
      "clinical": "Direct link to MEDF1010 2025-26 Final Exam SAQ1 (Familial Hypercholesterolemia)."
    }
  },
  {
    "id": "q_l3_19",
    "topicId": "L3",
    "mode": "drill",
    "type": "compare",
    "highYield": false,
    "source": "03 Slides (pp. 2, 45) · 03 Key Notes (p. 3)",
    "prompt": "Compare Reversible Inhibition vs. Irreversible Inhibition (bond type, recovery of activity, and classification).",
    "pairA": "Reversible Inhibition",
    "pairB": "Irreversible Inhibition",
    "fields": [
      {
        "key": "f0",
        "label": "Bond Type & Dialysis Recovery",
        "placeholderA": "Non-covalent; activity restored if inhibitor removed...",
        "placeholderB": "Usually covalent/permanent; requires new enzyme synthesis..."
      },
      {
        "key": "f1",
        "label": "Subclassification",
        "placeholderA": "Split into competitive vs noncompetitive (Lineweaver-Burk)...",
        "placeholderB": "Not split into competitive vs noncompetitive (L3 Revision Slide 24)..."
      }
    ],
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Reversible uses non-covalent binding, can be reversed by removing inhibitor, and splits into competitive vs noncompetitive",
        "groups": [
          [
            "non-covalent",
            "revers",
            "competitive",
            "noncompetitive"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Irreversible covalently/permanently damages the enzyme; activity requires synthesizing new enzyme; no comp/noncomp split needed",
        "groups": [
          [
            "covalent",
            "permanent",
            "new enzyme",
            "not"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Reversible inhibitors bind non-covalently (subdivided into competitive vs. noncompetitive). Irreversible inhibitors permanently damage the enzyme (e.g., aspirin on COX-1, nerve agents on AChE) and require new enzyme synthesis.",
      "mechanism": " on Revision Slide 24 not to confuse reversible competitive/noncompetitive with irreversible inhibition.",
      "clinical": "Organophosphate insecticides irreversibly phosphorylate acetylcholinesterase, causing cholinergic crisis."
    }
  },
  {
    "id": "q_l3_20",
    "topicId": "L3",
    "mode": "drill",
    "type": "free_recall",
    "highYield": false,
    "isSaq": false,
    "prereqId": null,
    "source": "03 Slides (pp. 7, 48) · 03 Key Notes (pp. 2, 3)",
    "prompt": "State TWO conditions noted in L3 Revision Slide 24 under which an enzyme does NOT follow the simple Michaelis-Menten model.",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Enzymes containing multiple active sites (cooperative/allosteric enzymes)",
        "groups": [
          [
            "multiple active sites",
            "allosteric",
            "cooperat",
            "multi-subunit"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Enzymes that bind multiple substrates",
        "groups": [
          [
            "multiple substrates",
            "two substrates",
            "multi-substrate"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Enzymes with multiple active sites (showing cooperativity) or enzymes binding multiple substrates do not follow the basic single-substrate Michaelis-Menten equation.",
      "mechanism": "Cooperative multi-site enzymes produce sigmoidal curves rather than rectangular hyperbolas.",
      "clinical": "Understanding model assumptions prevents misinterpreting allosteric kinetics in biochemistry exams."
    }
  },
  {
    "id": "q_l4_03",
    "topicId": "L4",
    "mode": "drill",
    "type": "compare",
    "highYield": false,
    "source": "04 Slides (pp. 20, 21) · 04 Key Notes (pp. 1, 2)",
    "prompt": "Compare Glucose (Aldohexose) vs. Fructose (Ketohexose) in carbonyl position, ring form, and Benedict’s reducing test.",
    "pairA": "D-Glucose (Aldose)",
    "pairB": "D-Fructose (Ketose)",
    "fields": [
      {
        "key": "f0",
        "label": "Carbonyl Position & Ring",
        "placeholderA": "Aldehyde at C1; 6-membered pyranose ring...",
        "placeholderB": "Ketone at C2; 5-membered furanose ring..."
      },
      {
        "key": "f1",
        "label": "Reducing Sugar Mechanism",
        "placeholderA": "Free aldehyde directly reduces Cu2+...",
        "placeholderB": "Base-catalyzed tautomerization via enediol to glucose/mannose..."
      }
    ],
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Glucose has a C1 aldehyde (pyranose ring) and directly reduces Cu2+ in Benedict’s reagent",
        "groups": [
          [
            "c1",
            "aldehyde",
            "pyranose",
            "direct"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Fructose has a C2 ketone (furanose ring) yet is a reducing sugar via base-catalyzed enediol tautomerization",
        "groups": [
          [
            "c2",
            "ketone",
            "furanose",
            "tautomer",
            "enediol"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Glucose (C1 aldehyde, pyranose) reduces Benedict’s reagent directly; Fructose (C2 ketone, furanose) tautomerizes in alkaline solution via an enediol intermediate into glucose/mannose, also giving a positive brown test.",
      "mechanism": "Both share formula C6H12O6 (structural isomers).",
      "clinical": "Sucrose (glucose α-1,2-fructose) is a NON-reducing sugar because BOTH anomeric carbons (C1 of Glc, C2 of Fru) are locked in the glycosidic bond."
    }
  },
  {
    "id": "q_l4_04",
    "topicId": "L4",
    "mode": "apply",
    "type": "free_recall",
    "highYield": false,
    "isSaq": false,
    "prereqId": null,
    "source": "04 Slides (pp. 21, 38) · 04 Key Notes (p. 2)",
    "prompt": "PERTURBATION (Lab Test): You boil Maltose, Lactose, and Sucrose separately with alkaline Benedict’s reagent (Cu2+). Predict which tubes turn brick-red/brown and which stays blue, explaining the exact structural reason.",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Maltose and Lactose turn brown/brick-red (reducing sugars with a free anomeric carbon)",
        "groups": [
          [
            "maltose",
            "lactose"
          ],
          [
            "free anomeric",
            "reducing",
            "brown",
            "red"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Sucrose stays blue (non-reducing sugar because both C1 of glucose and C2 of fructose are locked in the α-1,2 glycosidic bond)",
        "groups": [
          [
            "sucrose",
            "blue",
            "non-reducing",
            "nonreducing"
          ],
          [
            "both anomeric",
            "locked",
            "1,2",
            "c1",
            "c2"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Maltose (Glc α-1,4 Glc) and Lactose (Gal β-1,4 Glc) retain a free anomeric hemiacetal carbon that opens to an aldehyde (reducing). Sucrose links Glc-C1 to Fru-C2, locking both anomeric carbons (non-reducing, stays blue).",
      "mechanism": "Acid hydrolysis or sucrase cleaves sucrose into free glucose + fructose, making the hydrolysate reducing.",
      "clinical": "Clinically relevant when testing urine for reducing substances (e.g., galactosemia in newborns)."
    }
  },
  {
    "id": "q_l4_05",
    "topicId": "L4",
    "mode": "drill",
    "type": "fill_blank",
    "highYield": false,
    "source": "04 Slides (pp. 5, 27) · 04 Key Notes (p. 2)",
    "prompt": "Targeted Recall: Monomer composition and glycosidic bonds of the three major dietary disaccharides.",
    "blanks": [
      {
        "id": "b1",
        "before": "Lactose consists of galactose linked to glucose via a",
        "after": "glycosidic bond.",
        "answers": [
          "beta-1,4",
          "β-1,4",
          "b-1,4",
          "beta 1,4"
        ]
      },
      {
        "id": "b2",
        "before": "Maltose consists of two glucose units linked via an",
        "after": "glycosidic bond.",
        "answers": [
          "alpha-1,4",
          "α-1,4",
          "a-1,4",
          "alpha 1,4"
        ]
      },
      {
        "id": "b3",
        "before": "Sucrose consists of glucose and fructose linked via an",
        "after": "glycosidic bond.",
        "answers": [
          "alpha-1,2",
          "α-1,2",
          "α1,β2",
          "1,2"
        ]
      }
    ],
    "conceptUnits": [],
    "misconceptions": [],
    "model": {
      "core": "Lactose = Gal β-1,4 Glc; Maltose = Glc α-1,4 Glc; Sucrose = Glc α-1,2 Fru.",
      "mechanism": "Brush-border disaccharidases (lactase, maltase, sucrase) hydrolyze these into absorbable monosaccharides.",
      "clinical": "Lactase deficiency causes lactose intolerance: unabsorbed lactose is fermented by colonic bacteria causing osmotic diarrhea and bloating."
    }
  },
  {
    "id": "q_l4_06",
    "topicId": "L4",
    "mode": "drill",
    "type": "compare",
    "highYield": false,
    "source": "04 Slides (pp. 31, 32) · 04 Key Notes (p. 2)",
    "prompt": "Compare Starch/Glycogen (α-linked) vs. Cellulose (β-linked) in glycosidic bond geometry, branching, and human digestibility.",
    "pairA": "Starch & Glycogen (α-linkages)",
    "pairB": "Cellulose (β-1,4 linkages)",
    "fields": [
      {
        "key": "f0",
        "label": "Linkage & Branching",
        "placeholderA": "α-1,4 (plus α-1,6 branches in amylopectin & highly branched glycogen)...",
        "placeholderB": "Unbranched linear β-1,4 glucose chains..."
      },
      {
        "key": "f1",
        "label": "Human Digestibility",
        "placeholderA": "Digested by salivary & pancreatic α-amylases...",
        "placeholderB": "Indigestible by humans (no β-1,4 cellulase) → dietary fiber..."
      }
    ],
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Starch (amylose + amylopectin) & glycogen (highly branched α-1,4/α-1,6) are digested by human α-amylases",
        "groups": [
          [
            "alpha",
            "α-1,4",
            "1,6",
            "amylase",
            "digest"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Cellulose has linear β-1,4 bonds that humans cannot digest (acts as insoluble dietary fiber)",
        "groups": [
          [
            "beta-1,4",
            "β-1,4",
            "indigest",
            "fiber",
            "fibre",
            "cannot"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Starch (amylose + amylopectin) and glycogen (more heavily branched α-1,4/α-1,6) are digested by human α-amylases. Cellulose uses β-1,4 bonds forming rigid H-bonded fibrils indigestible by humans (dietary fiber).",
      "mechanism": "A single stereochemical flip at C1 (α vs. β) converts a digestible coiled energy store into a rigid structural fiber.",
      "clinical": "Dietary cellulose adds stool bulk and promotes colonic motility."
    }
  },
  {
    "id": "q_l4_07",
    "topicId": "L4",
    "mode": "drill",
    "type": "free_recall",
    "highYield": false,
    "isSaq": false,
    "prereqId": null,
    "source": "04 Slides (pp. 15, 18) · 04 Key Notes (p. 1)",
    "prompt": "Distinguish Enantiomers, Epimers, and Anomers using concrete hexose examples (D/L-glucose, galactose/mannose, α/β-D-glucose).",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Enantiomers: non-superimposable mirror images differing at ALL chiral centers (e.g., D-glucose vs L-glucose)",
        "groups": [
          [
            "enantiomer",
            "mirror",
            "d-glucose",
            "l-glucose"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Epimers: diastereomers differing at ONLY ONE chiral carbon (e.g., galactose is C4 epimer; mannose is C2 epimer of glucose)",
        "groups": [
          [
            "epimer",
            "one",
            "c4",
            "c2",
            "galactose",
            "mannose"
          ]
        ]
      },
      {
        "id": "u2",
        "label": "Anomers: cyclic isomers differing ONLY at the newly formed anomeric carbon C1 (α vs β-D-glucose)",
        "groups": [
          [
            "anomer",
            "anomeric",
            "c1",
            "alpha",
            "beta"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Enantiomers = mirror images (D vs. L-glucose); Epimers = differ at 1 chiral carbon (Galactose C4, Mannose C2 of Glc); Anomers = α vs. β configuration at the anomeric carbon upon ring closure.",
      "mechanism": "Human metabolic enzymes are stereospecific and primarily metabolize D-sugars (not L-sugars).",
      "clinical": "Revision Slide 28 emphasizes that flipping a 2D Fischer/Haworth drawing does NOT convert D-glucose into L-glucose."
    }
  },
  {
    "id": "q_l4_08",
    "topicId": "L4",
    "mode": "apply",
    "type": "free_recall",
    "highYield": false,
    "isSaq": false,
    "prereqId": null,
    "source": "04 Slides (p. 40) · 04 Key Notes (p. 3)",
    "prompt": "PERTURBATION: An adult with low intestinal brush-border lactase drinks 500 mL of milk. Trace the exact biochemical and osmotic events causing abdominal cramps, gas, and watery diarrhea.",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Undigested lactose (Gal β-1,4 Glc) remains in the intestinal lumen",
        "groups": [
          [
            "undigest",
            "lactose",
            "lumen",
            "not absorbed"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Osmotically draws water into the gut lumen (osmotic diarrhea)",
        "groups": [
          [
            "osmotic",
            "water",
            "diarrhea",
            "diarrhoea"
          ]
        ]
      },
      {
        "id": "u2",
        "label": "Colonic bacteria ferment lactose into gases (H2, CO2, CH4) and short-chain acids causing bloating/cramps",
        "groups": [
          [
            "bacteria",
            "ferment",
            "gas",
            "bloat",
            "cramp"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Without lactase, lactose cannot be split into galactose + glucose for absorption; it draws water osmotically into the lumen and is fermented by colonic flora into H2/CO2 gas and organic acids.",
      "mechanism": "Hydrogen breath testing detects elevated exhaled H2 from bacterial fermentation.",
      "clinical": "Managed with lactase-treated milk, fermented dairy (yogurt), or lactase enzyme tablets."
    }
  },
  {
    "id": "q_l4_09",
    "topicId": "L4",
    "mode": "drill",
    "type": "fill_blank",
    "highYield": false,
    "source": "04 Slides (pp. 37, 45) · 04 Key Notes (p. 2)",
    "prompt": "Targeted Recall: Carbohydrate derivatives and cellular glucose uptake.",
    "blanks": [
      {
        "id": "b1",
        "before": "The insulin-regulated glucose transporter translocated to skeletal muscle and adipose membranes via PI3K/Akt signaling is",
        "after": ".",
        "answers": [
          "glut4"
        ]
      },
      {
        "id": "b2",
        "before": "Glycoproteins on the outer leaflet of plasma membranes (such as ABO blood group antigens) have oligosaccharides covalently linked to",
        "after": ".",
        "answers": [
          "proteins",
          "protein",
          "lipids"
        ]
      },
      {
        "id": "b3",
        "before": "The process of breaking down glycogen into glucose-1-phosphate / glucose is called",
        "after": ".",
        "answers": [
          "glycogenolysis"
        ]
      }
    ],
    "conceptUnits": [],
    "misconceptions": [],
    "model": {
      "core": "GLUT4 mediates insulin-stimulated glucose uptake (L10); oligosaccharides on membrane proteins/lipids form the glycocalyx and ABO antigens (L12); glycogenolysis breaks down glycogen.",
      "mechanism": "Unlike GLUT4, GLUT1/GLUT3 (brain/RBCs) are insulin-independent so vital organs always receive glucose.",
      "clinical": "HbA1c reflects non-enzymatic glycation of hemoglobin proportional to average blood glucose over ~3 months."
    }
  },
  {
    "id": "q_l4_10",
    "topicId": "L4",
    "mode": "apply",
    "type": "free_recall",
    "highYield": false,
    "isSaq": false,
    "prereqId": null,
    "source": "04 Slides (p. 48) · 04 Key Notes (p. 2)",
    "prompt": "CLINICAL APPLICATION: Why does measuring glycated hemoglobin (HbA1c) give a reliable 2–3 month index of glycemic control in diabetes mellitus, rather than a single-day snapshot?",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Glucose reacts non-enzymatically with hemoglobin N-terminal valine proportional to ambient blood glucose concentration",
        "groups": [
          [
            "non-enzymatic",
            "glycat",
            "proportional",
            "blood glucose"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Reaction is essentially irreversible for the ~120-day lifespan of circulating erythrocytes",
        "groups": [
          [
            "120",
            "lifespan",
            "rbc",
            "erythrocyte",
            "irreversible"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Blood glucose irreversibly glycates hemoglobin inside RBCs in proportion to average glucose exposure over the ~120-day erythrocyte lifespan.",
      "mechanism": "RBCs take up glucose continuously via insulin-independent GLUT1.",
      "clinical": "Conditions shortening RBC lifespan (e.g., hemolytic anemia or sickle cell disease) falsely lower HbA1c."
    }
  },
  {
    "id": "q_l4_12",
    "topicId": "L4",
    "mode": "drill",
    "type": "free_recall",
    "highYield": false,
    "isSaq": false,
    "prereqId": null,
    "source": "04 Slides (p. 44) · 04 Key Notes (p. 3)",
    "prompt": "Explain why glycosaminoglycans (GAGs) such as hyaluronic acid and chondroitin sulfate confer high shock-absorbing resilience to joint cartilage.",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "GAGs are long repeating disaccharide chains rich in negatively charged sulfate/carboxyl groups",
        "groups": [
          [
            "negative",
            "sulfate",
            "carboxyl",
            "charge",
            "disaccharide"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Negative charges repel each other and attract Na+ and massive amounts of water, forming a compressible hydrated gel",
        "groups": [
          [
            "water",
            "hydrat",
            "repel",
            "gel",
            "compress"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Polyanionic GAG chains repel one another and trap abundant water molecules, creating a hydrated gel that resists compression in articular cartilage.",
      "mechanism": "When compressive load is released, water rebounds back into the matrix.",
      "clinical": "Loss of proteoglycan hydration contributes to cartilage degeneration in osteoarthritis."
    }
  },
  {
    "id": "q_l4_13",
    "topicId": "L4",
    "mode": "drill",
    "type": "fill_blank",
    "highYield": false,
    "source": "04 Slides (pp. 7, 27) · 04 Key Notes (p. 1)",
    "prompt": "Targeted Recall: Pentoses, hexoses, and ring cyclization.",
    "blanks": [
      {
        "id": "b1",
        "before": "The 5-carbon aldopentose forming the backbone of RNA (and ATP/NADH) is",
        "after": ".",
        "answers": [
          "ribose",
          "d-ribose"
        ]
      },
      {
        "id": "b2",
        "before": "When a linear aldose cyclizes, the aldehyde reacts with an internal –OH group to form a",
        "after": "ring.",
        "answers": [
          "hemiacetal",
          "pyranose"
        ]
      },
      {
        "id": "b3",
        "before": "The spontaneous interconversion between α- and β-anomers in aqueous solution via the open-chain form is called",
        "after": ".",
        "answers": [
          "mutarotation"
        ]
      }
    ],
    "conceptUnits": [],
    "misconceptions": [],
    "model": {
      "core": "Ribose (5C) forms RNA/ATP (2-deoxyribose forms DNA); cyclization forms a hemiacetal (aldose) or hemiketal (ketose); α↔β interconversion in water is mutarotation.",
      "mechanism": "Because the open-chain aldehyde transiently exists during mutarotation, free hemiacetal sugars act as reducing sugars.",
      "clinical": "Phosphorylating glucose to glucose-6-phosphate traps it inside cells and initiates glycolysis."
    }
  },
  {
    "id": "q_l4_14",
    "topicId": "L4",
    "mode": "apply",
    "type": "free_recall",
    "highYield": false,
    "isSaq": false,
    "prereqId": null,
    "source": "04 Slides (p. 46) · 04 Key Notes (p. 2)",
    "prompt": "CLINICAL APPLICATION: Why does Oral Rehydration Solution (ORS) for cholera/infectious diarrhea contain BOTH glucose and NaCl rather than water alone?",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Intestinal SGLT1 cotransports Na+ and glucose together into enterocytes (secondary active transport)",
        "groups": [
          [
            "sglt1",
            "cotransport",
            "na+",
            "sodium",
            "glucose"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Solute uptake creates an osmotic gradient pulling water into the bloodstream, reversing dehydration",
        "groups": [
          [
            "osmotic",
            "water",
            "rehydrat",
            "absorb"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "SGLT1 remains intact during secretory diarrhea and couples Na+ + glucose uptake into enterocytes, driving osmotic water absorption to rapidly correct dehydration.",
      "mechanism": "Na+/K+-ATPase on the basolateral membrane maintains the inward Na+ gradient powering SGLT1.",
      "clinical": "One of the highest-impact lifesaving physiological applications in global medicine."
    }
  },
  {
    "id": "q_l4_15",
    "topicId": "L4",
    "mode": "drill",
    "type": "free_recall",
    "highYield": false,
    "isSaq": false,
    "prereqId": null,
    "source": "04 Slides (pp. 30, 31) · 04 Key Notes (p. 2)",
    "prompt": "Explain TWO major physiological advantages of glycogen having frequent α-1,6 branches (every ~8–12 residues) compared to unbranched amylose.",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Creates many non-reducing ends so glycogen phosphorylase/synthase can mobilize or store glucose rapidly simultaneously",
        "groups": [
          [
            "non-reducing",
            "ends",
            "rapid",
            "fast",
            "simultaneous",
            "mobiliz"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Increases water solubility and compacts glucose storage with minimal osmotic pressure",
        "groups": [
          [
            "solubl",
            "osmotic",
            "compact"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Extensive α-1,6 branching multiplies non-reducing ends for rapid simultaneous enzymatic synthesis/breakdown and enhances water solubility while storing thousands of glucoses as a single osmotically minimal particle.",
      "mechanism": "Storing 50,000 free glucose molecules would cause catastrophic osmotic cell swelling.",
      "clinical": "Glycogen storage diseases (e.g., von Gierke, McArdle) highlight the vital role of rapid glycogen turnover."
    }
  },
  {
    "id": "q_l4_16",
    "topicId": "L4",
    "mode": "drill",
    "type": "sequence",
    "highYield": false,
    "source": "04 Slides (pp. 37, 38) · 04 Key Notes (p. 2)",
    "prompt": "Order the anatomical and enzymatic steps of dietary starch digestion and absorption.",
    "steps": [
      "Salivary α-amylase begins cleaving internal α-1,4 bonds of starch in the mouth.",
      "Low gastric pH inactivates salivary α-amylase in the stomach.",
      "Pancreatic α-amylase hydrolyzes starch into maltose, maltotriose, and α-limit dextrins in the duodenum.",
      "Small-intestinal brush-border disaccharidases (maltase, isomaltase) cleave oligosaccharides into free glucose.",
      "Enterocytes absorb glucose via apical SGLT1 and export it to portal blood via basolateral GLUT2."
    ],
    "whyPlaceholder": "Why can α-amylase NOT cleave α-1,6 branch points or cellulose?",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "α-amylase is specific only for internal α-1,4 glycosidic bonds (not α-1,6 or β-1,4)",
        "groups": [
          [
            "alpha-1,4",
            "α-1,4",
            "specific",
            "not 1,6",
            "not beta"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Salivary α-amylase → stomach inactivation → pancreatic α-amylase → brush-border maltase/isomaltase → SGLT1/GLUT2 absorption.",
      "mechanism": "Isomaltase (α-1,6-glucosidase) at the brush border specifically handles the α-1,6 branch points.",
      "clinical": "Acarbose inhibits intestinal α-glucosidases to blunt postprandial glucose spikes in Type 2 Diabetes."
    }
  },
  {
    "id": "q_l4_18",
    "topicId": "L4",
    "mode": "drill",
    "type": "fill_blank",
    "highYield": false,
    "source": "04 Slides (pp. 31, 32) · 04 Key Notes (p. 2)",
    "prompt": "Targeted Recall: Sugar modifications and carbohydrate roles.",
    "blanks": [
      {
        "id": "b1",
        "before": "The major monosaccharide fuel circulating in human blood is",
        "after": ".",
        "answers": [
          "glucose",
          "d-glucose"
        ]
      },
      {
        "id": "b2",
        "before": "Phosphorylating glucose to glucose-6-phosphate adds a negative charge that",
        "after": "it inside the cell.",
        "answers": [
          "traps",
          "retains",
          "keeps"
        ]
      },
      {
        "id": "b3",
        "before": "The branched component of plant starch (analogous to glycogen but less branched) is",
        "after": ".",
        "answers": [
          "amylopectin"
        ]
      }
    ],
    "conceptUnits": [],
    "misconceptions": [],
    "model": {
      "core": "D-glucose is the primary blood sugar; phosphorylation to G6P traps it inside cells (membrane impermeable to phosphorylated sugars); starch contains linear amylose and branched amylopectin.",
      "mechanism": "Trapping glucose also keeps intracellular free [glucose] low, maintaining the inward concentration gradient.",
      "clinical": "Remember Mock Q6 trap: glycogen does NOT contain amylose + amylopectin (that is starch)."
    }
  },
  {
    "id": "q_l4_19",
    "topicId": "L4",
    "mode": "drill",
    "type": "free_recall",
    "highYield": false,
    "isSaq": false,
    "prereqId": null,
    "source": "04 Slides (p. 17) · 04 Key Notes (p. 1)",
    "prompt": "On L4 Revision Slide 28, why does flipping a 2D Fischer or Haworth drawing of D-glucose upside-down NOT turn it into L-glucose?",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Actual sugar molecules are 3D tetrahedral structures, not flat 2D planes; D and L enantiomers are non-superimposable mirror images",
        "groups": [
          [
            "3d",
            "three-dimensional",
            "not 2d",
            "mirror",
            "non-superimposable",
            "distinct"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Sugars are 3D molecules, not flat 2D projections; rotating/flipping D-glucose in 3D space can never superimpose it onto L-glucose—they are chemically distinct enantiomers.",
      "mechanism": "Converting D to L requires breaking and reforming covalent bonds at chiral carbons.",
      "clinical": "Chirality dictates enzyme active-site recognition across pharmacology and biochemistry."
    }
  },
  {
    "id": "q_l4_20",
    "topicId": "L4",
    "mode": "drill",
    "type": "compare",
    "highYield": false,
    "source": "04 Slides (pp. 44, 45) · 04 Key Notes (p. 3)",
    "prompt": "Compare Glycoproteins vs. Proteoglycans (carbohydrate proportion and primary biological roles).",
    "pairA": "Glycoproteins",
    "pairB": "Proteoglycans",
    "fields": [
      {
        "key": "f0",
        "label": "Carbohydrate % & Structure",
        "placeholderA": "Mostly protein with short branched oligosaccharides...",
        "placeholderB": "Mostly carbohydrate (long unbranched GAG chains) on a core protein..."
      },
      {
        "key": "f1",
        "label": "Main Biological Roles",
        "placeholderA": "Receptors, antibodies, ABO blood antigens, hormones...",
        "placeholderB": "Extracellular matrix hydration, cartilage cushioning..."
      }
    ],
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Glycoproteins: protein-dominant with short branched oligosaccharides (receptors, antibodies, ABO antigens)",
        "groups": [
          [
            "protein",
            "short",
            "branch",
            "receptor",
            "abo",
            "antibody"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Proteoglycans: carbohydrate-dominant (GAGs) on a core protein for ECM hydration/cushioning",
        "groups": [
          [
            "carbohydrate",
            "gag",
            "ecm",
            "cartilage",
            "hydrat"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Glycoproteins are mostly protein with short branched sugars (receptors, IgG, ABO antigens); proteoglycans are mostly long unbranched polyanionic GAGs attached to a core protein (ECM/cartilage).",
      "mechanism": "Both are synthesized and modified through the ER–Golgi secretory pathway (L7–L8).",
      "clinical": "Blood group A/B antigens are terminal sugar modifications on erythrocyte membrane glycoproteins/glycolipids."
    }
  },
  {
    "id": "q_l5_03",
    "topicId": "L5",
    "mode": "drill",
    "type": "compare",
    "highYield": false,
    "source": "05 Slides (pp. 16, 24) · 05 Key Notes (p. 1)",
    "prompt": "Compare Catabolic Pathways vs. Anabolic Pathways (energy flow, redox cofactors, and example pathways).",
    "pairA": "Catabolism (Breakdown)",
    "pairB": "Anabolism (Biosynthesis)",
    "fields": [
      {
        "key": "f0",
        "label": "ATP & Redox Cofactor Role",
        "placeholderA": "Releases energy → generates ATP, NADH, FADH2...",
        "placeholderB": "Consumes ATP & NADPH reducing power..."
      },
      {
        "key": "f1",
        "label": "Examples",
        "placeholderA": "Glycolysis, β-oxidation, Krebs cycle...",
        "placeholderB": "Fatty acid synthesis, glycogenesis, gluconeogenesis..."
      }
    ],
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Catabolism oxidizes fuels to generate ATP and NADH/FADH2 (glycolysis, β-oxidation, Krebs)",
        "groups": [
          [
            "oxidiz",
            "break",
            "generat",
            "atp",
            "nadh",
            "fadh2"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Anabolism consumes ATP and NADPH reducing power to synthesize macromolecules (FAS, glycogenesis)",
        "groups": [
          [
            "synthes",
            "build",
            "consum",
            "atp",
            "nadph"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Catabolism breaks down fuels oxidatively to produce ATP, NADH, and FADH2. Anabolism uses ATP and NADPH reducing power (Mock Exam Q8) to build complex molecules.",
      "mechanism": "Separating NADH (catabolic ETC oxidation) from NADPH (anabolic reductive biosynthesis) lets cells run both without redox interference.",
      "clinical": "The pentose phosphate pathway generates cytosolic NADPH for fatty acid synthesis and RBC antioxidant defense."
    }
  },
  {
    "id": "q_l5_05",
    "topicId": "L5",
    "mode": "drill",
    "type": "fill_blank",
    "highYield": false,
    "source": "05 Slides (p. 7) · 05 Key Notes (p. 1)",
    "prompt": "Targeted Recall: Compartmentalization, net yield, and committed step of glycolysis.",
    "blanks": [
      {
        "id": "b1",
        "before": "Glycolysis occurs in the",
        "after": "and does not require oxygen.",
        "answers": [
          "cytosol",
          "cytoplasm"
        ]
      },
      {
        "id": "b2",
        "before": "Converting 1 glucose into 2 pyruvate yields a net of",
        "after": "ATP and 2 NADH.",
        "answers": [
          "2",
          "two"
        ]
      },
      {
        "id": "b3",
        "before": "The major committed, rate-limiting enzyme of glycolysis (inhibited by high ATP and citrate) is",
        "after": "(PFK-1).",
        "answers": [
          "phosphofructokinase-1",
          "phosphofructokinase",
          "pfk-1",
          "pfk1"
        ]
      }
    ],
    "conceptUnits": [],
    "misconceptions": [],
    "model": {
      "core": "Glycolysis runs in the cytosol, yielding net 2 ATP + 2 NADH + 2 pyruvate per glucose; PFK-1 is the committed rate-limiting enzyme.",
      "mechanism": "Under anaerobic conditions, lactate dehydrogenase reduces pyruvate to lactate to regenerate NAD+ so glycolysis can continue.",
      "clinical": "Mature erythrocytes lack mitochondria and rely 100% on anaerobic glycolysis for ATP."
    }
  },
  {
    "id": "q_l5_06",
    "topicId": "L5",
    "mode": "apply",
    "type": "free_recall",
    "highYield": false,
    "isSaq": false,
    "prereqId": null,
    "source": "05 Slides (pp. 14, 17) · 05 Key Notes (pp. 1, 2)",
    "prompt": "PERTURBATION: During a 400m sprint, skeletal muscle O2 delivery lags behind ATP demand. Why MUST muscle convert pyruvate into lactate (instead of letting pyruvate pile up) to keep glycolysis running?",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Glycolysis (GAPDH step) requires a continuous supply of oxidized NAD+",
        "groups": [
          [
            "nad+",
            "gapdh",
            "oxidized"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Without O2, ETC stalls so NADH cannot be re-oxidized in mitochondria; lactate dehydrogenase oxidizes NADH → NAD+ by reducing pyruvate → lactate",
        "groups": [
          [
            "regenerate",
            "reoxidiz",
            "nadh",
            "lactate dehydrogenase",
            "ldh",
            "pyruvate"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Without O2 to run the ETC, mitochondrial NAD+ regeneration stops. Lactate dehydrogenase reduces pyruvate to lactate specifically to regenerate cytosolic NAD+ required for glycolysis to keep making ATP.",
      "mechanism": "Lactate travels via blood to the liver for gluconeogenesis back to glucose (Cori cycle).",
      "clinical": "Severe tissue hypoperfusion (shock, sepsis) causes life-threatening lactic acidosis."
    }
  },
  {
    "id": "q_l5_07",
    "topicId": "L5",
    "mode": "apply",
    "type": "free_recall",
    "highYield": false,
    "isSaq": false,
    "prereqId": null,
    "source": "05 Slides (pp. 17, 19) · 05 Key Notes (p. 1)",
    "prompt": "PERTURBATION: Cyanide binds and inhibits ETC Complex IV (cytochrome c oxidase). Trace the immediate consequences on (1) O2 consumption, (2) NADH/FADH2 oxidation, (3) proton gradient, and (4) ATP vs. lactate levels.",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Complex IV cannot reduce O2 to H2O → electron flow backs up across Complexes I–III",
        "groups": [
          [
            "o2",
            "water",
            "back up",
            "halt",
            "stop"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Proton pumping stops → H+ gradient collapses → oxidative phosphorylation (ATP synthase) halts",
        "groups": [
          [
            "proton gradient",
            "h+ gradient",
            "atp",
            "collaps"
          ]
        ]
      },
      {
        "id": "u2",
        "label": "Cells switch desperately to anaerobic glycolysis → severe lactic acidosis",
        "groups": [
          [
            "anaerobic",
            "lactate",
            "lactic acidosis"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Inhibiting Complex IV halts O2 reduction, backs up the ETC, collapses the proton gradient, stops aerobic ATP synthesis, and triggers severe lactic acidosis.",
      "mechanism": "Venous blood stays bright red because tissues cannot extract/reduce O2.",
      "clinical": "Rapidly fatal cellular hypoxia despite normal arterial PO2."
    }
  },
  {
    "id": "q_l5_09",
    "topicId": "L5",
    "mode": "drill",
    "type": "fill_blank",
    "highYield": false,
    "source": "05 Slides (pp. 7, 13) · 05 Key Notes (p. 1)",
    "prompt": "Targeted Recall: Linking cytosolic glycolysis to the mitochondrial Krebs cycle.",
    "blanks": [
      {
        "id": "b1",
        "before": "Pyruvate enters mitochondria and is irreversibly converted to Acetyl-CoA + CO2 + NADH by the",
        "after": "complex.",
        "answers": [
          "pyruvate dehydrogenase",
          "pdh"
        ]
      },
      {
        "id": "b2",
        "before": "The Vitamin B1-derived coenzyme required by pyruvate dehydrogenase (L11 link) is",
        "after": ".",
        "answers": [
          "tpp",
          "thiamine pyrophosphate"
        ]
      },
      {
        "id": "b3",
        "before": "Because PDH is irreversible, humans CANNOT convert Acetyl-CoA (from fatty acids) into net",
        "after": ".",
        "answers": [
          "glucose"
        ]
      }
    ],
    "conceptUnits": [],
    "misconceptions": [],
    "model": {
      "core": "Pyruvate dehydrogenase (requiring B1-derived TPP) irreversibly converts pyruvate → Acetyl-CoA + CO2 + NADH; thus fatty-acid-derived Acetyl-CoA cannot form net glucose.",
      "mechanism": "PDH requires 5 coenzymes: TPP (B1), lipoate, CoA (B5), FAD (B2), and NAD+ (B3).",
      "clinical": "Thiamine (B1) deficiency impairs PDH, causing ATP depletion and lactic acidosis in beri-beri/Wernicke-Korsakoff."
    }
  },
  {
    "id": "q_l5_10",
    "topicId": "L5",
    "mode": "drill",
    "type": "compare",
    "highYield": false,
    "source": "05 Slides (pp. 17, 18) · 05 Key Notes (p. 1)",
    "prompt": "Compare Mitochondrial NADH vs. FADH2 entering the Electron Transport Chain (entry complex, H+ pumped, and relative ATP yield).",
    "pairA": "NADH",
    "pairB": "FADH2",
    "fields": [
      {
        "key": "f0",
        "label": "Entry Complex & Proton Pumping",
        "placeholderA": "Enters at Complex I → pumps H+ at I, III, IV...",
        "placeholderB": "Enters at Complex II → skips Complex I → pumps H+ only at III, IV..."
      },
      {
        "key": "f1",
        "label": "Relative ATP Yield",
        "placeholderA": "Higher (~2.5 ATP per NADH)...",
        "placeholderB": "Lower (~1.5 ATP per FADH2)..."
      }
    ],
    "conceptUnits": [
      {
        "id": "u0",
        "label": "NADH enters Complex I → H+ pumped by Complexes I, III, IV → higher ATP yield (~2.5 ATP)",
        "groups": [
          [
            "complex i",
            "complex 1",
            "i, iii, iv",
            "higher",
            "2.5"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "FADH2 enters Complex II (no H+ pumping) → H+ pumped only by III & IV → lower ATP yield (~1.5 ATP)",
        "groups": [
          [
            "complex ii",
            "complex 2",
            "no proton",
            "iii, iv",
            "lower",
            "1.5"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "NADH enters Complex I (H+ pumped at I, III, IV → ~2.5 ATP). FADH2 enters Complex II, which does NOT pump protons (H+ pumped only at III, IV → ~1.5 ATP).",
      "mechanism": "Both reduce Coenzyme Q (CoQ), regenerating NAD+ and FAD for the Krebs cycle.",
      "clinical": "Revision Slides 31–32 emphasize that only Complexes I, III, and IV pump H+."
    }
  },
  {
    "id": "q_l5_11",
    "topicId": "L5",
    "mode": "drill",
    "type": "free_recall",
    "highYield": false,
    "isSaq": false,
    "prereqId": null,
    "source": "05 Slides (p. 20) · 05 Key Notes (p. 1)",
    "prompt": "Explain how the electrochemical proton gradient across the inner mitochondrial membrane drives ATP synthesis by ATP synthase (Complex V).",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Complexes I, III, IV pump H+ from matrix to intermembrane space, creating an electrochemical gradient (proton-motive force)",
        "groups": [
          [
            "matrix",
            "intermembrane",
            "gradient",
            "proton-motive",
            "electrochemical"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "H+ flows back down its gradient through ATP synthase (F0/F1), driving rotary conformational changes that synthesize ATP from ADP + Pi",
        "groups": [
          [
            "atp synthase",
            "flow back",
            "rotat",
            "adp",
            "pi"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Protons pumped into the intermembrane space flow back into the matrix through ATP synthase, powering conformational rotation that couples ADP + Pi into ATP.",
      "mechanism": "The inner mitochondrial membrane must remain impermeable to H+ except through ATP synthase.",
      "clinical": "Oligomycin blocks the F0 proton channel of ATP synthase, halting both ATP synthesis and (secondarily) ETC flow."
    }
  },
  {
    "id": "q_l5_12",
    "topicId": "L5",
    "mode": "drill",
    "type": "sequence",
    "highYield": false,
    "source": "05 Slides (pp. 16, 20) · 05 Key Notes (p. 1)",
    "prompt": "Order the four sequential stages of complete aerobic glucose oxidation from cytosol to O2 reduction.",
    "steps": [
      "Cytosolic glycolysis converts 1 glucose (C6) into 2 pyruvate (C3), yielding 2 net ATP and 2 NADH.",
      "Pyruvate enters mitochondria and is decarboxylated by PDH into 2 Acetyl-CoA (C2), 2 CO2, and 2 NADH.",
      "Krebs cycle oxidizes 2 Acetyl-CoA into 4 CO2, generating 6 NADH, 2 FADH2, and 2 ATP (GTP).",
      "Electron Transport Chain oxidizes NADH/FADH2, pumps H+ via Complexes I, III, IV, and reduces O2 to H2O.",
      "Protons flow back through ATP synthase (oxidative phosphorylation) to generate ~30–32 total ATP per glucose."
    ],
    "whyPlaceholder": "Where does substrate-level phosphorylation occur vs. oxidative phosphorylation?",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Substrate-level: glycolysis & Krebs cycle; Oxidative phosphorylation: inner mitochondrial membrane ETC + ATP synthase",
        "groups": [
          [
            "substrate-level",
            "glycolysis",
            "krebs"
          ],
          [
            "oxidative",
            "etc",
            "inner mitochondrial"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Glycolysis (cytosol) → PDH → Krebs cycle (matrix) → ETC → ATP synthase (~30–32 ATP total per glucose).",
      "mechanism": "Most ATP (~90%) comes from oxidative phosphorylation rather than substrate-level phosphorylation.",
      "clinical": "Explains why hypoxia rapidly kills high-ATP organs like brain neurons and cardiomyocytes."
    }
  },
  {
    "id": "q_l5_13",
    "topicId": "L5",
    "mode": "apply",
    "type": "free_recall",
    "highYield": false,
    "isSaq": false,
    "prereqId": null,
    "source": "05 Slides (pp. 25, 26) · 05 Key Notes (p. 2)",
    "prompt": "METABOLIC INTEGRATION: During prolonged exercise, skeletal muscle exports lactate (Cori cycle) and alanine (Glucose-Alanine cycle) to the liver. What dual problem does the Glucose-Alanine cycle solve?",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Transports toxic amino nitrogen safely from muscle to liver for urea cycle disposal",
        "groups": [
          [
            "nitrogen",
            "ammonia",
            "urea",
            "safe"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Supplies pyruvate carbon skeletons to liver for gluconeogenesis to send fresh glucose back to muscle",
        "groups": [
          [
            "pyruvate",
            "gluconeogenesis",
            "glucose",
            "carbon"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "The Glucose-Alanine cycle safely shuttles muscle amino-group nitrogen to the liver for urea synthesis while returning pyruvate carbons for hepatic gluconeogenesis back to muscle.",
      "mechanism": "Requires Vitamin B6 (PLP)-dependent alanine aminotransferase (ALT) in both muscle and liver.",
      "clinical": "Serum ALT elevation is a key clinical biomarker of hepatocyte injury."
    }
  },
  {
    "id": "q_l5_14",
    "topicId": "L5",
    "mode": "drill",
    "type": "fill_blank",
    "highYield": false,
    "source": "05 Slides (p. 17) · 05 Key Notes (p. 1)",
    "prompt": "Targeted Recall: Electron carriers in the Electron Transport Chain (Revision Slide 31).",
    "blanks": [
      {
        "id": "b1",
        "before": "Complexes I and II transfer electrons from NADH and FADH2 to the lipid-soluble mobile carrier",
        "after": ".",
        "answers": [
          "coq",
          "coenzyme q",
          "ubiquinone"
        ]
      },
      {
        "id": "b2",
        "before": "Oxidation of CoQ at Complex III reduces the heme protein",
        "after": "(Fe3+ → Fe2+).",
        "answers": [
          "cytochrome c",
          "cyt c"
        ]
      },
      {
        "id": "b3",
        "before": "The final terminal electron acceptor reduced to H2O at Complex IV is",
        "after": ".",
        "answers": [
          "o2",
          "oxygen"
        ]
      }
    ],
    "conceptUnits": [],
    "misconceptions": [],
    "model": {
      "core": "CoQ (ubiquinone) accepts electrons from Complexes I & II; Cytochrome c (Fe3+→Fe2+) carries electrons from Complex III to IV; O2 is the final electron acceptor forming H2O.",
      "mechanism": "Notice the L11 iron link: ETC Complex I uses iron-sulfur clusters and Complex III/cytochrome c use heme-iron.",
      "clinical": "Severe iron deficiency impairs not only hemoglobin O2 transport but also mitochondrial ETC enzymes."
    }
  },
  {
    "id": "q_l5_17",
    "topicId": "L5",
    "mode": "drill",
    "type": "compare",
    "highYield": false,
    "source": "05 Slides (pp. 29, 30) · 05 Key Notes (p. 2)",
    "prompt": "Compare Hormonal Dominance and Hepatic Pathways in the Well-Fed State vs. Fasting State.",
    "pairA": "Well-Fed State (High Insulin/Glucagon)",
    "pairB": "Fasting State (High Glucagon/Insulin)",
    "fields": [
      {
        "key": "f0",
        "label": "Carbohydrate & Lipid Direction",
        "placeholderA": "Glycogenesis, glycolysis, fatty acid synthesis (citrate shuttle)...",
        "placeholderB": "Glycogenolysis, gluconeogenesis, β-oxidation, ketogenesis..."
      }
    ],
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Fed (insulin): promotes glucose uptake, glycogenesis, glycolysis, and lipogenesis (FAS via citrate shuttle)",
        "groups": [
          [
            "insulin",
            "glycogenesis",
            "lipogenesis",
            "fatty acid synthesis"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Fasting (glucagon): promotes glycogenolysis, gluconeogenesis, lipolysis, β-oxidation, and ketogenesis",
        "groups": [
          [
            "glucagon",
            "glycogenolysis",
            "gluconeogenesis",
            "beta-oxidation",
            "ketone"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Fed state (high insulin) favors energy storage (glycogenesis, FAS). Fasting state (high glucagon) favors mobilization (glycogenolysis, gluconeogenesis, lipolysis, β-oxidation, ketogenesis).",
      "mechanism": "Insulin/glucagon ratio flips hepatic enzyme phosphorylation states within minutes.",
      "clinical": "Type 1 Diabetes mimics an extreme unrestrained fasting state even when blood glucose is very high."
    }
  },
  {
    "id": "q_l5_18",
    "topicId": "L5",
    "mode": "drill",
    "type": "fill_blank",
    "highYield": false,
    "source": "05 Slides (p. 20) · 05 Key Notes (p. 1)",
    "prompt": "Targeted Recall: Match each core metabolic pathway to its exact subcellular compartment.",
    "blanks": [
      {
        "id": "b1",
        "before": "Glycolysis and fatty acid synthesis (FAS) occur in the",
        "after": ".",
        "answers": [
          "cytosol",
          "cytoplasm"
        ]
      },
      {
        "id": "b2",
        "before": "The Krebs cycle and fatty acid β-oxidation occur in the mitochondrial",
        "after": ".",
        "answers": [
          "matrix"
        ]
      },
      {
        "id": "b3",
        "before": "The Electron Transport Chain complexes (I–IV) and ATP synthase are embedded in the",
        "after": "mitochondrial membrane.",
        "answers": [
          "inner"
        ]
      }
    ],
    "conceptUnits": [],
    "misconceptions": [],
    "model": {
      "core": "Cytosol: glycolysis & FAS. Mitochondrial matrix: PDH, Krebs cycle, β-oxidation, ketogenesis. Inner mitochondrial membrane: ETC & ATP synthase.",
      "mechanism": "Compartmentalization prevents futile simultaneous running of opposing pathways (e.g., FAS vs. β-oxidation).",
      "clinical": "Citrate shuttle (L6) bridges mitochondrial Acetyl-CoA to cytosolic FAS."
    }
  },
  {
    "id": "q_l5_19",
    "topicId": "L5",
    "mode": "drill",
    "type": "free_recall",
    "highYield": false,
    "isSaq": false,
    "prereqId": null,
    "source": "05 Slides (pp. 17, 19) · 05 Key Notes (p. 1)",
    "prompt": "Compare the redox entry of Complex I (NADH) vs. Complex II (FADH2) and explain the consequence for mitochondrial H+ pumping.",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Complex I oxidizes NADH and pumps H+ into the intermembrane space; Complex II oxidizes FADH2 (succinate dehydrogenase) and transfers electrons to CoQ WITHOUT pumping H+",
        "groups": [
          [
            "complex i",
            "nadh",
            "pump"
          ],
          [
            "complex ii",
            "fadh2",
            "not pump",
            "without",
            "coq"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Complex I oxidizes NADH and pumps H+, whereas Complex II oxidizes FADH2 (part of the Krebs cycle) and passes electrons to CoQ without pumping H+, yielding less ATP per FADH2.",
      "mechanism": "The redox potential drop from FADH2 to CoQ is too small to drive proton translocation.",
      "clinical": "Revision Slide 32 specifically highlights Complexes I, III, and IV as the proton pumps."
    }
  },
  {
    "id": "q_l5_20",
    "topicId": "L5",
    "mode": "apply",
    "type": "free_recall",
    "highYield": false,
    "isSaq": false,
    "prereqId": null,
    "source": "05 Slides (pp. 25, 30) · 05 Key Notes (p. 2)",
    "prompt": "PERTURBATION: After 5–7 days of fasting, liver glycogen is exhausted and blood glucose must be conserved. Why can the brain switch to using ketone bodies even though it CANNOT directly oxidize circulating free fatty acids?",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Long-chain free fatty acids cannot cross the blood-brain barrier efficiently, whereas water-soluble ketone bodies cross readily",
        "groups": [
          [
            "blood-brain barrier",
            "bbb",
            "cannot cross",
            "ketone",
            "water-soluble"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Ketone bodies spare muscle protein by reducing the brain’s glucose demand for gluconeogenesis",
        "groups": [
          [
            "spare",
            "protein",
            "muscle",
            "gluconeogenesis"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Free fatty acids cannot cross the blood-brain barrier well, whereas liver-derived water-soluble ketone bodies cross readily to fuel brain Krebs cycle, sparing skeletal muscle protein from excessive proteolysis.",
      "mechanism": "The liver synthesizes ketone bodies but lacks the enzyme (thiophorase) to consume them itself.",
      "clinical": "Links L5 bioenergetics directly to L6 ketogenesis."
    }
  },
  {
    "id": "q_l6_07",
    "topicId": "L6",
    "mode": "drill",
    "type": "free_recall",
    "highYield": false,
    "isSaq": false,
    "prereqId": null,
    "source": "06 Slides (pp. 10, 36) · 06 Key Notes (pp. 1, 2)",
    "prompt": "Explain how cis double bonds in unsaturated fatty acids affect hydrocarbon packing and membrane fluidity compared to saturated fatty acids.",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Cis double bonds introduce rigid kinks that prevent tight van der Waals packing",
        "groups": [
          [
            "cis",
            "kink",
            "bend",
            "pack"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Lower melting point and INCREASE membrane fluidity",
        "groups": [
          [
            "fluidity",
            "increas",
            "lower melting"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Cis double bonds create kinks that disrupt tight hydrocarbon packing, lowering melting temperature and increasing plasma membrane fluidity.",
      "mechanism": "Trans fats remain straight like saturated chains, packing tightly and raising LDL while lowering HDL.",
      "clinical": "Links L6 lipid chemistry directly to L7 fluid mosaic membrane dynamics."
    }
  },
  {
    "id": "q_l6_08",
    "topicId": "L6",
    "mode": "drill",
    "type": "fill_blank",
    "highYield": false,
    "source": "06 Slides (pp. 5, 11) · 06 Key Notes (p. 1)",
    "prompt": "Targeted Recall: Rate-limiting step and cofactors of cytosolic Fatty Acid Synthesis (FAS).",
    "blanks": [
      {
        "id": "b1",
        "before": "The rate-limiting enzyme of cytosolic fatty acid synthesis (converting Acetyl-CoA to Malonyl-CoA, requiring Biotin/B7) is",
        "after": ".",
        "answers": [
          "acetyl-coa carboxylase",
          "acc"
        ]
      },
      {
        "id": "b2",
        "before": "Fatty acid synthesis occurs in the cytosol and consumes reducing power in the form of",
        "after": ".",
        "answers": [
          "nadph"
        ]
      },
      {
        "id": "b3",
        "before": "The major end-product of human fatty acid synthase is the 16-carbon saturated fatty acid",
        "after": ".",
        "answers": [
          "palmitate",
          "palmitic acid"
        ]
      }
    ],
    "conceptUnits": [],
    "misconceptions": [],
    "model": {
      "core": "Acetyl-CoA carboxylase (biotin-dependent) converts Acetyl-CoA → Malonyl-CoA (rate-limiting); FAS runs in cytosol using NADPH to produce C16 palmitate.",
      "mechanism": "Malonyl-CoA simultaneously inhibits CPT-1 on mitochondria, preventing newly made fatty acids from being immediately oxidized (reciprocal regulation).",
      "clinical": "Citrate from the citrate shuttle (Revision Slide 34) both supplies cytosolic Acetyl-CoA and allosterically activates ACC."
    }
  },
  {
    "id": "q_l6_09",
    "topicId": "L6",
    "mode": "apply",
    "type": "free_recall",
    "highYield": false,
    "isSaq": false,
    "prereqId": null,
    "source": "06 Slides (pp. 25, 26) · 06 Key Notes (p. 2)",
    "prompt": "PERTURBATION: A newborn has a genetic deficiency in Carnitine Palmitoyltransferase I (CPT-1), blocking long-chain fatty acyl-CoA entry into mitochondria. Predict the metabolic state during prolonged fasting (blood glucose, ketone bodies, and lipid accumulation).",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Long-chain fatty acids cannot enter mitochondria for β-oxidation → impaired ATP & Acetyl-CoA generation",
        "groups": [
          [
            "beta-oxidation",
            "mitochondria",
            "cannot enter",
            "acetyl-coa"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Leads to hypoketotic hypoglycemia (low glucose AND low ketones) plus lipid droplet accumulation",
        "groups": [
          [
            "hypoketotic",
            "hypoglycemia",
            "low ketone",
            "low glucose",
            "accumulat"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Without CPT-1, long-chain fatty acids cannot enter mitochondria for β-oxidation, depriving liver of ATP/Acetyl-CoA for gluconeogenesis and ketogenesis → hypoketotic hypoglycemia.",
      "mechanism": "Medium-chain fatty acids can enter mitochondria independently of carnitine and are used therapeutically.",
      "clinical": "Contrast this with DKA (hyperglycemia + high ketones)."
    }
  },
  {
    "id": "q_l6_10",
    "topicId": "L6",
    "mode": "drill",
    "type": "compare",
    "highYield": false,
    "source": "06 Slides (pp. 11, 26) · 06 Key Notes (pp. 1, 2)",
    "prompt": "Compare Fatty Acid Synthesis (FAS) vs. Fatty Acid β-Oxidation across location, redox cofactors, carrier, and hormonal regulation.",
    "pairA": "Fatty Acid Synthesis (FAS)",
    "pairB": "β-Oxidation",
    "fields": [
      {
        "key": "f0",
        "label": "Location & Redox Cofactor",
        "placeholderA": "Cytosol; consumes NADPH...",
        "placeholderB": "Mitochondrial matrix; generates FADH2 & NADH..."
      },
      {
        "key": "f1",
        "label": "C2 Unit & Hormonal State",
        "placeholderA": "Malonyl-CoA donor; stimulated by Insulin (fed)...",
        "placeholderB": "Releases Acetyl-CoA; stimulated by Glucagon/Adrenaline (fasting)..."
      }
    ],
    "conceptUnits": [
      {
        "id": "u0",
        "label": "FAS: cytosol, uses NADPH, builds C16 palmitate via Malonyl-CoA, favored by insulin (fed)",
        "groups": [
          [
            "cytosol",
            "nadph",
            "malonyl",
            "insulin"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "β-oxidation: mitochondrial matrix, generates FADH2 + NADH + Acetyl-CoA, favored by glucagon/fasting",
        "groups": [
          [
            "mitochondri",
            "fadh2",
            "nadh",
            "acetyl-coa",
            "glucagon",
            "fasting"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "FAS runs in cytosol (uses NADPH, Malonyl-CoA, fed/insulin); β-oxidation runs in mitochondrial matrix (generates FADH2, NADH, Acetyl-CoA, fasting/glucagon).",
      "mechanism": "Malonyl-CoA inhibits CPT-1 so both pathways never run simultaneously in a futile cycle.",
      "clinical": "Direct integration of L5 bioenergetics and L6 lipid metabolism."
    }
  },
  {
    "id": "q_l6_11",
    "topicId": "L6",
    "mode": "drill",
    "type": "free_recall",
    "highYield": false,
    "isSaq": false,
    "prereqId": null,
    "source": "06 Slides (p. 14) · 06 Key Notes (p. 1)",
    "prompt": "State the role of cholesterol in plasma membranes (temperature buffering) AND list three major classes of biomolecules synthesized from cholesterol.",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Modulates membrane fluidity (prevents freezing at low temp, prevents excess fluidity at high temp)",
        "groups": [
          [
            "fluidity",
            "membrane",
            "buffer",
            "rigid"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Precursor for steroid hormones, bile salts/acids, and Vitamin D3",
        "groups": [
          [
            "steroid",
            "bile",
            "vitamin d"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Cholesterol buffers membrane fluidity across temperatures and is the essential precursor for steroid hormones (cortisol, testosterone, estrogen), bile acids/salts, and Vitamin D3.",
      "mechanism": "Cholesterol cannot be oxidized to CO2 for energy; excess is excreted via liver bile.",
      "clinical": "Links L6 lipids to L7 membranes, L10 steroid nuclear receptors, and L11 Vitamin D3."
    }
  },
  {
    "id": "q_l6_12",
    "topicId": "L6",
    "mode": "drill",
    "type": "fill_blank",
    "highYield": false,
    "source": "06 Slides (p. 11) · 06 Key Notes (p. 1)",
    "prompt": "Targeted Recall: Digestion and lymphatic packaging of dietary triacylglycerols.",
    "blanks": [
      {
        "id": "b1",
        "before": "Liver-derived amphipathic molecules that emulsify large dietary fat droplets in the small intestine are",
        "after": ".",
        "answers": [
          "bile salts",
          "bile acids",
          "bile"
        ]
      },
      {
        "id": "b2",
        "before": "The pancreatic enzyme that hydrolyzes triacylglycerols into 2-monoacylglycerol and free fatty acids is pancreatic",
        "after": ".",
        "answers": [
          "lipase"
        ]
      },
      {
        "id": "b3",
        "before": "Enterocytes re-esterify lipids and package them into",
        "after": ", which enter intestinal lymphatics (lacteals) before reaching blood.",
        "answers": [
          "chylomicrons",
          "chylomicron"
        ]
      }
    ],
    "conceptUnits": [],
    "misconceptions": [],
    "model": {
      "core": "Bile salts emulsify fats → pancreatic lipase hydrolyzes TAGs → mixed micelles deliver lipids to enterocytes → packaged into chylomicrons entering lymphatics.",
      "mechanism": "Fat-soluble vitamins (A, D, E, K) depend on this exact micelle/chylomicron pathway (L11).",
      "clinical": "Bile duct obstruction or pancreatic insufficiency causes steatorrhea (fatty stools) and fat-soluble vitamin deficiencies."
    }
  },
  {
    "id": "q_l6_14",
    "topicId": "L6",
    "mode": "drill",
    "type": "compare",
    "highYield": false,
    "source": "06 Slides (pp. 11, 14) · 06 Key Notes (p. 1)",
    "prompt": "Compare Chylomicrons vs. VLDL (origin & cargo) AND LDL vs. HDL (direction of cholesterol transport).",
    "pairA": "Chylomicrons & LDL",
    "pairB": "VLDL & HDL",
    "fields": [
      {
        "key": "f0",
        "label": "Triglyceride Transport (Dietary vs. Hepatic)",
        "placeholderA": "Chylomicron: dietary TAGs from intestine...",
        "placeholderB": "VLDL: endogenous TAGs from liver..."
      },
      {
        "key": "f1",
        "label": "Cholesterol Transport Direction",
        "placeholderA": "LDL: delivers cholesterol from liver to peripheral tissues...",
        "placeholderB": "HDL: reverse cholesterol transport from tissues back to liver..."
      }
    ],
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Chylomicrons carry dietary TAGs from intestine; VLDL carries endogenous TAGs from liver",
        "groups": [
          [
            "chylomicron",
            "dietary",
            "intestin"
          ],
          [
            "vldl",
            "liver",
            "endogenous"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "LDL delivers cholesterol to peripheral tissues; HDL performs reverse cholesterol transport back to liver",
        "groups": [
          [
            "ldl",
            "peripheral",
            "deliver"
          ],
          [
            "hdl",
            "reverse",
            "liver",
            "clear"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Chylomicrons carry dietary TAGs (intestine→tissues); VLDL carries endogenous TAGs (liver→tissues); LDL delivers cholesterol to tissues; HDL returns excess cholesterol from tissues to liver.",
      "mechanism": "Lipoprotein lipase (LPL) on capillary endothelium hydrolyzes TAGs in chylomicrons and VLDL.",
      "clinical": "High LDL/HDL ratio strongly predicts coronary artery disease."
    }
  },
  {
    "id": "q_l6_15",
    "topicId": "L6",
    "mode": "drill",
    "type": "free_recall",
    "highYield": false,
    "isSaq": false,
    "prereqId": null,
    "source": "06 Slides (pp. 26, 28) · 06 Key Notes (p. 2)",
    "prompt": "For one C16 palmitic acid undergoing complete β-oxidation (Revision Slide 36), calculate: (1) number of β-oxidation cycles, (2) Acetyl-CoA molecules, (3) FADH2 molecules, and (4) NADH molecules produced before the Krebs cycle.",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "7 cycles of β-oxidation",
        "groups": [
          [
            "7",
            "seven"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "8 Acetyl-CoA molecules",
        "groups": [
          [
            "8",
            "eight"
          ]
        ]
      },
      {
        "id": "u2",
        "label": "7 FADH2 and 7 NADH molecules",
        "groups": [
          [
            "7 fadh2",
            "7 nadh",
            "fadh2",
            "nadh"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "C16 palmitoyl-CoA undergoes 7 cycles of β-oxidation, yielding 8 Acetyl-CoA, 7 FADH2, and 7 NADH (each cycle yields 1 FADH2 + 1 NADH; final C4 splits into 2 Acetyl-CoA).",
      "mechanism": "Complete oxidation of palmitate (including Krebs + ETC, minus 2 ATP-equivalents for initial activation) yields ~106 ATP—far denser than glucose.",
      "clinical": " 'How many Acetyl-CoA from C16 palmitic acid?' directly on Revision Slide 36."
    }
  },
  {
    "id": "q_l6_16",
    "topicId": "L6",
    "mode": "apply",
    "type": "free_recall",
    "highYield": false,
    "isSaq": false,
    "prereqId": null,
    "source": "06 Slides (p. 30) · 06 Key Notes (p. 2)",
    "prompt": "PERTURBATION: During prolonged starvation, hepatic β-oxidation floods mitochondria with Acetyl-CoA, yet the Krebs cycle slows down instead of burning it all. Explain the EXACT biochemical bottleneck (Revision Slide 37).",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Hepatic gluconeogenesis is maximally active during fasting and drains mitochondrial oxaloacetate (OAA) to make glucose",
        "groups": [
          [
            "gluconeogenesis",
            "oxaloacetate",
            "oaa",
            "deplet",
            "drain",
            "divert"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Without sufficient OAA to condense with Acetyl-CoA into citrate, excess Acetyl-CoA is converted into ketone bodies",
        "groups": [
          [
            "acetyl-coa",
            "ketone",
            "citrate"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Active hepatic gluconeogenesis consumes oxaloacetate (OAA), limiting Acetyl-CoA entry into the Krebs cycle; excess Acetyl-CoA from β-oxidation is therefore shunted into ketone bodies.",
      "mechanism": "The 3 ketone bodies are acetoacetate, β-hydroxybutyrate, and acetone (exhaled, fruity breath).",
      "clinical": "Physiological in starvation, pathological in insulin-deficient T1DM (DKA)."
    }
  },
  {
    "id": "q_l6_17",
    "topicId": "L6",
    "mode": "drill",
    "type": "fill_blank",
    "highYield": false,
    "source": "06 Slides (pp. 1, 18) · 06 Key Notes (p. 1)",
    "prompt": "Targeted Recall: Membrane lipids and lipid signaling derivatives.",
    "blanks": [
      {
        "id": "b1",
        "before": "Glycerophospholipids consist of a glycerol backbone esterified to two fatty acid tails and a polar",
        "after": "head group.",
        "answers": [
          "phosphate",
          "phospho"
        ]
      },
      {
        "id": "b2",
        "before": "The 20-carbon polyunsaturated fatty acid cleaved from membrane phospholipids by phospholipase A2 to synthesize prostaglandins and thromboxanes is",
        "after": "acid.",
        "answers": [
          "arachidonic"
        ]
      },
      {
        "id": "b3",
        "before": "Platelets convert arachidonic acid via COX-1 into",
        "after": ", which promotes vasoconstriction and platelet aggregation (L12 link).",
        "answers": [
          "thromboxane a2",
          "txa2"
        ]
      }
    ],
    "conceptUnits": [],
    "misconceptions": [],
    "model": {
      "core": "Phospholipids have 2 hydrophobic tails + polar phosphate head (amphipathic); arachidonic acid (C20) is the precursor for prostaglandins, thromboxanes (TXA2), and leukotrienes.",
      "mechanism": "Aspirin and NSAIDs inhibit cyclooxygenase (COX), reducing prostaglandin-mediated pain/inflammation and TXA2-mediated clotting.",
      "clinical": "Corticosteroids inhibit phospholipase A2, blocking both COX and lipoxygenase eicosanoid pathways."
    }
  },
  {
    "id": "q_l6_18",
    "topicId": "L6",
    "mode": "drill",
    "type": "sequence",
    "highYield": false,
    "source": "06 Slides (pp. 21, 22) · 06 Key Notes (p. 1)",
    "prompt": "Order the steps linking hepatic cholesterol synthesis, statin inhibition, and plasma LDL lowering.",
    "steps": [
      "Hepatocytes condense Acetyl-CoA units to form HMG-CoA.",
      "HMG-CoA reductase (rate-limiting enzyme) normally converts HMG-CoA to mevalonate for cholesterol synthesis.",
      "Statin competitively inhibits HMG-CoA reductase, suppressing intracellular hepatic cholesterol synthesis.",
      "Low intracellular cholesterol triggers upregulation of LDL receptors on the hepatocyte surface.",
      "Increased hepatic LDL receptors clear more circulating LDL from blood via clathrin-mediated endocytosis, lowering plasma LDL."
    ],
    "whyPlaceholder": "Which type of enzyme inhibition do statins exert on HMG-CoA reductase?",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Reversible competitive inhibition",
        "groups": [
          [
            "competitive"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Acetyl-CoA → HMG-CoA → [HMG-CoA reductase, competitively inhibited by statin] → ↓hepatic cholesterol → ↑LDL receptors → ↓plasma LDL.",
      "mechanism": "Combines L3 competitive inhibition, L6 cholesterol metabolism, and L8 clathrin-mediated endocytosis.",
      "clinical": "Directly tested in MEDF1010 2025-26 Final Exam SAQ1."
    }
  },
  {
    "id": "q_l6_19",
    "topicId": "L6",
    "mode": "apply",
    "type": "free_recall",
    "highYield": false,
    "isSaq": false,
    "prereqId": null,
    "source": "06 Slides (pp. 5, 11) · 06 Key Notes (p. 1)",
    "prompt": "PERTURBATION: Explain biochemically how eating excess carbohydrates (glucose) with zero dietary fat still leads to triacylglycerol accumulation in adipose tissue.",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Excess glucose undergoes glycolysis → pyruvate → mitochondrial Acetyl-CoA → exported to cytosol via the Citrate Shuttle",
        "groups": [
          [
            "glycolysis",
            "acetyl-coa",
            "citrate shuttle",
            "citrate"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Cytosolic citrate lyase regenerates Acetyl-CoA → Fatty Acid Synthesis (FAS) → esterified into TAGs → exported from liver in VLDL to adipose tissue",
        "groups": [
          [
            "citrate lyase",
            "fatty acid synthesis",
            "vldl",
            "adipose",
            "triacylglycerol",
            "tag"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Excess glucose forms mitochondrial Acetyl-CoA, which exits via the citrate shuttle for cytosolic fatty acid synthesis; the liver packages new TAGs into VLDL for delivery to adipose tissue.",
      "mechanism": "High insulin activates glycolysis, PDH, citrate lyase, and ACC simultaneously.",
      "clinical": "Explains why high-sugar diets elevate serum triglycerides (VLDL) and drive fatty liver (MASLD)."
    }
  },
  {
    "id": "q_l6_20",
    "topicId": "L6",
    "mode": "drill",
    "type": "free_recall",
    "highYield": false,
    "isSaq": false,
    "prereqId": null,
    "source": "06 Slides (p. 19) · 06 Key Notes (p. 1)",
    "prompt": "Describe the spatial architecture of a plasma lipoprotein particle: which lipids sit in the hydrophobic core vs. the amphipathic surface monolayer?",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Hydrophobic core: nonpolar triacylglycerols (TAGs) and cholesteryl esters",
        "groups": [
          [
            "core",
            "triacylglycerol",
            "triglyceride",
            "cholesteryl ester",
            "nonpolar"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Surface monolayer: amphipathic phospholipids, free (unesterified) cholesterol, and apolipoproteins",
        "groups": [
          [
            "surface",
            "monolayer",
            "phospholipid",
            "apolipoprotein",
            "free cholesterol"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Lipoproteins shield nonpolar TAGs and cholesteryl esters in an inner hydrophobic core wrapped by an amphipathic monolayer of phospholipids, free cholesterol, and apolipoproteins.",
      "mechanism": "Apolipoproteins stabilize the shell and serve as receptor ligands (e.g., ApoB-100 binds LDL receptor).",
      "clinical": "Mutations in ApoB-100 or the LDL receptor both produce Familial Hypercholesterolemia."
    }
  },
  {
    "id": "q_l7_03",
    "topicId": "L7",
    "mode": "drill",
    "type": "compare",
    "highYield": true,
    "source": "07 Slides (pp. 8, 15) · 07 Key Notes (p. 1)",
    "prompt": "Compare Integral (Transmembrane) Proteins vs. Peripheral Membrane Proteins (bilayer attachment and extraction method).",
    "pairA": "Integral Membrane Proteins",
    "pairB": "Peripheral Membrane Proteins",
    "fields": [
      {
        "key": "f0",
        "label": "Membrane Interaction & Extraction",
        "placeholderA": "Span/embed in hydrophobic core; require detergents to extract...",
        "placeholderB": "Bound to polar surface/integral proteins via non-covalent bonds; extracted by salt/pH..."
      }
    ],
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Integral proteins span or penetrate the hydrophobic bilayer core via nonpolar α-helices and require detergents to extract",
        "groups": [
          [
            "span",
            "transmembrane",
            "hydrophobic",
            "detergent"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Peripheral proteins associate non-covalently with membrane surfaces/integral proteins and are released by high salt or pH change",
        "groups": [
          [
            "surface",
            "non-covalent",
            "salt",
            "ph"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Integral proteins embed into the hydrophobic lipid core (requiring detergents to solubilize); peripheral proteins bind polar head groups or integral proteins non-covalently (released by salt/pH shifts).",
      "mechanism": "Transmembrane segments are typically ~20–25 hydrophobic amino acids forming an α-helix.",
      "clinical": "GPCRs (7-TM) and RTKs (1-TM) in L10 are classic integral membrane proteins."
    }
  },
  {
    "id": "q_l7_04",
    "topicId": "L7",
    "mode": "drill",
    "type": "free_recall",
    "highYield": true,
    "isSaq": false,
    "prereqId": null,
    "source": "07 Slides (p. 21) · 07 Key Notes (p. 2)",
    "prompt": "Rank the following from HIGHEST to LOWEST passive permeability across a pure phospholipid bilayer and explain why: O2/CO2, Urea/Water, Glucose, and Na+/K+ ions.",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Highest: small nonpolar gases (O2, CO2) > small uncharged polar (H2O, urea) > large uncharged polar (glucose) > ions (Na+, K+, Cl- virtually impermeable)",
        "groups": [
          [
            "o2",
            "co2",
            "gas"
          ],
          [
            "glucose",
            "ion",
            "na+",
            "impermeable"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Hydrophobic fatty-acid interior blocks charged/hydrated ions and large polar molecules, requiring specific channels/transporters",
        "groups": [
          [
            "hydrophobic",
            "core",
            "hydration",
            "transporter",
            "channel"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Permeability order: O2/CO2 (rapid) > small polar molecules (H2O, ethanol, urea) > large polar molecules (glucose) > charged ions (Na+, K+, Ca2+, essentially impermeable without channels/pumps).",
      "mechanism": "Stripping the hydration shell off a charged ion to enter the nonpolar lipid core is energetically prohibitive.",
      "clinical": "Ion impermeability enables neurons and cardiomyocytes to maintain resting membrane potentials."
    }
  },
  {
    "id": "q_l7_05",
    "topicId": "L7",
    "mode": "drill",
    "type": "compare",
    "highYield": true,
    "source": "07 Slides (pp. 43, 55) · 07 Key Notes (p. 3)",
    "prompt": "Compare Rough Endoplasmic Reticulum (RER) vs. Smooth Endoplasmic Reticulum (SER) in morphology and biosynthetic functions.",
    "pairA": "Rough ER (RER)",
    "pairB": "Smooth ER (SER)",
    "fields": [
      {
        "key": "f0",
        "label": "Structure & Primary Synthesis",
        "placeholderA": "Ribosome-studded; continuous with outer nuclear membrane; secreted/membrane/lysosomal proteins...",
        "placeholderB": "No ribosomes; fatty acids, steroids, lipids, Ca2+ storage, detoxification..."
      }
    ],
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Rough ER: edged with ribosomes, continuous with outer nuclear membrane, synthesizes secreted/membrane/lysosomal proteins (NOT all cellular proteins)",
        "groups": [
          [
            "ribosome",
            "nuclear",
            "protein"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Smooth ER: lacks ribosomes, synthesizes fatty acids, steroids, and lipids (plus Ca2+ storage & drug detoxification)",
        "groups": [
          [
            "no ribosome",
            "lipid",
            "steroid",
            "fatty acid",
            "calcium",
            "detox"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Rough ER (ribosome-studded, continuous with outer nuclear membrane) synthesizes secreted, membrane, and lysosomal proteins. Smooth ER (no ribosomes) synthesizes fatty acids, steroids, and lipids (plus Ca2+ storage and cytochrome P450 detoxification).",
      "mechanism": "Cytosolic, nuclear, and mitochondrial proteins are translated on FREE cytosolic ribosomes, not Rough ER.",
      "clinical": "Steroid-producing adrenal/gonadal cells and detoxifying hepatocytes have abundant Smooth ER; plasma cells (IgG) have abundant Rough ER."
    }
  },
  {
    "id": "q_l7_06",
    "topicId": "L7",
    "mode": "apply",
    "type": "free_recall",
    "highYield": true,
    "isSaq": false,
    "prereqId": null,
    "source": "07 Slides (pp. 8, 25) · 07 Key Notes (p. 2)",
    "prompt": "PERTURBATION: A cell membrane’s phospholipids are artificially enriched with long-chain SATURATED fatty acids and depleted of cholesterol at low temperature (10°C). Predict what happens to membrane fluidity and lateral protein diffusion.",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Long saturated chains pack tightly via strong van der Waals forces; without cholesterol spacing them apart, the membrane gels/freezes (loses fluidity)",
        "groups": [
          [
            "saturated",
            "pack",
            "tight",
            "gel",
            "freeze",
            "rigid",
            "decreas"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Lateral mobility of membrane receptors and transporters drops sharply, impairing cell signaling and transport",
        "groups": [
          [
            "mobility",
            "lateral",
            "receptor",
            "transporter",
            "impair"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Without cis-unsaturated kinks or cholesterol’s spacer effect, saturated tails crystallize at low temperature, reducing fluidity and stalling membrane protein diffusion.",
      "mechanism": "Cholesterol acts as a bidirectional fluidity buffer: prevents freezing at low T and restrains excess fluidity at high T.",
      "clinical": "Fluidity is required for RTK dimerization (L10) and vesicular budding/fusion (L8)."
    }
  },
  {
    "id": "q_l7_07",
    "topicId": "L7",
    "mode": "drill",
    "type": "fill_blank",
    "highYield": true,
    "source": "07 Slides (pp. 39, 45) · 07 Key Notes (p. 3)",
    "prompt": "Targeted Recall: Nuclear architecture and ribosome biogenesis.",
    "blanks": [
      {
        "id": "b1",
        "before": "The nucleus is enclosed by a double membrane perforated by",
        "after": "that regulate macromolecular traffic between nucleus and cytoplasm.",
        "answers": [
          "nuclear pores",
          "pores",
          "npc"
        ]
      },
      {
        "id": "b2",
        "before": "The dense sub-nuclear structure responsible for ribosomal RNA (rRNA) transcription and ribosome subunit assembly is the",
        "after": ".",
        "answers": [
          "nucleolus"
        ]
      },
      {
        "id": "b3",
        "before": "The outer nuclear membrane is physically continuous with the",
        "after": ".",
        "answers": [
          "rough er",
          "endoplasmic reticulum",
          "er"
        ]
      }
    ],
    "conceptUnits": [],
    "misconceptions": [],
    "model": {
      "core": "The double-walled nuclear envelope contains nuclear pores; the nucleolus synthesizes rRNA and assembles ribosomal subunits; the outer nuclear membrane is continuous with Rough ER.",
      "mechanism": "Nuclear pores permit small molecules passively while importing/exporting large proteins and RNA actively.",
      "clinical": "Prominent enlarged nucleoli on histology are a classic sign of high protein synthesis (e.g., neurons or rapidly dividing cancer cells)."
    }
  },
  {
    "id": "q_l7_08",
    "topicId": "L7",
    "mode": "drill",
    "type": "free_recall",
    "highYield": true,
    "isSaq": false,
    "prereqId": null,
    "source": "07 Slides (pp. 47, 55) · 07 Key Notes (p. 3)",
    "prompt": "Describe the structural polarity (cis vs. trans faces) and three core functions of the Golgi apparatus.",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Cis face receives transport vesicles from ER; trans face sorts and dispatches vesicles to final destinations (lysosomes, membrane, secretion)",
        "groups": [
          [
            "cis",
            "trans",
            "er",
            "vesicle",
            "sort"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Modifies (glycosylation, sulfation, M6P phosphorylation) and packages proteins and lipids",
        "groups": [
          [
            "modif",
            "packag",
            "glycosyl",
            "m6p",
            "mannose"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "The Golgi consists of hollow membranous sacs with a cis (ER-receiving) face and trans (sorting/shipping) face; it modifies (glycosylation, M6P tagging) and packages proteins and lipids.",
      "mechanism": "Proteins progress from cis → medial → trans Golgi cisternae acquiring sequential post-translational modifications.",
      "clinical": "Failure of Golgi GlcNAc phosphotransferase prevents M6P tagging of lysosomal enzymes (I-cell disease)."
    }
  },
  {
    "id": "q_l7_09",
    "topicId": "L7",
    "mode": "drill",
    "type": "compare",
    "highYield": true,
    "source": "07 Slides (pp. 48, 51) · 07 Key Notes (p. 3)",
    "prompt": "Compare Lysosomes vs. Peroxisomes (enzyme types, internal pH, and major substrates).",
    "pairA": "Lysosomes",
    "pairB": "Peroxisomes",
    "fields": [
      {
        "key": "f0",
        "label": "Enzymes & Optimal Environment",
        "placeholderA": "Acid hydrolases (pH ~4.5–5.0 via H+-ATPase); digest bacteria/old organelles...",
        "placeholderB": "Oxidative enzymes (catalase, oxidases); very-long-chain fatty acid β-oxidation & H2O2 detoxification..."
      }
    ],
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Lysosomes: acidic lumen (pH ~5), acid hydrolases digest bacteria, macromolecules, and worn-out organelles (autophagy)",
        "groups": [
          [
            "acid",
            "hydrolase",
            "digest",
            "bacteria",
            "organelle",
            "autophagy"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Peroxisomes: oxidative enzymes metabolize very-long-chain fatty acids and use catalase to break down toxic H2O2",
        "groups": [
          [
            "peroxisome",
            "fatty acid",
            "catalase",
            "h2o2",
            "peroxide",
            "oxid"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Lysosomes use acid hydrolases (pH ~5) to digest bacteria and old organelles; peroxisomes oxidize very-long-chain fatty acids and detoxify H2O2 via catalase.",
      "mechanism": "Lysosomal membrane H+-ATPase maintains acidic pH so leaked hydrolases remain inactive in neutral cytosol (pH ~7.2).",
      "clinical": "Peroxisomal biogenesis defects (Zellweger syndrome) cause severe neurological and hepatic failure."
    }
  },
  {
    "id": "q_l7_10",
    "topicId": "L7",
    "mode": "apply",
    "type": "free_recall",
    "highYield": true,
    "isSaq": false,
    "prereqId": null,
    "source": "07 Slides (p. 48) · 07 Key Notes (p. 3)",
    "prompt": "PERTURBATION: A drug blocks the lysosomal membrane V-type H+-ATPase proton pump, raising lysosomal luminal pH from 4.8 to 7.2. Predict the effect on (1) intracellular pathogen digestion (phagolysosomes) and (2) recycling of old organelles.",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Acid hydrolases require acidic pH (~4.5–5.0) for catalytic activity and become inactive at pH 7.2",
        "groups": [
          [
            "acid hydrolase",
            "acidic",
            "inactive",
            "ph"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Digestion of phagocytosed bacteria and autophagic recycling of worn-out organelles stall, causing undigested debris accumulation",
        "groups": [
          [
            "bacteria",
            "phagolysosome",
            "organelle",
            "accumulat",
            "stall",
            "fail"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Neutralizing lysosomal pH inactivates acid hydrolases, halting bacterial killing in phagolysosomes (L12) and autophagic organelle recycling.",
      "mechanism": "Chloroquine/hydroxychloroquine act as weak bases that accumulate in lysosomes and raise lysosomal pH.",
      "clinical": "Lysosomal storage diseases (e.g., Tay-Sachs, Gaucher) similarly cause toxic substrate accumulation in lysosomes."
    }
  },
  {
    "id": "q_l7_11",
    "topicId": "L7",
    "mode": "drill",
    "type": "free_recall",
    "highYield": true,
    "isSaq": false,
    "prereqId": null,
    "source": "07 Slides (pp. 53, 54) · 07 Key Notes (p. 3)",
    "prompt": "Explain how the structural features of the OUTER vs. INNER mitochondrial membranes specialize the mitochondrion for ATP production.",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Outer membrane is smooth and relatively permeable (porins); inner membrane is folded into cristae to maximize surface area and is impermeable to H+",
        "groups": [
          [
            "outer",
            "inner",
            "cristae",
            "surface area",
            "impermeable"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Inner membrane houses ETC Complexes I–IV & ATP synthase, maintaining the proton gradient across the intermembrane space",
        "groups": [
          [
            "etc",
            "atp synthase",
            "gradient",
            "intermembrane"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "The smooth outer membrane contains porins, while the inner membrane folds into cristae (huge surface area), houses ETC + ATP synthase, and blocks passive H+ leakage so the proton gradient drives ATP synthesis.",
      "mechanism": "Mitochondria also contain their own circular mitochondrial DNA (mtDNA) and 70S ribosomes (endosymbiotic origin).",
      "clinical": "Cells with massive ATP demands (cardiomyocytes, renal tubular cells) are densely packed with cristae-rich mitochondria."
    }
  },
  {
    "id": "q_l7_12",
    "topicId": "L7",
    "mode": "drill",
    "type": "fill_blank",
    "highYield": true,
    "source": "07 Slides (p. 25) · 07 Key Notes (p. 1)",
    "prompt": "Targeted Recall: Membrane lipid dynamics and asymmetry.",
    "blanks": [
      {
        "id": "b1",
        "before": "In the fluid mosaic model, phospholipids diffuse rapidly laterally within one leaflet, whereas transverse movement between leaflets ('flip-flop') is very",
        "after": "without flippase enzymes.",
        "answers": [
          "slow",
          "rare"
        ]
      },
      {
        "id": "b2",
        "before": "Carbohydrate chains of glycoproteins and glycolipids (forming the glycocalyx) are located exclusively on the",
        "after": "leaflet of the plasma membrane.",
        "answers": [
          "outer",
          "extracellular",
          "external"
        ]
      },
      {
        "id": "b3",
        "before": "The membrane phospholipid that is normally restricted to the inner cytosolic leaflet and flips outside as an apoptotic 'eat-me' signal is",
        "after": ".",
        "answers": [
          "phosphatidylserine",
          "ps"
        ]
      }
    ],
    "conceptUnits": [],
    "misconceptions": [],
    "model": {
      "core": "Lateral lipid diffusion is rapid; transverse flip-flop is slow without flippases; glycocalyx sugars face strictly extracellularly; phosphatidylserine flips outward during apoptosis.",
      "mechanism": "Asymmetry ensures surface recognition receptors face the outside while signaling lipids face the cytosol.",
      "clinical": "Annexin V binds exposed phosphatidylserine to detect early apoptotic cells in clinical/research flow cytometry."
    }
  },
  {
    "id": "q_l7_13",
    "topicId": "L7",
    "mode": "apply",
    "type": "free_recall",
    "highYield": true,
    "isSaq": false,
    "prereqId": null,
    "source": "07 Slides (pp. 43, 55) · 07 Key Notes (p. 3)",
    "prompt": "CLINICAL HISTOLOGY APPLICATION: Compare which organelles are most hypertrophied in (1) an antibody-secreting Plasma Cell (L12) vs. (2) a Hepatocyte detoxifying lipophilic drugs (barbiturates).",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Plasma cell: massive Rough ER and prominent Golgi apparatus to synthesize, fold, glycosylate, and secrete IgG antibodies",
        "groups": [
          [
            "plasma cell",
            "rough er",
            "golgi",
            "antibody",
            "igg"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Detoxifying hepatocyte: expanded Smooth ER (cytochrome P450 enzymes) for lipid/drug detoxification",
        "groups": [
          [
            "hepatocyte",
            "liver",
            "smooth er",
            "detox",
            "p450"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Antibody-secreting plasma cells expand Rough ER + Golgi for massive secretory protein output; hepatocytes exposed to lipophilic drugs expand Smooth ER for cytochrome P450 detoxification.",
      "mechanism": "Organelle abundance dynamically adapts to the specialized physiological workload of each differentiated cell.",
      "clinical": "Links L7 organelle architecture directly to L12 humoral immunity and pharmacology."
    }
  },
  {
    "id": "q_l7_14",
    "topicId": "L7",
    "mode": "drill",
    "type": "sequence",
    "highYield": true,
    "source": "07 Slides (pp. 44, 47) · 07 Key Notes (p. 3)",
    "prompt": "Order the intracellular route of a newly synthesized secreted protein (such as insulin or IgG) from translation to export.",
    "steps": [
      "mRNA with an N-terminal signal peptide is translated by ribosomes docked on the Rough ER membrane.",
      "Polypeptide enters the Rough ER lumen for folding, disulfide bond formation, and initial N-linked glycosylation.",
      "COPII-coated vesicles bud from the ER and fuse with the cis-Golgi network.",
      "Protein moves through Golgi cisternae for further modification, sorting, and packaging at the trans-Golgi network.",
      "Secretory vesicles travel along microtubules to fuse with the plasma membrane and release cargo via exocytosis."
    ],
    "whyPlaceholder": "Where are disulfide bonds formed during this pathway and why not in the cytosol?",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "In the oxidizing Rough ER lumen (cytosol is a reducing environment)",
        "groups": [
          [
            "rough er",
            "er lumen",
            "oxidizing",
            "cytosol",
            "reducing"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Rough ER translation → ER folding/disulfides → cis-Golgi → trans-Golgi sorting → secretory vesicle → plasma membrane exocytosis.",
      "mechanism": "Cytosolic glutathione keeps the cytosol reducing, preventing unintended disulfide cross-links in cytosolic proteins.",
      "clinical": "Errors in ER folding trigger the Unfolded Protein Response (UPR) and ER-associated degradation."
    }
  },
  {
    "id": "q_l7_15",
    "topicId": "L7",
    "mode": "drill",
    "type": "compare",
    "highYield": true,
    "source": "07 Slides (pp. 37, 44) · 07 Key Notes (p. 3)",
    "prompt": "Compare proteins synthesized on Free Cytosolic Ribosomes vs. Rough ER-Bound Ribosomes.",
    "pairA": "Free Cytosolic Ribosomes",
    "pairB": "Rough ER-Bound Ribosomes",
    "fields": [
      {
        "key": "f0",
        "label": "Final Protein Destinations",
        "placeholderA": "Cytosol, nucleus, mitochondria, peroxisomes...",
        "placeholderB": "Secreted proteins, plasma membrane proteins, lysosomal enzymes..."
      }
    ],
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Free cytosolic ribosomes synthesize cytosolic, nuclear, mitochondrial, and peroxisomal proteins",
        "groups": [
          [
            "cytosol",
            "nuclear",
            "mitochondri",
            "peroxisom"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Rough ER ribosomes synthesize secreted proteins, integral membrane proteins, and lysosomal enzymes",
        "groups": [
          [
            "secret",
            "membrane",
            "lysosom"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Free ribosomes make cytosolic, nuclear, mitochondrial, and peroxisomal proteins; Rough ER ribosomes make secreted proteins, membrane proteins, and lysosomal hydrolases.",
      "mechanism": "Both pools use identical ribosomes—only the presence of an ER signal peptide on the nascent polypeptide recruits the ribosome to Rough ER.",
      "clinical": "Revision Slide 41 explicitly notes Rough ER is 'Site of protein synthesis (not all proteins)'."
    }
  },
  {
    "id": "q_l7_16",
    "topicId": "L7",
    "mode": "apply",
    "type": "free_recall",
    "highYield": true,
    "isSaq": false,
    "prereqId": null,
    "source": "07 Slides (p. 54) · 07 Key Notes (p. 3)",
    "prompt": "CLINICAL GENETICS APPLICATION: A patient inherits a point mutation in mitochondrial DNA (mtDNA) impairing ETC Complex I. Which two organ systems are most severely affected and from which parent was it inherited?",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Maternal inheritance (mitochondria come exclusively from the oocyte/mother)",
        "groups": [
          [
            "maternal",
            "mother",
            "oocyte",
            "egg"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Highest-ATP-demand tissues suffer most: central nervous system/brain, retina, skeletal muscle, and heart (encephalomyopathy)",
        "groups": [
          [
            "brain",
            "nervous",
            "muscle",
            "heart",
            "retina",
            "high atp"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "mtDNA mutations are strictly maternally inherited and disproportionately damage high-oxidative-phosphorylation tissues (brain, skeletal/cardiac muscle, optic nerve).",
      "mechanism": "Sperm mitochondria are eliminated after fertilization, leaving only maternal mitochondria.",
      "clinical": "Classic example: MELAS (mitochondrial encephalomyopathy, lactic acidosis, and stroke-like episodes)."
    }
  },
  {
    "id": "q_l7_17",
    "topicId": "L7",
    "mode": "drill",
    "type": "fill_blank",
    "highYield": true,
    "source": "07 Slides (pp. 21, 54) · 07 Key Notes (p. 2)",
    "prompt": "Targeted Recall: Classes of passive and active membrane transport.",
    "blanks": [
      {
        "id": "b1",
        "before": "Movement of glucose down its concentration gradient via GLUT transporters without ATP is",
        "after": "diffusion.",
        "answers": [
          "facilitated"
        ]
      },
      {
        "id": "b2",
        "before": "The Na+/K+-ATPase pumps 3 Na+ out and 2 K+ in per ATP hydrolyzed, representing",
        "after": "active transport.",
        "answers": [
          "primary"
        ]
      },
      {
        "id": "b3",
        "before": "Using the inward Na+ gradient (built by Na+/K+-ATPase) to drive uphill glucose uptake via SGLT1 is",
        "after": "active transport.",
        "answers": [
          "secondary"
        ]
      }
    ],
    "conceptUnits": [],
    "misconceptions": [],
    "model": {
      "core": "GLUT = facilitated diffusion (passive, saturable); Na+/K+-ATPase = primary active transport (direct ATP hydrolysis); SGLT1 = secondary active transport (coupled to Na+ gradient).",
      "mechanism": "Facilitated diffusion shows Michaelis-Menten-like saturation kinetics unlike simple lipid diffusion.",
      "clinical": "Ouabain/digoxin inhibits Na+/K+-ATPase, raising intracellular Na+ and indirectly increasing cardiac Ca2+ contractility."
    }
  },
  {
    "id": "q_l7_18",
    "topicId": "L7",
    "mode": "apply",
    "type": "free_recall",
    "highYield": true,
    "isSaq": false,
    "prereqId": null,
    "source": "07 Slides (pp. 21, 28) · 07 Key Notes (p. 2)",
    "prompt": "PERTURBATION: Blocking the plasma membrane Na+/K+-ATPase pump with a toxin halts ATP-driven ion pumping. Predict the effect on (1) intracellular Na+ and K+, (2) cell volume, and (3) secondary active transport (like SGLT1).",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Intracellular Na+ rises and intracellular K+ falls (ion gradients collapse)",
        "groups": [
          [
            "na+ rises",
            "sodium",
            "k+ falls",
            "gradient",
            "collapse"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Water follows accumulated Na+ into the cell, causing cellular swelling (cytotoxic edema)",
        "groups": [
          [
            "water",
            "swell",
            "edema",
            "osmo"
          ]
        ]
      },
      {
        "id": "u2",
        "label": "Secondary active transporters (e.g., SGLT1) stall because the inward Na+ driving gradient disappears",
        "groups": [
          [
            "secondary",
            "sglt",
            "stall",
            "fail"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Inhibiting Na+/K+-ATPase collapses Na+/K+ gradients, causes osmotic cell swelling, depolarizes the membrane, and halts Na+-dependent secondary active transport.",
      "mechanism": "Na+/K+-ATPase consumes ~25–30% of basal cellular ATP solely to maintain osmotic volume and electrical excitability.",
      "clinical": "Explains why ischemic ATP depletion causes immediate cellular swelling (early reversible injury → necrosis)."
    }
  },
  {
    "id": "q_l7_19",
    "topicId": "L7",
    "mode": "drill",
    "type": "free_recall",
    "highYield": true,
    "isSaq": false,
    "prereqId": null,
    "source": "07 Slides (pp. 18, 21) · 07 Key Notes (p. 2)",
    "prompt": "List ALL four major functional roles of plasma membrane proteins from L7 Revision Slide 40 and give one concrete MEDF1010 example for each.",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Receptors (e.g., β-adrenergic GPCR, Insulin RTK)",
        "groups": [
          [
            "receptor",
            "gpcr",
            "insulin",
            "adrenergic"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Adhesion molecules (e.g., integrins, cadherins, CD40 cell-cell contact)",
        "groups": [
          [
            "adhesion",
            "integrin",
            "cadherin",
            "cd40"
          ]
        ]
      },
      {
        "id": "u2",
        "label": "Enzymes (e.g., adenylyl cyclase, brush-border disaccharidases)",
        "groups": [
          [
            "enzyme",
            "adenylyl cyclase",
            "lactase",
            "cytochrome"
          ]
        ]
      },
      {
        "id": "u3",
        "label": "Transporters/Channels (e.g., GLUT4, Na+/K+-ATPase, nAChR)",
        "groups": [
          [
            "transporter",
            "channel",
            "glut",
            "atpase",
            "ferroportin"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Membrane proteins act as (1) Receptors, (2) Adhesion molecules, (3) Enzymes, and (4) Transporters/channels.",
      "mechanism": "Protein-to-lipid ratio varies from ~20% protein (myelin insulator) to ~75% protein (inner mitochondrial membrane).",
      "clinical": "Directly aligns with L7 Revision Slide 40."
    }
  },
  {
    "id": "q_l7_20",
    "topicId": "L7",
    "mode": "drill",
    "type": "free_recall",
    "highYield": true,
    "isSaq": false,
    "prereqId": null,
    "source": "07 Slides (pp. 23, 27) · 07 Key Notes (pp. 1, 2)",
    "prompt": "What are membrane lipid rafts enriched in, and how do they assist cell signaling (L10 link)?",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Microdomains enriched in cholesterol and sphingolipids (more ordered/thicker than surrounding bilayer)",
        "groups": [
          [
            "cholesterol",
            "sphingolipid",
            "microdomain",
            "ordered"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Cluster signaling receptors and effector proteins together to speed signal transduction",
        "groups": [
          [
            "cluster",
            "receptor",
            "signaling",
            "transduction"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Lipid rafts are cholesterol- and sphingolipid-rich microdomains that concentrate receptors and downstream effectors to organize efficient cell signaling.",
      "mechanism": "Demonstrates that the fluid mosaic membrane is laterally organized rather than uniformly random.",
      "clinical": "Several pathogens and bacterial toxins exploit lipid rafts for host cell entry."
    }
  },
  {
    "id": "q_l8_04",
    "topicId": "L8",
    "mode": "drill",
    "type": "compare",
    "highYield": true,
    "source": "08 Slides (pp. 2, 27) · 08 Key Notes (p. 1)",
    "prompt": "Discriminate Transcellular Transport, Paracellular Transport, and Transcytosis across an epithelial barrier.",
    "pairA": "Transcellular & Transcytosis",
    "pairB": "Paracellular Transport",
    "fields": [
      {
        "key": "f0",
        "label": "Route Through Epithelium",
        "placeholderA": "Transcellular: across apical & basolateral membranes; Transcytosis: endo+exocytosis across cell...",
        "placeholderB": "Between adjacent epithelial cells via tight junctions..."
      }
    ],
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Transcellular crosses apical and basolateral membranes via channels/transporters; Transcytosis shuttles intact macromolecules across the cell in vesicles",
        "groups": [
          [
            "transcellular",
            "apical",
            "basolateral"
          ],
          [
            "transcytosis",
            "vesicle",
            "endocytosis",
            "exocytosis"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Paracellular passes through spaces BETWEEN adjacent cells, regulated by tight junctions",
        "groups": [
          [
            "paracellular",
            "between",
            "tight junction"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Transcellular = through the cell via membrane transporters; Paracellular = between cells regulated by tight junctions; Transcytosis = vesicular endocytosis on one side + exocytosis on the opposite side.",
      "mechanism": "Tight junctions seal the paracellular gap and also fence apical vs. basolateral membrane proteins apart.",
      "clinical": "Maternal IgG crosses the placenta and intestinal IgA crosses mucosal epithelia via receptor-mediated transcytosis."
    }
  },
  {
    "id": "q_l8_05",
    "topicId": "L8",
    "mode": "drill",
    "type": "sequence",
    "highYield": true,
    "source": "08 Slides (p. 26) · 08 Key Notes (p. 2)",
    "prompt": "Order the steps of Clathrin-Mediated Receptor-Mediated Endocytosis (RME) of LDL particles (L6 + L8 link).",
    "steps": [
      "Circulating LDL particles bind specific LDL receptors clustered in clathrin-coated pits on the plasma membrane.",
      "Clathrin coat assembly invaginates the membrane and dynamin pinches off a clathrin-coated vesicle.",
      "The clathrin coat disassembles, and the uncoated vesicle fuses with an early endosome.",
      "Acidic endosomal pH causes LDL to dissociate from LDL receptors; receptors recycle back to the plasma membrane.",
      "LDL is delivered to lysosomes where acid hydrolases release free cholesterol for cellular use."
    ],
    "whyPlaceholder": "What clinical disorder arises if LDL receptors fail to bind or internalize LDL?",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Familial hypercholesterolemia (markedly elevated plasma LDL, xanthomas, premature atherosclerosis)",
        "groups": [
          [
            "familial hypercholesterolemia",
            "hypercholesterolemia",
            "xanthoma",
            "ldl"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "LDL binds receptor in clathrin-coated pit → coated vesicle pinches off → uncoats & fuses with acidic endosome → receptor recycles → lysosome releases cholesterol.",
      "mechanism": "Acidic endosomal pH (~6.0) is essential for receptor recycling; otherwise receptors would be degraded with cargo.",
      "clinical": "Directly bridges L6 Familial Hypercholesterolemia (SAQ1) with L8 Clathrin RME (Revision Slide 43)."
    }
  },
  {
    "id": "q_l8_06",
    "topicId": "L8",
    "mode": "apply",
    "type": "free_recall",
    "highYield": true,
    "isSaq": false,
    "prereqId": null,
    "source": "08 Slides (p. 14) · 08 Key Notes (p. 1)",
    "prompt": "PERTURBATION: A genetic mutation knocks out the Golgi enzyme that attaches Mannose 6-Phosphate (M6P) tags to newly synthesized lysosomal hydrolases. Predict where those enzymes end up instead of lysosomes, and what happens inside lysosomes.",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Without M6P tags, Golgi M6P receptors cannot recognize the hydrolases → enzymes are secreted OUTSIDE the cell by default (constitutive exocytosis)",
        "groups": [
          [
            "secreted",
            "outside",
            "constitutive",
            "default",
            "plasma",
            "blood"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Lysosomes lack hydrolytic enzymes and swell with undigested cellular debris (inclusion bodies)",
        "groups": [
          [
            "lack",
            "empty",
            "undigested",
            "inclusion",
            "accumulat"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Without M6P tags, lysosomal enzymes fail to bind trans-Golgi M6P receptors and are mistakenly secreted extracellularly via constitutive exocytosis, leaving lysosomes packed with undigested substrates (I-cell disease).",
      "mechanism": "Constitutive secretion is the default pathway when no retention or lysosomal sorting signal is present.",
      "clinical": "Highlights why  M6P pathway on L8 Revision Slide 43."
    }
  },
  {
    "id": "q_l8_07",
    "topicId": "L8",
    "mode": "drill",
    "type": "compare",
    "highYield": true,
    "source": "08 Slides (pp. 7, 16) · 08 Key Notes (p. 1)",
    "prompt": "Compare Constitutive Exocytosis vs. Regulated Exocytosis (trigger, storage, and MEDF1010 examples).",
    "pairA": "Constitutive Exocytosis",
    "pairB": "Regulated Exocytosis",
    "fields": [
      {
        "key": "f0",
        "label": "Timing & Trigger",
        "placeholderA": "Continuous/unregulated in all cells; no external signal needed...",
        "placeholderB": "Stored in secretory vesicles; waits for specific signal (often Ca2+ influx)..."
      },
      {
        "key": "f1",
        "label": "Examples",
        "placeholderA": "Extracellular matrix proteins, plasma membrane replenishment...",
        "placeholderB": "Insulin from pancreatic β-cells, neurotransmitters at synapses..."
      }
    ],
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Constitutive: continuous in all cells without external trigger (membrane lipids/proteins, ECM, IgG from plasma cells)",
        "groups": [
          [
            "continuous",
            "all cells",
            "no signal",
            "unregulated",
            "membrane"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Regulated: specialized secretory cells store cargo in granules and release upon extracellular signal / Ca2+ rise (e.g., insulin)",
        "groups": [
          [
            "signal",
            "trigger",
            "calcium",
            "ca2+",
            "insulin",
            "neurotransmitter",
            "stored"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Constitutive exocytosis runs continuously in all cells to renew membrane/ECM. Regulated exocytosis stores cargo in vesicles (e.g., insulin in β-cells) until an extracellular signal (usually ↑Ca2+) triggers fusion.",
      "mechanism": "SNARE proteins (v-SNARE + t-SNARE) mediate vesicle-membrane fusion in both pathways.",
      "clinical": "Botulinum toxin cleaves SNARE proteins, blocking regulated acetylcholine exocytosis and causing flaccid paralysis."
    }
  },
  {
    "id": "q_l8_08",
    "topicId": "L8",
    "mode": "apply",
    "type": "free_recall",
    "highYield": true,
    "isSaq": false,
    "prereqId": null,
    "source": "08 Slides (p. 59) · 08 Key Notes (p. 3)",
    "prompt": "PERTURBATION: Two chemotherapy agents are added to dividing tumor cells: Dish A receives Taxol (paclitaxel); Dish B receives Vincristine. Explain how BOTH arrest mitosis despite having OPPOSITE biochemical effects on microtubules.",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Taxol inhibits microtubule DEPOLYMERIZATION (freezes/stabilizes spindle so chromosomes cannot be pulled apart)",
        "groups": [
          [
            "taxol",
            "depolymerization",
            "stabiliz",
            "freeze"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Vincristine inhibits tubulin POLYMERIZATION (prevents mitotic spindle from assembling at all)",
        "groups": [
          [
            "vincristine",
            "polymerization",
            "prevent assembly",
            "cannot form"
          ]
        ]
      },
      {
        "id": "u2",
        "label": "Mitosis requires dynamic microtubule assembly AND disassembly; halting either arrests cell division",
        "groups": [
          [
            "dynamic",
            "mitosis",
            "spindle",
            "arrest",
            "division"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Taxol blocks microtubule depolymerization while Vincristine blocks tubulin polymerization. Because mitotic chromosome segregation requires dynamic assembly AND shortening of spindle microtubules, both halt tumor cell division.",
      "mechanism": "Rapidly dividing normal cells (hair follicles, GI mucosa, bone marrow) are also affected, explaining chemotherapy side effects.",
      "clinical": "Explicitly highlighted on L8 Revision Slide 44."
    }
  },
  {
    "id": "q_l8_09",
    "topicId": "L8",
    "mode": "drill",
    "type": "compare",
    "highYield": true,
    "source": "08 Slides (p. 53) · 08 Key Notes (p. 3)",
    "prompt": "Compare Kinesin vs. Dynein microtubule motor proteins (direction of travel, ATP usage, and cargo).",
    "pairA": "Kinesin",
    "pairB": "Dynein",
    "fields": [
      {
        "key": "f0",
        "label": "Direction on Microtubules & Energy",
        "placeholderA": "Plus-end directed (anterograde: center → periphery); uses ATP...",
        "placeholderB": "Minus-end directed (retrograde: periphery → center/MTOC); uses ATP..."
      }
    ],
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Kinesin walks toward the microtubule (+) end (anterograde, away from centrosome toward cell periphery) using ATP",
        "groups": [
          [
            "kinesin",
            "plus",
            "+",
            "anterograde",
            "periphery",
            "atp"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Dynein walks toward the microtubule (-) end (retrograde, toward centrosome/nucleus) and drives ciliary/flagellar beating using ATP",
        "groups": [
          [
            "dynein",
            "minus",
            "-",
            "retrograde",
            "center",
            "cilia",
            "flagella"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Kinesin moves cargo anterogradely toward the (+) end (cell periphery); Dynein moves cargo retrogradely toward the (-) end (centrosome/MTOC) and powers cilia/flagella; both hydrolyze ATP.",
      "mechanism": "Microtubules are polarized tracks with (-) ends anchored at the centrosome (MTOC) and (+) ends radiating outward.",
      "clinical": "Genetic dynein defects cause Primary Ciliary Dyskinesia (Kartagener syndrome: chronic respiratory infections, bronchiectasis, male infertility)."
    }
  },
  {
    "id": "q_l8_10",
    "topicId": "L8",
    "mode": "apply",
    "type": "free_recall",
    "highYield": true,
    "isSaq": false,
    "prereqId": null,
    "source": "08 Slides (pp. 50, 51) · 08 Key Notes (pp. 1, 3)",
    "prompt": "PERTURBATION: A patient has a congenital defect in axonemal dynein arms of respiratory epithelial cilia. Explain how this single cytoskeletal defect impairs airway innate immunity (L8 + L12 link).",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Microtubule-based cilia require dynein motor sliding to beat rhythmically",
        "groups": [
          [
            "dynein",
            "microtubule",
            "cilia",
            "beat"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Immotile cilia fail to clear mucus and trapped bacteria (impaired mucociliary escalator), causing recurrent sinopulmonary infections",
        "groups": [
          [
            "mucus",
            "clear",
            "infection",
            "airway",
            "bacteria",
            "innate"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Defective dynein paralyzes microtubule-based airway cilia, crippling the first-line mucociliary barrier (L12) and causing chronic sinusitis, bronchiectasis, and recurrent respiratory infections.",
      "mechanism": "Cilia have a classic 9+2 microtubule doublet arrangement powered by ATP-dependent dynein.",
      "clinical": "In males, the same dynein defect immobilizes sperm flagella, causing infertility."
    }
  },
  {
    "id": "q_l8_11",
    "topicId": "L8",
    "mode": "drill",
    "type": "fill_blank",
    "highYield": true,
    "source": "08 Slides (p. 15) · 08 Key Notes (p. 1)",
    "prompt": "Targeted Recall (L8 Revision Slide 43): Secretory processing of insulin.",
    "blanks": [
      {
        "id": "b1",
        "before": "Insulin is initially translated on Rough ER ribosomes as",
        "after": ", which contains an N-terminal signal peptide.",
        "answers": [
          "preproinsulin"
        ]
      },
      {
        "id": "b2",
        "before": "After signal peptide cleavage in the ER, disulfide bonds fold the molecule into",
        "after": ".",
        "answers": [
          "proinsulin"
        ]
      },
      {
        "id": "b3",
        "before": "In secretory vesicles budding from the Golgi, endopeptidases cleave proinsulin into active insulin plus",
        "after": ", released by regulated exocytosis.",
        "answers": [
          "c-peptide",
          "c peptide"
        ]
      }
    ],
    "conceptUnits": [],
    "misconceptions": [],
    "model": {
      "core": "Preproinsulin (Rough ER) → Proinsulin (disulfide folding in ER) → cleaved in trans-Golgi/secretory granules into active Insulin + C-peptide → regulated exocytosis.",
      "mechanism": "C-peptide is co-secreted 1:1 with endogenous insulin, unlike synthetic injected insulin.",
      "clinical": "Clinicians measure serum C-peptide to assess residual endogenous β-cell function in diabetic patients."
    }
  },
  {
    "id": "q_l8_12",
    "topicId": "L8",
    "mode": "drill",
    "type": "free_recall",
    "highYield": true,
    "isSaq": false,
    "prereqId": null,
    "source": "08 Slides (pp. 40, 60) · 08 Key Notes (p. 3)",
    "prompt": "Explain how G-actin polymerizes into F-actin microfilaments (including the NTP required) and name the motor protein that interacts with actin for muscle contraction and cytokinesis.",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "ATP is required to assemble globular G-actin monomers into filamentous F-actin",
        "groups": [
          [
            "atp",
            "g-actin",
            "f-actin"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Myosin motor proteins pull along actin filaments to drive muscle contraction and cytokinesis (contractile ring)",
        "groups": [
          [
            "myosin",
            "muscle",
            "contraction",
            "cytokinesis"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "ATP drives polymerization of G-actin monomers into polarized F-actin microfilaments (~7 nm). Myosin motors hydrolyze ATP to slide along actin for muscle contraction, cell migration, and cytokinesis.",
      "mechanism": "Actin also forms structural cores of intestinal microvilli to maximize absorptive surface area.",
      "clinical": "Cytochalasin blocks actin polymerization, halting cell locomotion and cytokinesis."
    }
  },
  {
    "id": "q_l8_13",
    "topicId": "L8",
    "mode": "drill",
    "type": "compare",
    "highYield": true,
    "source": "08 Slides (pp. 19, 28) · 08 Key Notes (p. 2)",
    "prompt": "Compare Phagocytosis vs. Pinocytosis (cargo size, cell types, and cytoskeletal driver).",
    "pairA": "Phagocytosis ('Cell Eating')",
    "pairB": "Pinocytosis ('Cell Drinking')",
    "fields": [
      {
        "key": "f0",
        "label": "Cargo, Cells & Mechanism",
        "placeholderA": "Large solid particles/bacteria; specialized phagocytes (neutrophils, macrophages); actin pseudopods...",
        "placeholderB": "Extracellular fluid & dissolved solutes; virtually all eukaryotic cells; small vesicles..."
      }
    ],
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Phagocytosis: engulfs large particles/bacteria via actin-driven pseudopods in specialized phagocytes (neutrophils, macrophages)",
        "groups": [
          [
            "large",
            "bacteria",
            "solid",
            "neutrophil",
            "macrophage",
            "actin",
            "pseudopod"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Pinocytosis: non-selective uptake of extracellular fluid and dissolved solutes in small vesicles by almost all cells",
        "groups": [
          [
            "fluid",
            "solute",
            "liquid",
            "small",
            "all cells",
            "non-selective"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Phagocytosis engulfs large particles/microbes via actin pseudopods in specialized phagocytes (L12). Pinocytosis non-selectively internalizes extracellular fluid/solutes in nearly all cells.",
      "mechanism": "Receptor-mediated endocytosis (clathrin) is far more selective and concentrates specific ligands like LDL up to 1000-fold.",
      "clinical": "Links L8 endocytosis directly to L12 5-stage innate phagocytosis."
    }
  },
  {
    "id": "q_l8_14",
    "topicId": "L8",
    "mode": "drill",
    "type": "free_recall",
    "highYield": true,
    "isSaq": false,
    "prereqId": null,
    "source": "08 Slides (pp. 50, 51) · 08 Key Notes (p. 3)",
    "prompt": "Why do intermediate filaments (~10 nm) excel at resisting mechanical stretching unlike actin or microtubules, and give TWO tissue-specific examples.",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Rope-like non-polar fibrous tetramers provide high tensile strength without requiring ATP or GTP for assembly",
        "groups": [
          [
            "rope",
            "tensile",
            "mechanical",
            "non-polar",
            "no atp",
            "support"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Tissue-specific examples: Keratins (epithelia), Vimentin (mesenchyme), Desmin (muscle), Neurofilaments (neurons), Nuclear lamins (nucleus)",
        "groups": [
          [
            "keratin",
            "vimentin",
            "desmin",
            "neurofilament",
            "lamin"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Intermediate filaments form tough, non-polar rope-like cables that anchor desmosomes and resist mechanical stress (no ATP/GTP needed). Examples: keratins (epithelia), desmin (muscle), neurofilaments (neurons), lamins (nuclear envelope).",
      "mechanism": "Because intermediate filaments are tissue-specific, pathologists stain them by immunohistochemistry to identify the tissue origin of metastatic cancers.",
      "clinical": "Nuclear lamin mutations cause progeria (premature aging) and muscular dystrophies."
    }
  },
  {
    "id": "q_l8_15",
    "topicId": "L8",
    "mode": "apply",
    "type": "free_recall",
    "highYield": true,
    "isSaq": false,
    "prereqId": null,
    "source": "08 Slides (p. 2) · 08 Key Notes (p. 1)",
    "prompt": "PERTURBATION: Bacterial enterotoxins disrupt epithelial tight junctions in the small intestine. Predict TWO physiological consequences (paracellular barrier AND membrane polarity).",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Paracellular leakiness allows uncontrolled water, ion, and toxin flux between epithelial cells (diarrhea/inflammation)",
        "groups": [
          [
            "paracellular",
            "leak",
            "between",
            "water",
            "diarrhea",
            "toxin"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Loss of the 'fence' function lets apical transporters (e.g., SGLT1) mix with basolateral pumps (Na+/K+-ATPase), collapsing directional absorption",
        "groups": [
          [
            "polarity",
            "apical",
            "basolateral",
            "fence",
            "mix",
            "directional"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Disrupting tight junctions causes paracellular leakage (diarrhea/antigen entry) AND abolishes apical–basolateral membrane polarity, crippling directional nutrient absorption.",
      "mechanism": "Tight junctions act simultaneously as a paracellular 'gate' and an intramembrane 'fence'.",
      "clinical": "Impaired intestinal tight junctions contribute to inflammatory bowel disease and infectious enteritis."
    }
  },
  {
    "id": "q_l8_17",
    "topicId": "L8",
    "mode": "drill",
    "type": "fill_blank",
    "highYield": true,
    "source": "08 Slides (pp. 53, 54) · 08 Key Notes (p. 3)",
    "prompt": "Targeted Recall: Vesicle coat proteins and microtubule organizing center.",
    "blanks": [
      {
        "id": "b1",
        "before": "Receptor-mediated endocytosis of LDL from the plasma membrane uses the cytosolic coat protein",
        "after": ".",
        "answers": [
          "clathrin"
        ]
      },
      {
        "id": "b2",
        "before": "The primary microtubule-organizing center (MTOC) from which microtubule (-) ends radiate is the",
        "after": ".",
        "answers": [
          "centrosome",
          "centriole"
        ]
      },
      {
        "id": "b3",
        "before": "Microtubules are hollow cylinders assembled from α- and β-",
        "after": "heterodimers bound to GTP.",
        "answers": [
          "tubulin"
        ]
      }
    ],
    "conceptUnits": [],
    "misconceptions": [],
    "model": {
      "core": "Clathrin coats RME vesicles (e.g., LDL); the centrosome is the MTOC anchoring microtubule (-) ends; microtubules are built from α/β-tubulin dimers using GTP.",
      "mechanism": "COPII coats ER→Golgi anterograde vesicles; COPI coats Golgi→ER retrograde retrieval vesicles.",
      "clinical": "Centrosome duplication in S phase is required to build the bipolar mitotic spindle in M phase (L9)."
    }
  },
  {
    "id": "q_l8_19",
    "topicId": "L8",
    "mode": "drill",
    "type": "free_recall",
    "highYield": true,
    "isSaq": false,
    "prereqId": null,
    "source": "08 Slides (p. 54) · 08 Key Notes (p. 3)",
    "prompt": "Explain how GTP hydrolysis on β-tubulin produces microtubule 'dynamic instability' (growing vs. shrinking).",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "GTP-bound tubulin dimers form a stabilizing 'GTP cap' at the (+) end promoting polymerization/growth",
        "groups": [
          [
            "gtp cap",
            "gtp",
            "polymeriz",
            "grow",
            "stabiliz"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "When GTP hydrolyzes to GDP faster than new GTP-tubulin adds, the GDP-tubulin peels back and rapidly depolymerizes ('catastrophe')",
        "groups": [
          [
            "gdp",
            "hydrolys",
            "depolymeriz",
            "shrink",
            "catastrophe"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "A GTP-tubulin cap stabilizes growing microtubule (+) ends; loss of the cap exposes GDP-tubulin, triggering rapid depolymerization so microtubules can rapidly probe and capture mitotic chromosomes.",
      "mechanism": "Taxol binds along the microtubule lattice and prevents GDP-tubulin peeling.",
      "clinical": "Without dynamic instability, kinetochores cannot align chromosomes at the metaphase plate."
    }
  },
  {
    "id": "q_l8_20",
    "topicId": "L8",
    "mode": "apply",
    "type": "free_recall",
    "highYield": true,
    "isSaq": false,
    "prereqId": null,
    "source": "08 Slides (pp. 9, 26) · 08 Key Notes (p. 2)",
    "prompt": "PERTURBATION: If a mutation inactivates clathrin-pit internalization on hepatocytes, what happens to plasma LDL cholesterol AND how does hepatocyte endogenous cholesterol synthesis respond?",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Plasma LDL cannot be internalized → severe hypercholesterolemia",
        "groups": [
          [
            "plasma ldl",
            "elevat",
            "high",
            "hypercholesterolemia",
            "cannot internaliz"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Because intracellular cholesterol stays low, hepatocytes paradoxically UPREGULATE HMG-CoA reductase and synthesize even MORE cholesterol",
        "groups": [
          [
            "upregulat",
            "hmg-coa",
            "synthesiz",
            "more cholesterol",
            "intracellular"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Defective clathrin-mediated LDL uptake elevates plasma LDL AND deprives hepatocytes of exogenous cholesterol feedback, causing paradoxical upregulation of endogenous HMG-CoA reductase.",
      "mechanism": "Demonstrates how receptor-mediated endocytosis couples extracellular lipid clearance to intracellular feedback.",
      "clinical": "Directly explains the pathophysiology of Familial Hypercholesterolemia (L6 SAQ1)."
    }
  },
  {
    "id": "q_l9_05",
    "topicId": "L9",
    "mode": "drill",
    "type": "compare",
    "highYield": true,
    "source": "09 Slides (pp. 20, 21) · 09 Key Notes (p. 2)",
    "prompt": "Compare Leading Strand vs. Lagging Strand DNA synthesis at the replication fork (direction, continuity, primers, and ligase).",
    "pairA": "Leading Strand",
    "pairB": "Lagging Strand",
    "fields": [
      {
        "key": "f0",
        "label": "Direction & Continuity",
        "placeholderA": "Synthesized 5'→3' CONTINUOUSLY toward the replication fork...",
        "placeholderB": "Synthesized 5'→3' DISCONTINUOUSLY away from the fork as Okazaki fragments..."
      },
      {
        "key": "f1",
        "label": "RNA Primers & DNA Ligase",
        "placeholderA": "Needs only 1 initial RNA primer...",
        "placeholderB": "Needs multiple RNA primers; DNA ligase seals Okazaki nicks..."
      }
    ],
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Both strands are synthesized strictly 5'→3' by DNA polymerase; leading strand is continuous toward the fork (1 primer)",
        "groups": [
          [
            "5'->3'",
            "5' to 3'",
            "5 to 3",
            "continuous",
            "toward"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Lagging strand is synthesized discontinuously away from the fork as Okazaki fragments requiring multiple RNA primers and DNA ligase",
        "groups": [
          [
            "discontinuous",
            "okazaki",
            "multiple",
            "ligase",
            "away"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "DNA polymerase only synthesizes 5'→3'. The leading strand elongates continuously toward the fork (1 primer); the lagging strand elongates discontinuously away from the fork as Okazaki fragments joined by DNA ligase.",
      "mechanism": "Because DNA strands are antiparallel, opposing synthesis geometries are mandatory at every fork.",
      "clinical": "Revision Slide 46 highlights leading vs. lagging strand mechanisms at the replication fork."
    }
  },
  {
    "id": "q_l9_06",
    "topicId": "L9",
    "mode": "drill",
    "type": "fill_blank",
    "highYield": true,
    "source": "09 Slides (pp. 18, 20) · 09 Key Notes (p. 2)",
    "prompt": "Targeted Recall: Essential enzymes operating at the eukaryotic/prokaryotic replication fork.",
    "blanks": [
      {
        "id": "b1",
        "before": "The enzyme that unwinds the parental double helix by breaking base-pair hydrogen bonds at the fork is",
        "after": ".",
        "answers": [
          "helicase",
          "dna helicase"
        ]
      },
      {
        "id": "b2",
        "before": "The enzyme that relieves torsional supercoiling ahead of the replication fork is",
        "after": "(or DNA gyrase).",
        "answers": [
          "topoisomerase",
          "topoisomerase ii",
          "gyrase"
        ]
      },
      {
        "id": "b3",
        "before": "The enzyme that synthesizes short RNA primers providing a free 3'-OH for DNA polymerase is",
        "after": ".",
        "answers": [
          "primase",
          "rna primase"
        ]
      },
      {
        "id": "b4",
        "before": "The enzyme that seals phosphodiester nicks between adjacent Okazaki fragments is",
        "after": ".",
        "answers": [
          "dna ligase",
          "ligase"
        ]
      }
    ],
    "conceptUnits": [],
    "misconceptions": [],
    "model": {
      "core": "Helicase unwinds dsDNA; Topoisomerase relieves supercoiling; Primase lays RNA primers (free 3'-OH); DNA polymerase elongates 5'→3' & proofreads 3'→5'; DNA ligase seals nicks.",
      "mechanism": "Single-strand binding proteins (SSBs) keep separated template strands from re-annealing.",
      "clinical": "Fluoroquinolones inhibit bacterial topoisomerase II (DNA gyrase); etoposide/doxorubicin target human topoisomerase II in cancer."
    }
  },
  {
    "id": "q_l9_07",
    "topicId": "L9",
    "mode": "drill",
    "type": "free_recall",
    "highYield": true,
    "isSaq": false,
    "prereqId": null,
    "source": "09 Slides (pp. 13, 14) · 09 Key Notes (p. 2)",
    "prompt": "Define semiconservative DNA replication and explain why DNA polymerase CANNOT initiate a new strand de novo without an RNA primer.",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Each daughter DNA duplex contains one intact parental template strand and one newly synthesized strand",
        "groups": [
          [
            "one parental",
            "one new",
            "template",
            "semiconservative"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "DNA polymerase can ONLY add nucleotides to an existing free 3'-OH end, so primase must supply an initial RNA primer",
        "groups": [
          [
            "3'-oh",
            "3' oh",
            "free 3'",
            "primer",
            "primase"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Semiconservative replication pairs each original template strand with a new complementary strand. DNA polymerase strictly requires a free 3'-OH end to extend, so RNA primase must initiate synthesis.",
      "mechanism": "Nucleophilic attack by the 3'-OH on the incoming dNTP α-phosphate releases pyrophosphate (PPi), making polymerization irreversible.",
      "clinical": "Chain-terminating nucleoside analogs lacking a 3'-OH (e.g., AZT, acyclovir) halt viral DNA replication."
    }
  },
  {
    "id": "q_l9_09",
    "topicId": "L9",
    "mode": "apply",
    "type": "free_recall",
    "highYield": true,
    "isSaq": false,
    "prereqId": null,
    "source": "09 Slides (p. 23) · 09 Key Notes (p. 2)",
    "prompt": "PERTURBATION: A mutation destroys DNA polymerase’s 3'→5' exonuclease domain while leaving its 5'→3' polymerase domain intact. Predict the immediate consequence on DNA replication fidelity and long-term cellular risk.",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Mismatched bases cannot be excised during replication → spontaneous mutation rate increases ~100–1000-fold",
        "groups": [
          [
            "mismatch",
            "cannot remove",
            "excis",
            "mutation rate",
            "error"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Accumulation of somatic mutations in oncogenes/tumor suppressors sharply elevates cancer risk",
        "groups": [
          [
            "cancer",
            "tumor",
            "oncogene",
            "p53",
            "malignan"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Loss of 3'→5' exonuclease proofreading prevents real-time excision of mismatched bases, skyrocketing the mutation rate and driving carcinogenesis.",
      "mechanism": "Revision Slide 47 illustrates 3'→5' exonuclease removing a wrong base (e.g., T–G mismatch) before resuming 5'→3' synthesis.",
      "clinical": "Germline POLE/POLD1 proofreading mutations cause hereditary colorectal cancer syndromes."
    }
  },
  {
    "id": "q_l9_10",
    "topicId": "L9",
    "mode": "drill",
    "type": "sequence",
    "highYield": true,
    "source": "09 Slides (p. 33) · 09 Key Notes (pp. 2, 3)",
    "prompt": "Order the active eukaryotic cell cycle phases and checkpoint transitions from newborn daughter cell to cytokinesis.",
    "steps": [
      "G1 phase: cell growth, organelle synthesis, and G1/S restriction checkpoint (driven by G1-cyclin/Cdk).",
      "S phase: semiconservative DNA replication and centrosome duplication.",
      "G2 phase: post-replication preparation, DNA damage check, and Mitotic-cyclin/Cdk activation.",
      "M phase (Mitosis): prophase, metaphase (spindle checkpoint), anaphase, telophase separating sister chromatids.",
      "Cytokinesis: actin-myosin contractile ring pinches the cytoplasm into two genetically identical daughter cells."
    ],
    "whyPlaceholder": "What is the G0 phase, and give one example of a permanent G0 cell vs. a quiescent cell that can re-enter G1?",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "G0 is non-dividing/quiescent state; permanent = neurons/cardiomyocytes; reversible = hepatocytes/lymphocytes",
        "groups": [
          [
            "g0",
            "quiescent",
            "non-dividing"
          ],
          [
            "neuron",
            "cardiac",
            "hepatocyte",
            "liver"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "G1 (G1-cyclin/Cdk) → S (DNA replication) → G2 (Mitotic-cyclin/Cdk) → M (mitosis) → Cytokinesis. G0 cells exit the cycle (permanent in neurons/cardiomyocytes; reversible in hepatocytes).",
      "mechanism": "Checkpoints ensure DNA is undamaged and completely replicated before entering S or M phase.",
      "clinical": "Mock Exam Q9 directly tests identifying G2 as the phase after DNA replication and before mitosis."
    }
  },
  {
    "id": "q_l9_13",
    "topicId": "L9",
    "mode": "drill",
    "type": "compare",
    "highYield": true,
    "source": "09 Slides (p. 44) · 09 Key Notes (p. 3)",
    "prompt": "Compare the Intrinsic (Mitochondrial) vs. Extrinsic (Death Receptor) pathways of Apoptosis.",
    "pairA": "Intrinsic (Mitochondrial) Pathway",
    "pairB": "Extrinsic (Death Receptor) Pathway",
    "fields": [
      {
        "key": "f0",
        "label": "Trigger & Initiator Mechanism",
        "placeholderA": "DNA damage/stress → Bax/Bak pores → Cytochrome c release → Caspase-9...",
        "placeholderB": "External death ligand (FasL/TNF) binds death receptor → Caspase-8..."
      }
    ],
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Intrinsic: triggered by internal stress/DNA damage (p53); pro-apoptotic Bax/Bak release mitochondrial Cytochrome c → activates Caspase-9 → executioner Caspase-3",
        "groups": [
          [
            "mitochondri",
            "cytochrome c",
            "bax",
            "bcl-2",
            "caspase-9",
            "dna damage"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Extrinsic: triggered by extracellular ligands (FasL, TNF) binding death receptors (e.g., NK/T-cell killing) → activates Caspase-8 → executioner Caspase-3",
        "groups": [
          [
            "death receptor",
            "fas",
            "tnf",
            "caspase-8",
            "nk",
            "extracellular"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Intrinsic pathway: cellular stress/DNA damage → Bax/Bak release mitochondrial Cytochrome c (inhibited by Bcl-2) → Caspase-9. Extrinsic pathway: FasL/TNF binds death receptors → Caspase-8. Both converge on executioner Caspase-3.",
      "mechanism": "Notice Cytochrome c’s dual role: ETC electron carrier (L5) inside intact mitochondria vs. apoptosis trigger when leaked to cytosol!",
      "clinical": "Bcl-2 overexpression blocks Cytochrome c release and causes follicular lymphoma."
    }
  },
  {
    "id": "q_l9_14",
    "topicId": "L9",
    "mode": "drill",
    "type": "fill_blank",
    "highYield": true,
    "source": "09 Slides (pp. 29, 35) · 09 Key Notes (pp. 2, 3)",
    "prompt": "Targeted Recall: Key regulators of replication limits, checkpoints, and programmed cell death.",
    "blanks": [
      {
        "id": "b1",
        "before": "The ribonucleoprotein enzyme that maintains chromosome ends (telomeres) in stem cells and ~90% of cancer cells is",
        "after": ".",
        "answers": [
          "telomerase"
        ]
      },
      {
        "id": "b2",
        "before": "The family of cysteine-aspartate proteases that execute apoptosis by dismantling nuclear and cytoskeletal proteins are",
        "after": ".",
        "answers": [
          "caspases",
          "caspase"
        ]
      },
      {
        "id": "b3",
        "before": "During mitosis, chromosomes align at the cell equator during",
        "after": ", and sister chromatids separate during anaphase.",
        "answers": [
          "metaphase"
        ]
      }
    ],
    "conceptUnits": [],
    "misconceptions": [],
    "model": {
      "core": "Telomerase prevents telomere shortening in stem/cancer cells; caspases execute apoptosis; chromosomes align at metaphase before anaphase separation.",
      "mechanism": "Somatic cells lack telomerase, so progressive telomere shortening triggers replicative senescence.",
      "clinical": "The spindle assembly checkpoint at metaphase ensures every kinetochore is attached to microtubules before anaphase."
    }
  },
  {
    "id": "q_l9_15",
    "topicId": "L9",
    "mode": "apply",
    "type": "free_recall",
    "highYield": true,
    "isSaq": false,
    "prereqId": null,
    "source": "09 Slides (p. 36) · 09 Key Notes (pp. 2, 3)",
    "prompt": "PERTURBATION: In G1 phase, active (hypophosphorylated) Retinoblastoma protein (Rb) binds and inhibits the E2F transcription factor. Explain how G1-Cyclin/Cdk activation releases this brake to enter S phase.",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "G1-Cyclin binds and activates Cdk, which phosphorylates Rb on Ser/Thr residues",
        "groups": [
          [
            "g1",
            "cyclin",
            "cdk",
            "phosphorylat",
            "rb"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Hyperphosphorylated Rb releases E2F, which activates transcription of S-phase DNA replication genes",
        "groups": [
          [
            "release",
            "e2f",
            "transcription",
            "s phase",
            "s-phase",
            "dna replication"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "G1-Cyclin/Cdk phosphorylates Rb, releasing E2F so it can transcribe genes needed for S-phase DNA synthesis. Once past this restriction point, the cell commits to division.",
      "mechanism": "Loss of Rb removes the G1/S brake permanently, driving retinoblastoma and osteosarcoma.",
      "clinical": "Deepens your mastery of the 2022-23 MEDF1010 SAQ on Cyclin-Cdk control."
    }
  },
  {
    "id": "q_l9_16",
    "topicId": "L9",
    "mode": "drill",
    "type": "free_recall",
    "highYield": true,
    "isSaq": false,
    "prereqId": null,
    "source": "09 Slides (pp. 28, 33) · 09 Key Notes (pp. 2, 3)",
    "prompt": "What would happen to a dividing cell if Mitotic Cyclin were mutated so it could NEVER be degraded after metaphase/anaphase?",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Mitotic-Cdk would stay permanently active, trapping the cell in mitosis (unable to exit M phase, reform nuclear envelope, or complete cytokinesis)",
        "groups": [
          [
            "active",
            "stuck",
            "trap",
            "cannot exit",
            "mitosis",
            "cytokinesis"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Ubiquitin-proteasome degradation of Mitotic Cyclin is mandatory to inactivate M-Cdk so the cell can decondense chromosomes, rebuild nuclear envelopes, and complete cytokinesis.",
      "mechanism": "This explains WHY cyclin concentration must oscillate while Cdk enzyme levels remain roughly constant.",
      "clinical": "Reinforces the exact concept tested in MEDF1010 2022-23 Final Exam SAQ1."
    }
  },
  {
    "id": "q_l9_17",
    "topicId": "L9",
    "mode": "drill",
    "type": "compare",
    "highYield": true,
    "source": "09 Slides (pp. 28, 30) · 09 Key Notes (pp. 2, 3)",
    "prompt": "Compare Mitosis vs. Meiosis (number of divisions, chromosome ploidy of daughter cells, and genetic identity).",
    "pairA": "Mitosis",
    "pairB": "Meiosis",
    "fields": [
      {
        "key": "f0",
        "label": "Divisions, Ploidy & Genetic Identity",
        "placeholderA": "1 division → 2 genetically identical diploid (2n) somatic cells...",
        "placeholderB": "2 divisions → 4 genetically unique haploid (n) gametes (crossing over)..."
      }
    ],
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Mitosis: 1 division yielding 2 genetically identical diploid (2n) somatic daughter cells",
        "groups": [
          [
            "1",
            "one",
            "2",
            "diploid",
            "2n",
            "identical"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Meiosis: 2 divisions yielding 4 genetically diverse haploid (n) gametes via crossing over and independent assortment",
        "groups": [
          [
            "2",
            "two",
            "4",
            "haploid",
            "n",
            "gamete",
            "crossing over"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Mitosis produces 2 identical diploid (2n) somatic cells (1 division). Meiosis produces 4 genetically unique haploid (n) gametes (2 divisions with prophase I crossing over).",
      "mechanism": "Nondisjunction during meiosis produces aneuploidies such as Trisomy 21 (Down syndrome).",
      "clinical": "Somatic tissue repair and hematopoiesis rely strictly on mitosis."
    }
  },
  {
    "id": "q_l9_19",
    "topicId": "L9",
    "mode": "drill",
    "type": "fill_blank",
    "highYield": true,
    "source": "09 Slides (pp. 23, 24) · 09 Key Notes (pp. 2, 3)",
    "prompt": "Targeted Recall (L9 Revision Slide 47): Nucleotide chemistry and proofreading terminology.",
    "blanks": [
      {
        "id": "b1",
        "before": "In 'exonuclease', the prefix 'exo-' means removing nucleotides from the",
        "after": "of a DNA strand.",
        "answers": [
          "end",
          "ends",
          "terminus"
        ]
      },
      {
        "id": "b2",
        "before": "DNA strands are antiparallel, held together by hydrogen bonds: A pairs with T via 2 H-bonds, while G pairs with C via",
        "after": "H-bonds.",
        "answers": [
          "3",
          "three"
        ]
      },
      {
        "id": "b3",
        "before": "During the cell cycle, the protein whose cellular level remains roughly constant is",
        "after": ", whereas cyclins oscillate.",
        "answers": [
          "cdk",
          "cyclin-dependent kinase"
        ]
      }
    ],
    "conceptUnits": [],
    "misconceptions": [],
    "model": {
      "core": "'Exo-' means from the end (3'→5' exonuclease removes mismatched terminal nucleotides); G–C has 3 H-bonds (stronger than A–T's 2 H-bonds); Cdk levels remain roughly constant.",
      "mechanism": "GC-rich DNA regions have higher melting temperatures due to 3 H-bonds and stronger base stacking.",
      "clinical": " 'exo' and 'nuclease' on Revision Slide 47."
    }
  },
  {
    "id": "q_l10_07",
    "topicId": "L10",
    "mode": "drill",
    "type": "compare",
    "highYield": true,
    "source": "11 Slides (Cell V) (pp. 10, 12) · 11 Key Notes (Cell V) (p. 1)",
    "prompt": "Discriminate Intracrine vs. Autocrine AND Paracrine vs. Endocrine signaling using exact lecture examples.",
    "pairA": "Intracrine & Autocrine (Same Cell)",
    "pairB": "Paracrine & Endocrine (Other Cells)",
    "fields": [
      {
        "key": "f0",
        "label": "Secretion & Distance",
        "placeholderA": "Intracrine: NO secretion (testosterone); Autocrine: secreted to own surface receptor (cancer growth factors)...",
        "placeholderB": "Paracrine: local nearby cells (VEGF); Endocrine: bloodstream to distant cells (insulin)..."
      }
    ],
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Intracrine acts inside the SAME cell without extracellular release (testosterone); Autocrine secretes ligand to bind own surface receptors (cancer growth factors)",
        "groups": [
          [
            "intracrine",
            "without",
            "not released",
            "testosterone"
          ],
          [
            "autocrine",
            "own",
            "cancer",
            "growth factor"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Paracrine acts on nearby cells in same tissue (VEGF); Endocrine travels via bloodstream to distant targets (insulin)",
        "groups": [
          [
            "paracrine",
            "nearby",
            "vegf"
          ],
          [
            "endocrine",
            "bloodstream",
            "blood",
            "distant",
            "insulin"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Intracrine = acts inside same cell without secretion (testosterone). Autocrine = secreted to bind own receptors (cancer growth factors). Paracrine = nearby cells in same tissue (VEGF). Endocrine = via bloodstream to distant organs (insulin).",
      "mechanism": "Synaptic signaling is a specialized form of paracrine signaling across neuronal synapses (e.g., serotonin).",
      "clinical": "All 7 communication modes appear on Cell V Slides 5–12 and Revision Slide 51."
    }
  },
  {
    "id": "q_l10_08",
    "topicId": "L10",
    "mode": "drill",
    "type": "free_recall",
    "highYield": true,
    "isSaq": false,
    "prereqId": null,
    "source": "11 Slides (Cell V) (pp. 28, 39) · 11 Key Notes (Cell V) (p. 2)",
    "prompt": "Explain how a single adrenaline molecule binding one β-adrenergic GPCR can mobilize millions of glucose molecules from liver glycogen within seconds (Cell V Slides 39–40).",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Each step is catalytic/enzymatic: 1 GPCR activates multiple Gs proteins → multiple adenylyl cyclases → many cAMP molecules → multiple PKA → phosphorylation cascade",
        "groups": [
          [
            "amplif",
            "cascade",
            "multiple",
            "camp",
            "pka",
            "adenylyl cyclase",
            "phosphorylat"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Exponential multiplication at each step produces a massive, rapid cellular response from nanomolar hormone levels",
        "groups": [
          [
            "exponential",
            "rapid",
            "second",
            "nanomolar",
            "small"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Signal amplification occurs because 1 activated GPCR turns on multiple Gs → adenylyl cyclase generates many cAMP → PKA phosphorylates many downstream enzymes, exponentially magnifying the signal in seconds.",
      "mechanism": "Phosphodiesterase (PDE) degrades cAMP to AMP to terminate the signal rapidly when ligand disappears.",
      "clinical": "Caffeine and theophylline inhibit PDE, prolonging cAMP signaling."
    }
  },
  {
    "id": "q_l10_10",
    "topicId": "L10",
    "mode": "apply",
    "type": "free_recall",
    "highYield": true,
    "isSaq": false,
    "prereqId": null,
    "source": "11 Slides (Cell V) (pp. 27, 28) · 11 Key Notes (Cell V) (p. 1)",
    "prompt": "PERTURBATION: A patient takes propranolol, a competitive β-adrenergic receptor ANTAGONIST. Explain how it lowers heart rate (System OFF) and why it is dangerous if the patient also has asthma (L10 + L12 link).",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Antagonist binds β-adrenergic GPCR without activating it, blocking endogenous adrenaline/noradrenaline from turning Gs/cAMP ON → slows heart rate",
        "groups": [
          [
            "antagonist",
            "block",
            "prevent",
            "off",
            "adrenaline",
            "heart rate"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "In asthma, blocking airway smooth muscle β2 receptors prevents bronchodilation and can precipitate severe bronchospasm",
        "groups": [
          [
            "asthma",
            "beta2",
            "β2",
            "bronchoconstrict",
            "bronchospasm",
            "airway"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Propranolol occupies β-adrenergic receptors as an antagonist (System OFF), preventing catecholamine Gs/cAMP activation in the heart (↓HR), but non-selective β2 blockade in airways risks acute bronchospasm in asthmatics.",
      "mechanism": "Cardioselective β1-blockers (e.g., metoprolol) reduce cardiac workload while sparing airway β2 receptors.",
      "clinical": "Integrates Cell V Slides 16–17 (Agonist vs Antagonist) with L12 Acute Asthma."
    }
  },
  {
    "id": "q_l10_11",
    "topicId": "L10",
    "mode": "drill",
    "type": "compare",
    "highYield": true,
    "source": "11 Slides (Cell V) (p. 16) · 11 Key Notes (Cell V) (p. 1)",
    "prompt": "Compare Agonist vs. Antagonist ligands (receptor binding, conformational activation, and endogenous examples).",
    "pairA": "Agonist ('System ON')",
    "pairB": "Antagonist ('System OFF')",
    "fields": [
      {
        "key": "f0",
        "label": "Action on Receptor & Examples",
        "placeholderA": "Binds & induces conformational change activating pathway (hormones, neurotransmitters, albuterol)...",
        "placeholderB": "Binds receptor WITHOUT activating it, blocking agonists (β-blockers, antihistamines)..."
      }
    ],
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Agonists bind and activate receptors (System ON): endogenous hormones, neurotransmitters, growth factors, cytokines, nutrients",
        "groups": [
          [
            "activate",
            "on",
            "hormone",
            "neurotransmitter",
            "albuterol",
            "insulin"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Antagonists bind receptors and prevent activation by agonists (System OFF): e.g., β-blockers, naloxone",
        "groups": [
          [
            "prevent",
            "block",
            "off",
            "inhibit",
            "blocker"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Agonists bind and activate receptors (System ON — e.g., insulin, adrenaline, albuterol). Antagonists bind without activating and block agonist access (System OFF).",
      "mechanism": "Note from Cell V Slide 16: an endogenous agonist activating a Gi-coupled receptor still activates the receptor (ON) even though its downstream effect inhibits adenylyl cyclase.",
      "clinical": "Foundational principle of clinical pharmacology."
    }
  },
  {
    "id": "q_l10_12",
    "topicId": "L10",
    "mode": "drill",
    "type": "sequence",
    "highYield": true,
    "source": "11 Slides (Cell V) (pp. 27, 28) · 11 Key Notes (Cell V) (p. 1)",
    "prompt": "Rank the FOUR major receptor families from FASTEST to SLOWEST cellular response time, AND state each family’s typical timescale.",
    "steps": [
      "Ligand-gated ion channels (ionotropic receptors, e.g., nAChR) — MILLISECONDS.",
      "G-Protein Coupled Receptors (GPCRs, e.g., β-adrenergic receptor) — SECONDS.",
      "Kinase-linked receptors (RTKs, e.g., Insulin & EGF receptors) — MINUTES.",
      "Intracellular / Nuclear receptors (Class I & II, e.g., steroid/vitamin receptors) — HOURS."
    ],
    "whyPlaceholder": "Why do nuclear receptors take hours whereas ionotropic channels act in milliseconds?",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Ion channels directly open an ion pore immediately; nuclear receptors must alter gene transcription and new protein synthesis",
        "groups": [
          [
            "pore",
            "ion",
            "direct"
          ],
          [
            "transcription",
            "gene",
            "protein synthesis"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Speed order: Ionotropic channels (ms) > GPCRs (s) > Kinase-linked RTKs (min) > Nuclear receptors (hours).",
      "mechanism": "Matching receptor speed to physiological need lets neurons fire in ms while steroid hormones remodel tissues over hours.",
      "clinical": "Explicit Learning Outcome #1 on Cell V Slide 2."
    }
  },
  {
    "id": "q_l10_13",
    "topicId": "L10",
    "mode": "apply",
    "type": "free_recall",
    "highYield": true,
    "isSaq": false,
    "prereqId": null,
    "source": "11 Slides (Cell V) (pp. 29, 30) · 11 Key Notes (Cell V) (pp. 1, 2)",
    "prompt": "PERTURBATION: A point mutation in the Epidermal Growth Factor Receptor (EGFR — an RTK) causes it to dimerize and autophosphorylate EVEN WITHOUT EGF ligand. Trace the downstream pathway driving tumor growth.",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Ligand-independent dimerization and tyrosine autophosphorylation keep EGFR constitutively ON",
        "groups": [
          [
            "dimer",
            "autophosphorylat",
            "constitutive",
            "without ligand"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Persistently activates the MAPK/ERK pathway (and PI3K/Akt), driving unchecked cell proliferation and survival (cancer)",
        "groups": [
          [
            "mapk",
            "erk",
            "pi3k",
            "akt",
            "proliferat",
            "cancer"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Constitutive RTK dimerization and tyrosine autophosphorylation lock the MAPK/ERK (proliferation) and PI3K/Akt (survival) cascades permanently ON without growth factor ligand.",
      "mechanism": "Targeted tyrosine kinase inhibitors (TKIs, e.g., osimertinib) block the intracellular ATP-binding kinase domain.",
      "clinical": "EGFR mutations are a major driver of non-small-cell lung cancer, especially in East Asian non-smokers."
    }
  },
  {
    "id": "q_l10_14",
    "topicId": "L10",
    "mode": "drill",
    "type": "fill_blank",
    "highYield": true,
    "source": "11 Slides (Cell V) (pp. 25, 39) · 11 Key Notes (Cell V) (p. 2)",
    "prompt": "Targeted Recall (Cell V Slides 13, 25–26): Core signaling terminology and second messengers.",
    "blanks": [
      {
        "id": "b1",
        "before": "The three universal stages of cell signaling are Reception,",
        "after": ", and Response.",
        "answers": [
          "transduction",
          "signal transduction"
        ]
      },
      {
        "id": "b2",
        "before": "The enzyme activated by Gs to convert ATP into cAMP is",
        "after": ".",
        "answers": [
          "adenylyl cyclase",
          "adenylate cyclase"
        ]
      },
      {
        "id": "b3",
        "before": "The five classic intracellular second messengers listed in Cell V are cAMP, cGMP, Ca2+, DAG, and",
        "after": ".",
        "answers": [
          "ip3",
          "inositol trisphosphate"
        ]
      }
    ],
    "conceptUnits": [],
    "misconceptions": [],
    "model": {
      "core": "Stages: Reception → Transduction → Response. Adenylyl cyclase converts ATP → cAMP. Second messengers: cAMP, cGMP, Ca2+, DAG, IP3.",
      "mechanism": "Second messengers are small non-protein molecules synthesized/released rapidly inside the cell to relay and amplify signals.",
      "clinical": "Nitric oxide (NO) elevates cGMP in vascular smooth muscle to cause vasodilation (mechanism of nitroglycerin in angina)."
    }
  },
  {
    "id": "q_l10_15",
    "topicId": "L10",
    "mode": "drill",
    "type": "free_recall",
    "highYield": true,
    "isSaq": false,
    "prereqId": null,
    "source": "11 Slides (Cell V) (pp. 8, 9) · 11 Key Notes (Cell V) (p. 1)",
    "prompt": "Contrast the TWO subtypes of Juxtacrine signaling from Cell V Slides 8–9 and give the exact physiological example for each.",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Gap junction juxtacrine: direct transfer of ions/small molecules via gap junctions (example: cardiac muscle cells for synchronized heart contraction)",
        "groups": [
          [
            "gap junction",
            "ion",
            "cardiac",
            "heart",
            "synchroniz"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Direct surface cell-to-cell contact: surface protein on one cell binds membrane receptor on adjacent cell (example: T-cell CD40 / CD40 receptor immune activation)",
        "groups": [
          [
            "surface",
            "direct",
            "t cell",
            "cd40",
            "immune"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "(1) Gap junction juxtacrine: cardiac myocytes pass ions directly through gap junctions for synchronized contraction. (2) Direct cell-to-cell surface contact: T-cell CD40 ligand interacts with CD40 receptor on adjacent immune cells.",
      "mechanism": "Requires physical adjacency between signaling and target cells.",
      "clinical": "Both examples are explicitly illustrated on Cell V Slides 8–9."
    }
  },
  {
    "id": "q_l10_17",
    "topicId": "L10",
    "mode": "drill",
    "type": "free_recall",
    "highYield": true,
    "isSaq": false,
    "prereqId": null,
    "source": "11 Slides (Cell V) (p. 34) · 11 Key Notes (Cell V) (p. 2)",
    "prompt": "Name the THREE structural domains of intracellular/nuclear receptors (Cell V Slide 34) and state the function of each.",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Ligand-Binding Domain (LBD): binds specific lipophilic ligand (steroid hormone, fatty acid, vitamin)",
        "groups": [
          [
            "lbd",
            "ligand-binding",
            "ligand binding"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "DNA-Binding Domain (DBD): binds specific DNA promoter/response element sequences",
        "groups": [
          [
            "dbd",
            "dna-binding",
            "dna binding",
            "promoter"
          ]
        ]
      },
      {
        "id": "u2",
        "label": "Transactivation Domain: recruits coactivators or corepressors to modulate gene transcription",
        "groups": [
          [
            "transactivation",
            "coactivator",
            "corepressor",
            "transcription"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Nuclear receptors contain (1) Ligand-Binding Domain (LBD), (2) DNA-Binding Domain (DBD), and (3) Transactivation Domain (recruits coactivators/corepressors).",
      "mechanism": "Because ligands must cross the plasma membrane to reach intracellular receptors, nuclear receptor ligands are hydrophobic (steroids, retinoic acid, calcitriol, thyroid hormone).",
      "clinical": "Directly links L10 nuclear receptors to L11 retinoic acid (Vit A) and calcitriol (Vit D)."
    }
  },
  {
    "id": "q_l10_19",
    "topicId": "L10",
    "mode": "drill",
    "type": "free_recall",
    "highYield": true,
    "isSaq": false,
    "prereqId": null,
    "source": "11 Slides (Cell V) (pp. 21, 24) · 11 Key Notes (Cell V) (pp. 1, 2)",
    "prompt": "What is signaling pathway 'cross-talk' (Cell V Slide 39), and why does a single hormone like adrenaline produce OPPOSITE effects on smooth muscle in airways (relaxation) vs. skin arterioles (constriction)?",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Different tissues express different receptor subtypes (e.g., β2-Gs in airways vs α1-Gq in skin vessels) and intracellular effector networks",
        "groups": [
          [
            "subtype",
            "beta2",
            "alpha1",
            "gs",
            "gq",
            "tissue",
            "effector"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Cross-talk integrates multiple pathways so the final cellular response depends on the cell’s specific context",
        "groups": [
          [
            "cross-talk",
            "context",
            "integrat"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "The same ligand (adrenaline) elicits opposite responses depending on the receptor subtype expressed (β2-Gs → relaxation in airways; α1-Gq → contraction in skin arterioles) and intracellular pathway cross-talk.",
      "mechanism": "Receptors act as 'integrators of information' (Cell V Learning Outcome #3).",
      "clinical": "Explains why adrenaline simultaneously dilates bronchioles and raises blood pressure during anaphylaxis."
    }
  },
  {
    "id": "q_l10_20",
    "topicId": "L10",
    "mode": "drill",
    "type": "fill_blank",
    "highYield": true,
    "source": "11 Slides (Cell V) (pp. 27, 29) · 11 Key Notes (Cell V) (p. 2)",
    "prompt": "Targeted Recall (Cell V Slides 15 & 27–33): Match ligands to their receptor classes.",
    "blanks": [
      {
        "id": "b1",
        "before": "Epinephrine/adrenaline acting on the β-adrenergic receptor couples primarily to the",
        "after": "G-protein.",
        "answers": [
          "gs"
        ]
      },
      {
        "id": "b2",
        "before": "Epidermal Growth Factor (EGF) and Insulin both signal through",
        "after": "receptors.",
        "answers": [
          "kinase-linked",
          "rtk",
          "receptor tyrosine kinase",
          "tyrosine kinase"
        ]
      },
      {
        "id": "b3",
        "before": "Cortisol, estrogen, and testosterone are steroid hormones that bind",
        "after": "nuclear receptors (Class I).",
        "answers": [
          "intracellular",
          "cytoplasmic",
          "class i"
        ]
      }
    ],
    "conceptUnits": [],
    "misconceptions": [],
    "model": {
      "core": "β-adrenergic receptor couples to Gs; EGF & Insulin bind kinase-linked RTKs; steroid hormones bind Class I cytoplasmic nuclear receptors.",
      "mechanism": "Ligand solubility dictates receptor location: hydrophilic ligands use surface receptors; lipophilic ligands cross membranes to nuclear receptors.",
      "clinical": "High-yield summary for rapid MCQ discrimination."
    }
  },
  {
    "id": "q_l11_08",
    "topicId": "L11",
    "mode": "drill",
    "type": "compare",
    "highYield": true,
    "source": "10 Slides (Minerals & Vitamins) (pp. 10, 11) · 10 Key Notes (Minerals & Vitamins) (p. 1)",
    "prompt": "Compare Fat-Soluble Vitamins (A, D, E, K) vs. Water-Soluble Vitamins (C, B-complex) in absorption, storage, and overdose toxicity risk.",
    "pairA": "Fat-Soluble (A, D, E, K)",
    "pairB": "Water-Soluble (C & B-Complex)",
    "fields": [
      {
        "key": "f0",
        "label": "Absorption & Storage",
        "placeholderA": "Require dietary lipids/bile/chylomicrons; stored in liver/adipose...",
        "placeholderB": "Absorbed directly into portal blood; minimal storage (except B12)..."
      },
      {
        "key": "f1",
        "label": "Toxicity Risk",
        "placeholderA": "Higher overdose toxicity risk (especially A & D)...",
        "placeholderB": "Low toxicity — excess generally excreted in urine..."
      }
    ],
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Fat-soluble (A, D, E, K): require lipoprotein/chylomicron absorption, stored in liver/adipose, carry significant hypervitaminosis toxicity risk (A & D)",
        "groups": [
          [
            "a, d, e, k",
            "chylomicron",
            "lipoprotein",
            "liver",
            "stored",
            "toxic"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Water-soluble (C, B-complex): absorbed directly, rarely stored (except B12 in liver), excess excreted in urine (lower toxicity, faster deficiency)",
        "groups": [
          [
            "water",
            "urine",
            "excret",
            "not stored",
            "low toxic"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Fat-soluble (A, D, E, K) need bile/chylomicrons, store in liver/fat, and can reach toxic levels (hypervitaminosis A/D). Water-soluble (C, B1–B12) are excreted in urine (low toxicity, need regular intake; B12 is the exception stored in liver).",
      "mechanism": "Fat malabsorption or lipoprotein disorders specifically cause A, D, E, K deficiencies (Minerals & Vitamins Slide 10).",
      "clinical": "High-yield foundation across Slides 4–22 of lecture."
    }
  },
  {
    "id": "q_l11_09",
    "topicId": "L11",
    "mode": "drill",
    "type": "free_recall",
    "highYield": true,
    "isSaq": false,
    "prereqId": null,
    "source": "10 Slides (Minerals & Vitamins) (p. 6) · 10 Key Notes (Minerals & Vitamins) (p. 1)",
    "prompt": "Distinguish the FOUR retinoid forms of Vitamin A on Slide 6: Retinol, Retinal, Retinoic Acid, and 11-cis Retinal.",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Retinol: storage/transport form (stored as retinyl ester with long-chain fatty acid in liver)",
        "groups": [
          [
            "retinol",
            "stor",
            "ester"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Retinal: oxidized form of retinol",
        "groups": [
          [
            "retinal",
            "oxidiz"
          ]
        ]
      },
      {
        "id": "u2",
        "label": "Retinoic acid: acts on nuclear receptors to regulate epithelial cell differentiation",
        "groups": [
          [
            "retinoic acid",
            "differentiation",
            "epithel",
            "gene"
          ]
        ]
      },
      {
        "id": "u3",
        "label": "11-cis retinal: binds opsin protein to form the visual pigment rhodopsin",
        "groups": [
          [
            "11-cis",
            "rhodopsin",
            "opsin",
            "vision"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Retinol (stored as retinyl ester); Retinal (oxidized retinol); Retinoic acid (epithelial differentiation via nuclear receptors); 11-cis retinal (+ opsin = visual pigment rhodopsin).",
      "mechanism": "Light triggers photochemical isomerization of 11-cis retinal → all-trans retinal in the retina (Slide 8).",
      "clinical": "Explains why Vitamin A deficiency causes BOTH night blindness (11-cis retinal) and corneal keratinization (retinoic acid)."
    }
  },
  {
    "id": "q_l11_10",
    "topicId": "L11",
    "mode": "apply",
    "type": "free_recall",
    "highYield": true,
    "isSaq": false,
    "prereqId": null,
    "source": "10 Slides (Minerals & Vitamins) (p. 16) · 10 Key Notes (Minerals & Vitamins) (p. 2)",
    "prompt": "PERTURBATION: A patient takes massive daily over-the-counter Vitamin D3 supplements (far above the 15–20 μg/day RDA). Trace how excess Calcitriol produces hypercalcemia, muscle weakness, and renal calculi (Slide 16).",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Excess Calcitriol over-induces intestinal Calbindin → excessive Ca2+ absorption → hypercalcemia (high serum Ca2+)",
        "groups": [
          [
            "calcitriol",
            "calbindin",
            "hypercalcemia",
            "high",
            "calcium"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Hypercalcemia causes muscle weakness AND excess urinary Ca2+ (hypercalciuria) precipitates as kidney stones (renal calculi)",
        "groups": [
          [
            "muscle weakness",
            "kidney stone",
            "renal calculi",
            "hypercalciuria"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Excess Vitamin D elevates Calcitriol → excessive intestinal Ca2+ absorption → hypercalcemia (causing muscle weakness) and hypercalciuria (causing kidney stones / renal calculi).",
      "mechanism": "Unlike sunlight-derived cutaneous synthesis (which self-limits), oral supplements bypass skin photoregulation.",
      "clinical": "Directly from Minerals & Vitamins Slide 16."
    }
  },
  {
    "id": "q_l11_11",
    "topicId": "L11",
    "mode": "drill",
    "type": "fill_blank",
    "highYield": true,
    "source": "10 Slides (Minerals & Vitamins) (p. 4) · 10 Key Notes (Minerals & Vitamins) (pp. 1, 2)",
    "prompt": "Targeted Recall (Slide 4): three functional subgroups of the Vitamin B complex.",
    "blanks": [
      {
        "id": "b1",
        "before": "The FIVE energy-releasing B vitamins are B1 (thiamine), B2 (riboflavin), B3 (niacin), B5 (pantothenic acid), and",
        "after": ".",
        "answers": [
          "b7",
          "biotin",
          "vitamin b7"
        ]
      },
      {
        "id": "b2",
        "before": "The TWO hematopoietic B vitamins (deficiency causes macrocytic/megaloblastic anemia) are B9 (folic acid) and",
        "after": ".",
        "answers": [
          "b12",
          "cobalamin",
          "vitamin b12"
        ]
      },
      {
        "id": "b3",
        "before": "The B vitamin classified specifically under amino acid metabolism (transamination coenzyme PLP) is",
        "after": ".",
        "answers": [
          "b6",
          "pyridoxine",
          "vitamin b6"
        ]
      }
    ],
    "conceptUnits": [],
    "misconceptions": [],
    "model": {
      "core": "Energy-releasing: B1, B2, B3, B5, B7. Hematopoietic: B9 (folate), B12 (cobalamin). Amino acid metabolism: B6 (pyridoxine).",
      "mechanism": "Remembering these 3 groups instantly predicts deficiency syndromes.",
      "clinical": "Tested frequently in MEDF1010 MCQs on micronutrient classification."
    }
  },
  {
    "id": "q_l11_12",
    "topicId": "L11",
    "mode": "apply",
    "type": "free_recall",
    "highYield": true,
    "isSaq": false,
    "prereqId": null,
    "source": "10 Slides (Minerals & Vitamins) (pp. 28, 29) · 10 Key Notes (Minerals & Vitamins) (p. 2)",
    "prompt": "CLINICAL APPLICATION: A strict vegan woman plans to become pregnant. (1) Which hematopoietic vitamin is completely absent from plant foods and why is it needed? (2) Which other B vitamin must be supplemented pre-conception to prevent spina bifida and anencephaly?",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Vitamin B12 (cobalamin) is found ONLY in animal foods; required for active bone marrow/intestinal cell division and maintaining THF bioavailability",
        "groups": [
          [
            "b12",
            "cobalamin",
            "animal",
            "thf",
            "division"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Vitamin B9 (folic acid/folate) prevents Neural Tube Defects (spina bifida/meningocele and anencephaly)",
        "groups": [
          [
            "b9",
            "folic acid",
            "folate",
            "neural tube",
            "spina bifida",
            "anencephaly"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Strict vegans need Vitamin B12 (animal sources only; maintains THF bioavailability and marrow cell division) AND periconceptional Vitamin B9 (folic acid) to prevent neural tube defects (spina bifida, anencephaly).",
      "mechanism": "Folate (THF) donates one-carbon units from Ser/Gly/His for purine and pyrimidine DNA synthesis during rapid embryonic neural tube closure.",
      "clinical": "Directly from Slides 26–30 of lecture."
    }
  },
  {
    "id": "q_l11_13",
    "topicId": "L11",
    "mode": "apply",
    "type": "free_recall",
    "highYield": true,
    "isSaq": false,
    "prereqId": null,
    "source": "10 Slides (Minerals & Vitamins) (p. 23) · 10 Key Notes (Minerals & Vitamins) (p. 2)",
    "prompt": "CLINICAL SCENARIO: A patient with chronic alcoholism presents with confusion, ophthalmoplegia, ataxia, and peripheral limb numbness/weakness. (1) Name the deficient vitamin and its active coenzyme form. (2) Name the key metabolic enzyme impaired and both deficiency syndromes (Slide 23).",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Vitamin B1 (thiamine) → active coenzyme Thiamine Pyrophosphate (TPP, charged by ATP)",
        "groups": [
          [
            "b1",
            "thiamine",
            "tpp",
            "thiamine pyrophosphate"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Impairs pyruvate dehydrogenase (energy metabolism), causing Beri-beri (limb numbness/weakness) and Wernicke-Korsakoff syndrome",
        "groups": [
          [
            "pyruvate dehydrogenase",
            "pdh",
            "beri-beri",
            "beriberi",
            "wernicke"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Vitamin B1 (thiamine) forms TPP (coenzyme for pyruvate dehydrogenase). Deficiency causes Beri-beri (numbness/weakness in limbs) and Wernicke-Korsakoff syndrome (impaired B1 absorption in chronic alcoholism).",
      "mechanism": "Always administer IV thiamine BEFORE IV glucose in malnourished alcoholic patients to avoid precipitating acute Wernicke encephalopathy.",
      "clinical": "Directly from Minerals & Vitamins Slide 23."
    }
  },
  {
    "id": "q_l11_14",
    "topicId": "L11",
    "mode": "drill",
    "type": "free_recall",
    "highYield": true,
    "isSaq": false,
    "prereqId": null,
    "source": "10 Slides (Minerals & Vitamins) (p. 35) · 10 Key Notes (Minerals & Vitamins) (pp. 2, 3)",
    "prompt": "Explain the exact biochemical role of Vitamin C (ascorbic acid) in plant (non-heme) iron absorption in the duodenum (Slide 35) AND why Vitamin C deficiency contributes to microcytic anemia.",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Vitamin C acts as coenzyme/reducing agent for duodenal cytochrome b to reduce plant non-heme Fe3+ into absorbable Fe2+",
        "groups": [
          [
            "cytochrome b",
            "fe3+",
            "fe2+",
            "reduc",
            "non-heme"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Fe2+ enters enterocytes via the divalent metal transporter (DMT); without Vitamin C, iron absorption drops → impaired hemoglobin synthesis (microcytic anemia)",
        "groups": [
          [
            "dmt",
            "divalent metal transporter",
            "microcytic",
            "hemoglobin"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Vitamin C serves as coenzyme for duodenal cytochrome b, reducing dietary non-heme Fe3+ to Fe2+ so it can enter enterocytes via DMT. Deficiency impairs iron absorption and hemoglobin synthesis (microcytic anemia).",
      "mechanism": "DMT also transports copper (Cu), magnesium (Mg), and zinc (Zn) ions (Slide 35 remark).",
      "clinical": "Drinking orange juice (Vitamin C) with iron tablets measurably boosts non-heme iron absorption."
    }
  },
  {
    "id": "q_l11_15",
    "topicId": "L11",
    "mode": "drill",
    "type": "fill_blank",
    "highYield": true,
    "source": "10 Slides (Minerals & Vitamins) (pp. 34, 36) · 10 Key Notes (Minerals & Vitamins) (p. 3)",
    "prompt": "Targeted Recall (Slides 33–38): Iron proteins, oxidation states, and clinical thresholds.",
    "blanks": [
      {
        "id": "b1",
        "before": "Inside enterocytes and liver, iron is stored safely in the Fe3+ state bound to the cytosolic protein",
        "after": ".",
        "answers": [
          "ferritin"
        ]
      },
      {
        "id": "b2",
        "before": "Iron exits enterocytes into blood as Fe2+ via the basolateral transporter",
        "after": ", is oxidized by ferroxidase, and binds plasma transferrin as Fe3+.",
        "answers": [
          "ferroportin"
        ]
      },
      {
        "id": "b3",
        "before": "Iron deficiency (microcytic anemia) is indicated by transferrin saturation below",
        "after": "%, whereas iron overload exceeds 50%.",
        "answers": [
          "20",
          "20%"
        ]
      }
    ],
    "conceptUnits": [],
    "misconceptions": [],
    "model": {
      "core": "Intracellular iron storage = Ferritin (Fe3+); basolateral export = Ferroportin (Fe2+); plasma carrier = Transferrin (Fe3+). Deficiency: transferrin saturation <20%; Overload: >50%.",
      "mechanism": "~90% of daily iron is recycled from senescent RBCs by splenic macrophages; only ~10% comes from diet.",
      "clinical": "Direct clinical thresholds from Slide 38."
    }
  },
  {
    "id": "q_l11_16",
    "topicId": "L11",
    "mode": "apply",
    "type": "free_recall",
    "highYield": true,
    "isSaq": false,
    "prereqId": null,
    "source": "10 Slides (Minerals & Vitamins) (p. 38) · 10 Key Notes (Minerals & Vitamins) (p. 3)",
    "prompt": "PERTURBATION: A patient inherits a loss-of-function mutation in the liver HAMP gene encoding Hepcidin. Trace what happens to basolateral Ferroportin, intestinal iron absorption, transferrin saturation, and target organs (Slides 37–38).",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Without Hepcidin, basolateral Ferroportin is NOT degraded in lysosomes → continuous unregulated iron export into plasma",
        "groups": [
          [
            "ferroportin",
            "not degraded",
            "unregulated",
            "continuous",
            "absorption"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Transferrin saturation rises >50% (primary iron overload), depositing toxic iron in Liver, Heart, and Pancreas/Endocrine organs",
        "groups": [
          [
            "50",
            "overload",
            "liver",
            "heart",
            "pancreas",
            "endocrine"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Loss of hepatic hepcidin prevents lysosomal degradation of ferroportin, causing uncontrolled iron absorption (>50% transferrin saturation) and toxic deposition in liver (cirrhosis), heart (cardiomyopathy), and pancreas (diabetes).",
      "mechanism": "Treated by regular therapeutic phlebotomy (removing RBCs forces bone marrow to consume excess stored iron).",
      "clinical": "Directly from Minerals & Vitamins Slides 37–38."
    }
  },
  {
    "id": "q_l11_17",
    "topicId": "L11",
    "mode": "apply",
    "type": "free_recall",
    "highYield": true,
    "isSaq": false,
    "prereqId": null,
    "source": "10 Slides (Minerals & Vitamins) (p. 18) · 10 Key Notes (Minerals & Vitamins) (p. 2)",
    "prompt": "PERTURBATION: A hospitalized patient on prolonged broad-spectrum antibiotics develops easy bruising and prolonged clotting time. Explain the micronutrient mechanism linking gut flora to hepatic coagulation factors (Slides 17–20).",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Antibiotics wipe out intestinal bacteria that synthesize Vitamin K2 (menaquinone-4)",
        "groups": [
          [
            "antibiotic",
            "bacteria",
            "k2",
            "menaquinone"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Vitamin K deficiency impairs hepatic γ-glutamyl carboxylation of clotting factors II, VII, IX, and X → bleeding tendency",
        "groups": [
          [
            "ii, vii, ix, x",
            "ii",
            "carboxylat",
            "clotting",
            "bleed"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Broad-spectrum antibiotics deplete intestinal bacteria producing Vitamin K2, impairing hepatic γ-glutamyl carboxylation of factors II, VII, IX, and X and causing coagulopathy.",
      "mechanism": "Similar mechanism to sterile newborn intestines requiring an IM Vitamin K shot.",
      "clinical": "Directly from Minerals & Vitamins Slides 17 & 20."
    }
  },
  {
    "id": "q_l11_18",
    "topicId": "L11",
    "mode": "drill",
    "type": "compare",
    "highYield": true,
    "source": "10 Slides (Minerals & Vitamins) (pp. 10, 11) · 10 Key Notes (Minerals & Vitamins) (p. 1)",
    "prompt": "Compare Hypovitaminosis A vs. Hypervitaminosis A (causes and exact clinical signs on Slides 10–11).",
    "pairA": "Hypovitaminosis A (Deficiency)",
    "pairB": "Hypervitaminosis A (Toxicity)",
    "fields": [
      {
        "key": "f0",
        "label": "Causes & Clinical Signs",
        "placeholderA": "Inadequate diet or lipoprotein malabsorption; night blindness (nyctalopia) & corneal keratinization...",
        "placeholderB": "Excessive supplements (>700/900 μg RDA); hair loss, dry skin, hepatomegaly, teratogenesis..."
      }
    ],
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Hypovitaminosis A: dietary/lipoprotein malabsorption → night blindness (nyctalopia) and corneal keratinization leading to vision loss",
        "groups": [
          [
            "night blindness",
            "nyctalopia",
            "cornea",
            "keratin"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Hypervitaminosis A: excessive supplements → hair loss (unhealthy follicle), dry skin, hepatomegaly (liver toxicity), and teratogenesis",
        "groups": [
          [
            "hair loss",
            "dry skin",
            "hepatomegaly",
            "liver",
            "teratogen"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Deficiency: night blindness (nyctalopia) + abnormal keratinization of cornea. Toxicity: hair loss, dry skin, hepatomegaly, and teratogenesis (fetal defects). Adult RDA: 700 μg (female) / 900 μg (male).",
      "mechanism": "Both deficiency and excess disrupt epithelial keratin regulation via retinoic acid signaling.",
      "clinical": "Isotretinoin (oral retinoid for acne) is strictly contraindicated in pregnancy due to teratogenesis."
    }
  },
  {
    "id": "q_l11_19",
    "topicId": "L11",
    "mode": "drill",
    "type": "fill_blank",
    "highYield": true,
    "source": "10 Slides (Minerals & Vitamins) (p. 14) · 10 Key Notes (Minerals & Vitamins) (p. 1)",
    "prompt": "Targeted Recall (Slides 4, 12–15, 33): Vitamin D forms and biological roles of iron.",
    "blanks": [
      {
        "id": "b1",
        "before": "Plant-derived Vitamin D2 is ergocalciferol, whereas animal/sunlight-derived Vitamin D3 is",
        "after": ".",
        "answers": [
          "cholecalciferol"
        ]
      },
      {
        "id": "b2",
        "before": "In the small intestine, active Calcitriol binds an intracellular receptor to induce synthesis of the Ca2+-binding protein",
        "after": ".",
        "answers": [
          "calbindin"
        ]
      },
      {
        "id": "b3",
        "before": "Iron functions in heme proteins (hemoglobin, myoglobin, ETC Complex III) and non-heme iron-sulfur proteins in ETC",
        "after": ".",
        "answers": [
          "complex i",
          "complex 1",
          "i"
        ]
      }
    ],
    "conceptUnits": [],
    "misconceptions": [],
    "model": {
      "core": "D3 = cholecalciferol; Calcitriol induces intestinal Calbindin (↑Ca2+ absorption) & osteoblast mineralization; Iron serves in heme (Hb, myoglobin, ETC Complex III) and iron-sulfur proteins (ETC Complex I).",
      "mechanism": "Rickets results from continued collagen matrix formation with incomplete Ca2+ salt mineralization (soft, pliable bones).",
      "clinical": "Directly from Slides 12–15 and 33."
    }
  },
  {
    "id": "q_l11_20",
    "topicId": "L11",
    "mode": "drill",
    "type": "free_recall",
    "highYield": true,
    "isSaq": false,
    "prereqId": null,
    "source": "10 Slides (Minerals & Vitamins) (p. 26) · 10 Key Notes (Minerals & Vitamins) (p. 2)",
    "prompt": "State the active reduced coenzyme form of Vitamin B9, name the three amino acid one-carbon donors (Slide 26), and state what biosynthetic pathways depend on it.",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Reduced coenzyme form is Tetrahydrofolate (THF)",
        "groups": [
          [
            "thf",
            "tetrahydrofolate"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Receives one-carbon units from Serine, Glycine, and Histidine for amino acid synthesis AND purine & pyrimidine (DNA) synthesis",
        "groups": [
          [
            "serine",
            "glycine",
            "histidine"
          ],
          [
            "purine",
            "pyrimidine",
            "dna"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Folic acid is reduced to Tetrahydrofolate (THF), which accepts one-carbon units from Serine, Glycine, and Histidine to drive amino acid synthesis and purine/pyrimidine synthesis.",
      "mechanism": "Explains why folate deficiency stalls rapidly dividing bone marrow erythroblasts (megaloblasts) and embryonic neural tubes.",
      "clinical": "Methotrexate inhibits dihydrofolate reductase (blocking THF regeneration) as an anticancer/immunosuppressive drug."
    }
  },
  {
    "id": "q_l12_09",
    "topicId": "L12",
    "mode": "drill",
    "type": "free_recall",
    "highYield": true,
    "isSaq": false,
    "prereqId": null,
    "source": "12 Slides (Hematology & Immunology) (p. 7) · 12 Key Notes (p. 1)",
    "prompt": "State the exact percentage composition of blood plasma (water vs. proteins) and name the THREE major plasma proteins with one primary function each (Key Notes p. 1).",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Plasma is ~55% of whole blood, consisting of ~90–92% water and ~7–8% plasma proteins (plus electrolytes, gases, nutrients, wastes, hormones, vitamins)",
        "groups": [
          [
            "55",
            "90",
            "92",
            "7",
            "8",
            "water"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Three major plasma proteins: Albumin (osmotic pressure/transport), Globulins (antibodies/transport), and Fibrinogen (blood clotting/fibrin precursor)",
        "groups": [
          [
            "albumin"
          ],
          [
            "globulin"
          ],
          [
            "fibrinogen"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Plasma (~55% of whole blood) is 90–92% water and 7–8% plasma proteins: Albumin (oncotic pressure & carrier), Globulins (immunoglobulins & carriers), and Fibrinogen (clotting precursor).",
      "mechanism": "Serum = plasma MINUS fibrinogen/clotting factors (obtained after blood clots).",
      "clinical": "Hypoalbuminemia (liver failure or nephrotic syndrome) lowers plasma oncotic pressure, causing pitting edema."
    }
  },
  {
    "id": "q_l12_10",
    "topicId": "L12",
    "mode": "drill",
    "type": "free_recall",
    "highYield": true,
    "isSaq": false,
    "prereqId": null,
    "source": "12 Slides (Hematology & Immunology) (pp. 20, 22) · 12 Key Notes (p. 3)",
    "prompt": "Break down Step 2 of Hemostasis (Platelet Plug Formation) into its THREE sequential sub-steps and name the bridging protein.",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "1. Platelet Adhesion: platelets adhere to exposed collagen bridged by von Willebrand factor (vWF)",
        "groups": [
          [
            "adhesion",
            "collagen",
            "vwf",
            "von willebrand"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "2. Platelet Activation: platelets develop spiked processes and become stickier",
        "groups": [
          [
            "activation",
            "adp",
            "serotonin",
            "thromboxane",
            "txa2"
          ]
        ]
      },
      {
        "id": "u2",
        "label": "3. Platelet Aggregation: ADP recruits additional platelets; TXA2 and serotonin enhance aggregation and vascular spasm",
        "groups": [
          [
            "aggregation",
            "recruit",
            "spasm"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "(1) Adhesion: vWF bridges platelets to exposed collagen. (2) Activation: platelets sprout spikes and release ADP, serotonin, TXA2. (3) Aggregation: ADP recruits more platelets while TXA2 & serotonin amplify aggregation and vasoconstriction.",
      "mechanism": "Positive feedback rapidly builds a temporary primary hemostatic plug before fibrin coagulation locks it in place.",
      "clinical": "von Willebrand disease (vWF deficiency) impairs platelet adhesion, causing mucocutaneous bleeding (nosebleeds, menorrhagia)."
    }
  },
  {
    "id": "q_l12_11",
    "topicId": "L12",
    "mode": "apply",
    "type": "free_recall",
    "highYield": true,
    "isSaq": false,
    "prereqId": null,
    "source": "12 Slides (Hematology & Immunology) (p. 20) · 12 Key Notes (p. 3)",
    "prompt": "PERTURBATION: A patient has congenital von Willebrand factor (vWF) deficiency. Which exact sub-step of hemostasis fails first, and why does bleeding time prolong despite normal platelet count?",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Platelet ADHESION fails because vWF cannot bridge platelets to exposed subendothelial collagen",
        "groups": [
          [
            "adhesion",
            "bridge",
            "collagen",
            "vwf"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Without initial adhesion, platelet plug formation (primary hemostasis) is impaired even though platelet count is normal",
        "groups": [
          [
            "plug",
            "primary hemostasis",
            "normal count",
            "bleed"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Without vWF to bridge platelets to exposed collagen, platelet adhesion fails, delaying primary platelet plug formation and prolonging bleeding time despite a normal platelet count.",
      "mechanism": "vWF also stabilizes coagulation Factor VIII in plasma.",
      "clinical": "Directly applies Key Notes p. 3."
    }
  },
  {
    "id": "q_l12_12",
    "topicId": "L12",
    "mode": "apply",
    "type": "free_recall",
    "highYield": true,
    "isSaq": false,
    "prereqId": null,
    "source": "12 Slides (Hematology & Immunology) (pp. 11, 14) · 12 Key Notes (pp. 2, 5)",
    "prompt": "CLINICAL SCENARIO: An Rh-negative mother gives birth to an Rh-positive first baby without prophylaxis, then becomes pregnant with a second Rh-positive fetus. Trace the immune mechanism endangering the second fetus (linking Rh D + IgG placenta crossing).",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "First delivery exposes Rh-negative mother to fetal Rh+ (D-antigen) RBCs, sensitizing her to produce anti-D IgG antibodies",
        "groups": [
          [
            "sensitiz",
            "first",
            "anti-d",
            "d antigen",
            "igg"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "In the second pregnancy, maternal anti-D IgG (the ONLY antibody class crossing the placenta) enters fetal circulation and destroys fetal Rh+ RBCs",
        "groups": [
          [
            "placenta",
            "cross",
            "second",
            "hemolysis",
            "destroy",
            "fetal"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Exposure to fetal Rh+ RBCs during the first birth stimulates maternal anti-D production. Because IgG is the only immunoglobulin crossing the placenta (Key Notes p. 5), maternal anti-D IgG crosses in the second pregnancy and hemolyzes fetal Rh+ erythrocytes.",
      "mechanism": "Giving anti-D immunoglobulin (RhoGAM) clears fetal Rh+ RBCs before the mother’s immune system is sensitized.",
      "clinical": "High-yield integration of Rh(D) sensitization (p. 2) and IgG placental transfer (p. 5)."
    }
  },
  {
    "id": "q_l12_13",
    "topicId": "L12",
    "mode": "drill",
    "type": "compare",
    "highYield": true,
    "source": "12 Slides (Hematology & Immunology) (pp. 24, 25) · 12 Key Notes (p. 4)",
    "prompt": "Compare Coagulation vs. Fibrinolysis (primary protein/enzyme and physiological purpose).",
    "pairA": "Coagulation",
    "pairB": "Fibrinolysis",
    "fields": [
      {
        "key": "f0",
        "label": "Key Molecule & Physiological Role",
        "placeholderA": "Fibrin strands reinforce platelet plug, converting liquid blood into a gel...",
        "placeholderB": "Plasmin degrades fibrin clot after repair, limiting clot size & preventing vessel blockage..."
      }
    ],
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Coagulation reinforces the platelet plug with fibrin strands, turning blood from liquid to gel",
        "groups": [
          [
            "fibrin",
            "reinforce",
            "gel",
            "clot"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Fibrinolysis uses plasmin to degrade fibrin once no longer needed, limiting clot size, preventing occlusion, and aiding tissue repair",
        "groups": [
          [
            "plasmin",
            "degrade",
            "remove",
            "limit",
            "repair"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Coagulation weaves fibrin strands around the platelet plug (liquid → gel). Fibrinolysis uses plasmin to dissolve fibrin once healing occurs, preventing pathological vessel occlusion.",
      "mechanism": "Elevated D-dimer in DVT (p. 4) is a fibrin degradation fragment generated by plasmin.",
      "clinical": "Catheter-directed thrombolysis delivers plasminogen activators to dissolve large DVT clots."
    }
  },
  {
    "id": "q_l12_14",
    "topicId": "L12",
    "mode": "drill",
    "type": "fill_blank",
    "highYield": true,
    "source": "12 Slides (Hematology & Immunology) (p. 39) · 12 Key Notes (p. 4)",
    "prompt": "Targeted Recall (Key Notes pp. 4–5): First-line barriers, leukocytes, and IgG.",
    "blanks": [
      {
        "id": "b1",
        "before": "Innate immunity’s first line of defense includes physical/chemical barriers such as skin, mucous membranes, airway cilia, gastric acid, and antimicrobial",
        "after": "in tears, saliva, and sweat.",
        "answers": [
          "enzymes",
          "lysozyme"
        ]
      },
      {
        "id": "b2",
        "before": "Cell-mediated adaptive immunity is mediated by",
        "after": ", whereas antibody-mediated immunity is mediated by B lymphocytes and plasma cells.",
        "answers": [
          "t lymphocytes",
          "t cells",
          "t-cells"
        ]
      },
      {
        "id": "b3",
        "before": "The Y-shaped immunoglobulin that is most abundant in circulating blood and the ONLY class crossing the placenta is",
        "after": ".",
        "answers": [
          "igg"
        ]
      }
    ],
    "conceptUnits": [],
    "misconceptions": [],
    "model": {
      "core": "1st line = skin, mucosa, cilia, gastric acid, enzymes in tears/saliva/sweat. Adaptive = T lymphocytes (cell-mediated) & B/plasma cells (antibody-mediated). IgG = most abundant & only placental-crossing class.",
      "mechanism": "Platelets are cell fragments (not complete cells) derived from bone marrow megakaryocytes.",
      "clinical": "Directly from Key Notes pp. 1, 4–5."
    }
  },
  {
    "id": "q_l12_15",
    "topicId": "L12",
    "mode": "apply",
    "type": "free_recall",
    "highYield": true,
    "isSaq": false,
    "prereqId": null,
    "source": "12 Slides (Hematology & Immunology) (pp. 11, 12) · 12 Key Notes (pp. 2, 3)",
    "prompt": "CLINICAL PROTOCOL: A trauma patient needs packed RBCs urgently. List the THREE pretransfusion testing components required for safe transfusion (Key Notes p. 3) and explain what happens if recipient anti-B binds donor B antigens.",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "1. Blood typing (donor & recipient ABO + Rh), 2. Cross-matching (recipient plasma + donor RBCs), 3. Additional donor testing for infections & clinically significant antibodies",
        "groups": [
          [
            "typing",
            "abo",
            "rh"
          ],
          [
            "cross-match",
            "crossmatch"
          ],
          [
            "infection",
            "antibodies"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Incompatible binding triggers an acute hemolytic transfusion reaction and rapid destruction of donor erythrocytes",
        "groups": [
          [
            "acute hemolytic",
            "hemolytic transfusion",
            "destruction",
            "lysis"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Safe transfusion requires: (1) ABO & Rh blood typing, (2) Cross-matching (recipient plasma + donor RBCs), and (3) Donor screening for infections & significant antibodies. Incompatibility causes acute hemolytic transfusion reaction.",
      "mechanism": "Cross-matching catches unexpected non-ABO antibodies that simple typing misses.",
      "clinical": "Directly from Key Notes pp. 2–3."
    }
  },
  {
    "id": "q_l12_16",
    "topicId": "L12",
    "mode": "drill",
    "type": "compare",
    "highYield": true,
    "source": "12 Slides (Hematology & Immunology) (p. 40) · 12 Key Notes (p. 4)",
    "prompt": "Discriminate the three 2nd-line Innate Leukocytes (Key Notes p. 4): Neutrophils, Macrophages, and Natural Killer (NK) Cells.",
    "pairA": "Neutrophils & Macrophages (Phagocytes)",
    "pairB": "Natural Killer (NK) Cells",
    "fields": [
      {
        "key": "f0",
        "label": "Target & Killing Mechanism",
        "placeholderA": "Neutrophils: first at bacterial/fungal sites (phagocytosis); Macrophages: engulf pathogens & cellular debris...",
        "placeholderB": "Induce APOPTOSIS in virus-infected and cancerous cells..."
      }
    ],
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Neutrophils arrive first at bacterial/fungal infections and phagocytose; Macrophages engulf/digest pathogens and cellular debris",
        "groups": [
          [
            "neutrophil",
            "first",
            "bacterial",
            "fungal"
          ],
          [
            "macrophage",
            "debris",
            "phagocyt"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "NK cells induce apoptosis in virus-infected and cancerous cells",
        "groups": [
          [
            "nk",
            "natural killer",
            "apoptosis",
            "virus",
            "cancer"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Neutrophils: first responders to bacterial/fungal sites (phagocytosis). Macrophages: engulf/digest pathogens and debris. NK cells: induce apoptosis in virus-infected and cancerous cells.",
      "mechanism": "All three belong to the rapid, non-memory innate immune second line of defense.",
      "clinical": "Links L12 NK-cell killing directly to L9 programmed cell death (apoptosis)."
    }
  },
  {
    "id": "q_l12_17",
    "topicId": "L12",
    "mode": "drill",
    "type": "free_recall",
    "highYield": true,
    "isSaq": false,
    "prereqId": null,
    "source": "12 Slides (Hematology & Immunology) (p. 19) · 12 Key Notes (p. 3)",
    "prompt": "Explain Step 1 of Hemostasis (Vascular Spasm): when it occurs, which vasoconstrictor drives it, and how it limits blood loss.",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Occurs IMMEDIATELY after vascular injury",
        "groups": [
          [
            "immediate",
            "instant",
            "first"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Vasoconstrictors such as endothelin stimulate vascular smooth muscle contraction, narrowing the damaged vessel lumen to reduce blood flow",
        "groups": [
          [
            "endothelin",
            "smooth muscle",
            "contraction",
            "vasoconstrict",
            "narrow",
            "reduce"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Vascular spasm occurs immediately upon vessel injury; vasoconstrictors such as endothelin trigger smooth muscle contraction to narrow the vessel and curb hemorrhage.",
      "mechanism": "Later, platelet-derived serotonin and thromboxane A2 reinforce vascular spasm during Step 2.",
      "clinical": "Directly from Key Notes p. 3."
    }
  },
  {
    "id": "q_l12_18",
    "topicId": "L12",
    "mode": "apply",
    "type": "free_recall",
    "highYield": true,
    "isSaq": false,
    "prereqId": null,
    "source": "12 Slides (Hematology & Immunology) (pp. 49, 51) · 12 Key Notes (p. 5)",
    "prompt": "CLINICAL APPLICATION: Define Allergy (Key Notes p. 5) and explain why an acute asthma attack can become life-threatening yet is classified as REVERSIBLE.",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Allergy is an excessive immune response to normally harmless environmental substances (allergens)",
        "groups": [
          [
            "excessive",
            "immune",
            "harmless",
            "allergen"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Acute asthma causes rapid worsening of airway inflammation and obstruction (life-threatening hypoxia), reversible with bronchodilators (β2-agonists like albuterol)",
        "groups": [
          [
            "inflammation",
            "obstruction",
            "reversible",
            "bronchodilat",
            "albuterol",
            "beta2"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Allergy = excessive immune response to harmless allergens. Acute asthma = short-term worsening of airway inflammation and obstruction that can be life-threatening, yet reverses with β2-adrenergic agonists (albuterol) relaxing airway smooth muscle.",
      "mechanism": "Diagnosis is confirmed by spirometry and bronchodilator-responsiveness testing.",
      "clinical": "Directly from Key Notes p. 5."
    }
  },
  {
    "id": "q_l12_19",
    "topicId": "L12",
    "mode": "drill",
    "type": "fill_blank",
    "highYield": true,
    "source": "12 Slides (Hematology & Immunology) (p. 30) · 12 Key Notes (p. 4)",
    "prompt": "Targeted Recall (Key Notes pp. 1 & 4): Solid blood elements and DVT management.",
    "blanks": [
      {
        "id": "b1",
        "before": "The three formed/solid elements of blood are erythrocytes, leukocytes, and",
        "after": "(which are cell fragments rather than complete cells).",
        "answers": [
          "platelets",
          "thrombocytes"
        ]
      },
      {
        "id": "b2",
        "before": "The blood test detecting fibrin breakdown products used alongside venous ultrasound to diagnose DVT is the",
        "after": "test.",
        "answers": [
          "d-dimer",
          "d dimer"
        ]
      },
      {
        "id": "b3",
        "before": "Two oral anticoagulants cited in Key Notes for treating DVT are warfarin and",
        "after": ".",
        "answers": [
          "rivaroxaban"
        ]
      }
    ],
    "conceptUnits": [],
    "misconceptions": [],
    "model": {
      "core": "Formed elements: erythrocytes, leukocytes, and platelets (cell fragments). DVT diagnostics: D-dimer + lower-extremity venous ultrasound. Anticoagulants: rivaroxaban or warfarin.",
      "mechanism": "Rivaroxaban directly inhibits Factor Xa, whereas warfarin inhibits hepatic VKOR (L11).",
      "clinical": "Integrates L11 Vitamin K/Warfarin with L12 DVT management."
    }
  },
  {
    "id": "q_l12_20",
    "topicId": "L12",
    "mode": "apply",
    "type": "free_recall",
    "highYield": true,
    "isSaq": false,
    "prereqId": null,
    "source": "12 Slides (Hematology & Immunology) (pp. 11, 14) · 12 Key Notes (p. 2)",
    "prompt": "PERTURBATION: A Group B, Rh-positive patient is mistakenly transfused with Group A, Rh-positive RBCs. Identify the exact antigen-antibody reaction that occurs and explain why Group O RBCs would have been safe instead.",
    "placeholder": "Explain clearly from memory (mechanism, key molecules, and causal link)...",
    "conceptUnits": [
      {
        "id": "u0",
        "label": "Group B recipient carries anti-A antibodies in plasma, which bind A antigens on donor Group A RBCs → acute hemolytic transfusion reaction",
        "groups": [
          [
            "anti-a",
            "anti a"
          ],
          [
            "a antigen",
            "antigen a",
            "hemolytic"
          ]
        ]
      },
      {
        "id": "u1",
        "label": "Group O RBCs lack both A and B surface antigens, so recipient anti-A antibodies have nothing to bind",
        "groups": [
          [
            "group o",
            "no antigen",
            "neither",
            "lack"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Group B plasma contains anti-A antibodies that attack donor Group A RBCs (acute hemolytic transfusion reaction). Group O RBCs lack A and B antigens, so Group B recipients can safely receive Group B or O RBCs.",
      "mechanism": "Remember: for RBC transfusion, always check RECIPIENT antibodies vs. DONOR RBC antigens.",
      "clinical": "High-yield ABO compatibility logic from Key Notes p. 2."
    }
  },
  {
    "id": "L1_p3_01",
    "topicId": "L1",
    "mode": "drill",
    "bloom": "L1",
    "type": "fill_blank",
    "title": "Physiological Bicarbonate-to-Carbonic Acid Ratio",
    "source": "01 Slides (p. 24) · 01 Key Notes (p. 1)",
    "highYield": true,
    "isSaq": false,
    "prompt": "At normal arterial blood pH 7.4 (pKa of H₂CO₃ = 6.1), the physiological ratio of [H₂CO₃/dissolved CO₂] to [HCO₃⁻] is ___ : ___, which provides strong buffering capacity against metabolic ___ loads.",
    "blanks": [
      {
        "label": "H₂CO₃/CO₂ part",
        "answers": [
          "1"
        ]
      },
      {
        "label": "HCO₃⁻ part",
        "answers": [
          "20"
        ]
      },
      {
        "label": "Buffered load",
        "answers": [
          "acid",
          "h+",
          "proton",
          "acidic"
        ]
      }
    ],
    "model": {
      "core": "The normal ratio of [H₂CO₃/CO₂] : [HCO₃⁻] is 1 : 20 (or [HCO₃⁻]/[H₂CO₃] = 20:1). From Henderson-Hasselbalch: pH = 6.1 + log10(20) = 6.1 + 1.3 = 7.4.",
      "mechanism": "Having 20-fold more conjugate base (HCO₃⁻) than acid (H₂CO₃) is biologically ideal because cellular metabolism constantly produces nonvolatile acids (lactate, ketoacids, H₂SO₄).",
      "clinical": "Direct Midterm 26-27 Q1! Always check the order asked in the stem: H₂CO₃:HCO₃⁻ is 1:20, whereas HCO₃⁻:H₂CO₃ is 20:1."
    }
  },
  {
    "id": "L1_p3_03",
    "topicId": "L1",
    "mode": "drill",
    "bloom": "L2",
    "type": "free_recall",
    "title": "Why Water Is an Exceptional Biological Solvent",
    "source": "01 Slides (p. 20) · 01 Key Notes (p. 1)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Explain how water's molecular geometry and dipole moment allow it to dissolve ionic salts (like NaCl) and polar biomolecules while driving nonpolar molecules to aggregate.",
    "rubric": [
      {
        "label": "Polar bent geometry / partial charges (δ-, δ+)",
        "groups": [
          [
            "polar",
            "dipole",
            "bent",
            "partial",
            "electronegative"
          ]
        ]
      },
      {
        "label": "Hydration shells shield ionic/polar interactions",
        "groups": [
          [
            "hydration",
            "shell",
            "solvat",
            "hydrogen bond",
            "shield"
          ]
        ]
      },
      {
        "label": "Hydrophobic effect driven by water entropy",
        "groups": [
          [
            "hydrophobic",
            "entropy",
            "cluster",
            "aggregat",
            "clathrate",
            "cage"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Water's bent shape (104.5°) and strongly electronegative oxygen create a permanent dipole that forms electrostatic hydration shells around ions and H-bonds with polar solutes.",
      "mechanism": "Nonpolar solutes force surrounding water into ordered cages (low entropy); clustering nonpolar groups minimizes surface area and releases ordered water, increasing entropy (the hydrophobic effect).",
      "clinical": "The hydrophobic effect is the primary thermodynamic driver of lipid bilayer self-assembly and globular protein folding."
    }
  },
  {
    "id": "L1_p3_04",
    "topicId": "L1",
    "mode": "drill",
    "bloom": "L2",
    "type": "compare",
    "title": "Covalent vs. Non-Covalent Interactions in Biomolecules",
    "source": "01 Slides (pp. 19, 51) · 01 Key Notes (p. 1)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Compare covalent bonds with the three main non-covalent forces stabilizing macromolecular structure.",
    "rows": [
      {
        "feature": "Bond energy (kJ/mol) & reversibility",
        "expected": [
          "covalent",
          "strong",
          "200",
          "400",
          "non-covalent",
          "weak",
          "reversible",
          "4",
          "20"
        ]
      },
      {
        "feature": "Hydrogen bond donor/acceptor requirement",
        "expected": [
          "h",
          "hydrogen",
          "n",
          "o",
          "electronegative",
          "lone pair"
        ]
      },
      {
        "feature": "Effect of high salt or pH shift on ionic (salt bridge) bonds",
        "expected": [
          "disrupt",
          "shield",
          "weaken",
          "screen",
          "ion",
          "charge"
        ]
      }
    ],
    "model": {
      "core": "Covalent bonds (~200–400 kJ/mol) maintain primary molecular integrity; individual non-covalent bonds (~4–20 kJ/mol) are weak and reversible, but act cooperatively to stabilize 3D structure.",
      "mechanism": "Ionic salt bridges are weakened in high-ionic-strength solutions due to electrostatic shielding and disrupted if pH alters side-chain ionization.",
      "clinical": "Drug-receptor binding relies overwhelmingly on complementary non-covalent interactions (H-bonds, ionic, hydrophobic, van der Waals) so signaling can turn off."
    }
  },
  {
    "id": "L1_p3_05",
    "topicId": "L1",
    "mode": "apply",
    "bloom": "L3",
    "type": "free_recall",
    "title": "Buffer Selection Near pKa (Phosphate vs. Acetate)",
    "source": "01 Slides (p. 24) · 01 Key Notes (pp. 1, 3)",
    "highYield": true,
    "isSaq": false,
    "prompt": "A biochemist wants to buffer an intracellular enzyme assay at pH 7.2. Between acetic acid (pKa 4.76) and dihydrogen phosphate H₂PO₄⁻/HPO₄²⁻ (pKa 6.86), which buffer works effectively and why?",
    "rubric": [
      {
        "label": "Phosphate buffer (H₂PO₄⁻/HPO₄²⁻)",
        "groups": [
          [
            "phosphate",
            "h2po4",
            "hpo4"
          ]
        ]
      },
      {
        "label": "Effective buffering range is pKa ± 1",
        "groups": [
          [
            "pka",
            "± 1",
            "+/- 1",
            "plus or minus 1",
            "within 1",
            "5.86",
            "7.86"
          ]
        ]
      },
      {
        "label": "Acetate is >2 units above pKa (almost 100% deprotonated)",
        "groups": [
          [
            "acetate",
            "deprotonat",
            "exhaust",
            "no acid",
            "far"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Phosphate buffer (pKa 6.86) is effective because its buffering zone (pKa ± 1 = pH 5.86–7.86) encompasses pH 7.2.",
      "mechanism": "At pH 7.2, acetic acid (pKa 4.76) is 2.44 pH units above its pKa, meaning >99.6% is already ionized to CH₃COO⁻ with virtually no weak acid left to neutralize added base.",
      "clinical": "Phosphate (pKa 6.86) and intracellular proteins (histidine imidazole pKa ~6.0) are the dominant intracellular buffers, whereas bicarbonate dominates extracellular fluid because lungs/kidneys make it an open system."
    }
  },
  {
    "id": "L1_p3_06",
    "topicId": "L1",
    "mode": "drill",
    "bloom": "L1",
    "type": "fill_blank",
    "title": "Functional Groups of Biomolecules",
    "source": "01 Slides (pp. 32, 51) · 01 Key Notes (p. 3)",
    "highYield": true,
    "isSaq": false,
    "prompt": "A ___ bond links a carboxyl group and an amino group in proteins; an ___ bond links a carboxyl group and a hydroxyl group in triacylglycerols; and a ___ bond links nucleotides in DNA.",
    "blanks": [
      {
        "label": "Protein linkage",
        "answers": [
          "peptide",
          "amide"
        ]
      },
      {
        "label": "Triacylglycerol linkage",
        "answers": [
          "ester"
        ]
      },
      {
        "label": "DNA backbone linkage",
        "answers": [
          "phosphodiester"
        ]
      }
    ],
    "model": {
      "core": "Peptide (amide) bonds form proteins, ester bonds form triacylglycerols/phospholipids, and 3',5'-phosphodiester bonds form the sugar-phosphate backbone of DNA/RNA.",
      "mechanism": "All three are formed via condensation (dehydration) reactions and broken by hydrolysis.",
      "clinical": "Recognizing ester vs. amide linkages predicts drug half-life (e.g., ester local anesthetics like procaine are rapidly hydrolyzed by plasma esterases; amide ones like lidocaine last longer)."
    }
  },
  {
    "id": "L1_p3_07",
    "topicId": "L1",
    "mode": "apply",
    "bloom": "L4",
    "type": "free_recall",
    "title": "Why Bicarbonate Works at pH 7.4 Despite pKa 6.1",
    "source": "01 Slides (p. 24) · 01 Key Notes (pp. 1, 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Standard buffer theory states a buffer works best within pKa ± 1. Yet blood pH (7.4) is 1.3 units above the pKa of carbonic acid (6.1). Analyze why the bicarbonate buffer system is still the #1 extracellular buffer in humans.",
    "rubric": [
      {
        "label": "Open buffer system (not closed)",
        "groups": [
          [
            "open",
            "ventilat",
            "lung",
            "exhal",
            "blow off"
          ]
        ]
      },
      {
        "label": "CO₂ is rapidly expelled by lungs",
        "groups": [
          [
            "co2",
            "lung",
            "respirat",
            "expel",
            "breath"
          ]
        ]
      },
      {
        "label": "HCO₃⁻ is regulated/regenerated by kidneys",
        "groups": [
          [
            "hco3",
            "bicarbonate",
            "kidney",
            "renal",
            "regenerat"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Bicarbonate is an OPEN buffer system: any H₂CO₃ formed when HCO₃⁻ neutralizes H⁺ is rapidly converted by carbonic anhydrase to CO₂ and blown off by the lungs, while the kidneys replenish HCO₃⁻.",
      "mechanism": "In a closed beaker, H₂CO₃ accumulation would quickly collapse the ratio; physiological lung + kidney coupling keeps [CO₂] and [HCO₃⁻] independently controlled.",
      "clinical": "This is why Kussmaul hyperventilation in DKA (L06 past paper!) rapidly defends arterial pH by driving down pCO₂."
    }
  },
  {
    "id": "L2_p3_01",
    "topicId": "L3",
    "mode": "drill",
    "bloom": "L1",
    "type": "fill_blank",
    "title": "Six Enzyme Classes & Electron Transfer",
    "source": "03 Slides (p. 5) · 03 Key Notes (p. 1)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Enzymes that catalyze the transfer of electrons (hydride ions or H atoms) between substrates belong to EC Class 1: ___; enzymes that transfer functional groups (like phosphate or amino groups) belong to ___; and enzymes that cleave bonds using water belong to ___.",
    "blanks": [
      {
        "label": "EC Class 1 (electron transfer)",
        "answers": [
          "oxidoreductases",
          "oxidoreductase"
        ]
      },
      {
        "label": "EC Class 2 (group transfer)",
        "answers": [
          "transferases",
          "transferase"
        ]
      },
      {
        "label": "EC Class 3 (water cleavage)",
        "answers": [
          "hydrolases",
          "hydrolase"
        ]
      }
    ],
    "model": {
      "core": "EC 1 = Oxidoreductases (redox/electron transfer), EC 2 = Transferases (functional group transfer), EC 3 = Hydrolases (hydrolysis). (EC 4 Lyases, EC 5 Isomerases, EC 6 Ligases).",
      "mechanism": "Dehydrogenases (e.g., lactate dehydrogenase) are oxidoreductases; kinases and transaminases are transferases.",
      "clinical": "Direct Midterm 26-27 Q11! Distinguish transferases (move a group between two molecules) from isomerases (rearrange groups within one molecule)."
    }
  },
  {
    "id": "L2_p3_02",
    "topicId": "L3",
    "mode": "drill",
    "bloom": "L1",
    "type": "free_recall",
    "title": "Pyridoxal Phosphate (PLP / Vitamin B6) Cofactor Role",
    "source": "03 Slides (pp. 5, 9) · 03 Key Notes (pp. 1, 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Which chemical group is specifically transferred or added by enzymes requiring pyridoxal phosphate (PLP, derived from Vitamin B6), and name one classic clinical enzyme that depends on PLP.",
    "rubric": [
      {
        "label": "Amino group (-NH₂) transfer (transamination)",
        "groups": [
          [
            "amino",
            "nh2",
            "transamin",
            "aminotransferase"
          ]
        ]
      },
      {
        "label": "Example: ALT / AST / transaminases / decarboxylases",
        "groups": [
          [
            "alt",
            "ast",
            "transaminase",
            "aminotransferase",
            "decarboxylase",
            "ala synthase"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Pyridoxal phosphate (PLP, active Vitamin B6) acts as an electron sink to transfer amino groups (transamination), as well as in amino acid decarboxylation and heme synthesis.",
      "mechanism": "PLP forms a reversible Schiff base (aldimine) with the substrate's α-amino group, stabilizing carbanion intermediates.",
      "clinical": "Direct Midterm 26-27 Q12! Isoniazid (anti-TB drug) depletes PLP → peripheral neuropathy and sideroblastic anemia (impaired ALA synthase)."
    }
  },
  {
    "id": "L2_p3_03",
    "topicId": "L3",
    "mode": "drill",
    "bloom": "L2",
    "type": "free_recall",
    "title": "Michaelis Constant (Km) Meaning & Affinity Trap",
    "source": "03 Slides (p. 30) · 03 Key Notes (p. 3)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Define Km operationally on a Michaelis-Menten curve, explain how a LOWER Km relates to enzyme-substrate affinity, and state whether increasing enzyme concentration [E] changes Km or Vmax.",
    "rubric": [
      {
        "label": "Km = substrate concentration [S] at ½ Vmax",
        "groups": [
          [
            "half vmax",
            "1/2 vmax",
            "0.5 vmax",
            "half maximal",
            "half-maximal"
          ]
        ]
      },
      {
        "label": "Lower Km = higher affinity for substrate",
        "groups": [
          [
            "lower km",
            "higher affinity",
            "inverse",
            "stronger"
          ]
        ]
      },
      {
        "label": "Increasing [E] increases Vmax but does NOT change Km",
        "groups": [
          [
            "vmax increase",
            "km unchanged",
            "does not change km",
            "independent of enzyme"
          ]
        ]
      }
    ],
    "misconceptions": [
      {
        "trigger": [
          "higher km means higher affinity",
          "km increases with enzyme"
        ],
        "reason": "Km is inversely related to affinity (lower Km = higher affinity) and does NOT depend on enzyme concentration [E]."
      }
    ],
    "model": {
      "core": "Km is the substrate concentration [S] at which reaction velocity equals ½ Vmax. A lower Km indicates higher binding affinity (less substrate needed to reach half-maximal speed).",
      "mechanism": "Km is an intrinsic property of the enzyme-substrate pair and is independent of enzyme concentration [E], whereas Vmax = kcat[E]total scales linearly with [E].",
      "clinical": "Direct Midterm 26-27 Q13! Hexokinase (low Km ~0.1 mM) vs. Glucokinase (high Km ~10 mM) lets liver/pancreas sense postprandial glucose spikes."
    }
  },
  {
    "id": "L2_p3_04",
    "topicId": "L3",
    "mode": "apply",
    "bloom": "L3",
    "type": "free_recall",
    "title": "Statins (Pravastatin) as Competitive Inhibitors",
    "source": "03 Slides (p. 41) · 03 Key Notes (p. 3)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Pravastatin lowers serum cholesterol by inhibiting HMG-CoA reductase. State its inhibition class, explain WHY its chemical structure enables this mechanism, and predict its effect on apparent Km and Vmax.",
    "rubric": [
      {
        "label": "Competitive inhibitor",
        "groups": [
          [
            "competitive"
          ]
        ]
      },
      {
        "label": "Structural analog of HMG-CoA (natural substrate) binding active site",
        "groups": [
          [
            "analog",
            "mimic",
            "similar structure",
            "active site",
            "hmg-coa"
          ]
        ]
      },
      {
        "label": "Apparent Km increases; Vmax unchanged",
        "groups": [
          [
            "km increase",
            "higher km",
            "vmax unchanged",
            "same vmax"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Statins (e.g., pravastatin) are reversible competitive inhibitors: they are structural analogs of the natural substrate HMG-CoA and compete for the active site of HMG-CoA reductase.",
      "mechanism": "Because high [S] can outcompete the inhibitor, Vmax is unchanged, while more substrate is required to reach ½ Vmax (apparent Km increases).",
      "clinical": "Direct Midterm 26-27 Q14! Inhibiting hepatic cholesterol synthesis triggers SREBP-2 upregulation of hepatic LDL receptors, clearing plasma LDL."
    }
  },
  {
    "id": "L2_p3_05",
    "topicId": "L3",
    "mode": "drill",
    "bloom": "L2",
    "type": "free_recall",
    "title": "Glycogen Phosphorylase Regulation by Covalent Phosphorylation",
    "source": "03 Slides (p. 51) · 03 Key Notes (pp. 1, 3)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Explain how inactive glycogen phosphorylase b is converted to active glycogen phosphorylase a, naming the chemical modification, the enzyme class that catalyzes it, and how it is reversed.",
    "rubric": [
      {
        "label": "Reversible covalent phosphorylation (adding phosphate to Ser)",
        "groups": [
          [
            "phosphorylat",
            "covalent",
            "phosphate"
          ]
        ]
      },
      {
        "label": "Catalyzed by a kinase (phosphorylase kinase)",
        "groups": [
          [
            "kinase",
            "phosphorylase kinase"
          ]
        ]
      },
      {
        "label": "Reversed by protein phosphatase (dephosphorylation)",
        "groups": [
          [
            "phosphatase",
            "dephosphorylat",
            "pp1"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Glycogen phosphorylase b (less active T-state) is activated to phosphorylase a (active R-state) by reversible covalent phosphorylation catalyzed by phosphorylase kinase (using ATP).",
      "mechanism": "Glucagon/epinephrine → ↑ cAMP → PKA activates phosphorylase kinase → phosphorylates glycogen phosphorylase. Insulin activates protein phosphatase 1 (PP1) to dephosphorylate and inactivate it.",
      "clinical": "Direct Midterm 26-27 Q15! Notice the contrast: phosphorylation ACTIVATES glycogen phosphorylase (breakdown) but INACTIVATES glycogen synthase (synthesis)."
    }
  },
  {
    "id": "L2_p3_06",
    "topicId": "L3",
    "mode": "apply",
    "bloom": "L4",
    "type": "compare",
    "title": "Lineweaver-Burk Diagnostic Signatures of Inhibition",
    "source": "03 Slides (pp. 2, 42) · 03 Key Notes (p. 3)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Compare competitive, non-competitive, and uncompetitive inhibition on a Lineweaver-Burk (1/v vs. 1/[S]) double-reciprocal plot.",
    "rows": [
      {
        "feature": "Competitive inhibitor: intersection point, Km, Vmax",
        "expected": [
          "y-axis",
          "y intercept",
          "km increase",
          "vmax unchanged",
          "same vmax"
        ]
      },
      {
        "feature": "Non-competitive inhibitor: intersection point, Km, Vmax",
        "expected": [
          "x-axis",
          "x intercept",
          "km unchanged",
          "vmax decrease",
          "lower vmax"
        ]
      },
      {
        "feature": "Uncompetitive inhibitor: line pattern, Km, Vmax",
        "expected": [
          "parallel",
          "both decrease",
          "km decrease",
          "vmax decrease"
        ]
      }
    ],
    "model": {
      "core": "Competitive: lines intersect on the y-axis (same 1/Vmax, ↑Km). Non-competitive: lines intersect on the x-axis (same -1/Km, ↓Vmax). Uncompetitive: parallel lines (both Km and Vmax decrease proportionally).",
      "mechanism": "Uncompetitive inhibitors bind ONLY to the ES complex, locking substrate in (lowering apparent Km) while blocking catalysis (lowering Vmax).",
      "clinical": "Classic quantitative MCQ/SAQ analysis tool for identifying drug mechanisms from experimental kinetic plots."
    }
  },
  {
    "id": "L2_p3_08",
    "topicId": "L3",
    "mode": "drill",
    "bloom": "L2",
    "type": "free_recall",
    "title": "Transition-State Stabilization & ΔG vs. ΔG‡",
    "source": "03 Slides (pp. 16, 17) · 03 Key Notes (p. 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Explain how enzymes accelerate reactions by 10⁶–10¹²-fold without changing the reaction's equilibrium constant (Keq) or overall ΔG°.",
    "rubric": [
      {
        "label": "Lower activation energy (ΔG‡) by stabilizing the transition state",
        "groups": [
          [
            "activation energy",
            "dg",
            "transition state",
            "stabiliz"
          ]
        ]
      },
      {
        "label": "Do NOT alter ΔG° or equilibrium position (Keq)",
        "groups": [
          [
            "equilibrium",
            "keq",
            "unchanged",
            "does not change",
            "thermodynamic"
          ]
        ]
      },
      {
        "label": "Accelerate forward and reverse rates equally",
        "groups": [
          [
            "forward",
            "reverse",
            "both",
            "rate"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Enzymes bind and stabilize the high-energy transition state more tightly than the ground-state substrate, lowering the activation energy barrier (ΔG‡).",
      "mechanism": "Because ΔG° depends solely on the energy difference between reactants and products, enzymes only speed up how fast equilibrium is reached—never shifting Keq.",
      "clinical": "Transition-state analogs (e.g., oseltamivir/Tamiflu for influenza neuraminidase) are among the most potent enzyme inhibitors in medicine."
    }
  },
  {
    "id": "L2_p3_10",
    "topicId": "L3",
    "mode": "apply",
    "bloom": "L3",
    "type": "free_recall",
    "title": "Zymogen Activation Cascade in Pancreatitis",
    "source": "03 Slides (pp. 45, 54) · 03 Key Notes (p. 1)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Digestive proteases like trypsinogen are synthesized as inactive zymogens. Explain the mechanism that activates trypsinogen in the duodenum and what happens clinically if trypsinogen is prematurely activated inside the pancreas.",
    "rubric": [
      {
        "label": "Irreversible proteolytic cleavage removes inhibitory pro-peptide",
        "groups": [
          [
            "proteoly",
            "cleav",
            "irreversible",
            "peptide"
          ]
        ]
      },
      {
        "label": "Enteropeptidase (enterokinase) in duodenal brush border activates trypsinogen → trypsin",
        "groups": [
          [
            "enteropeptidase",
            "enterokinase",
            "duoden",
            "trypsin"
          ]
        ]
      },
      {
        "label": "Premature activation causes pancreatic autodigestion (acute pancreatitis)",
        "groups": [
          [
            "autodigest",
            "pancreatitis",
            "digest",
            "inflammation",
            "necrosis"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Zymogens are activated by irreversible proteolytic cleavage: duodenal enteropeptidase cleaves trypsinogen to active trypsin, which then activates chymotrypsinogen, proelastase, and procarboxypeptidase.",
      "mechanism": "Unlike phosphorylation, proteolytic activation cannot be reversed—cells must degrade or bind the active enzyme with inhibitors (like pancreatic secretory trypsin inhibitor, PSTI).",
      "clinical": "Gallstones or alcohol can trigger premature intra-pancreatic trypsin activation → autodigestion → acute pancreatitis."
    }
  },
  {
    "id": "L3_p3_01",
    "topicId": "L2",
    "mode": "drill",
    "bloom": "L1",
    "type": "fill_blank",
    "title": "Primary Structure & Peptide Bond Formation",
    "source": "02 Slides (pp. 5, 21) · 02 Key Notes (p. 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "A protein's primary structure is its linear amino acid sequence held strictly by covalent ___ bonds formed via a ___ (dehydration) reaction between the α-carboxyl group of one residue and the α-amino group of the next; it is read from the ___ terminus to the C-terminus.",
    "blanks": [
      {
        "label": "Bond type",
        "answers": [
          "peptide",
          "amide"
        ]
      },
      {
        "label": "Reaction type",
        "answers": [
          "condensation",
          "dehydration"
        ]
      },
      {
        "label": "Starting terminus",
        "answers": [
          "n",
          "amino",
          "n-terminus"
        ]
      }
    ],
    "model": {
      "core": "Primary structure is maintained strictly by covalent peptide bonds formed by condensation (releasing H₂O), read N-terminus → C-terminus.",
      "mechanism": "Peptide bonds have ~40% partial double-bond character due to resonance, making them planar, rigid, and overwhelmingly in the trans configuration (except occasionally before proline).",
      "clinical": "Direct Midterm 26-27 Q2–Q3! Disulfide bonds stabilize tertiary/quaternary structure, NOT the peptide backbone itself."
    }
  },
  {
    "id": "L3_p3_02",
    "topicId": "L2",
    "mode": "drill",
    "bloom": "L2",
    "type": "free_recall",
    "title": "Non-Polar Hydrophobic Amino Acids in Membranes",
    "source": "02 Slides (p. 10) · 02 Key Notes (p. 1)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Where are non-polar, hydrophobic amino acid residues (e.g., Val, Leu, Ile, Phe) typically positioned in (a) a water-soluble globular protein and (b) an integral transmembrane protein? Explain why.",
    "rubric": [
      {
        "label": "Soluble globular protein: buried in hydrophobic interior core",
        "groups": [
          [
            "core",
            "interior",
            "buried",
            "inside",
            "globular"
          ]
        ]
      },
      {
        "label": "Transmembrane protein: facing the hydrophobic lipid bilayer interior",
        "groups": [
          [
            "membrane",
            "bilayer",
            "lipid",
            "exterior",
            "transmembrane",
            "interior of cell membrane"
          ]
        ]
      },
      {
        "label": "Minimizes unfavorable contact with water / hydrophobic effect",
        "groups": [
          [
            "hydrophobic",
            "water",
            "polar",
            "tail",
            "nonpolar"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "In soluble globular proteins, hydrophobic amino acids cluster in the buried core away from water. In transmembrane proteins, hydrophobic residues face outward into the nonpolar fatty-acyl interior of the cell membrane.",
      "mechanism": "Transmembrane α-helices (~20–25 nonpolar residues) span the hydrophobic bilayer core while polar/charged loops face the aqueous cytosol and extracellular fluid.",
      "clinical": "Direct Midterm 26-27 Q5! A single polar-to-nonpolar surface mutation (like Glu6→Val in HbS) creates a sticky hydrophobic patch that causes abnormal aggregation."
    }
  },
  {
    "id": "L3_p3_03",
    "topicId": "L2",
    "mode": "apply",
    "bloom": "L3",
    "type": "free_recall",
    "title": "Isoelectric Point (pI) & Therapeutic Antibody Targeting",
    "source": "02 Slides (pp. 15, 17) · 02 Key Notes (pp. 1, 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Define the isoelectric point (pI) of a protein. Then explain why engineering a therapeutic antibody to have a high pI of 8.0–9.0 (above physiological blood pH 7.4) enhances its binding to negatively charged outer membrane surfaces of infected cells.",
    "rubric": [
      {
        "label": "At pI, positive charges balance negative charges (net charge = 0)",
        "groups": [
          [
            "net charge",
            "zero",
            "0",
            "balance",
            "equal",
            "zwitterion"
          ]
        ]
      },
      {
        "label": "When pH (7.4) < pI (8–9), antibody is protonated → net POSITIVE charge",
        "groups": [
          [
            "positive",
            "cation",
            "protonat",
            "ph < pi",
            "below pi"
          ]
        ]
      },
      {
        "label": "Electrostatic attraction to negatively charged outer membrane layer",
        "groups": [
          [
            "negatively charged",
            "electrostatic",
            "attract",
            "membrane",
            "outer"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "At pI, the number of positive charges balances the number of negative charges (net charge = 0). Because blood pH (7.4) is BELOW pI (8.0–9.0), the antibody carries a net positive charge, promoting electrostatic binding to negatively charged outer layers of infected membranes.",
      "mechanism": "Rule of thumb: pH < pI → protein is positively charged; pH > pI → protein is negatively charged.",
      "clinical": "Direct Midterm 26-27 Q6–Q7! Same principle governs isoelectric focusing (IEF) and serum protein electrophoresis."
    }
  },
  {
    "id": "L3_p3_04",
    "topicId": "L2",
    "mode": "drill",
    "bloom": "L1",
    "type": "fill_blank",
    "title": "Adult Hemoglobin (HbA) Quaternary Structure & Sickle Cell Mutation",
    "source": "02 Slides (pp. 33, 35) · 02 Key Notes (p. 3)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Normal adult hemoglobin (HbA) is a ___ (homomeric/heteromeric) tetramer composed of two ___ and two ___ subunits. In Sickle Cell Anemia, a single point mutation substitutes polar ___ at position 6 of the β-globin chain with hydrophobic ___.",
    "blanks": [
      {
        "label": "Subunit composition type",
        "answers": [
          "heteromeric",
          "heterotetramer"
        ]
      },
      {
        "label": "First subunit type",
        "answers": [
          "alpha",
          "α"
        ]
      },
      {
        "label": "Second subunit type",
        "answers": [
          "beta",
          "β"
        ]
      },
      {
        "label": "Wild-type AA at β6",
        "answers": [
          "glutamic acid",
          "glutamate",
          "glu"
        ]
      },
      {
        "label": "Mutant AA at β6",
        "answers": [
          "valine",
          "val"
        ]
      }
    ],
    "model": {
      "core": "Adult HbA is heteromeric (α₂β₂). Sickle cell disease replaces negatively charged Glutamic acid (Glu) with nonpolar Valine (Val) at the 6th position of the β-subunit.",
      "mechanism": "Under deoxygenated (T-state) conditions, the exposed Val6 hydrophobic patch docks into a complementary pocket on a neighboring HbS tetramer, polymerizing into rigid fibers that sickle RBCs.",
      "clinical": "Direct Midterm 26-27 Q8–Q9! Note fetal HbF is α₂γ₂ (higher O₂ affinity, lacks β-chains, so hydroxyurea treats sickle cell disease by inducing HbF)."
    }
  },
  {
    "id": "L3_p3_05",
    "topicId": "L2",
    "mode": "drill",
    "bloom": "L2",
    "type": "compare",
    "title": "Prion Conformational Shift: Normal PrPc vs. Pathological PrPsc",
    "source": "02 Slides (pp. 27, 38) · 02 Key Notes (p. 3)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Compare normal cellular prion protein (PrPc) with infectious scrapie prion protein (PrPsc) across secondary structure, protease resistance, and primary sequence.",
    "rows": [
      {
        "feature": "Dominant secondary structure",
        "expected": [
          "alpha",
          "α-helix",
          "beta",
          "β-sheet"
        ]
      },
      {
        "feature": "Primary amino acid sequence",
        "expected": [
          "identical",
          "same",
          "unchanged",
          "no mutation"
        ]
      },
      {
        "feature": "Solubility & protease resistance",
        "expected": [
          "soluble",
          "sensitive",
          "insoluble",
          "resistant",
          "amyloid",
          "aggregate"
        ]
      }
    ],
    "model": {
      "core": "Normal PrPc is rich in α-helices (monomeric, soluble, protease-sensitive); pathological PrPsc refolds into β-sheet-rich conformations (insoluble, protease-resistant amyloid fibrils) with the EXACT SAME primary amino acid sequence.",
      "mechanism": "PrPsc acts as a conformational template that catalyzes the refolding of endogenous PrPc into PrPsc without any nucleic acid.",
      "clinical": "Direct Midterm 26-27 Q10! Causes transmissible spongiform encephalopathies (Creutzfeldt-Jakob disease, kuru, mad cow disease)."
    }
  },
  {
    "id": "L3_p3_10",
    "topicId": "L2",
    "mode": "drill",
    "bloom": "L1",
    "type": "free_recall",
    "title": "Acidic, Basic & Disulfide-Forming Amino Acid Side Chains",
    "source": "02 Slides (pp. 12, 17) · 02 Key Notes (p. 1)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Name the two acidic (negatively charged at pH 7.4) amino acids, the three basic amino acids, and the amino acid whose thiol (-SH) side chain forms covalent disulfide bridges.",
    "rubric": [
      {
        "label": "Acidic: Aspartate (Asp) and Glutamate (Glu)",
        "groups": [
          [
            "aspart",
            "asp"
          ],
          [
            "glutam",
            "glu"
          ]
        ]
      },
      {
        "label": "Basic: Lysine (Lys), Arginine (Arg), Histidine (His)",
        "groups": [
          [
            "lys"
          ],
          [
            "arg"
          ],
          [
            "his"
          ]
        ]
      },
      {
        "label": "Disulfide-forming: Cysteine (Cys)",
        "groups": [
          [
            "cysteine",
            "cys"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Acidic (negatively charged at pH 7.4): Asp, Glu. Basic: Lys, Arg (positively charged at pH 7.4), and His (pKa ~6.0, physiological buffer). Disulfide-forming: Cysteine (2 Cys → cystine via oxidation).",
      "mechanism": "Disulfide bonds form predominantly in the oxidizing lumen of the ER/extracellular space (e.g., insulin, antibodies), NOT in the reducing cytosol.",
      "clinical": "Histones are rich in positively charged Lys and Arg to bind negatively charged DNA phosphate backbones."
    }
  },
  {
    "id": "L4_p3_01",
    "topicId": "L4",
    "mode": "drill",
    "bloom": "L1",
    "type": "fill_blank",
    "title": "Predominant Physiological Form of D-Glucose",
    "source": "04 Slides (pp. 18, 19) · 04 Key Notes (p. 1)",
    "highYield": true,
    "isSaq": false,
    "prompt": "In aqueous physiological solution, >99% of D-glucose exists in cyclic 6-membered ___ ring forms rather than the open chain, with the ___ anomer (about 64%) predominating over the α-anomer (~36%) because its C1–OH sits in the less sterically hindered ___ position.",
    "blanks": [
      {
        "label": "6-membered ring name",
        "answers": [
          "pyranose",
          "glucopyranose"
        ]
      },
      {
        "label": "Predominant anomer",
        "answers": [
          "beta",
          "β",
          "β-d-glucopyranose",
          "beta-d-glucopyranose"
        ]
      },
      {
        "label": "Low-steric-hindrance orientation",
        "answers": [
          "equatorial"
        ]
      }
    ],
    "model": {
      "core": "The predominant form of glucose in physiological conditions is β-D-glucopyranose (~64%), followed by α-D-glucopyranose (~36%) and <0.1% open-chain aldehyde.",
      "mechanism": "In the chair conformation of β-D-glucopyranose, EVERY bulky substituent (all -OH groups and -CH₂OH) occupies the roomy equatorial position, minimizing steric clash.",
      "clinical": "Direct Midterm 26-27 Q16! Mutarotation interconverts α and β anomers spontaneously via the open-chain form."
    }
  },
  {
    "id": "L4_p3_02",
    "topicId": "L4",
    "mode": "drill",
    "bloom": "L2",
    "type": "free_recall",
    "title": "Functional Advantage of Glycogen Branching vs. Amylopectin",
    "source": "04 Slides (pp. 31, 32) · 04 Key Notes (p. 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Glycogen is branched every 8–12 residues (α-1,6), whereas plant amylopectin is branched every 24–30 residues. Explain the principal functional advantage of glycogen's denser branching for animals.",
    "rubric": [
      {
        "label": "Dramatically increases number of non-reducing ends",
        "groups": [
          [
            "non-reducing",
            "nonreducing",
            "ends"
          ]
        ]
      },
      {
        "label": "Allows glycogen phosphorylase/synthase to cleave or add many glucose units simultaneously",
        "groups": [
          [
            "cleave",
            "simultaneous",
            "rapid",
            "fast",
            "mobiliz",
            "phosphorylase"
          ]
        ]
      },
      {
        "label": "Increases aqueous solubility & reduces osmotic pressure vs. free glucose",
        "groups": [
          [
            "solub",
            "osmotic"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Dense α-1,6 branching creates many non-reducing ends, enabling glycogen phosphorylase (and synthase) to simultaneously cleave off (or add) many glucose units rapidly during fight-or-flight or fasting.",
      "mechanism": "A single glycogen molecule has only ONE reducing end (anchored to glycogenin) but thousands of non-reducing ends.",
      "clinical": "Direct Midterm 26-27 Q17! Storing glucose as insoluble/compact glycogen prevents massive osmotic swelling of hepatocytes and myocytes."
    }
  },
  {
    "id": "L4_p3_03",
    "topicId": "L4",
    "mode": "drill",
    "bloom": "L1",
    "type": "compare",
    "title": "Disaccharide Glycosidic Linkages & Reducing Sugar Status",
    "source": "04 Slides (pp. 18, 28) · 04 Key Notes (p. 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Compare maltose, lactose, and sucrose by their monosaccharide subunits, glycosidic bond type, and reducing-sugar status.",
    "rows": [
      {
        "feature": "Maltose (subunits, bond, reducing?)",
        "expected": [
          "glucose",
          "α-1,4",
          "alpha 1,4",
          "reducing"
        ]
      },
      {
        "feature": "Lactose (subunits, bond, reducing?)",
        "expected": [
          "galactose",
          "glucose",
          "β-1,4",
          "beta 1,4",
          "reducing"
        ]
      },
      {
        "feature": "Sucrose (subunits, bond, reducing?)",
        "expected": [
          "glucose",
          "fructose",
          "α-1,2",
          "α1,β2",
          "non-reducing",
          "nonreducing"
        ]
      }
    ],
    "model": {
      "core": "Maltose = Glc(α1→4)Glc (reducing); Lactose = Gal(β1→4)Glc (reducing); Sucrose = Glc(α1↔2β)Fru (NON-reducing because BOTH anomeric carbons C1 of Glc and C2 of Fru are locked in the glycosidic bond).",
      "mechanism": "A reducing sugar must have at least one free anomeric carbon capable of opening into an aldehyde/ketone.",
      "clinical": "Lactase deficiency leaves β-1,4 lactose undigested in the small intestine → colonic bacterial fermentation → osmotic diarrhea, gas, and cramps."
    }
  },
  {
    "id": "L4_p3_04",
    "topicId": "L4",
    "mode": "drill",
    "bloom": "L2",
    "type": "free_recall",
    "title": "Why Humans Digest Starch/Glycogen but Not Cellulose",
    "source": "04 Slides (pp. 31, 32) · 04 Key Notes (p. 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Both starch (amylose) and cellulose are linear polymers of D-glucose. Explain structurally why human α-amylase digests starch easily but cannot digest cellulose.",
    "rubric": [
      {
        "label": "Starch has α-1,4 glycosidic bonds (helical); cellulose has β-1,4 bonds (straight fibrous chains)",
        "groups": [
          [
            "alpha",
            "α-1,4"
          ],
          [
            "beta",
            "β-1,4"
          ]
        ]
      },
      {
        "label": "Human digestive enzymes lack β-1,4-glucosidase (cellulase)",
        "groups": [
          [
            "lack",
            "no cellulase",
            "stereospecific",
            "cannot cleave beta"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Starch/glycogen use α-1,4 linkages (forming coiled, accessible chains cleaved by human α-amylase), whereas cellulose uses β-1,4 linkages (forming rigid, H-bonded parallel sheets); humans lack cellulase.",
      "mechanism": "Flipping every alternate glucose 180° in β-1,4 chains allows extensive interchain H-bonding, giving plant cell walls high tensile strength.",
      "clinical": "Indigestible cellulose acts as insoluble dietary fiber that adds stool bulk and promotes colonic motility."
    }
  },
  {
    "id": "L4_p3_05",
    "topicId": "L4",
    "mode": "apply",
    "bloom": "L3",
    "type": "free_recall",
    "title": "HbA1c (Glycated Hemoglobin) vs. Enzymatic Glycosylation",
    "source": "04 Slides (p. 48) · 04 Key Notes (p. 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Distinguish non-enzymatic glycation (which forms HbA1c) from regulated enzymatic glycosylation in the ER/Golgi, and explain why HbA1c reflects average blood glucose over ~2–3 months.",
    "rubric": [
      {
        "label": "Glycation is non-enzymatic spontaneous Schiff-base/Amadori reaction proportional to [glucose]",
        "groups": [
          [
            "non-enzymatic",
            "spontaneous",
            "proportional",
            "blood glucose"
          ]
        ]
      },
      {
        "label": "Enzymatic glycosylation uses glycosyltransferases in ER/Golgi (N-linked/O-linked)",
        "groups": [
          [
            "enzymatic",
            "er",
            "golgi",
            "n-linked",
            "o-linked"
          ]
        ]
      },
      {
        "label": "RBC lifespan is ~120 days (~3 months)",
        "groups": [
          [
            "120",
            "lifespan",
            "3 month",
            "2-3 month",
            "rbc"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "HbA1c forms via irreversible non-enzymatic glycation of the N-terminal valine of Hb β-chains proportional to plasma glucose; because RBCs circulate for ~120 days, HbA1c integrates glycemic control over 2–3 months.",
      "mechanism": "By contrast, N-linked (on Asn) and O-linked (on Ser/Thr) glycosylation are tightly enzyme-controlled in the ER/Golgi for folding, stability, and sorting.",
      "clinical": "HbA1c ≥ 6.5% diagnoses diabetes mellitus; note that hemolytic anemias (shortened RBC lifespan) falsely LOWER HbA1c."
    }
  },
  {
    "id": "L4_p3_06",
    "topicId": "L4",
    "mode": "drill",
    "bloom": "L2",
    "type": "free_recall",
    "title": "Proteoglycans & Glycosaminoglycans (GAGs) in Cartilage",
    "source": "04 Slides (p. 44) · 04 Key Notes (p. 3)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Explain how the chemical structure of glycosaminoglycans (GAGs, e.g., chondroitin sulfate, hyaluronic acid) in articular cartilage enables joints to resist compression.",
    "rubric": [
      {
        "label": "Repeating disaccharides rich in negatively charged sulfate/carboxyl groups",
        "groups": [
          [
            "negative",
            "sulfate",
            "carboxyl",
            "polyanion",
            "disaccharide"
          ]
        ]
      },
      {
        "label": "Attract cations (Na⁺) and large hydration shells of water",
        "groups": [
          [
            "water",
            "hydrat",
            "na+",
            "osmotic",
            "swell"
          ]
        ]
      },
      {
        "label": "Water squeezes out under load and rebounds when released (shock absorber)",
        "groups": [
          [
            "compress",
            "cushion",
            "shock",
            "rebound",
            "resilien"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "GAGs are unbranched, densely negatively charged polysaccharides (uronic acid + amino sugar, heavily sulfated except hyaluronan) that trap Na⁺ and water to form a hydrated, compression-resistant gel.",
      "mechanism": "Electrostatic repulsion between negative charges keeps GAG chains extended like bottle-brushes (e.g., aggrecan).",
      "clinical": "Loss of proteoglycans in osteoarthritis reduces cartilage water content and shock absorption."
    }
  },
  {
    "id": "L4_p3_07",
    "topicId": "L4",
    "mode": "drill",
    "bloom": "L1",
    "type": "free_recall",
    "title": "Epimers vs. Anomers of D-Glucose",
    "source": "04 Slides (pp. 18, 26) · 04 Key Notes (p. 1)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Identify the C4 epimer and C2 epimer of D-glucose, and distinguish an epimer from an anomer.",
    "rubric": [
      {
        "label": "C4 epimer = D-Galactose; C2 epimer = D-Mannose",
        "groups": [
          [
            "galactose"
          ],
          [
            "mannose"
          ]
        ]
      },
      {
        "label": "Epimers differ at ONE chiral carbon; anomers differ specifically at the new anomeric carbon (C1 in aldoses) formed upon ring closure",
        "groups": [
          [
            "one",
            "single",
            "anomeric",
            "c1",
            "ring",
            "alpha",
            "beta"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "D-Galactose is the C4 epimer and D-Mannose is the C2 epimer of D-Glucose. Anomers (α vs. β) are a special subset of epimers differing specifically at the anomeric carbon created during cyclization.",
      "mechanism": "D-Fructose is a constitutional isomer (ketohexose) of D-Glucose (aldohexose), NOT an epimer.",
      "clinical": "Galactosemia (GALT deficiency) blocks conversion of galactose-1-P into glucose-1-P, causing cataracts, hepatomegaly, and intellectual disability in infants."
    }
  },
  {
    "id": "L4_p3_08",
    "topicId": "L4",
    "mode": "apply",
    "bloom": "L3",
    "type": "free_recall",
    "title": "ABO Blood Group Antigens as Surface Oligosaccharides",
    "source": "04 Slides (p. 45) · 04 Key Notes (pp. 2, 3)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Explain the biochemical difference between O, A, and B blood group antigens on the RBC membrane.",
    "rubric": [
      {
        "label": "All share the H-antigen oligosaccharide core (ending in fucose)",
        "groups": [
          [
            "h antigen",
            "h-antigen",
            "core",
            "fucose",
            "oligosaccharide"
          ]
        ]
      },
      {
        "label": "Group A adds N-acetylgalactosamine (GalNAc); Group B adds Galactose (Gal)",
        "groups": [
          [
            "galnac",
            "n-acetylgalactosamine"
          ],
          [
            "galactose"
          ]
        ]
      },
      {
        "label": "Group O lacks functional glycosyltransferase (leaves unmodified H-antigen)",
        "groups": [
          [
            "o",
            "unmodified",
            "no transferase",
            "lacks"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "ABO antigens are terminal sugars on RBC glycolipids/glycoproteins: O has only the H-antigen; A-transferase adds GalNAc; B-transferase adds Gal; AB expresses both.",
      "mechanism": "The A and B alleles differ by just 4 amino acids in the same glycosyltransferase active site, switching sugar donor specificity.",
      "clinical": "Links L04 carbohydrate chemistry directly to L12 transfusion immunology!"
    }
  },
  {
    "id": "L4_p3_10",
    "topicId": "L4",
    "mode": "apply",
    "bloom": "L4",
    "type": "free_recall",
    "title": "Why Heparin Functions as a Rapid Anticoagulant",
    "source": "04 Slides (p. 44) · 04 Key Notes (p. 3)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Heparin is the most negatively charged biological macromolecule (a sulfated GAG). Explain how heparin rapidly inhibits blood coagulation in vivo.",
    "rubric": [
      {
        "label": "Binds and activates Antithrombin III (AT-III)",
        "groups": [
          [
            "antithrombin",
            "at-iii",
            "at3"
          ]
        ]
      },
      {
        "label": "Induces conformational change accelerating inactivation of Thrombin (IIa) and Factor Xa",
        "groups": [
          [
            "thrombin",
            "iia",
            "xa",
            "factor x",
            "inactivat",
            "1000"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Heparin binds Antithrombin III via a specific pentasaccharide sequence, boosting AT-III's inhibition of Thrombin (Factor IIa) and Factor Xa by ~1000-fold.",
      "mechanism": "Unlike warfarin (which takes days to deplete vitamin K-dependent factors, L11), heparin acts immediately on existing clotting factors in plasma.",
      "clinical": "Low-molecular-weight heparin (enoxaparin) selectively inhibits Factor Xa; protamine sulfate (positively charged) electrostatically neutralizes unfractionated heparin overdose."
    }
  },
  {
    "id": "L5_p3_01",
    "topicId": "L5",
    "mode": "drill",
    "bloom": "L1",
    "type": "fill_blank",
    "title": "Central Metabolic Hub: Acetyl-CoA",
    "source": "05 Slides (pp. 5, 15) · 05 Key Notes (pp. 1, 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "The key 2-carbon precursor for both fatty acid synthesis and endogenous cholesterol synthesis—and the common convergence intermediate entering the TCA cycle from glycolysis (via PDH) and β-oxidation—is ___.",
    "blanks": [
      {
        "label": "Key 2-carbon intermediate",
        "answers": [
          "acetyl-coa",
          "acetyl coa",
          "acetyl coenzyme a"
        ]
      }
    ],
    "model": {
      "core": "Acetyl-CoA is the universal 2-carbon metabolic hub: it enters the TCA cycle, serves as the precursor for fatty acid and cholesterol synthesis, and forms ketone bodies during fasting.",
      "mechanism": "Pyruvate dehydrogenase (PDH) converts pyruvate → acetyl-CoA irreversibly, which is why animals cannot convert even-chain fatty acids (yielding only acetyl-CoA) into net glucose.",
      "clinical": "Direct Midterm 26-27 Q4! PDH requires 5 cofactors: TPP (B1), lipoate, CoA (B5), FAD (B2), and NAD⁺ (B3)."
    }
  },
  {
    "id": "L5_p3_03",
    "topicId": "L5",
    "mode": "apply",
    "bloom": "L3",
    "type": "free_recall",
    "title": "Why Anaerobic Glycolysis Requires Lactate Dehydrogenase (LDH)",
    "source": "05 Slides (pp. 14, 25) · 05 Key Notes (pp. 1, 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "In exercising muscle or mature RBCs (which lack mitochondria), why must pyruvate be reduced to lactate by LDH rather than simply stopping at pyruvate?",
    "rubric": [
      {
        "label": "Regenerates NAD⁺ from NADH",
        "groups": [
          [
            "nad+",
            "nad",
            "regenerat",
            "oxidiz"
          ]
        ]
      },
      {
        "label": "NAD⁺ is required by GAPDH to keep glycolysis running and producing 2 ATP",
        "groups": [
          [
            "gapdh",
            "glyceraldehyde",
            "glycolysis",
            "continue",
            "atp"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "LDH converts pyruvate + NADH → lactate + NAD⁺ specifically to regenerate cytosolic NAD⁺, which is required by glyceraldehyde-3-phosphate dehydrogenase (GAPDH) so anaerobic glycolysis can keep generating 2 ATP/glucose.",
      "mechanism": "Without NAD⁺ regeneration, the small cytosolic NAD⁺ pool would be trapped as NADH within seconds and glycolysis would stall.",
      "clinical": "Lactate is transported to the liver and converted back to glucose via the Cori cycle (costing 6 ATP in liver)."
    }
  },
  {
    "id": "L5_p3_04",
    "topicId": "L5",
    "mode": "drill",
    "bloom": "L2",
    "type": "compare",
    "title": "Catabolic vs. Anabolic Coenzymes: NADH vs. NADPH",
    "source": "05 Slides (pp. 2, 5) · 05 Key Notes (p. 1)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Distinguish the metabolic sources and primary physiological roles of NADH versus NADPH.",
    "rows": [
      {
        "feature": "Primary metabolic pathways generating it",
        "expected": [
          "glycolysis",
          "tca",
          "beta-oxidation",
          "pentose phosphate",
          "ppp",
          "hmp"
        ]
      },
      {
        "feature": "Primary physiological function",
        "expected": [
          "atp",
          "etc",
          "oxidative phosphorylation",
          "reductive biosynthesis",
          "fatty acid",
          "cholesterol",
          "glutathione",
          "ros"
        ]
      }
    ],
    "model": {
      "core": "NADH (from glycolysis, TCA, β-oxidation) fuels ATP synthesis via the mitochondrial ETC. NADPH (from the pentose phosphate pathway & malic enzyme) powers reductive biosynthesis (fatty acids, cholesterol, steroids) and antioxidant defense (glutathione reductase).",
      "mechanism": "The extra 2'-phosphate on NADPH lets cells keep [NAD⁺]/[NADH] high (for oxidation) while simultaneously keeping [NADPH]/[NADP⁺] high (for reduction).",
      "clinical": "G6PD deficiency impairs RBC NADPH generation → reduced glutathione falls → oxidative hemolysis (Heinz bodies, bite cells) upon fava bean or antimalarial exposure."
    }
  },
  {
    "id": "L5_p3_05",
    "topicId": "L5",
    "mode": "drill",
    "bloom": "L2",
    "type": "sequence",
    "title": "Three Irreversible Rate-Limiting Steps of Glycolysis",
    "source": "05 Slides (pp. 13, 23) · 05 Key Notes (pp. 1, 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Order the three irreversible, regulated steps of glycolysis from glucose entry to pyruvate formation, then explain WHY PFΚ-1 is the committed step.",
    "steps": [
      "Hexokinase / Glucokinase (Glucose → Glucose-6-P)",
      "Phosphofructokinase-1 / PFK-1 (Fructose-6-P → Fructose-1,6-BP)",
      "Pyruvate Kinase (Phosphoenolpyruvate → Pyruvate)"
    ],
    "whyPrompt": "Why is PFK-1—rather than hexokinase—the true committed rate-limiting step of glycolysis?",
    "whyRubric": [
      {
        "label": "G6P has alternative fates (glycogen synthesis, pentose phosphate pathway)",
        "groups": [
          [
            "g6p",
            "glycogen",
            "pentose",
            "ppp",
            "other pathway"
          ]
        ]
      },
      {
        "label": "Fructose-1,6-BP is committed exclusively to glycolysis",
        "groups": [
          [
            "fructose-1,6",
            "f1,6bp",
            "commit",
            "only glycolysis",
            "irreversible"
          ]
        ]
      }
    ],
    "model": {
      "core": "Irreversible glycolysis steps: (1) Hexokinase/Glucokinase → (2) PFK-1 → (3) Pyruvate kinase. PFK-1 is the committed step because G6P can still enter glycogen synthesis or the PPP, whereas F-1,6-BP is committed to glycolysis.",
      "mechanism": "PFK-1 is potently activated by Fructose-2,6-bisphosphate (insulin-driven) and AMP, and inhibited by ATP and citrate.",
      "clinical": "Gluconeogenesis must bypass all three irreversible steps using 4 distinct enzymes (pyruvate carboxylase, PEPCK, F-1,6-BPase, and G6Pase)."
    }
  },
  {
    "id": "L5_p3_06",
    "topicId": "L5",
    "mode": "drill",
    "bloom": "L2",
    "type": "free_recall",
    "title": "Thermodynamic Coupling: Why ATP Hydrolysis Drives Endergonic Reactions",
    "source": "05 Slides (pp. 8, 20) · 05 Key Notes (p. 1)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Given ΔG°' = +13.8 kJ/mol for Glucose + Pi → G6P + H₂O and ΔG°' = -30.5 kJ/mol for ATP + H₂O → ADP + Pi, calculate the net ΔG°' of the coupled hexokinase reaction and explain why ATP has a high phosphoryl-transfer potential.",
    "rubric": [
      {
        "label": "Net ΔG°' = -16.7 kJ/mol (spontaneous/exergonic)",
        "groups": [
          [
            "-16.7",
            "16.7",
            "exergonic",
            "spontaneous",
            "negative"
          ]
        ]
      },
      {
        "label": "Electrostatic repulsion of 3–4 negative charges on ATP phosphates",
        "groups": [
          [
            "repulsion",
            "negative",
            "electrostatic",
            "charge"
          ]
        ]
      },
      {
        "label": "Resonance stabilization & hydration of released Pi / ADP",
        "groups": [
          [
            "resonance",
            "stabiliz",
            "hydration",
            "entropy"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Coupled ΔG°' = +13.8 + (-30.5) = -16.7 kJ/mol (strongly exergonic). ATP's high phosphoryl-transfer potential stems from relieving electrostatic repulsion between adjacent negative phosphate groups plus greater resonance stabilization and solvation of ADP and Pi.",
      "mechanism": "Coupling works through a shared enzyme-bound intermediate—not by releasing heat.",
      "clinical": "ATP is NOT the highest-energy phosphate in cells; PEP (-61.9 kJ/mol) and 1,3-BPG (-49.3 kJ/mol) have even higher transfer potential to drive substrate-level phosphorylation."
    }
  },
  {
    "id": "L5_p3_07",
    "topicId": "L5",
    "mode": "drill",
    "bloom": "L1",
    "type": "free_recall",
    "title": "ETC Complexes, Proton Pumps & FADH₂ vs. NADH ATP Yield",
    "source": "05 Slides (p. 20) · 05 Key Notes (p. 1)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Which complexes of the mitochondrial ETC pump protons (H⁺) into the intermembrane space, which complex does NOT pump protons, and why does FADH₂ yield fewer ATP (~1.5) than NADH (~2.5)?",
    "rubric": [
      {
        "label": "Complexes I, III, and IV pump H⁺",
        "groups": [
          [
            "i",
            "iii",
            "iv"
          ],
          [
            "1",
            "3",
            "4"
          ]
        ]
      },
      {
        "label": "Complex II (succinate dehydrogenase) does NOT pump H⁺",
        "groups": [
          [
            "complex ii",
            "complex 2",
            "succinate dehydrogenase",
            "not pump"
          ]
        ]
      },
      {
        "label": "FADH₂ enters at Complex II, bypassing Complex I proton pumping",
        "groups": [
          [
            "fadh2",
            "bypass",
            "complex i",
            "fewer proton",
            "1.5",
            "2.5"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Complexes I, III, and IV pump H⁺ across the inner mitochondrial membrane; Complex II (succinate dehydrogenase) transfers electrons from FADH₂ directly to CoQ without pumping H⁺.",
      "mechanism": "Because FADH₂ bypasses Complex I (4 H⁺ pumped), it pumps 6 H⁺ total vs. 10 H⁺ for NADH → ~1.5 ATP per FADH₂ vs. ~2.5 ATP per NADH.",
      "clinical": "Rotenone inhibits Complex I, antimycin A blocks Complex III, cyanide/CO block Complex IV, and oligomycin blocks ATP synthase (Complex V)."
    }
  },
  {
    "id": "L5_p3_08",
    "topicId": "L5",
    "mode": "apply",
    "bloom": "L4",
    "type": "free_recall",
    "title": "Malate-Aspartate vs. Glycerol-3-Phosphate Shuttle",
    "source": "05 Slides (pp. 17, 20) · 05 Key Notes (pp. 1, 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Cytosolic NADH from glycolysis cannot cross the inner mitochondrial membrane directly. Compare how liver/heart (malate-aspartate shuttle) vs. skeletal muscle/brain (glycerol-3-phosphate shuttle) transfer those electrons, and explain the resulting ATP difference per glucose (32 vs. 30 ATP).",
    "rubric": [
      {
        "label": "Malate-aspartate regenerates mitochondrial NADH → ~2.5 ATP each (32 ATP/glucose)",
        "groups": [
          [
            "malate",
            "nadh",
            "32",
            "2.5"
          ]
        ]
      },
      {
        "label": "Glycerol-3-P passes electrons to FAD (FADH₂) → ~1.5 ATP each (30 ATP/glucose)",
        "groups": [
          [
            "glycerol",
            "fadh2",
            "fad",
            "30",
            "1.5"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "The malate-aspartate shuttle (liver/heart) transfers cytosolic NADH equivalents to mitochondrial NAD⁺ (yielding 2.5 ATP/NADH → 32 ATP/glucose). The glycerol-3-phosphate shuttle (muscle/brain) hands electrons to FAD → CoQ (yielding 1.5 ATP/NADH → 30 ATP/glucose).",
      "mechanism": "The glycerol-3-P shuttle is irreversible and works rapidly even when mitochondrial [NADH] is high.",
      "clinical": "Explains why textbooks quote 30–32 ATP per fully oxidized glucose molecule."
    }
  },
  {
    "id": "L5_p3_09",
    "topicId": "L5",
    "mode": "apply",
    "bloom": "L3",
    "type": "free_recall",
    "title": "Metabolic Switch: Fed State (Insulin) vs. Fasting (Glucagon)",
    "source": "05 Slides (pp. 29, 30) · 05 Key Notes (p. 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Four hours after a carbohydrate-rich meal vs. after a 24-hour fast, state the dominant pancreatic hormone and predict the activity (↑ or ↓) of hepatic glycolysis, glycogenesis, gluconeogenesis, and ketogenesis.",
    "rubric": [
      {
        "label": "Fed (↑Insulin): ↑ glycolysis & glycogenesis; ↓ gluconeogenesis & ketogenesis",
        "groups": [
          [
            "insulin",
            "glycolysis",
            "glycogenesis"
          ]
        ]
      },
      {
        "label": "Fasting (↑Glucagon): ↓ glycolysis & glycogenesis; ↑ gluconeogenesis, glycogenolysis & ketogenesis",
        "groups": [
          [
            "glucagon",
            "gluconeogenesis",
            "ketogenesis",
            "glycogenolysis"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Fed (high insulin/glucagon): activates glucose storage/use (↑ glycolysis, ↑ glycogenesis, ↑ lipogenesis) via dephosphorylation. Fasting (high glucagon/insulin): activates fuel mobilization (↑ glycogenolysis, ↑ gluconeogenesis, ↑ lipolysis/β-oxidation/ketogenesis) via cAMP/PKA phosphorylation.",
      "mechanism": "After ~18–24 hours of fasting, hepatic glycogen is depleted and gluconeogenesis (from lactate, glycerol, glucogenic AAs) plus ketone bodies sustain the brain.",
      "clinical": "Absolute insulin deficiency in Type 1 DM mimics an extreme, unchecked fasting state → hyperglycemia + ketoacidosis (L06!)."
    }
  },
  {
    "id": "L5_p3_10",
    "topicId": "L5",
    "mode": "drill",
    "bloom": "L1",
    "type": "free_recall",
    "title": "TCA Cycle Yield & Rate-Limiting Enzyme",
    "source": "05 Slides (p. 23) · 05 Key Notes (p. 1)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Per single turn of the TCA cycle (1 Acetyl-CoA entering), state the exact yield of NADH, FADH₂, GTP/ATP, and CO₂, and name the primary rate-limiting enzyme.",
    "rubric": [
      {
        "label": "3 NADH, 1 FADH₂, 1 GTP (ATP), 2 CO₂",
        "groups": [
          [
            "3 nadh",
            "3"
          ],
          [
            "1 fadh2",
            "fadh"
          ],
          [
            "1 gtp",
            "1 atp",
            "gtp"
          ],
          [
            "2 co2",
            "co2"
          ]
        ]
      },
      {
        "label": "Rate-limiting enzyme: Isocitrate dehydrogenase",
        "groups": [
          [
            "isocitrate dehydrogenase"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "One turn of the TCA cycle yields 3 NADH, 1 FADH₂, 1 GTP (substrate-level phosphorylation), and 2 CO₂ (~10 ATP equivalent). Isocitrate dehydrogenase is the main rate-limiting step (activated by ADP/Ca²⁺, inhibited by ATP/NADH).",
      "mechanism": "Because 1 glucose produces 2 acetyl-CoA, multiply every per-turn TCA yield by 2 for full glucose accounting.",
      "clinical": "Thiamine (B1) deficiency impairs both PDH and α-ketoglutarate dehydrogenase in the TCA cycle, starving neurons of ATP (Wernicke encephalopathy, L11)."
    }
  },
  {
    "id": "L6_p3_01",
    "topicId": "L6",
    "mode": "drill",
    "bloom": "L2",
    "type": "free_recall",
    "title": "Cytosolic Citrate Lyase: Rate-Determining Bridge for FA Synthesis",
    "source": "06 Slides (pp. 5, 36) · 06 Key Notes (p. 1)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Acetyl-CoA is generated in mitochondria, yet fatty acid synthesis occurs in the cytosol. Explain how acetyl-CoA reaches the cytosol and identify the key cytosolic enzyme whose activity controls the supply of cytosolic acetyl-CoA.",
    "rubric": [
      {
        "label": "Exported as citrate (via citrate shuttle) across inner mitochondrial membrane",
        "groups": [
          [
            "citrate",
            "shuttle",
            "export",
            "transport"
          ]
        ]
      },
      {
        "label": "Cytosolic ATP-citrate lyase cleaves citrate → acetyl-CoA + oxaloacetate",
        "groups": [
          [
            "citrate lyase",
            "atp-citrate lyase",
            "acetyl-coa"
          ]
        ]
      },
      {
        "label": "Acetyl-CoA carboxylase (ACC) then converts acetyl-CoA → malonyl-CoA",
        "groups": [
          [
            "acc",
            "acetyl-coa carboxylase",
            "malonyl-coa"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Mitochondrial acetyl-CoA condenses with OAA to form citrate, which exits to the cytosol where cytosolic citrate lyase cleaves it back to acetyl-CoA + OAA (consuming ATP). The rate of fatty acid synthesis depends directly on cytosolic citrate lyase (and ACC).",
      "mechanism": "The released OAA is reduced to malate and converted to pyruvate via malic enzyme, generating cytosolic NADPH needed by fatty acid synthase!",
      "clinical": "Repeated CUHK past-paper [翻炒題] (22-23 Q7 & 24-25 Q16)! Watch out for distractors like 'cytosolic citrate synthase' or 'mitochondrial malate lyase'."
    }
  },
  {
    "id": "L6_p3_02",
    "topicId": "L6",
    "mode": "drill",
    "bloom": "L2",
    "type": "free_recall",
    "title": "Cholesteryl Ester Synthesis (ACAT vs. LCAT) & Lipoprotein Transport",
    "source": "06 Slides (p. 18) · 06 Key Notes (p. 1)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Compare free cholesterol with cholesteryl ester in terms of hydrophobicity, explain how cholesteryl ester is transported in blood (specifically in LDL/HDL cores), and distinguish ACAT from LCAT.",
    "rubric": [
      {
        "label": "Cholesteryl ester is MORE hydrophobic than free cholesterol (buried in lipoprotein core)",
        "groups": [
          [
            "more hydrophobic",
            "nonpolar",
            "core",
            "less hydrophilic"
          ]
        ]
      },
      {
        "label": "Transported inside lipoproteins such as LDL (NOT freely dissolved in plasma)",
        "groups": [
          [
            "ldl",
            "lipoprotein",
            "hdl",
            "transport"
          ]
        ]
      },
      {
        "label": "ACAT esterifies cholesterol intracellularly; LCAT esterifies cholesterol in plasma HDL",
        "groups": [
          [
            "acat",
            "intracellular",
            "cell"
          ],
          [
            "lcat",
            "plasma",
            "hdl"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Esterifying cholesterol's 3-OH with a fatty acid makes cholesteryl ester far MORE hydrophobic, allowing compact packing inside lipoprotein cores (especially LDL and HDL). ACAT acts intracellularly (liver/intestine/macrophages), whereas LCAT acts in plasma on HDL.",
      "mechanism": "Free cholesterol is amphipathic and sits in the outer phospholipid monolayer of lipoproteins, whereas cholesteryl esters pack into the nonpolar core.",
      "clinical": "Repeated CUHK past-paper [翻炒題] (21-22 Q51 & 24-25 Q12)! Trap: cholesteryl ester is NOT more hydrophilic and does NOT circulate freely like albumin."
    }
  },
  {
    "id": "L6_p3_03",
    "topicId": "L6",
    "mode": "drill",
    "bloom": "L2",
    "type": "compare",
    "title": "Lipoprotein Size, Density & Major Cargo Ranking",
    "source": "06 Slides (pp. 19, 20) · 06 Key Notes (p. 1)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Compare Chylomicrons, VLDL, IDL, LDL, and HDL across relative size/density and primary lipid/protein composition.",
    "rows": [
      {
        "feature": "Size order (largest → smallest) & density order (lowest → highest)",
        "expected": [
          "chylomicron",
          "vldl",
          "idl",
          "ldl",
          "hdl"
        ]
      },
      {
        "feature": "Major cargo of Chylomicrons & VLDL vs. LDL",
        "expected": [
          "triacylglycerol",
          "triglyceride",
          "tg",
          "cholesterol",
          "cholesteryl ester"
        ]
      },
      {
        "feature": "Most protein-rich (highest density) lipoprotein & its role",
        "expected": [
          "hdl",
          "protein",
          "reverse cholesterol"
        ]
      }
    ],
    "model": {
      "core": "Size (largest → smallest): Chylomicron > VLDL > IDL > LDL > HDL. Density runs in exact reverse because protein is denser than lipid: HDL is the smallest, densest, most protein-rich particle (~50% protein), carrying out reverse cholesterol transport.",
      "mechanism": "Chylomicrons carry dietary TG; VLDL carries hepatic endogenous TG; IDL is larger than LDL; LDL is the primary cholesterol-delivery particle to peripheral tissues.",
      "clinical": "Repeated CUHK past-paper [翻炒題] (21-22 Q52 & 24-25 Q14)! Classic true statement: 'IDL is larger than LDL'; classic false traps: 'Chylomicron is smaller than HDL' or 'LDL is protein-rich'."
    }
  },
  {
    "id": "L6_p3_04",
    "topicId": "L6",
    "mode": "apply",
    "bloom": "L3",
    "type": "free_recall",
    "title": "Glucagon Activation of Hormone-Sensitive Adipocytic Lipase",
    "source": "06 Slides (p. 11) · 06 Key Notes (pp. 1, 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "During fasting, pancreatic glucagon rises in the bloodstream. Identify which lipid-mobilizing enzyme in adipocytes is activated by glucagon, trace its signaling cascade, and contrast this with insulin's effect.",
    "rubric": [
      {
        "label": "Activates hormone-sensitive adipocytic lipase (HSL)",
        "groups": [
          [
            "adipocytic lipase",
            "hormone-sensitive lipase",
            "hsl",
            "lipase"
          ]
        ]
      },
      {
        "label": "Gs-GPCR → ↑ cAMP → PKA phosphorylates HSL and perilipin",
        "groups": [
          [
            "camp",
            "pka",
            "phosphorylat",
            "gpcr"
          ]
        ]
      },
      {
        "label": "Releases free fatty acids (FFAs) + glycerol; insulin inhibits HSL",
        "groups": [
          [
            "fatty acid",
            "glycerol",
            "insulin",
            "inhibit"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Glucagon (and epinephrine) activates hormone-sensitive adipocytic lipase (HSL) via cAMP/PKA phosphorylation, hydrolyzing stored triacylglycerols into free fatty acids (bound to plasma albumin) and glycerol.",
      "mechanism": "By contrast, glucagon INHIBITS cytosolic citrate lyase, ACC, fatty acid synthase, and HMG-CoA reductase (anabolic lipogenesis enzymes).",
      "clinical": "Repeated CUHK past-paper [翻炒題] (21-22 Q56 & 22-23 Q47)! Don't confuse adipocytic HSL (mobilizes stored fat in fasting) with capillary lipoprotein lipase (LPL, stimulated by insulin in fed state)."
    }
  },
  {
    "id": "L6_p3_05",
    "topicId": "L6",
    "mode": "apply",
    "bloom": "L4",
    "type": "free_recall",
    "title": "Type 1 Diabetes Mellitus: Ketoacidosis & Kussmaul Hyperventilation",
    "source": "06 Slides (p. 34) · 06 Key Notes (p. 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "A patient with untreated Type 1 diabetes presents with hyperglycemia, high plasma ketone bodies, and rapid deep breathing (hyperventilation). Explain (1) the insulin/glucagon hormone profile, (2) why unrestrained β-oxidation produces ketoacidosis, and (3) why hyperventilation occurs.",
    "rubric": [
      {
        "label": "Low/absent insulin + elevated plasma glucagon",
        "groups": [
          [
            "low insulin",
            "no insulin",
            "absent insulin"
          ],
          [
            "high glucagon",
            "increased glucagon",
            "elevated glucagon"
          ]
        ]
      },
      {
        "label": "Unchecked lipolysis → massive hepatic β-oxidation → excess acetyl-CoA → acidic ketone bodies (metabolic acidosis)",
        "groups": [
          [
            "lipolysis",
            "beta-oxidation",
            "β-oxidation",
            "acetyl-coa",
            "ketone",
            "acidosis"
          ]
        ]
      },
      {
        "label": "Hyperventilation blows off CO₂ to compensate for metabolic acidosis",
        "groups": [
          [
            "hyperventilat",
            "co2",
            "compensat",
            "ph",
            "kussmaul",
            "respiratory"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Untreated Type 1 DM features ↓ insulin and ↑ glucagon → unrestrained lipolysis and hepatic β-oxidation → excess acetyl-CoA shunted into acidic ketone bodies (acetoacetate, β-hydroxybutyrate) → high-anion-gap metabolic acidosis. Hyperventilation (Kussmaul breathing) expels CO₂ to defend arterial pH.",
      "mechanism": "Gluconeogenesis is ACTIVE (not inactive), worsening hyperglycemia; a low-fat diet does NOT cure DKA because endogenous adipose lipolysis drives ketogenesis—insulin is required.",
      "clinical": "Repeated CUHK past-paper [翻炒題] (21-22 Q55, 24-25 Q17, 22-23 Q9)! Classic traps: metabolic alkalosis (wrong—it's acidosis!) and low-fat diet curing DKA (wrong!)."
    }
  },
  {
    "id": "L6_p3_06",
    "topicId": "L6",
    "mode": "drill",
    "bloom": "L2",
    "type": "free_recall",
    "title": "β-Oxidation: Site, CoA Recruitment & Why RBCs Cannot Oxidize Fat",
    "source": "06 Slides (pp. 26, 28) · 06 Key Notes (p. 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "State the exact subcellular site of fatty acid β-oxidation, identify the four repeating steps (noting where CoA-SH is recruited), and explain why mature red blood cells CANNOT perform β-oxidation.",
    "rubric": [
      {
        "label": "Mitochondrial matrix (NOT ER)",
        "groups": [
          [
            "mitochondria",
            "matrix"
          ]
        ]
      },
      {
        "label": "4 steps: Oxidation (FAD) → Hydration → Oxidation (NAD⁺) → Thiolysis (recruits CoA-SH)",
        "groups": [
          [
            "oxidation",
            "hydration",
            "thiolysis",
            "coa",
            "coenzyme a"
          ]
        ]
      },
      {
        "label": "RBCs lack mitochondria → rely exclusively on anaerobic glycolysis",
        "groups": [
          [
            "rbc",
            "red blood cell",
            "lack mitochondria",
            "no mitochondria"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "β-Oxidation occurs in the mitochondrial matrix in 4 repeating cycles: oxidation (→ FADH₂), hydration, oxidation (→ NADH), and thiolysis—which recruits a free Coenzyme A (CoA-SH) in the final step to release acetyl-CoA. RBCs lack mitochondria, so they cannot perform β-oxidation.",
      "mechanism": "β-Oxidation uses FAD and NAD⁺ as electron acceptors (NOT NADPH, which is for fatty acid synthesis) and breaks down palmitate rather than synthesizing it.",
      "clinical": "Direct Past Paper 21-22 Q54! Notice the exact true statement: 'A coenzyme A is recruited in the last stage of beta oxidation'."
    }
  },
  {
    "id": "L6_p3_07",
    "topicId": "L6",
    "mode": "drill",
    "bloom": "L2",
    "type": "free_recall",
    "title": "Fatty Acid Synthase (FAS) & Acyl Carrier Protein (ACP)",
    "source": "06 Slides (p. 7) · 06 Key Notes (p. 1)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Describe the role of the acyl carrier protein (ACP) domain in cytosolic fatty acid synthase, name the electron donor required for the two reduction steps, and identify the primary 16-carbon end product.",
    "rubric": [
      {
        "label": "Elongating fatty acyl chain is covalently tethered to ACP (phosphopantetheine arm)",
        "groups": [
          [
            "acp",
            "acyl carrier protein",
            "tether",
            "bound",
            "elongat"
          ]
        ]
      },
      {
        "label": "Electron donor: NADPH (2 per cycle)",
        "groups": [
          [
            "nadph"
          ]
        ]
      },
      {
        "label": "Primary product: Palmitate (16:0 saturated fatty acid)",
        "groups": [
          [
            "palmitate",
            "palmitic",
            "16"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "During cytosolic fatty acid synthesis, the elongating hydrocarbon chain stays covalently bound to the acyl carrier protein (ACP) as FAS cycles through condensation (releasing CO₂), reduction (NADPH), dehydration, and reduction (NADPH) to produce 16-carbon palmitate.",
      "mechanism": "Malonyl-CoA donates 2 carbons per cycle while releasing CO₂ (decarboxylation drives condensation forward—CO₂ is released, NOT condensed with malonyl!).",
      "clinical": "Direct Past Paper 21-22 Q50! Desaturation and elongation beyond C16 occur later in the smooth ER."
    }
  },
  {
    "id": "L6_p3_08",
    "topicId": "L6",
    "mode": "apply",
    "bloom": "L3",
    "type": "free_recall",
    "title": "Familial Hypercholesterolemia (FH): Receptor Classes & Oxidative Stress",
    "source": "06 Slides (pp. 21, 22) · 06 Key Notes (p. 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "In Familial Hypercholesterolemia (FH), mutations in the LDL receptor (LDLR) gene impair hepatic LDL clearance. Distinguish Class I vs. Class III LDLR defects, and explain why FH patients exhibit elevated plasma reactive oxygen species (ROS) and tendon xanthomas.",
    "rubric": [
      {
        "label": "Class I = complete absence of LDLR synthesis; Class II = ER-to-Golgi transport defect; Class III = defective LDL binding domain",
        "groups": [
          [
            "class i",
            "absent",
            "no receptor"
          ],
          [
            "class iii",
            "binding"
          ]
        ]
      },
      {
        "label": "Accumulated plasma LDL undergoes oxidation → elevated ROS & foam-cell atherosclerosis",
        "groups": [
          [
            "oxidiz",
            "ros",
            "reactive oxygen",
            "foam cell",
            "atherosclero"
          ]
        ]
      },
      {
        "label": "Cholesterol deposits in tendons (Achilles xanthomas) & eyelids (xanthelasma)",
        "groups": [
          [
            "xanthoma",
            "tendon",
            "achilles",
            "xanthelasma"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "In FH, Class I = absent LDLR synthesis, Class II = defective ER→Golgi transport, Class III = abnormal LDL-binding domain, Class IV = defective clustering in clathrin pits. Prolonged plasma LDL residence elevates oxidized LDL and reactive oxygen species (ROS), driving premature atherosclerosis and tendon xanthomas.",
      "mechanism": "Because macrophages take up oxidized LDL via unregulated scavenger receptors (SR-A/CD36), they become lipid-laden foam cells in arterial plaques.",
      "clinical": "Direct Past Paper 21-22 Q53! Catch the classic swap trap: absence of LDLR is Class I (NOT Class II), and abnormal binding domain is Class III (NOT Class I)."
    }
  },
  {
    "id": "L6_p3_09",
    "topicId": "L6",
    "mode": "drill",
    "bloom": "L1",
    "type": "free_recall",
    "title": "Endogenous Hepatic Cholesterol Synthesis Pathway",
    "source": "06 Slides (pp. 7, 8) · 06 Key Notes (p. 1)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Trace the key intermediates of endogenous hepatic cholesterol synthesis from its 2-carbon precursor, naming the committed rate-limiting enzyme, the electron donor, and the 30-carbon cyclized intermediate.",
    "rubric": [
      {
        "label": "All 27 carbons derived from Acetyl-CoA",
        "groups": [
          [
            "acetyl-coa",
            "acetyl coa"
          ]
        ]
      },
      {
        "label": "HMG-CoA reductase (rate-limiting) produces Mevalonate using NADPH",
        "groups": [
          [
            "hmg-coa reductase",
            "mevalonate",
            "nadph"
          ]
        ]
      },
      {
        "label": "30-carbon squalene cyclizes → lanosterol → decarboxylated to 27-carbon cholesterol",
        "groups": [
          [
            "squalene",
            "30",
            "lanosterol",
            "decarboxylat",
            "cyclis"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "All 27 carbons of cholesterol come from Acetyl-CoA: 3 Acetyl-CoA → HMG-CoA → Mevalonate (via HMG-CoA reductase, using NADPH) → 5C isoprenoids → 15C farnesyl-PP → 30C squalene → cyclization to lanosterol → decarboxylation/demethylation of 30C intermediate → 27C cholesterol.",
      "mechanism": "Uses NADPH (NOT NADH) and ATP; regulated by SREBP-2 transcription, insulin (activates), glucagon (inhibits), and feedback inhibition by intracellular cholesterol.",
      "clinical": "Direct Past Paper 21-22 Q49 & 22-23 Q8! Notice 'decarboxylation of 30-carbon intermediate' (30C → 27C) vs. trap 'cyclisation of 15-carbon intermediate' (squalene is 30C!)."
    }
  },
  {
    "id": "L6_p3_10",
    "topicId": "L6",
    "mode": "apply",
    "bloom": "L3",
    "type": "free_recall",
    "title": "Carnitine Shuttle & Malonyl-CoA Reciprocal Control",
    "source": "06 Slides (pp. 25, 26) · 06 Key Notes (p. 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Long-chain fatty acyl-CoAs cannot cross the inner mitochondrial membrane directly. Explain how the carnitine shuttle (CPT-I/CPT-II) transports them and how malonyl-CoA prevents simultaneous fatty acid synthesis and β-oxidation.",
    "rubric": [
      {
        "label": "CPT-I on outer mitochondrial membrane converts acyl-CoA → acylcarnitine (crosses via translocase; CPT-II regenerates acyl-CoA in matrix)",
        "groups": [
          [
            "cpt-1",
            "cpt-i",
            "cpt1",
            "carnitine",
            "acylcarnitine"
          ]
        ]
      },
      {
        "label": "Malonyl-CoA (first intermediate of FA synthesis) allosterically INHIBITS CPT-I",
        "groups": [
          [
            "malonyl-coa",
            "inhibit",
            "cpt",
            "block"
          ]
        ]
      },
      {
        "label": "Prevents futile cycle of simultaneous FA synthesis and breakdown",
        "groups": [
          [
            "futile",
            "simultaneous",
            "reciprocal",
            "fed"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "CPT-I converts long-chain acyl-CoA + carnitine → acylcarnitine for inner-membrane transport (reversed by CPT-II in matrix). In the fed state, high malonyl-CoA directly inhibits CPT-I, shutting down β-oxidation while FA synthesis is active.",
      "mechanism": "Short- and medium-chain fatty acids (<12C) diffuse into mitochondria independently of carnitine.",
      "clinical": "CPT-I deficiency causes hypoketotic hypoglycemia during fasting because liver cannot oxidize long-chain fatty acids to fuel gluconeogenesis or make ketones."
    }
  },
  {
    "id": "L7_p3_02",
    "topicId": "L7",
    "mode": "drill",
    "bloom": "L2",
    "type": "free_recall",
    "title": "Factors Decreasing Plasma Membrane Fluidity",
    "source": "07 Slides (pp. 26, 27) · 07 Key Notes (pp. 1, 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Predict how each factor alters plasma membrane fluidity: (1) increasing fatty-acyl hydrocarbon tail length, (2) increasing cis-double bonds, (3) lowering temperature, and (4) cholesterol at physiological body temperature.",
    "rubric": [
      {
        "label": "Longer hydrocarbon tails DECREASE fluidity (stronger van der Waals packing)",
        "groups": [
          [
            "longer",
            "length",
            "decrease fluidity",
            "less fluid",
            "van der waals"
          ]
        ]
      },
      {
        "label": "More cis-double bonds INCREASE fluidity (kinks prevent tight packing)",
        "groups": [
          [
            "double bond",
            "unsaturated",
            "kink",
            "increase fluidity",
            "more fluid"
          ]
        ]
      },
      {
        "label": "Lower temperature decreases fluidity; cholesterol buffers fluidity (reduces at high T, prevents freezing at low T)",
        "groups": [
          [
            "temperature",
            "cholesterol",
            "buffer",
            "rigid",
            "pack"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Membrane fluidity DECREASES with longer hydrocarbon tails, saturated chains (fewer double bonds), and lower temperature. Cis-double bonds introduce rigid kinks that increase fluidity.",
      "mechanism": "Cholesterol acts as a bidirectional fluidity buffer: its rigid steroid ring restricts phospholipid movement at warm body temperature (decreasing fluidity) while preventing tight crystalline packing in the cold.",
      "clinical": "Direct Past Paper 12-13 Q5 & 24-25 Q24! Exact tested answer: 'Increase the length of the hydrocarbon tail' decreases fluidity."
    }
  },
  {
    "id": "L7_p3_03",
    "topicId": "L7",
    "mode": "drill",
    "bloom": "L1",
    "type": "free_recall",
    "title": "Membrane Asymmetry: Phosphatidylserine & Outer-Leaflet Glycolipids",
    "source": "07 Slides (pp. 12, 14) · 07 Key Notes (p. 1)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Which phospholipid is restricted exclusively to the INNER (cytosolic) leaflet of a healthy plasma membrane, which lipids sit exclusively on the OUTER leaflet, and what biological signal occurs when phosphatidylserine flips to the outer leaflet?",
    "rubric": [
      {
        "label": "Phosphatidylserine (PS) restricted to INNER leaflet in healthy cells",
        "groups": [
          [
            "phosphatidylserine",
            "inner",
            "cytosolic"
          ]
        ]
      },
      {
        "label": "Glycolipids & sphingomyelin enriched on OUTER leaflet",
        "groups": [
          [
            "glycolipid",
            "sphingomyelin",
            "outer",
            "extracellular"
          ]
        ]
      },
      {
        "label": "Externalized PS acts as an 'eat-me' signal for macrophages during APOPTOSIS",
        "groups": [
          [
            "apoptosis",
            "macrophage",
            "phagocyt",
            "eat-me",
            "eat me",
            "flip"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "In healthy cells, phosphatidylserine (PS) is kept strictly on the INNER cytosolic leaflet by ATP-dependent flippases, whereas glycolipids and sphingomyelin sit on the OUTER leaflet.",
      "mechanism": "During apoptosis, scramblases flip negatively charged PS to the outer leaflet, marking the dying cell for quiet clearance by macrophages (and providing a docking surface for clotting factors on activated platelets!).",
      "clinical": "Repeated CUHK past-paper [翻炒題] (19-20 Q14 & 22-23 Q35)! Annexin V staining detects externalized PS in apoptosis assays."
    }
  },
  {
    "id": "L7_p3_04",
    "topicId": "L7",
    "mode": "drill",
    "bloom": "L1",
    "type": "fill_blank",
    "title": "Glucose-6-Phosphatase & Smooth ER Specialization",
    "source": "07 Slides (p. 43) · 07 Key Notes (p. 3)",
    "highYield": true,
    "isSaq": false,
    "prompt": "The enzyme ___ (which catalyzes the final step releasing free glucose into blood during gluconeogenesis/glycogenolysis) is embedded in the membrane of the ___, which also synthesizes steroid hormones/lipids, detoxifies drugs via CYP450, and stores ___.",
    "blanks": [
      {
        "label": "Hepatic glucose-releasing enzyme",
        "answers": [
          "glucose-6-phosphatase",
          "g6pase",
          "glucose 6 phosphatase"
        ]
      },
      {
        "label": "Organelle membrane",
        "answers": [
          "smooth er",
          "ser",
          "smooth endoplasmic reticulum"
        ]
      },
      {
        "label": "Stored signaling ion",
        "answers": [
          "calcium",
          "ca2+",
          "ca"
        ]
      }
    ],
    "model": {
      "core": "Glucose-6-phosphatase resides in the smooth ER (sER) membrane (in liver and kidney, NOT skeletal muscle). Smooth ER also handles lipid/steroid synthesis, CYP450 drug detoxification, and Ca²⁺ storage.",
      "mechanism": "Because skeletal muscle lacks sER glucose-6-phosphatase, muscle glycogen can only fuel muscle glycolysis—never raise blood glucose.",
      "clinical": "Direct Past Paper 18-19 Q34! Deficiency of G6Pase causes von Gierke disease (Glycogen Storage Disease Type Ia: severe fasting hypoglycemia & hepatomegaly)."
    }
  },
  {
    "id": "L7_p3_05",
    "topicId": "L7",
    "mode": "apply",
    "bloom": "L3",
    "type": "free_recall",
    "title": "Zellweger Syndrome vs. Tay-Sachs Disease (Organelle Pathology)",
    "source": "07 Slides (pp. 50, 51) · 07 Key Notes (p. 3)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Differentiate the underlying organelle defect and biochemical consequence of Zellweger syndrome versus Tay-Sachs disease.",
    "rubric": [
      {
        "label": "Zellweger syndrome: mutation in PEX genes impairing PEROXISOME biogenesis → accumulation of very-long-chain fatty acids (VLCFAs)",
        "groups": [
          [
            "zellweger",
            "peroxisome",
            "pex",
            "vlcfa",
            "very-long-chain"
          ]
        ]
      },
      {
        "label": "Tay-Sachs disease: LYSOSOMAL hexosaminidase A deficiency → accumulation of GM2 ganglioside in neurons",
        "groups": [
          [
            "tay-sachs",
            "lysosom",
            "hexosaminidase",
            "gm2",
            "ganglioside"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Zellweger syndrome is a peroxisomal biogenesis disorder (defective PEX import proteins → empty 'peroxisome ghosts', VLCFA buildup, hypotonia, hepatomegaly). Tay-Sachs is a lysosomal storage disease (defective β-hexosaminidase A → GM2 ganglioside accumulation → cherry-red macula & neurodegeneration).",
      "mechanism": "Peroxisomes oxidize VLCFAs (>22C) and synthesize plasmalogens (myelin lipids) while using catalase to neutralize H₂O₂.",
      "clinical": "Triple-repeated CUHK past-paper [翻炒題] (19-20 Q25, 20-21 Q16, 24-25 Q23)! Notice how Tay-Sachs options are used as distractors in the Zellweger MCQ."
    }
  },
  {
    "id": "L7_p3_07",
    "topicId": "L7",
    "mode": "drill",
    "bloom": "L1",
    "type": "free_recall",
    "title": "Nuclear Envelope Architecture & Common Exam Traps",
    "source": "07 Slides (p. 39) · 07 Key Notes (p. 3)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Correct three common misconceptions about the human somatic cell nucleus: (1) membrane layers, (2) chromosome count, and (3) how macromolecules cross the nuclear envelope.",
    "rubric": [
      {
        "label": "DOUBLE lipid bilayer (outer membrane continuous with rough ER)",
        "groups": [
          [
            "double",
            "two",
            "2 layer",
            "bilayer"
          ]
        ]
      },
      {
        "label": "46 chromosomes = 23 pairs (NOT 46 pairs!)",
        "groups": [
          [
            "23 pair",
            "46 chromosome",
            "not 46 pair"
          ]
        ]
      },
      {
        "label": "Nuclear pore complexes (NPCs) perforate the envelope for regulated transport",
        "groups": [
          [
            "pore",
            "nuclear pore",
            "npc"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "The nucleus has a DOUBLE membrane perforated by nuclear pore complexes (outer membrane continuous with rER) and contains 46 chromosomes (23 pairs—NOT 46 pairs!).",
      "mechanism": "The inner nuclear membrane is lined by the nuclear lamina (intermediate filaments made of lamins A/B/C).",
      "clinical": "Triple-repeated CUHK past-paper [翻炒題] (12-13 Q7, 19-20 Q12, 24-25 Q25)! Hutchinson-Gilford progeria arises from lamin A mutation."
    }
  },
  {
    "id": "L7_p3_08",
    "topicId": "L7",
    "mode": "drill",
    "bloom": "L2",
    "type": "free_recall",
    "title": "Phospholipid Mobility: Lateral Diffusion vs. Flip-Flop",
    "source": "07 Slides (p. 25) · 07 Key Notes (p. 1)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Compare the speed and energy requirement of lateral diffusion, rotation, and transverse 'flip-flop' of phospholipids within the plasma membrane bilayer.",
    "rubric": [
      {
        "label": "Lateral diffusion & rotation within one leaflet are RAPID and spontaneous (no ATP)",
        "groups": [
          [
            "lateral",
            "rapid",
            "fast",
            "spontaneous",
            "same leaflet"
          ]
        ]
      },
      {
        "label": "Transverse flip-flop between leaflets is VERY SLOW spontaneously because polar head must cross hydrophobic core",
        "groups": [
          [
            "flip-flop",
            "transverse",
            "slow",
            "rare",
            "polar head",
            "hydrophobic"
          ]
        ]
      },
      {
        "label": "Catalyzed by flippases/floppases (ATP) or scramblases",
        "groups": [
          [
            "flippase",
            "floppase",
            "scramblase",
            "atp"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Phospholipids rotate and diffuse laterally within their own leaflet millions of times per second, but spontaneous transverse flip-flop between leaflets is extremely slow (hours/days) due to the high energy barrier of dragging a polar head through the hydrophobic core.",
      "mechanism": "ATP-dependent flippases (outer → inner) and floppases (inner → outer) actively maintain membrane leaflet asymmetry.",
      "clinical": "In healthy cells, flippases keep phosphatidylserine (PS) on the inner leaflet; during apoptosis, scramblase flips PS to the outer leaflet as an eat-me signal for macrophages (detected by Annexin V)."
    }
  },
  {
    "id": "L7_p3_09",
    "topicId": "L7",
    "mode": "drill",
    "bloom": "L2",
    "type": "free_recall",
    "title": "Functions of Plasma Membrane Proteins (and What They Do NOT Do)",
    "source": "07 Slides (pp. 21, 28) · 07 Key Notes (pp. 1, 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "List four core functions of plasma membrane proteins, and explain why 'synthesizing proteins' is NOT a function of plasma membrane proteins.",
    "rubric": [
      {
        "label": "Transport (channels/carriers), receptors/signaling, enzymatic catalysis, cell junctions/anchoring",
        "groups": [
          [
            "transport",
            "channel",
            "carrier"
          ],
          [
            "receptor",
            "signal"
          ],
          [
            "enzyme",
            "cataly"
          ],
          [
            "junction",
            "adhesion",
            "anchor"
          ]
        ]
      },
      {
        "label": "Protein synthesis occurs on RIBOSOMES (cytosol / rough ER), not plasma membrane proteins",
        "groups": [
          [
            "ribosome",
            "rough er",
            "cytosol",
            "not synthesize"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Plasma membrane proteins mediate transport (e.g., GLUT glucose transporters), signal reception, enzymatic reactions (e.g., adenylyl cyclase), and cell-cell junctions/adhesion—they do NOT synthesize proteins (that is the role of ribosomes).",
      "mechanism": "Integral proteins span the bilayer (amphipathic α-helices/β-barrels); peripheral proteins attach non-covalently to membrane surfaces.",
      "clinical": "Direct Past Paper 12-13 Q6!"
    }
  },
  {
    "id": "L7_p3_10",
    "topicId": "L7",
    "mode": "apply",
    "bloom": "L3",
    "type": "free_recall",
    "title": "Lipid Bilayer Orientation & Hydrophobic Exclusion",
    "source": "07 Slides (pp. 8, 23) · 07 Key Notes (p. 1)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Explain how amphipathic phospholipids spontaneously self-assemble into a closed bilayer in water, specifying the orientation of H-bond-forming heads vs. water-repelling tails, and predict what happens if a detergent (micelle-former) is added at high concentration.",
    "rubric": [
      {
        "label": "Hydrophilic H-bond-forming heads face OUTWARD toward aqueous cytosol & ECF",
        "groups": [
          [
            "head",
            "outward",
            "hydrophilic",
            "water",
            "polar"
          ]
        ]
      },
      {
        "label": "Hydrophobic water-repelling tails face INWARD forming nonpolar core",
        "groups": [
          [
            "tail",
            "inward",
            "hydrophobic",
            "water-repelling",
            "core"
          ]
        ]
      },
      {
        "label": "Detergents solubilize membranes into mixed micelles, extracting integral proteins",
        "groups": [
          [
            "detergent",
            "micelle",
            "solubiliz",
            "disrupt"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "In the lipid bilayer, polar H-bond-forming heads face outward toward water while hydrophobic water-repelling fatty-acyl tails face inward. High detergent concentrations disrupt the bilayer into soluble mixed micelles.",
      "mechanism": "Cylindrical two-tailed phospholipids favor planar bilayers, whereas cone-shaped single-tailed detergents form spherical micelles.",
      "clinical": "Repeated CUHK past-paper [翻炒題] (18-19 Q33 & 23-24 Q32)! Exact wording tested: 'water repelling tails facing inward'."
    }
  },
  {
    "id": "L8_p3_01",
    "topicId": "L8",
    "mode": "drill",
    "bloom": "L2",
    "type": "free_recall",
    "title": "Nuclear Protein Synthesis & Import (vs. Secretory Pathway Trap)",
    "source": "08 Slides (pp. 9, 10) · 08 Key Notes (p. 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Where are nuclear proteins (e.g., histones, DNA polymerases) synthesized, what targeting sequence directs them into the nucleus, and how do they cross the nuclear envelope?",
    "rubric": [
      {
        "label": "Synthesized on FREE ribosomes in the cytoplasm (NOT rough ER)",
        "groups": [
          [
            "cytoplasm",
            "cytosol",
            "free ribosome"
          ]
        ]
      },
      {
        "label": "Contain a Nuclear Localization Signal (NLS, rich in basic Lys/Arg) — NOT cleaved after import",
        "groups": [
          [
            "nls",
            "nuclear localization",
            "signal",
            "basic",
            "lys",
            "arg"
          ]
        ]
      },
      {
        "label": "Imported as FOLDED proteins through Nuclear Pore Complexes via importin + Ran-GTP (NOT clathrin vesicles)",
        "groups": [
          [
            "nuclear pore",
            "npc",
            "importin",
            "ran",
            "folded"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Nuclear proteins are synthesized on free ribosomes in the cytoplasm, carry a basic Nuclear Localization Signal (NLS), and are imported in their folded state through nuclear pores via importins and the Ran-GTP gradient—NOT via rough ER or clathrin vesicles.",
      "mechanism": "Unlike ER signal peptides, the NLS is NOT cleaved off after nuclear entry so proteins can be re-imported after every mitotic nuclear envelope breakdown.",
      "clinical": "Triple-repeated CUHK past-paper [翻炒題] (13-14 Q26, 20-21 Q19, 24-25 Q30)! Exact correct choice: 'They are synthesized in the cytoplasm'."
    }
  },
  {
    "id": "L8_p3_02",
    "topicId": "L8",
    "mode": "apply",
    "bloom": "L3",
    "type": "free_recall",
    "title": "Taxol (Paclitaxel) Mechanism as an Anti-Cancer Drug",
    "source": "08 Slides (p. 59) · 08 Key Notes (p. 3)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Explain how Taxol (paclitaxel) acts on microtubules to arrest rapidly dividing cancer cells, and contrast its mechanism with colchicine / vinca alkaloids.",
    "rubric": [
      {
        "label": "Taxol binds microtubules and STABILIZES them, preventing depolymerization",
        "groups": [
          [
            "stabiliz",
            "prevent depolymeriz",
            "microtubule",
            "freeze"
          ]
        ]
      },
      {
        "label": "Arrests mitosis (blocks mitotic spindle shortening/anaphase chromosome separation) → apoptosis",
        "groups": [
          [
            "mitosis",
            "spindle",
            "anaphase",
            "arrest",
            "cell division"
          ]
        ]
      },
      {
        "label": "Contrast: Colchicine/vincristine bind free tubulin dimers to PREVENT polymerization",
        "groups": [
          [
            "colchicine",
            "vincristine",
            "vinblastine",
            "prevent polymeriz",
            "depolymeriz"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Taxol binds polymerized microtubules to STABILIZE them and block depolymerization, freezing the mitotic spindle and arresting cancer cells in M phase. By contrast, colchicine and vincristine bind tubulin dimers to block polymerization.",
      "mechanism": "Mitotic chromosome segregation requires dynamic instability (both assembly and disassembly of kinetochore microtubules).",
      "clinical": "Triple-repeated CUHK past-paper [翻炒題] (15-16 Q28, 21-22 Q23, 24-25 Q27)! Exact tested answer: 'It combines with microtubules to stabilize the structure'."
    }
  },
  {
    "id": "L8_p3_03",
    "topicId": "L8",
    "mode": "apply",
    "bloom": "L3",
    "type": "free_recall",
    "title": "Mannose-6-Phosphate (M6P) Sorting & I-Cell Disease",
    "source": "08 Slides (p. 14) · 08 Key Notes (p. 1)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Trace where the mannose-6-phosphate (M6P) tag is added to lysosomal hydrolases, where it binds the M6P receptor, how the enzyme dissociates in the late endosome, and what goes wrong in Inclusion-cell (I-cell) disease.",
    "rubric": [
      {
        "label": "M6P tag added in cis-Golgi (NOT rough ER); binds M6P receptor in trans-Golgi network (TGN)",
        "groups": [
          [
            "cis-golgi",
            "golgi",
            "trans-golgi",
            "tgn"
          ]
        ]
      },
      {
        "label": "Clathrin-coated vesicles transport to late endosome; acidic low pH causes enzyme dissociation from M6P receptor",
        "groups": [
          [
            "clathrin",
            "low ph",
            "acidic",
            "endosome",
            "dissociat"
          ]
        ]
      },
      {
        "label": "I-cell disease: defective GlcNAc-phosphotransferase → no M6P tag → lysosomal enzymes secreted outside cell",
        "groups": [
          [
            "i-cell",
            "phosphotransferase",
            "no m6p",
            "secret",
            "extracellular",
            "plasma"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Lysosomal enzymes receive their M6P tag in the cis-Golgi, bind M6P receptors in the trans-Golgi network, travel in clathrin-coated vesicles to late endosomes, and dissociate at acidic pH. In I-cell disease, defective Golgi phosphotransferase fails to add M6P, so enzymes are secreted into plasma while undigested inclusions pile up in lysosomes.",
      "mechanism": "Acidic endosomal pH releases the enzyme from the M6P receptor (and a phosphatase removes the phosphate), allowing empty M6P receptors to recycle back to the TGN.",
      "clinical": "Directly tested in Past Paper 14-15 Q29 & 15-16 Q26!"
    }
  },
  {
    "id": "L8_p3_04",
    "topicId": "L8",
    "mode": "drill",
    "bloom": "L2",
    "type": "sequence",
    "title": "Receptor-Mediated Endocytosis (LDL Uptake) & Clathrin Trap",
    "source": "08 Slides (p. 26) · 08 Key Notes (p. 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Order the steps of clathrin-dependent receptor-mediated endocytosis, and explain the role of adaptor proteins and uncoating.",
    "steps": [
      "Ligand (e.g., LDL) binds specific transmembrane receptors on plasma membrane",
      "Adaptor proteins (AP2) link receptors to clathrin triskelions to form a coated pit",
      "Dynamin pinches off the clathrin-coated vesicle",
      "Clathrin coat disassembles (uncoating) before vesicle fuses with early endosome"
    ],
    "whyPrompt": "Why must the clathrin coat be removed before fusion, and what exact role do adaptor proteins play?",
    "whyRubric": [
      {
        "label": "Adaptor proteins (AP2) bridge clathrin triskelions to cargo receptor cytoplasmic tails",
        "groups": [
          [
            "adaptor",
            "link",
            "bridge",
            "receptor",
            "clathrin"
          ]
        ]
      },
      {
        "label": "Uncoating exposes SNAREs needed for fusion with early endosome (coated vesicles do NOT fuse directly!)",
        "groups": [
          [
            "uncoat",
            "snare",
            "fuse",
            "early endosome",
            "expose"
          ]
        ]
      }
    ],
    "model": {
      "core": "Adaptor proteins link clathrin triskelions to cargo receptors to form a coated pit; dynamin pinches off the vesicle, which MUST uncoat before fusing with the early endosome.",
      "mechanism": "A classic clathrin cage uses 36 clathrin triskelions (NOT 38—watch that exact CUHK MCQ distractor!).",
      "clinical": "THE most recycled L08 question (7+ exam years)! Always pick 'linkage of clathrins with receptors by adaptor proteins' and reject '38 triskelions' or 'fusion of coated vesicle directly with lysosome'."
    }
  },
  {
    "id": "L8_p3_05",
    "topicId": "L8",
    "mode": "drill",
    "bloom": "L2",
    "type": "sequence",
    "title": "Insulin Biosynthesis & Regulated Secretory Pathway",
    "source": "08 Slides (p. 15) · 08 Key Notes (p. 1)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Order the proteolytic maturation of insulin from translation to secretion, and explain why C-peptide is clinically useful.",
    "steps": [
      "Preproinsulin (signal + B + C + A chains) synthesized on rough ER ribosomes",
      "ER signal peptide cleaved in rough ER lumen → Proinsulin folds with disulfide bonds",
      "Proinsulin sorted through Golgi into immature secretory granules",
      "Endopeptidases cleave C-peptide → mature insulin (A+B chains) + equimolar C-peptide secreted"
    ],
    "whyPrompt": "How does C-peptide help clinicians distinguish endogenous insulin production from injected exogenous insulin?",
    "whyRubric": [
      {
        "label": "Endogenous β-cells co-secrete C-peptide and insulin in 1:1 ratio; injected insulin lacks C-peptide",
        "groups": [
          [
            "equimolar",
            "1:1",
            "endogenous",
            "exogenous",
            "injected",
            "lack"
          ]
        ]
      }
    ],
    "model": {
      "core": "Preproinsulin (rER) → signal peptide cleaved → Proinsulin (disulfide-bonded in rER, packaged in Golgi) → C-peptide cleaved in secretory granules → mature insulin (A & B chains) + C-peptide.",
      "mechanism": "Watch the past-paper traps: Proinsulin does NOT still contain the signal sequence, and preproinsulin is synthesized in rER (NOT Golgi).",
      "clinical": "Triple-repeated CUHK past-paper [翻炒題] (13-14 Q28, 15-16 Q28, 17-18 Q27)! High insulin + LOW C-peptide = factitious exogenous insulin injection."
    }
  },
  {
    "id": "L8_p3_06",
    "topicId": "L8",
    "mode": "drill",
    "bloom": "L1",
    "type": "free_recall",
    "title": "Facilitated Diffusion of Charged Ions Down a Gradient",
    "source": "08 Slides (p. 2) · 08 Key Notes (p. 1)",
    "highYield": true,
    "isSaq": false,
    "prompt": "A charged ion (like K⁺ or Na⁺) moves from a region of higher electrochemical concentration to lower concentration across a lipid bilayer. Which transport mechanism is required and why can it not use simple diffusion?",
    "rubric": [
      {
        "label": "Facilitated diffusion (via ion channels or carrier proteins)",
        "groups": [
          [
            "facilitated diffusion",
            "channel",
            "carrier"
          ]
        ]
      },
      {
        "label": "Charged ions are hydrophilic/hydrated and repelled by the hydrophobic bilayer core",
        "groups": [
          [
            "hydrophobic",
            "core",
            "impermeab",
            "charged",
            "hydration",
            "polar"
          ]
        ]
      },
      {
        "label": "No ATP required (moves passively down gradient)",
        "groups": [
          [
            "passive",
            "no atp",
            "down gradient"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Charged ions moving down their electrochemical gradient require facilitated diffusion through transmembrane ion channels or carriers (passive, no ATP).",
      "mechanism": "Only small, uncharged nonpolar molecules (O₂, CO₂, N₂, steroids) cross via simple diffusion; ions carry tightly bound hydration shells that cannot enter the nonpolar lipid core.",
      "clinical": "Direct Past Paper 12-13 Q9!"
    }
  },
  {
    "id": "L8_p3_07",
    "topicId": "L8",
    "mode": "drill",
    "bloom": "L2",
    "type": "compare",
    "title": "Three Cytoskeletal Filaments: Polarity, Motors & Diameter",
    "source": "08 Slides (pp. 50, 51) · 08 Key Notes (p. 3)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Compare microfilaments (actin), intermediate filaments, and microtubules by diameter, structural polarity, and associated motor proteins.",
    "rows": [
      {
        "feature": "Microfilaments (actin): diameter, polarity, motor",
        "expected": [
          "7",
          "polar",
          "myosin"
        ]
      },
      {
        "feature": "Intermediate filaments (keratin/vimentin/lamins): diameter, polarity, motor",
        "expected": [
          "10",
          "non-polar",
          "apolar",
          "no motor",
          "none"
        ]
      },
      {
        "feature": "Microtubules (α/β-tubulin): diameter, polarity, motors",
        "expected": [
          "25",
          "polar",
          "kinesin",
          "dynein"
        ]
      }
    ],
    "model": {
      "core": "Actin microfilaments (~7 nm, polar, myosin motors) drive cell cortex tension/contraction/cytokinesis. Intermediate filaments (~10 nm, non-polar, NO motors, no ATP/GTP) provide mechanical tensile strength. Microtubules (~25 nm, polar, kinesin to + end / dynein to - end) form mitotic spindles, cilia/flagella, and organelle highways.",
      "mechanism": "Kinesin walks toward the (+) end (anterograde, cell periphery); dynein walks toward the (-) end (retrograde, toward MTOC/centrosome).",
      "clinical": "Primary ciliary dyskinesia (Kartagener syndrome) is caused by defective dynein arms → chronic sinusitis, bronchiectasis, male infertility, and situs inversus."
    }
  },
  {
    "id": "L8_p3_08",
    "topicId": "L8",
    "mode": "drill",
    "bloom": "L1",
    "type": "free_recall",
    "title": "Professional Phagocytes & Phagocytosis",
    "source": "08 Slides (pp. 19, 28) · 08 Key Notes (pp. 2, 3)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Which human blood/tissue cell types act as professional phagocytes, and what cytoskeletal filament drives pseudopod extension around bacteria?",
    "rubric": [
      {
        "label": "Neutrophils, macrophages (monocytes), and dendritic cells",
        "groups": [
          [
            "neutrophil",
            "macrophage",
            "monocyte",
            "dendritic"
          ]
        ]
      },
      {
        "label": "Actin microfilament polymerization drives pseudopod formation",
        "groups": [
          [
            "actin",
            "microfilament",
            "pseudopod"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Neutrophils and macrophages (plus dendritic cells) are professional phagocytes; actin polymerization drives membrane pseudopods to engulf pathogens into phagosomes.",
      "mechanism": "Erythrocytes, neurons, and intestinal enterocytes do NOT perform phagocytosis.",
      "clinical": "Direct Past Paper 14-15 Q26! Chronic granulomatous disease (defective NADPH oxidase) impairs oxidative killing inside neutrophil phagolysosomes."
    }
  },
  {
    "id": "L9_p3_01",
    "topicId": "L9",
    "mode": "drill",
    "bloom": "L1",
    "type": "compare",
    "title": "Extrinsic vs. Intrinsic Apoptotic Pathways",
    "source": "09 Slides (pp. 44, 45) · 09 Key Notes (p. 3)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Compare the extrinsic (death-receptor) and intrinsic (mitochondrial) pathways of apoptosis by trigger, key adapter/complex, initiator caspase, and shared executioner caspase.",
    "rows": [
      {
        "feature": "Extrinsic pathway (ligand, receptor, initiator caspase)",
        "expected": [
          "fas",
          "tnf",
          "death receptor",
          "caspase-8",
          "caspase 8",
          "caspase-10"
        ]
      },
      {
        "feature": "Intrinsic pathway (organelle signal, complex, initiator caspase)",
        "expected": [
          "mitochondri",
          "cytochrome c",
          "apaf-1",
          "apoptosome",
          "caspase-9",
          "caspase 9"
        ]
      },
      {
        "feature": "Convergent executioner caspase & key feature vs. necrosis",
        "expected": [
          "caspase-3",
          "caspase 3",
          "no inflammation",
          "bleb",
          "dna ladder"
        ]
      }
    ],
    "model": {
      "core": "Extrinsic pathway: FasL/TNF binds death receptor → DISC → activates Caspase-8 (and -10). Intrinsic pathway: cellular stress/DNA damage → Bax/Bak permeabilize mitochondria → Cytochrome c release → binds Apaf-1 (apoptosome) → activates Caspase-9. Both converge on executioner Caspase-3.",
      "mechanism": "Apoptosis is ATP-dependent, keeps membranes intact (forming apoptotic bodies with flipped PS), and causes NO inflammation—unlike necrotic cell lysis.",
      "clinical": "Quadruple-repeated CUHK past-paper [翻炒題] (2014–2018)! Memorize the exact pairing: Extrinsic = FasL + Caspase-8; Intrinsic = Cytochrome c + Apaf-1 + Caspase-9."
    }
  },
  {
    "id": "L9_p3_02",
    "topicId": "L9",
    "mode": "drill",
    "bloom": "L2",
    "type": "free_recall",
    "title": "Cyclins (Fluctuate) vs. CDKs (Constant) in Cell Cycle Control",
    "source": "09 Slides (pp. 36, 37) · 09 Key Notes (p. 3)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Protein X triggers entry into S phase by phosphorylating target proteins, yet its intracellular protein expression level stays relatively constant throughout the entire cell cycle. Identify Protein X and contrast its expression dynamics with its regulatory partner.",
    "rubric": [
      {
        "label": "Protein X = Cyclin-Dependent Kinase (CDK, e.g., CDK2) — constant expression",
        "groups": [
          [
            "cdk",
            "cyclin-dependent kinase",
            "cyclin dependent kinase"
          ]
        ]
      },
      {
        "label": "Regulatory partner = Cyclin (fluctuates via periodic synthesis and ubiquitin-proteasome degradation)",
        "groups": [
          [
            "cyclin",
            "fluctuat",
            "degrad",
            "ubiquitin",
            "proteasome"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Protein X is a Cyclin-Dependent Kinase (CDK): CDKs are expressed at relatively constant levels across the cell cycle but are catalytically inactive until bound to a Cyclin, whose levels oscillate sharply via timed transcription and ubiquitin-proteasome destruction.",
      "mechanism": "Cyclin D–CDK4/6 and Cyclin E–CDK2 phosphorylate Rb protein, releasing E2F to transcribe S-phase genes; Cyclin B–CDK1 (MPF) drives M-phase entry.",
      "clinical": "CDK4/6 inhibitors (e.g. palbociclib) halt breast cancer cells in G1 by blocking cyclin D–CDK4/6 phosphorylation of Rb."
    }
  },
  {
    "id": "L9_p3_03",
    "topicId": "L9",
    "mode": "drill",
    "bloom": "L1",
    "type": "free_recall",
    "title": "Topoisomerase vs. Helicase in DNA Replication",
    "source": "09 Slides (pp. 20, 21) · 09 Key Notes (p. 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Distinguish the exact enzymatic functions of Topoisomerase, Helicase, Primase, and DNA Ligase at the eukaryotic replication fork.",
    "rubric": [
      {
        "label": "Topoisomerase: transiently breaks and rejoins DNA strands to relieve supercoiling ahead of fork",
        "groups": [
          [
            "topoisomerase",
            "break",
            "rejoin",
            "supercoil",
            "tension"
          ]
        ]
      },
      {
        "label": "Helicase: unwinds double-stranded DNA by breaking H-bonds between base pairs",
        "groups": [
          [
            "helicase",
            "unwind",
            "hydrogen bond",
            "separate"
          ]
        ]
      },
      {
        "label": "Primase lays RNA primer; DNA Ligase seals nicks between Okazaki fragments",
        "groups": [
          [
            "primase",
            "primer"
          ],
          [
            "ligase",
            "okazaki",
            "nick",
            "seal"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Topoisomerase breaks and rejoins DNA to relieve torsional supercoiling; Helicase unwinds dsDNA at the fork; Primase synthesizes short RNA primers; DNA Ligase joins Okazaki fragments on the lagging strand.",
      "mechanism": "DNA polymerases synthesize strictly 5' → 3' and require a free 3'-OH primer.",
      "clinical": "Quadruple-repeated CUHK past-paper [翻炒題]! Fluoroquinolones inhibit bacterial topoisomerase II (DNA gyrase); etoposide and irinotecan inhibit human topoisomerases in chemotherapy."
    }
  },
  {
    "id": "L9_p3_04",
    "topicId": "L9",
    "mode": "drill",
    "bloom": "L1",
    "type": "free_recall",
    "title": "Genetic Code Properties & Stop Codons",
    "source": "09 Slides (pp. 10, 11) · 09 Key Notes (p. 1)",
    "highYield": true,
    "isSaq": false,
    "prompt": "State (1) the total number of codons and stop codons in the universal genetic code, (2) why the code is 'degenerate' yet 'unambiguous', and (3) whether human nuclear and mitochondrial codon tables are 100% identical.",
    "rubric": [
      {
        "label": "64 total codons; 3 stop codons (UAA, UAG, UGA)",
        "groups": [
          [
            "64"
          ],
          [
            "3",
            "three",
            "uaa",
            "uag",
            "uga"
          ]
        ]
      },
      {
        "label": "Degenerate (multiple codons per AA) but unambiguous (each codon specifies ONLY ONE amino acid)",
        "groups": [
          [
            "one amino acid",
            "unambiguous",
            "degenerate",
            "redundant"
          ]
        ]
      },
      {
        "label": "Human nuclear and mitochondrial codon tables are NOT identical (slight exceptions, e.g., UGA = Trp in mitochondria)",
        "groups": [
          [
            "not identical",
            "differ",
            "mitochondri",
            "exception"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "There are 64 codons (61 sense + 3 stop: UAA, UAG, UGA). Each codon codes for ONLY ONE amino acid (unambiguous), though most amino acids have multiple codons (degenerate). Human mitochondrial DNA has minor codon-table differences from nuclear DNA.",
      "mechanism": "AUG is both the start codon and the sole codon for Methionine.",
      "clinical": "Repeated CUHK past-paper [翻炒題] (14-15 Q31, 16-17 Q32, 17-18 Q30)! Exact tested true statement: 'Each codon codes only for one amino acid'."
    }
  },
  {
    "id": "L10_p3_01",
    "topicId": "L10",
    "mode": "drill",
    "bloom": "L1",
    "type": "compare",
    "title": "Modes of Cell-to-Cell Signaling (Intracrine to Endocrine)",
    "source": "11 Slides (Cell V) (pp. 5, 11) · 11 Key Notes (Cell V) (p. 1)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Distinguish intracrine, autocrine, juxtacrine, paracrine, and endocrine signaling by distance and secretion requirement.",
    "rows": [
      {
        "feature": "Intracrine vs. Autocrine",
        "expected": [
          "within",
          "inside",
          "not secreted",
          "secreted",
          "same cell"
        ]
      },
      {
        "feature": "Juxtacrine vs. Paracrine",
        "expected": [
          "adjacent",
          "touching",
          "direct contact",
          "nearby",
          "local"
        ]
      },
      {
        "feature": "Endocrine (plus classic GI example: gastrin)",
        "expected": [
          "distant",
          "far",
          "blood",
          "circulation",
          "gastrin",
          "hormone"
        ]
      }
    ],
    "model": {
      "core": "Intracrine: acts inside the same cell without secretion. Autocrine: secreted to act on the same cell. Juxtacrine: direct contact between adjacent touching cells. Paracrine: diffuses to nearby cells. Endocrine: travels via bloodstream to distant target cells (e.g., gastrin stimulating gastric parietal acid secretion).",
      "mechanism": "Neurocrine/synaptic signaling uses neurotransmitters across a narrow synaptic cleft for rapid, pinpoint communication.",
      "clinical": "Multiple CUHK past-paper [翻炒題] (13-14 Q37/39/40/51, 14-15 Q38, 15-16 Q39)! Notice the exact gastrin MCQ: gastrin acts via the ENDOCRINE pathway (released by G cells into blood → parietal/ECL cells)."
    }
  },
  {
    "id": "L10_p3_02",
    "topicId": "L10",
    "mode": "drill",
    "bloom": "L2",
    "type": "sequence",
    "title": "Speed Ranking of the Four Receptor Superfamilies",
    "source": "11 Slides (Cell V) (pp. 23, 24) · 11 Key Notes (Cell V) (p. 1)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Rank the four major receptor superfamilies from FASTEST response time to SLOWEST response time, and explain why nuclear receptors are the slowest.",
    "steps": [
      "Ligand-gated Ion Channel (Ionotropic receptor — milliseconds)",
      "G-Protein-Coupled Receptor (GPCR — seconds)",
      "Enzyme/Kinase-Linked Receptor (RTK — minutes)",
      "Intracellular / Nuclear Receptor (hours)"
    ],
    "whyPrompt": "Why do nuclear receptors take hours to produce a physiological effect compared with milliseconds for ion channels?",
    "whyRubric": [
      {
        "label": "Ion channels directly gate ion flux; nuclear receptors must alter gene transcription and new protein synthesis",
        "groups": [
          [
            "transcription",
            "mrna",
            "protein synthesis",
            "gene expression",
            "ion"
          ]
        ]
      }
    ],
    "model": {
      "core": "Fastest → Slowest: Ion Channel (ms) > GPCR (sec) > Kinase-linked Receptor (min) > Nuclear Receptor (hours).",
      "mechanism": "Ion channels directly open a pore; GPCRs activate second-messenger cascades; RTKs trigger kinase/phosphorylation networks; nuclear receptors modulate chromatin/transcription and require de novo protein translation.",
      "clinical": "Nicotinic AChR (ion channel) triggers muscle contraction in milliseconds, whereas steroid/thyroid nuclear receptors take hours because they require new mRNA transcription and protein synthesis."
    }
  },
  {
    "id": "L10_p3_03",
    "topicId": "L10",
    "mode": "drill",
    "bloom": "L1",
    "type": "free_recall",
    "title": "Gq-Protein Cascade: PLC, IP3 & DAG",
    "source": "11 Slides (Cell V) (pp. 24, 25) · 11 Key Notes (Cell V) (p. 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Trace the intracellular signaling cascade triggered by activation of a Gq α-subunit, naming the effector enzyme, the membrane phospholipid substrate, both second messengers, and their downstream targets.",
    "rubric": [
      {
        "label": "Gqα activates Phospholipase C (PLC-β)",
        "groups": [
          [
            "plc",
            "phospholipase c"
          ]
        ]
      },
      {
        "label": "Cleaves PIP₂ → IP₃ + DAG",
        "groups": [
          [
            "pip2",
            "pip₂",
            "ip3",
            "inositol"
          ],
          [
            "dag",
            "diacylglycerol"
          ]
        ]
      },
      {
        "label": "IP₃ releases ER Ca²⁺; DAG (+ Ca²⁺) activates Protein Kinase C (PKC)",
        "groups": [
          [
            "ca2+",
            "calcium",
            "er"
          ],
          [
            "pkc",
            "protein kinase c"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Activated Gqα stimulates Phospholipase C (PLC), which hydrolyzes membrane PIP₂ into IP₃ (diffuses to ER to open Ca²⁺ release channels) and DAG (stays in membrane to activate PKC alongside Ca²⁺).",
      "mechanism": "Contrast with Gsα (activates adenylyl cyclase → ↑ cAMP → PKA) and Giα (inhibits adenylyl cyclase → ↓ cAMP).",
      "clinical": "Alpha-1 adrenergic agonists (e.g. phenylephrine) raise blood pressure via Gq → PLC → IP3/Ca²⁺ release in vascular smooth muscle."
    }
  },
  {
    "id": "L10_p3_04",
    "topicId": "L10",
    "mode": "drill",
    "bloom": "L1",
    "type": "free_recall",
    "title": "Termination of cAMP Signal & G-Protein Activation Switch",
    "source": "11 Slides (Cell V) (pp. 24, 32) · 11 Key Notes (Cell V) (p. 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "State (1) which nucleotide exchange activates a heterotrimeric G-protein α-subunit, (2) how the Gα subunit turns itself off, and (3) which enzyme terminates the cAMP second messenger.",
    "rubric": [
      {
        "label": "Activation requires exchange of bound GDP for GTP on Gα",
        "groups": [
          [
            "gdp",
            "gtp",
            "exchange"
          ]
        ]
      },
      {
        "label": "Turn-off: intrinsic GTPase activity of Gα hydrolyzes GTP → GDP",
        "groups": [
          [
            "gtpase",
            "hydroly",
            "gdp"
          ]
        ]
      },
      {
        "label": "cAMP is terminated by Phosphodiesterase (PDE) → 5'-AMP",
        "groups": [
          [
            "phosphodiesterase",
            "pde",
            "amp"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Ligand-bound GPCR acts as a GEF to exchange GDP for GTP on Gα (activating it). Intrinsic GTPase activity hydrolyzes GTP → GDP to switch Gα off. Phosphodiesterase (PDE) degrades cAMP into inactive 5'-AMP.",
      "mechanism": "Methylxanthines (caffeine, theophylline) inhibit PDE, prolonging cAMP signaling; sildenafil inhibits PDE5, prolonging cGMP.",
      "clinical": "Cholera toxin locks Gsα in the GTP-bound state (blocking GTPase), causing severe secretory diarrhea; caffeine and sildenafil inhibit PDE to prolong cAMP/cGMP signaling."
    }
  },
  {
    "id": "L10_p3_05",
    "topicId": "L10",
    "mode": "drill",
    "bloom": "L1",
    "type": "free_recall",
    "title": "Intracellular Nuclear Receptors & Lipophilic Ligands",
    "source": "11 Slides (Cell V) (p. 34) · 11 Key Notes (Cell V) (p. 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Unlike ionotropic, GPCR, and kinase-linked receptors, nuclear receptors are NOT localized at the plasma membrane. Name three classes of lipophilic ligands that bind intracellular nuclear receptors and explain how they cross the plasma membrane.",
    "rubric": [
      {
        "label": "Steroid hormones (e.g., progesterone, cortisol, estrogen), thyroid hormone (T3/T4), vitamin D / retinoic acid",
        "groups": [
          [
            "steroid",
            "progesterone",
            "cortisol",
            "estrogen",
            "testosterone",
            "thyroid",
            "vitamin d",
            "retinoic"
          ]
        ]
      },
      {
        "label": "Small hydrophobic/lipophilic molecules diffuse passively across lipid bilayer",
        "groups": [
          [
            "lipophilic",
            "hydrophobic",
            "diffuse",
            "cross",
            "bilayer"
          ]
        ]
      },
      {
        "label": "Bind hormone-response elements (HREs) on DNA to regulate transcription",
        "groups": [
          [
            "dna",
            "hre",
            "response element",
            "transcription"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Nuclear receptors reside in the cytosol or nucleus (NOT membrane compartments) and bind small lipophilic signals—such as progesterone, cortisol, thyroid hormone, calcitriol, and retinoic acid—that diffuse freely across the plasma membrane to regulate gene transcription.",
      "mechanism": "Hydrophilic ligands (acetylcholine, histamine, insulin, peptide hormones) cannot cross the bilayer and MUST use cell-surface receptors.",
      "clinical": "Direct Past Paper 13-14 Q38 & Q56! Exact tested ligand: Progesterone."
    }
  },
  {
    "id": "L10_p3_07",
    "topicId": "L10",
    "mode": "drill",
    "bloom": "L2",
    "type": "free_recall",
    "title": "Receptor Tyrosine Kinase (RTK) Dimerization & Ras-MAPK Cascade",
    "source": "11 Slides (Cell V) (p. 31) · 11 Key Notes (Cell V) (p. 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Trace how EGF binding to its RTK activates cell proliferation via Ras and the MAPK cascade, specifying how Ras is activated.",
    "rubric": [
      {
        "label": "Ligand induces RTK dimerization & cross-autophosphorylation on Tyr residues",
        "groups": [
          [
            "dimer",
            "autophosphorylat",
            "tyrosine"
          ]
        ]
      },
      {
        "label": "SH2-domain adaptor (Grb2) recruits Sos (GEF) → exchanges GDP for GTP on monomeric Ras",
        "groups": [
          [
            "grb2",
            "sos",
            "gef",
            "ras",
            "gtp"
          ]
        ]
      },
      {
        "label": "Ras-GTP triggers Raf (MAPKKK) → MEK (MAPKK) → ERK (MAPK) → nuclear transcription factors",
        "groups": [
          [
            "raf",
            "mek",
            "erk",
            "mapk",
            "transcription"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "EGF drives RTK dimerization and trans-autophosphorylation → Grb2/Sos docking → Ras exchanges GDP for GTP → Raf → MEK → ERK phosphorylation cascade → transcription of proliferation genes (e.g., cyclin D).",
      "mechanism": "Ras is a small monomeric GTPase anchored to the inner plasma membrane; GAPs accelerate its GTP hydrolysis to turn it off.",
      "clinical": "Point mutations in KRAS (common in pancreatic/colorectal/lung cancers) abolish Ras GTPase activity, locking proliferation permanently ON."
    }
  },
  {
    "id": "L10_p3_10",
    "topicId": "L10",
    "mode": "apply",
    "bloom": "L3",
    "type": "free_recall",
    "title": "Calcium–Calmodulin (CaM) & Second-Messenger Specificity",
    "source": "11 Slides (Cell V) (pp. 20, 39) · 11 Key Notes (Cell V) (pp. 1, 3)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Cytosolic free [Ca²⁺] is kept ~10,000-fold lower (~100 nM) than extracellular/ER [Ca²⁺] (~1–2 mM). Explain how cells maintain this steep gradient and how Ca²⁺ activates downstream targets via calmodulin.",
    "rubric": [
      {
        "label": "Maintained by PMCA (plasma membrane Ca²⁺-ATPase), SERCA (ER Ca²⁺-ATPase), and Na⁺/Ca²⁺ exchanger",
        "groups": [
          [
            "serca",
            "pmca",
            "ca2+-atpase",
            "pump",
            "exchanger"
          ]
        ]
      },
      {
        "label": "Ca²⁺ binds 4 EF-hand sites on calmodulin → conformational change activates CaM-kinases (CaMK)",
        "groups": [
          [
            "calmodulin",
            "cam",
            "camk",
            "kinase",
            "conformational"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Low cytosolic [Ca²⁺] (~100 nM) is actively maintained by SERCA (pumping Ca²⁺ into ER/SR) and PMCA/NCX (extruding Ca²⁺). When IP₃ or voltage channels open, Ca²⁺ floods in and binds calmodulin (4 EF-hands), which activates CaM-kinases and myosin light-chain kinase.",
      "mechanism": "Keeping baseline cytosolic [Ca²⁺] ultra-low ensures both rapid signal-to-noise spikes and avoids precipitation of insoluble calcium phosphate.",
      "clinical": "Sustained uncontrolled cytosolic Ca²⁺ overload activates calpains, phospholipases, and mitochondrial permeability transition → necrotic/ischemic cell death."
    }
  },
  {
    "id": "L11_p3_01",
    "topicId": "L11",
    "mode": "drill",
    "bloom": "L2",
    "type": "free_recall",
    "title": "Hypovitaminosis A vs. Hypervitaminosis A & Visual Cycle",
    "source": "10 Slides (Minerals & Vitamins) (pp. 10, 11) · 10 Key Notes (Minerals & Vitamins) (p. 1)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Contrast the clinical manifestations of Vitamin A deficiency (hypovitaminosis A) versus Vitamin A toxicity (hypervitaminosis A), and state the exact photoisomerization event when light strikes rhodopsin.",
    "rubric": [
      {
        "label": "Hypovitaminosis A: night blindness (nyctalopia), xerophthalmia / keratinized cornea (Bitot spots)",
        "groups": [
          [
            "keratinized cornea",
            "cornea",
            "xerophthalmia",
            "night blindness",
            "bitot"
          ]
        ]
      },
      {
        "label": "Hypervitaminosis A: teratogenesis, hair loss (alopecia), hepatomegaly / liver toxicity",
        "groups": [
          [
            "teratogen",
            "hair loss",
            "alopecia",
            "hepatomegaly",
            "liver"
          ]
        ]
      },
      {
        "label": "Light converts 11-cis retinal (in rhodopsin) → all-trans retinal",
        "groups": [
          [
            "11-cis",
            "all-trans retinal",
            "all-trans"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Hypovitaminosis A causes night blindness and xerophthalmia (keratinized cornea); hypervitaminosis A causes teratogenesis, hair loss, and hepatomegaly. Light exposure isomerizes 11-cis-retinal in rhodopsin into ALL-TRANS-RETINAL, triggering phototransduction.",
      "mechanism": "Retinoic acid regulates epithelial differentiation (preventing squamous metaplasia/keratinization of cornea), while retinal mediates vision.",
      "clinical": "Direct Past Paper 24-25 Q40 & Q44! Isotretinoin (retinoic acid derivative for severe acne) requires strict pregnancy testing due to teratogenicity."
    }
  },
  {
    "id": "L11_p3_02",
    "topicId": "L11",
    "mode": "apply",
    "bloom": "L3",
    "type": "sequence",
    "title": "Vitamin D3 Activation to Calcitriol & PTH Regulation",
    "source": "10 Slides (Minerals & Vitamins) (p. 13) · 10 Key Notes (Minerals & Vitamins) (p. 1)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Order the enzymatic activation of Vitamin D3 (cholecalciferol) to active calcitriol, and explain how serum Ca²⁺ and PTH control the final step.",
    "steps": [
      "Skin UV-B converts 7-dehydrocholesterol → Vitamin D3 (cholecalciferol)",
      "Liver 25-hydroxylase converts Vitamin D3 → 25-hydroxyvitamin D (calcidiol)",
      "Kidney 1α-hydroxylase converts 25-(OH)D → 1,25-(OH)₂D (calcitriol)"
    ],
    "whyPrompt": "What serum calcium condition triggers PTH secretion to stimulate renal 1α-hydroxylase?",
    "whyRubric": [
      {
        "label": "LOW serum Ca²⁺ stimulates PTH secretion → upregulates renal 1α-hydroxylase → ↑ calcitriol → ↑ gut Ca²⁺ absorption",
        "groups": [
          [
            "low",
            "hypocalc",
            "pth",
            "1-alpha",
            "1α",
            "kidney",
            "renal"
          ]
        ]
      }
    ],
    "model": {
      "core": "Liver performs 25-hydroxylation first; kidney performs 1α-hydroxylation second to yield active calcitriol. LOW serum Ca²⁺ triggers PTH secretion, which stimulates renal 1α-hydroxylase.",
      "mechanism": "Calcitriol acts via nuclear VDR to induce intestinal calbindin for Ca²⁺ absorption. High Ca²⁺/calcitriol inhibits PTH (negative feedback).",
      "clinical": "Direct Past Paper 24-25 Q41! Chronic kidney disease impairs 1α-hydroxylation → hypocalcemia → secondary hyperparathyroidism & renal osteodystrophy."
    }
  },
  {
    "id": "L11_p3_03",
    "topicId": "L11",
    "mode": "apply",
    "bloom": "L3",
    "type": "free_recall",
    "title": "Warfarin Mechanism of Action (VKOR Inhibition Trap)",
    "source": "10 Slides (Minerals & Vitamins) (pp. 18, 19) · 10 Key Notes (Minerals & Vitamins) (p. 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Identify the exact enzyme directly inhibited by warfarin, explain how this impairs clotting factors II, VII, IX, and X, and state why warfarin does NOT directly inhibit γ-glutamyl carboxylase.",
    "rubric": [
      {
        "label": "Warfarin directly inhibits VKOR (Vitamin K Epoxide Reductase)",
        "groups": [
          [
            "vkor",
            "epoxide reductase"
          ]
        ]
      },
      {
        "label": "Blocks regeneration of reduced active Vitamin K (hydroquinone) from Vitamin K epoxide",
        "groups": [
          [
            "recycl",
            "regenerat",
            "reduced",
            "epoxide",
            "hydroquinone"
          ]
        ]
      },
      {
        "label": "Without reduced Vitamin K, γ-glutamyl carboxylase cannot add Ca²⁺-binding Gla residues to Factors II, VII, IX, X",
        "groups": [
          [
            "carboxyl",
            "gla",
            "ii",
            "vii",
            "ix",
            "x",
            "ca2+"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Warfarin directly inhibits Vitamin K Epoxide Reductase (VKOR), blocking recycling of oxidized vitamin K epoxide back to its active reduced form. This indirectly starves γ-glutamyl carboxylase, preventing γ-carboxylation of Factors II, VII, IX, X (and Proteins C/S).",
      "mechanism": "γ-Carboxyglutamate (Gla) residues chelate Ca²⁺ to anchor clotting factors onto negatively charged platelet phospholipid membranes.",
      "clinical": "Direct Past Paper 24-25 Q42! Classic distractor: 'inhibit gamma glutamyl carboxylase'—WRONG! Warfarin inhibits VKOR."
    }
  },
  {
    "id": "L11_p3_04",
    "topicId": "L11",
    "mode": "drill",
    "bloom": "L1",
    "type": "free_recall",
    "title": "Vitamin B1 (Thiamine) Deficiency: Beriberi & Wernicke-Korsakoff",
    "source": "10 Slides (Minerals & Vitamins) (p. 23) · 10 Key Notes (Minerals & Vitamins) (p. 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Name the active cofactor form of Vitamin B1 (thiamine), the classic deficiency disease, and two key metabolic enzymes that depend on it.",
    "rubric": [
      {
        "label": "Active form: Thiamine pyrophosphate (TPP)",
        "groups": [
          [
            "tpp",
            "thiamine pyrophosphate"
          ]
        ]
      },
      {
        "label": "Deficiency disease: Beriberi (dry = neuropathy; wet = high-output heart failure) & Wernicke-Korsakoff",
        "groups": [
          [
            "beriberi",
            "beri beri",
            "wernicke"
          ]
        ]
      },
      {
        "label": "Key enzymes: Pyruvate dehydrogenase (PDH), α-ketoglutarate dehydrogenase, transketolase",
        "groups": [
          [
            "pdh",
            "pyruvate dehydrogenase",
            "ketoglutarate",
            "transketolase"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Thiamine (B1) forms TPP, essential for oxidative decarboxylation (PDH, α-ketoglutarate DH, branched-chain ketoacid DH) and PPP transketolase. Deficiency causes Beriberi and Wernicke-Korsakoff syndrome.",
      "mechanism": "Giving IV glucose BEFORE thiamine to a malnourished/alcoholic patient rapidly depletes residual TPP and can precipitate acute Wernicke encephalopathy.",
      "clinical": "Direct Past Paper 24-25 Q43!"
    }
  },
  {
    "id": "L11_p3_05",
    "topicId": "L11",
    "mode": "drill",
    "bloom": "L1",
    "type": "free_recall",
    "title": "Zinc (Zn²⁺) Function in Gene Regulation & Deficiency Signs",
    "source": "10 Slides (Minerals & Vitamins) (pp. 9, 23) · 10 Key Notes (Minerals & Vitamins) (pp. 1, 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "What is the signature molecular function of zinc (Zn²⁺) as a trace element in the nucleus, and list three clinical features of zinc deficiency.",
    "rubric": [
      {
        "label": "Gene regulation via zinc-finger transcription factors (and metalloenzymes like carbonic anhydrase/collagenase)",
        "groups": [
          [
            "gene regulation",
            "zinc finger",
            "transcription",
            "dna binding"
          ]
        ]
      },
      {
        "label": "Deficiency: poor wound healing, hypogonadism/growth retardation, dysgeusia (loss of taste), periorificial dermatitis (acrodermatitis enteropathica)",
        "groups": [
          [
            "wound",
            "taste",
            "dysgeusia",
            "dermatitis",
            "rash",
            "growth",
            "immune",
            "hypogonad"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Zinc is crucial for gene regulation (structural component of zinc-finger DNA-binding transcription factors) and metalloenzymes (carbonic anhydrase, alcohol dehydrogenase, superoxide dismutase).",
      "mechanism": "Unlike iron/copper, Zn²⁺ is redox-inert, making it safe to stabilize DNA-binding protein folds without generating Fenton-reaction free radicals.",
      "clinical": "Direct Past Paper 24-25 Q45! Exact tested answer: 'Gene regulation'."
    }
  },
  {
    "id": "L11_p3_06",
    "topicId": "L11",
    "mode": "apply",
    "bloom": "L4",
    "type": "free_recall",
    "title": "Hepcidin Gene Mutation & Iron Overload (Hemochromatosis)",
    "source": "10 Slides (Minerals & Vitamins) (pp. 37, 38) · 10 Key Notes (Minerals & Vitamins) (p. 3)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Explain how hepatic hepcidin normally limits intestinal iron absorption, and predict the biochemical and clinical consequence of a loss-of-function mutation in the hepcidin gene.",
    "rubric": [
      {
        "label": "Hepcidin binds and degrades FERROPORTIN on enterocytes and macrophages, blocking iron export into plasma",
        "groups": [
          [
            "ferroportin",
            "degrad",
            "internaliz",
            "block",
            "export"
          ]
        ]
      },
      {
        "label": "Hepcidin mutation → constitutive ferroportin activity → uncontrolled iron absorption → iron overload (hemochromatosis)",
        "groups": [
          [
            "overload",
            "excess iron",
            "hemochromatosis",
            "uncontrolled",
            "high iron"
          ]
        ]
      },
      {
        "label": "Excess iron generates Fenton ROS → cirrhosis, bronze skin, diabetes ('bronze diabetes'), cardiomyopathy",
        "groups": [
          [
            "cirrhosis",
            "liver",
            "bronze",
            "diabetes",
            "heart",
            "ros"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Hepcidin is the master iron-regulatory hormone that triggers ferroportin degradation, lowering iron absorption. A loss-of-function mutation in the hepcidin (or HFE) gene causes uncontrolled ferroportin export and systemic iron overload (hereditary hemochromatosis).",
      "mechanism": "Conversely, chronic inflammation (IL-6) upregulates hepcidin, trapping iron inside macrophages → anemia of chronic disease.",
      "clinical": "Direct Past Paper 24-25 Q46! Exact tested answer: 'Mutation in the gene of hepcidin'."
    }
  },
  {
    "id": "L11_p3_09",
    "topicId": "L11",
    "mode": "drill",
    "bloom": "L1",
    "type": "free_recall",
    "title": "Niacin (B3) Cofactors, Tryptophan Synthesis & Pellagra 4 Ds",
    "source": "10 Slides (Minerals & Vitamins) (p. 24) · 10 Key Notes (Minerals & Vitamins) (p. 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "State the active coenzymes derived from Vitamin B3 (niacin), the essential amino acid from which humans can synthesize small amounts of niacin, and the classic '4 Ds' of pellagra.",
    "rubric": [
      {
        "label": "Coenzymes: NAD⁺ and NADP⁺",
        "groups": [
          [
            "nad+",
            "nad",
            "nadp"
          ]
        ]
      },
      {
        "label": "Synthesized endogenously from Tryptophan (requires B2 & B6)",
        "groups": [
          [
            "tryptophan"
          ]
        ]
      },
      {
        "label": "Pellagra 4 Ds: Dermatitis, Diarrhea, Dementia (and Death)",
        "groups": [
          [
            "dermatitis",
            "diarrhea",
            "dementia"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Niacin (B3) forms NAD⁺/NADP⁺ for redox reactions. Humans can synthesize niacin from dietary tryptophan (requiring B6/PLP). Severe deficiency causes Pellagra: Dermatitis (Casal necklace), Diarrhea, Dementia, Death.",
      "mechanism": "Carcinoid syndrome (excess serotonin from tryptophan) or Hartnup disease (defective tryptophan absorption) can precipitate pellagra.",
      "clinical": "Pharmacologic high-dose niacin lowers VLDL/LDL and raises HDL, though prostaglandin-mediated flushing limits tolerability."
    }
  },
  {
    "id": "L12_p3_01",
    "topicId": "L12",
    "mode": "drill",
    "bloom": "L1",
    "type": "free_recall",
    "title": "Developmental Sites of Hematopoiesis (Fetus vs. Adult)",
    "source": "12 Slides (Hematology & Immunology) (pp. 9, 42) · 12 Key Notes (p. 1)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Trace the chronological shift in the primary site of hematopoiesis from early embryo → mid-gestation fetus → healthy adult.",
    "rubric": [
      {
        "label": "Early embryo: Yolk sac (weeks 3–8)",
        "groups": [
          [
            "yolk sac"
          ]
        ]
      },
      {
        "label": "Fetus (mid-gestation): Foetal LIVER (and spleen)",
        "groups": [
          [
            "liver",
            "foetal liver",
            "fetal liver"
          ]
        ]
      },
      {
        "label": "Adult: Red BONE MARROW (axial skeleton: vertebrae, pelvis, sternum, ribs)",
        "groups": [
          [
            "bone marrow",
            "marrow"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Hematopoiesis shifts from the yolk sac (early embryo) → foetal liver & spleen (mid-gestation) → red bone marrow (late gestation and throughout adulthood).",
      "mechanism": "Remember the classic mnemonic: 'Young (Yolk sac) Liver Synthesizes (Spleen) Blood (Bone marrow)'.",
      "clinical": "Triple-repeated CUHK past-paper [翻炒題] (14-15 Q51, 15-16 Q53, 18-19 Q59)! In myelofibrosis or severe thalassemia, adult liver/spleen can resume extramedullary hematopoiesis (hepatosplenomegaly)."
    }
  },
  {
    "id": "L12_p3_02",
    "topicId": "L12",
    "mode": "drill",
    "bloom": "L1",
    "type": "free_recall",
    "title": "Antibody-Secreting Cell & Monocyte-to-Macrophage Differentiation",
    "source": "12 Slides (Hematology & Immunology) (pp. 38, 42) · 12 Key Notes (p. 5)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Identify (1) the exact terminally differentiated immune cell that secretes antibodies and its parent lineage, and (2) which circulating leukocyte differentiates into a macrophage upon migrating into tissues.",
    "rubric": [
      {
        "label": "Plasma cell (differentiated from activated B lymphocyte) secretes antibodies",
        "groups": [
          [
            "plasma cell",
            "b cell",
            "b lymphocyte"
          ]
        ]
      },
      {
        "label": "Monocyte migrates into tissue fluid and differentiates into a macrophage",
        "groups": [
          [
            "monocyte",
            "macrophage"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Plasma cells (terminally differentiated B cells with abundant rough ER and eccentric clock-face nuclei) secrete antibodies. Circulating monocytes extravasate into tissues and differentiate into macrophages.",
      "mechanism": "Immature B cells express membrane-bound IgM/IgD but do NOT secrete large amounts of soluble antibodies until activated into plasma cells (aided by CD4⁺ helper T cells).",
      "clinical": "The #1 most repeated L12 past-paper pair (6+ exam years)!"
    }
  },
  {
    "id": "L12_p3_03",
    "topicId": "L12",
    "mode": "drill",
    "bloom": "L1",
    "type": "sequence",
    "title": "Correct Chronological Order of Hemostasis",
    "source": "12 Slides (Hematology & Immunology) (pp. 18, 24) · 12 Key Notes (p. 3)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Arrange the three sequential phases of physiological hemostasis following vascular injury, and explain why vasoconstriction occurs first.",
    "steps": [
      "Vasoconstriction (vascular spasm reducing local blood flow)",
      "Primary hemostasis: Platelet plug formation (adhesion via vWF → activation → aggregation)",
      "Secondary hemostasis: Coagulation cascade (thrombin converts fibrinogen → cross-linked fibrin mesh)"
    ],
    "whyPrompt": "Why does immediate vasoconstriction help the subsequent platelet plug and fibrin clot succeed?",
    "whyRubric": [
      {
        "label": "Reduces blood loss & lowers shear flow so platelets and clotting factors can accumulate locally",
        "groups": [
          [
            "reduce",
            "slow",
            "flow",
            "blood loss",
            "shear",
            "accumulat"
          ]
        ]
      }
    ],
    "model": {
      "core": "Exact order: (1) Vasoconstriction → (2) Platelet plug formation → (3) Coagulation (fibrin stabilization).",
      "mechanism": "Exposed subendothelial collagen + vWF bind platelet GPIb; activated platelets release ADP & TXA2 and cross-link via GPIIb/IIIa–fibrinogen bridges; thrombin then stabilizes the plug with insoluble fibrin.",
      "clinical": "Platelet/vWF defects impair primary hemostasis (mucocutaneous bleeding, prolonged bleeding time), whereas clotting factor deficiencies (hemophilia A/B) impair secondary coagulation (deep joint/muscle bleeds)."
    }
  },
  {
    "id": "L12_p3_04",
    "topicId": "L12",
    "mode": "drill",
    "bloom": "L2",
    "type": "compare",
    "title": "ABO Blood Groups: RBC Surface Antigens vs. Plasma Antibodies",
    "source": "12 Slides (Hematology & Immunology) · Key Notes (pp. 1–2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Compare the RBC surface antigens and plasma antibodies for Blood Groups A, B, AB, and O, and identify the universal RBC donor vs. recipient.",
    "rows": [
      {
        "feature": "Group A (RBC antigen / plasma antibody)",
        "expected": ["a antigen", "anti-b"]
      },
      {
        "feature": "Group B (RBC antigen / plasma antibody)",
        "expected": ["b antigen", "anti-a"]
      },
      {
        "feature": "Group AB (universal RBC recipient)",
        "expected": ["a and b", "no antibodies", "neither"]
      },
      {
        "feature": "Group O (universal RBC donor)",
        "expected": ["no antigen", "anti-a", "anti-b"]
      }
    ],
    "model": {
      "core": "Group A has A-Ag / anti-B; Group B has B-Ag / anti-A; Group AB has A & B Ag / no antibodies (universal RBC recipient); Group O has no A/B Ag / both anti-A & anti-B (universal RBC donor).",
      "mechanism": "Pretransfusion typing and cross-matching (recipient plasma + donor RBCs) prevent recipient antibodies from agglutinating/lysing donor RBCs."
    }
  },
  {
    "id": "L12_p3_05",
    "topicId": "L12",
    "mode": "apply",
    "bloom": "L3",
    "type": "free_recall",
    "title": "RhoGAM (Rhesus Immune Globulin) in Rh-Negative Pregnancy",
    "source": "12 Slides (Hematology & Immunology) (pp. 4, 14) · 12 Key Notes (p. 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "An Rh-negative mother is pregnant with an Rh-positive (D-antigen) fetus. Explain the exact immunological purpose of administering Rhesus immune globulin (RhoGAM, anti-D IgG) at 28 weeks and within 72 hours of delivery.",
    "rubric": [
      {
        "label": "Clears fetal Rh-positive RBCs from maternal circulation before mother's B cells recognize D antigen",
        "groups": [
          [
            "clear",
            "destroy",
            "fetal rbc",
            "mask",
            "d antigen"
          ]
        ]
      },
      {
        "label": "Prevents/inhibits production of maternal anti-D antibodies (prevents maternal sensitization)",
        "groups": [
          [
            "inhibit",
            "prevent",
            "anti-d",
            "mother",
            "maternal",
            "sensitiz"
          ]
        ]
      },
      {
        "label": "Protects FUTURE Rh-positive pregnancies from hemolytic disease of the newborn (erythroblastosis fetalis)",
        "groups": [
          [
            "future",
            "second",
            "subsequent",
            "hemolytic disease",
            "newborn",
            "erythroblastosis"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "RhoGAM (anti-D IgG) binds and clears leaked fetal Rh⁺ RBCs in the mother's blood, INHIBITING the production of maternal anti-D antibodies (preventing sensitization) so future Rh⁺ fetuses are protected from hemolytic disease of the newborn.",
      "mechanism": "Because maternal anti-D IgG (unlike IgM) crosses the placenta, an unsuppressed second pregnancy would suffer severe fetal hemolysis, hydrops fetalis, and kernicterus.",
      "clinical": "Repeated CUHK past-paper [翻炒題] (20-21 Q25 & 22-23 Q23)! Exact tested answer: 'Inhibit the production of anti-D antibodies in mother'."
    }
  },
  {
    "id": "L12_p3_06",
    "topicId": "L12",
    "mode": "apply",
    "bloom": "L3",
    "type": "free_recall",
    "title": "ABO Red Blood Cell Transfusion Compatibility Logic",
    "source": "12 Slides (Hematology & Immunology) (pp. 11, 12) · 12 Key Notes (p. 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Determine which of the following RBC transfusions is SAFE without causing a hemolytic transfusion reaction, and justify using recipient plasma antibodies vs. donor RBC antigens: (a) O recipient gets A RBCs; (b) B recipient gets AB RBCs; (c) B recipient gets O RBCs.",
    "rubric": [
      {
        "label": "SAFE: Blood group B recipient receiving Group O RBCs",
        "groups": [
          [
            "b receive",
            "b recipient",
            "group o",
            "c",
            "o rbc"
          ]
        ]
      },
      {
        "label": "Group O RBCs lack both A and B surface antigens → recipient's anti-A antibodies cannot attack them",
        "groups": [
          [
            "lack",
            "no antigen",
            "no a",
            "no b",
            "anti-a"
          ]
        ]
      },
      {
        "label": "(a) and (b) fail: recipient anti-A antibodies agglutinate/lyse donor A or AB RBCs",
        "groups": [
          [
            "anti-a",
            "agglutin",
            "lyse",
            "hemoly",
            "attack"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Only (c) is safe: a Group B recipient (has plasma anti-A) can safely receive Group O RBCs because Group O RBCs carry neither A nor B antigens (universal RBC donor).",
      "mechanism": "Golden rule for packed RBC transfusion: match RECIPIENT plasma antibodies against DONOR RBC antigens (for plasma transfusion, reverse it: AB plasma is universal plasma donor!).",
      "clinical": "Direct Past Paper 19-20 Q31! Acute ABO mismatch triggers IgM-mediated complement intravascular hemolysis, DIC, and renal failure."
    }
  },
  {
    "id": "L12_p3_07",
    "topicId": "L12",
    "mode": "drill",
    "bloom": "L1",
    "type": "compare",
    "title": "Innate vs. Adaptive Immunity: Cellular Players & Speed",
    "source": "12 Slides (Hematology & Immunology) (p. 38) · 12 Key Notes (pp. 4, 5)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Classify key blood/immune cells into Innate vs. Adaptive immunity, and state what clinical state is most classically associated with elevated circulating lymphocytes.",
    "rows": [
      {
        "feature": "Innate immune cells (rapid, non-specific, no memory)",
        "expected": [
          "macrophage",
          "neutrophil",
          "nk",
          "dendritic",
          "basophil",
          "eosinophil",
          "monocyte"
        ]
      },
      {
        "feature": "Adaptive immune cells (specific, clonal memory)",
        "expected": [
          "t cell",
          "t-cell",
          "b cell",
          "b-cell",
          "lymphocyte",
          "plasma"
        ]
      },
      {
        "feature": "Clinical condition associated with high circulating lymphocytes",
        "expected": [
          "inflammation",
          "viral",
          "infection",
          "chronic"
        ]
      }
    ],
    "model": {
      "core": "Innate immune cells include macrophages, neutrophils, monocytes, eosinophils, basophils, dendritic cells, and NK cells (rapid, germline-encoded receptors). Adaptive cells are T and B lymphocytes (antigen-specific, immunological memory). Elevated circulating lymphocytes reflect viral infection or chronic inflammation.",
      "mechanism": "Erythrocytes and platelets are myeloid-derived blood elements for O₂ transport and hemostasis—neither is an immune leukocyte.",
      "clinical": "Direct Past Paper 18-19 Q56 & Q58!"
    }
  },
  {
    "id": "L12_p3_08",
    "topicId": "L12",
    "mode": "drill",
    "bloom": "L2",
    "type": "free_recall",
    "title": "Core Functions of Antibodies (Immunoglobulins)",
    "source": "12 Slides (Hematology & Immunology) (p. 48) · 12 Key Notes (p. 5)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Explain three major effector mechanisms by which secreted antibodies (IgG/IgM/IgA) neutralize or eliminate extracellular pathogens and toxins.",
    "rubric": [
      {
        "label": "Neutralization: binds toxins/viruses to block entry into host cells",
        "groups": [
          [
            "neutraliz",
            "block",
            "toxin",
            "virus"
          ]
        ]
      },
      {
        "label": "Opsonization: coats microbes via Fab so phagocyte Fc receptors engulf them rapidly",
        "groups": [
          [
            "opsoniz",
            "coat",
            "phagocyt",
            "fc"
          ]
        ]
      },
      {
        "label": "Complement activation (classical pathway) → MAC lysis & C3b opsonization",
        "groups": [
          [
            "complement",
            "mac",
            "lysis",
            "agglutin"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Antibodies protect via (1) neutralization of toxins/viruses, (2) opsonization to enhance phagocytosis via Fc receptors, and (3) activation of the classical complement cascade (IgM and IgG).",
      "mechanism": "Antibodies do NOT directly dissolve bacterial cell walls on their own or amplify toxins—they recruit complement and phagocytes.",
      "clinical": "IgG crosses the placenta for neonatal immunity and opsonizes encapsulated bacteria; pentameric IgM is the most potent activator of the classical complement pathway."
    }
  },
  {
    "id": "L12_p3_09",
    "topicId": "L12",
    "mode": "drill",
    "bloom": "L2",
    "type": "free_recall",
    "title": "Platelet Origin, Structure & Core Role",
    "source": "12 Slides (Hematology & Immunology) (pp. 6, 9) · 12 Key Notes (pp. 1, 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Explain the cellular origin and structure of platelets (thrombocytes), and clarify why they are neither red blood cells nor white blood cells.",
    "rubric": [
      {
        "label": "Anucleate cytoplasmic fragments budded off bone marrow MEGAKARYOCYTES",
        "groups": [
          [
            "megakaryocyte",
            "fragment",
            "anucleate",
            "no nucleus"
          ]
        ]
      },
      {
        "label": "Primary role: hemostasis & blood clot formation (NOT phagocytosis or O₂ transport)",
        "groups": [
          [
            "hemostasis",
            "haemostasis",
            "clot",
            "plug"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Platelets are small, anucleate cytoplasmic fragments shed from bone marrow megakaryocytes (stimulated by thrombopoietin). Their core function is hemostasis (forming platelet plugs and providing procoagulant phospholipid surfaces).",
      "mechanism": "They contain α-granules (vWF, fibrinogen, PDGF) and dense granules (ADP, Ca²⁺, serotonin) for rapid activation.",
      "clinical": "Direct Past Paper 17-18 Q52 & 18-19 Q57! Thrombocytopenia (<150×10⁹/L) presents with mucocutaneous bleeding (petechiae, purpura, epistaxis)."
    }
  },
  {
    "id": "L1_p4_06",
    "topicId": "L1",
    "mode": "drill",
    "bloom": "L1",
    "type": "free_recall",
    "title": "Four Major Classes of Biological Macromolecules & Monomers",
    "source": "01 Slides (pp. 18, 29) · 01 Key Notes (p. 3)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Match each of the four major biomolecule classes (proteins, nucleic acids, polysaccharides, lipids) with its monomeric building block and state which class does NOT form true covalent polymers.",
    "rubric": [
      {
        "label": "Proteins ← amino acids; Nucleic acids ← nucleotides; Polysaccharides ← monosaccharides",
        "groups": [
          [
            "amino acid"
          ],
          [
            "nucleotide"
          ],
          [
            "monosaccharide"
          ]
        ]
      },
      {
        "label": "Lipids do NOT form true covalent linear polymers (assemble non-covalently into membranes/droplets)",
        "groups": [
          [
            "lipid",
            "not polymer",
            "non-covalent"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Proteins (amino acids), nucleic acids (nucleotides), and polysaccharides (monosaccharides) are true covalent polymers; lipids (fatty acids, glycerol, steroids) are defined by hydrophobic solubility and self-assemble non-covalently.",
      "mechanism": "Polymers grow by condensation (water removal) and degrade by hydrolysis (water addition).",
      "clinical": "Foundational taxonomy underpinning L03, L04, L06, and L09."
    }
  },
  {
    "id": "L1_p4_08",
    "topicId": "L1",
    "mode": "drill",
    "bloom": "L1",
    "type": "fill_blank",
    "title": "Major Intracellular vs. Extracellular Ions",
    "source": "01 Slides (p. 23) · 01 Key Notes (p. 1)",
    "highYield": true,
    "isSaq": false,
    "prompt": "The predominant extracellular cation is ___ (~140 mM) paired with ___ (~100 mM), whereas the predominant intracellular cation is ___ (~140 mM) paired with organic phosphates and negatively charged proteins.",
    "blanks": [
      {
        "label": "Main ECF cation",
        "answers": [
          "na+",
          "sodium",
          "na"
        ]
      },
      {
        "label": "Main ECF anion",
        "answers": [
          "cl-",
          "chloride",
          "cl"
        ]
      },
      {
        "label": "Main ICF cation",
        "answers": [
          "k+",
          "potassium",
          "k"
        ]
      }
    ],
    "model": {
      "core": "Extracellular fluid is rich in Na⁺ and Cl⁻ (plus HCO₃⁻); intracellular fluid is rich in K⁺ (and Mg²⁺) balanced by organic phosphates (ATP, DNA) and negatively charged proteins.",
      "mechanism": "This asymmetric gradient is maintained continuously by the Na⁺/K⁺-ATPase (3 Na⁺ out, 2 K⁺ in per ATP).",
      "clinical": "Hyperkalemia depolarizes cardiac resting membrane potential and can trigger lethal ventricular fibrillation."
    }
  },
  {
    "id": "L1_p4_09",
    "topicId": "L1",
    "mode": "drill",
    "bloom": "L2",
    "type": "free_recall",
    "title": "Amphipathic Molecules: Micelles vs. Bilayers vs. Liposomes",
    "source": "01 Slides (p. 24) · 01 Key Notes (p. 3)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Explain how molecular geometry determines whether an amphipathic lipid forms a micelle versus a lipid bilayer in aqueous solution, and define a liposome.",
    "rubric": [
      {
        "label": "Single-tailed cone-shaped lipids (free fatty acids, detergents) → spherical MICELLE",
        "groups": [
          [
            "micelle",
            "single tail",
            "cone",
            "detergent"
          ]
        ]
      },
      {
        "label": "Two-tailed cylindrical lipids (phospholipids) → planar BILAYER",
        "groups": [
          [
            "bilayer",
            "two tail",
            "cylind",
            "phospholipid"
          ]
        ]
      },
      {
        "label": "Liposome = closed spherical bilayer vesicle with an aqueous interior (used for drug/mRNA delivery)",
        "groups": [
          [
            "liposome",
            "vesicle",
            "aqueous",
            "drug",
            "mrna"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Single-tailed amphiphiles (wedge/cone shape) pack into micelles with a hydrophobic core; two-tailed phospholipids (cylindrical shape) pack into bilayers that seal edges into closed liposomes enclosing an aqueous core.",
      "mechanism": "Edge closure eliminates exposure of hydrophobic tails to water.",
      "clinical": "Lipid nanoparticles/liposomes protect fragile mRNA vaccines and deliver cytotoxic drugs like liposomal doxorubicin with reduced cardiotoxicity."
    }
  },
  {
    "id": "L2_p4_01",
    "topicId": "L3",
    "mode": "drill",
    "bloom": "L1",
    "type": "free_recall",
    "title": "Catalytic Efficiency (kcat/Km) & Turnover Number (kcat)",
    "source": "03 Slides (pp. 7, 30) · 03 Key Notes (p. 3)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Define kcat (turnover number) and explain why the specificity constant kcat/Km is the best metric for comparing an enzyme's catalytic efficiency across two competing substrates.",
    "rubric": [
      {
        "label": "kcat = Vmax/[E]total = maximum substrate molecules converted per enzyme active site per second",
        "groups": [
          [
            "vmax",
            "turnover",
            "per second",
            "active site"
          ]
        ]
      },
      {
        "label": "kcat/Km combines both catalytic speed (kcat) and binding affinity (1/Km), especially relevant at physiological [S] << Km",
        "groups": [
          [
            "speed",
            "affinity",
            "both",
            "low [s]",
            "specificity"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "kcat (= Vmax/[E]total) measures maximal catalytic turnover per second; kcat/Km integrates both catalysis and affinity into a single efficiency constant (capped by the diffusion limit ~10⁸–10⁹ M⁻¹s⁻¹).",
      "mechanism": "Catalytically 'perfect' enzymes like carbonic anhydrase and triose phosphate isomerase operate near the diffusion limit.",
      "clinical": "Enzyme engineering and substrate-specificity assays rely on kcat/Km rather than Km alone."
    }
  },
  {
    "id": "L2_p4_08",
    "topicId": "L3",
    "mode": "apply",
    "bloom": "L4",
    "type": "free_recall",
    "title": "Feedback Inhibition in Branched Biosynthetic Pathways",
    "source": "03 Slides (pp. 48, 49) · 03 Key Notes (pp. 1, 3)",
    "highYield": true,
    "isSaq": false,
    "prompt": "In a multi-step pathway A → B → C → D → E, where does the final product E typically exert allosteric feedback inhibition, and why is inhibiting the FIRST committed step metabolically superior to inhibiting the last step?",
    "rubric": [
      {
        "label": "End-product E allosterically inhibits the FIRST committed enzyme (A → B)",
        "groups": [
          [
            "first",
            "committed",
            "a to b",
            "early"
          ]
        ]
      },
      {
        "label": "Prevents wasteful ATP/precursor consumption and toxic accumulation of intermediates B, C, D",
        "groups": [
          [
            "waste",
            "energy",
            "atp",
            "accumulat",
            "intermediate",
            "precursor"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "End-product E inhibits the first committed enzyme (A → B), conserving cellular ATP and precursors while preventing wasteful or toxic buildup of intermediates B, C, and D.",
      "mechanism": "Classic examples: CTP inhibits ATCase in pyrimidine synthesis; heme inhibits ALA synthase in heme synthesis; cholesterol inhibits HMG-CoA reductase.",
      "clinical": "Loss of feedback inhibition (e.g., PRPP synthetase superactivity) causes overproduction of uric acid → severe gout."
    }
  },
  {
    "id": "L2_p4_09",
    "topicId": "L3",
    "mode": "drill",
    "bloom": "L1",
    "type": "fill_blank",
    "title": "Lyases vs. Hydrolases vs. Ligases (EC 4, 3, 6)",
    "source": "03 Slides (p. 5) · 03 Key Notes (p. 1)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Enzymes that cleave C–C, C–O, or C–N bonds WITHOUT water (often forming a double bond, e.g., aldolase, fumarase) are ___; enzymes that join two molecules coupled to ATP hydrolysis (e.g., DNA ligase, pyruvate carboxylase) are ___.",
    "blanks": [
      {
        "label": "Non-hydrolytic cleavage (EC 4)",
        "answers": [
          "lyases",
          "lyase"
        ]
      },
      {
        "label": "ATP-coupled bond joining (EC 6)",
        "answers": [
          "ligases",
          "ligase",
          "synthetases",
          "synthetase"
        ]
      }
    ],
    "model": {
      "core": "EC 4 Lyases cleave bonds non-hydrolytically (leaving double bonds or rings); EC 6 Ligases (synthetases) form covalent bonds coupled to ATP/NTP cleavage.",
      "mechanism": "Tip: 'Synthase' does NOT require direct ATP cleavage (e.g., citrate synthase, fatty acid synthase), whereas 'Synthetase' (ligase) DOES use ATP (e.g., acyl-CoA synthetase).",
      "clinical": "Knowing the 6 EC classes lets you immediately infer reaction chemistry from any enzyme name."
    }
  },
  {
    "id": "L3_p4_03",
    "topicId": "L2",
    "mode": "drill",
    "bloom": "L1",
    "type": "free_recall",
    "title": "Alpha-Helix vs. Beta-Pleated Sheet Hydrogen Bonding Geometry",
    "source": "02 Slides (pp. 24, 26) · 02 Key Notes (p. 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Contrast how backbone hydrogen bonds are oriented in an α-helix versus a β-pleated sheet, and note how side chains (R-groups) project in each.",
    "rubric": [
      {
        "label": "α-helix: intrachain H-bonds parallel to helix axis between C=O of residue i and N-H of residue i+4; R-groups project OUTWARD",
        "groups": [
          [
            "i+4",
            "intrachain",
            "parallel",
            "outward"
          ]
        ]
      },
      {
        "label": "β-sheet: interstrand H-bonds perpendicular to strand direction (parallel or antiparallel); R-groups alternate ABOVE and BELOW sheet",
        "groups": [
          [
            "interstrand",
            "antiparallel",
            "parallel",
            "alternate",
            "above",
            "below"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "α-helices are stabilized by intrachain H-bonds between residue i (C=O) and i+4 (N-H) with 3.6 residues/turn and outward-pointing R-groups. β-sheets form interstrand H-bonds between extended polypeptide strands with side chains alternating above and below the pleated plane.",
      "mechanism": "Antiparallel β-sheets have straighter, slightly stronger H-bonds than parallel β-sheets.",
      "clinical": "Remember Midterm Q10: conversion of α-helices to cross-β-sheets drives amyloidosis and prion diseases (PrPc → PrPsc)."
    }
  },
  {
    "id": "L3_p4_04",
    "topicId": "L2",
    "mode": "apply",
    "bloom": "L4",
    "type": "free_recall",
    "title": "Calculating Net Charge of a Peptide at Physiological pH 7.4",
    "source": "02 Slides (pp. 12, 15) · 02 Key Notes (pp. 1, 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Consider the tripeptide Asp–Lys–Glu at physiological pH 7.4 (N-terminus pKa ~9, C-terminus pKa ~2, Asp/Glu side chains pKa ~4, Lys side chain pKa ~10.5). Determine the charge on every ionizable group and calculate the net charge.",
    "rubric": [
      {
        "label": "N-terminus (+1), C-terminus (-1), Asp (-1), Lys (+1), Glu (-1)",
        "groups": [
          [
            "+1",
            "-1"
          ],
          [
            "asp",
            "glu",
            "lys"
          ]
        ]
      },
      {
        "label": "Net charge at pH 7.4 = (+1) + (-1) + (-1) + (+1) + (-1) = -1",
        "groups": [
          [
            "-1",
            "negative one",
            "minus 1"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "At pH 7.4: N-terminus (+1) and C-terminus (-1) cancel; Lys (+1) cancels one acidic residue, leaving a net charge of −1.",
      "mechanism": "Rule: if pH > pKa, the group is deprotonated (-COO⁻ or -NH₂); if pH < pKa, the group is protonated (-COOH or -NH₃⁺).",
      "clinical": "Directly reinforces Midterm Q6–Q7 pI/charge reasoning!"
    }
  },
  {
    "id": "L3_p4_06",
    "topicId": "L2",
    "mode": "drill",
    "bloom": "L1",
    "type": "free_recall",
    "title": "Aromatic Amino Acids & UV Absorbance at 280 nm",
    "source": "02 Slides (p. 18) · 02 Key Notes (p. 1)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Name the three aromatic amino acids and explain why biochemists measure protein concentration spectrophotometrically at 280 nm.",
    "rubric": [
      {
        "label": "Phenylalanine (Phe), Tyrosine (Tyr), and Tryptophan (Trp)",
        "groups": [
          [
            "phenylalanine",
            "phe"
          ],
          [
            "tyrosine",
            "tyr"
          ],
          [
            "tryptophan",
            "trp"
          ]
        ]
      },
      {
        "label": "Conjugated aromatic rings (especially Trp and Tyr) strongly absorb UV light at 280 nm",
        "groups": [
          [
            "280",
            "trp",
            "tyr",
            "absorb",
            "uv"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "The three aromatic amino acids are Phe, Tyr, and Trp. Tryptophan (strongest) and Tyrosine absorb UV light strongly at 280 nm (A280), enabling rapid non-destructive protein quantification.",
      "mechanism": "Nucleic acids absorb maximally at 260 nm, so the A260/A280 ratio checks DNA/RNA purity.",
      "clinical": "Phe → Tyr (via phenylalanine hydroxylase); deficiency causes Phenylketonuria (PKU), making Tyr conditionally essential."
    }
  },
  {
    "id": "L4_p4_01",
    "topicId": "L4",
    "mode": "drill",
    "bloom": "L1",
    "type": "free_recall",
    "title": "Aldoses vs. Ketoses & Triose/Pentose/Hexose Examples",
    "source": "04 Slides (pp. 6, 8) · 04 Key Notes (p. 1)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Distinguish an aldose from a ketose by carbonyl position, and name one medically important aldopentose, aldohexose, and ketohexose.",
    "rubric": [
      {
        "label": "Aldose has terminal aldehyde (C1); Ketose has internal ketone (usually C2)",
        "groups": [
          [
            "aldehyde",
            "c1",
            "terminal"
          ],
          [
            "ketone",
            "c2",
            "internal"
          ]
        ]
      },
      {
        "label": "Examples: Ribose (aldopentose), Glucose/Galactose/Mannose (aldohexose), Fructose (ketohexose)",
        "groups": [
          [
            "ribose"
          ],
          [
            "glucose",
            "galactose",
            "mannose"
          ],
          [
            "fructose"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Aldoses carry a C1 aldehyde (e.g., D-ribose, D-glucose); ketoses carry an internal C2 ketone (e.g., D-fructose, dihydroxyacetone).",
      "mechanism": "When cyclizing, aldohexoses like glucose typically form 6-membered pyranose rings (C1–C5), whereas ketohexoses like fructose form 5-membered furanose rings (C2–C5).",
      "clinical": "D-Ribose (RNA) and 2'-deoxy-D-ribose (DNA) form the sugar backbone of nucleotides."
    }
  },
  {
    "id": "L4_p4_02",
    "topicId": "L4",
    "mode": "apply",
    "bloom": "L3",
    "type": "free_recall",
    "title": "Sorbitol (Polyol) Pathway & Diabetic Cataracts/Neuropathy",
    "source": "04 Slides (pp. 7, 25) · 04 Key Notes (p. 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "In chronic hyperglycemia, tissues that take up glucose independently of insulin (lens, retina, Schwann cells) accumulate sorbitol. Name the enzyme catalyzing glucose → sorbitol, its cofactor, and explain why sorbitol damages the ocular lens.",
    "rubric": [
      {
        "label": "Aldose reductase reduces glucose → sorbitol using NADPH",
        "groups": [
          [
            "aldose reductase",
            "nadph",
            "sorbitol"
          ]
        ]
      },
      {
        "label": "Sorbitol is osmotically active and cannot cross membranes easily → draws in water → lens swelling & cataracts (plus NADPH depletion worsens oxidative stress)",
        "groups": [
          [
            "osmotic",
            "water",
            "swell",
            "cataract",
            "trapped"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Aldose reductase converts excess glucose into sorbitol (consuming NADPH). Tissues lacking sorbitol dehydrogenase (lens, retina, Schwann cells) trap osmotically active sorbitol, causing osmotic swelling, cataracts, and peripheral neuropathy.",
      "mechanism": "Depleting NADPH also impairs glutathione regeneration, compounding oxidative damage.",
      "clinical": "Classic biochemical mechanism behind microvascular diabetic complications."
    }
  },
  {
    "id": "L4_p4_03",
    "topicId": "L4",
    "mode": "drill",
    "bloom": "L2",
    "type": "free_recall",
    "title": "Hemiacetal vs. Acetal (Glycosidic Bond) & Mutarotation",
    "source": "04 Slides (pp. 18, 27) · 04 Key Notes (pp. 1, 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Explain why free glucose undergoes mutarotation between α- and β-anomers in water, whereas sucrose and glycosides CANNOT mutarotate.",
    "rubric": [
      {
        "label": "Free glucose C1 is a reversible HEMIACETAL that opens transiently to the linear aldehyde and recloses as α or β",
        "groups": [
          [
            "hemiacetal",
            "open",
            "linear",
            "reversible",
            "mutarotation"
          ]
        ]
      },
      {
        "label": "Glycosidic bond converts C1 into a locked ACETAL → ring cannot open → no mutarotation & non-reducing",
        "groups": [
          [
            "acetal",
            "locked",
            "cannot open",
            "non-reducing"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Free monosaccharides have a reactive hemiacetal (or hemiketal) anomeric carbon that transiently opens to the linear form, allowing α ↔ β mutarotation. Forming a glycosidic bond locks it as an acetal, preventing ring opening.",
      "mechanism": "This is why Benedict's / Fehling's reagent reduces Cu²⁺ → Cu₂O brick-red precipitate with glucose, maltose, and lactose, but NOT with sucrose.",
      "clinical": "Explains why urine reducing-sugar tests detect galactosemia (galactose is reducing) even when glucose-oxidase dipsticks are negative!"
    }
  },
  {
    "id": "L4_p4_04",
    "topicId": "L4",
    "mode": "drill",
    "bloom": "L2",
    "type": "free_recall",
    "title": "Glycogen Synthase vs. Branching Enzyme & Glycogenin Primer",
    "source": "04 Slides (pp. 30, 31) · 04 Key Notes (p. 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "What activated glucose donor is used by glycogen synthase, what protein serves as the initial primer for a brand-new glycogen particle, and what bond does branching enzyme create?",
    "rubric": [
      {
        "label": "Activated donor: UDP-glucose",
        "groups": [
          [
            "udp-glucose",
            "udp glucose"
          ]
        ]
      },
      {
        "label": "Primer protein: Glycogenin (autocatalytically adds first ~8 glucose residues to its Tyr)",
        "groups": [
          [
            "glycogenin"
          ]
        ]
      },
      {
        "label": "Branching enzyme transfers a ~7-residue block to form an α-1,6 glycosidic branch",
        "groups": [
          [
            "α-1,6",
            "alpha-1,6",
            "alpha 1,6",
            "1,6"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Glycogenin primes new glycogen synthesis; glycogen synthase extends α-1,4 chains using UDP-glucose; and branching enzyme creates α-1,6 branch points to maximize non-reducing ends.",
      "mechanism": "UDP-glucose is formed from Glucose-1-P + UTP (releasing PPi, whose hydrolysis makes the step irreversible).",
      "clinical": "Branching enzyme deficiency causes Andersen disease (GSD Type IV: insoluble unbranched glycogen → childhood cirrhosis)."
    }
  },
  {
    "id": "L4_p4_05",
    "topicId": "L4",
    "mode": "apply",
    "bloom": "L3",
    "type": "free_recall",
    "title": "Mucopolysaccharidoses (Hurler / Hunter Syndrome)",
    "source": "04 Slides (pp. 32, 43) · 04 Key Notes (p. 3)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Glycosaminoglycans (heparan sulfate, dermatan sulfate) are degraded inside lysosomes. What happens clinically when a lysosomal GAG-degrading enzyme (e.g., α-L-iduronidase) is deficient?",
    "rubric": [
      {
        "label": "Undigested GAGs accumulate in lysosomes across connective tissues, liver, heart, and CNS",
        "groups": [
          [
            "accumulat",
            "lysosom",
            "gag",
            "heparan",
            "dermatan"
          ]
        ]
      },
      {
        "label": "Causes coarse facial features, hepatosplenomegaly, corneal clouding, skeletal dysplasia (dysostosis multiplex)",
        "groups": [
          [
            "coarse",
            "hepatosplenomegaly",
            "corneal",
            "skeletal",
            "hurler"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Lysosomal hydrolase deficiencies (mucopolysaccharidoses like Hurler/Hunter) cause systemic lysosomal buildup of undegraded GAGs, leading to coarse facies, organomegaly, joint stiffness, and neurodegeneration.",
      "mechanism": "Connects L04 GAG chemistry with L07/L08 lysosomal enzyme sorting (M6P).",
      "clinical": "Notice Hunter syndrome (X-linked, iduronate-2-sulfatase deficiency) lacks corneal clouding, distinguishing it from autosomal recessive Hurler syndrome."
    }
  },
  {
    "id": "L4_p4_06",
    "topicId": "L4",
    "mode": "drill",
    "bloom": "L1",
    "type": "free_recall",
    "title": "Hyaluronic Acid: The Unique Non-Sulfated GAG",
    "source": "04 Slides (pp. 43, 44) · 04 Key Notes (p. 3)",
    "highYield": true,
    "isSaq": false,
    "prompt": "How does hyaluronic acid (hyaluronan) differ structurally from all other major human GAGs (chondroitin sulfate, keratan sulfate, heparan sulfate), and where is it functionally vital?",
    "rubric": [
      {
        "label": "ONLY non-sulfated GAG, NOT covalently linked to a core protein, synthesized at the plasma membrane (not Golgi)",
        "groups": [
          [
            "non-sulfated",
            "unsulfated",
            "no sulfate",
            "no core protein",
            "plasma membrane"
          ]
        ]
      },
      {
        "label": "Forms viscous lubricant in synovial joint fluid and vitreous humor of the eye",
        "groups": [
          [
            "synovial",
            "joint",
            "lubric",
            "vitreous",
            "eye"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Hyaluronic acid is the only unsulfated GAG, is not covalently attached to a protein core, and is extruded directly at the plasma membrane—providing shock-absorbing viscosity in synovial fluid and vitreous humor.",
      "mechanism": "In cartilage, huge aggrecan proteoglycans bind non-covalently along a central hyaluronan backbone via link proteins.",
      "clinical": "Bacterial hyaluronidase ('spreading factor' in Streptococci/Staphylococci) digests hyaluronan to spread through tissues."
    }
  },
  {
    "id": "L5_p4_01",
    "topicId": "L5",
    "mode": "drill",
    "bloom": "L2",
    "type": "free_recall",
    "title": "Chemiosmotic Theory & ATP Synthase (F₀/F₁) Mechanism",
    "source": "05 Slides (p. 20) · 05 Key Notes (p. 1)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Explain how the proton-motive force (ΔpH + Δψ) drives ATP synthesis through Complex V (F₀F₁-ATP synthase), specifying the role of the F₀ pore versus the F₁ catalytic head.",
    "rubric": [
      {
        "label": "H⁺ flows down electrochemical gradient from intermembrane space → matrix through membrane-embedded F₀ c-ring, rotating the γ-shaft",
        "groups": [
          [
            "f0",
            "f₀",
            "proton",
            "h+",
            "rotat",
            "matrix"
          ]
        ]
      },
      {
        "label": "Mechanical rotation induces conformational changes in F₁ β-subunits (Open/Loose/Tight) to synthesize and release ATP",
        "groups": [
          [
            "f1",
            "f₁",
            "conformation",
            "atp",
            "release"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Protons re-enter the mitochondrial matrix through the F₀ transmembrane channel, spinning the central rotor; this mechanical torque drives conformational cycling of the F₁ catalytic β-subunits to condense ADP + Pi and release ATP.",
      "mechanism": "Oligomycin blocks the F₀ proton channel, backing up the H⁺ gradient and halting both ATP synthesis and ETC O₂ consumption (unlike uncouplers!).",
      "clinical": "A textbook example of rotary molecular machinery converting electrochemical energy into mechanical and chemical energy."
    }
  },
  {
    "id": "L5_p4_03",
    "topicId": "L5",
    "mode": "drill",
    "bloom": "L2",
    "type": "free_recall",
    "title": "Substrate-Level vs. Oxidative Phosphorylation",
    "source": "05 Slides (pp. 10, 23) · 05 Key Notes (p. 1)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Distinguish substrate-level phosphorylation from oxidative phosphorylation, and name the TWO glycolytic enzymes and ONE TCA enzyme that perform substrate-level phosphorylation.",
    "rubric": [
      {
        "label": "Substrate-level: direct enzymatic transfer of phosphate from a high-energy substrate to ADP/GDP (no O₂ or H⁺ gradient needed)",
        "groups": [
          [
            "direct",
            "transfer",
            "no gradient",
            "no o2",
            "enzyme"
          ]
        ]
      },
      {
        "label": "Glycolysis: Phosphoglycerate kinase (1,3-BPG) & Pyruvate kinase (PEP); TCA: Succinyl-CoA synthetase (GTP/ATP)",
        "groups": [
          [
            "phosphoglycerate kinase",
            "1,3-bpg"
          ],
          [
            "pyruvate kinase",
            "pep"
          ],
          [
            "succinyl-coa synthetase",
            "succinyl coa"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Substrate-level phosphorylation transfers a phosphoryl group directly from a high-energy intermediate to ADP/GDP: Phosphoglycerate kinase and Pyruvate kinase in glycolysis, plus Succinyl-CoA synthetase in the TCA cycle.",
      "mechanism": "Oxidative phosphorylation requires the ETC, O₂ as final electron acceptor, and the chemiosmotic H⁺ gradient across the inner mitochondrial membrane.",
      "clinical": "Arsenate uncouples substrate-level phosphorylation at GAPDH/PGK by forming unstable 1-arseno-3-phosphoglycerate, yielding 0 net ATP in glycolysis!"
    }
  },
  {
    "id": "L5_p4_04",
    "topicId": "L5",
    "mode": "apply",
    "bloom": "L3",
    "type": "free_recall",
    "title": "Gluconeogenesis Bypass Enzymes & Energy Cost",
    "source": "05 Slides (pp. 25, 26) · 05 Key Notes (pp. 1, 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "During an overnight fast, the liver synthesizes glucose from pyruvate/lactate. Name the FOUR bypass enzymes that circumvent the three irreversible steps of glycolysis and state where Pyruvate Carboxylase is located.",
    "rubric": [
      {
        "label": "1. Pyruvate carboxylase (mitochondria, requires biotin) + 2. PEPCK (bypass pyruvate kinase)",
        "groups": [
          [
            "pyruvate carboxylase",
            "mitochondri",
            "biotin"
          ],
          [
            "pepck"
          ]
        ]
      },
      {
        "label": "3. Fructose-1,6-bisphosphatase (bypass PFK-1) and 4. Glucose-6-phosphatase (smooth ER, bypass hexokinase)",
        "groups": [
          [
            "fructose-1,6-bisphosphatase",
            "f1,6bpase"
          ],
          [
            "glucose-6-phosphatase",
            "g6pase",
            "smooth er"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "The 4 gluconeogenic bypass enzymes are: (1) Mitochondrial Pyruvate Carboxylase (biotin-dependent, activated by acetyl-CoA), (2) PEPCK, (3) Fructose-1,6-bisphosphatase (inhibited by F-2,6-BP & AMP), and (4) Smooth-ER Glucose-6-phosphatase.",
      "mechanism": "Converting 2 pyruvate → 1 glucose costs 4 ATP + 2 GTP + 2 NADH (= 6 high-energy phosphate bonds), powered by hepatic fatty acid β-oxidation!",
      "clinical": "Alcohol binge drinking elevates hepatic NADH/NAD⁺, driving pyruvate → lactate and OAA → malate, which starves gluconeogenesis and causes alcoholic fasting hypoglycemia."
    }
  },
  {
    "id": "L5_p4_05",
    "topicId": "L5",
    "mode": "drill",
    "bloom": "L2",
    "type": "free_recall",
    "title": "Anaplerotic Reactions & Why Even-Chain Fats Cannot Make Net Glucose",
    "source": "05 Slides (pp. 7, 13) · 05 Key Notes (pp. 1, 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Explain (1) what anaplerotic reactions do for the TCA cycle (giving the #1 human example), and (2) why humans CANNOT synthesize net glucose from even-chain fatty acids.",
    "rubric": [
      {
        "label": "Anaplerotic ('filling-up') reactions replenish TCA intermediates (e.g., Pyruvate Carboxylase: Pyruvate + CO₂ → Oxaloacetate)",
        "groups": [
          [
            "replenish",
            "fill",
            "pyruvate carboxylase",
            "oxaloacetate",
            "oaa"
          ]
        ]
      },
      {
        "label": "Even-chain FAs yield only 2C Acetyl-CoA; PDH is irreversible and 2 carbons leave as 2 CO₂ in TCA → zero net gain of OAA/glucose carbons",
        "groups": [
          [
            "acetyl-coa",
            "2 co2",
            "irreversible",
            "pdh",
            "no net",
            "zero"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Anaplerotic reactions (chiefly Pyruvate Carboxylase → OAA) replenish TCA intermediates siphoned off for biosynthesis. Even-chain fatty acids yield only 2C acetyl-CoA; because PDH is irreversible and each TCA turn loses 2 CO₂, there is zero net carbon gain to synthesize glucose.",
      "mechanism": "By contrast, the glycerol backbone of triglycerides and the final 3C propionyl-CoA of odd-chain fatty acids CAN form net glucose.",
      "clinical": "Explains why starving humans still catabolize skeletal muscle protein (glucogenic amino acids) to supply glucose for RBCs and the brain."
    }
  },
  {
    "id": "L5_p4_06",
    "topicId": "L5",
    "mode": "apply",
    "bloom": "L4",
    "type": "free_recall",
    "title": "Cyanide Poisoning & Cytochrome c Oxidase (Complex IV)",
    "source": "05 Slides (pp. 17, 21) · 05 Key Notes (pp. 1, 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Cyanide (CN⁻) binds tightly to the Fe³⁺ heme a₃ of ETC Complex IV. Predict what happens to (1) arterial vs. venous O₂ saturation, (2) NADH/NAD⁺ ratio, and (3) blood lactate.",
    "rubric": [
      {
        "label": "Blocks O₂ reduction → cells cannot extract O₂ → VENOUS O₂ stays abnormally HIGH ('bright red venous blood')",
        "groups": [
          [
            "venous",
            "high o2",
            "cannot extract",
            "bright red"
          ]
        ]
      },
      {
        "label": "ETC backs up → ↑↑ NADH/NAD⁺ ratio → TCA halts → forced anaerobic glycolysis → severe LACTIC ACIDOSIS",
        "groups": [
          [
            "nadh",
            "lactate",
            "lactic acidosis",
            "anaerobic"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Cyanide blocks Complex IV, halting cellular O₂ utilization—so venous blood returns abnormally O₂-rich while tissues switch to anaerobic glycolysis, causing fulminant lactic acidosis and rapid ATP collapse.",
      "mechanism": "Hydroxocobalamin (Vitamin B12a) treats cyanide poisoning by binding CN⁻ directly to form non-toxic cyanocobalamin excreted in urine.",
      "clinical": "Classic emergency-medicine integration of L05 ETC and L11 Vitamin B12."
    }
  },
  {
    "id": "L5_p4_07",
    "topicId": "L5",
    "mode": "drill",
    "bloom": "L1",
    "type": "free_recall",
    "title": "Creatine Phosphate (Phosphocreatine) in Burst Exercise",
    "source": "05 Slides (pp. 7, 20) · 05 Key Notes (pp. 1, 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "During the first 5–10 seconds of an all-out 100 m sprint, what high-energy molecule buffers skeletal muscle ATP before glycolysis ramps up, and what enzyme catalyzes it?",
    "rubric": [
      {
        "label": "Creatine phosphate (phosphocreatine) donates Pi to ADP → ATP",
        "groups": [
          [
            "creatine phosphate",
            "phosphocreatine"
          ]
        ]
      },
      {
        "label": "Catalyzed by Creatine Kinase (CK)",
        "groups": [
          [
            "creatine kinase",
            "ck"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Phosphocreatine (ΔG°' = -43 kJ/mol, higher than ATP's -30.5 kJ/mol) instantaneously regenerates ATP from ADP via Creatine Kinase during the first seconds of intense muscle contraction.",
      "mechanism": "Phosphocreatine spontaneously cyclizes at a constant rate to creatinine, which is filtered by kidneys as a marker of GFR.",
      "clinical": "Serum CK elevation reflects skeletal muscle breakdown (rhabdomyolysis) or myocardial injury (CK-MB)."
    }
  },
  {
    "id": "L6_p4_01",
    "topicId": "L6",
    "mode": "apply",
    "bloom": "L3",
    "type": "free_recall",
    "title": "Familial Hypercholesterolemia Class II vs. Class III Defect",
    "source": "06 Slides (p. 21) · 06 Key Notes (pp. 1, 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Distinguish the exact cellular defect of Class II versus Class III Familial Hypercholesterolemia (FH) LDL receptors.",
    "rubric": [
      {
        "label": "Class II FH: synthesized LDL receptor misfolds/aggregates inside ER/cytosol and CANNOT be transported to embed in the plasma membrane",
        "groups": [
          [
            "class ii",
            "class 2",
            "aggregat",
            "transport",
            "cannot embed",
            "er",
            "plasma membrane"
          ]
        ]
      },
      {
        "label": "Class III FH: LDL receptor reaches plasma membrane normally, but its LDL-BINDING DOMAIN is defective",
        "groups": [
          [
            "class iii",
            "class 3",
            "binding domain",
            "bind"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Class II FH (most common): synthesized LDLR aggregates internally (ER/cytosol) and fails to reach/embed in the plasma membrane. Class III FH: LDLR reaches the surface normally, but its LDL-binding domain is defective.",
      "mechanism": "Quick 4-class summary: Class I = no synthesis; Class II = transport/embedding failure; Class III = binding failure; Class IV = clathrin-pit internalization failure.",
      "clinical": "Directly tested across 22-23 Q11, 23-24 Q18, and 24-25 Q15 [翻炒題]!"
    }
  },
  {
    "id": "L6_p4_02",
    "topicId": "L6",
    "mode": "drill",
    "bloom": "L2",
    "type": "free_recall",
    "title": "Why Lipoproteins Can Transport Hydrophobic Cholesterol in Blood",
    "source": "06 Slides (pp. 18, 19) · 06 Key Notes (p. 1)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Cholesterol and triacylglycerols are insoluble in aqueous plasma. Explain the exact structural architecture of a lipoprotein particle that solves this solubility problem.",
    "rubric": [
      {
        "label": "Outer monolayer shell is HYDROPHILIC: polar phospholipid heads, free cholesterol -OH, and hydrophilic apolipoproteins",
        "groups": [
          [
            "outer",
            "hydrophilic",
            "protein",
            "apolipoprotein",
            "polar",
            "monolayer"
          ]
        ]
      },
      {
        "label": "Inner core is HYDROPHOBIC: stores nonpolar triacylglycerols and cholesteryl esters away from water",
        "groups": [
          [
            "inner",
            "core",
            "hydrophobic",
            "cholesteryl ester",
            "triacylglycerol"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Lipoproteins have a HYDROPHILIC outer layer (amphipathic phospholipids + hydrophilic apolipoproteins) shielding a HYDROPHOBIC inner core (triacylglycerols + cholesteryl esters), allowing seamless transport in aqueous blood.",
      "mechanism": "Apolipoproteins also act as receptor ligands (e.g., ApoB-100 for LDLR; ApoE for remnant receptors) and enzyme cofactors (ApoC-II activates LPL; ApoA-I activates LCAT).",
      "clinical": "Repeated CUHK past-paper [翻炒題] (23-24 Q19 & 24-25 Q18)! Exact tested answer: 'outer layer protein hydrophilic'."
    }
  },
  {
    "id": "L6_p4_03",
    "topicId": "L6",
    "mode": "apply",
    "bloom": "L3",
    "type": "free_recall",
    "title": "Metabolic Effects of a Short-Term Ketogenic Diet",
    "source": "06 Slides (p. 33) · 06 Key Notes (p. 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "A healthy adult adopts a strict short-term ketogenic (ultra-low carbohydrate, high-fat) diet. Predict what happens to (1) circulating insulin, (2) hepatic gluconeogenesis, and (3) ketone body production.",
    "rubric": [
      {
        "label": "Circulating insulin DECREASES (glucagon increases)",
        "groups": [
          [
            "decrease insulin",
            "low insulin",
            "glucagon"
          ]
        ]
      },
      {
        "label": "Hepatic GLUCONEOGENESIS becomes MORE active (to maintain blood glucose for RBCs/brain)",
        "groups": [
          [
            "gluconeogenesis",
            "more active",
            "increase"
          ]
        ]
      },
      {
        "label": "Hepatic ketogenesis rises (nutritional ketosis—NOT metabolic alkalosis)",
        "groups": [
          [
            "ketone",
            "ketogenesis",
            "ketosis"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "A short-term ketogenic diet lowers plasma insulin, elevates glucagon, and makes hepatic GLUCONEOGENESIS and ketogenesis more active than normal to supply glucose for RBCs and ketones for the brain.",
      "mechanism": "Unlike uncontrolled Type 1 DM (DKA), healthy individuals on a ketogenic diet retain basal insulin that prevents runaway ketoacidosis.",
      "clinical": "Direct Past Paper 23-24 Q16! Exact tested answer: 'more active gluconeogenesis than normal'."
    }
  },
  {
    "id": "L6_p4_04",
    "topicId": "L6",
    "mode": "drill",
    "bloom": "L2",
    "type": "free_recall",
    "title": "β-Oxidation Cycle Accounting: Chain Shortening & Coenzyme Reduction",
    "source": "06 Slides (pp. 26, 28) · 06 Key Notes (pp. 1, 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "During ONE complete cycle of mitochondrial β-oxidation of a saturated long-chain fatty acyl-CoA (e.g., palmitoyl-CoA, 16C), state (1) how the hydrocarbon chain length changes, (2) whether FAD/NAD⁺ are REDUCED or oxidized, and (3) total acetyl-CoA, FADH₂, and NADH produced from complete oxidation of palmitate (16C).",
    "rubric": [
      {
        "label": "Hydrocarbon chain length DECREASES by 2 carbons per cycle (releasing 1 acetyl-CoA)",
        "groups": [
          [
            "decrease",
            "shorten",
            "2 carbon",
            "acetyl-coa"
          ]
        ]
      },
      {
        "label": "Coenzymes FAD and NAD⁺ undergo REDUCTION (forming FADH₂ and NADH)",
        "groups": [
          [
            "reduc",
            "fadh2",
            "nadh"
          ]
        ]
      },
      {
        "label": "16C palmitate undergoes 7 cycles → 8 Acetyl-CoA, 7 FADH₂, 7 NADH (~106 net ATP)",
        "groups": [
          [
            "7",
            "8 acetyl",
            "106"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Each β-oxidation cycle decreases the fatty-acyl hydrocarbon chain by 2 carbons and REDUCES FAD → FADH₂ and NAD⁺ → NADH. Complete oxidation of 16C palmitate requires 7 cycles, yielding 8 Acetyl-CoA + 7 FADH₂ + 7 NADH (net 106 ATP after subtracting 2 ATP equivalents for activation).",
      "mechanism": "Watch the past-paper wording traps: FAD is REDUCED (not FADH₂ oxidized), chain length DECREASES (not increases), and it occurs in mitochondria (not cytosol/lysosome).",
      "clinical": "Directly tested in Past Papers 22-23 Q10 & 23-24 Q17!"
    }
  },
  {
    "id": "L6_p4_06",
    "topicId": "L6",
    "mode": "apply",
    "bloom": "L3",
    "type": "free_recall",
    "title": "Bile Salts: Emulsification & Enterohepatic Circulation",
    "source": "06 Slides (pp. 14, 18) · 06 Key Notes (p. 1)",
    "highYield": true,
    "isSaq": false,
    "prompt": "How does the liver convert hydrophobic cholesterol into amphipathic bile salts, what is their digestive function in the duodenum, and why do bile-acid sequestrants (cholestyramine) lower serum LDL cholesterol?",
    "rubric": [
      {
        "label": "7α-hydroxylase (rate-limiting) converts cholesterol → primary bile acids, conjugated with glycine/taurine to form amphipathic bile salts",
        "groups": [
          [
            "7-alpha",
            "7α-hydroxylase",
            "glycine",
            "taurine",
            "amphipathic"
          ]
        ]
      },
      {
        "label": "Emulsify dietary fats into mixed micelles for pancreatic lipase digestion/absorption",
        "groups": [
          [
            "emulsif",
            "micelle",
            "lipase",
            "absorb"
          ]
        ]
      },
      {
        "label": "Sequestrants block ileal reabsorption → liver consumes MORE cholesterol to make new bile acids → upregulates hepatic LDL receptors",
        "groups": [
          [
            "reabsor",
            "sequestr",
            "excret",
            "ldl receptor",
            "consume"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Liver converts cholesterol (via 7α-hydroxylase) into conjugated amphipathic bile salts that emulsify dietary fats into micelles. Blocking their 95% ileal enterohepatic recycling forces the liver to convert more cholesterol into bile salts and upregulate LDL receptors, lowering plasma LDL.",
      "mechanism": "Excretion as bile acids/salts is the ONLY major route by which the human body eliminates excess cholesterol (humans cannot oxidize the steroid ring to CO₂).",
      "clinical": "Terminal ileal resection (e.g., Crohn's disease) depletes bile salts → fat malabsorption (steatorrhea) and ADEK vitamin deficiency."
    }
  },
  {
    "id": "L6_p4_08",
    "topicId": "L6",
    "mode": "apply",
    "bloom": "L4",
    "type": "free_recall",
    "title": "Why the Liver Synthesizes Ketone Bodies but Cannot Use Them",
    "source": "06 Slides (pp. 31, 36) · 06 Key Notes (p. 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "During prolonged fasting, the liver exports acetoacetate and β-hydroxybutyrate to fuel the brain, heart, and skeletal muscle. Identify the exact enzyme the liver LACKS that prevents it from consuming its own ketone bodies.",
    "rubric": [
      {
        "label": "Liver lacks Succinyl-CoA:acetoacetate CoA transferase (thiophorase / SCOT)",
        "groups": [
          [
            "thiophorase",
            "scot",
            "coa transferase",
            "succinyl-coa"
          ]
        ]
      },
      {
        "label": "Ensures ketone bodies are strictly exported as altruistic fuel for extrahepatic tissues (especially brain)",
        "groups": [
          [
            "export",
            "extrahepatic",
            "brain",
            "heart",
            "muscle"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Hepatocytes lack thiophorase (succinyl-CoA:acetoacetate CoA transferase / SCOT), preventing the liver from burning the ketone bodies it synthesizes so they are reserved for the brain, heart, and muscle.",
      "mechanism": "Remember: acetone (formed by spontaneous decarboxylation of acetoacetate) cannot be metabolized and is exhaled—giving the fruity breath odor in DKA.",
      "clinical": "During starvation, ketones supply up to ~60–70% of brain energy, dramatically sparing skeletal muscle protein."
    }
  },
  {
    "id": "L7_p4_01",
    "topicId": "L7",
    "mode": "drill",
    "bloom": "L1",
    "type": "free_recall",
    "title": "Cytosol vs. Cytoplasm Definition Trap",
    "source": "07 Slides (p. 40) · 07 Key Notes (p. 1)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Distinguish precisely between CYTOSOL and CYTOPLASM, and identify what is dissolved in the cytosol (e.g., nutrients, sodium/potassium ions) versus excluded from the cytosol.",
    "rubric": [
      {
        "label": "Cytoplasm = everything inside plasma membrane EXCEPT the nucleus (cytosol + organelles)",
        "groups": [
          [
            "cytoplasm",
            "excluding nucleus",
            "organelle"
          ]
        ]
      },
      {
        "label": "Cytosol = aqueous fluid portion alone containing dissolved nutrients, ions (e.g., Na⁺, K⁺), and soluble enzymes—EXCLUDING membranous organelles",
        "groups": [
          [
            "cytosol",
            "aqueous",
            "dissolved",
            "nutrient",
            "ion",
            "sodium",
            "excluding"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Cytoplasm = cytosol + organelles (everything inside the plasma membrane except the nucleus). Cytosol = the aqueous liquid phase containing dissolved nutrients, ions (like Na⁺/K⁺), and soluble enzymes—NOT membranous organelles.",
      "mechanism": "Glycolysis, pentose phosphate pathway, and fatty acid synthesis occur in the cytosol.",
      "clinical": "Repeated CUHK past-paper [翻炒題] (20-21 Q18, 21-22 Q17, 23-24 Q35)! Exact tested answers: 'Contains dissolved nutrients' and 'Sodium ion'."
    }
  },
  {
    "id": "L7_p4_02",
    "topicId": "L7",
    "mode": "drill",
    "bloom": "L1",
    "type": "free_recall",
    "title": "Nucleolus: Structure & Function",
    "source": "07 Slides (pp. 28, 45) · 07 Key Notes (p. 3)",
    "highYield": true,
    "isSaq": false,
    "prompt": "State the primary function of the nucleolus, and explain whether it is enclosed by a lipid membrane or performs protein translation.",
    "rubric": [
      {
        "label": "Primary site of rRNA transcription and RIBOSOME subunit production/assembly",
        "groups": [
          [
            "ribosome",
            "rrna",
            "production",
            "assembly"
          ]
        ]
      },
      {
        "label": "NON-membranous nuclear subcompartment (no lipid envelope) and does NOT translate proteins",
        "groups": [
          [
            "non-membranous",
            "no membrane",
            "not translate",
            "not protein synthesis"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "The nucleolus is a dense, non-membranous subnuclear structure dedicated to rRNA transcription and ribosomal subunit biogenesis (NOT protein synthesis and NOT double-membranous).",
      "mechanism": "Prominent nucleoli under microscopy indicate high ribosome demand (e.g., rapidly growing cancer cells or active secretory cells).",
      "clinical": "Direct Past Paper 22-23 Q38 & 23-24 Q36! Exact tested answer: 'It is the site of ribosome production'."
    }
  },
  {
    "id": "L7_p4_03",
    "topicId": "L7",
    "mode": "drill",
    "bloom": "L2",
    "type": "free_recall",
    "title": "Rough ER vs. Free Cytosolic Ribosome Protein Destinations",
    "source": "07 Slides (p. 44) · 07 Key Notes (p. 3)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Which three classes of proteins are synthesized on the Rough ER (rER), and which proteins are synthesized on FREE cytosolic ribosomes?",
    "rubric": [
      {
        "label": "Rough ER synthesizes: (1) LYSOSOMAL proteins, (2) secreted/exported proteins, and (3) integral plasma/organelle membrane proteins",
        "groups": [
          [
            "lysosom",
            "secret",
            "membrane"
          ]
        ]
      },
      {
        "label": "Free cytosolic ribosomes synthesize: cytoplasmic, nuclear, mitochondrial, and peroxisomal proteins",
        "groups": [
          [
            "cytoplasm",
            "nuclear",
            "mitochondri",
            "peroxisom"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Rough ER ribosomes synthesize lysosomal hydrolases, secretory proteins (e.g., insulin, antibodies), and membrane proteins. Free cytosolic ribosomes synthesize cytosolic, nuclear, mitochondrial, and peroxisomal proteins.",
      "mechanism": "Both rER and sER are SINGLE-membrane continuous networks (classic trap: neither is double-membranous!).",
      "clinical": "Tested across Past Papers 20-21 Q17, 21-22 Q18, and 22-23 Q39! Exact tested answer: 'synthesis of lysosomal proteins'."
    }
  },
  {
    "id": "L7_p4_04",
    "topicId": "L7",
    "mode": "drill",
    "bloom": "L1",
    "type": "free_recall",
    "title": "Simple Diffusion Permeability: Why Urea Crosses but Glucose/Ions Do Not",
    "source": "07 Slides (p. 21) · 07 Key Notes (p. 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Among glucose, insulin, H⁺ ions, amino acids, and urea, which ONE molecule crosses the plasma membrane by simple diffusion, and why is the plasma membrane described as 'selectively permeable'?",
    "rubric": [
      {
        "label": "Urea (small, uncharged polar molecule) crosses slowly by simple diffusion (along with O₂, CO₂, N₂, ethanol)",
        "groups": [
          [
            "urea",
            "small",
            "uncharged"
          ]
        ]
      },
      {
        "label": "Charged ions (H⁺), large polar solutes (glucose, AAs), and proteins (insulin) are blocked by hydrophobic bilayer core → need channels/transporters/vesicles",
        "groups": [
          [
            "selectively permeable",
            "hydrophobic",
            "charged",
            "large",
            "blocked"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Of those five, ONLY urea (tiny, uncharged) crosses via simple diffusion. Because the hydrophobic core blocks ions (H⁺), large polar solutes (glucose, amino acids), and macromolecules (insulin), the plasma membrane is selectively permeable.",
      "mechanism": "Water also crosses rapidly via aquaporin channels in addition to slow bilayer diffusion.",
      "clinical": "Direct Past Paper 21-22 Q13 & 22-23 Mock Q10!"
    }
  },
  {
    "id": "L7_p4_05",
    "topicId": "L7",
    "mode": "drill",
    "bloom": "L2",
    "type": "free_recall",
    "title": "Peroxisome Biogenesis & Metabolic Roles",
    "source": "07 Slides (pp. 51, 54) · 07 Key Notes (p. 3)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Where do peroxisomal matrix proteins come from (cytosol vs. ER), and list two signature biochemical reactions carried out inside peroxisomes.",
    "rubric": [
      {
        "label": "Matrix proteins are synthesized on FREE ribosomes and imported post-translationally from the CYTOSOL (via PTS1/PTS2)",
        "groups": [
          [
            "cytosol",
            "free ribosome",
            "pts",
            "post-translation"
          ]
        ]
      },
      {
        "label": "Reactions: (1) β-oxidation of very-long-chain fatty acids (VLCFAs), (2) catalase breakdown of H₂O₂ → H₂O + O₂, (3) plasmalogen/bile acid synthesis",
        "groups": [
          [
            "vlcfa",
            "very-long-chain",
            "long chain"
          ],
          [
            "catalase",
            "h2o2",
            "hydrogen peroxide"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Peroxisomes import their matrix enzymes directly from the cytosol (no DNA of their own). They oxidize very-long-chain fatty acids (shortening them for mitochondria), synthesize myelin plasmalogens, and detoxify H₂O₂ via catalase.",
      "mechanism": "Unlike mitochondrial β-oxidation, peroxisomal β-oxidation transfers electrons directly to O₂ (making H₂O₂) and generates heat rather than ATP.",
      "clinical": "Direct Past Paper 23-24 Q34! Links directly to Zellweger syndrome (PEX import defect) and X-linked adrenoleukodystrophy (ABCD1 VLCFA transporter defect)."
    }
  },
  {
    "id": "L7_p4_06",
    "topicId": "L7",
    "mode": "drill",
    "bloom": "L2",
    "type": "free_recall",
    "title": "Cholesterol Distribution & Membrane Asymmetry",
    "source": "07 Slides (pp. 14, 16) · 07 Key Notes (p. 1)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Unlike glycolipids (outer leaflet only) and phosphatidylserine (inner leaflet only), how is CHOLESTEROL distributed between the inner and outer leaflets of the plasma membrane, and what is its role in lipid rafts?",
    "rubric": [
      {
        "label": "Cholesterol is present in BOTH the outer and inner leaflets (flips rapidly between leaflets)",
        "groups": [
          [
            "both",
            "outer and inner",
            "flip"
          ]
        ]
      },
      {
        "label": "Packs with sphingolipids in ordered microdomains ('lipid rafts') that cluster signaling receptors",
        "groups": [
          [
            "lipid raft",
            "sphingolipid",
            "microdomain",
            "signal",
            "receptor"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Cholesterol is distributed across BOTH inner and outer membrane leaflets (its tiny -OH head lets it flip-flop rapidly). Together with sphingolipids, it forms dynamic lipid rafts that concentrate GPCRs and RTKs.",
      "mechanism": "Glycoproteins and glycolipids (including galactose residues) face EXCLUSIVELY outward into the extracellular glycocalyx.",
      "clinical": "Direct Past Paper 22-23 Q36! Exact tested true statement: 'Cholesterol is present in both outer and inner membrane'."
    }
  },
  {
    "id": "L7_p4_07",
    "topicId": "L7",
    "mode": "drill",
    "bloom": "L2",
    "type": "free_recall",
    "title": "Mitochondrial Endosymbiosis & Maternal Inheritance",
    "source": "07 Slides (p. 54) · 07 Key Notes (p. 3)",
    "highYield": true,
    "isSaq": false,
    "prompt": "List three structural features of mitochondria supporting their endosymbiotic origin, and explain why mitochondrial DNA (mtDNA) diseases are inherited exclusively from the mother.",
    "rubric": [
      {
        "label": "Features: double membrane, circular dsDNA (without histones), 70S-like ribosomes, autonomous fission",
        "groups": [
          [
            "double membrane",
            "circular",
            "dna",
            "ribosome",
            "fission"
          ]
        ]
      },
      {
        "label": "Sperm mitochondria are excluded/degraded after fertilization → zygote receives mtDNA solely from the oocyte (maternal inheritance)",
        "groups": [
          [
            "maternal",
            "mother",
            "oocyte",
            "egg",
            "sperm"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Mitochondria have a double membrane (inner membrane folded into cristae rich in cardiolipin), circular mtDNA, and prokaryotic-like ribosomes. Because embryonic mitochondria derive exclusively from the oocyte, mtDNA mutations follow strict maternal inheritance.",
      "mechanism": "High-energy tissues (brain, skeletal muscle, retina, heart) suffer most in mitochondrial myopathies (MELAS, LHON).",
      "clinical": "Remember L09 past paper: mitochondrial DNA even uses a slightly modified genetic codon table!"
    }
  },
  {
    "id": "L7_p4_08",
    "topicId": "L7",
    "mode": "apply",
    "bloom": "L3",
    "type": "free_recall",
    "title": "Lysosomal Acid Hydrolases & Proton Pump (V-ATPase)",
    "source": "07 Slides (p. 48) · 07 Key Notes (p. 3)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Why do lysosomal enzymes (proteases, lipases, nucleases) NOT digest the cytosol if a single lysosome accidentally ruptures, and what happens if a drug inhibits the lysosomal V-type H⁺-ATPase?",
    "rubric": [
      {
        "label": "Lysosomal hydrolases are ACID hydrolases (optimal pH ~4.5–5.0) → largely inactive at neutral cytosolic pH ~7.2",
        "groups": [
          [
            "acid",
            "ph 5",
            "4.5",
            "inactive",
            "neutral",
            "7.2"
          ]
        ]
      },
      {
        "label": "Inhibiting V-ATPase raises lysosomal pH → inactivates hydrolases → undigested substrates accumulate (blocks autophagy/degradation)",
        "groups": [
          [
            "v-atpase",
            "raise ph",
            "increase ph",
            "alkalin",
            "inactivat",
            "accumulat"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Lysosomal acid hydrolases require pH ~4.5–5.0 (maintained by membrane V-type H⁺-ATPases) and lose activity at neutral cytosolic pH ~7.2—protecting the cell from accidental leakage. Inhibiting V-ATPase (e.g., bafilomycin/chloroquine) neutralizes lysosomes and halts proteolysis/autophagy.",
      "mechanism": "Lysosomal membranes are also protected from self-digestion by heavily glycosylated inner lumenal proteins (LAMP-1/LAMP-2).",
      "clinical": "Hydroxychloroquine raises endolysosomal pH, suppressing antigen processing in autoimmune diseases like SLE."
    }
  },
  {
    "id": "L7_p4_09",
    "topicId": "L7",
    "mode": "drill",
    "bloom": "L1",
    "type": "free_recall",
    "title": "Golgi Apparatus Polarity: Cis, Medial & Trans Compartments",
    "source": "07 Slides (pp. 46, 47) · 07 Key Notes (pp. 1, 3)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Contrast the roles of the cis-Golgi network (CGN) versus the trans-Golgi network (TGN) in protein maturation and sorting.",
    "rubric": [
      {
        "label": "Cis-Golgi (facing ER): receives COPII vesicles from ER; performs early N-glycan trimming & adds M6P tag to lysosomal enzymes",
        "groups": [
          [
            "cis",
            "er",
            "copii",
            "m6p",
            "receiv"
          ]
        ]
      },
      {
        "label": "Trans-Golgi (facing plasma membrane): final O-glycosylation/sulfation & sorts cargo into secretory vesicles, plasma membrane, or clathrin-coated lysosomal vesicles",
        "groups": [
          [
            "trans",
            "tgn",
            "sort",
            "secret",
            "clathrin",
            "dispatch"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "The cis-Golgi receives newly folded ER cargo (via COPII) and adds M6P tags; medial stacks modify oligosaccharides; the trans-Golgi network (TGN) acts as the master sorting station dispatching cargo to lysosomes, plasma membrane, or regulated secretory granules.",
      "mechanism": "Resident Golgi enzymes are retained via retrograde COPI vesicles as cisternae mature.",
      "clinical": "Brefeldin A blocks Arf1/COPI, causing the Golgi to collapse back into the ER."
    }
  },
  {
    "id": "L8_p4_01",
    "topicId": "L8",
    "mode": "drill",
    "bloom": "L1",
    "type": "compare",
    "title": "Actin Cross-Linking Proteins: α-Actinin vs. Filamin vs. Fimbrin",
    "source": "08 Slides (pp. 44, 48) · 08 Key Notes (p. 3)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Distinguish α-actinin, filamin, and fimbrin by their structure and the exact actin filament geometry they build.",
    "rows": [
      {
        "feature": "α-Actinin (structure & actin geometry)",
        "expected": [
          "dimer",
          "bundle",
          "loose",
          "contractile",
          "stress fiber"
        ]
      },
      {
        "feature": "Filamin (structure & actin geometry)",
        "expected": [
          "flexible",
          "network",
          "3d",
          "gel",
          "mesh",
          "cortex"
        ]
      },
      {
        "feature": "Fimbrin / Villin (actin geometry & location)",
        "expected": [
          "tight",
          "parallel",
          "bundle",
          "microvilli"
        ]
      }
    ],
    "model": {
      "core": "α-Actinin functions as a rigid DIMER that cross-links actin into loose contractile bundles (allowing myosin-II to fit). Filamin is a large flexible V-shaped dimer that organizes actin microfilaments into 3D NETWORKS (cell cortex gel). Fimbrin/villin pack actin into tight parallel bundles in microvilli.",
      "mechanism": "Notice how CUHK past papers test α-actinin ('functions as a dimer') and Filamin ('organising microfilaments into networks') in ALMOST EVERY EXAM!",
      "clinical": "6+ year mega-[翻炒題] in HS1_8! Memorize: α-actinin = dimer (contractile bundles); Filamin = 3D networks; Fimbrin = tight microvilli bundles."
    }
  },
  {
    "id": "L8_p4_02",
    "topicId": "L8",
    "mode": "drill",
    "bloom": "L1",
    "type": "free_recall",
    "title": "Nuclear Intermediate Filaments (Lamins) vs. Microfilaments",
    "source": "08 Slides (pp. 50, 51) · 08 Key Notes (p. 3)",
    "highYield": true,
    "isSaq": false,
    "prompt": "What is the unique subcellular location where INTERMEDIATE FILAMENTS—and NOT microfilaments or microtubules—form a structural meshwork, and why are intermediate filaments non-polar?",
    "rubric": [
      {
        "label": "ONLY intermediate filaments (nuclear lamins) are found inside the NUCLEUS (forming the nuclear lamina)",
        "groups": [
          [
            "nucleus",
            "nuclear",
            "lamin",
            "only intermediate"
          ]
        ]
      },
      {
        "label": "Symmetric antiparallel tetramers make both ends identical → NON-POLAR (no motor proteins walk on them)",
        "groups": [
          [
            "non-polar",
            "apolar",
            "antiparallel",
            "tetramer",
            "identical"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Intermediate filaments are the ONLY cytoskeletal filament inside the nucleus (nuclear lamins lining the inner nuclear envelope). Because they assemble from symmetric antiparallel tetramers, they are non-polar and serve purely mechanical strength—never vesicle motor tracks or microvilli cores.",
      "mechanism": "Microfilaments (actin) are polar and build microvilli; microtubules are polar and transport vesicles.",
      "clinical": "Triple-repeated CUHK past-paper [翻炒題] (14-15 Q27, 16-17 Q26, 18-19 Q43)! Exact tested answer: 'Only intermediate filament is found in nucleus'."
    }
  },
  {
    "id": "L8_p4_03",
    "topicId": "L8",
    "mode": "drill",
    "bloom": "L1",
    "type": "compare",
    "title": "Paracellular Transport vs. Transcytosis",
    "source": "08 Slides (pp. 2, 27) · 08 Key Notes (p. 1)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Contrast paracellular transport with transcytosis across an epithelial cell layer.",
    "rows": [
      {
        "feature": "Paracellular transport (route & what moves)",
        "expected": [
          "between",
          "adjacent cells",
          "tight junction",
          "ion",
          "small"
        ]
      },
      {
        "feature": "Transcytosis (route, mechanism & classic example)",
        "expected": [
          "across",
          "through cell",
          "vesicle",
          "endocytosis",
          "exocytosis",
          "iga",
          "antibody"
        ]
      }
    ],
    "model": {
      "core": "Paracellular transport is the passive movement of ions and small molecules BETWEEN adjacent cells (regulated by tight junctions). Transcytosis moves macromolecules ACROSS a cell inside membrane vesicles (endocytosis on one pole → exocytosis on the opposite pole, e.g., maternal IgA/IgG transport).",
      "mechanism": "Transcellular transport (via channels/carriers) also crosses the cell, whereas transcytosis specifically uses membrane vesicles.",
      "clinical": "5+ year CUHK past-paper [翻炒題]! Watch the exact keywords: paracellular = BETWEEN adjacent cells; transcytosis = involves membrane vesicles ACROSS a cell."
    }
  },
  {
    "id": "L8_p4_04",
    "topicId": "L8",
    "mode": "apply",
    "bloom": "L3",
    "type": "free_recall",
    "title": "Vincristine & Colchicine Mechanism on Microtubules",
    "source": "08 Slides (p. 59) · 08 Key Notes (p. 3)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Explain how vincristine (anti-cancer chemotherapy) and colchicine (acute gout anti-inflammatory) disrupt microtubules, and contrast this directly with Taxol (paclitaxel).",
    "rubric": [
      {
        "label": "Vincristine & colchicine bind free TUBULIN DIMERS to PREVENT POLYMERIZATION (blocking spindle/neutrophil migration)",
        "groups": [
          [
            "tubulin dimer",
            "prevent polymeriz",
            "block polymeriz",
            "inhibit assembly"
          ]
        ]
      },
      {
        "label": "Contrast: Taxol binds assembled MICROTUBULES to STABILIZE them and prevent depolymerization",
        "groups": [
          [
            "taxol",
            "stabiliz",
            "prevent depolymeriz"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Vincristine and colchicine bind free α/β-tubulin dimers to PREVENT polymerization into microtubules (arresting mitotic spindles in cancer or blocking neutrophil migration in gout). Taxol does the opposite: it binds assembled microtubules to STABILIZE them.",
      "mechanism": "Both blocking assembly and blocking disassembly paralyze dynamic mitotic spindles and trigger M-phase arrest.",
      "clinical": "Repeated CUHK past-paper [翻炒題] (18-19 Q41, 19-20 Q30, 24-25 Q32)! Exact tested answer: 'It combines with tubulin dimer to prevent polymerization'."
    }
  },
  {
    "id": "L8_p4_05",
    "topicId": "L8",
    "mode": "drill",
    "bloom": "L2",
    "type": "free_recall",
    "title": "Phagocytosis Steps: Phagosome–Lysosome Fusion",
    "source": "08 Slides (p. 26) · 08 Key Notes (p. 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Outline the key intracellular event that destroys an engulfed bacterium during phagocytosis, and clarify which cell types perform it (neutrophils/macrophages vs. lymphocytes).",
    "rubric": [
      {
        "label": "Engulfed microbe enclosed in a PHAGOSOME, which FUSES WITH A LYSOSOME to form a phagolysosome for enzymatic/oxidative digestion",
        "groups": [
          [
            "phagosome",
            "fuse",
            "lysosome",
            "phagolysosome"
          ]
        ]
      },
      {
        "label": "Performed by phagocytes (neutrophils, macrophages)—NOT lymphocytes; digestion occurs inside phagolysosome, NOT free in cytosol",
        "groups": [
          [
            "neutrophil",
            "macrophage",
            "not lymphocyte",
            "not cytosol"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "After receptor-triggered actin pseudopods enclose a microbe into a phagosome, the phagosome FUSES WITH A LYSOSOME (forming a phagolysosome) where acid hydrolases and ROS kill and digest the pathogen.",
      "mechanism": "Undigested debris is either exocytosed or presented on MHC Class II molecules to CD4⁺ T cells.",
      "clinical": "Triple-repeated CUHK past-paper [翻炒題] (18-19 Q40, 21-22 Q20, 23-24 Q42)! Exact tested answer: 'Fusion of phagosome with lysosome'."
    }
  },
  {
    "id": "L8_p4_06",
    "topicId": "L8",
    "mode": "drill",
    "bloom": "L2",
    "type": "free_recall",
    "title": "Proinsulin Structural Features (Disulfide Bonds & Chains)",
    "source": "08 Slides (p. 15) · 08 Key Notes (p. 1)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Once the ER signal sequence is cleaved from preproinsulin in the rER lumen, what polypeptide chains and covalent cross-links are present in PROINSULIN?",
    "rubric": [
      {
        "label": "Contains A, B, and C chains (NO ER signal sequence, NO fatty acid tail)",
        "groups": [
          [
            "a",
            "b",
            "c"
          ],
          [
            "no signal",
            "cleaved"
          ]
        ]
      },
      {
        "label": "Contains 3 intramolecular DISULFIDE (S–S) bonds (2 connecting A & B chains, 1 within A chain)",
        "groups": [
          [
            "disulfide",
            "disulphide",
            "s-s"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Proinsulin consists of a single polypeptide containing the B, C, and A chains folded and stabilized by 3 DISULFIDE BONDS (the ER signal sequence has already been cleaved off in the rER).",
      "mechanism": "Disulfide bonds form BEFORE C-peptide excision so that mature insulin's A and B chains stay covalently joined after C-peptide is removed in secretory granules.",
      "clinical": "Repeated CUHK past-paper [翻炒題] (19-20 Q17 & 21-22 Q19)! Exact tested answer: 'It contains disulphide bond'."
    }
  },
  {
    "id": "L8_p4_08",
    "topicId": "L8",
    "mode": "drill",
    "bloom": "L1",
    "type": "free_recall",
    "title": "Cilia & Flagella 9+2 Axoneme Architecture",
    "source": "08 Slides (pp. 53, 58) · 08 Key Notes (p. 3)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Describe the cross-sectional microtubule arrangement of motile cilia/flagella versus their basal body, and name the ATPase motor protein that drives ciliary bending.",
    "rubric": [
      {
        "label": "Motile cilia/flagella axoneme = 9 outer microtubule DOUBLETS + 2 central singlets (9+2); basal body/centriole = 9 TRIPLETS (9+0)",
        "groups": [
          [
            "9+2",
            "doublet"
          ],
          [
            "basal body",
            "9+0",
            "triplet"
          ]
        ]
      },
      {
        "label": "Axonemal DYNEIN arms walk along adjacent doublets (cross-linked by nexin) to produce bending",
        "groups": [
          [
            "dynein",
            "nexin",
            "bend",
            "slide"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Motile cilia and sperm flagella have a 9+2 microtubule axoneme anchored to a 9-triplet basal body. ATP-driven axonemal dynein arms slide adjacent outer doublets against nexin links, generating rhythmic beating.",
      "mechanism": "Non-motile primary cilia (9+0) act as cellular mechano-/chemo-sensors (defective in polycystic kidney disease).",
      "clinical": "Dynein arm mutations cause Kartagener syndrome (primary ciliary dyskinesia)."
    }
  },
  {
    "id": "L8_p4_09",
    "topicId": "L8",
    "mode": "apply",
    "bloom": "L4",
    "type": "free_recall",
    "title": "SRP-Mediated Co-Translational Translocation into Rough ER",
    "source": "08 Slides (pp. 9, 15) · 08 Key Notes (p. 1)",
    "highYield": true,
    "isSaq": false,
    "prompt": "A mutation deletes the hydrophobic N-terminal ER signal peptide of a secreted hormone. Predict where the mutated hormone will be translated and where it will end up inside the cell.",
    "rubric": [
      {
        "label": "Without ER signal peptide, Signal Recognition Particle (SRP) cannot bind or dock ribosome onto ER translocon (Sec61)",
        "groups": [
          [
            "srp",
            "signal recognition",
            "translocon",
            "sec61",
            "cannot dock"
          ]
        ]
      },
      {
        "label": "Translation finishes on FREE cytosolic ribosomes → mutant hormone remains trapped in the CYTOSOL instead of being secreted",
        "groups": [
          [
            "cytosol",
            "cytoplasm",
            "free ribosome",
            "not secreted",
            "trapped"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Normally, SRP binds the hydrophobic N-terminal ER signal peptide, pauses translation, and docks the ribosome onto the rER SRP-receptor/Sec61 translocon. Deleting the signal peptide leaves translation on free ribosomes, trapping the protein in the cytosol.",
      "mechanism": "Notice the contrast: cytosolic/nuclear proteins naturally lack an ER signal peptide!",
      "clinical": "Reinforces L07/L08 protein sorting logic tested repeatedly on CUHK exams."
    }
  },
  {
    "id": "L8_p4_10",
    "topicId": "L8",
    "mode": "drill",
    "bloom": "L2",
    "type": "free_recall",
    "title": "Constitutive vs. Regulated Exocytosis",
    "source": "08 Slides (p. 28) · 08 Key Notes (p. 1)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Contrast constitutive exocytosis with regulated exocytosis by trigger requirement and give one physiological example of each.",
    "rubric": [
      {
        "label": "Constitutive: continuous, unregulated vesicle fusion (no external trigger) — replenishes plasma membrane lipids/proteins & secretes ECM/albumin/Ig",
        "groups": [
          [
            "constitutive",
            "continuous",
            "no trigger",
            "membrane",
            "albumin",
            "collagen"
          ]
        ]
      },
      {
        "label": "Regulated: secretory granules wait until an external signal triggers Ca²⁺ influx — e.g., insulin from β-cells, neurotransmitters, histamine",
        "groups": [
          [
            "regulated",
            "ca2+",
            "calcium",
            "signal",
            "insulin",
            "neurotransmitter"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Constitutive exocytosis runs continuously in all cells (membrane renewal, collagen, plasma cell antibodies). Regulated exocytosis stores concentrated cargo in secretory granules until a stimulus raises cytosolic Ca²⁺ to trigger SNARE-mediated fusion (e.g., insulin, neurotransmitters).",
      "mechanism": "Botulinum and tetanus toxins are zinc proteases that cleave SNARE proteins (synaptobrevin/SNAP-25), blocking regulated neurotransmitter exocytosis.",
      "clinical": "Connects L08 vesicular fusion directly to L10 Ca²⁺ signaling and neuropharmacology."
    }
  },
  {
    "id": "L9_p4_01",
    "topicId": "L9",
    "mode": "drill",
    "bloom": "L1",
    "type": "free_recall",
    "title": "Why DNA Double Helix Places Nitrogenous Bases Inside",
    "source": "09 Slides (p. 4) · 09 Key Notes (p. 1)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Explain how the spatial arrangement of nitrogenous bases versus the sugar-phosphate backbone protects DNA chemical stability inside the cell.",
    "rubric": [
      {
        "label": "Hydrophobic nitrogenous bases are stacked INSIDE the double helix to shield them from chemical attack by NUCLEOPHILES (and water)",
        "groups": [
          [
            "nitrogenous base",
            "inside",
            "nucleophile"
          ]
        ]
      },
      {
        "label": "Negatively charged hydrophilic sugar-phosphate backbone faces OUTSIDE (repelling anionic nucleophiles & interacting with water)",
        "groups": [
          [
            "sugar-phosphate",
            "backbone",
            "outside",
            "negative"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "DNA stability is achieved by positioning the nitrogenous bases INSIDE the helix (protecting genetic information from attack by nucleophiles) while placing the negatively charged sugar-phosphate backbone on the OUTSIDE.",
      "mechanism": "Base-stacking (hydrophobic/van der Waals) interactions contribute even more to double-helix thermal stability than H-bonds between base pairs.",
      "clinical": "Triple-repeated CUHK past-paper [翻炒題] (19-20 Q3, 21-22 Q47, 23-24 Q36)! Exact tested answer: 'Nitrogenous bases located inside to avoid being attacked by nucleophiles'."
    }
  },
  {
    "id": "L9_p4_02",
    "topicId": "L9",
    "mode": "drill",
    "bloom": "L1",
    "type": "fill_blank",
    "title": "Amino Acid Residues Phosphorylated by CDKs",
    "source": "09 Slides (p. 36) · 09 Key Notes (p. 3)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Cyclin-dependent kinases (CDKs) are serine/threonine kinases that drive cell-cycle transitions by transferring a phosphate from ATP primarily onto hydroxyl-containing ___ or ___ residues of target proteins (like Rb and nuclear lamins).",
    "blanks": [
      {
        "label": "First CDK target AA",
        "answers": [
          "serine",
          "ser",
          "threonine",
          "thr"
        ]
      },
      {
        "label": "Second CDK target AA",
        "answers": [
          "threonine",
          "thr",
          "serine",
          "ser"
        ]
      }
    ],
    "model": {
      "core": "CDKs are Serine/Threonine protein kinases—phosphorylating Ser and Thr residues (specifically tested as 'Threonine' in CUHK past papers!) to trigger S-phase and M-phase entry.",
      "mechanism": "By contrast, Receptor Tyrosine Kinases (RTKs, L10) phosphorylate Tyrosine residues.",
      "clinical": "Trap: Do NOT confuse CDKs (Ser/Thr kinases) with Receptor Tyrosine Kinases (RTKs, which phosphorylate Tyr residues)."
    }
  },
  {
    "id": "L9_p4_03",
    "topicId": "L9",
    "mode": "apply",
    "bloom": "L3",
    "type": "free_recall",
    "title": "Bacterial Topoisomerase Inhibitors (Fluoroquinolones) & UTI",
    "source": "09 Slides (p. 22) · 09 Key Notes (p. 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Name a classic clinical infection treated with bacterial topoisomerase II (DNA gyrase) inhibitors such as ciprofloxacin, and explain why these drugs selectively kill bacteria without harming human DNA replication.",
    "rubric": [
      {
        "label": "Classic indication tested: Urinary Tract Infection (UTI) (caused by Gram-negative E. coli)",
        "groups": [
          [
            "uti",
            "urinary tract"
          ]
        ]
      },
      {
        "label": "Selectively inhibit prokaryotic DNA gyrase (topoisomerase II) / topoisomerase IV, which differ structurally from human nuclear topoisomerases",
        "groups": [
          [
            "gyrase",
            "prokaryot",
            "bacteria",
            "selective",
            "differ"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Bacterial topoisomerase inhibitors (fluoroquinolones like ciprofloxacin) selectively target bacterial DNA gyrase/topoisomerase IV, halting bacterial replication; they are a classic treatment for Urinary Tract Infections (UTIs).",
      "mechanism": "Blocking topoisomerase traps double-strand DNA breaks and supercoiling ahead of the bacterial replication fork.",
      "clinical": "Repeated CUHK past-paper [翻炒題] (19-20 Q24 & 20-21 Q11)! Exact tested answer: 'Urinary tract infection'."
    }
  },
  {
    "id": "L9_p4_04",
    "topicId": "L9",
    "mode": "drill",
    "bloom": "L1",
    "type": "compare",
    "title": "Apoptosis vs. Necrosis Morphological Hallmarks",
    "source": "09 Slides (p. 41) · 09 Key Notes (p. 3)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Contrast apoptosis with necrosis across cell volume, plasma membrane integrity, DNA fragmentation pattern, and inflammatory response.",
    "rows": [
      {
        "feature": "Cell volume & plasma membrane integrity",
        "expected": [
          "shrink",
          "condense",
          "intact",
          "bleb",
          "swell",
          "burst",
          "rupture",
          "lysis"
        ]
      },
      {
        "feature": "Nuclear & DNA fragmentation",
        "expected": [
          "ordered",
          "ladder",
          "180",
          "caspase",
          "random",
          "smear"
        ]
      },
      {
        "feature": "Tissue inflammation",
        "expected": [
          "no inflammation",
          "none",
          "inflammation",
          "leak"
        ]
      }
    ],
    "model": {
      "core": "Apoptotic cells SHRINK and condense, collapse their cytoskeleton, disassemble the nuclear envelope, cleave DNA into ordered fragments, and bud into intact apoptotic bodies with NO inflammation. Cell BURSTING and releasing intracellular contents is NECROSIS—NOT apoptosis!",
      "mechanism": "Macrophages silently phagocytose apoptotic bodies recognizing externalized phosphatidylserine (L07).",
      "clinical": "Triple-repeated CUHK past-paper [翻炒題]! Exact tested NON-apoptotic feature: 'The cell bursts and releases cell content'."
    }
  },
  {
    "id": "L9_p4_05",
    "topicId": "L9",
    "mode": "drill",
    "bloom": "L1",
    "type": "fill_blank",
    "title": "Cell Cycle Phases (G2) & Mitotic Nuclear Envelope Reformation (Telophase)",
    "source": "09 Slides (pp. 28, 30) · 09 Key Notes (pp. 2, 3)",
    "highYield": true,
    "isSaq": false,
    "prompt": "In the eukaryotic cell cycle, the gap phase immediately AFTER DNA replication (S phase) and BEFORE mitosis (M phase) is ___ phase. During mitosis, separated sister chromatids are enclosed by a newly reformed nuclear envelope during ___.",
    "blanks": [
      {
        "label": "Phase between S and M",
        "answers": [
          "g2",
          "g2 phase"
        ]
      },
      {
        "label": "Mitotic stage reforming nuclear envelope",
        "answers": [
          "telophase"
        ]
      }
    ],
    "model": {
      "core": "G2 phase follows S phase (checking DNA replication fidelity before M phase). During Telophase, dephosphorylation of nuclear lamins allows the nuclear envelope to reassemble around the two daughter sets of decondensing chromosomes.",
      "mechanism": "Mitosis sequence: Prophase (condense, spindle forms) → Metaphase (align at equator) → Anaphase (sister chromatids separate) → Telophase (nuclear envelopes reform) → Cytokinesis (actin-myosin contractile ring).",
      "clinical": "Tested across 4 past papers (18-19 Q47, 22-23 Mock Q11, 22-23 Q20, 24-25 Q33)!"
    }
  },
  {
    "id": "L9_p4_06",
    "topicId": "L9",
    "mode": "drill",
    "bloom": "L1",
    "type": "free_recall",
    "title": "Stop Codon Recognition (UAA, UAG, UGA) & Release Factors",
    "source": "09 Slides (pp. 10, 38) · 09 Key Notes (p. 1)",
    "highYield": true,
    "isSaq": false,
    "prompt": "List all three universal RNA stop codons, and explain what molecule enters the ribosomal A-site to terminate translation (instead of a tRNA).",
    "rubric": [
      {
        "label": "Three stop codons: UAA, UAG, UGA",
        "groups": [
          [
            "uaa"
          ],
          [
            "uag"
          ],
          [
            "uga"
          ]
        ]
      },
      {
        "label": "Protein RELEASE FACTORS (NOT tRNAs) recognize stop codons and trigger hydrolysis of the completed polypeptide",
        "groups": [
          [
            "release factor",
            "protein",
            "not trna",
            "hydroly"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "The three stop codons are UAA, UAG, and UGA (mnemonic: 'U Are Annoying, U Are Gone, U Go Away'). No tRNA matches stop codons—instead, protein release factors bind the A-site to cleave the nascent polypeptide from the P-site tRNA.",
      "mechanism": "A point mutation converting a sense codon into UAA/UAG/UGA is a NONSENSE mutation (premature protein truncation).",
      "clinical": "Nonsense mutations introduce a premature stop codon (UAA/UAG/UGA), causing release-factor termination and truncated proteins (e.g. beta-thalassemia, Duchenne muscular dystrophy)."
    }
  },
  {
    "id": "L9_p4_07",
    "topicId": "L9",
    "mode": "drill",
    "bloom": "L2",
    "type": "free_recall",
    "title": "Leading vs. Lagging Strand DNA Synthesis & Proofreading",
    "source": "09 Slides (pp. 20, 21) · 09 Key Notes (p. 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Why must the lagging strand be synthesized discontinuously as Okazaki fragments, and what enzymatic activity allows DNA polymerase to achieve an error rate of ~1 in 10⁹ bases?",
    "rubric": [
      {
        "label": "Antiparallel DNA strands + DNA polymerase can ONLY synthesize 5' → 3' (adding to free 3'-OH)",
        "groups": [
          [
            "antiparallel",
            "5' to 3'",
            "5'->3'",
            "5 to 3",
            "3'-oh"
          ]
        ]
      },
      {
        "label": "3' → 5' EXONUCLEASE proofreading activity removes mismatched nucleotides immediately",
        "groups": [
          [
            "3' to 5'",
            "3'->5'",
            "3 to 5",
            "exonuclease",
            "proofread"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Because DNA strands are antiparallel and DNA polymerases strictly extend 5' → 3', the lagging strand must be copied backwards in short Okazaki fragments (later sealed by DNA ligase). Built-in 3' → 5' exonuclease proofreading corrects mismatched bases on the fly.",
      "mechanism": "Post-replicative mismatch repair (MSH2/MLH1) fixes remaining errors; defects cause Lynch syndrome (hereditary nonpolyposis colorectal cancer).",
      "clinical": "Explains both semiconservative replication fidelity and hereditary cancer genetics."
    }
  },
  {
    "id": "L9_p4_08",
    "topicId": "L9",
    "mode": "drill",
    "bloom": "L2",
    "type": "free_recall",
    "title": "tRNA Structure, Wobble Pairing & Aminoacyl-tRNA Synthetase",
    "source": "09 Slides (pp. 10, 11) · 09 Key Notes (p. 1)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Explain how tRNA acts as the 'adaptor' between mRNA codons and amino acids, why fewer than 61 distinct tRNAs can read all 61 sense codons, and which enzyme ensures amino acid charging fidelity.",
    "rubric": [
      {
        "label": "tRNA carries a 3'-CCA amino acid attachment site and an anticodon loop complementary to mRNA codon",
        "groups": [
          [
            "anticodon",
            "3'",
            "cca",
            "adaptor",
            "codon"
          ]
        ]
      },
      {
        "label": "Wobble base pairing at the 3rd codon position (5' anticodon) allows one tRNA to read multiple synonymous codons",
        "groups": [
          [
            "wobble",
            "3rd",
            "third",
            "multiple"
          ]
        ]
      },
      {
        "label": "Aminoacyl-tRNA synthetase (using ATP) charges each tRNA with its exact cognate amino acid",
        "groups": [
          [
            "aminoacyl-trna synthetase",
            "synthetase",
            "atp",
            "charg"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "tRNA bridges the genetic code via its anticodon loop and 3'-CCA amino-acid acceptor stem. Wobble pairing at the 3rd codon position lets ~31–45 tRNAs decode all 61 sense codons. Aminoacyl-tRNA synthetases accurately charge each tRNA (using ATP).",
      "mechanism": "Notice the ribosome does NOT check whether the right amino acid is attached to the tRNA—charging fidelity rests entirely on aminoacyl-tRNA synthetase.",
      "clinical": "Direct Past Paper 23-24 Q26 context!"
    }
  },
  {
    "id": "L10_p4_01",
    "topicId": "L10",
    "mode": "drill",
    "bloom": "L1",
    "type": "free_recall",
    "title": "Biochemical Nature of Estrogen-Responsive Element (ERE)",
    "source": "11 Slides (Cell V) (pp. 6, 34) · 11 Key Notes (Cell V) (p. 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "What is the exact biochemical nature of an Estrogen-Responsive Element (ERE), where is it located, and what molecule binds to it?",
    "rubric": [
      {
        "label": "Biochemical nature: NUCLEIC ACID (a specific short palindromic DNA sequence in the promoter/enhancer of target genes)",
        "groups": [
          [
            "nucleic acid",
            "dna"
          ]
        ]
      },
      {
        "label": "Bound by the ligand-activated Estrogen Receptor dimer (a transcription factor) to regulate gene transcription",
        "groups": [
          [
            "estrogen receptor",
            "dimer",
            "transcription"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "An Estrogen-Responsive Element (ERE) is a NUCLEIC ACID (specific DNA sequence) in target-gene regulatory regions—NOT a protein, lipid, or hormone. The estrogen-bound nuclear receptor dimer binds the ERE to modulate transcription.",
      "mechanism": "Distinguish carefully: Estrogen = steroid lipid; Estrogen Receptor = polypeptide transcription factor; Estrogen-Responsive Element (ERE) = DNA (nucleic acid)!",
      "clinical": "Quadruple-repeated CUHK past-paper [翻炒題] (17-18 Q38, 18-19 Q55, 20-21 Q60, 22-23 Q29)! Exact tested answer: 'Nucleic acid'."
    }
  },
  {
    "id": "L10_p4_02",
    "topicId": "L10",
    "mode": "drill",
    "bloom": "L1",
    "type": "free_recall",
    "title": "Metabotropic vs. Ionotropic Receptors & Anion Hyperpolarization",
    "source": "11 Slides (Cell V) (p. 20) · 11 Key Notes (Cell V) (p. 1)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Identify which receptor superfamily is classified as (1) a METABOTROPIC receptor versus (2) an IONOTROPIC receptor, and predict the membrane-potential change caused by ANION (Cl⁻) influx through an ionotropic receptor (like GABA-A).",
    "rubric": [
      {
        "label": "Metabotropic receptor = GPCR (acts indirectly via G-proteins & second messengers); Ionotropic = ligand-gated ion channel",
        "groups": [
          [
            "gpcr",
            "metabotropic"
          ],
          [
            "ion channel",
            "ionotropic"
          ]
        ]
      },
      {
        "label": "Anion (Cl⁻) influx makes the inside MORE negative → membrane HYPERPOLARIZATION (inhibitory, IPSP)",
        "groups": [
          [
            "hyperpolariz",
            "hyperpolaris",
            "more negative",
            "inhibitory"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "GPCRs are metabotropic receptors (indirect metabolic/second-messenger signaling), whereas ligand-gated ion channels are ionotropic receptors. Anion (Cl⁻) influx via an ionotropic channel (e.g., GABA-A) causes membrane HYPERPOLARIZATION (inhibiting action potentials).",
      "mechanism": "By contrast, Na⁺ or Ca²⁺ cation influx causes membrane DEPOLARIZATION (excitatory, EPSP).",
      "clinical": "Repeated CUHK past-paper [翻炒題] (14-15 Q39, 17-18 Q35, 18-19 Q51, 21-22 Q1)! Benzodiazepines enhance Cl⁻ influx through GABA-A channels."
    }
  },
  {
    "id": "L10_p4_03",
    "topicId": "L10",
    "mode": "drill",
    "bloom": "L1",
    "type": "free_recall",
    "title": "Signal Crosstalk Between GPCR and RTK Pathways",
    "source": "11 Slides (Cell V) (pp. 30, 39) · 11 Key Notes (Cell V) (p. 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Inside a cell, ligand activation of a GPCR suppresses the downstream signaling of a separately activated Receptor Tyrosine Kinase (RTK). Name this signaling phenomenon and distinguish it from signal amplification.",
    "rubric": [
      {
        "label": "Signal CROSSTALK (one signaling pathway modulates/enhances or inhibits a different signaling pathway)",
        "groups": [
          [
            "crosstalk",
            "cross-talk",
            "cross talk"
          ]
        ]
      },
      {
        "label": "Signal amplification = multiplying signal strength within ONE cascade via catalytic steps",
        "groups": [
          [
            "amplif",
            "multiply",
            "cascade"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "When one receptor pathway (e.g., GPCR/cAMP/PKA) modulates or suppresses a distinct pathway (e.g., RTK/Raf/MAPK), this is called SIGNAL CROSSTALK.",
      "mechanism": "Crosstalk allows cells to integrate competing hormonal and growth-factor cues before committing to proliferation, metabolism, or apoptosis.",
      "clinical": "Repeated CUHK past-paper [翻炒題] (19-20 Q1 & 20-21 Q59)! Exact tested answer: 'Signal crosstalk'."
    }
  },
  {
    "id": "L10_p4_04",
    "topicId": "L10",
    "mode": "drill",
    "bloom": "L1",
    "type": "free_recall",
    "title": "Catalytic Domain Location of Kinase-Linked Receptors & Gs Turn-Off",
    "source": "11 Slides (Cell V) (pp. 28, 29) · 11 Key Notes (Cell V) (pp. 1, 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Answer two classic past-paper precision checks: (1) Where is the catalytic kinase domain located on a kinase-linked receptor (RTK)? (2) How does an activated Gs α-subunit return to its inactive resting state?",
    "rubric": [
      {
        "label": "Catalytic domain of an RTK is in the INTRACELLULAR (cytosolic) domain (extracellular domain binds ligand)",
        "groups": [
          [
            "intracellular",
            "cytosolic"
          ]
        ]
      },
      {
        "label": "Gsα returns to resting state by its OWN intrinsic GTPase activity hydrolyzing bound GTP → GDP (NOT exchanging GTP for GDP!)",
        "groups": [
          [
            "hydroly",
            "gtpase",
            "gtp to gdp",
            "itself"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "In kinase-linked receptors (RTKs), the catalytic kinase domain resides in the INTRACELLULAR domain. An activated Gsα subunit turns itself off by intrinsic GTPase HYDROLYSIS of bound GTP → GDP (then re-associates with βγ).",
      "mechanism": "Watch the exact trap in 18-19 Q52: activation is an EXCHANGE (GDP → GTP), whereas inactivation is HYDROLYSIS (GTP → GDP + Pi) by the α-subunit itself!",
      "clinical": "Direct Past Paper 18-19 Q52 & Q53!"
    }
  },
  {
    "id": "L10_p4_05",
    "topicId": "L10",
    "mode": "apply",
    "bloom": "L3",
    "type": "free_recall",
    "title": "Insulin RTK → PI3K–Akt Pathway & GLUT4 Translocation",
    "source": "11 Slides (Cell V) (p. 33) · 11 Key Notes (Cell V) (p. 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Trace how insulin binding to its pre-dimerized RTK stimulates skeletal muscle GLUT4 translocation and glycogen synthesis via IRS-1, PI3K, and Akt (PKB).",
    "rubric": [
      {
        "label": "Insulin binds α-subunits → β-subunit tyrosine autophosphorylation → phosphorylates IRS-1",
        "groups": [
          [
            "irs",
            "tyrosine",
            "autophosphorylat"
          ]
        ]
      },
      {
        "label": "IRS-1 recruits PI3K → converts PIP₂ to PIP₃ → activates PDK1 & Akt (PKB)",
        "groups": [
          [
            "pi3k",
            "pip3",
            "akt",
            "pkb"
          ]
        ]
      },
      {
        "label": "Akt triggers GLUT4 vesicle translocation to plasma membrane & inhibits GSK-3 (activating glycogen synthase)",
        "groups": [
          [
            "glut4",
            "gsk-3",
            "gsk3",
            "glycogen synthase"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Insulin RTK autophosphorylates → recruits IRS-1 → activates PI3K (PIP₂ → PIP₃) → activates Akt (PKB), which drives GLUT4 translocation to the plasma membrane and inhibits GSK-3 to turn on glycogen synthesis.",
      "mechanism": "PTEN is a tumor-suppressor lipid phosphatase that reverses PI3K (PIP₃ → PIP₂), putting a brake on cell survival/growth.",
      "clinical": "Loss of PTEN drives hyperactive Akt survival signaling in prostate, endometrial, and glioblastoma tumors."
    }
  },
  {
    "id": "L10_p4_06",
    "topicId": "L10",
    "mode": "drill",
    "bloom": "L2",
    "type": "free_recall",
    "title": "JAK–STAT Cytokine Receptor Signaling",
    "source": "11 Slides (Cell V) (pp. 30, 34) · 11 Key Notes (Cell V) (p. 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Unlike RTKs (e.g., EGF receptor), cytokine receptors (such as the EPO receptor) lack intrinsic kinase domains. Explain how they signal to the nucleus via JAK and STAT.",
    "rubric": [
      {
        "label": "Ligand dimerizes receptor → activates non-covalently associated cytoplasmic JAK tyrosine kinases",
        "groups": [
          [
            "jak",
            "janus",
            "associated",
            "dimer"
          ]
        ]
      },
      {
        "label": "JAK phosphorylates receptor tails & docked STAT transcription factors → STAT dimerizes & enters nucleus to drive gene expression",
        "groups": [
          [
            "stat",
            "phosphorylat",
            "dimer",
            "nucleus",
            "transcription"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Cytokine receptors (EPO, GH, interferons, interleukins) lack built-in kinase activity; ligand binding activates bound cytoplasmic JAK kinases, which phosphorylate STAT proteins so they dimerize and translocate directly into the nucleus to activate target genes.",
      "mechanism": "This is one of the shortest pathways from plasma membrane directly to nuclear DNA transcription.",
      "clinical": "Constitutively active JAK2 V617F mutation drives Polycythemia Vera (uncontrolled RBC overproduction without high EPO, L12!)."
    }
  },
  {
    "id": "L10_p4_08",
    "topicId": "L10",
    "mode": "drill",
    "bloom": "L2",
    "type": "free_recall",
    "title": "Protein Kinase A (PKA) Activation by cAMP",
    "source": "11 Slides (Cell V) (pp. 28, 39) · 11 Key Notes (Cell V) (pp. 1, 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Describe the tetrameric subunit structure of inactive Protein Kinase A (PKA) and explain how binding of 4 cAMP molecules activates it.",
    "rubric": [
      {
        "label": "Inactive PKA = R₂C₂ tetramer (2 regulatory + 2 catalytic subunits)",
        "groups": [
          [
            "r2c2",
            "regulatory",
            "catalytic",
            "tetramer"
          ]
        ]
      },
      {
        "label": "4 cAMP molecules bind the 2 regulatory subunits → conformational shift releases 2 FREE active catalytic (C) subunits",
        "groups": [
          [
            "4 camp",
            "camp",
            "release",
            "dissociat",
            "catalytic"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Inactive PKA is an R₂C₂ holoenzyme; binding of 4 cAMP molecules to the two regulatory subunits releases the two active catalytic subunits to phosphorylate target enzymes (e.g., phosphorylase kinase, HSL, CREB).",
      "mechanism": "Free C subunits can also enter the nucleus to phosphorylate CREB, turning on cAMP-responsive genes.",
      "clinical": "Connects L02 enzyme regulation, L06 adipocyte HSL lipolysis, and L10 Gs-GPCR signaling."
    }
  },
  {
    "id": "L11_p4_01",
    "topicId": "L11",
    "mode": "drill",
    "bloom": "L1",
    "type": "free_recall",
    "title": "Vitamin B2 (Riboflavin) & B5 (Pantothenic Acid) Cofactors",
    "source": "10 Slides (Minerals & Vitamins) (pp. 4, 24) · 10 Key Notes (Minerals & Vitamins) (p. 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "State the active coenzyme(s) derived from Vitamin B2 (riboflavin) and Vitamin B5 (pantothenic acid), and name one classic clinical sign of B2 deficiency.",
    "rubric": [
      {
        "label": "Vitamin B2 → FAD and FMN (redox electron carriers in ETC, TCA, β-oxidation); deficiency = cheilosis/angular stomatitis, glossitis, corneal vascularization",
        "groups": [
          [
            "fad",
            "fmn"
          ],
          [
            "cheilosis",
            "stomatitis",
            "glossitis",
            "mouth",
            "lip"
          ]
        ]
      },
      {
        "label": "Vitamin B5 → Coenzyme A (CoA) and ACP phosphopantetheine arm (fatty acid & acetyl-CoA metabolism)",
        "groups": [
          [
            "coa",
            "coenzyme a",
            "acp"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Vitamin B2 (riboflavin) forms FAD and FMN (deficiency causes the '2 Cs': Cheilosis and Corneal vascularization + magenta tongue). Vitamin B5 (pantothenic acid) is essential for Coenzyme A (CoA) and fatty acid synthase's ACP arm.",
      "mechanism": "FAD/FMN can accept 1 or 2 electrons, bridging 2-electron donors (NADH/succinate) to 1-electron iron-sulfur clusters in the ETC.",
      "clinical": "Directly links L11 vitamins to L05 TCA/ETC and L06 β-oxidation/FAS."
    }
  },
  {
    "id": "L11_p4_03",
    "topicId": "L11",
    "mode": "apply",
    "bloom": "L3",
    "type": "free_recall",
    "title": "Vitamin K Deficiency in Newborns (Hemorrhagic Disease)",
    "source": "10 Slides (Minerals & Vitamins) (p. 20) · 10 Key Notes (Minerals & Vitamins) (p. 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Why are all newborn infants routinely given an intramuscular injection of Vitamin K at birth?",
    "rubric": [
      {
        "label": "Newborns have sterile intestines (no gut flora producing Vitamin K₂), poor placental Vitamin K transfer, and low Vitamin K in breast milk",
        "groups": [
          [
            "sterile",
            "gut flora",
            "bacteria",
            "placenta",
            "breast milk"
          ]
        ]
      },
      {
        "label": "Prevents deficiency of γ-carboxylated Factors II, VII, IX, X → prevents life-threatening neonatal intracranial/GI hemorrhage",
        "groups": [
          [
            "ii",
            "vii",
            "ix",
            "x",
            "bleed",
            "hemorrhage",
            "clot"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Newborns lack Vitamin K-synthesizing colonic bacteria, receive minimal Vitamin K across the placenta, and get little from breast milk. Prophylactic IM Vitamin K ensures γ-carboxylation of Factors II, VII, IX, and X, preventing hemorrhagic disease of the newborn.",
      "mechanism": "Broad-spectrum antibiotics in adults can similarly wipe out gut flora and prolong PT/INR.",
      "clinical": "High-yield clinical correlate to L11 Warfarin/VKOR biochemistry."
    }
  },
  {
    "id": "L11_p4_04",
    "topicId": "L11",
    "mode": "apply",
    "bloom": "L3",
    "type": "free_recall",
    "title": "Vitamin D Deficiency: Rickets (Children) vs. Osteomalacia (Adults)",
    "source": "10 Slides (Minerals & Vitamins) (p. 15) · 10 Key Notes (Minerals & Vitamins) (p. 1)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Explain the biochemical difference in clinical presentation between Vitamin D deficiency in growing children (rickets) versus adults (osteomalacia), and predict serum Ca²⁺, PO₄³⁻, and PTH levels.",
    "rubric": [
      {
        "label": "Children: defective mineralization of OPEN epiphyseal growth plates → bowed legs, rachitic rosary, craniotabes (Rickets)",
        "groups": [
          [
            "rickets",
            "growth plate",
            "epiphyseal",
            "bowed"
          ]
        ]
      },
      {
        "label": "Adults: defective mineralization of osteoid in mature bone → bone pain & pseudofractures (Osteomalacia)",
        "groups": [
          [
            "osteomalacia",
            "osteoid",
            "adult",
            "soft"
          ]
        ]
      },
      {
        "label": "Labs: ↓ Ca²⁺, ↓ PO₄³⁻, ↑↑ PTH (secondary hyperparathyroidism), ↑ alkaline phosphatase",
        "groups": [
          [
            "low ca",
            "low po4",
            "phosphate",
            "high pth",
            "secondary"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Vitamin D deficiency impairs intestinal Ca²⁺ and PO₄³⁻ absorption → hypocalcemia, hypophosphatemia, and secondary hyperparathyroidism (↑ PTH). In children with open growth plates this causes Rickets; in adults it causes soft, undermineralized bone (Osteomalacia).",
      "mechanism": "PTH raises serum Ca²⁺ via bone resorption and renal reabsorption, but WASTES phosphate in urine—worsening hypophosphatemia.",
      "clinical": "Distinguish from Osteoporosis, where bone mineralization ratio is normal (normal Ca²⁺/PO₄³⁻/PTH) but total bone mass is reduced."
    }
  },
  {
    "id": "L11_p4_05",
    "topicId": "L11",
    "mode": "apply",
    "bloom": "L3",
    "type": "free_recall",
    "title": "Iron Absorption, Transferrin, Ferritin & Iron-Deficiency Anemia Labs",
    "source": "10 Slides (Minerals & Vitamins) (pp. 34, 35) · 10 Key Notes (Minerals & Vitamins) (p. 3)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Trace how dietary non-heme Fe³⁺ is reduced and absorbed across duodenal enterocytes (DMT1 → ferroportin), stored (ferritin), and transported in plasma (transferrin). Predict serum ferritin, serum iron, and TIBC in iron-deficiency anemia.",
    "rubric": [
      {
        "label": "Duodenal brush-border Fe³⁺ reduced to Fe²⁺ (aided by Vitamin C & gastric acid) → enters via DMT1 → exported to plasma via ferroportin → bound to Transferrin",
        "groups": [
          [
            "fe2+",
            "dmt1",
            "vitamin c",
            "ferroportin",
            "transferrin"
          ]
        ]
      },
      {
        "label": "Iron-deficiency anemia: ↓ serum ferritin (low stores), ↓ serum iron, ↑ TIBC (liver makes more transferrin), microcytic hypochromic RBCs",
        "groups": [
          [
            "low ferritin",
            "high tibc",
            "microcytic",
            "hypochromic"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Gastric acid and Vitamin C reduce dietary Fe³⁺ → Fe²⁺ for duodenal DMT1 uptake; ferroportin exports Fe²⁺ to plasma transferrin, while excess is stored intracellularly in ferritin. Iron-deficiency anemia shows ↓ ferritin, ↓ serum iron, ↑ TIBC, and microcytic hypochromic RBCs.",
      "mechanism": "Contrast with Anemia of Chronic Disease (high hepcidin traps iron in macrophages): ↑ ferritin, ↓ serum iron, ↓ TIBC.",
      "clinical": "Directly pairs with L11 Past Paper 24-25 Q46 (hepcidin mutation → iron overload)."
    }
  },
  {
    "id": "L11_p4_07",
    "topicId": "L11",
    "mode": "drill",
    "bloom": "L1",
    "type": "free_recall",
    "title": "Folate (B9) & Neural Tube Defect Prevention in Early Pregnancy",
    "source": "10 Slides (Minerals & Vitamins) (pp. 26, 28) · 10 Key Notes (Minerals & Vitamins) (p. 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Explain the biochemical role of tetrahydrofolate (THF) in DNA synthesis, and why women of childbearing age should supplement folate BEFORE conception (first 4 weeks).",
    "rubric": [
      {
        "label": "THF transfers one-carbon units essential for purine and dTMP (thymidylate) DNA nucleotide synthesis",
        "groups": [
          [
            "one-carbon",
            "1-carbon",
            "purine",
            "thymidylate",
            "dtmp",
            "dna"
          ]
        ]
      },
      {
        "label": "Neural tube closes by embryonic day 28 (week 4)—often before pregnancy is recognized—so pre-conception folate prevents spina bifida / anencephaly",
        "groups": [
          [
            "neural tube",
            "spina bifida",
            "anencephaly",
            "4 week",
            "28",
            "early"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Tetrahydrofolate (THF) donates 1-carbon groups for de novo purine and dTMP synthesis. Because the embryonic neural tube closes by day 28, periconceptional folate supplementation is essential to prevent neural tube defects (spina bifida, anencephaly).",
      "mechanism": "Methotrexate inhibits dihydrofolate reductase (DHFR), blocking THF regeneration to halt rapidly dividing cancer or autoimmune cells.",
      "clinical": "Directly explains why Neural Tube Defect was a classic distractor on Past Paper 24-25 Q43 (Vitamin B1 = Beriberi; Folate = NTD)!"
    }
  },
  {
    "id": "L11_p4_09",
    "topicId": "L11",
    "mode": "drill",
    "bloom": "L1",
    "type": "free_recall",
    "title": "Fat-Soluble (A, D, E, K) vs. Water-Soluble (B, C) Toxicity & Storage",
    "source": "10 Slides (Minerals & Vitamins) (pp. 10, 11) · 10 Key Notes (Minerals & Vitamins) (p. 1)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Why are fat-soluble vitamins (A, D, E, K) far more prone to clinical hypervitaminosis/toxicity than water-soluble vitamins (B-complex, C), and what GI condition causes simultaneous ADEK deficiency?",
    "rubric": [
      {
        "label": "Fat-soluble vitamins accumulate in liver and adipose tissue (not excreted in urine) → higher toxicity risk (especially A & D)",
        "groups": [
          [
            "store",
            "liver",
            "adipose",
            "accumulat",
            "not excret",
            "toxicity"
          ]
        ]
      },
      {
        "label": "Water-soluble vitamins (except B12 stored in liver for years) are rapidly excreted in urine → lower toxicity, faster deficiency",
        "groups": [
          [
            "urine",
            "water-soluble",
            "b12",
            "excret"
          ]
        ]
      },
      {
        "label": "Fat malabsorption (pancreatic insufficiency, cystic fibrosis, celiac, cholestasis) impairs micelle uptake → ADEK deficiency",
        "groups": [
          [
            "malabsorption",
            "micelle",
            "bile",
            "cystic fibrosis",
            "steatorrhea"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Fat-soluble vitamins (A, D, E, K) require bile micelles for absorption and accumulate in liver/fat, making hypervitaminosis A/D dangerous. Water-soluble vitamins (except hepatic B12 stores) wash out in urine, requiring frequent intake.",
      "mechanism": "Excess Vitamin D causes hypercalcemia, nephrocalcinosis, and soft-tissue calcification.",
      "clinical": "Always check ADEK status in patients with chronic cholestasis or cystic fibrosis."
    }
  },
  {
    "id": "L12_p4_01",
    "topicId": "L12",
    "mode": "drill",
    "bloom": "L1",
    "type": "free_recall",
    "title": "Natural Killer (NK) Cells & Missing-Self (MHC Class I) Detection",
    "source": "12 Slides (Hematology & Immunology) (pp. 38, 40) · 12 Key Notes (p. 4)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Which surface molecule do healthy nucleated cells display to inhibit Natural Killer (NK) cell attack, and how do NK cells kill virus-infected or tumor cells that downregulate this molecule?",
    "rubric": [
      {
        "label": "NK cells destroy target cells that LACK or downregulate MHC Class I ('missing-self' recognition)",
        "groups": [
          [
            "mhc i",
            "mhc class i",
            "mhc 1",
            "missing self",
            "missing-self"
          ]
        ]
      },
      {
        "label": "Release PERFORIN (forms membrane pores) and GRANZYMES (enter pores to activate caspases → apoptosis)",
        "groups": [
          [
            "perforin",
            "granzyme",
            "apoptosis",
            "pore"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "NK cells (innate lymphoid cells) continuously inspect nucleated cells for MHC Class I. When viruses or tumors downregulate MHC Class I to evade CD8⁺ cytotoxic T cells, NK cells lose inhibitory signaling and kill the target via perforin and granzymes.",
      "mechanism": "MHC Class I is present on ALL nucleated cells (and platelets, NOT mature RBCs); MHC Class II is restricted to professional APCs (macrophages, dendritic cells, B cells).",
      "clinical": "Triple-repeated CUHK past-paper [翻炒題] (21-22 Q10, 23-24 Q59, 24-25 Q59)! Exact tested answer: 'MHC I'."
    }
  },
  {
    "id": "L12_p4_02",
    "topicId": "L12",
    "mode": "drill",
    "bloom": "L1",
    "type": "free_recall",
    "title": "Memory B Cells & Secondary Immune Response Kinetics",
    "source": "12 Slides (Hematology & Immunology) (p. 38) · 12 Key Notes (p. 5)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Explain why a secondary exposure to the same pathogen produces a much faster, stronger, and higher-affinity antibody response than primary exposure, and contrast two key properties of adaptive vs. innate immunity.",
    "rubric": [
      {
        "label": "Memory B cells rapidly differentiate into plasma cells, accelerating high-affinity IgG antibody production",
        "groups": [
          [
            "memory b",
            "accelerate",
            "plasma cell",
            "igg",
            "faster"
          ]
        ]
      },
      {
        "label": "Adaptive immunity depends on LYMPHOCYTES (B & T cells), is MORE powerful & antigen-specific, and builds memory (innate is faster initially but non-specific with no memory)",
        "groups": [
          [
            "lymphocyte",
            "specific",
            "memory",
            "innate",
            "fast"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "On re-exposure, long-lived Memory B cells rapidly expand into plasma cells secreting massive high-affinity IgG. Adaptive immunity depends on lymphocytes and is slower to start than innate immunity, but far more specific, powerful, and capable of immunological memory.",
      "mechanism": "Primary response peaks in 7–14 days (mostly IgM first); secondary response peaks in 1–3 days (predominantly class-switched IgG).",
      "clinical": "Heavily tested across 20-21 Q28/29, 21-22 Q12, 22-23 Q24, and 24-25 Q60! This is the exact mechanistic basis of vaccination."
    }
  },
  {
    "id": "L12_p4_03",
    "topicId": "L12",
    "mode": "apply",
    "bloom": "L3",
    "type": "free_recall",
    "title": "Fibrinolysis & Clot Limitation",
    "source": "12 Slides (Hematology & Immunology) · Key Notes (p. 3)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Explain how the body dissolves a fibrin clot once vessel repair proceeds (naming the key enzyme) and why intact endothelium prevents unwanted clotting.",
    "rubric": [
      {
        "label": "Plasminogen is converted to active Plasmin, which degrades the insoluble fibrin mesh (fibrinolysis)",
        "groups": [["plasmin", "plasminogen", "fibrinolysis", "fibrin"]]
      },
      {
        "label": "Intact vascular endothelium shields subendothelial collagen from platelets so adhesion does not occur in healthy vessels",
        "groups": [["endothelium", "collagen", "shield", "intact"]]
      }
    ],
    "model": {
      "core": "Once tissue repair begins, plasmin mediates fibrinolysis by breaking down fibrin strands to restore blood flow; intact endothelium covers subendothelial collagen so platelets do not adhere inappropriately.",
      "mechanism": "Balances clot formation at injury sites with clot removal to prevent vessel occlusion."
    }
  },
  {
    "id": "L12_p4_04",
    "topicId": "L12",
    "mode": "apply",
    "bloom": "L3",
    "type": "free_recall",
    "title": "ABO Mismatch Transfusion Mechanism (Type A Recipient Getting Type B Blood)",
    "source": "12 Slides (Hematology & Immunology) (pp. 11, 12) · 12 Key Notes (p. 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "A Blood Type A patient accidentally receives packed RBCs from a Blood Type B donor. Specify (1) whose RBCs are destroyed (donor vs. patient) and (2) which antibodies mediate the destruction.",
    "rubric": [
      {
        "label": "The DONOR'S Type B RBCs are destroyed",
        "groups": [
          [
            "donor",
            "type b"
          ]
        ]
      },
      {
        "label": "Destroyed by the PATIENT'S (recipient's) preexisting plasma anti-B antibodies (IgM → complement intravascular hemolysis)",
        "groups": [
          [
            "patient",
            "recipient",
            "anti-b",
            "igm",
            "complement"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "The DONOR'S Type B RBCs are rapidly agglutinated and lysed by the Type A PATIENT'S preexisting plasma anti-B antibodies.",
      "mechanism": "Always distinguish which side is attacked: packed RBC units have minimal donor plasma, so the recipient's antibodies attacking donor RBC antigens drive acute hemolytic transfusion reactions.",
      "clinical": "Direct Past Paper 21-22 Q11! Exact tested answer: 'The donor blood will be destroyed as the patient blood contains anti-B antibodies'."
    }
  },
  {
    "id": "L12_p4_10",
    "topicId": "L12",
    "mode": "drill",
    "bloom": "L2",
    "type": "free_recall",
    "title": "Fibrinolysis: Tissue Plasminogen Activator (tPA) & D-Dimer",
    "source": "12 Slides (Hematology & Immunology) (pp. 28, 30) · 12 Key Notes (p. 4)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Once a damaged vessel heals, how does the fibrinolytic system dissolve the cross-linked fibrin clot, and what does an elevated serum D-dimer indicate clinically?",
    "rubric": [
      {
        "label": "Endothelial tPA converts inactive Plasminogen → active PLASMIN, which digests cross-linked fibrin mesh",
        "groups": [
          [
            "tpa",
            "plasminogen",
            "plasmin",
            "fibrin"
          ]
        ]
      },
      {
        "label": "D-dimer is a specific degradation product of cross-linked fibrin → elevated in active thrombosis/fibrinolysis (e.g., DVT, pulmonary embolism, DIC)",
        "groups": [
          [
            "d-dimer",
            "cross-linked",
            "dvt",
            "pe",
            "pulmonary embolism",
            "dic",
            "thromb"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Tissue plasminogen activator (tPA) converts plasminogen to active plasmin, cleaving insoluble fibrin into soluble fibrin degradation products (including D-dimer). Elevated D-dimer signals active fibrin clot formation and breakdown (DVT/PE/DIC).",
      "mechanism": "Recombinant tPA (alteplase) is given emergently in acute ischemic stroke (within 4.5 hours) to dissolve obstructing cerebral thrombi.",
      "clinical": "A normal D-dimer in a low-risk patient reliably rules out pulmonary embolism (high negative predictive value)."
    }
  },
  {
    "id": "L3_an_01",
    "topicId": "L2",
    "mode": "apply",
    "bloom": "L4",
    "type": "free_recall",
    "title": "Tutorial 1 Analysis: Sickle Cell CBC Lab Panel & Pathogenesis",
    "source": "02 Slides (p. 35) · 02 Key Notes (pp. 1, 3)",
    "highYield": true,
    "isSaq": false,
    "prompt": "A 30-year-old woman presents with: Hb 8.3 g/dL (ref 12.0–15.5), Hct 24.8% (ref 36–44%), RBC 2.9×10⁶/mm³ (ref 4.0–5.0), WBC 10.7×10³/mm³ (ref 4.0–9.0). Analyze (1) what this lab panel indicates, (2) how the β6 Glu→Val mutation alters HbS structure under low O₂, and (3) why WBC is mildly elevated.",
    "rubric": [
      {
        "label": "Severe anemia (low Hb, Hct, RBC) from chronic hemolytic destruction of fragile sickled RBCs",
        "groups": [
          [
            "anemia",
            "hemoly",
            "low hb",
            "low rbc",
            "destruct"
          ]
        ]
      },
      {
        "label": "Deoxy-HbS exposes hydrophobic Val6 patch → polymerizes into rigid fibers → sickling, vaso-occlusion & shortened RBC lifespan",
        "groups": [
          [
            "val",
            "hydrophobic",
            "polymeriz",
            "deoxy",
            "vaso-occlus",
            "fiber"
          ]
        ]
      },
      {
        "label": "Elevated WBC reflects chronic inflammation / vaso-occlusive stress / functional asplenia",
        "groups": [
          [
            "wbc",
            "inflammation",
            "infection",
            "asplenia",
            "spleen",
            "stress"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Low Hb (8.3), Hct (24.8%), and RBC (2.9M) confirm severe hemolytic anemia. Substituting polar Glu6 with nonpolar Val6 on β-globin creates a sticky hydrophobic patch exposed in deoxy-HbS, driving polymerization into rigid fibers that deform RBCs, occlude microvessels, and cause premature hemolysis.",
      "mechanism": "Mild leukocytosis (WBC 10.7k) arises from chronic endothelial inflammation, bone-marrow stress demargination, and repeated splenic microinfarcts (functional asplenia).",
      "clinical": "Direct from MEDF1010 Tutorial 1 (26-27) Case 1!"
    }
  },
  {
    "id": "L3_an_02",
    "topicId": "L2",
    "mode": "apply",
    "bloom": "L4",
    "type": "free_recall",
    "title": "Tutorial 1 Analysis: Why Neurons Are Uniquely Vulnerable to Prions",
    "source": "02 Slides (p. 38) · 02 Key Notes (p. 3)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Prions (PrPsc) contain zero DNA or RNA, yet cause fatal spongiform encephalopathy (CJD). Analyze (1) how a nucleic-acid-free protein propagates infection, and (2) TWO cellular reasons why NEURONS are far more vulnerable to prion deposits than dividing epithelial cells.",
    "rubric": [
      {
        "label": "Conformational templating: β-sheet-rich PrPsc binds endogenous α-helix-rich PrPc and catalyzes its refolding into protease-resistant PrPsc aggregates",
        "groups": [
          [
            "template",
            "refold",
            "beta-sheet",
            "β-sheet",
            "alpha",
            "prpc",
            "prpsc",
            "protease"
          ]
        ]
      },
      {
        "label": "Neurons express high levels of endogenous PrPc on their cell surfaces (abundant substrate)",
        "groups": [
          [
            "high prpc",
            "express",
            "abundant",
            "substrate"
          ]
        ]
      },
      {
        "label": "Neurons are post-mitotic (non-dividing / terminally differentiated) → cannot dilute toxic insoluble aggregates across daughter cells → vacuolation & neuronal death",
        "groups": [
          [
            "post-mitotic",
            "non-dividing",
            "not divide",
            "cannot divide",
            "dilut",
            "accumulat"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "PrPsc propagates without nucleic acids via conformational templating—converting host α-helical PrPc into insoluble, protease-resistant β-sheet PrPsc fibrils. Neurons are uniquely devastated because they (1) express high surface PrPc and (2) are post-mitotic, non-dividing cells unable to dilute or replace cells overwhelmed by toxic aggregates.",
      "mechanism": "Neuronal loss leaves microscopic vacuoles ('spongiform' holes) accompanied by reactive gliosis.",
      "clinical": "Direct from MEDF1010 Tutorial 1 (26-27) Case 2!"
    }
  },
  {
    "id": "L2_an_01",
    "topicId": "L3",
    "mode": "apply",
    "bloom": "L4",
    "type": "free_recall",
    "title": "Tutorial 2 Analysis: ADH 340 nm Spectrophotometric Assay & Km/Vmax Estimation",
    "source": "03 Slides (pp. 21, 30) · 03 Key Notes (pp. 1, 3)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Alcohol dehydrogenase (ADH) converts Ethanol + NAD⁺ → Acetaldehyde + NADH. Given [Ethanol] = 0.25, 0.50, 1.00, 2.00, 4.00, 8.00 mM yielding velocities 1.40, 2.35, 3.55, 4.77, 5.76, 6.44 mol NADH/min (at saturating 2.5 mM NAD⁺): (1) Why is absorbance measured specifically at 340 nm? (2) Estimate Vmax and Km from the table and explain why NAD⁺ is kept saturating.",
    "rubric": [
      {
        "label": "NADH absorbs strongly at 340 nm whereas NAD⁺ does NOT → ΔA340 directly tracks reaction rate",
        "groups": [
          [
            "340",
            "nadh",
            "absorb",
            "nad+"
          ]
        ]
      },
      {
        "label": "Vmax ≈ 7.2–7.5 mol/min (approaching plateau above 6.44); ½ Vmax ≈ 3.6–3.7 → Km ≈ 1.0–1.1 mM",
        "groups": [
          [
            "7",
            "7.2",
            "7.3",
            "7.4",
            "7.5"
          ],
          [
            "1",
            "1.0",
            "1.1",
            "half"
          ]
        ]
      },
      {
        "label": "Saturating NAD⁺ ensures pseudo-single-substrate kinetics so velocity depends ONLY on [Ethanol]",
        "groups": [
          [
            "saturat",
            "limiting",
            "only ethanol",
            "constant",
            "pseudo"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "NADH (unlike NAD⁺) absorbs UV light at 340 nm, letting rate of A340 increase directly measure ADH velocity. Keeping NAD⁺ saturating ensures ethanol is the sole rate-limiting substrate. From the curve approaching Vmax ≈ 7.3 mol/min (½ Vmax ≈ 3.65), Km ≈ 1.0–1.1 mM (exact Lineweaver-Burk: Vmax ≈ 7.3, Km ≈ 1.05 mM).",
      "mechanism": "Visual inspection always slightly underestimates Vmax because even at [S] = 8×Km, velocity is only 8/9 (~89%) of true Vmax!",
      "clinical": "Direct from MEDF1010 Tutorial 2 (26-27) Part (a)!"
    }
  },
  {
    "id": "L9_an_01",
    "topicId": "L9",
    "mode": "apply",
    "bloom": "L4",
    "type": "free_recall",
    "title": "Tutorial 3 Analysis: Normal vs. Cancer Cell FACS DNA Histogram (Aneuploidy)",
    "source": "09 Slides (p. 34) · 09 Key Notes (p. 3)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Flow cytometry (FACS) with a DNA-binding fluorescent dye compares Normal Cells (Figure 1) against Cancer Cells X (Figure 2). Analyze (1) how DNA content distinguishes G0/G1, S, and G2/M peaks in normal cells, and (2) TWO diagnostic abnormalities revealed by Cancer Cells X on the FACS profile.",
    "rubric": [
      {
        "label": "Normal: sharp 2C (2N) G0/G1 peak, intermediate 2C→4C S-phase plateau, and 4C (4N) G2/M peak (plus <2C sub-G1 = apoptotic fragments)",
        "groups": [
          [
            "2c",
            "2n",
            "g1"
          ],
          [
            "4c",
            "4n",
            "g2"
          ],
          [
            "s phase",
            "intermediate"
          ]
        ]
      },
      {
        "label": "Cancer Cells X show ANEUPLOIDY (abnormal shifted extra peak with >2C / abnormal chromosome/DNA content)",
        "groups": [
          [
            "aneuploid",
            "extra",
            "abnormal dna",
            "shift",
            "chromosom"
          ]
        ]
      },
      {
        "label": "Cancer Cells X show higher S + G2/M fraction (accelerated uncontrolled proliferation / reduced G0 quiescence)",
        "groups": [
          [
            "proliferat",
            "higher s",
            "more s",
            "g2/m",
            "dividing",
            "uncontrolled"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "In normal cells, FACS resolves unreplicated G0/G1 (2C), replicating S (2C→4C), and replicated G2/M (4C) cells. Cancer Cells X display (1) ANEUPLOIDY (abnormal DNA content peaks from chromosomal instability/extra chromosomes) and (2) an expanded proliferating S + G2/M fraction compared with normal cells.",
      "mechanism": "DNA ploidy analysis helps grade breast and other solid tumors; aneuploid tumors generally correlate with genomic instability and worse prognosis.",
      "clinical": "Direct from MEDF1010 Tutorial 3 (26-27) Figures 1–2!"
    }
  },
  {
    "id": "L9_an_02",
    "topicId": "L9",
    "mode": "apply",
    "bloom": "L4",
    "type": "free_recall",
    "title": "Tutorial 3 Analysis: Breast Cancer Cell Cycle Shift After 24h Vincristine",
    "source": "09 Slides (pp. 31, 33) · 09 Key Notes (p. 3)",
    "highYield": true,
    "isSaq": false,
    "prompt": "A 52-year-old woman with breast cancer is treated with vincristine for 24 hours. FACS analysis shows a sharp drop in G0/G1, a massive surge in G2/M, and a rising sub-G1 (<2C) population. Analyze the exact molecular mechanism linking vincristine to BOTH the G2/M pile-up and the sub-G1 peak.",
    "rubric": [
      {
        "label": "Vincristine binds tubulin dimers and prevents microtubule polymerization → destroys mitotic spindle",
        "groups": [
          [
            "tubulin",
            "microtubule",
            "polymeriz",
            "spindle"
          ]
        ]
      },
      {
        "label": "Unattached kinetochores activate the Spindle Assembly Checkpoint (SAC) → arrests cells in M phase (massive G2/M 4C peak)",
        "groups": [
          [
            "g2/m",
            "m phase",
            "mitotic arrest",
            "checkpoint",
            "4c",
            "4n"
          ]
        ]
      },
      {
        "label": "Prolonged mitotic arrest triggers intrinsic APOPTOSIS → caspase DNA fragmentation yields <2C SUB-G1 peak",
        "groups": [
          [
            "sub-g1",
            "sub g1",
            "apoptosis",
            "fragment",
            "<2c"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Vincristine binds α/β-tubulin dimers to block microtubule polymerization, collapsing the mitotic spindle and arresting dividing breast cancer cells at M phase (causing the huge G2/M 4C surge and G0/G1 drop). Prolonged mitotic arrest then activates intrinsic apoptosis, fragmenting DNA into the <2C sub-G1 peak.",
      "mechanism": "Connects L08 microtubule pharmacology directly to L09 cell-cycle checkpoints and apoptosis!",
      "clinical": "Direct from MEDF1010 Tutorial 3 (26-27) Figure 3!"
    }
  },
  {
    "id": "L6_an_01",
    "topicId": "L6",
    "mode": "apply",
    "bloom": "L4",
    "type": "free_recall",
    "title": "Analysis: Why Low-Fat Diet Fails to Reverse Diabetic Ketoacidosis (DKA)",
    "source": "06 Slides (pp. 11, 32) · 06 Key Notes (p. 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "A student argues that putting an untreated Type 1 diabetes patient on a zero-fat diet will cure their ketoacidosis by cutting off fatty acid supply. Dissect the metabolic flaw in this reasoning across adipose tissue, liver mitochondria, and hormones.",
    "rubric": [
      {
        "label": "Ketogenesis in DKA is driven by ENDOGENOUS adipose lipolysis (not dietary fat) due to absent insulin + high glucagon activating HSL",
        "groups": [
          [
            "endogenous",
            "adipose",
            "lipolysis",
            "hsl",
            "no insulin",
            "glucagon"
          ]
        ]
      },
      {
        "label": "Flood of FFAs enters liver mitochondria (low malonyl-CoA → uninhibited CPT-I) → excessive β-oxidation → excess acetyl-CoA shunted to ketones",
        "groups": [
          [
            "cpt",
            "malonyl",
            "beta-oxidation",
            "β-oxidation",
            "acetyl-coa",
            "ketone"
          ]
        ]
      },
      {
        "label": "Only INSULIN administration inhibits HSL, restores malonyl-CoA, and halts ketogenesis",
        "groups": [
          [
            "insulin",
            "halt",
            "stop",
            "inhibit"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Dietary fat restriction cannot stop DKA because the fatty acids fueling hepatic ketogenesis come from uncontrolled ENDOGENOUS adipose lipolysis (absent insulin + high glucagon hyperactivating HSL). Only IV insulin (plus fluids/electrolytes) suppresses HSL and restores malonyl-CoA inhibition of CPT-I.",
      "mechanism": "Simultaneously, OAA is pulled into gluconeogenesis, limiting TCA entry of acetyl-CoA and forcing even more acetyl-CoA into ketogenesis.",
      "clinical": "Directly analyzes the classic distractor on CUHK Past Paper 21-22 Q55 & 24-25 Q17!"
    }
  },
  {
    "id": "L6_an_02",
    "topicId": "L6",
    "mode": "apply",
    "bloom": "L4",
    "type": "free_recall",
    "title": "Analysis: Diagnosing Familial Hypercholesterolemia Subtypes from Cellular Assays",
    "source": "06 Slides (p. 21) · 06 Key Notes (p. 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Fibroblasts from three FH patients are tested with fluorescent LDL: Patient A shows zero LDLR mRNA/protein; Patient B accumulates immature LDLR protein inside the ER with none on the plasma membrane; Patient C shows normal surface LDLR density that binds LDL normally, yet zero LDL enters the cell. Diagnose each patient's FH Class and mechanism.",
    "rubric": [
      {
        "label": "Patient A = Class I (null synthesis defect)",
        "groups": [
          [
            "class i",
            "class 1",
            "a"
          ]
        ]
      },
      {
        "label": "Patient B = Class II (ER-to-Golgi transport/folding defect; cannot embed in plasma membrane)",
        "groups": [
          [
            "class ii",
            "class 2",
            "b",
            "transport",
            "er"
          ]
        ]
      },
      {
        "label": "Patient C = Class IV (internalization defect: mutated cytoplasmic tail fails to bind clathrin adaptor AP2 in coated pits)",
        "groups": [
          [
            "class iv",
            "class 4",
            "c",
            "clathrin",
            "internaliz",
            "adaptor"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Patient A = Class I (no LDLR synthesized); Patient B = Class II (misfolded LDLR trapped in ER, fails to reach membrane); Patient C = Class IV (normal surface binding, but defective cytoplasmic NPXY motif cannot cluster into clathrin-coated pits for endocytosis).",
      "mechanism": "Class III would show normal surface LDLR that FAILS to bind fluorescent LDL.",
      "clinical": "Integrates L06 FH genetics with L08 receptor-mediated endocytosis!"
    }
  },
  {
    "id": "L6_an_03",
    "topicId": "L6",
    "mode": "apply",
    "bloom": "L4",
    "type": "free_recall",
    "title": "Analysis: Statin + High-Carbohydrate Diet Effect on SREBP-2 & Hepatic Lipogenesis",
    "source": "06 Slides (p. 22) · 06 Key Notes (pp. 1, 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Analyze how a patient taking a statin (HMG-CoA reductase inhibitor) lowers plasma LDL cholesterol even though the drug only inhibits INTRACELLULAR cholesterol synthesis in hepatocytes, and predict what happens if they have homozygous Class I FH (zero functional LDLR).",
    "rubric": [
      {
        "label": "Inhibiting HMG-CoA reductase depletes hepatocyte intracellular cholesterol → activates SREBP-2 transcription factor → upregulates hepatic LDL RECEPTORS → clears plasma LDL",
        "groups": [
          [
            "srebp",
            "ldl receptor",
            "upregulat",
            "clear",
            "deplete"
          ]
        ]
      },
      {
        "label": "In homozygous Class I FH (zero functional LDLR genes), statins have minimal LDL-lowering effect because there are NO receptors to upregulate",
        "groups": [
          [
            "homozygous",
            "no receptor",
            "fail",
            "ineffective",
            "minimal"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Statins lower blood LDL indirectly: dropping hepatocyte cholesterol triggers SREBP-2 to upregulate surface LDL receptors, pulling more LDL out of blood. Consequently, homozygous Class I FH patients (no functional LDLR) respond poorly to statins alone and require LDLR-independent therapies (e.g., apheresis or evinacumab).",
      "mechanism": "Heterozygous FH patients retain one normal LDLR allele, so statins + PCSK9 inhibitors effectively upregulate their remaining functional receptors.",
      "clinical": "High-yield pharmacology analysis bridging L02, L06, and L08."
    }
  },
  {
    "id": "L6_an_05",
    "topicId": "L6",
    "mode": "apply",
    "bloom": "L4",
    "type": "free_recall",
    "title": "Analysis: Lipoprotein Electrophoresis & ApoC-II vs. ApoE Deficiency",
    "source": "06 Slides (pp. 11, 20) · 06 Key Notes (pp. 1, 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Patient X has fasting triglycerides of 1,800 mg/dL with creamy chylomicron layer and recurrent acute pancreatitis; adding normal donor plasma restores capillary lipolysis in vitro. Patient Y accumulates IDL and chylomicron remnants (palmar xanthomas). Distinguish the defective apolipoprotein in X vs. Y.",
    "rubric": [
      {
        "label": "Patient X lacks ApoC-II (normally activates capillary LPL); donor plasma supplies ApoC-II, restoring chylomicron TG clearance",
        "groups": [
          [
            "apoc-ii",
            "apoc2",
            "lpl",
            "chylomicron"
          ]
        ]
      },
      {
        "label": "Patient Y has defective ApoE (e.g., ApoE2/E2 in Type III dysbetalipoproteinemia) → liver fails to clear chylomicron & VLDL/IDL remnants",
        "groups": [
          [
            "apoe",
            "remnant",
            "idl",
            "liver"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Patient X has ApoC-II deficiency (LPL is intact but unactivated, which is why normal donor plasma carrying ApoC-II rescues lipolysis). Patient Y has defective ApoE (impairing hepatic remnant receptor uptake of chylomicron remnants and IDL).",
      "mechanism": "Note that if Patient X had LPL enzyme deficiency instead of ApoC-II deficiency, donor plasma would NOT rescue lipolysis.",
      "clinical": "Tests true mechanistic discrimination across lipoprotein clearance."
    }
  },
  {
    "id": "L10_an_01",
    "topicId": "L10",
    "mode": "apply",
    "bloom": "L4",
    "type": "free_recall",
    "title": "Analysis: Constitutively Active Gsα vs. PDE Inhibitor vs. β-Blocker",
    "source": "11 Slides (Cell V) (pp. 17, 28) · 11 Key Notes (Cell V) (pp. 1, 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "A pituitary adenoma carries a Gsα point mutation that abolishes its intrinsic GTPase activity (gnas mutation). Predict whether a β-adrenergic receptor ANTAGONIST (blocker) will reduce its high intracellular cAMP, and contrast with adding a PDE activator.",
    "rubric": [
      {
        "label": "Receptor antagonist FAILS to reduce cAMP because mutant Gsα is locked in GTP-bound active state DOWNSTREAM of the receptor (ligand-independent)",
        "groups": [
          [
            "fail",
            "no effect",
            "downstream",
            "ligand-independent",
            "gtp",
            "locked"
          ]
        ]
      },
      {
        "label": "PDE activator (or adenylyl cyclase inhibitor) WOULD reduce cAMP because it acts downstream of Gsα to hydrolyze cAMP → 5'-AMP",
        "groups": [
          [
            "pde",
            "phosphodiesterase",
            "downstream",
            "hydroly",
            "reduce",
            "lower"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "A receptor blocker cannot turn off a GTPase-deficient Gsα mutant because signaling is constitutively active DOWNSTREAM of the GPCR. Only an intervention downstream of Gsα (inhibiting adenylyl cyclase or accelerating PDE hydrolysis of cAMP) can lower cAMP.",
      "mechanism": "Exact same pathway-logic applies to KRAS mutations in colorectal cancer: anti-EGFR antibodies (cetuximab) fail if downstream KRAS is already locked ON!",
      "clinical": "Core Bloom's L4 epistasis reasoning tested in both L10 and clinical oncology."
    }
  },
  {
    "id": "L10_an_02",
    "topicId": "L10",
    "mode": "apply",
    "bloom": "L4",
    "type": "free_recall",
    "title": "Analysis: Designing a Kinase-Dead Dominant-Negative RTK Mutant",
    "source": "11 Slides (Cell V) (pp. 29, 30) · 11 Key Notes (Cell V) (p. 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "A cell expresses BOTH normal wild-type EGF receptors and an excess of mutant EGF receptors that bind EGF and dimerize normally, but have a catalytically dead intracellular tyrosine kinase domain. Predict what happens to EGF signaling and explain why.",
    "rubric": [
      {
        "label": "EGF signaling is STRONGLY INHIBITED (dominant-negative effect)",
        "groups": [
          [
            "inhibit",
            "block",
            "dominant-negative",
            "dominant negative",
            "drop",
            "abolish"
          ]
        ]
      },
      {
        "label": "Wild-type RTK dimerizes with kinase-dead mutant → prevents reciprocal TRANS-autophosphorylation of both partners → blocks Grb2/Sos/Ras recruitment",
        "groups": [
          [
            "dimer",
            "trans-autophosphorylat",
            "autophosphorylat",
            "cross",
            "grb2",
            "ras"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Excess kinase-dead RTKs exert a DOMINANT-NEGATIVE effect: they sequester wild-type receptors into non-productive heterodimers that cannot perform reciprocal trans-autophosphorylation, shutting down Grb2/Sos/Ras-MAPK signaling.",
      "mechanism": "Remember Past Paper 18-19 Q53: the catalytic kinase domain resides in the INTRACELLULAR tail of RTKs.",
      "clinical": "Explains why heterozygous missense RTK mutations can produce severe loss-of-function phenotypes."
    }
  },
  {
    "id": "L10_an_04",
    "topicId": "L10",
    "mode": "apply",
    "bloom": "L4",
    "type": "free_recall",
    "title": "Analysis: Distinguishing Gq/IP3-Ca²⁺ vs. Gs/cAMP Using Perturbation Drugs",
    "source": "11 Slides (Cell V) (p. 25) · 11 Key Notes (Cell V) (p. 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Hormone H contracts smooth muscle rapidly. Adding a Phospholipase C (PLC) inhibitor or an intracellular Ca²⁺ chelator (BAPTA) abolishes contraction, whereas adding a Phosphodiesterase (PDE) inhibitor does NOT enhance contraction. Deduce the G-protein class, second messengers, and downstream kinase used by Hormone H.",
    "rubric": [
      {
        "label": "G-protein class: Gq (NOT Gs)",
        "groups": [
          [
            "gq"
          ]
        ]
      },
      {
        "label": "PLC cleaves PIP₂ → IP₃ (releases ER Ca²⁺, blocked by BAPTA) + DAG (activates PKC)",
        "groups": [
          [
            "plc",
            "pip2",
            "ip3",
            "dag",
            "ca2+",
            "pkc"
          ]
        ]
      },
      {
        "label": "PDE inhibitor has no effect because cAMP/PKA is not the driving second messenger",
        "groups": [
          [
            "camp",
            "not camp",
            "pde"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Sensitivity to PLC inhibition and Ca²⁺ chelation—combined with insensitivity to PDE inhibition—proves Hormone H signals via Gq → PLC → IP₃ (ER Ca²⁺ release → CaM/MLCK contraction) + DAG/PKC, rather than Gs/cAMP.",
      "mechanism": "In vascular smooth muscle, Gs/cAMP actually causes RELAXATION (opposite to Gq/Ca²⁺ contraction).",
      "clinical": "Classic Bloom's L4 experimental deduction directly testing L10 second-messenger logic."
    }
  },
  {
    "id": "L10_an_05",
    "topicId": "L10",
    "mode": "apply",
    "bloom": "L4",
    "type": "free_recall",
    "title": "Analysis: Why Signal Crosstalk Lets Epinephrine Override Growth Signaling",
    "source": "11 Slides (Cell V) (pp. 30, 31) · 11 Key Notes (Cell V) (pp. 1, 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "In certain cells, activating a Gs-coupled GPCR (raising cAMP/PKA) phosphorylates and inhibits Raf-1 (MAPKKK) in the EGF-RTK pathway. Analyze (1) what signaling concept this exemplifies, and (2) which downstream steps (Ras-GTP, MEK, ERK) remain active vs. become blocked.",
    "rubric": [
      {
        "label": "Exemplifies SIGNAL CROSSTALK (GPCR pathway suppressing RTK pathway)",
        "groups": [
          [
            "crosstalk",
            "cross-talk"
          ]
        ]
      },
      {
        "label": "Upstream EGF-RTK autophosphorylation & Ras-GTP remain ACTIVE; downstream Raf → MEK → ERK phosphorylation is BLOCKED",
        "groups": [
          [
            "ras",
            "active",
            "upstream"
          ],
          [
            "mek",
            "erk",
            "block",
            "inhibit",
            "downstream"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "PKA phosphorylation of Raf-1 is a classic example of SIGNAL CROSSTALK: upstream EGF-RTK dimerization and Ras-GTP formation still occur normally, but the cascade is severed at Raf-1, blocking MEK and ERK activation.",
      "mechanism": "Directly extends CUHK Past Paper [翻炒題] (19-20 Q1 & 20-21 Q59) from recognition to pathway-level analysis!",
      "clinical": "Signal crosstalk is a major mechanism of adaptive drug resistance in targeted cancer therapy."
    }
  },
  {
    "id": "L11_an_01",
    "topicId": "L11",
    "mode": "apply",
    "bloom": "L4",
    "type": "free_recall",
    "title": "Analysis: Differentiating Chronic Kidney Disease vs. Dietary Vitamin D Deficiency Labs",
    "source": "10 Slides (Minerals & Vitamins) (pp. 13, 30) · 10 Key Notes (Minerals & Vitamins) (p. 1)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Two hypocalcemic patients both have elevated PTH and bone pain. Patient 1 has VERY LOW serum 25-(OH)D and low 1,25-(OH)₂D. Patient 2 has NORMAL serum 25-(OH)D but VERY LOW 1,25-(OH)₂D and high serum creatinine. Analyze the exact anatomical site of Vitamin D activation failure in each patient and which form of Vitamin D each needs.",
    "rubric": [
      {
        "label": "Patient 1: sunlight/dietary deficiency (or liver 25-hydroxylase failure) → low 25-(OH)D substrate → treat with standard cholecalciferol (Vitamin D3)",
        "groups": [
          [
            "diet",
            "sunlight",
            "liver",
            "25-oh",
            "cholecalciferol",
            "d3"
          ]
        ]
      },
      {
        "label": "Patient 2: CHRONIC KIDNEY DISEASE (high creatinine) → loss of renal 1α-hydroxylase → cannot convert normal 25-(OH)D into calcitriol → requires active CALCITRIOL (1,25-(OH)₂D)",
        "groups": [
          [
            "kidney",
            "renal",
            "ckd",
            "1-alpha",
            "1α",
            "calcitriol"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Patient 1 lacks precursor Vitamin D3/sunlight (low 25-OH-D), so standard Vitamin D3 fixes it. Patient 2 has CKD (normal 25-OH-D, low calcitriol) due to failed renal 1α-hydroxylation—standard Vitamin D3 won't activate, so they need direct active CALCITRIOL.",
      "mechanism": "Remember Past Paper 24-25 Q41: liver performs 25-hydroxylation first, kidney performs PTH-stimulated 1α-hydroxylation second.",
      "clinical": "Essential clinical nephrology/endocrinology deduction."
    }
  },
  {
    "id": "L11_an_03",
    "topicId": "L11",
    "mode": "apply",
    "bloom": "L4",
    "type": "free_recall",
    "title": "Analysis: Iron Panel Diagnostic Matrix (IDA vs. ACD vs. Hemochromatosis)",
    "source": "10 Slides (Minerals & Vitamins) (pp. 37, 38) · 10 Key Notes (Minerals & Vitamins) (p. 3)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Analyze three patients' iron panels to diagnose Iron-Deficiency Anemia (IDA), Anemia of Chronic Disease (ACD), and Hereditary Hemochromatosis (hepcidin mutation): (A) ↓Iron, ↓Ferritin, ↑TIBC; (B) ↓Iron, ↑Ferritin, ↓TIBC; (C) ↑↑Iron, ↑↑Ferritin, ↓TIBC. Explain the role of HEPCIDIN in B vs. C.",
    "rubric": [
      {
        "label": "A = Iron-Deficiency Anemia (depleted stores → low ferritin, compensatory high transferrin/TIBC)",
        "groups": [
          [
            "ida",
            "iron deficiency",
            "a"
          ]
        ]
      },
      {
        "label": "B = Anemia of Chronic Disease (IL-6 ↑↑ HEPCIDIN → degrades ferroportin → traps iron inside macrophages → high ferritin, low serum iron)",
        "groups": [
          [
            "chronic disease",
            "acd",
            "b",
            "high hepcidin",
            "trap",
            "macrophage"
          ]
        ]
      },
      {
        "label": "C = Hereditary Hemochromatosis (mutated/LOW hepcidin → uninhibited ferroportin → massive iron absorption & overload)",
        "groups": [
          [
            "hemochromatosis",
            "overload",
            "c",
            "low hepcidin",
            "mutation"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "A = Iron-Deficiency Anemia; B = Anemia of Chronic Disease (inflammatory IL-6 elevates hepcidin, degrading ferroportin and locking iron inside macrophages); C = Hereditary Hemochromatosis (hepcidin loss-of-function leaves ferroportin permanently open, causing systemic iron overload).",
      "mechanism": "Notice how ferritin tracks STORAGE iron while TIBC tracks inverse hepatic transferrin synthesis.",
      "clinical": "Directly elevates Past Paper 24-25 Q46 (hepcidin mutation) to full clinical lab analysis!"
    }
  },
  {
    "id": "L11_an_05",
    "topicId": "L11",
    "mode": "apply",
    "bloom": "L4",
    "type": "free_recall",
    "title": "Analysis: Why IV Glucose Before Thiamine Precipitates Wernicke Encephalopathy",
    "source": "10 Slides (Minerals & Vitamins) (p. 23) · 10 Key Notes (Minerals & Vitamins) (p. 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "A malnourished chronic alcoholic arrives confused in the ED with hypoglycemia. Analyze biochemically why administering IV dextrose (glucose) BEFORE IV thiamine (Vitamin B1) can trigger acute Wernicke encephalopathy and lactic acidosis.",
    "rubric": [
      {
        "label": "Glucose surge drives rapid glycolysis → floods pyruvate into TPP-dependent Pyruvate Dehydrogenase (PDH) and α-ketoglutarate DH, exhausting residual trace TPP",
        "groups": [
          [
            "tpp",
            "pdh",
            "pyruvate dehydrogenase",
            "deplet",
            "exhaust",
            "ketoglutarate"
          ]
        ]
      },
      {
        "label": "Without TPP, pyruvate cannot enter TCA → shunted to LACTATE (lactic acidosis) while high-demand neurons (mammillary bodies) suffer acute ATP starvation",
        "groups": [
          [
            "lactate",
            "lactic acidosis",
            "atp",
            "starv",
            "neuron",
            "mammillary"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "A sudden glucose load accelerates glycolysis and burns through the patient's last trace of TPP at PDH and α-ketoglutarate dehydrogenase—halting neuronal TCA ATP generation (precipitating acute Wernicke encephalopathy) and shunting pyruvate into lactic acidosis. Always give THIAMINE BEFORE GLUCOSE.",
      "mechanism": "Connects L05 PDH/TCA directly to L11 Vitamin B1 (Past Paper 24-25 Q43).",
      "clinical": "Mandatory emergency-medicine clinical rule."
    }
  },
  {
    "id": "L1_an_02",
    "topicId": "L1",
    "mode": "apply",
    "bloom": "L4",
    "type": "free_recall",
    "title": "Analysis: Why Histidine Is the Dominant Protein Buffer at Physiological pH",
    "source": "01 Slides (p. 24) · 01 Key Notes (p. 1)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Among the 20 standard amino acids, Asp/Glu have side-chain pKa ~4 and Lys/Arg have side-chain pKa ~10.5–12.5, whereas Histidine has side-chain pKa ~6.0 (shifted up to ~6.5–7.0 inside proteins). Analyze why hemoglobin's 38 histidine residues make it a major blood buffer.",
    "rubric": [
      {
        "label": "Histidine's imidazole side chain has pKa (~6.0–7.0) closest to physiological pH 7.4 (within effective pKa ± 1 zone)",
        "groups": [
          [
            "histidine",
            "imidazole",
            "pka",
            "6",
            "7",
            "closest",
            "7.4"
          ]
        ]
      },
      {
        "label": "Can readily accept or donate H⁺ as blood pH shifts between arteries (7.4) and venous capillaries (7.36) — deoxy-Hb His pKa rises, boosting H⁺ buffering (Bohr/Haldane effect)",
        "groups": [
          [
            "accept",
            "donate",
            "proton",
            "h+",
            "deoxy",
            "bohr",
            "haldane"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Only Histidine's imidazole ring has a pKa (~6.0–7.0 in protein microenvironments) close enough to pH 7.4 to exist in both protonated and deprotonated forms, allowing hemoglobin's 38 histidines to buffer H⁺ from tissue CO₂ hydration.",
      "mechanism": "Asp/Glu are >99.9% deprotonated and Lys/Arg are >99.9% protonated at pH 7.4, giving them zero buffering capacity in blood.",
      "clinical": "Bridges L01 buffer theory directly to L03 hemoglobin physiology."
    }
  },
  {
    "id": "L4_an_02",
    "topicId": "L4",
    "mode": "apply",
    "bloom": "L4",
    "type": "free_recall",
    "title": "Analysis: Lactose Tolerance Test vs. Sucrose Malabsorption Deduction",
    "source": "04 Slides (p. 40) · 04 Key Notes (pp. 2, 3)",
    "highYield": true,
    "isSaq": false,
    "prompt": "A patient develops osmotic diarrhea and elevated breath H₂ gas 60 minutes after drinking 50 g of lactose, with zero rise in blood glucose. After drinking 25 g glucose + 25 g galactose, blood glucose rises normally with no symptoms. Deduce the exact defective enzyme and explain the breath H₂.",
    "rubric": [
      {
        "label": "Defective brush-border LACTASE (cannot cleave β-1,4 bond of lactose); intestinal SGLT1/GLUT2 monosaccharide absorption is intact",
        "groups": [
          [
            "lactase",
            "beta-1,4",
            "β-1,4",
            "sglt",
            "intact"
          ]
        ]
      },
      {
        "label": "Unabsorbed lactose reaches colon → draws water osmotically (osmotic diarrhea) & colonic bacteria ferment it to H₂ gas (exhaled in breath), CO₂, and short-chain acids",
        "groups": [
          [
            "colon",
            "bacteria",
            "ferment",
            "h2",
            "hydrogen",
            "osmotic"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Normal absorption of free glucose + galactose proves SGLT1/GLUT2 transporters are intact, pinpointing brush-border LACTASE deficiency. Undigested lactose draws water into the gut lumen (osmotic diarrhea) and is fermented by colonic bacteria into H₂ gas detected on the breath test.",
      "mechanism": "A similar logic distinguishes brush-border disaccharidase deficiency from mucosal celiac disease (where even monosaccharide/D-xylose absorption fails).",
      "clinical": "Direct clinical diagnostic reasoning from L04 carbohydrate chemistry."
    }
  },
  {
    "id": "L5_an_02",
    "topicId": "L5",
    "mode": "apply",
    "bloom": "L4",
    "type": "free_recall",
    "title": "Analysis: Why Alcoholic Hypoglycemia Occurs After Fasting Binge Drinking",
    "source": "05 Slides (pp. 24, 25) · 05 Key Notes (p. 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "A chronic alcoholic who has not eaten for 36 hours arrives with severe hypoglycemia (glucose 38 mg/dL) and elevated blood lactate. Analyze how hepatic ethanol metabolism (ADH + ALDH) shifts the cytosolic/mitochondrial NADH/NAD⁺ ratio to block gluconeogenesis.",
    "rubric": [
      {
        "label": "ADH + ALDH generate massive hepatic NADH (↑↑ NADH/NAD⁺ ratio) while 36h fasting has already depleted hepatic glycogen",
        "groups": [
          [
            "nadh",
            "high nadh",
            "glycogen depleted",
            "adh",
            "aldh"
          ]
        ]
      },
      {
        "label": "High NADH drives equilibrium reactions backward: Pyruvate → Lactate (lactic acidosis) and Oxaloacetate → Malate, starving gluconeogenesis of pyruvate/OAA substrates",
        "groups": [
          [
            "pyruvate to lactate",
            "oaa to malate",
            "malate",
            "starv",
            "block gluconeogenesis"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "With liver glycogen exhausted after 36h fasting, blood glucose depends entirely on gluconeogenesis. Rapid ethanol oxidation via ADH and ALDH floods hepatocytes with NADH, forcing pyruvate → lactate and OAA → malate—depleting gluconeogenic precursors and causing severe hypoglycemia + lactic acidosis.",
      "mechanism": "High NADH also inhibits TCA isocitrate/α-KG dehydrogenases, diverting acetyl-CoA into alcoholic ketoacidosis and fatty liver.",
      "clinical": "Integrates Tutorial 2 ADH/ALDH directly with L05 fasting bioenergetics!"
    }
  },
  {
    "id": "L7_an_01",
    "topicId": "L7",
    "mode": "apply",
    "bloom": "L4",
    "type": "free_recall",
    "title": "Analysis: Diagnosing Organelle Defect from Electron Microscopy & Plasma VLCFAs",
    "source": "07 Slides (p. 51) · 07 Key Notes (p. 3)",
    "highYield": true,
    "isSaq": false,
    "prompt": "A hypotonic newborn has hepatomegaly, craniofacial dysmorphism, markedly elevated plasma very-long-chain fatty acids (VLCFAs > C24), absent plasmalogens, and liver biopsy showing 'empty membrane ghosts' lacking catalase. Deduce the defective organelle, syndrome, and why mitochondrial β-oxidation cannot compensate.",
    "rubric": [
      {
        "label": "Defective organelle: PEROXISOME; Syndrome: ZELLWEGER SYNDROME (PEX gene import mutation)",
        "groups": [
          [
            "peroxisome",
            "zellweger",
            "pex"
          ]
        ]
      },
      {
        "label": "Mitochondria lack the enzymes/transporters to initiate β-oxidation on very-long-chain FAs (>22C) — peroxisomes must shorten VLCFAs first, and uniquely synthesize myelin plasmalogens",
        "groups": [
          [
            "vlcfa",
            "shorten",
            "cannot oxidize",
            "plasmalogen",
            "myelin"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Empty catalase-negative membrane ghosts + elevated VLCFAs + low plasmalogens diagnose ZELLWEGER SYNDROME (peroxisomal biogenesis/PEX import defect). Mitochondria cannot oxidize VLCFAs (>22C) until peroxisomes chain-shorten them first, nor can mitochondria synthesize ether-linked myelin plasmalogens.",
      "mechanism": "Direct analysis upgrade of the 3-year CUHK past-paper [翻炒題] (19-20 Q25, 20-21 Q16, 24-25 Q23).",
      "clinical": "Explains both the severe neurological demyelination and hepatomegaly in Zellweger infants."
    }
  },
  {
    "id": "L8_an_01",
    "topicId": "L8",
    "mode": "apply",
    "bloom": "L4",
    "type": "free_recall",
    "title": "Analysis: Predicting Fate of Lysosomal Hydrolases in I-Cell Disease vs. M6P-Receptor Knockout",
    "source": "08 Slides (p. 14) · 08 Key Notes (p. 1)",
    "highYield": true,
    "isSaq": false,
    "prompt": "In I-cell disease, plasma shows 10-fold ELEVATED levels of lysosomal enzymes (like β-hexosaminidase), yet lysosomes inside fibroblasts are swollen with undigested debris. Analyze (1) why enzymes end up in plasma instead of lysosomes, and (2) why hepatocytes/leukocytes are sometimes less affected than fibroblasts.",
    "rubric": [
      {
        "label": "Defective Golgi GlcNAc-phosphotransferase fails to add M6P tag → enzymes cannot bind TGN M6P receptors → enter DEFAULT constitutive secretory pathway and are exocytosed into plasma",
        "groups": [
          [
            "m6p",
            "phosphotransferase",
            "default",
            "secret",
            "constitutive",
            "plasma"
          ]
        ]
      },
      {
        "label": "Some cell types (hepatocytes, Kupffer cells) possess M6P-independent lysosomal targeting pathways (e.g., sortilin / LIMP-2)",
        "groups": [
          [
            "m6p-independent",
            "alternative",
            "independent",
            "sortilin"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Without the cis-Golgi M6P tag, lysosomal hydrolases fail to bind TGN M6P receptors and follow the DEFAULT constitutive secretory route out of the cell into blood plasma—leaving lysosomes empty of hydrolases and crammed with undigested inclusions.",
      "mechanism": "Crucial cell-biology rule: secretion is the DEFAULT pathway for soluble ER/Golgi lumen proteins lacking a retention (KDEL) or sorting (M6P) signal!",
      "clinical": "Directly deepens Past Paper 14-15 Q29 & 15-16 Q26 into pathway analysis."
    }
  },
  {
    "id": "L12_an_02",
    "topicId": "L12",
    "mode": "apply",
    "bloom": "L4",
    "type": "free_recall",
    "title": "Analysis: Why Rh⁻ Mother's FIRST Rh⁺ Pregnancy Usually Survives While SECOND Fails Without RhoGAM",
    "source": "12 Slides (Hematology & Immunology) (pp. 13, 38) · 12 Key Notes (pp. 4, 5)",
    "highYield": true,
    "isSaq": false,
    "prompt": "An unsensitized Rh-negative mother gives birth to a healthy first Rh-positive baby, receives no RhoGAM, and suffers severe fetal hemolysis in her second Rh-positive pregnancy. Analyze the exact immunological difference between pregnancy 1 and pregnancy 2 (including IgM vs. IgG placental transfer).",
    "rubric": [
      {
        "label": "Pregnancy 1: major fetomaternal RBC mixing occurs mainly at DELIVERY → maternal primary response starts late (initial IgM cannot cross placenta) → baby 1 escapes, but mother forms Memory B cells",
        "groups": [
          [
            "delivery",
            "primary",
            "igm",
            "cannot cross",
            "memory b"
          ]
        ]
      },
      {
        "label": "Pregnancy 2: small fetal Rh⁺ RBC leak triggers rapid SECONDARY response from Memory B cells → massive maternal anti-D IgG CROSSES PLACENTA → destroys fetal Rh⁺ RBCs (hemolytic disease of newborn)",
        "groups": [
          [
            "secondary",
            "igg",
            "cross",
            "placenta",
            "hemoly",
            "erythroblastosis"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "In pregnancy 1, maternal sensitization usually happens at delivery (and early primary IgM cannot cross the placenta), sparing baby 1 while generating Memory B cells. In pregnancy 2, rapid secondary memory activation floods maternal blood with anti-D IgG—which crosses the placenta to lyse fetal RBCs.",
      "mechanism": "Remember: ABO incompatibility rarely causes severe HDN because natural anti-A/anti-B antibodies are predominantly IgM (cannot cross placenta), unlike Rh anti-D IgG!",
      "clinical": "Integrates L12 Past Paper [翻炒題] on RhoGAM (20-21 Q25, 22-23 Q23) and Memory B cells (20-21 Q29)!"
    }
  },
  {
    "id": "L2_an_04",
    "topicId": "L3",
    "mode": "apply",
    "bloom": "L4",
    "type": "free_recall",
    "title": "Analysis: Diagnosing Mixed/Uncompetitive Inhibition from Dual Lineweaver-Burk Shifts",
    "source": "03 Slides (pp. 30, 42) · 03 Key Notes (p. 3)",
    "highYield": true,
    "isSaq": false,
    "prompt": "Adding experimental drug Z to an enzyme assay shifts the Lineweaver-Burk plot so the new line is strictly PARALLEL to the uninhibited line, moving UP on the y-axis (higher 1/Vmax) and LEFT on the x-axis (more negative -1/Km). Deduce the inhibition class, binding site, and why apparent affinity (1/Km) paradoxically INCREASES.",
    "rubric": [
      {
        "label": "UNCOMPETITIVE inhibition (parallel lines; both Vmax and Km decrease by the same factor)",
        "groups": [
          [
            "uncompetitive",
            "parallel",
            "both decrease"
          ]
        ]
      },
      {
        "label": "Binds EXCLUSIVELY to the Enzyme–Substrate (ES) complex (forming dead-end ESI), pulling E + S → ES forward by Le Chatelier's principle → lowers apparent Km while lowering Vmax",
        "groups": [
          [
            "es complex",
            "esi",
            "le chatelier",
            "dead-end",
            "pull"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Parallel Lineweaver-Burk lines (↓ Vmax and ↓ Km proportionally) are the unique signature of UNCOMPETITIVE inhibition. Because the inhibitor binds only to the ES complex (ESI), it pulls E + S → ES forward, paradoxically lowering apparent Km even while reducing catalytic Vmax.",
      "mechanism": "Unlike competitive inhibition, saturating substrate CANNOT overcome uncompetitive inhibition—in fact, higher [S] creates more ES complexes for the inhibitor to trap!",
      "clinical": "Lithium's inhibition of inositol monophosphatase in bipolar disorder is a classic clinical example of uncompetitive inhibition."
    }
  },
  {
    "id": "L5_an_03",
    "topicId": "L5",
    "mode": "apply",
    "bloom": "L4",
    "type": "free_recall",
    "title": "Analysis: Why Pyruvate Carboxylase Requires Acetyl-CoA as an Obligate Allosteric Activator",
    "source": "05 Slides (pp. 7, 14) · 05 Key Notes (p. 2)",
    "highYield": true,
    "isSaq": false,
    "prompt": "During fasting, hepatic β-oxidation floods mitochondria with Acetyl-CoA. Explain how high mitochondrial Acetyl-CoA simultaneously switches OFF Pyruvate Dehydrogenase (PDH) and switches ON Pyruvate Carboxylase (PC), and why this dual switch prevents futile cycling.",
    "rubric": [
      {
        "label": "High Acetyl-CoA INHIBITS PDH (via PDH kinase phosphorylation) → stops burning pyruvate to CO₂",
        "groups": [
          [
            "inhibit pdh",
            "pdh",
            "stop",
            "kinase"
          ]
        ]
      },
      {
        "label": "High Acetyl-CoA is an OBLIGATE ALLOSTERIC ACTIVATOR of Pyruvate Carboxylase → channels pyruvate → OAA for GLUCONEOGENESIS",
        "groups": [
          [
            "activat",
            "pyruvate carboxylase",
            "oaa",
            "gluconeogenesis"
          ]
        ]
      },
      {
        "label": "Coordinates fat oxidation with glucose synthesis: liver only makes glucose when β-oxidation provides the needed ATP/NADH",
        "groups": [
          [
            "coordinat",
            "beta-oxidation",
            "atp",
            "futile"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "High mitochondrial Acetyl-CoA from β-oxidation acts as a master metabolic switch: it inhibits PDH (conserving 3-carbon pyruvate) while obligately activating Pyruvate Carboxylase (converting pyruvate → OAA to fuel gluconeogenesis)—ensuring gluconeogenesis runs only when fat oxidation supplies sufficient ATP.",
      "mechanism": "Conversely, in the fed state (low acetyl-CoA, high insulin), PDH is active and PC is quiet.",
      "clinical": "Explains why fatty-acid oxidation defects (like MCAD or CPT-I deficiency) always cause severe fasting hypoglycemia!"
    }
  },
  {
    "id": "q_l1_var_buffer_seq",
    "topicId": "L1",
    "mode": "apply",
    "type": "sequence",
    "bloom": "L3",
    "highYield": false,
    "prereqId": "c_l1_buffer",
    "source": "01 Slides (p. 24) · 01 Key Notes (pp. 1, 2)",
    "prompt": "Order the physiological sequence by which the open bicarbonate buffer system compensates for an acute lactic acid load during intense sprinting, AND explain why an open system outperforms a closed buffer at pH 7.4.",
    "steps": [
      "Excess H+ from lactic acid combines with plasma HCO3- to form carbonic acid (H2CO3).",
      "Carbonic anhydrase rapidly dehydrates H2CO3 into dissolved CO2 and H2O.",
      "Central and peripheral chemoreceptors detect elevated H+/CO2 and stimulate hyperventilation.",
      "Lungs exhale excess CO2, pulling the equilibrium toward H2O + CO2 and preventing severe pH collapse."
    ],
    "whyPlaceholder": "Explain why the bicarbonate pKa (~6.1) still buffers blood effectively at pH 7.4...",
    "conceptUnits": [
      {
        "id": "pka",
        "label": "Notes bicarbonate pKa (~6.1) is >1 unit below blood pH 7.4",
        "groups": [
          [
            "6.1",
            "pka",
            "far from 7.4",
            "below 7.4"
          ]
        ]
      },
      {
        "id": "open",
        "label": "Explains open system: lungs blow off CO2 and kidneys regulate HCO3-",
        "groups": [
          [
            "open",
            "lungs",
            "ventilation",
            "exhale",
            "co2"
          ],
          [
            "kidney",
            "renal",
            "hco3",
            "bicarbonate",
            "equilibrium"
          ]
        ]
      }
    ],
    "misconceptions": [
      {
        "regex": {},
        "warning": "Incorrect pKa for bicarbonate",
        "whyWrong": "The effective pKa of the CO2/HCO3- buffer is 6.1, not 7.4; it works at pH 7.4 because CO2 is continuously ventilated as an open system."
      }
    ],
    "model": {
      "core": "1. H+ + HCO3- → H2CO3. 2. Carbonic anhydrase converts H2CO3 → CO2 + H2O. 3. Chemoreceptors trigger increased ventilation. 4. Lungs blow off CO2, shifting equilibrium right.",
      "mechanism": "Although pKa (6.1) is far from pH 7.4, maintaining a ~20:1 [HCO3-]:[CO2] ratio via lung CO2 elimination and renal HCO3- reabsorption makes it the dominant extracellular buffer.",
      "clinical": "Kussmaul breathing in diabetic ketoacidosis is this exact respiratory compensation mechanism."
    }
  },
  {
    "id": "q_l1_var_bonds_cmp",
    "topicId": "L1",
    "mode": "drill",
    "type": "compare",
    "bloom": "L2",
    "highYield": false,
    "source": "01 Slides (pp. 20, 32) · 01 Key Notes (pp. 1, 3)",
    "prompt": "Compare Hydrogen Bonds vs. Hydrophobic Interactions in aqueous biological environments.",
    "pairA": "Hydrogen Bonds",
    "pairB": "Hydrophobic Interactions",
    "fields": [
      {
        "key": "driving",
        "label": "Physical / Thermodynamic Driving Force",
        "placeholderA": "Electrostatic attraction between...",
        "placeholderB": "Entropy of surrounding water..."
      },
      {
        "key": "direction",
        "label": "Directionality & Specificity",
        "placeholderA": "Linear / directional?",
        "placeholderB": "Directional or non-directional?"
      },
      {
        "key": "bio_role",
        "label": "Key Biomolecular Role",
        "placeholderA": "Examples in DNA / proteins",
        "placeholderB": "Examples in membranes / protein cores"
      }
    ],
    "conceptUnits": [
      {
        "id": "hbond_electro",
        "label": "H-bonds are directional electrostatic attractions between H (bound to N/O/F) and an electronegative acceptor",
        "groups": [
          [
            "directional",
            "linear",
            "electrostatic",
            "partial charge"
          ],
          [
            "oxygen",
            "nitrogen",
            "electronegative",
            "donor",
            "acceptor"
          ]
        ]
      },
      {
        "id": "hydro_entropy",
        "label": "Hydrophobic effect is entropy-driven: clustering nonpolar groups releases ordered clathrate water cages",
        "groups": [
          [
            "entropy",
            "disorder",
            "water",
            "clathrate",
            "cage"
          ],
          [
            "nonpolar",
            "hydrophobic",
            "cluster",
            "bury",
            "core"
          ]
        ]
      },
      {
        "id": "roles",
        "label": "Links H-bonds to α-helix/β-sheet/DNA base pairing and hydrophobic effect to lipid bilayers & protein folding cores",
        "groups": [
          [
            "helix",
            "sheet",
            "base pair",
            "dna"
          ],
          [
            "bilayer",
            "membrane",
            "protein core",
            "folding"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Hydrogen bonds are directional electrostatic attractions (strongest when donor–H–acceptor are collinear) stabilizing α-helices, β-sheets, and DNA base pairs. Hydrophobic interactions are non-directional, entropy-driven clustering of nonpolar molecules that minimizes ordered water shells, driving lipid bilayer assembly and globular protein core folding.",
      "mechanism": "Minimizing nonpolar surface area exposed to water increases solvent entropy (ΔS_water > 0), making ΔG = ΔH − TΔS favorable.",
      "clinical": "Mutations substituting a polar residue into a protein's hydrophobic core (or nonpolar valine onto hemoglobin's surface in HbS) disrupt folding or trigger pathological aggregation."
    }
  },
  {
    "id": "q_l2_var_fold_seq",
    "topicId": "L2",
    "mode": "drill",
    "type": "sequence",
    "bloom": "L2",
    "highYield": false,
    "source": "02 Slides (pp. 30, 32) · 02 Key Notes (pp. 2, 3)",
    "prompt": "Order the hierarchy of protein structure from covalent linear sequence to multi-subunit assembly, AND explain which bonds stabilize secondary vs. tertiary structure.",
    "steps": [
      "Primary structure: linear amino acid sequence linked by rigid, planar covalent peptide bonds.",
      "Secondary structure: local α-helices and β-pleated sheets stabilized by backbone C=O···H-N hydrogen bonds.",
      "Tertiary structure: overall 3D fold of a single polypeptide stabilized by R-group hydrophobic packing, ionic, H-bond, and disulfide interactions.",
      "Quaternary structure: non-covalent (and occasional inter-chain disulfide) assembly of multiple polypeptide subunits (e.g., α2β2 hemoglobin)."
    ],
    "whyPlaceholder": "Distinguish what stabilizes secondary structure vs. tertiary structure...",
    "conceptUnits": [
      {
        "id": "sec_backbone",
        "label": "Secondary structure is stabilized by polypeptide BACKBONE hydrogen bonds (independent of R-groups)",
        "groups": [
          [
            "backbone",
            "main chain",
            "carbonyl",
            "amide"
          ],
          [
            "hydrogen bond",
            "h-bond",
            "h bond"
          ]
        ]
      },
      {
        "id": "tert_rgroup",
        "label": "Tertiary structure is stabilized by R-GROUP (side-chain) interactions including hydrophobic core & disulfide bridges",
        "groups": [
          [
            "side chain",
            "r-group",
            "r group"
          ],
          [
            "hydrophobic",
            "disulfide",
            "ionic",
            "salt bridge"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Primary (peptide bonds) → Secondary (backbone H-bonds: α-helix/β-sheet) → Tertiary (R-group hydrophobic, ionic, H-bond, disulfide) → Quaternary (multi-subunit complex).",
      "mechanism": "The partial double-bond character of the peptide bond restricts rotation around C–N, while φ and ψ angles allow folding into regular secondary motifs.",
      "clinical": "Prion diseases (CJD) and Alzheimer's amyloid plaques involve misfolding from soluble α-helical conformations into insoluble β-sheet-rich fibrils."
    }
  },
  {
    "id": "q_l2_var_fibglob_cmp",
    "topicId": "L2",
    "mode": "drill",
    "type": "compare",
    "bloom": "L2",
    "highYield": false,
    "source": "02 Slides (pp. 30, 31) · 02 Key Notes (p. 2)",
    "prompt": "Compare Fibrous Proteins (e.g., Collagen) vs. Globular Proteins (e.g., Hemoglobin/Myoglobin).",
    "pairA": "Fibrous Proteins (e.g., Collagen)",
    "pairB": "Globular Proteins (e.g., Hemoglobin)",
    "fields": [
      {
        "key": "shape",
        "label": "3D Shape & Water Solubility",
        "placeholderA": "Elongated/rod-like; soluble or insoluble?",
        "placeholderB": "Compact/spherical; soluble or insoluble?"
      },
      {
        "key": "seq",
        "label": "Sequence Pattern & Secondary Motif",
        "placeholderA": "Repetitive Gly-X-Y triple helix...",
        "placeholderB": "Diverse sequence; mixed α-helices/β-sheets..."
      },
      {
        "key": "function",
        "label": "Primary Biological Role",
        "placeholderA": "Structural/mechanical support",
        "placeholderB": "Catalysis, transport, signaling"
      }
    ],
    "conceptUnits": [
      {
        "id": "solubility",
        "label": "Fibrous are elongated and water-insoluble; globular are compact with hydrophilic surfaces and water-soluble",
        "groups": [
          [
            "insoluble",
            "elongated",
            "rod",
            "fiber"
          ],
          [
            "soluble",
            "compact",
            "spherical",
            "hydrophilic surface"
          ]
        ]
      },
      {
        "id": "collagen_gly",
        "label": "Collagen uses repetitive Gly-X-Y (Pro/Hyp) triple helix requiring glycine every 3rd residue",
        "groups": [
          [
            "gly",
            "glycine",
            "triple helix",
            "proline",
            "hydroxyproline"
          ]
        ]
      },
      {
        "id": "func",
        "label": "Fibrous = structural tensile strength; globular = dynamic functions (enzymes, O2 transport, antibodies)",
        "groups": [
          [
            "structural",
            "tensile",
            "support"
          ],
          [
            "enzyme",
            "transport",
            "oxygen",
            "dynamic",
            "catalysis"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Fibrous proteins (collagen, keratin) have repetitive sequences (e.g., Gly-X-Y triple helix), elongated water-insoluble shapes, and structural/mechanical roles. Globular proteins (hemoglobin, enzymes) have diverse sequences folding into compact, water-soluble spheres (hydrophobic core, hydrophilic exterior) for catalysis, transport, and signaling.",
      "mechanism": "Glycine's tiny H side chain fits inside the crowded center of the collagen triple helix; vitamin C-dependent prolyl hydroxylation stabilizes interchain H-bonds.",
      "clinical": "Glycine substitution mutations in COL1A1/COL1A2 cause Osteogenesis Imperfecta (brittle bone disease), while vitamin C deficiency impairs collagen hydroxylation (scurvy)."
    }
  },
  {
    "id": "q_l2_var_aa_fb",
    "topicId": "L2",
    "mode": "drill",
    "type": "fill_blank",
    "bloom": "L1",
    "highYield": false,
    "source": "02 Slides (p. 25) · 02 Key Notes (pp. 1, 2)",
    "prompt": "Targeted Blank: Identify the specific amino acids responsible for disulfide bonds, α-helix disruption, and physiological buffering.",
    "blanks": [
      {
        "id": "b1",
        "before": "Covalent disulfide (-S-S-) crosslinks form by oxidation of two",
        "after": "side chains.",
        "answers": [
          "cysteine",
          "cys",
          "cysteines"
        ]
      },
      {
        "id": "b2",
        "before": "The cyclic imino acid",
        "after": "introduces a rigid kink that acts as an α-helix breaker.",
        "answers": [
          "proline",
          "pro"
        ]
      },
      {
        "id": "b3",
        "before": "With an imidazole side chain pKa near 6.0, ",
        "after": "is the primary amino acid residue capable of buffering at physiological pH.",
        "answers": [
          "histidine",
          "his"
        ]
      }
    ],
    "conceptUnits": [],
    "misconceptions": [],
    "model": {
      "core": "Cysteine forms covalent disulfide bridges (cystine); Proline's rigid ring lacks an amide H and kinks α-helices; Histidine's imidazole ring (pKa ~6.0) readily accepts/donates protons near pH 7.4.",
      "mechanism": "Histidine residues in hemoglobin contribute substantially to intracellular blood buffering and the Bohr effect.",
      "clinical": "Disulfide bonds stabilize secreted proteins such as insulin and immunoglobulins in the oxidizing extracellular environment."
    }
  },
  {
    "id": "q_l3_var_cat_seq",
    "topicId": "L3",
    "mode": "drill",
    "type": "sequence",
    "bloom": "L2",
    "highYield": false,
    "source": "03 Slides (pp. 16, 17) · 03 Key Notes (pp. 2, 3)",
    "prompt": "Order the mechanistic stages of Michaelis–Menten enzyme catalysis, AND explain whether enzymes alter the overall free-energy change (ΔG) of a reaction.",
    "steps": [
      "Substrate binds non-covalently to the enzyme active site via induced fit to form the ES complex.",
      "Active-site residues stabilize the high-energy transition state (ES‡), lowering activation energy (ΔG‡).",
      "Chemical bond rearrangement converts bound substrate into bound product (EP complex).",
      "Product dissociates from the active site, regenerating free enzyme unchanged for the next turnover."
    ],
    "whyPlaceholder": "Explain the effect of enzymes on ΔG‡ (kinetics) vs. ΔG / Keq (thermodynamics)...",
    "conceptUnits": [
      {
        "id": "ea",
        "label": "Enzymes accelerate rate by lowering activation energy (ΔG‡ / transition state stabilization)",
        "groups": [
          [
            "activation energy",
            "transition state",
            "lower",
            "barrier"
          ]
        ]
      },
      {
        "id": "dg",
        "label": "Enzymes do NOT change overall ΔG or equilibrium constant (Keq)",
        "groups": [
          [
            "not change",
            "unchanged",
            "does not alter",
            "no effect"
          ],
          [
            "equilibrium",
            "dg",
            "free energy",
            "keq",
            "thermodynamic"
          ]
        ]
      }
    ],
    "misconceptions": [
      {
        "regex": {},
        "warning": "Thermodynamics misconception",
        "whyWrong": "Enzymes speed up the rate of reaching equilibrium by lowering activation energy (ΔG‡), but they NEVER change overall ΔG or the equilibrium constant Keq."
      }
    ],
    "model": {
      "core": "1. E + S ⇌ ES (induced fit). 2. Transition-state stabilization lowers ΔG‡. 3. ES → EP conversion. 4. EP → E + P release.",
      "mechanism": "Enzymes bind the transition state even more tightly than the ground-state substrate, lowering the kinetic energy barrier without altering reactant/product free energies (ΔG unchanged).",
      "clinical": "Many potent drugs (e.g., oseltamivir/Tamiflu, HIV protease inhibitors) are transition-state analogs that bind active sites orders of magnitude tighter than natural substrates."
    }
  },
  {
    "id": "q_l3_var_inhib_cmp",
    "topicId": "L3",
    "mode": "apply",
    "type": "compare",
    "bloom": "L4",
    "highYield": false,
    "source": "03 Slides (pp. 30, 42) · 03 Key Notes (p. 3)",
    "prompt": "ANALYSIS DRILL: Compare Competitive vs. Uncompetitive Inhibitors on binding site, Km, Vmax, and Lineweaver–Burk plot geometry.",
    "pairA": "Competitive Inhibitor",
    "pairB": "Uncompetitive Inhibitor",
    "fields": [
      {
        "key": "bind",
        "label": "Target Species Bound (E vs. ES)",
        "placeholderA": "Binds free E, ES, or both?",
        "placeholderB": "Binds free E, ES, or both?"
      },
      {
        "key": "params",
        "label": "Effect on Apparent Km & Vmax",
        "placeholderA": "Km ↑/↓/unchanged? Vmax?",
        "placeholderB": "Km ↑/↓/unchanged? Vmax?"
      },
      {
        "key": "lb",
        "label": "Lineweaver–Burk (1/v vs 1/[S]) Signature",
        "placeholderA": "Where do lines intersect?",
        "placeholderB": "Parallel or intersecting?"
      }
    ],
    "conceptUnits": [
      {
        "id": "comp_kinetics",
        "label": "Competitive binds free E at active site → apparent Km increases, Vmax unchanged (overcome by high [S]); intersects on y-axis",
        "groups": [
          [
            "active site",
            "free enzyme",
            "free e"
          ],
          [
            "km increase",
            "higher km",
            "vmax unchanged",
            "same vmax",
            "y-axis",
            "y axis"
          ]
        ]
      },
      {
        "id": "uncomp_kinetics",
        "label": "Uncompetitive binds ONLY ES complex → BOTH apparent Km and Vmax decrease proportionally; parallel lines on Lineweaver–Burk",
        "groups": [
          [
            "es complex",
            "only es"
          ],
          [
            "both decrease",
            "km decrease",
            "vmax decrease",
            "parallel"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Competitive inhibitors bind free E at the active site: apparent Km increases, Vmax is unchanged (surmountable by excess [S]), and Lineweaver–Burk lines intersect on the y-axis (1/Vmax). Uncompetitive inhibitors bind ONLY the ES complex: BOTH apparent Km and Vmax decrease by the same factor (1 + [I]/Ki'), yielding parallel lines on a Lineweaver–Burk plot.",
      "mechanism": "By sequestering ES into ESI, uncompetitive inhibitors pull E + S → ES forward (increasing apparent affinity → lower Km) while reducing catalytically active enzyme (lower Vmax).",
      "clinical": "Ethanol treats methanol poisoning via competitive inhibition of alcohol dehydrogenase; lithium acts as an uncompetitive inhibitor of inositol monophosphatase."
    }
  },
  {
    "id": "q_l3_var_mm_fb",
    "topicId": "L3",
    "mode": "drill",
    "type": "fill_blank",
    "bloom": "L1",
    "highYield": false,
    "source": "03 Slides (p. 30) · 03 Key Notes (p. 3)",
    "prompt": "Targeted Blank: Recall the definitions of Km, kcat/Km, and allosteric kinetic curves.",
    "blanks": [
      {
        "id": "b1",
        "before": "The Michaelis constant (Km) is defined as the substrate concentration at which reaction velocity equals",
        "after": "of Vmax.",
        "answers": [
          "half",
          "50%",
          "1/2",
          "0.5"
        ]
      },
      {
        "id": "b2",
        "before": "A lower Km value indicates a",
        "after": "(higher/lower) apparent affinity of the enzyme for its substrate.",
        "answers": [
          "higher",
          "greater",
          "stronger"
        ]
      },
      {
        "id": "b3",
        "before": "Allosteric enzymes displaying cooperative substrate binding produce a",
        "after": "(hyperbolic/sigmoidal) velocity vs. [S] curve.",
        "answers": [
          "sigmoidal",
          "s-shaped",
          "s shaped",
          "sigmoid"
        ]
      }
    ],
    "conceptUnits": [],
    "misconceptions": [],
    "model": {
      "core": "Km is the [S] giving 1/2 Vmax; lower Km = higher substrate affinity (e.g., hexokinase vs glucokinase); cooperative allosteric enzymes show sigmoidal (S-shaped) kinetics rather than Michaelis–Menten hyperbolas.",
      "mechanism": "Positive cooperativity shifts subunits from the low-affinity T (tense) state to the high-affinity R (relaxed) state as substrate binds.",
      "clinical": "Liver glucokinase has a high Km (~10 mM) so it phosphorylates glucose mainly after meals, whereas brain hexokinase has a low Km (<0.1 mM) to ensure constant neuronal glucose capture even during fasting."
    }
  },
  {
    "id": "q_l4_var_glyc_seq",
    "topicId": "L4",
    "mode": "drill",
    "type": "sequence",
    "bloom": "L2",
    "highYield": false,
    "source": "04 Slides (pp. 32, 38) · 04 Key Notes (p. 2)",
    "prompt": "Sequence the enzymatic digestion and intestinal absorption of dietary starch into portal blood, AND explain why humans cannot digest cellulose.",
    "steps": [
      "Salivary and pancreatic α-amylase cleave internal α(1→4) glycosidic bonds in starch into maltose, maltotriose, and α-limit dextrins.",
      "Intestinal brush-border disaccharidases (maltase, isomaltase/α-dextrinase) hydrolyze oligosaccharides and α(1→6) branch points into free D-glucose.",
      "SGLT1 on the apical enterocyte membrane co-transports glucose with Na+ via secondary active transport.",
      "GLUT2 on the basolateral membrane exports glucose by facilitated diffusion into the hepatic portal circulation."
    ],
    "whyPlaceholder": "Explain structurally why humans cannot digest cellulose...",
    "conceptUnits": [
      {
        "id": "beta14",
        "label": "Cellulose has β(1→4) glycosidic linkages",
        "groups": [
          [
            "beta 1-4",
            "beta(1->4)",
            "β(1→4)",
            "beta-1,4",
            "beta 1,4",
            "β1,4",
            "beta"
          ]
        ]
      },
      {
        "id": "no_enz",
        "label": "Humans lack cellulase / β(1→4)-glucosidase enzymes to hydrolyze β-linkages",
        "groups": [
          [
            "lack",
            "no enzyme",
            "cellulase",
            "cannot cleave",
            "cannot hydrolyze",
            "alpha-amylase"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "1. α-Amylase cleaves α(1→4) bonds → maltose/dextrins. 2. Brush-border enzymes cleave remaining α(1→4) & α(1→6) → glucose. 3. Apical SGLT1 (Na+-coupled) absorbs glucose. 4. Basolateral GLUT2 delivers glucose to portal blood.",
      "mechanism": "Human amylases are stereospecific for α(1→4) bonds; cellulose consists of linear β(1→4)-linked D-glucose chains that humans lack cellulase to cleave, so it acts as insoluble dietary fiber.",
      "clinical": "Oral rehydration therapy (ORS) exploits SGLT1 Na+/glucose co-transport to drive osmotic water reabsorption even during cholera toxin-induced secretory diarrhea."
    }
  },
  {
    "id": "q_l4_var_poly_cmp",
    "topicId": "L4",
    "mode": "drill",
    "type": "compare",
    "bloom": "L2",
    "highYield": false,
    "source": "04 Slides (pp. 30, 31) · 04 Key Notes (p. 2)",
    "prompt": "Compare Glycogen vs. Cellulose in linkage chemistry, branching, and biological role.",
    "pairA": "Glycogen",
    "pairB": "Cellulose",
    "fields": [
      {
        "key": "bonds",
        "label": "Glycosidic Linkage(s)",
        "placeholderA": "Main chain & branch bonds",
        "placeholderB": "Main chain bonds"
      },
      {
        "key": "branch",
        "label": "Branching & 3D Packing",
        "placeholderA": "Highly branched compact granules...",
        "placeholderB": "Unbranched flat ribbons with H-bonds..."
      },
      {
        "key": "role",
        "label": "Physiological / Dietary Significance",
        "placeholderA": "Rapid glucose mobilization...",
        "placeholderB": "Insoluble fiber / structural wall..."
      }
    ],
    "conceptUnits": [
      {
        "id": "glyc_struct",
        "label": "Glycogen has α(1→4) chains with frequent α(1→6) branches (~every 8–12 residues) creating many non-reducing ends for rapid mobilization",
        "groups": [
          [
            "alpha",
            "1-4",
            "1,4",
            "1→4"
          ],
          [
            "1-6",
            "1,6",
            "1→6",
            "branch",
            "non-reducing"
          ]
        ]
      },
      {
        "id": "cell_struct",
        "label": "Cellulose has unbranched β(1→4) chains packed via interchain H-bonds into rigid insoluble fibers",
        "groups": [
          [
            "beta",
            "unbranched",
            "linear"
          ],
          [
            "fiber",
            "hydrogen bond",
            "rigid",
            "insoluble",
            "structural"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Glycogen is a highly branched animal storage polymer of α(1→4) chains with α(1→6) branches every 8–12 residues, creating abundant non-reducing ends for rapid glycogen phosphorylase mobilization. Cellulose is an unbranched plant structural polymer of β(1→4)-linked glucose forming flat, H-bonded microfibrils indigestible by human enzymes.",
      "mechanism": "Storing glucose as high-MW glycogen rather than free monomers prevents massive intracellular osmotic swelling.",
      "clinical": "Defects in glycogen branching/debranching or breakdown enzymes cause Glycogen Storage Diseases (e.g., von Gierke disease: glucose-6-phosphatase deficiency → severe fasting hypoglycemia and hepatomegaly)."
    }
  },
  {
    "id": "q_l4_var_sugars_fb",
    "topicId": "L4",
    "mode": "drill",
    "type": "fill_blank",
    "bloom": "L1",
    "highYield": false,
    "source": "04 Slides (pp. 47, 48) · 04 Key Notes (p. 2)",
    "prompt": "Targeted Blank: Complete key clinical facts on disaccharides, reducing sugars, and HbA1c.",
    "blanks": [
      {
        "id": "b1",
        "before": "Lactose is composed of",
        "after": "linked β(1→4) to D-glucose.",
        "answers": [
          "galactose",
          "d-galactose",
          "β-d-galactose"
        ]
      },
      {
        "id": "b2",
        "before": "Unlike maltose and lactose,",
        "after": "is a non-reducing disaccharide because both anomeric carbons participate in its α1↔β2 glycosidic bond.",
        "answers": [
          "sucrose"
        ]
      },
      {
        "id": "b3",
        "before": "Clinical long-term glycemic control (2–3 months) is assessed by measuring",
        "after": ", formed by non-enzymatic glycation of hemoglobin.",
        "answers": [
          "hba1c",
          "hb a1c",
          "glycated hemoglobin",
          "a1c"
        ]
      }
    ],
    "conceptUnits": [],
    "misconceptions": [],
    "model": {
      "core": "Lactose = Galactose β(1→4) Glucose. Sucrose (Glucose α1↔β2 Fructose) has no free anomeric carbon, making it non-reducing. HbA1c reflects average blood glucose over the ~120-day RBC lifespan via non-enzymatic glycation.",
      "mechanism": "Free anomeric hemiacetal carbons open to reveal an aldehyde capable of reducing Cu2+ (Benedict's test) or reacting with protein amino groups (glycation).",
      "clinical": "Adult-onset lactase deficiency leaves undigested lactose in the colonic lumen, causing osmotic diarrhea and bacterial fermentation (bloating, H2 gas)."
    }
  },
  {
    "id": "q_l5_var_mito_spatial",
    "topicId": "L5",
    "mode": "drill",
    "type": "spatial",
    "bloom": "L1",
    "highYield": false,
    "diagramId": "cell",
    "source": "05 Slides (pp. 6, 20) · 05 Key Notes (p. 1)",
    "prompt": "Spatial Localization: Click the organelle where the TCA cycle, pyruvate dehydrogenase, β-oxidation, and oxidative phosphorylation occur, then state where glycolysis takes place.",
    "targetIds": [
      "mito"
    ],
    "whyPlaceholder": "Contrast mitochondrial pathways with where glycolysis occurs and why compartmentalization matters...",
    "conceptUnits": [
      {
        "id": "cytosol",
        "label": "Glycolysis occurs in the cytosol (enabling anaerobic ATP production in RBCs without mitochondria)",
        "groups": [
          [
            "cytosol",
            "cytoplasm"
          ],
          [
            "glycolysis",
            "anaerobic",
            "rbc",
            "red blood"
          ]
        ]
      },
      {
        "id": "matrix_imm",
        "label": "TCA/β-oxidation occur in mitochondrial matrix; ETC/ATP synthase sit on inner mitochondrial membrane",
        "groups": [
          [
            "matrix",
            "inner membrane",
            "cristae"
          ],
          [
            "tca",
            "krebs",
            "etc",
            "atp synthase",
            "beta-oxidation"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Target: Mitochondrion. Glycolysis occurs in the cytosol, whereas pyruvate dehydrogenase, TCA cycle, and β-oxidation occur in the mitochondrial matrix, and the ETC/ATP synthase reside on the inner mitochondrial membrane.",
      "mechanism": "Separating cytosolic glycolysis/fatty acid synthesis from mitochondrial β-oxidation/TCA allows independent redox ratios (NADPH vs NADH) and prevents futile cycling.",
      "clinical": "Mature erythrocytes lack mitochondria and rely 100% on cytosolic glycolysis (yielding lactate) for ATP."
    }
  },
  {
    "id": "q_l5_var_reg_fb",
    "topicId": "L5",
    "mode": "drill",
    "type": "fill_blank",
    "bloom": "L2",
    "highYield": false,
    "source": "05 Slides (pp. 7, 23) · 05 Key Notes (p. 1)",
    "prompt": "Targeted Blank: Identify the key committed/rate-limiting enzymes and allosteric regulators of central carbon metabolism.",
    "blanks": [
      {
        "id": "b1",
        "before": "The major committed, rate-limiting enzyme of glycolysis is",
        "after": ", which is allosterically activated by AMP and fructose-2,6-bisphosphate.",
        "answers": [
          "pfk-1",
          "pfk1",
          "phosphofructokinase-1",
          "phosphofructokinase 1",
          "pfk"
        ]
      },
      {
        "id": "b2",
        "before": "Under anaerobic conditions, lactate dehydrogenase regenerates",
        "after": "from NADH so glycolysis can continue.",
        "answers": [
          "nad+",
          "nad",
          "nad plus"
        ]
      },
      {
        "id": "b3",
        "before": "Each turn of the TCA cycle (per Acetyl-CoA) yields 3 NADH, 1 FADH2, 2 CO2, and 1",
        "after": "(or ATP) via substrate-level phosphorylation.",
        "answers": [
          "gtp",
          "gtp/atp",
          "atp"
        ]
      }
    ],
    "conceptUnits": [],
    "misconceptions": [],
    "model": {
      "core": "PFK-1 is the primary committed rate-limiting step of glycolysis (inhibited by ATP/citrate, activated by AMP/F-2,6-BP). Lactate dehydrogenase regenerates NAD+ for GAPDH under hypoxia. One TCA turn yields 3 NADH, 1 FADH2, 1 GTP, and 2 CO2.",
      "mechanism": "Without NAD+ regeneration via fermentation, GAPDH stalls and cytosolic ATP generation halts immediately.",
      "clinical": "Tumor cells often upregulate aerobic glycolysis (Warburg effect) to supply biosynthetic intermediates alongside ATP."
    }
  },
  {
    "id": "q_l6_var_dka_saq",
    "topicId": "L6",
    "mode": "apply",
    "type": "free_recall",
    "bloom": "L4",
    "isSaq": true,
    "highYield": true,
    "prereqId": "c_l5_metab",
    "source": "06 Slides (pp. 28, 30) · 06 Key Notes (p. 2)",
    "prompt": "CLINICAL SAQ (Analysis): An untreated Type 1 diabetes patient presents with blood glucose 26 mmol/L, fruity breath, rapid deep breathing, and pH 7.18. (1) Explain why low insulin / high glucagon drives massive hepatic ketogenesis despite hyperglycemia. (2) Name the three ketone bodies and state which causes fruity breath. (3) Explain why the liver cannot oxidize the ketone bodies it produces.",
    "placeholder": "Link insulin deficiency → lipolysis → β-oxidation → Acetyl-CoA overload / OAA depletion → ketone bodies → lack of thiophorase...",
    "conceptUnits": [
      {
        "id": "lipolysis",
        "label": "Insulin deficiency unleashes adipose lipolysis → massive free fatty acid delivery & hepatic β-oxidation → excess Acetyl-CoA",
        "groups": [
          [
            "lipolysis",
            "free fatty acid",
            "ffa",
            "beta-oxidation",
            "β-oxidation"
          ],
          [
            "acetyl-coa",
            "acetyl coa",
            "excess",
            "overload"
          ]
        ]
      },
      {
        "id": "oaa",
        "label": "Oxaloacetate (OAA) is diverted to gluconeogenesis, limiting TCA cycle entry and shunting Acetyl-CoA to ketogenesis",
        "groups": [
          [
            "oxaloacetate",
            "oaa",
            "gluconeogenesis",
            "tca"
          ]
        ]
      },
      {
        "id": "three_kb",
        "label": "Names acetoacetate, β-hydroxybutyrate, and acetone (volatile acetone causes fruity breath)",
        "groups": [
          [
            "acetoacetate"
          ],
          [
            "hydroxybutyrate",
            "beta-hydroxybutyrate",
            "β-hydroxybutyrate"
          ],
          [
            "acetone",
            "fruity"
          ]
        ]
      },
      {
        "id": "thiophorase",
        "label": "Liver lacks succinyl-CoA:acetoacetate CoA transferase (thiophorase / SCOT), reserving ketones for brain/heart/muscle",
        "groups": [
          [
            "thiophorase",
            "scot",
            "coa transferase",
            "lacks",
            "cannot use"
          ]
        ]
      }
    ],
    "misconceptions": [
      {
        "regex": {},
        "warning": "Acetone is not a fuel",
        "whyWrong": "Acetoacetate and β-hydroxybutyrate are oxidized by extrahepatic tissues for energy; acetone is a non-metabolizable spontaneous decarboxylation byproduct exhaled in breath."
      }
    ],
    "model": {
      "core": "(1) Absent insulin + high glucagon activates hormone-sensitive lipase in adipose tissue, flooding the liver with FFAs for β-oxidation. High NADH and diversion of OAA into gluconeogenesis stall the TCA cycle, shunting excess Acetyl-CoA into ketogenesis. (2) Acetoacetate, β-hydroxybutyrate, and acetone (volatile acetone causes fruity breath). (3) Hepatocytes lack succinyl-CoA:acetoacetate CoA transferase (thiophorase/SCOT), ensuring ketones are exported to brain, heart, and skeletal muscle.",
      "mechanism": "Acetoacetate and β-hydroxybutyrate are moderately strong organic acids that dissociate at blood pH, consuming HCO3- and producing high-anion-gap metabolic acidosis with compensatory Kussmaul hyperventilation.",
      "clinical": "Treatment requires IV fluids, insulin (to halt lipolysis/ketogenesis), and careful K+ monitoring."
    },
    "followUp": "Why does insulin administration rapidly lower serum potassium (K+) during DKA treatment?"
  },
  {
    "id": "q_l6_var_chylo_spatial",
    "topicId": "L6",
    "mode": "drill",
    "type": "spatial",
    "bloom": "L2",
    "highYield": true,
    "diagramId": "lipoproteins",
    "source": "06 Slides (pp. 19, 20) · 06 Key Notes (p. 2)",
    "prompt": "Spatial Selection: Click the TWO largest, most triglyceride-rich lipoproteins responsible for transporting (a) dietary triglycerides from the intestine and (b) endogenous hepatic triglycerides from the liver, then explain how capillary lipoprotein lipase (LPL) acts on both.",
    "targetIds": [
      "chylomicron",
      "vldl"
    ],
    "whyPlaceholder": "Explain dietary (intestine) vs. endogenous (liver) TG transport and the role of LPL & ApoC-II...",
    "conceptUnits": [
      {
        "id": "origin",
        "label": "Chylomicrons carry dietary TG from intestine (via lymph); VLDL carries endogenous TG from liver",
        "groups": [
          [
            "chylomicron",
            "intestine",
            "dietary",
            "lymph"
          ],
          [
            "vldl",
            "liver",
            "hepatic",
            "endogenous"
          ]
        ]
      },
      {
        "id": "lpl",
        "label": "Capillary lipoprotein lipase (LPL, activated by ApoC-II) hydrolyzes core TG into FFAs for adipose/muscle uptake",
        "groups": [
          [
            "lpl",
            "lipoprotein lipase",
            "apoc",
            "apo c"
          ],
          [
            "hydrolyze",
            "triglyceride",
            "fatty acid",
            "adipose",
            "muscle"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Targets: Chylomicron (largest, dietary TG from enterocytes via lacteals/lymph) and VLDL (second largest, endogenous TG synthesized by liver). Capillary endothelium-bound LPL (activated by ApoC-II) hydrolyzes their core triglycerides to free fatty acids for storage in adipose or oxidation in muscle.",
      "mechanism": "As TG is stripped away, VLDL shrinks into IDL and then cholesterol-rich LDL.",
      "clinical": "Congenital LPL or ApoC-II deficiency causes severe hypertriglyceridemia (>1000 mg/dL), milky lipemic plasma, eruptive xanthomas, and acute pancreatitis."
    }
  },
  {
    "id": "q_l7_var_fluid_saq",
    "topicId": "L7",
    "mode": "apply",
    "type": "free_recall",
    "bloom": "L4",
    "isSaq": true,
    "highYield": true,
    "source": "07 Slides (p. 26) · 07 Key Notes (pp. 1, 2)",
    "prompt": "MECHANISTIC SAQ (Analysis): Explain how (1) fatty acyl chain length and cis-unsaturation, and (2) cholesterol's dual temperature-dependent buffering effect regulate plasma membrane fluidity. Predict what happens to membrane fluidity if an organism shifts from 37°C to 15°C and how cells adapt.",
    "placeholder": "Cover chain length/van der Waals, cis double-bond kinks, cholesterol at high vs. low temp, and homeoviscous adaptation...",
    "conceptUnits": [
      {
        "id": "chains",
        "label": "Shorter chains and cis-unsaturated double bonds (kinks) reduce tight van der Waals packing → increase fluidity",
        "groups": [
          [
            "short",
            "cis",
            "unsaturated",
            "kink",
            "double bond"
          ],
          [
            "packing",
            "van der waals",
            "fluid",
            "fluidity"
          ]
        ]
      },
      {
        "id": "chol_high",
        "label": "At HIGH temperatures, rigid steroid ring of cholesterol restrains phospholipid movement (reduces excessive fluidity)",
        "groups": [
          [
            "high temp",
            "warm",
            "37",
            "restrain",
            "restrict",
            "decrease fluidity",
            "rigid"
          ]
        ]
      },
      {
        "id": "chol_low",
        "label": "At LOW temperatures, cholesterol intercalates between acyl tails to prevent tight crystallization/solidification (increases fluidity)",
        "groups": [
          [
            "low temp",
            "cold",
            "crystal",
            "solid",
            "pack",
            "prevent",
            "increase fluidity"
          ]
        ]
      },
      {
        "id": "adapt",
        "label": "Cold shift decreases fluidity → cells adapt by incorporating more unsaturated / shorter-chain fatty acids",
        "groups": [
          [
            "cold",
            "15",
            "decrease fluidity"
          ],
          [
            "desaturase",
            "unsaturated",
            "shorter",
            "adapt"
          ]
        ]
      }
    ],
    "misconceptions": [
      {
        "regex": {},
        "warning": "One-sided view of cholesterol",
        "whyWrong": "Cholesterol is a bidirectional fluidity BUFFER: it decreases fluidity at high temperatures and prevents solidification (increases fluidity) at low temperatures."
      }
    ],
    "model": {
      "core": "(1) Shorter acyl chains and cis double bonds introduce permanent kinks that disrupt tight van der Waals packing, increasing fluidity; long saturated tails pack tightly and decrease fluidity. (2) Cholesterol acts as a fluidity buffer: at high temperatures its rigid planar steroid ring restricts phospholipid lateral motion, whereas at low temperatures it wedges between tails to prevent tight crystalline gel packing. (3) Shifting from 37°C to 15°C reduces thermal motion (less fluid); cells adapt by upregulating fatty acid desaturases and incorporating shorter, cis-unsaturated chains.",
      "mechanism": "Maintaining optimal liquid-crystalline fluidity is essential for membrane protein diffusion, receptor clustering, endocytosis, and ion transporter conformational changes.",
      "clinical": "Membrane lipid rafts enriched in cholesterol and sphingolipids serve as signaling platforms for immune receptors and viral entry/budding."
    }
  },
  {
    "id": "q_l7_var_ers_cmp",
    "topicId": "L7",
    "mode": "drill",
    "type": "compare",
    "bloom": "L2",
    "highYield": true,
    "source": "07 Slides (p. 43) · 07 Key Notes (p. 3)",
    "prompt": "Compare Rough Endoplasmic Reticulum (RER) vs. Smooth Endoplasmic Reticulum (SER) in ultrastructure, biochemical functions, and signature cell types.",
    "pairA": "Rough ER (RER)",
    "pairB": "Smooth ER (SER)",
    "fields": [
      {
        "key": "morph",
        "label": "Ultrastructure & Ribosomes",
        "placeholderA": "Flattened cisternae studded with...",
        "placeholderB": "Interconnected tubules lacking..."
      },
      {
        "key": "func",
        "label": "Core Biochemical Functions",
        "placeholderA": "Secretory/membrane protein synthesis & N-glycosylation...",
        "placeholderB": "Lipid/steroid synthesis, Ca2+ storage, CYP450 detox..."
      },
      {
        "key": "cells",
        "label": "Prominent Cell Types",
        "placeholderA": "Plasma cells, pancreatic acinar cells...",
        "placeholderB": "Hepatocytes, Leydig/adrenal cortex, myocytes (SR)..."
      }
    ],
    "conceptUnits": [
      {
        "id": "rer_fn",
        "label": "RER has membrane-bound ribosomes for secretory/transmembrane/lysosomal protein synthesis, folding, and N-linked glycosylation",
        "groups": [
          [
            "ribosome",
            "cisternae"
          ],
          [
            "secretory",
            "membrane protein",
            "lysosom",
            "glycosylation",
            "folding"
          ]
        ]
      },
      {
        "id": "ser_fn",
        "label": "SER lacks ribosomes; performs lipid/steroid synthesis, CYP450 drug detoxification, glucose-6-phosphatase, and Ca2+ storage",
        "groups": [
          [
            "tubule",
            "no ribosome",
            "lack"
          ],
          [
            "lipid",
            "steroid",
            "detox",
            "cyp450",
            "calcium",
            "ca2+"
          ]
        ]
      },
      {
        "id": "cell_types",
        "label": "Gives matching specialized cells (plasma/pancreatic acinar for RER; hepatocytes/steroidogenic/muscle SR for SER)",
        "groups": [
          [
            "plasma cell",
            "pancrea",
            "goblet",
            "b cell"
          ],
          [
            "hepatocyte",
            "liver",
            "adrenal",
            "leydig",
            "muscle",
            "sarcoplasmic"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "RER consists of ribosome-studded flattened cisternae synthesizing secretory, integral membrane, and lysosomal proteins (with disulfide formation and N-linked glycosylation); abundant in plasma cells and pancreatic acinar cells. SER consists of ribosome-free tubular networks synthesizing phospholipids/steroids, detoxifying xenobiotics via CYP450, and sequestering Ca2+; abundant in hepatocytes, adrenal cortex/gonadal steroidogenic cells, and striated muscle (sarcoplasmic reticulum).",
      "mechanism": "Signal recognition particle (SRP) halts translation of proteins bearing an N-terminal signal peptide and docks the ribosome onto the RER translocon (Sec61).",
      "clinical": "Chronic phenobarbital or alcohol exposure induces hepatocyte SER proliferation and CYP450 enzymes, accelerating drug clearance (metabolic tolerance)."
    }
  },
  {
    "id": "q_l7_var_sec_spatial",
    "topicId": "L8",
    "mode": "apply",
    "type": "spatial",
    "bloom": "L3",
    "highYield": true,
    "diagramId": "cell",
    "source": "08 Slides (p. 14) · 08 Key Notes (p. 1)",
    "prompt": "Clinical Spatial Drill: In I-cell disease (mucolipidosis II), lysosomal hydrolases lack the mannose-6-phosphate (M6P) tag and are mistakenly secreted outside the cell. Click the TWO organelles where (1) M6P tagging normally occurs and (2) the enzymes fail to arrive, then explain the consequence.",
    "targetIds": [
      "golgi",
      "lyso"
    ],
    "whyPlaceholder": "Explain the role of cis-Golgi GlcNAc phosphotransferase, M6P receptors, and why substrates accumulate...",
    "conceptUnits": [
      {
        "id": "m6p_golgi",
        "label": "cis-Golgi adds Mannose-6-Phosphate (M6P) tag; trans-Golgi M6P receptors sort hydrolases into clathrin-coated vesicles to lysosomes",
        "groups": [
          [
            "golgi",
            "m6p",
            "mannose-6-phosphate",
            "mannose 6 phosphate"
          ],
          [
            "tag",
            "receptor",
            "sort",
            "vesicle"
          ]
        ]
      },
      {
        "id": "icell_effect",
        "label": "Without M6P, hydrolases enter default constitutive secretion → lysosomes lack enzymes and accumulate undigested inclusions",
        "groups": [
          [
            "secrete",
            "default",
            "extracellular"
          ],
          [
            "accumulat",
            "inclusion",
            "undigested",
            "lysosom"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Targets: Golgi (site of M6P tagging and sorting) and Lysosome (destination deprived of acid hydrolases). Without GlcNAc phosphotransferase in the cis-Golgi, hydrolases cannot receive the M6P tag, fail to bind trans-Golgi M6P receptors, and are secreted extracellularly by default.",
      "mechanism": "Lysosomes remain filled with undigested glycosaminoglycans and glycolipids, forming characteristic coarse cytoplasmic inclusion bodies ('I-cells').",
      "clinical": "Presents in infancy with coarse facial features, skeletal abnormalities (dysostosis multiplex), restricted joint mobility, and markedly elevated serum lysosomal enzymes."
    }
  },
  {
    "id": "q_l8_var_endo_seq",
    "topicId": "L8",
    "mode": "drill",
    "type": "sequence",
    "bloom": "L2",
    "highYield": true,
    "source": "08 Slides (p. 26) · 08 Key Notes (p. 2)",
    "prompt": "Sequence receptor-mediated endocytosis of LDL particles into a hepatocyte, AND explain how acidic endosomal pH enables receptor recycling.",
    "steps": [
      "LDL particle binds via ApoB-100 to cell-surface LDL receptors clustered in clathrin-coated pits.",
      "Adaptor proteins recruit clathrin triskelions to invaginate the pit, and dynamin GTPase pinches off the coated vesicle.",
      "The vesicle sheds its clathrin coat and fuses with an early endosome acidified (pH ~5.5–6.0) by V-type H+-ATPase.",
      "Acidic pH triggers LDL dissociation from its receptor: receptors recycle to the plasma membrane while LDL proceeds to lysosomes for cholesterol ester hydrolysis."
    ],
    "whyPlaceholder": "Explain the role of V-type H+-ATPase acidification in separating LDL from its receptor...",
    "conceptUnits": [
      {
        "id": "acid_pH",
        "label": "V-type H+-ATPase acidifies early endosome (pH ~5.5), inducing conformational change in LDL receptor to release LDL",
        "groups": [
          [
            "acid",
            "low ph",
            "h+-atpase",
            "proton pump",
            "5.5"
          ],
          [
            "release",
            "dissociat",
            "conformational",
            "unbind"
          ]
        ]
      },
      {
        "id": "recycle",
        "label": "Empty LDL receptors bud off and recycle to plasma membrane, while LDL is degraded in lysosomes",
        "groups": [
          [
            "recycle",
            "plasma membrane",
            "surface"
          ],
          [
            "lysosom",
            "degrad",
            "cholesterol"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "1. ApoB-100 binds LDL receptor in clathrin-coated pits. 2. Clathrin invaginates; dynamin pinches off vesicle. 3. Uncoating + fusion with acidified early endosome. 4. Low pH dissociates LDL (→ lysosome) while receptor recycles to surface.",
      "mechanism": "Endosomal acidification protonates histidine residues on the LDL receptor, causing its β-propeller domain to displace bound LDL so the receptor can be reused ~150 times.",
      "clinical": "PCSK9 inhibitors (evolocumab, alirocumab) prevent PCSK9 from targeting LDL receptors for lysosomal destruction, boosting surface receptor recycling and dramatically lowering plasma LDL."
    }
  },
  {
    "id": "q_l9_var_rep_cmp",
    "topicId": "L9",
    "mode": "drill",
    "type": "compare",
    "bloom": "L2",
    "highYield": true,
    "source": "09 Slides (pp. 20, 21) · 09 Key Notes (p. 2)",
    "prompt": "Compare Leading Strand vs. Lagging Strand synthesis at a eukaryotic replication fork.",
    "pairA": "Leading Strand",
    "pairB": "Lagging Strand",
    "fields": [
      {
        "key": "dir",
        "label": "Synthesis Direction & Continuity",
        "placeholderA": "5'→3' continuous toward fork...",
        "placeholderB": "5'→3' discontinuous away from fork..."
      },
      {
        "key": "primer",
        "label": "RNA Primer & Okazaki Requirement",
        "placeholderA": "Single primer at origin...",
        "placeholderB": "Multiple RNA primers + Okazaki fragments..."
      },
      {
        "key": "ligase",
        "label": "Processing Enzymes Required",
        "placeholderA": "Helicase, Pol ε...",
        "placeholderB": "Primase, Pol δ, RNase H/FEN1, DNA ligase..."
      }
    ],
    "conceptUnits": [
      {
        "id": "both53",
        "label": "BOTH strands are synthesized strictly 5'→3' by DNA polymerase (adding to free 3'-OH)",
        "groups": [
          [
            "5' to 3'",
            "5'->3'",
            "5'→3'",
            "5 to 3",
            "3'-oh",
            "3' oh"
          ]
        ]
      },
      {
        "id": "okazaki",
        "label": "Leading is continuous (one primer); lagging is discontinuous in Okazaki fragments requiring repeated RNA primers and DNA ligase sealing",
        "groups": [
          [
            "continuous",
            "single primer",
            "one primer"
          ],
          [
            "okazaki",
            "discontinuous",
            "multiple primer",
            "ligase"
          ]
        ]
      }
    ],
    "misconceptions": [
      {
        "regex": {},
        "warning": "Lagging strand direction error",
        "whyWrong": "NO DNA polymerase synthesizes 3'→5'. The lagging strand is STILL synthesized 5'→3', just in short discontinuous Okazaki fragments moving away from the fork."
      }
    ],
    "model": {
      "core": "Both strands are synthesized strictly 5'→3' (nucleophilic attack by free 3'-OH). The leading strand grows continuously toward the advancing fork from a single RNA primer. The lagging strand grows discontinuously away from the fork as Okazaki fragments, each requiring a new primase-made RNA primer, primer removal, gap filling, and phosphodiester sealing by DNA ligase.",
      "mechanism": "Telomerase (an RNA-dependent DNA polymerase / reverse transcriptase) solves the end-replication problem on lagging-strand 3' ends in stem/germ/cancer cells.",
      "clinical": "Topoisomerase II inhibitors (etoposide, doxorubicin) trap DNA cleavage complexes ahead of the fork, inducing lethal double-strand breaks in rapidly dividing tumor cells."
    }
  },
  {
    "id": "q_l10_var_rec_cmp",
    "topicId": "L10",
    "mode": "drill",
    "type": "compare",
    "bloom": "L2",
    "highYield": true,
    "source": "11 Slides (Cell V) (p. 34) · 11 Key Notes (Cell V) (p. 2)",
    "prompt": "Compare Receptor Tyrosine Kinases (RTKs, e.g., Insulin/EGF receptor) vs. Intracellular Nuclear Receptors (e.g., Cortisol/Estrogen receptor).",
    "pairA": "Receptor Tyrosine Kinases (RTKs)",
    "pairB": "Intracellular Nuclear Receptors",
    "fields": [
      {
        "key": "ligand",
        "label": "Ligand Polarity & Receptor Location",
        "placeholderA": "Hydrophilic peptide; plasma membrane...",
        "placeholderB": "Lipophilic steroid/thyroid; cytosol/nucleus..."
      },
      {
        "key": "mech",
        "label": "Activation & Signal Transduction",
        "placeholderA": "Dimerization, trans-autophosphorylation, Ras-MAPK...",
        "placeholderB": "HSP dissociation, dimerization, HRE DNA binding..."
      },
      {
        "key": "speed",
        "label": "Speed & Duration of Cellular Response",
        "placeholderA": "Seconds–minutes (enzyme phosphorylation)...",
        "placeholderB": "Hours–days (gene transcription/translation)..."
      }
    ],
    "conceptUnits": [
      {
        "id": "rtk_mech",
        "label": "RTKs bind hydrophilic ligands at cell surface → dimerize & trans-autophosphorylate tyrosines → recruit SH2 adaptors (Grb2/Sos → Ras → MAPK or PI3K/Akt)",
        "groups": [
          [
            "hydrophilic",
            "membrane",
            "surface"
          ],
          [
            "dimer",
            "autophosphoryl",
            "tyrosine",
            "sh2",
            "ras",
            "mapk",
            "pi3k"
          ]
        ]
      },
      {
        "id": "nuc_mech",
        "label": "Lipophilic steroids diffuse across membrane → bind cytosolic/nuclear receptor → release HSP → bind Hormone Response Elements (HRE) on DNA to alter transcription",
        "groups": [
          [
            "lipophilic",
            "hydrophobic",
            "steroid",
            "diffuse"
          ],
          [
            "dna",
            "transcription",
            "hre",
            "response element",
            "gene"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "RTKs bind hydrophilic peptide ligands (insulin, EGF) at the plasma membrane, triggering dimerization, cross-autophosphorylation on tyrosine residues, SH2-domain docking (Grb2-Sos → Ras → MAPK; PI3K → Akt), and rapid responses (seconds–minutes). Nuclear receptors bind lipophilic ligands (cortisol, estrogen, T3) inside the cell, shed chaperones (HSP90), dimerize, and bind DNA Hormone Response Elements (HREs) to regulate gene transcription (hours–days).",
      "mechanism": "Signal amplification through kinase cascades allows picomolar hormone concentrations to produce huge intracellular responses.",
      "clinical": "Gain-of-function RTK mutations (HER2 in breast cancer, EGFR in lung adenocarcinoma) are treated with monoclonal antibodies (trastuzumab) or tyrosine kinase inhibitors (osimertinib)."
    }
  },
  {
    "id": "q_l10_var_gq_saq",
    "topicId": "L10",
    "mode": "apply",
    "type": "free_recall",
    "bloom": "L4",
    "isSaq": true,
    "highYield": true,
    "source": "11 Slides (Cell V) (pp. 20, 39) · 11 Key Notes (Cell V) (p. 2)",
    "prompt": "MECHANISTIC SAQ (Analysis): Smooth muscle contraction in arterioles is triggered by α1-adrenergic Gq-coupled receptors. (1) Trace the pathway from Gq activation to increased cytosolic Ca2+ and PKC activation, naming the membrane lipid substrate and both second messengers. (2) Describe TWO distinct mechanisms cells use to terminate GPCR signaling so cells do not remain perpetually stimulated.",
    "placeholder": "Trace Gq → PLCβ → PIP2 → IP3 (ER Ca2+ release) + DAG (PKC activation); give 2 termination mechanisms (GTPase, GRK/β-arrestin, PDE, phosphatases)...",
    "conceptUnits": [
      {
        "id": "plc_pip2",
        "label": "Gαq-GTP activates Phospholipase C-β (PLCβ), which cleaves membrane PIP2 into IP3 and DAG",
        "groups": [
          [
            "plc",
            "phospholipase c"
          ],
          [
            "pip2"
          ],
          [
            "ip3"
          ],
          [
            "dag",
            "diacylglycerol"
          ]
        ]
      },
      {
        "id": "ip3_dag",
        "label": "Water-soluble IP3 opens ER Ca2+ channels (raising cytosolic Ca2+); membrane-bound DAG + Ca2+ activate Protein Kinase C (PKC)",
        "groups": [
          [
            "ip3",
            "er",
            "endoplasmic",
            "ca2+",
            "calcium"
          ],
          [
            "dag",
            "pkc",
            "protein kinase c"
          ]
        ]
      },
      {
        "id": "term",
        "label": "Gives 2+ valid termination mechanisms: intrinsic Gα GTPase (RGS-accelerated), GRK phosphorylation + β-arrestin desensitization/internalization, Ca2+ SERCA reuptake, or phosphatases",
        "groups": [
          [
            "gtpase",
            "rgs",
            "arrestin",
            "grk",
            "internaliz",
            "phosphatase",
            "serca",
            "desensitiz"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "(1) α1-GPCR activates Gαq-GTP → activates Phospholipase C-β (PLCβ) → hydrolyzes membrane PIP2 into water-soluble IP3 and membrane-resident DAG. IP3 diffuses to the ER/SR and opens IP3-gated Ca2+ channels, flooding cytosol with Ca2+ (driving Ca2+-calmodulin → MLCK contraction); DAG + Ca2+ co-activate Protein Kinase C (PKC). (2) Termination mechanisms include: (a) intrinsic Gα GTPase hydrolysis of GTP→GDP (accelerated by RGS proteins); (b) GPCR kinase (GRK) phosphorylation and β-arrestin binding, causing receptor desensitization and clathrin-mediated internalization; (c) SERCA/PMCA Ca2+ pumps and protein phosphatases.",
      "mechanism": "Dual second messengers (IP3 + DAG) bifurcate a single receptor event into both rapid Ca2+ mobilization and sustained PKC phosphorylation.",
      "clinical": "α1-antagonists (prazosin, tamsulosin) block this Gq pathway to relax vascular or prostatic smooth muscle."
    }
  },
  {
    "id": "q_l11_var_vit_cmp",
    "topicId": "L11",
    "mode": "drill",
    "type": "compare",
    "bloom": "L2",
    "highYield": true,
    "source": "10 Slides (Minerals & Vitamins) (pp. 11, 34) · 10 Key Notes (Minerals & Vitamins) (p. 1)",
    "prompt": "Compare Fat-Soluble Vitamins (A, D, E, K) vs. Water-Soluble Vitamins (B-complex, C) in absorption, storage, toxicity risk, and deficiency speed.",
    "pairA": "Fat-Soluble (A, D, E, K)",
    "pairB": "Water-Soluble (B-complex, C)",
    "fields": [
      {
        "key": "abs",
        "label": "Intestinal Absorption & Transport",
        "placeholderA": "Requires bile salts/micelles & chylomicrons...",
        "placeholderB": "Direct portal blood absorption..."
      },
      {
        "key": "store",
        "label": "Body Storage & Toxicity Risk",
        "placeholderA": "Stored in liver/adipose; high hypervitaminosis risk...",
        "placeholderB": "Minimal storage (except B12); excreted in urine..."
      },
      {
        "key": "def",
        "label": "Clinical Context of Deficiency",
        "placeholderA": "Fat malabsorption (celiac, biliary obstruction, CF)...",
        "placeholderB": "Poor dietary intake, alcoholism, rapid depletion..."
      }
    ],
    "conceptUnits": [
      {
        "id": "fat_abs",
        "label": "Fat-soluble require bile salts, micelles, and chylomicron lymph transport; stored in liver/adipose → higher toxicity risk (esp. A & D)",
        "groups": [
          [
            "bile",
            "micelle",
            "chylomicron",
            "malabsorption"
          ],
          [
            "liver",
            "adipose",
            "toxic",
            "hypervitaminosis"
          ]
        ]
      },
      {
        "id": "water_abs",
        "label": "Water-soluble absorb directly into portal blood, excrete excess in urine (low toxicity), deplete quickly EXCEPT Vitamin B12 (years of hepatic stores)",
        "groups": [
          [
            "urine",
            "excret",
            "portal",
            "rapid",
            "quick"
          ],
          [
            "b12",
            "cobalamin",
            "exception",
            "liver"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Fat-soluble vitamins (A, D, E, K) require bile salts/pancreatic lipase/micelles for absorption into chylomicrons, are stored in liver and adipose tissue (so hypervitaminosis A/D toxicity is a real hazard), and become deficient in fat malabsorption (cystic fibrosis, celiac disease, cholestasis). Water-soluble vitamins (B1–B12, C) enter portal blood directly, are renally excreted in excess (minimal toxicity), and deplete rapidly—with the major exception of Vitamin B12 (3–5 years of liver stores).",
      "mechanism": "Most B vitamins serve as precursors for enzymatic cofactors (e.g., B1→TPP, B2→FAD, B3→NAD+, B6→PLP), while fat-soluble vitamins act as hormones (D), visual pigments (A), antioxidants (E), or γ-carboxylation cofactors (K).",
      "clinical": "Patients with obstructive jaundice or chronic pancreatitis require monitoring for vitamin K deficiency (prolonged PT/INR) and vitamin D deficiency (osteomalacia)."
    }
  },
  {
    "id": "q_l11_var_min_fb",
    "topicId": "L11",
    "mode": "drill",
    "type": "fill_blank",
    "bloom": "L1",
    "highYield": true,
    "source": "10 Slides (Minerals & Vitamins) (pp. 18, 23) · 10 Key Notes (Minerals & Vitamins) (p. 2)",
    "prompt": "Targeted Blank: Recall the iron-regulatory hormone, vitamin K clotting factors, and classic trace-element deficiency syndromes.",
    "blanks": [
      {
        "id": "b1",
        "before": "The hepatic peptide hormone",
        "after": "degrades ferroportin on enterocytes and macrophages to decrease plasma iron during inflammation or iron overload.",
        "answers": [
          "hepcidin"
        ]
      },
      {
        "id": "b2",
        "before": "Vitamin K is an essential cofactor for γ-carboxylation of glutamate residues on clotting factors II, VII, IX, and",
        "after": "(plus Proteins C and S).",
        "answers": [
          "x",
          "10",
          "factor x",
          "factor 10"
        ]
      },
      {
        "id": "b3",
        "before": "Severe thiamine (Vitamin B1) deficiency in chronic alcoholism causes",
        "after": "encephalopathy (triad: confusion, ophthalmoplegia, ataxia), which can be precipitated by giving IV glucose before thiamine.",
        "answers": [
          "wernicke",
          "wernicke's",
          "wernicke-korsakoff"
        ]
      }
    ],
    "conceptUnits": [],
    "misconceptions": [],
    "model": {
      "core": "Hepcidin internalizes/degrades ferroportin (explaining anemia of chronic disease); Vitamin K γ-carboxylates Factors II, VII, IX, X (and Proteins C & S) for Ca2+ binding on platelet phospholipids; Thiamine (B1) deficiency causes Wernicke encephalopathy (and wet/dry beriberi).",
      "mechanism": "Giving IV dextrose before thiamine depletes residual TPP via pyruvate dehydrogenase, acutely worsening neuronal ATP starvation in mammillary bodies.",
      "clinical": "Always administer IV thiamine BEFORE glucose in malnourished or alcoholic patients presenting with altered mental status."
    }
  },
  {
    "id": "q_l12_var_neut_seq",
    "topicId": "L12",
    "mode": "drill",
    "type": "sequence",
    "bloom": "L2",
    "highYield": true,
    "source": "12 Slides (Hematology & Immunology) (pp. 20, 29) · 12 Key Notes (pp. 3, 4)",
    "prompt": "Sequence the four steps of neutrophil extravasation from blood vessel to infected tissue, AND explain the genetic defect in Leukocyte Adhesion Deficiency (LAD-1).",
    "steps": [
      "Margination & Rolling: Endothelial P- and E-selectins transiently bind sialyl-Lewis X glycoproteins on neutrophils.",
      "Activation: Tissue chemokines activate neutrophil surface integrins (e.g., LFA-1 / CD18) from low- to high-affinity state.",
      "Firm Adhesion: Activated neutrophil integrins bind tightly to endothelial ICAM-1 / VCAM-1, arresting rolling.",
      "Diapedesis (Transmigration) & Chemotaxis: Neutrophils squeeze between endothelial junctions (via PECAM-1) and migrate along chemokine/C5a gradients to phagocytose pathogens."
    ],
    "whyPlaceholder": "Explain what fails in Leukocyte Adhesion Deficiency (CD18 integrin defect) and its hallmark clinical sign...",
    "conceptUnits": [
      {
        "id": "lad_defect",
        "label": "LAD-1 is a defect in CD18 (β2-integrin subunit) → neutrophils cannot firmly adhere/extravasate into tissues",
        "groups": [
          [
            "integrin",
            "cd18",
            "lfa-1",
            "adhesion"
          ],
          [
            "cannot",
            "fail",
            "defect",
            "extravasat"
          ]
        ]
      },
      {
        "id": "lad_clin",
        "label": "Presents with recurrent bacterial infections WITHOUT pus formation, delayed umbilical cord separation, and marked blood neutrophilia",
        "groups": [
          [
            "no pus",
            "absent pus",
            "without pus",
            "umbilical",
            "neutrophilia"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "1. Rolling (Selectins ↔ Sialyl-Lewis X). 2. Integrin activation (chemokines). 3. Firm adhesion (Integrins/LFA-1 ↔ ICAM-1). 4. Diapedesis (PECAM-1) & chemotaxis (IL-8, C5a, LTB4).",
      "mechanism": "In LAD-1, defective CD18 β2-integrins abolish firm adhesion, trapping neutrophils in the bloodstream (high WBC count) while leaving infected tissues devoid of neutrophils (no pus).",
      "clinical": "Compare with Chronic Granulomatous Disease (NADPH oxidase defect), where neutrophils DO reach tissues and form pus/granulomas but fail to generate reactive oxygen species (respiratory burst) against catalase-positive organisms."
    }
  },
  {
    "id": "q_l12_var_buffy_spatial",
    "topicId": "L12",
    "mode": "apply",
    "type": "spatial",
    "bloom": "L3",
    "highYield": true,
    "diagramId": "blood",
    "source": "12 Slides (Hematology & Immunology) (pp. 6, 12) · 12 Key Notes (p. 1)",
    "prompt": "Clinical Spatial Drill: A patient with acute myeloid leukemia (WBC 180 × 10^9/L) and severe anemia (Hb 6.8 g/dL) has whole blood centrifuged. Click the layer that will be ABNORMALLY THICKENED and the layer that will be MARKEDLY REDUCED, then explain the difference between plasma and serum.",
    "targetIds": [
      "buffy",
      "rbc"
    ],
    "whyPlaceholder": "Identify what occupies Layer B vs. Layer C and distinguish plasma from serum...",
    "conceptUnits": [
      {
        "id": "layers",
        "label": "Layer B (buffy coat = WBCs + platelets) thickens in leukemia; Layer C (packed RBCs / hematocrit) shrinks in anemia",
        "groups": [
          [
            "buffy",
            "wbc",
            "leukocyte",
            "platelet"
          ],
          [
            "rbc",
            "hematocrit",
            "erythrocyte",
            "anemia"
          ]
        ]
      },
      {
        "id": "plasma_serum",
        "label": "Plasma contains clotting factors (including fibrinogen); serum is plasma MINUS clotting factors after coagulation",
        "groups": [
          [
            "plasma",
            "fibrinogen",
            "clotting factor"
          ],
          [
            "serum",
            "without",
            "lacks",
            "minus",
            "clot"
          ]
        ]
      }
    ],
    "misconceptions": [],
    "model": {
      "core": "Targets: Layer B (buffy coat — WBCs & platelets, markedly expanded in hyperleukocytosis) and Layer C (packed RBCs / hematocrit — markedly reduced in anemia). Plasma is the liquid supernatant of anticoagulated blood retaining fibrinogen and clotting factors; serum is the fluid remaining after blood clots (lacks fibrinogen/clotting factors).",
      "mechanism": "Normal hematocrit is ~40–50% in adult males and ~36–44% in adult females; the buffy coat is normally <1%.",
      "clinical": "Polycythemia vera expands Layer C (>55%), increasing blood viscosity and thrombosis risk."
    }
  }
];
export const EXTRA_SAQ_ITEMS = [
    {
      id: 'pp_2021_q1_cori',
      topicId: 'L5',
      mode: 'drill',
      type: 'free_recall',
      isSaq: true,
      highYield: false,
      ppYears: ['20-21 Q1'],
      source: '2020-21 Part B Q1 (10 marks) · 05 Slides (Bioenergetics)',
      prompt: 'Explain how lactate acidosis can be developed in muscles and why it can be prevented by the Cori cycle. (10 marks)',
      saqStem: 'Part B · Question 1 (10 marks)',
      saqParts: [
        { key: 'a', label: 'Mechanism of lactate acidosis in skeletal muscle', marks: 5, placeholder: 'Anaerobic glycolysis during intense exercise: O2 deficit -> ETC stalls -> NADH accumulates -> LDH reduces pyruvate to lactate to regenerate NAD+...' },
        { key: 'b', label: 'How the Cori cycle prevents systemic lactate acidosis', marks: 5, placeholder: 'Lactate enters blood -> liver takes up lactate -> LDH oxidizes lactate to pyruvate -> hepatic gluconeogenesis -> glucose returns to muscle...' }
      ],
      conceptUnits: [
        { id: 'anaerobic', label: 'O2 limitation / anaerobic glycolysis in muscle produces lactate from pyruvate via LDH', groups: [['lactate', 'lactic acid'], ['pyruvate', 'glycolysis'], ['oxygen', 'anaerobic', 'hypoxia', 'ldh', 'lactate dehydrogenase']] },
        { id: 'nad_regen', label: 'Reduction of pyruvate to lactate regenerates NAD+ to keep glycolysis (GAPDH) running', groups: [['nad+', 'nad'], ['nadh', 'regenerate', 'oxidize']] },
        { id: 'acidosis', label: 'Accumulation of lactic acid lowers blood/muscle pH (H+ release)', groups: [['acidosis', 'ph', 'h+', 'proton', 'acid']] },
        { id: 'cori_liver', label: 'Cori cycle: lactate travels via blood to liver for gluconeogenesis back to glucose', groups: [['liver', 'hepatic'], ['gluconeogenesis', 'glucose'], ['blood', 'cori']] }
      ],
      misconceptions: [],
      model: {
        core: '(a) During intense exercise, O2 delivery lags behind ATP demand so the ETC stalls and NADH accumulates; muscle LDH reduces pyruvate to lactate to regenerate NAD+ for glycolysis, and excess H+/lactate lowers pH (lactic acidosis). (b) In the Cori cycle, lactate is exported into blood to the liver, oxidized back to pyruvate, converted to glucose via gluconeogenesis (costing 6 ATP), and returned to muscle.',
        mechanism: 'Intense contraction → O2 deficit → ETC/NADH backup → LDH converts Pyruvate + NADH + H+ → Lactate + NAD+ → Lactate exported to blood → Liver converts Lactate → Pyruvate → Glucose (gluconeogenesis) → Glucose returns to muscle.',
        clinical: 'The Cori cycle clears circulating lactate at the energetic expense of hepatic ATP (6 ATP per glucose formed vs 2 ATP gained in muscle).'
      }
    },
    {
      id: 'pp_2021_q2_leading',
      topicId: 'L9',
      mode: 'drill',
      type: 'free_recall',
      isSaq: true,
      highYield: true,
      ppYears: ['20-21 Q2'],
      source: '2020-21 Part B Q2 (10 marks) · 09 Slides (DNA Replication)',
      prompt: 'Briefly describe how the leading strand can be formed in the replication of prokaryotic DNA. (10 marks)',
      saqStem: 'Part B · Question 2 (10 marks)',
      saqParts: [
        { key: 'a', label: 'Origin recognition, unwinding & primer synthesis', marks: 4, placeholder: 'OriC, DnaA/helicase (DnaB), SSB proteins, topoisomerase/DNA gyrase, primase (RNA primer with free 3\'-OH)...' },
        { key: 'b', label: 'Continuous leading-strand elongation & primer replacement', marks: 6, placeholder: 'DNA polymerase III synthesizes 5\'->3\' continuously toward fork; DNA pol I removes RNA primer (5\'->3\' exonuclease) and fills gap; DNA ligase seals nick...' }
      ],
      conceptUnits: [
        { id: 'unwind', label: 'Helicase unwinds dsDNA at replication fork; SSB stabilizes ssDNA; DNA gyrase relieves supercoiling', groups: [['helicase', 'dna b', 'dnab'], ['ssb', 'single-stranded', 'gyrase', 'topoisomerase']] },
        { id: 'primer', label: 'Primase synthesizes a short RNA primer providing a free 3\'-OH group', groups: [['primase', 'rna primer', 'primer'], ["3'-oh", "3' oh", "3' end", 'hydroxyl']] },
        { id: 'pol3', label: 'DNA Polymerase III extends continuously in the 5\'→3\' direction toward the fork', groups: [['polymerase iii', 'pol iii', 'dna pol iii'], ["5' to 3'", "5'->3'", '5′→3′', 'continuous']] },
        { id: 'pol1_ligase', label: 'DNA Polymerase I removes RNA primer and fills DNA; DNA ligase seals phosphodiester nick', groups: [['polymerase i', 'pol i', 'dna pol i', 'exonuclease'], ['ligase', 'nick', 'phosphodiester']] }
      ],
      misconceptions: [],
      model: {
        core: 'At oriC, helicase unwinds the duplex (stabilized by SSB; supercoils relieved by DNA gyrase), primase lays an RNA primer with a free 3\'-OH, DNA Polymerase III synthesizes DNA continuously 5\'→3\' toward the replication fork, and DNA Polymerase I replaces the RNA primer with DNA before DNA ligase seals the nick.',
        mechanism: 'Helicase unwinds fork + Gyrase relieves torsion + SSB coats ssDNA → Primase adds RNA primer (free 3\'-OH) → DNA Pol III adds dNTPs 5\'→3\' continuously → DNA Pol I (5\'→3\' exonuclease) replaces RNA primer → DNA ligase seals nick.',
        clinical: 'Fluoroquinolones (e.g. ciprofloxacin) selectively inhibit bacterial DNA gyrase (topoisomerase II), blocking prokaryotic replication.'
      }
    },
    {
      id: 'pp_2021_q4_crossmatch',
      topicId: 'L12',
      mode: 'drill',
      type: 'free_recall',
      isSaq: true,
      highYield: true,
      ppYears: ['20-21 Q4'],
      source: '2020-21 Part B Q4 (10 marks) · 12 Slides (Hematology & Immunology)',
      prompt: 'Illustrate with specific examples how "cross matching" can prevent the occurrence of a blood transfusion reaction. (7 marks) What are the consequences of a blood transfusion reaction after receiving incompatible blood group? (3 marks)',
      saqStem: 'Part B · Question 4 (10 marks)',
      saqParts: [
        { key: 'a', label: '(a) How cross-matching prevents transfusion reactions (with specific ABO/Rh examples)', marks: 7, placeholder: 'Major cross-match mixes recipient serum + donor RBCs (and minor: donor serum + recipient RBCs); agglutination/hemolysis detects incompatibility, e.g. Group A recipient (anti-B) + Group B donor RBCs...' },
        { key: 'b', label: '(b) Consequences of receiving incompatible blood', marks: 3, placeholder: 'Intravascular hemolysis, free hemoglobin -> acute kidney injury/renal failure, fever/chills, shock/DIC...' }
      ],
      conceptUnits: [
        { id: 'crossmatch_def', label: 'Major cross-match mixes recipient serum/plasma with donor RBCs to check for agglutination', groups: [['recipient serum', 'recipient plasma', 'patient serum'], ['donor rbc', 'donor red', 'agglutination', 'clump']] },
        { id: 'abo_example', label: 'Specific ABO/Rh example (e.g. Group A recipient has anti-B antibodies that agglutinate Group B donor RBCs)', groups: [['anti-b', 'anti-a', 'anti-d', 'antibody', 'antibodies'], ['group a', 'group b', 'group o', 'rh', 'rhesus']] },
        { id: 'hemolysis', label: 'Incompatible transfusion causes complement-mediated RBC hemolysis (intravascular lysis)', groups: [['hemolysis', 'haemolysis', 'lysis', 'complement', 'rupture']] },
        { id: 'organ_conseq', label: 'Consequences: hemoglobinemia/hemoglobinuria, acute renal failure, hypotension/shock, DIC', groups: [['kidney', 'renal', 'shock', 'dic', 'coagulation', 'fever', 'hemoglobinuria', 'haemoglobinuria']] }
      ],
      misconceptions: [],
      model: {
        core: '(a) Major cross-matching mixes recipient serum with donor RBCs before transfusion; if recipient antibodies bind donor RBC antigens, visible agglutination/hemolysis warns of incompatibility (e.g., Group A recipient has anti-B IgM that agglutinates Group B donor RBCs, or Rh-negative sensitized recipient with anti-D agglutinates Rh+ RBCs). (b) Incompatible transfusion triggers complement-mediated intravascular hemolysis, fever/chills, hypotension/shock, DIC, and acute kidney injury from free hemoglobin.',
        mechanism: 'Recipient IgM/IgG binds donor RBC surface antigens → Complement cascade activated (MAC) → Intravascular hemolysis → Free Hb precipitates in renal tubules + cytokine storm → Acute renal failure, shock, and DIC.',
        clinical: 'Group O Rh-negative is the universal packed-RBC donor (lacks A, B, and D antigens), while Group AB Rh-positive is the universal RBC recipient (lacks anti-A, anti-B, and anti-D).'
      }
    },
    {
      id: 'pp_2021_q5_gibbs',
      topicId: 'L5',
      mode: 'drill',
      type: 'free_recall',
      isSaq: true,
      highYield: false,
      ppYears: ['20-21 Q5'],
      source: '2020-21 Part B Q5 (10 marks) · 05 Slides (Bioenergetics)',
      prompt: '(a) What is the relationship between a Gibbs free energy change and the spontaneity of a reaction? (1 mark) (b) What does it mean for a reaction to be spontaneous in biological thermodynamics? (1 mark) (c) Briefly describe four kinds of works that our body will require energy to perform. (8 marks)',
      saqStem: 'Part B · Question 5 (10 marks)',
      saqParts: [
        { key: 'a', label: '(a) Relationship between ΔG and spontaneity', marks: 1, placeholder: 'ΔG < 0 (exergonic) = spontaneous; ΔG > 0 (endergonic) = non-spontaneous; ΔG = 0 = equilibrium...' },
        { key: 'b', label: '(b) Meaning of "spontaneous" in biological thermodynamics', marks: 1, placeholder: 'Thermodynamically favorable (proceeds without net external energy input), though rate still depends on activation energy/enzymes...' },
        { key: 'c', label: '(c) Four kinds of biological work requiring energy', marks: 8, placeholder: '1. Chemical (biosynthesis)  2. Mechanical (muscle/motility)  3. Transport (active pumps)  4. Electrical / Heat / Bioluminescence...' }
      ],
      conceptUnits: [
        { id: 'dg_sign', label: 'ΔG < 0 (negative) is exergonic and spontaneous; ΔG > 0 is endergonic/non-spontaneous', groups: [['negative', '< 0', '<0', 'exergonic'], ['spontaneous', 'non-spontaneous', 'equilibrium']] },
        { id: 'spont_meaning', label: 'Spontaneous means thermodynamically favorable (does NOT imply fast rate; enzymes control kinetics)', groups: [['favorable', 'favourable', 'free energy', 'without'], ['rate', 'speed', 'activation energy', 'kinetic', 'favorable', 'favourable']] },
        { id: 'work_chem_mech', label: 'Chemical work (anabolic biosynthesis) and Mechanical work (muscle contraction/cytoskeletal movement)', groups: [['chemical', 'biosynthesis', 'synthesis'], ['mechanical', 'muscle', 'contraction', 'motility', 'cilia']] },
        { id: 'work_trans_elec', label: 'Transport work (active ion pumps like Na+/K+-ATPase) and Electrical/Osmotic/Thermal work', groups: [['transport', 'pump', 'gradient', 'osmotic'], ['electrical', 'nerve', 'potential', 'heat', 'thermal']] }
      ],
      misconceptions: [],
      model: {
        core: '(a) ΔG < 0 (exergonic) indicates a spontaneous reaction; ΔG > 0 (endergonic) is non-spontaneous; ΔG = 0 is equilibrium. (b) Spontaneous means thermodynamically favorable (releases free energy and can proceed without net energy input, though enzymes are still needed for rate). (c) Four types of biological work: (1) Chemical work (biosynthesis of macromolecules), (2) Mechanical work (muscle contraction, cilia/vesicle transport), (3) Active transport work (Na+/K+-ATPase against gradients), and (4) Electrical/Thermal work (membrane potentials, thermogenesis).',
        mechanism: 'ATP hydrolysis (ΔG°\' = −30.5 kJ/mol) couples exergonic phosphate transfer to drive endergonic chemical, mechanical, transport, and electrical work.',
        clinical: 'Note the exam distinction: ΔG predicts thermodynamic direction/spontaneity, NEVER reaction speed (which depends on Ea and enzyme catalysis).'
      }
    },
    {
      id: 'pp_2021_q6_glucuronide',
      topicId: 'L4',
      mode: 'drill',
      type: 'free_recall',
      isSaq: true,
      highYield: false,
      ppYears: ['20-21 Q6'],
      source: '2020-21 Part B Q6 (10 marks) · 04 Slides (Carbohydrates)',
      prompt: 'Explain why glucuronide formation is important in the detoxification of metabolic waste. (10 marks)',
      saqStem: 'Part B · Question 6 (10 marks)',
      saqParts: [
        { key: 'a', label: 'Biochemical mechanism of glucuronidation (UDP-glucuronate + UGT)', marks: 5, placeholder: 'Liver conjugates hydrophobic waste/drugs (bilirubin, steroids, xenobiotics) with polar glucuronic acid from UDP-glucuronate via UDP-glucuronosyltransferase...' },
        { key: 'b', label: 'Physiological importance for excretion & clinical relevance', marks: 5, placeholder: 'Dramatically increases water solubility -> excreted in bile/urine; prevents toxic accumulation (e.g. unconjugated bilirubin -> kernicterus)...' }
      ],
      conceptUnits: [
        { id: 'hydrophobic_target', label: 'Targets hydrophobic/lipophilic wastes and drugs (e.g. bilirubin, steroid hormones, xenobiotics)', groups: [['hydrophobic', 'lipophilic', 'nonpolar', 'bilirubin', 'drug', 'xenobiotic', 'steroid']] },
        { id: 'conjugation', label: 'Conjugates glucuronic acid (from UDP-glucuronate) in the liver via UGT', groups: [['glucuronic', 'glucuronate', 'udp-glucuronate', 'conjugat', 'ugt', 'transferase']] },
        { id: 'solubility', label: 'Adds polar/ionized carboxyl & hydroxyl groups to increase water solubility', groups: [['water-soluble', 'water soluble', 'solubility', 'hydrophilic', 'polar']] },
        { id: 'excretion', label: 'Enables excretion in bile or urine, preventing toxicity (e.g. bilirubin/kernicterus)', groups: [['excret', 'bile', 'urine', 'kidney', 'kernicterus', 'jaundice']] }
      ],
      misconceptions: [],
      model: {
        core: 'Many metabolic wastes (unconjugated bilirubin, steroid hormones) and drugs are hydrophobic and cannot be excreted efficiently in urine or bile. Hepatic UDP-glucuronosyltransferases conjugate them to polar glucuronic acid (donated by UDP-glucuronate), converting them into water-soluble glucuronides for biliary or renal excretion.',
        mechanism: 'Lipophilic waste (e.g. unconjugated bilirubin) + UDP-glucuronate → UGT in hepatocyte sER → Water-soluble bilirubin diglucuronide → Secreted into bile / filtered in urine.',
        clinical: 'Impaired glucuronidation (e.g. neonatal UGT immaturity or Gilbert/Crigler-Najjar syndrome) causes unconjugated hyperbilirubinemia, risking kernicterus (brain toxicity).'
      }
    },
    {
      id: 'pp_2223_q2_chol',
      topicId: 'L6',
      mode: 'drill',
      type: 'free_recall',
      isSaq: true,
      highYield: true,
      ppYears: ['22-23 Q2'],
      source: '2022-23 Part B Q2 (10 marks) · 06 Slides (Lipids)',
      prompt: 'The cholesterol molecules are very hydrophobic so we need a specific shuttle system to transport them via the bloodstream.\n(a) Which enzyme is primarily responsible for esterification of cholesterol in liver? (2 marks)\n(b) Compare the properties of chylomicron and high-density lipoprotein. (4 marks)\n(c) Describe the consequences of familial hypercholesterolemia. (4 marks)',
      saqStem: 'The cholesterol molecules are very hydrophobic so we need a specific shuttle system to transport them via the bloodstream.',
      saqParts: [
        { key: 'a', label: '(a) Enzyme primarily responsible for cholesterol esterification in liver', marks: 2, placeholder: 'Name ACAT (Acyl-CoA:cholesterol acyltransferase) vs plasma LCAT...' },
        { key: 'b', label: '(b) Compare properties of chylomicron vs. HDL', marks: 4, placeholder: 'Size, density, lipid:protein ratio, main cargo (dietary TAG vs reverse cholesterol), apolipoproteins...' },
        { key: 'c', label: '(c) Consequences of familial hypercholesterolemia', marks: 4, placeholder: 'Defective LDL receptors -> high plasma LDL-cholesterol -> xanthomas, atherosclerosis, premature CAD/MI...' }
      ],
      conceptUnits: [
        { id: 'acat', label: '(a) ACAT (acyl-CoA:cholesterol acyltransferase) esterifies cholesterol inside liver/tissues', groups: [['acat', 'acyl-coa:cholesterol acyltransferase', 'acyltransferase']] },
        { id: 'cm_vs_hdl', label: '(b) Chylomicron: largest, lowest density, TG-rich, dietary lipid transport; HDL: smallest, highest density, protein-rich, reverse cholesterol transport', groups: [['chylomicron', 'largest', 'lowest density', 'triglyceride'], ['hdl', 'smallest', 'highest density', 'protein', 'reverse']] },
        { id: 'fh_ldlr', label: '(c) Defective/absent LDL receptors impair hepatic LDL clearance → severe elevation of plasma LDL', groups: [['ldl receptor', 'ldlr', 'receptor'], ['ldl', 'clearance', 'uptake']] },
        { id: 'fh_path', label: '(c) Causes tendon/skin xanthomas, arterial plaque (atherosclerosis), and premature myocardial infarction/CAD', groups: [['xanthoma', 'plaque', 'atherosclerosis', 'coronary', 'infarction', 'heart']] }
      ],
      misconceptions: [],
      model: {
        core: '(a) ACAT (acyl-CoA:cholesterol acyltransferase) esterifies intracellular cholesterol in the liver (whereas LCAT acts on HDL in plasma). (b) Chylomicrons are the largest, least dense, triglyceride-rich particles transporting dietary lipids from intestine; HDL is the smallest, densest, most protein-rich particle mediating reverse cholesterol transport to the liver. (c) Familial hypercholesterolemia (defective LDL receptors) causes extreme plasma LDL accumulation, xanthomas, accelerated atherosclerosis, and premature coronary artery disease.',
        mechanism: 'Defective LDL receptor → Impaired hepatic endocytosis of LDL → Plasma LDL surges → Macrophages scavenge oxidized LDL into foam cells → Arterial plaques & tendon xanthomas.',
        clinical: 'Note the distinction: ACAT esterifies cholesterol intracellularly (liver/intestine) for storage/VLDL packing, while LCAT (activated by ApoA-I) esterifies free cholesterol on HDL in plasma.'
      }
    },
    {
      id: 'pp_2223_q3_platelets',
      topicId: 'L12',
      mode: 'drill',
      type: 'free_recall',
      isSaq: true,
      highYield: true,
      ppYears: ['22-23 Q3'],
      source: '2022-23 Part B Q3 (10 marks) · 12 Slides (Hematology & Immunology)',
      prompt: 'A teenage girl accidentally cuts her index finger while peeling the skin of an orange with a knife. The cut causes bleeding even though the wound is not deep. How would platelets in her blood contribute to stopping this bleeding? (10 marks)',
      saqStem: 'Part B · Question 3 (10 marks): A teenage girl accidentally cuts her index finger while peeling the skin of an orange with a knife. The cut causes bleeding even though the wound is not deep.',
      saqParts: [
        { key: 'a', label: '1. Platelet adhesion to exposed subendothelial collagen', marks: 3, placeholder: 'Endothelial injury exposes collagen -> von Willebrand factor (vWF) bridges collagen to platelet GPIb...' },
        { key: 'b', label: '2. Platelet activation & granule release', marks: 4, placeholder: 'Shape change (spiky pseudopods), degranulation releasing ADP, thromboxane A2 (TXA2), serotonin (vasoconstriction)...' },
        { key: 'c', label: '3. Platelet aggregation & secondary coagulation support', marks: 3, placeholder: 'GPIIb/IIIa activation binds fibrinogen to cross-link platelets into primary hemostatic plug; provides phospholipid surface for clotting cascade/fibrin...' }
      ],
      conceptUnits: [
        { id: 'adhesion', label: 'Adhesion: platelets bind exposed subendothelial collagen via von Willebrand factor (vWF)', groups: [['collagen', 'subendothelial'], ['vwf', 'von willebrand', 'adhesion', 'gpib']] },
        { id: 'activation', label: 'Activation: shape change (spikes/pseudopods) + release of ADP, TXA2, serotonin', groups: [['adp', 'thromboxane', 'txa2', 'serotonin', 'granule'], ['shape', 'activat', 'pseudopod', 'spike']] },
        { id: 'aggregation', label: 'Aggregation: fibrinogen bridges activated platelets (via GPIIb/IIIa) to form platelet plug', groups: [['aggregat', 'plug', 'clump'], ['fibrinogen', 'gpiib', 'iiia']] },
        { id: 'coag_link', label: 'Platelet phospholipid surface supports coagulation cascade to form insoluble fibrin mesh', groups: [['fibrin', 'coagulation', 'thrombin', 'clotting']] }
      ],
      misconceptions: [],
      model: {
        core: 'Platelets stop minor bleeding via primary hemostasis: (1) Adhesion to exposed subendothelial collagen bridged by vWF, (2) Activation (spiky shape change + release of ADP, TXA2, and serotonin for vasoconstriction and recruitment), and (3) Aggregation via fibrinogen bridges to form a temporary platelet plug, stabilized by fibrin from coagulation.',
        mechanism: 'Vascular cut exposes collagen → vWF bridges collagen to platelet → Platelet activates & releases ADP/TXA2/serotonin → Adjacent platelets recruit & cross-link via fibrinogen → Primary platelet plug → Fibrin mesh locks clot.',
        clinical: 'Aspirin irreversibly inhibits COX-1, blocking TXA2 synthesis and impairing platelet aggregation; vWF deficiency causes mucocutaneous bleeding.'
      }
    },
    {
      id: 'pp_2223_q4_ach',
      topicId: 'L10',
      mode: 'drill',
      type: 'free_recall',
      isSaq: true,
      highYield: true,
      ppYears: ['22-23 Q4'],
      source: '2022-23 Part B Q4 (10 marks) · 11 Slides (Cell Signaling)',
      prompt: 'Acetylcholine is released by motor neurons to induce contraction of skeletal muscles and by parasympathetic postganglionic neurons to contract smooth muscles of internal organs. Upon activation of respective cell surface receptors by acetylcholine, a cellular response is initiated within milliseconds in skeletal muscle cells, but it requires seconds for the response to be detected in smooth muscle cells.\n(a) Name the cell signalling function of acetylcholine and describe its special features. (2 marks)\n(b) Based on the different time scales of actions, define the respective receptor family of the acetylcholine receptor in skeletal muscles and smooth muscles. (1 mark)\n(c) Describe the general properties and the signalling mechanisms of the two acetylcholine receptor subtypes defined above. (7 marks)',
      saqStem: 'Acetylcholine is released by motor neurons to induce contraction of skeletal muscles and by parasympathetic postganglionic neurons to contract smooth muscles of internal organs. Response: milliseconds in skeletal muscle vs. seconds in smooth muscle.',
      saqParts: [
        { key: 'a', label: '(a) Cell signalling function of ACh & special features', marks: 2, placeholder: 'Neurotransmitter (synaptic signalling): rapid, pinpoint, short-range across synaptic cleft, high local concentration, fast termination...' },
        { key: 'b', label: '(b) Receptor family in skeletal vs. smooth muscle (from timescales)', marks: 1, placeholder: 'Skeletal (ms) = ligand-gated ion channel (ionotropic / nicotinic); Smooth (sec) = GPCR (metabotropic / muscarinic)...' },
        { key: 'c', label: '(c) General properties & signalling mechanisms of both subtypes', marks: 7, placeholder: 'Nicotinic: 5 subunits, 2 ACh sites, opens Na+/K+ pore -> depolarization. Muscarinic (M3): 7-TM GPCR -> Gq -> PLC -> IP3/DAG -> ER Ca2+ release...' }
      ],
      conceptUnits: [
        { id: 'synaptic', label: '(a) Neurotransmitter in synaptic signalling: fast, localized/pinpoint across synaptic cleft', groups: [['neurotransmitter', 'synaptic'], ['cleft', 'pinpoint', 'local', 'short-range', 'rapid', 'neuron']] },
        { id: 'families', label: '(b) Skeletal = Ligand-gated ion channel (nicotinic); Smooth = GPCR (muscarinic)', groups: [['ion channel', 'ionotropic', 'nicotinic'], ['gpcr', 'g-protein', 'metabotropic', 'muscarinic']] },
        { id: 'nicotinic_mech', label: '(c) Nicotinic AChR: pentameric (5 subunits), binds 2 ACh, opens pore for Na+ influx/depolarization in ms', groups: [['5 subunit', 'five subunit', 'pentamer', '2 ach', 'two ach'], ['na+', 'sodium', 'depolariz', 'pore', 'channel']] },
        { id: 'muscarinic_mech', label: '(c) Muscarinic AChR: 7-TM GPCR coupled to Gq → PLC → PIP2 → IP3/DAG → Ca2+ release (seconds)', groups: [['7', 'seven', 'transmembrane', 'gq', 'gi'], ['plc', 'ip3', 'ca2+', 'calcium', 'camp']] }
      ],
      misconceptions: [],
      model: {
        core: '(a) ACh acts as a neurotransmitter in synaptic signalling—fast, high-concentration, pinpoint delivery across a narrow synaptic cleft. (b) Skeletal muscle (ms): ligand-gated ion channel (nicotinic AChR); Smooth muscle (sec): G-protein-coupled receptor (muscarinic AChR). (c) Nicotinic AChR is a 5-subunit pentamer binding 2 ACh molecules to open a central Na+/K+ pore (instant depolarization). Muscarinic AChR is a 7-transmembrane GPCR activating heterotrimeric G-proteins (e.g., Gq → PLC → IP3 → Ca2+ release) over seconds.',
        mechanism: 'Skeletal: 2 ACh bind pentameric nAChR → Pore opens → Na+ influx → Depolarization (ms). Smooth: ACh binds 7-TM mAChR → Gq-GTP activates PLC → PIP2 → IP3 + DAG → ER Ca2+ release → Contraction (s).',
        clinical: 'Curare blocks nicotinic AChRs (flaccid skeletal paralysis), whereas atropine blocks muscarinic AChRs (anticholinergic effects on smooth muscle/heart).'
      }
    },
    {
      id: 'pp_2223_q5_mt',
      topicId: 'L8',
      mode: 'drill',
      type: 'free_recall',
      isSaq: true,
      highYield: true,
      ppYears: ['22-23 Q5'],
      source: '2022-23 Part B Q5 (10 marks) · 08 Slides (Cytoskeleton)',
      prompt: 'Microtubules are cytoskeleton in the cell that is formed from addition of tubulin dimers.\n(a) Name two examples of microtubule-organizing centers (MTOCs). (2 marks)\n(b) Describe how microtubules are involved in the transport of membrane vesicles and organelles through the cytoplasm of eukaryotic cells. (4 marks)\n(c) Explain how colchicine and taxol prevent microtubular function. (4 marks)',
      saqStem: 'Microtubules are cytoskeleton in the cell that is formed from addition of tubulin dimers.',
      saqParts: [
        { key: 'a', label: '(a) Two examples of MTOCs', marks: 2, placeholder: 'Centrosome (with centrioles) and basal body (of cilia/flagella)...' },
        { key: 'b', label: '(b) How microtubules transport vesicles & organelles', marks: 4, placeholder: 'Polar tracks (- at MTOC, + at periphery); ATP-driven motor proteins: kinesin moves toward + end (anterograde), dynein moves toward - end (retrograde)...' },
        { key: 'c', label: '(c) How colchicine and taxol prevent microtubule function', marks: 4, placeholder: 'Colchicine binds tubulin dimers to block polymerization/assembly; Taxol stabilizes microtubules and prevents depolymerization/disassembly...' }
      ],
      conceptUnits: [
        { id: 'mtoc', label: '(a) Centrosome and basal body (of cilia/flagella)', groups: [['centrosome', 'centriole'], ['basal body', 'basal bodies']] },
        { id: 'motors', label: '(b) Polar tracks with ATP-driven motors: kinesin (+ end / periphery) and dynein (− end / MTOC)', groups: [['kinesin'], ['dynein'], ['atp', 'polar', '+ end', 'plus end', '- end', 'minus end']] },
        { id: 'colchicine', label: '(c) Colchicine binds free tubulin dimers and prevents polymerization/assembly', groups: [['colchicine'], ['dimer', 'polymeriz', 'assembl']] },
        { id: 'taxol', label: '(c) Taxol binds/stabilizes microtubules and prevents depolymerization (arrests mitosis)', groups: [['taxol', 'paclitaxel'], ['stabiliz', 'depolymeriz', 'disassembl']] }
      ],
      misconceptions: [],
      model: {
        core: '(a) Centrosome and basal body. (b) Microtubules form polarized tracks (− end anchored at MTOC, + end toward cell periphery) along which ATP-hydrolyzing motor proteins walk: kinesin carries cargo toward the + end (anterograde), while dynein carries cargo toward the − end (retrograde). (c) Colchicine binds tubulin dimers to block polymerization; taxol binds polymerized microtubules to hyper-stabilize them and block depolymerization, freezing dynamic instability.',
        mechanism: 'MTOC nucleates (−) → (+) microtubule tracks → Kinesin walks (+) / Dynein walks (−) using ATP; Colchicine blocks assembly while Taxol locks assembly—both arrest mitotic spindle dynamics.',
        clinical: 'Colchicine treats acute gout (halts neutrophil chemotaxis/spindles); Taxol (paclitaxel) is a chemotherapy agent causing M-phase arrest.'
      }
    },
    {
      id: 'pp_2223_q6_lactose',
      topicId: 'L4',
      mode: 'drill',
      type: 'free_recall',
      isSaq: true,
      highYield: false,
      ppYears: ['22-23 Q6'],
      source: '2022-23 Part B Q6 (10 marks) · 04 Slides (Carbohydrates)',
      prompt: '(a) What is lactose? How is lactose digested in human? (3 marks)\n(b) What is lactose intolerance and what are the common symptoms? Why are aged people easier to develop lactose intolerance? (5 marks)\n(c) Suggest a treatment to infants who have congenital lactose intolerance. (2 marks)',
      saqStem: 'Part B · Question 6 (10 marks)',
      saqParts: [
        { key: 'a', label: '(a) What is lactose & how is it digested?', marks: 3, placeholder: 'Disaccharide of galactose + glucose (β-1,4 glycosidic bond); hydrolyzed by small-intestinal brush-border lactase...' },
        { key: 'b', label: '(b) Lactose intolerance, symptoms, and why common in elderly', marks: 5, placeholder: 'Lactase deficiency -> undigested lactose draws water (osmotic diarrhea) & gut bacteria ferment it (gas/bloating/cramps); lactase expression declines with age...' },
        { key: 'c', label: '(c) Treatment for infants with congenital lactose intolerance', marks: 2, placeholder: 'Lactose-free infant formula (e.g. soy-based or glucose/sucrose formula) or lactase enzyme drops...' }
      ],
      conceptUnits: [
        { id: 'lactose_def', label: '(a) Disaccharide of galactose + glucose (β-1,4 bond) cleaved by intestinal lactase', groups: [['galactose'], ['glucose'], ['lactase', 'disaccharide', 'beta-1,4', 'β-1,4']] },
        { id: 'intol_mech', label: '(b) Undigested lactose causes osmotic water retention & bacterial fermentation (H2/CO2/acid)', groups: [['osmotic', 'water', 'ferment', 'bacteria'], ['diarrhea', 'diarrhoea', 'bloating', 'gas', 'flatulence', 'cramp', 'pain']] },
        { id: 'aging', label: '(b) Brush-border lactase gene expression/activity naturally declines with age', groups: [['age', 'aging', 'aged', 'elderly', 'decline', 'decreas', 'downregulat']] },
        { id: 'infant_tx', label: '(c) Feed lactose-free formula (e.g. soy-based) or supplement lactase', groups: [['lactose-free', 'lactose free', 'soy', 'formula', 'avoid milk', 'lactase']] }
      ],
      misconceptions: [],
      model: {
        core: '(a) Lactose is a disaccharide of galactose and glucose linked by a β-1,4-glycosidic bond, digested by small-intestinal brush-border lactase. (b) Lactose intolerance is lactase deficiency: unabsorbed lactose draws water into the lumen (osmotic diarrhea) and is fermented by colonic bacteria into gas/acids (bloating, cramps, flatulence). Lactase expression naturally declines after weaning/with aging. (c) Infants with congenital lactose intolerance require lactose-free formula (e.g. soy-based) to prevent severe dehydration and malnutrition.',
        mechanism: 'Lactase ↓ → Undigested lactose reaches colon → Osmotic water influx (diarrhea) + Bacterial fermentation → H2/CO2/CH4 gas (bloating, cramps).',
        clinical: 'Congenital lactase deficiency presents in newborns on first breast/milk feed and is life-threatening unless switched immediately to lactose-free formula.'
      }
    },
    {
      id: 'pp_2324_q1_mito',
      topicId: 'L5',
      mode: 'drill',
      type: 'free_recall',
      isSaq: true,
      highYield: true,
      ppYears: ['23-24 Q1'],
      source: '2023-24 Part B Q1 (10 marks) · 05 & 06 Slides',
      prompt: 'Mitochondria is critical to synthesize ATP molecules in living cells. Different biomolecules such as carbohydrates and lipids can be metabolized inside mitochondria in order to release the stored energy.\n(a) What is chemiosmosis? (2 marks)\n(b) How can the proton motive force be generated inside mitochondria? (2 marks)\n(c) What are the major products obtained after beta-oxidation of saturated fatty acids? (3 marks)\n(d) Why lipids are better storage of cellular energy than that of carbohydrates? (3 marks)',
      saqStem: 'Mitochondria is critical to synthesize ATP molecules in living cells. Different biomolecules such as carbohydrates and lipids can be metabolized inside mitochondria in order to release the stored energy.',
      saqParts: [
        { key: 'a', label: '(a) What is chemiosmosis?', marks: 2, placeholder: 'Coupling of H+ electrochemical gradient across inner mitochondrial membrane to ATP synthesis via ATP synthase (Complex V)...' },
        { key: 'b', label: '(b) How is the proton motive force generated?', marks: 2, placeholder: 'ETC Complexes I, III, IV pump H+ from matrix to intermembrane space using energy from NADH/FADH2 oxidation...' },
        { key: 'c', label: '(c) Major products of β-oxidation of saturated fatty acids', marks: 3, placeholder: 'Acetyl-CoA, NADH, and FADH2...' },
        { key: 'd', label: '(d) Why lipids store more energy than carbohydrates', marks: 3, placeholder: 'More reduced (-CH2- vs -CHOH-) -> more NADH/FADH2 (~9 kcal/g vs ~4 kcal/g), AND hydrophobic/anhydrous (no water weight)...' }
      ],
      conceptUnits: [
        { id: 'chemio', label: '(a) Chemiosmosis: H+ flow down electrochemical gradient through ATP synthase drives ATP synthesis', groups: [['atp synthase', 'complex v'], ['gradient', 'proton', 'h+']] },
        { id: 'pmf', label: '(b) ETC Complexes I, III, IV pump H+ from matrix to intermembrane space', groups: [['complex i', 'electron transport', 'etc', 'pump'], ['intermembrane', 'matrix', 'h+', 'proton']] },
        { id: 'betaox_prod', label: '(c) Beta-oxidation produces Acetyl-CoA, NADH, and FADH2', groups: [['acetyl-coa', 'acetyl coa'], ['nadh'], ['fadh2']] },
        { id: 'lipid_adv', label: '(d) Lipids are more reduced (~9 vs 4 kcal/g) AND stored anhydrously (hydrophobic, no water weight)', groups: [['reduced', 'more energy', '9 kcal', 'electrons'], ['anhydrous', 'water', 'hydrophobic', 'compact']] }
      ],
      misconceptions: [],
      model: {
        core: '(a) Chemiosmosis is the coupling of H+ flow down its electrochemical gradient across the inner mitochondrial membrane through ATP synthase to phosphorylate ADP → ATP. (b) ETC Complexes I, III, and IV pump H+ from the matrix into the intermembrane space as electrons from NADH/FADH2 pass to O2. (c) Beta-oxidation yields Acetyl-CoA, NADH, and FADH2. (d) Triglycerides are more chemically reduced (higher H:O ratio → ~9 vs 4 kcal/g) and hydrophobic/anhydrous (stored without heavy hydration water).',
        mechanism: 'NADH/FADH2 → ETC Complexes I/III/IV pump H+ to intermembrane space → Proton motive force → H+ returns through ATP synthase → ATP; fatty acids yield far more NADH/FADH2 per gram than hydrated glycogen.',
        clinical: 'Uncouplers (e.g. DNP, UCP1 in brown fat) dissipate the proton motive force as heat instead of ATP.'
      }
    },
    {
      id: 'pp_2324_q2_insulin_sort',
      topicId: 'L8',
      mode: 'drill',
      type: 'free_recall',
      isSaq: true,
      highYield: true,
      ppYears: ['23-24 Q2'],
      source: '2023-24 Part B Q2 (10 marks) · 07 & 08 Slides',
      prompt: 'The production of mature secretory proteins (e.g., insulin) from the genetic code involves multiple steps and a variety of cell organelles. Describe how mature secretory proteins are synthesized and sorted to the targeting destination. (10 marks)',
      saqStem: 'Part B · Question 2 (10 marks): The production of mature secretory proteins (e.g., insulin) from the genetic code involves multiple steps and a variety of cell organelles.',
      saqParts: [
        { key: 'a', label: '1. Transcription & SRP-mediated translocation into rough ER', marks: 4, placeholder: 'mRNA -> cytosolic ribosome starts translating N-terminal signal peptide -> SRP binds -> docks on rER SRP receptor/translocon -> preproinsulin enters rER lumen...' },
        { key: 'b', label: '2. rER folding, COPII transport & Golgi processing', marks: 3, placeholder: 'Signal peptide cleaved -> proinsulin folds with disulfide bonds -> COPII vesicles to cis-Golgi -> glycosylation/sorting in trans-Golgi...' },
        { key: 'c', label: '3. Secretory granules, cleavage & regulated exocytosis', marks: 3, placeholder: 'Proinsulin cleaved into mature insulin + C-peptide in secretory granules -> stored until Ca2+/glucose triggers exocytosis...' }
      ],
      conceptUnits: [
        { id: 'srp', label: 'N-terminal signal peptide recognized by SRP → docked onto rER translocon', groups: [['signal peptide', 'signal sequence'], ['srp'], ['rough er', 'rer', 'translocon']] },
        { id: 'er_fold', label: 'Signal peptidase cleaves signal peptide; disulfide bonds & folding in rER lumen (preproinsulin → proinsulin)', groups: [['disulfide', 'disulphide', 'fold', 'proinsulin'], ['cleav', 'peptidase']] },
        { id: 'golgi_cop', label: 'COPII vesicles transport to Golgi (cis → trans) for modification and sorting into secretory vesicles', groups: [['golgi'], ['copii', 'vesicle', 'secretory']] },
        { id: 'mature_exo', label: 'Proinsulin cleaved to mature insulin + C-peptide in secretory granules; released by exocytosis', groups: [['c-peptide', 'c peptide', 'mature insulin'], ['exocytosis', 'granule']] }
      ],
      misconceptions: [],
      model: {
        core: 'Preproinsulin translation begins on free ribosomes; the N-terminal signal peptide binds SRP, docking the ribosome onto the rough ER translocon. Inside the rER, the signal peptide is cleaved (forming proinsulin) and disulfide bonds form. COPII vesicles carry proinsulin to the Golgi for sorting into secretory granules, where proteases cleave C-peptide to yield mature insulin released by regulated exocytosis.',
        mechanism: 'mRNA → Signal peptide + SRP → rER translocon → Preproinsulin → Proinsulin (disulfide bonds) → COPII → Golgi → Secretory granule (cleave C-peptide) → Exocytosis.',
        clinical: 'Clinically, plasma C-peptide distinguishes endogenous insulin secretion (high C-peptide) from exogenous insulin injection (low C-peptide).'
      }
    },
    {
      id: 'pp_2324_q3_vaccine',
      topicId: 'L12',
      mode: 'drill',
      type: 'free_recall',
      isSaq: true,
      highYield: true,
      ppYears: ['23-24 Q3'],
      source: '2023-24 Part B Q3 (10 marks) · 12 Slides (Hematology & Immunology)',
      prompt: 'In the recent COVID-19 pandemic, vaccination was proven to be an effective method to reduce serious symptoms and limit the spread of the viruses in the community.\n(a) Describe the basic principle of vaccination. (4 marks)\n(b) Explain how antibodies can help in the eradication of microbial infection. (6 marks)',
      saqStem: 'In the recent COVID-19 pandemic, vaccination was proven to be an effective method to reduce serious symptoms and limit the spread of the viruses in the community.',
      saqParts: [
        { key: 'a', label: '(a) Basic principle of vaccination', marks: 4, placeholder: 'Administer harmless antigen (attenuated, inactivated, subunit, mRNA) -> activates adaptive B/T cells -> generates memory B & T cells for rapid, stronger secondary response...' },
        { key: 'b', label: '(b) How antibodies eradicate microbial infection', marks: 6, placeholder: '1. Neutralization (blocks viral entry/toxins)  2. Opsonization (Fc binds phagocytes)  3. Complement activation (IgM/IgG -> MAC lysis/C3b)...' }
      ],
      conceptUnits: [
        { id: 'vax_ag', label: '(a) Introduces non-pathogenic/attenuated/mRNA antigen to trigger primary adaptive immune response', groups: [['antigen', 'attenuated', 'inactivated', 'mrna', 'harmless'], ['adaptive', 'b cell', 't cell', 'primary']] },
        { id: 'vax_mem', label: '(a) Generates long-lived memory B and T cells for a faster, stronger secondary response upon re-exposure', groups: [['memory'], ['faster', 'stronger', 'rapid', 'secondary', 're-exposure', 'reinfection']] },
        { id: 'ab_neut', label: '(b) Neutralization: antibodies bind viral surface proteins/toxins to block host cell entry', groups: [['neutraliz', 'block'], ['entry', 'bind', 'receptor', 'toxin', 'virus']] },
        { id: 'ab_ops_comp', label: '(b) Opsonization (Fc-mediated phagocytosis) and Classical Complement activation (IgM/IgG → MAC lysis)', groups: [['opsoniz', 'phagocyt', 'macrophage', 'fc'], ['complement', 'mac', 'lysis']] }
      ],
      misconceptions: [],
      model: {
        core: '(a) Vaccination presents a safe microbial antigen (attenuated, inactivated, subunit, or mRNA) to trigger a primary adaptive response without causing disease, leaving memory B and T cells that mount a rapid, high-magnitude secondary response on real infection. (b) Antibodies eradicate microbes via (1) Neutralization (blocking viral entry/toxins), (2) Opsonization (coating microbes for Fc-receptor phagocytosis), and (3) Classical complement activation (MAC lysis + C3b opsonization).',
        mechanism: 'Vaccine antigen → APCs activate Th & B cells → Plasma cells + Memory B/T cells → On infection: rapid IgG/IgM surge → Neutralization + Opsonization + Complement lysis.',
        clinical: 'Secondary immune responses produce higher-affinity IgG much faster (days vs weeks), preventing severe viremia and transmission.'
      }
    },
    {
      id: 'pp_2324_q4_gray_wise',
      topicId: 'L10',
      mode: 'drill',
      type: 'free_recall',
      isSaq: true,
      highYield: true,
      ppYears: ['23-24 Q4'],
      source: '2023-24 Part B Q4 (10 marks) · 11 Slides (Cell Signaling)',
      prompt: 'Researchers have just discovered a new paracrine hormone named GRAY which is an agonist acting at a G protein-coupled receptor called WISE.\n(a) Describe the special features of GRAY. (2.5 marks)\n(b) Explain the general properties of WISE. (3.5 marks)\n(c) Based on the general properties of G-protein coupled receptors, the time scale of action of GRAY can be deduced. Discuss this prediction in relation to the expected time scale of action for the other three main families of receptors. (4 marks)',
      saqStem: 'Researchers have just discovered a new paracrine hormone named GRAY which is an agonist acting at a G protein-coupled receptor called WISE.',
      saqParts: [
        { key: 'a', label: '(a) Special features of paracrine hormone GRAY', marks: 2.5, placeholder: 'Secreted into extracellular fluid, acts locally on nearby/neighboring target cells (not via bloodstream), rapidly degraded/taken up...' },
        { key: 'b', label: '(b) General properties of GPCR WISE', marks: 3.5, placeholder: '7-transmembrane α-helices, extracellular ligand site, intracellular heterotrimeric G-protein (α, β, γ), GDP/GTP exchange, second messengers (cAMP or IP3/DAG)...' },
        { key: 'c', label: '(c) Predicted timescale of GRAY vs. other 3 receptor families', marks: 4, placeholder: 'GPCR acts in seconds; faster than kinase-linked (minutes) and nuclear receptors (hours), slower than ligand-gated ion channels (milliseconds)...' }
      ],
      conceptUnits: [
        { id: 'paracrine', label: '(a) Paracrine: diffuses locally in ECF to nearby target cells (not bloodstream); short-lived/rapidly cleared', groups: [['local', 'nearby', 'neighbor', 'neighbour', 'diffuse'], ['ecf', 'extracellular', 'short', 'degrad', 'blood']] },
        { id: 'gpcr_props', label: '(b) 7-transmembrane receptor coupled to heterotrimeric G-protein (αβγ); GDP→GTP switch regulates second messengers', groups: [['7', 'seven', 'transmembrane'], ['g-protein', 'heterotrimer', 'gtp', 'gdp', 'second messenger', 'camp', 'ip3']] },
        { id: 'gpcr_time', label: '(c) GPCR (WISE) acts in seconds via enzymatic second-messenger amplification', groups: [['second', 'seconds', 'sec']] },
        { id: 'other_3', label: '(c) Ranked vs other 3: Ion channels (ms) < GPCR (sec) < Kinase-linked/RTKs (min) < Nuclear receptors (hours)', groups: [['ion channel', 'millisecond', 'ms'], ['kinase', 'rtk', 'minute'], ['nuclear', 'intracellular', 'hour']] }
      ],
      misconceptions: [],
      model: {
        core: '(a) As a paracrine signal, GRAY diffuses through extracellular fluid to act locally on nearby cells (without entering blood) and is rapidly degraded/internalized. (b) As a GPCR, WISE has 7 transmembrane α-helices coupled to an intracellular heterotrimeric G-protein (Gαβγ); agonist binding triggers GDP→GTP exchange on Gα, modulating adenylyl cyclase (cAMP) or PLC (IP3/DAG). (c) GRAY acts in seconds—slower than ligand-gated ion channels (milliseconds), faster than kinase-linked receptors (minutes), and much faster than nuclear receptors (hours, requiring transcription).',
        mechanism: 'Fastest → Slowest: Ligand-gated ion channel (ms) > GPCR WISE/GRAY (sec) > Kinase-linked receptor (min) > Nuclear receptor (hours).',
        clinical: 'Note how CUHK exams frequently disguise known receptor rules under fictional names (GRAY/WISE)—always decode the class ("paracrine" + "GPCR") first!'
      }
    },
    {
      id: 'pp_2425_q1_b12',
      topicId: 'L11',
      mode: 'drill',
      type: 'free_recall',
      isSaq: true,
      highYield: true,
      ppYears: ['24-25 Q1'],
      source: '2024-25 Part B Q1 (10 marks) · L11 Slides 29–31 (Vitamins — Vitamin B12)',
      prompt: 'Describe the biological functions, synthesis and absorption of vitamin B12 along the human gastrointestinal tract. (10 marks)',
      saqStem: 'Describe the biological functions, synthesis and absorption of vitamin B12 along the human gastrointestinal tract. (10 marks)',
      saqParts: [
        { key: 'a', label: '(a) Biological functions of Vitamin B12 (cobalamin)', marks: 3, placeholder: 'Supports active cell divisions in erythropoietic tissues of bone marrow and intestinal mucosal cells; maintains bioavailability of tetrahydrofolate (THF) for DNA synthesis...' },
        { key: 'b', label: '(b) Synthesis & dietary sources of Vitamin B12', marks: 2, placeholder: 'Synthesized by microorganisms/bacteria (not plants or humans); only found in foods from animal sources (strict vegans need supplementation)...' },
        { key: 'c', label: '(c) Step-by-step absorption along the GI tract (stomach → duodenum → ileum)', marks: 5, placeholder: 'Stomach: B12 binds R-protein (glycoprotein protecting B12 from degradation) while gastric parietal cells release intrinsic factor (IF) → Duodenum: pancreatic proteases release R-protein, forming IF–B12 complex → Ileum: IF–B12 complex is absorbed...' }
      ],
      conceptUnits: [
        { id: 'b12_func', label: '(a) Supports active cell division (bone marrow erythropoietic tissues & intestinal mucosal cells) and maintains bioavailability of tetrahydrofolate (THF)', groups: [['cell division', 'erythropoietic', 'bone marrow', 'intestinal', 'dna'], ['tetrahydrofolate', 'thf', 'folate']] },
        { id: 'b12_synth', label: '(b) Synthesized by microorganisms; obtained only from animal-source foods (strict vegans require supplements)', groups: [['bacteria', 'microorgan', 'microb', 'animal'], ['vegan', 'plant', 'supplement', 'cannot synthesize']] },
        { id: 'b12_stomach', label: '(c) Stomach: B12 binds R-protein (protects from degradation); gastric parietal cells secrete intrinsic factor (IF)', groups: [['r-protein', 'r protein', 'glycoprotein'], ['parietal', 'intrinsic factor', 'if']] },
        { id: 'b12_ileum', label: '(c) Duodenum: pancreatic proteases release R-protein → IF–B12 complex forms → absorbed in the ileum', groups: [['duodenum', 'pancreatic', 'protease'], ['ileum', 'absor']] }
      ],
      misconceptions: [],
      model: {
        core: '(a) Functions: Vitamin B12 (cobalamin) supports active cell division in erythropoietic tissues of bone marrow and intestinal mucosal cells, and maintains the bioavailability of tetrahydrofolate (THF). (b) Synthesis/source: Synthesized by microorganisms (not plants or humans), so it is only found in animal-source foods; strict vegans require supplementation. (c) GI absorption: In the stomach, B12 binds R-protein (glycoprotein that protects B12 from degradation) while gastric parietal cells release intrinsic factor (IF). In the duodenum, pancreatic proteases release R-protein so the IF–B12 complex forms, which is then absorbed in the ileum.',
        mechanism: 'Stomach: B12 + R-protein (protects from degradation) & parietal cells release IF → Duodenum: pancreatic proteases cleave R-protein → IF–B12 complex forms → Ileum: absorption into circulation.',
        clinical: 'Vitamin B12 deficiency (e.g., pernicious anemia caused by lack of intrinsic factor / malabsorption) leads to macrocytic anemia (high MCV, immature RBC precursors unable to synthesize DNA and divide).'
      }
    },
    {
      id: 'pp_2425_q3_rhesus',
      topicId: 'L12',
      mode: 'drill',
      type: 'free_recall',
      isSaq: true,
      highYield: true,
      ppYears: ['24-25 Q3'],
      source: '2024-25 Part B Q3 (10 marks) · 12 Slides (Hematology & Immunology)',
      prompt: 'A 45-year-old woman injured in a motor car accident was admitted to the Accident and Emergency Unit. The medical officer found anaemia and decided to set up blood transfusion for her. Upon checking her haemorrhage, she was identified to have type A blood.\n(a) What blood group type(s) would be suitable for her blood transfusion, and why? (4 marks)\n(b) Define the terms "Rhesus negative" and "Rhesus positive" used in the naming of Rhesus blood groups. (2 marks)\n(c) The patient\'s blood was found to be Rhesus negative. How would this affect the selection of blood group type(s) for her blood transfusion? (4 marks)',
      saqStem: 'A 45-year-old woman injured in a motor car accident was admitted to the A&E Unit with haemorrhage and anaemia, and was identified to have type A blood.',
      saqParts: [
        { key: 'a', label: '(a) Suitable ABO blood group(s) & why', marks: 4, placeholder: 'Type A or Type O packed RBCs; she has anti-B antibodies in plasma, so Type B or AB RBCs (bearing B antigen) would be agglutinated/hemolyzed...' },
        { key: 'b', label: '(b) Define "Rhesus negative" and "Rhesus positive"', marks: 2, placeholder: 'Rh+ = RBCs express D antigen on surface; Rh− = RBCs lack D antigen on surface...' },
        { key: 'c', label: '(c) How Rh-negative status affects blood group selection', marks: 4, placeholder: 'Must receive Rh-negative blood (A− or O−); giving Rh+ blood risks anti-D sensitization and delayed/future hemolytic transfusion reaction...' }
      ],
      conceptUnits: [
        { id: 'abo_ok', label: '(a) Type A or Type O RBCs are safe (lack B antigen); she has anti-B antibodies so Type B/AB are unsafe', groups: [['type a', 'group a', 'a blood'], ['type o', 'group o', 'o blood'], ['anti-b', 'b antigen']] },
        { id: 'rh_def', label: '(b) Rh+ has D antigen on RBCs; Rh− lacks D antigen on RBCs', groups: [['d antigen', 'rh antigen', 'surface'], ['lack', 'absent', 'without', 'express', 'present']] },
        { id: 'rh_select', label: '(c) Restricts selection to Rh-negative units only: A− or O−', groups: [['a-', 'a negative', 'a rh-'], ['o-', 'o negative', 'o rh-']] },
        { id: 'anti_d', label: '(c) Transfusing Rh+ blood can sensitize her to form anti-D IgG antibodies (hemolysis on re-exposure / HDN)', groups: [['anti-d', 'sensitiz', 'immune', 'hemoly', 'haemoly']] }
      ],
      misconceptions: [],
      model: {
        core: '(a) Type A or Type O RBCs are suitable because her Type A plasma contains anti-B antibodies that would agglutinate/hemolyze Type B or AB RBCs. (b) Rhesus-positive means RBCs express the D antigen; Rhesus-negative means RBCs lack the D antigen. (c) Because she is Rh-negative, she must receive only Rh-negative blood (A− or O−) to prevent anti-D sensitization and hemolytic reactions.',
        mechanism: 'Type A, Rh− patient → Plasma has anti-B (and can form anti-D if exposed) → Safe RBCs must lack both B and D antigens → Only A− or O−.',
        clinical: 'Avoiding Rh+ transfusion in an Rh− woman of childbearing age is critical to prevent anti-D IgG formation and future Hemolytic Disease of the Newborn.'
      }
    },
    {
      id: 'pp_2425_q4_organelles',
      topicId: 'L7',
      mode: 'drill',
      type: 'free_recall',
      isSaq: true,
      highYield: true,
      ppYears: ['24-25 Q4'],
      source: '2024-25 Part B Q4 (10 marks) · 07 Slides (Cell Membrane & Organelles)',
      prompt: '(a) List five different organelles of eukaryotic cell and indicate whether each is single or double membranous. (5 marks)\n(b) Describe the functions of the organelle that operates in a low pH environment. (2 marks)\n(c) Explain how the organelle in part (b) works and why a low pH is essential for its biological function. (3 marks)',
      saqStem: 'Part B · Question 4 (10 marks)',
      saqParts: [
        { key: 'a', label: '(a) Five eukaryotic organelles & single vs. double membrane', marks: 5, placeholder: 'Double: Nucleus, Mitochondria. Single: ER (rER/sER), Golgi, Lysosome, Peroxisome...' },
        { key: 'b', label: '(b) Functions of the low-pH organelle (Lysosome)', marks: 2, placeholder: 'Intracellular digestion of endocytosed/phagocytosed material, pathogens, and worn-out organelles (autophagy)...' },
        { key: 'c', label: '(c) How lysosome maintains low pH & why essential', marks: 3, placeholder: 'V-type H+-ATPase pumps H+ into lumen (pH ~4.5–5.0); acidic pH activates acid hydrolases and denatures substrates while protecting cytosol at pH 7.2...' }
      ],
      conceptUnits: [
        { id: 'org_double', label: '(a) Double-membrane organelles: Nucleus and Mitochondria', groups: [['nucleus', 'mitochondria', 'mitochondrion'], ['double']] },
        { id: 'org_single', label: '(a) Single-membrane organelles: ER, Golgi, Lysosome, Peroxisome', groups: [['lysosome', 'golgi', 'endoplasmic', 'er', 'peroxisome'], ['single']] },
        { id: 'lyso_func', label: '(b) Lysosome: intracellular digestion of macromolecules, phagocytosed microbes, and autophagy', groups: [['lysosome'], ['digest', 'degrad', 'autophagy', 'phagocyt', 'macromolecule', 'waste']] },
        { id: 'lyso_ph', label: '(c) V-type H+-ATPase pumps H+ (pH ~4.5–5) to activate acid hydrolases & protect cytosol at neutral pH', groups: [['h+-atpase', 'proton pump', 'v-type', 'atpase'], ['acid hydrolase', 'hydrolase', 'ph', 'denatur', 'cytosol']] }
      ],
      misconceptions: [],
      model: {
        core: '(a) Double-membranous: Nucleus, Mitochondria. Single-membranous: Endoplasmic reticulum, Golgi apparatus, Lysosome, Peroxisome. (b) The lysosome digests endocytosed/phagocytosed material, pathogens, and worn-out organelles (autophagy). (c) Lysosomal membrane V-type H+-ATPase pumps H+ into the lumen (pH ~4.5–5.0), which activates acid hydrolases and unfolds target proteins, while neutral cytosolic pH (~7.2) protects the cell if enzymes leak.',
        mechanism: 'V-type H+-ATPase hydrolyzes ATP → Pumps H+ into lysosome → Lumen pH drops to ~4.5–5.0 → Acid hydrolases become catalytically active.',
        clinical: 'I-cell disease (defective M6P tagging in Golgi) prevents acid hydrolases from reaching lysosomes, causing severe cellular inclusion accumulation.'
      }
    },
    {
      id: 'pp_2021_q3_rer_golgi',
      topicId: 'L7',
      mode: 'drill',
      type: 'free_recall',
      isSaq: true,
      highYield: true,
      ppYears: ['20-21 Q3'],
      source: '2020-21 Part B Q3 (10 marks) · L7 Slides 32, 37–41 & L8 Slides 6–11',
      prompt: 'Compare and contrast the structure and function of the rough endoplasmic reticulum and Golgi apparatus. (10 marks)',
      saqStem: 'Compare and contrast the structure and function of the rough endoplasmic reticulum and Golgi apparatus. (10 marks)',
      saqParts: [
        { key: 'a', label: '(a) Structural comparison (rER vs. Golgi apparatus)', marks: 4, placeholder: 'rER: network of interconnected flattened membranous tubules (cisternae) continuous with the outer nuclear envelope, studded with ribosomes on its surface. Golgi: stacks of flattened membranous tubules (cisternae) with distinct cis-face (receiving) and trans-face (shipping), no bound ribosomes...' },
        { key: 'b', label: '(b) Functional comparison (rER vs. Golgi apparatus)', marks: 4, placeholder: 'rER: production & initial modification of plasma membrane proteins, lysosomal proteins, extracellular matrix proteins, and secreted proteins (e.g., insulin). Golgi: processing station for protein maturation (further modification) and sorting/targeting proteins to their appropriate subcellular destinations...' },
        { key: 'c', label: '(c) Shared features & ER–Golgi secretory pathway connection', marks: 2, placeholder: 'Both are single-membranous organelles made of flattened cisternae; transport vesicles carry newly synthesized proteins from rER to cis-Golgi and out from trans-Golgi (constitutive or regulated exocytosis / lysosomes)...' }
      ],
      conceptUnits: [
        { id: 'rer_struct', label: '(a) rER: flattened membranous cisternae continuous with the outer nuclear envelope, studded with ribosomes', groups: [['ribosome', 'rough'], ['nuclear envelope', 'nuclear membrane', 'continuous', 'cisternae', 'tubule']] },
        { id: 'golgi_struct', label: '(a) Golgi: stacks of flattened membranous cisternae with cis-face and trans-face polarity, lacking ribosomes', groups: [['cis', 'trans', 'stack', 'cisternae'], ['golgi']] },
        { id: 'rer_func', label: '(b) rER: production & modification of membrane, lysosomal, ECM, and secreted proteins (e.g., insulin)', groups: [['synthesis', 'production', 'protein'], ['membrane', 'lysosom', 'secret', 'insulin', 'extracellular']] },
        { id: 'golgi_func', label: '(b) Golgi: processing station for protein maturation/modification (e.g., M6P tag) & sorting/targeting to destinations', groups: [['maturation', 'modif', 'm6p', 'process'], ['sort', 'target', 'destination', 'vesicle']] },
        { id: 'shared_path', label: '(c) Both are single-membranous organelles linked by transport vesicles in the ER → cis-Golgi → trans-Golgi secretory pathway', groups: [['single', 'membranous', 'vesicle', 'secretory', 'constitutive', 'regulated']] }
      ],
      misconceptions: [],
      model: {
        core: '(a) Structure: rER is a network of flattened membranous cisternae continuous with the outer nuclear membrane and studded with ribosomes; Golgi apparatus consists of stacks of flattened membranous cisternae with distinct cis-face and trans-face polarity and no ribosomes. (b) Function: rER synthesizes and initially modifies plasma membrane, lysosomal, extracellular matrix, and secreted proteins (e.g., insulin); Golgi serves as a processing station for protein maturation (modification) and sorting/targeting to appropriate destinations. (c) Shared: Both are single-membranous organelles composed of cisternae linked by transport vesicles along the secretory pathway (rER → cis-Golgi → trans-Golgi → constitutive/regulated exocytosis or lysosomes).',
        mechanism: 'rER (ribosomal protein synthesis & initial modification) → Transport vesicles → Cis-face Golgi → Trans-face Golgi (maturation & sorting) → Plasma membrane (constitutive or regulated secretion) or Lysosomes.',
        clinical: 'I-cell disease occurs when defective M6P tagging in the Golgi prevents lysosomal enzymes from being sorted to lysosomes, causing cellular waste accumulation.'
      }
    },
    {
      id: 'pp_2223_q1_cyclin',
      topicId: 'L9',
      mode: 'drill',
      type: 'free_recall',
      isSaq: true,
      highYield: true,
      ppYears: ['22-23 Q1'],
      source: '2022-23 Part B Q1 (10 marks) · L9 Slides 36–37 (Central Control System of the Cell Cycle)',
      prompt: 'a) What are cyclins and cyclin-dependent kinases? (4 marks)\nb) Briefly describe how the cyclin and its dependent kinase contribute to the central controlling system of a cell cycle in the eukaryotic cell. (6 marks)',
      saqStem: 'Part B · Question 1 (10 marks) — Central Control System of the Cell Cycle',
      saqParts: [
        { key: 'a', label: '(a) What are cyclins and cyclin-dependent kinases (Cdks)?', marks: 4, placeholder: 'Cdks: cyclin-dependent protein kinases that trigger the cell cycle by phosphorylating selected proteins on serine and threonine residues; their levels stay roughly constant. Cyclins: regulatory proteins that bind to Cdk molecules and control their ability to phosphorylate target proteins; they undergo a cycle of synthesis and degradation so their levels vary across the cell cycle...' },
        { key: 'b', label: '(b) How cyclins and Cdks contribute to the central controlling system of the eukaryotic cell cycle', marks: 6, placeholder: 'Cdk levels stay roughly constant while cyclin levels rise and fall through synthesis and degradation. G1 cyclins bind to Cdk during G1 and are required for entry into S phase; Mitotic cyclins bind to Cdk during G2 and are required for entry into mitosis. Binding activates Cdk to phosphorylate phase-specific target proteins on Ser/Thr residues, and cyclin degradation inactivates Cdk to advance the cycle...' }
      ],
      conceptUnits: [
        { id: 'cdk_def', label: '(a) Cdks: protein kinases that trigger the cell cycle by phosphorylating selected proteins on Ser/Thr residues; levels stay roughly constant', groups: [['cdk', 'kinase'], ['serine', 'threonine', 'phosphorylat'], ['constant']] },
        { id: 'cyclin_def', label: '(a) Cyclins: bind Cdks to control target phosphorylation; undergo a cycle of synthesis and degradation (levels vary)', groups: [['cyclin'], ['bind', 'control'], ['synthesis', 'degrad', 'vary', 'fluctuat']] },
        { id: 'g1_cyclin', label: '(b) G1 cyclins bind Cdk during G1 and are required for entry into S phase', groups: [['g1 cyclin', 'g1'], ['s phase', 's-phase']] },
        { id: 'mitotic_cyclin', label: '(b) Mitotic cyclins bind Cdk during G2 and are required for entry into mitosis (M phase); cyclin degradation turns off Cdk', groups: [['mitotic cyclin', 'g2'], ['mitosis', 'm phase', 'degrad']] }
      ],
      misconceptions: [],
      model: {
        core: '(a) Cyclin-dependent protein kinases (Cdks) trigger the cell cycle by phosphorylating selected target proteins on serine and threonine residues, and their levels remain roughly constant. Cyclins bind to Cdk molecules to control their ability to phosphorylate appropriate target proteins, undergoing a cycle of synthesis and degradation so their levels vary across the cell cycle. (b) In the central control system, fluctuating cyclin levels switch constant Cdks on and off at specific phases: G1 cyclins bind Cdk during G1 to drive entry into S phase, while mitotic cyclins bind Cdk during G2 to drive entry into mitosis; subsequent cyclin degradation inactivates Cdk to allow progression.',
        mechanism: 'Cyclin synthesis → Cyclin binds constant Cdk → Active Cyclin–Cdk phosphorylates target proteins on Ser/Thr (G1 cyclin → S phase; Mitotic cyclin in G2 → Mitosis) → Cyclin degradation → Cdk inactivated.',
        clinical: 'Disruption of cyclin–Cdk control removes cell-cycle regulation and leads to uncontrolled cell proliferation in cancer.'
      }
    },
    {
      id: 'pp_2425_q2_beta_insulin',
      topicId: 'L10',
      mode: 'drill',
      type: 'free_recall',
      isSaq: true,
      highYield: true,
      ppYears: ['24-25 Q2'],
      source: '2024-25 Part B Q2 (10 marks) · L10 Slides 27–33 (GPCR vs. Kinase-Linked Receptors)',
      prompt: 'Compare the differences between beta adrenergic receptor and insulin receptor. (10 marks)',
      saqStem: 'Compare the differences between beta adrenergic receptor and insulin receptor. (10 marks)',
      saqParts: [
        { key: 'a', label: '(a) Receptor family & structure', marks: 3, placeholder: 'Beta-adrenergic receptor: G-protein-coupled receptor (GPCR), 7-transmembrane membrane receptor with no intrinsic kinase domain, coupled to intracellular Gs protein. Insulin receptor: Kinase-linked receptor (receptor tyrosine kinase) with extracellular ligand-binding domain, transmembrane domain, and intrinsic intracellular tyrosine kinase domain...' },
        { key: 'b', label: '(b) Activation & intracellular signaling pathway', marks: 4, placeholder: 'Beta-adrenergic: catecholamine binding → conformational change → activates Gs → activates membrane adenylate cyclase (AC) → converts ATP to cAMP → activates protein kinases (PKA). Insulin: insulin binding → activates intrinsic kinase → autophosphorylation on tyrosine residues → docking site for IRS (insulin receptor substrates) → activates PI3K/Akt (GLUT4 translocation, metabolism) and MAPK/ERK (proliferation/differentiation)...' },
        { key: 'c', label: '(c) Timescale of cellular response & physiological effects', marks: 3, placeholder: 'Beta-adrenergic: rapid response in seconds (e.g., glycogenolysis, increased heart rate/bronchodilation). Insulin: slower response over minutes to hours (glucose uptake via GLUT4, metabolic regulation, cell survival, proliferation & differentiation)...' }
      ],
      conceptUnits: [
        { id: 'struct_fam', label: '(a) β-adrenergic = GPCR (7-TM, coupled to Gs, no intrinsic kinase); Insulin = Kinase-linked receptor (intrinsic intracellular tyrosine kinase domain)', groups: [['gpcr', 'g-protein', '7-tm', 'seven'], ['kinase-linked', 'tyrosine kinase', 'rtk', 'intrinsic']] },
        { id: 'beta_path', label: '(b) β-adrenergic: catecholamine → Gs → adenylate cyclase (AC) → ↑cAMP → protein kinases (PKA)', groups: [['gs', 'g-protein', 'adenylate cyclase', 'adenylyl cyclase'], ['camp', 'protein kinase', 'pka']] },
        { id: 'ins_path', label: '(b) Insulin: autophosphorylation on tyrosine → docks IRS → activates PI3K/Akt (GLUT4 translocation) & MAPK/ERK pathways', groups: [['autophosphorylat', 'tyrosine', 'irs'], ['pi3k', 'akt', 'glut4', 'mapk', 'erk']] },
        { id: 'timescale', label: '(c) Timescale & effects: β-adrenergic acts in seconds (rapid metabolic/fight-or-flight) vs. Insulin acts over minutes–hours (glucose uptake, metabolism, proliferation)', groups: [['second'], ['hour', 'minute', 'glut4', 'glucose', 'proliferat', 'metabol']] }
      ],
      misconceptions: [],
      model: {
        core: '(a) Family & structure: Beta-adrenergic receptor is a G-protein-coupled receptor (GPCR) coupled to intracellular Gs protein with no intrinsic enzyme activity; insulin receptor is a kinase-linked receptor with an extracellular ligand-binding domain, transmembrane domain, and intrinsic intracellular tyrosine kinase domain. (b) Signaling pathway: Beta-adrenergic binding activates Gs → adenylate cyclase (AC) → converts ATP to cAMP → activates protein kinases (PKA); insulin binding activates intrinsic tyrosine kinase → autophosphorylation on tyrosine residues → docks IRS → activates PI3K/Akt (GLUT4 translocation, metabolism/survival) and MAPK/ERK (proliferation/differentiation). (c) Timescale: Beta-adrenergic produces cellular responses within seconds, whereas insulin/kinase-linked signaling operates over minutes to hours.',
        mechanism: 'β-AR (GPCR): Catecholamine → Gs → AC → cAMP → Protein kinases (seconds). Insulin-R (Kinase-linked): Insulin → Tyr autophosphorylation → IRS → PI3K/Akt (GLUT4) & MAPK/ERK (hours).',
        clinical: 'Impaired insulin receptor → IRS → PI3K/Akt → GLUT4 signaling underlies insulin resistance in Type 2 diabetes, while beta-adrenergic agonists/blockers target GPCR–cAMP signaling in asthma and cardiovascular disease.'
      }
    }
  ];
