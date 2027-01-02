// One opening question per lecture. It is answered by the named section (1-based), so the reader has a reason to look for it.
// [question, [options], index of the right option, short reason, section]
export const HOOKS = {
  medu1110: {
    '00': ['One surgeon calls the uterus anterior. Another calls it posterior. Who is right?', ['The first', 'The second', 'Both'], 2, 'Direction words are relative. It is in front of the rectum and behind the bladder.', 1],
    '01': ['A child inhales a peanut. Which lung would you check first?', ['Left', 'Right', 'Either one'], 1, 'The right main bronchus is shorter, wider and more vertical.', 4],
    '02': ['Blood from your gut visits one organ before it goes back to the heart. Which one?', ['Lungs', 'Liver', 'Kidney'], 1, 'The portal route lets the liver store or change what you absorbed.', 5],
    '03': ['Lymph has no heart to pump it. What keeps it moving?', ['Gravity', 'Moving your muscles', 'The spleen'], 1, 'Muscles and nearby arteries squeeze the vessels, and valves stop backflow.', 2],
    '04': ['The right half of the spinal cord is cut. On which side is pain lost below the cut?', ['Right', 'Left', 'Both'], 1, 'Pain fibers cross inside the cord soon after they enter it.', 4],
    '05': ['Why does damaged cartilage heal so poorly?', ['It is too hard', 'It has little or no blood supply', 'You keep using the joint'], 1, 'Repair needs supplies from blood, and most cartilage gets very little.', 3],
    '06': ['A scarred liver can make veins bleed somewhere else. Where?', ['Esophagus', 'Nose', 'Foot'], 0, 'Blood that cannot pass the liver takes a detour through thin esophageal veins.', 7],
    '07': ['Blood pressure drops. Which organ answers by releasing renin?', ['Heart', 'Liver', 'Kidney'], 2, 'The kidney’s JG cells release renin, and blood vessels then tighten.', 2]
  },
  medf1010: {
    L1: ['Why does someone in diabetic ketoacidosis breathe deeply and fast?', ['To get more oxygen', 'To blow off acid as CO₂', 'To cool down'], 1, 'Losing CO₂ pulls H⁺ out of the blood.', 5],
    L2: ['In sickle cell disease, how many amino acids are wrong in each β-globin chain?', ['One', 'About twenty', 'Nearly all'], 0, 'One swap, Glu6 to Val, is enough to make hemoglobin stick together.', 7],
    L3: ['Which everyday substance can treat methanol poisoning?', ['Vinegar', 'Ethanol', 'Sugar water'], 1, 'Ethanol takes the enzyme’s attention, so less methanol turns into poison.', 6],
    L4: ['Muscle is full of glycogen. Why can’t it raise your blood glucose?', ['It lacks one enzyme', 'Its glycogen is a different sugar', 'It is too far from the liver'], 0, 'Without glucose-6-phosphatase, the glucose stays trapped in the muscle.', 4],
    L5: ['Cyanide kills within minutes, even with plenty of oxygen in the blood. Why?', ['It uses up the oxygen', 'Cells cannot use the oxygen', 'It bursts red cells'], 1, 'It blocks complex IV, where electrons are handed to O₂. ATP production stops.', 4],
    L6: ['Statins lower LDL in the blood. What do they make liver cells build more of?', ['Cholesterol', 'Bile', 'LDL receptors'], 2, 'A cell short of cholesterol puts out more receptors to catch LDL.', 4],
    L7: ['Which of these slips straight through a cell membrane?', ['Glucose', 'Oxygen', 'Sodium'], 1, 'It is small and nonpolar. The other two need proteins.', 3],
    L8: ['A lysosomal enzyme loses its address tag. Where does it end up?', ['In the lysosome anyway', 'In the nucleus', 'Outside the cell'], 2, 'With no mannose-6-phosphate tag, it is secreted. That is I-cell disease.', 3],
    L9: ['Cells copy one of the two DNA strands in short pieces. Why?', ['Polymerase builds in only one direction', 'It saves energy', 'That strand is damaged'], 0, 'One strand runs the wrong way at the fork, so it is made in pieces.', 2],
    L10: ['How can one hormone molecule cause a huge response?', ['It copies itself', 'It enters the cell many times', 'Each step switches on many more'], 2, 'This is amplification: one receptor leads to many cAMP, then many targets.', 8],
    L11: ['Part of the stomach is removed. Which vitamin may run out years later?', ['Vitamin C', 'Vitamin B12', 'Vitamin D'], 1, 'The stomach makes intrinsic factor, which B12 needs to be absorbed.', 5],
    L12: ['After a long flight, one leg is swollen, warm and painful. What do you suspect?', ['A pulled muscle', 'A blood clot', 'An allergy'], 1, 'Blood that sits still can clot in a deep vein.', 6]
  }
};
