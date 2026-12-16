// Unified MEDU1110 Units Index + 2026-27 Enrichments (Outcomes, Practical, Senior Tips, Assist Tools)
import { UNIT as u00 } from './units/unit00.js';
import { UNIT as u01 } from './units/unit01.js';
import { UNIT as u02 } from './units/unit02.js';
import { UNIT as u03 } from './units/unit03.js';
import { UNIT as u04 } from './units/unit04.js';
import { UNIT as u05 } from './units/unit05.js';
import { UNIT as u06 } from './units/unit06.js';
import { UNIT as u07 } from './units/unit07.js';

const ENRICHMENTS = {
  '00': {
    systemId: 'terminology',
    figures: [{ src: './assets/figures/u00_planes.jpg', caption: 'Anatomical Planes & Directional Axes' }],
    learningOutcomes: [
      'Describe spatial orientations, anatomical relations, and planes of sectioning using proper anatomical terms.'
    ],
    seniorTips: [
      'Always assume anatomical position (palms facing anteriorly, thumbs lateral) even if a specimen is supine or prone.',
      'Median (mid-sagittal) divides into equal R/L halves; parasagittal is any parallel off-midline plane.'
    ],
    assistTools: [
      { type: '3d-atlas', label: '3D Anatomical Planes', systemId: 'terminology' },
      { type: '3d-guided', label: 'Guided 3D Walkthrough', systemId: 'terminology' }
    ]
  },
  '01': {
    systemId: 'respiratory',
    simId: 'resp',
    figures: [
      { src: './assets/figures/u01_p15.jpg', caption: 'Tracheobronchial Tree & Lung Lobes' },
      { src: './assets/figures/u01_p21.jpg', caption: 'Pleura & Breathing Mechanics' }
    ],
    learningOutcomes: [
      'Describe structural (upper/lower) and functional (conducting/respiratory) subdivisions of the respiratory tract.',
      'Identify heart/lung/larynx/tracheobronchial features and explain muscular control of breathing.'
    ],
    seniorTips: [
      'Ander’s Practical Tip: Right lung has 3 lobes (superior, middle, inferior) + horizontal & oblique fissures; Left lung has 2 lobes + cardiac notch + lingula.',
      'Right main bronchus is wider, shorter, and more vertical → aspirated foreign bodies lodge here (and enter right inferior lobe when upright).'
    ],
    assistTools: [
      { type: '3d-guided', label: 'Split 3D Specimen', systemId: 'respiratory' },
      { type: 'simulator', label: 'Spirometry & Breathing Sim', simId: 'resp' },
      { type: 'diagram', label: 'Interactive SVG', systemId: 'respiratory' }
    ]
  },
  '02': {
    systemId: 'cardiovascular',
    simId: 'cv',
    figures: [
      { src: './assets/figures/u02_p14.jpg', caption: 'Heart Chambers & Valves' },
      { src: './assets/figures/u02_p22.jpg', caption: 'Major Systemic & Coronary Vessels' }
    ],
    learningOutcomes: [
      'Identify heart chambers, valves, coronary vessels, and major systemic/pulmonary vessels.',
      'Trace blood flow through pulmonary, systemic, and portal/anastomotic circuits.'
    ],
    seniorTips: [
      'Ander’s Practical Tip: Distinguish left vs right ventricle by wall thickness (LV ~3× thicker) and trabeculae carneae; papillary muscles anchor chordae tendineae to AV valves.',
      'Colman ’30: Coronary arteries fill during ventricular diastole when aortic valve cusps close.'
    ],
    assistTools: [
      { type: '3d-guided', label: 'Split 3D Heart', systemId: 'cardiovascular' },
      { type: 'simulator', label: 'Cardiac Cycle, ECG & PV Loop', simId: 'cv' },
      { type: 'simulator', label: 'Hematopoiesis Sim', simId: 'hema' },
      { type: 'diagram', label: 'Interactive SVG', systemId: 'cardiovascular' }
    ]
  },
  '03': {
    systemId: 'lymphatic',
    simId: 'lym',
    figures: [
      { src: './assets/figures/u03_p03.jpg', caption: 'Lymphatic Drainage Territories (Thoracic vs Right Duct)' },
      { src: './assets/figures/u03_p05.jpg', caption: 'Lymph Node & Lymphoid Organs' }
    ],
    learningOutcomes: [
      'Explain why lymph flow is unidirectional and its association with the cardiovascular system.',
      'Describe the location, function, and division of labour of the thoracic duct vs right lymphatic duct, lymph nodes, spleen, thymus, and tonsils.'
    ],
    seniorTips: [
      'Right lymphatic duct drains ONLY right upper limb + right head/neck + right thorax (into right venous angle); Thoracic duct drains everything else (into left venous angle).',
      'Flipped classroom high-yield: Cisterna chyli lies at L1–L2 anterior to vertebral bodies and receives intestinal lacteal lymph.'
    ],
    assistTools: [
      { type: '3d-guided', label: 'Split 3D Lymphatics', systemId: 'lymphatic' },
      { type: 'simulator', label: 'Lymphatic & Immune Sim', simId: 'lym' },
      { type: 'diagram', label: 'Interactive SVG', systemId: 'lymphatic' }
    ]
  },
  '04': {
    systemId: 'nervous',
    simId: 'nerv',
    figures: [
      { src: './assets/figures/u04_p21.jpg', caption: 'Brain Regions, Meninges & CSF' },
      { src: './assets/figures/u04_p33.jpg', caption: 'Spinal Cord, Plexuses & Autonomic Division' }
    ],
    learningOutcomes: [
      'Describe the organization of the brain, spinal cord, meninges, and ventricular/CSF circulation.',
      'Distinguish spinal nerves, dorsal root ganglia, plexuses, sympathetic trunk, and cranial nerves with parasympathetic functions (CN III, VII, IX, X).'
    ],
    seniorTips: [
      'Parasympathetic Cranial Nerves mnemonic: 1973 → CN X (10), IX (9), VII (7), III (3).',
      'Spinal cord ends at L1–L2 (conus medullaris) in adults; lumbar puncture is safely performed at L3–L4 or L4–L5 (supracristal line).'
    ],
    assistTools: [
      { type: '3d-guided', label: 'Split 3D Brain & Nerves', systemId: 'nervous' },
      { type: 'simulator', label: 'Nervous System Sim', simId: 'nerv' },
      { type: 'diagram', label: 'Interactive SVG', systemId: 'nervous' }
    ]
  },
  '05': {
    systemId: 'musculoskeletal',
    simId: 'msk',
    figures: [
      { src: './assets/figures/u05_p11.jpg', caption: 'Axial & Appendicular Skeleton / Joints' },
      { src: './assets/figures/u05_p23.jpg', caption: 'Limb Muscle Compartments & Deep Fascia' }
    ],
    learningOutcomes: [
      'Identify major bones, synovial joint types, and muscle groups of the upper and lower limbs.',
      'Distinguish superficial fascia vs deep fascia/compartments and demonstrate anatomical movements.'
    ],
    seniorTips: [
      'Ander’s Practical Tip: Pronation/supination occurs at the proximal & distal radioulnar joints (radius crosses over ulna), NOT at the humeroulnar hinge.',
      'Rotator cuff (SITS): Supraspinatus, Infraspinatus, Teres minor, Subscapularis — stabilizes the glenohumeral joint.'
    ],
    assistTools: [
      { type: '3d-guided', label: 'Split 3D Skeleton & Muscles', systemId: 'musculoskeletal' },
      { type: 'simulator', label: 'MSK Biomechanics Sim', simId: 'msk' },
      { type: 'diagram', label: 'Interactive SVG', systemId: 'musculoskeletal' }
    ]
  },
  '06': {
    systemId: 'digestive',
    simId: 'gi',
    figures: [
      { src: './assets/figures/u06_p31.jpg', caption: 'GI Tract & Abdominal Regions' },
      { src: './assets/figures/u06_p33.jpg', caption: 'Liver, Biliary Tree & Portal System' }
    ],
    learningOutcomes: [
      'Describe the oral cavity, pharynx, esophagus, stomach, small/large intestine, liver, gallbladder, and pancreas.',
      'Identify abdominal quadrants/nine-region landmarks, GI histological layers, and biliary/portal relations.'
    ],
    seniorTips: [
      'Ander’s Practical Tip: Distinguish large intestine from small intestine by 3 features: taeniae coli, haustra, and epiploic appendages.',
      'Portal triad in hepatoduodenal ligament: Portal vein (posterior), Hepatic artery proper (anterior-left), Common bile duct (anterior-right).'
    ],
    assistTools: [
      { type: '3d-guided', label: 'Split 3D GI & Liver', systemId: 'digestive' },
      { type: 'simulator', label: 'Digestive & Portal Sim', simId: 'gi' },
      { type: 'diagram', label: 'Interactive SVG', systemId: 'digestive' }
    ]
  },
  '07': {
    systemId: 'urogenital',
    simId: 'kidney',
    figures: [
      { src: './assets/figures/u07_p11.jpg', caption: 'Kidney Internal Architecture & Urinary Tract' },
      { src: './assets/figures/u07_p24.jpg', caption: 'Male & Female Pelvic Reproductive Relations' }
    ],
    learningOutcomes: [
      'Identify external and internal features of the kidney, ureters, urinary bladder, and urethra.',
      'Identify male & female reproductive organs, perineum boundaries, testicular descent, and bony pelvis sex differences.'
    ],
    seniorTips: [
      'Water under the bridge: Ureter passes INFERIOR to the uterine artery in females (critical surgical relation during hysterectomy).',
      'Right renal vein is shorter than left renal vein; Left testicular/ovarian vein drains into left renal vein (90° angle → varicocele).'
    ],
    assistTools: [
      { type: '3d-guided', label: 'Split 3D Urogenital', systemId: 'urogenital' },
      { type: 'simulator', label: 'Kidney & Nephron Sim', simId: 'kidney' },
      { type: 'diagram', label: 'Interactive SVG', systemId: 'urogenital' }
    ]
  }
};

const RAW_UNITS = [u00, u01, u02, u03, u04, u05, u06, u07];

export const UNITS = RAW_UNITS.map(u => ({
  ...u,
  ...(ENRICHMENTS[u.id] || {})
}));

export const UNITS_BY_ID = Object.fromEntries(UNITS.map(u => [u.id, u]));
