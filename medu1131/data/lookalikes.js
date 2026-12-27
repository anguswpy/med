// MEDU1131 Confusing Tissues ("Look-Alike Arena") & Stain Reference Matrix
export const LOOKALIKES = [
  {
    id: 'la01', title: 'Cilia vs. Microvilli', unit: '02',
    aName: 'Cilia', aBody: 'Longer, uneven/wavy height. Motile (9+2 microtubules + basal body). Example: trachea, oviduct.',
    bName: 'Microvilli', bBody: 'Shorter, completely uniform "brush border" height. Non-motile (actin core). Example: small intestine, renal PCT.'
  },
  {
    id: 'la02', title: 'Stratified Squamous vs. Transitional', unit: '02',
    aName: 'Stratified Squamous', aBody: 'Topmost layer = FLAT squamous cells. Example: esophagus, oral cavity, skin.',
    bName: 'Transitional (Urothelium)', bBody: 'Topmost layer = plump DOME-shaped umbrella cells (often binucleated). Example: bladder, ureter.'
  },
  {
    id: 'la03', title: 'Stratified Cuboidal Duct vs. Small Vessel', unit: '02',
    aName: 'Stratified Cuboidal Duct', aBody: '2 layers of cuboidal epithelial cells directly facing the lumen (sweat gland duct).',
    bName: 'Arteriole / Venule', bBody: 'ALWAYS has an innermost flat simple squamous ENDOTHELIUM (+ often RBCs in lumen).'
  },
  {
    id: 'la04', title: 'Serous vs. Mucous Acini', unit: '02',
    aName: 'Serous Acinus', aBody: 'Dark purple/basophilic cytoplasm, round CENTRAL nucleus, watery protein secretion (parotid, pancreas).',
    bName: 'Mucous Acinus', bBody: 'Pale foamy cytoplasm (mucin washes out), FLATTENED BASAL nucleus (sublingual).'
  },
  {
    id: 'la05', title: 'Skeletal vs. Cardiac vs. Smooth (Cross-Section)', unit: '04',
    aName: 'Skeletal (XS)', aBody: 'Peripheral flattened multiple nuclei; no perinuclear halo.',
    bName: 'Cardiac (XS)', bBody: '1–2 CENTRAL nuclei with pale perinuclear halo (branching NOT obvious in XS!).'
  },
  {
    id: 'la06', title: 'Myelinated Axon XS vs. Sweat Gland XS', unit: '05',
    aName: 'Myelinated Axon Bundle', aBody: '"Circle-dot" pattern: pale dissolved myelin ring around dark central axon dot; inside perineurium.',
    bName: 'Eccrine Sweat Gland', bBody: 'Hollow epithelial tubes lined by cuboidal cells with a true lumen & myoepithelial layer.'
  },
  {
    id: 'la07', title: 'Node of Ranvier vs. Section Artifact', unit: '05',
    aName: 'Node of Ranvier', aBody: 'Symmetrical tapering of myelin on both sides around a continuous, unbroken axon.',
    bName: 'Crack / Artifact', bBody: 'Jagged uneven break cutting abruptly across axon or surrounding tissue.'
  },
  {
    id: 'la08', title: 'Pacinian Corpuscle vs. Muscular Arteriole', unit: '06',
    aName: 'Pacinian Corpuscle', aBody: 'Onion-like concentric acellular lamellae around a tiny nerve core; NO endothelium or RBCs.',
    bName: 'Muscular Arteriole', bBody: 'Smooth muscle media + distinct flat endothelial lining + RBCs inside lumen.'
  },
  {
    id: 'la09', title: 'Tendon vs. Ligament', unit: '07',
    aName: 'Tendon', aBody: 'Tightly parallel Type I collagen with FEWER resting fibroblasts in neat single-file rows.',
    bName: 'Ligament', bBody: 'HIGHER proportion of fibroblasts, slightly wavier collagen, more elastic fibers.'
  },
  {
    id: 'la10', title: 'Articular Cartilage vs. Epiphyseal Plate', unit: '08',
    aName: 'Articular Cartilage', aBody: 'Hyaline cartilage on joint surface; NO growth zones, NO perichondrium, rests on subchondral bone.',
    bName: 'Epiphyseal Growth Plate', bBody: 'Ordered vertical columns: Resting → Proliferation → Hypertrophy → Calcification → Ossification.'
  },
  {
    id: 'la11', title: 'Apoptosis vs. Necrosis', unit: '01',
    aName: 'Apoptosis', aBody: 'Programmed, ATP-dependent cell death via caspases. Cell shrinks, intact membrane, apoptotic bodies, NO inflammation.',
    bName: 'Necrosis', bBody: 'Pathological cell death. Cell swells, membrane ruptures, karyolysis/pyknosis, triggers strong INFLAMMATION.'
  },
  {
    id: 'la12', title: 'Hypertrophy vs. Hyperplasia', unit: '01',
    aName: 'Hypertrophy', aBody: 'Increase in CELL SIZE (e.g., adult cardiomyocytes in hypertension — permanent cells cannot divide).',
    bName: 'Hyperplasia', bBody: 'Increase in CELL NUMBER via mitosis (e.g., liver regeneration after partial hepatectomy, uterine endometrium).'
  },
  {
    id: 'la13', title: 'Sensory (DRG) vs. Autonomic Ganglion', unit: '05',
    aName: 'Sensory (DRG)', aBody: 'Pseudounipolar neurons with round CENTRAL nucleus, COMPLETE ring of satellite cells, orderly fiber bundles.',
    bName: 'Autonomic Ganglion', bBody: 'Multipolar neurons with ECCENTRIC nucleus (often lipofuscin) and INCOMPLETE/sparse satellite cells.'
  },
  {
    id: 'la14', title: 'Compact vs. Spongy Bone', unit: '08',
    aName: 'Compact (Cortical) Bone', aBody: 'Dense concentric lamellae (osteons / Haversian systems) around vascular canals; outer shaft resisting bending.',
    bName: 'Spongy (Trabecular) Bone', bBody: 'Branching bony trabeculae enclosing marrow cavities; no true osteons, resists multidirectional stress.'
  }
];

export const STAINS = [
  { name: 'Hematoxylin & Eosin (H&E)', color: 'linear-gradient(90deg,#6D28D9,#EC4899)', target: 'Routine histology', result: 'Nuclei/rER/DNA = blue-purple (basophilic); cytoplasm/collagen/muscle = pink-red (eosinophilic).' },
  { name: 'PAS (Periodic Acid–Schiff)', color: 'linear-gradient(90deg,#BE185D,#F472B6)', target: 'Carbohydrates & Mucin', result: 'Basement membranes, goblet cell mucin, glycogen & brush borders stain bright MAGENTA.' },
  { name: 'Masson’s Trichrome', color: 'linear-gradient(90deg,#2563EB,#DC2626)', target: 'Connective tissue vs Muscle', result: 'Collagen = blue/green; muscle & cytoplasm = red; nuclei = dark brown/black.' },
  { name: 'Verhoeff / Orcein', color: 'linear-gradient(90deg,#374151,#92400E)', target: 'Elastic fibers', result: 'Elastic lamellae (aorta, elastic cartilage, dermis) stain black/dark brown.' },
  { name: 'Silver Stain (Reticulin)', color: 'linear-gradient(90deg,#111827,#9CA3AF)', target: 'Reticular fibers (Type III)', result: 'Delicate meshwork in spleen, lymph nodes & liver stains jet BLACK.' },
  { name: 'Toluidine Blue', color: 'linear-gradient(90deg,#1D4ED8,#9333EA)', target: 'Mast cell granules / cartilage', result: 'Metachromatic purple/magenta staining of heparin/GAG-rich granules.' },
  { name: 'Osmium Tetroxide', color: 'linear-gradient(90deg,#18181B,#52525B)', target: 'Lipids & Myelin', result: 'Fixes & stains myelin sheaths and adipocyte lipid droplets dark black.' }
];
