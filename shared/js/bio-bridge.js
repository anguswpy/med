// "From IB / DSE Bio": what school biology already covered, what this lecture adds, and where to find it.
// Line format:  idea | what you learned at school | what is new here | note section
// The last line (? question || answer) lets the reader check and skip.
const T = {
  medu1110: {
    '00': `Levels of organization | Cell → tissue → organ → organ system | Anatomy starts at organs and asks where each one sits | 1
Left and right | Diagrams face you, so the patient’s left is on your right | The same rule holds for every slide, scan and exam figure | 1
Cutting an organ | Transverse and longitudinal sections | Three named planes: sagittal, coronal and transverse | 4
? In a heart diagram, which side of the page is the left ventricle on? || Your right. The body faces you.`,
    '01': `Breathing in | Diaphragm flattens, ribs rise, volume goes up, pressure falls, air enters | The accessory muscles, and the nerve behind the diaphragm | 7
Alveolus | One cell thick, moist, large area, many capillaries | Two cell types: one for gas exchange, one for surfactant | 5
Trachea | C-shaped cartilage keeps it open; cilia sweep mucus up | Where it divides, and why inhaled objects tend to go right | 4
Pleura | Usually skipped | Two layers, and the space between them | 6
? Why does air enter when the chest expands? || Volume rises, so pressure inside falls below the air outside.`,
    '02': `Double circulation | Right heart → lungs → left heart → body | The named vessels at each step | 1
Four valves | They stop backflow | Names, positions and the cords that hold them | 2
Thick left ventricle | It pumps to the whole body | The heart’s own supply: the coronary arteries | 2
Artery, vein, capillary | Wall thickness, valves, exchange | Three wall layers, and types of each vessel | 3
Hepatic portal vein | Gut blood visits the liver first | Other special routes, and where veins join | 5
? Which artery carries oxygen-poor blood? || The pulmonary artery. Arteries are named by direction, not oxygen.`,
    '03': `Tissue fluid | Pushed out of capillaries; most returns | The ducts that carry the rest back to the veins | 2
Lymph nodes | Filter lymph and hold lymphocytes | What enters, what leaves, and the zones inside | 4
White cells | Made in bone marrow | Primary organs train them; secondary organs use them | 3
Spleen | Often only a name | It filters blood, not lymph | 5
? Why does a blocked lymph vessel make a limb swell? || The fluid that capillaries do not take back cannot drain away.`,
    '04': `Central and peripheral | Brain and cord, then nerves | The outer part splits into somatic and autonomic | 1
Three neuron types | Sensory, relay, motor | Long tracts in the cord, and where they cross | 4
Reflex arc | Receptor → sensory → relay → motor → effector | Used at the bedside to find where a lesion is | 5
Gray and white matter | Cell bodies, and myelinated axons | Opposite arrangement in the brain and the cord | 3
Parts of the brain | Cerebrum, cerebellum, medulla | The lobes, the deep nuclei and the coverings | 7
? Do you need the brain for a knee jerk? || No. The arc runs through the spinal cord.`,
    '05': `Muscle pairs | Muscles only pull, so they work in opposing pairs | Roles such as prime mover, and named movements | 5
Tendon and ligament | Muscle to bone; bone to bone | What fails in a dislocation | 6
Synovial joint | Cartilage and fluid reduce friction | Six shapes, each with its own movements | 4
Long bone | Compact outside, spongy inside | Named parts, bone classes and growth | 1
? Which one is torn when a bone-to-bone connection fails? || A ligament.`,
    '06': `Order of the gut | Mouth → esophagus → stomach → small → large intestine | The regions of the abdomen where each part is found | 1
Villi | Large area, thin wall, capillaries and a lacteal | How the three parts of the small intestine differ | 6
Bile | Made in the liver, stored in the gallbladder, emulsifies fat | The ducts it flows through, and where stones lodge | 8
Gut movement | Peristalsis pushes food | The four layers of the wall that do it | 4
? Is bile an enzyme? || No. It breaks fat into droplets so lipase can work.`,
    '07': `Nephron | Filter, reabsorb, concentrate | Where each part lies: cortex or medulla | 2
Path of urine | Kidney → ureter → bladder → urethra | Three narrow points where stones stick | 3
Path of sperm | Testis → sperm duct → urethra | Every named step, and the glands that add fluid | 7
Uterus and ovary | Ovulation, fertilization, implantation | Parts, ligaments and the spaces around them | 8
? Does sperm pass through the ureter? || No. It joins the urethra. The ureter carries only urine.`
  },
  medf1010: {
    L1: `Polar water | Oxygen is slightly negative, so water forms hydrogen bonds | How hydrogen bonds compare with ionic and covalent bonds | 2
pH | Low pH means more H⁺ | It is a log scale: one unit is 10 times | 3
Steady blood pH | Kept near 7.4 | The bicarbonate buffer, with lungs and kidneys behind it | 4
Building big molecules | Condensation joins, hydrolysis splits | The same rule for sugars, proteins, fats and nucleic acids | 6
? pH falls from 7 to 5. How much more H⁺ is there? || 100 times more.`,
    L2: `Amino acid | Amino group, carboxyl group, H and R around one carbon | R groups sorted by charge and polarity | 2
Peptide bond | Formed by condensation | Charge changes with pH, up to the isoelectric point | 3
Four levels of structure | Sequence → helix or sheet → fold → several chains | Which bond holds each level, and what breaks a helix | 5
Denaturation | Heat or pH ruins the shape | Misfolding as a disease: sickle cell and prions | 7
? Does boiling an egg break its peptide bonds? || No. Only the weaker bonds that hold the fold.`,
    L3: `Enzymes | Lower activation energy and are not used up | They never change ΔG or the equilibrium | 1
Saturation | Rate levels off when active sites are full | Two numbers describe the curve: V_max and K_m | 4
Inhibitors | Competitive or non-competitive | Reading them from a straight-line plot | 5
Cofactors | Some enzymes need a helper | Which vitamin becomes which coenzyme | 3
? More substrate overcomes one type of inhibitor. Which? || The competitive type. They share the active site.`,
    L4: `Glucose | Alpha and beta forms | Ring closure, mirror images and epimers | 2
Disaccharides | Maltose, sucrose, lactose | Why sucrose fails the Benedict’s test | 3
Glycogen, starch, cellulose | Storage or structure | The exact links: α(1→4), α(1→6) and β(1→4) | 4
Carbohydrate digestion | Amylase, then maltase, sucrase and lactase | What goes wrong without lactase | 5
? Starch and cellulose are both glucose. Why digest only one? || Our enzymes cut alpha links, not beta links.`,
    L5: `Glycolysis | Glucose → pyruvate in the cytoplasm, net 2 ATP | NADH is counted as ATP too | 2
Krebs cycle | Releases CO₂ and loads NADH and FADH₂ | The products of one turn, step by step | 3
Electron transport | H⁺ gradient drives ATP synthase | Four complexes, and what cyanide blocks | 4
ATP per glucose | Your school figure may be about 30–32 | This lecture uses 38. Use 38 in its exam | 5
Lactate | Made without oxygen | The liver turns it back into glucose | 6
? Why make lactate at all? || It returns NAD⁺, so glycolysis can continue.`,
    L6: `Triglyceride | Glycerol + 3 fatty acids by ester bonds | How fat is built and burned, two carbons at a time | 5
Saturated or unsaturated | Straight or kinked chains | Names such as 18:1, and what packing does to melting | 1
LDL and HDL | “Bad” and “good” cholesterol | Carriers sorted by density and cargo | 3
Energy store | About twice the energy of carbohydrate | The full count: 129 ATP from palmitic acid | 7
? Why does fat need a carrier in blood? || It does not dissolve in water.`,
    L7: `Fluid mosaic model | Phospholipid bilayer with proteins | Which lipids sit on which side, and what sets fluidity | 2
Ways to cross | Diffusion, facilitated diffusion, active transport | Active transport that borrows the Na⁺ gradient | 4
Organelles | One job each | One disease each | 7
Mitochondrion | Folded inner membrane makes ATP | Four compartments with different jobs | 6
? What do facilitated diffusion and active transport share, and how do they differ? || Both use proteins. Only active transport goes against the gradient.`,
    L8: `Secretory route | Rough ER → Golgi → vesicle → outside | The signal that decides whether a protein enters the ER | 2
Lysosome | Digests with acid enzymes | The sugar tag that sends enzymes there | 3
Endocytosis | Membrane folds in around material | LDL uptake by receptor, step by step | 4
Spindle fibers | Pull chromosomes apart | They are microtubules, and cancer drugs target them | 8
? Where is a secreted protein made? || On ribosomes of the rough ER.`,
    L9: `DNA | Antiparallel strands; A–T and C–G | Which way the code is read, and the grooves proteins use | 1
Replication | Semi-conservative; helicase, polymerase, ligase | How polymerase checks its own work | 3
Mitosis | Prophase → metaphase → anaphase → telophase | The checkpoints around it, and what drives it | 4
Cell death | Rarely covered | Two kinds: tidy apoptosis and messy necrosis | 8
? When is DNA copied? || In S phase, before mitosis starts.`,
    L10: `Hormones | Carried in blood to a target with the right receptor | Signals also act nearby, or by touch | 2
Water or fat soluble | Surface receptor, or straight into the cell | Four receptor families, ranked by speed | 3
Second messenger | cAMP relays the message | The whole route from adrenaline to PKA | 5
Insulin | Lowers blood glucose | How its receptor moves glucose channels to the surface | 6
? Why can insulin not enter a cell like a steroid? || It is a water-soluble protein, so it stays outside and binds a surface receptor.`,
    L11: `Vitamin A | Lack gives night blindness | Its job in the eye, and why excess is toxic | 2
Vitamin D | Helps absorb calcium; lack gives rickets | Liver first, then kidney, makes the active form | 2
Vitamin C | Prevents scurvy | This lecture asks for its job in iron absorption | 4
Iron | Needed for hemoglobin | The route from gut to blood, and the hormone that closes it | 7
? Which vitamins can build up to toxic levels, and why? || A and D above all. They dissolve in fat and are stored.`,
    L12: `Blood parts | Plasma, red cells, white cells, platelets | The layers after spinning, with percentages | 2
Blood groups | Antigen on the cell, antibody in plasma | Rh, and testing before transfusion | 3
Clotting | Platelets and fibrin seal a wound | Three steps, then how the clot is removed | 4
Immunity | Non-specific and specific; memory cells | Who reads MHC I and MHC II | 9
? Why does a second infection feel milder? || Memory cells respond faster and stronger.`
  },
  medf1012: {
    L1: `Resting potential | Inside is about −70 mV | Why: K⁺ leaks more than Na⁺ | 3
Na⁺/K⁺ pump | 3 Na⁺ out, 2 K⁺ in | The voltage at which one ion stops moving | 4
Action potential | Na⁺ in, then K⁺ out | Channel gates, and the refractory periods they cause | 5
Myelin | Impulse jumps between nodes | How diameter and myelin change speed | 7
? A stronger stimulus: bigger spikes or more spikes? || More spikes. Each one is the same size.`,
    L2: `Negative feedback | A change triggers its own correction | Feedforward and positive feedback as well | 1
Synapse | Ca²⁺ enters, vesicles release transmitter | Some signals excite, others inhibit | 5
Reflex arc | Five parts in order | Reflexes with one synapse or many | 8
Neuron | Dendrite → cell body → axon | Where a neuron adds its inputs and decides | 4
? What makes vesicles release transmitter? || Ca²⁺ entering the axon terminal.`,
    L3: `Too hot or too cold | Sweat and dilate, or shiver and constrict | Which responses work at which temperature | 4
Hypothalamus | The control center | A set point that can move | 2
Heat loss | Evaporation, radiation, conduction, convection | When each one fails | 3
Fever | A sign of infection | The set point rises, so you feel cold | 6
? Why do you shiver at the start of a fever? || The set point is now higher, so the body acts as if it is too cold.`,
    L4: `Pressure drives flow | Blood goes from high to low pressure | One equation joins pressure, flow and resistance | 1
Narrow vessels | More resistance | Radius matters to the fourth power | 4
Arteries and veins | Elastic walls; valves | Compliance: veins as a blood store | 7
Skeletal muscle pump | Squeezes blood upward | The other forces that bring blood back | 8
? Which vessels control where blood goes? || Arterioles. Their muscle opens and closes them.`,
    L5: `Pacemaker | The SA node starts each beat | Why its voltage never rests | 5
Cardiac output | Heart rate × stroke volume | Three things that set stroke volume | 8
Lub and dub | AV valves close, then semilunar valves | Pressure and volume through the whole cycle | 7
Blood pressure | Systolic over diastolic | The reflex that corrects it within seconds | 2
? Cut every nerve to the heart. Does it stop? || No. The SA node makes its own rhythm.`,
    L6: `Osmosis | Water moves to lower water potential | Medicine counts particles: osmolarity | 4
Red cell in water | Swells and bursts | Tonicity depends on what cannot cross | 5
Tissue fluid | Fluid outside cells | Body water in compartments, with volumes | 2
Drips | Rarely covered | Predicting where each fluid goes | 6
? A cell is placed in a hypertonic solution. What happens? || Water leaves and it shrinks.`,
    L7: `ADH | More ADH, less and darker urine | The sensors that release it, and the channels it opens | 3
Ultrafiltration | Small molecules leave the blood | The same forces at every capillary | 6
Salt | Lost in urine and sweat | A hormone chain saves salt and raises pressure | 4
Edema | Swelling when plasma protein is low | Four separate causes | 7
? You drink a liter of water. What happens to ADH? || It falls, so you pass more dilute urine.`,
    L8: `pH | More H⁺, lower pH | Working it out from HCO₃⁻ and CO₂ | 2
CO₂ in blood | Makes it more acidic | Two buffers that hold it steady | 4
Breathing faster | Removes CO₂ | Lungs compensate fast, kidneys slowly | 5
Blood tests | Not covered | Naming a disturbance from three numbers | 6
? You hold your breath. Which way does blood pH go? || Down. CO₂ builds up and forms H⁺.`,
    L9: `Boyle’s law | Volume up, pressure down | Three pressures followed through one breath | 3
Breathing out | Passive at rest | The recoil that causes it, and what resists it | 7
Pleura | Slippery membranes | Its negative pressure, and why lungs collapse without it | 2
Surfactant | Lowers surface tension | Why small alveoli would empty into large ones | 6
? Which part of quiet breathing uses muscle? || Breathing in.`,
    L10: `Gas exchange | Diffusion down a gradient | Gradients given as partial pressures | 5
Lung volumes | Tidal volume and vital capacity | Two test numbers that separate types of lung disease | 3
Breathing rate | Rises with CO₂ | Two sets of sensors, and when oxygen matters | 6
? What normally makes you breathe more: high CO₂ or low O₂? || High CO₂.`,
    L11: `Digestive enzymes | Amylase, protease, lipase | Where each acts, and how the gut is protected | 3
Absorption | Sugars and amino acids to blood; fats to lymph | The carriers that move them across | 4
Peristalsis | Pushes food along | Other patterns that mix or hold it | 5
Gut hormones | Rarely covered | Five to know, and what each one does | 7
? Which products of digestion enter lymph first? || Fats, packed as chylomicrons.`,
    L12: `Insulin and glucagon | Lower and raise blood glucose | What triggers each, and how tissues respond | 6
Pituitary gland | The “master gland” | The hypothalamus controls it in two ways | 4
Menstrual cycle | FSH, estrogen, LH, progesterone | How estrogen switches from braking to driving LH | 9
Meiosis | Makes haploid gametes | The timing in testis and ovary | 8
? Which hormone peaks just before ovulation? || LH.`
  },
  medu1131: {
    '01': `Magnification | Image size ÷ actual size | You judge size against a red cell instead | 1
Staining | Makes clear cells visible | What blue and pink each tell you | 4
Organelles | Seen in electron microscope pictures | How they tint a cell under a light microscope | 2
Sections | Thin slices of tissue | A tube can look like a circle, an oval or two lines | 6
? Why can you not see ribosomes with a light microscope? || They are smaller than its resolution.`,
    '02': `Lining cells | Thin for exchange, layered for protection | A naming rule: layers, then shape | 2
Microvilli | Increase surface area | How to tell them from cilia and stereocilia | 7
Glands | Ducts, or straight into blood | How each releases its product | 8
Neighboring cells | Held together | Five junctions with different jobs | 6
? Alveolus lining: one layer or many? || One flat layer, so gas crosses quickly.`,
    '03': `Collagen | Strong fiber in tendon and skin | Three fiber types you can tell apart on a slide | 5
Fat cells | Store energy and insulate | Why they look empty | 4
White cells | Fight infection | Those that live in tissue, and those that visit | 7
Skin healing | A scab, then new skin | The cells and matrix that rebuild it | 8
? What mostly fills the space in connective tissue? || Matrix: fibers and ground substance, not cells.`,
    '04': `Three muscle types | Skeletal, cardiac, smooth | Telling them apart by stripes, nuclei and branches | 1
Sliding filaments | Actin slides past myosin | Which bands shrink and which stays | 3
Ca²⁺ | Starts contraction | Where it is stored and how the signal reaches it | 4
Heart muscle | Beats by itself | The joints between its cells | 6
? During contraction, does myosin get shorter? || No. The filaments slide; neither shortens.`,
    '05': `Neuron | Dendrites, cell body, axon | How to recognize the cell body on a slide | 2
Myelin | Speeds the impulse | Who makes it, in nerves and in the brain | 4
Nerve | A bundle of axons | Three wrappings, and how it heals | 5
Supporting cells | Mentioned briefly | Each type and its job | 7
? Is a nerve one cell? || No. It is a cable of many axons.`,
    '06': `Skin as a barrier | Dead outer cells keep germs out and water in | The layers a cell climbs through | 2
Skin and heat | Sweat and blood flow | Two kinds of sweat gland | 7
Touch and pain | Receptors in skin | Named receptors and their depth | 4
Skin color | Melanin | The cell that makes it, and others living there | 3
? Which layer of skin makes new cells? || The deepest layer of the epidermis.`,
    '07': `Tendon | Muscle to bone | Its wrappings, from fiber to whole tendon | 2
Ligament | Bone to bone | Small differences you can see on a slide | 3
Attachment | “It joins the bone” | Four zones from soft to hard | 6
Slow healing | Little blood supply | What the few cells between the fibers look like | 1
? Why is a tendon white and a muscle red? || Tendon is mostly collagen with few blood vessels.`,
    '08': `Cartilage | Smooth and flexible, no blood vessels | Three types, and how each grows | 2
Bone | Calcium salts and collagen | The unit it is built from | 6
Bone cells | Build and remove bone | Four cells, and how to spot them | 5
Growth plate | Where long bones lengthen | Zones in order | 8
? Is bone dead? || No. It is rebuilt all the time by living cells.`
  }
};

export const BIO = Object.fromEntries(Object.entries(T).map(([c, topics]) => [c, Object.fromEntries(Object.entries(topics).map(([id, text]) => {
  const lines = text.split('\n'), [q, a] = lines.pop().replace(/^\? /, '').split(' || ');
  return [id, { q, a, rows: lines.map(l => l.split(' | ')).map(([term, school, now, sec]) => ({ term, school, now, sec: +sec })) }];
}))]));
