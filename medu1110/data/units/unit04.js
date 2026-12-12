window.MEDU = window.MEDU || { units: {}, mcqs: [], pathways: [], saqs: [] };
window.MEDU.units['04'] = {
  id: '04',
  shortTitle: 'Nervous',
  title: 'Nervous System: Brain, Coordination & Control',
  subtitle: 'Dr Sam HK Poon · 49 Slides + Practical Checklist',
  primarySource: '04 Slides (49p) + 2025 PP (99 MCQs)',
  examWeight: 'Very High (~18%)',
  tagline: 'Glia, spinal cord horns & tracts, UMN vs. LMN, ANS, meninges/CSF, limbic & basal ganglia.',
  examRadar: {
    patterns: [
      'Glial cell clinical vignettes: Oligodendrocytes myelinate CNS axons (affected in MS); Schwann cells myelinate PNS axons; Microglia = CNS macrophages; Astrocytes = BBB & neurotransmitter reuptake (Midterm Q17; PP 22-23 Q29–30).',
      'UMN vs. LMN lesion table: LMN = flaccid paralysis, hyporeflexia, marked atrophy, fasciculations, negative Babinski; UMN = spastic paralysis, hyperreflexia, positive Babinski (Midterm Q19; S04 p.23).',
      'Sensory receptors & ascending decussation: Muscle spindle = muscle length/proprioception (Midterm Q20); DC-ML decussates in brainstem (fine touch/proprioception/vibration); ALS/spinothalamic decussates in spinal cord (pain/temp/crude touch).',
      'Papez circuit & Basal ganglia: Hippocampus → fornix → mammillary body → anterior thalamus (Midterm Q22); Parkinson\'s = dopaminergic substantia nigra loss → bradykinesia, resting tremor, rigidity (PP 22-23 Q28).'
    ],
    cutWatch: 'All 49 slides are actively tested—including cranial nerve summary (Slide 12: CN III, IV, VI for eye movement), CSF circulation (Slide 32–33), and Papez circuit (Slide 42). Detailed brainstem tract nuclei beyond DC-ML/ALS/corticospinal are NOT required.'
  },
  schematicTitle: 'CNS Sensory/Motor Decussation & CSF Flow',
  schematicSvg: `<svg viewBox="0 0 640 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Neural Pathways and CSF Flow">
    <rect x="12" y="14" width="302" height="132" rx="10" fill="var(--teal-soft)" stroke="var(--teal)" stroke-width="1.5"/>
    <text x="26" y="36" font-family="var(--font-sans)" font-size="13.5" font-weight="700" fill="var(--teal-dark)">Major Tracts &amp; Decussation Level</text>
    <text x="26" y="60" font-size="11.8" fill="var(--ink)">• DC-ML (Fine touch, proprioception, vibration)</text>
    <text x="36" y="76" font-size="11.2" font-weight="600" fill="var(--teal)">Decussates in Brainstem → Thalamus → S1</text>
    <text x="26" y="98" font-size="11.8" fill="var(--ink)">• ALS / Spinothalamic (Pain, temp, crude touch)</text>
    <text x="36" y="114" font-size="11.2" font-weight="600" fill="var(--crimson)">Decussates in Spinal Cord → Thalamus → S1</text>
    <text x="26" y="135" font-size="11.5" fill="var(--ink-secondary)">• Corticospinal (80% decussate in brainstem)</text>
    <rect x="328" y="14" width="300" height="132" rx="10" fill="var(--sage-soft)" stroke="var(--sage)" stroke-width="1.5"/>
    <text x="342" y="36" font-family="var(--font-sans)" font-size="13.5" font-weight="700" fill="var(--sage)">CSF Circulation Pathway</text>
    <text x="342" y="60" font-size="11.8" fill="var(--ink)">1. Choroid plexus → Lateral ventricles</text>
    <text x="342" y="80" font-size="11.8" fill="var(--ink)">2. Interventricular foramen → 3rd ventricle</text>
    <text x="342" y="100" font-size="11.8" fill="var(--ink)">3. Cerebral aqueduct → 4th ventricle</text>
    <text x="342" y="120" font-size="11.8" fill="var(--ink)">4. Median/lat. apertures → Subarachnoid space</text>
    <text x="342" y="138" font-size="11.2" font-weight="600" fill="var(--sage)">→ Arachnoid villi → Superior sagittal sinus</text>
  </svg>`,
  sections: [
    {
      title: '1. Cellular Components: Neurons & Glia',
      cite: 'S04 p.5–9',
      bullets: [
        '{{Gray matter}} = predominantly neuronal cell bodies; {{White matter}} = predominantly myelinated axons. Cell-body cluster in PNS = {{ganglion}}; in CNS = {{nucleus}}.',
        '{{Astrocytes}}: structural support, form the {{blood-brain barrier}}, and reuptake/recycle synaptic neurotransmitters.',
        'Myelination: {{Oligodendrocytes}} in CNS (damaged in {{multiple sclerosis}}); {{Schwann cells}} in PNS.',
        '{{Microglia}}: CNS resident immune cells that act as {{brain macrophages}} to clear neuronal debris after injury.'
      ]
    },
    {
      title: '2. Spinal Cord, Plexuses & Cranial Nerves',
      cite: 'S04 p.11–14',
      bullets: [
        'Spinal gray horns: {{Dorsal horn}} = sensory processing (input from {{DRG}} via dorsal root); {{Ventral horn}} = somatic motor neurons (via ventral root); {{Lateral horn}} = autonomic preganglionic neurons.',
        'Plexuses: {{Cervical (C1–C4)}} → head, neck, diaphragm (phrenic); {{Brachial (C5–T1)}} → upper limb; {{Lumbosacral (L1–L4, L4–S4)}} → lower limb, pelvis, perineum.',
        'High-yield Cranial Nerves: I (smell), II (vision), {{III, IV, VI}} (eye movement), V (facial sensation, chewing), VII (facial expression, taste), VIII (hearing/balance), IX (swallowing/taste), {{X}} (thoracic/abdominal viscera), XI (head turning), XII (tongue movement).'
      ]
    },
    {
      title: '3. Ascending/Descending Tracts, Reflex Arc & UMN vs. LMN',
      cite: 'S04 p.16–23',
      bullets: [
        'Sensory receptors: {{free nerve endings}} (pain/temp/crude touch), {{Merkel disk}} (fine touch), {{Meissner\'s corpuscle}} (crude & fine touch), {{Pacinian corpuscle}} (vibration), {{muscle spindle}} (muscle length & rate of change → proprioception).',
        '5 components of a {{spinal reflex arc}}: Receptor → Afferent fiber → Central integration → Efferent fiber → Effector.'
      ],
      table: {
        headers: ['Clinical Sign', 'LMN Lesion', 'UMN Lesion'],
        rows: [
          ['Paralysis / Tone', '{{Flaccid paralysis}} (decreased tone)', '{{Spastic paralysis}} (increased tone)'],
          ['Deep Tendon Reflexes', '{{Hyporeflexia}} or absent', '{{Hyperreflexia}} (loss of descending inhibition)'],
          ['Babinski\'s Reflex', 'Absent (normal plantar flexion)', '{{Present / Positive}} (toe fanning)'],
          ['Atrophy & Fasciculations', '{{Marked atrophy}}; fasciculations present', 'Absent or disuse only; no fasciculations']
        ]
      }
    },
    {
      title: '4. Autonomic Nervous System (Sympathetic vs. Parasympathetic)',
      cite: 'S04 p.25–28',
      bullets: [
        '{{Sympathetic (thoracolumbar T1–L2/3)}}: short preganglionic fiber (ACh) → paravertebral/prevertebral ganglion → long postganglionic fiber ({{NE}}). Exception: adrenal medulla receives direct preganglionic fiber.',
        '{{Parasympathetic (craniosacral: brainstem + S2–S4)}}: long preganglionic fiber (ACh) → terminal ganglion near organ → short postganglionic fiber ({{ACh}}).',
        '{{White ramus communicans}} carries myelinated preganglionic sympathetic fibers; {{gray ramus communicans}} carries unmyelinated postganglionic fibers.'
      ]
    },
    {
      title: '5. Brain Lobes, CSF, Limbic System & Basal Ganglia',
      cite: 'S04 p.31–48',
      bullets: [
        'Sulci: {{Central sulcus}} separates frontal & parietal lobes; {{lateral fissure}} separates temporal lobe; {{parieto-occipital sulcus}} separates parietal & occipital; primary visual cortex lies around {{calcarine sulcus}}.',
        '{{Thalamus}} = major sensory relay station; {{Hypothalamus}} = homeostasis, pituitary & ANS control; {{Medulla}} = respiratory & cardiovascular centers; {{Cerebellum}} = motor coordination & balance.',
        '{{Limbic system}}: {{hippocampus}} (long-term memory), {{amygdala}} (fear/emotional memory), {{Papez circuit}} (hippocampus → fornix → {{mammillary body}} → anterior thalamus → cingulate/parahippocampal gyri → entorhinal cortex → hippocampus).',
        '{{Basal ganglia}} (caudate, putamen, globus pallidus, subthalamic nucleus, substantia nigra): direct pathway facilitates movement; indirect suppresses movement. Output: GPi → VA/VL thalamus.'
      ],
      pearl: {
        title: 'Parkinson\'s Disease',
        body: 'Degeneration of dopaminergic neurons in the {{substantia nigra}} (loss of neuromelanin depigmentation + Lewy bodies) causes {{bradykinesia}}, {{resting tremor}}, and {{body rigidity}} (S04 p.47–48).'
      }
    }
  ],
  matchPairs: [
    { left: 'Oligodendrocyte', right: 'Myelinates CNS axons; targeted in multiple sclerosis' },
    { left: 'Muscle spindle', right: 'Detects muscle length changes for proprioception' },
    { left: 'Calcarine sulcus', right: 'Occipital landmark surrounding primary visual cortex' },
    { left: 'Substantia nigra', right: 'Dopaminergic midbrain nucleus degenerated in Parkinson\'s' },
    { left: 'Mammillary body', right: 'Papez circuit relay projecting to anterior thalamic nucleus' },
    { left: "Arachnoid granulations", right: "Villi reabsorbing CSF into the superior sagittal venous sinus" }
  ]
};
