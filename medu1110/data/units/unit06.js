window.MEDU = window.MEDU || { units: {}, mcqs: [], pathways: [], saqs: [] };
export const UNIT = {
  "id": "06",
  "shortTitle": "Digestive",
  "title": "Digestive System: Organs & Energy Supply",
  "subtitle": "43 Slides + GI Handout",
  "primarySource": "06 Slides (43p) + 2025 PP (95 MCQs)",
  "examWeight": "Very High (~18%)",
  "tagline": "Oral cavity & salivary ducts, 4 GI layers, peritoneum, stomach/SI/LI specializations, liver & portal hypertension.",
  "examRadar": {
    "patterns": [
      "Salivary gland ducts & cell types: Parotid = serous only, opens opposite 2nd upper molar; Submandibular = mixed, opens lateral to lingual frenulum; Sublingual = mostly mucous, 10–12 short ducts on mouth floor (S06 p.8–9; PP 22-23 Q37).",
      "Esophageal 3 constrictions (fishbone lodgment): Upper (pharyngoesophageal junction), Middle (aortic arch & left main bronchus), Lower (diaphragmatic esophageal hiatus) (S06 p.4, 13).",
      "Small vs. Large intestine histology/gross ID: Duodenum = Brunner's glands; Jejunum = dense plicae circulares (ULQ); Ileum = Peyer's patches; Colon = teniae coli, haustra, epiploic appendages (PP 22-23 Q41, Q43).",
      "Liver dual blood supply & portal hypertension: 3/4 portal vein + 1/4 hepatic artery; cirrhosis redirects portal flow to 3 portosystemic anastomoses -> esophageal varices, caput medusae, hemorrhoids (S06 p.31–34; PP 22-23 Q42)."
    ],
    "cutWatch": "SMA supplies colon up to proximal 2/3 of transverse colon; IMA supplies distal 1/3 to upper rectum (Slide 39 notes the 1/2 variation is \"for reference & curiosity\" only — exam uses the classic 2/3 vs. 1/3 split)."
  },
  "schematicTitle": "Liver Dual Supply & Portosystemic Anastomoses",
  "schematicSvg": "<svg viewBox=\"0 0 640 160\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Liver and Portal Hypertension\">\n    <rect x=\"12\" y=\"14\" width=\"296\" height=\"132\" rx=\"10\" fill=\"var(--sage-soft)\" stroke=\"var(--sage)\" stroke-width=\"1.5\"/>\n    <text x=\"26\" y=\"36\" font-family=\"var(--font-sans)\" font-size=\"13.5\" font-weight=\"700\" fill=\"var(--sage)\">Liver Dual Inflow → IVC</text>\n    <text x=\"26\" y=\"60\" font-size=\"11.8\" fill=\"var(--ink)\">• Hepatic portal vein (~75%): nutrient-rich,</text>\n    <text x=\"36\" y=\"76\" font-size=\"11.2\" fill=\"var(--ink-secondary)\">deoxygenated blood from GI, spleen, pancreas</text>\n    <text x=\"26\" y=\"98\" font-size=\"11.8\" fill=\"var(--ink)\">• Hepatic artery (~25%): O2-rich (celiac trunk)</text>\n    <text x=\"26\" y=\"124\" font-size=\"11.5\" font-weight=\"600\" fill=\"var(--sage)\">Sinusoids → Central v. → Hepatic vv. → IVC</text>\n    <rect x=\"322\" y=\"14\" width=\"306\" height=\"132\" rx=\"10\" fill=\"var(--crimson-soft)\" stroke=\"var(--crimson)\" stroke-width=\"1.5\"/>\n    <text x=\"336\" y=\"36\" font-family=\"var(--font-sans)\" font-size=\"13.5\" font-weight=\"700\" fill=\"var(--crimson)\">Portal Hypertension (3 Shunt Sites)</text>\n    <text x=\"336\" y=\"62\" font-size=\"11.8\" fill=\"var(--ink)\">1. Left gastric ↔ Esophageal vv. → Varices</text>\n    <text x=\"336\" y=\"88\" font-size=\"11.8\" fill=\"var(--ink)\">2. Paraumbilical ↔ Epigastric vv. → Caput medusae</text>\n    <text x=\"336\" y=\"114\" font-size=\"11.8\" fill=\"var(--ink)\">3. Sup. rectal ↔ Inf./mid rectal vv. → Hemorrhoids</text>\n    <text x=\"336\" y=\"136\" font-size=\"11\" fill=\"var(--ink-secondary)\">+ Splenomegaly from splenic vein back-pressure</text>\n  </svg>",
  "sections": [
    {
      "title": "1. Digestive Map: Tract, Quadrants & Regions",
      "cite": "S06 p.5, p.14–15",
      "intro": "Learn the route and the grid first, so every organ that follows has a place.",
      "bullets": [
        "Tract: mouth → pharynx → esophagus → stomach → small intestine → large intestine → anus. Accessory organs: tongue, {{salivary glands, liver, gallbladder, pancreas}} (S06 p.5).",
        "{{Four quadrants}}: one vertical and one horizontal line through the umbilicus (S06 p.14).",
        "{{Nine regions}}: two {{midclavicular lines}} plus the {{subcostal}} and {{transtubercular}} planes (S06 p.15)."
      ],
      "table": {
        "grid": true,
        "headers": [
          "Right",
          "Middle",
          "Left"
        ],
        "rows": [
          [
            "Right hypochondriac",
            "{{Epigastric}}",
            "Left hypochondriac"
          ],
          [
            "Right lumbar",
            "{{Umbilical}}",
            "Left lumbar"
          ],
          [
            "Right iliac (inguinal)",
            "{{Hypogastric (pubic)}}",
            "Left iliac (inguinal)"
          ]
        ]
      }
    },
    {
      "title": "2. Peritoneum & Its Folds",
      "cite": "S06 p.16–26",
      "intro": "The abdominal organs hang in, or lie behind, one continuous membrane. Its folds carry their vessels.",
      "bullets": [
        "{{Parietal peritoneum}} lines the body wall; {{visceral peritoneum}} covers organs. They are continuous and enclose the peritoneal cavity (S06 p.18).",
        "{{Mesentery}} (double peritoneum) suspends jejunum & ileum and carries SMA vessels, lymphatics, nerves and fat. It was classed as an organ in 2016 (S06 p.24).",
        "{{Greater omentum}} (\"abdominal policeman\") migrates to wall off intraperitoneal infections (e.g., appendicitis)."
      ],
      "table": {
        "headers": [
          "Fold",
          "Connects"
        ],
        "rows": [
          [
            "{{Greater omentum}}",
            "Greater curvature of stomach, draping over the intestines to the transverse colon"
          ],
          [
            "{{Lesser omentum}}",
            "Liver to lesser curvature of stomach and proximal duodenum"
          ],
          [
            "{{Mesentery}}",
            "Jejunum and ileum to posterior abdominal wall"
          ],
          [
            "{{Transverse mesocolon}}",
            "Transverse colon to posterior abdominal wall"
          ],
          [
            "{{Falciform ligament}}",
            "Liver to anterior abdominal wall and diaphragm"
          ]
        ]
      }
    },
    {
      "title": "3. Mouth, Tongue & Pharynx",
      "cite": "S06 p.6–11; practical slides p.2–8",
      "intro": "Now follow the food. It is chewed, moistened, tasted and pushed backward before it reaches the esophagus.",
      "heads": {
        "0": "Mouth and tongue",
        "6": "Saliva",
        "8": "Pharynx"
      },
      "bullets": [
        "**Roof of the mouth** = {{hard palate}} + {{soft palate}}, ending in the {{uvula}}. The {{lingual frenulum}} ties the tongue to the floor (S06 p.6–7).",
        "The {{terminal (V-shaped) sulcus}} ({{sulcus terminalis}}) separates the root of the tongue (lingual tonsil) from the body (papillae). Circumvallate papillae lie along it and the {{foramen cecum}} sits at the tip of the V (S06 p.7; practical slides p.2).",
        "Papillae: {{filiform}} (most abundant, NO taste buds); fungiform, foliate, and {{circumvallate}} (all have taste buds).",
        "{{Intrinsic}} tongue muscles have no bony attachment and change its shape: superior longitudinal, inferior longitudinal, transverse, vertical (practical slides p.2, 8).",
        "{{Extrinsic}} tongue muscles have bony origins and change its position: {{genioglossus, hyoglossus, styloglossus, palatoglossus}} (practical slides p.2, 8).",
        "{{Hyoid}} = body + 2 greater horns + 2 lesser horns, between mandible and larynx (practical slides p.8).",
        "**Saliva** {{lubricates}}, moistens food and {{dissolves chemicals for taste}}. Minor glands are scattered over tongue, palate, lips and cheeks (S06 p.8).",
        "{{Mumps}}: fever, headache, muscle pain and poor appetite come first, then {{painful parotid swelling}} = {{parotitis}}. It spreads by droplets; the vaccine cut cases by 99% (practical slides p.5).",
        "{{Palatine tonsil}} sits between the {{palatoglossal arch}} (front) and {{palatopharyngeal arch}} (back) (practical slides p.3).",
        "Pharynx: nasopharynx → oropharynx → laryngopharynx. The {{pharyngotympanic (Eustachian) tube}} opens into the nasopharynx; the {{salpingopharyngeal fold}} runs down from it (practical slides p.4).",
        "{{Pharyngeal constrictors}} contract in sequence (peristalsis) to push the bolus into the esophagus (S06 p.11)."
      ],
      "table": {
        "headers": [
          "Salivary Gland",
          "Secretory Cells",
          "Duct Opening Site (S06 p.9)"
        ],
        "rows": [
          [
            "{{Parotid}} (largest)",
            "Serous only (watery + amylase)",
            "Inner cheek opposite {{2nd upper molar}}"
          ],
          [
            "{{Submandibular}}",
            "Mixed (serous + mucous)",
            "Floor of mouth {{lateral to lingual frenulum}}"
          ],
          [
            "{{Sublingual}}",
            "Mostly mucous",
            "{{10–12 short ducts}} on floor of mouth"
          ]
        ]
      }
    },
    {
      "title": "4. The Gut Wall & Esophagus",
      "cite": "S06 p.10–13; practical slides p.6",
      "intro": "From here to the anus the tube has the same four layers. Learn them once, then look for what each organ changes.",
      "bullets": [
        "4 universal GI wall layers (esophagus onward): {{Mucosa}}, {{Submucosa}} (vessels/nerves/glands), {{Muscularis externa}} (inner circular + outer longitudinal + autonomic nerves), {{Serosa/Adventitia}}.",
        "Esophagus: {{cervical, thoracic and abdominal}} parts (~23–24 cm thoracic, 1–2 cm abdominal). Its muscularis gradually shifts from {{skeletal to smooth muscle}} (practical slides p.6).",
        "3 constrictions where fishbones lodge: {{pharyngoesophageal junction}}, {{aortic arch / left main bronchus}}, and {{esophageal hiatus}} of diaphragm.",
        "{{GERD}}: refluxed acid erodes the lower esophagus. {{Barrett’s esophagus}}: the lining there changes from squamous to columnar (practical slides p.6); the mechanism is added from general knowledge."
      ]
    },
    {
      "title": "5. Stomach",
      "cite": "S06 p.16–26",
      "intro": "The stomach keeps the four layers but adds muscle for churning and glands for acid.",
      "heads": {
        "0": "Shape and route",
        "2": "Wall",
        "4": "Glands and ulcers"
      },
      "bullets": [
        "Food path: {{cardia}} → {{fundus}} (dome) / {{body}} → {{pylorus}} ({{pyloric antrum}} → {{pyloric canal}} → pyloric orifice) → duodenum. Greater and lesser curvatures are the two borders (S06 p.20; practical slides p.7).",
        "The {{Z line}} marks where esophageal lining meets gastric lining (practical slides p.7).",
        "{{Gastric rugae}} allow expansion and flatten as it fills; capacity is about {{1.5–4 L}} (S06 p.20).",
        "An extra {{inner oblique muscle layer}} churns food. The {{pyloric sphincter}} (thickened circular muscle) controls chyme release (hypertrophy → {{pyloric stenosis}}).",
        "**Gastric glands** empty into {{gastric pits}}, which open into the stomach cavity (S06 p.22).",
        "Gastric gland cells: {{mucous neck}} (mucus), {{parietal}} ({{HCl}}), {{chief}} ({{pepsinogen}}), {{enteroendocrine}} (gastrin).",
        "{{Peptic ulcer}}: acid leaks through a damaged mucosal barrier and erodes the wall. It may perforate into neighbouring organs such as the {{pancreas}} or liver (S06 p.16, p.22)."
      ]
    },
    {
      "title": "6. Small Intestine",
      "cite": "S06 p.16–26",
      "intro": "Chyme now meets the longest surface in the gut, built for absorption.",
      "bullets": [
        "**Small intestine** maximizes surface area via {{plicae circulares}}, {{villi}} (containing central {{lacteal}} for lipids), and {{microvilli}}.",
        "**Small-bowel villi** are about 1 mm tall. {{Absorptive cells}} carry microvilli; {{goblet cells}} secrete protective mucus (S06 p.26)."
      ],
      "table": {
        "headers": [
          "SI Segment",
          "Length / Location",
          "Hallmark Microscopic / Gross Feature"
        ],
        "rows": [
          [
            "{{Duodenum}}",
            "~25 cm; C-curve around pancreas head",
            "Submucosal {{Brunner's (duodenal) glands}}; receives bile & pancreatic ducts"
          ],
          [
            "{{Jejunum}}",
            "~2.5 m; upper left quadrant",
            "Closely packed, prominent {{circular folds (plicae circulares)}}"
          ],
          [
            "{{Ileum}}",
            "~3 m; lower right quadrant → cecum",
            "Abundant lymphoid nodules = {{Peyer's patches}}"
          ]
        ]
      }
    },
    {
      "title": "7. Liver: Structure, Blood Supply & Portal Hypertension",
      "cite": "S06 p.27–40",
      "intro": "Blood from the gut goes to the liver before the rest of the body, so the liver needs two blood supplies.",
      "heads": {
        "0": "Structure",
        "2": "Blood in, bile out",
        "5": "When the liver scars"
      },
      "bullets": [
        "Four lobes: right, left, {{caudate}} and {{quadrate}}. The {{bare area}} has no visceral peritoneum (S06 p.30).",
        "{{Falciform ligament}} carries the {{round ligament}} in its free margin. {{Porta hepatis}} transmits portal vein, hepatic artery and common bile duct.",
        "Dual inflow: {{hepatic portal vein}} ~3/4 (nutrient-rich, low oxygen) + {{hepatic artery}} ~1/4 (oxygen-rich) (S06 p.31).",
        "{{Hepatic lobule}}: central vein, sinusoids with phagocytic {{Kupffer cells}}, and portal triad.",
        "Opposite flows in a lobule: blood runs portal triad → {{sinusoid}} → {{central vein}} → hepatic vein → IVC; bile runs in {{canaliculi}} toward the {{bile duct}} (S06 p.32).",
        "{{Cirrhosis}} scars the liver → portal pressure rises → blood detours through {{portosystemic anastomoses}} into systemic veins; the spleen also enlarges (S06 p.34)."
      ],
      "table": {
        "headers": [
          "Anastomosis",
          "Portal side",
          "Systemic side",
          "When dilated"
        ],
        "rows": [
          [
            "Lower esophagus",
            "{{Left gastric vein}}",
            "Esophageal veins",
            "{{Esophageal varices}}"
          ],
          [
            "Umbilicus",
            "{{Paraumbilical veins}}",
            "Epigastric veins",
            "{{Caput medusae}}"
          ],
          [
            "Anal canal",
            "{{Superior rectal vein}}",
            "Inferior rectal veins",
            "Rectal varices / hemorrhoids (as listed on the slide)"
          ]
        ]
      }
    },
    {
      "title": "8. Bile Ducts & Pancreas",
      "cite": "S06 p.27–40",
      "intro": "Bile from the liver and enzymes from the pancreas reach the duodenum through the same opening.",
      "heads": {
        "0": "Bile",
        "3": "Pancreas"
      },
      "bullets": [
        "**Right + left hepatic ducts** → {{common hepatic duct}}; joined by the {{cystic duct}} → {{common bile duct}} → hepatopancreatic ampulla → duodenum (S06 p.35).",
        "{{Between meals}}: sphincter of Oddi closed → bile backs up the cystic duct and is stored in the gallbladder (S06 p.36).",
        "{{After a meal}}: gallbladder contracts and the sphincter opens → bile enters the duodenum (S06 p.36).",
        "{{Pancreas}}: retroperitoneal behind the stomach; head in the duodenal curve, tail reaches the splenic hilum. Mixed gland — {{pancreatic acini}} (exocrine) + {{Islets of Langerhans}} (endocrine).",
        "**Bile + main pancreatic duct** meet at the {{hepatopancreatic ampulla}} → {{major duodenal papilla}}.",
        "{{Uncinate process}} is part of the pancreatic head. The accessory duct opens at the {{minor duodenal papilla}} (S06 p.28)."
      ]
    },
    {
      "title": "9. Large Intestine, Rectum & Anal Canal",
      "cite": "S06 p.37–41",
      "intro": "What the small intestine does not absorb passes the ileocecal valve into the last part of the tract.",
      "heads": {
        "0": "Route and blood supply",
        "2": "Recognizing it",
        "4": "Rectum and anal canal"
      },
      "bullets": [
        "Route: {{cecum}} (with appendix) → ascending → {{right colic flexure}} → transverse → {{left colic flexure}} → descending → {{sigmoid}} → rectum → anal canal. The {{ileocecal valve}} guards entry (S06 p.37).",
        "{{SMA}} supplies cecum to proximal 2/3 of the transverse colon; {{IMA}} supplies the distal 1/3 of the transverse colon to the upper rectum.",
        "Hallmarks: {{teniae coli}} (3 longitudinal muscle strips), {{haustra}} (pouches) and {{epiploic appendages}} (fat tags). Haustra form because the teniae are shorter and pull the wall into pouches (S06 p.38).",
        "**Goblet-cell mucus** keeps {{gut bacteria}} away from the intestinal wall (S06 p.37).",
        "Three {{rectal valves}} hold back feces while gas passes. Anal canal is about 3–4 cm, with {{anal columns}} and valves (S06 p.40).",
        "Anal sphincters: {{internal anal sphincter}} (involuntary smooth muscle) vs. {{external anal sphincter}} (voluntary skeletal muscle).",
        "Hemorrhoids: {{internal}} lie above the anal valves and {{external}} lie below them (S06 p.41, for interest)."
      ]
    },
    {
      "title": "10. Behind the Gut: Diaphragm & Aorta",
      "cite": "Practical slides p.9",
      "intro": "The arteries you have met all come off the abdominal aorta. Put them in order from top to bottom.",
      "bullets": [
        "Diaphragm: the {{right crus}} loops around the esophageal hiatus; the {{median arcuate ligament}} joins the two crura in front of the aorta (practical slides p.9)."
      ],
      "table": {
        "title": "Abdominal aorta branches, top to bottom (practical slides p.9)",
        "headers": [
          "Order",
          "Artery",
          "Supplies"
        ],
        "rows": [
          [
            "1",
            "{{Inferior phrenic}}",
            "Diaphragm"
          ],
          [
            "2",
            "{{Celiac}}",
            "Stomach, liver, spleen"
          ],
          [
            "3",
            "{{Superior mesenteric}}",
            "Small intestine, proximal colon"
          ],
          [
            "4",
            "{{Renal}}",
            "Kidneys"
          ],
          [
            "5",
            "{{Gonadal}}",
            "Testes or ovaries"
          ],
          [
            "6",
            "{{Inferior mesenteric}}",
            "Distal colon, upper rectum"
          ]
        ]
      }
    }
  ],
  "matchPairs": [
    {
      "left": "Parotid duct",
      "right": "Opens into inner cheek opposite 2nd upper molar"
    },
    {
      "left": "Parietal cells",
      "right": "Gastric gland cells secreting HCl"
    },
    {
      "left": "Brunner's glands",
      "right": "Submucosal glands characteristic of duodenum"
    },
    {
      "left": "Kupffer cells",
      "right": "Phagocytic macrophages lining hepatic sinusoids"
    },
    {
      "left": "Teniae coli & haustra",
      "right": "Distinctive gross features of the large intestine"
    },
    {
      "left": "Filiform papillae",
      "right": "Most abundant tongue papillae; provide friction with NO taste buds"
    }
  ]
};
