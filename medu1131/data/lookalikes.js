// Tissues that are easy to mix up. Each pair: title, unit, [name, what to look for, picture], [name, what to look for, picture], the one question that separates them.
const L = (id, unit, a, b, ask) => ({ id, unit, a, b, ask });
export const LOOKALIKES = [
  L('la15', '04', ['Smooth muscle', 'Nuclei sit **inside** the cells, evenly spread. Little space between cells.', 'smooth'], ['Tendon', 'Nuclei are thin and lie in lines **between** the fibers.', 'tendon'], 'Are the nuclei inside the pink, or between the pink?'),
  L('la05', '04', ['Skeletal muscle', 'Straight fibers. Many nuclei at the **edge**.', 'skeletal'], ['Cardiac muscle', 'Branching fibers. One or two nuclei in the **center**.', 'cardiac'], 'Where is the nucleus?'),
  L('la02', '02', ['Stratified squamous', 'The top cells are **flat**.', 'skin'], ['Transitional', 'The top cells are **round domes**.', 'transitional'], 'What shape is the very top cell?'),
  L('la16', '08', ['Hyaline cartilage', 'Glassy, smooth matrix.', 'hyaline'], ['Elastic cartilage', 'Dark threads run through the matrix.', 'elastic'], 'Can you see threads between the cells?'),
  L('la17', '03', ['Dense regular', 'Fibers run **one** way.', 'tendon'], ['Dense irregular', 'Fibers run **every** way.', 'dermis'], 'Could you comb the fibers in one direction?'),
  L('la10', '08', ['Articular cartilage', 'Hyaline cartilage with scattered cells. No columns.', 'hyaline'], ['Growth plate', 'Cells stacked in tall **columns**.', 'plate'], 'Are the cells stacked?'),
  L('la13', '05', ['Sensory ganglion', 'Large cells, nucleus in the **center**, with a full ring of satellite cells.', 'drg'], ['Autonomic ganglion', 'Nucleus **off-center**, with few satellite cells.'], 'Is the ring of small cells complete?'),
  L('la01', '02', ['Cilia', 'Long, wavy and uneven. They move. Trachea, uterine tube.'], ['Microvilli', 'Short and perfectly even. They do not move. Small intestine, kidney.'], 'Is the fringe even?'),
  L('la03', '02', ['Sweat duct', '**Two layers** of square cells around the hole.'], ['Small vessel', '**One flat layer** around the hole, often with red cells inside.'], 'Square cells or flat cells at the edge of the hole?'),
  L('la04', '02', ['Serous gland', 'Dark cells with a **round** nucleus. Watery, protein-rich fluid.', 'acini'], ['Mucous gland', 'Pale cells with a **flat** nucleus at the base. Sticky mucus.'], 'Is the nucleus round or squashed?'),
  L('la06', '05', ['Cut nerve fiber', 'A pale ring with **a dot** in the middle. The dot is the axon.'], ['Cut sweat gland', 'A ring of whole cells around an **empty** hole.'], 'Is there a dot in the hole?'),
  L('la07', '05', ['Node of Ranvier', 'The myelin narrows neatly on **both sides**. The axon carries on through.'], ['Crack in the slide', 'A jagged gap that cuts through everything.'], 'Does the axon carry on?'),
  L('la08', '06', ['Pacinian corpuscle', 'Thin rings like an onion. No open center.'], ['Small artery', 'Muscle wall around an **open** center, often with red cells.'], 'Is there an open center?'),
  L('la09', '07', ['Tendon', 'Straight fibers, **fewer** cells, in neat rows.', 'tendon'], ['Ligament', 'Wavier fibers, **more** cells.'], 'How many nuclei, and how neat are they?'),
  L('la14', '08', ['Compact bone', 'Solid, with rings around small canals (osteons).'], ['Spongy bone', 'Thin struts with marrow between them.'], 'Solid rings or open struts?'),
  L('la11', '01', ['Apoptosis', 'Planned death. The cell **shrinks** into neat pieces. No inflammation.'], ['Necrosis', 'Accidental death. The cell **swells and bursts**. Inflammation follows.'], 'Did it shrink or burst?'),
  L('la12', '01', ['Hypertrophy', 'Cells get **bigger**. Heart muscle in high blood pressure.'], ['Hyperplasia', 'Cells get **more numerous**. Liver regrowing after surgery.'], 'Bigger cells or more cells?')
];

export const STAINS = [
  { name: 'Hematoxylin & Eosin (H&E)', color: 'linear-gradient(90deg,#6D28D9,#EC4899)', target: 'The everyday stain', result: 'Nuclei and rough ER turn **blue**. Most protein, such as collagen and muscle, turns **pink**.' },
  { name: 'PAS (Periodic Acid–Schiff)', color: 'linear-gradient(90deg,#BE185D,#F472B6)', target: 'Carbohydrate', result: 'Mucus, glycogen, brush borders and basement membranes turn **magenta**.' },
  { name: 'Masson’s Trichrome', color: 'linear-gradient(90deg,#2563EB,#DC2626)', target: 'Collagen against muscle', result: 'Collagen turns **blue or green**. Muscle turns **red**. Nuclei turn nearly black.' },
  { name: 'Verhoeff / Orcein', color: 'linear-gradient(90deg,#374151,#92400E)', target: 'Elastic fibers', result: 'Elastic fibers turn **black or dark brown**. Look in the aorta and elastic cartilage.' },
  { name: 'Silver Stain (Reticulin)', color: 'linear-gradient(90deg,#111827,#9CA3AF)', target: 'Reticular fibers (Type III)', result: 'The fine net in spleen, lymph nodes and liver turns **black**.' },
  { name: 'Toluidine Blue', color: 'linear-gradient(90deg,#1D4ED8,#9333EA)', target: 'Mast cells, cartilage', result: 'A blue dye that turns **purple** on mast cell granules and cartilage.' },
  { name: 'Osmium Tetroxide', color: 'linear-gradient(90deg,#18181B,#52525B)', target: 'Fat and myelin', result: 'Keeps fat in place and turns it **black**, so myelin shows up.' }
];
