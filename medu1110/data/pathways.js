/* MEDU1110 Systemic Anatomy — Midterm-Q25-Style Anatomical Pathway Sequencer (16 Pathways)
   Each pathway gives a starting structure, a required exact sequence, and a shuffled bank with distractors. */
window.MEDU = window.MEDU || {};
window.MEDU.pathways = [
  {
    id: 'PW-01',
    unit: '02',
    prompt: 'Trace a small embolus traveling from the pulmonary veins all the way into the coronary arteries supplying the myocardium (Midterm Q25 pattern).',
    startGiven: 'Pulmonary veins',
    correctOrder: [
      'Left atrium',
      'Mitral (bicuspid) valve',
      'Left ventricle',
      'Aortic valve',
      'Ascending aorta',
      'Coronary arteries'
    ],
    bank: [
      'Ascending aorta',
      'Tricuspid valve',
      'Left ventricle',
      'Coronary arteries',
      'Pulmonary trunk',
      'Left atrium',
      'Aortic valve',
      'Mitral (bicuspid) valve'
    ],
    explanation: 'Oxygenated blood enters the left atrium via 4 pulmonary veins, crosses the mitral valve into the left ventricle, passes the aortic semilunar valve into the ascending aorta, and immediately enters the right/left coronary ostia in the aortic sinuses.',
    cite: '[Midterm Q25 · S02 p.10–16]'
  },
  {
    id: 'PW-02',
    unit: '02',
    prompt: 'Trace deoxygenated venous blood from the right internal jugular vein through the right heart to the pulmonary capillaries.',
    startGiven: 'Right internal jugular vein',
    correctOrder: [
      'Right brachiocephalic vein',
      'Superior vena cava',
      'Right atrium',
      'Tricuspid valve',
      'Right ventricle',
      'Pulmonary valve',
      'Pulmonary trunk'
    ],
    bank: [
      'Pulmonary valve',
      'Right atrium',
      'Superior vena cava',
      'Mitral valve',
      'Right brachiocephalic vein',
      'Pulmonary trunk',
      'Right ventricle',
      'Inferior vena cava',
      'Tricuspid valve'
    ],
    explanation: 'Right IJV joins the right subclavian vein to form the right brachiocephalic vein → SVC → right atrium → tricuspid valve → right ventricle → pulmonary semilunar valve → pulmonary trunk.',
    cite: '[Midterm Q9 · S02 p.10, 27]'
  },
  {
    id: 'PW-03',
    unit: '02',
    prompt: 'Order the intrinsic electrical conduction pathway of the heart from normal pacemaker initiation to ventricular myocardial contraction.',
    startGiven: 'Sinoatrial (SA) node',
    correctOrder: [
      'Atrioventricular (AV) node',
      'AV bundle (bundle of His)',
      'Right & left bundle branches',
      'Subendocardial Purkinje fibers'
    ],
    bank: [
      'Subendocardial Purkinje fibers',
      'AV bundle (bundle of His)',
      'Coronary sinus',
      'Atrioventricular (AV) node',
      'Right & left bundle branches',
      'Chordae tendineae'
    ],
    explanation: 'Impulses start at the SA node, pause briefly at the AV node (allowing atrial emptying), travel down the AV bundle of His across the fibrous skeleton, split into bundle branches, and sweep upward from the apex via Purkinje fibers.',
    cite: '[S02 p.17–18]'
  },
  {
    id: 'PW-04',
    unit: '01',
    prompt: 'Trace an inhaled oxygen molecule from the trachea all the way to the alveoli where gas exchange occurs.',
    startGiven: 'Trachea',
    correctOrder: [
      'Main (primary) bronchus',
      'Lobar (secondary) bronchus',
      'Segmental (tertiary) bronchus',
      'Terminal bronchiole',
      'Respiratory bronchiole',
      'Alveolar duct & alveoli'
    ],
    bank: [
      'Respiratory bronchiole',
      'Segmental (tertiary) bronchus',
      'Main (primary) bronchus',
      'Laryngopharynx',
      'Alveolar duct & alveoli',
      'Lobar (secondary) bronchus',
      'Terminal bronchiole',
      'Pleural cavity'
    ],
    explanation: 'Conducting zone ends at terminal bronchioles (cartilage disappears in bronchioles); the respiratory zone begins at respiratory bronchioles and terminates in alveolar ducts and sacs.',
    cite: '[S01 p.11–14]'
  },
  {
    id: 'PW-05',
    unit: '01',
    prompt: 'Order the upper airway structures traversed by inspired air from the external nares down to the trachea.',
    startGiven: 'Nasal cavity',
    correctOrder: [
      'Nasopharynx',
      'Oropharynx',
      'Laryngopharynx',
      'Larynx (glottis)',
      'Trachea'
    ],
    bank: [
      'Larynx (glottis)',
      'Esophagus',
      'Oropharynx',
      'Trachea',
      'Nasopharynx',
      'Laryngopharynx',
      'Main bronchus'
    ],
    explanation: 'Air travels posteriorly through the choanae into the nasopharynx, descends through oropharynx and laryngopharynx, enters the larynx through the laryngeal inlet/glottis, and continues into the trachea.',
    cite: '[S01 p.4–10]'
  },
  {
    id: 'PW-06',
    unit: '03',
    prompt: 'Trace lymph draining from the right big toe all the way back into the systemic venous bloodstream.',
    startGiven: 'Right lower limb lymphatics',
    correctOrder: [
      'Inguinal & lumbar lymph trunks',
      'Cisterna chyli',
      'Thoracic duct',
      'Left venous angle (L IJV + L subclavian vein)'
    ],
    bank: [
      'Thoracic duct',
      'Right lymphatic duct',
      'Cisterna chyli',
      'Left venous angle (L IJV + L subclavian vein)',
      'Inguinal & lumbar lymph trunks',
      'Right venous angle'
    ],
    explanation: 'ALL lymph below the diaphragm (both right and left lower limbs + abdomen/pelvis) converges into the cisterna chyli and ascends in the thoracic duct to enter the left venous angle.',
    cite: '[L03 Post p.2–3]'
  },
  {
    id: 'PW-07',
    unit: '03',
    prompt: 'Trace lymph flow through the internal microarchitecture of a single peripheral lymph node from entry to exit.',
    startGiven: 'Afferent lymphatic vessels',
    correctOrder: [
      'Subcapsular sinus',
      'Trabecular (cortical) sinuses',
      'Medullary sinuses',
      'Efferent lymphatic vessel at hilum'
    ],
    bank: [
      'Medullary sinuses',
      'Efferent lymphatic vessel at hilum',
      'Subcapsular sinus',
      'Splenic red pulp',
      'Trabecular (cortical) sinuses',
      'Hassall corpuscle'
    ],
    explanation: 'Multiple afferent vessels pierce the convex capsule → subcapsular sinus → trabecular sinuses → medullary sinuses → exit via 1–2 efferent vessels at the concave hilum.',
    cite: '[L03 Post p.4–5]'
  },
  {
    id: 'PW-08',
    unit: '04',
    prompt: 'Trace the circulation of cerebrospinal fluid (CSF) from its main production site in the lateral ventricles to its reabsorption into venous blood.',
    startGiven: 'Lateral ventricles (choroid plexus)',
    correctOrder: [
      'Interventricular foramen (of Monro)',
      'Third ventricle',
      'Cerebral aqueduct (of Sylvius)',
      'Fourth ventricle',
      'Subarachnoid space (via median/lateral apertures)',
      'Arachnoid granulations → Superior sagittal sinus'
    ],
    bank: [
      'Fourth ventricle',
      'Cerebral aqueduct (of Sylvius)',
      'Subarachnoid space (via median/lateral apertures)',
      'Epidural space',
      'Third ventricle',
      'Arachnoid granulations → Superior sagittal sinus',
      'Interventricular foramen (of Monro)',
      'Internal capsule'
    ],
    explanation: 'CSF flows from lateral ventricles → foramina of Monro → 3rd ventricle → cerebral aqueduct → 4th ventricle → apertures into subarachnoid space → reabsorbed by arachnoid granulations into dural venous sinuses.',
    cite: '[S04 p.25–27]'
  },
  {
    id: 'PW-09',
    unit: '04',
    prompt: 'Order the limbic structures of the Papez circuit responsible for consolidating declarative memory (Midterm Q20 concept).',
    startGiven: 'Hippocampus',
    correctOrder: [
      'Fornix',
      'Mammillary body (hypothalamus)',
      'Anterior thalamic nucleus',
      'Cingulate gyrus'
    ],
    bank: [
      'Anterior thalamic nucleus',
      'Cingulate gyrus',
      'Corpus callosum',
      'Fornix',
      'Mammillary body (hypothalamus)',
      'Substantia nigra'
    ],
    explanation: 'Hippocampus projects via the C-shaped fornix to the mammillary bodies → mammillothalamic tract → anterior thalamic nucleus → cingulate gyrus → back to hippocampus.',
    cite: '[S04 p.18 · Midterm Q20]'
  },
  {
    id: 'PW-10',
    unit: '04',
    prompt: 'Trace the monosynaptic patellar (knee-jerk) stretch reflex arc from tendon tap to leg extension.',
    startGiven: 'Muscle spindle stretched in quadriceps',
    correctOrder: [
      'Sensory (Ia) afferent via dorsal root',
      'Direct synapse in ventral horn of spinal cord',
      'Alpha lower motor neuron via ventral root',
      'Quadriceps femoris contraction (knee extension)'
    ],
    bank: [
      'Alpha lower motor neuron via ventral root',
      'Primary motor cortex (precentral gyrus)',
      'Direct synapse in ventral horn of spinal cord',
      'Quadriceps femoris contraction (knee extension)',
      'Sensory (Ia) afferent via dorsal root',
      'Thalamic relay nucleus'
    ],
    explanation: 'The stretch reflex is monosynaptic and purely spinal (no cortical relay required): muscle spindle → dorsal root sensory afferent → direct synapse on ventral horn alpha motor neuron → ventral root → extrafusal muscle contraction.',
    cite: '[S04 p.35–36 · Midterm Q15]'
  },
  {
    id: 'PW-11',
    unit: '05',
    prompt: 'Order the connective tissue wrappings and structural levels of a skeletal muscle from the outermost whole-muscle layer inward to the contractile unit.',
    startGiven: 'Epimysium (whole muscle)',
    correctOrder: [
      'Perimysium (surrounding a fascicle)',
      'Endomysium (surrounding a muscle fiber)',
      'Sarcolemma (muscle cell membrane)',
      'Myofibril & sarcomere'
    ],
    bank: [
      'Sarcolemma (muscle cell membrane)',
      'Myofibril & sarcomere',
      'Periosteum',
      'Perimysium (surrounding a fascicle)',
      'Endomysium (surrounding a muscle fiber)',
      'Synovial membrane'
    ],
    explanation: 'Epimysium wraps the whole muscle → perimysium wraps each fascicle → endomysium wraps each muscle fiber (outside the sarcolemma) → inside each fiber sit myofibrils made of repeating sarcomeres.',
    cite: '[S05 p.24–25]'
  },
  {
    id: 'PW-12',
    unit: '06',
    prompt: 'Trace bile synthesized by hepatocytes all the way into the descending (2nd) part of the duodenum.',
    startGiven: 'Right & left hepatic ducts',
    correctOrder: [
      'Common hepatic duct',
      'Common bile duct (joined by cystic duct)',
      'Hepatopancreatic ampulla (of Vater)',
      'Major duodenal papilla (2nd part of duodenum)'
    ],
    bank: [
      'Major duodenal papilla (2nd part of duodenum)',
      'Common hepatic duct',
      'Hepatic portal vein',
      'Hepatopancreatic ampulla (of Vater)',
      'Common bile duct (joined by cystic duct)',
      'Pyloric sphincter'
    ],
    explanation: 'Right and left hepatic ducts unite into the common hepatic duct, which joins the cystic duct (from the gallbladder) to form the common bile duct; this merges with the main pancreatic duct at the ampulla of Vater.',
    cite: '[S06 p.32–34]'
  },
  {
    id: 'PW-13',
    unit: '06',
    prompt: 'Trace nutrient-rich venous blood absorbed from the small intestine through the liver back to the right atrium.',
    startGiven: 'Superior mesenteric vein (SMV)',
    correctOrder: [
      'Hepatic portal vein (SMV + splenic vein)',
      'Hepatic sinusoids',
      'Central veins of hepatic lobules',
      'Hepatic veins',
      'Inferior vena cava (IVC)'
    ],
    bank: [
      'Hepatic veins',
      'Central veins of hepatic lobules',
      'Hepatic portal vein (SMV + splenic vein)',
      'Inferior vena cava (IVC)',
      'Celiac trunk',
      'Hepatic sinusoids',
      'Thoracic duct'
    ],
    explanation: 'Intestinal venous blood travels via SMV → merges with splenic vein to form hepatic portal vein → filters through hepatic sinusoids → central veins → hepatic veins → IVC → right atrium.',
    cite: '[S06 p.28–31]'
  },
  {
    id: 'PW-14',
    unit: '07',
    prompt: 'Trace freshly filtered urine from the tip of a renal medullary pyramid out of the body.',
    startGiven: 'Renal papilla (collecting ducts)',
    correctOrder: [
      'Minor calyx',
      'Major calyx',
      'Renal pelvis',
      'Ureter',
      'Urinary bladder',
      'Urethra'
    ],
    bank: [
      'Renal pelvis',
      'Urinary bladder',
      'Major calyx',
      'Urethra',
      'Minor calyx',
      'Ureter',
      'Bowman capsule',
      'Loop of Henle'
    ],
    explanation: 'Papillary ducts empty into a minor calyx → major calyx → funnel-shaped renal pelvis → ureter (with 3 anatomical constrictions) → urinary bladder → urethra.',
    cite: '[S07 p.7–9, 15–19]'
  },
  {
    id: 'PW-15',
    unit: '07',
    prompt: 'Trace mature spermatozoa from their production site in the testis all the way out of the male reproductive tract during ejaculation.',
    startGiven: 'Seminiferous tubules',
    correctOrder: [
      'Epididymis',
      'Ductus (vas) deferens',
      'Ejaculatory duct',
      'Prostatic urethra',
      'Membranous & spongy urethra'
    ],
    bank: [
      'Ejaculatory duct',
      'Ductus (vas) deferens',
      'Membranous & spongy urethra',
      'Ureter',
      'Epididymis',
      'Prostatic urethra',
      'Uterine ampulla'
    ],
    explanation: 'Mnemonic SEVEN UP: Seminiferous tubules → Epididymis (maturation) → Vas deferens → Ejaculatory duct (joined by seminal vesicle) → (Nothing) → Urethra (prostatic → membranous → spongy) → Penis.',
    cite: '[S07 p.25–33]'
  },
  {
    id: 'PW-16',
    unit: '07',
    prompt: 'Trace a secondary oocyte from ovulation at the ovary to normal implantation in the uterus.',
    startGiven: 'Ovulation from ovarian follicle',
    correctOrder: [
      'Fimbriae & infundibulum',
      'Ampulla of uterine tube (fertilization)',
      'Isthmus of uterine tube',
      'Uterine cavity (endometrial implantation)'
    ],
    bank: [
      'Isthmus of uterine tube',
      'Cervical canal',
      'Uterine cavity (endometrial implantation)',
      'Fimbriae & infundibulum',
      'Ampulla of uterine tube (fertilization)',
      'Vaginal fornix'
    ],
    explanation: 'Fimbriae sweep the oocyte into the infundibulum → fertilization occurs in the wide ampulla → the dividing zygote passes through the narrow isthmus to implant in the uterine endometrium.',
    cite: '[S07 p.43–45]'
  }
];
