window.MEDU = window.MEDU || { units: {}, mcqs: [], pathways: [], saqs: [] };
export const UNIT = {
  "id": "04",
  "shortTitle": "Nervous",
  "title": "Nervous System: Brain, Coordination & Control",
  "subtitle": "49 Slides + Practical Checklist",
  "primarySource": "04 Slides (49p) + 2025 PP (99 MCQs)",
  "examWeight": "Very High (~18%)",
  "tagline": "Glia, spinal cord horns & tracts, UMN vs. LMN, ANS, meninges/CSF, limbic & basal ganglia.",
  "examRadar": {
    "patterns": [
      "Glial cell clinical vignettes: Oligodendrocytes myelinate CNS axons (affected in MS); Schwann cells myelinate PNS axons; Microglia = CNS macrophages; Astrocytes = BBB & neurotransmitter reuptake (Midterm Q17; PP 22-23 Q29–30).",
      "UMN vs. LMN lesion table: LMN = flaccid paralysis, hyporeflexia, marked atrophy, fasciculations, negative Babinski; UMN = spastic paralysis, hyperreflexia, positive Babinski (Midterm Q19; S04 p.23).",
      "Sensory receptors & ascending decussation: Muscle spindle = muscle length/proprioception (Midterm Q20); DC-ML decussates in brainstem (fine touch/proprioception/vibration); ALS/spinothalamic decussates in spinal cord (pain/temp/crude touch).",
      "Papez circuit & Basal ganglia: Hippocampus → fornix → mammillary body → anterior thalamus (Midterm Q22); Parkinson's = dopaminergic substantia nigra loss → bradykinesia, resting tremor, rigidity (PP 22-23 Q28)."
    ],
    "cutWatch": "All 49 slides are actively tested—including cranial nerve summary (Slide 12: CN III, IV, VI for eye movement), CSF circulation (Slide 32–33), and Papez circuit (Slide 42). Detailed brainstem tract nuclei beyond DC-ML/ALS/corticospinal are NOT required."
  },
  "schematicTitle": "CNS Sensory/Motor Decussation & CSF Flow",
  "schematicSvg": "<svg viewBox=\"0 0 640 160\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Neural Pathways and CSF Flow\">\n    <rect x=\"12\" y=\"14\" width=\"302\" height=\"132\" rx=\"10\" fill=\"var(--teal-soft)\" stroke=\"var(--teal)\" stroke-width=\"1.5\"/>\n    <text x=\"26\" y=\"36\" font-family=\"var(--font-sans)\" font-size=\"13.5\" font-weight=\"700\" fill=\"var(--teal-dark)\">Major Tracts &amp; Decussation Level</text>\n    <text x=\"26\" y=\"60\" font-size=\"11.8\" fill=\"var(--ink)\">• DC-ML (Fine touch, proprioception, vibration)</text>\n    <text x=\"36\" y=\"76\" font-size=\"11.2\" font-weight=\"600\" fill=\"var(--teal)\">Decussates in Brainstem → Thalamus → S1</text>\n    <text x=\"26\" y=\"98\" font-size=\"11.8\" fill=\"var(--ink)\">• ALS / Spinothalamic (Pain, temp, crude touch)</text>\n    <text x=\"36\" y=\"114\" font-size=\"11.2\" font-weight=\"600\" fill=\"var(--crimson)\">Decussates in Spinal Cord → Thalamus → S1</text>\n    <text x=\"26\" y=\"135\" font-size=\"11.5\" fill=\"var(--ink-secondary)\">• Corticospinal (80% decussate in brainstem)</text>\n    <rect x=\"328\" y=\"14\" width=\"300\" height=\"132\" rx=\"10\" fill=\"var(--sage-soft)\" stroke=\"var(--sage)\" stroke-width=\"1.5\"/>\n    <text x=\"342\" y=\"36\" font-family=\"var(--font-sans)\" font-size=\"13.5\" font-weight=\"700\" fill=\"var(--sage)\">CSF Circulation Pathway</text>\n    <text x=\"342\" y=\"60\" font-size=\"11.8\" fill=\"var(--ink)\">1. Choroid plexus → Lateral ventricles</text>\n    <text x=\"342\" y=\"80\" font-size=\"11.8\" fill=\"var(--ink)\">2. Interventricular foramen → 3rd ventricle</text>\n    <text x=\"342\" y=\"100\" font-size=\"11.8\" fill=\"var(--ink)\">3. Cerebral aqueduct → 4th ventricle</text>\n    <text x=\"342\" y=\"120\" font-size=\"11.8\" fill=\"var(--ink)\">4. Median/lat. apertures → Subarachnoid space</text>\n    <text x=\"342\" y=\"138\" font-size=\"11.2\" font-weight=\"600\" fill=\"var(--sage)\">→ Arachnoid villi → Superior sagittal sinus</text>\n  </svg>",
  "sections": [
    {
      "title": "1. How the Nervous System Is Organized",
      "cite": "S04 p.4–9",
      "intro": "Start with the map and the basic loop: sense, process, respond. The rest of the unit follows that loop.",
      "bullets": [
        "{{CNS}} = brain + spinal cord. {{PNS}} = peripheral nerves + ganglia. {{ANS}} has parts in both and supplies viscera, glands and vessels (S04 p.5).",
        "Information loop: {{sensory neuron}} → CNS processing → {{motor neuron}} (skeletal muscle) or {{autonomic neuron}} (viscera) (S04 p.9).",
        "Peripheral system: {{motor}} (skeletal motor + autonomic) and {{sensory}} (dorsal root ganglia + cranial nerve ganglia). The {{enteric}} system in the gut works with sympathetic and parasympathetic nerves (S04 p.4)."
      ]
    },
    {
      "title": "2. Neurons & Glia",
      "cite": "S04 p.5–9",
      "intro": "The loop is built from two families of cells: neurons carry the signal, glia keep them working.",
      "heads": {
        "0": "Neurons",
        "3": "Myelin",
        "5": "Other glia"
      },
      "bullets": [
        "Neuron parts: {{dendrites}} receive → {{soma}} → {{axon}} sends. Signals run one way: presynaptic terminal releases {{neurotransmitter}} from vesicles → synaptic cleft → postsynaptic receptor (S04 p.7).",
        "Shapes: {{pseudounipolar}} (sensory), {{bipolar}}, {{multipolar}} (motor), {{pyramidal}} (cortex) and {{Purkinje}} (cerebellum) (S04 p.6).",
        "{{Gray matter}} = predominantly neuronal cell bodies; {{White matter}} = predominantly myelinated axons. Cell-body cluster in PNS = {{ganglion}}; in CNS = {{nucleus}}.",
        "Myelination: {{Oligodendrocytes}} in CNS (damaged in {{multiple sclerosis}}); {{Schwann cells}} in PNS.",
        "**Myelin** speeds conduction; gaps between segments are {{nodes of Ranvier}}. Changes in synapse number are linked to learning and memory (S04 p.7–8).",
        "{{Astrocytes}}: structural support, form the {{blood-brain barrier}}, and reuptake/recycle synaptic neurotransmitters.",
        "{{Microglia}}: CNS resident immune cells that act as {{brain macrophages}} to clear neuronal debris after injury."
      ]
    },
    {
      "title": "3. Spinal Cord, Spinal Nerves & Cranial Nerves",
      "cite": "S04 p.11–14",
      "intro": "Signals enter and leave the CNS at fixed places, so you can work out a deficit from the level that is damaged.",
      "heads": {
        "0": "One cord segment",
        "2": "The nerves"
      },
      "bullets": [
        "Spinal gray horns: {{Dorsal horn}} = sensory processing (input from {{DRG}} via dorsal root); {{Ventral horn}} = somatic motor neurons (via ventral root); {{Lateral horn}} = autonomic preganglionic neurons.",
        "{{Spinal nerve}} = {{dorsal root}} (sensory) + {{ventral root}} (motor plus autonomic fibers). White matter forms dorsal, lateral and ventral columns (S04 p.11).",
        "{{12 pairs}} of cranial nerves and {{31 pairs}} of spinal nerves. Each cord segment gives one pair (S04 p.11–12).",
        "Plexuses: {{Cervical (C1–C4)}} → head, neck, diaphragm (phrenic); {{Brachial (C5–T1)}} → upper limb; {{Lumbosacral (L1–L4, L4–S4)}} → lower limb, pelvis, perineum.",
        "High-yield Cranial Nerves: I (smell), II (vision), {{III, IV, VI}} (eye movement), V (facial sensation, chewing), VII (facial expression, taste), VIII (hearing/balance), IX (swallowing/taste), {{X}} (thoracic/abdominal viscera), XI (head turning), XII (tongue movement)."
      ]
    },
    {
      "title": "4. Sensory & Motor Pathways",
      "cite": "S04 p.16–23",
      "intro": "Once inside the cord, a signal has to climb to the cortex, or come down from it. Where it crosses decides which side is affected.",
      "heads": {
        "0": "Picking up the sensation",
        "2": "Going up",
        "3": "Coming down",
        "4": "Other tracts"
      },
      "bullets": [
        "Sensory receptors: {{free nerve endings}} (pain/temp/crude touch), {{Merkel disk}} (fine touch), {{Meissner's corpuscle}} (crude & fine touch), {{Pacinian corpuscle}} (vibration), {{muscle spindle}} (muscle length & rate of change → proprioception).",
        "{{Proprioception}} = sense of body position, movement and force without looking. {{Discriminative touch}} separates two close stimuli; crude touch only detects contact (S04 p.17).",
        "Both **sensory pathways** use {{three neurons}}, cross the midline, relay in the {{thalamus}} and end in the {{primary somatosensory cortex}} (S04 p.19).",
        "**Voluntary movement** uses an {{upper motor neuron}} (cortex → brainstem/cord) and a {{lower motor neuron}} (→ muscle at the motor end plate) (S04 p.16–20).",
        "Other cord tracts to recognise: {{spinocerebellar}} (ascending); rubrospinal, reticulospinal, {{vestibulospinal}} and tectospinal (descending) (S04 p.21)."
      ],
      "table": {
        "headers": [
          "Pathway",
          "Carries",
          "Crosses at"
        ],
        "rows": [
          [
            "{{DC-ML}} (ascending)",
            "Fine touch, proprioception, vibration, pressure",
            "{{Brainstem}}"
          ],
          [
            "{{Anterolateral / spinothalamic}} (ascending)",
            "Pain, temperature, crude touch",
            "{{Spinal cord}}"
          ],
          [
            "{{Corticospinal}} (descending)",
            "Voluntary limb and trunk movement",
            "{{80%}} in brainstem; 20% enter the cord uncrossed"
          ],
          [
            "{{Corticobulbar}} (descending)",
            "Voluntary face, head and neck movement",
            "Mostly {{bilateral}}, except lower facial and hypoglossal nuclei"
          ]
        ]
      },
      "pearl": {
        "title": "Same Side or Opposite Side?",
        "body": "Because the pathways cross at different levels, a one-sided cord lesion causes loss of {{fine touch and proprioception on the same side}} but loss of {{pain and temperature on the opposite side}}, below the lesion (derived from S04 p.19)."
      }
    },
    {
      "title": "5. Reflexes & UMN vs. LMN Lesions",
      "cite": "S04 p.16–23",
      "intro": "A reflex skips the long climb, so testing it shows whether the upper or the lower motor neuron is damaged.",
      "bullets": [
        "5 components of a {{spinal reflex arc}}: Receptor → Afferent fiber → Central integration → Efferent fiber → Effector."
      ],
      "table": {
        "headers": [
          "Clinical Sign",
          "LMN Lesion",
          "UMN Lesion"
        ],
        "rows": [
          [
            "Paralysis / Tone",
            "{{Flaccid paralysis}} (decreased tone)",
            "{{Spastic paralysis}} (increased tone)"
          ],
          [
            "Deep Tendon Reflexes",
            "{{Hyporeflexia}} or absent",
            "{{Hyperreflexia}} (loss of descending inhibition)"
          ],
          [
            "Babinski's Reflex",
            "Absent (normal plantar flexion)",
            "{{Present / Positive}} (toe fanning)"
          ],
          [
            "Atrophy & Fasciculations",
            "{{Marked atrophy}}; fasciculations present",
            "Absent or disuse only; no fasciculations"
          ]
        ]
      }
    },
    {
      "title": "6. Autonomic Nervous System",
      "cite": "S04 p.25–28",
      "intro": "Movement you choose uses one motor neuron out to the muscle. The viscera use two, with a ganglion between.",
      "heads": {
        "0": "Compare with somatic motor",
        "1": "Two divisions",
        "4": "Wiring and control"
      },
      "bullets": [
        "Somatic motor is different: {{one neuron}} runs from CNS to skeletal muscle with no ganglion and releases {{ACh}} (S04 p.25).",
        "{{Sympathetic (thoracolumbar T1–L2/3)}}: short preganglionic fiber (ACh) → paravertebral/prevertebral ganglion → long postganglionic fiber ({{NE}}). Exception: adrenal medulla receives direct preganglionic fiber.",
        "{{Parasympathetic (craniosacral: brainstem + S2–S4)}}: long preganglionic fiber (ACh) → terminal ganglion near organ → short postganglionic fiber ({{ACh}}).",
        "The {{adrenal medulla}} releases mainly epinephrine, plus norepinephrine, into blood (S04 p.25).",
        "{{White ramus communicans}} carries myelinated preganglionic sympathetic fibers; {{gray ramus communicans}} carries unmyelinated postganglionic fibers.",
        "ANS control has three linked parts: {{motor output}} via autonomic ganglia, {{sensory feedback}} from spinal and cranial ganglia, and higher control by the {{hypothalamus}} and cortex (S04 p.27)."
      ]
    },
    {
      "title": "7. Brain Regions at a Glance",
      "cite": "S04 p.31–48",
      "intro": "Move up from the cord into the brain, region by region.",
      "bullets": [
        "{{Corpus callosum}} connects the two hemispheres; the thin gray surface layer is the {{cerebral cortex}} (S04 p.36).",
        "{{Thalamus}} = major sensory relay station; {{Hypothalamus}} = homeostasis, pituitary & ANS control; {{Medulla}} = respiratory & cardiovascular centers; {{Cerebellum}} = motor coordination & balance.",
        "{{Brainstem}} = midbrain + pons + medulla. It gives rise to most cranial nerves and regulates arousal and sleep–wake cycles (S04 p.37, p.39)."
      ],
      "table": {
        "headers": [
          "Region",
          "Main parts",
          "Main jobs"
        ],
        "rows": [
          [
            "{{Cerebral hemispheres}}",
            "Cortex, basal ganglia",
            "Sensation, movement, higher functions"
          ],
          [
            "{{Diencephalon}}",
            "Thalamus, hypothalamus, epithalamus, subthalamus",
            "Sensory relay; homeostasis and hormones"
          ],
          [
            "{{Brainstem}}",
            "Midbrain, pons, medulla",
            "Breathing, heart control, arousal"
          ],
          [
            "{{Cerebellum}}",
            "Cerebellar cortex and deep nuclei",
            "Coordination, tone, balance, motor learning"
          ]
        ]
      }
    },
    {
      "title": "8. Lobes, Limbic System & Basal Ganglia",
      "cite": "S04 p.31–48",
      "intro": "Within the hemispheres, the surface handles thinking and sensation, while deeper circuits handle memory, emotion and smooth movement.",
      "heads": {
        "0": "Lobes",
        "2": "Limbic system",
        "4": "Basal ganglia"
      },
      "bullets": [
        "Sulci: {{Central sulcus}} separates frontal & parietal lobes; {{lateral fissure}} separates temporal lobe; {{parieto-occipital sulcus}} separates parietal & occipital; primary visual cortex lies around {{calcarine sulcus}}.",
        "{{Prefrontal cortex}}: planning, decisions, social cognition, working memory and personality. Phineas Gage’s 1848 injury revealed this role (S04 p.41, p.43).",
        "{{Limbic system}}: {{hippocampus}} (long-term memory), {{amygdala}} (fear/emotional memory), {{Papez circuit}} (hippocampus → fornix → {{mammillary body}} → anterior thalamus → cingulate/parahippocampal gyri → entorhinal cortex → hippocampus).",
        "Limbic-related disorders: {{Alzheimer’s disease}} (memory loss), epilepsy, {{schizophrenia}} (delusions, hallucinations) and mood disorders; many involve dopamine or serotonin disturbance (S04 p.42).",
        "{{Basal ganglia}} (caudate, putamen, globus pallidus, subthalamic nucleus, substantia nigra): direct pathway facilitates movement; indirect suppresses movement. Output: GPi → VA/VL thalamus.",
        "Basal ganglia damage causes too little or too much movement: bradykinesia, akinesia or {{hyperkinesia}}, e.g. {{Huntington’s disease}} (S04 p.45).",
        "Late Parkinson’s disease also affects cognition, memory and emotion. {{Braak’s hypothesis}}: a pathogen enters through the nose and gut mucosa, then spreads (S04 p.47)."
      ],
      "pearl": {
        "title": "Parkinson's Disease",
        "body": "Degeneration of dopaminergic neurons in the {{substantia nigra}} (loss of neuromelanin depigmentation + Lewy bodies) causes {{bradykinesia}}, {{resting tremor}}, and {{body rigidity}} (S04 p.47–48)."
      }
    },
    {
      "title": "9. Meninges, CSF & Venous Drainage",
      "cite": "S04 p.30–34",
      "intro": "Finish with what surrounds and protects everything above: three coverings, a fluid cushion and the veins that drain it.",
      "bullets": [
        "Outside → inside: {{dura mater}} → {{arachnoid mater}} → {{pia mater}}. CSF fills the {{subarachnoid space}} (S04 p.31).",
        "**CSF** cushions the brain and cord. It is made by the {{choroid plexus}} (S04 p.33).",
        "CSF route: lateral ventricles → {{interventricular foramina}} → third ventricle → {{cerebral aqueduct}} → fourth ventricle → median and lateral {{apertures}} → subarachnoid space → {{arachnoid granulations}} → dural sinuses (S04 p.32–33).",
        "Venous route: cerebral veins → {{dural sinuses}} → mainly internal jugular vein → brachiocephalic vein → SVC → right atrium. Major sinuses: superior sagittal, transverse, sigmoid, {{cavernous}} (S04 p.34)."
      ],
      "pearl": {
        "title": "Why Blocked CSF Matters",
        "body": "CSF production continues even when its route is blocked, so fluid builds up and the ventricles enlarge: {{hydrocephalus}} (applied from the route on S04 p.32–33)."
      }
    }
  ],
  "matchPairs": [
    {
      "left": "Oligodendrocyte",
      "right": "Myelinates CNS axons; targeted in multiple sclerosis"
    },
    {
      "left": "Muscle spindle",
      "right": "Detects muscle length changes for proprioception"
    },
    {
      "left": "Calcarine sulcus",
      "right": "Occipital landmark surrounding primary visual cortex"
    },
    {
      "left": "Substantia nigra",
      "right": "Dopaminergic midbrain nucleus degenerated in Parkinson's"
    },
    {
      "left": "Mammillary body",
      "right": "Papez circuit relay projecting to anterior thalamic nucleus"
    },
    {
      "left": "Arachnoid granulations",
      "right": "Villi reabsorbing CSF into the superior sagittal venous sinus"
    }
  ]
};
