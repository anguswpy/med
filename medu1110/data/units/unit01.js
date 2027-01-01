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
      "title": "1. Airway Divisions & Respiratory Defense",
      "cite": "S01 p.4–6",
      "bullets": [
        "Structural split: {{Upper respiratory tract}} (nostrils to pharynx) vs. {{Lower respiratory tract}} (larynx to alveoli).",
        "Functional split: {{Conducting zone}} (nostrils to {{terminal bronchioles}}) vs. {{Respiratory zone}} ({{respiratory bronchioles}}, alveolar ducts, alveolar sacs, alveoli).",
        "{{Respiratory epithelium}} lines most of the conducting zone: {{ciliated columnar cells}} (sweep mucus to pharynx = {{mucociliary clearance}}), {{goblet cells}} (secrete mucus), and {{stem cells}} (regenerate after injury).",
        "Full airway order: nostrils → nasal cavity → pharynx → larynx → trachea → bronchi → bronchioles → {{terminal bronchioles}} → respiratory bronchioles → alveolar ducts → alveolar sacs → alveoli (S01 p.4).",
        "The tract is lined by {{mucosa}} = epithelium (respiratory or olfactory) + loose connective tissue with a vascular network. {{Stem cells}} replace ciliated and goblet cells after injury (S01 p.5–6).",
        "Cold or allergy: allergens and pathogens rapidly increase mucus production → {{rhinitis}} / runny nose ({{rhinorrhea}}). Sputum is mucus carrying trapped particles (S01 p.5, p.10)."
      ],
      "pearl": {
        "title": "Smoking & Ciliary Failure",
        "body": "Smoking impairs {{ciliary beating}} and increases {{goblet cell}} activity, leading to mucus retention, chronic cough, and impaired mucociliary clearance (Midterm Q4; S01 p.6)."
      }
    },
    {
      "title": "2. Nasal Cavity, Olfactory Region & Paranasal Sinuses",
      "cite": "S01 p.7–10",
      "bullets": [
        "Floor of nasal cavity = {{hard palate}} + {{soft palate}}; {{nasal septum}} (bone + cartilage) divides it into 2 cavities.",
        "{{Nasal conchae}} (superior, middle, inferior) create {{air turbulence}} to increase contact time for warming and humidifying air; {{meatuses}} are the passages beneath them.",
        "{{Olfactory epithelium}} occupies only the {{superior roof}} of the nasal cavity (sensory receptors → olfactory nerves → olfactory bulb → olfactory tract; NO goblet cells).",
        "{{Paranasal sinuses}} (frontal, ethmoidal cells, sphenoidal, largest = {{maxillary sinus}} below orbit/above upper jaw) drain into nasal meatuses; functions: lighten skull, increase mucosal surface area, voice resonance.",
        "{{Nostril}}: hairs filter air; bounded by cartilage. {{Choana}}: posterior opening into the nasopharynx; bounded by bone (S01 p.7).",
        "A {{deviated septum}} is common and may cause nasal congestion (S01 p.7).",
        "The cavity has two regions: a large {{respiratory region}} that conditions air and a small superior {{olfactory region}} for smell (S01 p.7, p.9).",
        "{{Anosmia}} = loss of smell: genetic factors, inflammatory disorders or head trauma (S01 p.9).",
        "Sinuses are air-filled outgrowths inside skull bones, lined by respiratory epithelium continuous with the nose. {{Ethmoidal cells}} are fragile and lie near the medial wall of the orbit; the {{sphenoidal sinus}} sits behind the upper nasal cavity (S01 p.10)."
      ],
      "pearl": {
        "title": "Why a Cold Causes Cheek/Forehead Pain & Anosmia",
        "body": "Inflammation thickens the nasal mucosa, blocking sinus drainage into the meatuses ({{sinusitis}} → forehead/cheek pressure) and preventing odorants from reaching the superior olfactory roof (Midterm Q5; S01 p.9–10)."
      }
    },
    {
      "title": "3. Pharynx & Larynx",
      "cite": "S01 p.11–14",
      "bullets": [
        "{{Nasopharynx}} (air only; skull base to soft palate): opening of {{Eustachian (auditory) tube}} and {{pharyngeal tonsil}}.",
        "{{Oropharynx}} (air + food; soft palate to hyoid): {{palatine}} and {{lingual tonsils}}. {{Laryngopharynx}} (air + food; hyoid to cricoid base).",
        "Larynx (C4–C6): 9 cartilages — 3 unpaired ({{thyroid}}, {{cricoid}}, {{epiglottis}}) and 3 paired ({{arytenoid}}, corniculate, cuneiform).",
        "{{Epiglottis}} is {{elastic cartilage}} (most other airway cartilages are hyaline) and covers the laryngeal inlet during swallowing. {{Arytenoid cartilages}} rotate medially to close glottis (phonation) and laterally to open it (breathing).",
        "The pharynx is an {{incomplete muscular tube}} anterior to the vertebral column, continuing down as the esophagus (S01 p.11).",
        "Larynx: a muscular cartilaginous box {{anterior to the laryngopharynx}}, suspended from the {{hyoid bone}}, ending at {{C6}} (S01 p.12–13).",
        "Five laryngeal functions: air passage, keeping food out of the airway, sound, raising {{abdominal pressure}}, and the sneeze and cough reflexes (S01 p.12).",
        "{{True vocal cords}} are paired avascular structures that vibrate as air passes; the false cords lie above them. Laryngeal muscles move the arytenoids (S01 p.12, p.14).",
        "{{Laryngeal prominence}} (Adam’s apple) grows with testosterone at puberty → deeper male voice (S01 p.13).",
        "{{Epiglottitis}} (bacterial infection) is life-threatening because the swollen epiglottis can block the airway (S01 p.13)."
      ],
      "pearl": {
        "title": "Emergency Cricothyroidotomy",
        "body": "In total upper airway obstruction, an emergency opening is made through the {{cricothyroid membrane/ligament}}, located immediately {{inferior to the thyroid cartilage}} and superior to the cricoid cartilage (S01 p.13; PP 20-21 Q3)."
      }
    },
    {
      "title": "4. Tracheobronchial Tree, Lungs & Pleura",
      "cite": "S01 p.15–21",
      "bullets": [
        "Trachea lies {{anterior to esophagus}} and is held patent by {{C-shaped cartilages}} (posterior muscular wall allows esophageal expansion). {{Carina}} at bifurcation triggers the {{cough reflex}}.",
        "{{Bronchioles}} have {{no cartilage}}; {{smooth muscle}} maintains patency (spasm closes airways in asthma). Alveoli are lined by {{surfactant}} to prevent collapse; alveolar wall destruction causes {{emphysema}}.",
        "Lungs have dual blood supply: {{pulmonary circulation}} (gas exchange) and {{bronchial circulation}} (nourishes bronchi, lung tissue, visceral pleura).",
        "{{Pleural cavity}} lies between {{visceral pleura}} (on lung) and {{parietal pleura}} (on inner thoracic wall); each lung has its own sac. Lowest recess = {{costodiaphragmatic recess}} (fluid pools here when standing; site for thoracentesis).",
        "Branching: {{main (primary)}} → {{lobar (secondary)}} → {{segmental (tertiary)}} bronchi → bronchioles → terminal bronchioles. Three lobar bronchi on the right, two on the left (S01 p.15)."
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
      },
      "pearl": {
        "title": "Root of Neck Trauma → Pneumothorax",
        "body": "The {{apex of each lung}} projects ~1 inch above the medial third of the clavicle into the root of the neck, so a deep neck stab can puncture the pleura and collapse that lung (S01 p.19; PP 23-24 Q6)."
      }
    },
    {
      "title": "5. Airway Wall Changes & Alveolar Circulation",
      "cite": "S01 p.16–18",
      "bullets": [
        "Cartilage becomes {{plate-like in segmental bronchi}} and disappears in bronchioles; goblet cells disappear in the smaller bronchioles (S01 p.16).",
        "Epithelium gets progressively thinner, so gas diffuses easily in the respiratory zone (S01 p.16).",
        "Lining from top to bottom: {{pseudostratified ciliated columnar}} (trachea, bronchi) → {{simple cuboidal}} (terminal bronchioles) → {{simple squamous}} (alveoli). Smooth muscle stops after the terminal bronchioles, and {{alveolar macrophages}} clear debris (S01 p.17).",
        "{{Pulmonary artery}} carries deoxygenated blood from the right ventricle → {{pulmonary capillaries}} wrap the alveoli → {{pulmonary veins}} carry oxygenated blood to the left atrium (S01 p.18).",
        "{{Elastic fibers}} around alveoli allow expansion in inspiration and recoil in expiration (S01 p.18)."
      ]
    },
    {
      "title": "6. Lung Surfaces, Hilum & Pleural Reflections",
      "cite": "S01 p.19–21",
      "bullets": [
        "{{Base}} rests on the diaphragm; the apex rises about 1 inch above the medial third of the clavicle. The left lung also carries a deep {{cardiac impression}} (S01 p.19–20).",
        "{{Hilum}}: where bronchi, pulmonary vessels and lymphatics enter and leave. Bound together by pleura, they form the {{root of the lung}} (S01 p.20).",
        "Visceral and parietal pleura are {{continuous at the hilum}}; pleural fluid is the lubricant between them (S01 p.21).",
        "The lung enters the {{costodiaphragmatic recess}} only in forced inspiration (S01 p.21).",
        "{{Pleuritis}} → excess fluid = {{pleural effusion}}, which limits lung expansion. {{Thoracentesis}} drains it from the recess (S01 p.21)."
      ],
      "pearl": {
        "title": "One Lung Down",
        "body": "Each lung has a {{separate pleural sac}}, so if one lung collapses the other is not affected (S01 p.21)."
      }
    },
    {
      "title": "7. Reading a Chest X-Ray",
      "cite": "S01 p.22–23",
      "bullets": [
        "Find in order: {{trachea}} → {{carina}} → right and left main bronchi → both lungs → {{minor (horizontal) fissure}}, seen only on the right (S01 p.22–23).",
        "Describe findings by {{upper, mid and lower zones}} on each side. Zones are X-ray areas, not lobes (S01 p.23)."
      ]
    },
    {
      "title": "8. Muscles of Inspiration & Expiration",
      "cite": "S01 p.24",
      "bullets": [
        "Quiet inspiration (active): {{diaphragm}} (flattens when contracting; supplied by {{phrenic nerve}}) + {{external intercostals}} (elevate ribs). Quiet expiration is passive elastic recoil.",
        "Forced inspiration: {{scalenes}} and {{sternocleidomastoid}} elevate upper ribs/sternum.",
        "Forced expiration: {{internal intercostals}} (depress ribs) and {{abdominal muscles}} (rectus abdominis, internal/external obliques, transversus abdominis)."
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
