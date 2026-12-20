// MEDU1131 Histology MCQ Bank (Grounded in Kahoots & 2024–25 Debriefing)
export const MCQS = [
  {
    id: 'h-q01', unit: '01', pastPaper: true, source: 'Lec 01 / Quiz Style',
    stem: 'Which component of routine H&E staining colors nucleic acids (DNA/RNA) and rough endoplasmic reticulum purple-blue (basophilic)?',
    options: ['Eosin (acidic dye)', 'Hematoxylin (basic dye)', 'Periodic acid–Schiff (PAS)', 'Silver nitrate'],
    answer: 1,
    explain: 'Hematoxylin is a basic (cationic) dye that binds negatively charged (anionic) phosphate groups in DNA, RNA, and ribosomes.'
  },
  {
    id: 'h-q02', unit: '01', pastPaper: true, source: 'Lec 01',
    stem: 'PAS (Periodic Acid–Schiff) staining turns which of the following structures bright MAGENTA?',
    options: ['Collagen Type I bundles', 'Elastin fibers', 'Basement membranes & goblet cell mucin', 'Adipocyte lipid droplets'],
    answer: 2,
    explain: 'PAS detects carbohydrate-rich macromolecules (glycogen, glycoproteins, mucins, basement membranes). Lipid dissolves during paraffin processing.'
  },
  {
    id: 'h-q03', unit: '02', pastPaper: true, source: 'Spot Debrief 24-25',
    stem: 'How do you reliably distinguish CILIA from MICROVILLI under light microscopy?',
    options: ['Cilia are shorter and completely uniform in height', 'Cilia are longer and uneven/wavy; microvilli form an even-height brush border', 'Microvilli have a 9+2 microtubule axoneme', 'Cilia only occur in absorptive intestinal enterocytes'],
    answer: 1,
    explain: 'Per the 24-25 Spot Test Debriefing: cilia are longer and uneven in length (motile, 9+2 microtubules); microvilli are shorter, even-height brush-border projections (actin core).'
  },
  {
    id: 'h-q04', unit: '02', pastPaper: true, source: 'Spot Debrief 24-25',
    stem: 'To differentiate stratified squamous epithelium from transitional epithelium (urothelium), which layer is MOST diagnostic?',
    options: ['Basal cell layer touching basement membrane', 'Middle polyhedral layers', 'Topmost (superficial) layer of cells', 'Underlying lamina propria'],
    answer: 2,
    explain: 'Look at the topmost layer: stratified squamous ends in flattened squamous cells; transitional epithelium ends in large dome-shaped umbrella cells (sometimes binucleated).'
  },
  {
    id: 'h-q05', unit: '02', pastPaper: true, source: 'Spot Debrief 24-25',
    stem: 'A student confuses a double-cuboidal sweat gland duct with a small blood vessel. What feature confirms it is a vascular structure?',
    options: ['Presence of purple nuclei', 'Inner lining of flat simple squamous endothelium', 'Outer layer of adipose tissue', 'PAS-positive basement membrane'],
    answer: 1,
    explain: 'Blood vessels ALWAYS have an innermost layer of flattened simple squamous endothelial cells lining the lumen.'
  },
  {
    id: 'h-q06', unit: '03', pastPaper: true, source: 'Kahoot / Lec 03',
    stem: 'Which connective tissue cell displays an eccentric "clock-face" (cartwheel) nucleus and a pale perinuclear Golgi halo?',
    options: ['Macrophage', 'Fibroblast', 'Plasma cell', 'Mast cell'],
    answer: 2,
    explain: 'Plasma cells (activated B cells) synthesize abundant antibodies using extensive rough ER (basophilic cytoplasm) and a prominent pale Golgi halo beside an eccentric clock-face nucleus.'
  },
  {
    id: 'h-q07', unit: '03', pastPaper: false, source: 'Mock',
    stem: 'Which connective tissue fiber is composed of Type III collagen and stained black with silver (argyrophilic) stains?',
    options: ['Collagen Type I', 'Elastic fibers', 'Reticular fibers', 'Sharpey’s fibers'],
    answer: 2,
    explain: 'Reticular fibers (Type III collagen) form delicate supporting networks in lymphoid organs, liver, and bone marrow; they stain black with silver.'
  },
  {
    id: 'h-q08', unit: '04', pastPaper: true, source: 'Spot Debrief 24-25',
    stem: 'Why is branching of cardiac myocytes NOT reliable for identifying cardiac muscle in a CROSS-SECTION?',
    options: ['Cardiac muscle does not branch in humans', 'Branching is obscured in transverse cut; rely on central nuclei & perinuclear halo instead', 'Intercalated discs only exist in skeletal muscle', 'Cardiac nuclei are always peripheral'],
    answer: 1,
    explain: 'Per the 24-25 Debriefing: branching is clearly seen in longitudinal section, NOT cross-section. Look for 1–2 central nuclei (vs peripheral in skeletal).'
  },
  {
    id: 'h-q09', unit: '04', pastPaper: true, source: 'Kahoot Muscle',
    stem: 'Which muscle type has multiple FLATTENED, PERIPHERAL nuclei and regenerates via satellite cells?',
    options: ['Skeletal muscle', 'Cardiac muscle', 'Smooth muscle', 'Purkinje fibers'],
    answer: 0,
    explain: 'Skeletal muscle fibers are multinucleated syncytia with peripheral flattened nuclei; satellite cells serve as stem cells for repair.'
  },
  {
    id: 'h-q10', unit: '05', pastPaper: true, source: 'Spot Debrief 24-25',
    stem: 'A cross-section of a myelinated peripheral nerve shows pale "circle-dot" rings. What is the central "dot" and pale "ring"?',
    options: ['Nucleolus inside a nucleus', 'Axon dot surrounded by dissolved myelin sheath ring', 'Secretory lumen of a sweat gland', 'Lipid droplet inside an adipocyte'],
    answer: 1,
    explain: 'Lipid-rich myelin dissolves during paraffin H&E preparation leaving a pale ring around the centrally stained axon dot.'
  },
  {
    id: 'h-q11', unit: '05', pastPaper: true, source: 'Kahoot Nervous',
    stem: 'Which neuroglial cell forms myelin sheaths in the CENTRAL nervous system (CNS)?',
    options: ['Schwann cell', 'Astrocyte', 'Oligodendrocyte', 'Microglia'],
    answer: 2,
    explain: 'Oligodendrocytes myelinate multiple CNS axons; Schwann cells myelinate single PNS axon internodes.'
  },
  {
    id: 'h-q12', unit: '06', pastPaper: true, source: 'Spot Debrief 24-25',
    stem: 'Which epidermal layer is present ONLY in thick skin (palms and soles)?',
    options: ['Stratum basale', 'Stratum granulosum', 'Stratum lucidum', 'Stratum corneum'],
    answer: 2,
    explain: 'Stratum lucidum is the translucent eosinophilic layer found exclusively in thick skin between granulosum and corneum.'
  },
  {
    id: 'h-q13', unit: '06', pastPaper: true, source: 'Spot Debrief 24-25',
    stem: 'How do you distinguish a Pacinian corpuscle from a small muscular arteriole in the dermis?',
    options: ['Pacinian corpuscle has concentric acellular lamellae around a tiny nerve core, NO endothelium or RBCs', 'Arteriole lacks any circular layers', 'Pacinian corpuscle contains RBCs inside its center', 'Arteriole is always located inside the stratum corneum'],
    answer: 0,
    explain: 'Pacinian corpuscles resemble sliced onions with concentric lamellae and a central unmyelinated nerve ending — never endothelial lining or RBCs.'
  },
  {
    id: 'h-q14', unit: '07', pastPaper: true, source: 'Spot Debrief 24-25',
    stem: 'What is the BEST histological clue to distinguish a TENDON from a LIGAMENT on H&E?',
    options: ['Tendons contain abundant blood vessels', 'Tendons have a lower proportion of resting fibroblasts aligned in neat parallel rows', 'Ligaments lack collagen Type I', 'Tendons contain elastic cartilage'],
    answer: 1,
    explain: 'Per the 24-25 Debriefing: compare the proportion of resting fibroblasts (tendinocytes) — fewer and more neatly linear in tendon than ligament.'
  },
  {
    id: 'h-q15', unit: '08', pastPaper: true, source: 'Spot Debrief 24-25',
    stem: 'Which feature reliably identifies an EPIPHYSEAL GROWTH PLATE rather than articular cartilage?',
    options: ['Glassy basophilic matrix', 'Absence of perichondrium', 'Organized columns of proliferating and hypertrophic chondrocytes (endochondral ossification)', 'Presence of elastic fibers'],
    answer: 2,
    explain: 'Epiphyseal plates display distinct zones (resting → proliferation → hypertrophy → calcification → ossification) that drive long bone elongation.'
  },
  {
    id: 'h-q16', unit: '08', pastPaper: true, source: 'Spot Debrief 24-25',
    stem: 'Which bone cell is a giant MULTINUCLEATED acidophilic cell sitting in a resorption bay (Howship’s lacuna)?',
    options: ['Osteogenic cell', 'Osteoblast', 'Osteocyte', 'Osteoclast'],
    answer: 3,
    explain: 'Osteoclasts derive from the monocyte/macrophage lineage, contain multiple nuclei, and resorb bone matrix via a ruffled border.'
  }
];
