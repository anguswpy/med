// MEDU1131 Cells & Tissues: titles, microscope checklists and traps (2025–26 Archive). Lesson text is in ./lessons.
import { LESSONS } from './lessons.js';

const META = [
  {
    id: '01', title: 'Introduction to Histology & Staining', shortTitle: 'Intro & Stains',
    tagline: 'How a flat, colored slice tells you what the living tissue looked like.',
    traps: 'Making a normal H&E slide washes out **fat**. An empty round space in a cell often held a fat droplet.',
    slideGuide: { title: 'Any new slide, in four looks', steps: [
      '**Zoom out**: a sheet along an edge is epithelium. Mostly fibers and space is connective tissue. Long bundles are muscle. Branching cells are nervous tissue',
      '**Read the color**: blue means DNA, RNA or rough ER. Pink means protein',
      '**Check the empty spaces**: fat, mucus, or the inside of a tube',
      '**Ask which stain it is**: magenta borders mean PAS'
    ] }
  },
  {
    id: '02', title: 'Epithelial & Glandular Tissues', shortTitle: 'Epithelium & Glands',
    tagline: 'Count the layers, name the top cell, and you can name any lining.',
    traps: 'A sweat duct and a small vessel both look like little rings. The duct has **two layers of square cells**. The vessel has **one flat layer**.',
    slideGuide: { title: 'Name any epithelium', steps: [
      '**Count layers**: one is simple, two or more is stratified',
      '**Look at the top cells only**: flat, square, tall, or dome-shaped. Domes mean transitional',
      '**Check the free surface**: a short even fringe is microvilli. Longer wavy hairs are cilia',
      '**If it is a gland**: dark cells with round nuclei are serous. Pale cells with flat nuclei at the base are mucous'
    ] }
  },
  {
    id: '03', title: 'Connective Tissues & Extracellular Matrix', shortTitle: 'Connective Tissue',
    tagline: 'A few cells, a lot of material between them, and how that mix sets the job.',
    traps: 'Naming the cell is half the answer. Add the feature that proves it, such as the **clock-face nucleus** of a plasma cell.',
    slideGuide: { title: 'Name any connective tissue', steps: [
      '**Space or fibers?** Mostly space is loose. Mostly thick pink fibers is dense',
      '**Which way do the fibers run?** One way is dense regular. Every way is dense irregular',
      '**Find the cells**: an off-center clock-face nucleus is a plasma cell. A cell stuffed with dark granules is a mast cell'
    ] }
  },
  {
    id: '04', title: 'Muscular Tissues', shortTitle: 'Muscle',
    tagline: 'Three muscles, one machine inside, and three ways to tell them apart.',
    traps: 'In a cross-section you cannot see cardiac muscle branch. Look for the **nucleus in the center** instead.',
    slideGuide: { title: 'Which muscle is it?', steps: [
      '**Stripes?** No stripes means smooth',
      '**Where are the nuclei?** At the edge means skeletal. In the center means cardiac or smooth',
      '**Confirm**: dark steps across the fiber are intercalated discs, so cardiac. A corkscrew nucleus is contracted smooth muscle'
    ] }
  },
  {
    id: '05', title: 'Nervous Tissues', shortTitle: 'Nervous',
    tagline: 'Cells that carry signals, cells that look after them, and the wrapping that adds speed.',
    traps: 'A cut nerve is full of small **rings with a dot inside**. The dot is the axon and the pale ring is where myelin was. It is not a gland.',
    slideGuide: { title: 'Which nervous tissue is it?', steps: [
      '**Huge round cells with a large pale nucleus?** You are looking at neuron bodies',
      '**Sensory ganglion**: nucleus in the center, with a full ring of satellite cells',
      '**Autonomic ganglion**: nucleus off-center, with few satellite cells',
      '**Nerve**: no neuron bodies, only bundles of ring-and-dot fibers in a sheath'
    ] }
  },
  {
    id: '06', title: 'Skin & Appendages', shortTitle: 'Skin',
    tagline: 'Follow one cell from its birth at the bottom to the flake that falls off.',
    traps: 'A Pacinian corpuscle and a small artery are both round and layered. Only the artery has an **open center with a flat lining**, often with red cells.',
    slideGuide: { title: 'Reading a skin slide', steps: [
      '**Top layer**: very thick and no hair means thick skin, from the palm or sole',
      '**Pale foamy clusters beside a hair** are sebaceous glands',
      '**Small coiled tubes cut many times** are sweat glands',
      '**A round onion deep in the dermis** is a Pacinian corpuscle'
    ] }
  },
  {
    id: '07', title: 'Tendons & Ligaments', shortTitle: 'Tendons & Ligaments',
    tagline: 'Nearly the same rope twice, and how soft rope is fixed to hard bone.',
    traps: 'Tendon and ligament look alike. Compare the **number and order of the fibroblasts**: fewer and neater in tendon.',
    slideGuide: { title: 'Tendon, ligament or attachment?', steps: [
      '**Tendon**: straight fibers, with few thin nuclei in neat rows',
      '**Ligament**: wavier fibers, with more cells',
      '**Attachment to bone**: fibers, then round cells in rows, then a dark line (the tidemark), then bone'
    ] }
  },
  {
    id: '08', title: 'Cartilages & Bones', shortTitle: 'Cartilage & Bone',
    tagline: 'One tissue bends, one does not, and one turns into the other as you grow.',
    traps: 'Joint cartilage and the growth plate are both hyaline cartilage. Only the growth plate has **cells stacked in columns**.',
    slideGuide: { title: 'Which cartilage or bone cell?', steps: [
      '**Glassy and smooth** is hyaline. **Dark branching fibers** is elastic. **Thick pink fibers** is fibrocartilage',
      '**Cells in tall stacks** mean a growth plate',
      '**Plump cells in a row on the surface** are osteoblasts. **Cells trapped in holes** are osteocytes. **One giant cell with many nuclei** is an osteoclast'
    ] }
  }
];

export const UNITS = META.map(u => ({ ...u, sections: LESSONS[u.id].sections }));
export const UNITS_BY_ID = Object.fromEntries(UNITS.map(u => [u.id, u]));
