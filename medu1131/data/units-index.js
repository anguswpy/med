// MEDU1131 Cells & Tissues (Histology & Pathology) — 8 Core Modules (2025–26 Archive)
export const UNITS = [
  {
    id: '01',
    title: 'Introduction to Histology & Staining',
    shortTitle: 'Intro & Stains',
    tagline: 'Four basic tissues, 2D-to-3D section interpretation, H&E staining chemistry, basophilia vs eosinophilia, and PAS.',
    figures: [
      { src: './assets/figures/u01_4tissues.jpg', caption: 'Microscopic Overview of the Four Basic Tissues (S01 p.17)' },
      { src: './assets/figures/u01_basophilic.jpg', caption: 'Basophilic Cells — Purple/Blue Hematoxylin Staining (S01 p.26)' },
      { src: './assets/figures/u01_pas.jpg', caption: 'PAS-Positive Structures — Magenta Carbohydrate Staining (S01 p.28)' }
    ],
    sections: [
      {
        title: '1. Four Basic Tissues & H&E Staining',
        cite: 'S01 p.16–28',
        bullets: [
          'The 4 basic tissues: {{Epithelial}}, {{Connective}}, {{Muscular}}, and {{Nervous}}.',
          '{{Hematoxylin}} (basic dye) stains acidic/anionic structures {{blue-purple (basophilic)}}: DNA/nuclei, RNA/ribosomes, rough ER (e.g., pancreatic acinar basal region, plasma cells).',
          '{{Eosin}} (acidic dye) stains basic/cationic structures {{pink-red (eosinophilic/acidophilic)}}: cytoplasm, mitochondria, actin/myosin filaments, collagen fibers.',
          '{{PAS (Periodic Acid–Schiff)}} stains carbohydrates/glycoproteins {{magenta}}: basement membranes, goblet cell mucin, brush borders (microvilli).'
        ]
      },
      {
        title: '2. Interpreting 2D Sections as 3D Structures',
        cite: 'S01 p.19–23',
        bullets: [
          'A coiled tube (e.g., eccrine sweat gland) appears as multiple circular/oval/C-shaped lumina clustered together in a single 2D section.',
          'Oblique cuts of simple epithelium can mimic stratified layers — always check if nuclei sit along a single basement membrane!'
        ]
      },
      {
        title: '3. Routine Tissue Processing & Special Stains',
        cite: 'S01 p.29–34',
        bullets: [
          '**Paraffin processing steps**: Fixation (10% neutral buffered formalin) → Dehydration (graded alcohols) → Clearing (xylene) → Paraffin embedding → Sectioning (4–6 μm) → Staining.',
          'Artifacts from dehydration/clearing: **lipid droplets** and **glycogen** dissolve, leaving empty clear spaces in adipocytes and hepatocytes.',
          'Special stains complement H&E by highlighting specific macromolecules (carbohydrates, collagen, elastin, reticular fibers, myelin).'
        ]
      }
    ],
    tables: [
      {
        title: 'High-Yield Histology Special Stains',
        headers: ['Stain', 'Target Structure', 'Resulting Color'],
        rows: [
          ['H&E', 'Nuclei (H) / Cytoplasm & collagen (E)', 'Blue-purple / Pink-red'],
          ['PAS', 'Glycoproteins, glycogen, basement membrane, mucin', 'Magenta'],
          ['Masson’s Trichrome', 'Collagen vs muscle / cytoplasm', 'Blue (or green) vs Red'],
          ['Verhoeff / Orcein', 'Elastic fibers', 'Black / Dark brown'],
          ['Silver (Reticulin)', 'Type III reticular fibers', 'Black delicate mesh'],
          ['Toluidine Blue', 'Mast cell granules (metachromasia)', 'Purple-magenta']
        ]
      }
    ],
    traps: 'Remember: lipid droplets and glycogen wash out during routine paraffin H&E preparation, leaving clear/empty vacuoles inside adipocytes and liver/mucous cells.',
    slideGuide: {
      title: '4-Step H&E & Special Stain Identification Algorithm',
      steps: [
        '**Step 1 (Scan low power)**: Identify overall tissue architecture (sheet/lining = epithelium, matrix/fibers = CT, bundles = muscle, branching cells/tracts = nerve).',
        '**Step 2 (Check polarity & color)**: Strong purple/blue = **basophilic** (DNA/RNA/rER); bright pink = **eosinophilic** (protein filaments, mitochondria, collagen).',
        '**Step 3 (Check clear spaces)**: Empty crisp vacuoles inside cells = washed-out **lipid** or **glycogen**; lumen = duct/gland/vessel.',
        '**Step 4 (Identify special stain)**: Magenta basement membrane/goblet = **PAS**; blue/green collagen = **Masson’s Trichrome**; black wavy fibers = **Verhoeff/Orcein** (elastic) or **Silver** (reticular).'
      ]
    }
  },
  {
    id: '02',
    title: 'Epithelial & Glandular Tissues',
    shortTitle: 'Epithelium & Glands',
    tagline: 'Simple vs stratified vs transitional epithelia, cilia vs microvilli vs stereocilia, and exocrine gland classification.',
    figures: [
      { src: './assets/figures/u02_simple_squamous.jpg', caption: 'Simple Squamous Epithelium (S01–03 p.39)' },
      { src: './assets/figures/u02_pseudostrat_cilia.jpg', caption: 'Pseudostratified Ciliated Columnar Epithelium with Goblet Cells (S01–03 p.45)' },
      { src: './assets/figures/u02_strat_squam_kerat.jpg', caption: 'Stratified Squamous Keratinized Epithelium (S01–03 p.47)' },
      { src: './assets/figures/u02_transitional.jpg', caption: 'Transitional Epithelium / Urothelium (S01–03 p.48)' },
      { src: './assets/figures/u02_seromucous.jpg', caption: 'Mucous, Serous & Mixed Seromucous Glands (S01–03 p.59)' }
    ],
    sections: [
      {
        title: '1. Classifying Surface Epithelia',
        cite: 'S01–03 p.34–48',
        bullets: [
          '{{Simple squamous}}: diffusion/filtration (alveoli, Bowman’s capsule, vascular endothelium, mesothelium).',
          '{{Pseudostratified ciliated columnar}} (respiratory epithelium): all cells touch basement membrane; nuclei at varied heights + goblet cells.',
          '{{Stratified squamous}} (non-keratinized: oral cavity, esophagus, vagina; keratinized: skin). Always inspect the {{topmost/superficial layer}} to classify!',
          '{{Transitional epithelium (urothelium)}}: renal pelvis, ureter, bladder — large dome-shaped {{umbrella cells}} on top (may be binucleated) that stretch when distended.'
        ]
      },
      {
        title: '2. Apical Specializations & Gland Types',
        cite: 'S01–03 p.52–62',
        bullets: [
          '{{Microvilli}}: short, even-height brush border (actin core) for absorption (intestine, renal PCT).',
          '{{Stereocilia}}: very long, branched, non-motile microvilli (actin core; epididymis, inner ear).',
          '{{Cilia}}: long, uneven/wavy, motile projections (9+2 microtubule axoneme + basal body) for sweeping mucus (trachea, oviduct).',
          '{{Serous acini}}: dark purple/basophilic cytoplasm, round central nuclei, watery proteinaceous secretion (parotid, exocrine pancreas). {{Mucous acini}}: pale foamy cytoplasm, flattened basal nuclei. {{Seromucous}}: pale mucous acini capped by dark {{serous demilunes}} (submandibular/sublingual).'
        ]
      },
      {
        title: '3. Intercellular Junctions & Exocrine Secretion Modes',
        cite: 'S01–03 p.63–68',
        bullets: [
          'Apical-to-basal **junctional complex**: {{Zonula occludens}} (tight junction; claudin/occludin, blocks paracellular leakage) → {{Zonula adherens}} (cadherin + actin belt) → {{Macula adherens / desmosome}} (intermediate filaments/keratin; spot welds resisting shear) → {{Gap junctions}} (connexons; ion/electrical coupling).',
          '{{Hemidesmosomes}} anchor basal epithelial cells to the **basement membrane** (integrins; vs. desmosomes linking cell-to-cell).',
          '**Exocrine secretion modes**: {{Merocrine}} (exocytosis, intact cell — sweat/salivary/pancreas), {{Apocrine}} (apical cytoplasm pinched off — mammary lipid), {{Holocrine}} (entire cell disintegrates — sebaceous gland).'
        ]
      }
    ],
    tables: [
      {
        title: 'Apical Specializations Comparison',
        headers: ['Feature', 'Microvilli', 'Stereocilia', 'Cilia'],
        rows: [
          ['Core Filament', 'Actin', 'Actin', 'Microtubules (9+2)'],
          ['Motility', 'Non-motile', 'Non-motile', 'Motile (dynein)'],
          ['Key Locations', 'Small intestine, PCT', 'Epididymis, inner ear', 'Trachea, oviduct']
        ]
      }
    ],
    traps: 'Spot Test Debriefing: Distinguish stratified cuboidal ducts (2 cuboidal layers) from small blood vessels (inner flat simple squamous endothelium!).',
    slideGuide: {
      title: '4-Step Epithelium & Gland Identification Checklist',
      steps: [
        '**Step 1 (Count layers)**: Single row touching basement membrane = **simple** (or **pseudostratified** if nuclei vary in height); ≥2 layers = **stratified**.',
        '**Step 2 (Inspect topmost layer)**: Flat = **squamous**; square = **cuboidal**; tall = **columnar**; dome-shaped umbrella cells = **transitional (urothelium)**.',
        '**Step 3 (Check apical border)**: Even short brush border = **microvilli**; wavy motile hair + goblet cells = **cilia**; ultra-long branched tufts = **stereocilia**.',
        '**Step 4 (Gland acini)**: Dark purple basal cytoplasm + round central nucleus = **serous**; pale foamy + flat basal nucleus = **mucous**; pale capped by dark crescent = **seromucous (demilunes)**.'
      ]
    }
  },
  {
    id: '03',
    title: 'Connective Tissues & Extracellular Matrix',
    shortTitle: 'Connective Tissue',
    tagline: 'Loose vs dense regular vs dense irregular CT, CT cells (fibroblast, plasma cell, mast cell), and collagen/elastic/reticular fibers.',
    figures: [
      { src: './assets/figures/u03_loose_ct.jpg', caption: 'Loose (Areolar) Connective Tissue (S01–03 p.72)' },
      { src: './assets/figures/u03_dense_reg_ct.jpg', caption: 'Dense Regular Connective Tissue (S01–03 p.74)' }
    ],
    sections: [
      {
        title: '1. Connective Tissue Proper & Fibers',
        cite: 'S01–03 p.69–89',
        bullets: [
          '{{Loose (areolar) CT}}: abundant cells & ground substance, sparse random fibers (lamina propria, submucosa).',
          '{{Dense irregular CT}}: thick randomly oriented collagen bundles resisting multidirectional tension (reticular dermis).',
          '{{Dense regular CT}}: parallel tightly packed collagen resisting unidirectional pull (tendons, ligaments).',
          'Fibers: {{Collagen}} (Type I thickest/pink on H&E), {{Elastic}} (stretchy; Verhoeff/Orcein black/brown), {{Reticular}} (Type III delicate meshwork; silver stain black).'
        ]
      },
      {
        title: '2. Key Connective Tissue Cells',
        cite: 'S01–03 p.77–84',
        bullets: [
          '{{Fibroblasts}}: spindle-shaped; resting = flattened dark heterochromatic nucleus (fibrocyte).',
          '{{Plasma cells}}: eccentric “{{clock-face / cartwheel}}” nucleus + pale perinuclear halo (Golgi) → secrete antibodies.',
          '{{Mast cells}}: basophilic metachromatic granules (histamine, heparin; toluidine blue).'
        ]
      },
      {
        title: '3. Collagen Types I–IV & Adipose Tissue',
        cite: 'S01–03 p.85–92',
        bullets: [
          '**Collagen distribution** (*"Be (I) So (II) Totally (III) Cool (IV)"*): {{Type I}} (bone, tendon, dermis, scar), {{Type II}} (hyaline & elastic cartilage, nucleus pulposus), {{Type III}} (reticular fibers: liver, spleen, lymph nodes, blood vessels), {{Type IV}} (basement membrane / basal lamina).',
          '{{White (unilocular) adipose}}: single large lipid droplet flattening nucleus to the rim (signet-ring appearance); energy storage & cushioning.',
          '{{Brown (multilocular) adipose}}: numerous small lipid droplets + abundant mitochondria (**UCP-1 / thermogenin**) for non-shivering thermogenesis in newborns.'
        ]
      }
    ],
    traps: 'Always state BOTH the cell type AND its hallmark (e.g., plasma cell = eccentric clock-face nucleus + Golgi halo) in Spot Test explanations.',
    slideGuide: {
      title: 'Connective Tissue & Key Cell Spot-Test Checklist',
      steps: [
        '**Step 1 (Ratio of cells to fibers)**: Lots of white ground substance + varied cells = **loose (areolar) CT**; mostly thick pink collagen = **dense CT**.',
        '**Step 2 (Fiber alignment)**: Parallel wavy pink ribbons = **dense regular CT** (tendon/ligament); swirling multidirectional chunks = **dense irregular CT** (dermis).',
        '**Step 3 (Rule in key cells)**: Eccentric **clock-face nucleus + pale Golgi halo** = **plasma cell**; dark purple metachromatic granules = **mast cell**; flattened dark spindle = **fibrocyte**.'
      ]
    }
  },
  {
    id: '04',
    title: 'Muscular Tissues',
    shortTitle: 'Muscle',
    tagline: 'Skeletal, cardiac, and smooth muscle ultrastructure, intercalated discs, Purkinje fibers, and regeneration capacity.',
    figures: [
      { src: './assets/figures/u04_muscle_compare.jpg', caption: 'Comparison of Skeletal, Cardiac & Smooth Muscle (S04 p.39)' },
      { src: './assets/figures/u04_intercalated_disc.jpg', caption: 'Cardiac Muscle Intercalated Discs (S04 p.30)' }
    ],
    sections: [
      {
        title: '1. Three Muscle Types Side-by-Side',
        cite: 'S04 p.3–51',
        bullets: [
          '{{Skeletal}}: long cylindrical unbranched fibers, striated, {{multiple peripheral flattened nuclei}}, voluntary. Regenerates via {{satellite cells}}.',
          '{{Cardiac}}: branched striated fibers, {{1–2 central nuclei}}, {{intercalated discs}} (fascia adherens + desmosomes + gap junctions), involuntary. Minimal regeneration.',
          '{{Smooth}}: fusiform/spindle-shaped, {{NO striations}}, single central nucleus ({{corkscrew/pleated}} when contracted), involuntary. Good regeneration via pericytes/mitosis.'
        ]
      },
      {
        title: '2. Sarcomere Organization & Connective Tissue Wrappings',
        cite: 'S04 p.15–26',
        bullets: [
          '{{Sarcomere}} (Z-line to Z-line): **A-band** (dark, full myosin length — **stays constant** on contraction), **I-band** (light, actin only — shortens), **H-zone** (central myosin only — shortens), **M-line** (anchors thick filaments).',
          'Skeletal muscle CT sheaths (outer → inner): {{Epimysium}} (entire muscle) → {{Perimysium}} (fascicle) → {{Endomysium}} (individual muscle fiber).',
          '{{Purkinje fibers}} (cardiac conduction): larger subendocardial cells with **pale glycogen-rich cytoplasm** and fewer peripheral myofibrils.'
        ]
      }
    ],
    tables: [
      {
        title: 'Muscle Histology Quick Compare',
        headers: ['Feature', 'Skeletal', 'Cardiac', 'Smooth'],
        rows: [
          ['Striations', 'Yes', 'Yes', 'No'],
          ['Nuclei', 'Multiple, peripheral', '1–2, central', '1, central'],
          ['Branching / Discs', 'No / No', 'Yes / Intercalated discs', 'No / Gap junctions'],
          ['T-tubule triad/diad', 'Triad (A–I junction)', 'Diad (Z line)', 'None (caveolae)']
        ]
      }
    ],
    traps: 'Spot Test Debriefing: Branching of cardiac myocytes is NOT obvious in cross-section — look for central nuclei and perinuclear halo instead!',
    slideGuide: {
      title: 'Muscle Identification Checklist (Longitudinal & Cross-Section)',
      steps: [
        '**Step 1 (Check striations)**: Clear A/I cross-striations = **skeletal** or **cardiac**; completely smooth eosinophilic cytoplasm = **smooth muscle**.',
        '**Step 2 (Check nuclei position)**: Multiple flat **peripheral** nuclei = **skeletal**; 1–2 round **central** nuclei (often with pale perinuclear halo) = **cardiac**.',
        '**Step 3 (Confirm hallmark)**: Dark transverse step-like bars (**intercalated discs**) + branching = **cardiac**; tapered **corkscrew** nucleus = contracted **smooth muscle**.'
      ]
    }
  },
  {
    id: '05',
    title: 'Nervous Tissues',
    shortTitle: 'Nervous',
    tagline: 'Neurons, Nissl bodies, myelination (Schwann vs oligodendrocyte), nodes of Ranvier, ganglia, and CNS neuroglia.',
    figures: [
      { src: './assets/figures/u05_nerve_org.jpg', caption: 'Peripheral Nerve Organization — Epineurium, Perineurium, Endoneurium (S05 p.18)' },
      { src: './assets/figures/u05_sensory_ganglion.jpg', caption: 'Sensory (Dorsal Root) Ganglion with Satellite Cells (S05 p.24)' }
    ],
    sections: [
      {
        title: '1. Neuron, Myelination & Peripheral Nerve',
        cite: 'S05 p.4–20',
        bullets: [
          '{{Nissl bodies}}: basophilic rough ER clumps in neuron soma & dendrites (absent at axon hillock!).',
          'Myelination: {{Schwann cells}} (PNS, 1 cell = 1 internode) vs {{Oligodendrocytes}} (CNS, 1 cell myelinates multiple axons).',
          'Peripheral nerve wrappings: {{Endoneurium}} (around individual axon), {{Perineurium}} (around fascicle), {{Epineurium}} (outermost dense irregular CT).'
        ]
      },
      {
        title: '2. Sensory vs. Autonomic Ganglia',
        cite: 'S05 p.23–36',
        bullets: [
          '{{Sensory (DRG)}}: pseudounipolar neurons, large round {{central}} nuclei, {{complete ring}} of satellite cells, orderly fiber bundles.',
          '{{Autonomic ganglion}}: multipolar neurons, {{eccentric}} nuclei (may contain lipofuscin), {{incomplete/sparse}} satellite cells.'
        ]
      },
      {
        title: '3. CNS Neuroglia & Cerebellar Cortex Layers',
        cite: 'S05 p.37–46',
        bullets: [
          '{{Astrocytes}}: star-shaped, **GFAP+**, form glia limitans & maintain **blood-brain barrier (BBB)**, scar/gliosis.',
          '{{Microglia}}: **mesodermal (yolk sac) origin**, phagocytic CNS macrophages.',
          '{{Ependymal cells}}: simple cuboidal–columnar ciliated cells lining ventricles & central canal (CSF circulation).',
          '{{Cerebellar cortex}} (outer → inner): **Molecular layer** (few cells, parallel fibers) → **Purkinje cell layer** (single row of giant flask-shaped neurons) → **Granular layer** (densely packed dark nuclei).'
        ]
      }
    ],
    traps: 'Spot Test Debriefing: Cross-section of a myelinated axon bundle shows "circle-dot" rings (pale myelin around dark axon dot) — do NOT confuse with a coiled sweat gland or nucleolus!',
    slideGuide: {
      title: 'Nervous Tissue & Ganglia Identification Checklist',
      steps: [
        '**Step 1 (Find neuron somas)**: Giant round cells with pale vesicular nucleus + prominent owl-eye nucleolus + purple **Nissl clumps** = neuron cell bodies.',
        '**Step 2 (DRG vs Autonomic ganglion)**: **Central nucleus + complete ring of satellite cells** + tidy axon bundles = **sensory (DRG)**; **eccentric nucleus + sparse satellite cells** = **autonomic**.',
        '**Step 3 (Peripheral nerve vs Cerebellum)**: Wavy eosinophilic bundles wrapped by perineurium + "circle-dot" rings in XS = **peripheral nerve**; 3-layer cortex with giant flask-shaped **Purkinje cells** = **cerebellum**.'
      ]
    }
  },
  {
    id: '06',
    title: 'Skin & Appendages',
    shortTitle: 'Skin',
    tagline: 'Epidermal layers (thick vs thin skin), keratinocytes/melanocytes/Langerhans/Merkel cells, sweat vs sebaceous glands, and Pacinian corpuscles.',
    figures: [
      { src: './assets/figures/u06_thick_thin_skin.jpg', caption: 'Thick Skin vs. Thin Skin Comparison (S06 p.21)' },
      { src: './assets/figures/u06_sebaceous_gland.jpg', caption: 'Sebaceous (Holocrine) Gland (S06 p.28)' },
      { src: './assets/figures/u06_eccrine_sweat.jpg', caption: 'Eccrine Sweat Gland (S06 p.29)' }
    ],
    sections: [
      {
        title: '1. Epidermal Layers & Thick vs Thin Skin',
        cite: 'S06 p.5–22',
        bullets: [
          'Bottom → Top ({{Come, Let’s Get Sun Burned}}): {{Basale}} (stem cells), {{Spinosum}} (desmosomes), {{Granulosum}} (keratohyalin granules), {{Lucidum}} ({{ONLY in thick skin!}}), {{Corneum}} (dead keratinized cells preventing {{dehydration & microbial/fungal invasion}}).',
          '{{Thick skin}} (palms, soles): thick stratum corneum + stratum lucidum + NO hair/sebaceous glands; abundant eccrine sweat glands.'
        ]
      },
      {
        title: '2. Skin Appendages & Receptors',
        cite: 'S06 p.24–33',
        bullets: [
          '{{Sebaceous gland}}: {{holocrine}} (whole cell disintegrates into sebum), pale foamy cells, drains into hair follicle.',
          '{{Eccrine sweat gland}}: simple coiled tubular; merocrine watery sweat for thermoregulation. Narrow lumen + pale/dark cells + myoepithelial cells.',
          '{{Pacinian corpuscle}}: onion-like concentric lamellae in dermis/hypodermis (vibration/deep pressure). No RBCs/endothelium inside!'
        ]
      },
      {
        title: '3. Non-Keratinocyte Epidermal Cells & Meissner Corpuscle',
        cite: 'S06 p.34–40',
        bullets: [
          '{{Melanocytes}}: neural crest origin, sit in **stratum basale**; synthesize melanin in melanosomes transferred to keratinocytes for UV protection.',
          '{{Langerhans cells}}: bone-marrow-derived **antigen-presenting (dendritic) cells** in **stratum spinosum** (Birbeck granules on EM).',
          '{{Merkel cells}}: touch-receptor mechanoreceptors in **stratum basale** paired with free sensory nerve endings.',
          '{{Meissner’s corpuscle}}: encapsulated oval receptor in **dermal papillae** of glabrous (hairless) skin — detects **fine/light touch** (vs. deep Pacinian vibration).'
        ]
      }
    ],
    traps: 'Spot Test Debriefing: Distinguish a Pacinian corpuscle (concentric acellular lamellae around a tiny nerve core) from a muscular arteriole (contains endothelial lining & RBCs!).',
    slideGuide: {
      title: 'Skin, Glands & Receptors Spot-Test Checklist',
      steps: [
        '**Step 1 (Thick vs Thin skin)**: Giant flaky pink **stratum corneum** + glassy **stratum lucidum** + NO hair follicles = **thick skin** (palm/sole).',
        '**Step 2 (Sebaceous vs Eccrine sweat gland)**: Pale foamy grape-like clusters emptying into hair follicle = **sebaceous (holocrine)**; tight coiled tubular cluster with clear narrow lumen + dark/pale cells = **eccrine sweat**.',
        '**Step 3 (Pacinian vs Arteriole)**: Onion-skin concentric layers with NO lumen/NO RBCs = **Pacinian corpuscle**; lined by flat endothelium + pink RBCs inside = **blood vessel**.'
      ]
    }
  },
  {
    id: '07',
    title: 'Tendons & Ligaments',
    shortTitle: 'Tendons & Ligaments',
    tagline: 'Tendon vs ligament morphology, tenocytes/fibroblasts, peritenon sheaths, myotendinous & osteotendinous (enthesis) junctions.',
    figures: [
      { src: './assets/figures/u07_tendon_ligament.jpg', caption: 'Tendon vs. Ligament Histological Features (S07 p.10)' },
      { src: './assets/figures/u07_enthesis_zones.jpg', caption: 'Zones of Fibrocartilaginous Enthesis (S07 p.17)' }
    ],
    sections: [
      {
        title: '1. Tendon vs. Ligament Identification',
        cite: 'S07 p.3–10',
        bullets: [
          '{{Tendon}} (muscle → bone): dense regular CT, very parallel Type I collagen, {{FEWER resting fibroblasts (tendinocytes)}} aligned in neat single-file rows.',
          '{{Ligament}} (bone → bone): slightly less regular/more wavy collagen, slightly more elastic fibers, {{HIGHER proportion of fibroblasts}}.'
        ]
      },
      {
        title: '2. Enthesis (Bone–Tendon Junctions)',
        cite: 'S07 p.13–19',
        bullets: [
          '{{Fibrous enthesis}}: tendon inserts directly into periosteum/bone via perforating {{Sharpey’s fibers}}.',
          '{{Fibrocartilaginous enthesis}} (4 zones): (1) Tendon → (2) Uncalcified fibrocartilage → (3) {{Tidemark}} + Calcified fibrocartilage → (4) Bone.'
        ]
      },
      {
        title: '3. Peritenon Sheaths & Cartilage Growth Mechanisms',
        cite: 'S07 p.20–26',
        bullets: [
          'Tendon connective tissue hierarchy: {{Endotenon}} (wraps individual collagen fascicles, carries tiny vessels) → {{Epitenon}} (surrounds entire tendon) → {{Paratenon}} (loose outer sleeve aiding gliding).',
          '**Myotendinous junction (MTJ)**: deep sarcolemmal finger-like invaginations increase surface area to transmit tensile force safely from muscle to collagen.',
          'Tendons are **hypovascular** (slow healing!), making overuse tendinopathy and mid-substance Achilles rupture clinically common.'
        ]
      }
    ],
    traps: 'Spot Test Debriefing: The best way to distinguish tendon from ligament under the microscope is the proportion of resting fibroblasts (lower & more linear in tendon).',
    slideGuide: {
      title: 'Tendon vs. Ligament & Enthesis Checklist',
      steps: [
        '**Step 1 (Tendon vs Ligament)**: Very parallel Type I collagen + **sparse single-file flat tendinocytes** = **tendon**; slightly wavier bundles + **noticeably higher fibroblast density** = **ligament**.',
        '**Step 2 (Enthesis zones)**: Scan from fibrous collagen straight into bone — look for the 4-zone transition (**Tendon → Uncalcified fibrocartilage → Tidemark → Calcified fibrocartilage → Bone**).'
      ]
    }
  },
  {
    id: '08',
    title: 'Cartilages & Bones',
    shortTitle: 'Cartilage & Bone',
    tagline: 'Hyaline/elastic/fibrocartilage, articular vs epiphyseal growth plate zones, osteon/Haversian system, and 4 bone cell types.',
    figures: [
      { src: './assets/figures/u08_3cartilages.jpg', caption: 'Hyaline, Elastic & Fibrocartilage Comparison (S08 p.10)' },
      { src: './assets/figures/u08_osteon.jpg', caption: 'Compact Bone Osteon / Haversian System (S08 p.31)' },
      { src: './assets/figures/u08_epiphyseal_plate.jpg', caption: 'Epiphyseal Growth Plate — Endochondral Ossification Zones (S08 p.38)' }
    ],
    sections: [
      {
        title: '1. Three Types of Cartilage & Growth Plate',
        cite: 'S08 p.3–17, 36–39',
        bullets: [
          '{{Hyaline}} (Type II collagen, glassy basophilic matrix, isogenous groups): trachea, ribs, articular surfaces (NO perichondrium on articular surface!).',
          '{{Elastic}} (Type II + elastic fibers): auricle/pinna, epiglottis.',
          '{{Fibrocartilage}} (Type I + II, rows of chondrocytes, NO perichondrium): intervertebral discs, pubic symphysis, menisci.',
          '{{Epiphyseal plate zones}}: Resting → {{Proliferation}} (stacked coins) → {{Hypertrophy}} (swollen chondrocytes) → Calcification → Ossification.'
        ]
      },
      {
        title: '2. Bone Cells & Compact Bone Osteon',
        cite: 'S08 p.22–32',
        bullets: [
          '{{Osteogenic cells}}: flattened stem cells in periosteum/endosteum.',
          '{{Osteoblasts}}: plump cuboidal basophilic row on bone surface with eccentric nucleus & clear nucleolus; secrete {{osteoid}}.',
          '{{Osteocytes}}: star-shaped mature cells trapped inside {{lacunae}} (communicate via {{canaliculi}}).',
          '{{Osteoclasts}}: giant {{multinucleated}} acidophilic cells sitting in {{Howship’s lacunae}}; resorb bone via ruffled border (monocyte/macrophage lineage).'
        ]
      },
      {
        title: '3. Osteon Architecture & Cartilage Growth',
        cite: 'S08 p.33–42',
        bullets: [
          '{{Osteon (Haversian system)}}: concentric lamellae surrounding a longitudinal **Haversian canal** (vessels & nerves); transverse **Volkmann’s canals** interconnect adjacent osteons.',
          '**Cartilage growth**: {{Interstitial growth}} (mitosis of existing chondrocytes → isogenous groups, from inside) vs. {{Appositional growth}} (chondroblasts from inner perichondrium, adding new layers to surface).',
          '**Intramembranous vs. Endochondral ossification**: flat skull bones & clavicle form directly from mesenchyme (intramembranous); long bones replace a **hyaline cartilage template** (endochondral).'
        ]
      }
    ],
    tables: [
      {
        title: 'Three Types of Cartilage Comparison',
        headers: ['Type', 'Collagen / Fibers', 'Perichondrium', 'Key Locations'],
        rows: [
          ['Hyaline', 'Type II (glassy matrix)', 'Yes (except articular)', 'Trachea, ribs, articular surfaces'],
          ['Elastic', 'Type II + Elastic fibers', 'Yes', 'Pinna (ear), epiglottis, Eustachian tube'],
          ['Fibrocartilage', 'Type I + II (dense rows)', 'NO', 'IV discs, pubic symphysis, menisci']
        ]
      }
    ],
    traps: 'Spot Test Debriefing: Distinguish articular cartilage (no growth zones, rests on subchondral bone) from epiphyseal growth plate (organized columns of proliferating & hypertrophic chondrocytes!).',
    slideGuide: {
      title: 'Cartilage, Bone & Growth Plate Identification Checklist',
      steps: [
        '**Step 1 (Cartilage type)**: Glassy smooth purple matrix + isogenous groups = **hyaline**; dark wavy elastic fibers = **elastic**; dense pink collagen rows + NO perichondrium = **fibrocartilage**.',
        '**Step 2 (Articular vs Growth Plate)**: Random chondrocytes with NO stacked columns = **articular cartilage**; neat vertical stacks (**Resting → Proliferation → Hypertrophy → Calcification → Ossification**) = **epiphyseal plate**.',
        '**Step 3 (Bone cells)**: Single row of plump purple cuboidal cells on surface = **osteoblasts**; star cells trapped in lacunae = **osteocytes**; giant **multinucleated pink cell** in a pit (**Howship’s lacuna**) = **osteoclast**.'
      ]
    }
  }
];

export const UNITS_BY_ID = Object.fromEntries(UNITS.map(u => [u.id, u]));
