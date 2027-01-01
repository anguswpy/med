import * as THREE from '../vendor/three/three.module.min.js';
import { SYSTEMS } from '../data/medu1110-curriculum.js';

const STORAGE_KEY = 'medu1110_recall_stats_v1';

const RECALL_ITEMS = [
  // 01 Respiratory
  { id: 'r_trachea', name: 'Trachea', systemId: 'respiratory', subregion: 'Lower Respiratory Tract', meshKeys: ['trachea'], clue: 'C-shaped hyaline cartilage rings; bifurcates at the carina.', pearl: 'Anterior to the oesophagus.' },
  { id: 'r_epiglottis', name: 'Epiglottis', systemId: 'respiratory', subregion: 'Larynx', meshKeys: ['epiglottis'], clue: 'Leaf-shaped elastic cartilage that closes the laryngeal inlet during swallowing.', pearl: 'Attaches to the thyroid cartilage.' },
  { id: 'r_thyroid_cart', name: 'Thyroid Cartilage', systemId: 'respiratory', subregion: 'Larynx', meshKeys: ['thyroid cartilage'], clue: 'Largest laryngeal cartilage forming the laryngeal prominence.', pearl: 'Landmark for emergency cricothyrotomy.' },
  { id: 'r_cricoid', name: 'Cricoid Cartilage', systemId: 'respiratory', subregion: 'Larynx', meshKeys: ['cricoid cartilage'], clue: 'The only complete ring of cartilage in the airway.', pearl: 'Articulates with arytenoid cartilages.' },
  { id: 'r_diaphragm', name: 'Diaphragm', systemId: 'respiratory', subregion: 'Pleurae & Diaphragm', meshKeys: ['diaphragm'], clue: 'Dome-shaped chief muscle of inspiration.', pearl: 'Innervated by the phrenic nerve (C3–C5).' },
  { id: 'r_right_lung', name: 'Right Lung', systemId: 'respiratory', subregion: 'Lungs', meshKeys: ['superior lobe of right lung', 'middle lobe of right lung', 'inferior lobe of right lung'], clue: 'Has 3 lobes separated by horizontal and oblique fissures.', pearl: 'Shorter and wider due to the liver below.' },
  { id: 'r_left_lung', name: 'Left Lung', systemId: 'respiratory', subregion: 'Lungs', meshKeys: ['superior lobe of left lung', 'inferior lobe of left lung'], clue: 'Has 2 lobes, a cardiac notch, and a lingula.', pearl: 'Narrower due to the heart.' },

  // 02 Cardiovascular
  { id: 'c_aortic_arch', name: 'Aortic Arch', systemId: 'cardiovascular', subregion: 'Great Vessels', meshKeys: ['aortic arch'], clue: 'Gives off brachiocephalic trunk, left common carotid, and left subclavian.', pearl: 'Curves over the left pulmonary artery.' },
  { id: 'c_svc', name: 'Superior Vena Cava', systemId: 'cardiovascular', subregion: 'Great Vessels', meshKeys: ['superior vena cava'], clue: 'Drains head, neck, upper limbs, and thorax into the right atrium.', pearl: 'Receives the azygos vein posteriorly.' },
  { id: 'c_azygos', name: 'Azygos Vein', systemId: 'cardiovascular', subregion: 'Thoracic Veins', meshKeys: ['azygos vein'], clue: 'Ascends on the right side of thoracic vertebrae and arches into the SVC.', pearl: 'Collateral pathway between IVC and SVC.' },
  { id: 'c_portal', name: 'Hepatic Portal Vein', systemId: 'cardiovascular', subregion: 'Portal System', meshKeys: ['hepatic portal vein'], clue: 'Formed by SMV + splenic vein; delivers GI blood to the liver.', pearl: 'Portal hypertension causes oesophageal varices.' },
  { id: 'c_coronary_sinus', name: 'Coronary Sinus', systemId: 'cardiovascular', subregion: 'Coronary Circulation', meshKeys: ['coronary sinus'], clue: 'Collects cardiac venous blood and empties into the right atrium.', pearl: 'Lies in the posterior atrioventricular groove.' },

  // 03 Lymphatic
  { id: 'l_thoracic_duct', name: 'Thoracic Duct', systemId: 'lymphatic', subregion: 'Lymphatic Ducts', meshKeys: ['sup:thoracic_duct'], clue: 'Drains 3/4 of the body into the left venous angle.', pearl: 'Injury causes chylothorax.' },
  { id: 'l_cisterna', name: 'Cisterna Chyli', systemId: 'lymphatic', subregion: 'Lymphatic Ducts', meshKeys: ['sup:cisterna_chyli'], clue: 'Dilated sac at L1–L2 where the thoracic duct begins.', pearl: 'Receives lumbar and intestinal trunks.' },
  { id: 'l_spleen', name: 'Spleen', systemId: 'lymphatic', subregion: 'Lymphoid Organs', meshKeys: ['sup:spleen'], clue: 'Largest lymphoid organ; lies in the left hypochondrium beneath ribs 9–11.', pearl: 'Blunt trauma can cause intraperitoneal haemorrhage.' },
  { id: 'l_thymus', name: 'Thymus', systemId: 'lymphatic', subregion: 'Lymphoid Organs', meshKeys: ['sup:thymus'], clue: 'Bilobed primary lymphoid organ posterior to the manubrium.', pearl: 'Site of T-cell maturation; involutes after puberty.' },

  // 04 Nervous
  { id: 'n_corpus_callosum', name: 'Corpus Callosum', systemId: 'nervous', subregion: 'Brain (Medial)', meshKeys: ['corpus callosum'], clue: 'Thick commissural bundle interconnecting both cerebral hemispheres.', pearl: 'Forms the roof of the lateral ventricles.' },
  { id: 'n_hippocampus', name: 'Hippocampus', systemId: 'nervous', subregion: 'Limbic System', meshKeys: ['hippocampus'], clue: 'Medial temporal lobe structure essential for declarative memory.', pearl: 'Early atrophy in Alzheimer\'s disease.' },
  { id: 'n_thalamus', name: 'Thalamus', systemId: 'nervous', subregion: 'Diencephalon', meshKeys: ['thalamus'], clue: 'Major sensory and motor relay station to the cerebral cortex.', pearl: 'Forms the lateral wall of the 3rd ventricle.' },
  { id: 'n_pons', name: 'Pons', systemId: 'nervous', subregion: 'Brainstem', meshKeys: ['pons'], clue: 'Bulging brainstem segment between midbrain and medulla oblongata.', pearl: 'CN V (trigeminal) emerges from it.' },
  { id: 'n_medulla', name: 'Medulla Oblongata', systemId: 'nervous', subregion: 'Brainstem', meshKeys: ['medulla oblongata'], clue: 'Lowest brainstem segment housing vital cardiovascular and respiratory centers.', pearl: 'Continues through foramen magnum as spinal cord.' },
  { id: 'n_caudate', name: 'Caudate Nucleus', systemId: 'nervous', subregion: 'Basal Ganglia', meshKeys: ['caudate nucleus'], clue: 'C-shaped basal ganglia nucleus curving around the thalamus.', pearl: 'Atrophies in Huntington\'s disease.' },

  // 05 Musculoskeletal
  { id: 'm_clavicle', name: 'Clavicle', systemId: 'musculoskeletal', subregion: 'Upper Limb', meshKeys: ['clavicle'], clue: 'S-shaped bone strutting the shoulder laterally from the manubrium.', pearl: 'Most commonly fractured bone.' },
  { id: 'm_scapula', name: 'Scapula', systemId: 'musculoskeletal', subregion: 'Upper Limb', meshKeys: ['scapula'], clue: 'Flat triangular shoulder blade with spine, acromion, and glenoid cavity.', pearl: 'Attachment site for rotator cuff muscles.' },
  { id: 'm_humerus', name: 'Humerus', systemId: 'musculoskeletal', subregion: 'Upper Limb', meshKeys: ['humerus'], clue: 'Arm bone articulating proximally at the shoulder and distally at the elbow.', pearl: 'Radial nerve runs in its radial groove.' },
  { id: 'm_femur', name: 'Femur', systemId: 'musculoskeletal', subregion: 'Lower Limb', meshKeys: ['femur'], clue: 'Longest and strongest bone in the body, with greater/lesser trochanters.', pearl: 'Femoral neck fracture risks avascular necrosis.' },
  { id: 'm_sciatic', name: 'Sciatic Nerve', systemId: 'musculoskeletal', subregion: 'Lower Limb Nerves', meshKeys: ['sciatic nerve'], clue: 'Largest peripheral nerve; supplies posterior thigh and bifurcates into tibial and common fibular.', pearl: 'Exits pelvis inferior to piriformis.' },

  // 06 Digestive
  { id: 'd_stomach', name: 'Stomach', systemId: 'digestive', subregion: 'Alimentary Canal', meshKeys: ['stomach'], clue: 'J-shaped muscular organ with cardia, fundus, body, pylorus, and rugae.', pearl: 'Three smooth muscle layers churn chyme.' },
  { id: 'd_liver', name: 'Liver', systemId: 'digestive', subregion: 'Accessory Organs', meshKeys: ['liver'], clue: 'Largest internal organ; receives 75% portal vein and 25% hepatic artery.', pearl: 'Hexagonal lobules with portal triads.' },
  { id: 'd_gallbladder', name: 'Gallbladder', systemId: 'digestive', subregion: 'Accessory Organs', meshKeys: ['gallbladder'], clue: 'Pear-shaped sac on the visceral surface of the liver storing bile.', pearl: 'Gallstones can impact in the cystic duct.' },
  { id: 'd_pancreas', name: 'Pancreas', systemId: 'digestive', subregion: 'Accessory Organs', meshKeys: ['pancreas'], clue: 'Retroperitoneal gland whose head sits inside the duodenal C-loop.', pearl: 'Head tumours can cause painless obstructive jaundice.' },
  { id: 'd_duodenum', name: 'Duodenum', systemId: 'digestive', subregion: 'Small Intestine', meshKeys: ['duodenum'], clue: 'C-shaped first part of the small intestine receiving bile and pancreatic juice.', pearl: 'Curves around the head of the pancreas.' },

  // 07 Urogenital
  { id: 'u_kidney', name: 'Kidney', systemId: 'urogenital', subregion: 'Urinary Tract', meshKeys: ['kidney'], clue: 'Retroperitoneal organ with cortex, renal pyramids, calyces, and pelvis.', pearl: 'Right kidney sits slightly lower than left.' },
  { id: 'u_ureter', name: 'Ureter', systemId: 'urogenital', subregion: 'Urinary Tract', meshKeys: ['ureter'], clue: 'Retroperitoneal muscular tube conveying urine to the bladder.', pearl: '3 stone obstruction sites: PUJ, pelvic brim, VUJ.' },
  { id: 'u_bladder', name: 'Urinary Bladder', systemId: 'urogenital', subregion: 'Urinary Tract', meshKeys: ['urinary bladder'], clue: 'Hollow muscular reservoir posterior to the pubic symphysis.', pearl: 'Contains the smooth triangular trigone.' },
  { id: 'u_prostate', name: 'Prostate', systemId: 'urogenital', subregion: 'Male Reproductive', meshKeys: ['prostate'], clue: 'Accessory gland surrounding the prostatic urethra inferior to the bladder.', pearl: 'BPH compresses the prostatic urethra.' },
  { id: 'u_uterus', name: 'Uterus', systemId: 'urogenital', subregion: 'Female Reproductive', meshKeys: ['sup:uterus'], clue: 'Inverted pear-shaped anteverted/anteflexed organ between bladder and rectum.', pearl: 'Pouch of Douglas lies posteriorly.' },

  // Expanded High-Yield Major Structures
  { id: 'm_frontal', name: 'Frontal Bone', systemId: 'musculoskeletal', subregion: 'Skull', meshKeys: ['frontal bone'], clue: 'Forms the forehead and superior orbital rims; houses frontal paranasal sinuses.', pearl: 'Articulates with parietal bones at the coronal suture.' },
  { id: 'm_mandible', name: 'Mandible', systemId: 'musculoskeletal', subregion: 'Skull', meshKeys: ['mandible'], clue: 'Only movable bone of the skull; articulates at the temporomandibular joint (TMJ).', pearl: 'Mental foramen transmits the mental nerve and vessels.' },
  { id: 'm_sternum', name: 'Sternum', systemId: 'musculoskeletal', subregion: 'Thoracic Cage', meshKeys: ['manubrium of sternum', 'body of sternum', 'xiphoid process'], clue: 'Flat midline breastbone: manubrium, body, and xiphoid process.', pearl: 'Sternal angle (T4–T5) marks the 2nd costal cartilage.' },
  { id: 'm_scaphoid', name: 'Scaphoid Bone', systemId: 'musculoskeletal', subregion: 'Hand & Wrist', meshKeys: ['scaphoid bone'], clue: 'Most commonly fractured carpal bone (radial side of wrist, anatomical snuffbox).', pearl: 'Retrograde blood supply risks avascular necrosis.' },
  { id: 'm_patella', name: 'Patella', systemId: 'musculoskeletal', subregion: 'Lower Limb', meshKeys: ['patella'], clue: 'Largest sesamoid bone, embedded within the quadriceps tendon.', pearl: 'Increases the mechanical leverage of the quadriceps.' },
  { id: 'm_calcaneus', name: 'Calcaneus', systemId: 'musculoskeletal', subregion: 'Foot', meshKeys: ['calcaneus'], clue: 'Largest tarsal bone forming the heel; attachment for the Achilles tendon.', pearl: 'Supports the talus.' },
  { id: 'm_pec_major', name: 'Pectoralis Major', systemId: 'musculoskeletal', subregion: 'Thorax & Shoulder', meshKeys: ['clavicular head of pectoralis major muscle', 'sternocostal head of pectoralis major muscle', '(abdominal part of pectoralis major muscle)'], clue: 'Fan-shaped superficial chest muscle adducting and medially rotating the humerus.', pearl: 'Forms the anterior axillary fold.' },
  { id: 'm_biceps', name: 'Biceps Brachii', systemId: 'musculoskeletal', subregion: 'Upper Limb', meshKeys: ['long head of biceps brachii', 'short head of biceps brachii'], clue: 'Two-headed anterior arm muscle that supinates the forearm and flexes the elbow.', pearl: 'Tested by the C5–C6 biceps reflex.' },
  { id: 'm_rectus_fem', name: 'Rectus Femoris', systemId: 'musculoskeletal', subregion: 'Lower Limb', meshKeys: ['rectus femoris muscle'], clue: 'Only quadriceps muscle crossing both hip (flexion) and knee (extension).', pearl: 'Inserts into the patella and tibial tuberosity.' },
  { id: 'm_gastroc', name: 'Gastrocnemius', systemId: 'musculoskeletal', subregion: 'Lower Limb', meshKeys: ['lateral head of gastrocnemius', 'medial head of gastrocnemius'], clue: 'Superficial two-headed calf muscle plantarflexing the ankle and flexing the knee.', pearl: 'Unites with soleus to form the calcaneal (Achilles) tendon.' },
  { id: 'c_rv', name: 'Right Ventricle', systemId: 'cardiovascular', subregion: 'Heart Chambers', meshKeys: ['right ventricle'], clue: 'Crescent-shaped anterior chamber pumping deoxygenated blood to the pulmonary trunk.', pearl: 'Contains the moderator band (septomarginal trabecula).' },
  { id: 'c_lv', name: 'Left Ventricle', systemId: 'cardiovascular', subregion: 'Heart Chambers', meshKeys: ['left ventricle'], clue: 'Thick-walled conical chamber pumping oxygenated blood into the ascending aorta.', pearl: 'Myocardium is ~3x thicker than the right ventricle.' },
  { id: 'c_asc_aorta', name: 'Ascending Aorta', systemId: 'cardiovascular', subregion: 'Great Vessels', meshKeys: ['ascending aorta'], clue: 'Emerges from the left ventricle; gives off the left and right coronary arteries.', pearl: 'Enclosed within the fibrous pericardium.' },
  { id: 'c_ivc', name: 'Inferior Vena Cava', systemId: 'cardiovascular', subregion: 'Great Vessels', meshKeys: ['inferior vena cava (thoracic part)', 'inferior vena cava (abdominal part)'], clue: 'Formed at L5 by common iliac veins; pierces diaphragm at T8 into right atrium.', pearl: 'Ascends retroperitoneally to the right of the abdominal aorta.' },
  { id: 'n_cerebellum', name: 'Cerebellum', systemId: 'nervous', subregion: 'Hindbrain', meshKeys: ['central lobule', 'wing of central lobule', 'culmen', 'declive', 'folium of vermis', 'tuber of vermis', 'pyramis of vermis', 'uvula of vermis', 'nodule of vermis', 'superior semilunar lobule', 'inferior semilunar lobule', 'gracile lobule', 'biventral lobule', 'anterior quadrangular lobule', 'posterior quadrangular lobule', 'tonsil of cerebellum', 'lingula of cerebellum'], clue: 'Posterior cranial fossa structure coordinating posture, balance, and fine motor control.', pearl: 'Ipsilateral ataxia occurs with cerebellar lesions.' },
  { id: 'm_median_n', name: 'Median Nerve', systemId: 'musculoskeletal', subregion: 'Upper Limb Nerves', meshKeys: ['median nerve'], clue: 'Travels through the carpal tunnel to supply the thenar muscles and lateral 3.5 digits.', pearl: 'Carpal tunnel syndrome causes paresthesia in lateral 3.5 digits.' },
  { id: 'd_trans_colon', name: 'Transverse Colon', systemId: 'digestive', subregion: 'Large Intestine', meshKeys: ['transverse colon'], clue: 'Intraperitoneal colon segment suspended by the transverse mesocolon.', pearl: 'Exhibits taeniae coli and haustra.' },
  { id: 'd_oesophagus', name: 'Oesophagus', systemId: 'digestive', subregion: 'Alimentary Canal', meshKeys: ['oesophagus'], clue: 'Muscular tube posterior to the trachea; pierces the diaphragm at T10.', pearl: 'Lower oesophageal sphincter prevents acid reflux.' },

  // Additional High-Yield Clinically Significant Structures
  { id: 'r_rm_bronchus', name: 'Right Main Bronchus', systemId: 'respiratory', subregion: 'Bronchial Tree', meshKeys: ['right main bronchus'], clue: 'Wider, shorter, and more vertical than the left primary bronchus.', pearl: 'Most common site for aspirated foreign bodies.' },
  { id: 'r_lm_bronchus', name: 'Left Main Bronchus', systemId: 'respiratory', subregion: 'Bronchial Tree', meshKeys: ['left main bronchus'], clue: 'Longer and more horizontal primary bronchus passing beneath the aortic arch.', pearl: 'Separated from right main bronchus at the carina (T4–T5).' },
  { id: 'r_phrenic', name: 'Phrenic Nerve', systemId: 'respiratory', subregion: 'Innervation', meshKeys: ['phrenic nerve'], clue: 'Originates from C3–C5 and descends anterior to the scalenus anterior and lung root.', pearl: 'Sole motor supply to the diaphragm ("C3, 4, 5 keeps the diaphragm alive").' },
  { id: 'c_mitral', name: 'Mitral (Bicuspid) Valve', systemId: 'cardiovascular', subregion: 'Heart Valves', meshKeys: ['posterior leaflet of left atrioventricular valve'], clue: 'Two-cusp valve guarding the left atrioventricular orifice.', pearl: 'Best auscultated at the left 5th ICS, midclavicular line (cardiac apex).' },
  { id: 'c_tricuspid', name: 'Tricuspid Valve', systemId: 'cardiovascular', subregion: 'Heart Valves', meshKeys: ['inferior leaflet of right atrioventricular valve', 'septal leaflet of right atrioventricular valve'], clue: 'Three-cusp valve between the right atrium and right ventricle.', pearl: 'Best auscultated at the left 4th–5th ICS sternal border.' },
  { id: 'c_aortic_valve', name: 'Aortic Valve', systemId: 'cardiovascular', subregion: 'Heart Valves', meshKeys: ['left coronary leaflet', 'right coronary leaflet', 'non-coronary leaflet'], clue: 'Three semilunar cusps preventing diastolic backflow from the ascending aorta.', pearl: 'Best auscultated at the right 2nd ICS sternal border.' },
  { id: 'c_pulm_trunk', name: 'Pulmonary Trunk', systemId: 'cardiovascular', subregion: 'Great Vessels', meshKeys: ['pulmonary trunk'], clue: 'Carries deoxygenated blood from the right ventricle and bifurcates into pulmonary arteries.', pearl: 'Only arterial trunk carrying deoxygenated blood in adults.' },
  { id: 'c_lad', name: 'Anterior Interventricular Artery (LAD)', systemId: 'cardiovascular', subregion: 'Coronary Circulation', meshKeys: ['anterior interventricular artery'], clue: 'Runs in the anterior interventricular sulcus supplying both ventricles and anterior 2/3 of IV septum.', pearl: 'Most commonly occluded coronary vessel ("widowmaker").' },
  { id: 'c_rca', name: 'Right Coronary Artery', systemId: 'cardiovascular', subregion: 'Coronary Circulation', meshKeys: ['right coronary artery'], clue: 'Runs in the right coronary sulcus supplying the SA/AV nodes and right ventricle.', pearl: 'Occlusion can cause SA/AV nodal conduction block.' },
  { id: 'c_ijv', name: 'Internal Jugular Vein', systemId: 'cardiovascular', subregion: 'Head & Neck Veins', meshKeys: ['internal jugular vein'], clue: 'Drains the dural venous sinuses and joins the subclavian vein to form the brachiocephalic vein.', pearl: 'Used clinically for central venous pressure (CVP) cannulation.' },
  { id: 'c_femoral_a', name: 'Femoral Artery', systemId: 'cardiovascular', subregion: 'Lower Limb Arteries', meshKeys: ['femoral artery'], clue: 'Continuation of external iliac artery distal to the inguinal ligament.', pearl: 'Palpated at the mid-inguinal point; site for arterial catheterization.' },
  { id: 'c_popliteal_a', name: 'Popliteal Artery', systemId: 'cardiovascular', subregion: 'Lower Limb Arteries', meshKeys: ['popliteal artery'], clue: 'Deepest structure in the popliteal fossa resting against the posterior knee capsule.', pearl: 'At risk in posterior knee dislocation or supracondylar femur fracture.' },
  { id: 'c_gsv', name: 'Great Saphenous Vein', systemId: 'cardiovascular', subregion: 'Lower Limb Veins', meshKeys: ['great saphenous vein'], clue: 'Longest superficial vein ascending anterior to the medial malleolus into the femoral vein.', pearl: 'Classic landmark anterior to medial malleolus for venous cutdown and CABG graft.' },
  { id: 'l_rld', name: 'Right Lymphatic Duct', systemId: 'lymphatic', subregion: 'Lymphatic Ducts', meshKeys: ['sup:right_lymphatic_duct'], clue: 'Short duct draining the right head/neck, right upper limb, and right thorax.', pearl: 'Empties into the right venous angle.' },
  { id: 'l_tonsils', name: "Waldeyer's Tonsillar Ring", systemId: 'lymphatic', subregion: 'Lymphoid Organs', meshKeys: ['sup:tonsils'], clue: 'Ring of pharyngeal, tubal, palatine, and lingual lymphoid tissue guarding the aerodigestive inlet.', pearl: 'Palatine tonsils lie in the tonsillar fossa between palatoglossal and palatopharyngeal arches.' },
  { id: 'n_internal_cap', name: 'Internal Capsule', systemId: 'nervous', subregion: 'White Matter Tracts', meshKeys: ['internal capsule'], clue: 'V-shaped projection fiber bundle between thalamus/caudate and lentiform nucleus.', pearl: 'Lacunar stroke here causes pure motor hemiparesis.' },
  { id: 'n_pituitary', name: 'Pituitary Gland (Hypophysis)', systemId: 'nervous', subregion: 'Diencephalon', meshKeys: ['adenohypophysis', 'neurohypophysis'], clue: 'Master endocrine gland suspended from the hypothalamus inside the sella turcica.', pearl: 'Macroadenomas compress the optic chiasm above, causing bitemporal hemianopia.' },
  { id: 'n_midbrain', name: 'Midbrain', systemId: 'nervous', subregion: 'Brainstem', meshKeys: ['midbrain'], clue: 'Superior brainstem segment containing cerebral peduncles, substantia nigra, and cerebral aqueduct.', pearl: 'CN III and CN IV emerge from the midbrain; aqueduct blockage causes hydrocephalus.' },
  { id: 'n_spinal_cord', name: 'Spinal Cord', systemId: 'nervous', subregion: 'Central Nervous System', meshKeys: ['white matter of spinal cord', 'anterior horn of spinal cord', 'posterior horn of spinal cord'], clue: 'Extends from the foramen magnum to the conus medullaris at L1–L2 in adults.', pearl: 'Lumbar puncture is performed safely at L3–L4 or L4–L5 below the conus.' },
  { id: 'n_vagus', name: 'Vagus Nerve (CN X)', systemId: 'nervous', subregion: 'Cranial Nerves', meshKeys: ['vagus nerve (x)'], clue: 'Longest cranial nerve providing parasympathetic innervation to thoracic and foregut/midgut viscera.', pearl: 'Recurrent laryngeal branch injury causes hoarseness.' },
  { id: 'n_optic_chiasm', name: 'Optic Chiasm', systemId: 'nervous', subregion: 'Cranial Nerves', meshKeys: ['optic chiasm'], clue: 'X-shaped decussation of nasal retinal fibers superior to the pituitary fossa.', pearl: 'Compression produces bitemporal hemianopia.' },
  { id: 'm_supraspinatus', name: 'Supraspinatus', systemId: 'musculoskeletal', subregion: 'Rotator Cuff', meshKeys: ['supraspinatus muscle'], clue: 'Rotator cuff muscle initiating the first 0–15° of shoulder abduction.', pearl: 'Most frequently torn rotator cuff tendon (subacromial impingement).' },
  { id: 'm_deltoid', name: 'Deltoid', systemId: 'musculoskeletal', subregion: 'Shoulder', meshKeys: ['acromial part of deltoid muscle', 'clavicular part of deltoid muscle', 'scapular spinal part of deltoid muscle'], clue: 'Multipennate shoulder muscle abducting the arm from 15–90° (axillary nerve).', pearl: 'Surgical neck humeral fracture paralyzes deltoid, flattening the shoulder.' },
  { id: 'm_triceps', name: 'Triceps Brachii', systemId: 'musculoskeletal', subregion: 'Upper Limb', meshKeys: ['medial head of triceps brachii', 'lateral head of triceps brachii', 'long head of triceps brachii'], clue: 'Three-headed posterior arm muscle extending the elbow (radial nerve).', pearl: 'Tested by the C7 triceps reflex.' },
  { id: 'm_radius', name: 'Radius', systemId: 'musculoskeletal', subregion: 'Upper Limb', meshKeys: ['radius'], clue: 'Lateral forearm bone pivoting during pronation/supination and bearing main wrist load.', pearl: 'Distal radius fracture (Colles) produces a dinner-fork deformity.' },
  { id: 'm_ulna', name: 'Ulna', systemId: 'musculoskeletal', subregion: 'Upper Limb', meshKeys: ['ulna'], clue: 'Medial forearm bone forming the hinge olecranon articulation at the elbow.', pearl: 'Subcutaneous posterior border is easily palpated.' },
  { id: 'm_tibia', name: 'Tibia', systemId: 'musculoskeletal', subregion: 'Lower Limb', meshKeys: ['tibia'], clue: 'Weight-bearing medial leg bone with tibial tuberosity and medial malleolus.', pearl: 'Distal shaft fractures have slow union due to poor blood supply.' },
  { id: 'm_fibula', name: 'Fibula', systemId: 'musculoskeletal', subregion: 'Lower Limb', meshKeys: ['fibula'], clue: 'Slender lateral leg bone forming the lateral malleolus; non-weight-bearing.', pearl: 'Common fibular nerve wraps around its neck (risk of foot drop).' },
  { id: 'm_gluteus_med', name: 'Gluteus Medius', systemId: 'musculoskeletal', subregion: 'Hip & Gluteal', meshKeys: ['gluteus medius muscle'], clue: 'Hip abductor stabilizing the pelvis during single-leg stance (superior gluteal nerve).', pearl: 'Weakness causes a positive Trendelenburg sign.' },
  { id: 'm_tib_ant', name: 'Tibialis Anterior', systemId: 'musculoskeletal', subregion: 'Lower Limb', meshKeys: ['tibialis anterior muscle'], clue: 'Anterior compartment leg muscle dorsiflexing and inverting the foot (deep fibular nerve).', pearl: 'Paralysis produces foot drop and high-stepping gait.' },
  { id: 'm_sacrum', name: 'Sacrum', systemId: 'musculoskeletal', subregion: 'Axial Skeleton', meshKeys: ['sacrum'], clue: 'Triangular fusion of 5 sacral vertebrae transmitting axial weight to the pelvic girdle.', pearl: 'Sacroiliac joints transfer body weight to the hip bones.' },
  { id: 'd_appendix', name: 'Vermiform Appendix', systemId: 'digestive', subregion: 'Large Intestine', meshKeys: ['vermiform appendix'], clue: 'Blind lymphoid-rich pouch arising from the posteromedial caecum where taeniae coli converge.', pearl: 'Pain shifts from periumbilical (T10) to McBurney point (RLQ).' },
  { id: 'd_rectum', name: 'Rectum', systemId: 'digestive', subregion: 'Large Intestine', meshKeys: ['rectum'], clue: 'Pelvic continuation of sigmoid colon beginning at S3; lacks taeniae coli.', pearl: 'Portocaval anastomosis via superior and middle/inferior rectal veins.' },
  { id: 'd_bile_duct', name: 'Common Bile Duct', systemId: 'digestive', subregion: 'Biliary Tree', meshKeys: ['bile duct'], clue: 'Formed by common hepatic + cystic ducts; joins main pancreatic duct at hepatopancreatic ampulla.', pearl: 'Obstruction causes obstructive jaundice (dark urine, pale stools).' },
  { id: 'u_renal_art', name: 'Renal Artery', systemId: 'urogenital', subregion: 'Renal Vasculature', meshKeys: ['right renal artery', 'left renal artery'], clue: 'Lateral branch of abdominal aorta at L1–L2; right passes posterior to the IVC.', pearl: 'Stenosis triggers secondary hypertension via RAAS activation.' },
  { id: 'u_adrenal', name: 'Suprarenal (Adrenal) Gland', systemId: 'urogenital', subregion: 'Endocrine', meshKeys: ['suprarenal gland'], clue: 'Retroperitoneal gland sitting on the superomedial pole of each kidney inside renal fascia.', pearl: 'Cortex secretes steroid hormones; medulla secretes catecholamines.' },
  { id: 'u_testis', name: 'Testis', systemId: 'urogenital', subregion: 'Male Reproductive', meshKeys: ['testis'], clue: 'Paired gonads producing spermatozoa and testosterone; left hangs lower than right.', pearl: 'Lymphatics drain to para-aortic nodes (not superficial inguinal).' },
  { id: 'u_epididymis', name: 'Epididymis', systemId: 'urogenital', subregion: 'Male Reproductive', meshKeys: ['epididymis'], clue: 'Coiled duct along posterior testis where spermatozoa mature and gain motility.', pearl: 'Continuous distally with the ductus deferens.' },
  { id: 'u_ovary', name: 'Ovary', systemId: 'urogenital', subregion: 'Female Reproductive', meshKeys: ['sup:ovary'], clue: 'Paired pelvic gonads producing oocytes and estrogen/progesterone; suspended by suspensory ligament.', pearl: 'Ovarian vessels traverse the suspensory (infundibulopelvic) ligament.' }
];

export class RecallQuiz {
  constructor(viewer, containerEl) {
    this.viewer = viewer;
    this.el = containerEl;
    this.filterSys = 'all';
    this.quizMode = 'type'; // 'type' | 'speed'
    this.typingTier = 3;    // 1: Trace, 2: Guided, 3: Pure Recall
    this.reviewMissedOnly = false;
    this.current = null;
    this.answered = false;
    this.typed = '';
    this.revealedCount = 0;
    this.roundSolved = 0;
    this.roundSize = 10;
    this.lastClickedName = null;
    this._speedStart = 0;
    this._speedInterval = null;
    this.destroyed = false;
    this.stats = this._loadStats();
    this._bindGlobalKeys();
  }

  _loadStats() {
    try {
      const s = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
      return { correct: s.correct || 0, total: s.total || 0, streak: s.streak || 0, speedPts: s.speedPts || 0, missedIds: Array.isArray(s.missedIds) ? s.missedIds : [] };
    } catch {
      return { correct: 0, total: 0, streak: 0, speedPts: 0, missedIds: [] };
    }
  }

  stopTimer() {
    if (this._speedInterval) {
      clearInterval(this._speedInterval);
      this._speedInterval = null;
    }
  }

  _saveStats() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.stats));
  }

  destroy() {
    this.destroyed = true;
    this.stopTimer();
    if (this._onKeyDown) {
      window.removeEventListener('keydown', this._onKeyDown);
      this._onKeyDown = null;
    }
  }

  _bindGlobalKeys() {
    this._onKeyDown = (e) => {
      if (!this.el || !this.el.isConnected || this.el.classList.contains('hidden') || !this.current) return;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
      if (document.getElementById('di-island')?.classList.contains('is-open')) return;

      if (e.key === 'Tab' && !this.answered) {
        e.preventDefault();
        this.revealedCount += 1;
        this._updateBoard();
        return;
      }
      if (e.key === 'Enter') {
        e.preventDefault();
        if (this.answered) this.startQuestion();
        else if (this.typed.length > 0) this.checkTypedAnswer();
        return;
      }
      if (this.answered) return;

      if (e.key === 'Backspace') {
        e.preventDefault();
        this.typed = this.typed.slice(0, -1);
        this._updateBoard();
        return;
      }
      if (/^[a-zA-Z]$/.test(e.key) && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        const pureTarget = this.current.name.replace(/[^a-zA-Z]/g, '');
        if (this.typed.length < pureTarget.length) {
          this.typed += e.key;
          this._updateBoard();
          if (this.typed.toLowerCase() === pureTarget.toLowerCase()) {
            this.submitAnswer(true);
          }
        }
      }
    };
    window.addEventListener('keydown', this._onKeyDown);
  }

  getPool() {
    // Ask only about parts the model can light up
    let pool = RECALL_ITEMS.filter((s) => (this.filterSys === 'all' || s.systemId === this.filterSys) && s.meshKeys.some((k) => this.viewer.meshIndex.has(k)));
    if (this.reviewMissedOnly && this.stats.missedIds?.length) {
      const missedSet = new Set(this.stats.missedIds);
      const filtered = pool.filter((s) => missedSet.has(s.id));
      if (filtered.length) pool = filtered;
    }
    return pool;
  }

  startQuestion() {
    this.stopTimer();
    const pool = this.getPool();
    if (!pool.length) {
      this.current = null;
      this.render();
      return;
    }

    const prevId = this.current?.id;
    let pick = pool[Math.floor(Math.random() * pool.length)];
    if (pool.length > 1 && pick.id === prevId) {
      pick = pool[(pool.indexOf(pick) + 1) % pool.length];
    }
    this.current = pick;
    this.answered = false;
    this.typed = '';
    this.revealedCount = 0;
    this.lastClickedName = null;

    this.viewer.clearGuidedDissection();
    this.viewer.setClipping('none', 0, false, false);

    if (this.quizMode === 'speed') {
      this._setupSpeedScene(pick);
      this._speedStart = performance.now();
      this._speedInterval = setInterval(() => {
        const el = this.el.querySelector('#speed-timer');
        if (el) el.textContent = `${((performance.now() - this._speedStart) / 1000).toFixed(1)}s`;
      }, 100);
      this.render();
      return;
    }

    const sys = SYSTEMS.find((x) => x.id === pick.systemId);
    if (sys) {
      this.viewer.setLayers(sys.layers, sys.ghostLayers, sys.supplemental);
      this.viewer.setFemalePelvisMode(pick.id === 'u_uterus');
    }
    const offsetMap = {
      c_coronary_sinus: [0.08, 0.02, -0.34],
      c_azygos: [-0.12, 0.04, -0.42],
      m_scapula: [0.15, 0.04, -0.55]
    };
    if (pick.systemId === 'nervous') {
      this.viewer.setLayers(['nervous'], [], []);
      this.viewer.spotlightKeys(pick.meshKeys, offsetMap[pick.id] || [0.22, 0.04, 0.34], true);
      if (['n_corpus_callosum', 'n_thalamus', 'n_hippocampus', 'n_caudate', 'n_pons', 'n_medulla'].includes(pick.id)) {
        this.viewer.clipExcludedMeshes = new Set(this.viewer.selectedMeshes);
        this.viewer.setClipping('x', 0.002, false, false);
      }
    } else {
      this.viewer.spotlightKeys(pick.meshKeys, offsetMap[pick.id] || sys?.cameraOffset || [0.2, 0.06, 0.65], true);
    }
    this.render();
  }

  _setupSpeedScene(pick) {
    this.viewer.selectedMeshes.clear();
    this.viewer.spotlightMode = false;
    this.viewer.pins = [];
    this.viewer.setFemalePelvisMode(pick.id === 'u_uterus');
    if (pick.systemId === 'respiratory') {
      this.viewer.setLayers(['visceral', 'skeleton'], ['skeleton'], []);
      this.viewer.activeSubLayers = new Set(pick.id === 'r_diaphragm' ? ['respiratory', 'skel_thorax', 'skel_spine', 'musc_deep_trunk'] : ['respiratory', 'skel_thorax', 'skel_spine']);
      if (pick.id === 'r_diaphragm') this.viewer.activeLayers.add('muscular');
    } else if (pick.systemId === 'cardiovascular') {
      this.viewer.setLayers(['cardiovascular', 'skeleton'], ['skeleton'], []);
    } else if (pick.systemId === 'lymphatic') {
      this.viewer.setLayers(['skeleton', 'cardiovascular'], ['skeleton', 'cardiovascular'], ['lymphatic']);
    } else if (pick.systemId === 'nervous') {
      this.viewer.setLayers(['nervous'], [], []);
      if (['n_corpus_callosum', 'n_thalamus', 'n_hippocampus', 'n_caudate', 'n_pons', 'n_medulla'].includes(pick.id)) {
        this.viewer.setClipping('x', 0.002, false, false);
      }
    } else if (pick.systemId === 'musculoskeletal') {
      const k0 = pick.meshKeys[0] || '';
      if (k0.includes('muscle')) {
        this.viewer.setLayers(['muscular', 'skeleton'], ['skeleton'], []);
        this.viewer.guidedHideKeys = new Set(['*fascia*', '*aponeurosis*']);
      } else if (k0.includes('nerve')) {
        this.viewer.setLayers(['nervous', 'skeleton'], ['skeleton'], []);
      } else {
        this.viewer.setLayers(['skeleton'], [], []);
      }
    } else if (pick.systemId === 'digestive') {
      this.viewer.setLayers(['visceral', 'skeleton'], ['skeleton'], []);
      this.viewer.activeSubLayers = new Set(['digestive', 'skel_spine', 'skel_thorax']);
      this.viewer.guidedHideKeys = new Set(['*omentum*']);
    } else if (pick.systemId === 'urogenital') {
      this.viewer.setLayers(['visceral', 'skeleton'], ['skeleton'], pick.id === 'u_uterus' ? ['female_pelvis'] : []);
      this.viewer.activeSubLayers = new Set(['uro_urinary', 'uro_repro', 'skel_spine', 'skel_lower']);
    }
    this.viewer.applyVisibilityAndStyles();
    this.viewer.focusByKeys(pick.meshKeys, [0.32, 0.06, 0.85], false);
  }

  handleSpeedClick(info, mesh) {
    if (this.answered || !this.current || !mesh) return;
    this.stopTimer();
    const elapsed = (performance.now() - this._speedStart) / 1000;
    const rk = (mesh.userData.resolvedKey || '').toLowerCase();
    const sk = (mesh.userData.supplementalId || '').toLowerCase();
    const isHit = this.current.meshKeys.some((k) => k.toLowerCase() === rk || k.toLowerCase() === sk) ||
      (info?.en || '').toLowerCase().includes(this.current.name.toLowerCase());

    this.viewer.selectedMeshes.clear();
    this.viewer.guidedColorMap = new Map();
    const targetMeshes = this.viewer.selectByKeys(this.current.meshKeys);

    if (isHit) {
      targetMeshes.forEach((m) => this.viewer.guidedColorMap.set(m, new THREE.Color('#10B981')));
      const pts = 100 + Math.max(0, Math.round((10 - elapsed) * 10));
      this.stats.speedPts = (this.stats.speedPts || 0) + pts;
    } else {
      this.viewer.guidedColorMap.set(mesh, new THREE.Color('#3B82F6'));
      targetMeshes.forEach((m) => this.viewer.guidedColorMap.set(m, new THREE.Color('#F59E0B')));
      this.lastClickedName = info?.en || 'Another structure';
      this.viewer.focusByKeys(this.current.meshKeys, [0.24, 0.05, 0.55], false);
    }
    this.viewer.setPinsFromKeys(this.current.meshKeys);
    this.viewer.showLabels = true;
    this.viewer.applyVisibilityAndStyles();
    this.submitAnswer(isHit);
  }

  _buildSlots() {
    if (!this.current) return '';
    const words = this.current.name.split(' ');
    let letterIdx = 0;
    return words.map((word) => {
      const chars = word.split('').map((ch, wordCharIdx) => {
        const idx = letterIdx++;
        const typedChar = this.typed[idx];
        const isCursor = !this.answered && idx === this.typed.length;
        if (typedChar) {
          const ok = typedChar.toLowerCase() === ch.toLowerCase();
          return `<span class="slot-char ${ok ? 'hit' : 'miss'}">${typedChar.toUpperCase()}</span>`;
        }
        if (idx < this.revealedCount || (this.typingTier === 2 && wordCharIdx === 0)) {
          return `<span class="slot-char hint ${isCursor ? 'cursor' : ''}">${ch.toUpperCase()}</span>`;
        }
        if (this.typingTier === 1) {
          return `<span class="slot-char trace ${isCursor ? 'cursor' : ''}">${ch.toUpperCase()}</span>`;
        }
        return `<span class="slot-char ${isCursor ? 'cursor' : ''}">_</span>`;
      }).join('');
      return `<span class="slot-word">${chars}</span>`;
    }).join('<span class="slot-space">&nbsp;</span>');
  }

  _updateBoard() {
    const board = this.el.querySelector('#slot-board');
    if (board) board.innerHTML = this._buildSlots();
  }

  submitAnswer(isCorrect) {
    if (this.answered) return;
    this.answered = true;
    this.stats.total += 1;
    this.roundSolved = (this.roundSolved % this.roundSize) + 1;
    this.stats.missedIds = this.stats.missedIds || [];
    if (isCorrect) {
      this.stats.correct += 1;
      this.stats.streak += 1;
      if (this.reviewMissedOnly || (this.revealedCount === 0 && (this.quizMode === 'speed' || this.typingTier >= 2))) {
        this.stats.missedIds = this.stats.missedIds.filter((id) => id !== this.current.id);
      }
    } else {
      this.stats.streak = 0;
      if (!this.stats.missedIds.includes(this.current.id)) {
        this.stats.missedIds.push(this.current.id);
      }
    }
    this._saveStats();
    this.render(isCorrect);
  }

  checkTypedAnswer() {
    if (!this.current || this.answered) return;
    const pureTarget = this.current.name.replace(/[^a-zA-Z]/g, '').toLowerCase();
    const ok = this.typed.toLowerCase() === pureTarget;
    if (!ok) {
      const board = this.el.querySelector('#slot-board');
      board?.classList.remove('shake');
      void board?.offsetWidth;
      board?.classList.add('shake');
    }
    this.submitAnswer(ok);
  }

  render(lastCorrect = null) {
    if (this.destroyed || !this.el || !this.el.isConnected) return;
    const pct = this.stats.total ? Math.round((this.stats.correct / this.stats.total) * 100) : 0;
    const roundPct = Math.round((this.roundSolved / this.roundSize) * 100);
    const sysOptions = SYSTEMS.filter((s) => s.id !== 'terminology')
      .map((s) => `<option value="${s.id}" ${this.filterSys === s.id ? 'selected' : ''}>${s.code} ${s.title.replace(/ System$/i, '')}</option>`)
      .join('');

    const missedCount = this.stats.missedIds?.length || 0;

    this.el.innerHTML = `
      <div class="quiz-header">
        <div>
          <h2>3D Recall</h2>
          <p class="muted">${this.quizMode === 'speed' ? 'Click the target structure in 3D.' : 'Type directly on your keyboard.'}</p>
        </div>
        <div class="quiz-score">
          <span class="score-pill">${this.stats.correct}/${this.stats.total} (${pct}%)</span>
          <span class="streak-pill">Streak ${this.stats.streak}</span>
        </div>
      </div>

      <div class="seg-toggle" id="quiz-mode-toggle" style="margin-bottom:8px">
        <button class="${this.quizMode === 'type' ? 'active' : ''}" data-qmode="type">Type Recall</button>
        <button class="${this.quizMode === 'speed' ? 'active' : ''}" data-qmode="speed">Speed Find</button>
      </div>

      <div class="round-bar" title="Round progress (${this.roundSolved}/${this.roundSize})">
        <div class="round-bar-fill" style="width:${roundPct}%"></div>
      </div>

      <div class="quiz-controls" style="display:flex;gap:6px;align-items:center">
        <select id="quiz-sys-filter" class="select-input" style="flex:1">
          <option value="all" ${this.filterSys === 'all' ? 'selected' : ''}>All Systems</option>
          ${sysOptions}
        </select>
        ${missedCount > 0 ? `<button type="button" id="quiz-missed-btn" class="missed-pill ${this.reviewMissedOnly ? 'active' : ''}" title="Drill missed structures">Missed (${missedCount})</button>` : ''}
      </div>

      ${this.current ? `
        <div class="quiz-card">
          <div class="quiz-meta" style="display:flex;justify-content:space-between;align-items:center">
            <span class="badge-sys">System ${SYSTEMS.find((s) => s.id === this.current.systemId)?.code || ''} • ${this.current.subregion}</span>
            ${this.quizMode === 'speed' ? `<span class="speed-timer-pill" id="speed-timer">0.0s</span>` : ''}
          </div>

          ${this.quizMode === 'type' ? `
            <div class="tier-bar" id="tier-bar">
              <button type="button" class="${this.typingTier === 1 ? 'active' : ''}" data-tier="1">Lv 1 • Trace</button>
              <button type="button" class="${this.typingTier === 2 ? 'active' : ''}" data-tier="2">Lv 2 • Guided</button>
              <button type="button" class="${this.typingTier === 3 ? 'active' : ''}" data-tier="3">Lv 3 • Recall</button>
            </div>
            <div class="slot-board" id="slot-board" tabindex="0">${this._buildSlots()}</div>
            ${!this.answered ? `
              <div class="typing-actions">
                <button type="button" id="quiz-letter-btn" class="btn-ghost">Reveal Letter (Tab)</button>
                <button type="button" id="quiz-hint-btn" class="btn-ghost">Spatial Clue</button>
                <button type="button" id="quiz-skip-btn" class="btn-ghost">Skip</button>
              </div>
              <p id="quiz-hint-text" class="muted ${this.typingTier === 2 ? '' : 'hidden'}" style="margin:8px 0 0 0;font-size:12.5px">${this.current.clue}</p>
            ` : `
              <div class="quiz-feedback ${lastCorrect ? 'ok' : 'bad'}">
                <strong>${lastCorrect ? 'Correct!' : this.current.name}</strong>
                <p style="margin:6px 0 0 0">${this.current.clue}</p>
                <p class="clinical-note" style="margin:6px 0 0 0"><strong>Clinical Pearl:</strong> ${this.current.pearl}</p>
              </div>
              <button id="quiz-next-btn" class="btn-primary full-w">Next Structure (Enter)</button>
            `}
          ` : `
            <div class="speed-target-box">
              <span class="speed-label">Click on the 3D model:</span>
              <strong class="speed-target-name">${this.current.name}</strong>
            </div>
            ${!this.answered ? `
              <div class="typing-actions">
                <button type="button" id="quiz-hint-btn" class="btn-ghost">Spatial Clue</button>
                <button type="button" id="quiz-skip-btn" class="btn-ghost">Reveal</button>
              </div>
              <p id="quiz-hint-text" class="muted hidden" style="margin:8px 0 0 0;font-size:12.5px">${this.current.clue}</p>
            ` : `
              <div class="quiz-feedback ${lastCorrect ? 'ok' : 'bad'}">
                <strong>${lastCorrect ? `Correct! (+${this.stats.speedPts || 0} total pts)` : `You clicked: ${this.lastClickedName || 'Missed'}`}</strong>
                <p style="margin:6px 0 0 0">${this.current.clue}</p>
                <p class="clinical-note" style="margin:6px 0 0 0"><strong>Clinical Pearl:</strong> ${this.current.pearl}</p>
              </div>
              <button id="quiz-next-btn" class="btn-primary full-w">Next Structure (Enter)</button>
            `}
          `}
        </div>
      ` : '<p class="muted">No structures match this filter.</p>'}
    `;

    this.el.querySelectorAll('#quiz-mode-toggle button').forEach((b) => {
      b.addEventListener('click', () => {
        this.quizMode = b.dataset.qmode;
        this.startQuestion();
      });
    });
    this.el.querySelectorAll('#tier-bar button').forEach((b) => {
      b.addEventListener('click', () => {
        this.typingTier = parseInt(b.dataset.tier, 10);
        this.render();
      });
    });
    this.el.querySelector('#quiz-missed-btn')?.addEventListener('click', () => {
      this.reviewMissedOnly = !this.reviewMissedOnly;
      this.startQuestion();
    });

    this.el.querySelector('#quiz-sys-filter')?.addEventListener('change', (e) => {
      this.filterSys = e.target.value;
      this.startQuestion();
    });
    this.el.querySelector('#quiz-letter-btn')?.addEventListener('click', () => {
      this.revealedCount += 1;
      this._updateBoard();
    });
    this.el.querySelector('#quiz-hint-btn')?.addEventListener('click', () => {
      this.el.querySelector('#quiz-hint-text')?.classList.remove('hidden');
    });
    this.el.querySelector('#quiz-skip-btn')?.addEventListener('click', () => {
      this.submitAnswer(false);
    });
    this.el.querySelector('#quiz-next-btn')?.addEventListener('click', () => {
      this.startQuestion();
    });
  }
}
