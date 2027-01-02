// Lectures 9–12, written from the 2025–26 slides (decks 09, 10, 12 and 13). Format: shared/js/lesson-format.js
export default String.raw`
@L9
hook A knife makes a small hole in the chest wall, but not in the lung. What happens to the lung? | It swells | It collapses | Nothing | 1 | Air enters the pleural space, and the suction that held the lung open is lost. | 4
bridge Air can now get in and out. Next, see how much air is useful and what tells you to breathe.

## How air moves [S09 p.4–10]
> Air is like water in a pipe: it moves only when one end has more pressure. So breathing means changing the pressure inside the lungs.
~fig tb_breathing.webp | Breathing in and breathing out | OpenStax, CC BY 3.0 | https://commons.wikimedia.org/wiki/File:2316_Inspiration_and_Expiration.jpg
- **Flow = ΔP ÷ R**: pressure difference ÷ airway resistance. Same equation as blood flow (S09 p.4)
- **Boyle’s law**: in a closed space, bigger volume → {{lower pressure}} (S09 p.8)
- Pressures are given relative to the air outside. **0** means 760 mmHg, **−4** means 756 (S09 p.10)
### Breathe in
- **Diaphragm** flattens and ribs lift → chest grows → alveolar pressure falls **below 0** → air enters (S09 p.6)
### Breathe out
- Muscles relax → chest and lungs **recoil** → alveolar pressure rises **above 0** → air leaves. At rest this is {{passive}} (S09 p.7)
? Put in order: air flows in, alveolar pressure falls, diaphragm contracts, chest volume rises. || **Diaphragm contracts → volume rises → pressure falls → air flows in.** Volume always changes first.

## Why the pleural space is negative [S09 p.11–15]
> The lungs are not attached to the chest wall. So what makes them follow it?
~fig tb_pleura.webp | Two pleural layers with a thin fluid-filled space between | OpenStax, CC BY 3.0 | https://commons.wikimedia.org/wiki/File:2313_The_Lung_Pleurea.jpg
- **Pleura**: a double membrane around each lung with a thin layer of fluid between. The two sheets slide, but are {{hard to pull apart}} (S09 p.12–13)
- **Lungs** want to shrink **inward**. The **chest wall** wants to spring **outward** (S09 p.14)
- The two pull against each other, so the pressure between them drops to about {{−4 mmHg}} at rest (S09 p.13–14)
- During a quiet breath it becomes **more** or **less** negative, but never positive (S09 p.15)
? What two forces make intrapleural pressure negative? || **Lung recoil** pulling in and **chest wall recoil** pulling out.

## One breath, three pressures [S09 p.15–26, 29]
> You now have alveolar and pleural pressure. The gap between them is the one that holds the lung open.
~model lungs
- **Transpulmonary pressure = alveolar − intrapleural**: 0 − (−4) = **{{+4 mmHg}}** at rest (S09 p.18–20)
- It decides **how big the lung is**. Alveolar minus atmospheric pressure decides **which way air flows** (S09 p.29)
% Follow one quiet breath (S09 p.22–26)
| Moment | Alveolar | Intrapleural | Airflow
| **Before the breath** | 0 | −4 | None
| **Mid inspiration** | Negative | Falling | **In**
| **End of inspiration** | 0 | Most negative | None
| **Mid expiration** | Positive | Rising | **Out**
? At the end of a breath in, airflow is zero but the lungs are full. Which pressure explains each fact? || **Alveolar pressure = 0**, so no flow. **Transpulmonary pressure is at its largest**, so the lung is stretched.

## Pneumothorax [S09 p.27–28]
> Break the seal and the system fails at once. This is the best test of whether you understood the last two sections.
~fig tb_pneumothorax.webp | A lung collapses once air enters the space around it | BruceBlaus, CC BY 3.0 | https://commons.wikimedia.org/wiki/File:Blausen_0742_Pneumothorax.png
- Air enters the pleural space → intrapleural pressure rises to {{0}} → transpulmonary pressure becomes **0** → the lung **collapses** (S09 p.27)
- A tear in either pleura, outer or inner, can cause it (S09 p.27)
- The other lung keeps working, because each lung has its **own** pleural sac (S09 p.11)
- **Treatment**: a chest tube in the {{2nd or 3rd}} intercostal space at the mid-clavicular line, joined to gentle suction (S09 p.28)
? In a pneumothorax, which way does the chest wall move, and why? || **Outward.** Nothing is pulling it in any more.

## Obstacle 1: airway resistance [S09 p.30–32]
> Three things make breathing harder. The first is friction in the tubes.
- Friction is **80–90%** of the resistance to breathing (S09 p.30)
- **Main site**: {{medium-sized bronchi}}. The smallest airways are narrow, but so many run **in parallel** that their total resistance is low (S09 p.31)
- **Poiseuille**: resistance depends on **radius⁴**, so a small change matters a lot (S09 p.32)
% What changes airway size (S09 p.32)
| | Wider | Narrower
| Nerve | Sympathetic | Parasympathetic
| Receptor | **β₂** | **Muscarinic**
| Example | Asthma inhaler | Asthma, irritants
? Why do asthma inhalers use a β₂ agonist? || β₂ receptors **relax** bronchial muscle → wider airway → much lower resistance.

## Obstacle 2: surface tension [S09 p.33–38]
> Each alveolus is lined with water, and water molecules pull together. This tries to shut the alveolus.
~model laplace
~fig l09_laplace_surfactant.jpg | Same surface tension, different size (S09 p.35)
- **Laplace’s law: P = 2T ÷ r**. Smaller alveolus → {{higher}} collapsing pressure (S09 p.34)
- Without help, small alveoli would empty into large ones (S09 p.38)
### Surfactant solves it
- Made by {{type II alveolar cells}}. Mostly the phospholipid **DPPC** (S09 p.37)
- Lowers surface tension, which makes lungs easier to inflate and keeps **small alveoli open** (S09 p.36–37)
- **Deep breaths** stimulate its release (S09 p.37)
### Babies born too early
- Production starts around week **24** and is nearly complete by week **35** (S09 p.38)
- Too little → alveoli collapse after each breath → **low O₂**: neonatal respiratory distress syndrome (S09 p.38)
? T is the same in two alveoli, but one has half the radius. How do their collapsing pressures compare? || The small one is **double**, because P = 2T ÷ r.

## Obstacle 3: compliance [S09 p.39–43]
> A good lung must stretch easily and also spring back. Two diseases show what happens when one is lost.
- **Compliance = change in volume ÷ change in transpulmonary pressure**: how easily it {{stretches}} (S09 p.39)
- **Elastance**: how strongly it {{springs back}}. The opposite of compliance (S09 p.39)
% Two opposite diseases (S09 p.41–42)
| | Fibrosis | Emphysema
| What happens | Scarred, thick walls | Elastic walls destroyed
| Compliance | **↓** stiff | **↑** floppy
| Recoil | ↑ | ↓
| Hard part | Breathing **in** | Breathing **out**
- With a stiff lung, patients take **shallow, fast** breaths (S09 p.41)
? Emphysema lungs stretch easily. Why is that not an advantage? || They have lost **recoil**, so air does not get pushed **out**.

map
Mechanics of breathing
# Moving air
1 | Flow = ΔP ÷ R | pressure difference moves air
1 | Boyle’s law | bigger volume, lower pressure
# Pressures
2 | Intrapleural | −4 mmHg, never positive at rest
3 | Alveolar | sets airflow direction
3 | Transpulmonary | +4, holds lung open
# When the seal breaks
4 | Pneumothorax | pleural pressure 0, lung collapses
# Three obstacles
5 | Airway resistance | radius⁴, medium bronchi
6 | Surface tension | P = 2T ÷ r
6 | Surfactant | type II cells, keeps small alveoli open
7 | Compliance | how easily it stretches
# Disease
7 | Fibrosis | stiff, hard to breathe in
7 | Emphysema | floppy, hard to breathe out

@L10
hook What mainly makes you want to breathe when you hold your breath? | Low oxygen | High carbon dioxide | Empty lungs | 1 | Rising CO₂ makes H⁺ in the brain’s fluid, and that drives breathing. | 6
bridge Oxygen is only half of what cells need. Next, see how food gets in.

## From air to cell in five steps [S10 p.4–10]
> “Respiration” can mean breathing or what cells do with oxygen. These five steps connect the two.
~body breathing
### The steps
- **1. Ventilation**: air ⇄ alveoli, by {{bulk flow}} (S10 p.5)
- **2. Gas exchange**: alveoli ⇄ blood, by {{diffusion}} (S10 p.5)
- **3. Transport** in blood, by bulk flow (S10 p.5)
- **4. Gas exchange**: blood ⇄ tissue, by diffusion (S10 p.5)
- **5. Cells** use O₂ and make CO₂ (S10 p.5)
### Muscles
- **Diaphragm**: most important, about {{70%}} of a quiet breath in. External intercostals help (S10 p.7)
- **Breathing hard**: sternocleidomastoid and scalenes help you breathe in (S10 p.7)
- **Quiet breathing out** uses no muscle. **Forced** uses internal intercostals and abdominals (S10 p.8)
? Which step fails first in a patient with a blocked airway? || **Ventilation** (step 1). Fresh air cannot reach the alveoli.

## Lung volumes and capacities [S10 p.11–16]
> A spirometer draws your breathing as a line. Learn four blocks, and every capacity is just a sum of them.
~fig l10_lung_capacities.jpg | Volumes, and the capacities made from them (S10 p.16)
% The four volumes, adult man (S10 p.14)
| Volume | What it is | mL
| **Tidal (TV)** | One normal breath | 500
| **Inspiratory reserve (IRV)** | Extra you can breathe in | 3100
| **Expiratory reserve (ERV)** | Extra you can breathe out | 1200
| **Residual (RV)** | Always left behind | 1200
### Add them up
- **Vital capacity = TV + IRV + ERV** = {{4800 mL}}: the most you can move (S10 p.15)
- **Functional residual capacity = ERV + RV** = 2400 mL: left after a normal breath out (S10 p.15)
- **Total lung capacity = all four** = {{6000 mL}} (S10 p.15)
- Anything that includes **RV** cannot be measured by spirometry, because that air never comes out (S10 p.14–15)
? Which can spirometry not measure: VC, FRC, TLC, TV? || **FRC and TLC**, because both contain the residual volume.

## FEV₁ and FVC: two patterns of disease [S10 p.17–19]
> Now blow out as hard and fast as possible. The shape of that one breath separates two groups of lung disease.
~model spiro
- **FVC**: all the air you can force out. **FEV₁**: how much comes out in the **first second** (S10 p.17)
- **FEV₁ ÷ FVC**: normally about {{0.8}} (S10 p.17)
% Two patterns (S10 p.18–19)
| | Obstructive | Restrictive
| Problem | Air comes out **slowly** | Lungs cannot **fill**
| FEV₁ | ↓↓ | ↓
| FVC | ↓ | ↓↓
| Ratio | **↓** | **Normal or ↑**
| Examples | Asthma, COPD | Fibrosis, curved spine
? FEV₁ is 2.0 L and FVC is 4.0 L. Ratio and pattern? || 2.0 ÷ 4.0 = **0.5**. Low, so **obstructive**.

## How much breath is useful? [S10 p.21–25]
> Not every mL you breathe reaches the blood. The air that fills the tubes is wasted.
~model vent
- **Minute ventilation = rate × tidal volume**: 12 × 500 = **6000 mL/min** (S10 p.21)
- **Dead space**: air that does no exchange. The conducting airways hold about {{150 mL}} (S10 p.22)
- **Alveolar ventilation = rate × (tidal volume − dead space)**: 12 × 350 = **{{4200 mL/min}}** (S10 p.23)
% Same minute ventilation, different result (S10 p.25)
| Breathing | Rate × tidal | Total | Alveolar
| **Shallow, fast** | 20 × 300 | 6000 | 3000
| **Normal** | 12 × 500 | 6000 | 4200
| **Deep, slow** | 6 × 1000 | 6000 | **5100**
- **Deeper beats faster**: dead space is paid for once per breath (S10 p.25)
### Two words to use carefully
- **Hypoventilation**: too little **for the body’s needs** → CO₂ rises (S10 p.24)
- **Hyperventilation**: too much **for the body’s needs** → CO₂ falls. Breathing hard in exercise is not hyperventilation (S10 p.24)
? Rate 10, tidal volume 400 mL, dead space 150 mL. Find alveolar ventilation. || 10 × (400 − 150) = **2500 mL/min**.

## Partial pressures: why gases move [S10 p.26–30]
> Once fresh air is in the alveoli, diffusion takes over. Each gas moves from its own high pressure to its own low pressure.
~fig tb_alveoli.webp | Alveoli wrapped in capillaries | OpenStax, CC BY 3.0 | https://commons.wikimedia.org/wiki/File:2310_Structures_of_the_Respiratory_Zone.jpg
- **Dalton’s law**: total pressure is the sum of each gas’s **partial pressure** (S10 p.28)
% In mmHg (S10 p.30)
| | Air | Alveoli | Arterial blood | Venous blood
| **O₂** | 160 | 105 | {{100}} | 40
| **CO₂** | 0.3 | 40 | {{40}} | 46
- **O₂** goes alveoli → blood → cells. **CO₂** goes the other way
- At rest, each minute, **250 mL** O₂ is used and **200 mL** CO₂ is made (S10 p.26)
? Why does CO₂ leave the blood although the difference is only 46 to 40 mmHg? || Any difference drives diffusion, and CO₂ **dissolves far more easily** than O₂, so a small one is enough.

## What tells you to breathe [S10 p.31–36]
> You can breathe without thinking, and you can also choose to stop, for a while. Who is in charge?
~fig tb_resp_centres.webp | The brainstem centers that drive breathing | OpenStax, CC BY 3.0 | https://commons.wikimedia.org/wiki/File:2327_Respiratory_Centers_of_the_Brain.jpg
### Control centers
- **Medulla**: sets the rhythm. The **DRG** drives breathing in, and the **VRG** holds the rhythm generator (S10 p.31)
- **Pons**: smooths the change between in and out (S10 p.32)
### Sensors
% Two kinds of chemoreceptor (S10 p.33–35)
| | Central | Peripheral
| Where | Medulla | Carotid and aortic bodies
| Senses | **H⁺ made from CO₂** in the brain’s fluid | **Low O₂**, high CO₂, high H⁺
| Share of CO₂ response | {{70–80%}} | The rest
- **H⁺ cannot cross** the blood–brain barrier, but **CO₂ can**. It then becomes H⁺ on the other side (S10 p.35)
- **Low O₂** hardly matters until arterial PO₂ is below {{60 mmHg}} (S10 p.36)
? Blood H⁺ rises because of lactic acid. Which chemoreceptor notices first? || The **peripheral** ones. H⁺ cannot cross the blood–brain barrier.

## The lungs and pH [S10 p.37]
> Because CO₂ acts as an acid, each breath also changes pH. This links back to the acid–base lecture.
- **Lungs cause** the respiratory disorders and **correct** the metabolic ones (S10 p.37)
- **Metabolic acidosis** → breathe {{more}} → CO₂ falls. **Metabolic alkalosis** → breathe {{less}} (S10 p.37)
? A diabetic patient in ketoacidosis breathes deeply and fast. Why? || The acid stimulates peripheral chemoreceptors. Blowing off CO₂ **raises pH** toward normal.

## Oxygen and hemoglobin (background) [not on these slides]
> These slides stop at partial pressures, but the curve below explains what blood does with them. It often appears in older notes and papers.
~model o2
- Blood carries most O₂ on **hemoglobin**. The curve is **S-shaped** because binding one O₂ helps the next
- **Flat top**: in the lungs, saturation stays high even if PO₂ falls a little
- **Steep part**: in tissues, a small fall in PO₂ releases a lot of O₂
- **Right shift = lets go more easily**: more CO₂, more H⁺, more heat, more 2,3-BPG. This is a working muscle
? A muscle is hot and acidic. Which way does the curve move, and is that useful? || **Right.** Hemoglobin releases **more O₂** just where it is needed.

map
Breathing and gas exchange
# Volumes
2 | Vital capacity | TV + IRV + ERV, 4800 mL
2 | Residual volume | never out, not on spirometry
# Disease
3 | FEV₁ ÷ FVC | normal about 0.8
3 | Obstructive | ratio low: asthma, COPD
3 | Restrictive | FVC very low: fibrosis
# Useful air
4 | Dead space | 150 mL wasted per breath
4 | Alveolar ventilation | 12 × 350 = 4200 mL/min
# Gases
5 | Arterial blood | O₂ 100, CO₂ 40
5 | Venous blood | O₂ 40, CO₂ 46
# Control
6 | Medulla | sets the rhythm
6 | Central sensors | CO₂ as H⁺, 70–80%
6 | Peripheral sensors | O₂ below 60, and H⁺

@L11
hook You drink about 2 litres a day. How much fluid passes through your gut daily? | About 2 L | About 5 L | About 10 L | 2 | Your own glands add about 8 L, and nearly all is absorbed again. | 2
bridge Gut hormones are one small part of a much larger system. The last lecture looks at hormones in the whole body.

## A long tube with helpers [S12 p.4–7]
> The gut is a tube through the body. Food inside it is still, in a sense, outside you until the wall lets it in.
~body gut
~fig tb_gi_organs.webp | The tube and its helper organs | OpenStax, CC BY 3.0 | https://commons.wikimedia.org/wiki/File:2401_Components_of_the_Digestive_System.jpg
~fig tb_gi_layers.webp | The four layers of the gut wall | OpenStax, CC BY 3.0 | https://commons.wikimedia.org/wiki/File:2402_Layers_of_the_Gastrointestinal_Tract.jpg
- **Tube**: mouth → esophagus → stomach → small intestine → large intestine → anus, divided by **sphincters** (S12 p.4)
- **Helpers**: salivary glands, {{liver, gallbladder and pancreas}} (S12 p.4–5)
### Four jobs
- **Digestion** and **absorption**: run by themselves. The gut takes in as much as you eat (S12 p.6)
- **Motility** and **secretion**: {{controlled by nerves and hormones}} (S12 p.6)
### Four layers of the wall, inside to outside
- **Mucosa → submucosa → muscularis externa → serosa**. The gut’s own nerves lie in the submucosa and between the muscle layers (S12 p.7)
? Which two of the four jobs do hormones control? || **Motility** and **secretion**. Digestion and absorption follow from them.

## Secretion: 8 litres a day [S12 p.8–9]
> Digestion needs water, enzymes and the right pH. Your glands supply all three.
% Daily secretions (S12 p.8)
| Juice | Volume | pH | Key contents
| **Saliva** | 1.5 L | 6–7 | Amylase, mucus
| **Gastric juice** | 2.5 L | **1–3.5** | HCl, pepsinogen, mucus
| **Pancreatic juice** | 1.5 L | **8–8.3** | Enzymes, HCO₃⁻
| **Bile** | 0.8 L | 7.8 | Bile salts, bilirubin
| **Small intestine** | 1.4 L | 7.5–8 | Water, mucus
- **Stomach is acidic**, and the pancreas then {{neutralizes}} it so its enzymes can work
- **Pancreas has two cell types**: {{acinar cells}} make enzymes, **ductal cells** make bicarbonate (S12 p.8)
- Almost all of the fluid is **absorbed again**, mostly in the small intestine (S12 p.9)
? The pancreas makes two products. Name each and its cell. || **Enzymes** from acinar cells. **Bicarbonate** from ductal cells.

## Digestion: big to small [S12 p.10–11, 18]
> The wall only lets small molecules in. So large ones must be cut first.
- **Mechanical**: chewing and churning make **smaller pieces**. **Chemical**: **enzymes** cut the molecules (S12 p.10)
% What cuts what (S12 p.10–11, 18)
| Food | Enzymes | Absorbed as
| **Starch** | Salivary and pancreatic amylase, then brush border enzymes | Glucose and other simple sugars
| **Protein** | Pepsin, then trypsin and chymotrypsin | Amino acids, small peptides
| **Fat** | Lipase, helped by **bile salts** | Fatty acids, monoglycerides
- Protein enzymes are released **inactive**, so they do not digest the gland. HCl turns pepsinogen into {{pepsin}} (S12 p.18)
- Bile is **not an enzyme**. It breaks fat into small drops
? The pancreas is blocked. Which food is digested worst? || **Fat**, because most lipase comes from the pancreas.

## Absorption: crossing the wall [S12 p.12–13]
> Small molecules are ready, but there are a lot of them. The small intestine solves this with surface area.
~fig tb_villi.webp | Folds, villi and microvilli give a huge surface | OpenStax, CC BY 3.0 | https://commons.wikimedia.org/wiki/File:2418_Histology_Small_IntestinesN.jpg
- **Three levels of folding**: {{circular folds → villi → microvilli}} (S12 p.12)
- **Enterocytes** absorb. **Goblet cells** make mucus. **Enteroendocrine cells** make hormones. **Crypt cells** secrete water and ions (S12 p.12)
### Two exits
- **Blood capillaries**: sugars, amino acids, short and medium fatty acids (S12 p.13)
- **Lacteals (lymph)**: {{long-chain fatty acids}} and monoglycerides, packed as **chylomicrons** (S12 p.13, 18)
? Which route does most dietary fat take? || **Lymph**, through the lacteals, as chylomicrons. It reaches the blood later.

## Movement: push, mix or hold [S12 p.14–16]
> Food must move on, but not too fast. Three kinds of contraction share the job.
~fig tb_peristalsis.webp | Peristalsis pushes food forward | OpenStax, CC BY 3.0 | https://commons.wikimedia.org/wiki/File:2404_PeristalsisN.jpg
~fig tb_segmentation.webp | Segmentation mixes food in place | OpenStax, CC BY 3.0 | https://commons.wikimedia.org/wiki/File:2419_Segmentation.jpg
- **Peristalsis**: a wave of rings that {{pushes}} food forward (S12 p.15)
- **Segmentation**: separate rings that {{mix}} food without moving it on (S12 p.15)
- **Tonic contraction**: sphincters that stay **shut** and open at the right time (S12 p.16)
? Food stays in the small intestine for hours. Which movement is most useful there, and why? || **Segmentation**. It mixes food with enzymes and brings it against the wall.

## Three ways to send a message [S12 p.17–25, 30]
> How does the gut know what you ate? Its wall senses stretch, acid, concentration and digestion products, then sends a message.
% Three routes (S12 p.23–25)
| Route | Travels by | Example
| **Neurocrine** | Nerve ending | **Acetylcholine** → more acid
| **Endocrine** | **Blood** | **Gastrin** → more acid
| **Paracrine** | To neighbours | **Histamine** → more acid. **Somatostatin** → less acid
- **Three drive the parietal cell**: acetylcholine, gastrin and histamine. {{Somatostatin}} is the brake (S12 p.23–25)
- **Enteric nervous system**: the gut’s own nerve network. **Short reflexes** stay in the wall, **long reflexes** go through the brain (S12 p.30)
? An antihistamine (H₂ blocker) lowers stomach acid. Is it blocking an endocrine or paracrine signal? || **Paracrine**: histamine from ECL cells acts on the parietal cells next to them.

## Five hormones to know [S12 p.26–27, 33, 37]
> Follow one meal from the stomach to the duodenum. Each hormone is released by what it is meant to deal with.
~model gi
~fig l11_gi_hormones.jpg | Hormones in one meal (S12 p.37)
% The main gut hormones (S12 p.21, 26–27, 33)
| Hormone | Cell | Main effect
| **Gastrin** | G, stomach | **More acid**, more stomach movement
| **CCK** | I, small intestine | Pancreatic **enzymes**, gallbladder squeezes
| **Secretin** | S, small intestine | Pancreatic **bicarbonate**
| **GIP** | K, duodenum | **Insulin** release
| **VIP** | Gut nerves | Water secretion, relaxes muscle
- **Brakes**: CCK, secretin and GIP all {{slow stomach emptying}}, so the intestine has time to work (S12 p.26–27)
- **Memory hook**: **S**ecretin for **s**our (acid). **CCK** for **c**heeseburger (fat and protein)
? Acid chyme enters the duodenum. Which hormone answers, and what does it do? || **Secretin** → bicarbonate from the pancreas **neutralizes** it.

## When a signal goes wrong: VIPoma [S12 p.32, 38–41]
> One tumor that makes too much VIP puts the whole chapter together.
### The chain
- Too much **VIP** → **cAMP** rises → {{CFTR Cl⁻ channels}} open → Cl⁻ enters the gut → water follows → **watery diarrhea** of 1–3 L a day (S12 p.38)
- **Cholera toxin** ends the same way: it locks **Gs** on, so cAMP stays high (S12 p.32)
### Treatment
- {{Octreotide}}: a long-lasting copy of **somatostatin**, about 70 times stronger. It lowers VIP and secretion (S12 p.39–41)
? VIPoma and cholera have different causes. What step do they share? || **High cAMP** in the gut cell → open CFTR channels → Cl⁻ and water lost.

map
Digestive system
# Four jobs
2 | Secretion | about 8 L a day
3 | Digestion | enzymes cut food small
4 | Absorption | folds, villi, microvilli
5 | Motility | push, mix, hold
# Where food goes
4 | Blood | sugars, amino acids
4 | Lymph | long-chain fats, chylomicrons
# Signals
6 | Acid on | acetylcholine, gastrin, histamine
6 | Acid off | somatostatin
# Hormones
7 | Gastrin | acid
7 | CCK | enzymes and bile
7 | Secretin | bicarbonate
7 | GIP | insulin
# Disease
8 | VIPoma | cAMP, Cl⁻ out, watery diarrhea
8 | Octreotide | copies somatostatin

@L12
hook Steroid pills work by mouth, but insulin must be injected. Why? | Insulin tastes bad | Gut enzymes digest insulin | Insulin is too small | 1 | Insulin is a protein, so the gut would digest it like food. | 2

## Hormones and other messages [S13 p.3–11]
> Cells far apart must act together. Nerves are fast but short-lived. Hormones are slower and last longer.
% How messages travel (S13 p.4–5)
| Type | Route | Reach
| **Endocrine** | Blood | Whole body
| **Neural** | Across a synapse | One cell, very fast
| **Neuroendocrine** | Nerve cell → **blood** | Whole body
| **Paracrine** | Through tissue fluid | Neighbours of another type
| **Autocrine** | Back to itself | Same cell or type
- **Endocrine glands** release into blood. **Exocrine glands** release through a **duct**, e.g. sweat and saliva (S13 p.10)
- **Hormones control**: reproduction, growth, homeostasis and metabolism (S13 p.11)
? ADH is made by a neuron and travels in blood. What type of signal is it? || **Neuroendocrine.**

## Shape decides everything [S13 p.12–21]
> You can predict how a hormone is given, carried and received from one fact: does it dissolve in fat or in water?
% Two kinds of hormone (S13 p.12–20)
| | Water-soluble | Fat-soluble
| Examples | Insulin, ADH, adrenaline | Cortisol, sex steroids
| In blood | Dissolved | **Bound to a protein**
| Receptor | {{On the cell surface}} | {{Inside the cell}}
| Action | Second messengers | Changes **gene** reading
| Speed | Seconds to minutes | Hours to days
| By mouth? | Peptides: **no**, digested | Yes
### The exception
- **Thyroid hormone** comes from an amino acid but acts like a steroid: receptor inside. It needs a {{transporter}} to enter the cell (S13 p.12, 16)
? A drug acts in seconds. Is its receptor more likely on the surface or inside? || **On the surface.** Receptors inside change genes, which takes hours.

## What turns hormones on and off [S13 p.22–23]
> A hormone that never stopped would be dangerous. So release is triggered, and then usually stops itself.
~fig tb_feedback.webp | Negative feedback in the thyroid axis | OpenStax, CC BY 3.0 | https://commons.wikimedia.org/wiki/File:1813_A_Classic_Negative_Feedback_Loop.jpg
### Three triggers
- **Humoral**: something in the blood, e.g. glucose → insulin (S13 p.22)
- **Neural**: a nerve, e.g. sympathetic → adrenaline (S13 p.22)
- **Hormonal**: another hormone, e.g. TSH → thyroid hormone (S13 p.22)
### Two kinds of feedback
- **Negative**: the result {{stops}} the signal. Keeps things steady. Most hormones (S13 p.23)
- **Positive**: the result {{strengthens}} the signal until something ends it, e.g. the LH surge (S13 p.23, 51)
? A patient takes cortisol tablets for months. What happens to their own ACTH? || It **falls**, because cortisol gives negative feedback to the hypothalamus and pituitary.

## Hypothalamus and pituitary [S13 p.24–30]
> Almost every axis starts here: a small bridge between the nervous system and hormones. Its two halves work in different ways.
~body glands
~fig tb_pituitary.webp | The hypothalamus and the two parts of the pituitary | OpenStax, CC BY 3.0 | https://commons.wikimedia.org/wiki/File:1806_The_Hypothalamus-Pituitary_Complex.jpg
% Two halves (S13 p.24–28)
| | Anterior | Posterior
| Made of | Gland tissue | **Nerve** tissue
| Link to the hypothalamus | **Portal blood vessels** | **Axons**
| Makes its own hormones? | Yes | **No**, only stores them
| Hormones | TSH, ACTH, LH, FSH, GH, prolactin | {{ADH, oxytocin}}
### Who controls the anterior six (S13 p.30)
- **CRH** → ACTH. **TRH** → TSH. **GnRH** → {{LH and FSH}}
- **GH**: GHRH turns it on, **somatostatin** turns it off
- **Prolactin**: mostly held **off** by {{dopamine}}
? The stalk between hypothalamus and pituitary is cut. Which one anterior hormone rises? || **Prolactin.** It loses its brake, dopamine. The others lose their “on” signal.

## Axes of stress, growth and metabolism [S13 p.31–36]
> Every axis has the same three levels. Learn the pattern once, and a blood test tells you which level is broken.
~model axis
% Main axes (S13 p.30–36)
| Hypothalamus | Pituitary | Target | Effect
| **CRH** | ACTH | Adrenal cortex → **cortisol** | Raises glucose in stress
| **TRH** | TSH | Thyroid → **T₃, T₄** | Raises metabolic rate
| **GHRH** | GH | Liver → **IGF-1** | Growth
- **Cortisol**: makes glucose in the liver, breaks down fat and protein, and lowers glucose uptake (S13 p.32)
- **Adrenal medulla**: a nerve signal releases about {{80% adrenaline}} and 20% noradrenaline, for fight or flight (S13 p.33)
? Thyroid hormone is low and TSH is high. Where is the fault? || In the **thyroid**. The pituitary is working hard to push it.

## Insulin and glucagon [S13 p.37–42]
> The brain needs glucose all the time, but you eat only a few times a day. Two hormones from the pancreas cover the gap.
~fig tb_glucose.webp | Insulin lowers blood glucose, glucagon raises it | OpenStax, CC BY 3.0 | https://commons.wikimedia.org/wiki/File:1822_The_Homostatic_Regulation_of_Blood_Glucose_Levels.jpg
% Opposite jobs (S13 p.37–40)
| | Insulin | Glucagon
| Cell | {{β}} | {{α}}
| Released when | Glucose is **high** | Glucose is **low**
| Does | **Stores**: glucose into cells, makes glycogen | **Releases**: breaks glycogen, makes glucose
- **Insulin up**: glucose, amino acids, vagus nerve, and gut hormones **GLP-1** and **GIP** (S13 p.38)
- **Insulin down**: adrenaline, somatostatin, low glucose (S13 p.38)
- A protein meal raises **both**, so glucose stays safe (S13 p.38–39)
- In long fasting, the brain can also use {{ketones}} (S13 p.41)
? Why does adrenaline block insulin? || In fight or flight, glucose should stay **in the blood** for the brain and muscles, not go into storage.

## Making sperm [S13 p.44–47]
> Now reproduction. The same kind of axis runs the testis, with two cells that divide the work.
- **Spermatogenesis**: spermatogonium → primary spermatocyte → secondary spermatocyte → spermatid → sperm (S13 p.45)
% LH and FSH in men (S13 p.46–47)
| | LH | FSH
| Acts on | {{Leydig cells}} | {{Sertoli cells}}
| Result | **Testosterone** | Supports **sperm**
| Held back by | Testosterone | Testosterone and **inhibin**
- **Memory hook**: **L**H → **L**eydig. F**S**H → **S**ertoli → **s**perm
? Inhibin rises. Which pituitary hormone falls? || **FSH** only.

## Making eggs [S13 p.49, 52]
> Men make sperm for life. Women start with every egg they will ever have, and each egg waits in the middle of its division.
~model gametes
### Two pauses
- **Before birth**: starts meiosis I, then stops in {{prophase I}} (S13 p.49)
- **Just before ovulation**: the LH surge lets it finish meiosis I, then it stops in {{metaphase II}} (S13 p.49, 52)
- **At fertilization**: finishes meiosis II (S13 p.49)
- The number only falls with age. When follicles run out: **menopause** (S13 p.49)
? A woman of 40 ovulates. For how long has that egg been paused? || About **40 years**, since before she was born.

## The menstrual cycle [S13 p.50–51]
> The ovary and uterus run in step. The ovary prepares an egg while the uterus prepares a bed for it.
~model cycle
~fig l12_menstrual.jpg | Hormones, ovary and uterus on one timeline (S13 p.50)
% Two cycles, one timeline (S13 p.50)
| Days | Ovary | Uterus | Main hormone
| **1–14** | Follicular | Menstrual, then proliferative | {{Estradiol}}
| **About 14** | **Ovulation** | | LH surge
| **15–28** | Luteal | Secretory | {{Progesterone}}
### The switch on day 14
- Most of the time, estradiol **holds back** LH and FSH (S13 p.51)
- A large follicle makes so much that the effect **flips to positive** → **LH surge** → ovulation (S13 p.51)
- The **corpus luteum** then makes progesterone, which holds LH and FSH back again (S13 p.51)
- No pregnancy → corpus luteum shrinks → progesterone falls → **period**
? The corpus luteum is removed on day 20. What happens to the uterus lining? || **Progesterone falls**, so the lining breaks down and bleeding starts early.

map
Hormones and reproduction
# Hormone types
2 | Water-soluble | surface receptor, fast
2 | Fat-soluble | receptor inside, slow
# Control
3 | Negative feedback | result stops the signal
4 | Anterior pituitary | portal blood, six hormones
4 | Posterior pituitary | stores ADH and oxytocin
# Axes
5 | CRH, ACTH, cortisol | stress
5 | TRH, TSH, T₃ T₄ | metabolic rate
6 | Insulin / glucagon | store / release glucose
# Men
7 | LH → Leydig | testosterone
7 | FSH → Sertoli | sperm
# Women
8 | Egg pauses | prophase I, metaphase II
9 | Before day 14 | estradiol, follicle
9 | LH surge | positive feedback, ovulation
9 | After day 14 | progesterone, corpus luteum
`;
