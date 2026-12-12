window.MEDU = window.MEDU || { units: {}, mcqs: [], pathways: [], saqs: [] };
window.MEDU.units['03'] = {
  id: '03',
  shortTitle: 'Lymphatic',
  title: 'Lymphatic System: Body Defence',
  subtitle: 'Dr Josephine Lau · Flipped Classroom (Post-Lecture Note + Updated Doc)',
  primarySource: '03 Postlecture Note (7p) + Updated Doc + PP (18 MCQs)',
  examWeight: 'Focused (~8%)',
  tagline: 'Lymph formation, unidirectional flow, thoracic vs. right lymphatic duct, and primary/secondary organs.',
  examRadar: {
    patterns: [
      'Lymph flow sequence from toe to subclavian vein: lymphatic capillary → collecting vessel → lymph trunk → lymphatic duct → venous angle (Midterm Q16; PP 23-24 Q13).',
      'Cisterna chyli (L1–L2): receives intestinal trunk + right & left lumbar trunks (draining lower limbs & pelvic viscera) and continues upward as the thoracic duct (Midterm Q14; L03 Post p.3).',
      'Spleen red pulp vs. white pulp: red pulp (splenic sinuses & cords) filters old RBCs and stores blood/platelets; white pulp (lymphocytes around central artery) mounts immune responses to blood-borne antigens (Midterm Q15; L03 Post p.4).',
      'Primary vs. Secondary lymphoid organs: Red bone marrow (B-cell maturation; active in adults) & Thymus (T-cell maturation; involutes into yellow fat after puberty) are PRIMARY; lymph nodes, spleen, tonsils, Peyer\'s patches are SECONDARY (PP 23-24 MT Q17, Q12).'
    ],
    cutWatch: 'No traditional slide deck exists for Unit 03 — the Post-Lecture Note and Updated Doc ARE the exam anchor! Pay special attention to the exact note that thymus degenerates after puberty (Senior key for 23-24 MT Q17 had a debate; Red Bone Marrow is the active primary lymphoid organ in adults).'
  },
  schematicTitle: 'Asymmetric Lymphatic Duct Drainage & Node Flow',
  schematicSvg: `<svg viewBox="0 0 640 155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Lymphatic Drainage">
    <rect x="12" y="14" width="290" height="126" rx="10" fill="var(--teal-soft)" stroke="var(--teal)" stroke-width="1.5"/>
    <text x="26" y="38" font-family="var(--font-sans)" font-size="13.5" font-weight="700" fill="var(--teal-dark)">Right Lymphatic Duct (1/4 body)</text>
    <text x="26" y="62" font-size="12" fill="var(--ink)">• Short (~1 cm): R head/neck, R arm, R thorax</text>
    <text x="26" y="84" font-size="12" fill="var(--ink)">• Empties at R IJV + R subclavian vein junction</text>
    <text x="26" y="114" font-size="11.5" font-weight="600" fill="var(--teal)">Unidirectional: overlapping endothelial minivalves</text>
    <rect x="320" y="14" width="308" height="126" rx="10" fill="var(--sage-soft)" stroke="var(--sage)" stroke-width="1.5"/>
    <text x="334" y="38" font-family="var(--font-sans)" font-size="13.5" font-weight="700" fill="var(--sage)">Thoracic Duct (3/4 body)</text>
    <text x="334" y="62" font-size="12" fill="var(--ink)">• Begins at Cisterna Chyli (L1–L2) ~40 cm long</text>
    <text x="334" y="84" font-size="12" fill="var(--ink)">• Runs between thoracic aorta &amp; azygos vein</text>
    <text x="334" y="106" font-size="12" fill="var(--ink)">• Drains both lower limbs + entire left side</text>
    <text x="334" y="126" font-size="11.5" font-weight="600" fill="var(--sage)">Empties at L IJV + L subclavian vein junction</text>
  </svg>`,
  sections: [
    {
      title: '1. Lymph Formation, Unidirectional Flow & Ducts',
      cite: 'L03 Post p.1–3',
      bullets: [
        '{{Lymphatic capillaries}} are blind-ended vessels formed by a single endothelial layer with overlapping edges acting as {{minivalves}} (high interstitial pressure pushes flaps open; prevents backflow).',
        'Lymph travels at low pressure without a heart pump → relies on {{abundant semilunar valves}} (more than veins), {{skeletal muscle contraction}}, and {{neighboring arterial pulsations}}.',
        '{{Lacteals}} are blind-ended lymphatic capillaries inside intestinal villi that absorb dietary lipids/chylomicrons (milky lymph = chyle).',
        '{{Thoracic duct}} (~40 cm) starts at {{cisterna chyli}} (L1–L2; fed by intestinal + lumbar trunks), ascends between {{thoracic aorta}} and {{azygos vein}}, drains {{3/4 of body}} into left IJV–subclavian junction. {{Right lymphatic duct}} (~1 cm) drains right upper quarter into right IJV–subclavian junction.'
      ]
    },
    {
      title: '2. Primary vs. Secondary Lymphoid Organs',
      cite: 'L03 Post p.3–6',
      bullets: [
        'Primary lymphoid organs (maturation): {{Red bone marrow}} ({{B-cells}} mature here; stays active in adults) and {{Thymus}} (bi-lobed, behind sternum; {{T-cells}} mature from outer cortex → medulla; degenerates to yellow fat after puberty).',
        'Encapsulated organs (fibrous capsule): {{spleen}}, {{lymph nodes}}, and {{thymus}}.',
        '{{Lymph node}} flow: several {{afferent vessels}} (convex surface) → {{subcapsular sinus}} → {{trabecular sinuses}} → {{medullary sinuses}} → 1–2 {{efferent vessels}} (at hilum). Outer cortex = {{B-cell follicles}} (germinal centers); deep cortex (paracortex) = {{T-cells}}.',
        '{{Spleen}} (largest lymphoid organ, ~12 cm, upper left abdomen, supplied by {{splenic artery}} from celiac trunk): {{white pulp}} (lymphocytes around central arteries → blood-borne immunity) vs. {{red pulp}} (splenic sinuses & cords → destroys aged RBCs, stores ~100 mL blood/platelets).',
        'Unencapsulated MALT: {{Tonsils}} form a pharyngeal ring (pharyngeal/adenoid, tubal, largest & most infected = {{palatine}}, lingual) and {{Peyer\'s patches}} (aggregated lymphoid nodules in the {{ileum}} + appendix).'
      ],
      pearl: {
        title: 'Early Thymectomy Effect on Lymph Nodes',
        body: 'Because the {{deep cortex (paracortex)}} of a lymph node is predominantly populated by T-cells, early thymectomy results in an unnoticeable/depleted deep cortex (L03 Post p.5).'
      }
    }
  ],
  matchPairs: [
    { left: 'Cisterna chyli (L1–L2)', right: 'Enlarged sac receiving intestinal and lumbar lymph trunks' },
    { left: 'Splenic red pulp', right: 'Filters aged RBCs and acts as a blood/platelet reservoir' },
    { left: 'Lymph node paracortex', right: 'Deep cortical zone populated predominantly by T-cells' },
    { left: 'Lacteals', right: 'Blind-ended intestinal villus lymphatics absorbing chylomicrons' },
    { left: 'Peyer\'s patches', right: 'Aggregated mucosal lymphoid nodules concentrated in ileum' },
    { left: "Splenic white pulp", right: "Lymphocytes around central arteries mounting blood-borne immunity" }
  ]
};
