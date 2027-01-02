// Key terms to type from memory. One line each: lecture | term | question | extra shown after the answer (optional).
// Written for this site from the lecture topics. Use only terms the lecture itself uses.
import { createTypeDrill } from './type-drill.js';

const RAW = {
  medf1010: `
L1 | covalent | Which bond shares a pair of electrons between two atoms?
L1 | hydrogen bond | Which weak bond holds water molecules to each other?
L1 | buffer | What resists a change in pH when acid or base is added?
L1 | hydrophobic | Which word describes a molecule that avoids water?
L1 | acidosis | What is a blood pH below 7.35 called?
L1 | bicarbonate | Which ion is the main buffer base in blood?
L2 | peptide bond | Which bond links one amino acid to the next?
L2 | primary structure | Which level of protein structure is just the order of amino acids?
L2 | disulfide | Which covalent link forms between two cysteines?
L2 | chaperone | Which helper protein guides another protein to fold correctly?
L2 | denaturation | What is the loss of a protein's shape and function, for example by heat?
L2 | quaternary structure | Which level of structure describes how several chains fit together?
L3 | activation energy | What does an enzyme lower to speed up a reaction?
L3 | active site | Where on the enzyme does the substrate bind?
L3 | competitive | Which kind of inhibitor raises Km but leaves Vmax the same?
L3 | allosteric | Which kind of site, away from the active site, changes enzyme activity?
L3 | cofactor | What is the general name for a non-protein helper an enzyme needs?
L3 | substrate | What is the molecule an enzyme acts on called?
L4 | glycogen | Which branched glucose store is kept in liver and muscle?
L4 | glycosidic bond | Which bond joins two sugars?
L4 | lactose | Which disaccharide is galactose plus glucose?
L4 | sucrose | Which common disaccharide is not a reducing sugar?
L4 | cellulose | Which glucose polymer can humans not digest because of its beta links?
L4 | anomers | What are the alpha and beta forms of one sugar called?
L5 | glycolysis | Which pathway splits glucose into two pyruvate in the cytosol?
L5 | gluconeogenesis | Which pathway makes new glucose from lactate, glycerol and amino acids?
L5 | oxidative phosphorylation | Which process makes most ATP, using the electron transport chain?
L5 | pyruvate | What is the end product of glycolysis when oxygen is present?
L5 | lactate | What does pyruvate become when oxygen is short?
L5 | mitochondria | In which organelle does the citric acid cycle run?
L6 | cholesterol | Which lipid is the starting material for steroid hormones and bile salts?
L6 | triglyceride | Which fat is three fatty acids on a glycerol?
L6 | chylomicron | Which lipoprotein carries fat from the meal out of the gut?
L6 | saturated | Which kind of fatty acid has no double bonds?
L6 | ketone bodies | What does the liver make from fat when glucose is very low?
L6 | phospholipid | Which lipid has a water-loving head and two water-avoiding tails?
L7 | amphipathic | Which word means one end loves water and the other avoids it?
L7 | lysosome | Which organelle digests waste with acid enzymes?
L7 | peroxisome | Which organelle breaks down very long chain fatty acids and hydrogen peroxide?
L7 | nucleolus | Where in the nucleus are ribosomes put together?
L7 | endoplasmic reticulum | Which membrane network makes proteins (rough) and lipids (smooth)?
L7 | fluidity | Which membrane property does cholesterol help keep steady?
L8 | osmosis | What is the movement of water across a membrane called?
L8 | facilitated diffusion | Which transport uses a protein but no energy, and runs downhill?
L8 | microtubule | Which hollow tube of tubulin pulls chromosomes and carries vesicles?
L8 | kinesin | Which motor walks away from the nucleus along a microtubule?
L8 | endocytosis | How does a cell take in material by folding its membrane inward?
L8 | actin | Which protein builds the thinnest filaments of the cytoskeleton?
L9 | helicase | Which enzyme opens the DNA double helix?
L9 | ligase | Which enzyme joins Okazaki fragments?
L9 | telomerase | Which enzyme lengthens the ends of chromosomes?
L9 | apoptosis | What is planned, tidy cell death called?
L9 | necrosis | What is messy cell death with swelling and inflammation called?
L9 | semiconservative | Which word says each new DNA keeps one old strand?
L10 | ligand | What is a molecule that binds to a receptor called?
L10 | paracrine | Which kind of signal acts on nearby cells?
L10 | second messenger | What is the general name for small signals inside the cell, such as cAMP?
L10 | kinase | Which kind of enzyme adds a phosphate group?
L10 | phosphatase | Which kind of enzyme removes a phosphate group?
L10 | endocrine | Which kind of signal travels in the blood to distant cells?
L11 | scurvy | Which disease comes from too little vitamin C?
L11 | pellagra | Which disease comes from too little niacin?
L11 | beriberi | Which disease comes from too little thiamine?
L11 | rickets | Which bone disease in children comes from too little vitamin D?
L11 | ferritin | Which protein stores iron inside cells?
L11 | transferrin | Which protein carries iron in the blood?
L12 | erythropoietin | Which kidney hormone tells the marrow to make red cells?
L12 | neutrophil | Which white cell is the most common and arrives first at bacteria?
L12 | megakaryocyte | Which giant marrow cell sheds platelets?
L12 | bilirubin | Which yellow pigment is made when heme is broken down?
L12 | phagocytosis | How does a white cell swallow a bacterium?
L12 | macrophage | What does a monocyte become once it enters tissue?`,
  medf1012: `
L1 | depolarization | What is the change called when the inside of a cell becomes less negative?
L1 | hyperpolarization | What is the change called when the inside becomes more negative than at rest?
L1 | equilibrium potential | At which voltage does one ion have no net movement?
L1 | refractory period | When can a neuron not fire again, or only with a stronger stimulus?
L1 | resting membrane potential | What is the steady voltage of a cell that is not firing?
L2 | neurotransmitter | Which chemical crosses the synaptic cleft?
L2 | acetylcholine | Which transmitter does a motor neuron release onto muscle?
L2 | summation | What is the adding up of many small synaptic potentials called?
L2 | negative feedback | Which kind of control pushes a changed value back to normal?
L2 | homeostasis | What is keeping the inside of the body steady called?
L3 | hypothalamus | Which part of the brain holds the temperature set point?
L3 | evaporation | Which route of heat loss still works when the air is hotter than skin?
L3 | vasoconstriction | What do skin vessels do in the cold to save heat?
L3 | radiation | Which heat loss needs no contact and no moving air?
L3 | shivering | Which muscle activity makes heat quickly in the cold?
L4 | viscosity | Which property of blood rises when there are more red cells?
L4 | laminar | What is smooth, layered flow called?
L4 | compliance | What is the change in volume for each change in pressure called?
L4 | arteriole | Which vessel sets most of the resistance to flow?
L4 | turbulent | Which kind of flow makes a murmur or a bruit?
L5 | stroke volume | What is the volume one ventricle ejects in one beat?
L5 | cardiac output | What is heart rate times stroke volume?
L5 | venous return | What is the flow of blood back to the heart called?
L5 | baroreceptor | Which sensor detects stretch in the carotid sinus and aortic arch?
L5 | ejection fraction | What share of the filled ventricle is pumped out in one beat?
L6 | osmolality | What is the concentration of dissolved particles per kilogram of water?
L6 | interstitial fluid | Which fluid lies between the cells, outside the blood?
L6 | edema | What is swelling from extra fluid between cells called?
L6 | hyponatremia | What is a low blood sodium called?
L6 | oncotic pressure | Which pressure, made by plasma proteins, pulls water into capillaries?
L7 | glomerulus | Which ball of capillaries filters blood in the kidney?
L7 | aldosterone | Which adrenal hormone makes the kidney keep sodium and lose potassium?
L7 | renin | Which enzyme does the kidney release when its blood flow falls?
L7 | inulin | Which substance is used to measure GFR because it is only filtered?
L7 | reabsorption | What is moving water and solutes from the tubule back to the blood called?
L8 | metabolic acidosis | Which disturbance has a low pH and a low bicarbonate?
L8 | respiratory alkalosis | Which disturbance follows breathing too fast, with a low CO2?
L8 | anion gap | What is sodium minus chloride and bicarbonate called?
L8 | compensation | What is the body's partial correction of a pH problem by the other system?
L8 | bicarbonate | Which buffer do the kidneys adjust over days?
L9 | surfactant | What lowers surface tension in the alveoli?
L9 | atelectasis | What is the collapse of alveoli called?
L9 | diaphragm | Which muscle does most of the work of quiet breathing in?
L9 | tidal volume | How much air moves in one quiet breath?
L9 | residual volume | Which air stays in the lungs after the hardest breath out?
L10 | hemoglobin | Which protein carries almost all the oxygen in blood?
L10 | dead space | Which air is breathed but never exchanges gas?
L10 | partial pressure | What is the share of the total pressure made by one gas called?
L10 | chemoreceptor | Which sensor detects oxygen, CO2 and pH?
L10 | bronchoconstriction | What narrows the airways in asthma?
L11 | peristalsis | Which wave of contraction pushes food along the gut?
L11 | intrinsic factor | What from the parietal cell is needed to absorb vitamin B12?
L11 | gastrin | Which stomach hormone raises acid secretion?
L11 | secretin | Which gut hormone makes the pancreas release bicarbonate?
L11 | cholecystokinin (CCK) | Which gut hormone squeezes the gallbladder?
L12 | insulin | Which hormone lowers blood glucose?
L12 | glucagon | Which hormone raises blood glucose between meals?
L12 | progesterone | Which hormone does the corpus luteum make to keep the uterine lining?
L12 | ovulation | What does the LH surge trigger?
L12 | cortisol | Which adrenal hormone rises in stress and raises blood glucose?`,
  medu1131: `
01 | hematoxylin | Which basic dye stains nuclei blue to purple?
01 | eosin | Which acidic dye stains cytoplasm and collagen pink?
01 | basophilic | Which word describes structures that take up the basic dye?
01 | eosinophilic | Which word describes structures that take up the acidic dye?
01 | formalin | Which liquid fixes tissue by preserving its proteins?
02 | simple squamous | Which epithelium is one flat layer, as in alveoli?
02 | stratified squamous | Which epithelium has many layers with flat cells on top?
02 | pseudostratified | Which epithelium looks layered although every cell touches the basement membrane?
02 | goblet cell | Which single cell secretes mucus into the airway and gut?
02 | basement membrane | On which thin sheet does every epithelium sit?
02 | transitional | Which epithelium stretches, as in the bladder?
03 | fibroblast | Which cell makes collagen fibers?
03 | mast cell | Which connective tissue cell releases histamine?
03 | macrophage | Which connective tissue cell eats debris?
03 | plasma cell | Which cell secretes antibodies?
03 | reticular | Which thin fibers form the mesh of lymph nodes and spleen?
03 | adipocyte | Which cell stores fat?
04 | sarcomere | What is the unit between two Z lines called?
04 | intercalated disc | Which dark line joins two cardiac muscle cells?
04 | endomysium | Which connective tissue wraps one muscle fiber?
04 | perimysium | Which connective tissue wraps a bundle of muscle fibers?
04 | epimysium | Which connective tissue wraps the whole muscle?
04 | sarcoplasmic reticulum | Which store releases calcium inside muscle?
05 | oligodendrocyte | Which cell makes myelin in the central nervous system?
05 | Schwann cell | Which cell makes myelin in the peripheral nervous system?
05 | astrocyte | Which star-shaped glial cell supports the blood-brain barrier?
05 | perineurium | Which connective tissue wraps a nerve fascicle?
05 | node of Ranvier | What is the gap between two stretches of myelin?
05 | satellite cell | Which small cells surround the cell bodies in a ganglion?
06 | keratinocyte | What is the main cell of the epidermis?
06 | melanocyte | Which cell makes skin pigment?
06 | stratum corneum | What is the outermost, dead layer of the epidermis?
06 | sebaceous gland | Which skin gland empties oil into a hair follicle?
06 | stratum basale | In which layer do epidermal cells divide?
06 | epidermis | What is the epithelial layer of skin called?
07 | tendon | What joins muscle to bone?
07 | ligament | What joins bone to bone?
07 | collagen | Which protein gives a tendon its strength?
07 | fibrocartilage | Which tissue lies between tendon and bone at many attachments?
08 | chondrocyte | Which cell sits in a lacuna in cartilage?
08 | osteoblast | Which cell builds bone?
08 | osteoclast | Which large cell with many nuclei clears bone?
08 | osteocyte | Which cell lives inside finished bone?
08 | perichondrium | Which layer covers most cartilage and brings its blood supply?
08 | hyaline cartilage | Which glassy cartilage covers joint surfaces and forms the trachea rings?`
};
const load = (c) => RAW[c].trim().split('\n').map(l => { const [group, name, clue, more] = l.split(' | '); return { id: `${group}:${name}`, group, name, clue, more }; });

export const questionSwitch = (at) => `<nav class="q-switch" aria-label="Kind of practice"><a href="#practice" ${at === 'q' ? 'aria-current="page"' : ''}>Questions</a><a href="#practice/terms" ${at === 't' ? 'aria-current="page"' : ''}>Key terms</a></nav>`;

let drill = null;
export function mountTerms(main, { course, code, lectures, group }) {
  drill?.stop();
  main.innerHTML = `<div class="td-page"><header><h1 class="display">${code} Practice</h1>${questionSwitch('t')}</header><div></div></div>`;
  const items = load(course);
  drill = createTypeDrill(main.querySelector('.td-page > div'), {
    title: 'Type the term', items, store: `${course}_terms_v1`, clueFirst: true, group,
    groups: lectures.filter(l => items.some(i => i.group === l.id)).map(l => ({ id: l.id, label: `${/^\d/.test(l.id) ? l.id : l.id.replace('L', '')}. ${l.title}` }))
  });
  drill.start();
}
