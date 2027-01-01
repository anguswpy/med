window.MEDU = window.MEDU || { units: {}, mcqs: [], pathways: [], saqs: [] };
export const UNIT = {
  "id": "00",
  "shortTitle": "Terminology",
  "title": "Anatomical Terminology & Planes of Sectioning",
  "subtitle": "Self-Study Micromodule",
  "primarySource": "Terminology Micromodule + Midterm Q1–3",
  "examWeight": "Foundation (~5%)",
  "tagline": "Anatomical position, directional pairs, and sagittal/coronal/transverse planes.",
  "examRadar": {
    "patterns": [
      "Sectioning plane questions: Mid-sagittal (median) plane shows BOTH midline structures like hypothalamus + midbrain in one cut (Midterm 2026-27 Q2).",
      "Relative directional traps on vessels/organs: e.g., celiac trunk is proximal/superior to SMA; lung hilum is on the medial (mediastinal) surface (Midterm Q1, Q3).",
      "Always anchor every directional answer to standard anatomical position (palms facing anteriorly), never to how the patient is lying."
    ],
    "cutWatch": "Fully examinable in both Midterm and End-of-Term. Focus on standard planes, directional pairs, and limb proximal/distal vs. trunk superior/inferior distinctions."
  },
  "schematicTitle": "Three Orthogonal Anatomical Planes",
  "schematicSvg": "<svg viewBox=\"0 0 640 165\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Anatomical Planes\">\n    <rect x=\"10\" y=\"10\" width=\"195\" height=\"145\" rx=\"10\" fill=\"var(--teal-soft)\" stroke=\"var(--teal)\" stroke-width=\"1.5\"/>\n    <text x=\"107\" y=\"36\" text-anchor=\"middle\" font-family=\"var(--font-sans)\" font-size=\"14\" font-weight=\"700\" fill=\"var(--teal-dark)\">Sagittal / Mid-sagittal</text>\n    <line x1=\"107\" y1=\"48\" x2=\"107\" y2=\"120\" stroke=\"var(--crimson)\" stroke-width=\"2.5\" stroke-dasharray=\"5,3\"/>\n    <text x=\"107\" y=\"138\" text-anchor=\"middle\" font-size=\"12\" fill=\"var(--ink-secondary)\">Left &amp; Right halves (midline)</text>\n    <rect x=\"222\" y=\"10\" width=\"195\" height=\"145\" rx=\"10\" fill=\"var(--surface-subtle)\" stroke=\"var(--teal)\" stroke-width=\"1.5\"/>\n    <text x=\"320\" y=\"36\" text-anchor=\"middle\" font-family=\"var(--font-sans)\" font-size=\"14\" font-weight=\"700\" fill=\"var(--teal-dark)\">Coronal (Frontal)</text>\n    <rect x=\"285\" y=\"52\" width=\"70\" height=\"65\" rx=\"6\" fill=\"none\" stroke=\"var(--teal)\" stroke-width=\"2\"/>\n    <text x=\"320\" y=\"138\" text-anchor=\"middle\" font-size=\"12\" fill=\"var(--ink-secondary)\">Anterior &amp; Posterior parts</text>\n    <rect x=\"434\" y=\"10\" width=\"195\" height=\"145\" rx=\"10\" fill=\"var(--sage-soft)\" stroke=\"var(--sage)\" stroke-width=\"1.5\"/>\n    <text x=\"531\" y=\"36\" text-anchor=\"middle\" font-family=\"var(--font-sans)\" font-size=\"14\" font-weight=\"700\" fill=\"var(--sage)\">Transverse (Axial)</text>\n    <line x1=\"464\" y1=\"84\" x2=\"598\" y2=\"84\" stroke=\"var(--sage)\" stroke-width=\"2.5\"/>\n    <text x=\"531\" y=\"138\" text-anchor=\"middle\" font-size=\"12\" fill=\"var(--ink-secondary)\">Superior &amp; Inferior parts</text>\n  </svg>",
  "sections": [
    {
      "title": "1. Anatomical Position & Direction Words",
      "cite": "Terminology video 1:08–5:42; Terminology video 0:57–1:16",
      "intro": "Every direction word assumes one starting pose, so learn the pose first and the words second.",
      "heads": {
        "0": "The starting pose",
        "2": "Direction words"
      },
      "bullets": [
        "Standard {{anatomical position}}: standing upright, eyes forward, upper limbs at sides, {{palms facing anteriorly}} (supinated), feet together.",
        "The {{trunk (torso)}} = thorax + abdomen + pelvis + back (Terminology video 1:16).",
        "All terms are {{relative}}: the uterus is posterior to the bladder but anterior to the rectum (Terminology video 2:46).",
        "{{Ventral}} = belly side and {{dorsal}} = back side. In humans they match anterior and posterior (Terminology video 1:38).",
        "{{Cranial}} (near the skull), {{cephalic}} (near the head) and superior mean nearly the same. {{Rostral}} is sometimes used too, from rostrum = beak. {{Caudal}} = near the tail, so near the coccyx (Terminology video 3:11–3:50).",
        "{{Dorsum}} of the hand = its back; dorsum of the foot = its {{upper}} side (Terminology video 5:25)."
      ],
      "table": {
        "headers": [
          "Directional Pair",
          "Relative Position",
          "High-Yield Example"
        ],
        "rows": [
          [
            "{{Superior (cranial)}} vs. {{Inferior (caudal)}}",
            "Toward head vs. toward feet",
            "Celiac trunk arises superior to the SMA"
          ],
          [
            "{{Anterior (ventral)}} vs. {{Posterior (dorsal)}}",
            "Front vs. back of body",
            "Trachea lies anterior to the esophagus"
          ],
          [
            "{{Medial}} vs. {{Lateral}}",
            "Closer to vs. farther from median plane",
            "Lung hilum sits on the medial (mediastinal) surface"
          ],
          [
            "{{Proximal}} vs. {{Distal}}",
            "Closer to vs. farther from origin / trunk",
            "Celiac trunk is proximal to renal arteries along aorta"
          ]
        ]
      },
      "pearl": {
        "title": "Head End Is Not “Anterior” in Humans",
        "body": "In animals, anterior = head end and posterior = tail end. For a person crawling or doing push-ups, keep the human meaning (anterior = front) to avoid confusion (Terminology video 4:36–5:14)."
      }
    },
    {
      "title": "2. Word Pairs Students Mix Up",
      "cite": "Terminology video 5:42–10:15",
      "intro": "The same words become precise once you can tell each one from its near twin.",
      "bullets": [
        "Worked example: a nerve is injured 3 cm proximal to the elbow; elbow to shoulder is 25 cm; shoulder to C7 is 18 cm. Distance from C7 = (25 − 3) + 18 = {{40 cm}} (video quiz 3)."
      ],
      "table": {
        "headers": [
          "Pair",
          "Difference",
          "Example"
        ],
        "rows": [
          [
            "{{Median}} vs. {{medial}}",
            "Exactly in the middle vs. nearer the middle",
            "Median plane; medial epicondyle and medial malleolus"
          ],
          [
            "{{External}} vs. {{internal}}",
            "Judged from the {{center}} of an organ or cavity",
            "External oblique lies outside internal oblique"
          ],
          [
            "{{Superficial}} vs. {{deep}}",
            "Judged from the {{surface}} of the body or organ",
            "Superficial fascia lies above the denser deep fascia"
          ],
          [
            "{{Proximal}} vs. {{distal}}",
            "Near vs. far from a reference point; if none is given, the median plane",
            "Mid-femur fracture: distal to the hip, proximal to the knee"
          ],
          [
            "{{Ipsilateral}} vs. {{contralateral}}",
            "Same side vs. opposite sides",
            "Left hand + left foot vs. left hand + right hand"
          ]
        ]
      }
    },
    {
      "title": "3. Prefixes That Tell You Where",
      "cite": "Terminology video 10:15–14:25",
      "intro": "The same ideas also appear as prefixes inside longer terms, so you can read a new name without memorizing it.",
      "bullets": [
        "{{Subcutaneous}} = sub (under) + cutis (skin). Same layer as the {{hypodermis}} and superficial fascia (Terminology video 10:40).",
        "The nerve below the orbit is {{infra-orbital}}, not “inferior orbital”, because it lies outside the orbit (Terminology video 13:38).",
        "Supra- and infra- need not come in pairs: there is a {{suprarenal gland}} but no infrarenal gland (Terminology video 13:58).",
        "Avoid {{subperitoneal}}: it can mean the layer under the peritoneum covering abdominal organs, or the tissue around pelvic organs (video 12:40)."
      ],
      "table": {
        "headers": [
          "Prefix",
          "Meaning",
          "Example"
        ],
        "rows": [
          [
            "{{Epi-}}",
            "Over",
            "Epidermis, epithalamus"
          ],
          [
            "{{Hypo- / sub-}}",
            "Under",
            "Hypodermis, hypothalamus, subthalamus"
          ],
          [
            "{{Para-}}",
            "At the side of",
            "Pararectal fossa; paramedian incision (parallel to the median plane)"
          ],
          [
            "{{Intra-}}",
            "Inside",
            "Intraperitoneal: organs largely surrounded by peritoneum"
          ],
          [
            "{{Extra-}}",
            "Outside",
            "Extraperitoneal: outside the peritoneal cavity"
          ],
          [
            "{{Retro-}}",
            "Behind",
            "Retroperitoneal kidneys; retropubic space"
          ],
          [
            "{{Supra- / infra-}}",
            "Above / below",
            "Suprahyoid and infrahyoid muscles"
          ]
        ]
      }
    },
    {
      "title": "4. The Three Planes",
      "cite": "Terminology video 0:57–1:16",
      "intro": "Direction words say where a part is. Planes say how the body was cut to show it.",
      "bullets": [
        "Whole body, head or trunk: use {{sagittal, coronal or horizontal}}. The same words describe X-ray, CT and MRI images (Terminology video 14:28)."
      ],
      "table": {
        "headers": [
          "Plane",
          "Divides Body Into",
          "Classic Exam View"
        ],
        "rows": [
          [
            "{{Mid-sagittal (Median)}}",
            "Equal left and right halves",
            "Medial brain view (thalamus, hypothalamus, midbrain, corpus callosum)"
          ],
          [
            "{{Parasagittal}}",
            "Unequal left and right parts",
            "Off-midline organ slices (e.g. kidney/lung parasagittal)"
          ],
          [
            "{{Coronal (Frontal)}}",
            "Anterior and posterior parts",
            "Nasal septum & conchae; male/female urethra & sphincters"
          ],
          [
            "{{Transverse (Horizontal/Axial)}}",
            "Superior and inferior parts",
            "Renal fascia/fat layers; spinal cord cross-section; CT scans"
          ]
        ]
      },
      "pearl": {
        "title": "Midterm 2026–27 Plane & Relation Traps",
        "body": "In Midterm Q2, {{mid-sagittal}} (not generic sagittal) is the best answer to display both the hypothalamus and midbrain cleanly in a single section. In Midterm Q3, along the abdominal aorta, the {{celiac trunk}} arises {{proximal}} (superior) to the superior mesenteric artery."
      }
    },
    {
      "title": "5. Cutting One Organ",
      "cite": "Terminology video 14:28–16:50",
      "intro": "A single organ rarely lines up with the whole body, so it needs its own pair of words.",
      "bullets": [
        "Single organ: {{transverse section}} = at right angles to its long axis; {{longitudinal section}} = parallel to its long axis (Terminology video 15:52–16:10).",
        "On a curved organ such as the gut, one {{horizontal}} cut can give a transverse section in one place and a longitudinal section in another (Terminology video 16:25).",
        "So calling every transverse section in histology “horizontal” is {{incorrect}} (Terminology video 16:36)."
      ],
      "pearl": {
        "title": "Quick Check from the Video",
        "body": "Which MRI view shows the brain and a long stretch of spinal cord? {{Mid-sagittal}}, because the cord runs along the midline (video quiz 1)."
      }
    }
  ],
  "matchPairs": [
    {
      "left": "Mid-sagittal plane",
      "right": "Divides body into equal left and right halves"
    },
    {
      "left": "Coronal (frontal) plane",
      "right": "Divides body into anterior and posterior parts"
    },
    {
      "left": "Transverse (axial) plane",
      "right": "Divides body into superior and inferior parts"
    },
    {
      "left": "Proximal vs. Distal",
      "right": "Closer to vs. farther from origin or trunk attachment"
    },
    {
      "left": "Parasagittal plane",
      "right": "Vertical off-midline cut yielding unequal left and right parts"
    },
    {
      "left": "Visceral vs. Parietal layer",
      "right": "Covers organ surface directly vs. lines cavity wall"
    }
  ]
};
