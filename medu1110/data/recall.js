// One recall question per note section, in section order: [question, answer, number?].
// number is the question's permanent id, given only when it differs from its position, so saved progress survives a reorder.
// Answers come from the notes in units/unitNN.js. Keep the order in step with the sections there.
export const RECALL = {
  "00": [
    ["The uterus is described as both posterior and anterior. How can both be right?","All directional terms are **relative**. The uterus is posterior to the bladder but anterior to the rectum.",2],
    ["A fracture is in the middle of the femur. Describe it once from the hip and once from the knee.","**Distal** to the hip and **proximal** to the knee. Proximal and distal always depend on the reference point.",3],
    ["Why is the nerve below the orbit called infra-orbital and not “inferior orbital”?","**Infra-** means below a structure, so outside it. “Inferior orbital” would suggest the lower part inside the orbit.",4],
    ["You want one cut that shows both the hypothalamus and the midbrain. Which plane, and why is “sagittal” not precise enough?","**Mid-sagittal (median)**. Both lie on the midline, so only the cut through the exact middle shows them together; a parasagittal cut is off the midline.",1],
    ["One horizontal CT slice cuts the gut crosswise in one place and lengthwise in another. Why?","The gut **curves**. Transverse and longitudinal sections are judged from the organ’s own long axis, not from the whole body."]
  ],
  "01": [
    ["A smoker has a chronic cough with a lot of mucus. Which two changes in the airway lining explain it?","Cilia **beat poorly**, and goblet cells are **more active**. Mucus builds up because it is not swept to the pharynx."],
    ["Why can a cold cause both facial pain and loss of smell?","Swollen mucosa **blocks sinus drainage** (pressure in the cheek and forehead) and stops odorants reaching the **olfactory epithelium** in the roof of the nasal cavity."],
    ["The upper airway is fully blocked. Where is the emergency opening made, and between which two cartilages?","Through the **cricothyroid membrane**: below the **thyroid** cartilage and above the **cricoid** cartilage."],
    ["A child inhales a peanut. Which main bronchus is it likely to enter, and why?","The **right**: it is shorter, wider and more vertical than the left."],
    ["How does the airway lining change from trachea to alveoli, and how does that suit gas exchange?","Pseudostratified ciliated columnar → simple cuboidal → **simple squamous**. The wall gets thinner, so gases diffuse easily."],
    ["Why does one collapsed lung not collapse the other?","Each lung has its **own separate pleural sac**."],
    ["Quiet expiration needs no muscle. What drives it, and which muscles join in when it is forced?","**Elastic recoil** of the lungs. Forced expiration adds the **internal intercostals** and **abdominal muscles**.",8],
    ["On a chest X-ray, which fissure tells you that you are looking at the right lung? Why are X-ray zones not the same as lobes?","The **minor (horizontal) fissure**, seen only on the right. Zones are upper, mid and lower **areas of the film**, not anatomical lobes.",7]
  ],
  "02": [
    ["Trace blood from the right atrium to the aorta, naming each valve.","Right atrium → **tricuspid** → right ventricle → **pulmonary valve** → pulmonary trunk and arteries → lungs → pulmonary veins → left atrium → **mitral** → left ventricle → **aortic valve** → aorta."],
    ["What makes the first and second heart sounds, and what pressure change closes the AV valves?","S1 = **AV valves** closing; S2 = **semilunar valves** closing. AV valves close when the ventricles contract and ventricular pressure rises above atrial pressure."],
    ["How do a nearby artery and a contracting muscle each help venous blood return to the heart?","The pulsing artery presses on its paired veins (**arteriovenous pump**). Muscle squeezes the veins (**musculovenous pump**). Valves stop backflow."],
    ["Where do the left and right gonadal veins drain, and how do they differ?","The left drains into the **left renal vein**; the right drains straight into the **IVC**."],
    ["What is unusual about the hepatic portal route, and why does it help the body?","Blood passes through **two capillary beds in series**: gut, then liver sinusoids. The liver can store or modify absorbed nutrients before blood reaches the heart."]
  ],
  "03": [
    ["Plasma, interstitial fluid and lymph are nearly the same fluid. What changes?","Its **location**: in blood vessels, then between cells, then in lymphatic vessels."],
    ["Lymph has no heart to pump it. What moves it, and which parts of the body drain into the right lymphatic duct?","**Skeletal muscle**, nearby **arterial pulsation** and many **valves**. The right duct drains only the **right upper quarter**; the thoracic duct drains the rest."],
    ["The thymus is removed early in life. Which part of a lymph node is depleted, and why?","The **deep cortex (paracortex)**, because it holds **T-cells**, which mature in the thymus."],
    ["Put the immune chain in order, from an engulfed antigen to antibodies.","Macrophage engulfs antigen → becomes an **antigen-presenting cell** → activates **helper T-cells** → B-cells become **plasma cells** (antibodies) and memory B-cells.",5],
    ["Which organs touch the spleen, and what happens to damaged red cells in its red pulp?","The **left kidney, tail of pancreas, left colic flexure and stomach**. Red pulp breaks the cells down and recycles them.",4],
    ["How do tonsillar crypts help defence, and which tonsil is infected most often?","They **trap bacteria**, which enter the lymphoid tissue and activate lymphocytes. The **palatine** tonsil is largest and most often infected."]
  ],
  "04": [
    ["Describe the information loop from touching something to moving away, and say which parts are CNS and PNS.","**Sensory neuron** (PNS) → processing in the **brain or cord** (CNS) → **motor neuron** → skeletal muscle."],
    ["Multiple sclerosis damages myelin in the CNS. Which cell is affected, and which cell does the same job in the PNS?","**Oligodendrocytes** in the CNS; **Schwann cells** in the PNS."],
    ["What does each spinal gray horn do, and which plexus supplies the diaphragm?","Dorsal = **sensory**; ventral = **somatic motor**; lateral = **autonomic**. The **cervical** plexus (phrenic nerve) supplies the diaphragm."],
    ["The right half of the spinal cord is cut. Which sensations are lost below the cut, and on which side?","Fine touch and proprioception on the **right** (they cross in the brainstem). Pain and temperature on the **left** (they cross in the cord).",5],
    ["A weak leg has increased tone, brisk reflexes and a positive Babinski sign. Upper or lower motor neuron? Why are the reflexes brisk?","**Upper motor neuron**. The descending **inhibition is lost**. A lower motor neuron lesion gives flaccid weakness with weak or absent reflexes.",4],
    ["Compare fiber lengths and transmitters in the sympathetic and parasympathetic systems.","Sympathetic: **short** pre, **long** post, ACh then **norepinephrine**. Parasympathetic: **long** pre, **short** post, **ACh at both**."],
    ["Name the brain region for each: sensory relay, coordination, and homeostasis with hormones.","**Thalamus**, **cerebellum** and **hypothalamus**.",8],
    ["In Parkinson’s disease, which neurons are lost, and how does that explain slow movement?","**Dopamine neurons of the substantia nigra**. The basal ganglia can no longer facilitate movement normally → bradykinesia, resting tremor and rigidity.",9],
    ["The cerebral aqueduct is blocked. Which ventricles enlarge, and why?","The **lateral and third**, which lie before the block. The choroid plexus **keeps making CSF** although it cannot drain.",7]
  ],
  "05": [
    ["Why can an injury to a child’s growth plate leave one limb shorter?","Long bones lengthen by **endochondral ossification** at the cartilaginous **epiphyseal plate**. Damage there can stop growth."],
    ["What is the difference between a condyle and an epicondyle?","A **condyle** is a rounded prominence with a joint surface. An **epicondyle** is a raised area on a condyle."],
    ["Why does most cartilage heal poorly, and which two structures inside a synovial joint are not covered by synovial membrane?","Cartilage has **little or no blood supply**. The membrane does not cover **articular cartilage** or **menisci**."],
    ["Rank a suture, an intervertebral joint and the hip by movement, and name each joint class.","Suture (**fibrous**, immovable) < intervertebral (**fibrocartilaginous**, slight) < hip (**synovial**, free)."],
    ["Name the movements: sole turned inward, palm turned backward, and thumb meeting a finger.","**Inversion**, **pronation** and **opposition**.",8],
    ["Osteoarthritis, rheumatoid arthritis and gout all hurt joints. What starts each one?","OA: **worn cartilage** from overuse or aging. RA: **autoimmune** synovial inflammation. Gout: **urate crystals** from high uric acid.",5],
    ["The obturator nerve is injured. Which movement is weak, and what rule lets you predict it?","**Hip adduction**. Muscles in one compartment share a nerve and have similar actions; the obturator nerve supplies the medial thigh.",6],
    ["Why is swelling inside a muscle compartment dangerous?","Strong septa **trap the fluid** → pressure rises → **blood flow falls** → pain and tissue death.",7]
  ],
  "06": [
    ["Which planes divide the abdomen into nine regions, and which region lies below the umbilical region?","Two **midclavicular** lines plus the **subcostal** and **transtubercular** planes. Below the umbilical region is the **hypogastric (pubic)** region."],
    ["What does each omentum connect?","Greater: **greater curvature of the stomach** to the transverse colon. Lesser: **liver** to the **lesser curvature** and proximal duodenum.",3],
    ["Trace a bolus from tongue to esophagus. Which muscles change the tongue's position, and what pushes the bolus on?","**Extrinsic** tongue muscles change its position. The **pharyngeal constrictors** then contract in sequence (peristalsis) and push the bolus into the esophagus.",11],
    ["A fishbone is stuck in the esophagus. Name the three likely places. Then say what changes in the lining in Barrett’s esophagus, and why.","**Pharyngoesophageal junction**; where the **aortic arch / left main bronchus** crosses; and the **esophageal hiatus** of the diaphragm. In Barrett’s, squamous changes to **columnar** in the lower esophagus, linked to **acid reflux (GERD)**.",2],
    ["How does a peptic ulcer form, and which organs may it perforate into?","Acid gets through a **damaged mucosal barrier** and erodes the wall. It can perforate into the **pancreas** or **liver**."],
    ["How do you tell jejunum from ileum, and which gastric cell makes acid?","Jejunum has **prominent, closely packed folds**; ileum has **Peyer’s patches**. **Parietal cells** make HCl.",4],
    ["Why does liver cirrhosis cause bleeding veins in the esophagus?","Scarring raises **portal pressure** → blood detours through **portosystemic anastomoses** (left gastric → esophageal veins) → varices."],
    ["How does bile reach the gallbladder between meals if the liver sends it toward the duodenum?","The **sphincter of Oddi is closed**, so bile backs up through the **cystic duct**. After a meal the gallbladder contracts and the sphincter opens."],
    ["Which artery supplies the proximal transverse colon and which the distal part? Name three features that identify large intestine, and explain why the colon forms pouches.","**SMA** to the proximal two-thirds, **IMA** to the distal third. **Teniae coli, haustra and epiploic appendages**. The teniae coli are **shorter** than the wall, so they pull it into haustra.",6],
    ["Name the three midline aortic branches that supply the gut, top to bottom, and what each supplies.","**Celiac**: stomach, liver, spleen. **Superior mesenteric**: small intestine and proximal colon. **Inferior mesenteric**: distal colon and upper rectum.",12]
  ],
  "07": [
    ["Why is varicocele more common on the left?","The left testicular vein joins the **left renal vein at a right angle**, which raises resistance. The right drains straight into the IVC."],
    ["Blood pressure falls. What do the JG cells do, and what follows?","They release **renin** → arterioles constrict → pressure rises."],
    ["Where are the three places a ureteric stone may lodge?","**Ureteropelvic junction**, **pelvic brim** (crossing the external iliac vessels) and **ureterovesical junction**."],
    ["Fluid in the female pelvis collects where, and why there?","In the **rectouterine pouch (of Douglas)**, the **lowest point** of the peritoneal cavity."],
    ["Why must a twisted testis be treated quickly, and how does the cord normally keep the testis cool?","Torsion twists the **spermatic cord**, which carries the testicular artery. The **pampiniform plexus** cools arterial blood by countercurrent exchange."],
    ["Which abdominal wall layer adds nothing to the spermatic cord, and what do the other three become?","**Transversus abdominis**. External oblique → **external spermatic fascia**; internal oblique → **cremaster**; transversalis fascia → **internal spermatic fascia**."],
    ["Trace sperm from where it is made to the outside.","Seminiferous tubules → **epididymis** → **ductus deferens** → **ejaculatory duct** → prostatic → membranous → penile urethra."],
    ["Why can an ectopic pregnancy in the uterine tube bleed so heavily, and how can a tube infection reach the abdomen?","The tube has a **dual supply** (ovarian + uterine arteries). It also **opens into the peritoneal cavity**, so infection can cause peritonitis."],
    ["What opens into the vestibule, and what happens if a greater vestibular gland duct is blocked?","The **urethral and vaginal orifices**. Blockage causes **Bartholinitis or a Bartholin’s cyst**."]
  ]
};
