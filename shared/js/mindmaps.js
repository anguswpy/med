// One mind map per lecture, written from the lecture notes.
// First line: the centre. "# " starts a branch. Every other line is: section number | term | detail
export const MINDMAPS = {
  medu1110: {
    '00': `Describing the body
# Start position
1 | Anatomical position | upright, palms forward, feet together
1 | All terms are relative | uterus: behind bladder, in front of rectum
# Direction words
1 | Superior / inferior | toward head / toward feet
1 | Anterior / posterior | front (ventral) / back (dorsal)
1 | Medial / lateral | nearer to / farther from the midline
1 | Proximal / distal | nearer to / farther from the trunk
# Easy to mix up
2 | Median vs. medial | exactly in the middle vs. nearer it
2 | Superficial vs. deep | judged from the surface
2 | Ipsi- vs. contralateral | same side vs. opposite sides
# Prefixes
3 | Epi- / hypo- | over / under
3 | Intra- / extra- | inside / outside
3 | Retro- | behind, e.g. retroperitoneal kidneys
3 | Supra- / infra- | above / below
# Planes of the body
4 | Sagittal | left and right parts
4 | Coronal | front and back parts
4 | Transverse | upper and lower parts
# Cutting one organ
5 | Transverse section | at right angles to its long axis
5 | Longitudinal section | parallel to its long axis`,
    '01': `Respiratory system
# Upper airway
1 | Mucosa | cilia sweep mucus made by goblet cells
2 | Conchae | swirl the air to warm and wet it
2 | Four sinuses | frontal, ethmoidal, sphenoidal, maxillary
3 | Pharynx | naso- (air), oro- and laryngo- (air + food)
3 | Larynx | C4–C6; arytenoids open and close the cords
# Lower airway
4 | Trachea | C-shaped cartilage; splits at the carina
4 | Right main bronchus | shorter, wider, more vertical
4 | Bronchioles | no cartilage; spasm in asthma
# Gas exchange
5 | Alveoli | simple squamous wall, lined by surfactant
5 | Pulmonary vessels | artery brings low-O₂ blood, veins take O₂ away
5 | Bronchial vessels | feed the lung tissue itself
# Lungs and pleura
4 | Right lung | 3 lobes, 2 fissures
4 | Left lung | 2 lobes, cardiac notch, lingula
6 | Pleural cavity | fluid between visceral and parietal layers
6 | Costodiaphragmatic recess | lowest point; fluid collects here
# Breathing muscles
7 | Quiet in | diaphragm + external intercostals
7 | Quiet out | passive elastic recoil
7 | Forced in | scalenes + sternocleidomastoid
7 | Forced out | internal intercostals + abdominals
# Chest X-ray
8 | Reading order | trachea, carina, bronchi, lungs, fissure
8 | Zones | upper, mid, lower; not the same as lobes`,
    '02': `Heart and circulation
# The circuit
1 | Pulmonary loop | right ventricle → lungs → left atrium
1 | Systemic loop | left ventricle → body → right atrium
1 | Dual circulation | two passes through the heart per circuit
# Inside the heart
2 | AV valves | tricuspid right, mitral left; S1 when they shut
2 | Semilunar valves | aortic, pulmonary; S2 when they shut
2 | Chordae + papillary muscles | stop the cusps turning inside out
2 | Left ventricle | thicker wall for high pressure
# Heart’s own supply
2 | Coronary arteries | from the ascending aorta
2 | Coronary sinus | returns cardiac veins to the right atrium
2 | Atherosclerosis | plaque → ischemia → infarction
# Vessels
3 | Arteries | pressure reservoirs
3 | Capillaries | one cell thick, for exchange
3 | Veins | blood reservoirs with valves in the limbs
3 | Vein pumps | nearby artery pulse + muscle squeeze
# Main veins
4 | Above the diaphragm | drains to the SVC
4 | Below the diaphragm | drains to the IVC
4 | Gut and spleen | drain to the hepatic portal vein
# Special routes
5 | Portal system | gut capillaries → liver sinusoids → IVC
5 | Circle of Willis | collateral route at the brain base
5 | End arteries | no backup, so blockage kills tissue
5 | Dural sinuses | brain → internal jugular vein`,
    '03': `Lymphatic system
# Three jobs
1 | Return fluid | leaked fluid and proteins → blood
1 | Defend | nodes filter pathogens
1 | Absorb fat | lacteals in the villi carry chyle
# How lymph flows
2 | Route | capillary → vessel → node → trunk → duct → vein
2 | What moves it | muscle, artery pulse, many valves
2 | Thoracic duct | drains about 3/4 of the body, to the left
2 | Right lymphatic duct | right upper quarter only
# Primary organs
3 | Red bone marrow | B cells mature
3 | Thymus | T cells mature; turns to fat after puberty
# Lymph node
4 | Flow | many afferents → sinuses → 1–2 efferents
4 | Outer cortex | B-cell follicles, germinal centers
4 | Paracortex | T cells
4 | Immune chain | macrophage → helper T → B → plasma cell
# Spleen
5 | White pulp | lymphocytes guard the blood
5 | Red pulp | recycles old red cells, stores blood
# Tonsils and nodules
6 | Tonsil ring | pharyngeal, tubal, palatine, lingual
6 | Crypts | trap bacteria to alert lymphocytes
6 | Peyer’s patches | nodules in the ileum`,
    '04': `Nervous system
# Cells
2 | Neuron | dendrites → soma → axon → synapse
2 | Myelin | oligodendrocytes in CNS, Schwann cells in PNS
2 | Astrocytes | support and blood–brain barrier
2 | Microglia | immune cells of the CNS
# Cord and nerves
3 | Dorsal horn | sensory in
3 | Ventral horn | motor out
3 | Lateral horn | autonomic preganglionic neurons
3 | Nerve pairs | 12 cranial, 31 spinal
# Pathways
4 | DC-ML | fine touch, position; crosses in brainstem
4 | Spinothalamic | pain, temperature; crosses in the cord
4 | Corticospinal | movement; 80% cross in brainstem
5 | LMN lesion | flaccid, weak reflexes, wasting
5 | UMN lesion | spastic, brisk reflexes, Babinski sign
# Autonomic
6 | Sympathetic | T1–L2/3; short pre, long post (NE)
6 | Parasympathetic | brainstem + S2–S4; long pre, short post
# Brain regions
7 | Thalamus | sensory relay
7 | Hypothalamus | homeostasis, pituitary, ANS
7 | Brainstem | breathing, heart control, arousal
7 | Cerebellum | coordination and balance
8 | Limbic system | hippocampus: memory; amygdala: fear
8 | Basal ganglia | direct helps, indirect holds back movement
# Coverings and fluid
9 | Meninges | dura → arachnoid → pia
9 | CSF | choroid plexus → ventricles → subarachnoid
9 | Veins | dural sinuses → internal jugular`,
    '05': `Musculoskeletal system
# Bones
1 | Skeleton | axial = core; appendicular = girdles + limbs
1 | Bone types | long, flat, short, irregular, sesamoid
1 | Long bone parts | epiphysis, diaphysis, periosteum
1 | Growth | endochondral lengthens; membranous = flat skull
# Cartilage
3 | Hyaline | joint surfaces, ribs, most airway
3 | Elastic | epiglottis, external ear
3 | Fibrocartilage | discs, menisci, pubic symphysis
3 | Heals slowly | little or no blood supply
# Joints
4 | Fibrous | sutures, syndesmoses, tooth sockets
4 | Fibrocartilaginous | slight movement: discs
4 | Synovial | free movement: shoulder, hip, knee
3 | Synovial membrane | makes fluid; does not cover cartilage
# Joint problems
6 | Osteoarthritis | worn cartilage, bone spurs
6 | Rheumatoid | autoimmune, overgrown synovium
6 | Gout | urate crystals in the joint
# Muscle and fascia
7 | Wrapping | endo-, peri-, epimysium
7 | Tendon / ligament | muscle to bone / bone to bone
7 | Nerve = action | femoral: knee extension; obturator: hip adduction
7 | Deep fascia | makes septa and retinacula
# Force and pressure
8 | Class 3 lever | effort in the middle: biceps at the elbow
8 | Compartment swelling | blocks blood flow → tissue death
8 | Carpal tunnel | median nerve squeezed`,
    '06': `Digestive system
# Layout
1 | Abdomen map | 4 quadrants or 9 regions
2 | Mesentery | carries SMA vessels to jejunum and ileum
2 | Greater omentum | walls off infection
4 | Wall layers | mucosa, submucosa, muscularis, serosa
# Mouth to stomach
3 | Salivary glands | parotid serous, submandibular mixed
3 | Tongue papillae | only filiform has no taste buds
4 | Esophagus | 3 narrow points where fishbones lodge
5 | Stomach cells | parietal: HCl; chief: pepsinogen
# Small intestine
6 | Duodenum | receives bile and pancreatic juice
6 | Jejunum | tall, close circular folds
6 | Ileum | Peyer’s patches
6 | Surface area | folds, villi, microvilli
# Liver
7 | Blood in | portal vein 3/4, hepatic artery 1/4
7 | Lobule | blood to central vein; bile the other way
7 | Portal hypertension | varices, caput medusae, large spleen
# Bile and pancreas
8 | Between meals | Oddi closed, gallbladder stores bile
8 | After a meal | gallbladder squeezes, Oddi opens
8 | Pancreas | acini: enzymes; islets: hormones
# Large intestine
9 | Hallmarks | teniae coli, haustra, fat tags
9 | Blood supply | SMA to 2/3 of transverse colon, then IMA
9 | Anal sphincters | internal involuntary, external voluntary
10 | Aorta branches | celiac, SMA, IMA feed the gut`,
    '07': `Urogenital system
# Kidney
1 | Position | retroperitoneal, T12–L3, right is lower
1 | Hilum | front to back: vein, artery, ureter
1 | Segmental arteries | no backup between them
2 | Nephron | corpuscle filters, tubule adjusts
2 | JG apparatus | low pressure → renin → pressure rises
# Urine out
3 | Ureter | 3 narrow points where stones stick
3 | Bladder | detrusor muscle; smooth trigone
3 | Sphincters | internal involuntary, external voluntary
3 | Female urethra | about 4 cm → more UTIs
# Testis and cord
5 | Cool testis | sperm need 34–35 °C
5 | Spermatic cord | ductus deferens, artery, plexus, nerves
6 | Inguinal canal | the testis’s path through the wall
6 | Indirect hernia | bowel enters the deep ring
# Sperm to semen
7 | Path | tubules → epididymis → ductus → urethra
7 | Seminal vesicles | 60–70% of semen, fructose
7 | Prostate | about 30%; enlarges around the urethra
7 | Erectile tissue | 2 cavernosa + 1 spongiosum
# Female organs
8 | Ovary supports | suspensory ligament carries the vessels
8 | Uterine tube | fertilization in the ampulla
8 | Uterus | endometrium, myometrium, perimetrium
# Pelvic floor
4 | Rectouterine pouch | lowest point; fluid collects
9 | Perineum | front: urogenital; back: anal triangle
9 | Perineal body | anchors the pelvic floor`
  },
  medf1010: {
    L1: `Ingredients of life
# Bonds
1 | Covalent | atoms share electrons
1 | Ionic | opposite charges attract
1 | Hydrogen | links water, proteins, DNA strands
2 | Hydrophobic effect | builds micelles and bilayers
# Water and pH
2 | Polar water | up to 4 H-bonds; absorbs heat well
3 | pH = −log[H⁺] | 1 unit = 10 times the acid
# Buffers
4 | Henderson–Hasselbalch | best when pH ≈ pKₐ
4 | Bicarbonate | blood; open to lungs and kidneys
4 | Phosphate | inside cells and urine
# pH problems
5 | DKA | uses up HCO₃⁻ → deep, fast breathing
5 | Retained CO₂ | acidosis, e.g. severe asthma
5 | Vomiting | loses H⁺ and Cl⁻ → alkalosis
# Big molecules
6 | Carbohydrates | sugars; glycogen stores, cellulose builds
7 | Proteins | amino acids; misfolding → Alzheimer’s
8 | Lipids | energy and membranes; C16 gives 129 ATP
9 | Nucleic acids | sugar + base + phosphate
# DNA and RNA
9 | Base pairs | A–T has 2 bonds, G–C has 3
9 | RNA | mRNA message, tRNA carrier, rRNA ribosome`,
    L2: `Amino acids and proteins
# Amino acids
2 | Shape | NH₃⁺, COO⁻, H and R around one carbon
2 | L-form | used by the body; glycine has no mirror form
2 | Acidic | Asp, Glu
2 | Basic | Lys, Arg, His
# Charge
3 | Zwitterion | net charge 0 at the pI
3 | Below the pI | positive
3 | Above the pI | negative
4 | UV 280 nm | Tyr and Trp absorb; measures protein
# Four levels
5 | Primary | sequence joined by peptide bonds
5 | Secondary | α-helix, β-sheet; backbone H-bonds
5 | Tertiary | 3D fold; hydrophobic core, S–S bonds
5 | Quaternary | several chains, e.g. hemoglobin α₂β₂
# Shape gives function
1 | Roles | enzymes, transporters, motors, hormones
6 | Collagen | Gly–X–Y; needs vitamin C, or scurvy
6 | Denaturation | unfolds; the sequence stays
# Folding gone wrong
7 | Sickle cell | β Glu6 → Val → sticky HbS fibers
7 | Prion disease | PrPᶜ (α) → PrPˢᶜ (β) → brain holes`,
    L3: `Enzymes
# How they work
1 | Lower activation energy | ΔG and K_eq stay the same
1 | Active site | lock and key, or induced fit
2 | Seven classes | oxidoreductase … translocase
# Helpers
3 | Holoenzyme | apoenzyme + cofactor
3 | B vitamins | B1 TPP, B3 NAD⁺, B5 CoA, B6 PLP
# Kinetics
4 | V_max | all active sites full
4 | K_m | [S] at half V_max; low = binds tightly
4 | k_cat / K_m | catalytic efficiency
# Inhibition
5 | Competitive | K_m up, V_max same
5 | Non-competitive | K_m same, V_max down
5 | Uncompetitive | both down
6 | Irreversible | aspirin, penicillin, organophosphates
# Body control
7 | Allosteric | S-shaped curve; CTP blocks ATCase
7 | Phosphorylation | fast on/off switch
7 | Zymogens | inactive until needed: trypsinogen
# In the clinic
6 | Ethanol | blocks methanol from becoming poison
6 | Statins | block HMG-CoA reductase
8 | Leaked enzymes | ALT liver, AST heart, lipase pancreas
8 | Alteplase | dissolves clots`,
    L4: `Carbohydrates
# Single sugars
2 | Aldose / ketose | glucose / fructose
2 | Epimers | galactose C4, mannose C2
2 | Anomers | α down, β up; they interconvert
# Double sugars
3 | Maltose | Glc + Glc, α(1→4)
3 | Lactose | Gal + Glc, β(1→4)
3 | Sucrose | Glc + Fru; not a reducing sugar
# Long chains
4 | Glycogen | animal store, branches most often
4 | Starch | plant store: amylose + amylopectin
4 | Cellulose | β(1→4); humans cannot digest it
4 | Muscle glycogen | no glucose-6-phosphatase, so stays local
# Digestion
5 | α-Amylase | cuts α(1→4) only
5 | Brush border | maltase, sucrase, lactase
5 | Lactose intolerance | bacteria ferment it → gas
5 | Acarbose | slows glucose absorption
# Sugar on proteins and fats
6 | GAGs | negative, hold water: cartilage gel
7 | ABO groups | A adds GalNAc, B adds Gal
7 | Influenza | HA enters, NA releases
# Clinical chemistry
8 | HbA1c | 2–3 month average; diabetes at 6.5%
8 | Glucuronidation | makes waste water-soluble
8 | Newborn jaundice | immature UGT`,
    L5: `Bioenergetics
# Energy rules
1 | ΔG below 0 | runs by itself
1 | ΔG above 0 | needs ATP
1 | Catabolism / anabolism | makes ATP / uses ATP
# Glucose to ATP
2 | Glycolysis | cytosol; net 2 ATP + 2 NADH
2 | PDH | pyruvate → acetyl-CoA
3 | Krebs, per turn | 3 NADH, 1 FADH₂, 1 GTP, 2 CO₂
5 | Total | 38 ATP in this course
# Electron transport
4 | Path | I or II → CoQ → III → cyt c → IV → O₂
4 | H⁺ gradient | spins ATP synthase
4 | Cyanide, CO | stop complex IV
4 | DNP | leaks H⁺; energy lost as heat
# No oxygen
2 | Lactate | regenerates NAD⁺ for glycolysis
6 | Cori cycle | liver turns lactate to glucose; costs 4 ATP
9 | Lactic acidosis | K⁺ leaves cells → heart risk
# Hormones
7 | Insulin | β-cell; fed: build glycogen and fat
7 | Glucagon | α-cell; low glucose: break and make
# Other fuels
8 | Fat | β-oxidation; palmitate gives 129 ATP
8 | Amino acids | remove the amino group first
8 | Urea cycle | liver turns NH₄⁺ into urea`,
    L6: `Lipids
# Types
1 | Saturated | straight, packs tightly, solid
1 | cis-Unsaturated | kinked, more fluid
1 | Triglyceride | glycerol + 3 fatty acids: the store
1 | Cholesterol | → bile acids, steroids, vitamin D
# Cholesterol made
2 | Pathway | acetyl-CoA → C6 → C15 → C30 → C27
2 | Liver | about 70% of the total
# Lipoproteins
3 | Chylomicron | diet fat; travels by lymph first
3 | VLDL | liver fat to tissues
3 | LDL | cholesterol to tissues
3 | HDL | cholesterol back to the liver
# High LDL
4 | FH | faulty LDL receptor → xanthomas
4 | Statins | less made → more LDL receptors
# Fed: make fat
5 | Where | cytosol, uses NADPH
5 | ACC | rate-limiting; insulin and citrate turn it on
5 | Loop | condense, reduce, dehydrate, reduce → C16
# Fasting: burn fat
6 | Carnitine shuttle | the way in; malonyl-CoA blocks it
6 | β-Oxidation | each cycle: FADH₂, NADH, acetyl-CoA
7 | Palmitate | 7 cycles → 129 ATP
8 | Ketone bodies | fuel brain and heart; excess → DKA`,
    L7: `Membrane and organelles
# Membrane
1 | Lipids | glycerophospholipid, sphingolipid, cholesterol
2 | Two different sides | sugars outside, PS inside
2 | Fluidity | short or cis chains and heat raise it
2 | Cholesterol | steadies fluidity both ways
3 | Proteins | integral span it; peripheral sit on it
# Crossing it
3 | Passes freely | O₂, CO₂, water, urea
4 | Facilitated | down gradient by channel or GLUT
4 | Primary active | Na⁺/K⁺ pump: 3 out, 2 in
4 | Secondary active | SGLT1 rides the Na⁺ gradient
# Protein route
5 | Nucleus | mRNA; nucleolus makes rRNA
5 | Rough ER | makes and folds
5 | Golgi | sorts and tags, cis → trans
# Other organelles
5 | Smooth ER | lipids, detox, Ca²⁺ store
5 | Lysosome | acid digestion, pH about 5
5 | Peroxisome | very long fatty acids, H₂O₂
# Mitochondrion
6 | Inner membrane | cristae: ETC and ATP
6 | Matrix | Krebs cycle, mtDNA from mother
6 | Cytochrome c | if released, apoptosis
# Diseases
7 | von Gierke | smooth ER: no G6Pase → big liver
7 | Tay–Sachs | lysosome: GM2 in neurons
7 | Zellweger | peroxisomes missing`,
    L8: `Transport and cytoskeleton
# Cell junctions
1 | Tight | seal the gap, keep two sides apart
1 | Adherens | cadherin + actin
1 | Desmosome | cadherin + intermediate filaments
1 | Gap | pass ions between cells
# Protein out
2 | ER signal | yes: ER → Golgi; no: free ribosome
2 | Constitutive | released all the time
2 | Regulated | waits for a signal: insulin
3 | M6P tag | sends enzymes to lysosomes
3 | I-cell disease | no tag → enzymes leak out
# Taking in
3 | Phagocytosis | large particles
3 | Pinocytosis | fluid
4 | LDL uptake | receptor → clathrin pit → lysosome
# Actin
5 | Microfilament | about 7 nm, uses ATP
6 | Jobs | shape, crawling, contraction
7 | Bundles | fimbrin tight, α-actinin loose
# Intermediate
5 | Filament | about 10 nm, no nucleotide, no motor
6 | Job | strength, not movement
7 | Types | keratin, vimentin, neurofilament, lamin
# Microtubule
5 | Tubulin | about 25 nm, uses GTP
8 | Kinesin | toward +, the cell edge
8 | Dynein | toward −, the nucleus
8 | Taxol / vincristine | freezes it / stops assembly`,
    L9: `DNA, cell cycle, cell death
# DNA code
1 | Flow | DNA → mRNA → protein
1 | Codons | 61 code; AUG starts; 3 stop
1 | Major groove | where proteins read the bases
# Copying
2 | Direction | built 5′ → 3′ only
2 | Leading strand | continuous
2 | Lagging strand | Okazaki pieces, joined by ligase
2 | Helpers | helicase, topoisomerase, primase
3 | Proofreading | 3′ → 5′ exonuclease cuts mistakes
# Cell cycle
4 | Phases | G₁ grow, S copy, G₂ check, M divide
4 | G₀ | resting: nerve and heart cells
4 | Checkpoints | G₁/S, G₂/M, spindle
5 | Mitosis | PPMAT, then cytokinesis
6 | FACS | G₁ = 1× DNA, G₂/M = 2×
# Control
7 | CDK | steady level; works only with cyclin
7 | Cyclin | rises and falls
7 | Rb | holds E2F until phosphorylated
7 | p53 | DNA damage → p21 stops, or cell dies
# Cell death
8 | Apoptosis | shrinks, clean, no inflammation
8 | Necrosis | swells, bursts, inflammation
8 | Intrinsic | cytochrome c → caspase-9 → 3
8 | Extrinsic | Fas ligand → caspase-8 → 3`,
    L10: `Cell signaling
# Message
1 | Three steps | reception → transduction → response
2 | Agonist / antagonist | turns on / blocks
# Distance
2 | Autocrine | the same cell
2 | Juxtacrine | touching cells
2 | Paracrine | nearby; synaptic is a special form
2 | Endocrine | through blood: insulin
# Ion channel
3 | Speed | milliseconds
4 | Nicotinic ACh | Na⁺ enters → depolarization
# GPCR
3 | Speed | seconds; 7 helices + G protein
5 | Gs | cAMP up → PKA
5 | Gi | cAMP down
5 | Gq | IP₃ → Ca²⁺; DAG → PKC
# Tyrosine kinase
3 | Speed | minutes; pairs up and phosphorylates
6 | PI3K → Akt | GLUT4 moves, glucose enters
6 | Ras → ERK | growth and gene expression
# Nuclear receptor
3 | Speed | hours; changes transcription
7 | Ligands | steroid, thyroid, vitamin D
# Loud, then off
8 | Amplification | each step switches on many more
9 | Gα GTPase | turns itself off
9 | PDE | breaks down cAMP
9 | β-Arrestin | stops the receptor responding`,
    L11: `Vitamins and minerals
# Two groups
1 | Fat-soluble | A, D, E, K: stored, can be toxic
1 | Water-soluble | B, C: lost in urine, need often
# Fat-soluble
2 | A | rhodopsin; lack → night blindness
2 | D | raises Ca²⁺; lack → rickets, osteomalacia
3 | E | protects membrane fats
3 | K | factors II, VII, IX, X; warfarin blocks it
# Making vitamin D
2 | Skin | UVB makes D₃
2 | Liver | adds 25-OH: the lab form
2 | Kidney | adds 1α-OH: active calcitriol
# Water-soluble
4 | C | collagen; lack → scurvy
4 | B1 | pyruvate dehydrogenase; lack → beriberi
4 | B6 | moves amino groups
6 | B9 folate | DNA; lack → neural tube defects
5 | B12 | needs intrinsic factor, absorbed in ileum
# Anemia
6 | Small cells | iron, B6, C: hemoglobin problem
6 | Large cells | B9, B12: DNA problem
# Iron
7 | In | Fe²⁺ by DMT1 in the duodenum
7 | Out to blood | ferroportin → transferrin
7 | Hepcidin | blocks ferroportin
8 | Overload | liver, heart, endocrine deposits`,
    L12: `Blood and immunity
# Blood
2 | Plasma 55% | albumin, globulins, fibrinogen
2 | Red cells 45% | 120 days; EPO from the kidney
2 | Buffy coat | white cells and platelets
# Transfusion
3 | Group O red cells | no A or B antigen: universal donor
3 | AB | no anti-A or anti-B: receives all ABO
3 | Anti-D | only after exposure
# Stop a bleed
4 | 1. Spasm | vessel narrows
4 | 2. Platelet plug | vWF sticks, ADP and TXA₂ recruit
4 | 3. Coagulation | factor X → thrombin → fibrin
5 | Clean up | tPA → plasmin dissolves fibrin
# Clotting problems
6 | Too much: DVT | stasis, vessel damage, sticky blood
6 | Too little: vWD | platelets stick poorly
# Innate immunity
8 | Barriers | skin, mucus, acid, enzymes
8 | Cells | neutrophils, macrophages, NK cells
7 | Style | fast, general, no memory
# Adaptive immunity
9 | B cells | plasma cells → antibodies
9 | CD4 helper | sees MHC II, coordinates
9 | CD8 killer | sees MHC I, kills
9 | IgG | most common; crosses the placenta
10 | Allergy | IgE → mast cells; asthma`
  }
};
