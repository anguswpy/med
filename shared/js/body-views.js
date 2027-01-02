// 3D views of the MEDU1110 body used in other courses. Each group sits in one lecture section (~body id).
// Fields match the guided steps in medu1110/data/medu1110-curriculum.js. Stills: scripts/build-3d-stills.mjs.
const RED = '#E5484D', GOLD = '#E0A030', BLUE = '#4C8DF0', GREEN = '#3FA37A', VIOLET = '#9A78E0';
const RIBS = ['*rib*', '*costal cartilage*', 'body of sternum', 'manubrium of sternum', 'clavicle'];
const SPINE = ['*vertebra*'];

// beat = [from, to] of one heartbeat (0 to 1), played in slow motion by medu1110/js/heart-steps.js. tags = names beside the valves.
const IN = { tri: 'Tricuspid', mit: 'Mitral' }, OUT = { pul: 'Pulmonary', aor: 'Aortic (behind)' };
export const BODY_VIEWS = {
  heart: [
    { id: 'hb_fill', title: '1. Fill', beat: [0, 0.46], tags: IN, say: 'The ventricles are relaxed, so their pressure is lowest. Blood pushes the <strong>inflow (AV) valves</strong> open and falls in. Most filling happens on its own. The atria only add a <strong>last top-up</strong> at the end.' },
    { id: 'hb_lub', title: '2. Lub', beat: [0.45, 0.56], tags: IN, say: 'The ventricles start to squeeze. Pressure jumps above the atria and slams the inflow valves shut: <strong>S1, “lub”</strong>. The outflow valves are not open yet, so for a moment <strong>all four are shut</strong>. Pressure rises, volume stays the same.' },
    { id: 'hb_eject', title: '3. Eject', beat: [0.55, 0.8], tags: OUT, say: 'Ventricular pressure passes the pressure in the arteries. The <strong>outflow valves</strong> open and blood leaves: right side to the lungs, left side to the body. About half the blood stays behind.' },
    { id: 'hb_dup', title: '4. Dup', beat: [0.78, 0.97], tags: OUT, say: 'The ventricles relax. Blood tries to fall back, fills the cups of the outflow valves and shuts them: <strong>S2, “dup”</strong>. All four are shut again until ventricular pressure drops below the atria. Then filling restarts.' },
    { id: 'hb_all', title: 'Whole beat', beat: [0, 1], tags: {}, say: 'Blue is the right side, red is the left. Both sides do the same thing at the same time. Before each valve moves, ask: <strong>which side of it has the higher pressure now?</strong>' }
  ],
  pulse: [
    { id: 'pulse_apex', title: 'Apex', say: 'The tip of the left ventricle points down and to the left, behind the <strong>5th intercostal space</strong>. Here you listen to the heart itself, so no beat is missed.',
      layers: ['skeleton', 'cardiovascular'], showOnlyFromLayer: { cardiovascular: ['left ventricle', 'right ventricle', 'left atrium', 'right atrium'] }, context: { skeleton: RIBS }, solidKeys: ['fifth rib', 'sixth rib'], pinAt: { 'fifth rib': 0.03, 'sixth rib': 0.03 },
      colorGroups: [{ keys: ['left ventricle'], color: RED }, { keys: ['fifth rib'], color: GOLD }, { keys: ['sixth rib'], color: GOLD }],
      focusKeys: ['left ventricle'], labelKeys: ['left ventricle', 'fifth rib', 'sixth rib'], pinNames: { 'left ventricle': 'Left ventricle', 'fifth rib': '5th rib', 'sixth rib': '6th rib' }, cameraSide: 1, cameraKeys: ['left ventricle', 'body of sternum', 'clavicle'], cameraOffset: [0.06, 0.02, 0.6] },
    { id: 'pulse_arm', title: 'Arm: brachial, radial', say: 'One vessel, two sites. The <strong>brachial</strong> artery lies on the inner side of the elbow crease, where the blood pressure cuff listens. The <strong>radial</strong> artery runs down the thumb side to the wrist. Its partner, the ulnar artery, is purple.',
      layers: ['skeleton', 'cardiovascular'], showOnlyFromLayer: { cardiovascular: ['brachial artery', 'radial artery', 'ulnar artery'] }, context: { skeleton: ['humerus', 'radius', 'ulna', '*metacarpal*', '*phalanx*', 'scaphoid bone', 'lunate bone', 'capitate bone', 'hamate bone', 'triquetrum bone', 'trapezium bone', 'trapezoid bone'] },
      colorGroups: [{ keys: ['ulnar artery'], color: VIOLET }],
      focusKeys: ['brachial artery', 'radial artery'], labelKeys: ['brachial artery', 'radial artery'], pinNames: { 'brachial artery': 'Feel brachial here', 'radial artery': 'Feel radial here' }, pinAt: { 'brachial artery': 0.06, 'radial artery': 0.06 }, cameraSide: 1, cameraKeys: ['brachial artery', 'radial artery', 'lunate bone'], cameraOffset: [0.05, 0.02, 0.6], zoom: 1.2 },
    { id: 'pulse_neck', title: 'Neck: carotid', say: 'The <strong>carotid</strong> runs beside the windpipe, under the edge of the big neck muscle. Slide your fingers from the Adam’s apple into the groove next to it. This is the pulse you check in an adult who has collapsed.',
      layers: ['skeleton', 'cardiovascular', 'visceral', 'muscular'], showOnlyFromLayer: { cardiovascular: ['right common carotid artery', 'left common carotid artery', 'internal carotid artery', 'external carotid artery'], visceral: ['trachea'], skeleton: ['thyroid cartilage', 'cricoid cartilage'] }, context: { skeleton: ['mandible', 'clavicle', 'manubrium of sternum', '*cervical*'], muscular: ['sternocleidomastoid muscle'] },
      colorGroups: [{ keys: ['thyroid cartilage', 'cricoid cartilage'], color: GOLD }],
      focusKeys: ['right common carotid artery', 'left common carotid artery'], pinAt: { 'left common carotid artery': 0.9 }, labelKeys: ['left common carotid artery', 'thyroid cartilage'], pinNames: { 'left common carotid artery': 'Feel carotid here', 'thyroid cartilage': 'Adam’s apple' }, cameraKeys: ['mandible', 'manubrium of sternum'], cameraOffset: [0.25, 0.02, 0.5] },
    { id: 'pulse_leg', title: 'Leg: femoral, popliteal', say: 'The <strong>femoral</strong> artery crosses the middle of the groin. It then passes behind the knee and becomes the <strong>popliteal</strong>, which is deep and hard to feel.',
      layers: ['skeleton', 'cardiovascular'], showOnlyFromLayer: { cardiovascular: ['femoral artery', 'popliteal artery'] }, context: { skeleton: ['femur', 'hip bone', 'patella', 'tibia', 'fibula', 'sacrum'] },
      focusKeys: ['femoral artery', 'popliteal artery'], pinNames: { 'femoral artery': 'Feel femoral here', 'popliteal artery': 'Popliteal, behind the knee' }, pinAt: { 'femoral artery': 0.95, 'popliteal artery': 0.5 }, cameraSide: 1, cameraKeys: ['femoral artery', 'popliteal artery'], cameraOffset: [-0.42, 0.02, 0.5], zoom: 1.15 },
    { id: 'pulse_foot', title: 'Foot', say: 'Two places to check blood flow to the foot: <strong>dorsalis pedis</strong> on top, and <strong>posterior tibial</strong> behind the inner ankle bone.',
      layers: ['skeleton', 'cardiovascular'], showOnlyFromLayer: { cardiovascular: ['dorsalis pedis artery', 'posterior tibial artery'] }, context: { skeleton: ['tibia', 'fibula', 'talus', 'calcaneus', 'navicular bone', 'cuboid bone', '*cuneiform*', '*metatarsal*', '*phalanx*'] },
      focusKeys: ['dorsalis pedis artery', 'posterior tibial artery'], pinAt: { 'posterior tibial artery': 0.1 }, cameraSide: 1, cameraKeys: ['dorsalis pedis artery', 'talus', 'calcaneus'], cameraOffset: [-0.5, 0.25, 0.42], zoom: 1.2 }
  ],
  cpr: [
    { id: 'cpr_front', title: 'Where to press', say: 'The heart lies behind the <strong>lower half of the breastbone</strong>, not far out on the left. That is why your hands go in the middle.',
      layers: ['skeleton', 'cardiovascular'], showOnlyFromLayer: { cardiovascular: ['left ventricle', 'right ventricle', 'left atrium', 'right atrium'], skeleton: ['body of sternum'] }, context: { skeleton: ['*rib*', '*costal cartilage*', 'manubrium of sternum', 'clavicle'] },
      colorGroups: [{ keys: ['left ventricle', 'right ventricle', 'left atrium', 'right atrium'], color: RED }, { keys: ['body of sternum'], color: GOLD }],
      focusKeys: ['body of sternum'], labelKeys: ['body of sternum', 'left ventricle'], pinNames: { 'body of sternum': 'Press here', 'left ventricle': 'Heart' }, pinAt: { 'body of sternum': 0.25 }, cameraKeys: ['body of sternum', 'clavicle', 'left ventricle'], cameraOffset: [0.16, 0.02, 0.6] },
    { id: 'cpr_side', title: 'From the side', say: 'The heart sits between two hard things: the <strong>breastbone</strong> in front and the <strong>spine</strong> behind. Pushing down 5–6 cm squeezes blood out. Letting the chest come all the way up lets the heart fill again.',
      layers: ['skeleton', 'cardiovascular'], showOnlyFromLayer: { cardiovascular: ['left ventricle', 'right ventricle', 'left atrium', 'right atrium'], skeleton: ['body of sternum', 'manubrium of sternum', ...SPINE] }, context: { skeleton: ['*rib*'] },
      colorGroups: [{ keys: ['left ventricle', 'right ventricle', 'left atrium', 'right atrium'], color: RED }, { keys: ['body of sternum', 'manubrium of sternum', ...SPINE], color: GOLD }],
      focusKeys: ['body of sternum'], labelKeys: ['body of sternum', 'right ventricle', 'vertebra t8'], pinNames: { 'body of sternum': 'Breastbone', 'right ventricle': 'Heart', 'vertebra t8': 'Spine' }, cameraKeys: ['body of sternum', 'manubrium of sternum', 'left ventricle', 'vertebra t8'], cameraOffset: [0.6, 0.02, 0.06], zoom: 1.1 }
  ],
  breathing: [
    { id: 'br_quiet', title: 'Quiet breath in', say: 'The <strong>diaphragm</strong> is a dome. When it contracts it flattens, and the chest gets taller. The <strong>external intercostals</strong> lift the ribs.',
      layers: ['muscular', 'skeleton', 'visceral'], showOnlyFromLayer: { muscular: ['diaphragm', 'external intercostal muscles'] }, context: { skeleton: RIBS, visceral: ['*lung*'] },
      colorGroups: [{ keys: ['diaphragm'], color: RED }, { keys: ['external intercostal muscles'], color: GOLD }],
      focusKeys: ['diaphragm', 'external intercostal muscles'], cameraKeys: ['diaphragm', 'external intercostal muscles'], cameraOffset: [0.16, 0.02, 0.6] },
    { id: 'br_hard', title: 'Hard breath in', say: 'The neck muscles join in. <strong>Sternocleidomastoid</strong> pulls up the breastbone and the <strong>scalenes</strong> pull up the first two ribs. If you see these working at rest, the patient is struggling to breathe.',
      layers: ['muscular', 'skeleton'], showOnlyFromLayer: { muscular: ['sternocleidomastoid muscle', '*scalenus*', 'diaphragm'] }, solidKeys: ['first rib'], context: { skeleton: [...RIBS, 'mandible', 'occipital bone', 'temporal bone', '*cervical*'] },
      colorGroups: [{ keys: ['sternocleidomastoid muscle'], color: BLUE }, { keys: ['*scalenus*'], color: VIOLET }, { keys: ['diaphragm'], color: RED }],
      focusKeys: ['sternocleidomastoid muscle', 'scalenus medius muscle'], labelKeys: ['sternocleidomastoid muscle', 'scalenus medius muscle', 'first rib'], pinNames: { 'scalenus medius muscle': 'Scalenes', 'first rib': '1st rib' }, cameraSide: 1, cameraKeys: ['sternocleidomastoid muscle', 'first rib', 'mandible'], cameraOffset: [0.36, 0.02, 0.5], zoom: 1.25 },
    { id: 'br_out', title: 'Forced breath out', say: 'Quiet breathing out needs no muscle. To cough or blow hard, the <strong>abdominals</strong> push the diaphragm up and the <strong>internal intercostals</strong> pull the ribs down.',
      layers: ['muscular', 'skeleton'], showOnlyFromLayer: { muscular: ['rectus abdominis muscle', 'internal intercostal muscles'] }, context: { muscular: ['external abdominal oblique muscle', 'internal abdominal oblique muscle'], skeleton: [...RIBS, 'hip bone'] }, hideKeys: ['*fascia*', '*sheath*'],
      colorGroups: [{ keys: ['rectus abdominis muscle'], color: GREEN }, { keys: ['internal intercostal muscles'], color: BLUE }],
      focusKeys: ['rectus abdominis muscle', 'internal intercostal muscles'], labelKeys: ['rectus abdominis muscle', 'external abdominal oblique muscle', 'internal intercostal muscles'], pinNames: { 'rectus abdominis muscle': 'Rectus abdominis', 'external abdominal oblique muscle': 'Obliques (see-through)' }, pinAt: { 'rectus abdominis muscle': 0.25 }, cameraSide: 1, cameraKeys: ['rectus abdominis muscle', 'internal intercostal muscles'], cameraOffset: [0.2, 0.02, 0.6] }
  ],
  gut: [
    { id: 'gut_tube', title: 'The tube', say: 'Follow the food: <strong>esophagus</strong>, <strong>stomach</strong>, <strong>small intestine</strong>, then the <strong>large intestine</strong>, which frames the rest. This model has no separate ileum or rectum.',
      layers: ['visceral', 'skeleton'], showOnlyFromLayer: { visceral: ['oesophagus', 'stomach', 'duodenum', 'jejunum', 'ascending colon', 'transverse colon', 'descending colon', 'sigmoid colon'] }, context: { skeleton: ['*rib*', '*costal cartilage*', 'hip bone', 'body of sternum'] },
      colorGroups: [{ keys: ['oesophagus'], color: GOLD }, { keys: ['stomach'], color: RED }, { keys: ['duodenum', 'jejunum'], color: GREEN }, { keys: ['ascending colon', 'transverse colon', 'descending colon', 'sigmoid colon'], color: BLUE }],
      focusKeys: ['oesophagus', 'stomach', 'jejunum', 'transverse colon'], labelKeys: ['oesophagus', 'stomach', 'jejunum', 'transverse colon', 'sigmoid colon'], pinNames: { oesophagus: 'Esophagus', jejunum: 'Small intestine' }, cameraKeys: ['oesophagus', 'stomach', 'sigmoid colon', 'transverse colon'], cameraOffset: [0.1, 0.02, 0.6], zoom: 1.1 },
    { id: 'gut_help', title: 'Liver, gallbladder, pancreas', say: 'These helpers empty into the <strong>duodenum</strong>. Bile comes from the liver and is stored in the gallbladder. The pancreas lies behind the stomach, which is hidden here, with its head inside the C-shaped curve.',
      layers: ['visceral', 'skeleton'], showOnlyFromLayer: { visceral: ['liver', 'gallbladder', 'pancreas', 'duodenum', '*bile duct*'] }, context: { skeleton: ['*rib*', '*costal cartilage*'] }, translucentKeys: ['liver'],
      colorGroups: [{ keys: ['gallbladder', '*bile duct*'], color: GREEN }, { keys: ['pancreas'], color: GOLD }, { keys: ['duodenum'], color: BLUE }],
      focusKeys: ['gallbladder', 'pancreas', 'duodenum'], pinAt: { duodenum: 0.08, liver: 0.8 }, labelKeys: ['liver', 'gallbladder', 'pancreas', 'duodenum'], cameraKeys: ['liver', 'pancreas', 'duodenum'], cameraOffset: [0.06, 0.02, 0.6], zoom: 0.9 },
    { id: 'gut_spit', title: 'Salivary glands', say: 'Three pairs around the jaw: <strong>parotid</strong> in front of the ear, <strong>submandibular</strong> under the jaw and <strong>sublingual</strong> under the tongue.',
      layers: ['visceral', 'skeleton'], showOnlyFromLayer: { visceral: ['parotid gland', 'parotid duct', 'submandibular gland', 'sublingual gland'] }, context: { visceral: ['tongue'], skeleton: ['mandible', 'maxilla', 'temporal bone', 'zygomatic bone', 'occipital bone', 'parietal bone', 'frontal bone'] },
      colorGroups: [{ keys: ['parotid gland', 'parotid duct'], color: GOLD }, { keys: ['submandibular gland'], color: GREEN }, { keys: ['sublingual gland'], color: BLUE }],
      focusKeys: ['parotid gland', 'submandibular gland', 'sublingual gland'], cameraSide: 1, cameraKeys: ['parotid gland', 'mandible', 'sublingual gland'], cameraOffset: [0.5, 0.02, 0.34], zoom: 1.15 }
  ],
  glands: [
    { id: 'gl_head', title: 'Hypothalamus, pituitary', say: 'The <strong>pituitary</strong> hangs from the <strong>hypothalamus</strong> on a short stalk, right in the middle of the head. Anterior part (gold) and posterior part (blue) touch, yet they work in different ways.',
      layers: ['nervous', 'visceral', 'skeleton'], showOnlyFromLayer: { nervous: ['hypothalamus'], visceral: ['adenohypophysis', 'neurohypophysis'] }, context: { nervous: ['corpus callosum', 'thalamus', 'midbrain', 'pons', 'medulla oblongata', 'optic chiasm', 'tonsil of cerebellum'], skeleton: ['sphenoid bone'] },
      colorGroups: [{ keys: ['hypothalamus'], color: GREEN }, { keys: ['adenohypophysis'], color: GOLD }, { keys: ['neurohypophysis'], color: BLUE }],
      focusKeys: ['hypothalamus', 'adenohypophysis', 'neurohypophysis'], pinAt: { hypothalamus: 0.97 }, pinMove: { adenohypophysis: [0, -0.008, 0.014], neurohypophysis: [0, -0.008, -0.014] }, pinNames: { adenohypophysis: 'Anterior pituitary', neurohypophysis: 'Posterior pituitary' }, cameraKeys: ['hypothalamus', 'adenohypophysis'], cameraOffset: [0.55, 0.04, 0.2], zoom: 0.85 },
    { id: 'gl_neck', title: 'Thyroid', say: 'The <strong>thyroid</strong> wraps around the front of the windpipe, just below the Adam’s apple. Four tiny <strong>parathyroids</strong> sit on its back. Turn the model to see them.',
      layers: ['visceral', 'skeleton'], showOnlyFromLayer: { visceral: ['thyroid gland', '*parathyroid gland*'] }, context: { visceral: ['trachea'], skeleton: ['thyroid cartilage', 'cricoid cartilage', 'clavicle', 'manubrium of sternum', 'mandible', 'hyoid bone'] },
      colorGroups: [{ keys: ['thyroid gland'], color: RED }, { keys: ['superior parathyroid gland', 'inferior parathyroid gland'], color: GOLD }],
      focusKeys: ['thyroid gland'], labelKeys: ['thyroid gland', 'thyroid cartilage'], pinNames: { 'thyroid cartilage': 'Adam’s apple' }, cameraKeys: ['thyroid gland', 'thyroid cartilage'], pinAt: { 'thyroid cartilage': 0.85 }, solidKeys: ['thyroid cartilage', 'trachea'], cameraOffset: [0.2, 0.02, 0.55], zoom: 1.5 },
    { id: 'gl_belly', title: 'Adrenals, pancreas', say: 'An <strong>adrenal gland</strong> caps each kidney but does a separate job. The <strong>pancreas</strong> lies across the back of the belly, in front of the spine. Its islets release insulin and glucagon.',
      layers: ['visceral', 'skeleton'], showOnlyFromLayer: { visceral: ['suprarenal gland', 'pancreas', 'kidney'] }, context: { visceral: ['kidney'], skeleton: ['*rib*', '*vertebra*'] },
      colorGroups: [{ keys: ['suprarenal gland'], color: GOLD }, { keys: ['pancreas'], color: GREEN }], translucentKeys: ['kidney'],
      focusKeys: ['suprarenal gland', 'pancreas'], labelKeys: ['suprarenal gland', 'pancreas', 'kidney'], pinNames: { 'suprarenal gland': 'Adrenal gland' }, cameraKeys: ['suprarenal gland', 'pancreas', 'kidney'], cameraOffset: [0.08, 0.06, 0.6], zoom: 0.95 }
  ],
  needle: [
    { id: 'nd_front', title: 'From the front', say: 'The top of each lung rises <strong>above the collarbone</strong>. A needle that goes deep at the base of the neck can reach it. Between the ribs there is only thin muscle over the lung.',
      layers: ['visceral', 'skeleton'], showOnlyFromLayer: { visceral: ['*lobe of right lung*', '*lobe of left lung*'] }, context: { skeleton: RIBS }, solidKeys: ['clavicle'],
      colorGroups: [{ keys: ['clavicle'], color: GOLD }, { keys: ['superior lobe of right lung', 'superior lobe of left lung', 'middle lobe of right lung', 'inferior lobe of right lung', 'inferior lobe of left lung'], color: RED }],
      focusKeys: ['superior lobe of left lung'], labelKeys: ['superior lobe of left lung', 'clavicle'], pinNames: { 'superior lobe of left lung': 'Lung', clavicle: 'Collarbone' }, cameraKeys: ['clavicle', 'superior lobe of left lung', 'superior lobe of right lung'], cameraOffset: [0.12, 0.12, 0.6], zoom: 0.9 },
    { id: 'nd_back', title: 'From the back', say: 'The same danger behind. Lung lies under the ribs between the <strong>spine and the shoulder blade</strong>, where back points are often needled.',
      layers: ['visceral', 'skeleton'], showOnlyFromLayer: { visceral: ['*lobe of right lung*', '*lobe of left lung*'] }, context: { skeleton: ['*rib*', 'scapula', '*vertebra*'] }, solidKeys: ['scapula'],
      colorGroups: [{ keys: ['scapula'], color: GOLD }, { keys: ['superior lobe of right lung', 'superior lobe of left lung', 'middle lobe of right lung', 'inferior lobe of right lung', 'inferior lobe of left lung'], color: RED }],
      focusKeys: ['inferior lobe of left lung'], labelKeys: ['inferior lobe of left lung', 'scapula'], pinNames: { 'inferior lobe of left lung': 'Lung', scapula: 'Shoulder blade' }, cameraKeys: ['scapula', 'inferior lobe of left lung', 'inferior lobe of right lung'], cameraOffset: [-0.1, 0.06, -0.6], zoom: 0.9 }
  ]
};
