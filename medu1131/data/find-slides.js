// The slide box: real micrographs with the places to tap. All numbers are percent of the picture.
// o = [cx, cy, rx, ry] ovals, p = polygons [[x, y], ...], not = a place that does not count, zoom = the box to show first.
// src = [Commons file, author, license]; without an author it is the Berkshire Community College library, CC0.
const SRC = 'https://commons.wikimedia.org/wiki/File:';
export const FIND = {
  columnar: { title: 'Simple columnar', file: 'Epithelial_Tissues_Brush_Border_in_Simple_Columnar_Epithelium_(27854453998).jpg', opts: ['Simple columnar', 'Pseudostratified', 'Transitional', 'Stratified squamous'],
    why: 'One row of tall cells. The oval nuclei sit in a band near the base, and pale goblet cells open at the top.',
    ask: [
      { q: 'Tap a **goblet cell**.', hint: 'Look for a pale blue wine-glass shape near the surface.', yes: 'Mucus washes pale or takes a blue stain, so goblet cells look empty beside their neighbors.', o: [[57.5, 17, 3.2, 14], [97.5, 10, 4, 12], [75.5, 9, 2.6, 10]] },
      { q: 'Tap the **brush border**.', hint: 'It is the thin line on the very top of the cells.', yes: 'Packed microvilli. They add surface for absorption. Cilia would look like longer, separate hairs.', p: [[[0, 36], [15, 29], [30, 20], [45, 11], [60, 5], [75, 0], [92, 0], [75, 6], [60, 11], [45, 17], [30, 26], [15, 35], [0, 43]]] },
      { q: 'Tap the **connective tissue** that feeds these cells.', hint: 'Epithelium has no vessels. Look below the nuclei.', yes: 'The blue strands are collagen. Vessels here feed the epithelium by diffusion.', p: [[[26, 80], [40, 72], [60, 58], [85, 55], [100, 58], [100, 100], [20, 100]]] }
    ] },
  trachea: { title: 'Trachea wall', file: 'Epithelial_Tissues_Pseudostratified_Columnar_Epithelium_(26915091897).jpg', name: 'Pseudostratified', opts: ['Simple columnar', 'Pseudostratified', 'Transitional', 'Simple cuboidal'],
    why: 'The nuclei sit at many heights, so it looks layered, yet every cell touches the floor. This is the lining of the airway.',
    ask: [
      { q: 'Tap the **epithelium**.', hint: 'It is the edge that faces the empty space, where air flows.', yes: 'Most of the tall pale cells here are goblet cells. Their mucus traps dust.', p: [[[24, 0], [38, 0], [46, 18], [60, 45], [80, 65], [100, 80], [100, 98], [80, 88], [66, 72], [52, 50], [40, 30], [31, 12]]] },
      { q: 'Tap a **gland** in the wall.', hint: 'Look between epithelium and cartilage for round clusters of pale cells.', yes: 'These glands sit in the connective tissue and send mucus and watery fluid up to the surface.', p: [[[28, 24], [34, 26], [48, 46], [54, 58], [66, 76], [84, 90], [92, 100], [68, 100], [54, 78], [42, 62], [33, 44]]] },
      { q: 'Tap the **hyaline cartilage**.', hint: 'A glassy pale background with small cells spread through it.', yes: 'It keeps the airway open. Each cell sits in its own small space, a lacuna. No fibers show.', p: [[[0, 0], [13, 0], [20, 20], [29, 45], [43, 70], [60, 100], [20, 100], [8, 80], [0, 68]]] }
    ] },
  squamous: { title: 'Stratified squamous', file: 'Epithelial_Tissues_Stratified_Squamous_Epithelium_(40230842160).jpg', opts: ['Stratified squamous', 'Transitional', 'Pseudostratified', 'Simple squamous'],
    why: 'Many layers, and the top cells are flat. Name it by the top layer. Nuclei reach the surface, so it is not keratinized.',
    ask: [
      { q: 'Tap the layer where cells **divide**.', hint: 'Look at the bottom, where nuclei are dark and crowded.', yes: 'The basal layer makes new cells. They flatten as they are pushed up.', p: [[[0, 72], [22, 72], [30, 64], [50, 62], [70, 68], [100, 84], [100, 100], [88, 97], [70, 91], [50, 83], [38, 80], [31, 82], [26, 100], [0, 100]]] },
      { q: 'Tap the **flat surface cells**.', hint: 'They face the white space.', yes: 'These take the wear and flake off. Small flat nuclei are still there, so this is a wet surface such as the mouth or esophagus.', p: [[[10, 15], [18, 9], [40, 8], [60, 7], [74, 8], [86, 2], [88, 12], [70, 20], [40, 20], [18, 21], [11, 25]]] },
      { q: 'This “island” is a **papilla** cut across. Tap it.', hint: 'It is a dark ring with a pale middle, left of center.', yes: 'Connective tissue poking up into the epithelium. It brings vessels closer. In this slice its base is out of view.', o: [[44.5, 42, 7, 22]] }
    ] },
  transitional: { title: 'Transitional', file: 'Epithelial_Tissues_Transitional_(27025225607).jpg', opts: ['Stratified squamous', 'Transitional', 'Simple columnar', 'Pseudostratified'],
    why: 'Many layers, and the top cells stay large and rounded, not flat. Found only in the urinary tract.',
    ask: [
      { q: 'Tap where the **urine** would be.', hint: 'The empty space.', yes: 'That is the lumen. Always find it first. It tells you which edge is the top.', p: [[[22, 0], [70, 0], [69, 35], [62, 56], [56, 65], [48, 63], [38, 50], [30, 30]]] },
      { q: 'Tap the **top cells** that stretch.', hint: 'They line the empty space.', yes: 'These umbrella cells are big and dome-shaped. When the bladder fills, they slide flat.', p: [[[14, 0], [22, 0], [30, 30], [38, 50], [48, 63], [56, 65], [62, 56], [69, 35], [70, 0], [78, 0], [77, 36], [70, 60], [60, 76], [46, 76], [34, 66], [25, 48], [17, 24]]] },
      { q: 'Tap the **connective tissue** underneath.', hint: 'Look for wavy pink strands outside the nuclei.', yes: 'Dense pink collagen with thin dark nuclei. The red cells near the border sit in small vessels.', p: [[[0, 42], [8, 52], [16, 66], [28, 80], [44, 90], [60, 94], [80, 88], [100, 78], [100, 100], [0, 100]]] }
    ] },
  skeletal: { title: 'Skeletal muscle', file: 'Muscle_Tissue_Skeletal_Muscle_Fibers_(40153601630).jpg', opts: ['Skeletal muscle', 'Cardiac muscle', 'Smooth muscle', 'Dense regular connective tissue'],
    why: 'Long straight fibers that never branch, clear stripes, and nuclei pushed to the edge.',
    ask: [
      { q: 'Tap a **nucleus**.', hint: 'Dark ovals. Look at the edges of the fibers, not the middle.', yes: 'Always at the edge, because contracting filaments fill the middle. Each fiber has hundreds.', o: [[6.8, 20, 1.2, 5], [17.3, 66, 1.2, 5], [17.5, 87, 1.2, 5], [31.7, 54, 1.4, 5], [31.5, 35, 1.2, 4], [33, 85, 1.5, 6], [15.8, 32, 1, 5], [38, 42, 1.2, 4], [35.5, 28, 1, 3], [54.7, 38, 1, 5], [56.2, 60, 1.2, 6], [59.5, 26, 1.4, 4], [57.8, 86, 1, 8], [62.7, 65, 1.2, 12], [61, 71, 1.2, 5], [71.5, 12, 2, 3], [69.5, 42, 1.2, 6], [77, 40, 1, 6], [78.7, 56, 1, 2.6], [82.2, 56, 1.3, 8], [71.5, 82, 1.2, 6], [90.5, 7, 1.3, 3], [80.7, 21, 1.1, 6], [12, 79, 1.2, 6], [49, 66, 1.3, 5], [79, 86, 1.2, 3], [83.3, 88, 1.2, 5], [66.3, 91, 1.2, 3], [50.5, 95, 1.2, 5], [4, 50, 1.2, 12], [61, 6, 1, 4]] },
      { q: 'Tap a fiber where you can see the **stripes**.', hint: 'Any wide pink band. Zoom in to see fine cross lines.', yes: 'Dark line: A band, where myosin lies. Pale line: I band, actin only. Every myofibril lines up, so the stripe crosses the whole fiber.', p: [[[0, 0], [7, 0], [14, 100], [6.5, 100]], [[16, 0], [31.5, 0], [33, 100], [18, 100]], [[35.5, 0], [46, 0], [50.5, 100], [40, 100]], [[52, 0], [61, 0], [66, 100], [58, 100]], [[68, 0], [77, 0], [77, 55], [80, 100], [72, 100], [68.5, 50]], [[83, 0], [92, 0], [92.5, 100], [83, 100]]] }
    ] },
  smooth: { title: 'Smooth muscle', file: 'Muscle_Tissue_Smooth_(41894248681).jpg', opts: ['Smooth muscle', 'Dense regular connective tissue', 'Skeletal muscle', 'Cardiac muscle'],
    why: 'Short spindle cells packed together with no stripes. One nucleus sits in the middle of each cell.',
    ask: [
      { q: 'Tap a **small blood vessel** in the muscle.', hint: 'Find a white hole with a neat dark wall, right of center.', yes: 'A vessel has a smooth inner lining. Its own wall also has a ring of smooth muscle.', o: [[62, 42, 7.5, 12], [68.5, 47, 4, 9]] },
      { q: 'Tap an area of muscle cut **lengthwise**.', hint: 'Where are the nuclei long and thin, not dots?', yes: 'Long thin nuclei mean the cut runs along the cell. Nuclei that look like dots mean it was cut across.', p: [[[4, 0], [17, 0], [55, 0], [58, 30], [50, 45], [48, 62], [38, 80], [44, 100], [34, 100], [20, 75], [8, 55], [0, 40], [0, 10]]] }
    ] },
  fat: { title: 'White fat', file: 'Connective_Tissue_Adipose_(41066513704).jpg', name: 'White adipose tissue', opts: ['White adipose tissue', 'Lung', 'Loose connective tissue', 'Reticular tissue'],
    why: 'Big empty rooms with thin walls. Each room is one cell that held one fat drop, washed out when the slide was made.',
    ask: [
      { q: 'Tap the space where the **fat** was.', hint: 'The white middle of any cell.', yes: 'Alcohol and xylene dissolve fat, so you see a hole. Frozen sections keep it.', o: [[37, 25, 8.5, 15], [47, 9, 9, 7], [61, 18, 7.5, 13], [71, 27, 7, 7], [14, 25, 9, 7], [50.5, 52, 7, 12], [30, 54, 6, 8], [68, 52, 7.5, 13], [88, 24, 9, 16], [84, 56, 7, 10], [14, 62, 6, 7], [14, 46, 8, 5], [46, 69, 8, 6], [67, 74, 8, 6], [44, 88, 7, 7], [64, 91, 9, 6], [22, 77, 8, 6], [92, 84, 6, 8], [14, 8, 8, 6], [84, 8, 9, 7]] },
      { q: 'Tap a **nucleus** pressed against a cell wall.', hint: 'Small dark dots on the thin lines.', yes: 'The fat drop pushes the nucleus flat to the edge. The cell looks like a ring with one stone.', o: [[68.7, 16.5, 1.2, 2], [60, 57, 1.1, 2.4], [55, 66.5, 1.8, 2.6], [31, 69.5, 2.8, 2.2], [49.5, 29.5, 2, 2.2], [21.7, 50.5, 1.8, 2.2], [12, 92, 1.6, 4], [91.5, 9, 1, 2], [10.5, 51.8, 1.4, 1.6]] }
    ] },
  elastic: { title: 'Elastic fibers', file: 'Connective_Tissue_Human_Elastic_Tissue_(41813163882).jpg', name: 'Connective tissue, elastic stain', opts: ['Connective tissue, elastic stain', 'Smooth muscle, H&E', 'Nerve, H&E', 'Reticular tissue, silver stain'],
    why: 'Pink wavy bundles are collagen. The thin black curly fibers only show because a special elastic stain was used. H&E hides them.',
    ask: [
      { q: 'Tap **elastic fibers**.', hint: 'Thin, black, curly.', yes: 'They stretch and spring back. You find many in skin, lung and large arteries.', o: [[21, 38, 6, 14], [33.5, 23.5, 4, 4], [48, 63, 7.5, 9], [45.5, 11, 3, 11], [78, 64, 5, 8], [70, 53, 8, 5], [76, 22, 5, 4], [10, 75, 9, 14], [40, 44, 4, 6], [20, 18, 6, 4], [88, 46, 7, 6]] },
      { q: 'Tap a bundle of **collagen**.', hint: 'Thick and pink, lower right.', yes: 'Collagen resists pull. It is thick and wavy, and it does not branch.', p: [[[58, 86], [72, 70], [90, 60], [100, 48], [100, 86], [84, 98], [60, 100], [46, 98]], [[14, 4], [30, 2], [42, 10], [40, 20], [30, 18], [14, 15]], [[46, 80], [58, 66], [72, 46], [90, 34], [100, 20], [100, 34], [76, 54], [60, 74], [48, 90]], [[66, 24], [86, 10], [100, 4], [92, 16], [74, 30]]] }
    ] },
  loose: { title: 'Loose connective tissue', file: 'Connective_Tissue_Loose_Aerolar_(39977987580).jpg', opts: ['Loose connective tissue', 'Dense regular connective tissue', 'Dense irregular connective tissue', 'Smooth muscle'],
    why: 'Fibers run in every direction with plenty of space and many cells between them.',
    ask: [
      { q: 'Tap the **nucleus** of a cell.', hint: 'Dark purple ovals. Most belong to fibroblasts.', yes: 'Fibroblasts make the fibers and the gel around them. Their bodies are so pale that you mostly see the nucleus.', o: [[57, 55, 2.4, 4], [61.5, 50, 2, 3.5], [65.5, 58, 2, 4], [50, 52, 2.2, 4], [52.5, 59, 2.4, 3], [36.5, 30.5, 3, 4.5], [79.5, 80, 2.4, 4.5], [89.5, 90, 2.6, 4], [79, 93, 2, 4.5], [78, 10, 2.4, 4], [97.5, 41, 3, 4], [69.5, 40, 2.4, 3], [67, 67, 2.6, 3], [39, 73, 1.8, 2.5], [59.5, 84, 1.6, 3.5], [1.2, 75, 1.6, 2.5], [19.5, 57, 2.2, 4], [48, 44, 2, 3], [28.5, 20, 2.4, 4], [19.5, 18, 1.8, 3], [87, 98, 2, 3], [74.5, 72, 2, 5], [3.5, 41, 1.6, 5], [27.5, 41, 1.8, 3.5], [23, 66, 1.6, 4], [80.5, 67, 1.8, 3]] },
      { q: 'Tap a thin **elastic fiber**.', hint: 'Dark hair-like lines. Some are coiled.', yes: 'Thin, dark, branching. The broad pink ribbons behind them are collagen.', o: [[41, 17, 2.4, 9], [38.5, 62, 4.5, 9], [25, 65, 8, 6], [34, 55, 3.5, 14], [73, 30, 5, 10], [18, 14, 9, 7], [55, 46, 8, 5], [33, 40, 3, 7], [22, 38, 3, 20], [4, 65, 3, 10]] }
    ] },
  neuron: { title: 'Motor neuron', file: 'Nervous_Tissue_Spinal_Cord_Motor_Neuron_(41850850452).jpg', opts: ['Motor neuron', 'Dorsal root ganglion cell', 'Cardiac muscle cell', 'Osteocyte'],
    why: 'One huge cell with many arms. A cell with several processes is a multipolar neuron, here from the spinal cord.',
    ask: [
      { q: 'Tap the **cell body**.', hint: 'The big purple star.', yes: 'It holds the nucleus and lots of Nissl substance (rough ER), so it stains dark.', p: [[[51, 58], [58, 51], [64, 47], [70, 47], [69, 54], [66, 62], [66, 72], [60, 77], [54, 74], [53, 65]]] },
      { q: 'Tap a **process** leaving the cell.', hint: 'Follow an arm away from the body.', yes: 'In this stain you usually cannot tell axon from dendrite. Look for Nissl: dendrites have it, the axon does not.', p: [[[52, 55], [42, 57], [32, 62], [23, 71], [17, 73], [18, 77], [24, 76], [33, 67], [42, 62], [53, 60]], [[63, 47], [67, 30], [73, 2], [77, 2], [74, 26], [80, 14], [82, 18], [76, 36], [71, 49]], [[51, 72], [58, 76], [54, 88], [49, 99], [46, 99], [50, 86]], [[60, 76], [66, 74], [68, 84], [74, 95], [69, 97], [63, 88]], [[49, 36], [47, 8], [50, 8], [53, 40], [57, 52], [53, 54]]] },
      { q: 'Tap a **glial cell** nucleus.', hint: 'The small dark dots all around.', yes: 'Only the nucleus shows. Glia greatly outnumber this neuron in the picture.', o: [[16.5, 13, 1.4, 2.4], [25, 8, 1.4, 2.4], [20.5, 17, 1.4, 2.4], [11.5, 33.5, 1.4, 2.4], [35, 24, 1.5, 3], [37, 19.5, 1.4, 2.4], [39.3, 22.5, 1.4, 2.4], [31, 35, 1.4, 2.4], [46.5, 45, 1.4, 2.4], [49.5, 43, 1.4, 2.4], [50, 27, 1.4, 2.4], [52.5, 20, 1.4, 2.4], [56, 42, 1.4, 2.4], [58.5, 12, 1.4, 4.5], [64, 8, 1.4, 2.4], [69, 8.5, 1.6, 3], [67, 14, 1.4, 2.4], [25, 49, 2, 3], [6, 41, 1.4, 4], [5, 49, 1.4, 2.4], [18, 57.5, 1.4, 2.4], [30, 50, 1.4, 2.4], [40, 64, 1.4, 2.4], [43, 61, 1.4, 2.4], [41.5, 75, 1.4, 4], [34, 69, 1.4, 2.4], [22, 84, 1.4, 2.4], [27, 79, 1.4, 2.4], [63.5, 20, 1.4, 2.4], [76, 28, 3, 5], [93, 43, 1.8, 3], [85, 49, 1.4, 2.4], [88, 82, 2, 4], [98.5, 38, 1.6, 3]] }
    ] },
  bone: { title: 'Compact bone', file: 'Connective_Tissue_Compact_Bone_(39978305670).jpg', opts: ['Compact bone', 'Elastic cartilage', 'Hyaline cartilage', 'Dense regular connective tissue'],
    why: 'This is dry bone ground thin, so every space is filled with air and looks black. Cells circle a large canal.',
    ask: [
      { q: 'Tap the **central canal**.', hint: 'The biggest black hole.', yes: 'A vessel and nerve ran here. The rings of bone around it make one osteon.', o: [[50, 19.5, 10.5, 12.5]] },
      { q: 'Tap a **lacuna**, the home of an osteocyte.', hint: 'Small black almonds scattered in the bone.', yes: 'One osteocyte lived in each. In life it was alive and sensing load.', o: [[29, 40, 2.8, 4.5], [35, 56, 5, 2.4], [12, 64.5, 2.8, 4.5], [27.5, 71.5, 2.8, 2.4], [9.5, 78.5, 2.8, 4], [40, 83.5, 3.8, 2.4], [64, 84, 3.8, 2.4], [68, 41, 2.8, 2.8], [76.5, 39, 2, 4], [79, 77, 2.8, 2.8], [93.5, 31.5, 3, 4.5], [93.5, 43, 2, 2.8], [96, 61, 2, 4.5], [75.5, 19, 2, 5], [87.5, 77, 2.8, 5], [81, 9, 1.6, 4], [38.5, 19, 2, 5], [44.5, 65.5, 2, 3], [59, 58, 3, 4], [63.5, 13, 1.6, 6], [16, 42, 2, 4], [8, 8, 2, 6], [85, 89, 3, 2.4], [62, 97.5, 3, 2.4], [22, 9, 2.5, 4]] },
      { q: 'Tap an area of **canaliculi**.', hint: 'Hair-thin lines between the lacunae. Zoom in.', yes: 'Tiny tunnels. Osteocyte arms meet inside them and pass food along, because nothing diffuses through solid bone.', p: [[[0, 10], [36, 24], [40, 34], [62, 34], [72, 8], [100, 6], [100, 80], [80, 84], [60, 92], [0, 96]]] }
    ] },
  elasticcart: { title: 'Elastic cartilage', file: 'Connective_Tissue_Elastic_Cartilage_(41855666711).jpg', opts: ['Elastic cartilage', 'Hyaline cartilage', 'Fibrocartilage', 'White adipose tissue'],
    why: 'Large cells in lacunae say cartilage. The dark fibers between them, shown by an elastic stain, say elastic. Think ear and epiglottis.',
    ask: [
      { q: 'Tap a **chondrocyte**.', hint: 'Inside the white rooms.', yes: 'The cell shrank when the slide was made, so it sits in the middle of its lacuna with a pale gap around it.', key: 'cells', o: [[47, 40, 3.8, 11], [27.5, 34, 3.8, 11], [26, 47, 4.2, 8], [35, 24, 4, 7.5], [67.5, 45, 4.5, 12], [75, 34, 4.5, 6], [5, 48, 3.5, 7], [12.5, 52, 3.2, 7], [42.5, 53, 3.8, 9], [34.5, 56, 4.3, 7], [48, 64.5, 3.5, 6], [63, 64, 3.5, 7], [79, 64, 4, 6.5], [85.5, 73, 4.5, 4.5], [96.5, 62, 3.4, 10], [54, 28.5, 3.2, 5], [87.5, 33, 3.2, 6], [4.5, 34, 4.2, 6], [12, 38, 3.2, 7], [22, 33, 2.4, 9], [7, 16, 4.5, 5], [75, 49, 3.8, 8], [71, 63, 3.2, 6], [75, 27, 4, 3.5], [63, 23, 4.5, 4], [30, 67, 3.2, 4], [24, 63, 3.4, 4], [17, 67, 3.2, 3], [16, 60, 2.8, 4], [3, 27, 3, 5], [22, 17, 3, 3.5], [48, 22, 4, 4], [81.5, 28, 3, 4]] },
      { q: 'Tap the **elastic fibers**.', hint: 'The black net between the rooms.', yes: 'They let it bend and spring back. Pinch your ear and let go.', p: [[[0, 14], [20, 12], [50, 17], [75, 22], [100, 24], [100, 76], [88, 78], [60, 70], [30, 71], [0, 68]]], not: 'cells' },
      { q: 'Tap the **perichondrium**.', hint: 'The layer of flat cells on the outside.', yes: 'It carries the vessels and makes new cartilage at the edge. Cartilage itself has none.', p: [[[0, 0], [100, 0], [100, 19], [75, 17], [50, 12], [20, 8], [0, 9]], [[0, 73], [30, 75], [60, 76], [88, 84], [100, 82], [100, 100], [0, 100]]] }
    ] },
  cuboidal: { title: 'Simple cuboidal', src: ['Epithelial_Tissues_Simple_Cuboidal_Epithelium_(41681552432).jpg'], opts: ['Simple cuboidal', 'Simple columnar', 'Simple squamous', 'Stratified squamous'],
    why: 'One row of cells about as tall as they are wide, each with a round nucleus in the middle. They ring the kidney tubules.',
    ask: [
      { q: 'Tap the **cuboidal cells** of a tubule.', hint: 'They form the ring around an empty space.', yes: 'Square cells with round central nuclei. They absorb and secrete.', not: 'lumen', o: [[53, 53, 9, 18], [27.5, 76, 11, 21], [43, 73, 8.5, 20], [74, 34, 7.5, 18], [87, 29, 9, 17]] },
      { q: 'Tap the **lumen** of a tubule.', hint: 'The empty space inside a ring of cells.', yes: 'Find the lumen first. It tells you which side of the cell is the top.', key: 'lumen', o: [[53, 51, 4.6, 10], [27.5, 76, 6, 15], [43, 72, 4, 13], [74, 32, 3.6, 12], [86.5, 28, 5, 10], [39, 5, 5, 9]] }
    ] },
  mesothelium: { title: 'Simple squamous', src: ['Epithelial_Tissues_Simple_Squamous_Epithelium_(41722161301).jpg'], opts: ['Simple squamous', 'Simple cuboidal', 'Transitional', 'Stratified squamous'],
    why: 'You are looking **down** on a flat sheet, like paving stones. Silver draws the cell borders black. From the side it would be one thin line.',
    ask: [
      { q: 'Tap a **nucleus**.', hint: 'Pale ovals, one in each tile.', yes: 'One per cell. From the side, this nucleus makes the small bump in the thin line.', o: [[56.5, 59, 2.2, 4.5], [24, 11, 1.8, 5], [20, 22, 1.8, 5.5], [28, 28, 2, 4], [34.5, 27, 2.5, 4], [48, 22, 2.3, 4.5], [33, 36, 3, 4], [12.5, 39, 2, 4], [20, 35.5, 2.3, 4], [41, 43.5, 2.3, 4.5], [5.5, 49.5, 2.3, 4], [64, 60, 2.5, 4], [82, 57, 2, 4.5], [68, 12, 1.6, 6], [60, 11, 2.2, 4], [90.5, 25, 2, 3.5], [83.5, 75, 2.5, 4], [93, 83, 2.2, 4], [14, 75, 2.2, 4], [27, 84.5, 2, 4], [34, 75, 2.2, 4], [57.5, 81, 1.8, 4.5], [65.5, 79, 2.4, 4.5], [43.5, 64, 2, 5], [28.5, 62, 1.8, 5], [96.5, 55, 2.3, 4.5], [75.5, 40, 2, 4], [35, 7, 2, 4], [40, 10, 2, 4], [57.5, 26, 2.5, 4], [64, 25, 2, 4], [85.5, 12, 2.5, 4], [50, 43, 2.5, 5], [59, 48, 2, 5], [68.5, 38, 2, 4], [91, 46, 2, 5], [95, 36, 2, 6], [10, 58, 2, 4], [18, 55, 2, 4], [4, 67, 2.3, 4], [37.5, 55, 2.3, 4], [75, 61, 1.8, 5], [88.5, 69, 2, 4], [97, 71, 2, 5], [39.5, 79, 2, 4], [48.5, 82, 2, 5], [73, 79, 2, 4], [8, 92, 1.8, 6], [20, 94, 2, 4], [34, 93, 2, 4], [43, 93, 2, 4], [70, 92, 2.5, 5], [75.5, 94, 2, 5], [85, 94, 2.5, 4], [98, 94, 2, 4]] }
    ] },
  submandibular: { title: 'Mixed (seromucous) gland', src: ['WVSOM_Submandibular_Gland.JPG', 'W. B. Smith', 'CC BY 3.0'], opts: ['Mixed (seromucous) gland', 'Serous gland', 'Sebaceous gland', 'Sweat gland'],
    why: 'Two kinds of ball sit side by side: dark serous ones and pale mucous ones. This is the submandibular gland.',
    ask: [
      { q: 'Tap a **serous** unit.', hint: 'Small, dark balls with round nuclei.', yes: 'They are packed with enzyme-making machinery, so they stain dark. Product: thin, protein-rich fluid.', o: [[17.4, 48.5, 2.4, 2.8], [42.7, 26.8, 2.4, 2.8], [16.8, 52.5, 3, 2.6]], p: [[[22, 84], [40, 80], [55, 82], [56, 92], [45, 98], [22, 98]], [[65, 51], [82, 45], [98, 44], [98, 67], [82, 68], [70, 62]], [[52, 66], [60, 60], [69, 66], [68, 77], [56, 78]]] },
      { q: 'Tap a **mucous** unit.', hint: 'Larger, pale and foamy.', yes: 'Mucus washes out, so these look empty. Their nuclei are squashed flat against the base.', o: [[27, 39, 7, 6], [12, 5.5, 4.5, 4.5], [33, 19.5, 4, 4], [46.5, 37.7, 4, 5], [3, 16, 3.5, 6]] },
      { q: 'Tap a **duct**.', hint: 'A clear hole ringed by tidy columnar cells.', yes: 'Ducts only carry the fluid out. Here the wall looks two cells deep, which tells it from a vessel.', o: [[31.5, 69.5, 7.5, 6.5], [20, 31, 4, 4], [72.5, 97, 3, 3]] }
    ] },
  dermis: { title: 'Dense irregular connective tissue', src: ['Histology_of_collagen_of_skin_-_high_magnification.jpg', 'Mikael Häggström', 'CC0'], opts: ['Dense irregular connective tissue', 'Dense regular connective tissue', 'Loose connective tissue', 'Smooth muscle'],
    why: 'Thick pink bundles run in every direction. Some are cut along their length and some straight across. This is the dermis.',
    ask: [
      { q: 'Tap a collagen bundle cut **across**.', hint: 'It looks like a cluster of pink tiles.', yes: 'This bundle runs toward you. Bundles cut both ways in one picture mean irregular.', o: [[66, 36, 5, 9], [94, 26, 4, 6], [62, 72, 5, 9], [42, 52, 3.5, 10], [5, 45, 4.5, 9], [41, 12, 5, 12]] },
      { q: 'Tap a **fibroblast** nucleus.', hint: 'Dark purple, thin or wedge-shaped, squeezed between bundles.', yes: 'They make the collagen. There are few cells and many fibers, so the tissue is dense.', o: [[61.5, 22, 1.8, 9], [57.8, 59, 1.8, 4.5], [47.5, 94, 2.4, 7], [14.8, 8.5, 1.6, 3], [33, 13, 1.5, 5], [35.2, 32, 1.5, 3], [19.3, 46, 1.6, 3.5], [72, 66, 1.5, 3], [97, 78, 2.2, 5], [92.5, 17, 1.4, 4], [90, 82, 1.5, 5], [8, 65, 1.2, 3]] }
    ] },
  tendon: { title: 'Dense regular connective tissue', src: ['Connective_Tissue_White_Fibrous_Connective_(40956521645).jpg'], opts: ['Dense regular connective tissue', 'Dense irregular connective tissue', 'Smooth muscle', 'Peripheral nerve'],
    why: 'Every fiber runs the same way, with thin nuclei in lines between them. This is a tendon cut along its length.',
    ask: [
      { q: 'Tap the **collagen bundles**.', hint: 'The broad, finely striped areas.', yes: 'Type I collagen, all in line with the pull. The gentle waves straighten under load.', p: [[[0, 20], [30, 30], [52, 38], [75, 46], [100, 63], [100, 88], [70, 96], [40, 88], [0, 72]], [[30, 12], [55, 12], [80, 22], [100, 30], [100, 50], [75, 37], [52, 28], [30, 20]]] },
      { q: 'Tap the **endotenon**.', hint: 'The dark band that separates two bundles.', yes: 'Looser tissue that carries vessels and nerves between the bundles. The epitenon wraps the whole tendon.', p: [[[0, 11], [20, 19], [40, 26], [55, 31], [70, 39], [85, 45], [100, 55], [100, 61], [85, 54], [68, 45], [52, 37], [38, 30], [18, 24], [0, 16]]] },
      { q: 'Tap the **fat** outside the tendon.', hint: 'Clear round cells at the top.', yes: 'White adipose tissue: each cell is one empty drop.', p: [[[55, 8], [62, 2], [75, 4], [100, 16], [100, 28], [80, 21], [60, 14]]] }
    ] },
  reticular: { title: 'Reticular tissue', src: ['Connective_Tissue_Reticular_(40885194065).jpg'], opts: ['Reticular tissue', 'Loose connective tissue', 'Elastic tissue', 'Dense irregular connective tissue'],
    why: 'A silver stain turns the branching net black. Small round cells sit in the gaps. Plain H&amp;E would not show these fibers.',
    ask: [
      { q: 'Tap a **reticular fiber**.', hint: 'Black, thin and branching.', yes: 'Type III collagen. It branches into a net. Elastic fibers run as longer separate lines.', o: [[86, 77, 7, 14], [73, 75, 4, 13], [57, 42, 4, 13], [67, 9, 6, 9], [30, 47, 5, 6], [83, 12, 4, 11], [90, 62, 9, 9], [46, 18, 6, 9], [8, 10, 4, 9], [16, 18, 5, 6], [27, 63, 13, 9], [56, 74, 13, 20], [41, 10, 6, 11], [92, 36, 6, 9], [74, 42, 9, 12], [36, 32, 5, 9], [10, 47, 6, 5], [35, 88, 5, 7], [14, 94, 9, 8], [7, 78, 4, 9], [25, 27, 2, 5], [36, 75, 6, 5], [95, 94, 5, 8], [48, 26, 5, 4]] },
      { q: 'Tap the **cells** held by the net.', hint: 'Crowds of small round purple cells.', yes: 'Mostly immune and blood cells. The net holds them in place while fluid washes past.', o: [[64, 40, 4, 6], [13, 37, 5, 4], [48, 90, 6, 6], [91, 47, 3, 4], [70, 58, 3, 6], [13, 72, 4, 5], [37, 65, 4, 4], [5, 23, 4, 7], [30, 10, 6, 9], [56, 14, 4, 6], [20, 88, 5, 4], [86, 33, 2, 5], [30, 82, 5, 5], [70, 5, 3, 3], [43, 38, 4, 6], [66, 78, 4, 9], [60, 92, 6, 5]] }
    ] },
  skeletalx: { title: 'Skeletal muscle, two cuts', src: ['Muscle_Tissue_Cross_Section_Whole_Skeletal_Muscle_(41241954704).jpg'], name: 'Skeletal muscle', opts: ['Skeletal muscle', 'Cardiac muscle', 'Smooth muscle', 'Dense regular connective tissue'],
    why: 'The same tissue, cut two ways. Across, it looks like a pavement of blocks. Along, it looks like striped ribbons.',
    ask: [
      { q: 'Tap the fibers cut **across**.', hint: 'The pavement on the left.', yes: 'Large, angular blocks packed tight. Smooth muscle would show small, round and uneven dots.', p: [[[8, 30], [20, 15], [30, 20], [34, 28], [31, 50], [27, 68], [20, 85], [14, 95], [0, 98], [0, 62]]] },
      { q: 'Tap the fibers cut **lengthwise**.', hint: 'Look for stripes running across long ribbons.', yes: 'Stripes prove it is skeletal or cardiac. Long, unbranched fibers say skeletal.', p: [[[38, 0], [71, 0], [68, 30], [75, 60], [60, 90], [32, 98], [42, 65], [44, 35]], [[76, 0], [98, 8], [98, 55], [84, 40], [72, 30]]] }
    ] },
  cardiac: { title: 'Cardiac muscle', src: ['Muscle_Tissue_Cardiac_Muscle_(28184528408).jpg'], opts: ['Cardiac muscle', 'Skeletal muscle', 'Smooth muscle', 'Dense irregular connective tissue'],
    why: 'Each fiber has one oval nucleus in its **center**. Fibers run in several directions, so the picture shows both cuts.',
    ask: [
      { q: 'Tap a **central nucleus**.', hint: 'Dark oval in the middle of a pink fiber.', yes: 'A nucleus in the center rules out skeletal muscle. This works even in cross section, where you cannot see branching.', o: [[48.6, 42, 1.8, 5], [41.5, 20, 1.6, 4], [28, 16, 1.4, 5], [31.5, 18, 1.4, 4.5], [33, 42, 1.4, 2.5], [35.3, 50, 1.4, 3], [20, 16, 1.4, 4.5], [62.3, 78, 1.7, 4], [63.5, 54, 1.3, 2], [68, 25, 1.3, 2], [73.5, 34.5, 1.4, 3], [8, 52, 1.3, 2.4], [44.5, 94.5, 3, 3], [33.5, 81, 1.4, 2], [26.5, 73, 1.3, 3], [30.5, 51, 1.3, 3], [88, 47, 1.2, 2], [51.5, 71, 1, 2], [34, 70, 1, 2]] },
      { q: 'Tap fibers cut **across**.', hint: 'Islands of pink tiles.', yes: 'Smaller and less even than skeletal fibers, and a few show a nucleus dead center.', p: [[[80, 15], [95, 10], [98, 22], [100, 75], [93, 62], [86, 50], [82, 30]], [[60, 46], [69, 50], [69, 68], [62, 66]]] }
    ] },
  disc: { title: 'Intercalated disks', src: ['Muscle_Tissue_Intercalated_Discs_in_Cardiac_Muscle_(41931906281).jpg'], name: 'Cardiac muscle', opts: ['Cardiac muscle', 'Skeletal muscle', 'Smooth muscle', 'Dense regular connective tissue'],
    why: 'An iron stain shows the stripes, the branching fibers and the steps where one cell joins the next.',
    ask: [
      { q: 'Tap an **intercalated disk**.', hint: 'A sharp step straight across a fiber, where dark meets light.', yes: 'It holds desmosomes and fascia adherens for strength, and gap junctions so the beat spreads.', o: [[45, 22, 3.4, 3.4], [64.5, 65, 3, 3], [31, 23, 4, 5]] },
      { q: 'Tap a fiber with clear **striations**.', hint: 'Fine lines across the fiber, like a ladder.', yes: 'Stripes mean sarcomeres. Cardiac and skeletal have them. Smooth does not.', o: [[23.5, 30, 2.8, 10], [47, 30, 3, 8], [29.4, 12, 2.8, 5], [47, 43, 3.5, 8], [92, 66, 2.5, 6], [7.5, 77, 3.5, 6]] }
    ] },
  nerve: { title: 'Peripheral nerve, lengthwise', src: ['Nervous_Tissue_Nerve_Bundle_(27048520767).jpg'], name: 'Peripheral nerve', opts: ['Peripheral nerve', 'Smooth muscle', 'Dense regular connective tissue', 'Skeletal muscle'],
    why: 'Wavy, pale and bubbly. The fat in myelin washed out, which leaves the foamy look. Tendon is solid pink between its nuclei.',
    ask: [
      { q: 'Tap a **Schwann cell** nucleus.', hint: 'A dark, plump oval lying along a fiber.', yes: 'It lies along an axon it wraps. A smooth muscle nucleus looks alike, so check for a pink cell body around it.', o: [[37, 58.5, 1.8, 2], [83.5, 61, 1.8, 2], [66.5, 87, 1.8, 2], [27.5, 61.5, 1.5, 1.6], [47, 77.5, 1.5, 2], [8.5, 95, 1.5, 2], [92.5, 56.5, 1.5, 2], [24, 95, 1.8, 2], [74.5, 93.5, 2, 2], [12, 84.5, 1.8, 1.6], [68.5, 27, 1.5, 2], [56.5, 30, 1.5, 1.5], [12.5, 57, 1.6, 1.6], [39, 36.5, 2, 1.6], [68, 75, 2, 2], [96, 42.5, 1.6, 1.6], [22, 33.5, 1.6, 1.6], [49, 78.5, 1.4, 1.8], [87.5, 75, 1.6, 1.8], [91, 88, 1.6, 1.6], [36.5, 98, 1.6, 1.6]] }
    ] },
  nervex: { title: 'Peripheral nerve, cut across', src: ['Nervous_Tissue_Nerve_Bundle_(40106758860).jpg'], name: 'Peripheral nerve', opts: ['Peripheral nerve', 'White adipose tissue', 'Dorsal root ganglion', 'Eccrine sweat gland'],
    why: 'Hundreds of tiny **circles with a dot**. The dot is an axon. The pale ring is where myelin was. No cell bodies, so it is not a ganglion.',
    ask: [
      { q: 'Tap a place full of **nerve fibers**.', hint: 'Zoom in and look for circle and dot.', yes: 'Each circle is one myelinated fiber. A sweat gland ring is far bigger and its center is empty.', p: [[[45, 2], [81, 0], [84, 20], [83, 45], [79, 65], [71, 90], [67, 100], [0, 100], [0, 0], [45, 0]]], zoom: [50, 11, 57, 20] },
      { q: 'Tap the **perineurium**.', hint: 'The thin deep-pink line facing the bundle.', yes: 'It wraps one bundle and guards what gets in. The bundle shrank, so a white gap opened here.', o: [[87.8, 60, 1.8, 6]], p: [[[85.5, 0], [90, 12], [89.6, 30], [87, 58], [82.5, 85], [75.5, 100], [79.5, 100], [85.5, 86], [89.5, 62], [92, 30], [92.5, 14], [89, 0]]] },
      { q: 'Tap the **epineurium**.', hint: 'The pink tissue between two bundles.', yes: 'It ties the bundles into one nerve and carries vessels. The thin endoneurium wraps each single fiber.', p: [[[93.5, 20], [100, 25], [100, 38], [96, 50], [92, 60], [91, 80], [93, 100], [82, 100], [88, 85], [91, 62]]] }
    ] },
  ganglion: { title: 'Parasympathetic ganglion', src: ['Parasympathetic_Ganglion_(3595785930).jpg', 'Ed Uthman', 'CC BY 2.0'], opts: ['Parasympathetic ganglion', 'Dorsal root ganglion', 'Peripheral nerve', 'Serous gland'],
    why: 'A small island of neuron bodies close to the organ it serves. The satellite ring around each body is patchy, unlike a sensory ganglion.',
    ask: [
      { q: 'Tap a **neuron cell body**.', hint: 'Large purple cell with a round nucleus and a dark dot.', yes: 'Cell bodies outside the brain and cord are what make this a ganglion.', o: [[43.5, 62.5, 4.8, 5.5], [32.5, 33, 3.3, 4], [26.5, 63, 3.8, 4.5], [33.5, 56.5, 4.8, 4.5], [53.5, 79, 4.8, 4], [57, 71, 3.8, 4], [13, 34, 5.5, 5.5], [38, 50, 3.3, 3.5], [25, 76, 3.8, 4], [70, 74, 4.8, 4.5], [15, 56, 5.5, 5.5], [12.5, 46.5, 3.3, 3.5], [35, 74, 3, 3.5], [62, 55, 3.3, 3.5], [75, 67, 3.3, 3.5], [8, 42, 2.5, 4], [18, 46, 2.5, 3], [32, 66, 3, 4], [44, 38, 3.5, 5], [22, 56, 2, 2.5], [48, 74, 3, 3], [28, 13, 2.5, 3]] },
      { q: 'Tap the **nerve fibers** passing by.', hint: 'Wavy pink threads with thin nuclei.', yes: 'The thin nuclei belong to Schwann cells. Fibers bring the signal in and carry it out.', p: [[[40, 12], [50, 10], [60, 25], [95, 35], [96, 55], [75, 55], [62, 42], [45, 25]], [[46, 90], [56, 84], [67, 86], [64, 96], [52, 97]]] }
    ] },
  drg: { title: 'Dorsal root ganglion', src: ['1318b_Dorsal_Root_Ganglion.jpg', 'OpenStax', 'CC BY 4.0'], opts: ['Dorsal root ganglion', 'Parasympathetic ganglion', 'Peripheral nerve', 'Hyaline cartilage'],
    why: 'Packed with large, round, pale neuron bodies and streaks of fibers between them. Sensory neurons are pseudounipolar, so no arms stick out.',
    ask: [
      { q: 'Tap the area packed with **cell bodies**.', hint: 'Round pale balls with a dark rim.', yes: 'Each has a central nucleus and a full ring of small satellite cells. An autonomic cell has an off-center nucleus.', p: [[[8, 2], [55, 2], [90, 20], [96, 45], [60, 45], [48, 95], [14, 95], [6, 60]]] }
    ] },
  thickskin: { title: 'Thick skin', src: ["WVSOM_Meissner's_corpuslce.JPG", 'W. B. Smith', 'CC BY 3.0'], opts: ['Thick skin', 'Thin skin', 'Esophagus lining', 'Transitional epithelium'],
    why: 'A deep slab of keratin with no hair. That means palm, sole or fingertip. The black arrow came with the slide and marks a touch corpuscle.',
    ask: [
      { q: 'Tap the **stratum corneum**.', hint: 'The thick slab on top. No nuclei.', yes: 'Dead, keratin-filled cells. They stop water loss and keep bacteria and fungi out.', p: [[[0, 12], [20, 13], [40, 17], [55, 12], [75, 15], [100, 20], [100, 44], [90, 40], [82, 44], [70, 34], [62, 36], [52, 30.5], [45, 40], [40, 37], [20, 32], [14, 42], [9, 48], [0, 48]]] },
      { q: 'Tap the **stratum granulosum**.', hint: 'The thin, very dark line just under the slab.', yes: 'Its dark granules help make keratin. Its lipids make the skin waterproof.', p: [[[0, 49], [9, 50], [14, 43], [20, 33.5], [41, 38], [45, 44], [48, 35], [52, 31], [61, 36.5], [70, 34], [76, 37], [81, 45], [90, 41], [100, 46], [100, 50.5], [90, 45], [81, 49.5], [75, 41.5], [70, 38.5], [62, 41], [52, 35], [48, 40], [45, 49], [40, 42.5], [20, 37.5], [14, 47], [9, 54], [0, 53.5]]] },
      { q: 'Tap the **stratum basale**.', hint: 'The darkest, most crowded cells at the very bottom of the epidermis.', yes: 'Stem cells divide here and push new cells up. Melanocytes sit here too.', o: [[59, 62, 3, 4], [13, 64, 4, 3], [26.5, 63, 3, 3.5], [82.5, 65, 2, 3.5], [92, 63, 2.5, 3.5], [39, 59, 2, 4], [76, 62, 3, 3.5], [18.5, 58, 2, 4]] },
      { q: 'Tap a **dermal papilla**.', hint: 'A pale finger of dermis poking up between the purple pegs.', yes: 'It grips the epidermis and feeds it, because epithelium has no vessels.', o: [[67, 57, 5.5, 8], [15, 54, 3.5, 8], [52, 47, 6, 12], [34, 53, 2.5, 7], [86, 58, 3.5, 6], [24, 48, 4, 8], [93, 53, 2, 6]] },
      { q: 'Tap the **Meissner corpuscle**.', hint: 'A small stack inside a papilla. Follow the black arrow.', yes: 'Light touch. It sits high in the papilla. The Pacinian corpuscle lies deep.', o: [[51.5, 42.5, 4, 7]] }
    ] },
  pacinian: { title: 'Pacinian corpuscle', src: ['WVSOM_Pacinian_Corpuscle.JPG', 'W. B. Smith', 'CC BY 3.0'], opts: ['Pacinian corpuscle', 'Small artery', 'Eccrine sweat gland', 'Hair follicle'],
    why: 'Thin rings like a cut onion, deep in the skin beside fat. There is no open center, so it is not a vessel.',
    ask: [
      { q: 'Tap a **Pacinian corpuscle**.', hint: 'Large onions. Three sit near the middle.', yes: 'It senses vibration and deep pressure. One nerve ending runs through the core.', o: [[45, 47, 7.5, 15], [28.5, 52, 7, 9], [58.5, 58, 10, 10], [55.5, 36, 3.8, 8]] },
      { q: 'Tap a **sweat gland** cut across.', hint: 'Small dark clusters within the fat.', yes: 'A coiled tube gets cut many times, so you see a cluster of rings.', o: [[46, 24, 6, 7], [11, 22, 5, 8], [70, 14, 8, 11], [89, 10, 5, 5]] },
      { q: 'Tap the **fat** of the hypodermis.', hint: 'The pale honeycomb.', yes: 'Seeing fat tells you how deep you are. Pacinian corpuscles live at this level.', p: [[[22, 2], [39, 2], [41, 10], [48, 10], [56, 18], [51, 20], [40, 18], [39, 28], [30, 28], [18, 28], [14, 14]], [[86, 15], [98, 14], [96, 27], [87, 26]]] }
    ] },
  eccrine: { title: 'Eccrine sweat gland', src: ['Apocrine_et_eccrine.jpg', 'Le-prof-histo', 'CC BY-SA 4.0'], opts: ['Eccrine sweat gland', 'Sebaceous gland', 'Peripheral nerve', 'Mixed (seromucous) gland'],
    why: 'One long coiled tube, sliced again and again. Each slice is a ring of cuboidal cells with a small clear lumen.',
    ask: [
      { q: 'Tap one **slice of the tube**.', hint: 'A purple ring of cells with a white hole.', yes: 'Simple coiled tubular gland. It makes watery sweat to cool you.', o: [[50.5, 41, 5.5, 8], [42, 31, 5, 6], [40, 43, 4.5, 8], [56, 50, 4.5, 6], [64.5, 42, 5, 7], [63, 55, 5.5, 7], [64, 68, 5.5, 6], [65, 82, 5, 11], [60, 19, 4.5, 8], [67, 8, 6, 8], [49.5, 25.5, 3.5, 5], [44, 59, 7, 8], [40, 69, 5.5, 6], [54, 74, 4.5, 7], [50, 91, 9, 8], [64, 95, 5, 5], [69, 51, 3, 6], [67, 24, 6, 5], [72, 14, 4, 7], [69, 62, 4, 5]] },
      { q: 'Tap the **fat** around it.', hint: 'The large empty spaces.', yes: 'The coil sits at the border of dermis and hypodermis.', p: [[[0, 2], [14, 2], [18, 20], [16, 36], [0, 40]], [[0, 42], [20, 42], [22, 60], [20, 75], [28, 99], [0, 99]], [[88, 2], [99, 2], [99, 60], [93, 50]]] }
    ] },
  sebaceous: { title: 'Sebaceous gland', src: ['407_Sebaceous_Glands.jpg', 'OpenStax', 'CC BY 3.0'], opts: ['Sebaceous gland', 'Eccrine sweat gland', 'White adipose tissue', 'Mucous gland'],
    why: 'A pale, foamy lobe pressed against a hair. Every cell is full of oil, with its nucleus still in the middle.',
    ask: [
      { q: 'Tap the **sebaceous gland**.', hint: 'The pale lobe on the right of the hair.', yes: 'The whole cell bursts to release sebum (holocrine). Fat cells differ: one drop, and the nucleus is pushed aside.', p: [[[30, 8], [42, 8], [60, 22], [76, 40], [81, 60], [78, 76], [68, 72], [56, 48], [40, 28]]] },
      { q: 'Tap the **hair shaft**.', hint: 'The golden rod.', yes: 'Dead, packed keratin. It has no cells left.', p: [[[32, 50], [39, 53], [54, 70], [67, 90], [61, 92], [48, 86], [37, 67]]] },
      { q: 'Tap the **root sheath** of the follicle.', hint: 'The purple layers that wrap the hair.', yes: 'A tube of epidermis folded down into the dermis. Seeing a follicle means thin skin.', p: [[[5, 2], [20, 2], [40, 36], [36, 46], [28, 49], [33, 64], [46, 88], [58, 99], [45, 99], [22, 60], [10, 30]]] }
    ] },
  hyaline: { title: 'Hyaline cartilage', src: ['Connective_Tissue_Hyaline_Cartilage_(26989336477).jpg'], opts: ['Hyaline cartilage', 'Elastic cartilage', 'Fibrocartilage', 'White adipose tissue'],
    why: 'A smooth, glassy background with cells in small spaces and no visible fibers. This piece holds the trachea open.',
    ask: [
      { q: 'Tap the **cartilage**.', hint: 'The pale middle.', yes: 'Every cell in it is a chondrocyte in a lacuna. The type II collagen is too fine to see.', p: [[[0, 32], [30, 14], [50, 8], [98, 8], [98, 62], [60, 75], [40, 82], [30, 92], [0, 96]]] },
      { q: 'Tap the **perichondrium**.', hint: 'The deep-pink layer with flat cells, hugging the cartilage.', yes: 'New cartilage is laid down from here. That is appositional growth. Joint cartilage has no perichondrium.', p: [[[0, 10], [26, 0], [40, 0], [20, 12], [0, 27]], [[30, 99], [50, 87], [80, 76], [100, 69.5], [100, 74], [80, 80], [60, 88], [42, 99]]] },
      { q: 'Tap the **lining epithelium**.', hint: 'Tall cells along the lower edge.', yes: 'Airway lining next to hyaline cartilage means trachea or bronchus.', p: [[[55, 92], [80, 81], [100, 75], [100, 88], [80, 94], [70, 99], [50, 99]]] }
    ] },
  fibro: { title: 'Fibrocartilage', src: ['Connective_Tissue_Fibrocartilage_(27988652098).jpg'], opts: ['Fibrocartilage', 'Dense regular connective tissue', 'Hyaline cartilage', 'Smooth muscle'],
    why: 'Strong fibers like a tendon, but the cells are **round** and sit in small spaces. Here the collagen is stained blue.',
    ask: [
      { q: 'Tap a **chondrocyte**.', hint: 'Round and purple, often with a pale halo.', yes: 'The halo is the lacuna. Tendon cells would be thin dark lines instead.', key: 'cells', o: [[27.2, 26.5, 2, 3], [27, 18, 2, 3], [36, 15, 2.2, 3.5], [48.5, 14.5, 2, 3.5], [48.3, 46, 1.8, 3], [59, 40, 1.6, 2.5], [73.5, 51.5, 1.8, 2.5], [85.5, 66, 1.6, 2.5], [60.5, 69, 1.7, 2.5], [93, 67, 2, 3], [55.5, 87, 1.8, 3], [51.5, 88, 1.8, 2.5], [59.5, 79, 1.8, 2.5], [92, 15, 2, 3], [92.3, 25, 2, 3], [77, 14, 1.6, 3.5], [72, 35.5, 2, 2.5], [80, 38, 1.8, 2.5], [66.5, 45, 1.7, 2.5], [81.3, 57.5, 1.8, 2.5], [68.8, 72, 2, 3], [82.5, 81, 1.8, 2.5], [40, 38, 1.8, 2.5], [30.5, 39.5, 1.8, 2.5], [23.5, 54.5, 2, 2.5], [52.5, 70, 2, 2.6], [10, 68, 2, 3], [36.5, 88, 1.9, 2.5], [17, 92, 2, 2.5], [5, 10, 2, 3], [10, 11.5, 2, 3], [12, 18.5, 1.8, 2.5], [7.5, 31.5, 1.8, 2.5], [4.5, 41, 1.8, 2.5], [67, 8, 1.8, 3], [48.5, 2.5, 1.8, 3], [82, 18.5, 2, 2.5], [20, 22, 1.8, 3], [13, 64, 2, 3], [45, 74, 1.8, 2.5], [33.5, 77, 1.8, 2], [31, 86, 1.8, 2.5], [81, 61, 1.5, 2], [1, 65, 1.5, 3], [42, 91, 2, 2.5]] },
      { q: 'Tap the **collagen fibers**.', hint: 'The blue streaks between the cells.', yes: 'Type I collagen gives pulling strength. Discs, menisci and the pubic symphysis need it.', p: [[[0, 0], [100, 0], [100, 100], [0, 100]]], not: 'cells', zoom: [38, 50, 62, 66] }
    ] },
  osteoblast: { title: 'Osteoblasts on bone', src: ['WVSOM_Osteoblast.JPG', 'W. B. Smith', 'CC BY 3.0'], opts: ['Spongy bone with osteoblasts', 'Hyaline cartilage', 'Fibrocartilage', 'Thick skin'], name: 'Spongy bone with osteoblasts',
    why: 'Pink bone with cells trapped inside, and marrow above. The black line came with the slide and points at the building cells.',
    ask: [
      { q: 'Tap the **osteoblasts**.', hint: 'Plump cells in a row on the bone surface.', yes: 'They lay down new bone. When they rest they flatten into bone-lining cells.', o: [[47.6, 43, 5, 3.5], [42.5, 44.5, 3, 3], [53.5, 41.5, 3, 2.5]] },
      { q: 'Tap an **osteocyte** in its lacuna.', hint: 'A cell in a small space inside the pink.', yes: 'It was an osteoblast that walled itself in. It now senses load.', o: [[65, 52, 3.5, 4], [45, 54.5, 3.8, 3], [54.5, 50.5, 2.5, 3], [55.5, 59.5, 3.3, 3], [20.5, 62.5, 3.5, 2.5], [22.5, 75.5, 3, 4.5], [10, 82, 2, 4], [25, 88, 2.4, 3.5], [69, 70, 3.3, 3], [57, 87, 2.5, 4.5], [74.5, 95, 3.3, 3.5], [93, 85.5, 2.8, 4.5], [92, 71, 2.5, 3]] },
      { q: 'Tap the **marrow**.', hint: 'The loose crowd of cells above.', yes: 'Spongy bone always shows struts with marrow between them.', p: [[[0, 2], [58, 2], [52, 25], [44, 36], [20, 38], [0, 30]], [[68, 3], [98, 3], [98, 30], [72, 30]]] }
    ] },
  plate: { title: 'Growth plate', src: ['The_epiphyseal_growth_plate_and_the_chondro-osseous_junction.jpg', 'Khan, Clifton and others', 'CC BY 4.0'], opts: ['Growth plate', 'Articular cartilage', 'Elastic cartilage', 'Stratified squamous epithelium'],
    why: 'Cartilage cells stacked like coins, then swelling. Joint cartilage never does this. The bone end is at the bottom.',
    ask: [
      { q: 'Tap the **zone of proliferation**.', hint: 'Flat cells stacked in columns, near the top.', yes: 'Cells divide here, which pushes the bone longer.', p: [[[0, 2], [98, 2], [98, 42], [80, 40], [50, 36], [30, 33], [0, 36]]] },
      { q: 'Tap the **zone of hypertrophy**.', hint: 'The same columns, lower down, where cells swell.', yes: 'Cells grow large and the matrix around them starts to calcify.', p: [[[0, 46], [40, 44], [98, 50], [98, 68], [70, 66], [50, 65], [30, 70], [0, 76]]] },
      { q: 'Tap where cartilage is **replaced by bone**.', hint: 'The tinted band near the bottom.', yes: 'Vessels move in, cartilage is removed and bone is laid on what is left. This is endochondral ossification.', p: [[[0, 80], [50, 69], [70, 67], [98, 74], [98, 94], [60, 89], [0, 94]]] }
    ] },
  blood: { title: 'Blood smear', src: ['Connective_Tissue_Human_Blood_Leukocyte_Survey_(41854907371).jpg'], opts: ['Blood smear', 'White adipose tissue', 'Hyaline cartilage', 'Serous gland'],
    why: 'Loose cells with no tissue around them. Nearly all are red cells, with no nucleus.',
    ask: [
      { q: 'Tap a **neutrophil**.', hint: 'Look for a nucleus split into lobes.', yes: 'Two to five lobes joined by threads. The most common white cell, and first to arrive in acute inflammation.', o: [[37.5, 24, 2.4, 4], [83.5, 24.5, 2.4, 4], [66, 79.5, 2.4, 4]] }
    ] }
};
// Short name of each part, in the order of ask
const PARTS = {
  columnar: ['Goblet cell', 'Brush border', 'Connective tissue'],
  trachea: ['Epithelium', 'Glands', 'Hyaline cartilage'],
  squamous: ['Basal layer', 'Flat surface cells', 'Papilla cut across'],
  transitional: ['Lumen', 'Umbrella cells', 'Connective tissue'],
  skeletal: ['Nucleus at the edge', 'Striations'],
  cuboidal: ['Cuboidal cells', 'Lumen'],
  mesothelium: ['Nucleus'],
  submandibular: ['Serous unit', 'Mucous unit', 'Duct'],
  dermis: ['Collagen cut across', 'Fibroblast'],
  tendon: ['Collagen bundles', 'Endotenon', 'Fat'],
  reticular: ['Reticular fiber', 'Cells in the net'],
  skeletalx: ['Cut across', 'Cut lengthwise'],
  cardiac: ['Central nucleus', 'Fibers cut across'],
  disc: ['Intercalated disk', 'Striations'],
  nerve: ['Schwann cell nucleus'],
  nervex: ['Nerve fibers', 'Perineurium', 'Epineurium'],
  ganglion: ['Neuron cell body', 'Nerve fibers'],
  drg: ['Cell bodies'],
  thickskin: ['Stratum corneum', 'Stratum granulosum', 'Stratum basale', 'Dermal papilla', 'Meissner corpuscle'],
  pacinian: ['Pacinian corpuscle', 'Sweat gland', 'Fat'],
  eccrine: ['Slice of the tube', 'Fat'],
  sebaceous: ['Sebaceous gland', 'Hair shaft', 'Root sheath'],
  hyaline: ['Cartilage', 'Perichondrium', 'Lining epithelium'],
  fibro: ['Chondrocyte', 'Collagen fibers'],
  osteoblast: ['Osteoblasts', 'Osteocyte', 'Marrow'],
  plate: ['Proliferation', 'Hypertrophy', 'Bone takes over'],
  blood: ['Neutrophil'],
  smooth: ['Small blood vessel', 'Muscle cut lengthwise'],
  fat: ['Fat drop', 'Nucleus'],
  elastic: ['Elastic fibers', 'Collagen'],
  loose: ['Fibroblast nucleus', 'Elastic fiber'],
  neuron: ['Cell body', 'Process', 'Glial cell'],
  bone: ['Central canal', 'Lacuna', 'Canaliculi'],
  elasticcart: ['Chondrocyte', 'Elastic fibers', 'Perichondrium']
};
// Width and height of the sharp file
const SIZE = {mesothelium: [2600, 1466], cuboidal: [2600, 1466], columnar: [2600, 1466], trachea: [2600, 1466], squamous: [2600, 1466], transitional: [2600, 1466], submandibular: [2600, 1950], loose: [2600, 1466], dermis: [2600, 1456], tendon: [2600, 1466], elastic: [2600, 1466], reticular: [2600, 1466], fat: [2600, 1466], blood: [2600, 1466], skeletal: [2600, 1466], skeletalx: [2600, 1466], cardiac: [2600, 1466], disc: [2600, 1466], smooth: [2600, 1466], neuron: [2600, 1466], nerve: [2600, 1466], nervex: [2600, 1466], ganglion: [1434, 1343], drg: [746, 644], thickskin: [2600, 1950], pacinian: [2600, 1950], eccrine: [1240, 1086], sebaceous: [532, 484], hyaline: [2600, 1466], elasticcart: [2600, 1466], fibro: [2600, 1466], bone: [2600, 1466], osteoblast: [2600, 1950], plate: [1248, 926]};
// Slide tray: unit, then slides
export const TRAY = [['02', ['mesothelium', 'cuboidal', 'columnar', 'trachea', 'squamous', 'transitional', 'submandibular']], ['03', ['loose', 'dermis', 'tendon', 'elastic', 'reticular', 'fat', 'blood']], ['04', ['skeletal', 'skeletalx', 'cardiac', 'disc', 'smooth']], ['05', ['neuron', 'nerve', 'nervex', 'ganglion', 'drg']], ['06', ['thickskin', 'pacinian', 'eccrine', 'sebaceous']], ['08', ['hyaline', 'elasticcart', 'fibro', 'bone', 'osteoblast', 'plate']]];
for (const [id, s] of Object.entries(FIND)) {
  const [file, by = 'Berkshire Community College', license = 'CC0'] = s.src || [s.file];
  s.id = id; s.name ||= s.title; s.by = by; s.license = license;
  s.img = `assets/slides/${id}.webp`; s.hi = `assets/slides/hi/${id}.webp`; s.thumb = `assets/slides/t/${id}.webp`; s.link = SRC + file;
  [s.w, s.h] = SIZE[id]; s.ratio = s.w / s.h; s.unit = TRAY.find(t => t[1].includes(id))[0];
  s.ask.forEach((a, i) => { a.n = PARTS[id][i]; });
}
// Which slides belong in which lecture section (~model find_...)
export const FIND_SETS = {
  find_epi1: ['mesothelium', 'cuboidal', 'columnar', 'trachea'], find_epi2: ['squamous', 'transitional'], find_gland: ['submandibular'],
  find_dense: ['dermis', 'tendon'], find_fat: ['fat', 'reticular'], find_ct: ['loose', 'elastic'],
  find_cardiac: ['cardiac', 'disc'], find_muscle: ['smooth', 'skeletal', 'skeletalx'],
  find_neuron: ['neuron'], find_nerve: ['nerve', 'nervex'], find_ganglion: ['ganglion', 'drg'],
  find_skin: ['thickskin'], find_touch: ['pacinian'], find_skingland: ['eccrine', 'sebaceous'],
  find_cart: ['hyaline', 'elasticcart', 'fibro'], find_bonecells: ['osteoblast'], find_bone: ['bone'], find_plate: ['plate']
};
