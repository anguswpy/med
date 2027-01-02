// Guided 3D tours: one stop per 3D view in GUIDED_STEPS (same id, which sets what is on show).
// A beat is [sentence, parts to light up (split with |, '' = whole view), options].
// Options: label, side (1 = the model's left), dir (camera direction), zoom (<1 closer), hide (parts taken away),
//          move (an animation in js/tour.js), trace (groups lit one after another), labelY (height to put the label at, for parts longer than the view).
// ask: [question, parts that count as right, options]. Check after editing: open #anatomy/tour and play the stop.
export const TOURS = {
  terminology: [
    { id: 'term_1', title: 'Anatomical position', beats: [
      ['Every direction word in anatomy assumes this pose: standing, facing you, **palms forward**.', ''],
      ['Palms forward keeps the two forearm bones **side by side**. Turn the palm back and they would cross.', 'radius|ulna', { side: 1, zoom: 0.8 }],
      ['**Superior** means nearer the head. The skull is superior to the breastbone.', 'frontal bone|parietal bone|occipital bone|temporal bone|sphenoid bone|maxilla|mandible|zygomatic bone|nasal bone', { label: 'Skull', zoom: 1.5 }],
      ['**Distal** means further from the trunk. The foot is distal to the knee.', '*metatarsal*|calcaneus|talus', { label: 'Foot', side: 1, zoom: 1.6 }]
    ], ask: ['Tap the bone that is most **superior** here.', 'frontal bone|parietal bone|occipital bone|temporal bone|sphenoid bone', { frame: 'frontal bone|femur' }] },
    { id: 'term_2', title: 'Sagittal plane', beats: [
      ['A **sagittal** plane is a vertical cut that separates left from right.', '', { frame: 'frontal bone|talus', dir: [1.2, 0.2, 1.6] }],
      ['Slide it sideways and it stays sagittal. Exactly in the middle it is called **midsagittal**.', '', { frame: 'frontal bone|talus', dir: [1, 0.2, 1.8], move: 'plane-x' }]
    ], ask: ['Tap a bone the **midsagittal** plane cuts through.', 'body of sternum|manubrium of sternum|xiphoid process|frontal bone|mandible|occipital bone|sacrum|*vertebra*', { dir: [0.5, 0.1, 2], hidePlane: true }] },
    { id: 'term_3', title: 'Coronal plane', beats: [
      ['A **coronal** plane is a vertical cut that separates front from back.', '', { frame: 'frontal bone|talus', dir: [1.6, 0.2, 1.1] }],
      ['Slide it forward and back. The breastbone stays **anterior** and the spine stays **posterior**.', 'body of sternum|vertebra t6', { dir: [1.8, 0.2, 0.7], zoom: 1.6, move: 'plane-z' }]
    ], ask: ['Tap the bone at the front of the chest, **anterior** to the heart.', 'body of sternum', { dir: [0.5, 0.1, 1], frame: 'body of sternum|first rib|tenth rib', hidePlane: true }] },
    { id: 'term_4', title: 'Transverse plane', beats: [
      ['A **transverse** plane is a horizontal cut that separates top from bottom.', '', { frame: 'frontal bone|talus', dir: [0.9, 0.5, 1.6] }],
      ['Slide it up and down. A standard **CT slice** is one of these, viewed from the feet.', '', { frame: 'frontal bone|talus', dir: [0.9, 0.5, 1.6], move: 'plane-y' }]
    ], ask: ['Tap a bone that lies **inferior** to the hip bone.', 'femur|tibia|fibula|patella|talus|calcaneus|*metatarsal*|navicular bone|cuboid bone', { frame: 'frontal bone|talus', dir: [0.2, 0.05, 2], hidePlane: true }] }
  ],
  respiratory: [
    { id: 'resp_g1', title: 'Nose and sinuses', beats: [
      ['The head is cut down the middle, so you are looking at the **nasal cavity** from the side.', ''],
      ['The **septum** divides the cavity into left and right. Its front part is cartilage.', 'nasal septal cartilage'],
      ['The **conchae** are shelves on the outer wall. They swirl the air so it is warmed and moistened.', 'inferior nasal concha bone', { label: 'Inferior concha' }],
      ['Hollow **sinuses** in the skull bones drain into the nose. Two of them are the frontal and the sphenoid.', 'sinus of frontal bone|sinus of sphenoid bone'],
      ['The **soft palate** is the back of the roof of the mouth. It lifts to close off the nose when you swallow.', 'soft palate']
    ], ask: ['Tap the **sphenoid sinus**, the one deep behind the nose.', 'sinus of sphenoid bone', { hint: 'It sits further back than the frontal sinus.' }] },
    { id: 'resp_g2', title: 'The larynx', beats: [
      ['The **larynx** is the voice box. It sits between the throat and the windpipe.', ''],
      ['The **thyroid cartilage** is the big shield at the front: the Adam’s apple.', 'thyroid cartilage'],
      ['Below it is the **cricoid cartilage**, the only complete ring in the airway.', 'cricoid cartilage'],
      ['The **epiglottis** folds down over the opening when you swallow, so food goes past the airway.', 'epiglottis', { move: 'epiglottis', dir: [0.5, 0.15, 0.2] }]
    ], ask: ['Tap the **epiglottis**.', 'epiglottis', { hint: 'It is the leaf-shaped one at the top.' }] },
    { id: 'resp_g3', title: 'Trachea and main bronchi', beats: [
      ['The **trachea** runs down the front of the neck and chest, then splits in two.', 'trachea'],
      ['The **right main bronchus** is wider, shorter and steeper.', 'right main bronchus'],
      ['The **left main bronchus** is narrower and longer, because it passes under the arch of the aorta.', 'left main bronchus'],
      ['Follow something breathed in by accident. It usually falls into the **right** side, the straighter path.', '', { trace: ['trachea', 'right main bronchus', 'intermediate bronchus', 'right inferior lobar bronchus'], flow: 'air' }]
    ], ask: ['Tap the bronchus where a breathed-in peanut is most likely to lodge.', 'right main bronchus|intermediate bronchus|right inferior lobar bronchus', { hint: 'The model faces you, so its right is on your left.' }] },
    { id: 'resp_g4', title: 'Lobes of the lungs', beats: [
      ['The right lung has **three** lobes and the left has **two**. The heart takes up room on the left.', ''],
      ['On the right, the **middle lobe** is the small wedge between the horizontal and oblique fissures.', 'middle lobe of right lung'],
      ['The **lower lobes** reach far up the back. Turn to the back and they fill most of it.', 'inferior lobe of right lung|inferior lobe of left lung', { dir: [-0.15, 0.06, -0.72] }],
      ['The left upper lobe wraps around the heart. Its lower tip is the **lingula**.', 'superior lobe of left lung']
    ], ask: ['Tap the lobe that the left lung does **not** have.', 'middle lobe of right lung'] },
    { id: 'resp_g5', title: 'The diaphragm', beats: [
      ['The **diaphragm** is a dome of muscle that closes off the bottom of the chest.', 'diaphragm'],
      ['When it contracts it **flattens and moves down**. The chest gets taller and air flows in.', 'diaphragm', { move: 'breathe', zoom: 1.3 }],
      ['Its nerve is the **phrenic nerve**, C3, C4 and C5: “3, 4, 5 keep the diaphragm alive”.', 'diaphragm', { dir: [0.4, -0.2, 0.5] }]
    ], ask: ['Tap the chief muscle of breathing in.', 'diaphragm'] },
    { id: 'resp_g6', title: 'Muscles of breathing', beats: [
      ['Watch one breath. The diaphragm moves **down** as the lungs fill, then springs back.', '', { move: 'breathe' }],
      ['The **external intercostals** lift the ribs when you breathe in.', 'external intercostal muscles', { zoom: 0.9 }],
      ['The **internal intercostals** pull the ribs down, but only when you breathe out with force.', 'internal intercostal muscles|innermost intercostal muscles', { label: 'Internal intercostals', zoom: 0.9 }],
      ['Quiet breathing out needs **no muscle**. The lungs simply recoil.', '', { move: 'breathe' }]
    ], ask: ['Tap a muscle that lifts the ribs as you breathe **in**.', 'external intercostal muscles'] },
    { id: 'resp_g7', title: 'One breath in, and the pleura', beats: [
      ['Put the parts together. Follow one breath from the throat down to the **bronchi**.', '', { trace: ['nasopharynx', 'oropharynx', 'laryngopharynx', 'trachea', 'right main bronchus|left main bronchus', '*lobar bronchus*'], flow: 'air' }],
      ['Each lung sits in a thin double bag, the **pleura**. One layer sticks to the lung and the other lines the chest wall.', 'pleura'],
      ['A film of fluid between the layers holds them together, so the lung follows the chest wall **outward**.', '*lobe of right lung*|*lobe of left lung*', { label: 'Lungs', move: 'breathe' }],
      ['If air gets into that gap, the seal breaks and the lung **collapses**. This is a pneumothorax.', '*lobe of left lung*', { label: 'Left lung' }]
    ], ask: ['Tap the tube that air enters **after** the larynx.', 'trachea', { hint: 'It is the single tube before the split.' }] }
  ],
  cardiovascular: [
    { id: 'cv_g1', title: 'Chambers and great vessels', beats: [
      ['This is the heart from the front. Watch it beat: **atria first, then ventricles**.', '', { move: 'heart' }],
      ['The **right atrium** receives used blood from the whole body.', 'right atrium'],
      ['The **right ventricle** pushes it to the lungs. It forms most of the front of the heart.', 'right ventricle'],
      ['The **left atrium** hides at the back. Blood comes here from the lungs.', 'left atrium', { dir: [-0.12, 0.06, -0.44] }],
      ['The **left ventricle** has the thickest wall, because it pumps to the whole body.', 'left ventricle', { dir: [0.35, 0.02, 0.3] }]
    ], ask: ['Tap the chamber that pumps blood to the **lungs**.', 'right ventricle', { hint: 'It faces you, at the front of the heart.' }] },
    { id: 'cv_g1b', title: 'Inside: the valves', beats: [
      ['The heart is cut open here, beating in slow motion. **Blue** is used blood on the right side. **Red** is fresh blood on the left.', '', { move: 'valves' }],
      ['The **tricuspid valve** lets blood from the right atrium into the right ventricle. It has three cusps.', 'anterior cusp of tricuspid valve|septal cusp of tricuspid valve|inferior cusp of tricuspid valve', { label: 'Tricuspid valve', below: true, move: 'valves', zoom: 1.5 }],
      ['The **mitral valve** does the same job on the left. It has only two cusps.', 'anterior cusp of mitral valve|posterior cusp of mitral valve', { label: 'Mitral valve', below: true, move: 'valves', zoom: 1.5, dir: [0.3, 0.1, 0.45] }],
      ['**Papillary muscles** hold the edges of these two valves by cords. They pull tight so the cusps cannot flip backwards.', '*papillary*', { label: 'Papillary muscles', move: 'valves' }],
      ['The **pulmonary valve** guards the way out to the lungs. Its three cusps need no cords.', 'anterior semilunar leaflet of pulmonary valve|left semilunar leaflet of pulmonary valve|right semilunar leaflet of pulmonary valve', { label: 'Pulmonary valve', below: true, move: 'valves', zoom: 1.5, dir: [0.06, 0.3, 0.4] }],
      ['Behind it is the **aortic valve**, the way out to the body.', 'left coronary leaflet|right coronary leaflet|non-coronary leaflet', { label: 'Aortic valve', below: true, move: 'valves', zoom: 1.5, dir: [0.06, 0.3, 0.4], only: 'left', hide: ['right ventricle', '*papillary muscle of right ventricle*', 'pulmonary trunk', '*pulmonary valve*'] }],
      ['The ventricles squeeze. Pressure shuts the two inflow valves: “**lub**”. Then the outflow valves open and blood leaves.', '', { move: 'valves', loop: [0.4, 0.78] }],
      ['The ventricles relax. Blood falls back, fills the outflow cusps and shuts them: “**dup**”. The inflow valves open again.', '', { move: 'valves', loop: [0.72, 0.99] }]
    ], ask: ['Tap a **papillary muscle**.', '*papillary*', { move: 'valves', hint: 'Look for a finger of muscle inside a ventricle.' }] },
    { id: 'cv_g2', title: 'Coronary vessels', beats: [
      ['The heart muscle has its own supply. The **coronary arteries** leave the aorta first of all.', '', { }],
      ['The **right coronary artery** runs in the groove between the right atrium and ventricle.', 'right coronary artery'],
      ['The **left coronary artery** is short. It soon splits in two.', 'left coronary artery'],
      ['One branch runs down the front between the ventricles: the **LAD**.', 'anterior interventricular artery', { label: 'LAD' }],
      ['The other, the **circumflex**, curves round to the back.', 'circumflex artery of heart', { dir: [0.4, 0.04, -0.15] }],
      ['Used blood collects in the **coronary sinus** at the back and empties into the right atrium.', 'coronary sinus', { dir: [-0.05, 0.02, -0.4] }]
    ], ask: ['Tap the **LAD**, running down the front between the ventricles.', 'anterior interventricular artery|septal branches of anterior interventricular artery', { frame: 'right ventricle|left ventricle' }] },
    { id: 'cv_g3', title: 'The aorta', beats: [
      ['Follow the blood: **ascending aorta, arch, thoracic aorta, abdominal aorta**.', '', { trace: ['ascending aorta', 'aortic arch', 'thoracic aorta', 'abdominal aorta'], flow: 'blood' }],
      ['First branch of the arch: the **brachiocephalic trunk**. It feeds the right arm and right side of the head.', 'brachiocephalic trunk'],
      ['Second: the **left common carotid**, to the left side of the head.', 'left common carotid artery'],
      ['Third: the **left subclavian**, to the left arm.', 'left subclavian artery'],
      ['At L4 the abdominal aorta ends by splitting into the **common iliac arteries**.', 'common iliac artery', { zoom: 1.2 }]
    ], ask: ['Tap the **first** branch of the aortic arch.', 'brachiocephalic trunk', { frame: 'aortic arch|brachiocephalic trunk|left subclavian artery', hint: 'It is on the model’s right, which is your left.' }] },
    { id: 'cv_g4', title: 'Portal vein', beats: [
      ['Blood from the gut does not go straight to the heart. It visits the **liver** first.', ''],
      ['The **superior mesenteric vein** brings blood from the small intestine.', 'superior mesenteric vein', { flow: 'blood', path: ['superior mesenteric vein', 'hepatic portal vein'] }],
      ['The **splenic vein** joins it from the left.', 'splenic vein', { flow: 'blood', path: ['splenic vein', 'hepatic portal vein'] }],
      ['Together they form the **hepatic portal vein**, which enters the liver.', 'hepatic portal vein'],
      ['After the liver, **hepatic veins** drain into the IVC and on to the heart.', '', { trace: ['superior mesenteric vein|splenic vein', 'hepatic portal vein', 'hepatic veins', 'inferior vena cava (thoracic part)|inferior vena cava (abdominal part)'], flow: 'blood', path: ['superior mesenteric vein', 'hepatic portal vein', 'hepatic veins', 'inferior vena cava (thoracic part)'] }]
    ], ask: ['Tap the **splenic vein**.', 'splenic vein', { frame: 'hepatic portal vein|splenic vein|superior mesenteric vein' }] },
    { id: 'cv_g5', title: 'The lung circuit', beats: [
      ['**Blue** carries used blood to the lungs. **Red** brings fresh blood back.', ''],
      ['Follow one loop: right ventricle, **pulmonary trunk**, lungs, **pulmonary veins**, left atrium.', '', { trace: ['right ventricle', 'pulmonary trunk', 'right pulmonary artery|left pulmonary artery', '*pulmonary vein*', 'left atrium'], flow: 'blood' }],
      ['The **pulmonary arteries** are the odd ones: arteries that carry blood low in oxygen.', 'right pulmonary artery|left pulmonary artery'],
      ['The **pulmonary veins** carry blood rich in oxygen. Artery means away from the heart, not red.', '*pulmonary vein*', { label: 'Pulmonary veins', dir: [-0.1, 0.05, -0.5] }]
    ], ask: ['Tap a vessel carrying blood **low** in oxygen.', 'pulmonary trunk|right pulmonary artery|left pulmonary artery|bifurcation of pulmonary trunk'] },
    { id: 'cv_g6', title: 'Veins back to the heart', beats: [
      ['Two big veins return blood to the right atrium: one from above, one from below.', ''],
      ['The **superior vena cava** drains the head, neck, arms and chest.', 'superior vena cava', { flow: 'blood', path: ['superior vena cava'] }],
      ['The **inferior vena cava** drains everything below the diaphragm.', 'inferior vena cava (abdominal part)|inferior vena cava (thoracic part)', { label: 'Inferior vena cava', flow: 'blood', path: ['inferior vena cava (abdominal part)', 'inferior vena cava (thoracic part)'] }],
      ['The **azygos vein** climbs beside the spine and links the two. It is the detour if the IVC is blocked.', 'azygos vein', { dir: [-0.4, 0.05, -0.5] }]
    ], ask: ['Tap the vein that drains the **legs and abdomen** into the heart.', 'inferior vena cava (abdominal part)|inferior vena cava (thoracic part)'] },
    { id: 'cv_g7', title: 'Arteries of the limbs', beats: [
      ['One artery runs down each limb and **changes its name** as it crosses each landmark.', ''],
      ['Arm: **subclavian, axillary, brachial**, then it splits into radial and ulnar.', '', { side: 1, zoom: 0.75, frame: 'humerus|radius', trace: ['left subclavian artery', 'axillary artery', 'brachial artery', 'radial artery|ulnar artery'], flow: 'blood' }],
      ['Leg: external iliac, **femoral, popliteal**, then the tibial arteries.', '', { side: 1, zoom: 0.75, frame: 'femur|tibia', trace: ['external iliac artery', 'femoral artery', 'popliteal artery', 'anterior tibial artery|posterior tibial artery'], flow: 'blood' }],
      ['The **popliteal artery** lies behind the knee. Look from the back.', 'popliteal artery', { side: 1, dir: [0.2, 0.05, -1], zoom: 1.3 }]
    ], ask: ['Tap the **brachial artery**, where blood pressure is measured.', 'brachial artery|deep brachial artery', { zoom: 0.7, frame: 'humerus|radius', side: 1 }] },
    { id: 'cv_g8', title: 'Arteries and veins together', beats: [
      ['Arteries (red) and veins (blue) usually travel **side by side**.', ''],
      ['In the thigh the **femoral artery and vein** run together down to the knee.', 'femoral artery|femoral vein', { side: 1 }],
      ['Some veins run alone under the skin. The **great saphenous vein** climbs the inner leg.', 'great saphenous vein', { side: 1 }]
    ], ask: ['Tap the **great saphenous vein**.', 'great saphenous vein', { zoom: 0.7, frame: 'femur|tibia', side: 1, hint: 'It is the long blue line on the inner leg.' }] },
    { id: 'cv_g9', title: 'Behind the heart', beats: [
      ['Now you are **behind** the heart, looking forward.', ''],
      ['The **left atrium** forms the back of the heart, with the pulmonary veins entering it.', 'left atrium|*pulmonary vein*', { label: 'Left atrium' }],
      ['The **esophagus** runs right behind it. An enlarged left atrium can press on it.', 'oesophagus', { zoom: 0.8 }],
      ['The **thoracic aorta** passes down beside them.', 'thoracic aorta', { zoom: 0.8 }]
    ], ask: ['Tap the food pipe that lies against the left atrium.', 'oesophagus'] },
    { id: 'cv_g10', title: 'One full lap of blood', beats: [
      ['Put the circuit together. Follow blood **out to the leg and back**, then to the lungs.', '', { trace: ['left ventricle', 'ascending aorta|aortic arch|thoracic aorta|abdominal aorta', 'common iliac artery|external iliac artery|femoral artery', 'femoral vein|external iliac vein|common iliac vein', '*inferior vena cava*', 'right atrium', 'right ventricle', 'pulmonary trunk|right pulmonary artery|left pulmonary artery', '*pulmonary vein*', 'left atrium'], flow: 'blood', side: 1, path: ['left ventricle', 'ascending aorta', 'aortic arch', 'thoracic aorta', 'abdominal aorta', 'common iliac artery', 'external iliac artery', 'femoral artery', 'femoral vein', 'external iliac vein', 'common iliac vein', 'inferior vena cava (abdominal part)', 'inferior vena cava (thoracic part)', 'right atrium', 'right ventricle', 'pulmonary trunk', 'left pulmonary artery'] }],
      ['**Systemic circuit**: left ventricle to the body and back to the right atrium. It needs the higher pressure.', 'left ventricle|ascending aorta|aortic arch|thoracic aorta|abdominal aorta', { label: 'Left ventricle and aorta' }],
      ['**Pulmonary circuit**: right ventricle to the lungs and back to the left atrium. It is short, so the pressure is low.', 'right ventricle|pulmonary trunk|right pulmonary artery|left pulmonary artery', { label: 'Right ventricle and pulmonary arteries' }]
    ], ask: ['Tap the chamber where the **systemic** circuit starts.', 'left ventricle', { frame: 'left ventricle|right ventricle|aortic arch', dir: [0.3, 0.03, 0.5], hint: 'It has the thickest wall.' }] }
  ],
  lymphatic: [
    { id: 'lymph_g1', title: 'Thoracic duct', beats: [
      ['Follow the lymph: from the **cisterna chyli** up the **thoracic duct** to the left side of the neck.', '', { trace: ['sup:cisterna_chyli', 'sup:thoracic_duct'], flow: 'lymph' }],
      ['The **cisterna chyli** is a small sac at L1 to L2. Lymph from the legs and gut collects here.', 'sup:cisterna_chyli', { label: 'Cisterna chyli', zoom: 2 }],
      ['The **thoracic duct** drains about three quarters of the body into the veins at the left of the neck.', 'sup:thoracic_duct', { label: 'Thoracic duct' }]
    ], ask: ['Tap the **thoracic duct**.', 'sup:thoracic_duct'] },
    { id: 'lymph_g2', title: 'Right lymphatic duct', beats: [
      ['The **right lymphatic duct** is only about 1 cm long.', 'sup:right_lymphatic_duct', { label: 'Right lymphatic duct', zoom: 1.6 }],
      ['It drains just the **right upper quarter**: right head and neck, right arm, right chest.', 'sup:right_lymphatic_duct', { label: 'Right lymphatic duct', zoom: 3 }],
      ['Everything else goes to the **thoracic duct** on the other side.', 'sup:thoracic_duct', { label: 'Thoracic duct' }]
    ], ask: ['Tap the duct that drains the **right arm**.', 'sup:right_lymphatic_duct', { frame: 'sup:right_lymphatic_duct|sup:thymus' }] },
    { id: 'lymph_g3', title: 'Spleen and thymus', beats: [
      ['Two lymphoid organs: one filters **blood**, the other trains **T cells**.', ''],
      ['The **spleen** hides under the left ribs, 9 to 11. It filters blood.', 'sup:spleen', { label: 'Spleen' }],
      ['The **thymus** sits behind the top of the breastbone. It shrinks after puberty.', 'sup:thymus', { label: 'Thymus' }]
    ], ask: ['Tap the organ where **T cells mature**.', 'sup:thymus'] },
    { id: 'lymph_g4', title: 'Tonsils and node groups', beats: [
      ['A **ring of tonsils** guards the entrance to the throat.', 'sup:tonsils', { label: 'Tonsils', zoom: 1.6 }],
      ['**Lymph nodes** gather in groups at the neck, armpit and groin, where the limbs and head join the trunk.', 'sup:lymph_nodes', { label: 'Lymph nodes' }]
    ], ask: ['Tap a group of **lymph nodes**.', 'sup:lymph_nodes'] },
    { id: 'lymph_g5', title: 'Lymph rejoins the blood', beats: [
      ['All lymph ends up back in the **veins at the root of the neck**.', ''],
      ['The **internal jugular** comes down from the head and the **subclavian** comes in from the arm.', 'internal jugular vein|*subclavian vein*', { label: 'Jugular and subclavian veins' }],
      ['The corner where they meet is the **venous angle**. The thoracic duct opens into the left one.', 'sup:thoracic_duct', { label: 'Thoracic duct', frame: 'left brachiocephalic vein|left subclavian vein', zoom: 1.2 }],
      ['From there, follow the lymph in the blood: brachiocephalic vein, **superior vena cava**, right atrium.', '', { trace: ['sup:thoracic_duct', 'left brachiocephalic vein', 'superior vena cava', 'right atrium'], frame: 'superior vena cava|internal jugular vein', flow: 'lymph' }]
    ], ask: ['Tap a vein that forms a **venous angle**.', 'internal jugular vein|*subclavian vein*', { hint: 'One comes from the head and one from the arm.' }] },
    { id: 'lymph_g6', title: 'The spleen and its neighbors', beats: [
      ['The **spleen** is the largest lymphoid organ, about 12 cm long. It filters blood, not lymph.', 'sup:spleen', { label: 'Spleen' }],
      ['Blood arrives in the wavy **splenic artery**, which runs along the top of the pancreas.', 'splenic artery', { hide: ['stomach'] }],
      ['Blood leaves in the **splenic vein**, which joins the portal vein to the liver.', '', { hide: ['stomach', 'pancreas'], trace: ['splenic artery', 'sup:spleen', 'splenic vein', 'hepatic portal vein'], flow: 'blood' }],
      ['Its inner side touches the **stomach, left kidney, tail of the pancreas** and the bend of the colon.', 'stomach|kidney|pancreas|descending colon', { side: 1, label: 'Neighbors', dir: [-0.15, 0.1, -0.5], frame: 'stomach|sup:spleen|kidney' }]
    ], ask: ['Tap the **spleen**.', 'sup:spleen', { hint: 'It is at the upper left of the abdomen, which is on your right.' }] }
  ],
  nervous: [
    { id: 'ns_g1', title: 'Lobes of the brain', beats: [
      ['Each color is one **lobe**. Learn one main job for each.', ''],
      ['**Frontal lobe**: planning, speech and movement. Its last fold, the precentral gyrus, moves the body.', 'precentral gyrus', { label: 'Precentral gyrus (motor)' }],
      ['**Parietal lobe**: touch. Its first fold, the postcentral gyrus, feels the body.', 'postcentral gyrus', { label: 'Postcentral gyrus (touch)' }],
      ['**Temporal lobe**: hearing, language and memory. It lies beside the ear.', '*temporal gyrus*', { label: 'Temporal lobe' }],
      ['**Occipital lobe**: vision, at the very back.', '*occipital gyrus*|lateral occipital gyrus (middle occipital gyrus)|inferior occipital gyrus and sulcus', { label: 'Occipital lobe', dir: [0.3, 0.05, -0.3] }],
      ['The **cerebellum** underneath keeps movement smooth and balanced.', '*semilunar lobule*|biventral lobule|*quadrangular lobule*|gracile lobule|tonsil of cerebellum', { label: 'Cerebellum', dir: [0.25, -0.08, -0.35] }]
    ], ask: ['Tap the fold that controls **movement**.', 'precentral gyrus|precentral sulcus (superior part)|precentral sulcus (inferior part)', { hint: 'It is the last fold of the frontal lobe, just in front of the touch fold.' }] },
    { id: 'ns_g2', title: 'Inside the brain', beats: [
      ['The brain is cut down the middle, so you are looking at its **inner face**.', ''],
      ['The **corpus callosum** is the bridge of fibers joining left and right halves.', 'corpus callosum'],
      ['The **thalamus** is the relay station. Almost all sensation stops here on its way up.', 'thalamus'],
      ['The **hypothalamus** sits just below it and controls temperature, hunger and hormones.', 'hypothalamus']
    ], ask: ['Tap the **thalamus**.', 'thalamus', { hint: 'It is the egg shape under the bridge.' }] },
    { id: 'ns_g3', title: 'Deep nuclei and memory', beats: [
      ['The outer brain is removed. What is left are the **deep nuclei**.', ''],
      ['The **caudate** curves like a letter C.', 'caudate nucleus'],
      ['The **putamen** is the outer shell beside it.', 'putamen'],
      ['The **globus pallidus** is tucked inside the putamen. All three help start and smooth movement.', 'globus pallidus', { hide: ['putamen'] }],
      ['The **hippocampus** lies lower down in the temporal lobe. It forms new memories.', 'hippocampus']
    ], ask: ['Tap the structure that forms new **memories**.', 'hippocampus', { dir: [0.35, -0.12, 0.15] }] },
    { id: 'ns_g4', title: 'Brainstem', beats: [
      ['Follow the brainstem from top to bottom: **midbrain, pons, medulla**.', '', { trace: ['midbrain', 'pons', 'medulla oblongata'] }],
      ['The **midbrain** is the short top part. Eye movements start here.', 'midbrain'],
      ['The **pons** is the bulge in the middle.', 'pons'],
      ['The **medulla** controls breathing and heartbeat, then becomes the spinal cord.', 'medulla oblongata'],
      ['The thin **aqueduct** carries brain fluid from the third to the fourth ventricle. If it blocks, fluid builds up.', 'aqueduct of midbrain|fourth ventricle', { zoom: 1.1 }]
    ], ask: ['Tap the **pons**.', 'pons', { hint: 'Look for the bulge.' }] },
    { id: 'ns_g5', title: 'Nerves of the body', beats: [
      ['Nerves leave the spine, then join and split in networks called **plexuses**.', ''],
      ['The **sympathetic trunk** is a chain beside the spine. It drives fight or flight.', 'sympathetic trunk|ganglia of sympathetic trunk', { label: 'Sympathetic trunk', frame: 'vertebra t3|vertebra t8', dir: [0.5, 0.05, 0.8], hide: ['*spinal cord*', '*fasciculus*', '*tract'] }],
      ['The **brachial plexus**, C5 to T1, supplies the arm.', '*brachial plexus*', { label: 'Brachial plexus', side: 1, zoom: 1.3 }],
      ['The **sciatic nerve** is the thickest nerve. It runs down the back of the thigh.', 'sciatic nerve', { dir: [-0.2, 0.05, -0.9], side: 1 }]
    ], ask: ['Tap the thickest nerve in the body.', 'sciatic nerve', { dir: [-0.15, 0.05, -1], frame: 'hip bone|femur' }] },
    { id: 'ns_g6', title: 'Circle of Willis', beats: [
      ['You are looking up at the **base of the brain**. Its arteries join in a ring.', ''],
      ['The **internal carotids** bring blood to the front of the ring.', 'internal carotid artery', { frame: 'basilar artery|*middle cerebral artery*' }],
      ['The two vertebral arteries join as the **basilar artery**, which feeds the back.', 'basilar artery|vertebral artery', { zoom: 0.8 }],
      ['Small **communicating arteries** close the ring. If one side blocks, blood can go round.', 'anterior communicating artery|posterior communicating artery', { zoom: 1.4 }],
      ['The **middle cerebral artery** runs out to the side of the brain. It is the one most often blocked in a stroke.', '*middle cerebral artery*', { label: 'Middle cerebral artery' }]
    ], ask: ['Tap the **basilar artery**, the single trunk at the back.', 'basilar artery', { frame: 'posterior cerebral artery|basilar artery' }] },
    { id: 'ns_g7', title: 'Spinal cord and roots', beats: [
      ['The **spinal cord** runs inside the spine and ends at about L1 to L2.', '', { }],
      ['Below that, loose roots hang down like a horse’s tail: the **cauda equina**.', 'cauda equina', { zoom: 1.2 }],
      ['**Posterior roots** carry feeling in.', 'posterior root of spinal nerve', { frame: 'vertebra c5|vertebra t1', zoom: 0.8, dir: [-0.35, 0.1, -0.6] }],
      ['The swelling on each posterior root is the **spinal ganglion**. The cell bodies of the feeling nerves sit here.', 'spinal ganglion', { frame: 'vertebra c5|vertebra t1', zoom: 0.8, dir: [-0.35, 0.1, -0.6] }],
      ['**Anterior roots** carry movement out.', 'anterior root of spinal nerve', { frame: 'vertebra c5|vertebra t1', zoom: 0.8, dir: [0.35, 0.1, 0.6] }]
    ], ask: ['Tap a **spinal ganglion**.', 'spinal ganglion', { frame: 'vertebra c5|vertebra t1', zoom: 0.8, dir: [-0.35, 0.1, -0.6], hint: 'Look for the small swellings beside the cord.' }] },
    { id: 'ns_g8', title: 'Cranial nerves', beats: [
      ['**Twelve pairs** of nerves leave the brain itself, not the spinal cord.', ''],
      ['The **optic nerve (II)** carries sight.', 'optic nerve (ii)', { zoom: 1.8 }],
      ['The **vagus nerve (X)** wanders furthest: down the neck to the chest and most of the abdomen.', 'vagus nerve (x)'],
      ['The vagus is the main **rest and digest** nerve. It slows the heart.', 'vagus nerve (x)', { zoom: 1.2 }]
    ], ask: ['Tap the **vagus nerve**.', 'vagus nerve (x)'] },
    { id: 'ns_g9', title: 'Two long nerves', beats: [
      ['Two nerves that cross several regions of the body.', ''],
      ['The **vagus** starts in the medulla and travels down through the neck and chest.', 'vagus nerve (x)', { flow: 'signal', path: ['vagus nerve (x)'] }],
      ['The **sciatic** starts low in the spine and passes behind the hip and thigh.', 'sciatic nerve', { dir: [-0.2, 0.05, -1], flow: 'signal', path: ['sciatic nerve'] }]
    ], ask: ['Tap the nerve that starts in the **brainstem**.', 'vagus nerve (x)', { frame: 'vagus nerve (x)' }] },
    { id: 'ns_g10', title: 'Brain fluid', beats: [
      ['The brain is hollow in the middle. These linked chambers, the **ventricles**, hold cerebrospinal fluid.', ''],
      ['The **choroid plexus** makes the fluid, all day long.', 'choroid plexus'],
      ['There is one **lateral ventricle** in each half of the brain.', 'lateral ventricle'],
      ['Follow the fluid: lateral, **third ventricle**, aqueduct, **fourth ventricle**. Then it leaves to surround the brain.', '', { trace: ['lateral ventricle', 'third ventricle', 'aqueduct of midbrain', 'fourth ventricle'], flow: 'csf' }],
      ['The **aqueduct** is the narrowest part. Block it and the chambers above swell: hydrocephalus.', 'aqueduct of midbrain', { zoom: 0.5 }]
    ], ask: ['Tap the chamber just **behind the pons**.', 'fourth ventricle', { frame: 'third ventricle|fourth ventricle', hint: 'It is the lowest of the four.' }] },
    { id: 'ns_g11', title: 'Brain coverings and drainage', beats: [
      ['Three coverings wrap the brain. From outside in: **dura, arachnoid, pia**. Here you see the folds of the dura.', '', { frame: 'falx cerebri' }],
      ['The **falx cerebri** hangs down between the left and right halves.', 'falx cerebri'],
      ['The **tentorium** is a tent over the cerebellum.', 'tentorium cerebelli'],
      ['Used blood collects in channels in the dura. Follow it: **superior sagittal, transverse, sigmoid**, then the jugular vein.', '', { trace: ['superior sagittal sinus', 'transverse sinus', 'sigmoid sinus', 'internal jugular vein'], frame: 'superior sagittal sinus|sigmoid sinus', flow: 'blood' }],
      ['The **cavernous sinus** sits on each side of the pituitary. Infection from the face can spread here.', 'cavernous sinus', { dir: [0.3, 0.45, 0.3] }]
    ], ask: ['Tap the sinus that runs along the **top** of the brain.', 'superior sagittal sinus', { frame: 'superior sagittal sinus|sigmoid sinus' }] },
    { id: 'ns_g12', title: 'Three pathways in the cord', beats: [
      ['This is a piece of spinal cord. Each color is a **tract**, a bundle that carries one kind of signal.', '', { frame: 'vertebra c6', zoom: 0.36 }],
      ['At the back, the **dorsal columns** carry fine touch and body position **up**. They cross in the brainstem.', 'gracile fasciculus|cuneate fasciculus', { label: 'Dorsal columns', frame: 'vertebra c6', zoom: 0.36, labelY: 0.625, flow: 'signal', path: ['gracile fasciculus|cuneate fasciculus'], rise: true, beads: 0.3 }],
      ['The **spinothalamic tract** carries pain and temperature **up**. It crosses at once, in the cord.', 'lateral spinothalamic tract|anterior spinothalamic tract', { label: 'Spinothalamic tract', frame: 'vertebra c6', zoom: 0.36, labelY: 0.625, flow: 'signal', path: ['lateral spinothalamic tract|anterior spinothalamic tract'], rise: true, beads: 0.3 }],
      ['The **corticospinal tract** carries movement commands **down**. Most of it has already crossed in the brainstem.', 'lateral corticospinal tract', { label: 'Corticospinal tract', frame: 'vertebra c6', zoom: 0.36, labelY: 0.625, flow: 'signal', path: ['lateral corticospinal tract'], beads: 0.3 }],
      ['So damage to one side of the cord dulls touch and movement on the **same** side, and pain on the **opposite** side.', '', { frame: 'vertebra c6', zoom: 0.36 }]
    ], ask: ['Tap the tract for **fine touch**.', 'gracile fasciculus|cuneate fasciculus', { frame: 'vertebra c6', zoom: 0.36, hint: 'It fills the back of the cord.' }] },
    { id: 'ns_g13', title: 'Nerves of the arm', beats: [
      ['Roots **C5 to T1** mix in the brachial plexus, then leave as the nerves of the arm.', '*brachial plexus*', { label: 'Brachial plexus', side: 1 }],
      ['The **axillary nerve** wraps round the top of the humerus to the deltoid. A dislocated shoulder can injure it.', 'axillary nerve', { side: 1, dir: [0.3, 0.05, -0.6], zoom: 0.5 }],
      ['The **radial nerve** winds behind the humerus and straightens the elbow, wrist and fingers. Injure it and the wrist drops.', 'radial nerve', { side: 1, dir: [0.35, 0.05, -0.7], frame: 'humerus', zoom: 0.8 }],
      ['The **ulnar nerve** passes behind the inner elbow. This is the “funny bone”.', '*ulnar nerve*', { side: 1, label: 'Ulnar nerve', frame: 'humerus|ulna', zoom: 0.62, dir: [-0.35, 0.05, 0.7] }],
      ['The **median nerve** runs down the middle and through the wrist to the thumb side of the hand.', '*median nerve*', { side: 1, label: 'Median nerve', frame: 'humerus|ulna', zoom: 0.62 }]
    ], ask: ['From behind, tap the nerve whose injury makes the **wrist drop**.', 'radial nerve', { side: 1, dir: [0.35, 0.05, -0.7], frame: 'humerus', zoom: 0.8, hint: 'It crosses the back of the humerus.' }] }
  ],
  musculoskeletal: [
    { id: 'msk_g1', title: 'The central skeleton', beats: [
      ['The **axial skeleton** is the central line: skull, spine, ribs and breastbone.', ''],
      ['The **sternum** has three parts from top to bottom: manubrium, body, xiphoid process.', 'manubrium of sternum|body of sternum|xiphoid process', { zoom: 1.2 }],
      ['**Twelve pairs** of ribs wrap round from the spine to protect the heart and lungs.', 'first rib|second rib|third rib|fourth rib|fifth rib|sixth rib|seventh rib|eighth rib|ninth rib|tenth rib|eleventh rib|twelfth rib', { label: 'Ribs' }],
      ['The **sacrum** is five fused vertebrae. It passes your weight to the hips.', 'sacrum', { dir: [-0.2, 0.05, -1], zoom: 1.8 }]
    ], ask: ['Tap the **manubrium**, the top part of the sternum.', 'manubrium of sternum', { frame: 'first rib|tenth rib' }] },
    { id: 'msk_g6', title: 'The spine', beats: [
      ['Count the spine from the top: **7 cervical, 12 thoracic, 5 lumbar**, then sacrum and coccyx.', '', { trace: ['atlas (c1)|axis (c2)|vertebra c3|vertebra c4|vertebra c5|vertebra c6|vertebra c7', '*vertebra t*', '*vertebra l*', 'sacrum', 'coccyx'] }],
      ['From the side it has **four curves**. Neck and low back curve forward; chest and sacrum curve back.', '', { dir: [1, 0.02, 0] }],
      ['C1, the **atlas**, holds up the skull. You nod here.', 'atlas (c1)', { zoom: 1.6 }],
      ['C2, the **axis**, has a peg that the atlas turns around. You shake your head here.', 'axis (c2)', { zoom: 1.6 }],
      ['**Lumbar** vertebrae are the biggest, because they carry the most weight.', '*vertebra l*', { label: 'Lumbar vertebrae' }]
    ], ask: ['Tap a **lumbar** vertebra.', 'vertebra l1|vertebra l2|vertebra l3|vertebra l4|vertebra l5', { dir: [1, 0.02, 0.3] }] },
    { id: 'msk_g2', title: 'Shoulder and rotator cuff', beats: [
      ['The shoulder is a ball in a shallow socket, so it moves a lot and is held by **muscles**.', '', { move: 'shoulder' }],
      ['**Supraspinatus** runs over the top. It starts lifting the arm.', 'supraspinatus muscle', { side: 1, dir: [0.3, 0.45, -0.4] }],
      ['**Infraspinatus** covers the back of the shoulder blade. It turns the arm outward.', 'infraspinatus muscle', { side: 1, dir: [0.15, 0.05, -0.6] }],
      ['**Teres minor** lies just below it and also turns the arm outward.', 'teres minor muscle', { side: 1, dir: [0.15, 0.05, -0.6], zoom: 1.2 }],
      ['**Subscapularis** is on the front of the blade, against the ribs. It turns the arm inward.', 'subscapularis muscle', { side: 1, dir: [-0.3, 0.05, 0.6] }]
    ], ask: ['You are behind the shoulder. Tap **infraspinatus**.', 'infraspinatus muscle', { side: 1, dir: [0.15, 0.1, -0.6], frame: 'scapula' }] },
    { id: 'msk_g7', title: 'Muscles of the arm', beats: [
      ['Muscles work in **pairs**. The front bends the elbow and the back straightens it.', 'humerus|radius|ulna', { move: 'elbow', frame: 'humerus|radius', side: 1, label: 'Elbow', dir: [0.75, 0.05, 0.55] }],
      ['**Biceps and brachialis**, in front, bend the elbow. Their nerve is the musculocutaneous.', 'long head of biceps brachii|short head of biceps brachii|brachialis muscle', { side: 1, label: 'Flexors' }],
      ['**Triceps**, behind, straightens it. Its nerve is the radial.', 'long head of triceps brachii|lateral head of triceps brachii|medial head of triceps brachii', { side: 1, dir: [0.4, 0.05, -0.7], label: 'Triceps' }],
      ['**Deltoid** caps the shoulder and lifts the arm sideways. Its nerve is the axillary.', 'acromial part of deltoid muscle|clavicular part of deltoid muscle|scapular spinal part of deltoid muscle', { side: 1, label: 'Deltoid' }]
    ], ask: ['Tap a muscle that **bends** the elbow.', 'long head of biceps brachii|short head of biceps brachii|brachialis muscle', { side: 1, frame: 'humerus', dir: [0.15, 0.05, 0.8] }] },
    { id: 'msk_g3', title: 'Wrist and hand', beats: [
      ['Eight small **carpal bones** make the wrist. Here is the left hand, palm forward.', 'scaphoid bone|lunate bone|triquetrum bone|pisiform bone|trapezium bone|trapezoid bone|capitate bone|hamate bone', { side: 1, label: 'Carpal bones', zoom: 1.2 }],
      ['The **scaphoid**, on the thumb side, is the one most often broken in a fall.', 'scaphoid bone', { side: 1, zoom: 1.3 }],
      ['The **median nerve** runs through the carpal tunnel. Pressed there, the thumb side of the hand tingles.', '*median nerve*', { side: 1, label: 'Median nerve', frame: 'scaphoid bone|third metacarpal bone' }],
      ['The **ulnar nerve** passes on the little finger side, outside the tunnel.', '*ulnar nerve*', { side: 1, label: 'Ulnar nerve', frame: 'scaphoid bone|third metacarpal bone' }]
    ], ask: ['Tap the **scaphoid**.', 'scaphoid bone', { side: 1, frame: 'scaphoid bone|hamate bone|second metacarpal bone', dir: [0.05, 0, 0.6], hint: 'Thumb side, in the row nearest the forearm.' }] },
    { id: 'msk_g5', title: 'The knee', beats: [
      ['Watch the knee bend. The shin bone swings round the end of the thigh bone.', '', { move: 'knee', side: 1, frame: 'patella', zoom: 4 }],
      ['The **femur** is the thigh bone above.', 'femur', { side: 1 }],
      ['The **tibia** is the shin bone. It carries the weight.', 'tibia', { side: 1 }],
      ['The **patella** sits inside the quadriceps tendon and gives it better leverage.', 'patella', { side: 1, zoom: 2 }]
    ], ask: ['Tap the **patella**.', 'patella', { side: 1, frame: 'patella', zoom: 3.5 }] },
    { id: 'msk_g8', title: 'Muscles of the leg', beats: [
      ['The thigh and leg are packed in **compartments**. Each has its own job and nerve.', ''],
      ['**Quadriceps**, in front, straighten the knee. Femoral nerve.', 'rectus femoris muscle|vastus lateralis muscle|vastus medialis muscle|vastus intermedius muscle', { side: 1, label: 'Quadriceps' }],
      ['**Hamstrings**, behind, bend the knee. Sciatic nerve.', 'long head of biceps femoris|short head of biceps femoris|semitendinosus muscle|semimembranosus muscle', { side: 1, label: 'Hamstrings', dir: [0.2, 0.05, -1] }],
      ['**Tibialis anterior**, beside the shin, pulls the foot up. Deep fibular nerve.', 'tibialis anterior muscle', { side: 1 }],
      ['**Gastrocnemius and soleus**, the calf, push the foot down. Tibial nerve.', 'medial head of gastrocnemius|lateral head of gastrocnemius|soleus muscle', { side: 1, label: 'Calf', dir: [0.2, 0.05, -1] }]
    ], ask: ['Tap the muscle that pulls the **foot up**.', 'tibialis anterior muscle', { side: 1, frame: 'tibia' }] },
    { id: 'msk_g4', title: 'Nerves of the leg', beats: [
      ['Three nerves reach the thigh, one for each **compartment**.', '', { frame: 'hip bone|femur' }],
      ['**Femoral nerve**: front of the thigh.', 'femoral nerve', { side: 1, zoom: 1.3 }],
      ['**Obturator nerve**: inner thigh.', 'obturator nerve', { side: 1, zoom: 1.3 }],
      ['**Sciatic nerve**: back of the thigh. It splits into the tibial and common fibular.', '', { side: 1, dir: [-0.2, 0.05, -1], frame: 'femur|tibia', trace: ['sciatic nerve', 'tibial nerve|common fibular nerve'], flow: 'signal' }],
      ['The **common fibular nerve** wraps round the outer knee, close to the skin. Injure it and the foot drops.', 'common fibular nerve', { side: 1, dir: [0.8, 0.05, -0.3], zoom: 2 }]
    ], ask: ['Tap the nerve for the **front** of the thigh.', 'femoral nerve|anterior cutaneous branches of femoral nerve', { side: 1, frame: 'hip bone', dir: [0.1, 0.05, 1] }] },
    { id: 'msk_g9', title: 'Joint types', beats: [
      ['Joints are sorted by **what joins the bones**. That decides how far they move.', '', { frame: 'frontal bone|hip bone' }],
      ['**Fibrous**: the skull bones are stitched together by sutures. They do not move.', 'parietal bone|frontal bone|occipital bone|temporal bone', { label: 'Sutures', dir: [0.5, 0.15, 0.3] }],
      ['**Fibrocartilaginous**: a disc sits between two vertebrae. Each joint gives a little.', 'vertebra l1|vertebra l2|vertebra l3|vertebra l4|vertebra l5', { label: 'Lumbar spine', dir: [0.5, 0.05, 0.3] }],
      ['**Synovial**: a fluid-filled space lets the bones glide. The shoulder moves most of all.', '', { side: 1, move: 'shoulder', frame: 'scapula|humerus', zoom: 1.3 }],
      ['The **knee** is synovial too. Menisci and cruciate ligaments inside it keep it steady.', '', { side: 1, move: 'knee', frame: 'patella', zoom: 5, dir: [1, 0.05, 0.25] }]
    ], ask: ['Tap a bone joined to its neighbors by **sutures**.', 'parietal bone|frontal bone|occipital bone|temporal bone|sphenoid bone', { frame: 'frontal bone|hip bone' }] }
  ],
  digestive: [
    { id: 'dig_g7', title: 'The gut at a glance', beats: [
      ['Follow food after the stomach: **duodenum, jejunum, colon**. The ileum is not separate in this model.', '', { trace: ['stomach', 'duodenum', 'jejunum', 'ascending colon', 'transverse colon', 'descending colon', 'sigmoid colon'], flow: 'food', beads: 0.55 }],
      ['The **duodenum** is the short first loop. Bile and pancreatic juice enter here.', 'duodenum'],
      ['The **jejunum** is coiled in the middle. Most absorption happens in the small intestine.', 'jejunum'],
      ['The **colon** frames it like a picture frame and takes back water.', 'ascending colon|transverse colon|descending colon|sigmoid colon', { label: 'Colon' }]
    ], ask: ['Tap the part that frames the small intestine.', 'ascending colon|transverse colon|descending colon|sigmoid colon|mesocolic taenia|free taenia|omental taenia|mesocolon'] },
    { id: 'dig_g9', title: 'Front and back organs', beats: [
      ['Some organs hang in the **peritoneum** at the front. Others are stuck to the **back wall**.', ''],
      ['From the side, see how far back the **pancreas and duodenum** sit.', 'pancreas|duodenum', { dir: [1, 0.05, 0.05] }],
      ['The **kidneys** lie against the back wall too: retroperitoneal.', 'kidney', { dir: [1, 0.1, 0.3] }],
      ['The **stomach and liver** lie in front, wrapped in peritoneum.', 'stomach|liver']
    ], ask: ['Tap a **retroperitoneal** organ.', 'pancreas|duodenum|kidney|abdominal aorta|inferior vena cava (abdominal part)'] },
    { id: 'dig_g1', title: 'Mouth and salivary glands', beats: [
      ['Three pairs of **salivary glands** empty into the mouth.', ''],
      ['The **parotid** is the largest, in front of the ear. The facial nerve passes through it.', 'parotid gland', { side: 1 }],
      ['The **submandibular** sits under the jaw and makes most of your resting saliva.', 'submandibular gland', { side: 1 }],
      ['The **sublingual** lies under the tongue.', 'sublingual gland', { side: 1 }]
    ], ask: ['Tap the gland that swells in **mumps**, in front of the ear.', 'parotid gland|(accessory parotid gland)', { side: 1, frame: 'mandible' , dir: [0.5, 0.05, 0.3] }] },
    { id: 'dig_g6', title: 'Pharynx and swallowing', beats: [
      ['The **pharynx** is one tube with three floors.', ''],
      ['**Nasopharynx**: behind the nose. Air only.', 'nasopharynx'],
      ['**Oropharynx**: behind the mouth. Air and food.', 'oropharynx'],
      ['**Laryngopharynx**: behind the voice box. It leads to the esophagus.', 'laryngopharynx'],
      ['Follow one swallow. The **constrictor muscles** squeeze from top to bottom.', '', { dir: [0.3, 0.03, -0.45], trace: ['superior pharyngeal constrictor', 'middle pharyngeal constrictor', 'inferior pharyngeal constrictor'], wave: ['oropharynx', 'laryngopharynx'], waveAs: { ms: 3600, ball: '#ffd79a' } }]
    ], ask: ['Tap the part that carries **air only**.', 'nasopharynx', { dir: [0.45, 0.05, 0.1] }] },
    { id: 'dig_g2', title: 'Esophagus and stomach', beats: [
      ['The **esophagus** squeezes food down and passes through the diaphragm at T10.', 'oesophagus', { wave: ['oesophagus'], waveAs: { ball: '#ffd79a', deep: 0.5 } }],
      ['The **stomach** is a J-shaped bag. It churns food with acid.', 'stomach', { wave: ['stomach'], waveAs: { ms: 7000, waves: 2, deep: 0.16 } }],
      ['Follow the food: esophagus, stomach, then the **pylorus** lets a little at a time into the duodenum.', '', { trace: ['oesophagus', 'stomach', 'duodenum'], flow: 'food' }]
    ], ask: ['Tap the tube that food enters **after** the stomach.', 'duodenum', { frame: 'stomach|duodenum' }] },
    { id: 'dig_g3', title: 'Liver and gallbladder', beats: [
      ['The **liver** fills the upper right of the abdomen. It makes bile.', '*segment of liver*|liver', { label: 'Liver' }],
      ['The **gallbladder** hangs under it and stores bile.', 'gallbladder', { dir: [0.1, -0.35, 0.45], zoom: 1.6 }],
      ['The **bile duct** carries bile to the duodenum.', 'bile duct', { hide: ['liver', '*segment of liver*'], zoom: 1.4 }],
      ['After a fatty meal, bile flows **gallbladder, bile duct, duodenum**.', '', { hide: ['liver', '*segment of liver*'], frame: 'gallbladder|duodenum', trace: ['gallbladder', 'bile duct', 'duodenum'], flow: 'bile', move: 'gallbladder' }]
    ], ask: ['The liver is removed. Tap the organ that **stores bile**.', 'gallbladder', { hide: ['liver', '*segment of liver*'], frame: 'gallbladder|duodenum|pancreas' }] },
    { id: 'dig_g8', title: 'Arteries of the gut', beats: [
      ['Three single arteries leave the front of the aorta, one for each part of the **gut**.', '', { trace: ['coeliac trunk', 'superior mesenteric artery', 'inferior mesenteric artery'], flow: 'blood', path: ['coeliac trunk|superior mesenteric artery|inferior mesenteric artery'] }],
      ['**Celiac trunk**, T12: foregut. Stomach, liver, spleen.', 'coeliac trunk|splenic artery|common hepatic artery|left gastric artery', { label: 'Celiac trunk', zoom: 1.1 }],
      ['**Superior mesenteric**, L1: midgut. Small intestine and first part of the colon.', 'superior mesenteric artery'],
      ['**Inferior mesenteric**, L3: hindgut. The rest of the colon.', 'inferior mesenteric artery']
    ], ask: ['Tap the artery of the **midgut**.', 'superior mesenteric artery', { hint: 'It is the middle one of the three.' }] },
    { id: 'dig_g4', title: 'Pancreas and duodenum', beats: [
      ['The **head of the pancreas** sits in the C-shaped curve of the duodenum.', ''],
      ['The **pancreas** makes digestive juice, and hormones such as insulin.', 'pancreas'],
      ['The **pancreatic duct** runs along its length.', 'pancreatic duct', { hide: ['pancreas'] }],
      ['It opens into the **duodenum** together with the bile duct.', 'duodenum|bile duct|pancreatic duct', { hide: ['pancreas'] }]
    ], ask: ['Tap the organ that makes **insulin**.', 'pancreas|pancreatic duct'] },
    { id: 'dig_g5', title: 'Large intestine', beats: [
      ['Follow the large intestine: **up, across, down**, then an S-bend.', '', { hide: ['jejunum', 'stomach', 'duodenum', 'pancreas'], frame: 'ascending colon|descending colon|sigmoid colon', trace: ['ascending colon', 'transverse colon', 'descending colon', 'sigmoid colon'], flow: 'food' }],
      ['The **appendix** hangs from the start, at the lower right.', 'vermiform appendix', { hide: ['jejunum'], zoom: 2.2 }],
      ['Three bands of muscle, the **taeniae coli**, run along it and gather it into pouches.', 'free taenia|omental taenia|mesocolic taenia', { label: 'Taeniae coli', hide: ['jejunum', 'stomach'] }]
    ], ask: ['Tap the **appendix**.', 'vermiform appendix', { hide: ['jejunum'], frame: 'vermiform appendix|ascending colon', hint: 'The model’s right is on your left. Look at the bottom of the ascending colon.' }] },
    { id: 'dig_g10', title: 'Through the diaphragm', beats: [
      ['The **diaphragm** separates chest from abdomen. Three big tubes have to get past it.', 'diaphragm'],
      ['**T8**: the inferior vena cava. It is the highest of the three.', 'inferior vena cava (thoracic part)|inferior vena cava (abdominal part)', { label: 'Inferior vena cava, T8' }],
      ['**T10**: the esophagus. A loop of the right crus helps keep stomach acid down.', 'oesophagus', { label: 'Esophagus, T10' }],
      ['**T12**: the aorta. It slips behind the diaphragm, so a contraction does not squeeze it.', 'thoracic aorta|abdominal aorta', { label: 'Aorta, T12', dir: [0.4, 0.05, -0.5] }],
      ['To remember the order, count the letters in **vena cava (8), oesophagus (10) and aortic hiatus (12)**.', 'inferior vena cava (thoracic part)|oesophagus|thoracic aorta', { label: 'T8, T10, T12' }]
    ], ask: ['Tap the tube that passes at **T10**.', 'oesophagus', { hint: 'It carries food.' }] },
    { id: 'dig_g11', title: 'Aorta branches in order', beats: [
      ['Follow the branches of the abdominal aorta from **top to bottom**.', '', { trace: ['inferior phrenic artery', 'coeliac trunk', 'superior mesenteric artery', 'left renal artery|right renal artery', 'left testicular artery|right testicular artery', 'inferior mesenteric artery'], frame: 'abdominal aorta', zoom: 1.25 }],
      ['The **single** branches, at the front, feed the gut: celiac, superior mesenteric, inferior mesenteric.', 'coeliac trunk|superior mesenteric artery|inferior mesenteric artery', { label: 'Single branches' }],
      ['The **paired** branches feed paired organs: diaphragm, kidneys, testes or ovaries.', 'inferior phrenic artery|left renal artery|right renal artery|left testicular artery|right testicular artery', { label: 'Paired branches', frame: 'abdominal aorta', zoom: 1.25 }]
    ], ask: ['Tap a **renal** artery.', 'left renal artery|right renal artery', { frame: 'abdominal aorta', hint: 'They leave the aorta sideways, just below the superior mesenteric.' }] }
  ],
  urogenital: [
    { id: 'ug_g1', title: 'Kidneys and their vessels', beats: [
      ['The **kidneys** lie high on the back wall. The right one is slightly lower because of the liver.', 'kidney'],
      ['The **renal arteries** come straight off the aorta.', 'left renal artery|right renal artery|anterior branch of renal artery|posterior branch of renal artery', { label: 'Renal arteries' }],
      ['The **renal veins** drain to the IVC. The left one is longer and crosses in front of the aorta.', 'left renal vein|right renal vein'],
      ['Urine collects in the **renal pelvis**, the funnel on the inner side.', 'renal pelvis', { dir: [-0.1, 0.05, -0.5] }],
      ['The **suprarenal glands** sit on top. They make hormones, not urine.', 'suprarenal gland']
    ], ask: ['Tap a gland that makes **hormones**.', 'suprarenal gland', { frame: 'kidney|suprarenal gland' }] },
    { id: 'ug_g2', title: 'Ureters and stones', beats: [
      ['Follow the urine: kidney, **ureter**, bladder, urethra.', '', { trace: ['kidney', 'renal pelvis', 'ureter', 'urinary bladder', 'urethra'], flow: 'urine' }],
      ['Stones stick at three narrow points. First: where the **renal pelvis** meets the ureter.', 'renal pelvis', { side: 1, zoom: 2 }],
      ['Second: where the ureter crosses the **common iliac artery** at the pelvic brim.', 'common iliac artery', { zoom: 1.3 }],
      ['Third, and narrowest: where it enters the **bladder** wall.', 'urinary bladder', { dir: [-0.2, 0.15, -0.5], zoom: 1.4 }],
      ['The ureter does not just drip. Its wall **squeezes in waves** that push urine down, even when you lie flat.', 'ureter', { wave: ['ureter'], waveAs: { ms: 3600, waves: 2, deep: 0.5 }, zoom: 0.8 }],
      ['The **bladder** stretches as it fills. Then its muscle wall squeezes while the outlet opens.', 'urinary bladder', { move: 'bladder', zoom: 1.7 }]
    ], ask: ['Tap a **ureter**.', 'ureter', { hint: 'It is the long thin tube.' }] },
    { id: 'ug_g3', title: 'Male tract', beats: [
      ['Follow the sperm: **testis, epididymis, ductus deferens**, then the urethra.', '', { trace: ['testis', 'epididymis', 'ductus deferens', 'ejaculatory duct|prostate', 'urethra'], flow: 'sperm' }],
      ['Sperm are made in the **testis** and mature in the **epididymis** on its back.', 'testis|epididymis', { side: 1, zoom: 1.6, dir: [0.5, 0.05, 0.1] }],
      ['The **ductus deferens** climbs over the pelvic bone and behind the bladder.', 'ductus deferens'],
      ['The **prostate** surrounds the urethra just below the bladder. When it enlarges, urine flow weakens.', 'prostate', { zoom: 1.6 }]
    ], ask: ['Tap the gland that **surrounds the urethra**.', 'prostate', { frame: 'urinary bladder|prostate', dir: [0.3, -0.05, 0.45] }] },
    { id: 'ug_g5', title: 'Inguinal canal', beats: [
      ['The **inguinal canal** is a slanting tunnel through the lower abdominal wall.', ''],
      ['Its floor is the **inguinal ligament**, from hip to pubis.', 'inguinal ligament', { side: 1 }],
      ['In the male the **ductus deferens** passes through it, inside the spermatic cord.', 'ductus deferens', { side: 1 }],
      ['The **ilio-inguinal nerve** runs through it too. The tunnel is a weak spot where hernias form.', 'ilio-inguinal nerve', { side: 1 }]
    ], ask: ['Tap the **inguinal ligament**.', 'inguinal ligament', { side: 1, frame: 'inguinal ligament' , zoom: 1.5 }] },
    { id: 'ug_g4', title: 'Female tract', beats: [
      ['The **uterus** sits between the bladder in front and the rectum behind.', 'sup:uterus', { label: 'Uterus', zoom: 1.5 }],
      ['It normally leans **forward** over the bladder. View it from the side.', 'sup:uterus|urinary bladder', { label: 'Uterus over bladder', dir: [1, 0.05, 0.05] }],
      ['The **bladder** is in front, so a growing uterus presses on it.', 'urinary bladder']
    ], ask: ['Tap the **uterus**.', 'sup:uterus', { frame: 'sup:uterus|urinary bladder', dir: [0.6, 0.35, 0.3] }] },
    { id: 'ug_g6', title: 'Pelvic floor', beats: [
      ['The **pelvic floor** is a hammock of muscle across the bottom of the pelvis.', '', { dir: [0.25, 0.45, 0.45] }],
      ['Most of it is **levator ani**. Its front part is pubococcygeus.', 'pubococcygeus muscle'],
      ['Behind that is **iliococcygeus**, also part of levator ani.', 'iliococcygeus muscle'],
      ['**Coccygeus** closes the gap at the back.', 'coccygeus muscle', { dir: [-0.15, 0.2, -0.5] }]
    ], ask: ['Tap any part of **levator ani**.', 'pubococcygeus muscle|iliococcygeus muscle|pubo-analis muscle|tendinous arch of levator ani', { dir: [0.2, 0.5, 0.35] }] },
    { id: 'ug_g7', title: 'Male glands and urethra', beats: [
      ['Sperm are only a small part of semen. **Glands** behind and below the bladder add the fluid.', ''],
      ['The **seminal glands**, behind the bladder, add most of it. Their fluid contains fructose, fuel for the sperm.', 'seminal gland', { dir: [0.3, 0.1, -0.5] }],
      ['The **prostate** adds more where the ducts meet the urethra.', 'prostate'],
      ['The **urethra** then runs through the corpus spongiosum, which keeps it open.', 'corpus spongiosum of penis', { label: 'Corpus spongiosum' }],
      ['The two **corpora cavernosa** above it fill with blood in an erection.', 'corpus cavernosum of penis', { label: 'Corpora cavernosa' }]
    ], ask: ['Tap a gland that lies **behind the bladder**.', 'seminal gland', { dir: [0.3, 0.1, -0.5], frame: 'urinary bladder|prostate' }] }
  ]
};

export const TOUR_COVERS = { terminology: 'term_1', respiratory: 'resp_g4', cardiovascular: 'cv_g1', lymphatic: 'lymph_g1', nervous: 'ns_g1', musculoskeletal: 'msk_g1', digestive: 'dig_g7', urogenital: 'ug_g1' };
// Lecture unit for each system
export const TOUR_UNITS = { terminology: '00', respiratory: '01', cardiovascular: '02', lymphatic: '03', nervous: '04', musculoskeletal: '05', digestive: '06', urogenital: '07' };
