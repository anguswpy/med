// MEDU1110 Systemic Anatomy (CUHK) — Complete Course Curriculum, Lecture Atlas & Practical Checklists
// Grounded in MEDU1110 Course Outline (2026-27), Pre/Post-lecture Notes, and Practical Checklists.

export const SYSTEMS = [
  {
    id: 'terminology',
    code: '00',
    title: 'Terminology & Planes',
    subtitle: 'Anatomical Position, Planes & Spatial Relations',
    accent: '#475569',
    softBg: '#F1F5F9',
    mode: 'e-Lecture',
    layers: ['skeleton'],
    ghostLayers: [],
    supplemental: ['planes'],
    focusMeshes: ['manubrium of sternum', 'vertebra t6', 'femur'],
    cameraOffset: [0.0, 0.08, 2.35],
    outcomes: [
      'Describe standard anatomical position: upright, facing forward, palms anterior, feet together.',
      'Differentiate Sagittal (midsagittal/parasagittal), Coronal (frontal), and Transverse (horizontal) planes.',
      'Apply paired directional terms: superior/inferior, anterior/posterior, medial/lateral, proximal/distal, superficial/deep.',
      'Identify dorsal (cranial + vertebral) and ventral (thoracic + abdominopelvic) body cavities.'
    ],
    keyConcepts: [
      { title: 'Standard Anatomical Position', body: 'All directional terms assume the body is standing upright, head and eyes facing forward, arms at the sides with palms facing anteriorly (supinated), and feet flat.' },
      { title: 'Three Primary Planes', body: 'Sagittal divides left/right (midsagittal = equal halves). Coronal (frontal) divides anterior/posterior. Transverse (horizontal) divides superior/inferior.' },
      { title: 'Proximal vs Distal', body: 'Used primarily for limbs: proximal is closer to the trunk attachment (e.g., humerus is proximal to radius); distal is farther away.' }
    ],
    subFocus: [
      { label: 'Full Body + Planes', meshes: ['manubrium of sternum', 'femur'], offset: [0.35, 0.1, 2.35] },
      { label: 'Thoracic Cavity', meshes: ['manubrium of sternum', 'body of sternum', 'vertebra t6'], offset: [0.2, 0.1, 0.75] }
    ]
  },
  {
    id: 'respiratory',
    code: '01',
    title: 'Respiratory System',
    subtitle: 'Lung and Breathing',
    accent: '#2563EB',
    softBg: '#EFF6FF',
    mode: 'Lecture & Practical',
    layers: ['visceral', 'skeleton'],
    ghostLayers: ['skeleton'],
    supplemental: [],
    focusMeshes: ['trachea', 'superior lobe of right lung', 'superior lobe of left lung', 'diaphragm'],
    cameraOffset: [0.18, 0.08, 0.88],
    outcomes: [
      'Divide the respiratory tract structurally (upper vs lower) and functionally (conducting vs respiratory zones).',
      'Identify nasal septum (anterior cartilage vs posterior bone), 3 conchae/meatuses, and 4 pairs of paranasal sinuses.',
      'Differentiate nasopharynx (Eustachian tube opening), oropharynx, and laryngopharynx.',
      'Identify laryngeal cartilages (epiglottis, thyroid, cricoid, arytenoid) and true vocal cords.',
      'Compare right lung (3 lobes, horizontal + oblique fissures) vs left lung (2 lobes, oblique fissure, cardiac notch, lingula) and right vs left main bronchi.',
      'Explain parietal vs visceral pleura, costodiaphragmatic recess, and phrenic nerve (C3–C5) innervation of the diaphragm.'
    ],
    keyConcepts: [
      { title: 'Right vs Left Main Bronchus', body: 'The right main bronchus is wider, shorter, and more vertical than the left, making aspirated foreign bodies far more likely to lodge in the right lung.' },
      { title: 'Carina & Tracheal Rings', body: 'C-shaped hyaline cartilage rings keep the trachea patent; the posterior trachealis muscle allows esophageal expansion during swallowing. The carina is the ridge at the bifurcation.' },
      { title: 'Pleural Cavity & Recess', body: 'Serous fluid between parietal and visceral pleura reduces friction and creates surface tension. The costodiaphragmatic recess is the lowest potential space where pleural effusion collects.' }
    ],
    subFocus: [
      { label: 'Upper Airway & Larynx', meshes: ['epiglottis', 'thyroid cartilage', 'cricoid cartilage', 'nasopharynx'], offset: [0.22, 0.05, 0.42] },
      { label: 'Trachea & Bronchi', meshes: ['trachea', 'right main bronchus', 'left main bronchus'], offset: [0.12, 0.05, 0.48] },
      { label: 'Lungs & Diaphragm', meshes: ['superior lobe of right lung', 'inferior lobe of left lung', 'diaphragm'], offset: [0.15, 0.05, 0.68] }
    ]
  },
  {
    id: 'cardiovascular',
    code: '02',
    title: 'Cardiovascular System',
    subtitle: 'Heart and Circulation',
    accent: '#C81E3A',
    softBg: '#FFF1F2',
    mode: 'Lecture & Practical',
    layers: ['cardiovascular', 'skeleton'],
    ghostLayers: ['skeleton'],
    supplemental: [],
    focusMeshes: ['right atrium', 'left atrium', 'ascending aorta', 'superior vena cava'],
    cameraOffset: [0.15, 0.05, 0.65],
    outcomes: [
      'Identify all 4 heart chambers, auricles, apex, AV valves (tricuspid 3 cusps, mitral/bicuspid 2 cusps), chordae tendineae, papillary muscles, and semilunar valves.',
      'Trace pulmonary and systemic dual circulation through SVC/IVC, pulmonary trunk, pulmonary veins, and aorta.',
      'Describe coronary circulation: LCA (LAD + circumflex), RCA (posterior interventricular + right marginal), and coronary sinus draining into RA.',
      'Trace the 4 parts of the aorta and principal branches (brachiocephalic, carotids, subclavians, coeliac, SMA, renal, gonadal, IMA, common iliac).',
      'Trace venous tributaries of SVC/IVC and the hepatic portal circulation (SMV + splenic/IMV -> hepatic portal vein -> liver -> hepatic veins -> IVC).'
    ],
    keyConcepts: [
      { title: 'Heart Sounds (Lub-Dup)', body: 'S1 ("Lub") = closure of AV valves (tricuspid + mitral) at ventricular systole onset. S2 ("Dup") = closure of semilunar valves (aortic + pulmonary) at diastole onset.' },
      { title: 'Coronary Dominance & Sinus', body: 'LCA supplies anterior LV and interventricular septum via LAD; RCA supplies RA, RV, and usually posterior interventricular septum. Cardiac veins converge into the coronary sinus opening into the right atrium.' },
      { title: 'Hepatic Portal System', body: 'Venous blood from the GI tract (nutrient-rich, oxygen-poor) drains via SMV and splenic vein (receiving IMV) into the hepatic portal vein to the liver before entering the IVC via hepatic veins.' }
    ],
    subFocus: [
      { label: 'Heart & Coronary Vessels', meshes: ['right atrium', 'left atrium', 'left coronary artery', 'coronary sinus'], offset: [0.16, 0.04, 0.40] },
      { label: 'Aortic Arch & Great Vessels', meshes: ['ascending aorta', 'aortic arch', 'brachiocephalic trunk', 'superior vena cava'], offset: [0.14, 0.06, 0.52] },
      { label: 'Abdominal Aorta & Portal Vein', meshes: ['abdominal aorta', 'coeliac trunk', 'hepatic portal vein', 'inferior vena cava (abdominal part)'], offset: [0.15, 0.04, 0.58] }
    ]
  },
  {
    id: 'lymphatic',
    code: '03',
    title: 'Lymphatic System',
    subtitle: 'Body Defence & Lymph Drainage',
    accent: '#15803D',
    softBg: '#F0FDF4',
    mode: 'Micromodule & Flipped Classroom',
    layers: ['skeleton', 'cardiovascular'],
    ghostLayers: ['skeleton', 'cardiovascular'],
    supplemental: ['lymphatic'],
    focusMeshes: ['sup:thoracic_duct', 'sup:spleen', 'sup:thymus', 'sup:cisterna_chyli'],
    cameraOffset: [0.18, 0.08, 0.85],
    outcomes: [
      'Describe lymph formation from interstitial fluid entering closed-end lymphatic capillaries via overlapping endothelial minivalves.',
      'Explain unidirectional lymph flow: abundant semilunar valves, skeletal muscle pump, and arterial pulsation.',
      'Compare Right Lymphatic Duct (~1 cm, drains right upper 1/4) vs Thoracic Duct (~40 cm from cisterna chyli at L1–L2, drains remaining 3/4) emptying into venous angles.',
      'Describe lymph node microanatomy (superficial cortex B-cells, paracortex T-cells, medulla, afferent/efferent sinuses), spleen, thymus, Waldeyer\'s tonsillar ring, and Peyer\'s patches.'
    ],
    keyConcepts: [
      { title: 'Division of Labour of the Two Ducts', body: 'Right lymphatic duct drains only the right upper quadrant (right head/neck, right upper limb, right thorax). Thoracic duct drains everything else (both lower limbs, abdomen, left thorax, left head/neck, left upper limb).' },
      { title: 'Thoracic Duct Course', body: 'Begins as the cisterna chyli at L1–L2, ascends through the posterior mediastinum between the thoracic aorta and azygos vein, and empties into the left venous angle (junction of left IJV & left subclavian vein).' },
      { title: 'Lymph Node Zones', body: 'Superficial cortex = B-cell follicles (germinal centers); Deep cortex (paracortex) = T-cells (absent in thymectomy); Medulla = plasma cells & macrophages.' }
    ],
    subFocus: [
      { label: 'Thoracic Duct & Cisterna Chyli', meshes: ['sup:thoracic_duct', 'sup:cisterna_chyli', 'sup:right_lymphatic_duct'], offset: [0.16, 0.06, 0.65] },
      { label: 'Spleen & Thymus', meshes: ['sup:spleen', 'sup:thymus'], offset: [0.18, 0.06, 0.65] },
      { label: 'Tonsillar Ring (Waldeyer)', meshes: ['sup:tonsils'], offset: [0.18, 0.04, 0.38] }
    ]
  },
  {
    id: 'nervous',
    code: '04',
    title: 'Nervous System',
    subtitle: 'Brain, Coordination and Control',
    accent: '#B45309',
    softBg: '#FFFBEB',
    mode: 'Lecture & Practical',
    layers: ['nervous', 'skeleton'],
    ghostLayers: ['skeleton'],
    supplemental: [],
    focusMeshes: ['corpus callosum', 'pons', 'medulla oblongata', 'thalamus', 'hippocampus'],
    cameraOffset: [0.22, 0.04, 0.48],
    outcomes: [
      'Identify cerebral lobes (frontal, parietal, occipital, temporal), central sulcus, lateral fissure, and corpus callosum.',
      'Describe the 3 cranial meninges (dura mater with septa/dural sinuses, arachnoid mater, pia mater).',
      'Trace CSF circulation: lateral ventricles -> interventricular foramen -> 3rd ventricle -> cerebral aqueduct -> 4th ventricle -> subarachnoid space.',
      'Identify basal ganglia (caudate, putamen, globus pallidus, substantia nigra), hippocampus, thalamus, hypothalamus, midbrain, pons, medulla, and cerebellum.',
      'Identify cranial nerves (CN V trigeminal; parasympathetic CN III, VII, IX, X vagus), spinal cord, dorsal root ganglion, sympathetic trunk (T1–L2), brachial plexus (C5–T1), and lumbosacral plexus.'
    ],
    keyConcepts: [
      { title: 'Central Sulcus & Lateral Fissure', body: 'Central sulcus separates the primary motor cortex (frontal lobe) from the primary somatosensory cortex (parietal lobe). Lateral fissure separates temporal lobe from frontal/parietal lobes.' },
      { title: 'CSF & Hydrocephalus', body: 'CSF is produced by choroid plexus in the ventricles. Obstruction of the narrow cerebral aqueduct (in midbrain) causes non-communicating hydrocephalus.' },
      { title: 'Autonomic & Plexus Organization', body: 'Sympathetic trunks run lateral to the vertebral column. Dorsal root ganglia house sensory neuron cell bodies. Brachial plexus (C5–T1) supplies the upper limb; lumbosacral plexus supplies the lower limb.' }
    ],
    subFocus: [
      { label: 'Brain & Brainstem', meshes: ['corpus callosum', 'thalamus', 'midbrain', 'pons', 'medulla oblongata'], offset: [0.24, 0.03, 0.36] },
      { label: 'Basal Ganglia & Hippocampus', meshes: ['caudate nucleus', 'putamen', 'globus pallidus', 'hippocampus'], offset: [0.22, 0.03, 0.34] },
      { label: 'Sympathetic Trunk & Plexuses', meshes: ['sympathetic trunk', 'sciatic nerve'], offset: [0.2, 0.06, 0.95] }
    ]
  },
  {
    id: 'musculoskeletal',
    code: '05',
    title: 'Musculoskeletal System',
    subtitle: 'Body Support and Movement',
    accent: '#9A3412',
    softBg: '#FFF7ED',
    mode: 'Lecture & Practical',
    layers: ['skeleton', 'muscular'],
    ghostLayers: ['muscular'],
    supplemental: [],
    focusMeshes: ['humerus', 'femur', 'scapula', 'supraspinatus muscle', 'rectus abdominis muscle'],
    cameraOffset: [0.35, 0.1, 1.85],
    outcomes: [
      'Distinguish axial skeleton (8 cranial, 14 facial, 7C/12T/5L vertebrae, sacrum, coccyx, sternum, 12 pairs of ribs) vs appendicular skeleton.',
      'Identify bony features (head, condyle, tubercle, tuberosity, spine, trochanter, epicondyle) and internal bone structure (compact, spongy, medullary cavity).',
      'Classify joints: fibrous (sutures, interosseous membrane), fibrocartilaginous (pubic symphysis, IV disc), and synovial (cruciate ligaments, menisci, labrum, bursae).',
      'Identify muscle attachments & fasciae: tendon, aponeurosis, digastric intermediate tendon, rectus abdominis tendinous intersections, retinaculum, carpal tunnel + median nerve.',
      'Map lower limb compartment innervation: obturator (medial/adductors), femoral (anterior thigh), sciatic (posterior thigh), tibial (posterior leg), common fibular (anterior/lateral leg).'
    ],
    keyConcepts: [
      { title: 'Carpal Tunnel & Retinaculum', body: 'Flexor retinaculum holds forearm flexor tendons and the median nerve inside the carpal tunnel; compression causes carpal tunnel syndrome. Retinacula prevent bowstringing of tendons.' },
      { title: 'Rotator Cuff & Shoulder Stability', body: 'Supraspinatus, infraspinatus, teres minor, and subscapularis stabilize the glenohumeral ball-and-socket joint, aided by the glenoid labrum and subacromial bursa.' },
      { title: 'Lower Limb Nerve Compartments', body: 'Obturator nerve -> adduction; Femoral nerve -> hip flexion & knee extension; Sciatic nerve -> hip extension & knee flexion; Tibial -> plantarflexion; Common fibular -> dorsiflexion & eversion.' }
    ],
    subFocus: [
      { label: 'Axial Skeleton & Skull', meshes: ['frontal bone', 'mandible', 'manubrium of sternum', 'sacrum'], offset: [0.28, 0.1, 1.25] },
      { label: 'Shoulder & Upper Limb', meshes: ['clavicle', 'scapula', 'humerus', 'supraspinatus muscle'], offset: [0.28, 0.06, 0.72] },
      { label: 'Pelvis & Lower Limb', meshes: ['hip bone', 'femur', 'tibia', 'fibula'], offset: [0.3, 0.08, 1.15] }
    ]
  },
  {
    id: 'digestive',
    code: '06',
    title: 'Digestive System',
    subtitle: 'Digestive Organs and Energy Supply',
    accent: '#0F766E',
    softBg: '#F0FDFA',
    mode: 'Lecture & Practical',
    layers: ['visceral', 'skeleton'],
    ghostLayers: ['skeleton'],
    supplemental: [],
    focusMeshes: ['stomach', 'liver', 'gallbladder', 'pancreas', 'duodenum', 'ascending colon'],
    cameraOffset: [0.16, 0.04, 0.72],
    outcomes: [
      'Trace the alimentary canal (oral cavity, pharynx, oesophagus, stomach, duodenum, jejunum, ileum, colon, rectum, anal canal) and accessory organs.',
      'Identify 3 pairs of major salivary glands (parotid, submandibular, sublingual) and their ducts.',
      'Differentiate stomach vs small intestine vs large intestine (taeniae coli, haustra, epiploic appendages).',
      'Describe liver lobes, portal triad (hepatic artery, portal vein, bile duct), dual blood supply (25% hepatic artery + 75% portal vein), gallbladder, and pancreas.',
      'Explain peritoneal folds (greater/lesser omentum, mesentery, mesocolon), 4-quadrant / 9-region landmarks, and portocaval anastomoses.'
    ],
    keyConcepts: [
      { title: 'Dual Blood Supply of the Liver', body: '75% of liver blood arrives via the hepatic portal vein (nutrient-rich, deoxygenated from GI tract); 25% arrives via the proper hepatic artery (oxygen-rich from coeliac trunk).' },
      { title: 'Stomach vs Small vs Large Intestine', body: 'Stomach has rugae and 3 smooth muscle layers. Small intestine has plicae circulares and villi. Large intestine has 3 taeniae coli, haustra, and omental appendices.' },
      { title: 'Portocaval Anastomoses', body: 'Sites where portal and systemic veins communicate (distal oesophagus, rectum/anal canal, paraumbilical, retroperitoneal). Portal hypertension causes varices at these sites.' }
    ],
    subFocus: [
      { label: 'Oral Cavity & Salivary Glands', meshes: ['parotid gland', 'submandibular gland', 'sublingual gland', 'tongue'], offset: [0.22, 0.04, 0.36] },
      { label: 'Liver, Gallbladder & Pancreas', meshes: ['liver', 'gallbladder', 'pancreas', 'duodenum'], offset: [0.16, 0.04, 0.48] },
      { label: 'Stomach & Colon', meshes: ['stomach', 'ascending colon', 'transverse colon', 'descending colon', 'sigmoid colon'], offset: [0.15, 0.04, 0.62] }
    ]
  },
  {
    id: 'urogenital',
    code: '07',
    title: 'Urogenital System',
    subtitle: 'Elimination of Wastes & Continuation of Life',
    accent: '#6D28D9',
    softBg: '#F5F3FF',
    mode: 'Lecture & Practical',
    layers: ['visceral', 'skeleton'],
    ghostLayers: ['skeleton'],
    supplemental: [],
    focusMeshes: ['kidney', 'ureter', 'urinary bladder', 'prostate'],
    cameraOffset: [0.18, 0.04, 0.68],
    outcomes: [
      'Describe retroperitoneal position of kidneys, renal fascia/perirenal fat, and internal features (cortex, medulla/pyramids, calyces, renal pelvis).',
      'Trace the ureters and identify the 3 common sites of kidney stone obstruction (PUJ, pelvic brim/iliac crossing, VUJ).',
      'Compare male vs female urethra and clinical implications (UTIs, catheterization).',
      'Identify male reproductive tract, inguinal canal, spermatic cord, and descent of testes.',
      'Identify female reproductive tract (ovary, uterine tube, anteverted/anteflexed uterus, cervix, vagina), peritoneal pouches (vesicouterine, Pouch of Douglas), and supportive ligaments.',
      'Differentiate male vs female bony pelvis and describe the perineum (urogenital vs anal triangle, perineal body, episiotomy).'
    ],
    keyConcepts: [
      { title: '3 Sites of Ureteric Obstruction', body: 'Kidney stones commonly lodge at: (1) Pelvi-ureteric junction (PUJ), (2) Pelvic brim where the ureter crosses the common/external iliac vessels, and (3) Vesico-ureteric junction (VUJ).' },
      { title: 'Pouch of Douglas (Rectouterine Pouch)', body: 'Lowest point of the female peritoneal cavity between uterus and rectum; accessed clinically via the posterior vaginal fornix to detect pelvic fluid or blood.' },
      { title: 'Perineal Body & Episiotomy', body: 'Fibromuscular mass at the junction of the urogenital and anal triangles. Mediolateral episiotomy during childbirth prevents tearing of the perineal body and pelvic floor prolapse.' }
    ],
    subFocus: [
      { label: 'Kidneys & Ureters', meshes: ['kidney', 'renal pelvis', 'ureter'], offset: [0.16, 0.04, 0.55] },
      { label: 'Male Pelvis & Tract', meshes: ['urinary bladder', 'prostate', 'testis', 'ductus deferens'], offset: [0.18, 0.04, 0.48] },
      { label: 'Female Pelvis (3D Overlay)', meshes: ['sup:uterus', 'sup:ovary', 'urinary bladder'], offset: [0.22, 0.04, 0.45], enableFemalePelvis: true }
    ]
  }
];

export const LECTURE_STRUCTURES = [
  // ===== 01 RESPIRATORY =====
  {
    id: 'resp_nasal_septum',
    name: 'Nasal Septum',
    latin: 'Septum nasi',
    systemId: 'respiratory',
    subregion: 'Upper Respiratory Tract',
    inPractical: true,
    meshKeys: ['nasal septal cartilage', 'vomer', 'ethmoid bone'],
    aliases: ['nasal septum', 'septum nasi'],
    summary: 'Midline partition dividing the nasal cavity into left and right compartments. Composed of anterior hyaline cartilage and posterior bone (vomer + perpendicular plate of ethmoid).',
    spatialRelations: 'Separates left and right nasal cavities; rests on the hard palate inferiorly.',
    clinicalPearl: 'Kiesselbach\'s plexus on the anterior cartilaginous septum is the most common site of epistaxis (nosebleed).',
    relatedIds: ['resp_conchae', 'resp_palate'],
    practicalQA: { q: 'Which part of the nasal septum is formed by cartilage, the anterior or the posterior part?', a: 'The anterior part is formed by septal cartilage; the posterior part is formed by bone (vomer and perpendicular plate of ethmoid).' }
  },
  {
    id: 'resp_conchae',
    name: 'Nasal Conchae & Meatuses',
    latin: 'Conchae nasales',
    systemId: 'respiratory',
    subregion: 'Upper Respiratory Tract',
    inPractical: true,
    meshKeys: ['inferior nasal concha bone', 'mucosa of nasal cavity'],
    aliases: ['nasal concha', 'nasal conchae', 'nasal meatus'],
    summary: 'Three curved shelf-like projections (superior, middle, inferior) on the lateral nasal wall with corresponding meatuses underneath.',
    spatialRelations: 'Project medially from the lateral wall of each nasal cavity; paranasal sinuses and nasolacrimal duct drain into the meatuses.',
    clinicalPearl: 'Create turbulent airflow to warm, humidify, and filter inspired air before it reaches the pharynx.',
    relatedIds: ['resp_nasal_septum', 'resp_sinuses']
  },
  {
    id: 'resp_palate',
    name: 'Hard & Soft Palate',
    latin: 'Palatum durum et molle',
    systemId: 'respiratory',
    subregion: 'Upper Respiratory Tract',
    inPractical: true,
    meshKeys: ['maxilla', 'palatine bone', 'soft palate', 'uvula of palate'],
    aliases: ['hard palate', 'soft palate', 'palate', 'uvula'],
    summary: 'Forms the floor of the nasal cavity and roof of the oral cavity. Anterior hard palate is bony (maxilla + palatine); posterior soft palate is muscular, ending at the uvula.',
    spatialRelations: 'Separates nasal cavity above from oral cavity below; soft palate elevates during swallowing to close the nasopharynx.',
    clinicalPearl: 'Failure of soft palate elevation (e.g. vagus nerve lesion) causes nasal regurgitation of liquids.',
    relatedIds: ['resp_pharynx', 'dig_oral']
  },
  {
    id: 'resp_sinuses',
    name: 'Paranasal Sinuses',
    latin: 'Sinus paranasales',
    systemId: 'respiratory',
    subregion: 'Upper Respiratory Tract',
    inPractical: true,
    meshKeys: ['sinus of frontal bone', 'sinus of sphenoid bone', 'anterior cells of ethmoid bone'],
    aliases: ['paranasal sinus', 'paranasal sinuses', 'frontal sinus', 'sphenoid sinus', 'ethmoid sinus', 'maxillary sinus'],
    summary: 'Four pairs of air-filled spaces (frontal, ethmoid, sphenoid, maxillary) within skull bones communicating with the nasal cavity.',
    spatialRelations: 'Located around the nasal cavity; drain into the nasal meatuses.',
    clinicalPearl: 'Warm/humidify air, lighten the skull, and add voice resonance. Blocked ostia cause sinusitis with forehead or maxillary pain.',
    relatedIds: ['resp_conchae'],
    practicalQA: { q: 'Can you name and locate the four pairs of paranasal sinuses?', a: 'Frontal (forehead), Ethmoid (between orbits), Sphenoid (posterior to nasal cavity), and Maxillary (cheekbones, largest).' }
  },
  {
    id: 'resp_pharynx',
    name: 'Pharynx (Naso-, Oro-, Laryngopharynx)',
    latin: 'Pharynx',
    systemId: 'respiratory',
    subregion: 'Upper Respiratory Tract',
    inPractical: true,
    meshKeys: ['nasopharynx', 'oropharynx', 'laryngopharynx', 'pharynx'],
    aliases: ['pharynx', 'nasopharynx', 'oropharynx', 'laryngopharynx'],
    summary: 'Muscular tube bridging nasal/oral cavities to the larynx and oesophagus. Nasopharynx (air only, Eustachian tube opening), Oropharynx & Laryngopharynx (air + food).',
    spatialRelations: 'Posterior to nasal cavity, oral cavity, and larynx; continues inferiorly into the oesophagus.',
    clinicalPearl: 'Eustachian (auditory) tube opens into the lateral wall of the nasopharynx, allowing middle ear pressure equalization—and spread of throat infections to the middle ear.',
    relatedIds: ['resp_palate', 'resp_epiglottis', 'lymph_tonsils']
  },
  {
    id: 'resp_epiglottis',
    name: 'Epiglottis',
    latin: 'Cartilago epiglottica',
    systemId: 'respiratory',
    subregion: 'Larynx',
    inPractical: true,
    meshKeys: ['epiglottis'],
    aliases: ['epiglottis'],
    summary: 'Leaf-shaped elastic cartilage of the larynx that folds posteriorly over the laryngeal inlet during swallowing.',
    spatialRelations: 'Attached anteriorly to the inner aspect of the thyroid cartilage; projects superiorly behind the tongue.',
    clinicalPearl: 'Prevents aspiration of food/liquid into the lower respiratory tract during deglutition.',
    relatedIds: ['resp_thyroid_cartilage', 'resp_pharynx'],
    practicalQA: { q: 'Which laryngeal cartilage does the epiglottis attach to?', a: 'The thyroid cartilage (via the thyroepiglottic ligament).' }
  },
  {
    id: 'resp_thyroid_cartilage',
    name: 'Thyroid Cartilage',
    latin: 'Cartilago thyroidea',
    systemId: 'respiratory',
    subregion: 'Larynx',
    inPractical: true,
    meshKeys: ['thyroid cartilage'],
    aliases: ['thyroid cartilage', 'adam\'s apple', 'laryngeal prominence'],
    summary: 'Largest laryngeal cartilage, forming the anterior laryngeal prominence (Adam\'s apple) and protecting the vocal folds.',
    spatialRelations: 'Inferior to hyoid bone, superior to cricoid cartilage.',
    clinicalPearl: 'Key landmark for emergency cricothyrotomy (performed just inferior to it, through the cricothyroid membrane).',
    relatedIds: ['resp_cricoid', 'resp_epiglottis']
  },
  {
    id: 'resp_cricoid',
    name: 'Cricoid & Arytenoid Cartilages',
    latin: 'Cartilago cricoidea et arytenoideae',
    systemId: 'respiratory',
    subregion: 'Larynx',
    inPractical: true,
    meshKeys: ['cricoid cartilage', 'arytenoid cartilage'],
    aliases: ['cricoid cartilage', 'arytenoid cartilage', 'cricoid', 'arytenoid'],
    summary: 'Cricoid is the only complete ring of cartilage in the airway. Paired arytenoid cartilages sit on its posterior rim and rotate to adjust vocal cord length and tension.',
    spatialRelations: 'Cricoid lies between thyroid cartilage above and first tracheal ring below.',
    clinicalPearl: 'Arytenoid rotation regulates pitch and glottic closure during phonation and coughing.',
    relatedIds: ['resp_thyroid_cartilage', 'resp_trachea']
  },
  {
    id: 'resp_trachea',
    name: 'Trachea & Carina',
    latin: 'Trachea',
    systemId: 'respiratory',
    subregion: 'Lower Respiratory Tract',
    inPractical: true,
    meshKeys: ['trachea'],
    aliases: ['trachea', 'windpipe', 'carina'],
    summary: 'Vertical airway tube reinforced by 16–20 C-shaped hyaline cartilage rings; bifurcates at the carina (T4–T5) into left and right main bronchi.',
    spatialRelations: 'Begins inferior to cricoid cartilage; lies anterior to the oesophagus.',
    clinicalPearl: 'The carina is a sensitive cough-reflex ridge; widening or distortion of the carina on bronchoscopy suggests subcarinal lymphadenopathy.',
    relatedIds: ['resp_main_bronchi', 'resp_cricoid'],
    practicalQA: { q: 'Note the shape of the last tracheal cartilage (carina). Any special function does it have?', a: 'It forms a keel-like ridge (carina) that directs airflow into the two main bronchi and triggers a strong cough reflex if touched.' }
  },
  {
    id: 'resp_main_bronchi',
    name: 'Right & Left Main Bronchi',
    latin: 'Bronchi principales dexter et sinister',
    systemId: 'respiratory',
    subregion: 'Lower Respiratory Tract',
    inPractical: true,
    meshKeys: ['right main bronchus', 'left main bronchus'],
    aliases: ['main bronchus', 'right main bronchus', 'left main bronchus', 'bronchi'],
    summary: 'Primary bronchi entering the lung hila. Right main bronchus is wider, shorter, and more vertical; left is narrower, longer, and more horizontal.',
    spatialRelations: 'Pass inferolaterally from the carina into the lung hila alongside pulmonary vessels.',
    clinicalPearl: 'Aspirated foreign bodies preferentially enter the right main bronchus due to its wider lumen and vertical orientation.',
    relatedIds: ['resp_trachea', 'resp_right_lung', 'resp_left_lung']
  },
  {
    id: 'resp_right_lung',
    name: 'Right Lung (3 Lobes, 2 Fissures)',
    latin: 'Pulmo dexter',
    systemId: 'respiratory',
    subregion: 'Lungs',
    inPractical: true,
    meshKeys: ['superior lobe of right lung', 'middle lobe of right lung', 'inferior lobe of right lung'],
    aliases: ['right lung', 'superior lobe of right lung', 'middle lobe of right lung', 'inferior lobe of right lung'],
    summary: 'Divided into superior, middle, and inferior lobes by the horizontal and oblique fissures. Shorter and wider than the left lung due to the liver below.',
    spatialRelations: 'Apex extends superior to the 1st rib/clavicle at the neck base; base rests on right dome of diaphragm.',
    clinicalPearl: 'At the right lung hilum, the eparterial bronchus lies superior to the pulmonary artery.',
    relatedIds: ['resp_left_lung', 'resp_main_bronchi', 'resp_diaphragm']
  },
  {
    id: 'resp_left_lung',
    name: 'Left Lung (2 Lobes, Cardiac Notch, Lingula)',
    latin: 'Pulmo sinister',
    systemId: 'respiratory',
    subregion: 'Lungs',
    inPractical: true,
    meshKeys: ['superior lobe of left lung', 'inferior lobe of left lung'],
    aliases: ['left lung', 'cardiac notch', 'lingula', 'superior lobe of left lung', 'inferior lobe of left lung'],
    summary: 'Divided into superior and inferior lobes by a single oblique fissure. Features the anterior cardiac notch and tongue-like lingula.',
    spatialRelations: 'Narrower than the right lung because the heart projects into the left hemithorax.',
    clinicalPearl: 'The cardiac notch leaves the pericardium directly behind the 4th–5th left intercostal spaces (site for pericardiocentesis).',
    relatedIds: ['resp_right_lung', 'cv_heart_chambers']
  },
  {
    id: 'resp_pleura',
    name: 'Pleurae & Costodiaphragmatic Recess',
    latin: 'Pleura parietalis et visceralis',
    systemId: 'respiratory',
    subregion: 'Pleurae & Diaphragm',
    inPractical: true,
    meshKeys: ['pleura'],
    aliases: ['pleura', 'parietal pleura', 'visceral pleura', 'costodiaphragmatic recess', 'pleural cavity'],
    summary: 'Double-layered serous membrane enclosing each lung: visceral pleura adheres to lung surface; parietal pleura lines thoracic wall/diaphragm.',
    spatialRelations: 'Potential pleural cavity between them contains lubricating serous fluid; lowest gutter is the costodiaphragmatic recess.',
    clinicalPearl: 'Air (pneumothorax) or fluid (pleural effusion) in the pleural cavity collapses the lung; thoracocentesis targets the costodiaphragmatic recess.',
    relatedIds: ['resp_diaphragm', 'resp_right_lung']
  },
  {
    id: 'resp_diaphragm',
    name: 'Diaphragm',
    latin: 'Diaphragma',
    systemId: 'respiratory',
    subregion: 'Pleurae & Diaphragm',
    inPractical: true,
    meshKeys: ['diaphragm'],
    aliases: ['diaphragm'],
    summary: 'Dome-shaped musculotendinous partition separating thoracic and abdominal cavities; principal muscle of inspiration.',
    spatialRelations: 'Pierced by IVC (T8), oesophagus (T10), and aorta (T12).',
    clinicalPearl: 'Innervated by the phrenic nerve (C3, C4, C5 — "C3, 4, 5 keeps the diaphragm alive").',
    relatedIds: ['resp_pleura', 'cv_ivc'],
    practicalQA: { q: 'Do you know the name of the nerve which supplies the diaphragm?', a: 'The phrenic nerve (originating from cervical spinal roots C3, C4, and C5).' }
  },

  // ===== 02 CARDIOVASCULAR =====
  {
    id: 'cv_heart_chambers',
    name: 'Heart Chambers (RA, RV, LA, LV)',
    latin: 'Atria et ventriculi cordis',
    systemId: 'cardiovascular',
    subregion: 'Heart',
    inPractical: true,
    meshKeys: ['right atrium', 'left atrium', 'anterior papillary muscle of right ventricle', 'inferior papillary muscle of left ventricle'],
    aliases: ['heart', 'right atrium', 'left atrium', 'right ventricle', 'left ventricle', 'apex of heart'],
    summary: 'Four-chambered muscular pump: thin-walled atria receive venous blood (SVC/IVC to RA; pulmonary veins to LA); thick-walled ventricles pump blood out (RV to lungs, LV to body).',
    spatialRelations: 'Apex points anteriorly, inferiorly, and to the left (left 5th intercostal space, midclavicular line).',
    clinicalPearl: 'Left ventricular myocardium is ~3x thicker than the right ventricle to generate high systemic arterial pressure.',
    relatedIds: ['cv_valves', 'cv_coronary']
  },
  {
    id: 'cv_valves',
    name: 'Heart Valves & Papillary Apparatus',
    latin: 'Valvae cordis',
    systemId: 'cardiovascular',
    subregion: 'Heart',
    inPractical: true,
    meshKeys: ['anterior semilunar leaflet of pulmonary valve', 'inferior leaflet of right atrioventricular valve', 'posterior leaflet of left atrioventricular valve', 'left coronary leaflet'],
    aliases: ['tricuspid valve', 'mitral valve', 'bicuspid valve', 'aortic valve', 'pulmonary valve', 'chordae tendineae', 'papillary muscle'],
    summary: 'AV valves (tricuspid: 3 cusps; mitral/bicuspid: 2 cusps) anchored by chordae tendineae to papillary muscles. Semilunar valves (pulmonary & aortic) have 3 pocket-like cusps.',
    spatialRelations: 'Prevent backflow during systole (AV valves) and diastole (semilunar valves).',
    clinicalPearl: 'Papillary muscles contract just before ventricular systole to tauten chordae tendineae and prevent valve prolapse.',
    relatedIds: ['cv_heart_chambers']
  },
  {
    id: 'cv_coronary',
    name: 'Coronary Arteries & Coronary Sinus',
    latin: 'Arteriae coronariae et sinus coronarius',
    systemId: 'cardiovascular',
    subregion: 'Coronary Circulation',
    inPractical: true,
    meshKeys: ['left coronary artery', 'circumflex artery of heart', 'coronary sinus', 'anterior interventricular artery'],
    aliases: ['coronary artery', 'left coronary artery', 'right coronary artery', 'coronary sinus', 'lad', 'circumflex artery'],
    summary: 'LCA bifurcates into anterior interventricular (LAD) and circumflex arteries. RCA gives right marginal and posterior interventricular branches. Venous blood drains via coronary sinus into RA.',
    spatialRelations: 'Arise from the aortic sinuses just above the aortic semilunar valve; run in the coronary and interventricular sulci.',
    clinicalPearl: 'Occlusion of the LAD ("widowmaker") causes massive anterior left ventricular infarction.',
    relatedIds: ['cv_heart_chambers', 'cv_aorta']
  },
  {
    id: 'cv_svc',
    name: 'Superior Vena Cava & Brachiocephalic Veins',
    latin: 'Vena cava superior',
    systemId: 'cardiovascular',
    subregion: 'Great Vessels & Tributaries',
    inPractical: true,
    meshKeys: ['superior vena cava', 'left brachiocephalic vein', 'right brachiocephalic vein', 'internal jugular vein'],
    aliases: ['superior vena cava', 'svc', 'brachiocephalic vein', 'internal jugular vein', 'subclavian vein'],
    summary: 'Formed by union of left and right brachiocephalic veins (each formed by internal jugular + subclavian veins). Drains head, neck, upper limbs, and thorax into RA.',
    spatialRelations: 'Descends on the right side of the ascending aorta; receives the azygos vein posteriorly.',
    clinicalPearl: 'The venous angle (junction of IJV and subclavian vein) is where the thoracic and right lymphatic ducts empty.',
    relatedIds: ['cv_heart_chambers', 'cv_azygos', 'lymph_thoracic_duct']
  },
  {
    id: 'cv_azygos',
    name: 'Azygos Vein',
    latin: 'Vena azygos',
    systemId: 'cardiovascular',
    subregion: 'Great Vessels & Tributaries',
    inPractical: true,
    meshKeys: ['azygos vein', 'hemi-azygos vein'],
    aliases: ['azygos vein', 'azygos'],
    summary: 'Drains the posterior thoracic wall and arches over the right lung root to empty into the superior vena cava.',
    spatialRelations: 'Ascends on the right side of the thoracic vertebral bodies, with the thoracic duct lying between it and the thoracic aorta.',
    clinicalPearl: 'Provides an important collateral venous pathway between the IVC and SVC if either cava is obstructed.',
    relatedIds: ['cv_svc', 'lymph_thoracic_duct']
  },
  {
    id: 'cv_aorta',
    name: 'Aorta (Ascending, Arch, Thoracic, Abdominal)',
    latin: 'Aorta',
    systemId: 'cardiovascular',
    subregion: 'Aorta & Principal Branches',
    inPractical: true,
    meshKeys: ['ascending aorta', 'aortic arch', 'thoracic aorta', 'abdominal aorta'],
    aliases: ['aorta', 'ascending aorta', 'aortic arch', 'descending aorta', 'thoracic aorta', 'abdominal aorta'],
    summary: 'Largest elastic artery, subdivided into 4 parts: ascending aorta, aortic arch, thoracic aorta, and abdominal aorta (bifurcating at L4 into common iliac arteries).',
    spatialRelations: 'Arch gives off brachiocephalic trunk, left common carotid, and left subclavian arteries.',
    clinicalPearl: 'Abdominal aorta lies slightly to the left of the midline; the IVC runs alongside it on its right.',
    relatedIds: ['cv_aortic_arch_branches', 'cv_abdominal_branches'],
    practicalQA: { q: 'The aorta is subdivided into 4 parts. Can you name each of them in sequence?', a: '1. Ascending aorta, 2. Aortic arch, 3. Thoracic (descending) aorta, 4. Abdominal (descending) aorta.' }
  },
  {
    id: 'cv_aortic_arch_branches',
    name: 'Aortic Arch Branches',
    latin: 'Truncus brachiocephalicus, a. carotis communis, a. subclavia',
    systemId: 'cardiovascular',
    subregion: 'Aorta & Principal Branches',
    inPractical: true,
    meshKeys: ['brachiocephalic trunk', 'right common carotid artery', 'left common carotid artery', 'right subclavian artery', 'left subclavian artery'],
    aliases: ['brachiocephalic trunk', 'common carotid artery', 'subclavian artery'],
    summary: 'Three major branches from the aortic arch: (1) Brachiocephalic trunk (splits into right common carotid + right subclavian), (2) Left common carotid, (3) Left subclavian.',
    spatialRelations: 'Ascend through the superior mediastinum into the neck and upper limbs.',
    clinicalPearl: 'Asymmetry of origin: right common carotid and subclavian share the brachiocephalic trunk; left ones arise directly from the arch.',
    relatedIds: ['cv_aorta']
  },
  {
    id: 'cv_abdominal_branches',
    name: 'Abdominal Aorta Branches (Coeliac, SMA, Renal, IMA, Iliac)',
    latin: 'Truncus coeliacus, aa. mesentericae, renales, iliacae communes',
    systemId: 'cardiovascular',
    subregion: 'Aorta & Principal Branches',
    inPractical: true,
    meshKeys: ['coeliac trunk', 'superior mesenteric artery', 'inferior mesenteric artery', 'common iliac artery'],
    aliases: ['celiac trunk', 'coeliac trunk', 'superior mesenteric artery', 'inferior mesenteric artery', 'renal artery', 'common iliac artery'],
    summary: 'Unpaired visceral branches supply foregut (coeliac trunk), midgut (SMA), and hindgut (IMA); paired renal arteries supply kidneys; terminates as common iliac arteries.',
    spatialRelations: 'Coeliac trunk (T12), SMA (L1), Renal (L1–L2), IMA (L3), Common iliac bifurcation (L4).',
    clinicalPearl: 'Left renal vein passes anteriorly between the SMA and abdominal aorta ("nutcracker" position).',
    relatedIds: ['cv_aorta', 'cv_portal_vein']
  },
  {
    id: 'cv_ivc',
    name: 'Inferior Vena Cava & Iliac/Renal Tributaries',
    latin: 'Vena cava inferior',
    systemId: 'cardiovascular',
    subregion: 'Great Vessels & Tributaries',
    inPractical: true,
    meshKeys: ['inferior vena cava (abdominal part)', 'inferior vena cava (thoracic part)', 'common iliac vein', 'hepatic veins'],
    aliases: ['inferior vena cava', 'ivc', 'common iliac vein', 'renal vein', 'hepatic vein'],
    summary: 'Formed by union of common iliac veins at L5; receives renal veins and hepatic veins before piercing the diaphragm at T8 to enter the right atrium.',
    spatialRelations: 'Ascends on the right side of the abdominal aorta.',
    clinicalPearl: 'IVC compression by the gravid uterus in late pregnancy can reduce venous return when lying supine.',
    relatedIds: ['cv_aorta', 'cv_portal_vein']
  },
  {
    id: 'cv_portal_vein',
    name: 'Hepatic Portal Vein & Mesenteric/Splenic Veins',
    latin: 'Vena portae hepatis',
    systemId: 'cardiovascular',
    subregion: 'Great Vessels & Tributaries',
    inPractical: true,
    meshKeys: ['hepatic portal vein', 'superior mesenteric vein', 'inferior mesenteric vein', 'splenic vein'],
    aliases: ['hepatic portal vein', 'portal vein', 'superior mesenteric vein', 'inferior mesenteric vein', 'splenic vein'],
    summary: 'Formed posterior to the neck of the pancreas by the union of the superior mesenteric vein and splenic vein (which receives the inferior mesenteric vein).',
    spatialRelations: 'Enters the porta hepatis alongside the proper hepatic artery and common bile duct.',
    clinicalPearl: 'Lacks valves; portal hypertension backs up blood into portocaval anastomoses (oesophageal varices, caput medusae, haemorrhoids).',
    relatedIds: ['dig_liver', 'cv_ivc']
  },

  // ===== 03 LYMPHATIC =====
  {
    id: 'lymph_thoracic_duct',
    name: 'Thoracic Duct & Cisterna Chyli',
    latin: 'Ductus thoracicus et cisterna chyli',
    systemId: 'lymphatic',
    subregion: 'Lymphatic Ducts',
    inPractical: false,
    meshKeys: ['sup:thoracic_duct', 'sup:cisterna_chyli'],
    aliases: ['thoracic duct', 'cisterna chyli'],
    summary: 'Largest lymphatic vessel (~40 cm). Arises from the cisterna chyli at L1–L2, ascends between thoracic aorta and azygos vein, and drains 3/4 of the body into the left venous angle.',
    spatialRelations: 'Passes through the aortic hiatus (T12), crosses from right to left around T5, and arches into the junction of left IJV & subclavian vein.',
    clinicalPearl: 'Injury during thoracic surgery can cause chylothorax (milky, lipid-rich lymph accumulating in the pleural cavity).',
    relatedIds: ['lymph_right_duct', 'cv_svc', 'cv_azygos']
  },
  {
    id: 'lymph_right_duct',
    name: 'Right Lymphatic Duct',
    latin: 'Ductus lymphaticus dexter',
    systemId: 'lymphatic',
    subregion: 'Lymphatic Ducts',
    inPractical: false,
    meshKeys: ['sup:right_lymphatic_duct'],
    aliases: ['right lymphatic duct'],
    summary: 'Short (~1 cm) lymphatic duct draining the right upper quadrant (right head/neck, right upper limb, right thorax — 1/4 of the body) into the right venous angle.',
    spatialRelations: 'Empties at the junction of the right internal jugular and right subclavian veins.',
    clinicalPearl: 'Asymmetric drainage explains why left supraclavicular lymphadenopathy (Virchow\'s node) can signal abdominal malignancy.',
    relatedIds: ['lymph_thoracic_duct']
  },
  {
    id: 'lymph_spleen',
    name: 'Spleen',
    latin: 'Splen (Lien)',
    systemId: 'lymphatic',
    subregion: 'Lymphoid Organs',
    inPractical: false,
    meshKeys: ['sup:spleen'],
    aliases: ['spleen'],
    summary: 'Largest lymphoid organ. White pulp mounts immune responses to blood-borne pathogens; red pulp filters aged RBCs and stores platelets.',
    spatialRelations: 'Located in the left hypochondrium beneath ribs 9–11, posterior to the stomach.',
    clinicalPearl: 'Blunt trauma to the left lower ribs can rupture the spleen, causing life-threatening intraperitoneal haemorrhage.',
    relatedIds: ['dig_stomach', 'cv_portal_vein']
  },
  {
    id: 'lymph_thymus',
    name: 'Thymus',
    latin: 'Thymus',
    systemId: 'lymphatic',
    subregion: 'Lymphoid Organs',
    inPractical: false,
    meshKeys: ['sup:thymus'],
    aliases: ['thymus'],
    summary: 'Bilobed primary lymphoid organ where T-lymphocytes mature and undergo selection. Prominent in childhood and involutes into fibrofatty tissue after puberty.',
    spatialRelations: 'Located in the superior and anterior mediastinum, posterior to the manubrium of the sternum.',
    clinicalPearl: 'Early thymectomy leads to depleted T-cells in the paracortex (deep cortex) of peripheral lymph nodes.',
    relatedIds: ['lymph_nodes']
  },
  {
    id: 'lymph_tonsils',
    name: 'Tonsils (Waldeyer\'s Ring)',
    latin: 'Tonsillae',
    systemId: 'lymphatic',
    subregion: 'Lymphoid Tissues',
    inPractical: false,
    meshKeys: ['sup:tonsils'],
    aliases: ['tonsils', 'palatine tonsil', 'pharyngeal tonsil', 'adenoid', 'lingual tonsil'],
    summary: 'Ring of lymphoid tissue guarding the pharyngeal entrance: pharyngeal (adenoid), tubal, palatine (largest, most often infected), and lingual tonsils.',
    spatialRelations: 'Encircle the nasopharynx and oropharynx.',
    clinicalPearl: 'Enlarged pharyngeal tonsils (adenoids) can obstruct the Eustachian tube opening and nasal breathing in children.',
    relatedIds: ['resp_pharynx']
  },
  {
    id: 'lymph_nodes',
    name: 'Lymph Node Chains',
    latin: 'Nodi lymphoidei',
    systemId: 'lymphatic',
    subregion: 'Lymphoid Organs',
    inPractical: false,
    meshKeys: ['sup:lymph_nodes'],
    aliases: ['lymph node', 'lymph nodes', 'cervical lymph nodes', 'axillary lymph nodes', 'inguinal lymph nodes'],
    summary: 'Bean-shaped encapsulated filters along lymphatic vessels. Superficial cortex houses B-cells; deep cortex (paracortex) houses T-cells; sinuses filter pathogens.',
    spatialRelations: 'Clustered in cervical, axillary, mediastinal, mesenteric, and inguinal regions.',
    clinicalPearl: 'Painful, mobile nodes suggest acute infection; firm, painless, fixed nodes suggest metastatic malignancy.',
    relatedIds: ['lymph_thoracic_duct', 'lymph_thymus']
  },

  // ===== 04 NERVOUS =====
  {
    id: 'ns_cerebrum',
    name: 'Cerebral Lobes, Sulci & Cortex',
    latin: 'Cerebrum',
    systemId: 'nervous',
    subregion: 'Brain',
    inPractical: true,
    meshKeys: ['superior frontal gyrus', 'postcentral gyrus', 'inferior occipital gyrus and sulcus', 'superior temporal gyrus (lateral part)'],
    aliases: ['cerebrum', 'frontal lobe', 'parietal lobe', 'occipital lobe', 'temporal lobe', 'central sulcus', 'lateral fissure'],
    summary: 'Highly folded outer gray matter (cerebral cortex) divided into frontal, parietal, occipital, and temporal lobes by the central sulcus and lateral fissure.',
    spatialRelations: 'Central sulcus separates motor frontal lobe from sensory parietal lobe; lateral fissure separates temporal lobe below.',
    clinicalPearl: 'MCA stroke affects the lateral surface of frontal, parietal, and temporal lobes.',
    relatedIds: ['ns_corpus_callosum', 'ns_basal_ganglia']
  },
  {
    id: 'ns_corpus_callosum',
    name: 'Corpus Callosum',
    latin: 'Corpus callosum',
    systemId: 'nervous',
    subregion: 'Brain (Medial)',
    inPractical: true,
    meshKeys: ['corpus callosum'],
    aliases: ['corpus callosum'],
    summary: 'Thick C-shaped commissural bundle of myelinated nerve fibers interconnecting the left and right cerebral hemispheres.',
    spatialRelations: 'Forms the roof of the lateral ventricles above the thalamus and septum pellucidum.',
    clinicalPearl: 'Allows interhemispheric communication; surgical section (callosotomy) is used in intractable epilepsy.',
    relatedIds: ['ns_cerebrum', 'ns_thalamus'],
    practicalQA: { q: 'Apart from the corpus callosum, do other fibres also connect the two cerebral hemispheres?', a: 'Yes — the anterior commissure, posterior commissure, and hippocampal commissure also interconnect the hemispheres.' }
  },
  {
    id: 'ns_meninges',
    name: 'Cranial & Spinal Meninges',
    latin: 'Meninges (Dura, Arachnoid, Pia mater)',
    systemId: 'nervous',
    subregion: 'Meninges',
    inPractical: true,
    meshKeys: ['spinal dura'],
    aliases: ['meninges', 'dura mater', 'arachnoid mater', 'pia mater'],
    summary: 'Three protective connective tissue layers: tough outer dura mater (forms septa & dural venous sinuses), delicate middle arachnoid mater, and innermost pia mater adhering to brain/cord.',
    spatialRelations: 'Subarachnoid space between arachnoid and pia contains CSF and cerebral blood vessels.',
    clinicalPearl: 'Middle meningeal artery rupture causes epidural haematoma; bridging vein tear causes subdural haematoma.',
    relatedIds: ['ns_ventricles']
  },
  {
    id: 'ns_ventricles',
    name: 'Brain Ventricles & Cerebral Aqueduct',
    latin: 'Ventriculi cerebri et aqueductus mesencephali',
    systemId: 'nervous',
    subregion: 'Ventricles & CSF',
    inPractical: true,
    meshKeys: ['fourth ventricle', 'aqueduct of midbrain'],
    aliases: ['ventricle', 'lateral ventricle', 'third ventricle', 'fourth ventricle', 'cerebral aqueduct', 'interventricular foramen'],
    summary: 'Interconnected CSF-filled cavities: paired lateral ventricles -> interventricular foramen (of Monro) -> 3rd ventricle -> cerebral aqueduct -> 4th ventricle.',
    spatialRelations: 'Cerebral aqueduct runs through the midbrain between 3rd and 4th ventricles.',
    clinicalPearl: 'Choroid plexus produces CSF; blockage of the cerebral aqueduct causes obstructive hydrocephalus.',
    relatedIds: ['ns_brainstem', 'ns_meninges'],
    practicalQA: { q: 'Do you know the structures that produce CSF inside the ventricles?', a: 'The choroid plexus (specialized ependymal cells and capillaries inside the ventricles).' }
  },
  {
    id: 'ns_basal_ganglia',
    name: 'Basal Ganglia (Caudate, Putamen, Globus Pallidus)',
    latin: 'Nuclei basales',
    systemId: 'nervous',
    subregion: 'Motor Control',
    inPractical: true,
    meshKeys: ['caudate nucleus', 'putamen', 'globus pallidus'],
    aliases: ['basal ganglia', 'caudate nucleus', 'putamen', 'globus pallidus', 'substantia nigra'],
    summary: 'Deep subcortical gray matter nuclei (caudate, putamen, globus pallidus) working with midbrain substantia nigra and subthalamic nucleus to regulate voluntary movement.',
    spatialRelations: 'Located deep to the cerebral cortex, lateral to the thalamus and internal capsule.',
    clinicalPearl: 'Degeneration of dopaminergic neurons in the substantia nigra causes Parkinson\'s disease (rigidity, bradykinesia, resting tremor).',
    relatedIds: ['ns_thalamus', 'ns_brainstem']
  },
  {
    id: 'ns_hippocampus',
    name: 'Hippocampus',
    latin: 'Hippocampus',
    systemId: 'nervous',
    subregion: 'Limbic System',
    inPractical: true,
    meshKeys: ['hippocampus'],
    aliases: ['hippocampus'],
    summary: 'Curved limbic structure essential for consolidating short-term into long-term declarative memory.',
    spatialRelations: 'Located on the medial aspect of the temporal lobe, forming the floor of the inferior horn of the lateral ventricle.',
    clinicalPearl: 'Early atrophy of the hippocampus is a hallmark of Alzheimer\'s disease.',
    relatedIds: ['ns_thalamus']
  },
  {
    id: 'ns_thalamus',
    name: 'Thalamus',
    latin: 'Thalamus',
    systemId: 'nervous',
    subregion: 'Diencephalon',
    inPractical: true,
    meshKeys: ['thalamus'],
    aliases: ['thalamus', 'diencephalon'],
    summary: 'Major sensory and motor relay station to the cerebral cortex.',
    spatialRelations: 'Forms the lateral walls of the 3rd ventricle, superior to the hypothalamic sulcus.',
    clinicalPearl: 'Thalamic stroke causes contralateral hemisensory loss (Dejerine-Roussy syndrome).',
    relatedIds: ['ns_hypothalamus', 'ns_corpus_callosum']
  },
  {
    id: 'ns_circle_willis',
    name: 'Circle of Willis',
    latin: 'Circulus arteriosus cerebri',
    systemId: 'nervous',
    subregion: 'Cerebral Vasculature',
    inPractical: true,
    meshKeys: ['anterior cerebral artery', 'anterior communicating artery', 'posterior communicating artery', 'posterior cerebral artery', 'basilar artery', 'internal carotid artery', 'vertebral artery'],
    aliases: ['circle of willis', 'cerebral arterial circle', 'anterior communicating artery', 'posterior communicating artery', 'basilar artery', 'cerebral arteries'],
    summary: 'Arterial anastomosis at the base of the brain joining the internal carotid (anterior) and vertebrobasilar (posterior) circulations via the anterior and posterior communicating arteries.',
    spatialRelations: 'Lies in the interpeduncular and suprasellar cisterns around the optic chiasm, infundibulum and mammillary bodies.',
    clinicalPearl: 'Berry aneurysms most commonly occur at the anterior communicating artery; rupture causes subarachnoid haemorrhage.',
    relatedIds: ['ns_brainstem']
  },
  {
    id: 'ns_hypothalamus',
    name: 'Hypothalamus',
    latin: 'Hypothalamus',
    systemId: 'nervous',
    subregion: 'Diencephalon',
    inPractical: true,
    meshKeys: ['hypothalamus'],
    aliases: ['hypothalamus', 'mammillary body', 'diencephalon'],
    summary: 'Regulates homeostasis, temperature, hunger, autonomic output, and endocrine function via the pituitary.',
    spatialRelations: 'Forms the floor and lower lateral walls of the 3rd ventricle, inferior to the thalamus.',
    clinicalPearl: 'Mammillary bodies of the hypothalamus are part of the limbic system and are damaged in Wernicke-Korsakoff syndrome.',
    relatedIds: ['ns_thalamus', 'ns_hippocampus']
  },
  {
    id: 'ns_brainstem',
    name: 'Brainstem (Midbrain, Pons, Medulla) & Cerebellum',
    latin: 'Truncus encephali et cerebellum',
    systemId: 'nervous',
    subregion: 'Brainstem & Cerebellum',
    inPractical: true,
    meshKeys: ['midbrain', 'pons', 'medulla oblongata', 'tonsil of cerebellum'],
    aliases: ['brainstem', 'midbrain', 'pons', 'medulla', 'medulla oblongata', 'cerebellum'],
    summary: 'Brainstem houses cranial nerve nuclei and vital cardiovascular/respiratory centers. Cerebellum lies posterior to the brainstem for balance and motor coordination.',
    spatialRelations: 'Continues inferiorly through the foramen magnum as the spinal cord.',
    clinicalPearl: 'Raised intracranial pressure can herniate cerebellar tonsils through the foramen magnum, compressing medullary respiratory centers.',
    relatedIds: ['ns_ventricles', 'ns_cranial_nerves']
  },
  {
    id: 'ns_cranial_nerves',
    name: 'Cranial Nerves (CN V Trigeminal & CN X Vagus)',
    latin: 'Nervi craniales',
    systemId: 'nervous',
    subregion: 'Cranial Nerves',
    inPractical: true,
    meshKeys: ['trigeminal nerve (v)', 'vagus nerve (x)'],
    aliases: ['trigeminal nerve', 'cn v', 'vagus nerve', 'cn x', 'cranial nerve'],
    summary: '12 pairs of cranial nerves. CN V (trigeminal) is the primary facial sensory & mastication nerve; CN X (vagus) provides major parasympathetic output to thorax and abdomen.',
    spatialRelations: 'Emerge from the brainstem (CN V from pons; CN X from medulla oblongata).',
    clinicalPearl: 'Parasympathetic cranial nerves are CN III, VII, IX, and X.',
    relatedIds: ['ns_brainstem']
  },
  {
    id: 'ns_sympathetic_spinal',
    name: 'Spinal Cord, Sympathetic Trunk & Plexuses',
    latin: 'Medulla spinalis, truncus sympathicus, plexus',
    systemId: 'nervous',
    subregion: 'Spinal & Peripheral Nerves',
    inPractical: true,
    meshKeys: ['white matter of spinal cord', 'sympathetic trunk', 'ganglia of sympathetic trunk', 'anterior division of inferior trunk of brachial plexus', 'sciatic nerve'],
    aliases: ['spinal cord', 'sympathetic trunk', 'brachial plexus', 'lumbosacral plexus', 'dorsal root ganglion'],
    summary: 'Spinal cord conducts sensory/motor tracts and mediates reflexes. Sympathetic trunks run lateral to the vertebral column. Brachial plexus (C5–T1) and lumbosacral plexus innervate the limbs.',
    spatialRelations: 'Dorsal root ganglia contain sensory neuron cell bodies; sympathetic trunks lie paravertebrally.',
    clinicalPearl: 'Erb-Duchenne palsy (upper trunk C5–C6 injury) produces the classic "waiter\'s tip" posture.',
    relatedIds: ['msk_lower_nerves', 'msk_carpal_tunnel']
  },

  // ===== 05 MUSCULOSKELETAL =====
  {
    id: 'msk_axial_skull_spine',
    name: 'Skull, Foramen Magnum & Vertebral Column',
    latin: 'Cranium et columna vertebralis',
    systemId: 'musculoskeletal',
    subregion: 'Axial Skeleton',
    inPractical: true,
    meshKeys: ['frontal bone', 'occipital bone', 'maxilla', 'mandible', 'atlas (c1)', 'vertebra t6', 'vertebra l3', 'sacrum', 'coccyx'],
    aliases: ['skull', 'foramen magnum', 'maxilla', 'mandible', 'cervical vertebrae', 'thoracic vertebrae', 'lumbar vertebrae', 'sacrum', 'coccyx'],
    summary: 'Axial skeleton protects CNS and thoracic viscera: 8 cranial bones (foramen magnum in occipital bone), 14 facial bones, 7C/12T/5L vertebrae, sacrum (5 fused), coccyx (3–4 fused).',
    spatialRelations: 'Spinal cord/brainstem transitions through the foramen magnum.',
    clinicalPearl: 'Maxilla consists of 2 paired bones; mandible is 1 single bone (the only movable skull bone).',
    relatedIds: ['msk_thoracic_cage'],
    practicalQA: { q: 'Which structure passes through the foramen magnum?', a: 'The brainstem (medulla oblongata) / spinal cord, along with vertebral arteries and spinal accessory nerves.' }
  },
  {
    id: 'msk_thoracic_cage',
    name: 'Sternum & Ribs (12 Pairs)',
    latin: 'Sternum et costae',
    systemId: 'musculoskeletal',
    subregion: 'Axial Skeleton',
    inPractical: true,
    meshKeys: ['manubrium of sternum', 'body of sternum', 'xiphoid process', 'first rib'],
    aliases: ['sternum', 'manubrium', 'xiphoid process', 'ribs', 'first rib'],
    summary: 'Thoracic cage = thoracic vertebrae + sternum (manubrium, body, xiphoid process) + 12 pairs of ribs. The 1st rib is uniquely flat and curved.',
    spatialRelations: 'Sternal angle (manubriosternal joint) marks the 2nd costal cartilage and T4–T5 level.',
    clinicalPearl: 'The 1st rib protects the subclavian vessels and brachial plexus.',
    relatedIds: ['msk_axial_skull_spine', 'msk_shoulder_girdle']
  },
  {
    id: 'msk_shoulder_girdle',
    name: 'Clavicle, Scapula & Rotator Cuff',
    latin: 'Clavicula, scapula et musculi rotatorii',
    systemId: 'musculoskeletal',
    subregion: 'Upper Limb',
    inPractical: true,
    meshKeys: ['clavicle', 'scapula', 'humerus', 'supraspinatus muscle', 'infraspinatus muscle', 'subscapularis muscle', 'teres minor muscle'],
    aliases: ['clavicle', 'scapula', 'humerus', 'rotator cuff', 'supraspinatus'],
    summary: 'Shoulder girdle (clavicle + scapula) articulates with humerus. Rotator cuff muscles (SITS: Supraspinatus, Infraspinatus, Teres minor, Subscapularis) stabilize the shoulder joint.',
    spatialRelations: 'Scapular spine is posterior; glenoid cavity faces laterally.',
    clinicalPearl: 'Supraspinatus tendon is most frequently impinged or torn beneath the acromion.',
    relatedIds: ['msk_carpal_tunnel']
  },
  {
    id: 'msk_forearm_hand',
    name: 'Radius',
    latin: 'Radius',
    systemId: 'musculoskeletal',
    subregion: 'Upper Limb',
    inPractical: true,
    meshKeys: ['radius'],
    aliases: ['radius', 'radial head', 'styloid process of radius'],
    summary: 'Lateral forearm bone; pivots around the ulna during pronation and supination.',
    spatialRelations: 'Articulates proximally with the capitulum of the humerus and distally with the scaphoid and lunate.',
    clinicalPearl: 'Colles fracture is a distal radius fracture ("dinner fork" deformity) from falling on an outstretched hand.',
    relatedIds: ['msk_ulna', 'msk_carpals']
  },
  {
    id: 'msk_ulna',
    name: 'Ulna',
    latin: 'Ulna',
    systemId: 'musculoskeletal',
    subregion: 'Upper Limb',
    inPractical: true,
    meshKeys: ['ulna'],
    aliases: ['ulna', 'olecranon', 'trochlear notch'],
    summary: 'Medial forearm bone forming the main hinge joint at the elbow via the olecranon and trochlear notch.',
    spatialRelations: 'Joined to the radius along its shaft by the fibrous interosseous membrane.',
    clinicalPearl: 'Nightstick fracture is an isolated ulnar shaft fracture from a direct blow.',
    relatedIds: ['msk_forearm_hand', 'msk_carpals']
  },
  {
    id: 'msk_carpals',
    name: 'Carpal Bones',
    latin: 'Ossa carpi',
    systemId: 'musculoskeletal',
    subregion: 'Upper Limb',
    inPractical: true,
    meshKeys: ['scaphoid bone', 'lunate bone'],
    aliases: ['carpals', 'scaphoid', 'lunate', 'triquetrum', 'pisiform'],
    summary: 'Eight carpal bones arranged in proximal (Scaphoid, Lunate, Triquetrum, Pisiform) and distal (Trapezium, Trapezoid, Capitate, Hamate) rows.',
    spatialRelations: 'Form the carpal arch roofed by the flexor retinaculum.',
    clinicalPearl: 'Scaphoid is the most commonly fractured carpal bone, risking avascular necrosis.',
    relatedIds: ['msk_carpal_tunnel']
  },
  {
    id: 'msk_carpal_tunnel',
    name: 'Carpal Tunnel & Median Nerve',
    latin: 'Canalis carpi et nervus medianus',
    systemId: 'musculoskeletal',
    subregion: 'Muscles & Fasciae',
    inPractical: true,
    meshKeys: ['median nerve', 'long head of biceps brachii', 'long head of triceps brachii'],
    aliases: ['carpal tunnel', 'median nerve', 'retinaculum', 'biceps brachii', 'triceps brachii'],
    summary: 'Flexor retinaculum roofs the carpal tunnel, holding forearm flexor tendons and the median nerve.',
    spatialRelations: 'Median nerve passes deep to the flexor retinaculum at the wrist.',
    clinicalPearl: 'Compression of the median nerve in the carpal tunnel causes numbness in the lateral 3.5 digits and thenar wasting.',
    relatedIds: ['msk_forearm_hand']
  },
  {
    id: 'msk_pelvis_lower_limb',
    name: 'Bony Pelvis, Femur, Knee & Leg Bones',
    latin: 'Pelvis, femur, patella, tibia, fibula',
    systemId: 'musculoskeletal',
    subregion: 'Lower Limb & Joints',
    inPractical: true,
    meshKeys: ['hip bone', 'femur', 'patella', 'tibia', 'fibula', 'calcaneus'],
    aliases: ['hip bone', 'pelvis', 'femur', 'patella', 'tibia', 'fibula', 'tarsals', 'knee joint'],
    summary: 'Bony pelvis = hip bones + sacrum + coccyx. Femur (trochanters, condyles) articulates at the synovial knee joint (cruciate ligaments, menisci, bursae) with tibia and patella.',
    spatialRelations: 'Tibia bears weight medially; fibula is lateral (fibular head superiorly, lateral malleolus inferiorly).',
    clinicalPearl: 'Fibular neck is wrapped by the common fibular nerve — fracture here causes foot drop.',
    relatedIds: ['msk_lower_nerves']
  },
  {
    id: 'msk_lower_nerves',
    name: 'Lower Limb Compartment Nerves (Femoral, Obturator, Sciatic, Tibial, Fibular)',
    latin: 'Nervi membri inferioris',
    systemId: 'musculoskeletal',
    subregion: 'Muscles & Nerves',
    inPractical: true,
    meshKeys: ['femoral nerve', 'obturator nerve', 'sciatic nerve', 'tibial nerve', 'common fibular nerve'],
    aliases: ['femoral nerve', 'obturator nerve', 'sciatic nerve', 'tibial nerve', 'common fibular nerve'],
    summary: 'Compartment rule: Obturator (adductors), Femoral (anterior thigh: hip flexion/knee extension), Sciatic (posterior thigh), Tibial (posterior leg: plantarflexion), Common fibular (anterior/lateral leg: dorsiflexion/eversion).',
    spatialRelations: 'Sciatic nerve exits pelvis inferior to piriformis and bifurcates into tibial and common fibular nerves.',
    clinicalPearl: 'Common fibular nerve injury -> loss of dorsiflexion ("foot drop").',
    relatedIds: ['msk_pelvis_lower_limb']
  },

  // ===== 06 DIGESTIVE =====
  {
    id: 'dig_oral',
    name: 'Oral Cavity, Tongue & Salivary Glands',
    latin: 'Cavitas oris et glandulae salivariae',
    systemId: 'digestive',
    subregion: 'Upper GI',
    inPractical: true,
    meshKeys: ['tongue', 'parotid gland', 'submandibular gland', 'sublingual gland'],
    aliases: ['oral cavity', 'tongue', 'parotid gland', 'submandibular gland', 'sublingual gland', 'salivary glands'],
    summary: 'Three pairs of major salivary glands: parotid (serous, Stensen\'s duct opposite upper 2nd molar), submandibular (mixed), and sublingual (mucous).',
    spatialRelations: 'Parotid lies anterior/inferior to the ear; submandibular and sublingual lie in the floor of the mouth.',
    clinicalPearl: 'Facial nerve (CN VII) branches run through the parotid gland — parotid tumours can cause facial palsy.',
    relatedIds: ['resp_palate']
  },
  {
    id: 'dig_oesophagus_stomach',
    name: 'Oesophagus & Stomach',
    latin: 'Oesophagus et gaster',
    systemId: 'digestive',
    subregion: 'Alimentary Canal',
    inPractical: true,
    meshKeys: ['oesophagus', 'stomach', 'mucosa of stomach'],
    aliases: ['esophagus', 'oesophagus', 'stomach', 'rugae', 'pylorus', 'fundus'],
    summary: 'Oesophagus (~25 cm) pierces the diaphragm at T10 to enter the J-shaped stomach (cardia, fundus, body, pylorus). Internal gastric mucosa is thrown into rugae.',
    spatialRelations: 'Stomach lies in the left upper quadrant (epigastric/left hypochondriac), suspended by greater and lesser omenta.',
    clinicalPearl: 'Three muscle layers (oblique, circular, longitudinal) allow mechanical churning of chyme.',
    relatedIds: ['dig_small_intestine', 'dig_liver']
  },
  {
    id: 'dig_small_intestine',
    name: 'Small Intestine (Duodenum, Jejunum, Ileum)',
    latin: 'Intestinum tenue',
    systemId: 'digestive',
    subregion: 'Alimentary Canal',
    inPractical: true,
    meshKeys: ['duodenum', 'jejunum'],
    aliases: ['small intestine', 'duodenum', 'jejunum', 'ileum'],
    summary: 'Primary site of chemical digestion and nutrient absorption (villi & microvilli). C-shaped duodenum receives bile and pancreatic secretions; jejunum and ileum are suspended by mesentery.',
    spatialRelations: 'Duodenum curves around the head of the pancreas; ileum terminates at the ileocecal valve.',
    clinicalPearl: 'Terminal ileum contains abundant Peyer\'s patches (MALT) and absorbs vitamin B12 and bile salts.',
    relatedIds: ['dig_pancreas', 'dig_large_intestine']
  },
  {
    id: 'dig_large_intestine',
    name: 'Large Intestine (Colon, Appendix, Rectum)',
    latin: 'Intestinum crassum',
    systemId: 'digestive',
    subregion: 'Alimentary Canal',
    inPractical: true,
    meshKeys: ['vermiform appendix', 'ascending colon', 'transverse colon', 'descending colon', 'sigmoid colon', 'free taenia'],
    aliases: ['large intestine', 'colon', 'cecum', 'appendix', 'ascending colon', 'transverse colon', 'descending colon', 'sigmoid colon', 'rectum', 'taeniae coli'],
    summary: 'Absorbs water and electrolytes. Distinguished externally by 3 longitudinal taeniae coli, sacculations (haustra), and omental appendices.',
    spatialRelations: 'Frames the small intestine around the abdominal periphery; sigmoid colon continues into the rectum.',
    clinicalPearl: 'McBurney\'s point (1/3 from ASIS to umbilicus) marks the base of the vermiform appendix.',
    relatedIds: ['dig_small_intestine', 'cv_abdominal_branches']
  },
  {
    id: 'dig_liver',
    name: 'Liver & Gallbladder',
    latin: 'Hepar et vesica biliaris',
    systemId: 'digestive',
    subregion: 'Accessory Organs',
    inPractical: true,
    meshKeys: ['liver', 'gallbladder', 'bile duct'],
    aliases: ['liver', 'gallbladder', 'bile duct', 'porta hepatis'],
    summary: 'Largest internal organ (right, left, caudate, quadrate lobes). Functional units are hexagonal hepatic lobules with portal triads. Gallbladder stores and concentrates bile.',
    spatialRelations: 'Lies in the right hypochondrium beneath the diaphragm; gallbladder sits on the visceral surface.',
    clinicalPearl: 'Gallstones can impact in the cystic duct or common bile duct, causing biliary colic and obstructive jaundice.',
    relatedIds: ['cv_portal_vein', 'dig_pancreas']
  },
  {
    id: 'dig_pancreas',
    name: 'Pancreas',
    latin: 'Pancreas',
    systemId: 'digestive',
    subregion: 'Accessory Organs',
    inPractical: true,
    meshKeys: ['pancreas', 'pancreatic duct'],
    aliases: ['pancreas', 'pancreatic duct'],
    summary: 'Retroperitoneal gland (head, uncinate process, neck, body, tail) with both exocrine (digestive enzymes via pancreatic duct) and endocrine (islets of Langerhans) functions.',
    spatialRelations: 'Head sits in the C-loop of the duodenum; tail extends to the splenic hilum.',
    clinicalPearl: 'Pancreatic head tumours can compress the common bile duct, causing painless obstructive jaundice.',
    relatedIds: ['dig_small_intestine', 'dig_liver']
  },

  // ===== 07 UROGENITAL =====
  {
    id: 'ug_kidney',
    name: 'Kidneys',
    latin: 'Renes',
    systemId: 'urogenital',
    subregion: 'Urinary Tract',
    inPractical: true,
    meshKeys: ['kidney', 'renal pelvis'],
    aliases: ['kidney', 'kidneys', 'renal pelvis', 'renal cortex', 'renal medulla'],
    summary: 'Paired retroperitoneal organs filtering plasma to form urine. Internally organized into outer cortex, inner medulla (renal pyramids), calyces, and renal pelvis.',
    spatialRelations: 'Right kidney sits slightly lower than the left due to the liver; encased in fibrous capsule, perirenal fat, and renal fascia.',
    clinicalPearl: 'Left renal vein is longer and receives the left gonadal and left suprarenal veins.',
    relatedIds: ['ug_ureter', 'cv_abdominal_branches']
  },
  {
    id: 'ug_ureter',
    name: 'Ureters',
    latin: 'Ureteres',
    systemId: 'urogenital',
    subregion: 'Urinary Tract',
    inPractical: true,
    meshKeys: ['ureter'],
    aliases: ['ureter', 'ureters'],
    summary: 'Retroperitoneal muscular tubes conveying urine from renal pelvis to urinary bladder via peristalsis.',
    spatialRelations: 'Descend on psoas major, cross posterior to gonadal vessels and anterior to common/external iliac vessels at the pelvic brim.',
    clinicalPearl: 'Three classic sites of kidney stone obstruction: (1) Pelvi-ureteric junction, (2) Pelvic brim, (3) Vesico-ureteric junction.',
    relatedIds: ['ug_kidney', 'ug_bladder']
  },
  {
    id: 'ug_bladder',
    name: 'Urinary Bladder & Urethra',
    latin: 'Vesica urinaria et urethra',
    systemId: 'urogenital',
    subregion: 'Urinary Tract',
    inPractical: true,
    meshKeys: ['urinary bladder', 'urethra'],
    aliases: ['urinary bladder', 'bladder', 'urethra', 'trigone'],
    summary: 'Hollow muscular reservoir (detrusor muscle) with smooth triangular trigone at its base. Female urethra is short (~4 cm); male urethra (~20 cm) has prostatic, membranous, and spongy parts.',
    spatialRelations: 'Lies posterior to the pubic symphysis; in females, anterior to the vagina/uterus.',
    clinicalPearl: 'The short female urethra predisposes women to ascending urinary tract infections (UTIs).',
    relatedIds: ['ug_ureter', 'ug_prostate', 'ug_uterus']
  },
  {
    id: 'ug_prostate',
    name: 'Prostate, Testis & Spermatic Cord',
    latin: 'Prostata, testis et funiculus spermaticus',
    systemId: 'urogenital',
    subregion: 'Male Reproductive',
    inPractical: true,
    meshKeys: ['prostate', 'testis', 'epididymis', 'ductus deferens', 'seminal gland', 'inguinal ligament'],
    aliases: ['prostate', 'testis', 'epididymis', 'ductus deferens', 'vas deferens', 'seminal vesicle', 'inguinal canal', 'spermatic cord'],
    summary: 'Testes descend through the inguinal canal into the scrotum. Sperm travel via epididymis -> ductus deferens (in spermatic cord) -> ejaculatory duct -> prostatic urethra.',
    spatialRelations: 'Prostate surrounds the prostatic urethra inferior to the bladder neck; inguinal canal transmits spermatic cord.',
    clinicalPearl: 'Benign prostatic hyperplasia (BPH) compresses the prostatic urethra, causing urinary hesitancy and frequency.',
    relatedIds: ['ug_bladder']
  },
  {
    id: 'ug_uterus',
    name: 'Uterus, Ovaries & Uterine Tubes (Female Pelvis)',
    latin: 'Uterus, ovaria et tubae uterinae',
    systemId: 'urogenital',
    subregion: 'Female Reproductive',
    inPractical: true,
    meshKeys: ['sup:uterus'],
    aliases: ['uterus', 'ovary', 'ovaries', 'uterine tube', 'fallopian tube', 'cervix', 'vagina', 'pouch of douglas'],
    summary: 'Inverted pear-shaped anteverted/anteflexed uterus supported by broad, cardinal, uterosacral, and round ligaments, plus levator ani.',
    spatialRelations: 'Lies between the urinary bladder (vesicouterine pouch) and rectum (rectouterine Pouch of Douglas).',
    clinicalPearl: 'Distal uterine tube opens into the peritoneal cavity, allowing pelvic inflammatory disease (PID) to spread into the peritoneum.',
    relatedIds: ['ug_bladder']
  }
];

export const GUIDED_STEPS = {
  terminology: [
    {
      id: 'term_1',
      title: 'Standard Anatomical Position',
      slideRef: 'Course Outline · Terminology',
      concept: 'All anatomical directions assume the body stands upright, facing forward, arms at the sides with palms facing anteriorly (supinated), and feet together.',
      lookFor: 'Full standing skeleton oriented anteriorly with radius and ulna parallel.',
      layers: ['skeleton'], ghostLayers: [], supplemental: [],
      hideKeys: [], focusKeys: ['manubrium of sternum', 'radius', 'femur'],
      cameraOffset: [0, 0.08, 2.35]
    },
    {
      id: 'term_2',
      title: 'Sagittal & Midsagittal Planes',
      slideRef: 'Course Outline · Terminology',
      concept: 'A vertical plane dividing the body into left and right parts. The midsagittal (median) plane passes through the midline to create equal halves.',
      lookFor: 'Blue vertical sagittal plane bisecting the skull, sternum, and vertebral column.',
      layers: ['skeleton'], ghostLayers: [], supplemental: ['planes'], activePlane: 'sagittal',
      hideKeys: [], focusKeys: ['manubrium of sternum', 'vertebra t6'],
      cameraOffset: [2.1, 0.08, 0.15]
    },
    {
      id: 'term_3',
      title: 'Coronal (Frontal) Plane',
      slideRef: 'Course Outline · Terminology',
      concept: 'Vertical plane dividing the body into anterior (front) and posterior (back) parts.',
      lookFor: 'Teal coronal plane dividing anterior and posterior aspects.',
      layers: ['skeleton'], ghostLayers: [], supplemental: ['planes'], activePlane: 'coronal',
      hideKeys: [], focusKeys: ['body of sternum', 'vertebra t6'],
      cameraOffset: [0, 0.08, 2.25]
    },
    {
      id: 'term_4',
      title: 'Transverse (Horizontal) Plane',
      slideRef: 'Course Outline · Terminology',
      concept: 'Horizontal plane dividing the body into superior (upper) and inferior (lower) parts — standard CT/MRI axial slice.',
      lookFor: 'Amber horizontal transverse plane intersecting the thoracic cage.',
      layers: ['skeleton'], ghostLayers: [], supplemental: ['planes'], activePlane: 'transverse',
      hideKeys: [], focusKeys: ['body of sternum', 'vertebra t6'],
      cameraOffset: [0, 1.55, 0.35]
    }
  ],
  respiratory: [
    {
      id: 'resp_g1',
      title: 'Nasal Cavity & Paranasal Sinuses',
      slideRef: 'Slides p. 10',
      concept: 'The nasal septum (anterior cartilage, posterior vomer/ethmoid) divides the cavity; 3 conchae project from the lateral wall, and 4 pairs of paranasal sinuses lighten the skull.',
      lookFor: 'Parasagittal half-head cutaway revealing the nasal septum, conchae, palate, and frontal/sphenoid sinuses.',
      layers: ['skeleton', 'visceral'], ghostLayers: [], supplemental: [],
      clip: { axis: 'x', pos: 0.005, flip: false },
      hideKeys: [],
      focusKeys: ['nasal septal cartilage', 'inferior nasal concha bone', 'sinus of frontal bone', 'sinus of sphenoid bone', 'soft palate'],
      cameraOffset: [0.36, 0.03, 0.12]
    },
    {
      id: 'resp_g2', zoom: 1,
      title: 'Laryngeal Cartilages & Epiglottis',
      slideRef: 'Slides p. 13',
      concept: 'The larynx houses 9 cartilages. The epiglottis attaches to the thyroid cartilage and folds over the laryngeal inlet during swallowing; cricoid is the only complete ring.',
      lookFor: 'Laryngopharynx, tongue, and mandible are removed so the epiglottis, thyroid, and cricoid cartilages are completely unobstructed.',
      layers: ['skeleton', 'visceral'], ghostLayers: [], supplemental: [],
      showOnlyFromLayer: { visceral: ['epiglottis', 'trachea'], skeleton: ['thyroid cartilage', 'cricoid cartilage', 'arytenoid cartilage', 'hyoid bone'] },
      hideKeys: [],
      focusKeys: ['epiglottis', 'thyroid cartilage', 'cricoid cartilage'],
      cameraOffset: [0.24, 0.04, 0.36]
    },
    {
      id: 'resp_g3',
      title: 'Trachea, Carina & Bronchial Asymmetry',
      slideRef: 'Slides p. 15',
      concept: 'The trachea bifurcates at the carina (T4–T5). The right main bronchus is wider, shorter, and more vertical than the left—so aspirated objects lodge in the right lung.',
      lookFor: 'Lungs are removed so you can clearly compare the right vs left main bronchus angle.',
      clinicalPearl: 'Carina distortion on bronchoscopy suggests subcarinal lymphadenopathy.',
      layers: ['skeleton', 'visceral'], ghostLayers: ['skeleton'], supplemental: [],
      showOnlyFromLayer: { visceral: ['trachea', '*bronchus*', 'epiglottis'] },
      hideKeys: [],
      focusKeys: ['trachea', 'right main bronchus', 'left main bronchus'],
      cameraOffset: [0.08, 0.04, 0.45]
    },
    {
      id: 'resp_g4',
      title: 'Right (3 Lobes) vs Left (2 Lobes) Lungs',
      slideRef: 'Slides p. 15',
      concept: 'Right lung has 3 lobes (horizontal + oblique fissures). Left lung has 2 lobes (oblique fissure), the cardiac notch, and the lingula.',
      bullets: [
        '<strong>Right Lung (3 Lobes):</strong> Superior, Middle, and Inferior lobes separated by Horizontal + Oblique fissures; shorter/wider due to liver.',
        '<strong>Left Lung (2 Lobes):</strong> Superior and Inferior lobes separated by Oblique fissure; features <em>cardiac notch</em> &amp; <em>lingula</em>.',
        '<strong>Clinical:</strong> Right main bronchus is wider, shorter, and more vertical — aspirated foreign bodies lodge in the right lung.'
      ],
      table: { headers: ['Feature', 'Right Lung', 'Left Lung'], rows: [['Lobes', '3 (Sup, Mid, Inf)', '2 (Sup, Inf)'], ['Fissures', 'Horizontal + Oblique', 'Oblique only'], ['Main Bronchus', 'Wider, shorter, vertical', 'Narrower, longer, oblique'], ['Unique', 'Shorter (liver below)', 'Cardiac notch & lingula']] },
      lookFor: 'Only the two lungs and their lobes are shown, color-coded by lobe (blue = right, rose = left) with labels.',
      layers: ['visceral'], ghostLayers: [], supplemental: [],
      noHighlight: true,
      showOnlyFromLayer: { visceral: ['*lung*'] },
      colorGroups: [
        { keys: ['superior lobe of right lung'], color: '#2563EB' },
        { keys: ['middle lobe of right lung'], color: '#38BDF8' },
        { keys: ['inferior lobe of right lung'], color: '#0284C7' },
        { keys: ['superior lobe of left lung'], color: '#E11D48' },
        { keys: ['inferior lobe of left lung'], color: '#FB7185' }
      ],
      hideKeys: [], focusKeys: ['superior lobe of right lung', 'middle lobe of right lung', 'inferior lobe of right lung', 'superior lobe of left lung', 'inferior lobe of left lung'],
      labelKeys: ['superior lobe of right lung', 'middle lobe of right lung', 'inferior lobe of right lung', 'superior lobe of left lung', 'inferior lobe of left lung'],
      cameraOffset: [0.16, 0.06, 0.72]
    },
    {
      id: 'resp_g5',
      title: 'Diaphragm & Costodiaphragmatic Recess',
      slideRef: 'Slides p. 21',
      concept: 'The dome-shaped diaphragm (phrenic nerve C3–C5) is the chief muscle of inspiration. Pleural fluid collects in the costodiaphragmatic recess.',
      lookFor: 'Dome-shaped diaphragm highlighted beneath the lungs with all other chest muscles hidden.',
      layers: ['skeleton', 'visceral', 'muscular'], ghostLayers: ['skeleton'], supplemental: [],
      showOnlyFromLayer: { muscular: ['diaphragm'], visceral: ['superior lobe of right lung', 'middle lobe of right lung', 'inferior lobe of right lung', 'superior lobe of left lung', 'inferior lobe of left lung', 'trachea'] },
      hideKeys: [],
      focusKeys: ['diaphragm'],
      cameraOffset: [0.22, -0.04, 0.65]
    },
    {
      id: 'resp_g6',
      title: 'Muscles of Respiration & Lungs in situ',
      slideRef: 'Slides p. 24',
      concept: 'Quiet inspiration: diaphragm (phrenic nerve C3-C5) contracts and descends while external intercostals elevate the ribs. Expiration is passive; internal and innermost intercostals assist forced expiration.',
      bullets: [
        '<strong>Diaphragm:</strong> chief muscle of inspiration; dome flattens and increases vertical thoracic dimension.',
        '<strong>External intercostals:</strong> fibres run downward and forward; elevate ribs (bucket-handle motion).',
        '<strong>Internal / innermost intercostals:</strong> fibres run downward and backward; depress ribs in forced expiration.',
        '<strong>Lungs (shaded):</strong> sit above the diaphragm and are enclosed by the ribcage.'
      ],
      lookFor: 'Diaphragm and intercostal muscle layers shown solid; lungs and ribs shaded for position.',
      clinicalPearl: 'Phrenic nerve injury paralyses one hemidiaphragm, which rises on chest X-ray.',
      layers: ['muscular', 'skeleton', 'visceral'], ghostLayers: ['skeleton'], supplemental: [],
      noHighlight: true,
      showOnlyFromLayer: { muscular: ['diaphragm', '*intercostal muscles*'] },
      context: { visceral: ['*lung*'] },
      colorGroups: [
        { keys: ['diaphragm'], color: '#EF4444' },
        { keys: ['external intercostal muscles'], color: '#F59E0B' },
        { keys: ['internal intercostal muscles', 'innermost intercostal muscles'], color: '#3B82F6' }
      ],
      hideKeys: ['*fascia*'],
      focusKeys: ['diaphragm', 'external intercostal muscles', 'internal intercostal muscles'],
      labelKeys: ['diaphragm', 'external intercostal muscles', 'internal intercostal muscles'],
      cameraOffset: [0.2, 0.04, 0.8]
    },
    {
      id: 'resp_g7', title: 'The Airway & the Pleura', slideRef: 'S01',
      concept: 'Air passes the pharynx, larynx, trachea and bronchi to reach the lungs. Each lung sits in its own pleural sac.',
      bullets: ['<strong>Visceral pleura</strong> sticks to the lung.', '<strong>Parietal pleura</strong> lines the chest wall and diaphragm.', '<strong>Pleural cavity</strong> is the thin fluid-filled gap between them.'],
      lookFor: 'The airway from the throat to the bronchi, with the lungs shaded.',
      layers: ['visceral', 'skeleton'], ghostLayers: [], supplemental: [], noHighlight: true,
      showOnlyFromLayer: { visceral: ['nasopharynx', 'oropharynx', 'laryngopharynx', 'epiglottis', 'trachea', '*bronchus*', 'pleura'], skeleton: ['thyroid cartilage', 'cricoid cartilage'] },
      context: { visceral: ['*lobe of right lung*', '*lobe of left lung*'] },
      hideKeys: [], focusKeys: ['trachea', 'right main bronchus', 'left main bronchus', 'laryngopharynx'], cameraOffset: [0.28, 0.04, 0.6]
    }
  ],
  cardiovascular: [
    {
      id: 'cv_g1',
      title: 'Heart Chambers & Great Vessels',
      slideRef: 'Slides p. 16',
      concept: 'Right atrium receives SVC/IVC; right ventricle pumps to the pulmonary trunk; left atrium receives pulmonary veins; thick-walled left ventricle pumps into the aorta.',
      lookFor: 'Intact anterior heart with right and left atria highlighted against the natural arterial-crimson and venous-cobalt great vessels.',
      layers: ['cardiovascular', 'skeleton'], ghostLayers: ['skeleton'], supplemental: [],
      showOnlyFromLayer: { cardiovascular: ['*atrium*', '*ventricle*', 'ascending aorta', 'superior vena cava', 'inferior vena cava (thoracic part)', 'pulmonary trunk', '*pulmonary artery*', '*pulmonary vein*'] },
      hideKeys: [],
      focusKeys: ['right atrium', 'left atrium'],
      cameraOffset: [0.12, 0.04, 0.44]
    },
    {
      id: 'cv_g1b',
      title: 'Heart Interior: Valves & Papillary Muscles',
      slideRef: 'Slides p. 10',
      concept: 'AV valves (tricuspid 3 cusps, mitral 2 cusps) are anchored by chordae tendineae to papillary muscles; semilunar valves guard the pulmonary trunk and aorta.',
      bullets: [
        '<strong>AV Valves (S1 "Lub"):</strong> Tricuspid (3 cusps, RV) &amp; Mitral/Bicuspid (2 cusps, LV), anchored by chordae tendineae to papillary muscles.',
        '<strong>Semilunar Valves (S2 "Dup"):</strong> Pulmonary valve (RV → pulmonary trunk) &amp; Aortic valve (LV → ascending aorta).',
        '<strong>Cardiac Cycle:</strong> In systole the outflow valves are open and the inflow valves shut. In diastole it is the reverse. In the guided tour, an open valve turns green.'
      ],
      table: { headers: ['Valve', 'Cusps', 'Sound', 'Systole / Diastole'], rows: [['Tricuspid (R AV)', '3', 'S1 (Lub)', 'Closed / Open'], ['Mitral (L AV)', '2', 'S1 (Lub)', 'Closed / Open'], ['Pulmonary SL', '3', 'S2 (Dup)', 'Open / Closed'], ['Aortic SL', '3', 'S2 (Dup)', 'Open / Closed']] },
      lookFor: 'The heart wall is rendered translucent so you can clearly inspect the solid internal papillary muscles, valve leaflets, ascending aorta, and pulmonary trunk.',
      layers: ['cardiovascular'], ghostLayers: [], supplemental: [],
      showOnlyFromLayer: { cardiovascular: ['*atrium*', '*ventricle*', '*papillary*', '*leaflet*', '*valve*', 'ascending aorta', 'pulmonary trunk'] },
      translucentKeys: ['right atrium', 'left atrium', 'right ventricle', 'left ventricle'],
      // In the tour the chambers are cut open: right side blue, left side red
      tour: {
        translucentKeys: [], keepRest: true,
        hideKeys: ['*leaflet of right atrioventricular valve*', '*leaflet of left atrioventricular valve*', '*vein of left ventricle*', 'anterior papillary muscle of right ventricle'],
        colorGroups: [
          { color: '#234689', keys: ['right atrium', 'right ventricle', 'pulmonary trunk'] },
          { color: '#86202c', keys: ['left atrium', 'left ventricle', 'ascending aorta'] },
          { color: '#d98a45', keys: ['*papillary*'] }
        ],
        cuts: [
          { keys: ['right ventricle'], n: [0, 0, -1], at: [0, 0, 0.036] },
          { keys: ['right atrium'], n: [0, 0, -1], at: [0, 0, 0.018] },
          { keys: ['left ventricle'], n: [0, 0, -1], at: [0, 0, 0.014] },
          { keys: ['left atrium'], n: [0, 0, -1], at: [0, 0, 0.0] },
          { keys: ['pulmonary trunk'], n: [0, 0, -1], at: [0, 0, 0.036] },
          { keys: ['ascending aorta'], n: [0, 0, -1], at: [0, 0, 0.009] }
        ]
      },
      hideKeys: [],
      focusKeys: ['anterior papillary muscle of right ventricle', 'inferior papillary muscle of left ventricle', 'anterior semilunar leaflet of pulmonary valve', 'inferior leaflet of right atrioventricular valve', 'posterior leaflet of left atrioventricular valve'],
      labelKeys: ['anterior papillary muscle of right ventricle', 'inferior papillary muscle of left ventricle', 'anterior semilunar leaflet of pulmonary valve', 'inferior leaflet of right atrioventricular valve', 'posterior leaflet of left atrioventricular valve'],
      cameraOffset: [0.06, 0.02, 0.36]
    },
    {
      id: 'cv_g2',
      title: 'Coronary Arteries & Coronary Sinus',
      slideRef: 'Slides p. 21',
      concept: 'LCA (LAD + circumflex) and RCA arise from the aortic sinuses. Cardiac veins converge into the coronary sinus opening into the right atrium.',
      bullets: [
        '<strong>Left Coronary Artery (LCA):</strong> Arises from left aortic sinus → divides into LAD (anterior interventricular) &amp; Circumflex artery.',
        '<strong>Right Coronary Artery (RCA):</strong> Arises from right aortic sinus → supplies RA, RV, SA/AV nodes (in most).',
        '<strong>Coronary Sinus:</strong> Main venous channel in posterior AV groove, emptying directly into the Right Atrium.'
      ],
      lookFor: 'Left coronary artery, right coronary artery, circumflex branch, and posterior coronary sinus.',
      clinicalPearl: 'LAD occlusion ("widowmaker") causes anterior LV infarction.',
      layers: ['cardiovascular', 'visceral', 'skeleton'], ghostLayers: [], supplemental: [],
      context: { skeleton: ['body of sternum', 'manubrium of sternum'], visceral: ['*lung*'] },
      showOnlyFromLayer: { cardiovascular: ['*atrium*', '*ventricle*', '*coronary*', 'circumflex artery of heart', '*interventricular artery*', '*cardiac vein*', 'ascending aorta'] },
      hideKeys: [], focusKeys: ['left coronary artery', 'right coronary artery', 'circumflex artery of heart', 'coronary sinus'],
      labelKeys: ['left coronary artery', 'right coronary artery', 'circumflex artery of heart', 'coronary sinus'],
      cameraOffset: [0.2, 0.03, 0.36]
    },
    {
      id: 'cv_g3',
      title: 'Four Parts of the Aorta & Arch Branches',
      slideRef: 'Slides p. 2',
      concept: 'Ascending aorta -> Aortic arch (brachiocephalic trunk, L. common carotid, L. subclavian) -> Thoracic aorta -> Abdominal aorta (bifurcating at L4).',
      lookFor: 'Full course of the aorta and its 3 arch branches.',
      layers: ['cardiovascular', 'skeleton'], ghostLayers: ['skeleton'], supplemental: [],
      showOnlyFromLayer: { cardiovascular: ['*aorta*', 'aortic arch', 'brachiocephalic trunk', '*common carotid*', '*subclavian artery*', 'coeliac trunk', '*mesenteric artery*', '*renal artery*', 'common iliac artery'] },
      hideKeys: [], focusKeys: ['ascending aorta', 'aortic arch', 'brachiocephalic trunk', 'thoracic aorta', 'abdominal aorta'],
      cameraOffset: [0.22, 0.06, 0.62]
    },
    {
      id: 'cv_g4', colorGroups: [{ keys: ['hepatic portal vein', 'superior mesenteric vein', 'splenic vein', 'inferior mesenteric vein'], color: '#A78BFA' }],
      title: 'Hepatic Portal Vein & Abdominal Tributaries',
      slideRef: 'Slides p. 24',
      concept: 'SMV + splenic vein (receiving IMV) form the hepatic portal vein, delivering nutrient-rich GI blood to the liver before entering the IVC via hepatic veins.',
      lookFor: 'Portal vein, splenic vein, and mesenteric vessels.',
      layers: ['cardiovascular', 'skeleton'], ghostLayers: ['skeleton'], supplemental: [],
      showOnlyFromLayer: { cardiovascular: ['hepatic portal vein', '*mesenteric vein*', 'splenic vein', 'hepatic veins', 'inferior vena cava (abdominal part)', 'inferior vena cava (thoracic part)', 'common iliac vein', '*renal vein*'] },
      hideKeys: [], focusKeys: ['hepatic portal vein', 'superior mesenteric vein', 'splenic vein', 'inferior vena cava (abdominal part)'],
      cameraOffset: [0.16, 0.04, 0.54]
    },
    {
      id: 'cv_g5', zoom: 1.15, cameraKeys: ['pulmonary trunk', 'right pulmonary artery', 'left pulmonary artery', '*pulmonary vein*'],
      title: 'Pulmonary vs Systemic Circuit',
      slideRef: 'Slides p. 16',
      concept: 'Right heart pumps deoxygenated blood through the pulmonary trunk and arteries to the lungs; pulmonary veins return oxygenated blood to the left atrium, which feeds the aorta (systemic circuit).',
      bullets: [
        '<strong>Pulmonary circuit:</strong> RV &rarr; pulmonary trunk &rarr; L/R pulmonary arteries &rarr; lungs &rarr; 4 pulmonary veins &rarr; LA.',
        '<strong>Pulmonary arteries (blue):</strong> carry DEoxygenated blood (the exception to arteries = oxygenated).',
        '<strong>Pulmonary veins (red):</strong> carry OXygenated blood.',
        '<strong>Systemic circuit:</strong> LV &rarr; ascending aorta &rarr; body &rarr; SVC/IVC &rarr; RA.'
      ],
      table: { headers: ['Circuit', 'Outflow', 'Return', 'Blood'], rows: [['Pulmonary', 'RV -> Pulm. Trunk/Arteries', '4 Pulm. Veins -> LA', 'Deoxy -> Oxy'], ['Systemic', 'LV -> Aorta', 'SVC / IVC -> RA', 'Oxy -> Deoxy']] },
      lookFor: 'Blue pulmonary arteries vs red pulmonary veins, with heart and lungs shaded for position.',
      layers: ['cardiovascular', 'visceral'], ghostLayers: [], supplemental: [],
      noHighlight: true,
      showOnlyFromLayer: { cardiovascular: ['pulmonary trunk', 'left pulmonary artery', 'right pulmonary artery', '*pulmonary vein*', 'right superior pulmonary vein', 'right inferior pulmonary vein', 'left superior pulmonary vein', 'left inferior pulmonary vein', 'ascending aorta'] },
      context: { cardiovascular: ['*atrium*', '*ventricle*'], visceral: ['*lung*'] },
      colorGroups: [
        { keys: ['pulmonary trunk', 'left pulmonary artery', 'right pulmonary artery'], color: '#2B6CB0' },
        { keys: ['*pulmonary vein*', 'right superior pulmonary vein', 'right inferior pulmonary vein', 'left superior pulmonary vein', 'left inferior pulmonary vein'], color: '#E53E3E' }
      ],
      hideKeys: [],
      focusKeys: ['pulmonary trunk', 'right pulmonary artery', 'left pulmonary artery'],
      labelKeys: ['pulmonary trunk', 'right pulmonary artery', 'left pulmonary artery', 'left superior pulmonary vein', 'right superior pulmonary vein'],
      cameraOffset: [0.05, 0.03, 0.62]
    },
    {
      id: 'cv_g6',
      title: 'Venous Return: SVC, IVC & Azygos System',
      slideRef: 'Slides p. 27',
      concept: 'The SVC drains the head, neck, upper limbs and thorax into the right atrium; the IVC drains everything below the diaphragm. The azygos system is a collateral pathway linking the two cavae.',
      bullets: [
        '<strong>SVC:</strong> formed by the two brachiocephalic veins behind the right 1st costal cartilage.',
        '<strong>Azygos vein:</strong> ascends on the right of the vertebral bodies and arches over the right lung root into the SVC.',
        '<strong>Hemi-azygos system:</strong> left-sided; drains into the azygos at about T8-T9.',
        '<strong>IVC:</strong> formed at L5 by the common iliac veins; pierces the diaphragm at T8.'
      ],
      lookFor: 'Both venae cavae and the azygos tributaries in blue, with the heart shaded.',
      clinicalPearl: 'The azygos system provides a collateral route when the IVC or SVC is obstructed.',
      layers: ['cardiovascular', 'skeleton'], ghostLayers: ['skeleton'], supplemental: [],
      noHighlight: true,
      showOnlyFromLayer: { cardiovascular: ['*superior vena cava*', '*inferior vena cava*', '*brachiocephalic vein*', '*internal jugular vein*', '*subclavian vein*', 'azygos vein', 'hemi-azygos vein', 'accessory hemi-azygos vein', '*renal vein*', '*common iliac vein*', '*femoral vein*', 'great saphenous vein'] },
      context: { cardiovascular: ['*atrium*', '*ventricle*', '*aorta*', 'aortic arch', '*common carotid artery*', '*subclavian artery*', '*common iliac artery*', 'femoral artery'] },
      colorGroups: [
        { keys: ['superior vena cava', '*brachiocephalic vein*'], color: '#3B82F6' },
        { keys: ['inferior vena cava (abdominal part)', 'inferior vena cava (thoracic part)'], color: '#6366F1' },
        { keys: ['azygos vein', 'hemi-azygos vein', 'accessory hemi-azygos vein'], color: '#14B8A6' }
      ],
      hideKeys: [],
      focusKeys: ['superior vena cava', 'inferior vena cava (abdominal part)', 'inferior vena cava (thoracic part)', 'azygos vein'],
      labelKeys: ['superior vena cava', 'inferior vena cava (abdominal part)', 'inferior vena cava (thoracic part)', 'azygos vein', 'hemi-azygos vein'],
      cameraOffset: [0.1, 0.0, 0.9]
    },
    {
      id: 'cv_g7',
      title: 'Principal Arteries of the Limbs',
      slideRef: 'Slides p. 24',
      concept: 'Subclavian continues as the axillary then brachial artery, which divides into radial and ulnar arteries at the cubital fossa. In the lower limb the external iliac becomes the femoral, then popliteal artery.',
      bullets: [
        '<strong>Upper limb:</strong> subclavian &rarr; axillary &rarr; brachial &rarr; radial + ulnar.',
        '<strong>Lower limb:</strong> external iliac &rarr; femoral (deep femoral = profunda) &rarr; popliteal &rarr; tibial arteries.',
        '<strong>Pulse points:</strong> brachial (cubital fossa), radial (wrist), femoral (mid-inguinal), popliteal (behind knee).'
      ],
      lookFor: 'Arterial trunks of both limbs with the skeleton shaded for orientation.',
      layers: ['cardiovascular', 'skeleton'], ghostLayers: ['skeleton'], supplemental: [],
      noHighlight: true,
      showOnlyFromLayer: { cardiovascular: ['aortic arch', '*common carotid artery*', '*internal carotid artery*', '*vertebral artery*', '*subclavian artery*', 'axillary artery', 'brachial artery', 'deep brachial artery', 'radial artery', 'ulnar artery', '*common iliac artery*', '*external iliac artery*', 'femoral artery', 'deep femoral artery', 'popliteal artery', '*tibial artery*'] },
      context: { cardiovascular: ['*atrium*', '*ventricle*', 'superior vena cava', 'inferior vena cava (abdominal part)', 'inferior vena cava (thoracic part)', '*internal jugular vein*', '*subclavian vein*', '*brachial vein*', '*femoral vein*', 'great saphenous vein'] },
      hideKeys: [],
      focusKeys: ['brachial artery', 'femoral artery', 'popliteal artery'],
      labelKeys: ['axillary artery', 'brachial artery', 'radial artery', 'ulnar artery', 'femoral artery', 'popliteal artery'],
      cameraOffset: [0.3, 0.05, 1.7]
    },
    {
      id: 'cv_g8',
      title: 'Complete Major Arteries & Veins Together',
      slideRef: 'Slides p. 18',
      concept: 'Systemic arteries (crimson) and systemic veins (royal blue) run side by side as neurovascular bundles throughout the neck, thorax, abdomen, and limbs.',
      bullets: [
        '<strong>Major Arteries (Red):</strong> Aorta (4 parts) &rarr; Carotids, Subclavian/Brachial/Radial, Coeliac/Mesenteric/Renal, Iliac/Femoral/Popliteal.',
        '<strong>Major Veins (Blue):</strong> Internal Jugular, Subclavian/Brachiocephalic &rarr; SVC; Femoral/Great Saphenous/Iliac/Renal &rarr; IVC.'
      ],
      lookFor: 'All major systemic arteries (red) and veins (blue) displayed together with the heart and skeleton lightly shaded.',
      layers: ['cardiovascular', 'skeleton'], ghostLayers: ['skeleton'], supplemental: [],
      noHighlight: true,
      showOnlyFromLayer: { cardiovascular: ['*atrium*', '*ventricle*', '*aorta*', 'aortic arch', '*common carotid artery*', '*subclavian artery*', 'axillary artery', 'brachial artery', 'radial artery', 'ulnar artery', '*common iliac artery*', 'femoral artery', 'popliteal artery', 'superior vena cava', 'inferior vena cava (abdominal part)', 'inferior vena cava (thoracic part)', '*brachiocephalic vein*', '*internal jugular vein*', '*subclavian vein*', '*common iliac vein*', '*femoral vein*', 'great saphenous vein', 'azygos vein'] },
      context: { cardiovascular: ['*atrium*', '*ventricle*'] },
      colorGroups: [
        { keys: ['*aorta*', 'aortic arch', '*artery*'], color: '#E11D48' },
        { keys: ['*vena cava*', '*vein*'], color: '#2563EB' }
      ],
      hideKeys: [],
      focusKeys: ['aortic arch', 'superior vena cava', 'femoral artery', 'femoral vein'],
      labelKeys: ['aortic arch', 'superior vena cava', 'brachial artery', 'femoral artery', 'femoral vein', 'great saphenous vein'],
      cameraOffset: [0.3, 0.05, 1.75]
    },
    {
      id: 'cv_g9', zoom: 0.95,
      title: '3D Spatial: Posterior Heart & Mediastinal Relations',
      slideRef: 'Slides p. 7',
      concept: 'Viewed posteriorly, the Left Atrium forms the base of the heart directly anterior to the Oesophagus and Descending Thoracic Aorta, receiving 4 Pulmonary Veins.',
      bullets: [
        '<strong>Base of Heart:</strong> Left Atrium + 4 Pulmonary Veins (2 Left, 2 Right).',
        '<strong>Posterior Relations:</strong> Oesophagus &amp; Descending Thoracic Aorta sit immediately behind the LA.',
        '<strong>Clinical:</strong> Left atrial enlargement (mitral stenosis) compresses the oesophagus &rarr; <em>dysphagia</em>.'
      ],
      lookFor: 'Posterior view of the Left Atrium, 4 pulmonary veins, coronary sinus, oesophagus, and thoracic aorta.',
      layers: ['cardiovascular', 'visceral'], ghostLayers: [], supplemental: [],
      noHighlight: true,
      showOnlyFromLayer: {
        cardiovascular: ['left atrium', '*pulmonary vein*', 'coronary sinus', 'thoracic aorta', '*ventricle*'],
        visceral: ['oesophagus']
      },
      translucentKeys: ['*ventricle*'],
      colorGroups: [
        { keys: ['left atrium', '*pulmonary vein*'], color: '#E11D48' },
        { keys: ['coronary sinus'], color: '#3B82F6' },
        { keys: ['oesophagus'], color: '#F59E0B' },
        { keys: ['thoracic aorta'], color: '#DC2626' }
      ],
      hideKeys: [],
      focusKeys: ['left atrium', 'oesophagus', 'coronary sinus'],
      labelKeys: ['left atrium', 'oesophagus', 'coronary sinus', 'thoracic aorta'],
      cameraOffset: [-0.08, 0.04, -0.45]
    },
    {
      id: 'cv_g10', title: 'One Full Lap of Blood', slideRef: 'S02',
      concept: 'Blood passes through the heart twice in one lap: once on its way to the lungs and once on its way to the body.',
      lookFor: 'The heart with the vessels of one full lap: aorta and leg arteries out, leg veins and IVC back.',
      layers: ['cardiovascular', 'skeleton'], ghostLayers: ['skeleton'], supplemental: [], noHighlight: true,
      showOnlyFromLayer: { cardiovascular: ['left atrium', 'right atrium', 'left ventricle', 'right ventricle', 'ascending aorta', 'aortic arch', 'thoracic aorta', 'abdominal aorta', 'common iliac artery', 'external iliac artery', 'femoral artery', 'femoral vein', 'external iliac vein', 'common iliac vein', '*inferior vena cava*', 'pulmonary trunk', 'bifurcation of pulmonary trunk', 'right pulmonary artery', 'left pulmonary artery', '*pulmonary vein*'] },
      colorGroups: [{ keys: ['ascending aorta', 'aortic arch', 'thoracic aorta', 'abdominal aorta', 'common iliac artery', 'external iliac artery', 'femoral artery', '*pulmonary vein*'], color: '#EF4444' }, { keys: ['femoral vein', 'external iliac vein', 'common iliac vein', '*inferior vena cava*', 'pulmonary trunk', 'bifurcation of pulmonary trunk', 'right pulmonary artery', 'left pulmonary artery'], color: '#3B82F6' }],
      hideKeys: [], focusKeys: ['aortic arch', 'abdominal aorta', 'common iliac artery', 'femoral artery'], cameraOffset: [0.15, 0.03, 0.9]
    }
  ],
  lymphatic: [
    {
      id: 'lymph_g1',
      title: 'Cisterna Chyli & Thoracic Duct',
      slideRef: 'Notes p. 3',
      concept: 'Begins as the cisterna chyli (L1–L2), ascends between thoracic aorta and azygos vein, and empties into the left venous angle (draining 3/4 of the body).',
      lookFor: 'Green thoracic duct ascending anterior to the vertebral column to the left neck.',
      clinicalPearl: 'Thoracic duct injury causes chylothorax (milky pleural effusion).',
      layers: ['skeleton', 'cardiovascular'], ghostLayers: ['skeleton', 'cardiovascular'], supplemental: ['lymphatic'],
      hideKeys: [], focusKeys: ['sup:cisterna_chyli', 'sup:thoracic_duct'],
      cameraOffset: [0.18, 0.06, 0.65]
    },
    {
      id: 'lymph_g2',
      title: 'Right Lymphatic Duct (1/4 Divide)',
      slideRef: 'Notes p. 3',
      concept: 'Short (~1 cm) duct draining ONLY the right upper quadrant (right head/neck, right upper limb, right thorax) into the right venous angle.',
      lookFor: 'Short green duct at the right jugulosubclavian junction.',
      layers: ['skeleton', 'cardiovascular'], ghostLayers: ['skeleton', 'cardiovascular'], supplemental: ['lymphatic'],
      hideKeys: [], focusKeys: ['sup:right_lymphatic_duct', 'sup:thoracic_duct'],
      cameraOffset: [0.14, 0.05, 0.48]
    },
    {
      id: 'lymph_g3',
      title: 'Spleen & Thymus in situ',
      slideRef: 'Notes p. 4',
      concept: 'Spleen (left hypochondrium, ribs 9–11) filters blood; Thymus (superior mediastinum) matures T-cells and involutes after puberty.',
      lookFor: 'Spleen beneath the left ribcage and bilobed thymus posterior to the manubrium.',
      layers: ['skeleton', 'cardiovascular'], ghostLayers: ['skeleton', 'cardiovascular'], supplemental: ['lymphatic'],
      hideKeys: [], focusKeys: ['sup:spleen', 'sup:thymus'],
      cameraOffset: [0.22, 0.06, 0.62]
    },
    {
      id: 'lymph_g4',
      title: 'Waldeyer\'s Tonsillar Ring & Node Chains',
      concept: 'Pharyngeal (adenoid), tubal, palatine, and lingual tonsils guard the pharynx. Lymph nodes filter lymph through B-cell cortex and T-cell paracortex.',
      lookFor: 'Tonsillar ring in the pharynx and cervical/axillary/inguinal node clusters.',
      layers: ['skeleton'], ghostLayers: ['skeleton'], supplemental: ['lymphatic'],
      hideKeys: [], focusKeys: ['sup:tonsils', 'sup:lymph_nodes'],
      cameraOffset: [0.22, 0.05, 0.52]
    },
    {
      id: 'lymph_g5', title: 'Where Lymph Rejoins the Blood', slideRef: 'Notes p. 3',
      concept: 'Both lymphatic ducts empty at a venous angle, where the internal jugular and subclavian veins join.',
      lookFor: 'The veins at the root of the neck, with both lymphatic ducts ending in them.',
      layers: ['cardiovascular', 'skeleton'], ghostLayers: ['skeleton'], supplemental: ['lymphatic'], noHighlight: true,
      showOnlyFromLayer: { cardiovascular: ['internal jugular vein', '*subclavian vein*', '*brachiocephalic vein*', 'superior vena cava', 'azygos vein', 'thoracic aorta', 'right atrium'] },
      colorGroups: [{ keys: ['internal jugular vein', '*subclavian vein*', '*brachiocephalic vein*', 'superior vena cava'], color: '#3B82F6' }],
      hideKeys: ['sup:lymph_nodes', 'sup:tonsils', 'sup:thymus', 'sup:spleen'], focusKeys: ['*brachiocephalic vein*', '*subclavian vein*', 'superior vena cava'], cameraOffset: [0.12, 0.08, 0.6]
    },
    {
      id: 'lymph_g6', title: 'The Spleen & Its Neighbors', slideRef: 'Notes p. 4',
      concept: 'The spleen touches the left kidney, tail of pancreas, left colic flexure and stomach. Blood arrives in the splenic artery and leaves for the liver.',
      lookFor: 'The spleen with its artery and vein, and the organs that press on it.',
      layers: ['cardiovascular', 'visceral'], ghostLayers: [], supplemental: ['lymphatic'], noHighlight: true,
      showOnlyFromLayer: { cardiovascular: ['splenic artery', 'splenic vein', 'hepatic portal vein', 'coeliac trunk', 'abdominal aorta'], visceral: ['stomach', 'pancreas', 'kidney', 'descending colon', 'transverse colon'] },
      hideKeys: ['sup:lymph_nodes', 'sup:tonsils', 'sup:thymus', 'sup:thoracic_duct', 'sup:right_lymphatic_duct', 'sup:cisterna_chyli'], translucentKeys: ['stomach'], focusKeys: ['sup:spleen', 'splenic vein', 'pancreas'], cameraOffset: [0.2, 0.06, 0.5]
    }
  ],
  nervous: [
    {
      id: 'ns_g1',
      title: 'Cerebral Lobes & Functional Sulci',
      slideRef: 'Slides p. 36',
      concept: 'Central sulcus separates motor frontal lobe from sensory parietal lobe; lateral fissure separates temporal lobe below.',
      bullets: [
        '<strong>Frontal (Blue):</strong> Primary motor cortex (precentral gyrus), Broca speech area, executive function.',
        '<strong>Parietal (Emerald):</strong> Primary somatosensory cortex (postcentral gyrus), separated from frontal by <em>Central Sulcus</em>.',
        '<strong>Temporal (Amber):</strong> Primary auditory cortex &amp; Wernicke area, below the <em>Lateral Fissure</em>.',
        '<strong>Occipital (Purple) &amp; Cerebellum (Pink):</strong> Visual cortex (occipital); coordination &amp; balance (cerebellum).'
      ],
      table: { headers: ['Lobe', 'Color', 'Primary Function'], rows: [['Frontal', 'Blue', 'Motor (precentral), Broca speech'], ['Parietal', 'Emerald', 'Somatosensory (postcentral)'], ['Temporal', 'Amber', 'Auditory, Wernicke, memory'], ['Occipital', 'Purple', 'Primary visual cortex'], ['Cerebellum', 'Pink', 'Balance & coordination']] },
      lookFor: 'Isolated brain with each cerebral lobe color-coded and labeled.',
      layers: ['nervous'], ghostLayers: [], supplemental: [],
      noHighlight: true,
      showOnlyFromLayer: { nervous: ['*frontal*', '*parietal*', '*temporal*', '*occipital*', '*precentral*', '*postcentral*', '*precuneus*', '*cuneus*', '*calcarine*', '*semilunar lobule*', '*quadrangular lobule*', 'biventral lobule', 'gracile lobule', '*central lobule*', '*of vermis*', '*of cerebellum*', 'flocculus', 'culmen', 'declive', '*gyrus*', '*sulcus*', '*pole*'] },
      colorGroups: [
        { keys: ['*frontal*', '*precentral*'], color: '#3B82F6' },
        { keys: ['*parietal*', '*postcentral*', '*precuneus*'], color: '#10B981' },
        { keys: ['*temporal*'], color: '#F59E0B' },
        { keys: ['*occipital*', '*cuneus*', '*calcarine*'], color: '#A855F7' },
        { keys: ['*semilunar lobule*', '*quadrangular lobule*', 'biventral lobule', 'gracile lobule', '*central lobule*', '*of vermis*', '*of cerebellum*', 'flocculus', 'culmen', 'declive'], color: '#EC4899' }
      ],
      hideKeys: [], focusKeys: ['superior frontal gyrus', 'postcentral gyrus', 'superior temporal gyrus (lateral part)', 'inferior occipital gyrus and sulcus', 'superior semilunar lobule', 'inferior semilunar lobule', 'posterior quadrangular lobule'],
      labelKeys: ['superior frontal gyrus', 'postcentral gyrus', 'superior temporal gyrus (lateral part)', 'inferior occipital gyrus and sulcus', 'superior semilunar lobule', 'inferior semilunar lobule', 'posterior quadrangular lobule'],
      cameraOffset: [0.26, 0.05, 0.38]
    },
    {
      id: 'ns_g2',
      title: 'Corpus Callosum & Diencephalon (Half-Brain)',
      slideRef: 'Slides p. 37',
      concept: 'Corpus callosum interconnects both cerebral hemispheres above the thalamus (sensory/motor relay) and hypothalamus (homeostasis/autonomic control).',
      lookFor: 'Midsagittal half-brain cutaway reveals the intact corpus callosum, thalamus, and hypothalamus.',
      layers: ['nervous', 'skeleton'], ghostLayers: ['skeleton'], supplemental: [],
      clip: { axis: 'x', pos: 0.002, flip: false },
      hideKeys: [], focusKeys: ['corpus callosum', 'thalamus', 'hypothalamus'],
      cameraOffset: [0.34, 0.02, 0.08]
    },
    {
      id: 'ns_g3',
      title: 'Basal Ganglia & Hippocampus',
      slideRef: 'Slides p. 49',
      concept: 'Caudate, putamen, and globus pallidus regulate voluntary movement; hippocampus on the medial temporal lobe consolidates declarative memory.',
      lookFor: 'Superficial cerebral cortex is removed so the deep basal ganglia and hippocampus stand out clearly inside the ghosted skull.',
      clinicalPearl: 'Substantia nigra degeneration -> Parkinson\'s; hippocampal atrophy -> Alzheimer\'s.',
      layers: ['nervous', 'skeleton'], ghostLayers: ['skeleton'], supplemental: [],
      showOnlyFromLayer: { nervous: ['caudate nucleus', 'putamen', 'globus pallidus', 'hippocampus', 'thalamus', 'corpus callosum', 'midbrain', 'pons', 'medulla oblongata'] },
      hideKeys: [], focusKeys: ['caudate nucleus', 'putamen', 'globus pallidus', 'hippocampus'],
      cameraOffset: [0.22, 0.03, 0.32]
    },
    {
      id: 'ns_g4',
      title: 'Brainstem & CSF Aqueduct (Midsagittal)',
      slideRef: 'Slides p. 39',
      concept: 'Midbrain, pons, and medulla oblongata house cranial nerve nuclei and vital centers. The cerebral aqueduct runs through the midbrain from 3rd to 4th ventricle.',
      lookFor: 'Midsagittal cutaway shows the brainstem descending toward the foramen magnum and the cerebral aqueduct.',
      layers: ['nervous', 'skeleton'], ghostLayers: ['skeleton'], supplemental: [],
      clip: { axis: 'x', pos: 0.002, flip: false },
      hideKeys: [], focusKeys: ['midbrain', 'pons', 'medulla oblongata', 'aqueduct of midbrain', 'fourth ventricle'],
      cameraOffset: [0.34, 0.02, 0.08]
    },
    {
      id: 'ns_g5',
      title: 'Sympathetic Trunk & Limb Plexuses',
      slideRef: 'Slides p. 26',
      concept: 'Sympathetic trunks run lateral to the vertebral column. Brachial plexus (C5–T1) innervates the upper limb; lumbosacral plexus gives rise to the sciatic nerve.',
      lookFor: 'Paravertebral sympathetic chains and peripheral limb nerves.',
      layers: ['nervous', 'skeleton'], ghostLayers: ['skeleton'], supplemental: [],
      hideKeys: [], focusKeys: ['sympathetic trunk', 'anterior division of inferior trunk of brachial plexus', 'sciatic nerve'],
      cameraOffset: [0.25, 0.06, 0.95]
    },
    {
      id: 'ns_g6',
      title: 'Circle of Willis & Cerebral Arteries',
      slideRef: 'Slides p. 36',
      concept: 'The cerebral arterial circle joins the internal carotid (anterior circulation) and vertebrobasilar (posterior circulation) systems at the base of the brain, giving collateral flow.',
      bullets: [
        '<strong>Anterior circulation:</strong> internal carotid arteries &rarr; anterior cerebral (ACA) + middle cerebral (MCA).',
        '<strong>Posterior circulation:</strong> two vertebral arteries &rarr; basilar artery &rarr; posterior cerebral arteries (PCA).',
        '<strong>Anastomoses:</strong> anterior communicating (links the two ACAs) and posterior communicating (links ICA to PCA).',
        '<strong>Brain (shaded):</strong> shown translucent so the vessel positions at the base are clear.'
      ],
      lookFor: 'Arterial ring at the base of the brain; ACA blue, MCA green, PCA purple, basilar amber, communicating arteries pink.',
      clinicalPearl: 'Berry aneurysms most often arise at the anterior communicating artery junction; MCA stroke is the commonest.',
      layers: ['nervous', 'cardiovascular'], ghostLayers: [], supplemental: [],
      noHighlight: true,
      showOnlyFromLayer: {
        cardiovascular: ['*internal carotid artery*', '*anterior cerebral artery*', '*middle cerebral artery*', 'posterior cerebral artery', '*communicating artery*', 'basilar artery', 'vertebral artery'],
        nervous: ['*gyrus*', '*cerebell*', 'pons', 'medulla oblongata', 'midbrain']
      },
      translucentKeys: ['*gyrus*', '*cerebell*', 'pons', 'medulla oblongata', 'midbrain'],
      colorGroups: [
        { keys: ['*anterior cerebral artery*', '*pericallosal*', '*callosomarginal*'], color: '#3B82F6' },
        { keys: ['*middle cerebral artery*'], color: '#10B981' },
        { keys: ['posterior cerebral artery'], color: '#A855F7' },
        { keys: ['basilar artery', 'vertebral artery'], color: '#F59E0B' },
        { keys: ['*communicating artery*'], color: '#EC4899' },
        { keys: ['internal carotid artery'], color: '#EF4444' }
      ],
      hideKeys: [],
      focusKeys: ['anterior communicating artery', 'basilar artery', 'posterior communicating artery'],
      labelKeys: ['anterior cerebral artery', 'anterior communicating artery', 'middle cerebral artery (m1-segment)', 'internal carotid artery', 'posterior communicating artery', 'posterior cerebral artery', 'basilar artery', 'vertebral artery'],
      pinNames: { 'middle cerebral artery (m1-segment)': 'Middle cerebral artery' },
      pinNear: { 'posterior cerebral artery': [-0.011, 0.744, -0.014], 'vertebral artery': [-0.006, 0.738, -0.045], 'internal carotid artery': [-0.016, 0.73, -0.02] },
      cameraOffset: [0.04, -0.3, 0.2]
    },
    {
      id: 'ns_g7',
      title: 'Spinal Cord, Roots & Spinal Nerves',
      slideRef: 'Slides p. 21',
      concept: 'The spinal cord ends at L1-L2 (conus medullaris). Each spinal nerve forms from a dorsal (sensory) and ventral (motor) root; the dorsal root ganglion holds the sensory cell bodies.',
      bullets: [
        '<strong>Dorsal root:</strong> afferent (sensory); contains the dorsal root (spinal) ganglion.',
        '<strong>Ventral root:</strong> efferent (motor).',
        '<strong>31 pairs:</strong> 8 cervical, 12 thoracic, 5 lumbar, 5 sacral, 1 coccygeal.',
        '<strong>Cauda equina:</strong> lumbar and sacral roots below the conus; safe level for lumbar puncture (L3-L4).'
      ],
      lookFor: 'Spinal cord with its roots, ganglia and spinal nerves, vertebral column shaded.',
      layers: ['nervous', 'skeleton'], ghostLayers: ['skeleton'], supplemental: [],
      noHighlight: true,
      showOnlyFromLayer: { nervous: ['*spinal cord*', '*spinal nerve*', 'anterior root of spinal nerve', 'posterior root of spinal nerve', 'spinal ganglion', '*root of spinal nerve*', 'cauda equina', 'spinal dura'] },
      colorGroups: [
        { keys: ['*spinal cord*', 'cauda equina'], color: '#F59E0B' },
        { keys: ['posterior root of spinal nerve', 'spinal ganglion'], color: '#3B82F6' },
        { keys: ['anterior root of spinal nerve'], color: '#EF4444' }
      ],
      hideKeys: [],
      focusKeys: ['spinal ganglion', 'anterior root of spinal nerve', 'posterior root of spinal nerve'],
      labelKeys: ['spinal ganglion', 'anterior root of spinal nerve', 'posterior root of spinal nerve'],
      cameraOffset: [0.25, 0.05, 0.7]
    },
    {
      id: 'ns_g8',
      title: 'Cranial Nerves & Parasympathetic Outflow',
      slideRef: 'Slides p. 5',
      concept: 'Twelve pairs of cranial nerves arise from the brain and brainstem. CN III, VII, IX and X carry cranial parasympathetic fibres; the vagus (X) supplies thoracic and most abdominal viscera.',
      bullets: [
        '<strong>Parasympathetic cranial nerves:</strong> III (pupil), VII (lacrimal and salivary), IX (parotid), X (vagus - thorax and abdomen).',
        '<strong>Vagus nerve (X):</strong> descends in the carotid sheath; gives the recurrent laryngeal branches.',
        '<strong>Optic nerve (II):</strong> passes through the optic canal to the optic chiasm.',
        '<strong>Brain (shaded):</strong> translucent so nerve origins at the brainstem are visible.'
      ],
      lookFor: 'Cranial nerves emerging from the brainstem; vagus nerve descending the neck.',
      layers: ['nervous', 'skeleton'], ghostLayers: ['skeleton'], supplemental: [],
      noHighlight: true,
      showOnlyFromLayer: { nervous: ['*nerve (i*', '*nerve (v*', '*nerve (x*', 'optic nerve (ii)', 'trigeminal nerve (v)', 'facial nerve (vii)', 'vagus nerve (x)', '*gyrus*', '*cerebell*', 'pons', 'medulla oblongata', 'midbrain'] },
      translucentKeys: ['*gyrus*', '*cerebell*', 'pons', 'medulla oblongata', 'midbrain'],
      colorGroups: [
        { keys: ['vagus nerve (x)'], color: '#F59E0B' },
        { keys: ['optic nerve (ii)'], color: '#3B82F6' }
      ],
      hideKeys: [],
      focusKeys: ['optic nerve (ii)', 'vagus nerve (x)'],
      labelKeys: ['optic nerve (ii)', 'vagus nerve (x)'],
      cameraOffset: [0.2, -0.05, 0.6]
    },
    {
      id: 'ns_g9',
      title: '3D Trajectories: Long Nerve Courses',
      slideRef: 'Slides p. 28',
      concept: 'Unlike flat slides, 3D shows how the vagus (X) and sciatic nerves cross multiple body regions from CNS to target organs.',
      bullets: [
        '<strong>Vagus Nerve (X) (Amber):</strong> Carotid sheath &rarr; posterior lung root &rarr; oesophageal plexus &rarr; abdomen (T10).',
        '<strong>Phrenic Nerve (C3-C5) (not in this model):</strong> Anterior scalene &rarr; lateral pericardium &rarr; Diaphragm.',
        '<strong>Sciatic Nerve (Blue):</strong> Greater sciatic foramen (below piriformis) &rarr; posterior thigh &rarr; popliteal fossa.'
      ],
      lookFor: 'Full multi-region 3D paths of the vagus and sciatic nerves against a shaded skeleton. The phrenic nerve is not in this model.',
      layers: ['nervous', 'skeleton'], ghostLayers: ['skeleton'], supplemental: [],
      noHighlight: true,
      showOnlyFromLayer: { nervous: ['vagus nerve (x)', '*phrenic nerve*', 'sciatic nerve'] },
      colorGroups: [
        { keys: ['vagus nerve (x)'], color: '#F59E0B' },
        { keys: ['*phrenic nerve*'], color: '#10B981' },
        { keys: ['sciatic nerve'], color: '#3B82F6' }
      ],
      hideKeys: [],
      focusKeys: ['vagus nerve (x)', 'sciatic nerve'],
      labelKeys: ['vagus nerve (x)', 'sciatic nerve'],
      cameraOffset: [0.25, 0.05, 1.45]
    },
    {
      id: 'ns_g10', title: 'Ventricles & CSF', slideRef: 'S04 p.32–33',
      concept: 'CSF is made by the choroid plexus and flows through four linked chambers before it surrounds the brain.',
      lookFor: 'The fluid-filled chambers inside the brain, with the brainstem shaded.',
      layers: ['nervous'], ghostLayers: [], supplemental: [], noHighlight: true,
      showOnlyFromLayer: { nervous: ['lateral ventricle', 'third ventricle', 'aqueduct of midbrain', 'fourth ventricle', 'choroid plexus'] },
      context: { nervous: ['midbrain', 'pons', 'medulla oblongata', 'thalamus', '*semilunar lobule*', '*frontal gyrus*', '*occipital gyrus*'] },
      colorGroups: [{ keys: ['lateral ventricle', 'third ventricle', 'aqueduct of midbrain', 'fourth ventricle'], color: '#38BDF8' }, { keys: ['choroid plexus'], color: '#F472B6' }],
      hideKeys: [], focusKeys: ['lateral ventricle', 'third ventricle', 'fourth ventricle'], cameraOffset: [0.4, 0.08, 0.16]
    },
    {
      id: 'ns_g11', title: 'Dural Folds & Venous Sinuses', slideRef: 'S04 p.34',
      concept: 'The dura folds inward to hold the brain still. Channels in it collect used blood and drain to the internal jugular vein.',
      lookFor: 'The dural folds and the blue venous sinuses that run in them.',
      layers: ['nervous', 'cardiovascular'], ghostLayers: [], supplemental: [], noHighlight: true,
      showOnlyFromLayer: { nervous: ['falx cerebri', 'tentorium cerebelli'], cardiovascular: ['superior sagittal sinus', 'inferior sagittal sinus', 'straight sinus', 'transverse sinus', 'sigmoid sinus', 'cavernous sinus', 'occipital sinus', 'internal jugular vein'] },
      context: { nervous: ['midbrain', 'pons', 'medulla oblongata'] },
      colorGroups: [{ keys: ['*sinus*', 'internal jugular vein'], color: '#3B82F6' }, { keys: ['falx cerebri', 'tentorium cerebelli'], color: '#CBB994' }],
      hideKeys: [], focusKeys: ['superior sagittal sinus', 'transverse sinus', 'sigmoid sinus', 'falx cerebri'], cameraOffset: [0.4, 0.12, -0.3]
    },
    {
      id: 'ns_g12', title: 'Tracts in the Spinal Cord', slideRef: 'S04 p.19–21',
      concept: 'Touch climbs at the back, pain climbs at the front and side, and movement commands come down the side.',
      bullets: ['<strong>Dorsal columns:</strong> cross in the brainstem.', '<strong>Spinothalamic:</strong> crosses in the spinal cord.', '<strong>Corticospinal:</strong> 80% crosses in the brainstem.'],
      lookFor: 'A piece of spinal cord, with each tract in its own color.',
      layers: ['nervous'], ghostLayers: [], supplemental: [], noHighlight: true,
      showOnlyFromLayer: { nervous: ['gracile fasciculus', 'cuneate fasciculus', 'lateral spinothalamic tract', 'anterior spinothalamic tract', 'lateral corticospinal tract', 'anterior corticospinal tract', 'anterior horn of spinal cord', 'posterior horn of spinal cord', 'anterior spinocerebellar tract', 'posterior spinocerebellar tract'] },
      colorGroups: [{ keys: ['gracile fasciculus', 'cuneate fasciculus'], color: '#3B82F6' }, { keys: ['lateral spinothalamic tract', 'anterior spinothalamic tract'], color: '#F59E0B' }, { keys: ['lateral corticospinal tract', 'anterior corticospinal tract'], color: '#EF4444' }],
      hideKeys: [], clip: { axis: 'y', pos: 0.605, flip: false }, cameraKeys: ['vertebra c6'], zoom: 0.5, labelKeys: [], focusKeys: ['gracile fasciculus', 'lateral corticospinal tract', 'lateral spinothalamic tract', 'anterior spinothalamic tract', 'anterior horn of spinal cord'], cameraOffset: [0.2, 0.7, -0.45]
    },
    {
      id: 'ns_g13', title: 'Brachial Plexus & Arm Nerves', slideRef: 'S04 p.22',
      concept: 'The roots C5 to T1 mix in the brachial plexus, then leave it as the nerves of the arm.',
      bullets: ['<strong>Radial:</strong> behind the humerus.', '<strong>Ulnar:</strong> behind the inner side of the elbow.', '<strong>Median:</strong> through the carpal tunnel.'],
      lookFor: 'The brachial plexus in the neck and armpit, and the long nerves down the arm.',
      layers: ['nervous', 'skeleton'], ghostLayers: ['skeleton'], supplemental: [], noHighlight: true,
      showOnlyFromLayer: { nervous: ['*brachial plexus*', 'axillary nerve', 'radial nerve', '*median nerve*', '*ulnar nerve*', '*musculocutaneous nerve*'] },
      hideKeys: [], cameraSide: 1, cameraKeys: ['humerus', 'radius'], focusKeys: ['radial nerve', 'ulnar nerve'], cameraOffset: [0.25, 0.04, 0.8]
    }
  ],
  musculoskeletal: [
    {
      id: 'msk_g1',
      title: 'Axial Skeleton & Thoracic Cage',
      slideRef: 'Slides p. 6',
      concept: '8 cranial + 14 facial bones, 7C/12T/5L vertebrae, sacrum, coccyx, sternum (manubrium, body, xiphoid), and 12 pairs of ribs.',
      lookFor: 'Central axis supporting and protecting the brain, spinal cord, and thoracic viscera.',
      layers: ['skeleton'], ghostLayers: [], supplemental: [],
      hideKeys: [], focusKeys: ['frontal bone', 'mandible', 'manubrium of sternum', 'vertebra t6', 'sacrum'],
      cameraOffset: [0.28, 0.1, 1.35]
    },
    {
      id: 'msk_g2', cameraSide: 1, zoom: 1, cameraKeys: ['scapula', 'clavicle', 'humerus'],
      title: 'Shoulder Girdle & Rotator Cuff',
      slideRef: 'Slides p. 7',
      concept: 'SITS muscles (Supraspinatus, Infraspinatus, Teres minor, Subscapularis) stabilize the glenohumeral ball-and-socket joint.',
      lookFor: 'Only the 4 rotator cuff muscles are shown wrapping the humeral head and scapula.',
      clinicalPearl: 'Supraspinatus tendon is most commonly impinged beneath the acromion.',
      layers: ['skeleton', 'muscular'], ghostLayers: [], supplemental: [],
      showOnlyFromLayer: { muscular: ['supraspinatus muscle', 'infraspinatus muscle', 'subscapularis muscle', 'teres minor muscle'] },
      hideKeys: [], focusKeys: ['clavicle', 'scapula', 'humerus', 'supraspinatus muscle', 'infraspinatus muscle', 'subscapularis muscle', 'teres minor muscle'],
      cameraOffset: [0.28, 0.06, 0.65]
    },
    {
      id: 'msk_g3', cameraSide: 1, zoom: 1, cameraKeys: ['scaphoid bone', '*metacarpal*', '*phalanx*', 'lunate bone'],
      title: 'Hand, Carpals, Carpal Tunnel & Nerves',
      slideRef: 'Slides p. 6',
      concept: '8 carpal bones form the wrist arch; the flexor retinaculum roofs the carpal tunnel, transmitting flexor tendons and the median nerve, while the ulnar and radial nerves supply adjacent compartments.',
      lookFor: 'Isolated forearm, wrist carpals (scaphoid, lunate), metacarpals, phalanges, and median, ulnar, and radial nerves.',
      clinicalPearl: 'Median nerve compression in the carpal tunnel causes numbness in the lateral 3.5 digits.',
      layers: ['skeleton', 'nervous'], ghostLayers: [], supplemental: [],
      showOnlyFromLayer: { skeleton: ['radius', 'ulna', 'scaphoid bone', 'lunate bone', 'triquetrum bone', 'pisiform bone', 'trapezium bone', 'trapezoid bone', 'capitate bone', 'hamate bone', '*metacarpal*', '*phalanx*'], nervous: ['*median nerve*', '*ulnar nerve*', '*radial nerve*'] },
      hideKeys: ['*foot*', '*finger of foot*', 'first metatarsal bone'], focusKeys: ['scaphoid bone', 'lunate bone', 'median nerve', 'ulnar nerve', 'radial nerve'],
      labelKeys: ['scaphoid bone', 'lunate bone', 'third metacarpal bone', 'proximal phalanx of second finger of hand', 'median nerve', 'ulnar nerve', 'radial nerve'],
      cameraOffset: [0.35, -0.08, 0.58]
    },
    {
      id: 'msk_g4',
      title: 'Lower Limb Compartment Nerves',
      slideRef: 'Slides p. 35',
      concept: 'Obturator (adductors), Femoral (anterior thigh), Sciatic (posterior thigh), Tibial (posterior leg), Common Fibular (ant/lat leg -> dorsiflexion).',
      lookFor: 'Major nerve trunks supplying each lower limb compartment.',
      clinicalPearl: 'Common fibular nerve injury at the fibular neck causes foot drop.',
      layers: ['skeleton', 'nervous'], ghostLayers: ['skeleton'], supplemental: [],
      hideKeys: [], focusKeys: ['femoral nerve', 'obturator nerve', 'sciatic nerve', 'tibial nerve', 'common fibular nerve'],
      cameraOffset: [0.3, 0.06, 1.05]
    },
    {
      id: 'msk_g5', cameraSide: 1, zoom: 2.6, cameraKeys: ['patella'],
      title: 'Knee Joint & Patella',
      slideRef: 'Slides p. 22',
      concept: 'Synovial hinge-like joint between femur, tibia, and patella (sesamoid bone embedded in the quadriceps tendon), stabilized by cruciate/collateral ligaments and menisci.',
      lookFor: 'Isolated knee region showing the patella embedded in the quadriceps muscles above the tibia and fibula. Use Animate Knee Flexion to see how it moves.',
      layers: ['skeleton', 'muscular'], ghostLayers: [], supplemental: [],
      noHighlight: true,
      showOnlyFromLayer: { skeleton: ['femur', 'patella', 'tibia', 'fibula'], muscular: ['*rectus femoris*', '*vastus lateralis*', '*vastus medialis*'] },
      hideKeys: [], focusKeys: ['patella', 'femur', 'tibia'],
      cameraOffset: [0.32, 0.04, 0.42]
    },
    {
      id: 'msk_g6',
      title: 'Vertebral Column & Curvatures',
      slideRef: 'Slides p. 21',
      concept: '33 vertebrae: 7 Cervical, 12 Thoracic, 5 Lumbar, 5 Sacral (fused), 3–4 Coccygeal (fused). Primary kyphotic curvatures (T, S) vs secondary lordotic curvatures (C, L).',
      bullets: [
        '<strong>Regions:</strong> 7 Cervical (atlas C1, axis C2), 12 Thoracic (rib facets), 5 Lumbar (largest bodies), Sacrum (5 fused), Coccyx.',
        '<strong>Curvatures:</strong> Primary kyphosis (Thoracic, Sacral — fetal); Secondary lordosis (Cervical — head lift; Lumbar — walking).'
      ],
      lookFor: 'Isolated vertebral column from C1 (atlas) down to sacrum and coccyx.',
      layers: ['skeleton'], ghostLayers: [], supplemental: [],
      noHighlight: true,
      showOnlyFromLayer: { skeleton: ['*vertebra*', 'atlas (c1)', 'axis (c2)', 'sacrum', 'coccyx'] },
      hideKeys: [], focusKeys: ['atlas (c1)', 'vertebra t6', 'vertebra l3', 'sacrum'],
      labelKeys: ['atlas (c1)', 'vertebra t6', 'vertebra l3', 'sacrum'],
      cameraOffset: [0.42, 0.06, 0.65]
    },
    {
      id: 'msk_g7',
      title: 'Muscles of the Arm: Flexors vs Extensors',
      slideRef: 'Slides p. 2',
      concept: 'The anterior compartment (flexors; musculocutaneous nerve) and posterior compartment (extensors; radial nerve) of the arm are separated by the humerus and intermuscular septa; the deltoid abducts the shoulder (axillary nerve).',
      bullets: [
        '<strong>Anterior (blue):</strong> biceps brachii, brachialis, coracobrachialis - elbow flexion; musculocutaneous nerve.',
        '<strong>Posterior (amber):</strong> triceps brachii - elbow extension; radial nerve.',
        '<strong>Deltoid (green):</strong> abducts arm beyond 15 degrees; axillary nerve (C5-C6).'
      ],
      lookFor: 'Arm muscles colour-coded by compartment over a shaded skeleton.',
      clinicalPearl: 'Humeral shaft fractures risk radial nerve injury (wrist drop); surgical neck fractures risk the axillary nerve.',
      layers: ['muscular', 'skeleton'], ghostLayers: ['skeleton'], supplemental: [],
      noHighlight: true,
      showOnlyFromLayer: { muscular: ['*deltoid*', '*biceps brachii*', '*triceps brachii*', 'brachialis muscle', 'coracobrachialis muscle'] },
      colorGroups: [
        { keys: ['*biceps brachii*', 'brachialis muscle', 'coracobrachialis muscle'], color: '#3B82F6' },
        { keys: ['*triceps brachii*'], color: '#F59E0B' },
        { keys: ['*deltoid*'], color: '#10B981' }
      ],
      hideKeys: ['*fascia*', '*bursa*', '*tubercle*'],
      focusKeys: ['long head of biceps brachii', 'long head of triceps brachii', 'acromial part of deltoid muscle'],
      labelKeys: ['long head of biceps brachii', 'long head of triceps brachii', 'acromial part of deltoid muscle', 'brachialis muscle'],
      cameraOffset: [0.4, 0.05, 0.8]
    },
    {
      id: 'msk_g8',
      title: 'Muscles of the Thigh & Leg',
      slideRef: 'Slides p. 31',
      concept: 'Thigh: anterior compartment (quadriceps, femoral nerve), posterior compartment (hamstrings, sciatic nerve), medial compartment (adductors, obturator nerve). Leg: anterior (dorsiflexors), posterior (plantarflexors).',
      bullets: [
        '<strong>Quadriceps (blue):</strong> knee extension; femoral nerve (L2-L4).',
        '<strong>Hamstrings (amber):</strong> hip extension and knee flexion; sciatic nerve (tibial division).',
        '<strong>Gluteus maximus (purple):</strong> chief hip extensor; inferior gluteal nerve.',
        '<strong>Tibialis anterior (green):</strong> dorsiflexion; deep fibular nerve. <strong>Calf (red):</strong> gastrocnemius + soleus plantarflex; tibial nerve.'
      ],
      table: { headers: ['Compartment', 'Action', 'Nerve'], rows: [['Ant. Thigh (Quads)', 'Knee extension', 'Femoral (L2-L4)'], ['Post. Thigh (Hams)', 'Hip ext / Knee flex', 'Sciatic (Tibial)'], ['Ant. Leg (Tib. Ant.)', 'Dorsiflexion', 'Deep fibular'], ['Post. Leg (Calf)', 'Plantarflexion', 'Tibial']] },
      lookFor: 'Lower-limb muscle groups colour-coded by compartment with the skeleton shaded.',
      clinicalPearl: 'Common fibular nerve injury paralyses the dorsiflexors and causes foot drop.',
      layers: ['muscular', 'skeleton'], ghostLayers: ['skeleton'], supplemental: [],
      noHighlight: true,
      showOnlyFromLayer: { muscular: ['rectus femoris muscle', '*vastus*', '*biceps femoris*', 'semitendinosus muscle', 'semimembranosus muscle', 'gluteus maximus muscle', 'tibialis anterior muscle', '*gastrocnemius*', 'soleus muscle', 'sartorius muscle'] },
      colorGroups: [
        { keys: ['rectus femoris muscle', '*vastus*', 'sartorius muscle'], color: '#3B82F6' },
        { keys: ['*biceps femoris*', 'semitendinosus muscle', 'semimembranosus muscle'], color: '#F59E0B' },
        { keys: ['gluteus maximus muscle'], color: '#A855F7' },
        { keys: ['tibialis anterior muscle'], color: '#10B981' },
        { keys: ['*gastrocnemius*', 'soleus muscle'], color: '#EF4444' }
      ],
      hideKeys: ['*fascia*', '*bursa*', '*tendon sheath*'],
      focusKeys: ['rectus femoris muscle', 'gluteus maximus muscle', 'tibialis anterior muscle'],
      labelKeys: ['rectus femoris muscle', 'gluteus maximus muscle', 'tibialis anterior muscle', 'soleus muscle'],
      cameraOffset: [0.4, 0.05, 1.3]
    },
    {
      id: 'msk_g9', title: 'Joint Types', slideRef: 'S05 p.19–23',
      concept: 'What joins the bones decides how far they move: fibrous tissue hardly at all, fibrocartilage slightly, a synovial cavity freely.',
      lookFor: 'The skeleton, used to compare fixed, slightly movable and free joints.',
      layers: ['skeleton'], ghostLayers: [], supplemental: [], noHighlight: true,
      hideKeys: [], focusKeys: ['parietal bone', 'hip bone', 'humerus'], cameraOffset: [0.3, 0.05, 0.9]
    }
  ],
  digestive: [
    {
      id: 'dig_g1',
      title: 'Oral Cavity & Salivary Glands',
      slideRef: 'Slides p. 8',
      concept: 'Three pairs of major salivary glands: Parotid (serous, CN VII passes through it), Submandibular (mixed), and Sublingual (mucous).',
      lookFor: 'Salivary glands flanking the mandible and oral cavity.',
      layers: ['skeleton', 'visceral'], ghostLayers: ['skeleton'], supplemental: [],
      hideKeys: [], focusKeys: ['parotid gland', 'submandibular gland', 'sublingual gland', 'tongue'],
      cameraOffset: [0.24, 0.04, 0.36]
    },
    {
      id: 'dig_g2',
      title: 'Oesophagus & Stomach',
      slideRef: 'Slides p. 22',
      concept: 'Oesophagus pierces the diaphragm at T10 into the J-shaped stomach (cardia, fundus, body, pylorus) lined by gastric rugae.',
      lookFor: 'Liver and colon are removed so the entire stomach and oesophagus are unobstructed.',
      layers: ['skeleton', 'visceral'], ghostLayers: ['skeleton'], supplemental: [],
      showOnlyFromLayer: { visceral: ['oesophagus', 'stomach', 'mucosa of stomach', 'duodenum'] },
      hideKeys: [],
      focusKeys: ['oesophagus', 'stomach'],
      cameraOffset: [0.16, 0.04, 0.54]
    },
    {
      id: 'dig_g3',
      title: 'Liver, Gallbladder & Biliary Tree',
      slideRef: 'Slides p. 30',
      concept: 'Liver receives dual blood supply (75% portal vein, 25% hepatic artery). Gallbladder stores and concentrates bile.',
      bullets: [
        '<strong>Dual Blood Supply:</strong> 75% Hepatic Portal Vein (nutrient-rich GI blood) + 25% Hepatic Artery Proper (oxygenated).',
        '<strong>Biliary Tree:</strong> R/L hepatic ducts → Common hepatic duct + Cystic duct (gallbladder) → Common bile duct → 2nd part of Duodenum.'
      ],
      lookFor: 'Skeleton, omentum, stomach, and colon are removed so you can clearly see the liver, gallbladder, and biliary tree.',
      layers: ['visceral', 'skeleton'], ghostLayers: [], supplemental: [],
      context: { skeleton: ['*rib*', '*costal cartilage*', 'xiphoid process'], visceral: ['stomach', '*colon*', '*kidney*', 'spleen'] },
      showOnlyFromLayer: { visceral: ['liver', '*segment of liver*', 'gallbladder', 'bile duct', 'duodenum', 'pancreas'] },
      hideKeys: [], focusKeys: ['liver', '*segment of liver*', 'gallbladder', 'bile duct'],
      labelKeys: ['liver', 'gallbladder', 'bile duct', 'duodenum'],
      cameraOffset: [0.18, 0.04, 0.54]
    },
    {
      id: 'dig_g4',
      title: 'Retroperitoneal Pancreas & Duodenum',
      slideRef: 'Slides p. 28',
      concept: 'The head of the pancreas sits snugly inside the C-shaped duodenum; its tail extends to the splenic hilum.',
      lookFor: 'Stomach, liver, and colon are removed to expose the retroperitoneal pancreas and duodenum.',
      clinicalPearl: 'Pancreatic head tumours can compress the common bile duct -> painless jaundice.',
      layers: ['skeleton', 'visceral'], ghostLayers: ['skeleton'], supplemental: [],
      showOnlyFromLayer: { visceral: ['pancreas', 'pancreatic duct', 'duodenum', 'bile duct'] },
      hideKeys: [],
      focusKeys: ['pancreas', 'duodenum', 'pancreatic duct'],
      cameraOffset: [0.14, 0.03, 0.44]
    },
    {
      id: 'dig_g5',
      title: 'Large Intestine, Taeniae Coli & Appendix',
      slideRef: 'Slides p. 38',
      concept: 'Large intestine frames the small intestine and is distinguished by 3 taeniae coli, haustra, and the vermiform appendix at McBurney\'s point.',
      lookFor: 'Ascending, transverse, descending, and sigmoid colon.',
      layers: ['skeleton', 'visceral'], ghostLayers: ['skeleton'], supplemental: [],
      hideKeys: ['greater omentum', 'liver'],
      focusKeys: ['vermiform appendix', 'ascending colon', 'transverse colon', 'descending colon', 'sigmoid colon'],
      cameraOffset: [0.15, 0.04, 0.62]
    },
    {
      id: 'dig_g6',
      title: 'Pharynx & Swallowing',
      slideRef: 'Slides p. 11',
      concept: 'The pharynx is a muscular tube with nasopharynx, oropharynx and laryngopharynx divisions; the constrictor muscles propel the bolus while the epiglottis closes the laryngeal inlet.',
      bullets: [
        '<strong>Nasopharynx:</strong> behind the nasal cavity; respiratory only.',
        '<strong>Oropharynx:</strong> behind the oral cavity; shared food and air.',
        '<strong>Laryngopharynx:</strong> from the hyoid to the cricoid; continues as the oesophagus.',
        '<strong>Constrictors:</strong> superior, middle, inferior; contract in sequence.'
      ],
      lookFor: 'Three pharyngeal parts colour-coded with the constrictor muscles solid and skull shaded.',
      layers: ['visceral', 'muscular', 'skeleton'], ghostLayers: ['skeleton'], supplemental: [],
      noHighlight: true,
      showOnlyFromLayer: { visceral: ['nasopharynx', 'oropharynx', 'laryngopharynx', 'epiglottis', '*tongue*'], muscular: ['*pharyngeal constrictor*'] },
      colorGroups: [
        { keys: ['nasopharynx'], color: '#3B82F6' },
        { keys: ['oropharynx'], color: '#F59E0B' },
        { keys: ['laryngopharynx'], color: '#10B981' }
      ],
      hideKeys: ['*fascia*'],
      focusKeys: ['nasopharynx', 'oropharynx', 'laryngopharynx'],
      labelKeys: ['nasopharynx', 'oropharynx', 'laryngopharynx', 'epiglottis'],
      cameraOffset: [0.3, 0.03, 0.45]
    },
    {
      id: 'dig_g7',
      title: 'Small Intestine, Colon & Omenta',
      slideRef: 'Slides p. 39',
      concept: 'The jejunum and ileum hang from the mesentery; the greater omentum drapes from the stomach over the transverse colon and small intestine, while the lesser omentum links the stomach and liver.',
      bullets: [
        '<strong>Duodenum:</strong> C-shaped, mostly retroperitoneal.',
        '<strong>Jejunum / ileum:</strong> intraperitoneal; suspended by the mesentery.',
        '<strong>Large intestine:</strong> framed around the small bowel; taeniae coli, haustra, appendices epiploicae.',
        '<strong>Omenta (shaded):</strong> greater omentum ("policeman of the abdomen") and lesser omentum.'
      ],
      lookFor: 'Duodenum yellow, jejunum pink, colon green. The greater omentum is cleared away so you can see them.',
      layers: ['visceral', 'skeleton'], ghostLayers: ['skeleton'], supplemental: [],
      noHighlight: true,
      showOnlyFromLayer: { visceral: ['duodenum', 'jejunum', '*colon*', 'greater omentum', 'lesser omentum', 'stomach'] },
      translucentKeys: ['greater omentum', 'lesser omentum'],
      colorGroups: [
        { keys: ['duodenum'], color: '#F59E0B' },
        { keys: ['jejunum'], color: '#EC4899' },
        { keys: ['*colon*'], color: '#10B981' }
      ],
      hideKeys: [],
      focusKeys: ['jejunum', 'transverse colon', 'duodenum'],
      labelKeys: ['duodenum', 'jejunum', 'transverse colon', 'stomach'],
      cameraOffset: [0.15, 0.02, 0.55]
    },
    {
      id: 'dig_g8',
      title: 'Coeliac Trunk & Foregut Blood Supply',
      slideRef: 'Slides p. 31',
      concept: 'The coeliac trunk (T12) supplies the foregut: its left gastric, splenic and common hepatic branches feed the stomach, spleen, pancreas, liver and upper duodenum. SMA (L1) supplies the midgut; IMA (L3) the hindgut.',
      bullets: [
        '<strong>Coeliac trunk (T12):</strong> left gastric, splenic, common hepatic.',
        '<strong>SMA (L1):</strong> midgut - duodenum (distal) to proximal 2/3 of the transverse colon.',
        '<strong>IMA (L3):</strong> hindgut - distal 1/3 of the transverse colon to upper rectum.',
        '<strong>Anastomoses:</strong> foregut/midgut meet at the pancreaticoduodenal arcades.'
      ],
      lookFor: 'Aorta with its unpaired visceral branches; stomach, liver, spleen and pancreas shaded.',
      layers: ['cardiovascular', 'visceral'], ghostLayers: [], supplemental: [],
      noHighlight: true,
      showOnlyFromLayer: { cardiovascular: ['abdominal aorta', 'coeliac trunk', '*gastric artery*', 'splenic artery', '*hepatic artery*', 'superior mesenteric artery', 'inferior mesenteric artery'] },
      context: { visceral: ['liver', 'stomach', 'spleen', 'pancreas', 'duodenum'] },
      colorGroups: [
        { keys: ['coeliac trunk', '*gastric artery*', 'splenic artery', '*hepatic artery*'], color: '#EF4444' },
        { keys: ['superior mesenteric artery'], color: '#F59E0B' },
        { keys: ['inferior mesenteric artery'], color: '#3B82F6' }
      ],
      hideKeys: [],
      focusKeys: ['coeliac trunk', 'superior mesenteric artery', 'inferior mesenteric artery'],
      labelKeys: ['abdominal aorta', 'coeliac trunk', 'superior mesenteric artery', 'inferior mesenteric artery'],
      cameraOffset: [0.15, 0.02, 0.6]
    },
    {
      id: 'dig_g9',
      title: '3D Depth: Retroperitoneal vs Intraperitoneal',
      slideRef: 'Slides p. 16',
      concept: 'Intraperitoneal organs (stomach, liver, spleen, transverse colon) sit anteriorly, while Retroperitoneal organs (pancreas, duodenum, kidneys, aorta, IVC) are fixed against the posterior abdominal wall.',
      bullets: [
        '<strong>Intraperitoneal (Translucent):</strong> Stomach, Liver, Spleen, Jejunum/Ileum, Transverse &amp; Sigmoid Colon.',
        '<strong>Retroperitoneal (Solid):</strong> Kidneys, Ureters, Pancreas (except tail), Duodenum (2nd-4th parts), Aorta, IVC.',
        '<strong>Mnemonic (SAD PUCKER):</strong> Suprarenal, Aorta/IVC, Duodenum, Pancreas, Ureters, Colon (Asc/Desc), Kidneys, Esophagus, Rectum.'
      ],
      lookFor: 'Translucent anterior intraperitoneal organs revealing solid posterior retroperitoneal organs.',
      layers: ['visceral', 'cardiovascular'], ghostLayers: [], supplemental: [],
      noHighlight: true,
      showOnlyFromLayer: {
        visceral: ['stomach', 'liver', 'spleen', 'transverse colon', 'pancreas', 'duodenum', 'kidney'],
        cardiovascular: ['abdominal aorta', 'inferior vena cava (abdominal part)', 'inferior vena cava (thoracic part)']
      },
      translucentKeys: ['stomach', 'liver', 'spleen', 'transverse colon'],
      colorGroups: [
        { keys: ['pancreas', 'duodenum'], color: '#F59E0B' },
        { keys: ['kidney'], color: '#10B981' },
        { keys: ['abdominal aorta'], color: '#EF4444' },
        { keys: ['inferior vena cava (abdominal part)', 'inferior vena cava (thoracic part)'], color: '#3B82F6' }
      ],
      hideKeys: [],
      focusKeys: ['pancreas', 'duodenum', 'kidney'],
      labelKeys: ['pancreas', 'duodenum', 'kidney', 'abdominal aorta', 'stomach'],
      cameraOffset: [0.35, 0.04, 0.65]
    },
    {
      id: 'dig_g10', title: 'Through the Diaphragm', slideRef: 'Practical slides p. 9',
      concept: 'Three large tubes pass the diaphragm, each at its own vertebral level: T8, T10 and T12.',
      bullets: ['<strong>T8:</strong> inferior vena cava.', '<strong>T10:</strong> esophagus, looped by the right crus.', '<strong>T12:</strong> aorta, behind the median arcuate ligament.'],
      lookFor: 'The diaphragm with the inferior vena cava, esophagus and aorta passing it.',
      layers: ['muscular', 'cardiovascular', 'visceral', 'skeleton'], ghostLayers: [], supplemental: [], noHighlight: true,
      showOnlyFromLayer: { muscular: ['diaphragm'], cardiovascular: ['*inferior vena cava*', 'thoracic aorta', 'abdominal aorta'], visceral: ['oesophagus'] },
      context: { skeleton: ['*vertebra t*', '*vertebra l*'] },
      hideKeys: [], focusKeys: ['diaphragm'], cameraOffset: [0.3, 0.28, 0.6]
    },
    {
      id: 'dig_g11', title: 'Aorta Branches in Order', slideRef: 'Practical slides p. 9',
      concept: 'Six named branches leave the abdominal aorta from top to bottom. Single ones feed the gut; paired ones feed the body wall, kidneys and gonads.',
      lookFor: 'The abdominal aorta with its main branches, kidneys shaded.',
      layers: ['cardiovascular', 'visceral', 'skeleton'], ghostLayers: ['skeleton'], supplemental: [], noHighlight: true,
      showOnlyFromLayer: { cardiovascular: ['abdominal aorta', 'inferior phrenic artery', 'coeliac trunk', 'superior mesenteric artery', 'left renal artery', 'right renal artery', 'left testicular artery', 'right testicular artery', 'inferior mesenteric artery', 'common iliac artery'] },
      context: { visceral: ['kidney'] },
      hideKeys: [], focusKeys: ['abdominal aorta', 'inferior phrenic artery', 'inferior mesenteric artery'], cameraOffset: [0.15, 0.03, 0.6]
    }
  ],
  urogenital: [
    {
      id: 'ug_g1',
      title: 'Kidneys, Renal Vessels & Adrenal Glands',
      slideRef: 'Slides p. 12',
      concept: 'Kidneys lie retroperitoneally (right slightly lower due to liver). Internally: cortex, medulla (renal pyramids), calyces, and renal pelvis.',
      bullets: [
        '<strong>Position:</strong> Retroperitoneal (T12–L3); right kidney sits slightly lower than left due to the liver.',
        '<strong>Renal Hilum (Anterior → Posterior):</strong> Renal Vein → Renal Artery → Renal Pelvis (<em>V-A-P</em>).',
        '<strong>Suprarenal (Adrenal) Glands:</strong> Sit on the superomedial pole of each kidney.'
      ],
      lookFor: 'Retroperitoneal kidneys, renal pelvis, suprarenal glands, renal arteries/veins, abdominal aorta, and IVC.',
      layers: ['visceral', 'cardiovascular', 'skeleton'], ghostLayers: [], supplemental: [],
      context: { skeleton: ['*rib*', '*vertebra*'], visceral: ['liver', 'spleen', 'stomach'] },
      showOnlyFromLayer: {
        visceral: ['kidney', 'renal pelvis', 'ureter', '*suprarenal*'],
        cardiovascular: ['*renal artery*', '*renal vein*', 'abdominal aorta', 'inferior vena cava (abdominal part)', 'inferior vena cava (thoracic part)']
      },
      hideKeys: [],
      focusKeys: ['kidney', 'renal pelvis', 'left renal artery', 'right renal artery', 'left renal vein', 'right renal vein'],
      labelKeys: ['kidney', 'renal pelvis', 'left renal artery', 'right renal artery', 'left renal vein', 'right renal vein', 'abdominal aorta', 'inferior vena cava (abdominal part)', 'inferior vena cava (thoracic part)'],
      cameraOffset: [0.16, 0.04, 0.5]
    },
    {
      id: 'ug_g2',
      title: 'Ureters, Urinary Bladder & 3 Stone Obstruction Sites',
      slideRef: 'Slides p. 18',
      concept: 'Ureters descend retroperitoneally into the bladder. Stones lodge at: (1) Pelvi-ureteric junction, (2) Pelvic brim (iliac crossing), (3) Vesico-ureteric junction.',
      bullets: [
        '<strong>Course:</strong> Descend retroperitoneally on psoas major, crossing anterior to the common iliac bifurcation.',
        '<strong>3 Stone Obstruction Sites:</strong> (1) Pelvi-ureteric junction (PUJ), (2) Pelvic brim (iliac crossing), (3) Vesico-ureteric junction (VUJ).'
      ],
      table: { headers: ['Obstruction Site', 'Anatomical Landmark'], rows: [['1. PUJ', 'Pelvi-ureteric junction'], ['2. Pelvic Brim', 'Crossing common iliac bifurcation'], ['3. VUJ', 'Vesico-ureteric junction (narrowest)']] },
      lookFor: 'Full course of both ureters from kidneys across the common iliac vessels into the urinary bladder and urethra.',
      layers: ['visceral', 'cardiovascular', 'skeleton'], ghostLayers: [], supplemental: [],
      context: { skeleton: ['*hip bone*', 'sacrum', 'coccyx'] },
      showOnlyFromLayer: {
        visceral: ['kidney', 'renal pelvis', 'ureter', 'urinary bladder', '*urethra*'],
        cardiovascular: ['*common iliac*']
      },
      hideKeys: [],
      focusKeys: ['ureter', 'urinary bladder'],
      labelKeys: ['kidney', 'ureter', 'urinary bladder'],
      cameraOffset: [0.16, 0.04, 0.56]
    },
    {
      id: 'ug_g3',
      title: 'Male Urogenital Tract (Bladder, Prostate & Testis)',
      slideRef: 'Slides p. 19',
      concept: 'Testes descend through the inguinal canal. Sperm travel via epididymis -> ductus deferens -> ejaculatory duct -> prostatic urethra.',
      bullets: [
        '<strong>Urinary + Reproductive Junction:</strong> Prostatic urethra receives both urine (from bladder) and semen (from ejaculatory ducts).',
        '<strong>Sperm Pathway:</strong> Testis → Epididymis → Ductus (Vas) Deferens → Ejaculatory Duct → Urethra.',
        '<strong>Clinical:</strong> BPH enlarges the prostate, compressing the prostatic urethra.'
      ],
      lookFor: 'Urinary bladder, prostate, seminal glands, testes, epididymis, and ductus deferens.',
      clinicalPearl: 'BPH enlarges the prostate, compressing the prostatic urethra.',
      layers: ['skeleton', 'visceral'], ghostLayers: ['skeleton'], supplemental: [], femalePelvis: false,
      showOnlyFromLayer: { visceral: ['prostate', '*seminal*', 'testis', 'epididymis', 'ductus deferens', 'urinary bladder', '*urethra*'] },
      hideKeys: [],
      focusKeys: ['prostate', 'testis', 'epididymis', 'ductus deferens', 'urinary bladder'],
      labelKeys: ['urinary bladder', 'prostate', 'testis', 'epididymis', 'ductus deferens'],
      cameraOffset: [0.2, 0.04, 0.45]
    },
    {
      id: 'ug_g4', colorGroups: [{ keys: ['urinary bladder', 'ureter'], color: '#E9C46A' }],
      title: 'Female Urogenital Tract (Bladder, Uterus, Ovaries & Tubes)',
      slideRef: 'Slides p. 24',
      concept: 'Anteverted/anteflexed uterus sits between the bladder (vesicouterine pouch) and rectum (rectouterine Pouch of Douglas), supported by broad/cardinal/uterosacral ligaments.',
      bullets: [
        '<strong>Anterior → Posterior:</strong> Urinary Bladder → Uterus &amp; Vagina → Rectum.',
        '<strong>Peritoneal Pouches:</strong> Vesicouterine pouch (anterior) &amp; Rectouterine Pouch of Douglas (posterior — lowest pelvic point).',
        '<strong>Adnexa:</strong> Ovaries &amp; Uterine (Fallopian) tubes.'
      ],
      lookFor: 'Unobstructed view of the urinary bladder, ureters, uterus, ovaries, and uterine tubes.',
      clinicalPearl: 'Posterior vaginal fornix provides clinical access to the Pouch of Douglas.',
      layers: ['skeleton', 'visceral'], ghostLayers: ['skeleton'], supplemental: ['female_pelvis'], femalePelvis: true,
      showOnlyFromLayer: { visceral: ['urinary bladder', 'ureter', 'kidney'] },
      hideKeys: [],
      focusKeys: ['sup:uterus', 'urinary bladder'],
      labelKeys: ['sup:uterus', 'urinary bladder', 'ureter'],
      cameraOffset: [0.42, 0.04, 0.14]
    },
    {
      id: 'ug_g5',
      title: 'Inguinal Canal & Spermatic Cord',
      slideRef: 'Slides p. 31',
      concept: 'The inguinal canal is an oblique passage above the medial inguinal ligament through which the spermatic cord (male) or round ligament (female) passes. Its walls come from the abdominal wall muscle layers.',
      bullets: [
        '<strong>Floor:</strong> inguinal ligament. <strong>Roof:</strong> arching fibres of internal oblique and transversus abdominis.',
        '<strong>Anterior wall:</strong> external oblique aponeurosis. <strong>Posterior wall:</strong> transversalis fascia and conjoint tendon.',
        '<strong>Contents (male):</strong> ductus deferens, testicular vessels, ilio-inguinal nerve.',
        '<strong>Deep ring:</strong> lateral to the inferior epigastric vessels; <strong>superficial ring:</strong> above the pubic tubercle.'
      ],
      lookFor: 'Inguinal ligament, ductus deferens and ilio-inguinal nerve with the abdominal wall muscles and pelvis shaded.',
      clinicalPearl: 'Indirect hernias pass through the deep ring (lateral to the inferior epigastric vessels); direct hernias pass medial to them.',
      layers: ['skeleton', 'muscular', 'visceral', 'nervous'], ghostLayers: [], supplemental: [], femalePelvis: false,
      noHighlight: true,
      showOnlyFromLayer: { skeleton: [], muscular: ['inguinal ligament'], visceral: ['ductus deferens', 'testis', 'epididymis', 'urinary bladder'], nervous: ['ilio-inguinal nerve'] },
      context: { skeleton: ['*hip bone*', 'sacrum'], muscular: ['external abdominal oblique muscle', 'internal abdominal oblique muscle', '*transversus abdominis*', '*rectus abdominis*'] },
      colorGroups: [
        { keys: ['inguinal ligament'], color: '#F59E0B' },
        { keys: ['ductus deferens'], color: '#10B981' },
        { keys: ['ilio-inguinal nerve'], color: '#EAB308' }
      ],
      hideKeys: ['*fascia*', '*bursa*'],
      focusKeys: ['inguinal ligament', 'ductus deferens', 'ilio-inguinal nerve'],
      labelKeys: ['inguinal ligament', 'ductus deferens', 'ilio-inguinal nerve', 'testis'],
      cameraOffset: [0.2, 0.04, 0.5]
    },
    {
      id: 'ug_g6', zoom: 1,
      title: 'Pelvic Floor & Pelvic Organs',
      slideRef: 'Slides p. 50',
      concept: 'The pelvic diaphragm (levator ani + coccygeus) forms a muscular sling that supports the pelvic organs and surrounds the urethra, vagina/prostate and anorectal junction.',
      bullets: [
        '<strong>Levator ani:</strong> puborectalis, pubococcygeus, iliococcygeus; supports pelvic viscera.',
        '<strong>Openings:</strong> urogenital hiatus (urethra +/- vagina) and anal hiatus.',
        '<strong>Bony frame (shaded):</strong> hip bones, sacrum and coccyx.',
        '<strong>Clinical:</strong> weakening causes pelvic organ prolapse and stress incontinence.'
      ],
      lookFor: 'Levator ani sling solid, with the bony pelvis shaded around it.',
      layers: ['muscular', 'skeleton', 'visceral'], ghostLayers: [], supplemental: [],
      noHighlight: true,
      showOnlyFromLayer: { muscular: ['*levator ani*', 'pubo-analis muscle', '*pubococcygeus*', '*iliococcygeus*', '*coccygeus*', 'tendinous arch of levator ani'] },
      context: { skeleton: ['*hip bone*', 'sacrum', 'coccyx'], visceral: ['urinary bladder', 'prostate'] },
      colorGroups: [
        { keys: ['*levator ani*', 'pubo-analis muscle', '*pubococcygeus*', '*iliococcygeus*', '*coccygeus*', 'tendinous arch of levator ani'], color: '#EF4444' }
      ],
      hideKeys: ['*fascia*'],
      focusKeys: ['pubococcygeus muscle', 'iliococcygeus muscle', 'coccygeus muscle', 'tendinous arch of levator ani'],
      labelKeys: ['pubococcygeus muscle', 'iliococcygeus muscle', 'sacrum'],
      cameraOffset: [0.25, 0.18, 0.5]
    },
    {
      id: 'ug_g7', title: 'Male Urethra, Glands & Penis', slideRef: 'S07 p. 33–39',
      concept: 'Semen is sperm plus gland fluid. It leaves through the urethra, which runs inside the corpus spongiosum.',
      lookFor: 'Bladder, seminal glands and prostate, and the three columns of the penis.',
      layers: ['visceral', 'skeleton'], ghostLayers: [], supplemental: [], noHighlight: true,
      showOnlyFromLayer: { visceral: ['urinary bladder', 'seminal gland', 'prostate', 'urethra', 'ejaculatory duct', 'ductus deferens', 'corpus cavernosum of penis', 'corpus spongiosum of penis', 'glans penis', 'testis', 'epididymis'] },
      context: { skeleton: ['*hip bone*'] },
      hideKeys: [], focusKeys: ['urinary bladder', 'prostate', 'corpus spongiosum of penis'], cameraOffset: [0.5, 0.06, 0.16]
    }
  ]
};
