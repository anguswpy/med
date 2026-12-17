window.MEDU = window.MEDU || { units: {}, mcqs: [], pathways: [], saqs: [] };
export const UNIT = {
  id: '00',
  shortTitle: 'Terminology',
  title: 'Anatomical Terminology & Planes of Sectioning',
  subtitle: 'Self-Study Micromodule',
  primarySource: 'Terminology Micromodule + Midterm Q1–3',
  examWeight: 'Foundation (~5%)',
  tagline: 'Anatomical position, directional pairs, and sagittal/coronal/transverse planes.',
  examRadar: {
    patterns: [
      'Sectioning plane questions: Mid-sagittal (median) plane shows BOTH midline structures like hypothalamus + midbrain in one cut (Midterm 2026-27 Q2).',
      'Relative directional traps on vessels/organs: e.g., celiac trunk is proximal/superior to SMA; lung hilum is on the medial (mediastinal) surface (Midterm Q1, Q3).',
      'Always anchor every directional answer to standard anatomical position (palms facing anteriorly), never to how the patient is lying.'
    ],
    cutWatch: 'Fully examinable in both Midterm and End-of-Term. Focus on standard planes, directional pairs, and limb proximal/distal vs. trunk superior/inferior distinctions.'
  },
  schematicTitle: 'Three Orthogonal Anatomical Planes',
  schematicSvg: `<svg viewBox="0 0 640 165" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Anatomical Planes">
    <rect x="10" y="10" width="195" height="145" rx="10" fill="var(--teal-soft)" stroke="var(--teal)" stroke-width="1.5"/>
    <text x="107" y="36" text-anchor="middle" font-family="var(--font-sans)" font-size="14" font-weight="700" fill="var(--teal-dark)">Sagittal / Mid-sagittal</text>
    <line x1="107" y1="48" x2="107" y2="120" stroke="var(--crimson)" stroke-width="2.5" stroke-dasharray="5,3"/>
    <text x="107" y="138" text-anchor="middle" font-size="12" fill="var(--ink-secondary)">Left &amp; Right halves (midline)</text>
    <rect x="222" y="10" width="195" height="145" rx="10" fill="var(--surface-subtle)" stroke="var(--teal)" stroke-width="1.5"/>
    <text x="320" y="36" text-anchor="middle" font-family="var(--font-sans)" font-size="14" font-weight="700" fill="var(--teal-dark)">Coronal (Frontal)</text>
    <rect x="285" y="52" width="70" height="65" rx="6" fill="none" stroke="var(--teal)" stroke-width="2"/>
    <text x="320" y="138" text-anchor="middle" font-size="12" fill="var(--ink-secondary)">Anterior &amp; Posterior parts</text>
    <rect x="434" y="10" width="195" height="145" rx="10" fill="var(--sage-soft)" stroke="var(--sage)" stroke-width="1.5"/>
    <text x="531" y="36" text-anchor="middle" font-family="var(--font-sans)" font-size="14" font-weight="700" fill="var(--sage)">Transverse (Axial)</text>
    <line x1="464" y1="84" x2="598" y2="84" stroke="var(--sage)" stroke-width="2.5"/>
    <text x="531" y="138" text-anchor="middle" font-size="12" fill="var(--ink-secondary)">Superior &amp; Inferior parts</text>
  </svg>`,
  sections: [
    {
      title: 'Anatomical Position & Directional Pairs',
      cite: 'Micromodule 00',
      bullets: [
        'Standard {{anatomical position}}: standing upright, eyes forward, upper limbs at sides, {{palms facing anteriorly}} (supinated), feet together.'
      ],
      tables: [
        {
          headers: ['Directional Pair', 'Relative Position', 'High-Yield Example'],
          rows: [
            ['{{Superior (cranial)}} vs. {{Inferior (caudal)}}', 'Toward head vs. toward feet', 'Celiac trunk arises superior to the SMA'],
            ['{{Anterior (ventral)}} vs. {{Posterior (dorsal)}}', 'Front vs. back of body', 'Trachea lies anterior to the esophagus'],
            ['{{Medial}} vs. {{Lateral}}', 'Closer to vs. farther from median plane', 'Lung hilum sits on the medial (mediastinal) surface'],
            ['{{Proximal}} vs. {{Distal}}', 'Closer to vs. farther from origin / trunk', 'Celiac trunk is proximal to renal arteries along aorta']
          ]
        },
        {
          headers: ['Plane', 'Divides Body Into', 'Classic Exam View'],
          rows: [
            ['{{Mid-sagittal (Median)}}', 'Equal left and right halves', 'Medial brain view (thalamus, hypothalamus, midbrain, corpus callosum)'],
            ['{{Parasagittal}}', 'Unequal left and right parts', 'Off-midline organ slices (e.g. kidney/lung parasagittal)'],
            ['{{Coronal (Frontal)}}', 'Anterior and posterior parts', 'Nasal septum & conchae; male/female urethra & sphincters'],
            ['{{Transverse (Horizontal/Axial)}}', 'Superior and inferior parts', 'Renal fascia/fat layers; spinal cord cross-section; CT scans']
          ]
        }
      ],
      pearl: {
        title: 'Midterm 2026–27 Plane & Relation Traps',
        body: 'In Midterm Q2, {{mid-sagittal}} (not generic sagittal) is the best answer to display both the hypothalamus and midbrain cleanly in a single section. In Midterm Q3, along the abdominal aorta, the {{celiac trunk}} arises {{proximal}} (superior) to the superior mesenteric artery.'
      }
    }
  ],
  matchPairs: [
    { left: 'Mid-sagittal plane', right: 'Divides body into equal left and right halves' },
    { left: 'Coronal (frontal) plane', right: 'Divides body into anterior and posterior parts' },
    { left: 'Transverse (axial) plane', right: 'Divides body into superior and inferior parts' },
    { left: 'Proximal vs. Distal', right: 'Closer to vs. farther from origin or trunk attachment' },
    { left: "Parasagittal plane", right: "Vertical off-midline cut yielding unequal left and right parts" },
    { left: "Visceral vs. Parietal layer", right: "Covers organ surface directly vs. lines cavity wall" }
  ]
};
