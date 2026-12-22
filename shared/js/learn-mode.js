// Shared Learn-from-Zero Mode Engine & 62 Topic Primers (Zero-Jargon Intuition + Decoded Vocab + Story Roadmap)
import { getSettings, updateSettings } from './settings.js';

const PRIMERS = {
  medu1110: {
    '00': {
      bigPicture: 'Before learning any organ, medicine needs a universal GPS language so every doctor describes left, right, front, and back identically.',
      analogy: 'Like latitude, longitude, and map slices — you always read the body standing upright with palms facing forward.',
      vocab: [['Anterior / Posterior', 'Front / back'], ['Medial / Lateral', 'Closer to / farther from midline'], ['Proximal / Distal', 'Closer to / farther from trunk'], ['Sagittal / Coronal', 'Left-right / front-back slice']],
      roadmap: ['Learn the anatomical position', 'Map directional axes', 'Cut with the 3 planes']
    },
    '01': {
      bigPicture: 'Your respiratory system is a plumbing-and-exchange network: pipes move fresh air in, clean it, and hand oxygen to microscopic air sacs.',
      analogy: 'An upside-down tree — the trunk (trachea) splits into twigs (bronchioles) ending in millions of leaves (alveoli).',
      vocab: [['Conducting zone', 'Air pipes only (no gas swap)'], ['Alveoli', 'Tiny thin-walled gas-exchange sacs'], ['Pleura', 'Double slippery bag around each lung'], ['Diaphragm', 'Dome muscle that pulls air in']],
      roadmap: ['Upper airway filters air', 'Trachea branches into 2 lungs', 'Muscles expand chest to breathe']
    },
    '02': {
      bigPicture: 'The cardiovascular system is two pumps bolted side-by-side: the right pushes blood to the lungs, and the left pushes it everywhere else.',
      analogy: 'A figure-8 water circuit — oxygen-poor blood loops to the lungs, returns refreshed, then rockets out to the body.',
      vocab: [['Artery / Vein', 'Carries blood AWAY / TOWARD heart'], ['AV Valves', 'One-way flaps between atria & ventricles'], ['Coronary arteries', 'Heart’s own fuel pipes'], ['Systemic vs Pulmonary', 'Body loop vs lung loop']],
      roadmap: ['Trace 4 chambers & valves', 'Map coronary blood supply', 'Follow major arteries & veins']
    },
    '03': {
      bigPicture: 'Tiny blood vessels always leak a little fluid. The lymphatic system collects that overflow, screens it for germs, and returns it to your bloodstream.',
      analogy: 'City storm drains paired with security checkpoints (lymph nodes) that filter every drop before dumping it back in the river.',
      vocab: [['Lymph', 'Drained interstitial fluid'], ['Lymph node', 'Bean-shaped immune filter'], ['Thoracic duct', 'Main drain for 3/4 of the body'], ['Cisterna chyli', 'Belly collecting sac for gut fat']],
      roadmap: ['See why lymph flows one way', 'Split R vs L duct territories', 'Inspect nodes, spleen & thymus']
    },
    '04': {
      bigPicture: 'Your nervous system is your body’s fast electrical wiring: the brain and spinal cord decide, and peripheral nerves carry messages in and out.',
      analogy: 'A headquarters (brain), a main fiber-optic cable (spinal cord), and local power lines reaching every muscle and skin patch.',
      vocab: [['CNS / PNS', 'Brain+cord vs outer nerves'], ['Meninges', '3 protective wraps around CNS'], ['CSF', 'Cushioning fluid bathing brain/cord'], ['Cranial nerves', '12 pairs leaving the skull directly']],
      roadmap: ['Map brain, lobes & cord', 'Follow CSF & meninges', 'Sort motor, sensory & autonomic nerves']
    },
    '05': {
      bigPicture: 'Bones give you rigid levers, joints let them pivot smoothly, and muscles pull on tendons to turn chemical energy into movement.',
      analogy: 'A crane system: steel beams (bones), greased hinges (synovial joints), and hydraulic cables (muscles & tendons).',
      vocab: [['Synovial joint', 'Fluid-filled movable hinge'], ['Ligament / Tendon', 'Bone–bone / muscle–bone strap'], ['Fascia', 'Tight wrapper grouping muscles'], ['Flexion / Extension', 'Decreasing / increasing joint angle']],
      roadmap: ['Classify bone & joint types', 'Learn limb compartments', 'Link muscles to movements']
    },
    '06': {
      bigPicture: 'The digestive tract is a long assembly line that breaks food into tiny molecules, absorbs them into blood, and sends nutrient-rich blood straight to the liver first.',
      analogy: 'A chemical processing plant with a mandatory quality-control hub (the liver) before nutrients enter general traffic.',
      vocab: [['Peristalsis', 'Squeezing waves pushing food forward'], ['Portal vein', 'Nutrient highway from gut to liver'], ['Bile', 'Soap-like liquid that breaks up fat'], ['Peritoneum', 'Thin sheet lining belly organs']],
      roadmap: ['Trace mouth → rectum tube', 'Add liver, gallbladder & pancreas', 'Map dual blood & portal flow']
    },
    '07': {
      bigPicture: 'The kidneys filter your blood all day to remove waste and keep water steady, while the pelvis shares space with the bladder and reproductive organs.',
      analogy: 'A 24/7 water treatment plant feeding straight into a storage tank (bladder) tucked behind the pubic bone.',
      vocab: [['Retroperitoneal', 'Tucked behind the belly lining'], ['Ureter / Urethra', 'Kidney→bladder / bladder→outside'], ['Perineum', 'Diamond floor under the pelvis'], ['Gonads', 'Testes (male) / ovaries (female)']],
      roadmap: ['Inspect kidney & renal vessels', 'Trace ureters to bladder', 'Compare male vs female pelvis']
    }
  },
  medf1010: {
    'L1': {
      bigPicture: 'Life runs inside water, and almost every molecule behaves the way it does because water is slightly charged at each end and loves sticking to itself.',
      analogy: 'Water molecules act like tiny magnets — oily stuff gets pushed together, while blood uses a built-in pH shock absorber.',
      vocab: [['Polar', 'Uneven charge (+ and − ends)'], ['Hydrogen bond', 'Weak magnetic stickiness between H₂O'], ['pH', 'Scale measuring how acidic (low) or basic (high)'], ['Buffer', 'System resisting sudden pH swings']],
      roadmap: ['See why water is sticky', 'Understand pH & proton hopping', 'Learn the bicarbonate buffer']
    },
    'L2': {
      bigPicture: 'Proteins are your cells’ workhorses. Their exact 3D shape comes from a chain of 20 building blocks (amino acids) folding like origami.',
      analogy: 'A beaded necklace (1°) that curls into coils (2°), packs into a tool (3°), and sometimes snaps together with partner tools (4°).',
      vocab: [['Amino acid', 'One protein building-block bead'], ['Peptide bond', 'Glue linking two beads together'], ['Hydrophobic', 'Water-fearing (hides inside protein)'], ['Denature', 'Unfold and lose working shape']],
      roadmap: ['Sort the 20 amino acids', 'Walk through 1°→4° folding', 'See how misfolding causes HbS']
    },
    'L3': {
      bigPicture: 'Without help, chemical reactions inside your body would take years. Enzymes are protein catalysts that speed them up millions of times without getting used up.',
      analogy: 'A matchmaker lowering the energy hill so two molecules react effortlessly — while inhibitors try to block or sabotage the spot.',
      vocab: [['Catalyst', 'Speeds reaction, unchanged at end'], ['Active site', 'Pocket where substrate binds'], ['Km', 'Substrate needed for half-max speed'], ['Vmax', 'Top speed when all enzymes are busy']],
      roadmap: ['See how enzymes lower Ea', 'Read Km & Vmax curves', 'Compare competitive vs non-competitive']
    },
    'L4': {
      bigPicture: 'Carbohydrates are sugars linked into chains: short ones give fast energy, branched ones store energy, and straight rigid ones build plant fiber.',
      analogy: 'Same LEGO brick (glucose) — snap it loosely into a tree for quick fuel (glycogen) or lock it flat into bricks (cellulose).',
      vocab: [['Monosaccharide', 'Single sugar ring (e.g., glucose)'], ['Glycosidic bond', 'Bridge linking sugar rings'], ['Glycogen', 'Human branched glucose store'], ['Cellulose', 'Indigestible straight plant fiber']],
      roadmap: ['Meet glucose & isomers', 'Compare α vs β links', 'Contrast glycogen vs cellulose']
    },
    'L5': {
      bigPicture: 'Your cells turn food electrons into a universal energy battery called ATP inside mitochondria, using oxygen as the final catch-point.',
      analogy: 'A hydroelectric dam: electron flow pumps protons uphill, and ATP synthase spins like a turbine as they rush back down.',
      vocab: [['ATP', 'Rechargeable cellular energy coin'], ['NADH / FADH₂', 'Electron delivery trucks'], ['ETC', 'Protein chain pumping H⁺'], ['Uncoupler', 'Leaks H⁺ as heat, skips ATP']],
      roadmap: ['Follow electrons into the ETC', 'Build the H⁺ gradient', 'Spin ATP synthase & block with CN⁻']
    },
    'L6': {
      bigPicture: 'Fats don’t mix with watery blood, so your body ships cholesterol and fat inside protein-coated cargo spheres called lipoproteins (LDL, HDL, etc.).',
      analogy: 'Delivery trucks (LDL drops off cholesterol; HDL picks up excess back to the liver) whose balance shapes heart-disease risk.',
      vocab: [['Triglyceride', 'Main fat-storage molecule'], ['Lipoprotein', 'Fat-carrying protein bubble'], ['LDL / HDL', 'Delivers to tissues / clears to liver'], ['Statin', 'Drug blocking cholesterol making']],
      roadmap: ['Build fats & cholesterol', 'Sort Chylomicron → HDL', 'Link LDL receptors to FH & statins']
    },
    'L7': {
      bigPicture: 'Every cell needs a flexible border that lets some things in, keeps others out, and houses specialized mini-factories (organelles) inside.',
      analogy: 'A soap-bubble wall studded with smart gates, reinforced with cholesterol struts so it stays flexible in heat and cold.',
      vocab: [['Phospholipid', 'Water-loving head + oily tails'], ['Amphipathic', 'Has both water-loving & fearing sides'], ['Active transport', 'Pumping uphill using ATP'], ['Organelle', 'Specialized compartment inside cell']],
      roadmap: ['Build the fluid mosaic bilayer', 'Compare passive vs active transport', 'Tour major organelles']
    },
    'L8': {
      bigPicture: 'Cells ship proteins like packages through an internal post office (ER → Golgi), and move heavy cargo along molecular tracks using tiny walking motors.',
      analogy: 'A warehouse conveyor belt with zip-code stickers (like M6P for lysosomes) and two-legged delivery bots (kinesin) walking on rails.',
      vocab: [['COPII / COPI', 'Forward / return shipping vesicles'], ['M6P tag', 'Zip code sending enzymes to lysosome'], ['Microtubule', 'Hollow highway track inside cell'], ['Kinesin / Dynein', 'Motors walking outward / inward']],
      roadmap: ['Ship from ER through Golgi', 'See M6P tagging & I-Cell disease', 'Walk motors along cytoskeleton']
    },
    'L9': {
      bigPicture: 'Before a cell divides, it must photocopy all its DNA accurately and pass strict safety checkpoints so damaged cells don’t become cancer.',
      analogy: 'A factory checklist controlled by rising-and-falling timers (cyclins) that unlock each stage only when inspections pass.',
      vocab: [['Semiconservative', 'Each new DNA keeps 1 old strand'], ['Cyclin / CDK', 'Timer protein + engine driving cycle'], ['Checkpoint', 'Pause button checking DNA damage'], ['Apoptosis', 'Tidy programmed cell self-destruct']],
      roadmap: ['Copy DNA accurately', 'Time G1→S→G2→M with Cyclin–CDK', 'Apply drugs & cancer links']
    },
    'L10': {
      bigPicture: 'Cells constantly read outside messages (hormones, nerves) through surface antennas and amplify them inside to change what the cell does.',
      analogy: 'A doorbell (receptor) flips a relay switch (G-protein) that rings loud alarms throughout the house (cAMP cascade).',
      vocab: [['Ligand', 'Outside chemical messenger'], ['GPCR', '7-pass antenna triggering G-protein'], ['Second messenger', 'Inside relay (e.g., cAMP, Ca²⁺)'], ['RTK', 'Receptor that pairs up & self-tags']],
      roadmap: ['Spot GPCR vs RTK antennas', 'Trace cAMP/PKA & PI3K/Akt', 'Link to adrenaline & insulin']
    },
    'L11': {
      bigPicture: 'Vitamins and minerals are tiny helper parts your body can’t make enough of — missing just one breaks key enzymes, blood, bone, or vision.',
      analogy: 'Spark plugs and rivets: tiny by weight, yet without them the engine (metabolism) stalls completely.',
      vocab: [['Cofactor / Coenzyme', 'Mineral / vitamin enzyme helper'], ['Fat-soluble', 'Vitamins A, D, E, K (stored in fat)'], ['Ferritin / Transferrin', 'Iron storage / blood taxi'], ['Hepcidin', 'Liver hormone blocking iron exit']],
      roadmap: ['Split fat vs water-soluble vitamins', 'Trace iron uptake & hepcidin', 'Tie deficiencies to classic signs']
    },
    'L12': {
      bigPicture: 'Blood carries oxygen, fights invaders, and patches leaks instantly using a carefully timed clot cascade — without clotting solid inside healthy vessels.',
      analogy: 'A highway repair crew: platelets plug the pothole first, then fibrin rebar locks the patch tight until the wall heals.',
      vocab: [['Plasma / Serum', 'Liquid with / without clotting proteins'], ['Hemostasis', 'Stopping bleeding (plug + clot)'], ['Fibrin', 'Sticky protein mesh stabilizing clot'], ['Antibody', 'Y-shaped immune tag marking germs']],
      roadmap: ['Sort RBCs, WBCs, platelets & plasma', 'Build the primary plug & fibrin clot', 'Connect ABO/Rh & immunity']
    }
  },
  medf1012: {
    'L1': {
      bigPicture: 'Neurons communicate using fast electrical blips called action potentials, made possible by keeping sodium outside and potassium inside the cell.',
      analogy: 'A loaded spring battery: keeping ions separated creates voltage; opening Na⁺ gates snaps the spike upward in a millisecond.',
      vocab: [['RMP', 'Resting charge across membrane (~−70 mV)'], ['Depolarization', 'Inside becomes less negative'], ['Threshold', 'Tipping point triggering a full spike'], ['Refractory period', 'Brief cool-down before next spike']],
      roadmap: ['Set up resting ion gradients', 'Fire the Na⁺/K⁺ action potential', 'Speed it up with myelin']
    },
    'L2': {
      bigPicture: 'One neuron receives thousands of tiny “go” and “stop” signals at once, adds them up, and decides whether to fire a message forward.',
      analogy: 'A voting booth at the axon hillock: if YES votes (EPSPs) outweigh NO votes (IPSPs) past threshold, the signal sends.',
      vocab: [['Synapse', 'Tiny gap between two neurons'], ['EPSP / IPSP', 'Small “go” / “stop” voltage shift'], ['Summation', 'Adding signals in space or time'], ['Neurotransmitter', 'Chemical hopping across the gap']],
      roadmap: ['Add EPSPs & IPSPs together', 'Release vesicles at synapses', 'Split sympathetic vs parasympathetic']
    },
    'L3': {
      bigPicture: 'Your body defends a ~37°C core temperature like a thermostat: it dumps heat when hot, saves or makes heat when cold, and resets higher during fever.',
      analogy: 'A smart home thermostat — fever turns the dial up on purpose, while heat stroke breaks the air conditioner.',
      vocab: [['Radiation / Evaporation', 'IR glow / sweat cooling'], ['Set-point', 'Hypothalamus target temperature'], ['Fever', 'Elevated set-point (PGE₂)'], ['Heat stroke', 'Cooling failure with normal set-point']],
      roadmap: ['Learn 4 modes of heat transfer', 'Compare cold vs heat reflexes', 'Tell fever apart from heat stroke']
    },
    'L4': {
      bigPicture: 'Blood flow follows simple pipe physics: bigger pressure pushes more blood, while even a slightly narrower vessel dramatically chokes flow.',
      analogy: 'Drinking through a wide straw vs a tiny coffee stirrer — halving the width makes it 16× harder to push fluid through.',
      vocab: [['Resistance (R)', 'How hard pipes fight blood flow'], ['Arteriole', 'Tiny adjustable faucet valve'], ['Compliance', 'How stretchy a vessel wall is'], ['Pulse pressure', 'Systolic minus diastolic BP']],
      roadmap: ['Use Q = ΔP / R & Poiseuille', 'See why elastic arteries recoil', 'Trace venous return pumps']
    },
    'L5': {
      bigPicture: 'The heart alternates squeezing and filling on an electrical timer, pumping blood out while reflex sensors constantly adjust beat rate and vessel squeeze.',
      analogy: 'A two-stroke pump wired to cruise control (baroreceptors) that speeds up the instant you stand up.',
      vocab: [['Cardiac output (CO)', 'Blood pumped per minute (HR × SV)'], ['Ejection fraction', 'Share of blood pushed per beat'], ['SA node', 'Heart’s natural pacemaker'], ['Baroreceptor', 'Stretch sensor monitoring BP']],
      roadmap: ['Compare SA node vs ventricular APs', 'Map ECG & Wiggers heart sounds', 'Follow baroreceptor reflex']
    },
    'L6': {
      bigPicture: 'Body water sits inside cells (2/3) and outside cells (1/3). Water always follows trapped solutes, so what IV fluid you give changes which compartment swells.',
      analogy: 'Two rooms separated by a curtain letting water through: salty water stays outside; plain water sneaks into both rooms.',
      vocab: [['ICF / ECF', 'Inside-cell / outside-cell fluid'], ['Osmolarity', 'Total solute count per liter'], ['Tonicity', 'Water-pulling force of non-crossing solute'], ['D5W', 'Acts like free water once sugar burns']],
      roadmap: ['Memorize 60–40–20 volumes', 'Split osmolarity vs tonicity', 'Predict Darrow–Yannet shifts']
    },
    'L7': {
      bigPicture: 'Your kidneys adjust water and salt with ADH and RAAS hormones, while pressure balances across tiny capillaries keep tissues from swelling with edema.',
      analogy: 'ADH opens water-saving gates in the collecting pipe; RAAS saves salt to hold pressure up when blood volume drops.',
      vocab: [['ADH', 'Hormone saving pure water (AQP2)'], ['RAAS', 'Salt-and-BP rescue hormone chain'], ['Clearance', 'Blood volume cleaned per minute'], ['Edema', 'Fluid swelling trapped in tissues']],
      roadmap: ['Balance water with ADH & RAAS', 'Spot the 4 causes of edema', 'Track transport along the nephron']
    },
    'L8': {
      bigPicture: 'Blood pH must stay tightly between 7.35 and 7.45. Buffers act in seconds, lungs tweak CO₂ in minutes, and kidneys fine-tune HCO₃⁻ over hours to days.',
      analogy: 'A three-stage fire brigade: instant extinguishers (buffers), quick fans (lungs), and full cleanup crew (kidneys).',
      vocab: [['Acidosis / Alkalosis', 'Too much acid / too much base'], ['Compensation', 'Opposite organ nudging pH back'], ['Winter’s formula', 'Checks if lungs compensated enough'], ['Anion gap', 'Unmeasured hidden acids in blood']],
      roadmap: ['Read Henderson–Hasselbalch', 'Diagnose 4 primary ABG patterns', 'Check Winter’s & Anion Gap']
    },
    'L9': {
      bigPicture: 'Breathing works by making chest pressure slightly more negative so air flows in. Surfactant keeps tiny air sacs from collapsing like stubborn wet balloons.',
      analogy: 'A rubber band inside a suction jar — pulling the floor down inflates the lungs; soap film (surfactant) keeps small bubbles open.',
      vocab: [['Transpulmonary P', 'Pressure keeping lungs inflated'], ['Surfactant', 'Detergent lowering surface tension'], ['Compliance', 'How easily lungs stretch open'], ['Obstructive vs Restrictive', 'Hard to exhale vs hard to fill']],
      roadmap: ['Track pleural pressures', 'Apply Laplace’s law & surfactant', 'Read FEV₁/FVC spirometry']
    },
    'L10': {
      bigPicture: 'Only fresh air reaching alveoli actually exchanges gases. Hemoglobin carries oxygen easily in the lungs and drops it off generously in working tissues.',
      analogy: 'A smart taxi fleet: picks up O₂ eagerly at high-O₂ lungs and unloads faster whenever tissues get warm, acidic, or full of CO₂.',
      vocab: [['Dead space', 'Air stuck in pipes (no exchange)'], ['Bohr / Right shift', 'Easier O₂ drop-off in tissues'], ['V/Q ratio', 'Airflow vs bloodflow match'], ['Haldane effect', 'O₂ loading helps kick CO₂ off Hb']],
      roadmap: ['Calculate alveolar ventilation', 'Shift the O₂–Hb curve', 'Match V/Q & control breathing']
    },
    'L11': {
      bigPicture: 'GI hormones act like text messages between gut organs, timing acid, bile, and enzymes precisely so fats, sugars, and proteins absorb cleanly.',
      analogy: 'A synchronized restaurant kitchen: stomach signals acid, duodenum orders bile and baking soda, and ileum recycles the plates (bile salts).',
      vocab: [['Gastrin', 'Turns on stomach acid'], ['CCK', 'Squeezes gallbladder & enzymes'], ['Secretin', 'Releases HCO₃⁻ to neutralize acid'], ['Chylomicron', 'Fat droplet entering lymphatics']],
      roadmap: ['Coordinate Gastrin, CCK & Secretin', 'Absorb carbs, protein & lipids', 'Recycle bile in terminal ileum']
    },
    'L12': {
      bigPicture: 'Hormones are slow, long-range chemical messengers steered by negative feedback loops — except the famous mid-cycle LH surge that triggers ovulation.',
      analogy: 'A thermostat keeping levels steady all month, interrupted once at Day 14 by a positive-feedback launch button for ovulation.',
      vocab: [['Negative feedback', 'High output shuts off upstream signal'], ['Positive feedback', 'High signal boosts itself (LH surge)'], ['Corpus luteum', 'Temporary post-ovulation gland'], ['PTH / Insulin', 'Ca²⁺ raiser / blood-sugar lowerer']],
      roadmap: ['Trace H–P axes & receptors', 'Walk through Days 1–28 cycle', 'Balance insulin, glucagon & Ca²⁺']
    }
  },
  medu1131: {
    '01': {
      bigPicture: 'Histology reads thin colored slices of organs under a microscope. H&E stains DNA purple and protein pink, letting you tell the 4 basic tissues apart.',
      analogy: 'Like reading architectural blueprints: purple ink highlights control rooms (nuclei), pink ink highlights structural walls (cytoplasm & fibers).',
      vocab: [['Basophilic', 'Loves hematoxylin → purple/blue'], ['Eosinophilic', 'Loves eosin → pink/red'], ['PAS stain', 'Turns carbs/mucus bright magenta'], ['Artifact', 'Empty space left by processing']],
      roadmap: ['Learn the 4 basic tissues', 'Read purple vs pink stains', 'Imagine 3D tubes from 2D cuts']
    },
    '02': {
      bigPicture: 'Epithelia cover surfaces and form glands. You name every lining by two simple traits: how many layers it has, and the shape of its topmost cells.',
      analogy: 'Tile flooring: single flat tiles (squamous) for fast diffusion, or stacked armored tiles (stratified) for friction protection.',
      vocab: [['Simple / Stratified', 'One layer / multiple layers'], ['Umbrella cells', 'Stretchy dome cells of bladder'], ['Cilia / Microvilli', 'Motile sweepers / absorptive brush'], ['Serous / Mucous', 'Dark watery / pale foamy gland']],
      roadmap: ['Count layers & top cell shape', 'Spot apical cilia vs microvilli', 'Tell serous vs mucous acini']
    },
    '03': {
      bigPicture: 'Connective tissue is the body’s stuffing, rope, and glue — lots of fibers and jelly between scattered cells that support every other tissue.',
      analogy: 'Reinforced concrete: steel rebar (collagen/elastic fibers) set inside wet cement (ground substance) maintained by workers (fibroblasts).',
      vocab: [['Loose CT', 'Spacious, cell-rich cushioning'], ['Dense regular', 'Parallel ropes (tendon/ligament)'], ['Plasma cell', 'Clock-face nucleus making antibodies'], ['Mast cell', 'Allergy cell packed with granules']],
      roadmap: ['Compare loose vs dense CT', 'Identify collagen I–IV & adipose', 'Spot fibroblasts, plasma & mast']
    },
    '04': {
      bigPicture: 'All three muscle types pull by shortening filaments, yet look unmistakable under the microscope once you check stripes and where the nuclei sit.',
      analogy: 'Skeletal = long striped cables (side nuclei); Cardiac = branched striped bricks (center nuclei); Smooth = unstriped tapered spindles.',
      vocab: [['Striations', 'Repeating light/dark A & I bands'], ['Intercalated disc', 'Heart cell snap-lock connector'], ['Satellite cell', 'Skeletal muscle repair stem cell'], ['Sarcomere', 'Single contracting Z-to-Z unit']],
      roadmap: ['Check stripes yes/no', 'Locate peripheral vs central nuclei', 'Map sarcomere & CT sheaths']
    },
    '05': {
      bigPicture: 'Nervous tissue pairs huge signal-sending neurons with smaller helper cells (glia) that insulate, feed, and defend the wiring.',
      analogy: 'Copper wires (axons) wrapped in foam tape (myelin), bundled cleanly inside protective garden-hose sleeves (endoneurium → epineurium).',
      vocab: [['Nissl bodies', 'Purple rough ER clumps in neuron'], ['Schwann / Oligo', 'PNS / CNS myelin makers'], ['DRG vs Autonomic', 'Tidy central vs eccentric nuclei'], ['Purkinje cell', 'Giant flask neuron in cerebellum']],
      roadmap: ['Spot neuron somas & Nissl', 'Separate DRG vs autonomic ganglia', 'Recognize nerve wraps & glia']
    },
    '06': {
      bigPicture: 'Skin is a layered waterproof shield containing sweat glands, oil glands, and touch sensors tailored for thick (palm/sole) or thin hairy areas.',
      analogy: 'Brick-and-mortar roof (dead keratinized top) sitting over living bricklayers, plumbing coils (sweat), and pressure doorbells (Pacinian).',
      vocab: [['Stratum lucidum', 'Extra glassy layer in thick skin'], ['Holocrine', 'Whole cell bursts to become oil'], ['Eccrine gland', 'Narrow-tube watery sweat coil'], ['Pacinian corpuscle', 'Onion-like deep vibration sensor']],
      roadmap: ['Stack the 5 epidermal layers', 'Contrast sebaceous vs sweat glands', 'Spot Pacinian vs blood vessel']
    },
    '07': {
      bigPicture: 'Tendons tie muscle to bone; ligaments tie bone to bone. Both use parallel collagen, and attach via graded junctions so they don’t snap off.',
      analogy: 'Braided climbing ropes transitioning smoothly from flexible fabric to rigid anchor bolt through a shock-absorbing rubber collar (enthesis).',
      vocab: [['Tenocyte', 'Flat resting tendon fibroblast'], ['Enthesis', 'Zone where tendon meets bone'], ['Sharpey’s fibers', 'Collagen anchors into bone'], ['Tidemark', 'Line separating soft vs calcified zone']],
      roadmap: ['Count fibroblasts (tendon < ligament)', 'Trace the 4 enthesis zones', 'Learn peritenon gliding sheaths']
    },
    '08': {
      bigPicture: 'Cartilage provides smooth, springy pads without blood vessels; bone builds mineralized tubes (osteons) constantly remodeled by builders and breakers.',
      analogy: 'Cartilage is a firm gel bumper; bone is living concrete rebuilt nonstop by mason crews (osteoblasts) and demolition crews (osteoclasts).',
      vocab: [['Hyaline / Fibro', 'Glassy matrix / tough collagen rows'], ['Osteon', 'Bullseye bone tube around vessel'], ['Osteoblast / clast', 'Bone builder / giant breaker'], ['Epiphyseal plate', 'Stacked cartilage growth factory']],
      roadmap: ['Tell 3 cartilage types apart', 'Read growth-plate zones', 'Spot osteon & 4 bone cell types']
    }
  },
  medf1041: {
    'L1': {
      bigPicture: 'Healthcare is a team sport guided by best evidence (EBM), not guesswork — combining scientific research, clinical skill, and patient values.',
      analogy: 'A three-legged stool: drop research, judgment, or patient preference, and good care tips over.',
      vocab: [['EBM', 'Best evidence + skill + patient values'], ['PICO', 'Question frame for clinical search'], ['Interprofessional', 'Different professions learning together'], ['Primary / Secondary', 'Original study / summary review']],
      roadmap: ['Frame questions with PICO', 'Know evidence pyramid levels', 'Understand IPE teamwork basics']
    },
    'L2': {
      bigPicture: 'Great teams communicate deliberately, clarify roles, and manage conflict early so disagreements improve patient care instead of stalling it.',
      analogy: 'A pit crew: everyone owns one clear job, trusts their teammates, and speaks up immediately if something looks loose.',
      vocab: [['Role clarity', 'Knowing who does what on the team'], ['Psychological safety', 'Safe to flag mistakes without blame'], ['Conflict styles', 'Collaborate, compromise, avoid, etc.'], ['Shared leadership', 'Right expert leads each moment']],
      roadmap: ['Spot team roles & norms', 'Pick healthy conflict responses', 'Build psychological safety']
    },
    'L3': {
      bigPicture: 'Most medical errors happen during handovers when key facts get dropped. Standardized tools like SBAR keep communication sharp and unmistakable.',
      analogy: 'Air-traffic control radio scripts — short, structured, and always read back so nothing critical gets lost.',
      vocab: [['SBAR', 'Situation, Background, Assessment, Rec.'], ['Closed-loop', 'Repeat back to confirm receipt'], ['Active listening', 'Paraphrase & check patient understanding'], ['EHR handover', 'Written record backing verbal report']],
      roadmap: ['Structure updates with SBAR', 'Practice closed-loop confirm', 'Spot handover error traps']
    },
    'L4': {
      bigPicture: 'Vital signs (temperature, pulse, breathing, BP, SpO₂) are quick bedside clues showing whether the body is stable or quietly compensating for trouble.',
      analogy: 'A car dashboard: warning gauges flash early so you catch overheating or low pressure before the engine stalls.',
      vocab: [['Tachycardia / Brady', 'Fast (>100) / slow (<60) heart rate'], ['Hypertension', 'Persistently high blood pressure'], ['SpO₂', '% oxygen saturation on pulse ox'], ['Korotkoff sounds', 'Tapping noises heard taking BP']],
      roadmap: ['Know normal adult ranges', 'Locate pulse & BP landmarks', 'Flag red-flag vital trends']
    },
    'L5': {
      bigPicture: 'Patient safety prevents harm using system checks, honest reporting, and watching for dangerous overlaps — especially between Western drugs and Chinese herbs.',
      analogy: 'Swiss-cheese layers: errors slip through only when holes in multiple safety barriers line up at the same time.',
      vocab: [['Near miss', 'Error caught before hurting patient'], ['Just culture', 'Focus on system fixes over blame'], ['Herb–drug clash', 'e.g., herbs boosting warfarin bleeding'], ['Integrative care', 'Safe coordination of CM & WM']],
      roadmap: ['Use system thinking for errors', 'Recognize herb–drug interactions', 'Support safe disclosure']
    },
    'L6': {
      bigPicture: 'Infection control breaks the germ transmission chain using clean hand hygiene, PPE donning/doffing order, and sterile technique.',
      analogy: 'Locking every door germs use to travel — from patient to hands to next patient — using the simplest effective barrier.',
      vocab: [['Asepsis', 'Keeping harmful microbes out'], ['5 Moments', 'Key times to clean hands'], ['Donning / Doffing', 'Putting PPE on / taking off safely'], ['Standard precautions', 'Treat all body fluids as infectious']],
      roadmap: ['Follow WHO 5 hand moments', 'Sequence PPE on & off cleanly', 'Maintain sterile field rules']
    },
    'L7': {
      bigPicture: 'In cardiac arrest, fast hard chest compressions and early defibrillation (AED) keep oxygen moving to the brain until advanced help arrives.',
      analogy: 'Manually squeezing the pump yourself (100–120/min) while letting an automated jumper cable (AED) reset a chaotic rhythm.',
      vocab: [['BLS / CPR', 'Emergency basic life support steps'], ['Full recoil', 'Let chest spring back to refill heart'], ['AED', 'Device that analyzes & shocks VF/VT'], ['Recovery position', 'Side-lying posture protecting airway']],
      roadmap: ['Check scene, response & breathing', 'Push hard, fast with full recoil', 'Apply AED pads promptly']
    },
    'L8': {
      bigPicture: 'Doctors never work alone — pharmacists, nurses, physios, OTs, dietitians, and social workers each bring vital skills to holistic patient recovery.',
      analogy: 'An orchestra where every instrument solves a different part of the patient’s journey from hospital back to daily life.',
      vocab: [['Pharmacist', 'Optimizes drug safety & dosing'], ['Physiotherapist (PT)', 'Restores movement & strength'], ['Occupational (OT)', 'Rebuilds daily-living independence'], ['MDT', 'Multidisciplinary care team']],
      roadmap: ['Match professions to patient needs', 'Respect overlapping scopes', 'Coordinate discharge plans']
    }
  },
  ugea1881: {
    'L1': {
      bigPicture: 'Chinese herbal formulas aren’t random mixes — they are carefully ranked teams where each herb has a clear job, strength, and safety rule.',
      analogy: 'A royal court (Chief, Deputy, Assistant, Envoy) tackling the main illness, backing it up, easing side effects, and steering the medicine home.',
      vocab: [['Eight Methods', 'Strategies to boost weak or clear excess'], ['Jun / Chen / Zuo / Shi', 'Chief / Deputy / Assistant / Envoy'], ['Decoction', 'Fast-acting boiled herbal tea'], ['Fu Zi rule', 'Pre-boil 1.5–2 hrs to remove toxicity']],
      roadmap: ['Sort 8 treatment methods', 'Map C/D/A/E in Ma Huang Tang', 'Learn decoction safety rules']
    },
    'L2': {
      bigPicture: 'Meridians are mapped pathways linking surface acupoints to deep organs. Acupuncture uses ultra-fine sterile needles to nudge balance along those paths.',
      analogy: 'Subway trunk lines (Jing, deep/vertical) with neighborhood bus loops (Luo, superficial/horizontal) connecting the whole city.',
      vocab: [['Jing / Luo', 'Deep vertical / superficial horizontal'], ['Yin / Yang meridians', 'Medial (Zang+PC) / lateral (Fu)'], ['Deqi', 'Dull/heavy needle sensation (not sharp)'], ['Moxibustion', 'Warming points with burning mugwort']],
      roadmap: ['Split Jing vs Luo pathways', 'Place 6 Yin & 6 Yang channels', 'Review safe needling & key points']
    },
    'L3': {
      bigPicture: 'Traditional bone setting handles fractures and sprains using structured hands-on maneuvers, splints, and rehab — paired with Tuina bodywork.',
      analogy: 'Gentle precision carpentry for bones (feel → join → straighten → lift) followed by soothing tissue work to clear swelling.',
      vocab: [['Jie / Duan / Ti', 'Join / straighten / lift bone fragments'], ['An / Mo / Tui / Na', 'Press, rub, push & grasp soft tissue'], ['Tuina', 'Over 2,000-yr therapeutic manipulation'], ['Fixation', 'Splints or casts holding alignment']],
      roadmap: ['Know 3 HK CM practice streams', 'Master 8 bone-setting methods', 'Spot Tuina safety limits']
    },
    'L4': {
      bigPicture: 'Slow mind-body exercises like Baduanjin pair calm breathing with gentle movement to shift the brain toward relaxed Alpha waves and support organs.',
      analogy: 'Active meditation — tuning breathing, posture, and attention together like pressing reset on a stressed nervous system.',
      vocab: [['Alpha wave', '8–13 Hz calm-alert brain state'], ['Baduanjin', '8-movement Song-dynasty qigong'], ['Wuqinxi', '5-animal mimic exercise'], ['Liuzijue', 'Six Healing Sounds tied to organs']],
      roadmap: ['Link breathing to Alpha waves', 'Match 8 Baduanjin moves to organs', 'Note Wuqinxi & Liuzijue']
    },
    'L5': {
      bigPicture: 'Chinese and Western medicine ask different questions — whole-body pattern balance vs structural/molecular cause — yet both share medical ethics.',
      analogy: 'Two maps of the same landscape: one tracks weather and ecosystem flow (CM), the other zooms into roads and bricks (WM).',
      vocab: [['Syndrome (CM)', 'Dynamic pattern of whole-body imbalance'], ['Disease (WM)', 'Defined structural/causal pathology'], ['Koch’s postulates', 'WM proof of infectious cause–effect'], ['Medical ethics', 'Core value shared by both traditions']],
      roadmap: ['Compare CM vs WM lenses', 'Highlight shared medical ethics', 'Blend safely in integrative care']
    },
    'L6': {
      bigPicture: 'TCM theory reads the body through dynamic balance (Yin-Yang), five linked organ networks (Wu Xing), and vital substances (Qi and Blood).',
      analogy: 'A garden ecosystem: Wood feeds Fire, Fire feeds Earth, while checks-and-balances keep no single organ running wild.',
      vocab: [['Yin / Yang', 'Cool/quiet/interior vs warm/active/ext.'], ['Sheng / Ke cycle', 'Generating / controlling Five Elements'], ['Zang / Fu', 'Solid essence-storers / hollow movers'], ['Qi / Blood', 'Functional energy / nourishing substance']],
      roadmap: ['Balance Yin-Yang opposites', 'Trace Five Element cycles', 'Sort 5 Zang vs 6 Fu organs']
    },
    'L7': {
      bigPicture: 'TCM practitioners diagnose by gathering clues with four senses (look, listen/smell, ask, feel pulse) and sorting them into Eight Principles.',
      analogy: 'A detective sorting clues onto four sliding switches: outside/inside, cold/heat, weak/excess, and Yin/Yang.',
      vocab: [['Si Zhen', '4 diagnostic methods (tongue, pulse…)'], ['Ba Gang', '8 Principles diagnostic compass'], ['Si Qi', '4 herb natures (cold–hot)'], ['Wu Wei', '5 flavours predicting herb action']],
      roadmap: ['Apply the 4 diagnostics', 'Flip the 8 Principles switches', 'Match herb nature & flavour']
    }
  },
  medu1140: {
    'M1': {
      bigPicture: 'Bioethics gives doctors a structured way to think through tough real-world choices when two good values pull in opposite directions.',
      analogy: 'A four-point compass (Four Principles) paired with a tidy bedside notepad (Four Quadrants) so nothing important gets missed.',
      vocab: [['Prima facie', 'Binding unless outweighed by stronger duty'], ['Autonomy', 'Respecting informed self-choice'], ['Beneficence / Non-mal.', 'Doing good / avoiding net harm'], ['Justice', 'Fairness & equal resource sharing']],
      roadmap: ['Separate codes vs bioethics', 'Balance Four Principles', 'Organize facts in 4 Quadrants']
    },
    'M2': {
      bigPicture: 'Helping a patient isn’t always doing *more* — when an intervention brings burden without real benefit, stopping or switching to comfort care is ethical.',
      analogy: 'Kindness means weighing real benefit against real discomfort, while honoring family love and cultural meaning around food.',
      vocab: [['Risk–benefit ratio', 'Weighing expected good vs harm'], ['CFO', 'Comfort Feeding Only (gentle hand-feed)'], ['Filial piety (Xiao)', 'Cultural duty to care for elders'], ['Paternalism', 'Overriding a patient “for their own good”']],
      roadmap: ['Weigh doing good vs harm', 'Evaluate tube vs comfort feeding', 'Navigate family & culture kindly']
    },
    'M3': {
      bigPicture: 'Competent adults have the right to say yes — or no — to medical treatment, even life-saving care like blood transfusions, once properly informed.',
      analogy: 'Your body is your home: clinicians offer expert advice and alternatives, never force entry without valid consent.',
      vocab: [['Capacity', 'Ability to understand, weigh & decide'], ['Voluntariness', 'Free from pressure or coercion'], ['Informed refusal', 'Competent adult declining treatment'], ['Public health limit', 'Curbing choice to prevent harm to others']],
      roadmap: ['Check 3 conditions of autonomy', 'Work through JW blood refusal', 'Know capacity & public limits']
    },
    'M4': {
      bigPicture: 'When there aren’t enough ventilators, organs, or funds for everyone, doctors must pick transparent, fair rules instead of personal judgment.',
      analogy: 'Splitting one lifeboat among ten people — every rule (lottery, sickest-first, youngest-first) reflects a different idea of fairness.',
      vocab: [['Prioritarianism', 'Helping the worst-off first'], ['Utilitarianism', 'Saving the most lives / life-years'], ['Instrumental value', 'Prioritizing helpers who save others'], ['God Committee', 'Cautionary tale of biased worth scoring']],
      roadmap: ['See why scarcity forces choices', 'Compare Persad et al. 8 rules', 'Reject arbitrary social worth']
    },
    'M5': {
      bigPicture: 'Even caring doctors carry unconscious stereotypes (implicit bias) that quietly tilt pain care, listening, and diagnoses unless actively checked.',
      analogy: 'An invisible pair of tinted glasses — you don’t notice the color until you deliberately check your assumptions.',
      vocab: [['Implicit bias', 'Automatic unconscious attitude'], ['Stigma', 'Negative label tied to a condition'], ['Individuation', 'Seeing the person, not the group label'], ['Cultural humility', 'Staying curious & open to learning']],
      roadmap: ['Spot subjective frames & stigma', 'Review implicit bias evidence', 'Use checklists & perspective-taking']
    },
    'M6': {
      bigPicture: 'When the Four Principles clash, moral theories explain *why* one path matters more: looking at outcomes, inviolable duties, relationships, or life stories.',
      analogy: 'Four camera lenses on the same dilemma — switching lenses reveals trade-offs you miss from a single angle.',
      vocab: [['Utilitarianism', 'Right = greatest net outcome'], ['Deontology (Kant)', 'Right = duty; never use people as tools'], ['Care ethics', 'Centers empathy & trust bonds'], ['Narrative ethics', 'Centers the patient’s lived story']],
      roadmap: ['Distinguish principles vs theories', 'Test Utilitarianism vs Kant', 'Add Care & Narrative lenses']
    },
    'M7': {
      bigPicture: 'Keeping patient secrets builds trust — yet genetic conditions (like BRCA) raise a hard question when blood relatives share serious, preventable risk.',
      analogy: 'A locked diary that normally stays sealed, opened only as a last resort when warning someone prevents severe, actionable harm.',
      vocab: [['Confidentiality', 'Duty to keep patient info private'], ['BRCA1/2', 'Inherited high breast/ovarian cancer gene'], ['Right not to know', 'Choice to decline genetic risk info'], ['Open future', 'Deferring minor’s test until adulthood']],
      roadmap: ['Justify confidentiality & limits', 'Support voluntary family sharing', 'Contrast adult vs minor relatives']
    }
  }
};

export function renderModeToggleHtml() {
  const isLearn = getSettings().studyMode === 'learn';
  return `
    <div class="mode-seg-toggle" role="group" aria-label="Study depth mode" title="Learn: plain-English primer + expanded walkthroughs · Revise: concise exam notes">
      <button type="button" class="mode-seg-btn ${isLearn ? 'is-active' : ''}" data-study-mode-btn="learn">Learn</button>
      <button type="button" class="mode-seg-btn ${!isLearn ? 'is-active' : ''}" data-study-mode-btn="revise">Revise</button>
    </div>
  `;
}

export function renderLearnPrimerHtml(courseId, topicId) {
  const p = PRIMERS[courseId]?.[topicId];
  if (!p) return '';
  return `
    <div class="learn-only-drawer" aria-label="Learn from zero primer">
      <div class="learn-only-inner">
        <section class="learn-primer-card">
          <div class="learn-primer-head">
            <span class="learn-primer-badge">Start Here · Learn from Zero</span>
          </div>
          <p class="learn-primer-big">${p.bigPicture}</p>
          <p class="learn-primer-analogy"><strong>Mental model:</strong> ${p.analogy}</p>
          <div class="learn-vocab-grid">
            ${p.vocab.map(([t, d]) => `<div class="learn-vocab-item"><strong>${t}</strong> — ${d}</div>`).join('')}
          </div>
          <div class="learn-roadmap">
            ${p.roadmap.map((s, i) => `<span class="learn-roadmap-step">${i + 1}. ${s}</span>${i < p.roadmap.length - 1 ? '<span class="learn-roadmap-arr">→</span>' : ''}`).join('')}
          </div>
        </section>
      </div>
    </div>
  `;
}

function syncDetailsForMode(container, mode) {
  const open = mode === 'learn';
  container.querySelectorAll('.deep-dive-drawer, .ip-ctx-details').forEach(d => {
    d.open = open;
  });
}

let activeModeListener = null;

export function bindModeToggle(container) {
  const apply = (mode) => {
    container.querySelectorAll('[data-study-mode-btn]').forEach(b => {
      b.classList.toggle('is-active', b.dataset.studyModeBtn === mode);
    });
    syncDetailsForMode(container, mode);
  };

  container.querySelectorAll('[data-study-mode-btn]').forEach(btn => {
    btn.addEventListener('click', () => {
      updateSettings({ studyMode: btn.dataset.studyModeBtn });
    });
  });

  if (activeModeListener) {
    window.removeEventListener('med:settingschange', activeModeListener);
  }
  activeModeListener = (e) => {
    if (!container.isConnected) return;
    apply(e.detail?.studyMode === 'learn' ? 'learn' : 'revise');
  };
  window.addEventListener('med:settingschange', activeModeListener);

  apply(getSettings().studyMode === 'learn' ? 'learn' : 'revise');
}
