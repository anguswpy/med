window.MEDU = window.MEDU || { units: {}, mcqs: [], pathways: [], saqs: [] };
export const UNIT = {
  "id": "03",
  "shortTitle": "Lymphatic",
  "title": "Lymphatic System: Body Defence",
  "subtitle": "Flipped Classroom (Post-Lecture Note + Updated Doc)",
  "primarySource": "03 Postlecture Note (7p) + Updated Doc + PP (18 MCQs)",
  "examWeight": "Focused (~8%)",
  "tagline": "Lymph formation, unidirectional flow, thoracic vs. right lymphatic duct, and primary/secondary organs.",
  "examRadar": {
    "patterns": [
      "Lymph flow sequence from toe to subclavian vein: lymphatic capillary → collecting vessel → lymph trunk → lymphatic duct → venous angle (Midterm Q16; PP 23-24 Q13).",
      "Cisterna chyli (L1–L2): receives intestinal trunk + right & left lumbar trunks (draining lower limbs & pelvic viscera) and continues upward as the thoracic duct (Midterm Q14; L03 Post p.3).",
      "Spleen red pulp vs. white pulp: red pulp (splenic sinuses & cords) filters old RBCs and stores blood/platelets; white pulp (lymphocytes around central artery) mounts immune responses to blood-borne antigens (Midterm Q15; L03 Post p.4).",
      "Primary vs. Secondary lymphoid organs: Red bone marrow (B-cell maturation; active in adults) & Thymus (T-cell maturation; involutes into yellow fat after puberty) are PRIMARY; lymph nodes, spleen, tonsils, Peyer's patches are SECONDARY (PP 23-24 MT Q17, Q12)."
    ],
    "cutWatch": "No traditional slide deck exists for Unit 03 — the Post-Lecture Note and Updated Doc ARE the exam anchor! Pay special attention to the exact note that thymus degenerates after puberty (Senior key for 23-24 MT Q17 had a debate; Red Bone Marrow is the active primary lymphoid organ in adults)."
  },
  "schematicTitle": "Asymmetric Lymphatic Duct Drainage & Node Flow",
  "schematicSvg": "<svg viewBox=\"0 0 640 155\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Lymphatic Drainage\">\n    <rect x=\"12\" y=\"14\" width=\"290\" height=\"126\" rx=\"10\" fill=\"var(--teal-soft)\" stroke=\"var(--teal)\" stroke-width=\"1.5\"/>\n    <text x=\"26\" y=\"38\" font-family=\"var(--font-sans)\" font-size=\"13.5\" font-weight=\"700\" fill=\"var(--teal-dark)\">Right Lymphatic Duct (1/4 body)</text>\n    <text x=\"26\" y=\"62\" font-size=\"12\" fill=\"var(--ink)\">• Short (~1 cm): R head/neck, R arm, R thorax</text>\n    <text x=\"26\" y=\"84\" font-size=\"12\" fill=\"var(--ink)\">• Empties at R IJV + R subclavian vein junction</text>\n    <text x=\"26\" y=\"114\" font-size=\"11.5\" font-weight=\"600\" fill=\"var(--teal)\">Unidirectional: overlapping endothelial minivalves</text>\n    <rect x=\"320\" y=\"14\" width=\"308\" height=\"126\" rx=\"10\" fill=\"var(--sage-soft)\" stroke=\"var(--sage)\" stroke-width=\"1.5\"/>\n    <text x=\"334\" y=\"38\" font-family=\"var(--font-sans)\" font-size=\"13.5\" font-weight=\"700\" fill=\"var(--sage)\">Thoracic Duct (3/4 body)</text>\n    <text x=\"334\" y=\"62\" font-size=\"12\" fill=\"var(--ink)\">• Begins at Cisterna Chyli (L1–L2) ~40 cm long</text>\n    <text x=\"334\" y=\"84\" font-size=\"12\" fill=\"var(--ink)\">• Runs between thoracic aorta &amp; azygos vein</text>\n    <text x=\"334\" y=\"106\" font-size=\"12\" fill=\"var(--ink)\">• Drains both lower limbs + entire left side</text>\n    <text x=\"334\" y=\"126\" font-size=\"11.5\" font-weight=\"600\" fill=\"var(--sage)\">Empties at L IJV + L subclavian vein junction</text>\n  </svg>",
  "sections": [
    {
      "title": "1. What the Lymphatic System Does",
      "cite": "L03 Post p.1–2",
      "intro": "Capillaries leak more fluid than they take back. The lymphatic system returns the rest and checks it on the way.",
      "bullets": [
        "**Plasma leaves capillaries** → {{tissue (interstitial) fluid}}. Part re-enters the venous end; the excess enters lymphatic capillaries and is now called {{lymph}} (L03 Post p.1–2).",
        "Three jobs: {{fluid return}} (leaked fluid and proteins back to blood), {{body defense}} (nodes filter pathogens) and {{fat absorption}} (lacteals) (L03 Post p.1)."
      ],
      "pearl": {
        "title": "Three Names, One Fluid",
        "body": "{{Plasma}} in blood vessels → {{interstitial fluid}} between cells → {{lymph}} in lymphatic vessels. The name changes with the location (L03 Post p.1–2)."
      }
    },
    {
      "title": "2. How Lymph Forms & Flows Back to the Blood",
      "cite": "L03 Post p.1–3",
      "intro": "Follow one drop: into a lymphatic capillary, along the vessels, and back into a vein at the neck.",
      "heads": {
        "0": "Getting in",
        "2": "Moving along",
        "4": "Two ducts"
      },
      "bullets": [
        "{{Lymphatic capillaries}} are blind-ended vessels made of a single endothelial layer. The overlapping edges act as {{minivalves}}: higher pressure {{outside}} opens them; higher pressure {{inside}} shuts them, preventing backflow (L03 Post p.2).",
        "{{Lacteals}} are blind-ended lymphatic capillaries inside intestinal villi that absorb dietary lipids/chylomicrons (milky lymph = chyle).",
        "Route: lymphatic capillaries → {{collecting vessels}} → lymph nodes → {{lymph trunks}} → ducts → veins at the root of the neck (L03 Post p.2).",
        "Lymph travels at low pressure without a heart pump → relies on {{abundant semilunar valves}} (more than veins), {{skeletal muscle contraction}}, and {{neighboring arterial pulsations}}.",
        "{{Thoracic duct}} (~40 cm) starts at {{cisterna chyli}} (L1–L2; fed by intestinal + lumbar trunks), ascends between {{thoracic aorta}} and {{azygos vein}}, drains {{3/4 of body}} into left IJV–subclavian junction. {{Right lymphatic duct}} (~1 cm) drains right upper quarter into right IJV–subclavian junction."
      ]
    },
    {
      "title": "3. Primary & Secondary Lymphoid Organs",
      "cite": "L03 Post p.3–6",
      "intro": "Lymph passes through organs full of lymphocytes, so first see where those cells come from.",
      "heads": {
        "0": "Where lymphocytes mature",
        "2": "Where they settle"
      },
      "bullets": [
        "{{Red bone marrow}}: {{B-cells}} mature here; it stays active in adults.",
        "{{Thymus}} (bi-lobed, between the sternum and upper heart): immature {{T-cells}} enter the outer {{cortex}}, multiply and become immunocompetent by the {{medulla}}. It degenerates to yellow fat after puberty (L03 Post p.4).",
        "**Mature lymphocytes** leave the primary organs in {{blood}} and settle in secondary organs: spleen, nodes, tonsils and nodules (L03 Post p.3).",
        "Encapsulated organs (fibrous capsule): {{spleen}}, {{lymph nodes}}, and {{thymus}}."
      ]
    },
    {
      "title": "4. Lymph Nodes & the Immune Chain",
      "cite": "L03 Post p.5–6; updated notes p.1–2; L03 Post p.3–6",
      "intro": "Nodes are the filters on the lymph route, and the place where an immune response starts.",
      "heads": {
        "0": "The node",
        "3": "Who sits where",
        "5": "The immune chain"
      },
      "bullets": [
        "Nodes are bean-shaped, {{1 mm–2 cm}}, in clusters or chains, superficial and deep (L03 Post p.5).",
        "Flow: several {{afferent vessels}} (convex surface) → {{subcapsular sinus}} → {{trabecular sinuses}} → {{medullary sinuses}} → 1–2 {{efferent vessels}} (at hilum).",
        "The {{reticular meshwork}} slows lymph in the sinuses, improving filtration (L03 Post p.5).",
        "**Outer cortex** = {{B-cell follicles}}; {{germinal centers}} form where B-cells are actively proliferating. Deep cortex (paracortex) = {{T-cells}} (L03 Post p.5).",
        "{{Medullary cords}} between the medullary sinuses hold B-cells, macrophages, antigen-presenting cells and plasma cells (updated notes p.1).",
        "Immune chain: macrophage engulfs antigen → becomes an {{antigen-presenting cell}} → activates {{helper T-cells}} → B-cells become {{plasma cells}} (antibodies) and {{memory B-cells}} (updated notes p.2).",
        "{{Cytotoxic T-cells}} open pores in target cell membranes → {{apoptosis}} (updated notes p.2)."
      ],
      "pearl": {
        "title": "Early Thymectomy Effect on Lymph Nodes",
        "body": "Because the {{deep cortex (paracortex)}} of a lymph node is predominantly populated by T-cells, early thymectomy results in an unnoticeable/depleted deep cortex (L03 Post p.5)."
      }
    },
    {
      "title": "5. The Spleen",
      "cite": "L03 Post p.3–6",
      "intro": "Nodes filter lymph. The spleen does the same job for blood.",
      "heads": {
        "0": "Position and blood route",
        "3": "Two kinds of pulp"
      },
      "bullets": [
        "{{Spleen}}: largest lymphoid organ, ~12 cm, upper left abdomen.",
        "**Diaphragmatic surface** is {{smooth and convex}}. The other surfaces touch the {{left kidney, tail of pancreas, left colic flexure and stomach}}.",
        "Blood route: celiac trunk → wavy {{splenic artery}} above the pancreas → central arteries.",
        "{{White pulp}}: lymphocytes around central arteries → blood-borne immunity.",
        "{{Red pulp}}: splenic sinuses & cords. The cords hold {{macrophages}}, lymphocytes and plasma cells. Aged or damaged red cells are broken down and recycled here, and ~100 mL of blood/platelets is stored."
      ]
    },
    {
      "title": "6. Tonsils & Lymphatic Nodules",
      "cite": "L03 Post p.6; updated notes p.2–3; L03 Post p.3–6",
      "intro": "Some lymphoid tissue has no capsule. It sits in the mucosa (MALT), where germs arrive first.",
      "heads": {
        "0": "Tonsils",
        "3": "Nodules in the gut"
      },
      "bullets": [
        "{{Tonsils}} form a pharyngeal ring: pharyngeal/adenoid, tubal, {{palatine}} (largest and most infected) and lingual.",
        "{{Tonsillar crypts}} are deep epithelial grooves that trap bacteria, which then enter the lymphoid tissue and activate lymphocytes (updated notes p.2).",
        "Repeated infection may need {{tonsillectomy}} (L03 Post p.6).",
        "{{Peyer's patches}} are aggregated lymphoid nodules in the {{ileum}}. Nodules in the ileum and {{appendix}} sample gut antigens and produce memory lymphocytes (L03 Post p.6)."
      ],
      "table": {
        "headers": [
          "Tonsil",
          "Position"
        ],
        "rows": [
          [
            "{{Pharyngeal (adenoid)}}",
            "Roof of the pharynx, behind the nasal cavity"
          ],
          [
            "{{Tubal}}",
            "Below the adenoid, behind the Eustachian tube openings"
          ],
          [
            "{{Palatine}}",
            "Lateral wall at the back of the mouth; largest and most often infected"
          ],
          [
            "{{Lingual}}",
            "Posterior surface of the tongue"
          ]
        ]
      }
    }
  ],
  "matchPairs": [
    {
      "left": "Cisterna chyli (L1–L2)",
      "right": "Enlarged sac receiving intestinal and lumbar lymph trunks"
    },
    {
      "left": "Splenic red pulp",
      "right": "Filters aged RBCs and acts as a blood/platelet reservoir"
    },
    {
      "left": "Lymph node paracortex",
      "right": "Deep cortical zone populated predominantly by T-cells"
    },
    {
      "left": "Lacteals",
      "right": "Blind-ended intestinal villus lymphatics absorbing chylomicrons"
    },
    {
      "left": "Peyer's patches",
      "right": "Aggregated mucosal lymphoid nodules concentrated in ileum"
    },
    {
      "left": "Splenic white pulp",
      "right": "Lymphocytes around central arteries mounting blood-borne immunity"
    }
  ]
};
