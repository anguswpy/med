window.MEDU = window.MEDU || { units: {}, mcqs: [], pathways: [], saqs: [] };
export const UNIT = {
  "id": "01",
  "shortTitle": "Respiratory",
  "title": "Respiratory System: Lung and Breathing",
  "subtitle": "25 Slides + Practical Checklist",
  "primarySource": "01 Slides (25p) + 2025 PP (63 MCQs)",
  "examWeight": "High (~14%)",
  "tagline": "Airway divisions, mucociliary clearance, larynx, lung fissures, pleura, and breathing muscles.",
  "examRadar": {
    "patterns": [
      "Pleural cavity & costodiaphragmatic recess: hemothorax/pneumothorax accumulates between visceral and parietal pleurae; fluid pools in costodiaphragmatic recess when standing (Midterm Q8; PP 16-17 Q29, 21-22 Q2).",
      "Right vs. Left lung & main bronchus: right main bronchus is shorter, wider, more vertical (foreign body aspiration); right middle lobe sits anteriorly between horizontal & oblique fissures (Midterm Q7, Q9; PP 18-19 Q4, 24-25 Q2).",
      "Conducting vs. Respiratory zone transition: bronchioles lose cartilage (smooth muscle maintains patency -> bronchospasm); respiratory bronchioles start gas exchange (Midterm Q6; PP 20-21 Q5, 24-25 MT Q6).",
      "Larynx & phonation: arytenoid cartilages rotate to open/close glottis; epiglottis is elastic cartilage; cricothyroid membrane lies immediately inferior to thyroid cartilage (PP 13-14 Q28, 20-21 Q3)."
    ],
    "cutWatch": "Detailed bronchial histology and thoracentesis/accessory-muscle mechanics are marked \"[taught in MED2/MED3]\" on Slides 16, 21, 24 — focus on gross relations and muscle roles listed on Slide 24."
  },
  "schematicTitle": "Airway Division: Structural vs. Functional Zones",
  "schematicSvg": "<svg viewBox=\"0 0 640 160\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Respiratory Divisions\">\n    <rect x=\"12\" y=\"14\" width=\"210\" height=\"58\" rx=\"8\" fill=\"var(--teal-soft)\" stroke=\"var(--teal)\" stroke-width=\"1.5\"/>\n    <text x=\"117\" y=\"38\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"13\" fill=\"var(--teal-dark)\">Upper Respiratory Tract</text>\n    <text x=\"117\" y=\"56\" text-anchor=\"middle\" font-size=\"11.5\" fill=\"var(--ink-secondary)\">Nostrils → Nasal cavity → Pharynx</text>\n    <rect x=\"234\" y=\"14\" width=\"394\" height=\"58\" rx=\"8\" fill=\"var(--surface-subtle)\" stroke=\"var(--teal)\" stroke-width=\"1.5\"/>\n    <text x=\"431\" y=\"38\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"13\" fill=\"var(--teal-dark)\">Lower Respiratory Tract</text>\n    <text x=\"431\" y=\"56\" text-anchor=\"middle\" font-size=\"11.5\" fill=\"var(--ink-secondary)\">Larynx → Trachea → Bronchi → Bronchioles → Alveoli</text>\n    <rect x=\"12\" y=\"88\" width=\"420\" height=\"58\" rx=\"8\" fill=\"var(--ochre-soft)\" stroke=\"var(--ochre)\" stroke-width=\"1.5\"/>\n    <text x=\"222\" y=\"112\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"13\" fill=\"var(--ochre)\">Conducting Zone (No Gas Exchange)</text>\n    <text x=\"222\" y=\"130\" text-anchor=\"middle\" font-size=\"11.5\" fill=\"var(--ink-secondary)\">Nostrils → ... → Terminal Bronchioles (Cartilage ends before bronchioles)</text>\n    <rect x=\"444\" y=\"88\" width=\"184\" height=\"58\" rx=\"8\" fill=\"var(--sage-soft)\" stroke=\"var(--sage)\" stroke-width=\"1.5\"/>\n    <text x=\"536\" y=\"112\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"13\" fill=\"var(--sage)\">Respiratory Zone</text>\n    <text x=\"536\" y=\"130\" text-anchor=\"middle\" font-size=\"11.5\" fill=\"var(--ink-secondary)\">Resp. bronchioles → Alveoli</text>\n  </svg>",
  "sections": [
    {
      "title": "1. The Airway from Nose to Alveoli & Its Lining",
      "cite": "S01 p.4–6",
      "intro": "Start with the whole route. Every later section zooms in on one part of it.",
      "heads": {
        "0": "The route",
        "3": "The lining"
      },
      "bullets": [
        "Full airway order: nostrils → nasal cavity → pharynx → larynx → trachea → bronchi → bronchioles → {{terminal bronchioles}} → respiratory bronchioles → alveolar ducts → alveolar sacs → alveoli (S01 p.4).",
        "Structural split: {{Upper respiratory tract}} (nostrils to pharynx) vs. {{Lower respiratory tract}} (larynx to alveoli).",
        "Functional split: {{Conducting zone}} (nostrils to {{terminal bronchioles}}) vs. {{Respiratory zone}} ({{respiratory bronchioles}}, alveolar ducts, alveolar sacs, alveoli).",
        "The tract is lined by {{mucosa}} = epithelium (respiratory or olfactory) + loose connective tissue with a vascular network. {{Respiratory epithelium}} lines most of the conducting zone (S01 p.5–6).",
        "Its three cell types: {{ciliated columnar cells}} sweep mucus to the pharynx ({{mucociliary clearance}}), {{goblet cells}} secrete mucus, and {{stem cells}} replace both after injury (S01 p.5–6).",
        "Cold or allergy: allergens and pathogens rapidly increase mucus production → {{rhinitis}} / runny nose ({{rhinorrhea}}). Sputum is mucus carrying trapped particles (S01 p.5, p.10)."
      ],
      "pearl": {
        "title": "Smoking & Ciliary Failure",
        "body": "Smoking impairs {{ciliary beating}} and increases {{goblet cell}} activity, leading to mucus retention, chronic cough, and impaired mucociliary clearance (Midterm Q4; S01 p.6)."
      }
    },
    {
      "title": "2. Nose & Paranasal Sinuses",
      "cite": "S01 p.7–10",
      "intro": "Air enters here first, so this part filters, warms and humidifies it before it goes deeper.",
      "heads": {
        "0": "Shape of the cavity",
        "3": "Two regions",
        "7": "Sinuses"
      },
      "bullets": [
        "{{Nostril}}: hairs filter air; bounded by cartilage. {{Choana}}: posterior opening into the nasopharynx; bounded by bone (S01 p.7).",
        "Floor of nasal cavity = {{hard palate}} + {{soft palate}}; {{nasal septum}} (bone + cartilage) divides it into 2 cavities.",
        "A {{deviated septum}} is common and may cause nasal congestion (S01 p.7).",
        "The cavity has two regions: a large {{respiratory region}} that conditions air and a small superior {{olfactory region}} for smell (S01 p.7, p.9).",
        "{{Nasal conchae}} (superior, middle, inferior) create {{air turbulence}} to increase contact time for warming and humidifying air; {{meatuses}} are the passages beneath them.",
        "{{Olfactory epithelium}} occupies only the {{superior roof}} of the nasal cavity (sensory receptors → olfactory nerves → olfactory bulb → olfactory tract; NO goblet cells).",
        "{{Anosmia}} = loss of smell: genetic factors, inflammatory disorders or head trauma (S01 p.9).",
        "{{Paranasal sinuses}} are air-filled outgrowths inside skull bones, lined by respiratory epithelium continuous with the nose. They drain into the nasal meatuses (S01 p.10).",
        "The four: {{frontal}}; {{ethmoidal cells}} (fragile, near the medial wall of the orbit); {{sphenoidal sinus}} (behind the upper nasal cavity); and the largest, the {{maxillary sinus}} (below the orbit, above the upper jaw) (S01 p.10).",
        "Functions: lighten the skull, increase mucosal surface area, and add voice resonance."
      ],
      "pearl": {
        "title": "Why a Cold Causes Cheek/Forehead Pain & Anosmia",
        "body": "Inflammation thickens the nasal mucosa, blocking sinus drainage into the meatuses ({{sinusitis}} → forehead/cheek pressure) and preventing odorants from reaching the superior olfactory roof (Midterm Q5; S01 p.9–10)."
      }
    },
    {
      "title": "3. Pharynx & Larynx",
      "cite": "S01 p.11–14",
      "intro": "Behind the nose, air and food share one passage. The larynx is where they are separated again.",
      "heads": {
        "0": "Pharynx, top to bottom",
        "3": "Larynx: position and framework",
        "6": "Larynx: jobs"
      },
      "bullets": [
        "The **pharynx** is an {{incomplete muscular tube}} anterior to the vertebral column, continuing down as the esophagus (S01 p.11).",
        "{{Nasopharynx}} (air only; skull base to soft palate): opening of {{Eustachian (auditory) tube}} and {{pharyngeal tonsil}}.",
        "{{Oropharynx}} (air + food; soft palate to hyoid): {{palatine}} and {{lingual tonsils}}. {{Laryngopharynx}} (air + food; hyoid to cricoid base).",
        "Larynx: a muscular cartilaginous box {{anterior to the laryngopharynx}}, at C4–C6, suspended from the {{hyoid bone}} and ending at {{C6}} (S01 p.12–13).",
        "Nine cartilages: 3 unpaired ({{thyroid}}, {{cricoid}}, {{epiglottis}}) and 3 paired ({{arytenoid}}, corniculate, cuneiform).",
        "{{Laryngeal prominence}} (Adam’s apple) grows with testosterone at puberty → deeper male voice (S01 p.13).",
        "Five laryngeal functions: air passage, keeping food out of the airway, sound, raising {{abdominal pressure}}, and the sneeze and cough reflexes (S01 p.12).",
        "{{Epiglottis}} covers the laryngeal inlet during swallowing. It is {{elastic cartilage}}, while most other airway cartilages are hyaline.",
        "{{True vocal cords}} are paired avascular structures that vibrate as air passes; the false cords lie above them (S01 p.12, p.14).",
        "**Laryngeal muscles** move the {{arytenoid cartilages}}: they rotate medially to close the glottis (phonation) and laterally to open it (breathing) (S01 p.12, p.14).",
        "{{Epiglottitis}} (bacterial infection) is life-threatening because the swollen epiglottis can block the airway (S01 p.13)."
      ],
      "pearl": {
        "title": "Emergency Cricothyroidotomy",
        "body": "In total upper airway obstruction, an emergency opening is made through the {{cricothyroid membrane/ligament}}, located immediately {{inferior to the thyroid cartilage}} and superior to the cricoid cartilage (S01 p.13; PP 20-21 Q3)."
      }
    },
    {
      "title": "4. Trachea & Bronchial Tree",
      "cite": "S01 p.15–21",
      "intro": "Below the larynx the airway is for air only. It now branches again and again, and its wall changes as it narrows.",
      "heads": {
        "0": "Trachea",
        "1": "Branching",
        "2": "What holds each part open"
      },
      "bullets": [
        "**Trachea** lies {{anterior to esophagus}} and is held patent by {{C-shaped cartilages}} (posterior muscular wall allows esophageal expansion). {{Carina}} at bifurcation triggers the {{cough reflex}}.",
        "Branching: {{main (primary)}} → {{lobar (secondary)}} → {{segmental (tertiary)}} bronchi → bronchioles → terminal bronchioles. Three lobar bronchi on the right, two on the left (S01 p.15).",
        "Cartilage becomes {{plate-like in segmental bronchi}} and disappears in bronchioles; goblet cells disappear in the smaller bronchioles (S01 p.16).",
        "{{Bronchioles}} have {{no cartilage}}, so {{smooth muscle}} maintains patency. Its spasm closes the airway in asthma."
      ],
      "table": {
        "headers": [
          "Feature",
          "Right Lung / Bronchus",
          "Left Lung / Bronchus"
        ],
        "rows": [
          [
            "Main Bronchus",
            "{{Shorter, wider, more vertical}} (aspiration site)",
            "Longer, narrower, more horizontal"
          ],
          [
            "Lobes & Fissures",
            "{{3 lobes}} (horizontal + oblique fissures)",
            "{{2 lobes}} (oblique fissure only)"
          ],
          [
            "Unique Landmarks",
            "Middle lobe auscultated {{anteriorly/laterally}}",
            "{{Cardiac notch}} and {{lingula}} on superior lobe"
          ]
        ]
      }
    },
    {
      "title": "5. Alveoli & Gas Exchange",
      "cite": "S01 p.15–21",
      "intro": "By the end of the tree the wall is thin enough for gas to cross, which is the purpose of the whole airway.",
      "heads": {
        "0": "A thinner and thinner wall",
        "2": "The alveolus",
        "4": "Two blood supplies"
      },
      "bullets": [
        "Lining from top to bottom: {{pseudostratified ciliated columnar}} (trachea, bronchi) → {{simple cuboidal}} (terminal bronchioles) → {{simple squamous}} (alveoli). Smooth muscle stops after the terminal bronchioles, and {{alveolar macrophages}} clear debris (S01 p.17).",
        "Epithelium **gets progressively thinner**, so gas diffuses easily in the respiratory zone (S01 p.16).",
        "**Alveoli** are lined by {{surfactant}} to prevent collapse; alveolar wall destruction causes {{emphysema}}.",
        "{{Elastic fibers}} around alveoli allow expansion in inspiration and recoil in expiration (S01 p.18).",
        "Lungs have dual blood supply: {{pulmonary circulation}} (gas exchange) and {{bronchial circulation}} (nourishes bronchi, lung tissue, visceral pleura).",
        "{{Pulmonary artery}} carries deoxygenated blood from the right ventricle → {{pulmonary capillaries}} wrap the alveoli → {{pulmonary veins}} carry oxygenated blood to the left atrium (S01 p.18)."
      ]
    },
    {
      "title": "6. Lungs & Pleura",
      "cite": "S01 p.19–21",
      "intro": "Now step back from the airway to the whole lung and the sac around it.",
      "heads": {
        "0": "The lung",
        "2": "The pleura"
      },
      "bullets": [
        "{{Base}} rests on the diaphragm; the apex rises about 1 inch above the medial third of the clavicle. The left lung also carries a deep {{cardiac impression}} (S01 p.19–20).",
        "{{Hilum}}: where bronchi, pulmonary vessels and lymphatics enter and leave. Bound together by pleura, they form the {{root of the lung}} (S01 p.20).",
        "{{Pleural cavity}} lies between {{visceral pleura}} (on lung) and {{parietal pleura}} (on inner thoracic wall). Each lung has its own sac, so if one lung collapses the other is not affected (S01 p.21).",
        "**Visceral and parietal pleura** are {{continuous at the hilum}}; pleural fluid is the lubricant between them (S01 p.21).",
        "The lowest recess is the {{costodiaphragmatic recess}}. The lung enters it only in forced inspiration (S01 p.21).",
        "{{Pleuritis}} → excess fluid = {{pleural effusion}}, which limits lung expansion. When standing, fluid pools in the recess, so {{thoracentesis}} drains it from there (S01 p.21)."
      ],
      "pearl": {
        "title": "Root of Neck Trauma → Pneumothorax",
        "body": "The {{apex of each lung}} projects ~1 inch above the medial third of the clavicle into the root of the neck, so a deep neck stab can puncture the pleura and collapse that lung (S01 p.19; PP 23-24 Q6)."
      }
    },
    {
      "title": "7. Muscles of Breathing",
      "cite": "S01 p.24",
      "intro": "The lung has no muscle that inflates it. The chest wall and diaphragm change its volume instead.",
      "bullets": [
        "Quiet inspiration (active): {{diaphragm}} (flattens when contracting; supplied by {{phrenic nerve}}) + {{external intercostals}} (elevate ribs). Quiet expiration is passive elastic recoil.",
        "Forced inspiration: {{scalenes}} and {{sternocleidomastoid}} elevate upper ribs/sternum.",
        "Forced expiration: {{internal intercostals}} (depress ribs) and {{abdominal muscles}} (rectus abdominis, internal/external obliques, transversus abdominis)."
      ]
    },
    {
      "title": "8. Putting It Together: The Chest X-Ray",
      "cite": "S01 p.22–23",
      "intro": "A chest X-ray shows most of what you have just learned in one picture, so use it to test yourself.",
      "bullets": [
        "Find in order: {{trachea}} → {{carina}} → right and left main bronchi → both lungs → {{minor (horizontal) fissure}}, seen only on the right (S01 p.22–23).",
        "Describe findings by {{upper, mid and lower zones}} on each side. Zones are X-ray areas, not lobes (S01 p.23)."
      ]
    }
  ],
  "matchPairs": [
    {
      "left": "Carina",
      "right": "Lowest tracheal cartilage; highly sensitive cough reflex trigger"
    },
    {
      "left": "Costodiaphragmatic recess",
      "right": "Lowest pleural space where effusion pools when standing"
    },
    {
      "left": "Arytenoid cartilages",
      "right": "Rotate medially/laterally to close or open rima glottidis"
    },
    {
      "left": "Terminal bronchiole",
      "right": "Last segment of conducting zone; supported by smooth muscle, no cartilage"
    },
    {
      "left": "Lingula & cardiac notch",
      "right": "Distinguishing features on superior lobe of left lung"
    },
    {
      "left": "Cricothyroid membrane",
      "right": "Emergency airway site immediately inferior to thyroid cartilage"
    },
    {
      "left": "Phrenic nerve (C3–C5)",
      "right": "Motor innervation of the diaphragm for quiet inspiration"
    }
  ]
};
