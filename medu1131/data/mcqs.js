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
  },
  // ── Basic Pathology Online Assessment Questions ──────────────────────────
  {
    id: 'h-q17', unit: '01', pastPaper: true, source: 'Pathology Assessment',
    stem: 'Which of the following is NOT a characteristic feature of apoptosis?',
    options: ['Cell shrinkage and chromatin condensation', 'Formation of membrane-bound apoptotic bodies', 'Requires ATP and caspase activation', 'Triggers prominent inflammation in surrounding tissue'],
    answer: 3,
    explain: 'Apoptosis is programmed cell death with an intact plasma membrane; apoptotic bodies are phagocytosed cleanly without leaking intracellular contents or causing inflammation.'
  },
  {
    id: 'h-q18', unit: '01', pastPaper: true, source: 'Pathology Assessment',
    stem: 'Which family of cysteine-aspartate proteases plays the central execution role in apoptosis?',
    options: ['Matrix metalloproteinases (MMPs)', 'Caspases', 'Proteasomes', 'DNA polymerases'],
    answer: 1,
    explain: 'Initiator (e.g., caspase-8, -9) and executioner (e.g., caspase-3) caspases drive controlled breakdown of nuclear and cytoskeletal proteins during apoptosis.'
  },
  {
    id: 'h-q19', unit: '02', pastPaper: true, source: 'Pathology Assessment',
    stem: 'Chronic tobacco smoking changes bronchial epithelium from pseudostratified ciliated columnar to stratified squamous epithelium. Which cellular adaptation is this?',
    options: ['Hyperplasia', 'Hypertrophy', 'Metaplasia', 'Atrophy'],
    answer: 2,
    explain: 'Metaplasia is the reversible replacement of one differentiated mature cell type by another better able to tolerate chronic stress (here, smoke irritation).'
  },
  {
    id: 'h-q20', unit: '02', pastPaper: true, source: 'Pathology Assessment',
    stem: 'Which of the following BEST defines metaplasia?',
    options: ['Increase in the number of cells in a tissue', 'Replacement of one differentiated cell type by another', 'Increase in individual cell size', 'Unregulated neoplastic proliferation'],
    answer: 1,
    explain: 'Metaplasia involves reprogramming stem/reserve cells to differentiate down a different mature epithelial or mesenchymal lineage.'
  },
  {
    id: 'h-q21', unit: '03', pastPaper: true, source: 'Pathology Assessment',
    stem: 'A 30-year-old man with acute pancreatitis shows chalky white areas in peripancreatic fat with necrotic adipocytes and basophilic calcium deposits. What is this lesion?',
    options: ['Coagulative necrosis', 'Liquefactive necrosis', 'Caseous necrosis', 'Enzymatic fat necrosis'],
    answer: 3,
    explain: 'Released pancreatic lipases break down triglycerides into free fatty acids, which complex with calcium (saponification) to form chalky white deposits.'
  },
  {
    id: 'h-q22', unit: '01', pastPaper: true, source: 'Pathology Assessment',
    stem: 'Following partial hepatectomy, the remaining liver regenerates back to its original size. Which cellular adaptation drives this?',
    options: ['Compensatory hyperplasia', 'Hypertrophy', 'Metaplasia', 'Dysplasia'],
    answer: 0,
    explain: 'Hepatocytes retain proliferative capacity and undergo compensatory hyperplasia driven by growth factors (e.g., HGF) to restore organ mass.'
  },
  {
    id: 'h-q23', unit: '04', pastPaper: true, source: 'Pathology Assessment',
    stem: 'A 30-year-old man has his arm immobilized in a plaster cast for two months. Which cellular adaptation occurs in the skeletal muscle?',
    options: ['Hyperplasia', 'Hypertrophy', 'Atrophy', 'Metaplasia'],
    answer: 2,
    explain: 'Disuse reduces workload and protein synthesis while increasing ubiquitin–proteasome degradation, resulting in skeletal muscle atrophy (smaller cell size).'
  },
  {
    id: 'h-q24', unit: '01', pastPaper: true, source: 'Pathology Assessment',
    stem: 'Which of the following is NOT considered a reversible cellular adaptation to stress?',
    options: ['Hypertrophy', 'Hyperplasia', 'Metaplasia', 'Apoptosis'],
    answer: 3,
    explain: 'Apoptosis is a form of programmed cell death, whereas hypertrophy, hyperplasia, atrophy, and metaplasia are adaptive responses to survive altered demand or stress.'
  },
  {
    id: 'h-q25', unit: '01', pastPaper: true, source: 'Pathology Assessment',
    stem: 'A patient with chronic cough, weight loss, and low-grade fever has pulmonary granulomas with central “cheese-like” necrosis. Which type of necrosis is this?',
    options: ['Coagulative necrosis', 'Liquefactive necrosis', 'Caseous necrosis', 'Fibrinoid necrosis'],
    answer: 2,
    explain: 'Caseous necrosis is classic for tuberculosis granulomas: grossly soft and cheese-like, microscopically amorphous eosinophilic debris ringed by epithelioid macrophages.'
  },
  {
    id: 'h-q26', unit: '01', pastPaper: true, source: 'Pathology Assessment',
    stem: 'Which microscopic nuclear change is a hallmark of IRREVERSIBLE cell injury (necrosis)?',
    options: ['Mild cellular swelling', 'Fatty change', 'Karyolysis (fading/dissolution of nucleus)', 'Ribosomal detachment from ER'],
    answer: 2,
    explain: 'Nuclear breakdown (pyknosis, karyorrhexis, karyolysis) and severe plasma membrane disruption mark irreversible cell injury. Mild cell swelling and fatty change are reversible.'
  },
  {
    id: 'h-q27', unit: '04', pastPaper: true, source: 'Pathology Assessment',
    stem: 'Which cellular adaptation occurs in cardiac muscle in response to long-standing systemic hypertension?',
    options: ['Hyperplasia', 'Hypertrophy', 'Metaplasia', 'Atrophy'],
    answer: 1,
    explain: 'Adult cardiomyocytes are permanent (non-dividing) cells, so increased pressure overload triggers hypertrophy (enlargement of existing myocytes and sarcomeres).'
  },
  {
    id: 'h-q28', unit: '01', pastPaper: true, source: 'Pathology Assessment',
    stem: 'Which statement BEST describes dystrophic calcification?',
    options: ['Calcium deposition in normal tissues due to hypercalcemia', 'Calcium deposition in necrotic or damaged tissues with normal serum calcium', 'Loss of calcium from trabecular bone matrix', 'Intracellular accumulation of lipid droplets'],
    answer: 1,
    explain: 'Dystrophic calcification occurs locally in dead or dying tissues (e.g., atheromas, caseous TB, fat necrosis) despite normal serum calcium levels.'
  },
  {
    id: 'h-q29', unit: '01', pastPaper: true, source: 'Pathology Assessment',
    stem: 'On H&E microscopy, which type of necrosis features eosinophilic cytoplasm, loss of nuclei, and PRESERVATION of basic tissue architecture for several days?',
    options: ['Coagulative necrosis', 'Liquefactive necrosis', 'Caseous necrosis', 'Enzymatic fat necrosis'],
    answer: 0,
    explain: 'Coagulative necrosis (typical of solid-organ ischemia, e.g., heart/kidney) denatures both structural proteins and lysosomal enzymes, preserving ghostly cell outlines.'
  },
  {
    id: 'h-q30', unit: '01', pastPaper: true, source: 'Pathology Assessment',
    stem: 'Which is the EARLIEST biochemical event in ischemic/hypoxic cell injury?',
    options: ['Nuclear karyolysis', 'Depletion of intracellular ATP', 'Calcification of mitochondria', 'Lysosomal membrane rupture'],
    answer: 1,
    explain: 'Lack of O₂ rapidly halts oxidative phosphorylation, depleting ATP within seconds to minutes → failure of Na⁺/K⁺-ATPase → acute cell swelling.'
  },
  {
    id: 'h-q31', unit: '04', pastPaper: true, source: 'Pathology Assessment',
    stem: 'At autopsy of an elderly adult, cardiomyocytes show fine yellow-brown perinuclear granular pigment. What is this pigment?',
    options: ['Hemosiderin', 'Melanin', 'Lipofuscin', 'Bilirubin'],
    answer: 2,
    explain: 'Lipofuscin ("wear-and-tear" aging pigment) consists of indigestible lipid-protein complexes from free-radical peroxidation inside lysosomes of aging post-mitotic cells.'
  },
  {
    id: 'h-q32', unit: '01', pastPaper: true, source: 'Pathology Assessment',
    stem: 'Which of the following BEST describes fatty change (steatosis) in the liver?',
    options: ['Accumulation of glycogen in hepatocyte nuclei', 'Abnormal accumulation of triglycerides within hepatocytes', 'Extracellular deposition of amyloid fibrils', 'Replacement of hepatocytes by dense collagen'],
    answer: 1,
    explain: 'Steatosis is the intracellular accumulation of triglycerides in parenchymal cells (most commonly liver) due to toxins, alcohol, obesity, or hypoxia.'
  }
];
