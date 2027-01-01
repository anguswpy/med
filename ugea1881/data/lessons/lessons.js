// Every lecture of this course. Format: shared/js/lesson-format.js
export default String.raw`
@L6
hook In the Five Elements, Wood feeds Fire. What does Wood hold back? | Water | Earth | Metal | 1 | Wood controls Earth. The feeding cycle goes to the next element, the controlling cycle skips one. | 1
bridge You have the basic map: balance, five elements, organs. Next: how a practitioner reads the body to see what is out of balance.

## Yin-Yang & Five Elements (Wu Xing) [Wk 1–3 · Foundation]
> Chinese medicine explains health as balance. These two models describe what is being balanced.
~fig l06_wuxing.jpg | Five Elements (Wu Xing) Generating & Controlling Cycles with Zang-Fu Organs
- **Yin-Yang**: dynamic interdependent opposites — **Yin** (cool, quiet, interior, substance, dark) vs. **Yang** (warm, active, exterior, function, bright). Health = dynamic balance; disease = excess or deficiency.
- **Five Elements**: **Wood** (Liver) → **Fire** (Heart) → **Earth** (Spleen) → **Metal** (Lung) → **Water** (Kidney).
- Generating (Sheng) cycle nourishes the next element; Controlling (Ke) cycle restrains over-activity (Wood controls Earth, Earth controls Water, Water controls Fire, Fire controls Metal, Metal controls Wood).
~model wuxing
% Five Elements & Organ Correspondences
| Element | Zang (Yin) | Fu (Yang) | Emotion | Season
| Wood | Liver | Gallbladder | Anger | Spring
| Fire | Heart | Small Intestine | Joy | Summer
| Earth | Spleen | Stomach | Worry / Pensiveness | Late Summer
| Metal | Lung | Large Intestine | Grief / Sadness | Autumn
| Water | Kidney | Urinary Bladder | Fear | Winter
? Cold, quiet and inside the body: yin or yang? || **Yin**. Yang is warm, active and outside.

## Zang-Fu Organs & Vital Substances [Wk 3–4 · Foundation]
> The organ names are familiar, but here each name means a group of functions.
- **Five Zang (Yin)** solid organs **store** vital essence: **Heart, Lung, Spleen, Liver, Kidney**.
- **Six Fu (Yang)** hollow organs **transform & transport**: **Small Intestine, Large Intestine, Stomach, Gallbladder, Urinary Bladder, San Jiao**.
- **Qi** (vital energy/function) commands {{Blood}} ("Qi is the commander of Blood; Blood is the mother of Qi").
? Which organs store, and which transport? || The five **Zang** store. The six **Fu** transform and transport.

map
Foundations
# Yin and yang
1 | Yin | cool, quiet, inside, substance
1 | Yang | warm, active, outside, function
1 | Health | moving balance
# Five elements
1 | Wood, Fire, Earth | liver, heart, spleen
1 | Metal, Water | lung, kidney
1 | Feeding cycle | goes to the next
1 | Controlling cycle | skips one
# Organs
2 | Five Zang | solid, store
2 | Six Fu | hollow, move things
# Substances
2 | Qi | commander of Blood
2 | Blood | mother of Qi

@L7
hook A practitioner smells a patient's breath. Which of the four methods is this? | Inspection | Auscultation and olfaction | Palpation | 1 | Listening and smelling share one method, and in Chinese they share one word. | 1
bridge You can now name the problem and the nature of a herb. Next: how single herbs are combined into a formula.

## Four Diagnostic Methods & Eight Principles [Wk 5–6 · Foundation]
> First collect signs in four ways, then sort them into four pairs.
- **Four Diagnostics (Si Zhen)**: **Inspection** (tongue coating/color), **Auscultation & Olfaction** (voice, cough, breath), **Inquiry** (Ten Questions), and **Palpation** (pulse diagnosis).
- **Eight Principles (Ba Gang)**: four diagnostic pairs — **Interior / Exterior**, **Cold / Heat**, **Deficiency / Excess**, summarized under **Yin / Yang**.
? Is the pulse part of inspection? || No, it is **palpation**. Inspection covers what you see, such as the tongue.

## Materia Medica: Four Natures & Five Flavors [Wk 6–7 · Foundation]
> Each herb is described by its temperature and its taste, and both predict what it does.
- **Four Natures (Si Qi)**: **Cold, Cool, Warm, Hot** (plus Neutral) — Cold/Cool clears Heat; Warm/Hot expels Cold.
- **Five Flavors (Wu Wei)**: **Pungent** (disperses/moves Qi), **Sweet** (tonifies/harmonizes), **Sour** (astringes/retains), **Bitter** (drains Heat/dries damp), **Salty** (softens hardness/purges).
? A patient has a cold pattern. Which natures do you choose? || **Warm or hot** herbs, which expel cold.

map
Reading the body, choosing herbs
# Four methods
1 | Look | tongue, color
1 | Listen and smell | voice, cough, breath
1 | Ask | Ten Questions
1 | Feel | pulse
# Eight principles
1 | Where | interior / exterior
1 | What kind | cold / heat
1 | How strong | deficiency / excess
1 | Summary | yin / yang
# Natures
2 | Cold, cool | clear heat
2 | Warm, hot | expel cold
# Tastes
2 | Pungent | moves qi
2 | Sweet | tonifies, harmonizes
2 | Sour | holds in
2 | Bitter | drains heat, dries damp
2 | Salty | softens, purges

@L1
hook A formula holds a toxic herb, Fu Zi. What makes it safer? | Adding it last | Boiling it first for 1.5 to 2 hours | Grinding it into powder | 1 | Long boiling breaks down much of the aconitine, the poison in it. | 3
bridge Herbs work from inside. Next: needles on the surface, and the channels they are said to reach.

## Eight Treatment Methods (Ba Fa) [Wk 8 · Lec 1]
> Two methods build the body up, six drive illness out.
- Reinforcing **vital qi** (deficiency / cold): {{Tonifying (Bu)}} and {{Warming}}.
- Eliminating **evil qi** (excess / heat): {{Diaphoresis}} (sweating), {{Emesis}} (vomiting), {{Purgation}}, {{Resolving}}, {{Clearing}}, and {{Harmonizing}}.
- Earliest formula record: {{Formula for Fifty-Two Diseases}} (Han Dynasty).
? A weak, cold patient: which two methods fit? || **Tonifying and warming**, which reinforce vital qi.

## Formula Composition — C / D / A / E [Wk 8 · Lec 1]
> A formula works like a team. Each herb has a rank and a job.
~fig l01_cdae.jpg | Chinese Herbal Formula C/D/A/E Hierarchy — Ma Huang Tang
- **Chief CM (Jun)**: targets the **principal pathogenesis** and main symptoms.
- **Deputy CM (Chen)**: strengthens the Chief and treats co-existing syndromes.
- **Assistant CM (Zuo)**: treats secondary symptoms, moderates toxicity/harshness of C & D, or opposes the Chief for balance.
- **Envoy CM (Shi)**: **guides** the formula to the target meridian/region and harmonizes all other herbs.
? Which herb guides the formula to its target? || The **Envoy (Shi)**. It also harmonizes the others.

## Decoction Prep & Dosage Form Rules [Wk 8 · Lec 1]
> How a formula is prepared changes its strength, speed and safety.
- **Decoction**: absorbed quickly with strong, immediate effects and easily modified clinically — but time-consuming to prepare and often bitter (not sweet).
- **Special decoction rules**: Toxic aconite {{Fu Zi}} must be **decocted first for 1.5–2 hours** to reduce aconitine toxicity; aromatic volatile herbs like {{Bo He (peppermint)}} are **added last** (last 5–10 min) so essential oils do not evaporate.
- Other common dosage forms: **pills** (slow, gentle, chronic care), **powders** (faster than pills, convenient), **granules** (standardized modern extract), **tinctures/plasters** (external/topical).
- Classic Exterior Wind-Cold formula: {{Ma Huang Tang}} — Ma Huang (C, 9 g), Gui Zhi (D, 6 g), Xing Ren (A, 6 g), Gan Cao (E, 3 g).
% Ma Huang Tang Composition (Exterior Wind-Cold)
| Role | Herb | Dose | Nature / Flavor | Key Action
| Chief [C] | Ma Huang (Ephedra) | 9 g | Pungent, Warm | Induces sweating, opens lung qi
| Deputy [D] | Gui Zhi (Cinnamon twig) | 6 g | Pungent, Sweet, Warm | Assists diaphoresis, warms channels
| Assistant [A] | Xing Ren (Apricot kernel) | 6 g | Bitter, Warm | Relieves cough & labored breathing
| Envoy [E] | Gan Cao (Licorice) | 3 g | Sweet, Warm | Harmonizes herbs, moderates Ma Huang
? Peppermint goes into the pot first or last? || **Last**, for 5–10 minutes, so its oils do not evaporate.

map
Building a formula
# Build up
1 | Tonify, warm | deficiency, cold
# Drive out
1 | Sweat, vomit, purge | out of the body
1 | Resolve, clear, harmonize | settle inside
# Team roles
2 | Chief | main problem
2 | Deputy | strengthens the Chief
2 | Assistant | side symptoms, less toxicity
2 | Envoy | guides and harmonizes
# Ma Huang Tang
3 | For | exterior wind-cold
3 | 9, 6, 6, 3 g | Ma Huang, Gui Zhi, Xing Ren, Gan Cao
# Preparing
3 | Fu Zi | boil first, 1.5–2 h
3 | Bo He | add last
3 | Decoction / pill | fast, strong / slow, gentle

@L2
hook A needle goes in and you feel a dull, heavy ache. Is something wrong? | Yes, take it out | No, this is the feeling wanted | Yes, a nerve was hit | 1 | This is deqi, the arrival of qi. Sharp pain would be different. | 3
bridge Needles are one external treatment. Next: using the hands, to set bones and to treat soft tissue.

## Channels (Jing) vs. Collaterals (Luo) [Wk 9–10 · Lec 2]
> Think of main roads and side streets.
- **Channels (Jing)** = **deep, vertical** main pathways transporting qi, blood, and body fluids.
- **Collaterals (Luo)** = **superficial, horizontal** branching networks linking tissues into an organic whole.
- Core functions: nourish organs, connect interior Zang-Fu with exterior limbs/joints, and link upper with lower body.
? Deep and vertical: channels or collaterals? || **Channels (Jing)**. Collaterals are superficial and horizontal.

## 12 Regular Meridians & 8 Extraordinary Vessels [Wk 9–10 · Lec 2]
> The names look hard, but side and organ type tell you almost everything.
~fig l02_meridians.svg | Twelve Regular Meridians (Yin Medial vs. Yang Lateral) & Classic Acupoints
- Each limb carries **3 Yin + 3 Yang** regular channels, symmetrically paired on both sides.
- **Yin meridians** (5 Zang + Pericardium) run on the **medial** aspect of hand, foot, chest & abdomen.
- **Yang meridians** (6 Fu) run on the **lateral** aspect of hand, foot, head, face & trunk.
- 8 Extraordinary vessels include {{Du vessel}} (Governing), {{Ren vessel}} (Conception), Penetrating, Girdling, Yin/Yang Motility, and Yin/Yang Linking vessels.
% Twelve Regular Meridians Summary
| Region | Yin (Medial) | Yang (Lateral)
| Hand (Upper) | Lung (Taiyin) · Pericardium (Jueyin) · Heart (Shaoyin) | Large Intestine (Yangming) · Sanjiao (Shaoyang) · Small Intestine (Taiyang)
| Foot (Lower) | Spleen (Taiyin) · Liver (Jueyin) · Kidney (Shaoyin) | Stomach (Yangming) · Gallbladder (Shaoyang) · Bladder (Taiyang)
? A channel runs on the outer side of the arm. Yin or yang? || **Yang**. Yin channels run on the medial side.

## Acupuncture Practice & Safety Essentials [Wk 10 · Practical]
> A few points, one sensation to expect and the dangers to avoid.
~body needle
- **Deqi** (arrival of qi): soreness, numbness, distension, or heaviness felt at the needling site — distinct from sharp pain.
- **Classic acupoints**: {{LI4 (Hegu)}} (head/face pain, analgesia), {{ST36 (Zusanli)}} (digestive support, tonifying Qi), {{PC6 (Neiguan)}} (nausea, motion sickness, palpitations), {{SP6 (Sanyinjiao)}} (gynecology, Yin-tonifying), {{GV20 (Baihui)}} (clearing mind, calming Shen).
- **Moxibustion**: warming acupoints with burning **mugwort (Artemisia)** to expel Cold and invigorate Yang.
- Avoid deep/perpendicular needling over the **thorax/apex of lung** (pneumothorax risk), major vessels, and contraindicated points during pregnancy. Always use **single-use sterile disposable needles**.
? Why is deep needling over the chest dangerous? || It can puncture the lung and cause **pneumothorax**.

map
Channels and needles
# Pathways
1 | Jing | deep, vertical
1 | Luo | superficial, horizontal
# Twelve channels
2 | Yin | medial, five Zang + pericardium
2 | Yang | lateral, six Fu
2 | Per limb | 3 yin + 3 yang
# Eight extra
2 | Du / Ren | governing / conception
# Points
3 | LI4 | head and face pain
3 | ST36 | digestion
3 | PC6 | nausea
# Practice
3 | Deqi | sore, numb, full, heavy
3 | Moxibustion | burning mugwort, warms
3 | Danger | chest: pneumothorax

@L3
hook In bone setting, two different methods are both called "Mo". How do they differ? | One feels, one rubs | One lifts, one presses | They are the same | 0 | 摸 means feel the injury. 摩 means rub to reduce swelling. Only the character tells them apart. | 2
bridge Hands can treat someone else. Next: movement and breathing you can use on yourself.

## Bone Setting as Chinese Medicine O&T [Wk 11 · Lec 3]
> In Hong Kong, bone setting is one of three registered kinds of practice.
- Three registered CM practice streams in Hong Kong: {{General practice}}, {{Acupuncture}}, and {{Bone-setting}}.
- Bone setting covers **Orthopedics & Traumatology (O&T)** — Osteology (malformations, osteomyelitis, degenerative joint disease, tumors) and Traumatology (fractures, dislocations, tendon/muscle injury).
- External therapy pillars: topical medicine, {{manipulation}}, functional exercise, and {{fixation}} (splintage, plaster, continuous traction).
? Name the three registered streams. || **General practice, acupuncture and bone-setting**.

## Eight Methods of Bone Setting (Yizong Jinjian) [Wk 11 · Lec 3]
> Learn them in order of use: feel, join, straighten, lift, then calm the swelling.
~fig l03_bonesetting.svg | Eight Methods of Bone Setting (Yizong Jinjian) — Structural & Soft-Tissue
- **Mo (摸)**: feel the injured spot to assess the injury.
- **Jie (接)**: **join** broken bones.
- **Duan (端)**: **straighten** out fractures and dislocations (setting).
- **Ti (提)**: lift up sunken bone fragments/parts.
- **An (按)**, {{Mo (摩)}}, {{Tui (推)}}, {{Na (拿)}}: pressing, rubbing, pushing, and grasping to **dissipate swelling and contusions**.
% Eight Methods of Bone Setting (Yizong Jinjian)
| Method | Primary Function
| Mo (摸) | Palpate / feel injured site for assessment
| Jie (接) | Join separated fracture ends
| Duan (端) | Straighten fractures & dislocations
| Ti (提) | Lift up depressed/sunken fragments
| An / Mo / Tui / Na | Press, rub, push & grasp to dissipate swelling & contusions
? Joining broken ends and straightening a dislocation: which method is which? || **Jie** joins. **Duan** straightens.

## Tuina Manipulation & Historical Milestones [Wk 11 · Lec 3]
> Hands-on treatment is ancient, but it is not safe for everyone.
- Ancient names for Tuina: {{An Mo}} or {{An Qiao}} (>2,000 years of history).
- **475–221 BC**: Yellow Emperor’s Internal Classic (Huangdi Neijing) first recorded An Mo.
- **220–420 AD (Wei–Jin)**: Tuina applied in **emergency medicine**.
- Contraindications include acute open fractures, malignancy over manipulation site, severe osteoporosis, and bleeding disorders.
? Name two patients who should not have Tuina. || Any two: **open fracture, tumor at the site, severe osteoporosis, bleeding disorder**.

map
Healing by hand
# Three streams
1 | Registered | general, acupuncture, bone-setting
1 | Bone setting covers | bones, joints, soft tissue injury
1 | Treatment | medicine, hands, exercise, fixation
# Set the bone
2 | Mo 摸 | feel
2 | Jie 接 | join
2 | Duan 端 | straighten
2 | Ti 提 | lift
# Calm the swelling
2 | An, Mo, Tui, Na | press, rub, push, grasp
# Tuina
3 | Old names | An Mo, An Qiao
3 | First record | Yellow Emperor's Classic
3 | Avoid | open fracture, tumor, weak bone, bleeding

@L4
hook Slow breathing raises which brain waves? | Beta and gamma | Alpha and theta | Delta only | 1 | Alpha goes with relaxed calm and theta with meditation. | 1
bridge You have now seen the whole toolbox. Last: how Chinese and Western medicine compare, and what they share.

## Mind-Body Interaction & Brainwaves [Wk 12–13 · Lec 4]
> Slow breathing changes brain rhythm, and that is the claimed route to its benefits.
- Mind-body interventions focus on the **brain–body–behavior** axis using slow breathing to increase {{Alpha (8–13 Hz)}} and {{Theta (4–8 Hz)}} waves.
- **Alpha wave benefits** (asked in the exam): better studying habits, better sleep, ↑ creativity, ↑ pain tolerance, ↑ stress resilience, ↓ depression, ↓ anxiety, boosted immunity, relaxed mind & body.
% Human Brainwave Frequency Bands
| Band | Frequency | Mental State
| Gamma | > 35 Hz | High awareness / peak cognition
| Beta | 13–35 Hz | Active problem solving
| Alpha | 8–13 Hz | Relaxed reflection (boosted by slow breathing)
| Theta | 4–8 Hz | Meditation & creativity
| Delta | 0.5–4 Hz | Deep sleep
? What is the alpha band, and what state does it go with? || **8–13 Hz**, relaxed calm.

## Baduanjin (Eight Pieces of Brocade) [Wk 12–13 · Lec 4]
> Eight slow movements, each linked to an organ or a benefit.
~fig l04_baduanjin.svg | Baduanjin Eight Movements & Brainwave Frequency Bands
- Low-intensity traditional Chinese mind-body aerobic qigong dating to the **Song Dynasty** (The Pivot of the Way, ~1150 AD).
- Integrates **three regulations**: body posture (Tiao Shen), slow breathing (Tiao Xi), and calm focused mind (Tiao Xin).
- Most frequently tested pairs: **{{Two Hands Hold up the Heavens}} → San Jiao**; **{{Drawing the Bow to Shoot the Eagle}} → Lung**; **{{Separate Heaven and Earth}} → Spleen & Stomach**.
% Complete Eight Baduanjin Movements & Target Organs
| # | Movement | Primary Target Organ / Benefit
| 1 | Two Hands Hold up the Heavens | San Jiao (Triple Burner) & its meridian
| 2 | Drawing the Bow to Shoot the Eagle | Lung & its meridian (chest/upper back)
| 3 | Separate Heaven and Earth | Spleen & Stomach (digestion)
| 4 | Wise Owl Gazes Backwards | Five Strains & Seven Impairments (cervical/eyes)
| 5 | Sway the Head and Shake the Tail | Extinguishes Heart Fire (stress relief)
| 6 | Two Hands Hold the Feet | Strengthens Kidneys & lumbar region
| 7 | Clench the Fists and Glare Fiercely | Liver Qi, vitality & muscular strength
| 8 | Bouncing on the Toes | Releases tension & shakes off 100 illnesses
? "Drawing the bow" is for which organ? || The **lung**. Holding up the heavens is for San Jiao.

## Wuqinxi & Six Healing Sounds (Liuzijue) [Wk 13 · Lec 4]
> Two older sets: one copies animals, one uses sounds.
- **Wuqinxi** (Five Animal Mimic Exercise): Monkey, Bear, Crane, Deer, and Tiger.
- **Liuzijue** (Six Healing Sounds): Liver = **SHHHHHH**, Heart = **HAWWWW**, Spleen = **WHHOOOO**, Lungs = **SSSSSSSSSS**, Kidneys = **HOOOOOO**, Sanjiao/GB = **HHEEEEEEE**.
? SSSS is the sound for which organ? || The **lungs**.

map
Moving, breathing, calming
# Brain waves
1 | Alpha | 8–13 Hz, relaxed
1 | Theta | 4–8 Hz, meditation
1 | Benefits | sleep, mood, pain, creativity
# Three regulations
2 | Body, breath, mind | posture, slow, calm
# Baduanjin
2 | Hold up the heavens | San Jiao
2 | Draw the bow | lung
2 | Separate heaven and earth | spleen, stomach
2 | Hold the feet | kidney
# Older sets
3 | Wuqinxi | monkey, bear, crane, deer, tiger
3 | Liuzijue | six sounds, six organs

@L5
hook What do Chinese and Western medicine both stress? | Syndrome differentiation | Medical ethics | Koch's postulates | 1 | They differ in how they explain illness, but both put ethics at the center. | 1
bridge That is the whole course. Use mixed practice to find what you still forget.

## Core Commonalities & Philosophical Divergences [Wk 14–15 · Lec 5]
> The same patient, seen through two lenses.
- Key **commonality** between CM and WM: **both emphasize {{medical ethics}}** (tested directly in 25/26 Q3).
- **Chinese Medicine**: holistic view, unity between nature & humans, {{syndrome differentiation}} (Bian Zheng Lun Zhi) & Zang-Fu functional networks.
- **Western Medicine**: anatomical/molecular reductionism, {{disease differentiation}}, EBM, and {{Koch’s postulates}} (exact causal science).
% Chinese Medicine vs. Western Medicine at a Glance
| Dimension | Chinese Medicine (CM) | Western Medicine (WM)
| Primary Lens | Holistic · functional relationships | Analytical / reductionist · structure
| Diagnostic Focus | Syndrome differentiation (Bian Zheng) | Disease differentiation (pathology/etiology)
| Core Shared Value | Medical ethics & patient welfare | Medical ethics & patient welfare
| Strengths | Chronic care, balance, mind-body, prevention | Acute emergencies, surgery, targeted pharmacology
? Which lens names a pattern, and which names a disease? || **Chinese medicine** differentiates syndromes. **Western medicine** differentiates diseases.

## Ancient Medicine Roots & Scientific Transition [Wk 14–15 · Lec 5]
> Both traditions changed over time. Today the question is how to use them together safely.
- Ancient Western medicine featured multiple competing schools (e.g. Hippocratic four humors, Galen) before evolving into modern biomedical science.
- Microbiology & {{Koch’s postulates}} cemented exact cause–effect infectious disease criteria in Western medicine.
- Modern **Integrative Medicine** combines CM’s holistic/functional symptom care with WM’s diagnostics, acute care, and EBM standards — while carefully checking **herb–drug safety**.
? What must be checked before combining the two? || **Herb–drug interactions**.

map
Two ways of seeing
# Shared
1 | Medical ethics | and patient welfare
# Chinese medicine
1 | Lens | whole body, function
1 | Names | a syndrome
1 | Strong at | chronic care, prevention
# Western medicine
1 | Lens | parts, structure
1 | Names | a disease
1 | Strong at | emergencies, surgery
# History
2 | Ancient West | four humors, Galen
2 | Koch's postulates | exact cause of infection
# Together
2 | Check | herb–drug safety

`;
