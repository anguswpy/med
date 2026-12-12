/* MEDU1110 Interactive Learning Tools Data (Units 00–07)
   4 non-flashcard tools embedded inside every Study Sheet:
   1. Interactive Diagram Pin-Drop & Label Lab
   2. Confusion-Buster Comparison Trainer
   3. Clinical Lesion & Cause-Effect Simulator
   4. Mnemonics, Root-Word & CUHK Exam-Trap Vault */
window.MEDU = window.MEDU || {};
window.MEDU.tools = {
  "00": {
    diagram: {
      title: "Orthogonal Planes & Anatomical Position Map",
      subtitle: "Click pins to explore, or switch to Pin-Drop Quiz to locate each plane & directional landmark.",
      svgBody: `
        <rect x="20" y="20" width="185" height="230" rx="12" fill="var(--surface-subtle)" stroke="var(--border-strong)" stroke-width="1.2"/>
        <text x="112" y="42" text-anchor="middle" fill="var(--ink-muted)" font-size="11" font-weight="700">ANATOMICAL BODY</text>
        <circle cx="112" cy="76" r="18" fill="none" stroke="var(--teal)" stroke-width="2"/>
        <line x1="112" y1="94" x2="112" y2="174" stroke="var(--teal)" stroke-width="2.2"/>
        <line x1="68" y1="114" x2="156" y2="114" stroke="var(--teal)" stroke-width="2.2"/>
        <line x1="112" y1="174" x2="86" y2="230" stroke="var(--teal)" stroke-width="2.2"/>
        <line x1="112" y1="174" x2="138" y2="230" stroke="var(--teal)" stroke-width="2.2"/>
        <line x1="112" y1="50" x2="112" y2="236" stroke="var(--crimson)" stroke-width="1.6" stroke-dasharray="5,4"/>
        <line x1="42" y1="142" x2="182" y2="142" stroke="var(--sage)" stroke-width="1.8" stroke-dasharray="5,4"/>
        <rect x="225" y="20" width="190" height="230" rx="12" fill="var(--surface-subtle)" stroke="var(--border-strong)" stroke-width="1.2"/>
        <text x="320" y="42" text-anchor="middle" fill="var(--ink-muted)" font-size="11" font-weight="700">CORONAL &amp; SEROUS</text>
        <rect x="255" y="64" width="130" height="72" rx="10" fill="var(--teal-soft)" stroke="var(--teal)" stroke-width="1.5"/>
        <text x="320" y="96" text-anchor="middle" fill="var(--ink)" font-size="11.5" font-weight="600">Anterior vs. Posterior</text>
        <text x="320" y="114" text-anchor="middle" fill="var(--ink-muted)" font-size="10">Nasal septum + conchae</text>
        <ellipse cx="320" cy="194" rx="56" ry="34" fill="none" stroke="var(--ochre)" stroke-width="2"/>
        <ellipse cx="320" cy="194" rx="34" ry="20" fill="var(--ochre-soft)" stroke="var(--ochre)" stroke-width="1.5"/>
        <text x="320" y="198" text-anchor="middle" fill="var(--ink)" font-size="10.5" font-weight="600">Organ</text>
        <rect x="435" y="20" width="185" height="230" rx="12" fill="var(--surface-subtle)" stroke="var(--border-strong)" stroke-width="1.2"/>
        <text x="527" y="42" text-anchor="middle" fill="var(--ink-muted)" font-size="11" font-weight="700">LIMB AXES</text>
        <line x1="470" y1="92" x2="585" y2="92" stroke="var(--teal)" stroke-width="2.5"/>
        <circle cx="470" cy="92" r="6" fill="var(--teal)"/>
        <circle cx="585" cy="92" r="6" fill="var(--ochre)"/>
        <text x="470" y="118" text-anchor="middle" fill="var(--ink-secondary)" font-size="10">Trunk</text>
        <text x="585" y="118" text-anchor="middle" fill="var(--ink-secondary)" font-size="10">Wrist</text>
        <text x="527" y="176" text-anchor="middle" fill="var(--ink-secondary)" font-size="11">Palms face anteriorly</text>
        <text x="527" y="196" text-anchor="middle" fill="var(--ink-muted)" font-size="10.5">Thumb &amp; Radius = Lateral</text>
      `,
      pins: [
        { id: "p1", x: 112, y: 66, label: "Mid-sagittal (Median) Plane", detail: "Divides body into equal right & left halves; exposes corpus callosum, hypothalamus & midbrain in one cut (Midterm Q2).", cite: "Micromodule 00", slide: 1 },
        { id: "p2", x: 162, y: 142, label: "Transverse (Axial) Plane", detail: "Horizontal cut dividing superior vs. inferior parts; ideal for CT cross-sections and renal fascia layers.", cite: "Micromodule 00", slide: 1 },
        { id: "p3", x: 320, y: 74, label: "Coronal (Frontal) Plane", detail: "Divides anterior vs. posterior; shows bilateral nasal cavities, nasal septum & all 3 pairs of conchae simultaneously.", cite: "Micromodule 00", slide: 1 },
        { id: "p4", x: 372, y: 194, label: "Parietal Serous Layer", detail: "Outer serous sheet lining the body cavity wall (continuous with the inner visceral layer at the organ root).", cite: "Micromodule 00", slide: 1 },
        { id: "p5", x: 585, y: 92, label: "Distal (Limb Axis)", detail: "Farther from trunk attachment or vessel origin (e.g., wrist is distal to elbow; SMA is distal to celiac trunk).", cite: "Micromodule 00", slide: 1 }
      ]
    },
    matrix: {
      title: "Three Orthogonal Anatomical Planes",
      columns: ["Mid-sagittal", "Coronal (Frontal)", "Transverse (Axial)"],
      rows: [
        { feature: "Divides body into", values: ["Equal right & left halves", "Anterior & posterior parts", "Superior & inferior parts"] },
        { feature: "Classic Brain / Head View", values: ["Corpus callosum, hypothalamus, midbrain", "Nasal septum + 3 pairs of conchae", "Horizontal brain / brainstem slice"] },
        { feature: "Classic Trunk View", values: ["Pelvic pouches (rectouterine/rectovesical)", "Heart chambers (frontal view)", "Renal fascia/fat layers & spinal cord horns"] }
      ],
      sortClues: [
        { clue: "Shows both the hypothalamus and midbrain cleanly in a single midline section", col: 0 },
        { clue: "Displays the nasal septum flanked symmetrically by superior, middle & inferior conchae", col: 1 },
        { clue: "Standard CT cross-section showing perirenal fat, renal fascia & pararenal fat", col: 2 },
        { clue: "Best plane for viewing the female rectouterine pouch (Pouch of Douglas) between uterus & rectum", col: 0 }
      ]
    },
    lesions: [
      {
        title: "Supinated vs. Pronated Forearm Confusion",
        trigger: "Patient lies prone with palms facing the bed — student describes thumb as 'medial'",
        steps: [
          "Directional terms NEVER change with how the patient is lying or positioned.",
          "Always mentally reset to standard anatomical position: standing erect, palms facing anteriorly.",
          "In standard anatomical position, the thumb and radius always remain LATERAL to the pinky and ulna."
        ],
        outcome: "Thumb & radius = lateral; ulna = medial — regardless of patient posture.",
        cite: "Micromodule 00", slide: 1
      },
      {
        title: "Fluid Accumulation Inside a Serous Cavity",
        trigger: "Blood or inflammatory exudate enters the potential space of a serous sac",
        steps: [
          "Normally only a thin film of lubricating serous fluid separates parietal and visceral layers.",
          "Fluid/blood collects strictly between the parietal layer (wall) and visceral layer (organ).",
          "Because the cavity expands inward, it compresses the underlying organ (e.g., lung in hemothorax or heart in tamponade)."
        ],
        outcome: "Organ compression within the pleural or pericardial serous cavity (Midterm Q8).",
        cite: "Micromodule 00", slide: 1
      }
    ],
    vault: {
      mnemonics: [
        { hook: "Coronal = Crown", meaning: "A crown sits ear-to-ear across the head, dividing Front (anterior) from Back (posterior)." },
        { hook: "Sagittal = Arrow", meaning: "Latin sagitta (arrow) shoots front-to-back, dividing Left from Right." },
        { hook: "Parietal = Perimeter", meaning: "Parietal lines the outer cavity wall; Visceral hugs the Viscera (organ)." }
      ],
      etymology: [
        { term: "Sagittal", root: "L. sagitta = arrow", sense: "Runs anteroposteriorly like an arrow piercing the body." },
        { term: "Proximal / Distal", root: "L. proximus (nearest) / distare (stand apart)", sense: "Used for limb segments and branching vessels (celiac trunk is proximal to SMA)." },
        { term: "Visceral", root: "L. viscera = internal organs", sense: "Serous membrane layer directly adhering to the organ surface." }
      ],
      traps: [
        "Midterm Q2 Trap: Choose 'Mid-sagittal (median)' — NOT generic 'sagittal' — when a single cut must show midline structures like hypothalamus + midbrain.",
        "Midterm Q3 Trap: Along the abdominal aorta, proximal/distal refers to distance from the heart — celiac trunk is proximal (superior) to SMA."
      ]
    }
  },

  "01": {
    diagram: {
      title: "Respiratory Tract, Bronchial Bifurcation & Pleural Recess",
      subtitle: "Explore or pin-drop the 6 highest-yield exam landmarks from Dr Wai's slides.",
      svgBody: `
        <path d="M250 38 L250 112" stroke="var(--teal)" stroke-width="14" stroke-linecap="round" opacity="0.28"/>
        <path d="M250 38 L250 112" stroke="var(--teal)" stroke-width="2.2"/>
        <rect x="234" y="34" width="32" height="18" rx="5" fill="var(--ochre-soft)" stroke="var(--ochre)" stroke-width="1.6"/>
        <path d="M250 112 L212 158" stroke="var(--teal)" stroke-width="9" stroke-linecap="round" opacity="0.45"/>
        <path d="M250 112 L308 150" stroke="var(--teal)" stroke-width="6.5" stroke-linecap="round" opacity="0.45"/>
        <path d="M210 68 C150 74 134 150 140 218 C172 224 218 220 232 206 C234 166 230 96 210 68 Z" fill="var(--surface-subtle)" stroke="var(--border-strong)" stroke-width="1.6"/>
        <path d="M290 68 C350 74 366 150 360 218 C328 224 282 220 268 206 C266 166 270 96 290 68 Z" fill="var(--surface-subtle)" stroke="var(--border-strong)" stroke-width="1.6"/>
        <line x1="142" y1="148" x2="230" y2="148" stroke="var(--teal)" stroke-width="1.5" stroke-dasharray="4,3"/>
        <line x1="144" y1="186" x2="226" y2="128" stroke="var(--teal)" stroke-width="1.5" stroke-dasharray="4,3"/>
        <path d="M132 224 Q182 238 234 214" fill="none" stroke="var(--crimson)" stroke-width="2.2"/>
        <path d="M126 232 Q250 210 374 232" fill="none" stroke="var(--sage)" stroke-width="2.5"/>
        <text x="184" y="252" text-anchor="middle" fill="var(--ink-muted)" font-size="10.5">RIGHT LUNG (3 lobes)</text>
        <text x="316" y="252" text-anchor="middle" fill="var(--ink-muted)" font-size="10.5">LEFT LUNG (2 lobes)</text>
        <rect x="415" y="34" width="200" height="202" rx="12" fill="var(--surface-subtle)" stroke="var(--border-strong)" stroke-width="1.2"/>
        <text x="515" y="56" text-anchor="middle" fill="var(--ink-muted)" font-size="10.5" font-weight="700">AIRWAY TRANSITION</text>
        <rect x="435" y="72" width="160" height="36" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" stroke-width="1.3"/>
        <text x="515" y="94" text-anchor="middle" fill="var(--ink)" font-size="11" font-weight="600">Bronchus (Cartilage)</text>
        <rect x="435" y="124" width="160" height="36" rx="7" fill="var(--ochre-soft)" stroke="var(--ochre)" stroke-width="1.3"/>
        <text x="515" y="146" text-anchor="middle" fill="var(--ink)" font-size="11" font-weight="600">Terminal Bronchiole</text>
        <rect x="435" y="176" width="160" height="40" rx="7" fill="var(--sage-soft)" stroke="var(--sage)" stroke-width="1.3"/>
        <text x="515" y="200" text-anchor="middle" fill="var(--ink)" font-size="11" font-weight="600">Resp. Bronchiole → Alveoli</text>
      `,
      pins: [
        { id: "p1", x: 250, y: 43, label: "Cricothyroid Membrane", detail: "Emergency airway opening site immediately inferior to the thyroid cartilage and superior to the complete cricoid ring.", cite: "S01 p.13", slide: 13 },
        { id: "p2", x: 196, y: 74, label: "Lung Apex (Root of Neck)", detail: "Projects ~1 inch above the medial third of the clavicle — vulnerable to deep neck stab wounds causing pneumothorax.", cite: "S01 p.19, 21", slide: 19 },
        { id: "p3", x: 250, y: 112, label: "Carina", detail: "Lowest tracheal bifurcation ridge; highly sensitive cough-reflex trigger.", cite: "S01 p.15, 22", slide: 15 },
        { id: "p4", x: 218, y: 146, label: "Right Main Bronchus", detail: "Shorter, wider, and more vertical than left — #1 site for aspirated foreign bodies (Midterm Q9).", cite: "S01 p.15", slide: 15 },
        { id: "p5", x: 142, y: 224, label: "Costodiaphragmatic Recess", detail: "Lowest dependent pleural gutter where hemothorax or pleural effusion pools first when standing (Midterm Q8).", cite: "S01 p.21", slide: 21 },
        { id: "p6", x: 515, y: 142, label: "Terminal Bronchiole", detail: "End of conducting zone; NO cartilage — smooth muscle maintains patency (spasm closes airway in asthma).", cite: "S01 p.16", slide: 16 }
      ]
    },
    matrix: {
      title: "Right vs. Left Lung & Bronchus",
      columns: ["Right Lung / Bronchus", "Left Lung / Bronchus"],
      rows: [
        { feature: "Main Bronchus Geometry", values: ["Shorter, wider, more vertical", "Longer, narrower, more horizontal"] },
        { feature: "Lobes & Fissures", values: ["3 lobes (horizontal + oblique fissures)", "2 lobes (oblique fissure only)"] },
        { feature: "Unique Landmarks", values: ["Middle lobe auscultated anteriorly/laterally", "Cardiac notch & lingula on superior lobe"] },
        { feature: "Foreign Body Aspiration", values: ["Much more likely to lodge here", "Less likely due to sharper angle"] }
      ],
      sortClues: [
        { clue: "Has BOTH a horizontal (minor) fissure and an oblique fissure", col: 0 },
        { clue: "Features the cardiac notch and lingula on its superior lobe", col: 1 },
        { clue: "Primary site where an inhaled peanut lodges in a child", col: 0 },
        { clue: "Longer, narrower, and passes more horizontally beneath the aortic arch", col: 1 }
      ]
    },
    lesions: [
      {
        title: "Stab Wound at the Root of the Neck",
        trigger: "Deep puncture just above the medial third of the clavicle",
        steps: [
          "The lung apex and cervical pleura rise ~1 inch above the medial clavicle into the lower neck.",
          "Puncturing the parietal pleura lets atmospheric air enter the pleural cavity.",
          "Negative intrapleural pressure is lost → elastic recoil collapses the affected lung."
        ],
        outcome: "Ipsilateral pneumothorax (S01 p.3, 19, 21; PP 23-24 Q6).",
        cite: "S01 p.21", slide: 21
      },
      {
        title: "Asthma Bronchospasm vs. Emphysema",
        trigger: "Smooth muscle spasm in bronchioles vs. alveolar wall destruction in smokers",
        steps: [
          "Bronchioles lack cartilage plates and rely entirely on smooth muscle for patency.",
          "In asthma, smooth muscle spasm narrows/closes bronchioles (reversible airway obstruction).",
          "In emphysema, alveolar walls & elastic fibers are destroyed → lost surface area & impaired passive recoil."
        ],
        outcome: "Bronchiolar spasm = asthma; alveolar wall destruction = emphysema (S01 p.3, 16).",
        cite: "S01 p.16", slide: 16
      },
      {
        title: "Common Cold → Cheek/Forehead Pain & Anosmia",
        trigger: "Viral inflammation swells nasal cavity respiratory mucosa",
        steps: [
          "Swollen mucosa narrows the nasal meatuses, blocking drainage of paranasal sinuses (frontal/maxillary).",
          "Trapped mucus builds pressure inside maxillary (cheek) and frontal (forehead) sinuses → sinusitis.",
          "Blocked airflow prevents odor molecules from reaching the superior olfactory roof → temporary anosmia."
        ],
        outcome: "Sinusitis facial pain + conductive anosmia (Midterm Q5; S01 p.9–10).",
        cite: "S01 p.10", slide: 10
      }
    ],
    vault: {
      mnemonics: [
        { hook: "Right = 3, Left = 2", meaning: "Right lung has 3 lobes (2 fissures); Left lung has 2 lobes (1 oblique fissure) to make room for the heart." },
        { hook: "C3, 4, 5 keeps the diaphragm alive", meaning: "Phrenic nerve (C3–C5) supplies motor innervation to the diaphragm." },
        { hook: "VAN under each rib", meaning: "Superior-to-inferior in costal groove: Vein, Artery, Nerve → insert thoracentesis needle along SUPERIOR border of lower rib." }
      ],
      etymology: [
        { term: "Carina", root: "L. carina = ship's keel", sense: "Keel-like internal ridge where the trachea splits into left & right main bronchi." },
        { term: "Lingula", root: "L. lingula = little tongue", sense: "Tongue-shaped projection of the left superior lobe below the cardiac notch." },
        { term: "Conchae / Meatus", root: "Gr. konche (shell) / L. meatus (passage)", sense: "Scroll-like bones creating air turbulence; meatuses are the air channels beneath them." }
      ],
      traps: [
        "Quiet expiration is PASSIVE (elastic recoil) — abdominal muscles & internal intercostals are used ONLY in forced expiration!",
        "The inferior nasal meatus receives ONLY the nasolacrimal duct (tears) — NO paranasal sinus opens there.",
        "Epiglottis is ELASTIC cartilage (most other laryngeal & tracheal cartilages are hyaline)."
      ]
    }
  },

  "02": {
    diagram: {
      title: "Chest Wall Valve Auscultation & Great Vessel Map",
      subtitle: "Pin-drop the 4 clinical auscultation sites and key cardiac venous/arterial landmarks.",
      svgBody: `
        <rect x="24" y="20" width="330" height="230" rx="14" fill="var(--surface-subtle)" stroke="var(--border-strong)" stroke-width="1.2"/>
        <text x="189" y="42" text-anchor="middle" fill="var(--ink-muted)" font-size="10.5" font-weight="700">ANTERIOR CHEST WALL (STERNUM &amp; ICS)</text>
        <rect x="174" y="54" width="30" height="145" rx="8" fill="var(--surface-elevated)" stroke="var(--border-strong)" stroke-width="1.4"/>
        <text x="189" y="130" text-anchor="middle" fill="var(--ink-muted)" font-size="9" transform="rotate(-90 189 130)">STERNUM</text>
        <line x1="65" y1="88" x2="174" y2="88" stroke="var(--border-strong)" stroke-dasharray="4,4"/>
        <line x1="204" y1="88" x2="315" y2="88" stroke="var(--border-strong)" stroke-dasharray="4,4"/>
        <text x="48" y="92" fill="var(--ink-muted)" font-size="9.5">2nd</text>
        <line x1="65" y1="158" x2="174" y2="158" stroke="var(--border-strong)" stroke-dasharray="4,4"/>
        <line x1="204" y1="158" x2="315" y2="158" stroke="var(--border-strong)" stroke-dasharray="4,4"/>
        <text x="48" y="162" fill="var(--ink-muted)" font-size="9.5">4th</text>
        <line x1="204" y1="196" x2="325" y2="196" stroke="var(--border-strong)" stroke-dasharray="4,4"/>
        <text x="48" y="200" fill="var(--ink-muted)" font-size="9.5">5th</text>
        <line x1="286" y1="56" x2="286" y2="232" stroke="var(--teal)" stroke-width="1.2" stroke-dasharray="3,4" opacity="0.7"/>
        <text x="286" y="242" text-anchor="middle" fill="var(--teal-dark)" font-size="9.5">Midclavicular Line</text>
        <text x="96" y="68" text-anchor="middle" fill="var(--ink-muted)" font-size="10">PATIENT RIGHT</text>
        <text x="280" y="68" text-anchor="middle" fill="var(--ink-muted)" font-size="10">PATIENT LEFT</text>
        <rect x="376" y="20" width="244" height="230" rx="14" fill="var(--surface-subtle)" stroke="var(--border-strong)" stroke-width="1.2"/>
        <text x="498" y="42" text-anchor="middle" fill="var(--ink-muted)" font-size="10.5" font-weight="700">HEART INFLOW &amp; OUTFLOW</text>
        <rect x="398" y="62" width="200" height="44" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" stroke-width="1.3"/>
        <text x="498" y="88" text-anchor="middle" fill="var(--ink)" font-size="11" font-weight="600">Right Atrium (3 Venous Inlets)</text>
        <rect x="398" y="124" width="200" height="44" rx="8" fill="var(--crimson-soft)" stroke="var(--crimson)" stroke-width="1.3"/>
        <text x="498" y="150" text-anchor="middle" fill="var(--ink)" font-size="11" font-weight="600">Ascending Aorta → Coronaries</text>
        <rect x="398" y="186" width="200" height="44" rx="8" fill="var(--ochre-soft)" stroke="var(--ochre)" stroke-width="1.3"/>
        <text x="498" y="212" text-anchor="middle" fill="var(--ink)" font-size="11" font-weight="600">Posterior Coronary Sinus</text>
      `,
      pins: [
        { id: "p1", x: 148, y: 88, label: "Aortic Valve Site", detail: "2nd RIGHT intercostal space at right sternal border (semilunar valve; contributes to S2 'dup').", cite: "S02 p.14", slide: 14 },
        { id: "p2", x: 230, y: 88, label: "Pulmonary Valve Site", detail: "2nd LEFT intercostal space at left sternal border (semilunar valve; contributes to S2 'dup').", cite: "S02 p.14", slide: 14 },
        { id: "p3", x: 226, y: 164, label: "Tricuspid Valve Site", detail: "4th–5th LEFT intercostal space at lower left sternal border (right AV valve; S1 'lub').", cite: "S02 p.14", slide: 14 },
        { id: "p4", x: 286, y: 196, label: "Mitral (Bicuspid) Valve Site", detail: "5th LEFT intercostal space at the midclavicular line (cardiac apex; Midterm Q10).", cite: "S02 p.14", slide: 14 },
        { id: "p5", x: 498, y: 146, label: "Coronary Artery Origin", detail: "Arise directly from the ascending aorta just above the aortic valve (NOT from the aortic arch).", cite: "S02 p.20", slide: 20 },
        { id: "p6", x: 498, y: 208, label: "Coronary Sinus", detail: "Drains cardiac veins on the posterior heart directly into the right atrium (with SVC & IVC).", cite: "S02 p.8, 22", slide: 22 }
      ]
    },
    matrix: {
      title: "AV Valves vs. Semilunar Valves",
      columns: ["AV Valves (Tricuspid & Mitral)", "Semilunar Valves (Aortic & Pulmonary)"],
      rows: [
        { feature: "Location", values: ["Between atria and ventricles", "At exits of ventricles into aorta / pulm. trunk"] },
        { feature: "Chordae Tendineae & Papillary m.", values: ["Present — prevent cusp prolapse in systole", "Absent — 3 pocket-like cusps fill & snap shut"] },
        { feature: "Heart Sound Produced", values: ["S1 ('lub') at start of ventricular systole", "S2 ('dup') at start of ventricular diastole"] },
        { feature: "Auscultation Levels", values: ["4th–5th L ICS (tricuspid) & 5th L MCL (mitral)", "2nd R ICS (aortic) & 2nd L ICS (pulmonary)"] }
      ],
      sortClues: [
        { clue: "Anchored by chordae tendineae and papillary muscles to prevent atrial eversion", col: 0 },
        { clue: "Closure produces the second heart sound ('dup' / S2)", col: 1 },
        { clue: "Best heard at the 5th left intercostal space, midclavicular line (mitral)", col: 0 },
        { clue: "Best heard at the 2nd right and 2nd left intercostal spaces", col: 1 }
      ]
    },
    lesions: [
      {
        title: "Coronary Atherosclerosis → Myocardial Infarction",
        trigger: "Cholesterol/fat/fibrous plaque narrows a coronary artery branch",
        steps: [
          "Plaques form preferentially at coronary branching points, obstructing oxygenated blood flow.",
          "Restricted myocardial perfusion causes ischemia (oxygen starvation).",
          "Because coronary branches are functional end arteries, complete blockage causes myocardial necrosis (MI)."
        ],
        outcome: "Myocardial infarction (heart attack) in the occluded territory (S02 p.20–21).",
        cite: "S02 p.21", slide: 21
      },
      {
        title: "Venous Valve Failure → Varicose Veins",
        trigger: "Prolonged standing weakens venous valves in the superficial great saphenous vein",
        steps: [
          "Superficial veins run in subcutaneous tissue without deep muscular/arterial pump compression.",
          "Incompetent venous valves fail to prevent gravity-driven backflow.",
          "Blood pools inside thin-walled superficial veins, causing irregular tortuous dilation."
        ],
        outcome: "Lower-limb varicose veins (great saphenous) or scrotal varicocele (pampiniform plexus).",
        cite: "S02 p.26", slide: 26
      },
      {
        title: "Hemopericardium → Cardiac Tamponade",
        trigger: "Rapid bleeding fills the pericardial cavity between epicardium and parietal pericardium",
        steps: [
          "The outer fibrous pericardium is tough and inelastic — it cannot stretch acutely.",
          "Rising intrapericardial pressure compresses all four cardiac chambers.",
          "Ventricles cannot fill during diastole → steep drop in stroke volume and blood pressure."
        ],
        outcome: "Obstructive shock (cardiac tamponade) requiring urgent drainage.",
        cite: "S02 p.6", slide: 6
      }
    ],
    vault: {
      mnemonics: [
        { hook: "APTM · 2-2-4-5", meaning: "Aortic (2nd R), Pulmonary (2nd L), Tricuspid (4th–5th L), Mitral (5th L MCL)." },
        { hook: "Try Pulling My Aorta", meaning: "Blood flow valve order: Tricuspid → Pulmonary → Mitral → Aortic." },
        { hook: "B-C-S on the Arch", meaning: "Aortic arch branches R→L: Brachiocephalic trunk, left Common carotid, left Subclavian." }
      ],
      etymology: [
        { term: "Venae comitantes", root: "L. accompanying veins", sense: "Paired deep veins flanking limb arteries so arterial pulsation drives venous return." },
        { term: "Aneurysm", root: "Gr. aneurysma = widening", sense: "Abnormal local arterial dilation from wall weakness (cerebral berry rupture → hemorrhagic stroke)." },
        { term: "Sinusoid", root: "L. sinus (bay) + -oid", sense: "Wide, leaky 'hole-rich' capillaries in liver/spleen for rapid exchange." }
      ],
      traps: [
        "Coronary arteries arise from the ASCENDING AORTA (just above the aortic valve), NOT the aortic arch!",
        "Left gonadal vein drains into the LEFT RENAL VEIN, whereas right gonadal vein drains directly into the IVC (Midterm Q12).",
        "Dural venous sinuses are rigid channels inside dura mater — NOT typical muscular veins."
      ]
    }
  },

  "03": {
    diagram: {
      title: "Asymmetric Duct Drainage & Lymph Node Architecture",
      subtitle: "Locate the 1/4 vs. 3/4 drainage territories, cisterna chyli, and lymph node T-cell/B-cell zones.",
      svgBody: `
        <rect x="20" y="20" width="275" height="230" rx="12" fill="var(--surface-subtle)" stroke="var(--border-strong)" stroke-width="1.2"/>
        <text x="157" y="42" text-anchor="middle" fill="var(--ink-muted)" font-size="10.5" font-weight="700">BODY DRAINAGE TERRITORIES</text>
        <rect x="52" y="56" width="102" height="78" rx="8" fill="var(--ochre-soft)" stroke="var(--ochre)" stroke-width="1.5"/>
        <text x="103" y="88" text-anchor="middle" fill="var(--ink)" font-size="10.5" font-weight="700">Right Upper 1/4</text>
        <text x="103" y="106" text-anchor="middle" fill="var(--ink-muted)" font-size="9.5">R head, arm, thorax</text>
        <path d="M162 56 L262 56 L262 232 L52 232 L52 142 L162 142 Z" fill="var(--teal-soft)" stroke="var(--teal)" stroke-width="1.5"/>
        <text x="210" y="102" text-anchor="middle" fill="var(--ink)" font-size="10.5" font-weight="700">Thoracic Duct</text>
        <text x="210" y="118" text-anchor="middle" fill="var(--ink-muted)" font-size="9.5">3/4 of body</text>
        <ellipse cx="158" cy="184" rx="20" ry="13" fill="var(--sage-soft)" stroke="var(--sage)" stroke-width="1.8"/>
        <text x="158" y="214" text-anchor="middle" fill="var(--ink-secondary)" font-size="9.5">Both lower limbs + abdomen</text>

        <rect x="315" y="20" width="305" height="230" rx="12" fill="var(--surface-subtle)" stroke="var(--border-strong)" stroke-width="1.2"/>
        <text x="467" y="42" text-anchor="middle" fill="var(--ink-muted)" font-size="10.5" font-weight="700">LYMPH NODE CROSS-SECTION</text>
        <path d="M410 74 C365 74 352 198 415 212 C465 222 548 212 565 170 C542 156 542 126 565 112 C548 74 460 66 410 74 Z" fill="var(--surface-elevated)" stroke="var(--teal)" stroke-width="2"/>
        <circle cx="406" cy="106" r="14" fill="var(--ochre-soft)" stroke="var(--ochre)" stroke-width="1.3"/>
        <circle cx="394" cy="148" r="14" fill="var(--ochre-soft)" stroke="var(--ochre)" stroke-width="1.3"/>
        <rect x="428" y="110" width="54" height="62" rx="12" fill="var(--crimson-soft)" stroke="var(--crimson)" stroke-width="1.4"/>
        <text x="455" y="144" text-anchor="middle" fill="var(--ink)" font-size="9.5" font-weight="600">Paracortex</text>
        <line x1="340" y1="112" x2="372" y2="122" stroke="var(--sage)" stroke-width="2"/>
        <line x1="340" y1="168" x2="372" y2="158" stroke="var(--sage)" stroke-width="2"/>
        <line x1="548" y1="142" x2="594" y2="142" stroke="var(--teal-dark)" stroke-width="2.5"/>
      `,
      pins: [
        { id: "p1", x: 103, y: 68, label: "Right Lymphatic Duct (~1 cm)", detail: "Drains ONLY the right upper 1/4 of the body into the right IJV–subclavian venous junction.", cite: "L03 Post p.3", slide: 3 },
        { id: "p2", x: 212, y: 74, label: "Thoracic Duct (~40 cm)", detail: "Ascends between thoracic aorta & azygos vein; drains 3/4 of body into left IJV–subclavian junction.", cite: "L03 Post p.3", slide: 3 },
        { id: "p3", x: 158, y: 184, label: "Cisterna Chyli (L1–L2)", detail: "Enlarged sac receiving intestinal trunk + right & left lumbar trunks before forming the thoracic duct (Midterm Q14).", cite: "L03 Post p.3", slide: 3 },
        { id: "p4", x: 356, y: 118, label: "Afferent Lymphatic Vessels", detail: "Several afferent vessels enter the convex surface (more afferents than efferents slows lymph for thorough filtration).", cite: "L03 Post p.5", slide: 5 },
        { id: "p5", x: 455, y: 142, label: "Deep Cortex (Paracortex)", detail: "Thymus-dependent T-cell zone — becomes depleted after early thymectomy (outer follicles = B cells).", cite: "L03 Post p.5", slide: 5 },
        { id: "p6", x: 562, y: 142, label: "Hilum & Efferent Vessel", detail: "Depressed concave exit transmitting 1–2 efferent lymphatic vessels plus blood vessels.", cite: "L03 Post p.5", slide: 5 }
      ]
    },
    matrix: {
      title: "Thymus vs. Lymph Node vs. Spleen",
      columns: ["Thymus (Primary)", "Lymph Node (Secondary)", "Spleen (Secondary)"],
      rows: [
        { feature: "Primary Role", values: ["T-cell maturation (no antigen fighting)", "Filters LYMPH; mounts immune response", "Filters BLOOD; destroys aged RBCs"] },
        { feature: "Afferent Lymphatics", values: ["None", "Multiple (entering convex capsule)", "None (blood enters via splenic artery)"] },
        { feature: "Key Internal Zones", values: ["Outer cortex → medulla; turns yellow fat", "Outer follicles (B) + Paracortex (T)", "White pulp (immune) + Red pulp (RBC/blood)"] },
        { feature: "Anatomical Location", values: ["Superior mediastinum behind sternum", "Clusters/chains along lymph vessels", "Upper left abdomen (~12 cm, largest)"] }
      ],
      sortClues: [
        { clue: "Has red pulp (aged RBC recycling, ~100 mL blood reservoir) and white pulp around central arteries", col: 2 },
        { clue: "Most active in youth and gradually degenerates into yellow adipose tissue after puberty", col: 0 },
        { clue: "Receives several afferent vessels on its convex border and drains via 1–2 efferents at hilum", col: 1 },
        { clue: "Contains NO B-cell germinal centers because it is a T-cell maturation organ", col: 0 }
      ]
    },
    lesions: [
      {
        title: "Early Thymectomy → Lymph Node Paracortex Depletion",
        trigger: "Thymus is removed in early infancy before T-cell pool matures",
        steps: [
          "T-cell precursors from red bone marrow can no longer mature in the thymus.",
          "Circulating mature T-lymphocyte numbers drop sharply.",
          "Inside peripheral lymph nodes, the deep cortex (paracortex) — populated mainly by T cells — becomes markedly depleted."
        ],
        outcome: "Unnoticeable/depleted lymph node paracortex while B-cell outer follicles remain.",
        cite: "L03 Post p.4–5", slide: 5
      },
      {
        title: "Gastric Cancer → Left Supraclavicular Node (Virchow Node)",
        trigger: "Abdominal tumor cells enter peritoneal/intestinal lymphatics",
        steps: [
          "Abdominal lymph drains via the intestinal trunk into the cisterna chyli (L1–L2).",
          "The thoracic duct carries all subdiaphragmatic lymph upward to the LEFT venous angle.",
          "Metastatic cells seed the left supraclavicular lymph node just before venous entry."
        ],
        outcome: "Enlarged firm left supraclavicular node signals abdominal malignancy.",
        cite: "L03 Post p.3", slide: 3
      }
    ],
    vault: {
      mnemonics: [
        { hook: "Right = Quarter, Left = Three-Quarters", meaning: "Right lymphatic duct drains ONLY right head/neck/arm/thorax; thoracic duct drains everything else." },
        { hook: "B = Bone Marrow, T = Thymus", meaning: "B cells mature in red Bone marrow; T cells mature in Thymus (both are Primary lymphoid organs)." },
        { hook: "Afferent Arrives, Efferent Exits", meaning: "Many Afferents arrive at convex node surface; 1–2 Efferents exit at the hilum." }
      ],
      etymology: [
        { term: "Cisterna chyli", root: "L. cisterna (reservoir) + Gr. chylos (juice)", sense: "Collecting sac for milky, lipid-rich chyle from intestinal lacteals." },
        { term: "Lacteal", root: "L. lacteus = milky", sense: "Blind-ended villus lymphatic capillary absorbing white chylomicron fat." },
        { term: "Hilum", root: "L. hilum = little notch / bean scar", sense: "Concave indentation where vessels enter/exit an organ (lymph node, lung, kidney, spleen)." }
      ],
      traps: [
        "Spleen has NO afferent lymphatics — it filters BLOOD, not lymph!",
        "Adult Primary Lymphoid Organ Trap (23-24 MT Q17): Thymus involutes after puberty, so RED BONE MARROW is the active primary lymphoid organ in adults.",
        "Tonsils & Peyer's patches are UNENCAPSULATED MALT (only spleen, lymph nodes & thymus have fibrous capsules)."
      ]
    }
  },

  "04": {
    diagram: {
      title: "Spinal Cord Cross-Section & Sensory/Motor Tracts",
      subtitle: "Pin-drop the 3 gray horns, dorsal root ganglion, and ascending/descending white-matter tracts.",
      svgBody: `
        <ellipse cx="220" cy="135" rx="145" ry="96" fill="var(--surface-subtle)" stroke="var(--border-strong)" stroke-width="2"/>
        <path d="M186 72 C172 95 170 120 158 135 C170 150 166 184 186 198 C202 204 206 168 220 158 C234 168 238 204 254 198 C274 184 270 150 282 135 C270 120 268 95 254 72 C240 68 234 112 220 116 C206 112 200 68 186 72 Z" fill="var(--ochre-soft)" stroke="var(--ochre)" stroke-width="1.8"/>
        <circle cx="220" cy="135" r="5" fill="var(--bg)" stroke="var(--ink-muted)"/>
        <path d="M266 76 C305 62 342 62 372 78" fill="none" stroke="var(--teal)" stroke-width="2.2"/>
        <ellipse cx="348" cy="70" rx="18" ry="11" fill="var(--teal-soft)" stroke="var(--teal)" stroke-width="1.8"/>
        <path d="M268 192 C310 205 344 198 372 178" fill="none" stroke="var(--crimson)" stroke-width="2.2"/>
        <text x="220" y="28" text-anchor="middle" fill="var(--ink-muted)" font-size="10.5" font-weight="700">POSTERIOR / DORSAL</text>
        <text x="220" y="254" text-anchor="middle" fill="var(--ink-muted)" font-size="10.5" font-weight="700">ANTERIOR / VENTRAL</text>

        <rect x="405" y="26" width="215" height="218" rx="12" fill="var(--surface-subtle)" stroke="var(--border-strong)" stroke-width="1.2"/>
        <text x="512" y="48" text-anchor="middle" fill="var(--ink-muted)" font-size="10.5" font-weight="700">DECUSSATION LEVEL</text>
        <rect x="422" y="64" width="181" height="48" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" stroke-width="1.3"/>
        <text x="512" y="84" text-anchor="middle" fill="var(--ink)" font-size="10.5" font-weight="700">DC-ML (Fine touch / Prop.)</text>
        <text x="512" y="100" text-anchor="middle" fill="var(--ink-secondary)" font-size="9.5">Crosses in Brainstem</text>
        <rect x="422" y="124" width="181" height="48" rx="8" fill="var(--crimson-soft)" stroke="var(--crimson)" stroke-width="1.3"/>
        <text x="512" y="144" text-anchor="middle" fill="var(--ink)" font-size="10.5" font-weight="700">ALS (Pain / Temp)</text>
        <text x="512" y="160" text-anchor="middle" fill="var(--ink-secondary)" font-size="9.5">Crosses in Spinal Cord</text>
        <rect x="422" y="184" width="181" height="46" rx="8" fill="var(--sage-soft)" stroke="var(--sage)" stroke-width="1.3"/>
        <text x="512" y="204" text-anchor="middle" fill="var(--ink)" font-size="10.5" font-weight="700">Corticospinal (Motor)</text>
        <text x="512" y="220" text-anchor="middle" fill="var(--ink-secondary)" font-size="9.5">80% cross in Brainstem</text>
      `,
      pins: [
        { id: "p1", x: 220, y: 74, label: "Dorsal White Column (DC-ML)", detail: "Ascending tract for fine discriminative touch, proprioception & vibration (decussates in brainstem).", cite: "S04 p.16", slide: 16 },
        { id: "p2", x: 186, y: 92, label: "Dorsal Gray Horn", detail: "Processes incoming sensory signals from the dorsal root ganglion.", cite: "S04 p.11", slide: 11 },
        { id: "p3", x: 162, y: 135, label: "Lateral Gray Horn", detail: "Houses preganglionic autonomic (sympathetic T1–L2/3) neuron cell bodies.", cite: "S04 p.11, 26", slide: 11 },
        { id: "p4", x: 186, y: 182, label: "Ventral Gray Horn", detail: "Houses lower motor neuron (LMN) cell bodies controlling skeletal muscles.", cite: "S04 p.11", slide: 11 },
        { id: "p5", x: 118, y: 170, label: "Anterolateral White Column (ALS)", detail: "Spinothalamic tract carrying pain, temperature & crude touch (decussates in spinal cord).", cite: "S04 p.16", slide: 16 },
        { id: "p6", x: 348, y: 70, label: "Dorsal Root Ganglion (DRG)", detail: "PNS cluster of 1st-order sensory neuron cell bodies outside the spinal cord.", cite: "S04 p.9, 49", slide: 9 }
      ]
    },
    matrix: {
      title: "Upper Motor Neuron (UMN) vs. Lower Motor Neuron (LMN) Lesion",
      columns: ["UMN Lesion (Brain / Spinal Tract)", "LMN Lesion (Ventral Horn / Nerve)"],
      rows: [
        { feature: "Type of Paralysis", values: ["Spastic paralysis (increased tone)", "Flaccid paralysis (decreased tone)"] },
        { feature: "Deep Tendon Reflexes", values: ["Hyperreflexia (increased)", "Hyporeflexia or absent"] },
        { feature: "Babinski's Reflex", values: ["Present / Positive (toe fanning)", "Absent (normal plantar curling)"] },
        { feature: "Muscle Atrophy & Fasciculations", values: ["Absent or mild disuse; NO fasciculations", "Marked atrophy; fasciculations PRESENT"] }
      ],
      sortClues: [
        { clue: "Positive Babinski sign (upgoing big toe & fanning) with hyperreflexia", col: 0 },
        { clue: "Flaccid weakness, marked muscle wasting, and visible fasciculations", col: 1 },
        { clue: "Spastic paralysis caused by loss of descending cortical inhibition", col: 0 },
        { clue: "Absent patellar deep tendon reflex after ventral root injury", col: 1 }
      ]
    },
    lesions: [
      {
        title: "Substantia Nigra Degeneration → Parkinson's Disease",
        trigger: "Loss of dopaminergic neurons & neuromelanin in midbrain substantia nigra",
        steps: [
          "Substantia nigra normally excites the direct pathway (facilitates movement) and inhibits the indirect pathway.",
          "Dopamine loss tips the basal ganglia toward excessive movement suppression.",
          "Visible depigmentation of substantia nigra + Lewy bodies appear on pathology."
        ],
        outcome: "Bradykinesia, resting tremor, and cogwheel/body rigidity (S04 p.47–48).",
        cite: "S04 p.47", slide: 47
      },
      {
        title: "Left Precentral Gyrus Stroke → Contralateral UMN Signs",
        trigger: "Ischemic infarct of left primary motor cortex (M1)",
        steps: [
          "Upper motor neurons in the left precentral gyrus descend via the corticospinal tract.",
          "~80% of fibers decussate in the lower brainstem to innervate right ventral horn LMNs.",
          "Loss of descending UMN inhibition disinhibits spinal reflex arcs on the right."
        ],
        outcome: "Right-sided spastic paralysis, hyperreflexia, and positive Babinski sign (Midterm Q19).",
        cite: "S04 p.20, 23", slide: 23
      },
      {
        title: "CNS Oligodendrocyte Attack → Multiple Sclerosis",
        trigger: "Autoimmune demyelination of CNS white matter axons",
        steps: [
          "Oligodendrocytes myelinate multiple CNS axons to speed saltatory nerve conduction.",
          "Demyelination slows or blocks action potential propagation across brain/spinal tracts.",
          "Microglia activate as CNS macrophages to clear degenerated myelin debris."
        ],
        outcome: "Slowed CNS conduction, sensory/motor deficits (note: PNS Schwann cells are spared).",
        cite: "S04 p.8", slide: 8
      }
    ],
    vault: {
      mnemonics: [
        { hook: "DAVE (Spinal Roots)", meaning: "Dorsal = Afferent (sensory); Ventral = Efferent (motor)." },
        { hook: "UMN = UP, LMN = LOW", meaning: "UMN: tone UP, reflexes UP, Babinski UP. LMN: tone LOW (flaccid), reflexes LOW, atrophy severe." },
        { hook: "LR6 SO4 (All Else 3)", meaning: "Eye movement CNs = III, IV, VI (Lateral Rectus = VI, Superior Oblique = IV, rest = III)." }
      ],
      etymology: [
        { term: "Lemniscus", root: "Gr. lemniskos = ribbon", sense: "Ribbon-like bundle of ascending DC-ML sensory axons in the brainstem." },
        { term: "Substantia nigra", root: "L. black substance", sense: "Dark midbrain nucleus pigmented by neuromelanin (depigmented in Parkinson's)." },
        { term: "Ganglion vs. Nucleus", root: "Gr. knot vs. L. kernel", sense: "Cell-body cluster in PNS = ganglion; in CNS = nucleus." }
      ],
      traps: [
        "Olfaction (smell) is the ONLY sensory pathway that bypasses the thalamus before reaching cortex.",
        "Muscle spindle = muscle length/proprioception (Midterm Q20); Pacinian corpuscle = vibration; Merkel disk = fine touch.",
        "CSF is PRODUCED by choroid plexus and REABSORBED by arachnoid granulations into superior sagittal sinus."
      ]
    }
  },

  "05": {
    diagram: {
      title: "Synovial Joint & Long Bone Structural Map",
      subtitle: "Pin-drop the key joint cavity linings, epiphyseal growth zone, and muscle wrapping layers.",
      svgBody: `
        <rect x="20" y="20" width="290" height="230" rx="12" fill="var(--surface-subtle)" stroke="var(--border-strong)" stroke-width="1.2"/>
        <text x="165" y="42" text-anchor="middle" fill="var(--ink-muted)" font-size="10.5" font-weight="700">SYNOVIAL JOINT &amp; LONG BONE</text>
        <path d="M126 56 L204 56 L204 92 C204 112 184 118 165 118 C146 118 126 112 126 92 Z" fill="var(--surface-elevated)" stroke="var(--ink-secondary)" stroke-width="1.6"/>
        <line x1="128" y1="80" x2="202" y2="80" stroke="var(--ochre)" stroke-width="3" stroke-dasharray="5,3"/>
        <path d="M132 108 Q165 126 198 108" fill="none" stroke="var(--teal-dark)" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M132 152 Q165 134 198 152" fill="none" stroke="var(--teal-dark)" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M126 226 L126 164 C126 146 146 140 165 140 C184 140 204 146 204 164 L204 226 Z" fill="var(--surface-elevated)" stroke="var(--ink-secondary)" stroke-width="1.6"/>
        <rect x="148" y="176" width="34" height="44" rx="5" fill="var(--crimson-soft)" stroke="var(--crimson)" stroke-width="1.2"/>
        <path d="M112 96 C98 120 98 144 112 168 M218 96 C232 120 232 144 218 168" fill="none" stroke="var(--sage)" stroke-width="2.2"/>
        <path d="M104 92 C86 120 86 144 104 172 M226 92 C244 120 244 144 226 172" fill="none" stroke="var(--ink-muted)" stroke-width="2"/>

        <rect x="330" y="20" width="290" height="230" rx="12" fill="var(--surface-subtle)" stroke="var(--border-strong)" stroke-width="1.2"/>
        <text x="475" y="42" text-anchor="middle" fill="var(--ink-muted)" font-size="10.5" font-weight="700">MUSCLE &amp; FASCIA LAYERS</text>
        <circle cx="475" cy="142" r="76" fill="var(--teal-soft)" stroke="var(--teal)" stroke-width="2"/>
        <circle cx="475" cy="142" r="54" fill="var(--surface-elevated)" stroke="var(--ochre)" stroke-width="1.8"/>
        <circle cx="475" cy="142" r="32" fill="var(--sage-soft)" stroke="var(--sage)" stroke-width="1.6"/>
        <circle cx="475" cy="142" r="12" fill="var(--crimson-soft)" stroke="var(--crimson)" stroke-width="1.4"/>
      `,
      pins: [
        { id: "p1", x: 165, y: 80, label: "Epiphyseal Plate", detail: "Transverse hyaline cartilage growth zone elongating long bones via endochondral ossification (childhood injury stunts growth).", cite: "S05 p.11, 17", slide: 11 },
        { id: "p2", x: 165, y: 115, label: "Articular Hyaline Cartilage", detail: "Smooth shock-absorbing coat on bone ends — NOT covered by synovial membrane!", cite: "S05 p.23", slide: 23 },
        { id: "p3", x: 108, y: 132, label: "Synovial Membrane", detail: "Lines inner capsule (sparing articular cartilage & menisci); secretes hyaluronic acid-rich synovial fluid; inflamed in rheumatoid arthritis.", cite: "S05 p.23–24", slide: 23 },
        { id: "p4", x: 165, y: 198, label: "Medullary Cavity", detail: "Central marrow space inside the long-bone diaphysis surrounded by compact & trabecular bone.", cite: "S05 p.10", slide: 10 },
        { id: "p5", x: 475, y: 74, label: "Deep Fascia", detail: "Dense fibrous sheet forming intermuscular septa & retinacula (ABSENT in face except lower jaw & anterior abdominal wall).", cite: "S05 p.34–36", slide: 35 },
        { id: "p6", x: 475, y: 142, label: "Endomysium (Muscle Fiber)", detail: "Innermost wrapping around a single multi-nucleated skeletal muscle fiber (fascicle = perimysium; whole muscle = epimysium).", cite: "S05 p.27", slide: 27 }
      ]
    },
    matrix: {
      title: "Three Types of Cartilage",
      columns: ["Hyaline Cartilage", "Elastic Cartilage", "Fibrocartilage"],
      rows: [
        { feature: "Key Matrix Feature", values: ["Smooth glassy matrix + collagen + aggrecan", "Abundant elastic fibers (flexible recoil)", "Dense parallel collagen bundles"] },
        { feature: "Primary Function", values: ["Low-friction articulation & bone elongation", "Maintains shape while bending freely", "Resists heavy compression & shear stress"] },
        { feature: "High-Yield Locations", values: ["Articular ends, costal, trachea/bronchi, epiphyseal plate", "Epiglottis & external ear (auricle)", "IV discs (annulus fibrosus), menisci, pubic symphysis, labrum"] }
      ],
      sortClues: [
        { clue: "Forms the intervertebral disc annulus fibrosus, knee menisci, and glenoid labrum", col: 2 },
        { clue: "Forms the epiglottis and external ear", col: 1 },
        { clue: "Covers articular bone surfaces and forms the childhood epiphyseal growth plate", col: 0 },
        { clue: "Provides maximum tensile & compressive strength in slightly movable symphyses", col: 2 }
      ]
    },
    lesions: [
      {
        title: "Anterior Glenohumeral (Shoulder) Dislocation",
        trigger: "Fall on outstretched arm or extreme sporting arm swing",
        steps: [
          "The shoulder joint sacrifices bony depth for wide mobility (shallow glenoid cavity).",
          "Humeral head pops anteriorly out of the glenoid cavity.",
          "Rounded deltoid contour flattens and the acromion becomes sharply prominent."
        ],
        outcome: "Flattened shoulder contour + risk of clavicle fracture or nerve traction (S05 p.25).",
        cite: "S05 p.25", slide: 25
      },
      {
        title: "Retinaculum Tunnel Swelling (e.g., Wrist)",
        trigger: "Repetitive friction/microtrauma inflames tendon sheaths beneath a deep-fascial retinaculum",
        steps: [
          "A retinaculum is a tough, unyielding band of deep fascia preventing tendon bowstringing.",
          "Inflammation swells the synovial tendon sheaths inside this tight compartment.",
          "Elevated pressure compresses adjacent tendons and peripheral nerves."
        ],
        outcome: "Nerve compression symptoms & pain with tendon movement (S05 p.36).",
        cite: "S05 p.36", slide: 36
      }
    ],
    vault: {
      mnemonics: [
        { hook: "Endo → Peri → Epi", meaning: "Inside-out muscle wrappings: Endomysium (fiber) → Perimysium (fascicle) → Epimysium (whole muscle)." },
        { hook: "Femoral = Front, Obturator = Adduct", meaning: "Anterior thigh (knee extensors) = Femoral nerve; Medial thigh (hip adductors) = Obturator nerve." },
        { hook: "E-E = Elastic", meaning: "Elastic cartilage = Epiglottis & External ear." }
      ],
      etymology: [
        { term: "Retinaculum", root: "L. retinere = to hold back / retain", sense: "Deep fascial strap retaining tendons so they don't bowstring." },
        { term: "Sesamoid", root: "Gr. sesame-seed shaped", sense: "Bone embedded inside a tendon (patella) to alter pull angle." },
        { term: "Bursa", root: "L. purse / bag", sense: "Thin synovial lubricant sac reducing friction between bone, tendon & muscle." }
      ],
      traps: [
        "Classic Trap (PP 22-23 Q16): The CLAVICLE is a LONG bone, NOT a flat bone!",
        "Synovial membrane does NOT cover articular cartilage or knee menisci (S05 p.23).",
        "Deep fascia is ABSENT in the face (except lower jaw) and anterior abdominal wall (S05 p.35)."
      ]
    }
  },

  "06": {
    diagram: {
      title: "Liver Dual Blood Supply & 3 Portosystemic Shunts",
      subtitle: "Pin-drop the liver's 75%/25% inflows and the 3 collateral shunts dilated in portal hypertension.",
      svgBody: `
        <path d="M235 66 L395 66 C418 66 420 118 360 132 L255 138 C222 138 214 96 235 66 Z" fill="var(--sage-soft)" stroke="var(--sage)" stroke-width="2"/>
        <text x="316" y="106" text-anchor="middle" fill="var(--ink)" font-size="12" font-weight="700">LIVER (Sinusoids)</text>
        <line x1="316" y1="24" x2="316" y2="66" stroke="var(--teal)" stroke-width="4"/>
        <text x="366" y="40" fill="var(--ink-muted)" font-size="10">Hepatic vv. → IVC</text>
        <path d="M274 226 L274 138" stroke="var(--teal-dark)" stroke-width="5"/>
        <text x="274" y="244" text-anchor="middle" fill="var(--teal-dark)" font-size="10" font-weight="700">Portal Vein (~75%)</text>
        <path d="M356 226 L356 134" stroke="var(--crimson)" stroke-width="3.2"/>
        <text x="356" y="244" text-anchor="middle" fill="var(--crimson)" font-size="10" font-weight="700">Hepatic Art. (~25%)</text>
        <rect x="24" y="34" width="166" height="54" rx="9" fill="var(--crimson-soft)" stroke="var(--crimson)" stroke-width="1.4"/>
        <text x="107" y="58" text-anchor="middle" fill="var(--ink)" font-size="10.5" font-weight="700">1. Lower Esophagus</text>
        <text x="107" y="74" text-anchor="middle" fill="var(--ink-secondary)" font-size="9.5">Left gastric ↔ Esophageal</text>
        <rect x="24" y="106" width="166" height="54" rx="9" fill="var(--ochre-soft)" stroke="var(--ochre)" stroke-width="1.4"/>
        <text x="107" y="130" text-anchor="middle" fill="var(--ink)" font-size="10.5" font-weight="700">2. Umbilicus</text>
        <text x="107" y="146" text-anchor="middle" fill="var(--ink-secondary)" font-size="9.5">Paraumbilical ↔ Epigastric</text>
        <rect x="24" y="178" width="166" height="54" rx="9" fill="var(--teal-soft)" stroke="var(--teal)" stroke-width="1.4"/>
        <text x="107" y="202" text-anchor="middle" fill="var(--ink)" font-size="10.5" font-weight="700">3. Rectum / Anus</text>
        <text x="107" y="218" text-anchor="middle" fill="var(--ink-secondary)" font-size="9.5">Sup. ↔ Mid/Inf. Rectal</text>
        <rect x="448" y="48" width="170" height="170" rx="12" fill="var(--surface-subtle)" stroke="var(--border-strong)" stroke-width="1.2"/>
        <text x="533" y="72" text-anchor="middle" fill="var(--ink-muted)" font-size="10" font-weight="700">DUODENAL AMPULLA</text>
        <line x1="490" y1="88" x2="533" y2="144" stroke="var(--sage)" stroke-width="2.5"/>
        <line x1="576" y1="144" x2="533" y2="144" stroke="var(--ochre)" stroke-width="2.5"/>
        <circle cx="533" cy="144" r="9" fill="var(--teal-soft)" stroke="var(--teal)" stroke-width="1.8"/>
        <text x="533" y="180" text-anchor="middle" fill="var(--ink-secondary)" font-size="9.5">Bile + Pancreatic Duct</text>
        <text x="533" y="196" text-anchor="middle" fill="var(--ink-muted)" font-size="9">→ Major Duodenal Papilla</text>
      `,
      pins: [
        { id: "p1", x: 274, y: 184, label: "Hepatic Portal Vein (~75%)", detail: "Formed by SMV + splenic vein (IMV joins splenic); delivers nutrient-rich, O2-poor GI blood to liver sinusoids.", cite: "S06 p.31, 33", slide: 31 },
        { id: "p2", x: 356, y: 184, label: "Hepatic Artery (~25%)", detail: "Celiac trunk branch delivering O2-rich arterial blood to hepatocytes.", cite: "S06 p.31", slide: 31 },
        { id: "p3", x: 107, y: 61, label: "Esophageal Varices Shunt", detail: "Portal hypertension forces left gastric blood into esophageal veins → fragile varices prone to severe GI bleeding.", cite: "S06 p.33–34", slide: 34 },
        { id: "p4", x: 107, y: 133, label: "Caput Medusae Shunt", detail: "Dilated paraumbilical veins radiating around the umbilicus in cirrhosis.", cite: "S06 p.34", slide: 34 },
        { id: "p5", x: 107, y: 205, label: "Hemorrhoidal Shunt", detail: "Superior rectal (portal) anastomoses with middle/inferior rectal (systemic) veins → internal/external hemorrhoids.", cite: "S06 p.33, 41", slide: 41 },
        { id: "p6", x: 533, y: 144, label: "Hepatopancreatic Ampulla", detail: "Union of common bile duct + main pancreatic duct opening at the major duodenal papilla (controlled by sphincter of Oddi).", cite: "S06 p.28, 35", slide: 28 }
      ]
    },
    matrix: {
      title: "Duodenum vs. Jejunum vs. Ileum vs. Large Intestine",
      columns: ["Duodenum", "Jejunum", "Ileum", "Large Intestine"],
      rows: [
        { feature: "Key Structural Hallmark", values: ["Brunner's (duodenal) glands", "Dense plicae circulares", "Peyer's patches (MALT)", "Teniae coli, haustra, epiploic tags"] },
        { feature: "Length / Location", values: ["~25 cm; C-curve around pancreas", "~2.5 m; upper left quadrant", "~3 m; lower right → cecum", "Frames abdomen; SMA + IMA"] },
        { feature: "Unique Role", values: ["Receives bile & pancreatic juice", "Peak nutrient absorption", "Immune surveillance + B12/bile", "Water absorption & feces"] }
      ],
      sortClues: [
        { clue: "Identified histologically by submucosal Brunner's (duodenal) glands", col: 0 },
        { clue: "Identified grossly by teniae coli, haustra, and epiploic fat appendages", col: 3 },
        { clue: "Contains abundant aggregated lymphoid nodules (Peyer's patches)", col: 2 },
        { clue: "Occupies the upper left quadrant with tall, closely packed circular folds", col: 1 }
      ]
    },
    lesions: [
      {
        title: "Swallowed Fishbone → Esophageal Lodgment",
        trigger: "Sharp fishbone enters the esophagus during swallowing",
        steps: [
          "The esophagus has three natural anatomical narrowings along its 25 cm course.",
          "(1) Upper: pharyngoesophageal junction; (2) Middle: crossed by aortic arch & left main bronchus.",
          "(3) Lower: esophageal hiatus piercing the diaphragm."
        ],
        outcome: "Impaction at one of the 3 esophageal constrictions (S06 p.4, 13).",
        cite: "S06 p.13", slide: 13
      },
      {
        title: "Liver Cirrhosis → Portal Hypertension Triad",
        trigger: "Fibrotic scarring obstructs sinusoidal flow inside the liver",
        steps: [
          "Back-pressure skyrockets inside the hepatic portal vein and splenic vein.",
          "Blood reverses into 3 portosystemic anastomoses: esophageal, paraumbilical, and rectal veins.",
          "Splenic venous congestion simultaneously enlarges the spleen."
        ],
        outcome: "Esophageal varices, caput medusae, hemorrhoids, and splenomegaly (S06 p.34; PP 22-23 Q42).",
        cite: "S06 p.34", slide: 34
      }
    ],
    vault: {
      mnemonics: [
        { hook: "P-S-S Salivary Ducts", meaning: "Parotid (Serous only, 2nd upper molar); Submandibular (Mixed, beside frenulum); Sublingual (Mostly mucous, 10–12 ducts)." },
        { hook: "2/3 SMA · 1/3 IMA", meaning: "SMA supplies colon up to proximal 2/3 of transverse colon; IMA supplies distal 1/3 to upper rectum." },
        { hook: "Parietal = pH (HCl), Chief = Pepsin", meaning: "Stomach parietal cells secrete HCl; chief cells secrete pepsinogen." }
      ],
      etymology: [
        { term: "Teniae coli", root: "L. taenia = ribbon / tape", sense: "Three longitudinal smooth muscle ribbons puckering the colon into haustra." },
        { term: "Haustra", root: "L. haustrum = water-drawing bucket", sense: "Segmented pouches along the large intestine wall." },
        { term: "Frenulum", root: "L. little bridle", sense: "Midline mucosal fold anchoring the tongue floor (submandibular ducts open lateral to it)." }
      ],
      traps: [
        "Filiform papillae are the most abundant tongue papillae — but they have NO taste buds!",
        "Internal anal sphincter = involuntary SMOOTH muscle; External anal sphincter = voluntary SKELETAL muscle.",
        "Stomach has an extra INNER OBLIQUE muscle layer (3 muscularis layers total) for churning chyme."
      ]
    }
  },

  "07": {
    diagram: {
      title: "Renal Vascular Asymmetry, Kidney Layers & Inguinal Canal",
      subtitle: "Pin-drop why left varicocele occurs, the floating kidney layer, and the inguinal rings.",
      svgBody: `
        <rect x="20" y="20" width="295" height="230" rx="12" fill="var(--surface-subtle)" stroke="var(--border-strong)" stroke-width="1.2"/>
        <text x="167" y="42" text-anchor="middle" fill="var(--ink-muted)" font-size="10.5" font-weight="700">RENAL &amp; GONADAL VEINS</text>
        <rect x="132" y="54" width="20" height="176" rx="4" fill="var(--teal-soft)" stroke="var(--teal)" stroke-width="1.6"/>
        <text x="142" y="146" text-anchor="middle" fill="var(--teal-dark)" font-size="9" font-weight="700" transform="rotate(-90 142 146)">IVC</text>
        <rect x="166" y="54" width="20" height="176" rx="4" fill="var(--crimson-soft)" stroke="var(--crimson)" stroke-width="1.6"/>
        <text x="176" y="146" text-anchor="middle" fill="var(--crimson)" font-size="9" font-weight="700" transform="rotate(-90 176 146)">AORTA</text>
        <ellipse cx="78" cy="126" rx="30" ry="44" fill="var(--surface-elevated)" stroke="var(--ochre)" stroke-width="2.2"/>
        <ellipse cx="256" cy="112" rx="30" ry="44" fill="var(--surface-elevated)" stroke="var(--ochre)" stroke-width="2.2"/>
        <line x1="152" y1="112" x2="226" y2="112" stroke="var(--teal-dark)" stroke-width="4"/>
        <line x1="212" y1="112" x2="212" y2="218" stroke="var(--crimson)" stroke-width="3"/>
        <line x1="132" y1="146" x2="104" y2="218" stroke="var(--sage)" stroke-width="2.4"/>
        <text x="78" y="186" text-anchor="middle" fill="var(--ink-muted)" font-size="9">R (Lower)</text>
        <text x="256" y="172" text-anchor="middle" fill="var(--ink-muted)" font-size="9">L (Higher)</text>

        <rect x="335" y="20" width="285" height="230" rx="12" fill="var(--surface-subtle)" stroke="var(--border-strong)" stroke-width="1.2"/>
        <text x="477" y="42" text-anchor="middle" fill="var(--ink-muted)" font-size="10.5" font-weight="700">INGUINAL CANAL &amp; PELVIS</text>
        <line x1="378" y1="78" x2="564" y2="136" stroke="var(--ochre)" stroke-width="12" stroke-linecap="round" opacity="0.28"/>
        <circle cx="386" cy="80" r="11" fill="var(--teal-soft)" stroke="var(--teal)" stroke-width="1.8"/>
        <circle cx="556" cy="134" r="11" fill="var(--sage-soft)" stroke="var(--sage)" stroke-width="1.8"/>
        <text x="472" y="94" text-anchor="middle" fill="var(--ink-secondary)" font-size="9.5">Inguinal Canal (3–4 cm)</text>
        <rect x="362" y="170" width="232" height="58" rx="9" fill="var(--surface-elevated)" stroke="var(--border-strong)" stroke-width="1.3"/>
        <text x="478" y="194" text-anchor="middle" fill="var(--ink)" font-size="10.5" font-weight="700">Rectouterine Pouch (Douglas)</text>
        <text x="478" y="212" text-anchor="middle" fill="var(--ink-muted)" font-size="9.5">Lowest pelvic point → Post. vaginal fornix</text>
      `,
      pins: [
        { id: "p1", x: 78, y: 88, label: "Perirenal Fat Capsule", detail: "Cushions the retroperitoneal kidney inside renal fascia; severe weight loss depletes it → floating kidney (S07 p.8).", cite: "S07 p.8", slide: 8 },
        { id: "p2", x: 176, y: 112, label: "Left Renal Vein Crossing Aorta", detail: "Crosses anterior to abdominal aorta beneath proximal SMA (SMA aneurysm compresses it → nutcracker effect).", cite: "S07 p.9", slide: 9 },
        { id: "p3", x: 212, y: 158, label: "Left Gonadal Vein (90° Entry)", detail: "Enters left renal vein at a right angle → higher resistance → left-sided varicocele (PP 22-23 Q54).", cite: "S07 p.11", slide: 11 },
        { id: "p4", x: 386, y: 80, label: "Deep Inguinal Ring", detail: "Opening in transversalis fascia (which gives rise to internal spermatic fascia).", cite: "S07 p.29, 31", slide: 31 },
        { id: "p5", x: 556, y: 134, label: "Superficial Inguinal Ring", detail: "Opening in external oblique aponeurosis (which gives rise to external spermatic fascia).", cite: "S07 p.29, 31", slide: 31 },
        { id: "p6", x: 478, y: 198, label: "Rectouterine Pouch (Douglas)", detail: "Lowest peritoneal recess in female pelvis between rectum & uterus; fluid sampled via posterior vaginal fornix.", cite: "S07 p.24, 42", slide: 24 }
      ]
    },
    matrix: {
      title: "Male vs. Female Pelvic & Urethral Anatomy",
      columns: ["Male Pelvis / Tract", "Female Pelvis / Tract"],
      rows: [
        { feature: "Peritoneal Pouches", values: ["1 pouch: Rectovesical pouch", "2 pouches: Vesicouterine & Rectouterine (Douglas)"] },
        { feature: "Urethra Length & UTI Risk", values: ["Long (~20 cm: prostatic, membranous, penile)", "Short (~4 cm) → higher UTI incidence"] },
        { feature: "Peritoneal Cavity Access", values: ["Closed serous sac", "Open via uterine tube → salpingitis can cause peritonitis"] },
        { feature: "Primary Gonad Artery", values: ["Testicular a. (directly from abdominal aorta)", "Ovarian a. (in suspensory lig., from abdominal aorta)"] }
      ],
      sortClues: [
        { clue: "Contains the lowest pelvic peritoneal recess accessible via the posterior vaginal fornix", col: 1 },
        { clue: "Has a single rectovesical pouch between rectum and urinary bladder", col: 0 },
        { clue: "Urethra passes through the prostate gland and corpus spongiosum", col: 0 },
        { clue: "Short (~4 cm) urethra predisposing to ascending urinary tract infections", col: 1 }
      ]
    },
    lesions: [
      {
        title: "Kidney Stone Impaction → Hydronephrosis",
        trigger: "Renal calculus travels down the retroperitoneal ureter",
        steps: [
          "Ureter has 3 anatomical narrowings: (1) ureteropelvic junction, (2) pelvic brim (crossing external iliac vessels), (3) ureterovesical junction.",
          "Stone lodges at a narrowing, blocking urine outflow.",
          "Back-pressure distends the renal pelvis and calyces (hydronephrosis)."
        ],
        outcome: "Severe flank colic & hydronephrosis (S07 p.17).",
        cite: "S07 p.17", slide: 17
      },
      {
        title: "Salpingitis → Peritonitis & Ectopic Pregnancy Bleeding",
        trigger: "Ascending infection or tubal implantation in the uterine tube",
        steps: [
          "The distal fimbriated end of the uterine tube opens directly into the peritoneal cavity.",
          "Inflammation (salpingitis) spreads directly into the peritoneum → peritonitis.",
          "Dual arterial supply (ovarian + uterine arteries) causes massive hemorrhage if an ectopic pregnancy ruptures."
        ],
        outcome: "Peritonitis from tubal infection; severe bleeding in ectopic pregnancy (S07 p.41, 44, 48).",
        cite: "S07 p.44", slide: 44
      }
    ],
    vault: {
      mnemonics: [
        { hook: "V-A-U at Renal Hilum", meaning: "Anterior-to-posterior order at renal hilum: Vein → Artery → Ureter (pelvis)." },
        { hook: "E-I-T (Skip Transversus!)", meaning: "External oblique → ext. spermatic fascia; Internal oblique → cremaster; Transversalis fascia → int. spermatic fascia. Transversus abdominis = NONE." },
        { hook: "3 Ureter Narrowings", meaning: "UPJ (top), Pelvic Brim (middle, external iliacs), UVJ (bottom, oblique bladder entry)." }
      ],
      etymology: [
        { term: "Cremaster", root: "Gr. kremaster = suspender", sense: "Muscle continuing from internal oblique that suspends/elevates testis to keep 34–35 °C." },
        { term: "Pampiniform", root: "L. tendril-shaped", sense: "Vine-like venous plexus cooling the testicular artery via countercurrent exchange." },
        { term: "Trigone", root: "Gr. trigonon = triangle", sense: "Smooth triangular bladder base between 2 ureteric orifices and internal urethral orifice (no rugae)." }
      ],
      traps: [
        "Transversus abdominis contributes NO layer to the spermatic cord (S07 p.29)!",
        "Oblique penetration of ureters through the bladder wall acts as a one-way valve preventing urine reflux when bladder distends (S07 p.16).",
        "Ovarian ligament attaches ovary to UTERUS; Suspensory ligament attaches ovary to LATERAL PELVIC WALL and carries ovarian vessels (S07 p.47)."
      ]
    }
  }
};
