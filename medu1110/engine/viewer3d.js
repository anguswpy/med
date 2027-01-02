import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { buildSupplementalGroups } from './supplemental-3d.js';

// Found relative to this file, so other courses can open the same body
const HERE = new URL('../', import.meta.url).href;

export const LAYER_DEFS = [
  { id: 'skeleton', label: 'Skeleton', url: HERE + 'assets/models/skeleton.glb?v=2', defaultOn: true },
  { id: 'visceral', label: 'Visceral', url: HERE + 'assets/models/visceral.glb?v=2', defaultOn: true },
  { id: 'cardiovascular', label: 'Cardiovascular', url: HERE + 'assets/models/cardiovascular.glb?v=2', defaultOn: true },
  { id: 'nervous', label: 'Nervous', url: HERE + 'assets/models/nervous.glb?v=2', defaultOn: false },
  { id: 'muscular', label: 'Muscular', url: HERE + 'assets/models/muscular.glb?v=2', defaultOn: false },
  { id: 'joints', label: 'Joints and ligaments', url: HERE + 'assets/models/joints.glb?v=1', defaultOn: false }
];

// Tall phone screens stand further back and sit lower, so the head clears the controls.
function homeViewFor(el) {
  const tall = el?.clientHeight > 600 && el.clientWidth / el.clientHeight < 0.7;
  return tall
    ? { pos: new THREE.Vector3(0, 0.29, 3.58), target: new THREE.Vector3(0, 0.25, 0) }
    : { pos: new THREE.Vector3(0, 0.06, 3.1), target: new THREE.Vector3(0, 0.03, 0) };
}

const MALE_REPRO_KEYS = new Set([
  'prostate', 'testis', 'epididymis', 'ductus deferens', 'seminal gland',
  'ejaculatory duct', 'corpus cavernosum of penis', 'corpus spongiosum of penis', 'glans penis'
]);

const JUNK_TEXT_KEYS = new Set([
  'skeletal system', 'visceral systems', 'muscular system',
  'nervous system', 'nervous system & sense organs'
]);

const LAYER_TO_SUBS = {
  skeleton: ['skel_skull', 'skel_spine', 'skel_thorax', 'skel_upper', 'skel_lower', 'skel_cartilage'],
  muscular: ['musc_head_neck', 'musc_superficial', 'musc_deep_trunk', 'musc_upper_limb', 'musc_lower_limb', 'musc_fascia'],
  nervous: ['nerv_brain', 'nerv_cord', 'nerv_cranial', 'nerv_spinal'],
  cardiovascular: ['heart', 'arteries_major', 'arteries_periph', 'veins_major', 'veins_periph'],
  visceral: ['respiratory', 'digestive', 'uro_urinary', 'uro_repro'],
  joints: ['joint_trunk', 'joint_upper', 'joint_lower', 'joint_capsule']
};

// Sheets that wrap the muscles. Off until asked for, because they hide everything beneath them.
const WRAP_RE = /fascia(?!e)/;
const OPTIONAL_SUBS = new Set(['musc_fascia', 'joint_capsule']);
const subsOf = (lid) => (LAYER_TO_SUBS[lid] || [lid]).filter((s) => !OPTIONAL_SUBS.has(s));
const HOME_LAYERS = ['skeleton', 'visceral', 'cardiovascular'];
// Thin coverings: lit up, they stay see-through so the organ inside still shows
const FILM_RE = /^pleura$|^articular capsules? |fascia(?!e)|omentum/;

function matchesLayerAllow(allowSet, key) {
  if (!allowSet) return true;
  if (!key) return false;
  if (allowSet.has(key)) return true;
  for (const pat of allowSet) {
    if (pat.startsWith('*') && pat.endsWith('*') && key.includes(pat.slice(1, -1))) return true;
  }
  return false;
}

const MAJOR_RE = {
  skeleton: /frontal|parietal|temporal|occipital|sphenoid|ethmoid|maxilla|mandible|zygomatic|nasal|lacrimal|palatine|vomer|concha|hyoid|malleus|incus|stapes|atlas|axis|vertebra|sacrum|coccyx|intervertebral disc|sternum|manubrium|xiphoid|\brib\b|costal cartilage|clavicle|scapula|humerus|radius|ulna|scaphoid|lunate|triquetrum|pisiform|trapezium|trapezoid|capitate|hamate|metacarpal|phalanx|hip bone|ilium|ischium|pubis|pubic symphysis|femur|patella|tibia|fibula|talus|calcaneus|navicular|cuboid|cuneiform|metatarsal|cruciate|collateral ligament of knee|patellar ligament|inguinal ligament|sacrotuberous|sacrospinous|coracoacromial|flexor retinaculum|extensor retinaculum/,
  muscular: /orbicularis|zygomaticus|buccinator|masseter|temporalis|pterygoid|sternocleidomastoid|digastric|mylohyoid|omohyoid|sternohyoid|thyrohyoid|scalene|splenius|platysma|trapezius|latissimus dorsi|rhomboid|levator scapulae|pectoralis major|pectoralis minor|serratus anterior|subclavius|diaphragm|intercostal|rectus abdominis|external oblique|internal oblique|transversus abdominis|quadratus lumborum|erector spinae|iliocostalis|longissimus|spinalis|psoas|iliacus|levator ani|deltoid|supraspinatus|infraspinatus|teres minor|teres major|subscapularis|biceps brachii|brachialis|coracobrachialis|triceps brachii|anconeus|pronator|supinator|brachioradialis|flexor carpi|palmaris longus|flexor digitorum|flexor pollicis|extensor carpi|extensor digitorum|extensor pollicis|abductor pollicis|gluteus maximus|gluteus medius|gluteus minimus|tensor fasciae latae|piriformis|sartorius|rectus femoris|vastus lateralis|vastus medialis|vastus intermedius|pectineus|gracilis|adductor longus|adductor brevis|adductor magnus|biceps femoris|semitendinosus|semimembranosus|tibialis anterior|extensor hallucis|fibularis|gastrocnemius|soleus|popliteus|tibialis posterior|flexor hallucis/,
  cardiovascular: /heart|atrium|auricle|ventricle|papillary|valve|leaflet|coronary|interventricular artery|circumflex artery of heart|cardiac vein|aorta|aortic|brachiocephalic|common carotid|internal carotid|external carotid|facial artery|lingual artery|maxillary artery|superficial temporal|vertebral artery|basilar|cerebral artery|communicating artery|cerebellar artery|subclavian|axillary|brachial|profunda brachii|radial artery|ulnar artery|palmar arch|celiac|coeliac|left gastric|right gastric|gastro-omental|gastroduodenal|splenic|hepatic|cystic artery|mesenteric|colic|sigmoidal|rectal|suprarenal|renal|gonadal|testicular|ovarian|iliac|femoral|profunda femoris|popliteal|tibial|fibular artery|dorsalis pedis|plantar arch|pulmonary trunk|pulmonary artery|pulmonary vein|vena cava|jugular|transverse sinus|sigmoid sinus|superior sagittal sinus|cavernous sinus|cephalic vein|basilic vein|median cubital|azygos|hemiazygos|portal vein|great saphenous|small saphenous/,
  visceral: /nasal|concha|sinus of|pharynx|nasopharynx|oropharynx|laryngopharynx|epiglottis|thyroid cartilage|cricoid|arytenoid|vocal|trachea|carina|bronchus|lung|lobe of|pleura|tongue|palate|uvula|parotid|submandibular|sublingual|oesophagus|esophagus|stomach|duodenum|jejunum|ileum|caecum|cecum|appendix|colon|rectum|anal canal|liver|gallbladder|hepatic duct|cystic duct|bile duct|pancreas|pancreatic duct|thyroid gland|parathyroid|thymus|spleen|suprarenal|adrenal|kidney|renal|ureter|urinary bladder|urethra|prostate|seminal|testis|epididymis|ductus deferens|spermatic cord|penis|uterus|ovary|uterine tube|vagina|clitoris|labium/,
  nervous: /gyrus|sulcus|lobe|cortex|cerebr|corpus callosum|fornix|cingulate|thalamus|hypothalamus|pineal|pituitary|hypophysis|hippocampus|amygdal|caudate|putamen|globus pallidus|internal capsule|midbrain|cerebral peduncle|colliculus|pons|medulla oblongata|olive|pyramid|cerebell|ventricle|spinal cord|cauda equina|conus medullaris|olfactory|optic|chiasm|oculomotor|trochlear|trigeminal|ophthalmic|maxillary nerve|mandibular nerve|abducens|facial nerve|vestibulocochlear|glossopharyngeal|vagus|recurrent laryngeal|accessory nerve|hypoglossal|phrenic|brachial plexus|trunk of brachial|cord of brachial|axillary nerve|musculocutaneous|median nerve|ulnar nerve|radial nerve|intercostal nerve|femoral nerve|saphenous nerve|obturator nerve|lumbosacral|superior gluteal|inferior gluteal|sciatic|tibial nerve|common fibular|deep fibular|superficial fibular|sural|pudendal|sympathetic trunk/
};

function isMajorStructure(key, layerId, lectureKeySet) {
  if (!key) return false;
  if (/fascia|aponeurosis|bursa|fat body|synovial|articular capsule|perforating|nutrient|venous plexus|interosseous ligament|palmar ligament|plantar ligament|annular part|cruciform part/.test(key)) {
    return false;
  }
  if (lectureKeySet?.size && matchesLayerAllow(lectureKeySet, key)) return true;
  const re = MAJOR_RE[layerId];
  return re ? re.test(key) : true;
}

// Discs and the pubic symphysis belong to the skeleton: without them the spine has gaps
const DISC_RE = /^intervertebral disc|^interpubic disc|^pubic symphysis/;
// The model's vertebra of the same region; every other joint part is sorted by where it sits
function classifyJoint(k, mesh) {
  if (/^articular capsule|^frenula|intercostal membrane/.test(k)) return 'joint_capsule';
  const c = new THREE.Box3().setFromObject(mesh).getCenter(new THREE.Vector3()), x = Math.abs(c.x);
  if (c.y < 1.02 && (x > 0.055 || c.y < 0.8)) return x > 0.17 ? 'joint_upper' : 'joint_lower';
  return x > 0.11 || /clavic|humer|scapul|coraco|acromio|glen|labrum/.test(k) ? 'joint_upper' : 'joint_trunk';
}

function classifySubLayer(layerId, k) {
  if (layerId === 'muscular') {
    if (WRAP_RE.test(k)) return 'musc_fascia';
    if (/sternocleidomastoid|tempor(al|oparietal)is|masseter|pterygoid|scalen|hyoid|orbicularis|bucc?inator|zygomatic|frontalis|occipitalis|pharyn|laryn|tongue|glossus|digastric|splenius|longus colli|longus capitis|capitis|(superior|inferior|lateral|medial) rectus|(superior|inferior) oblique|tendinous ring|tarsus|palpebrae|nasalis|supercilii|depressor|levator (anguli|labii|nasolabialis)|procerus|risorius|mentalis|sternothyroid|cricothyroid|arytenoid|palat|stapedi|tympani/.test(k)) return 'musc_head_neck';
    if (/of foot|hallucis|digitorum (longus|brevis)|ankle|popliteal|crural|fasciae latae|plantar|calcaneal|fibular|tibial|femor|glute|patell|sartori/.test(k)) return 'musc_lower_limb';
    if (/hand|carpi|metacarpal|digitorum superficialis|digitorum profundus|extensor indicis/.test(k)) return 'musc_upper_limb';
    if (/fascia lata|intermuscular septum of leg/.test(k)) return 'musc_lower_limb';
    if (/fascia|aponeurosis|retinaculum|pectoralis major|latissimus dorsi|trapezius|rectus abdominis|external (abdominal )?oblique|platysma|linea alba|pyramidalis|inguinal ligament/.test(k)) return 'musc_superficial';
    if (/diaphragm|intercostal|transversus abdominis|internal (abdominal )?oblique|erector|iliocostalis|longissimus|spinales|spinalis|multifidus|rotatores|intertransvers|costarum|subclavius|levator scapulae|psoas|iliacus|quadratus lumborum|levator ani|coccygeus|pubo-analis|anal sphincter|pelvic|perine|serratus|pectoralis minor|rhomboid|subcostal|transversus thoracis/.test(k)) return 'musc_deep_trunk';
    if (/deltoid|supraspinatus|infraspinatus|teres|subscapularis|biceps brachii|bicipito|brachialis|brachial|acromial|triceps|anconeus|pronator|supinator|brachioradialis|carpi|pollicis|digiti|lumbrical|palmar|septum of arm|intertubercular|common flexor|flexor digitorum|extensor digitorum/.test(k)) return 'musc_upper_limb';
    return 'musc_lower_limb';
  }
  if (layerId === 'skeleton') {
    if (/cartilage|costal/.test(k)) return 'skel_cartilage';
    if (/frontal|parietal|temporal|occipital|sphenoid|ethmoid|maxilla|mandible|zygomatic|nasal|lacrimal|palatine|vomer|concha|hyoid|malleus|incus|stapes|cranium|skull/.test(k)) return 'skel_skull';
    if (/sternum|manubrium|xiphoid|rib/.test(k)) return 'skel_thorax';
    if (/incisor|canine|premolar|molar tooth/.test(k)) return 'skel_skull';
    if (/of hand/.test(k)) return 'skel_upper';
    if (/of foot/.test(k)) return 'skel_lower';
    if (/clavicle|scapula|humerus|radius|ulna|carpal|scaphoid|lunate|trapez|triquetrum|pisiform|hamate|capitate|metacarpal/.test(k)) return 'skel_upper';
    if (/hip bone|ilium|ischium|pubis|femur|patella|tibia|fibula|tarsal|calcaneus|talus|navicular|cuboid|cuneiform|metatarsal|phalanx|pelvi/.test(k)) return 'skel_lower';
    return 'skel_spine';
  }
  if (layerId === 'nervous') {
    if (/gyrus|sulcus|cerebell|cortex|lobule|vermis|flocculus|declive|culmen|lingula|choroid|tonsil|parietal lobe|peduncle|corpus callosum|thalamus|hypothalamus|hippocampus|caudate|putamen|globus|midbrain|pons|medulla|ventricle|aqueduct|pituitary|pineal|amygdal|fornix|internal capsule/.test(k)) {
      return 'nerv_brain';
    }
    if (/spinal cord|spinal dura|cauda equina|conus medullaris|horn of spinal/.test(k)) {
      return 'nerv_cord';
    }
    if (/olfactory|optic|oculomotor|trochlear|trigeminal|ophthalmic|maxillary nerve|mandibular nerve|abducens|facial nerve|vestibulocochlear|glossopharyngeal|vagus|recurrent laryngeal|accessory nerve|hypoglossal|nerve \(i|nerve \(v|nerve \(x/.test(k)) {
      return 'nerv_cranial';
    }
    if (/alveolar nerve|mental nerve|nerve to mylohyoid|buccal nerve|lingual nerve|chorda tympani|vestibular nerve|cochlear nerve/.test(k)) return 'nerv_cranial';
    if (!/nerve|plexus|root|ramus|rami|branch|trunk|ganglion|ganglia|sympath|splanchnic|cutaneous/.test(k)) return 'nerv_brain';
    return 'nerv_spinal';
  }
  if (layerId === 'cardiovascular') {
    if (/atrium|ventricle|papillary|leaflet|valve|coronary|pericardium|heart/.test(k)) return 'heart';
    if (/vena cava|brachiocephalic vein|internal jugular|subclavian vein|azygos|portal vein|hepatic vein|splenic vein|mesenteric vein|renal vein|common iliac vein|pulmonary vein/.test(k)) return 'veins_major';
    if (/vein|venous|sinus|saphenous/.test(k)) return 'veins_periph';
    if (/aorta|aortic arch|brachiocephalic trunk|common carotid|subclavian artery|coeliac|celiac|mesenteric artery|renal artery|common iliac artery|pulmonary trunk|pulmonary artery/.test(k)) return 'arteries_major';
    return 'arteries_periph';
  }
  if (layerId === 'visceral') {
    if (/lung|bronch|trachea|larynx|epiglottis|pleura|nasal|pharynx|palate|uvula/.test(k)) return 'respiratory';
    if (/kidney|renal|ureter|urinary bladder|urethra/.test(k)) return 'uro_urinary';
    if (/prostate|testis|epididymis|ductus deferens|seminal|ejaculatory|penis|corpus cavernosum|corpus spongiosum|uterus|ovary|vagina|uterine/.test(k)) return 'uro_repro';
    return 'digestive';
  }
  return layerId;
}

function getAnatomicalColor(subLayer, k) {
  let hex = '#D8CFC2';
  if (subLayer === 'skel_cartilage') {
    hex = '#8ECAE6';
  } else if (subLayer.startsWith('skel_')) {
    hex = '#E8E0D2';
  } else if (subLayer.startsWith('musc_')) {
    hex = '#A8463E';
  } else if (subLayer === 'heart') {
    hex = '#B8334A';
  } else if (subLayer === 'arteries_major' || subLayer === 'arteries_periph') {
    hex = '#C92A3E';
  } else if (subLayer === 'veins_major' || subLayer === 'veins_periph') {
    hex = '#2B5EA8';
  } else if (subLayer === 'nerv_brain') {
    if (/gyrus|sulcus|cerebell|cortex|lobule|vermis|flocculus|declive|culmen|pole|cuneus|gyri|lat_fis|temporal plane/.test(k)) hex = '#D8B4A0';
    else hex = '#C88A32';
  } else if (subLayer.startsWith('nerv_')) {
    hex = '#D99B26';
  } else if (subLayer === 'respiratory') {
    if (/trachea|bronch|epiglottis|larynx/.test(k)) hex = '#7FB8D8';
    else if (/lung/.test(k)) hex = '#D98A8C';
    else hex = '#C97B7D';
  } else if (subLayer === 'digestive') {
    if (/gallbladder|bile/.test(k)) hex = '#2D8A4E';
    else if (/liver|segment of liver/.test(k)) hex = '#7D3434';
    else if (/pancreas/.test(k)) hex = '#E0B354';
    else if (/stomach|oesophagus/.test(k)) hex = '#C97B63';
    else if (/duodenum|jejunum/.test(k)) hex = '#D69A82';
    else if (/colon|appendix|taenia/.test(k)) hex = '#B57A6A';
    else hex = '#C48470';
  } else if (subLayer.startsWith('joint_')) {
    if (/meniscus$|labrum|disc|symphysis|cartilage/.test(k)) hex = '#8ECAE6';
    else if (/nucleus pulposus/.test(k)) hex = '#F2A65A';
    else if (/fat pad/.test(k)) hex = '#E8C468';
    else hex = '#E0B864';
  } else if (subLayer.startsWith('uro_')) {
    if (/kidney|renal/.test(k)) hex = '#8F3D4C';
    else hex = '#D49A5A';
  }
  const col = new THREE.Color(hex);
  let h = 0;
  for (let i = 0; i < k.length; i++) h = (h * 31 + k.charCodeAt(i)) | 0;
  const shift = ((h % 9) - 4) * 0.01;
  col.offsetHSL(0, 0, shift);
  return col;
}

const SELECT_COLOR = new THREE.Color('#E11D48');
const SELECT_EMISSIVE = new THREE.Color('#FF3B5C');
const HOVER_EMISSIVE = new THREE.Color('#F59E0B');

export class AnatomyViewer {
  constructor(canvas, lookup, callbacks = {}) {
    this.canvas = canvas;
    this.lookup = lookup;
    this.cb = callbacks;

    this.scene = new THREE.Scene();
    this._isDarkTheme = document.documentElement.classList.contains('dark');
    this.scene.background = null;
    this.ghostStyle = 'outline';
    this._fresnelMat = null;

    this.camera = new THREE.PerspectiveCamera(40, 1, 0.02, 40);
    const home = homeViewFor(canvas.parentElement);
    this.camera.position.copy(home.pos);

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    this.renderer.setClearColor(0x000000, 0);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.localClippingEnabled = true;

    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();

    // 3-point clinical studio lighting
    const hemi = new THREE.HemisphereLight(0xffffff, 0xcbd5e1, 0.65);
    this.scene.add(hemi);
    const key = new THREE.DirectionalLight(0xfffbf5, 1.35);
    key.position.set(2.2, 3.2, 2.8);
    this.scene.add(key);
    const rim = new THREE.DirectionalLight(0xdbeafe, 0.75);
    rim.position.set(-2.5, 1.8, -2.2);
    this.scene.add(rim);

    this.controls = new OrbitControls(this.camera, canvas);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.07;
    this.controls.minDistance = 0.12;
    this.controls.maxDistance = 3.6;
    this.controls.target.copy(home.target);

    this._needsRender = true;
    this._isDragging = false;
    this._lastHoverTime = 0;
    this.controls.addEventListener('start', () => { this._isDragging = true; });
    this.controls.addEventListener('end', () => { this._isDragging = false; });
    this.controls.addEventListener('change', () => { this._needsRender = true; });

    this.rootGroup = new THREE.Group();
    this.scene.add(this.rootGroup);

    this.layerGroups = new Map();
    this.supplementalGroups = {};
    this.allMeshes = [];
    this.meshIndex = new Map(); // lowercase resolved key -> Mesh[]
    this.activeLayers = new Set(['skeleton', 'visceral', 'cardiovascular']);
    this.activeSubLayers = new Set(['skel_skull', 'skel_spine', 'skel_thorax', 'skel_upper', 'skel_lower', 'skel_cartilage', 'respiratory', 'heart', 'arteries_major', 'arteries_periph', 'veins_major', 'veins_periph', 'digestive', 'uro_urinary', 'uro_repro']);
    this.ghostLayers = new Set();
    this.activeSupplemental = new Set();

    this.selectedMeshes = new Set();
    this.hoveredMesh = null;
    this.hiddenStack = [];
    this.isolateMode = false;
    this.spotlightMode = false;
    this.strictSpotlight = false;
    this.spotlightSubLayers = new Set();
    this.guidedHideKeys = new Set();
    this.showOnlyFromLayer = null;
    this.femalePelvisMode = false;

    this.clipPlane = new THREE.Plane(new THREE.Vector3(-1, 0, 0), 0);
    this.clipState = { axis: 'none', pos: 0, flip: false };
    this.clipExcludedMeshes = new Set();
    this.guidedFocusMeshes = new Set();
    this.activePlaneId = null;

    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2();
    this.pointerDownPos = { x: 0, y: 0 };

    this.animCam = null;
    this.pins = []; // { id, label, pos: Vector3 }
    this.pinsEnabled = true;

    this._bindEvents();
    this._startLoop();
  }

  _bindEvents() {
    this.canvas.addEventListener('pointerdown', (e) => {
      this.pointerDownPos = { x: e.clientX, y: e.clientY };
    });

    this.canvas.addEventListener('pointermove', (e) => {
      if (this._isDragging) return;
      const now = performance.now();
      if (now - this._lastHoverTime < 40) return;
      this._lastHoverTime = now;
      const rect = this.canvas.getBoundingClientRect();
      this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      this._updateHover(e.clientX, e.clientY);
    });

    this.canvas.addEventListener('pointerup', (e) => {
      const dx = e.clientX - this.pointerDownPos.x;
      const dy = e.clientY - this.pointerDownPos.y;
      if (Math.hypot(dx, dy) < (e.pointerType === 'touch' ? 12 : 5)) {
        const rect = this.canvas.getBoundingClientRect();
        this.pointer.set(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
        this._handleClick();
      }
    });

    this.canvas.addEventListener('pointerleave', () => {
      this._clearHover();
      this.cb.onHover?.(null);
    });
  }

  _getPickableMeshes() {
    return this.allMeshes.filter((m) => {
      if (!m.visible || m.userData.isPlane) return false;
      if (this._isGhostMat(m.material)) return false;
      if (m.material && m.material.transparent && m.material.opacity < 0.35) return false;
      let p = m.parent;
      while (p && p !== this.scene) {
        if (!p.visible) return false;
        p = p.parent;
      }
      return true;
    });
  }

  _raycastPickable() {
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const hits = this.raycaster.intersectObjects([...this._getPickableMeshes(), ...(this.tour?.extra || [])], false);
    return hits.filter((h) => !h.object.material?.clippingPlanes?.some((c) => c.distanceToPoint(h.point) < 0));
  }

  // Swaps the simple shapes for the true spleen, thymus, tonsils and lymph nodes. If the file fails, the simple shapes stay.
  async _realLymphOrgans(loader, center) {
    try {
      const { scene } = await loader.loadAsync(HERE + 'assets/models/lymph.glb?v=1');
      const group = this.supplementalGroups.lymphatic, KIND = { Spleen: 'sup:spleen', Thymus: 'sup:thymus', Palatine: 'sup:tonsils' };
      const COLOR = { 'sup:spleen': '#8a3350', 'sup:thymus': '#d4a373', 'sup:tonsils': '#34d399', 'sup:lymph_nodes': '#3fbf6f' };
      const LATIN = { 'sup:spleen': 'Splen (Lien)', 'sup:thymus': 'Thymus', 'sup:tonsils': 'Tonsilla palatina', 'sup:lymph_nodes': 'Nodi lymphoidei' };
      for (const o of [...group.children]) {
        const { supplementalId: id, displayName: n } = o.userData;
        if (/spleen|thymus|lymph_nodes/.test(id) || n === 'Palatine Tonsil') group.remove(o);
      }
      const meshes = [];
      scene.traverse((o) => { if (o.isMesh) meshes.push(o); });
      for (const o of meshes) {
        const words = o.name.replace(/_/g, ' ').trim(), id = KIND[words.split(' ')[0]] || 'sup:lymph_nodes';
        const name = id === 'sup:lymph_nodes' ? words.replace(/(nodes|head|wall)[lr]$/, '$1').replace(/nodes/i, (x) => (x[0] === 'N' ? 'Lymph nodes' : 'lymph nodes')) : words.replace(/tonsil[lr]$/, 'tonsil');
        o.material = new THREE.MeshStandardMaterial({ color: COLOR[id], roughness: 0.5, metalness: 0.02 });
        o.name = name;
        Object.assign(o.userData, { supplementalId: id, displayName: name, latin: LATIN[id], sysLabel: 'Lymphatic System', origColor: o.material.color.clone(), origOpacity: 1, origTransparent: false });
        // The other lymph shapes are placed around the middle of the skeleton, so move these to match
        o.position.sub(center);
        group.add(o);
      }
    } catch (err) {
      console.warn('Could not load lymph.glb, keeping the simple shapes:', err);
    }
  }

  _updateHover(clientX, clientY) {
    if (this.tour) return;
    const hits = this._raycastPickable();
    const hitMesh = hits.length ? hits[0].object : null;

    if (hitMesh !== this.hoveredMesh) {
      this._clearHover();
      if (hitMesh) {
        this.hoveredMesh = hitMesh;
        const mat = hitMesh.material;
        if (mat && mat.emissive) {
          mat.emissive.copy(HOVER_EMISSIVE);
          mat.emissiveIntensity = 0.45;
        }
        this.canvas.style.cursor = 'pointer';
      }
    }

    if (hitMesh) {
      const info = this.lookup.lookupMesh(hitMesh);
      this.cb.onHover?.(info, clientX, clientY);
    } else {
      this.cb.onHover?.(null);
    }
  }

  _clearHover() {
    if (this.hoveredMesh) {
      const mat = this.hoveredMesh.material;
      const own = this.guidedColorMap?.get(this.hoveredMesh);
      if (mat && mat.emissive) {
        // Give back the glow a selected or colour-coded part had before the pointer passed over it
        if (this.selectedMeshes.has(this.hoveredMesh)) { mat.emissive.copy(SELECT_EMISSIVE); mat.emissiveIntensity = 0.42; }
        else if (own) { mat.emissive.copy(own); mat.emissiveIntensity = 0.38; }
        else { mat.emissive.setHex(0x000000); mat.emissiveIntensity = 1; }
      }
      this.hoveredMesh = null;
      this.canvas.style.cursor = 'grab';
    }
  }

  _handleClick() {
    if (this.tour) return this._tourTap();
    const hits = this._raycastPickable();
    if (!hits.length) {
      this.clearSelection();
      this.cb.onSelect?.(null);
      return;
    }
    const mesh = hits[0].object;
    this.selectMeshes([mesh]);
    this._computeProximity();
    const info = this.lookup.lookupMesh(mesh);
    this.cb.onSelect?.(info, mesh);
  }

  async loadAll(onProgress) {
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath(HERE + 'assets/draco/');
    const gltfLoader = new GLTFLoader();
    gltfLoader.setDRACOLoader(dracoLoader);

    let loadedCount = 0;
    const total = LAYER_DEFS.length;

    // Load skeleton first to compute centering offset
    for (const def of LAYER_DEFS) {
      const gltf = await gltfLoader.loadAsync(def.url);
      const group = gltf.scene;
      group.name = def.id;
      group.visible = this.activeLayers.has(def.id);

      const junkToRemove = [], discs = [];
      group.traverse((o) => {
        if (o.isMesh && o.material) {
          const info = this.lookup.lookupMesh(o);
          const resolvedKey = (info?.key || o.name || '').toLowerCase();
          if (JUNK_TEXT_KEYS.has(resolvedKey) || /\.g\.\d+$/i.test(o.name || '')) {
            o.visible = false;
            junkToRemove.push(o);
            return;
          }

          o.material = (Array.isArray(o.material) ? o.material[0] : o.material).clone();
          o.material.metalness = 0.02;
          if (o.material.roughness === undefined || o.material.roughness === 1) {
            o.material.roughness = 0.62;
          }

          const disc = def.id === 'joints' && DISC_RE.test(resolvedKey);
          if (disc) discs.push(o);
          const subLayer = disc ? 'skel_cartilage' : def.id === 'joints' ? classifyJoint(resolvedKey, o) : classifySubLayer(def.id, resolvedKey);
          o.userData.layerId = disc ? 'skeleton' : def.id;
          o.userData.subLayer = subLayer;
          o.userData.resolvedKey = resolvedKey;
          o.userData.origColor = getAnatomicalColor(subLayer, resolvedKey);
          o.material.color.copy(o.userData.origColor);
          if (resolvedKey === 'pleura' || subLayer === 'joint_capsule') {
            o.userData.origOpacity = resolvedKey === 'pleura' ? 0.14 : 0.36;
            o.userData.origTransparent = true;
          } else {
            o.userData.origOpacity = o.material.opacity;
            o.userData.origTransparent = o.material.transparent;
          }
          o.userData.isMaleRepro = MALE_REPRO_KEYS.has(resolvedKey);

          this.allMeshes.push(o);
          if (!this.meshIndex.has(resolvedKey)) this.meshIndex.set(resolvedKey, []);
          this.meshIndex.get(resolvedKey).push(o);
        }
      });
      junkToRemove.forEach((o) => o.parent?.remove(o));
      discs.forEach((o) => this.layerGroups.get('skeleton').attach(o));

      this.layerGroups.set(def.id, group);
      this.rootGroup.add(group);

      loadedCount++;
      onProgress?.(loadedCount / total, def.label);
    }

    // Center whole model using skeleton bounding box
    const skel = this.layerGroups.get('skeleton');
    const skelBox = new THREE.Box3().setFromObject(skel);
    const center = new THREE.Vector3();
    skelBox.getCenter(center);
    this.rootGroup.position.set(-center.x, -center.y, -center.z);
    this.rootGroup.updateMatrixWorld(true);
    this._joinAnteriorCommunicating();

    // Build supplemental procedural overlays anchored to world-centered skeleton
    const centeredBox = new THREE.Box3().setFromObject(skel);
    this.supplementalGroups = buildSupplementalGroups(this.meshIndex, centeredBox);

    await this._realLymphOrgans(gltfLoader, center);

    // Replace procedural female_pelvis with real 3D female reproductive GLB model
    try {
      const femGltf = await gltfLoader.loadAsync(HERE + 'assets/models/female_reproductive.glb?v=2');
      const femRoot = femGltf.scene;
      const femBox = new THREE.Box3().setFromObject(femRoot);
      const femSize = new THREE.Vector3();
      const femCenter = new THREE.Vector3();
      femBox.getSize(femSize);
      femBox.getCenter(femCenter);
      const scale = 0.16 / Math.max(femSize.x, femSize.y, femSize.z, 0.001);
      femRoot.scale.setScalar(scale);

      // Anchor between urinary bladder and sacrum if available
      const bladderList = this.meshIndex.get('urinary bladder');
      const sacrumList = this.meshIndex.get('sacrum');
      let targetPos = new THREE.Vector3(0, centeredBox.min.y + (centeredBox.max.y - centeredBox.min.y) * 0.48, 0.01);
      if (bladderList?.length && sacrumList?.length) {
        const bPos = new THREE.Box3().setFromObject(bladderList[0]).getCenter(new THREE.Vector3());
        const sPos = new THREE.Box3().setFromObject(sacrumList[0]).getCenter(new THREE.Vector3());
        targetPos.lerpVectors(bPos, sPos, 0.42);
      }

      const femWrapper = new THREE.Group();
      femWrapper.name = 'supplemental_female_pelvis';
      femRoot.position.set(
        targetPos.x - femCenter.x * scale,
        targetPos.y - femCenter.y * scale,
        targetPos.z - femCenter.z * scale
      );
      femRoot.traverse((o) => {
        if (o.isMesh) {
          o.userData.supplementalId = 'sup:uterus';
          o.userData.layerId = 'supplemental';
          o.userData.resolvedKey = 'sup:uterus';
          o.material = new THREE.MeshStandardMaterial({
            color: '#d97b93',
            roughness: 0.48,
            metalness: 0.05,
            side: THREE.DoubleSide,
          });
          o.userData.origColor = o.material.color.clone();
          o.userData.origOpacity = 1;
        }
      });
      femWrapper.add(femRoot);
      this.supplementalGroups.female_pelvis = femWrapper;
    } catch (err) {
      console.warn('Could not load female_reproductive.glb, using procedural fallback:', err);
    }
    for (const [key, grp] of Object.entries(this.supplementalGroups)) {
      grp.visible = this.activeSupplemental.has(key);
      // Adjust group position to counter rootGroup offset since anchors are in world space
      grp.position.set(center.x, center.y, center.z);
      grp.traverse((o) => {
        if (o.isMesh && !o.userData.isPlane) {
          this.allMeshes.push(o);
          const sk = o.userData.supplementalId;
          if (sk) {
            if (!this.meshIndex.has(sk)) this.meshIndex.set(sk, []);
            this.meshIndex.get(sk).push(o);
          }
        }
      });
      this.rootGroup.add(grp);
    }

    this.applyVisibilityAndStyles();
  }

  _isGhostMat(mat) {
    return Boolean(mat) && (mat === this._fresnelMat || mat === this._fresnelWhole);
  }

  // whole = true: the copy for parts the slicer leaves uncut
  _getGhostOutlineMaterial(whole = false) {
    if (whole) return (this._fresnelWhole ||= this._getGhostOutlineMaterial().clone());
    if (!this._fresnelMat) {
      const col = new THREE.Color(this._isDarkTheme ? '#8FA8C2' : '#4B5563');
      this._fresnelMat = new THREE.ShaderMaterial({
        uniforms: {
          uColor: { value: col },
          uRimPower: { value: 2.35 },
          uRimOpacity: { value: 0.42 },
          uCoreOpacity: { value: 0.025 }
        },
        vertexShader: `
          #include <common>
          #include <clipping_planes_pars_vertex>
          varying vec3 vNormalView;
          varying vec3 vViewPos;
          void main() {
            vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
            vViewPos = mvPosition.xyz;
            vNormalView = normalize(normalMatrix * normal);
            gl_Position = projectionMatrix * mvPosition;
            #include <clipping_planes_vertex>
          }
        `,
        fragmentShader: `
          #include <clipping_planes_pars_fragment>
          uniform vec3 uColor;
          uniform float uRimPower;
          uniform float uRimOpacity;
          uniform float uCoreOpacity;
          varying vec3 vNormalView;
          varying vec3 vViewPos;
          void main() {
            #include <clipping_planes_fragment>
            vec3 n = normalize(vNormalView);
            vec3 v = normalize(-vViewPos);
            float fresnel = pow(1.0 - abs(dot(n, v)), uRimPower);
            float alpha = mix(uCoreOpacity, uRimOpacity, fresnel);
            gl_FragColor = vec4(uColor, alpha);
          }
        `,
        transparent: true,
        depthWrite: false,
        side: THREE.FrontSide,
        clipping: true
      });
    }
    return this._fresnelMat;
  }

  setGhostStyle(style) {
    this.ghostStyle = style === 'fade' ? 'fade' : 'outline';
    this.applyVisibilityAndStyles();
  }

  setStageTheme(theme) {
    this._isDarkTheme = theme === 'dark';
    for (const mat of [this._fresnelMat, this._fresnelWhole]) mat?.uniforms.uColor.value.set(this._isDarkTheme ? '#8FA8C2' : '#4B5563');
    this._needsRender = true;
  }

  setLectureKeys(keys) {
    this.lectureKeySet = new Set((keys || []).map((k) => k.toLowerCase()));
  }

  setLectureOnlyMode(enabled) {
    this.lectureOnlyMode = Boolean(enabled);
    this.applyVisibilityAndStyles();
  }

  setLayers(layerIds, ghostIds = [], supplementalIds = []) {
    this.activeLayers = new Set(layerIds);
    this.activeSubLayers = new Set();
    layerIds.forEach((lid) => subsOf(lid).forEach((s) => this.activeSubLayers.add(s)));
    this.ghostLayers = new Set(ghostIds);
    this.activeSupplemental = new Set(supplementalIds);
    if (this.femalePelvisMode) this.activeSupplemental.add('female_pelvis');
    this.applyVisibilityAndStyles();
  }

  // Turn one layer on or off and leave every other choice alone
  setLayerOn(lid, on) {
    this._dropView();
    this.showOnlyFromLayer?.delete(lid);
    (LAYER_TO_SUBS[lid] || [lid]).forEach((s) => this.activeSubLayers.delete(s));
    if (on) { this.activeLayers.add(lid); subsOf(lid).forEach((s) => this.activeSubLayers.add(s)); } else this.activeLayers.delete(lid);
    this.applyVisibilityAndStyles();
  }

  setLayerSeeThrough(lid, on) {
    if (on) this.ghostLayers.add(lid); else this.ghostLayers.delete(lid);
    this.applyVisibilityAndStyles();
  }

  // Back to the opening body: layers, hidden parts, selection and view
  resetBody() {
    this._savedView = null;
    this.hiddenStack = [];
    this.allMeshes.forEach((m) => { m.userData.manualHidden = false; });
    this.isolateMode = false;
    this.femalePelvisMode = false;
    this.selectedMeshes.clear();
    this.clearGuidedDissection();
    this.setLayers(HOME_LAYERS);
    this.resetView();
  }

  // How the rest of the body looks around the selected part: 'solid', 'ghost' or 'hide'
  get around() { return this.isolateMode ? 'hide' : this.spotlightMode ? 'ghost' : 'solid'; }

  setAround(mode) {
    if (mode !== 'solid') this._keepView();
    this.isolateMode = mode === 'hide';
    this.spotlightMode = mode === 'ghost';
    this.strictSpotlight = mode === 'ghost';
    this.spotlightSubLayers = new Set();
    this.applyVisibilityAndStyles();
  }

  // Searching or looking closer changes what is shown; closing the part puts the body back as it was
  _keepView() {
    if (this._savedView) return;
    this._savedView = { layers: new Set(this.activeLayers), subs: new Set(this.activeSubLayers), sup: new Set(this.activeSupplemental), only: this.showOnlyFromLayer, hide: new Set(this.guidedHideKeys) };
  }

  _dropView() {
    this._savedView = null;
    this.spotlightMode = false;
    this.isolateMode = false;
  }

  closePart(goBack = false) {
    const v = this._savedView;
    this._savedView = null;
    if (goBack && v?.cam) this.flyTo(v.cam.pos, v.cam.target);
    if (v) {
      this.activeLayers = v.layers; this.activeSubLayers = v.subs; this.activeSupplemental = v.sup;
      this.showOnlyFromLayer = v.only; this.guidedHideKeys = v.hide;
      if (this.femalePelvisMode) this.activeSupplemental.add('female_pelvis');
    }
    this.clearSelection();
  }

  partName(key) { const m = this.meshIndex.get(key)?.[0]; return (m && this.lookup.lookupMesh(m)?.en) || key; }

  get hiddenCount() { return this.hiddenStack.reduce((n, b) => n + b.filter((m) => m.userData.manualHidden).length, 0); }

  // Show a named part with the rest of the body see-through around it
  showPart(keys, offset) {
    this._keepView();
    this._savedView.cam ||= { pos: this.camera.position.clone(), target: this.controls.target.clone() };
    const found = this.spotlightKeys(keys, offset, true);
    const { clientWidth: w, clientHeight: h } = this.canvas;
    if (found.length && w <= 640 && h > w) {
      // Phone: stand further back and lift the part clear of its card
      const { endPos, endTarget } = this.animCam;
      const size = new THREE.Box3();
      found.forEach((m) => size.expandByObject(m));
      const wide = size.getSize(new THREE.Vector3()).x;
      const need = (wide * 0.58) / (Math.tan((this.camera.fov * Math.PI) / 360) * (w / h));
      const back = endPos.clone().sub(endTarget);
      back.setLength(Math.max(back.length() * 1.75, need));
      const drop = back.length() * Math.tan((this.camera.fov * Math.PI) / 360) * 0.34;
      const t = endTarget.clone();
      t.y -= drop;
      this.flyTo(t.clone().add(back), t);
    }
    return found;
  }

  // Narrow the visible structures within the current layers without touching the selection
  refineView({ subs = null, only = null, hide = null } = {}) {
    if (subs) {
      for (const list of Object.values(LAYER_TO_SUBS)) {
        if (list.some((x) => subs.includes(x))) list.forEach((x) => { if (!subs.includes(x)) this.activeSubLayers.delete(x); });
      }
    }
    if (only) this.showOnlyFromLayer = new Map(Object.entries(only).map(([l, k]) => [l, new Set(k)]));
    if (hide) this.guidedHideKeys = new Set(hide);
    this.applyVisibilityAndStyles();
  }

  toggleSubLayer(subId, enabled) {
    if (enabled) this.activeSubLayers.add(subId);
    else this.activeSubLayers.delete(subId);
    for (const [lid, subs] of Object.entries(LAYER_TO_SUBS)) {
      if (subs.some((s) => this.activeSubLayers.has(s))) this.activeLayers.add(lid);
      else this.activeLayers.delete(lid);
    }
    this.applyVisibilityAndStyles();
  }

  setFemalePelvisMode(enabled) {
    this.femalePelvisMode = enabled;
    if (enabled) this.activeSupplemental.add('female_pelvis');
    else this.activeSupplemental.delete('female_pelvis');
    this.applyVisibilityAndStyles();
  }

  setIsolateMode(enabled) {
    this.isolateMode = enabled;
    this.applyVisibilityAndStyles();
  }

  _bbox(m) {
    if (!m.userData._bb) {
      m.updateWorldMatrix(true, false);
      m.userData._bb = new THREE.Box3().setFromObject(m);
    }
    return m.userData._bb;
  }

  _clearProxPins() {
    if (this._proxPins) {
      this.pins = [];
      this._proxPins = false;
      this.cb.onPinsUpdate?.([]);
    }
  }

  // Context focus: find structures physically adjacent to the selection, fade everything else,
  // and describe where the neighbours lie relative to the selected structure.
  _computeProximity() {
    this.proximityNeighbors = new Map();
    this.proximityList = [];
    const allowed = this.cb.canProximity ? this.cb.canProximity() : true;
    if (this.contextFocus === false || !allowed || !this.selectedMeshes.size) {
      this.proximityOn = false;
      this._clearProxPins();
      this.applyVisibilityAndStyles();
      return;
    }
    const sel = new THREE.Box3();
    this.selectedMeshes.forEach((m) => sel.union(this._bbox(m)));
    const size = sel.getSize(new THREE.Vector3());
    const margin = Math.max(0.025, Math.min(0.06, Math.max(size.x, size.y, size.z) * 0.15));
    const zone = sel.clone().expandByScalar(margin);
    const c = sel.getCenter(new THREE.Vector3());
    const found = [];
    for (const m of this.allMeshes) {
      if (m.userData.isPlane || !m.visible || this.selectedMeshes.has(m)) continue;
      const bb = this._bbox(m);
      if (!zone.intersectsBox(bb)) continue;
      const bs = bb.getSize(new THREE.Vector3());
      if (Math.max(bs.x, bs.y, bs.z) > 0.7) continue;
      found.push({ m, bb, d: bb.distanceToPoint(c) });
    }
    found.sort((a, b) => a.d - b.d);
    const pins = [];
    const seen = new Set();
    const ctr = new THREE.Vector3();
    for (const f of found.slice(0, 120)) {
      this.proximityNeighbors.set(f.m, f.d);
      const info = this.lookup.lookupMesh(f.m);
      const name = info?.en || f.m.userData.resolvedKey;
      if (!name || seen.has(name) || this.proximityList.length >= 24) continue;
      seen.add(name);
      f.bb.getCenter(ctr);
      const dx = ctr.x - c.x; const dy = ctr.y - c.y; const dz = ctr.z - c.z;
      const ax = Math.abs(dx) / Math.max(size.x, 0.02); const ay = Math.abs(dy) / Math.max(size.y, 0.02); const az = Math.abs(dz) / Math.max(size.z, 0.02);
      let dir;
      if (ay >= ax && ay >= az) dir = dy > 0 ? 'Superior' : 'Inferior';
      else if (az >= ax) dir = dz > 0 ? 'Anterior' : 'Posterior';
      else dir = dx > 0 ? "Patient's left" : "Patient's right";
      this.proximityList.push({ name, dir });
      if (pins.length < 6) pins.push({ id: f.m.userData.resolvedKey, label: name, pos: ctr.clone(), meshes: [f.m], meshKeys: [f.m.userData.resolvedKey] });
    }
    const selMesh = [...this.selectedMeshes][0];
    const selInfo = this.lookup.lookupMesh(selMesh);
    pins.unshift({ id: 'sel', label: selInfo?.en || 'Selected', pos: c.clone(), meshes: [selMesh], meshKeys: [selMesh.userData.resolvedKey] });
    this.pins = pins;
    this._proxPins = true;
    this.pinsEnabled = true;
    this.showLabels = true;
    this.proximityOn = true;
    this.applyVisibilityAndStyles();
  }

  selectMeshes(meshes) {
    this.selectedMeshes = new Set(meshes);
    this.proximityOn = false;
    this._clearProxPins();
    this.applyVisibilityAndStyles();
  }

  clearSelection() {
    this.proximityOn = false;
    this.proximityNeighbors = new Map();
    this.proximityList = [];
    this._clearProxPins();
    this.selectedMeshes.clear();
    if (this.isolateMode) this.isolateMode = false;
    if (this.spotlightMode) this.spotlightMode = false;
    this.spotlightSubLayers.clear();
    this.applyVisibilityAndStyles();
  }

  clearGuidedDissection() {
    this.stopKneeAnimation();
    this.proximityOn = false;
    this.guidedHideKeys.clear();
    this.translucentKeys = new Set();
    this.solidKeys = null;
    this.guidedColorMap = new Map();
    this.cardiacPhase = 'off';
    this.showOnlyFromLayer = null;
    this.spotlightMode = false;
    this.spotlightSubLayers.clear();
    this.activePlaneId = null;
    this.clipExcludedMeshes.clear();
    this.guidedFocusMeshes.clear();
    if (this.clipState.axis !== 'none') this.setClipping('none', 0, false, false);
    this.applyVisibilityAndStyles();
  }

  // The model file leaves the anterior communicating artery about 1 cm short of the two arteries it joins
  _joinAnteriorCommunicating() {
    const bridge = this.meshIndex.get('anterior communicating artery')?.[0], sides = this.meshIndex.get('anterior cerebral artery') || [];
    if (!bridge || !sides.length) return;
    const p = new THREE.Vector3(), near = new THREE.Vector3();
    let n = 0;
    for (const m of sides) {
      const a = m.geometry.attributes.position;
      for (let i = 0; i < a.count; i++) {
        p.fromBufferAttribute(a, i).applyMatrix4(m.matrixWorld);
        if (Math.abs(p.x) < 0.0048) { near.add(p); n++; }
      }
    }
    if (!n) return;
    near.divideScalar(n);
    const mid = new THREE.Box3().setFromObject(bridge).getCenter(new THREE.Vector3());
    near.x = mid.x;
    bridge.position.add(bridge.parent.worldToLocal(near).sub(bridge.parent.worldToLocal(mid)));
    bridge.updateMatrixWorld(true);
  }

  focusGuidedStep(step) {
    if (!step) return [];
    this.stopKneeAnimation();
    this.proximityOn = false;
    this._clearProxPins();
    this.guidedHideKeys = new Set((step.hideKeys || []).map((k) => k.toLowerCase()));
    this.solidKeys = step.solidKeys ? new Set(step.solidKeys) : null; // stay solid inside a see-through group
    this.translucentKeys = new Set((step.translucentKeys || []).map((k) => k.toLowerCase()));
    this.guidedColorMap = new Map();
    this.cardiacPhase = 'off';
    if (step.showOnlyFromLayer) {
      this.showOnlyFromLayer = new Map();
      for (const [lid, list] of Object.entries(step.showOnlyFromLayer)) {
        this.showOnlyFromLayer.set(lid, new Set(list.map((k) => k.toLowerCase())));
      }
    } else {
      this.showOnlyFromLayer = null;
    }
    if (step.context) {
      if (!this.showOnlyFromLayer) this.showOnlyFromLayer = new Map();
      for (const [lid, list] of Object.entries(step.context)) {
        const set = this.showOnlyFromLayer.get(lid) || new Set();
        for (const k of list) {
          const lk = k.toLowerCase();
          if (!set.has(lk)) {
            set.add(lk);
            this.translucentKeys.add(lk);
          }
        }
        this.showOnlyFromLayer.set(lid, set);
      }
    }
    this.spotlightMode = false;
    this.isolateMode = false;
    this.femalePelvisMode = Boolean(step.femalePelvis);
    this.activePlaneId = step.activePlane || null;
    const supp = [...(step.supplemental || [])];
    if (step.femalePelvis && !supp.includes('female_pelvis')) supp.push('female_pelvis');
    this.setLayers(step.layers || ['skeleton'], step.ghostLayers || [], supp);
    this.clipExcludedMeshes.clear();
    const res = this.focusByKeys(step.focusKeys || [], step.cameraOffset || [0.2, 0.06, 0.55], !step.noHighlight);
    this.guidedFocusMeshes = step.noHighlight ? new Set() : new Set(res);
    if (step.colorGroups?.length) {
      for (const grp of step.colorGroups) {
        const allow = new Set((grp.keys || []).map((k) => k.toLowerCase()));
        const col = new THREE.Color(grp.color);
        for (const m of this.allMeshes) {
          if (matchesLayerAllow(allow, m.userData.resolvedKey)) {
            this.guidedColorMap.set(m, col);
          }
        }
      }
      this.applyVisibilityAndStyles();
    }
    // Vessels stay red or blue, and colour-coded parts keep their colour, instead of the highlight pink
    for (const m of res) {
      if (m.userData.layerId === 'cardiovascular' && !this.guidedColorMap.has(m) && m.userData.origColor && !/heart|atri|ventric|valve|papillary/.test(m.userData.resolvedKey || '')) this.guidedColorMap.set(m, m.userData.origColor);
      if (this.guidedColorMap.has(m)) { this.selectedMeshes.delete(m); this.guidedFocusMeshes.delete(m); }
    }
    if (step.noHighlight) this.selectedMeshes.clear();
    this.applyVisibilityAndStyles();
    if (step.cameraKeys || step.zoom) this._frameStep(step, res);
    if (step.clip) {
      this.clipExcludedMeshes = new Set(res);
      this.setClipping(step.clip.axis, step.clip.pos ?? 0, Boolean(step.clip.flip), false);
    } else if (this.clipState.axis !== 'none') {
      this.setClipping('none', 0, false, false);
    }
    const labelList = step.labelKeys || step.focusKeys || [];
    if (labelList.length) {
      this.setPinsFromKeys(labelList, step.cameraSide);
      this.pins.forEach((p) => {
        p.label = step.pinNames?.[p.id] || p.label;
        if (step.pinAt && p.id in step.pinAt) this._pinAtHeight(p, step.pinAt[p.id]);
        if (step.pinNear?.[p.id]) { p.pos.set(...step.pinNear[p.id]); this._nearestOn(p.meshes[0], p.pos); }
        if (step.pinMove?.[p.id]) p.pos.add(new THREE.Vector3(...step.pinMove[p.id])); // keep a label off a tiny part
      });
      this.showLabels = true;
    } else {
      this.pins = [];
    }
    return res;
  }

  // Closer framing for a step: cameraKeys to look at, one body side only if cameraSide is set, zoom < 1 moves in
  _frameStep(step, res) {
    let list = step.cameraKeys ? this.allMeshes.filter((m) => m.visible && matchesLayerAllow(new Set(step.cameraKeys), m.userData.resolvedKey)) : res;
    // A landmark can set the view without being shown itself
    if (step.cameraKeys && !list.length) list = this.matchKeys(step.cameraKeys);
    if (step.cameraSide) list = list.filter((m) => Math.sign(this._bbox(m).getCenter(new THREE.Vector3()).x) === step.cameraSide);
    if (!list.length) return;
    const box = new THREE.Box3();
    list.forEach((m) => box.expandByObject(m));
    const target = box.getCenter(new THREE.Vector3());
    const radius = Math.max(box.getSize(new THREE.Vector3()).length() * 0.5, 0.04);
    const dir = new THREE.Vector3(...(step.cameraOffset || [0.2, 0.06, 0.55])).normalize();
    this.flyTo(target.clone().addScaledVector(dir, radius * 2.6 * (step.zoom || 1)), target);
  }

  selectByKeys(keys) {
    const matches = [];
    for (const k of keys) {
      const list = this.meshIndex.get(k.toLowerCase());
      if (list) list.forEach((m) => { if (m.visible) matches.push(m); });
    }
    if (!matches.length) return [];
    this.selectedMeshes = new Set(matches);
    this.applyVisibilityAndStyles();
    return matches;
  }

  spotlightKeys(keys, offset = [0.2, 0.06, 0.55], strict = false) {
    this.guidedHideKeys.clear();
    this.showOnlyFromLayer = null;
    const prevLayers = new Set(this.activeLayers);
    const lowerKeys = new Set(keys.map((k) => k.toLowerCase()));
    const extraAllow = new Map();
    this.spotlightSubLayers = new Set();
    {
      for (const k of lowerKeys) {
        const list = this.meshIndex.get(k);
        if (!list) continue;
        for (const m of list) {
          if (!strict && m.userData.subLayer) this.spotlightSubLayers.add(m.userData.subLayer);
          const lid = m.userData.layerId;
          if (lid && !prevLayers.has(lid)) {
            if (!extraAllow.has(lid)) extraAllow.set(lid, new Set());
            extraAllow.get(lid).add(k);
          }
        }
      }
    }
    if (extraAllow.size) this.showOnlyFromLayer = extraAllow;
    this.spotlightMode = true;
    this.strictSpotlight = strict;
    this.isolateMode = false;
    return this.focusByKeys(keys, offset, true);
  }

  focusByKeys(keys, offset = [0.2, 0.06, 0.55], selectMatches = true) {
    const matches = [];
    for (const raw of keys) {
      const k = raw.toLowerCase();
      if (k.startsWith('*') && k.endsWith('*')) {
        const sub = k.slice(1, -1);
        for (const [mk, list] of this.meshIndex.entries()) {
          if (mk.includes(sub)) matches.push(...list);
        }
      } else {
        const list = this.meshIndex.get(k);
        if (list) matches.push(...list);
      }
    }
    if (!matches.length) return [];

    // Ensure layers & subLayers containing these meshes are visible
    for (const m of matches) {
      if (m.userData.layerId) this.activeLayers.add(m.userData.layerId);
      if (m.userData.subLayer) this.activeSubLayers.add(m.userData.subLayer);
      if (m.userData.supplementalId) {
        if (m.userData.supplementalId.startsWith('sup:uter') || m.userData.supplementalId === 'sup:ovary') {
          this.activeSupplemental.add('female_pelvis');
        } else {
          this.activeSupplemental.add('lymphatic');
        }
      }
      m.userData.manualHidden = false;
    }

    if (selectMatches) this.selectedMeshes = new Set(matches);
    this.applyVisibilityAndStyles();

    const box = new THREE.Box3();
    matches.forEach((m) => box.expandByObject(m));
    const target = new THREE.Vector3();
    box.getCenter(target);
    const size = new THREE.Vector3();
    box.getSize(size);
    const radius = Math.max(size.length() * 0.5, 0.08);
    const dir = new THREE.Vector3(...offset).normalize();
    const dist = Math.max(radius * 2.6, new THREE.Vector3(...offset).length() * 0.72);
    const camPos = target.clone().addScaledVector(dir, dist);
    this.flyTo(camPos, target);
    return matches;
  }

  flyTo(camPos, target) {
    this.animCam = {
      startPos: this.camera.position.clone(),
      endPos: camPos.clone(),
      startTarget: this.controls.target.clone(),
      endTarget: target.clone(),
      at: performance.now(),
      t: 0
    };
  }

  resetView() {
    const home = homeViewFor(this.canvas.parentElement);
    this.flyTo(home.pos, home.target);
  }

  hideSelected() {
    if (!this.selectedMeshes.size) return;
    const batch = [];
    this.selectedMeshes.forEach((m) => {
      m.userData.manualHidden = true;
      batch.push(m);
    });
    this.hiddenStack.push(batch);
    this.selectedMeshes.clear();
    this.applyVisibilityAndStyles();
  }

  undoHide() {
    const batch = this.hiddenStack.pop();
    if (!batch) return;
    batch.forEach((m) => { m.userData.manualHidden = false; });
    this.applyVisibilityAndStyles();
  }

  revealAll() {
    this.hiddenStack = [];
    this.guidedHideKeys.clear();
    this.showOnlyFromLayer = null;
    this.spotlightMode = false;
    this.isolateMode = false;
    this.allMeshes.forEach((m) => { m.userData.manualHidden = false; });
    this.applyVisibilityAndStyles();
  }

  setClipping(axis, pos = 0, flip = false, animateCamera = false) {
    const prevAxis = this.clipState.axis;
    const prevPos = this.clipState.pos || 0;
    this.clipState = { axis, pos, flip };
    this.cb.onClipChange?.(this.clipState);
    const sign = flip ? 1 : -1;
    if (axis === 'x') this.clipPlane.set(new THREE.Vector3(sign, 0, 0), -sign * pos);
    else if (axis === 'y') this.clipPlane.set(new THREE.Vector3(0, sign, 0), -sign * pos);
    else if (axis === 'z') this.clipPlane.set(new THREE.Vector3(0, 0, sign), -sign * pos);

    const active = axis !== 'none';
    this.allMeshes.forEach((m) => {
      if (m.userData.isPlane) return;
      // The part's own material may be resting while it is drawn see-through, so cut that one too
      const mat = m.userData.origMaterial || m.material;
      if (!this._isGhostMat(mat)) mat.clippingPlanes = active && !this.clipExcludedMeshes.has(m) ? [this.clipPlane] : [];
    });
    if (this._fresnelMat) this._fresnelMat.clippingPlanes = active ? [this.clipPlane] : [];

    if (animateCamera) {
      if (axis === 'x') this.flyTo(new THREE.Vector3(2.1, 0.08, 0.15), new THREE.Vector3(0, 0, 0));
      else if (axis === 'z') this.flyTo(new THREE.Vector3(0, 0.08, 2.25), new THREE.Vector3(0, 0, 0));
      else if (axis === 'y') this.flyTo(new THREE.Vector3(0, pos + 1.45, 0.32), new THREE.Vector3(0, pos, 0));
      else this.resetView();
    }
    if (axis !== 'none' && axis !== prevAxis && this.slabControls) {
      this.resetSlabView();
    } else if (axis !== 'none' && axis === prevAxis && this.slabControls && this.slabCamera) {
      const delta = pos - prevPos;
      if (Math.abs(delta) > 0.0001) {
        this.slabControls.target[axis] += delta;
        this.slabCamera.position[axis] += delta;
        this.slabControls.update();
      }
    }
    this._needsRender = true;
  }

  resetSlabView() {
    if (!this.slabCamera || !this.slabControls) return;
    const pos = this.clipState.pos || 0;
    const ax = this.clipState.axis;
    const target = new THREE.Vector3(ax === 'x' ? pos : 0, ax === 'y' ? pos : 0, ax === 'z' ? pos : 0);
    const dist = 1.25;
    if (ax === 'y' && this.slabCtMode) {
      this.slabCamera.up.set(0, 0, 1);
      this.slabCamera.position.set(0, pos - dist, 0.01);
    } else {
      this.slabCamera.up.set(0, 1, 0);
      if (ax === 'x') this.slabCamera.position.set(pos + dist * 0.94, target.y + dist * 0.15, dist * 0.25);
      else if (ax === 'y') this.slabCamera.position.set(dist * 0.25, pos + dist * 0.94, dist * 0.35);
      else this.slabCamera.position.set(dist * 0.25, target.y + dist * 0.15, pos + dist * 0.94);
    }
    this.slabControls.target.copy(target);
    this.slabControls.update();
    this._needsRender = true;
  }

  setSlabThickness(val) {
    this.slabThickness = val;
    this._needsRender = true;
  }

  setSlabEnabled(enabled) {
    this.slabEnabled = Boolean(enabled);
    this._needsRender = true;
  }

  setSlabCtMode(enabled) {
    this.slabCtMode = Boolean(enabled);
    if (this.slabCtMode && this.clipState.axis !== 'y') {
      this.setClipping('y', this.clipState.pos || 0.2, false, false);
    }
    this.resetSlabView();
    this._needsRender = true;
  }

  jumpToVertebralLevel(meshKey) {
    const list = this.meshIndex.get((meshKey || '').toLowerCase());
    let yCenter = 0;
    if (list?.length) {
      const box = new THREE.Box3().setFromObject(list[0]);
      yCenter = box.getCenter(new THREE.Vector3()).y;
    }
    this.setClipping('y', yCenter, false, false);
    return yCenter;
  }

  _raycastSlab(clientX, clientY, slabCanvas) {
    if (!this.slabCamera) return [];
    const rect = slabCanvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return [];
    const ndc = new THREE.Vector2(
      ((clientX - rect.left) / rect.width) * 2 - 1,
      -((clientY - rect.top) / rect.height) * 2 + 1
    );
    this.raycaster.setFromCamera(ndc, this.slabCamera);
    const pickable = this.allMeshes.filter((m) => !m.userData.isPlane && m.visible);
    const hits = this.raycaster.intersectObjects(pickable, false);
    return hits.filter((h) =>
      this.slabPlaneA.distanceToPoint(h.point) >= -0.002 &&
      this.slabPlaneB.distanceToPoint(h.point) >= -0.002
    );
  }

  // Turn a set of bones about a joint. side: -1 right, 1 left (model space). Call resetPose() to undo.
  poseBones(meshes, pivot, axis, angle) {
    if (!this._posed) this._posed = new Map();
    const q = new THREE.Quaternion().setFromAxisAngle(axis, angle);
    const c = new THREE.Vector3();
    for (const m of meshes) {
      if (!this._posed.has(m)) this._posed.set(m, { p: m.position.clone(), q: m.quaternion.clone(), s: m.scale.clone() });
      const o = this._posed.get(m);
      m.updateWorldMatrix(true, false);
      c.copy(pivot);
      m.parent.worldToLocal(c);
      m.position.copy(o.p).sub(c).applyQuaternion(q).add(c);
      m.quaternion.copy(q).multiply(o.q);
    }
    this._needsRender = true;
  }

  // Grow or shrink structures about a fixed point, e.g. lungs filling with air
  scaleAbout(meshes, pivot, f) {
    if (!this._posed) this._posed = new Map();
    const c = new THREE.Vector3();
    for (const m of meshes) {
      if (!this._posed.has(m)) this._posed.set(m, { p: m.position.clone(), q: m.quaternion.clone(), s: m.scale.clone() });
      const o = this._posed.get(m);
      c.copy(pivot);
      m.parent.worldToLocal(c);
      // f is given in body directions; the model's parts are stored on their side, so turn it to match each one
      const turn = m.parent.getWorldQuaternion(new THREE.Quaternion());
      const inParent = f.clone().applyQuaternion(turn.clone().invert()), inMesh = f.clone().applyQuaternion(turn.multiply(o.q).invert());
      for (const k of 'xyz') { inParent[k] = Math.abs(inParent[k]); inMesh[k] = Math.abs(inMesh[k]); }
      m.position.copy(o.p).sub(c).multiply(inParent).add(c);
      m.scale.copy(o.s).multiply(inMesh);
    }
    this._needsRender = true;
  }

  resetPose() {
    if (!this._posed) return;
    for (const [m, o] of this._posed) {
      m.position.copy(o.p);
      m.quaternion.copy(o.q);
      m.scale.copy(o.s);
    }
    this._posed = null;
    this._needsRender = true;
  }

  stopKneeAnimation() {
    if (this._kneeAnimRaf) {
      cancelAnimationFrame(this._kneeAnimRaf);
      this._kneeAnimRaf = null;
    }
    if (this._kneeAnimSaved) {
      for (const { mesh, pos, rot } of this._kneeAnimSaved) {
        mesh.position.copy(pos);
        mesh.rotation.copy(rot);
      }
      this._kneeAnimSaved = null;
      this._needsRender = true;
    }
    this.kneeAnimating = false;
  }

  toggleKneeAnimation() {
    if (this.kneeAnimating) {
      this.stopKneeAnimation();
      return false;
    }
    const keys = ['patella', 'tibia', 'fibula'];
    const targets = [];
    for (const k of keys) {
      const list = this.meshIndex.get(k);
      if (list) list.forEach((m) => targets.push({ key: k, mesh: m, pos: m.position.clone(), rot: m.rotation.clone() }));
    }
    if (!targets.length) return false;
    this._kneeAnimSaved = targets;
    this.kneeAnimating = true;
    const start = performance.now();
    const tick = (now) => {
      if (!this.kneeAnimating) return;
      const t = (now - start) * 0.0022;
      const phase = (Math.sin(t) + 1) * 0.5; // 0..1 flexion
      for (const item of targets) {
        if (item.key === 'patella') {
          item.mesh.position.y = item.pos.y - phase * 0.022;
          item.mesh.position.z = item.pos.z - phase * 0.012;
        } else {
          item.mesh.rotation.x = item.rot.x + phase * 0.42;
          item.mesh.position.z = item.pos.z - phase * 0.045;
          item.mesh.position.y = item.pos.y + phase * 0.015;
        }
      }
      this._needsRender = true;
      this._kneeAnimRaf = requestAnimationFrame(tick);
    };
    this._kneeAnimRaf = requestAnimationFrame(tick);
    return true;
  }

  setCardiacPhase(phase) {
    this.cardiacPhase = this.cardiacPhase === phase ? 'off' : phase;
    this.guidedColorMap = new Map();
    this.selectedMeshes.clear();
    if (this.cardiacPhase === 'systole') {
      // Semilunar valves OPEN (emerald), Papillary muscles CONTRACTING (amber), AV valves CLOSED (crimson)
      for (const m of this.allMeshes) {
        const k = m.userData.resolvedKey || '';
        if (k.includes('semilunar') || k.includes('pulmonary valve') || k.includes('aortic valve')) {
          this.guidedColorMap.set(m, new THREE.Color('#10B981'));
        } else if (k.includes('papillary')) {
          this.guidedColorMap.set(m, new THREE.Color('#F59E0B'));
        } else if (k.includes('atrioventricular') || k.includes('mitral') || k.includes('tricuspid')) {
          this.guidedColorMap.set(m, new THREE.Color('#EF4444'));
        }
      }
    } else if (this.cardiacPhase === 'diastole') {
      // AV valves OPEN (emerald), Semilunar valves CLOSED (crimson)
      for (const m of this.allMeshes) {
        const k = m.userData.resolvedKey || '';
        if (k.includes('atrioventricular') || k.includes('mitral') || k.includes('tricuspid')) {
          this.guidedColorMap.set(m, new THREE.Color('#10B981'));
        } else if (k.includes('semilunar') || k.includes('pulmonary valve') || k.includes('aortic valve')) {
          this.guidedColorMap.set(m, new THREE.Color('#EF4444'));
        }
      }
    }
    this.applyVisibilityAndStyles();
    return this.cardiacPhase;
  }

  setPinsFromKeys(keys, side = 0) {
    this.pins = [];
    for (const raw of keys) {
      if (raw.startsWith('*')) continue;
      const k = raw.toLowerCase();
      const list = this.meshIndex.get(k);
      if (!list || !list.length) continue;
      const anchor = (side && list.find((m) => Math.sign(this._bbox(m).getCenter(new THREE.Vector3()).x) === side)) || list[0];
      anchor.updateWorldMatrix(true, false);
      const info = this.lookup.lookupMesh(anchor);
      const box = new THREE.Box3().setFromObject(anchor);
      const c = new THREE.Vector3();
      box.getCenter(c);
      // The middle of a curved vessel or nerve is empty space, so stand on the vessel itself
      if (/^(cardiovascular|nervous|lymphatic)/.test(anchor.userData.layerId || '') && !/ventricle|atrium/.test(k)) this._nearestOn(anchor, c);
      this.pins.push({ id: k, label: info?.en || raw, pos: c, meshes: [anchor], meshKeys: [k] });
    }
    this._needsRender = true;
  }



  _nearestOn(m, point) {
    const a = m.geometry?.attributes.position, v = new THREE.Vector3(), best = new THREE.Vector3();
    if (!a) return point;
    let d = Infinity;
    for (let i = 0; i < a.count; i++) {
      v.fromBufferAttribute(a, i).applyMatrix4(m.matrixWorld);
      const e = v.distanceToSquared(point);
      if (e < d) { d = e; best.copy(v); }
    }
    return point.copy(best);
  }

  // Move a label along a tall part: 0 is its lowest point, 1 its highest
  _pinAtHeight(pin, at) {
    const m = pin.meshes[0], a = m.geometry?.attributes.position;
    if (!a) return;
    const box = new THREE.Box3().setFromObject(m), y = box.min.y + (box.max.y - box.min.y) * at, band = (box.max.y - box.min.y) * 0.03;
    const v = new THREE.Vector3(), sum = new THREE.Vector3();
    let n = 0;
    for (let i = 0; i < a.count; i++) {
      v.fromBufferAttribute(a, i).applyMatrix4(m.matrixWorld);
      if (Math.abs(v.y - y) <= band) { sum.add(v); n++; }
    }
    if (n) pin.pos = sum.divideScalar(n);
  }

  setPins(pinItems) {
    this.pins = [];
    for (const item of pinItems) {
      let anchorMesh = null;
      const meshes = [];
      for (const k of item.meshKeys) {
        const list = this.meshIndex.get(k.toLowerCase());
        if (list && list.length) {
          if (!anchorMesh) anchorMesh = list[0];
          meshes.push(list[0]);
        }
      }
      if (anchorMesh) {
        const box = new THREE.Box3().setFromObject(anchorMesh);
        const c = new THREE.Vector3();
        box.getCenter(c);
        this.pins.push({ id: item.id, label: item.name, pos: c, meshes });
      }
    }
  }

  applyVisibilityAndStyles() {
    for (const [id, grp] of this.layerGroups.entries()) {
      grp.visible = this.activeLayers.has(id);
    }
    for (const [id, grp] of Object.entries(this.supplementalGroups)) {
      grp.visible = this.activeSupplemental.has(id);
      if (id === 'planes' && grp.visible) {
        grp.children.forEach((child) => {
          child.visible = !this.activePlaneId || child.userData.planeId === this.activePlaneId;
        });
      }
    }

    const hasIsolation = this.isolateMode && this.selectedMeshes.size > 0;
    const hasSpotlight = this.spotlightMode && this.selectedMeshes.size > 0;

    for (const m of this.allMeshes) {
      if (m.userData.isPlane) continue;
      const layerAllow = this.showOnlyFromLayer?.get(m.userData.layerId);
      if (
        m.userData.manualHidden ||
        (m.userData.subLayer && !this.activeSubLayers.has(m.userData.subLayer)) ||
        (this.femalePelvisMode && m.userData.isMaleRepro) ||
        (this.guidedHideKeys.size && matchesLayerAllow(this.guidedHideKeys, m.userData.resolvedKey || m.userData.supplementalId || '')) ||
        (layerAllow && !matchesLayerAllow(layerAllow, m.userData.resolvedKey))
      ) {
        m.visible = false;
        continue;
      }

      const isSelected = this.selectedMeshes.has(m);
      const isHighlighted = isSelected || (this.selectedMeshes.size === 0 && this.guidedFocusMeshes.has(m));
      const isNeighbor = hasSpotlight && !isHighlighted && this.spotlightSubLayers.has(m.userData.subLayer);
      const proxActive = this.proximityOn && this.selectedMeshes.size > 0 && !hasSpotlight && !hasIsolation;
      const isProxNeighbor = proxActive && !isHighlighted && this.proximityNeighbors.has(m);
      const isProxFar = proxActive && !isHighlighted && !isProxNeighbor;
      const isGhostLayer = (!m.userData.supplementalId || (hasSpotlight && this.strictSpotlight)) && (this.ghostLayers.has(m.userData.layerId) || (hasSpotlight && !isNeighbor) || isProxFar) && !isHighlighted;

      if (hasIsolation && !isHighlighted) {
        m.visible = false;
        continue;
      }

      if (this.lectureOnlyMode && !m.userData.supplementalId && !isHighlighted) {
        if (!isMajorStructure(m.userData.resolvedKey, m.userData.layerId, this.lectureKeySet)) {
          m.visible = false;
          continue;
        }
      }

      if (hasSpotlight && !isHighlighted) {
        const mk = m.userData.resolvedKey || '';
        if (mk.includes('fascia') || mk.includes('aponeurosis') || mk.includes('omentum')) {
          m.visible = false;
          continue;
        }
      }

      m.visible = true;
      if (!m.userData.origMaterial) m.userData.origMaterial = m.material;

      const isTranslucent = !isHighlighted && this.translucentKeys?.size && matchesLayerAllow(this.translucentKeys, m.userData.resolvedKey) && !this.solidKeys?.has(m.userData.resolvedKey);
      const customCol = !isHighlighted && this.guidedColorMap?.get(m);

      if ((isTranslucent || isGhostLayer) && this.ghostStyle === 'outline') {
        const cut = this.clipState.axis !== 'none';
        m.material = this._getGhostOutlineMaterial(cut && this.clipExcludedMeshes.has(m));
        m.material.clippingPlanes = cut && !this.clipExcludedMeshes.has(m) ? [this.clipPlane] : [];
        // A cut part has lost its near side, so draw the inside of what is left
        const side = m.material.clippingPlanes.length ? THREE.DoubleSide : THREE.FrontSide;
        if (m.material.side !== side) { m.material.side = side; m.material.needsUpdate = true; }
        continue;
      }

      if (m.material !== m.userData.origMaterial) {
        m.material = m.userData.origMaterial;
      }
      const mat = m.material;
      mat.clippingPlanes = this.clipState.axis !== 'none' && !this.clipExcludedMeshes.has(m) ? [this.clipPlane] : [];
      const slice = this.tour && this.cutMap?.get(m);
      if (slice) mat.clippingPlanes = [slice];
      const wasClear = mat.transparent;

      if (isHighlighted) {
        mat.color.copy(SELECT_COLOR);
        if (mat.emissive) {
          mat.emissive.copy(SELECT_EMISSIVE);
          mat.emissiveIntensity = 0.42;
        }
        const film = FILM_RE.test(m.userData.resolvedKey || '');
        mat.opacity = film ? 0.38 : 1;
        mat.transparent = film;
        mat.depthWrite = !film;
      } else if (customCol) {
        mat.color.copy(customCol);
        if (mat.emissive) {
          mat.emissive.copy(customCol);
          mat.emissiveIntensity = this.tour?.keep ? 0.1 : 0.38;
        }
        mat.opacity = 1;
        if (mat.transparent) mat.needsUpdate = true;
        mat.transparent = false;
        mat.depthWrite = true;
      } else if (isProxNeighbor) {
        mat.color.copy(m.userData.origColor);
        if (mat.emissive) {
          mat.emissive.setHex(0x000000);
          mat.emissiveIntensity = 1;
        }
        mat.opacity = 0.55;
        mat.transparent = true;
        mat.depthWrite = false;
      } else if (isNeighbor) {
        mat.color.copy(m.userData.origColor);
        if (mat.emissive) {
          mat.emissive.setHex(0x000000);
          mat.emissiveIntensity = 1;
        }
        mat.opacity = m.userData.layerId === 'muscular' ? 0.07 : (m.userData.subLayer === 'nerv_cns' ? 0.10 : 0.48);
        mat.transparent = true;
        mat.depthWrite = false;
      } else if (isTranslucent || isGhostLayer) {
        mat.color.copy(m.userData.origColor);
        if (mat.emissive) {
          mat.emissive.setHex(0x000000);
          mat.emissiveIntensity = 1;
        }
        mat.opacity = isTranslucent ? 0.14 : (isProxFar ? 0.05 : (hasSpotlight ? 0.08 : 0.13));
        if (!mat.transparent) mat.needsUpdate = true;
        mat.transparent = true;
        mat.depthWrite = false;
      } else {
        mat.color.copy(m.userData.origColor);
        if (mat.emissive) {
          mat.emissive.setHex(0x000000);
          mat.emissiveIntensity = 1;
        }
        mat.opacity = m.userData.origOpacity;
        mat.transparent = m.userData.origTransparent;
        mat.depthWrite = !m.userData.origTransparent;
      }
      // Without this the graphics card keeps drawing a part solid after it was told to go see-through
      if (mat.transparent !== wasClear) mat.needsUpdate = true;
      // See-through parts show their near side only, so their insides do not pile up into fog
      const side = mat.transparent && this.clipState.axis === 'none' ? THREE.FrontSide : THREE.DoubleSide;
      if (mat.side !== side) { mat.side = side; mat.needsUpdate = true; }
    }
    if (this.tour?.lit?.size) this._dimRest();
    this._needsRender = true;
  }

  // ---- Guided tour (js/tour.js): set the scene once, then light up one part at a time ----
  tourScene(step, { hide = [], hidePlane = false } = {}) {
    this.tour.lit = null;
    this.resetPose();
    // A view can look different in the tour, for example cut open instead of see-through
    step = { ...step, ...step.tour };
    this.tour.keep = Boolean(step.keepRest);
    this.cutMap = new Map();
    for (const c of step.cuts || []) {
      const plane = new THREE.Plane().setFromNormalAndCoplanarPoint(new THREE.Vector3(...c.n).normalize(), new THREE.Vector3(...c.at));
      for (const m of this.matchKeys(c.keys)) this.cutMap.set(m, plane);
    }
    this.focusGuidedStep({ ...step, noHighlight: true, labelKeys: [], hideKeys: [...(step.hideKeys || []), ...hide], supplemental: hidePlane ? [] : step.supplemental, activePlane: hidePlane ? null : step.activePlane });
    this.guidedColorMap = new Map();
    for (const g of step.colorGroups || []) {
      const col = new THREE.Color(g.color);
      for (const m of this.matchKeys(g.keys)) this.guidedColorMap.set(m, col);
    }
    this.applyVisibilityAndStyles();
  }

  matchKeys(keys, side = 0) {
    const allow = new Set(keys.map(k => k.toLowerCase()));
    const all = [...this.allMeshes, ...(this.tour?.extra || [])].filter(m => matchesLayerAllow(allow, m.userData.resolvedKey || m.userData.supplementalId) && !m.userData.isPlane);
    const near = side ? all.filter(m => Math.sign(this._bbox(m).getCenter(new THREE.Vector3()).x) === side) : all;
    return near.length ? near : all;
  }

  tourLight(meshes, color = null) {
    this.tour.lit = new Set(meshes);
    for (const m of meshes) {
      const own = m.userData.layerId === 'cardiovascular' && !/atrium|ventricle$|papillary|leaflet/.test(m.userData.resolvedKey) ? this.guidedColorMap.get(m) || m.userData.origColor : SELECT_COLOR;
      m.userData.tourColor = color ? new THREE.Color(color) : own;
    }
    this.applyVisibilityAndStyles();
  }

  _dimRest() {
    for (const m of this.allMeshes) {
      if (!m.visible || m.userData.isPlane) continue;
      const on = this.tour.lit.has(m);
      if (on && this._isGhostMat(m.material) && m.userData.origMaterial) m.material = m.userData.origMaterial;
      const mat = m.material;
      if (this._isGhostMat(mat)) continue;
      if (on) {
        mat.color.copy(m.userData.tourColor);
        mat.emissive?.copy(m.userData.tourColor);
        mat.emissiveIntensity = 0.4;
        mat.opacity = 1;
        if (mat.transparent) mat.needsUpdate = true;
        mat.transparent = false;
        mat.depthWrite = true;
      } else if (!this.tour.keep) {
        mat.opacity = Math.min(mat.opacity, 0.2);
        if (!mat.transparent) mat.needsUpdate = true;
        mat.transparent = true;
        mat.depthWrite = false;
      }
    }
  }

  // Fits the parts in view whatever the shape of the canvas
  tourLook(meshes, dir, zoom = 1) {
    if (!meshes.length) return;
    const box = new THREE.Box3();
    meshes.forEach(m => box.union(this._bbox(m)));
    const target = box.getCenter(new THREE.Vector3());
    const r = Math.max(box.getSize(new THREE.Vector3()).length() * 0.5, 0.028);
    const half = THREE.MathUtils.degToRad(this.camera.fov / 2);
    const dist = (r / Math.sin(half)) * 1.12 * zoom / Math.min(1, this.camera.aspect * 1.1);
    this.flyTo(target.clone().addScaledVector(new THREE.Vector3(...dir).normalize(), dist), target);
  }

  // What lies under the tap, nearest first, allowing for a fingertip's width
  _tourTap() {
    const rect = this.canvas.getBoundingClientRect();
    const at = this.pointer.clone();
    const first = this._raycastPickable()[0]?.object || null;
    const near = new Set(first ? [first] : []);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      this.pointer.set(at.x + (Math.cos(a) * 24) / rect.width, at.y + (Math.sin(a) * 24) / rect.height);
      const hit = this._raycastPickable()[0]?.object;
      if (hit) near.add(hit);
    }
    this.pointer.copy(at);
    this.tour.onTap?.(first, near);
  }

  resize() {
    const parent = this.canvas.parentElement;
    if (!parent) return;
    const w = parent.clientWidth;
    const h = parent.clientHeight;
    if (w === 0 || h === 0) return;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
    this._needsRender = true;
  }

  dispose() {
    this._disposed = true;
    if (this._rafId) cancelAnimationFrame(this._rafId);
    this.controls?.dispose();
    this.slabControls?.dispose();
    this.renderer?.dispose();
  }



  _startLoop() {
    const tick = () => {
      if (this._disposed) return;
      this._rafId = requestAnimationFrame(tick);
      if (this.animCam) {
        // A tour flies slowly enough to follow; elsewhere the view just settles
        this.animCam.t = this.tour ? Math.min(1, (performance.now() - this.animCam.at) / (this.tour.flyMs || 1)) : Math.min(1, this.animCam.t + 0.07);
        const x = this.animCam.t;
        const ease = this.tour ? x * x * (3 - 2 * x) : 1 - Math.pow(1 - x, 3);
        this.camera.position.lerpVectors(this.animCam.startPos, this.animCam.endPos, ease);
        this.controls.target.lerpVectors(this.animCam.startTarget, this.animCam.endTarget, ease);
        if (this.animCam.t >= 1) this.animCam = null;
        this._needsRender = true;
      }
      this.tour?.frame?.(performance.now());
      const moved = this.controls.update() || (this.slabControls ? this.slabControls.update() : false);
      if (!moved && !this._needsRender) return;
      this._needsRender = false;
      const slabCanvas = document.getElementById('slab-canvas');
      if (this.clipState.axis !== 'none' && this.slabEnabled !== false && slabCanvas && slabCanvas.clientWidth > 10) {
        const cssW = Math.min(268, this.canvas.clientWidth);
        const cssH = Math.min(200, this.canvas.clientHeight);
        const dpr = this.renderer.getPixelRatio();
        if (cssW > 10 && cssH > 10) {
          if (!this.slabCamera) {
            this.slabCamera = new THREE.PerspectiveCamera(34, cssW / cssH, 0.01, 20);
            this.slabPlaneA = new THREE.Plane();
            this.slabPlaneB = new THREE.Plane();
            this.slabControls = new OrbitControls(this.slabCamera, slabCanvas);
            this.slabControls.enableDamping = true;
            this.slabControls.dampingFactor = 0.08;
            this.slabControls.minDistance = 0.22;
            this.slabControls.maxDistance = 3.0;
            this.slabControls.addEventListener('change', () => { this._needsRender = true; });
            let slabDown = null;
            slabCanvas.addEventListener('pointerdown', (e) => {
              slabDown = { x: e.clientX, y: e.clientY };
            });
            slabCanvas.addEventListener('pointermove', (e) => {
              if (e.buttons !== 0) return;
              const hits = this._raycastSlab(e.clientX, e.clientY, slabCanvas);
              if (hits.length) {
                const info = this.lookup.lookupMesh(hits[0].object);
                this.cb.onHover?.(info, e.clientX, e.clientY);
              } else {
                this.cb.onHover?.(null, e.clientX, e.clientY);
              }
            });
            slabCanvas.addEventListener('pointerup', (e) => {
              if (!slabDown) return;
              const dist = Math.hypot(e.clientX - slabDown.x, e.clientY - slabDown.y);
              slabDown = null;
              if (dist > 5) return;
              const hits = this._raycastSlab(e.clientX, e.clientY, slabCanvas);
              if (!hits.length) {
                this.clearSelection();
                this.cb.onSelect?.(null);
                return;
              }
              const mesh = hits[0].object;
              this.selectMeshes([mesh]);
              this._computeProximity();
              const info = this.lookup.lookupMesh(mesh);
              this.cb.onSelect?.(info, mesh);
            });
            this.resetSlabView();
          }
          this.slabCamera.aspect = cssW / cssH;
          this.slabCamera.updateProjectionMatrix();

          const half = (this.slabThickness ?? 0.05) * 0.5;
          const pos = this.clipState.pos || 0;
          const ax = this.clipState.axis;
          if (ax === 'x') {
            this.slabPlaneA.set(new THREE.Vector3(1, 0, 0), -(pos - half));
            this.slabPlaneB.set(new THREE.Vector3(-1, 0, 0), pos + half);
          } else if (ax === 'y') {
            this.slabPlaneA.set(new THREE.Vector3(0, 1, 0), -(pos - half));
            this.slabPlaneB.set(new THREE.Vector3(0, -1, 0), pos + half);
          } else {
            this.slabPlaneA.set(new THREE.Vector3(0, 0, 1), -(pos - half));
            this.slabPlaneB.set(new THREE.Vector3(0, 0, -1), pos + half);
          }

          const savedPlanes = new Map();
          for (const m of this.allMeshes) {
            if (m.userData.isPlane || !m.visible) continue;
            if (!savedPlanes.has(m.material)) savedPlanes.set(m.material, m.material.clippingPlanes);
            m.material.clippingPlanes = [this.slabPlaneA, this.slabPlaneB];
          }

          this.renderer.setScissorTest(true);
          this.renderer.setViewport(0, 0, cssW, cssH);
          this.renderer.setScissor(0, 0, cssW, cssH);
          this.renderer.clear();
          this.renderer.render(this.scene, this.slabCamera);

          const ctx = slabCanvas.getContext('2d');
          const pw = Math.round(cssW * dpr);
          const ph = Math.round(cssH * dpr);
          if (ctx && pw > 0 && ph > 0) {
            ctx.clearRect(0, 0, slabCanvas.width, slabCanvas.height);
            ctx.drawImage(this.renderer.domElement, 0, this.renderer.domElement.height - ph, pw, ph, 0, 0, slabCanvas.width, slabCanvas.height);
          }

          for (const [mat, prev] of savedPlanes.entries()) {
            mat.clippingPlanes = prev;
          }
          this.renderer.setScissorTest(false);
        }
      }

      this.renderer.setViewport(0, 0, this.canvas.clientWidth, this.canvas.clientHeight);
      this.renderer.clear();
      this.renderer.render(this.scene, this.camera);

      if (this.cb.onPinsUpdate) {
        const camDist = this.camera.position.distanceTo(this.controls.target);
        if (!this.pinsEnabled || !this.pins.length || (camDist > 2.35 && !this.tour)) {
          this.cb.onPinsUpdate([]);
        } else {
          const w = this.canvas.clientWidth;
          const h = this.canvas.clientHeight;
          const projected = this.pins.map((p) => {
            const isVis = p.meshes.some((m) => m.visible);
            const v = p.pos.clone().project(this.camera);
            return {
              id: p.id,
              label: p.label,
              x: (v.x * 0.5 + 0.5) * w,
              y: (-v.y * 0.5 + 0.5) * h,
              visible: isVis && v.z < 1 && v.x >= -0.95 && v.x <= 0.95 && v.y >= -0.95 && v.y <= 0.95
            };
          });
          this.cb.onPinsUpdate(projected);
        }
      }
    };
    tick();
  }
}
