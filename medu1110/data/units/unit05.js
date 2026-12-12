window.MEDU = window.MEDU || { units: {}, mcqs: [], pathways: [], saqs: [] };
window.MEDU.units['05'] = {
  id: '05',
  shortTitle: 'Musculoskeletal',
  title: 'Musculoskeletal System: Body Support & Movement',
  subtitle: 'Dr WK Wong · 43 Slides + Practical Checklist',
  primarySource: '05 Slides (43p) + 2025 PP (87 MCQs)',
  examWeight: 'High (~15%)',
  tagline: 'Bone classification & ossification, 3 cartilages, joint types, muscle innervation rules, bursae & fasciae.',
  examRadar: {
    patterns: [
      'Bone morphology & composite bones: Patella = sesamoid; Clavicle = long bone (common trap: NOT flat!); Scapula/sternum/ribs = flat; Vertebrae = irregular; Sacrum = 5 fused vertebrae (PP 22-23 Q16, Q21).',
      'Three cartilage types: Hyaline (articular surfaces, costal, most respiratory tract), Elastic (epiglottis, external ear), Fibrocartilage (intervertebral discs, pubic symphysis, menisci, labrum — resists compression & shear) (PP 22-23 Q17).',
      'Synovial joint stability vs. mobility: Shoulder (glenohumeral) is most mobile & most frequently dislocated (anterior dislocation flattens shoulder) because shallow glenoid relies on labrum & rotator cuff; knee relies on intracapsular cruciate ligaments & menisci (PP 22-23 Q15, Q19).',
      'Muscle compartments & parent nerve rule + Deep fascia absence: Anterior thigh (knee extensors) = femoral nerve; medial thigh (adductors) = obturator nerve; deep fascia is ABSENT in the face (except lower jaw) and anterior abdominal wall (S05 p.25, 28).'
    ],
    cutWatch: 'Home-reading slides H01–H04 (abduction/adduction, flexion/extension, pronation/supination, thumb opposition at saddle joint) ARE examinable! Focus on nerve-compartment principles rather than memorizing every tiny intrinsic hand muscle.'
  },
  schematicTitle: 'Joint Classification & Muscle Connective Tissue Layers',
  schematicSvg: `<svg viewBox="0 0 640 155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Joints and Muscle Wrappings">
    <rect x="12" y="14" width="360" height="126" rx="10" fill="var(--surface-subtle)" stroke="var(--teal)" stroke-width="1.5"/>
    <text x="26" y="36" font-family="var(--font-sans)" font-size="13.5" font-weight="700" fill="var(--teal-dark)">Three Structural Joint Classes</text>
    <text x="26" y="60" font-size="11.8" fill="var(--ink)">• Fibrous (immovable): skull sutures, tooth gomphosis,</text>
    <text x="36" y="76" font-size="11.2" fill="var(--ink-secondary)">interosseous membrane (radius-ulna / tibia-fibula)</text>
    <text x="26" y="98" font-size="11.8" fill="var(--ink)">• Fibrocartilaginous (slightly movable): IV disc, pubic symphysis</text>
    <text x="26" y="122" font-size="11.8" fill="var(--ink)">• Synovial (freely movable): cavity + synovial fluid + capsule</text>
    <rect x="386" y="14" width="242" height="126" rx="10" fill="var(--teal-soft)" stroke="var(--teal)" stroke-width="1.5"/>
    <text x="400" y="36" font-family="var(--font-sans)" font-size="13.5" font-weight="700" fill="var(--teal-dark)">Muscle Wrapping (In → Out)</text>
    <text x="400" y="62" font-size="12" fill="var(--ink)">1. Muscle fiber → Endomysium</text>
    <text x="400" y="84" font-size="12" fill="var(--ink)">2. Fascicle → Perimysium</text>
    <text x="400" y="106" font-size="12" fill="var(--ink)">3. Whole muscle → Epimysium</text>
    <text x="400" y="128" font-size="11.5" font-weight="600" fill="var(--crimson)">4. Compartment → Deep Fascia</text>
  </svg>`,
  sections: [
    {
      title: '1. Skeleton, Bone Types & Ossification',
      cite: 'S05 p.4–10',
      bullets: [
        '{{Axial skeleton}}: skull (cranium + mandible), sternum, 12 pairs ribs, vertebral column (7C, 12T, 5L, {{5 fused sacral}}, 3–4 fused coccygeal). {{Appendicular}}: shoulder/pelvic girdles + limbs.',
        'Long bone structure: {{epiphysis}} (covered by hyaline articular cartilage), {{diaphysis}} (compact bone shell + spongy/trabecular bone + marrow cavity), {{periosteum}} (outer membrane forming new bone cells).',
        '{{Endochondral ossification}} elongates long bones via the cartilaginous {{epiphyseal plate}} (childhood injury stunts growth); {{intramembranous ossification}} forms flat skull bones.'
      ],
      table: {
        headers: ['Bone Class', 'Primary Function', 'Exam Examples'],
        rows: [
          ['{{Long bone}}', 'Weight support & leverage', 'Femur, humerus, {{clavicle}}, phalanges (NOT carpals/tarsals)'],
          ['{{Flat bone}}', 'Organ protection & broad attachment', 'Sternum, ribs, {{scapula}}, hip bone, cranial vault'],
          ['{{Short bone}}', 'Stability & gliding', 'Carpals (wrist) and tarsals (ankle)'],
          ['{{Sesamoid bone}}', 'Embedded in tendon; alters pull angle', '{{Patella}} and sesamoid under 1st metatarsal']
        ]
      }
    },
    {
      title: '2. Cartilage Matrix & Joint Classes',
      cite: 'S05 p.11–20',
      bullets: [
        'Cartilage matrix combines {{collagen fibers}} with hydrophilic {{aggrecan (CSPG)}} on {{hyaluronic acid}} to resist shock/compression (avascular).',
        '{{Hyaline}} (articular ends, costal, most airway); {{Elastic}} ({{epiglottis}}, external ear); {{Fibrocartilage}} (thick parallel collagen; {{IV disc annulus fibrosus}}, {{menisci}}, {{labrum}}, pubic symphysis).',
        '{{Synovial membrane}} lines the inner joint capsule (does NOT cover articular cartilage or menisci) and secretes {{hyaluronic acid}}-rich synovial fluid for lubrication and nutrition.'
      ],
      pearl: {
        title: 'Rheumatoid Arthritis vs. Gout & Shoulder Dislocation',
        body: '{{Rheumatoid arthritis}} is autoimmune inflammation of the {{synovial membrane}} destroying bone/cartilage. {{Gout}} results from excess uric acid crystals (high purine/nucleotide diet or renal insufficiency). Anterior {{glenohumeral dislocation}} flattens the shoulder contour with prominent acromion (S05 p.20).'
      }
    },
    {
      title: '3. Skeletal Muscle Action, Innervation, Synovial Sheaths & Fasciae',
      cite: 'S05 p.21–29, H01–H04',
      bullets: [
        '{{Origin}} = fixed, usually proximal attachment; {{Insertion}} = movable, usually distal attachment. Multi-part muscles (e.g., {{deltoid}}) perform different actions: anterior (flexion), middle (abduction), posterior (extension).',
        'Compartment innervation rule: muscles sharing a parent nerve have similar actions — {{femoral nerve}} (anterior thigh = knee extensors), {{obturator nerve}} (medial thigh = hip adductors).',
        '{{Synovial bursa}} = thin lubricant sac reducing friction (e.g., suprapatellar bursa communicates with knee cavity). {{Synovial tendon sheath}} = elongated C-shaped tube around tendons crossing joints.',
        '{{Deep fascia}} forms intermuscular septa and {{retinacula}} (bands preventing tendon bowstringing; swelling inside carpal/retinaculum tunnel compresses nerves). Deep fascia is {{absent in the face}} (except lower jaw) and {{anterior abdominal wall}}.'
      ]
    }
  ],
  matchPairs: [
    { left: 'Clavicle', right: 'Long bone connecting scapula to sternum (shoulder girdle)' },
    { left: 'Fibrocartilage', right: 'Resists shear/compression in IV discs, menisci, and labrum' },
    { left: 'Retinaculum', right: 'Deep fascial band preventing tendon bowstringing at wrist/ankle' },
    { left: 'Femoral nerve', right: 'Innervates anterior thigh compartment (knee extensors)' },
    { left: 'Thumb CMC joint', right: 'Saddle synovial joint enabling opposition' },
    { left: "Anterior abdominal wall & face", right: "Two body regions where deep fascia is anatomically absent" }
  ]
};
