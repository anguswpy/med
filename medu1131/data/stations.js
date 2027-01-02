// Spot test stations. One slide, usually one arrow, one short typed answer, as in the course exam.
// at = [x, y, turn] where the arrow tip lands (percent of the picture, degrees clockwise; 0 points up and left).
// need = groups of accepted words. The first group is the core answer. Missing a later group earns half: "be specific".
const S = (slide, id, at, q, need, answer, tip, old) => ({ id: old || `hs_${slide}_${id}`, slide, at, q, need, answer, tip });
const WHAT = 'Identify this tissue. Be specific.', EPI = 'Name this epithelium. Be specific.', PT = 'Identify the pointed structure.';
export const STATIONS = [
  // Epithelium and glands
  S('mesothelium', 1, 0, 'This sheet is seen from above. Name the epithelium.', [['squamous', 'mesothelium', 'endothelium'], ['simple', 'mesothelium', 'endothelium']], 'Simple squamous epithelium', 'Flat tiles, one nucleus each, one layer.'),
  S('mesothelium', 2, 0, 'This is simple squamous epithelium. Give one place you find it.', [['vessel', 'capillary', 'endothelium', 'alveoli', 'alveolus', 'lung', 'peritoneum', 'pleura', 'pericardium', 'mesothelium', 'serosa', 'bowman', 'heart', 'body cavity']], 'Blood vessels, lung alveoli or body cavities', 'Thin enough for quick exchange.'),
  S('cuboidal', 1, [53, 67, 0], 'Name the pointed epithelium.', [['cuboidal'], ['simple']], 'Simple cuboidal epithelium', 'Round central nucleus, cell as tall as wide.'),
  S('columnar', 1, [57.5, 22, 180], 'Identify the pointed cell.', [['goblet']], 'Goblet cell', 'A pale wine glass among tall cells.'),
  S('columnar', 2, [57.5, 22, 180], 'What does the pointed cell secrete?', [['mucus', 'mucin', 'mucous', 'mucopolysaccharide']], 'Mucus (mucin)', 'It protects and lubricates the surface.'),
  S('columnar', 3, [30, 23, 180], 'Identify the structure on top of these cells.', [['microvilli', 'microvillus', 'brush border']], 'Microvilli (brush border)', 'Even height means microvilli. Cilia are longer and uneven.'),
  S('columnar', 4, 0, EPI, [['columnar'], ['simple']], 'Simple columnar epithelium', 'All the nuclei line up in one band.'),
  S('trachea', 1, [67, 66, 180], 'Name the pointed epithelium. Be specific.', [['pseudostratified'], ['ciliated', 'cilia']], 'Pseudostratified ciliated columnar epithelium', 'Leaving out “ciliated” costs marks.', 'sp02'),
  S('trachea', 2, [22, 55, 0], 'Which type of collagen is in the pointed matrix?', [['type ii', 'type 2', 'ii', '2', 'two']], 'Type II collagen', 'Cartilage is II. Bone, tendon and skin are I. Reticular is III.'),
  S('squamous', 1, 0, EPI, [['stratified squamous'], ['non keratinized', 'nonkeratinized', 'non keratinised', 'nonkeratinised', 'unkeratinized', 'without keratin', 'no keratin', 'non keratinizing', 'nonkeratinizing']], 'Non-keratinized stratified squamous epithelium', 'State the keratin. Nuclei still show in the top cells.'),
  S('squamous', 2, 0, 'Give one place you find this epithelium.', [['esophagus', 'mouth', 'oral', 'vagina', 'cheek', 'tongue', 'anal', 'anus', 'cervix', 'pharynx', 'throat', 'gum', 'cornea']], 'Esophagus, mouth or vagina', 'Wet surfaces that take wear. Dry skin has the keratinized form.'),
  S('transitional', 1, 0, EPI, [['transitional', 'urothelium']], 'Transitional epithelium (urothelium)', 'The top cells are single rounded domes, not flat.', 'sp03'),
  S('transitional', 2, 0, 'What does this epithelium let the organ do?', [['stretch', 'distend', 'distension', 'distention', 'expand', 'expansion', 'store urine', 'accommodate']], 'Stretch (distend) as it fills with urine', 'Umbrella cells flatten and keep urine out.'),
  S('submandibular', 1, 0, 'What type of gland is this, by what it secretes?', [['mixed', 'seromucous']], 'Mixed (seromucous) gland', 'Dark serous and pale mucous units side by side.'),
  S('submandibular', 2, [17.4, 49.5, 0], 'What kind of fluid does the pointed unit make?', [['serous', 'watery', 'enzyme', 'amylase', 'protein', 'thin']], 'Serous: watery and rich in protein or enzymes', 'Dark cytoplasm and a round nucleus.'),
  S('submandibular', 3, [26.6, 69, 90], PT, [['duct']], 'Duct (excretory duct)', 'A wall two cells deep. A vessel has one flat layer.'),
  // Connective tissue
  S('loose', 1, 0, WHAT, [['loose', 'areolar']], 'Loose (areolar) connective tissue', 'Fibers run everywhere, with a lot of space.'),
  S('loose', 2, [41, 17, 0], 'Name the pointed fiber.', [['elastic']], 'Elastic fiber', 'Thin, dark and branching. The broad pink ribbons are collagen.'),
  S('loose', 3, [57, 56, 0], 'Name the cell that owns the pointed nucleus.', [['fibroblast']], 'Fibroblast', 'It makes and maintains the matrix.'),
  S('dermis', 1, 0, WHAT, [['irregular'], ['dense']], 'Dense irregular connective tissue', 'Bundles are cut both along and across in the same view.', 'sp16'),
  S('dermis', 2, 0, 'Give one place you find this tissue.', [['dermis', 'skin', 'submucosa', 'capsule', 'fascia', 'periosteum', 'perichondrium']], 'Dermis of the skin, or an organ capsule', 'It resists pull from every direction.'),
  S('tendon', 1, 0, WHAT, [['regular', 'tendon'], ['dense', 'tendon']], 'Dense regular connective tissue (tendon)', 'If the question asks for the structure, answer “tendon”.', 'sp05'),
  S('tendon', 2, [52, 33, 0], 'Identify the pointed layer.', [['endotenon', 'endotendon', 'endotendineum', 'peritendineum']], 'Endotenon', 'Between the bundles. Around the whole tendon it is the epitenon.'),
  S('tendon', 3, 0, 'This is a tendon. Name the cells that lie in rows between the fibers.', [['tenocyte', 'tendon fibroblast', 'tendon cell', 'fibrocyte']], 'Tenocytes (tendon fibroblasts)', '“Fibroblast” alone was not specific enough in the course mock.'),
  S('tendon', 4, 0, 'Give one sign that this is tendon and not ligament.', [['few', 'fewer', 'less', 'thin', 'flat', 'inactive', 'resting', 'parallel', 'straight', 'regular', 'row']], 'Few cells, most with thin, flat, resting nuclei', 'A ligament has more cells with plumper nuclei.'),
  S('elastic', 1, [21, 38, 0], 'Name the pointed fibers.', [['elastic']], 'Elastic fibers', 'Judge by shape. The dye color can change between slides.'),
  S('elastic', 2, 0, 'Black fibers like these are plentiful in the wall of which vessel?', [['aorta', 'artery', 'arteries']], 'The aorta (large arteries)', 'The wall stretches with each beat, then springs back.'),
  S('reticular', 1, [88, 77, 90], 'Name the pointed fiber.', [['reticular', 'reticulin', 'type iii', 'type 3']], 'Reticular fiber', 'It branches into a net.', 'sp22'),
  S('reticular', 2, [88, 77, 90], 'Which type of collagen makes the pointed fiber?', [['type iii', 'type 3', 'iii', '3', 'three']], 'Type III collagen', 'Basement membrane is type IV.'),
  S('reticular', 3, 0, 'Give one organ where this tissue forms the framework.', [['spleen', 'lymph node', 'liver', 'marrow', 'tonsil', 'thymus', 'lymphoid', 'lymphatic']], 'Spleen, lymph node, liver or bone marrow', 'Organs full of loose cells need a net.'),
  S('fat', 1, 0, WHAT, [['adipose', 'fat'], ['white', 'unilocular', 'adipose']], 'White adipose tissue', 'One empty round space per cell.', 'sp14'),
  S('fat', 2, 0, 'Why do these cells look empty?', [['dissolved', 'washed', 'removed', 'extracted', 'lost', 'dissolve']], 'The fat dissolved away when the slide was made', 'Alcohol and xylene dissolve fat.'),
  S('blood', 1, [37.5, 26, 0], 'Identify the pointed cell.', [['neutrophil']], 'Neutrophil', 'The nucleus has several lobes.'),
  // Muscle
  S('skeletal', 1, 0, WHAT, [['skeletal']], 'Skeletal muscle', 'Stripes, and nuclei at the edge. “Muscle tissue” alone is not enough.', 'sp15'),
  S('skeletalx', 1, [20, 50, 0], 'In which plane were the pointed fibers cut?', [['cross', 'transverse', 'across', 'transversely']], 'Transverse section (cut across)', 'Blocks instead of ribbons.'),
  S('cardiac', 1, 0, WHAT, [['cardiac', 'heart']], 'Cardiac muscle', 'One nucleus in the center. Look for this first in a cross section.', 'sp06'),
  S('cardiac', 2, [48.6, 43, 0], 'The arrow marks a nucleus. Why can this not be skeletal muscle?', [['center', 'centre', 'central', 'centrally', 'middle']], 'The nucleus is in the center of the fiber', 'In skeletal muscle the nuclei sit at the edge.'),
  S('disc', 1, [45, 22.4, 0], PT, [['intercalated']], 'Intercalated disk', 'A step across the fiber. Regular fine lines are only striations.'),
  S('disc', 2, [45, 22.4, 0], 'Name one cell junction found at the pointed structure.', [['gap', 'desmosome', 'adherens', 'adherent', 'macula adherens']], 'Gap junction, desmosome or fascia adherens', 'Gap junctions spread the beat. The other two hold the cells together.'),
  S('smooth', 1, 0, WHAT, [['smooth']], 'Smooth muscle', 'No stripes, one central nucleus.', 'sp17'),
  S('smooth', 2, 0, 'Give one reason this is smooth muscle and not tendon.', [['inside', 'center', 'centre', 'central', 'within', 'middle', 'wavy', 'plump', 'corkscrew', 'pleated']], 'The nuclei lie inside the cells', 'In tendon the nuclei lie between the fibers.'),
  // Nervous tissue
  S('neuron', 1, [60, 70, 0], 'Identify the pointed cell. Be specific.', [['neuron', 'motor', 'multipolar'], ['motor', 'multipolar']], 'Motor neuron (multipolar)', 'Very large, star-shaped, with many processes.'),
  S('neuron', 2, [20.5, 18, 0], 'The arrow marks a small nucleus. Which group of cells does it belong to?', [['glia', 'glial', 'neuroglia', 'neuroglial', 'astrocyte', 'oligodendrocyte', 'microglia']], 'Neuroglia (glial cells)', 'Glia are smaller than any neuron here.'),
  S('neuron', 3, [60, 70, 0], 'Name the structures that make this cytoplasm stain dark.', [['nissl', 'rough endoplasmic reticulum', 'ribosome']], 'Nissl bodies (rough endoplasmic reticulum)', 'Write it in full. “RER” was marked wrong in the mock. Spelling: Nissl.'),
  S('nerve', 1, [37, 59.5, 0], 'Name the cell that owns the pointed nucleus.', [['schwann']], 'Schwann cell', 'It lies along the axon that it wraps.'),
  S('nerve', 2, 0, 'Identify this structure.', [['nerve', 'axon']], 'Peripheral nerve, cut lengthwise', 'Pale and bubbly because the myelin fat washed out.'),
  S('nervex', 1, [53.5, 16, 0], 'The arrow marks a dot inside a pale ring. What is the dot?', [['axon']], 'Axon', 'Circle and dot: the ring is where myelin was.'),
  S('nervex', 2, [87.7, 60, 90], 'Identify the pointed layer.', [['perineurium']], 'Perineurium', 'Epi wraps the nerve, peri wraps a bundle, endo wraps one fiber.'),
  S('nervex', 3, 0, 'Identify this structure.', [['nerve']], 'Peripheral nerve, cut across', 'Circles with dots, and no cell bodies.', 'sp20'),
  S('ganglion', 1, [43.5, 64, 0], 'Identify the pointed cell.', [['neuron', 'ganglion cell', 'cell body', 'perikaryon', 'nerve cell', 'soma']], 'Neuron cell body (ganglion cell)', 'Large, purple, with a clear nucleolus.'),
  S('ganglion', 2, 0, 'This cluster lies beside the organ it controls. Name it. Be specific.', [['ganglion', 'ganglia'], ['parasympathetic']], 'Parasympathetic ganglion', '“Autonomic ganglion” got no mark in the course mock.'),
  S('drg', 1, 0, 'Identify this structure. Be specific.', [['ganglion', 'ganglia'], ['sensory', 'dorsal root', 'spinal', 'dorsal']], 'Sensory (dorsal root) ganglion', 'Crowds of large round cell bodies.', 'sp07'),
  // Skin
  S('thickskin', 1, [72, 33.5, 180], 'Identify the dark layer at the yellow arrow. Be specific.', [['granulosum', 'granular']], 'Stratum granulosum', 'Order from the base: basale, spinosum, granulosum, lucidum, corneum.'),
  S('thickskin', 2, [68, 25, 180], 'Give one function of the layer at the yellow arrow.', [['water', 'dehydration', 'dry', 'drying', 'waterproof', 'infection', 'bacteria', 'bacterial', 'fungi', 'fungal', 'fungus', 'microbe', 'pathogen', 'barrier', 'abrasion', 'friction']], 'Prevents water loss, or keeps out bacteria and fungi', 'This is the stratum corneum.'),
  S('thickskin', 3, [51, 46, 0], 'Identify the structure inside this papilla.', [['meissner', 'meissners', 'tactile']], 'Meissner (tactile) corpuscle', 'High in the dermis, for light touch.'),
  S('thickskin', 4, 0, 'Give one place this skin comes from.', [['palm', 'palmar', 'sole', 'plantar', 'finger', 'fingertip', 'toe', 'foot', 'hand']], 'Palm, sole or fingertip', 'Thick keratin and no hair.', 'sp08'),
  S('pacinian', 1, [45, 50, 0], PT, [['pacinian', 'lamellar', 'lamellated', 'pacini']], 'Pacinian (lamellar) corpuscle', 'Onion rings with no lumen.'),
  S('pacinian', 2, [45, 50, 0], 'What does the pointed structure sense?', [['vibration', 'pressure']], 'Vibration and deep pressure', 'Meissner senses light touch.'),
  S('pacinian', 3, [45, 50, 0], 'Give one reason the pointed structure is not an artery.', [['no lumen', 'lumen', 'no open', 'hollow', 'no hole', 'ring', 'lamellae', 'concentric', 'no blood', 'no red']], 'It has no lumen, only thin rings', 'An artery has an open center and a muscle wall.'),
  S('eccrine', 1, [50.5, 43, 0], 'Identify the pointed gland. Be specific.', [['sweat', 'eccrine'], ['eccrine']], 'Eccrine sweat gland', 'A cluster of small rings from one coiled tube.'),
  S('eccrine', 2, 0, 'Name this gland by its shape.', [['coiled'], ['tubular'], ['simple']], 'Simple coiled tubular gland', 'Give the duct (simple), then the form (coiled tubular).'),
  S('sebaceous', 1, [66, 46, 0], PT, [['sebaceous', 'oil gland']], 'Sebaceous gland', 'Foamy cells with central nuclei, beside a hair.', 'sp09'),
  S('sebaceous', 2, [66, 46, 0], 'What does the pointed gland secrete?', [['sebum', 'oil', 'oily', 'lipid', 'fat']], 'Sebum', 'The whole cell breaks down to release it: holocrine.'),
  // Cartilage and bone
  S('hyaline', 1, [50, 45, 0], 'Identify the pointed tissue. Be specific.', [['cartilage'], ['hyaline']], 'Hyaline cartilage', 'Glassy matrix with no fibers in view.', 'sp13'),
  S('hyaline', 2, [20, 8, 180], 'Identify the pointed layer.', [['perichondrium']], 'Perichondrium', 'Flat cells at the edge of cartilage. On bone it is periosteum.'),
  S('hyaline', 3, [20, 8, 180], 'Cartilage that grows from the pointed layer shows which type of growth?', [['appositional']], 'Appositional growth', 'Growth from cells inside the cartilage is interstitial.'),
  S('elasticcart', 1, 0, WHAT, [['cartilage'], ['elastic']], 'Elastic cartilage', 'Dark threads run between the cells.', 'sp18'),
  S('elasticcart', 2, 0, 'Give one place you find this tissue.', [['ear', 'auricle', 'pinna', 'epiglottis', 'eustachian', 'auditory', 'larynx']], 'External ear or epiglottis', 'Places that bend and spring back.'),
  S('fibro', 1, 0, WHAT, [['fibrocartilage', 'fibrous cartilage', 'fibro cartilage']], 'Fibrocartilage', 'Tendon-like fibers, but round cells in lacunae.', 'sp21'),
  S('fibro', 2, 0, 'Give one place you find this tissue.', [['disc', 'disk', 'meniscus', 'menisci', 'symphysis', 'enthesis', 'intervertebral', 'temporomandibular']], 'Intervertebral disc, meniscus or pubic symphysis', 'Places that are both pulled and squashed.'),
  S('bone', 1, [50, 21, 0], PT, [['haversian', 'central canal', 'central']], 'Central (Haversian) canal', 'It carries a vessel and a nerve. Volkmann canals run crosswise.'),
  S('bone', 2, [35, 57, 0], 'Which cell lived in the pointed space?', [['osteocyte']], 'Osteocyte', 'The space itself is the lacuna.'),
  S('bone', 3, 0, 'Name the hair-thin channels between the dark spaces.', [['canaliculi', 'canaliculus']], 'Canaliculi', 'The channel is the canaliculus. The living arm inside belongs to the osteocyte.'),
  S('osteoblast', 1, [47.6, 42.5, 180], 'Identify the cells at the yellow arrow. Be specific.', [['osteoblast']], 'Osteoblasts', 'Plump, in a row, on the surface of bone.'),
  S('osteoblast', 2, [65, 53, 0], 'Identify the cell at the yellow arrow.', [['osteocyte']], 'Osteocyte', 'Trapped inside the matrix, in its own lacuna.'),
  S('plate', 1, [54, 50, 0], 'Identify the pointed zone.', [['hypertrophy', 'hypertrophic']], 'Zone of hypertrophy', 'Same columns, but swollen cells.'),
  S('plate', 2, [36, 15, 0], 'Identify the pointed zone.', [['proliferation', 'proliferative', 'proliferating']], 'Zone of proliferation', 'Flat cells stacked like coins. Joint cartilage has no such stacks.'),
  S('plate', 3, 0, 'Which type of ossification happens here?', [['endochondral']], 'Endochondral ossification', 'Bone replaces a cartilage model. Flat skull bones form without one.', 'sp12')
];

const clean = (t) => ` ${String(t).toLowerCase().normalize('NFKD').replace(/[̀-ͯ’']/g, '').replace(/oesophag/g, 'esophag').replace(/fibre/g, 'fiber').replace(/haem/g, 'hem').replace(/isation/g, 'ization').replace(/keratinis/g, 'keratiniz').replace(/pseudo[ -]strat/g, 'pseudostrat').replace(/non[ -]?keratin/g, 'non keratin').replace(/[^a-z0-9]+/g, ' ').trim()} `;
const gap = (a, b) => { let p = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; } return p[b.length]; };
const same = (w, t) => w === t || w === `${t}s` || `${w}s` === t;
const near = (w, t) => t.length >= 6 && w.length >= 5 && w[0] === t[0] && gap(w, t) <= (t.length >= 10 ? 2 : 1);
// Words one letter apart from a different right answer: never accept as a typo
const TRAPS = new Set(['osteoblast', 'osteoclast', 'osteoblasts', 'osteoclasts', 'osteocyte', 'osteocytes', 'chondrocyte', 'epineurium', 'endoneurium', 'perineurium', 'perichondrium', 'periosteum', 'epitenon', 'endotenon', 'simple']);

// 'full' | 'part' | 'no', plus the word to respell
export function grade(station, typed) {
  const text = clean(typed), words = text.trim().split(' ');
  let typo = '';
  const has = (phrase) => {
    const goal = clean(phrase).trim().split(' ');
    if (text.includes(` ${goal.join(' ')} `)) return true;
    return goal.every(t => words.some(w => same(w, t)) || words.some(w => !TRAPS.has(w) && near(w, t) && (typo = t)));
  };
  const hits = station.need.map(g => g.some(has));
  return { result: !hits[0] ? 'no' : hits.every(Boolean) ? 'full' : 'part', typo };
}
