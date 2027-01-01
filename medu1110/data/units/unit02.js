window.MEDU = window.MEDU || { units: {}, mcqs: [], pathways: [], saqs: [] };
export const UNIT = {
  "id": "02",
  "shortTitle": "Cardiovascular",
  "title": "Cardiovascular System: Heart and Circulation",
  "subtitle": "34 Slides + Practical Checklist",
  "primarySource": "02 Slides (34p) + 2025 PP (69 MCQs)",
  "examWeight": "High (~15%)",
  "tagline": "Heart chambers, valves & auscultation sites, coronary supply, great vessels, and anastomoses.",
  "examRadar": {
    "patterns": [
      "Valve auscultation landmarks: Mitral (bicuspid) = 5th left ICS midclavicular line; Aortic = 2nd right ICS; Pulmonary = 2nd left ICS; Tricuspid = 4th/5th left sternal border (Midterm Q10; S02 p.14).",
      "Blood-clot / catheter pathways: Midterm Q25 traced a pulmonary microvascular clot -> pulmonary veins -> LA -> mitral valve -> LV -> aortic valve -> ascending aorta -> coronary arteries; Midterm Q11 traced right IJV -> right brachiocephalic vein -> SVC.",
      "Direct IVC tributaries vs. portal/renal drainage: Right gonadal (testicular/ovarian) vein drains directly into IVC; Left drains into left renal vein; GI veins drain to hepatic portal vein (Midterm Q12; PP 23-24 MT Q1).",
      "Terminal (end) arteries vs. anastomoses: Kidney arterial branches and coronary/cerebral branches have poor functional anastomosis -> ischemia/necrosis on occlusion (Midterm Q13; S02 p.27)."
    ],
    "cutWatch": "Fetal circulation shunts (ductus arteriosus/venosus/foramen ovale) are NOT emphasized in 2026–27 CVS slides; focus on adult dual circulation, Circle of Willis, hepatic portal tributaries, and dural venous sinuses."
  },
  "schematicTitle": "Dual Circulation & Heart Valve Auscultation Map",
  "schematicSvg": "<svg viewBox=\"0 0 640 165\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Heart Circulation and Auscultation\">\n    <rect x=\"12\" y=\"14\" width=\"365\" height=\"136\" rx=\"10\" fill=\"var(--surface-elevated)\" stroke=\"var(--border-strong)\" stroke-width=\"1.5\"/>\n    <text x=\"26\" y=\"36\" font-family=\"var(--font-sans)\" font-size=\"13.5\" font-weight=\"700\" fill=\"var(--ink)\">Blood Flow Circuit (Unidirectional Valves)</text>\n    <rect x=\"26\" y=\"50\" width=\"90\" height=\"34\" rx=\"6\" fill=\"var(--teal-soft)\" stroke=\"var(--teal)\"/>\n    <text x=\"71\" y=\"71\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"600\" fill=\"var(--teal-dark)\">RA → Tricuspid</text>\n    <rect x=\"132\" y=\"50\" width=\"98\" height=\"34\" rx=\"6\" fill=\"var(--teal-soft)\" stroke=\"var(--teal)\"/>\n    <text x=\"181\" y=\"71\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"600\" fill=\"var(--teal-dark)\">RV → Pulm. v.</text>\n    <rect x=\"246\" y=\"50\" width=\"116\" height=\"34\" rx=\"6\" fill=\"var(--sage-soft)\" stroke=\"var(--sage)\"/>\n    <text x=\"304\" y=\"71\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"600\" fill=\"var(--sage)\">Lungs (O2 Swap)</text>\n    <rect x=\"26\" y=\"100\" width=\"95\" height=\"34\" rx=\"6\" fill=\"var(--crimson-soft)\" stroke=\"var(--crimson)\"/>\n    <text x=\"73\" y=\"121\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"600\" fill=\"var(--crimson)\">LA → Mitral v.</text>\n    <rect x=\"137\" y=\"100\" width=\"95\" height=\"34\" rx=\"6\" fill=\"var(--crimson-soft)\" stroke=\"var(--crimson)\"/>\n    <text x=\"184\" y=\"121\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"600\" fill=\"var(--crimson)\">LV → Aortic v.</text>\n    <rect x=\"248\" y=\"100\" width=\"114\" height=\"34\" rx=\"6\" fill=\"var(--crimson-soft)\" stroke=\"var(--crimson)\"/>\n    <text x=\"305\" y=\"121\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"600\" fill=\"var(--crimson)\">Aorta → Body</text>\n    <rect x=\"392\" y=\"14\" width=\"236\" height=\"136\" rx=\"10\" fill=\"var(--ochre-soft)\" stroke=\"var(--ochre)\" stroke-width=\"1.5\"/>\n    <text x=\"406\" y=\"36\" font-family=\"var(--font-sans)\" font-size=\"13.5\" font-weight=\"700\" fill=\"var(--ochre)\">Auscultation Sites</text>\n    <text x=\"406\" y=\"60\" font-size=\"11.5\" fill=\"var(--ink)\">Aortic: 2nd R ICS, sternal border</text>\n    <text x=\"406\" y=\"82\" font-size=\"11.5\" fill=\"var(--ink)\">Pulmonary: 2nd L ICS, sternal border</text>\n    <text x=\"406\" y=\"104\" font-size=\"11.5\" fill=\"var(--ink)\">Tricuspid: 4th/5th L sternal border</text>\n    <text x=\"406\" y=\"126\" font-size=\"11.5\" font-weight=\"700\" fill=\"var(--crimson)\">Mitral: 5th L ICS, midclavicular</text>\n  </svg>",
  "sections": [
    {
      "title": "1. The Circuit: One Loop, Two Passes Through the Heart",
      "cite": "S02 p.5–16",
      "intro": "Learn the whole loop first. The heart, vessels and special routes that follow are all stops on it.",
      "bullets": [
        "Three components: {{heart}}, {{blood vessels}} and {{blood}} (S02 p.5).",
        "Three roles: transport O₂, nutrients, hormones and wastes; maintain {{tissue perfusion}} and exchange; link organ systems by continuous flow (S02 p.5).",
        "One full circuit: body → {{SVC / IVC / coronary sinus}} → right atrium → tricuspid valve → right ventricle → pulmonary valve → {{pulmonary trunk}} → pulmonary arteries → lungs → {{pulmonary veins}} → left atrium → mitral valve → left ventricle → aortic valve → {{aorta}} → body (S02 p.8–9, p.15).",
        "{{Dual circulation}}: blood passes through the heart {{twice}} per circuit, so it is oxygenated in the lungs before reaching tissues (S02 p.16)."
      ],
      "table": {
        "headers": [
          "Circuit",
          "Starts at",
          "Supplies",
          "Returns to"
        ],
        "rows": [
          [
            "{{Pulmonary}}",
            "Right ventricle",
            "Lung capillaries (gas exchange)",
            "Left atrium"
          ],
          [
            "{{Systemic}}",
            "Left ventricle",
            "All body parts except the lungs’ gas-exchange bed",
            "Right atrium"
          ]
        ]
      },
      "pearl": {
        "title": "Pulmonary Vessels Break the Colour Rule",
        "body": "Arteries are named for flow {{away from the heart}}, not oxygen. {{Pulmonary arteries}} carry oxygen-poor blood and {{pulmonary veins}} carry oxygen-rich blood (S02 p.8, p.17)."
      }
    },
    {
      "title": "2. The Heart: Chambers, Valves & Its Own Supply",
      "cite": "S02 p.6–14, p.17–26",
      "intro": "The loop needs a pump. Follow the heart from its position, to its chambers, to the valves that keep flow one-way.",
      "heads": {
        "0": "Position",
        "2": "Chambers",
        "5": "Valves",
        "10": "The heart's own blood supply"
      },
      "bullets": [
        "The heart is about {{fist-sized}}, anterior to the vertebral column and posterior to the sternum (S02 p.6).",
        "**Heart** sits in the {{mediastinum}} between 2nd rib and 5th ICS, resting on diaphragm, {{2/3 left of midsternal line}} with apex pointing left.",
        "**Receiving chambers** = {{atria}} (each has an anterior {{auricle}}); discharging chambers = {{ventricles}} ({{left ventricle}} has thicker myocardium for high-pressure systemic circuit).",
        "The {{interventricular septum}} separates the ventricles (S02 p.7).",
        "Right atrium receives 3 venous inlets: {{SVC}}, {{IVC}}, and {{coronary sinus}} (draining cardiac veins on posterior heart).",
        "**All valves** open and close in response to {{pressure changes}}, keeping flow one-way (S02 p.10–12).",
        "{{AV valves}} (tricuspid right, bicuspid/mitral left): atrial pressure {{higher}} than ventricular → open. When ventricles contract, pressure reverses → they {{close}}, which prevents backflow into the atria (S02 p.11).",
        "{{Chordae tendineae}} + {{papillary muscles}} anchor the AV cusps to prevent eversion/prolapse.",
        "{{Semilunar valves}} (aortic, pulmonary): ventricles contract → pushed {{open}}. Ventricles {{relax}} → blood falls back, fills the cusps and {{closes}} them, which stops backflow into the ventricles (S02 p.10–12).",
        "Heart sounds: S1 (\"lub\") = {{AV valves closing}}; S2 (\"dup\") = {{semilunar (aortic & pulmonary) valves closing}}.",
        "{{Coronary arteries}} arise directly from the {{ascending aorta}} (just above the aortic valve) to supply the myocardium.",
        "**Coronary arteries** and {{cardiac veins}} run next to each other; cardiac veins empty into the {{coronary sinus}} → right atrium (S02 p.22).",
        "{{Atherosclerosis}}: plaques of {{cholesterol, fat, fiber and white blood cells}}, often at {{branching points or curves}} → ischemia → {{myocardial infarction}} (S02 p.21)."
      ],
      "table": {
        "headers": [
          "Heart Valve",
          "Anatomical Role",
          "Auscultation Landmark (S02 p.14)"
        ],
        "rows": [
          [
            "{{Aortic valve}}",
            "LV → Ascending aorta (semilunar)",
            "2nd right ICS, right sternal border"
          ],
          [
            "{{Pulmonary valve}}",
            "RV → Pulmonary trunk (semilunar)",
            "2nd left ICS, left sternal border"
          ],
          [
            "{{Tricuspid valve}}",
            "RA → RV (right AV)",
            "4th–5th left ICS, lower left sternal border"
          ],
          [
            "{{Mitral (bicuspid) valve}}",
            "LA → LV (left AV)",
            "{{5th left ICS, midclavicular line}}"
          ]
        ]
      }
    },
    {
      "title": "3. Arteries, Capillaries & Veins",
      "cite": "S02 p.17–26",
      "intro": "Blood leaves the heart under pressure and returns with very little. Each vessel type is built for its place on that slope.",
      "heads": {
        "0": "Three vessel types",
        "3": "How veins return blood"
      },
      "bullets": [
        "Large {{arteries}} act as pressure reservoirs; smaller arteries regulate organ flow.",
        "{{Capillaries}} handle exchange: walls are only {{one cell layer}} thick, so materials cross by simple diffusion (S02 p.17).",
        "{{Veins}} act as blood reservoirs, with {{venous valves}} in the limbs against gravity.",
        "{{Deep veins}} accompany arteries, often as paired {{venae comitantes}}. {{Superficial veins}} run independently in subcutaneous tissue.",
        "{{Arteriovenous pump}}: artery expands with each heartbeat and flattens its paired veins, pushing blood back. {{Musculovenous pump}}: contracting muscle squeezes veins while valves stop backflow (S02 p.24–25).",
        "**Weak valves** cause {{varicose veins}}, most common in the {{great saphenous vein}}; in the scrotum this is a {{varicocele}}."
      ],
      "pearl": {
        "title": "Aneurysm & Hemorrhagic Stroke",
        "body": "An {{aneurysm}} is an abnormal local arterial dilation from congenital or acquired wall weakness. Rupture of a cerebral (berry) aneurysm causes {{hemorrhagic stroke}} (S02 p.19)."
      }
    },
    {
      "title": "4. Where the Main Veins Drain",
      "cite": "S02 p.17–26, p.29",
      "intro": "Those veins join into two trunks that empty into the right atrium.",
      "bullets": [
        "Rule of thumb: above the diaphragm → {{SVC}}; below the diaphragm → {{IVC}} (S02 p.23).",
        "Upper body venous return: internal jugular vein + subclavian vein → {{brachiocephalic vein}} → {{SVC}} → right atrium. Posterior thoracic wall drains via {{azygos/hemiazygos}} veins."
      ],
      "table": {
        "headers": [
          "Vein",
          "Drains",
          "Empties into"
        ],
        "rows": [
          [
            "{{Internal jugular}}",
            "Almost all blood from the brain",
            "Brachiocephalic vein"
          ],
          [
            "{{External jugular}}",
            "Scalp and part of the face",
            "Subclavian vein"
          ],
          [
            "{{Brachiocephalic}}",
            "Head and upper limbs",
            "SVC"
          ],
          [
            "{{Azygos / hemiazygos}}",
            "Thoracic wall",
            "SVC (hemiazygos via azygos)"
          ],
          [
            "{{Renal, suprarenal, gonadal}}",
            "Kidneys, suprarenal glands, gonads",
            "IVC (left suprarenal and gonadal via left renal vein)"
          ],
          [
            "{{Internal iliac}}",
            "Pelvic organs",
            "Common iliac → IVC"
          ],
          [
            "{{External iliac}}",
            "Lower limbs",
            "Common iliac → IVC"
          ],
          [
            "{{Superior mesenteric}}",
            "All small intestine and proximal large intestine",
            "Hepatic portal vein"
          ],
          [
            "{{Inferior mesenteric}}",
            "Distal large intestine",
            "Splenic vein (usual pattern)"
          ],
          [
            "{{Splenic}}",
            "Spleen",
            "Hepatic portal vein"
          ]
        ]
      }
    },
    {
      "title": "5. Special Routes: Portal System, Anastomoses & Dural Sinuses",
      "cite": "S02 p.27–32",
      "intro": "Most blood passes artery → capillary → vein once. These are the exceptions, and they explain many clinical problems.",
      "heads": {
        "0": "Two capillary beds in a row",
        "2": "Linked vessels, and vessels with no backup",
        "6": "Veins of the brain"
      },
      "bullets": [
        "{{Portal system}} passes blood through {{two capillary beds}} in series: GI tract capillaries → {{hepatic portal vein}} (formed by {{SMV + splenic vein}}, with IMV joining splenic vein) → liver {{sinusoids}} → hepatic veins → IVC.",
        "{{Hepatic sinusoids}} are special capillaries with many “holes”; the liver stores or modifies absorbed nutrients before blood reaches the heart (S02 p.28).",
        "{{Arteriovenous (AV) anastomoses}} bypass capillary beds directly (e.g., thermoregulation in skin). {{Arterial anastomoses}} provide collateral routes (e.g., {{Circle of Willis}} at base of brain: ACA, ACom, ICA, PCom, PCA).",
        "Circle of Willis inputs: {{internal carotid}} arteries in front and {{vertebral}} arteries → {{basilar}} artery behind. The {{middle cerebral artery}} branches off but is not part of the circle (S02 p.31).",
        "{{Venous anastomoses}} usually form {{venous plexuses}} and give organs alternate drainage, e.g. the azygos–hemiazygos system (S02 p.27).",
        "{{End/terminal arteries}} have little or no effective anastomosis (e.g., renal segmental arteries, coronary/cerebral end branches) → occlusion causes tissue necrosis.",
        "{{Dural venous sinuses}} (superior sagittal, transverse, sigmoid) are rigid channels inside dura mater (not typical veins) draining brain blood into the {{internal jugular vein}}."
      ]
    }
  ],
  "matchPairs": [
    {
      "left": "Papillary muscles & chordae tendineae",
      "right": "Anchor AV valve cusps to prevent prolapse during systole"
    },
    {
      "left": "Coronary sinus",
      "right": "Posterior cardiac vein emptying directly into right atrium"
    },
    {
      "left": "Great saphenous vein",
      "right": "Superficial lower-limb vein prone to varicose dilation"
    },
    {
      "left": "Circle of Willis",
      "right": "Arterial anastomosis at brain base providing collateral perfusion"
    },
    {
      "left": "Right gonadal vein",
      "right": "Drains directly into the inferior vena cava (unlike left)"
    },
    {
      "left": "Mitral auscultation site",
      "right": "5th left intercostal space along the midclavicular line"
    }
  ]
};
