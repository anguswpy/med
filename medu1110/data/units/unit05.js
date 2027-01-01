window.MEDU = window.MEDU || { units: {}, mcqs: [], pathways: [], saqs: [] };
export const UNIT = {
  "id": "05",
  "shortTitle": "Musculoskeletal",
  "title": "Musculoskeletal System: Body Support & Movement",
  "subtitle": "43 Slides + Practical Checklist",
  "primarySource": "05 Slides (43p) + 2025 PP (87 MCQs)",
  "examWeight": "High (~15%)",
  "tagline": "Bone classification & ossification, 3 cartilages, joint types, muscle innervation rules, bursae & fasciae.",
  "examRadar": {
    "patterns": [
      "Bone morphology & composite bones: Patella = sesamoid; Clavicle = long bone (common trap: NOT flat!); Scapula/sternum/ribs = flat; Vertebrae = irregular; Sacrum = 5 fused vertebrae (PP 22-23 Q16, Q21).",
      "Three cartilage types: Hyaline (articular surfaces, costal, most respiratory tract), Elastic (epiglottis, external ear), Fibrocartilage (intervertebral discs, pubic symphysis, menisci, labrum — resists compression & shear) (PP 22-23 Q17).",
      "Synovial joint stability vs. mobility: Shoulder (glenohumeral) is most mobile & most frequently dislocated (anterior dislocation flattens shoulder) because shallow glenoid relies on labrum & rotator cuff; knee relies on intracapsular cruciate ligaments & menisci (PP 22-23 Q15, Q19).",
      "Muscle compartments & parent nerve rule + Deep fascia absence: Anterior thigh (knee extensors) = femoral nerve; medial thigh (adductors) = obturator nerve; deep fascia is ABSENT in the face (except lower jaw) and anterior abdominal wall (S05 p.25, 28)."
    ],
    "cutWatch": "Home-reading slides H01–H04 (abduction/adduction, flexion/extension, pronation/supination, thumb opposition at saddle joint) ARE examinable! Focus on nerve-compartment principles rather than memorizing every tiny intrinsic hand muscle."
  },
  "schematicTitle": "Joint Classification & Muscle Connective Tissue Layers",
  "schematicSvg": "<svg viewBox=\"0 0 640 155\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Joints and Muscle Wrappings\">\n    <rect x=\"12\" y=\"14\" width=\"360\" height=\"126\" rx=\"10\" fill=\"var(--surface-subtle)\" stroke=\"var(--teal)\" stroke-width=\"1.5\"/>\n    <text x=\"26\" y=\"36\" font-family=\"var(--font-sans)\" font-size=\"13.5\" font-weight=\"700\" fill=\"var(--teal-dark)\">Three Structural Joint Classes</text>\n    <text x=\"26\" y=\"60\" font-size=\"11.8\" fill=\"var(--ink)\">• Fibrous (immovable): skull sutures, tooth gomphosis,</text>\n    <text x=\"36\" y=\"76\" font-size=\"11.2\" fill=\"var(--ink-secondary)\">interosseous membrane (radius-ulna / tibia-fibula)</text>\n    <text x=\"26\" y=\"98\" font-size=\"11.8\" fill=\"var(--ink)\">• Fibrocartilaginous (slightly movable): IV disc, pubic symphysis</text>\n    <text x=\"26\" y=\"122\" font-size=\"11.8\" fill=\"var(--ink)\">• Synovial (freely movable): cavity + synovial fluid + capsule</text>\n    <rect x=\"386\" y=\"14\" width=\"242\" height=\"126\" rx=\"10\" fill=\"var(--teal-soft)\" stroke=\"var(--teal)\" stroke-width=\"1.5\"/>\n    <text x=\"400\" y=\"36\" font-family=\"var(--font-sans)\" font-size=\"13.5\" font-weight=\"700\" fill=\"var(--teal-dark)\">Muscle Wrapping (In → Out)</text>\n    <text x=\"400\" y=\"62\" font-size=\"12\" fill=\"var(--ink)\">1. Muscle fiber → Endomysium</text>\n    <text x=\"400\" y=\"84\" font-size=\"12\" fill=\"var(--ink)\">2. Fascicle → Perimysium</text>\n    <text x=\"400\" y=\"106\" font-size=\"12\" fill=\"var(--ink)\">3. Whole muscle → Epimysium</text>\n    <text x=\"400\" y=\"128\" font-size=\"11.5\" font-weight=\"600\" fill=\"var(--crimson)\">4. Compartment → Deep Fascia</text>\n  </svg>",
  "sections": [
    {
      "title": "1. Skeleton, Bone Types & Growth",
      "cite": "S05 p.4–10",
      "intro": "Bones come first because joints, muscles and movements are all described by the bones they involve.",
      "heads": {
        "0": "The skeleton",
        "4": "Inside a long bone",
        "6": "Growth and repair"
      },
      "bullets": [
        "{{Axial skeleton}}: skull (cranium + mandible), sternum, 12 pairs ribs, vertebral column (7C, 12T, 5L, {{5 fused sacral}}, 3–4 fused coccygeal). {{Appendicular}}: shoulder/pelvic girdles + limbs.",
        "{{Shoulder girdle}} = clavicle + scapula. {{Pelvic girdle}} = two hip bones; each is fused {{ilium + ischium + pubis}}. Girdles join limbs to the axial skeleton (S05 p.7).",
        "{{Acetabulum}} (“vinegar cup”) is the hip socket for the femoral head (S05 p.7).",
        "{{Irregular bones}}: vertebrae, hyoid, coccyx and most facial bones. Sternum = {{manubrium + body + xiphoid process}} (S05 p.8–9).",
        "Long bone structure: {{epiphysis}} (covered by hyaline articular cartilage), {{diaphysis}} (compact bone shell + spongy/trabecular bone + marrow cavity), {{periosteum}} (outer membrane forming new bone cells).",
        "{{Red marrow}} makes blood cells; in the shaft it is gradually replaced by fatty {{yellow marrow}}. Adults keep red marrow in the skull, hip bones, ribs, vertebrae, sternum and proximal humerus and femur (S05 p.10).",
        "{{Endochondral ossification}} elongates long bones via the cartilaginous {{epiphyseal plate}} (childhood injury stunts growth); {{intramembranous ossification}} forms flat skull bones.",
        "**Periosteum and marrow** contain cells that can form new bone during {{repair}} (S05 p.11)."
      ],
      "table": {
        "headers": [
          "Bone Class",
          "Primary Function",
          "Exam Examples"
        ],
        "rows": [
          [
            "{{Long bone}}",
            "Weight support & leverage",
            "Femur, humerus, {{clavicle}}, phalanges (NOT carpals/tarsals)"
          ],
          [
            "{{Flat bone}}",
            "Organ protection & broad attachment",
            "Sternum, ribs, {{scapula}}, hip bone, cranial vault"
          ],
          [
            "{{Short bone}}",
            "Stability & gliding",
            "Carpals (wrist) and tarsals (ankle)"
          ],
          [
            "{{Sesamoid bone}}",
            "Embedded in tendon; alters pull angle",
            "{{Patella}} and sesamoid under 1st metatarsal"
          ]
        ]
      }
    },
    {
      "title": "2. Naming Bone Landmarks",
      "cite": "S05 p.12",
      "intro": "Muscles and ligaments attach at bumps and ridges, which have their own set of names.",
      "bullets": [
        "These words tell you the **shape**, so a landmark’s name describes what to look for."
      ],
      "table": {
        "headers": [
          "Term",
          "Meaning",
          "Example"
        ],
        "rows": [
          [
            "{{Head}}",
            "Enlarged end with a joint surface",
            "Head of femur"
          ],
          [
            "{{Condyle}}",
            "Rounded prominence with a joint surface",
            "Femoral condyles"
          ],
          [
            "{{Epicondyle}}",
            "Raised area on a condyle",
            "Humeral epicondyles"
          ],
          [
            "{{Tubercle / tuberosity}}",
            "Raised surface",
            "Humeral tubercles"
          ],
          [
            "{{Spine}}",
            "Slender or pointed projection",
            "ASIS, ischial spine, scapular spine"
          ],
          [
            "{{Trochanter}}",
            "Large prominence of the upper femur",
            "Greater trochanter"
          ]
        ]
      }
    },
    {
      "title": "3. Cartilage & the Synovial Joint",
      "cite": "S05 p.11–20",
      "intro": "Where bones meet, they need something smoother and more shock-absorbing than bone.",
      "heads": {
        "0": "Cartilage",
        "4": "How a synovial joint is built"
      },
      "bullets": [
        "**Cartilage matrix** combines {{collagen fibers}} with hydrophilic {{aggrecan (CSPG)}} on {{hyaluronic acid}} to resist shock/compression (avascular).",
        "{{Chondrocytes}} sit in spaces called {{lacunae}} (S05 p.16).",
        "{{Hyaline}} (articular ends, costal, most airway); {{Elastic}} ({{epiglottis}}, external ear); {{Fibrocartilage}} (thick parallel collagen; {{IV disc annulus fibrosus}}, {{menisci}}, {{labrum}}, pubic symphysis).",
        "**Cartilage heals poorly** because it is {{avascular}} or poorly vascular; part of the knee meniscus is an exception with a good supply (S05 p.15).",
        "Synovial joint parts: {{fibrous capsule}}, {{synovial membrane}}, articular cartilage and fluid-filled cavity (S05 p.19).",
        "{{Synovial membrane}} lines the inner joint capsule (does NOT cover articular cartilage or menisci) and secretes {{hyaluronic acid}}-rich synovial fluid for lubrication and nutrition."
      ]
    },
    {
      "title": "4. Joint Types & Examples",
      "cite": "S05 p.19–23",
      "intro": "Not every joint is synovial. Joints are classed by what joins the bones, and that decides how far they move.",
      "bullets": [
        "{{IV disc}}: outer {{annulus fibrosus}} (ring) around a gel-like {{nucleus pulposus}} (pulp), which becomes fibrocartilaginous with age (S05 p.21).",
        "**Synovial joints** may have no disc (shoulder, hip, elbow, ankle), an {{articular disc}} (sternoclavicular, temporomandibular), or disc plus internal ligaments (knee) (S05 p.22).",
        "**Knee** {{menisci}} deepen the poorly matched tibial surface; {{ACL and PCL}} are intracapsular ligaments (S05 p.23)."
      ],
      "table": {
        "headers": [
          "Class",
          "Movement",
          "Examples"
        ],
        "rows": [
          [
            "{{Fibrous: suture}}",
            "Immovable",
            "Skull bones"
          ],
          [
            "{{Fibrous: syndesmosis}}",
            "Little",
            "Interosseous membranes, distal tibiofibular joint"
          ],
          [
            "{{Fibrous: gomphosis}}",
            "Immovable",
            "Tooth in its socket"
          ],
          [
            "{{Fibrocartilaginous}}",
            "Slight",
            "Intervertebral joints, pubic symphysis"
          ],
          [
            "{{Synovial}}",
            "Free",
            "Shoulder, hip, knee"
          ]
        ]
      }
    },
    {
      "title": "5. Movement Vocabulary",
      "cite": "S05 p.38–42, H01–H04",
      "intro": "Now that you know which joints move, name the movements. The muscle sections use these words.",
      "bullets": [],
      "table": {
        "headers": [
          "Movement",
          "Meaning",
          "Where"
        ],
        "rows": [
          [
            "{{Flexion}} 屈 / {{extension}} 伸",
            "Decrease / increase joint angle",
            "Elbow, knee, hip, spine"
          ],
          [
            "{{Abduction}} 外展 / {{adduction}} 內收",
            "Away from / toward the midline",
            "Shoulder, hip, wrist, fingers"
          ],
          [
            "{{Rotation}} 旋轉 / {{circumduction}} 環轉",
            "About an axis / circular sweep",
            "Neck, shoulder, hip"
          ],
          [
            "{{Dorsiflexion}} / {{plantar flexion}}",
            "Foot up / foot down",
            "Ankle"
          ],
          [
            "{{Inversion}} / {{eversion}}",
            "Sole inward / outward",
            "Intertarsal joints"
          ],
          [
            "{{Pronation}} / {{supination}}",
            "Palm back or down / front or up",
            "Radioulnar joints"
          ],
          [
            "{{Protraction}} / {{retraction}}",
            "Forward / backward",
            "Scapula, lower jaw"
          ],
          [
            "{{Elevation}} / {{depression}}",
            "Up / down",
            "Scapula, lower jaw"
          ],
          [
            "{{Opposition}}",
            "Thumb meets another finger",
            "Thumb saddle joint"
          ]
        ]
      }
    },
    {
      "title": "6. Joint Disorders & Shoulder Dislocation",
      "cite": "S05 p.24–25",
      "intro": "Each joint disorder attacks one of the parts you have just met.",
      "bullets": [
        "After **anterior dislocation** the shoulder is flattened, the {{acromion}} is prominent and the patient supports the forearm with the other hand. Nearby {{brachial plexus and subclavian vessels}} are at risk (S05 p.25)."
      ],
      "table": {
        "headers": [
          "Disorder",
          "Cause",
          "Result"
        ],
        "rows": [
          [
            "{{Osteoarthritis}}",
            "Overuse or aging",
            "Worn articular cartilage, exposed bone, {{bone spurs}}"
          ],
          [
            "{{Rheumatoid arthritis}}",
            "Autoimmune inflammation",
            "Overgrown synovial membrane destroys bone and cartilage; displacement"
          ],
          [
            "{{Gout}}",
            "High blood uric acid",
            "{{Urate crystals}} attract white blood cells into the joint"
          ]
        ]
      },
      "pearl": {
        "title": "Rheumatoid Arthritis vs. Gout & Shoulder Dislocation",
        "body": "{{Rheumatoid arthritis}} is autoimmune inflammation of the {{synovial membrane}} destroying bone/cartilage. {{Gout}} results from excess uric acid crystals (high purine/nucleotide diet or renal insufficiency). Anterior {{glenohumeral dislocation}} flattens the shoulder contour with prominent acromion (S05 p.20)."
      }
    },
    {
      "title": "7. Muscles, Tendons & Fascia",
      "cite": "S05 p.21–29, H01–H04",
      "intro": "Joints allow movement. Muscles cause it, and connective tissue carries their pull to the bone.",
      "heads": {
        "0": "How a muscle is wrapped and attached",
        "3": "Nerve and action",
        "6": "Reducing friction, holding in place"
      },
      "bullets": [
        "Wrapping order: muscle fiber ({{endomysium}}) → fascicle ({{perimysium}}) → whole muscle ({{epimysium}}) (S05 p.27).",
        "{{Tendon}} = muscle to bone; {{ligament}} = bone to bone. {{Aponeurosis}} = flat, sheet-like tendon (S05 p.28, p.33).",
        "{{Origin}} = fixed, usually proximal attachment; {{Insertion}} = movable, usually distal attachment. Multi-part muscles (e.g., {{deltoid}}) perform different actions: anterior (flexion), middle (abduction), posterior (extension).",
        "Compartment innervation rule: muscles sharing a parent nerve have similar actions — {{femoral nerve}} (anterior thigh = knee extensors), {{obturator nerve}} (medial thigh = hip adductors).",
        "{{Sciatic nerve}} region (posterior thigh) = hip extensors and knee flexors (S05 p.31).",
        "{{Biceps brachii}} supinates a pronated forearm by turning the radial tuberosity. {{Supraspinatus}} works with the deltoid to raise the arm (S05 p.30).",
        "{{Synovial bursa}} = thin lubricant sac reducing friction (e.g., suprapatellar bursa communicates with knee cavity). {{Synovial tendon sheath}} = elongated C-shaped tube around tendons crossing joints.",
        "{{Superficial fascia}} = fatty layer under skin; {{deep fascia}} = dense layer around muscles (S05 p.34).",
        "{{Deep fascia}} forms intermuscular septa and {{retinacula}} (bands preventing tendon bowstringing; swelling inside carpal/retinaculum tunnel compresses nerves). Deep fascia is {{absent in the face}} (except lower jaw) and {{anterior abdominal wall}}."
      ]
    },
    {
      "title": "8. Levers & Compartment Problems",
      "cite": "S05 p.29, p.34–36",
      "intro": "The same arrangement explains both how a small muscle moves a hand quickly and why swelling in a tight space is dangerous.",
      "bullets": [
        "Most body joints are {{class 3 levers}}: effort lies between fulcrum and load. Elbow fulcrum, biceps effort, hand load. The load moves {{faster and farther}} than the effort (S05 p.29).",
        "Compartment swelling: fluid trapped by strong septa → muscle compression → reduced blood flow → {{pain and tissue death}} (S05 p.35).",
        "{{De Quervain syndrome}}: inflamed thumb-side tendon sheaths at the dorsal wrist. {{Carpal tunnel syndrome}}: swelling under the flexor retinaculum compresses the median nerve (S05 p.36)."
      ]
    }
  ],
  "matchPairs": [
    {
      "left": "Clavicle",
      "right": "Long bone connecting scapula to sternum (shoulder girdle)"
    },
    {
      "left": "Fibrocartilage",
      "right": "Resists shear/compression in IV discs, menisci, and labrum"
    },
    {
      "left": "Retinaculum",
      "right": "Deep fascial band preventing tendon bowstringing at wrist/ankle"
    },
    {
      "left": "Femoral nerve",
      "right": "Innervates anterior thigh compartment (knee extensors)"
    },
    {
      "left": "Thumb CMC joint",
      "right": "Saddle synovial joint enabling opposition"
    },
    {
      "left": "Anterior abdominal wall & face",
      "right": "Two body regions where deep fascia is anatomically absent"
    }
  ]
};
