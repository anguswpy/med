// Units 5–8, written from the 2025–26 slides. Format: shared/js/lesson-format.js
export default String.raw`
@05
hook A nerve in your arm is cut and the surgeon sews it. What happens next? | Nothing, neurons cannot divide | The fiber slowly regrows | A new neuron replaces it | 1 | The neuron cannot divide, but its fiber can regrow along a path made by Schwann cells. | 5
bridge Nerves end in the skin, where most feeling begins. Next, take the skin apart layer by layer.

## Two systems, two cell families [S05 p.2–3, 31]
> The nervous system has talkers and helpers. You have far more helpers.
- **Central (CNS)**: brain and spinal cord. **Peripheral (PNS)**: {{nerves}} leaving them (S05 p.2)
- **Neuron**: carries the signal. It **cannot divide** (S05 p.3, 19)
- **Neuroglia**: supporting cells, much smaller, about **10 for every neuron**. They {{can divide}} (S05 p.31)
? Most tumors that start in the adult brain come from glia, not neurons. Why does that make sense? || Glia **can divide**. Mature neurons cannot.

## The neuron [S05 p.4–8]
> One cell body, many inputs, one output.
~fig tb_neuron.webp | Parts of a neuron | OpenStax, CC BY 4.0 | https://commons.wikimedia.org/wiki/File:1206_The_Neuron.jpg
- **Cell body**: large round nucleus with a clear {{nucleolus}} (S05 p.5)
- **Nissl bodies**: clumps of **rough ER**. They make protein for the whole cell (S05 p.5)
- **Neurofibrils**: the skeleton, and the rails for transport (S05 p.6)
- **Dendrites**: receive, and there can be many. **Axon**: sends, and there is only {{one}} (S05 p.7)
### Three shapes
% Shape tells you the job (S05 p.8, 21–22)
| | Multipolar | Bipolar | Pseudounipolar
| Processes | Many dendrites, one axon | One of each | One that splits in two
| Where | Motor neurons, interneurons | Retina, smell, hearing | **Sensory** neurons
~model find_neuron
? Nissl bodies are blue with H&E. Which organelle explains that? || **Rough ER**, with its ribosomes.

## Signals in brief [S05 p.9–14]
> The physiology course covers this fully. Here you need only the outline.
- **Inside the cell** the signal is electrical: Na⁺ and K⁺ cross the membrane, one patch after another (S05 p.12–14)
- **Between cells** it is chemical: the synaptic knob releases {{neurotransmitter}} across the cleft (S05 p.9)
- **Excitatory** synapses depolarize, **inhibitory** ones hyperpolarize. The neuron adds up hundreds (S05 p.10–11)
- **Local anesthetics** block {{Na⁺ channels}}, so no impulse starts (S05 p.13)
? Why does a dentist’s injection stop pain without harming the nerve? || It blocks **Na⁺ channels** for a while, so pain signals cannot start.

## Myelin: insulation with gaps [S05 p.15–17, 32]
> A bare fiber is slow. Wrapping it in fat and leaving small gaps makes the signal jump.
- **Myelin** = many layers of cell membrane, mostly {{lipid}} (S05 p.15)
- **Who makes it**: {{Schwann cells}} in the PNS, **oligodendrocytes** in the CNS (S05 p.15, 32)
- **Node of Ranvier**: the gap between two wraps. Ions cross only here, so the impulse **leaps** (S05 p.16)
~model myelin
- **Unmyelinated** fibers still sit inside Schwann cells, but without the wrap (S05 p.17)
- **Multiple sclerosis**: myelin is lost in the CNS (S05 p.32)
? Myelin is lost but the axon is intact. What happens to the signal? || It **slows or fails**, because ions leak along the bare fiber and the signal no longer leaps.

## A nerve, and how it heals [S05 p.18–20]
> A nerve is packed like a muscle: same three wrappings, different ending.
~fig tb_nerve.webp | Wrappings of a nerve | OpenStax, CC BY 3.0 | https://commons.wikimedia.org/wiki/File:1319_Nerve_StructureN.jpg
- **Endoneurium** = one fiber. **Perineurium** = one {{bundle}}. **Epineurium** = the whole nerve (S05 p.18)
### After a cut
- **1.** The part cut off from the cell body **degenerates** (S05 p.19)
- **2.** {{Macrophages}} clear the debris, about 2 weeks (S05 p.19)
- **3.** Schwann cells multiply and line up as a **cord**, about 3 weeks (S05 p.20)
- **4.** Sprouts from the stump follow the cord to the muscle, over months (S05 p.20)
- If they never arrive, the muscle {{shrinks}} (atrophy) (S05 p.20)
~model find_nerve
? Which cell makes the guiding path for a regrowing axon? || The **Schwann cell**.

## Ganglia: cell bodies outside the CNS [S05 p.23–30]
> A ganglion is a cluster of neuron cell bodies. The main question is whether it has synapses.
~fig tb_drg.webp | Dorsal root ganglion | OpenStax, CC BY 4.0 | https://commons.wikimedia.org/wiki/File:1318b_Dorsal_Root_Ganglion.jpg
% Sensory or autonomic? (S05 p.24–30)
| | Sensory (dorsal root) | Sympathetic | Parasympathetic
| Synapse inside? | **No** | Yes | Yes
| Cell bodies | In **groups** | Scattered | Only a few
| Satellite cells | Full ring | Fewer, gaps | –
| Fibers | Parallel bundles | All directions | –
| Where | Dorsal root | Near the CNS | In or near the organ
- **Satellite cells** feed and insulate the cell body (S05 p.26)
- **Parasympathetic** cells sit {{between the two smooth muscle layers}} of the gut (S05 p.30)
~model find_ganglion
? You see large cells in neat groups with fiber bundles between them, each ringed by small nuclei. Name it. || A **sensory (dorsal root) ganglion**.

## Glia of the brain and cord [S05 p.31–37]
> Four helpers, each with a clear job.
~fig tb_glia.webp | Glia around a neuron | OpenStax, CC BY 3.0 | https://commons.wikimedia.org/wiki/File:416_Nervous_Tissue-new.jpg
- **Oligodendrocyte**: makes CNS {{myelin}} (S05 p.32)
- **Astrocyte**: star-shaped. Feeds neurons, mops up transmitter, forms scars (S05 p.33)
- **Microglia**: the brain’s {{macrophages}}, from bone marrow (S05 p.35)
- **Ependymal cell**: lines the ventricles and makes or moves {{CSF}} (S05 p.36)
### Blood–brain barrier
- **Tight junctions** between capillary cells block many substances. **Astrocytes** control them (S05 p.34)
- It protects the brain, but also keeps out many drugs, such as chemotherapy (S05 p.34)
- Memory aid: **OAME** = **O**ligo wraps, **A**stro feeds, **M**icro eats, **E**pendymal lines
? A brain infection calls for a cell that eats germs. Which glia? || **Microglia**.

map
Nervous tissue
# Neuron
2 | Cell body | nucleolus, Nissl
2 | Dendrites / axon | many / one
2 | Pseudounipolar | sensory
# Signal
3 | Electrical, then chemical | Na⁺, K⁺, transmitter
3 | Anesthetic | blocks Na⁺
# Myelin
4 | Schwann | PNS
4 | Oligodendrocyte | CNS
4 | Node | signal leaps
# Nerve
5 | Endo, peri, epi | fiber, bundle, nerve
5 | Regrowth | Schwann cord
# Ganglia
6 | Sensory | no synapse, groups
6 | Autonomic | synapse, scattered
# CNS glia
7 | Astrocyte | feeds, barrier
7 | Microglia | eats
7 | Ependymal | CSF

@06
hook Two people have very different skin colors. What differs most? | The number of pigment cells | How much pigment the cells make | The thickness of skin | 1 | The number of melanocytes is similar. How much melanin they make differs. | 3
bridge Below the skin lie the cords that move you. Next, see how muscle is tied to bone.

## Skin in three layers [S06 p.3–6]
> Skin is an organ: it contains all four basic tissues. Start with its layers, top to bottom.
~scene skin
~fig tb_skin.webp | The layers of skin and what sits in them | OpenStax, CC BY 3.0 | https://commons.wikimedia.org/wiki/File:501_Structure_of_the_skin.jpg
- **Epidermis**: keratinized stratified squamous {{epithelium}} (S06 p.6)
- **Dermis, papillary layer**: loose connective tissue with capillaries (S06 p.6)
- **Dermis, reticular layer**: {{dense irregular}} connective tissue, collagen and elastic fibers (S06 p.6)
- **Hypodermis**: mostly fat (S06 p.3–4)
- **Where they meet**: ridges of epidermis go down, **dermal papillae** go up (S06 p.4)
### What skin does
- Keeps water in and germs out, blocks UV (S06 p.3)
- Controls temperature, senses touch and pain (S06 p.3)
- Makes {{vitamin D}} and stores fat (S06 p.3)
? Which layer of skin bleeds: epidermis or dermis? || The **dermis**. Epidermis is epithelium and has no vessels.

## The climb of a skin cell [S06 p.8–10]
> Most skin cells are keratinocytes. Each is born at the bottom, climbs, and dies at the top. The layers are stages of one life.
~fig tb_dermis.webp | Real skin: epidermis above, dermis below | OpenStax, CC BY 3.0 | https://commons.wikimedia.org/wiki/File:506_Layers_of_the_Dermis.jpg
- **Basale**: one row that {{divides}} (S06 p.8)
- **Spinosum**: many-sided cells joined by {{desmosomes}}, which look like spines (S06 p.8)
- **Granulosum**: flat cells with dark purple keratin granules (S06 p.8)
- **Corneum**: dead cells full of keratin. The **water barrier** (S06 p.8)
~model skin
- Memory aid, bottom to top: **B**aby **S**kin **G**rows **C**ells
? A burn removes the corneum over a large area. What is the first danger? || **Water loss**. The corneum is the water barrier. Infection follows.

## The other three cells [S06 p.7, 11–16]
> Only one cell in ten is not a keratinocyte, yet each of the others has a job you would miss.
~fig tb_melanocytes.webp | Darker and lighter skin have similar numbers of melanocytes | OpenStax, CC BY 3.0 | https://commons.wikimedia.org/wiki/File:504_Melanocytes.jpg
- **Melanocyte** (about 8%): in the basal layer. Makes {{melanin}} and hands it to 36–40 keratinocytes nearby (S06 p.7, 11)
- **Langerhans cell** (under 1%): star-shaped {{macrophage}}, mostly in the spinosum (S06 p.14)
- **Merkel cell** (rare): senses **light touch** (S06 p.7, 16)
### When they go wrong
- **Vitiligo**: melanocytes lost, pale patches (S06 p.12)
- **Melanoma**: melanocytes become a {{cancer}} (S06 p.12)
- **Psoriasis**: overactive immune cells and keratinocytes, scaly skin (S06 p.15)
? Why does skin tan after sun? || UV makes melanocytes produce **more melanin**. Keratinocytes take it in as a shield.

## Feeling through skin [S06 p.17]
> Each kind of touch has its own receptor. Shallow ones sense light touch, deep ones sense pressure.
% Receptors (S06 p.17)
| Receptor | Senses
| **Merkel cell** | Light touch
| **Meissner’s corpuscle** | Light touch, slow vibration
| **Pacinian corpuscle** | Strong pressure, fast vibration
| **Ruffini organ** | Stretch
| **Free nerve ending** | Pain, temperature
- **On a slide**: a Pacinian corpuscle looks like a cut {{onion}}, deep in the dermis or hypodermis
- Memory aid: **P**acinian = **P**ressure, **R**uffini = st**R**etch
~model find_touch
? Your phone vibrates in your pocket. Which receptor? || The **Pacinian corpuscle**: pressure and fast vibration.

## Thick or thin skin? [S06 p.20–22]
> This is a favorite spot-test question. Hair settles it at once.
~fig u06_thick_thin_skin.jpg | Thick and thin skin side by side (S06 p.21)
% Compare (S06 p.22)
| | Thick skin | Thin skin
| Where | Palms, soles | Everywhere else
| Keratin | Thick | Thin
| Hair | **None** | Yes
| Sebaceous glands | **None** | Many
| Fingerprints | Yes | No
| Sweat glands | More | Fewer
~model find_skin
? You see a hair follicle. Can this be the palm? || **No**. Thick skin has no hair.

## Hair [S06 p.24–27]
> A hair is dead keratin pushed up from a living bulb.
~fig tb_hair.webp | A hair follicle | OpenStax, CC BY 3.0 | https://commons.wikimedia.org/wiki/File:506_Hair.jpg
- **Follicle**: epidermis that grew {{downward}} (S06 p.24)
- **Bulb**: the wide end, where the **matrix** divides and the hair grows (S06 p.24)
- **Papilla**: connective tissue with {{blood vessels}} that feeds the bulb (S06 p.24, 26)
- **Arrector pili**: **smooth** muscle under sympathetic control. Gives goosebumps (S06 p.27)
? Why does cutting hair not hurt, but plucking does? || The shaft is **dead**. Plucking pulls on the living follicle and its nerves.

## Three glands of the skin [S06 p.28–30]
> They differ in how the product leaves the cell. In one, the whole cell is the product.
~fig tb_secretion.webp | Three ways a gland releases its product | OpenStax, CC BY 3.0 | https://commons.wikimedia.org/wiki/File:405_Modes_of_Secretion_by_Glands_updated.jpg
~fig tb_sebaceous.webp | A sebaceous gland beside a hair | OpenStax, CC BY 3.0 | https://commons.wikimedia.org/wiki/File:407_Sebaceous_Glands.jpg
% Skin glands (S06 p.28–30)
| | Sebaceous | Eccrine sweat | Apocrine sweat
| Makes | Oily sebum | Watery sweat | Thick, protein-rich
| How | {{Whole cell bursts}} (holocrine) | Cells stay whole | Larger lumen
| Opens into | Hair follicle | Skin surface | Hair follicle
| Where | With hair | Most skin | Armpit, groin, from **puberty**
- **Myoepithelial cells** surround sweat glands and squeeze them (S06 p.29)
- **Sweat duct**: two layers of cuboidal cells (S06 p.29)
- Body odor comes from {{bacteria}} acting on apocrine sweat (S06 p.30)
~model find_skingland
? Babies sweat but do not have body odor. Why? || **Apocrine glands** only start working at puberty.

## Nails [S06 p.31–34]
> A nail is a sheet of hard keratin that slides forward as it grows.
~fig tb_nail.webp | Parts of a nail | OpenStax, CC BY 3.0 | https://commons.wikimedia.org/wiki/File:507_Nails.jpg
- **Matrix**: the living root that {{makes the nail}} (S06 p.32)
- **Nail bed**: what the plate slides on. Only basal and spinous layers (S06 p.32–33)
- **Cuticle** (eponychium): the fold sealing the base. **Hyponychium**: under the free tip (S06 p.32)
- **Onychomycosis**: fungus. Thick, discolored, brittle nail, usually painless. About half of nail disorders (S06 p.34)
? A nail falls off but the matrix is healthy. Will it grow back? || **Yes**. The matrix makes the nail plate.

map
Skin
# Layers
1 | Epidermis | epithelium
1 | Dermis | loose, then dense irregular
1 | Hypodermis | fat
# Keratinocyte life
2 | Basale | divides
2 | Spinosum | desmosomes
2 | Granulosum | granules
2 | Corneum | dead, waterproof
# Other cells
3 | Melanocyte | UV shield
3 | Langerhans | macrophage
3 | Merkel | light touch
# Touch
4 | Pacinian | pressure
4 | Meissner | light touch
# Thick or thin
5 | Thick | no hair, fingerprints
5 | Thin | hair, sebaceous
# Appendages
6 | Hair | bulb, papilla
7 | Sebaceous | cell bursts
7 | Eccrine, apocrine | sweat, odor
8 | Nail | matrix

@07
hook Tendons heal slowly compared with muscle. What is the best reason? | They have few cells and poor blood supply | They are too thick | They never rest | 0 | Only about a fifth of a tendon is cells, and it has few blood vessels. | 3
bridge You have reached the edge of bone. Next, go inside it, and see the cartilage it grew from.

## Same tissue, different job [S07 p.3]
> Both are strong ropes of collagen. What they connect is the difference.
- **Tendon**: {{muscle to bone}}. Passes on the pull (S07 p.3)
- **Ligament**: {{bone to bone}}. Keeps joints stable and guides movement (S07 p.3)
### What they share
- **Dense regular** connective tissue (S07 p.3)
- Parallel **type I collagen**, with little ground substance (S07 p.3)
- Flat fibroblast nuclei in rows between the bundles (S07 p.3)
- Memory aid: **T**endon = **T**ugs bone, **L**igament = **L**inks bones
? The quadriceps tendon lies above the kneecap and the patellar ligament below it. Why the different names? || The first joins **muscle to bone** (kneecap). The second joins **bone to bone** (kneecap to tibia).

## The wrappings of a tendon [S07 p.5–7]
> Like muscle and nerve, a tendon is bundles inside wrappings.
~fig tb_dense_regular.webp | Dense regular tissue: pink collagen, thin dark nuclei | OpenStax, CC BY 3.0 | https://commons.wikimedia.org/wiki/File:411_Reg_Dense-Irregular_Dense.jpg
- **Fibril → fiber → fascicle → tendon** (S07 p.5)
- **Endotenon**: around one {{fascicle}} (S07 p.5)
- **Epitenon**: around a group of fascicles (S07 p.5)
- **Paratenon**: outermost, {{loose}} tissue that lets the tendon glide (S07 p.5)
- **Peritenon** = epitenon + paratenon (S07 p.5)
- **Tenocyte**: the tendon’s fibroblast. Makes type I collagen (S07 p.5)
- In a **ligament**: endoligament and epiligament, same idea (S07 p.9)
? Which tendon wrapping is loose, and why? || The **paratenon**. Loose tissue lets the tendon slide past its neighbors.

## Telling them apart [S07 p.9–10]
> They look alike on a slide. Compare how straight the fibers are.
% Tendon or ligament? (S07 p.10)
| | Tendon | Ligament
| Collagen bundles | Neat, **straight** | Less neat, **wavy**
| Type I collagen | 95–99% | 90%
| Ground substance | Less | More
| Elastic fibers | Few | More
| Blood supply | Poorer | Richer
| Cells | About 20% | About 20%
~fig u07_tendon_ligament.jpg | The slide’s comparison (S07 p.10)
- Ligament cells form rows linked by {{long projections}} (S07 p.9)
? A wavy bundle with visible elastic fibers joins two vertebrae. Tendon or ligament? || **Ligament**: wavy, more elastic, and bone to bone.

## Muscle meets tendon [S07 p.12–13]
> The pull must cross from a living cell to a rope without tearing.
- **Myotendinous junction**: where muscle and tendon join (S07 p.12)
- Tendon collagen is {{continuous}} with the endomysium and perimysium (S07 p.13)
- So the wrappings of the muscle become the tendon
? Why does a tendon rarely just slip off its muscle? || Its collagen **runs on** into the muscle’s own wrappings. There is no glued edge.

## Tendon meets bone [S07 p.12, 14–16]
> Soft rope joined to hard bone is a weak spot. The body has two solutions. The joint is called an enthesis.
- **Fibrous**: collagen goes straight into the {{periosteum}} and bone. Deltoid, adductor magnus (S07 p.14)
- These anchoring fibers are **Sharpey’s fibers**. They also hold teeth in the jaw (S07 p.15)
- **Fibrocartilaginous**: passes through {{cartilage}} first, getting harder step by step. Achilles tendon, rotator cuff (S07 p.16)
~fig tb_periodontal.webp | Fibers holding a tooth in its socket | OpenStax, CC BY 3.0 | https://commons.wikimedia.org/wiki/File:904_Fibrous_Joints.jpg
? Which type would you expect where the tendon takes very high load near a joint? || **Fibrocartilaginous**, like the Achilles tendon. The gradual change spreads the stress.

## Four zones from soft to hard [S07 p.17–18]
> Walk from tendon to bone. Each zone is a little harder than the one before.
~fig u07_enthesis_zones.jpg | The four zones (S07 p.17)
- **1. Tendon**: type I collagen, fibroblasts (S07 p.18)
- **2. Unmineralized fibrocartilage**: round {{chondrocytes}} in rows (S07 p.18)
- **Tidemark**: a blue line where mineral begins (S07 p.18)
- **3. Mineralized fibrocartilage**: mostly {{type II}} collagen, with type X (S07 p.18)
- **4. Bone**: type I collagen, bone cells (S07 p.18)
~model enthesis
? What does the tidemark separate? || **Soft** unmineralized fibrocartilage from **hard** mineralized fibrocartilage.

map
Tendons and ligaments
# Shared
1 | Dense regular | type I collagen
1 | Flat nuclei in rows | fibroblasts
# Tendon
1 | Muscle to bone | pulls
2 | Endo, epi, paratenon | paratenon is loose
3 | Straight | poor blood supply
# Ligament
1 | Bone to bone | stabilizes
3 | Wavy | more elastic
# Muscle end
4 | Myotendinous | collagen continues
# Bone end
5 | Fibrous | Sharpey’s fibers
5 | Fibrocartilage | Achilles
6 | Four zones | soft to hard
6 | Tidemark | mineral begins

@08
hook A torn knee cartilage heals poorly but a broken bone heals well. Why? | Cartilage is too hard | Cartilage has no blood vessels | Bone has no cells to lose | 1 | Cartilage is avascular, so few repair cells and little oxygen arrive. | 1
bridge You have now covered every basic tissue. Try the Histology Lab to test yourself on real slides.

## Cartilage: firm gel with cells inside [S08 p.4–9]
> Cartilage is smooth, strong and slightly springy. It is mostly water held in a gel.
- **Avascular**: {{no blood vessels}} (S08 p.4)
- **95% matrix**, only 3–5% cells (S08 p.9)
- Matrix: 60–80% water, **type II collagen**, {{aggrecan}} (S08 p.9)
### Three stages of one cell
- **Chondrogenic cell**: stem cell → **chondroblast**: builds matrix → **chondrocyte**: mature, lives in a {{lacuna}} (S08 p.8)
- **Isogenous group**: a cluster from one cell that divided (S08 p.8–9)
### The covering
- **Perichondrium**: fibrous outside, cells inside. The source of {{new cartilage}} (S08 p.6)
- Adult **articular cartilage has none** (S08 p.6)
- Close to a lacuna the matrix is bluer (**territorial**). Further away it has more collagen (S08 p.9)
? You see four chondrocytes sharing one cluster. How did that happen? || One chondrocyte **divided**. This is an isogenous group.

## Three types of cartilage [S08 p.10–11]
> Same cells, different fibers. The fiber decides the job.
~fig tb_cartilage.webp | Hyaline, fibrocartilage and elastic | OpenStax, CC BY 3.0 | https://commons.wikimedia.org/wiki/File:412_Types_of_Cartilage-new.jpg
% Compare (S08 p.10–11)
| | Hyaline | Elastic | Fibrocartilage
| Collagen | II | II + elastic fibers | I and II
| Looks | Smooth, glassy | Dark branching fibers | Cells in rows, pink
| Job | Smooth joints, bone template | Bends and returns | Cushions, resists tearing
| Where | Trachea, ribs, joints | Outer ear, epiglottis | Spinal discs, menisci, pubic symphysis
| Perichondrium | Yes, not in joints | Yes | **No**
~model find_cart
? Fold your ear and let go. Which cartilage is that? || **Elastic cartilage**.

## How cartilage grows [S08 p.12–13]
> There are only two ways: from the surface, or from within.
- **Appositional**: {{perichondrium}} adds new layers on the **surface** (S08 p.13)
- **Interstitial**: chondrocytes **inside** divide and make more matrix (S08 p.13)
- Memory aid: **A**ppositional = **A**dd outside, **I**nterstitial = **I**nside
? Articular cartilage has no perichondrium. Which growth is impossible? || **Appositional** growth. This is one reason joints repair poorly.

## Articular cartilage [S08 p.15–17]
> The cap on the end of a bone. Its fibers turn so that they meet each force.
% Zones, top to bottom (S08 p.15–17)
| Zone | Cells | Collagen
| Superficial | Flat | {{Parallel}} to the surface
| Middle | Round | Random
| Deep | Short columns | Upright
| Calcified | Few or none | Joined to bone
- **Tidemark**: the line where calcification begins (S08 p.17)
? Why do the surface fibers lie flat? || They resist **sliding** forces as the joint moves.

## Bone: cells and matrix [S08 p.19–26]
> Bone is alive and always being rebuilt. Collagen makes it tough and mineral makes it hard.
~fig tb_bone_cells.webp | The bone cells | OpenStax, CC BY 3.0 | https://commons.wikimedia.org/wiki/File:604_Bone_cells.jpg
- **Collagen type I**: about 30%. **Mineral (hydroxyapatite)**: about 40% (S08 p.20)
- **Osteoid**: new matrix, {{not yet mineralized}} (S08 p.20)
### The cells
- **Osteoprogenitor**: stem cell (S08 p.22)
- **Osteoblast**: cuboidal, {{builds}} (S08 p.22)
- **Osteocyte**: trapped in a lacuna, maintains. Touches others through **canaliculi** (S08 p.22)
- **Osteoclast**: giant, many nuclei, ruffled border. Uses acid and enzymes to {{dissolve}} bone (S08 p.22)
- **Bone-lining cell**: flat, covers resting bone (S08 p.22)
- Memory aid: **B**last **B**uilds, **C**last **C**uts, **C**yte **C**ares
~model find_bonecells
? A drug blocks osteoclasts. Will bone become more or less dense? || **More dense**, because building continues while removal slows.

## Compact and spongy bone [S08 p.27–32]
> First decide whether the bone is new or mature, then whether it is solid or a mesh.
~scene bone
~fig tb_compact_bone.webp | Compact bone outside, spongy bone inside | OpenStax, CC BY 4.0 | https://commons.wikimedia.org/wiki/File:605_Compact_Bone.jpg
- **Woven**: new or healing bone, fibers {{random}}. **Lamellar**: mature, in neat layers (S08 p.27)
- **Compact**: about 80%, the dense outer part. **Spongy**: about 20%, a mesh of {{trabeculae}} with marrow (S08 p.28)
### The osteon
- Rings of bone around a **central canal** with a vessel and nerve (S08 p.30)
- **Volkmann’s canals** run {{across}} and link the central canals (S08 p.30)
- **Canaliculi** link osteocytes to the blood supply (S08 p.31)
- **Periosteum** covers the outside, **endosteum** lines the inside. Both hold osteoprogenitor cells (S08 p.32)
~model find_bone
? An osteocyte is sealed in hard bone. How does it eat? || Through **canaliculi**, tiny channels leading to the central canal.

## Two ways to make bone [S08 p.33–37]
> Bone never starts from nothing. It replaces either a membrane or a cartilage model.
~fig tb_endochondral.webp | Cartilage model turning into bone | OpenStax, CC BY 3.0 | https://commons.wikimedia.org/wiki/File:608_Endochrondal_Ossification.jpg
- **Intramembranous**: mesenchyme → bone {{directly}}. Flat bones: skull, face, mandible, clavicle (S08 p.33–34)
- **Endochondral**: cartilage model → bone. Limbs and {{vertebrae}} (S08 p.33)
- **Parts of a long bone**: diaphysis (shaft), metaphysis (neck), epiphysis (ends) (S08 p.36)
~fig tb_fracture.webp | A healing fracture uses the same steps | OpenStax, CC BY 3.0 | https://commons.wikimedia.org/wiki/File:613_Stages_of_Fracture_Repair.jpg
? Achondroplasia affects cartilage growth. Limbs are short but the skull vault is normal. Why? || Limbs grow by **endochondral** ossification. The skull vault forms by **intramembranous** ossification, which needs no cartilage.

## The growth plate [S08 p.37–39]
> Children grow taller at a thin plate of cartilage. Each cell there passes through five stages.
~fig tb_growth_plate.webp | Zones of the growth plate | OpenStax, CC BY 4.0 | https://commons.wikimedia.org/wiki/File:622_Longitudinal_Bone_Growth.jpg
- **1. Reserve**: resting (S08 p.38)
- **2. Proliferation**: cells divide and {{stack}} like coins (S08 p.38)
- **3. Hypertrophy**: cells swell (S08 p.38)
- **4. Calcification**: matrix hardens, cells {{die}} (S08 p.38)
- **5. Ossification**: osteoblasts lay down bone (S08 p.38)
~model plate
- Memory aid: **R**eal **P**eople **H**ave **C**areer **O**ptions
~model find_plate
? Which two zones make a bone longer? || **Proliferation** (more cells) and **hypertrophy** (bigger cells).

map
Cartilage and bone
# Cartilage
1 | No blood | heals poorly
1 | Chondrocyte | in a lacuna
3 | Grows | surface or inside
# Three types
2 | Hyaline | trachea, joints
2 | Elastic | ear
2 | Fibrocartilage | discs, no perichondrium
4 | Articular | fibers flat, then upright
# Bone cells
5 | Osteoblast | builds
5 | Osteocyte | maintains
5 | Osteoclast | dissolves
# Structure
6 | Woven / lamellar | new / mature
6 | Osteon | rings, central canal
6 | Compact / spongy | 80% / 20%
# Making bone
7 | Intramembranous | flat bones
7 | Endochondral | long bones
# Growth plate
8 | R, P, H, C, O | rest to bone
`;
