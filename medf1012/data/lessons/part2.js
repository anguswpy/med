// Lectures 5–8, written from the 2025–26 slides. Format: shared/js/lesson-format.js
export default String.raw`
@L5
hook A heart removed from the body can keep beating for a while. Why? | Blood still pushes it | It makes its own electrical signal | Nerves keep firing | 1 | Pacemaker cells in the SA node fire without any nerve. | 4
bridge Blood pressure also depends on how much fluid you have. Next, see where the body’s water is kept.

## Blood pressure: the one equation [S05 p.5–11, 21]
> Every organ needs pressure to push blood through it. This single equation shows the only two ways to change that pressure.
- **MAP = CO × TPR**: mean arterial pressure = cardiac output × {{total peripheral resistance}} (S05 p.7)
- **CO = SV × HR**: stroke volume (about **70 mL**) × heart rate (60–100/min) ≈ 5 L/min (S05 p.8)
- **TPR**: resistance of all systemic vessels, mostly the **arterioles**. The lungs are not counted (S05 p.9)
### From a cuff reading
- **Pulse pressure** = systolic − diastolic (S05 p.21)
- **MAP** = {{diastolic + ⅓ pulse pressure}}. For 120/80: 80 + 40 ÷ 3 ≈ **93 mmHg** (S05 p.21)
### Veins are different
- Constrict an **arteriole** → less flow onward. Constrict a **vein** → **more** blood goes back to the heart (S05 p.5)
? MAP falls. Name the two things the body can raise. || **Cardiac output** (heart rate, stroke volume) and **total peripheral resistance** (constrict arterioles).

## The baroreceptor reflex [S05 p.11–20]
> You stand up and blood drops to your legs. Within seconds your pressure is back, and you never noticed.
~model baro
### Two speeds of control
- **Seconds**: nerves change CO and TPR. **Hours to days**: kidneys and hormones change **blood volume** (S05 p.11)
### The loop
- **Sensor**: baroreceptors in the {{carotid arteries and aortic arch}} sense **stretch** (S05 p.13)
- **Center**: the **medulla oblongata** (S05 p.12)
- **MAP falls** → less stretch → **fewer** impulses → more sympathetic, less parasympathetic → CO and TPR rise (S05 p.14–19)
### Nerves to the heart
- **Sympathetic (β receptors)**: faster rate and stronger beat (S05 p.17)
- **Parasympathetic (muscarinic receptors)**: {{slower rate}}. It hardly affects ventricular force (S05 p.17)
### When it is not enough
- **Orthostatic hypotension**: pressure falls on standing. Crossing the legs or squatting helps (S05 p.18–20)
- In long-lasting high pressure, baroreceptors **adapt** within days and stop objecting (S05 p.14)
? You stand up quickly. Do baroreceptors fire more or less, and what happens to heart rate? || They fire **less**, because the walls are less stretched. Heart rate goes **up**.

## Cells that pass the beat along [S05 p.22–28]
> A heartbeat is electrical first and mechanical second. Two kinds of cell share the work.
- **Pacemaker and conducting cells**: start and spread the signal. They set the **rate** (S05 p.23)
- **Myocardial cells**: contract. They set the **force** and so the stroke volume (S05 p.23)
### Intercalated discs join them
- **Gap junctions**: let ions pass, so the action potential {{spreads cell to cell}} (S05 p.26)
- **Desmosomes**: hold the cells together during each pull (S05 p.26)
? What would go wrong without gap junctions, and without desmosomes? || Without gap junctions the signal **cannot spread**. Without desmosomes the cells **tear apart**.

## The conduction system [S05 p.27–30]
> The signal must reach the atria first, wait, then hit the ventricles from the bottom up. This route does it.
~fig tb_conduction.webp | The route of each heartbeat | OpenStax, CC BY 3.0 | https://commons.wikimedia.org/wiki/File:2018_Conduction_System_of_Heart.jpg
### The route
- **SA node → atria → AV node → bundle of His → bundle branches → Purkinje fibers** (S05 p.28–29)
- **AV node delay**: lets the {{ventricles finish filling}} before they contract (S05 p.29)
- Ventricles are activated from the **apex up**, which pushes blood toward the exits (S05 p.29)
### Who is in charge
- The **fastest** cell wins: SA node 70–80/min, AV node 40–60, His and Purkinje 20–40 (S05 p.30)
- The SA node alone would fire at about {{100/min}}. **Parasympathetic** tone slows it at rest (S05 p.30)
? The SA node fails. What rate do you expect, and why? || About **40–60/min**: the AV node is the next fastest and takes over.

## Two cardiac action potentials [S05 p.34–38]
> A nerve spike lasts about a millisecond. The heart needs something else: one version that starts itself and one that lasts.
~fig l05_nodal_ap.jpg | The three phases in a pacemaker cell (S05 p.35)
% Pacemaker and ventricular cells (S05 p.35, 37)
| Phase | Pacemaker cell | Ventricular muscle cell
| **4** | Drifts up by itself: funny Na⁺ and T-type Ca²⁺ | Steady rest, K⁺
| **0** | **Ca²⁺ in** (L-type) | **Na⁺ in**
| **1** | None | Small dip, K⁺ out
| **2** | None | **Plateau**: Ca²⁺ in balances K⁺ out
| **3** | K⁺ out | K⁺ out
- **No true rest**: pacemaker cells always drift to threshold. This is {{automaticity}} (S05 p.34)
- **Changing the rate**: sympathetic makes phase 4 **steeper**, parasympathetic makes it **flatter** (S05 p.36)
- **Long refractory period**: the plateau stops a second beat coming too soon, so the heart can {{relax and refill}} (S05 p.38)
? What is the harm if ventricular muscle could fire again and again like a nerve? || It would stay contracted (**tetanus**) and could not **refill** or pump.

## Reading an ECG [S05 p.31–33]
> An ECG is the same route seen from the skin. Each bump is one part of the heart changing voltage.
~model ecg
~fig tb_ecg.webp | The waves and intervals of an ECG | OpenStax, CC BY 3.0 | https://commons.wikimedia.org/wiki/File:2022_Electrocardiogram.jpg
- **P wave**: {{atria depolarize}} (S05 p.32)
- **QRS complex**: {{ventricles depolarize}}. Atrial repolarization is hidden inside (S05 p.32)
- **T wave**: {{ventricles repolarize}} (S05 p.32)
- **Used for**: rhythm problems, slow conduction, ischemia and infarction (S05 p.33)
? The gap between the P wave and the QRS gets longer. Which part is slow? || The **AV node**.

## The cardiac cycle [S05 p.39–41]
> Now watch the muscle follow the signal. Valves have no muscles: pressure alone opens and shuts them.
~body heart
~model wiggers
~fig l05_cardiac_cycle.jpg | Mechanical events of one beat (S05 p.40)
- **Diastole**: relax and **fill**, about two thirds of the cycle. **Systole**: contract and **eject**, one third (S05 p.39)
- **AV valves** open when the atrium has the higher pressure. **Aortic and pulmonary valves** open when the {{ventricle}} has (S05 p.41)
- Twice per beat **all valves are shut**: pressure changes, volume does not. These are the **isovolumetric** phases (S05 p.41)
? Ventricular pressure is rising but volume stays the same. Which valves are open? || **None.** This is isovolumetric contraction.

## How much each beat pumps [S05 p.41–43]
> The ventricle never empties completely. How much leaves tells you how strong the heart is.
~model pv
- **End-diastolic volume (EDV)**: just before the beat, **120–130 mL**. More **venous return** raises it (S05 p.42)
- **End-systolic volume (ESV)**: left behind, **50–60 mL**. Higher arterial pressure raises it, a stronger beat lowers it (S05 p.42)
- **Stroke volume = EDV − ESV** (S05 p.41)
- **Ejection fraction = {{SV ÷ EDV}}**: normally above **50%**. It falls in heart failure (S05 p.43)
? EDV is 120 mL and ESV is 50 mL. Find SV and EF. || SV = **70 mL**. EF = 70 ÷ 120 ≈ **58%**, which is normal.

map
Heart and blood pressure
# The equation
1 | MAP = CO × TPR | CO = SV × HR
1 | MAP from a cuff | diastolic + ⅓ pulse pressure
# Fast control
2 | Baroreceptors | sense stretch in carotids and aorta
2 | Pressure falls | fewer impulses, sympathetic up
# Electrical
4 | Route | SA → AV → His → Purkinje
4 | AV delay | ventricles fill first
5 | Pacemaker cell | drifts up, fires by Ca²⁺
5 | Ventricular cell | Na⁺ up, Ca²⁺ plateau
6 | P / QRS / T | atria / ventricles / recovery
# Mechanical
7 | Valves | moved by pressure alone
8 | SV = EDV − ESV | 120 − 50 = 70 mL
8 | Ejection fraction | over 50% is normal

@L6
hook A marathon runner drinks far too much plain water and becomes confused. Why? | Her brain cells swell | Her brain cells shrink | Her blood gets too thick | 0 | Plain water dilutes the blood, so water moves into cells. | 1
bridge You can predict where water goes. Next, see how the kidneys, hormones and capillaries control it.

## Why water balance matters [S06 p.5–10]
> Too little or too much water both end in confusion. The brain sits in a closed box, so it notices first.
- **Dehydration**: water leaves cells → brain cells {{shrink}} → stretched vessels can tear and **bleed** (S06 p.7)
- **Overhydration**: water enters cells → brain cells {{swell}} → pressure in the skull rises → **herniation** (S06 p.8)
- Older people feel **less thirst**, so they dehydrate more easily (S06 p.6)
### The marathon case
- Plain water dilutes blood Na⁺ below **135 mM**: **hyponatremia** (S06 p.10)
- **Signs**: headache, nausea, confusion, seizures, coma (S06 p.8)
? Both too little and too much water cause confusion. What is different in the brain cells? || Dehydration: they **shrink**. Overhydration: they **swell**.

## Where the water is [S06 p.11–19]
> Water is not one pool. Walls split it into rooms, and each room has its own rules.
~model fluid
~fig tb_compartments.webp | The three fluid compartments | OpenStax, CC BY 3.0 | https://commons.wikimedia.org/wiki/File:2702_Fluid_Compartments_ICF_ECF.jpg
### The 60–40–20 rule (% of body weight)
- **Total body water**: {{60%}}. For 70 kg, 42 L (S06 p.16)
- **Inside cells (ICF)**: {{40%}}, which is ⅔ of the water (S06 p.16)
- **Outside cells (ECF)**: {{20%}}, which is ⅓ (S06 p.16)
- **ECF has two parts**: plasma and interstitial fluid, separated by the **capillary wall** (S06 p.12)
- More fat means **less** water. Old age lowers it to about 45%, so the same drug dose reaches a **higher** concentration (S06 p.15)
### Blood terms
- **Plasma**: blood without cells. **Serum**: plasma without {{clotting proteins}} (S06 p.18)
- **Plasma volume = blood volume × (1 − hematocrit)**. 5.5 L at 45% → about 3.0 L (S06 p.19)
? How many liters of water does a 60 kg man have in his cells and outside them? || Inside: 40% = **24 L**. Outside: 20% = **12 L**. Total 36 L.

## Osmosis: water follows solute [S06 p.20–28]
> Nothing pumps water directly. To move water, the body moves salt and lets the water follow.
- **Osmosis**: water moves toward the side with **more solute**, through **aquaporins** or the membrane itself (S06 p.23)
- **Osmotic pressure**: the pull. It depends on the **number** of particles, not their type (S06 p.25)
### Only trapped solutes pull
- **Effective osmoles** cannot cross, so they pull water: {{NaCl, KCl, albumin, mannitol}} (S06 p.26)
- **Ineffective osmoles** cross, so they do not: {{urea, ethanol}}, and glucose in healthy people (S06 p.27)
### Use in the kidney
- Cells pump Na⁺ out of the tubule, and **water follows** (S06 p.28)
? Urea is dissolved in blood. Why does it not pull water out of cells? || It **crosses** the membrane, so it ends up equal on both sides. Only trapped solutes pull.

## Osmolarity: counting particles [S06 p.29–35]
> If number is what counts, we need a unit that counts particles, not molecules.
- **Osmolarity = molarity × particles per molecule** (S06 p.31)
- **1 mM glucose = 1 mOsm/L. 1 mM NaCl = {{2 mOsm/L}}**, because it splits into two ions (S06 p.31)
- **Normal plasma**: 285–295 mOsm/L, often rounded to **300** (S06 p.31)
- **Quick estimate**: {{2 × [Na⁺]}}. Fuller: 2 × [Na⁺] + [glucose] + [urea] (S06 p.35)
- **Osmolality**: per kg of solvent instead of per liter. Nearly the same number in the body (S06 p.33)
? Plasma Na⁺ is 140 mM. Estimate the osmolarity. || 2 × 140 = **280 mOsm/L**, a little more once glucose and urea are added.

## Tonicity: what happens to the cell [S06 p.36–38]
> Osmolarity counts everything. A cell only feels what cannot get in, and that needs a second word.
~model tonic
~fig tb_tonicity.webp | Red cells in three solutions | LadyofHats, public domain | https://commons.wikimedia.org/wiki/File:Osmotic_pressure_on_blood_cells_diagram.svg
% Osmolarity and tonicity (S06 p.37)
| | Osmolarity | Tonicity
| Counts | **All** solutes | Only **effective** ones
| Tells you | How concentrated it is | Whether the **cell changes size**
- **Isotonic**: cell volume unchanged. **Hypotonic**: cell {{swells}}. **Hypertonic**: cell {{shrinks}} (S06 p.36)
- Memory hook: hyp**o**tonic makes a cell round like an **O**
- **Example**: 300 mOsm/L urea is iso-osmotic but **hypotonic**. Urea enters, water follows and the cell swells (S06 p.27, 37)
? Can a solution be iso-osmotic but not isotonic? Give an example. || Yes: **300 mOsm/L urea**. It has the normal osmolarity, yet cells swell because urea gets in.

## Predicting fluid shifts [S06 p.38–44]
> Every exam question on fluids can be solved with the same two steps.
~fig l06_isotonic_nacl.jpg | Adding isotonic saline (S06 p.40)
### Two steps
- **1. Change the ECF first.** Everything enters or leaves through it
- **2. Compare osmolarity.** Water moves toward the higher side until both are {{equal}}. If equal already, nothing shifts
% Four examples (S06 p.40–43)
| Event | ECF volume | Osmolarity | ICF volume
| Isotonic saline drip | ↑ | Same | Same
| Diarrhea | ↓ | Same | Same
| Sweating | ↓ | ↑ | **↓**
| Eating a lot of salt | ↑ | ↑ | **↓**
- **Why sweating raises osmolarity**: sweat has **more water than salt** compared with plasma (S06 p.42)
- **Controlled by**: thirst, ADH, aldosterone and ANP (S06 p.44)
? You drink 2 L of pure water. What happens to ECF and ICF volume and to osmolarity? || Both volumes **rise** and osmolarity **falls**. Water enters the ECF first, then part moves into cells.

map
Body fluids
# Compartments
2 | 60–40–20 rule | total, cells, outside cells
2 | Plasma | ECF inside vessels
2 | Serum | plasma without clotting proteins
# Moving water
3 | Osmosis | toward more solute
3 | Effective | Na⁺, albumin, mannitol: trapped
3 | Ineffective | urea, ethanol: cross
# Measuring
4 | Osmolarity | all particles, about 300 mOsm/L
4 | Quick estimate | 2 × [Na⁺]
5 | Tonicity | does the cell change size?
# Shifts
6 | Step 1, step 2 | change ECF, then compare
6 | Diarrhea | isotonic loss, no shift
6 | Sweating | ECF concentrated, cells shrink
# Brain
1 | Too little / too much | shrinks / swells

@L7
hook A starving child has thin arms but a swollen belly. What is missing from the blood? | Salt | Protein | Sugar | 1 | Plasma protein pulls water back into capillaries. Without it, fluid stays in the tissues. | 6
bridge The kidneys balance water and salt, and they also balance acid. Next, see how blood pH is kept steady.

## The kidney as regulator [S07 p.4–7]
> The kidneys cannot make water. All they can do is choose how much to keep.
~fig tb_nephron.webp | What each part of the nephron takes back or adds | OpenStax, CC BY 3.0 | https://commons.wikimedia.org/wiki/File:2618_Nephron_Secretion_Reabsorption.jpg
- They control the **volume** and **composition** of plasma (S07 p.4)
- They can only **save or remove** water. Lost water must be {{drunk}} (S07 p.5)
- **Nephron**: the working unit. It filters, then **reabsorbs** (back to blood) and **secretes** (into the tubule) (S07 p.6–7)
- ADH and aldosterone act near the {{end}} of the nephron (S07 p.7)
? After heavy sweating, can the kidneys restore your blood volume alone? || **No.** They can only cut losses. You must take in **water and salt**.

## Thirst [S07 p.8–10]
> The first line of defence is a feeling. Two different problems can cause it.
- **Main trigger**: {{higher plasma osmolarity}}. **Osmoreceptors** in the hypothalamus notice a rise of only 1–2% (S07 p.9–10)
- **Second trigger**: a large fall in blood volume, through **angiotensin II** (S07 p.10)
- **Switched off early** by a wet mouth and a stretched stomach, before the water is absorbed (S07 p.9)
? Which triggers thirst more strongly: salty food or losing a little blood? || **Salty food.** A 1–2% rise in osmolarity is enough. Volume must fall a lot.

## ADH saves water [S07 p.14–19]
> The same osmoreceptors also call on a hormone. It opens water channels at the very end of the nephron.
~model adh
### From signal to effect
- Osmolarity up (or volume down) → hypothalamus → {{ADH (vasopressin)}} is released (S07 p.14–15)
- ADH binds **V2** receptors → cAMP → {{aquaporin-2}} moves into the apical membrane (S07 p.17–18)
- Water leaves the collecting duct through it, and out the other side by **aquaporin-3**, which is always there (S07 p.17)
### Result
- Urine can range from **100 to 1400 mOsm/L** (S07 p.19)
- ADH also acts on **V1** receptors to constrict vessels (S07 p.18)
? Without ADH, is urine dilute or concentrated, and why? || **Dilute**, and there is a lot. Without aquaporin-2 the collecting duct does not let water out.

## RAAS saves salt and raises pressure [S07 p.11–13, 21]
> When blood volume falls, water alone is not enough. The kidney starts a chain that holds on to Na⁺.
~fig tb_raas.webp | The renin–angiotensin–aldosterone chain | OpenStax, CC BY 3.0 | https://commons.wikimedia.org/wiki/File:2626_Renin_Aldosterone_Angiotensin.jpg
### The chain
- **1.** Low kidney perfusion → granular cells release {{renin}} (S07 p.11–12)
- **2.** Renin turns **angiotensinogen** (liver) into **angiotensin I** (S07 p.11)
- **3.** {{ACE}}, mostly in the lungs, turns it into **angiotensin II** (S07 p.11)
- **4.** Angiotensin II makes the adrenal cortex release **aldosterone** (S07 p.11)
### What it does
- **Angiotensin II**: constricts arterioles, and triggers thirst, ADH and aldosterone (S07 p.10–13)
- **Aldosterone**: {{reabsorbs Na⁺}}, and water follows (S07 p.8, 12)
% Two water-saving hormones
| | ADH | Aldosterone
| Saves | **Water** | **Na⁺**, then water follows
| Main trigger | High osmolarity | Angiotensin II, low volume
| Effect on osmolarity | Lowers it | Little change
? An ACE inhibitor treats high blood pressure. Which two effects does it remove? || Less angiotensin II → less **vasoconstriction**, and less **aldosterone** → less Na⁺ and water kept.

## Filtration in the glomerulus [asked in 2024–25 and 2025–26 finals]
> The slides start after filtration, but the 2024–25 and 2025–26 finals asked about it, so learn these few lines.
~model gfr
- **GFR**: fluid filtered per minute by all nephrons, about **125 mL/min**
- **Afferent arteriole** brings blood in. Constrict it → pressure inside falls → GFR {{falls}}
- **Efferent arteriole** takes blood out. Constrict it → pressure builds → GFR {{rises}}. Angiotensin II does this
- **Tubuloglomerular feedback**: blood flow and filtration rise → more NaCl reaches the distal tubule → the afferent arteriole {{constricts}} → flow returns to normal
- **What gets through**: water and small molecules. Almost no {{protein}}
- **Glucose in urine** starts when GFR × plasma glucose is more than the tubule can carry back. With GFR 50 mL/min and a limit of 150 mg/min: 150 ÷ 50 = **3 mg/mL**
? Which arteriole would you squeeze to keep GFR up when blood pressure falls? || The **efferent** one. It holds pressure inside the glomerulus.

## Starling forces at the capillary [S07 p.22–29]
> Now leave the kidney for the tissues. Here two pressures pull in opposite directions all day long.
~model starling
~fig l07_starling_forces.jpg | Fluid moves out at one end and back at the other (S07 p.25)
- **Hydrostatic pressure**: blood pressure in the capillary. Pushes fluid {{out}} (S07 p.25)
- **Oncotic pressure**: pull of plasma proteins, mainly **albumin**. Draws fluid {{in}} (S07 p.25)
% Net pressure in mmHg (S07 p.28)
| End | Hydrostatic | Oncotic and tissue | Net
| **Arterial** | 35 out | 28 in, 3 out | **+10, out**
| **Venous** | 15 out | 28 in, 3 out | **−10, in**
- Slightly more goes out than in. About **4 L/day** returns through the {{lymph}} (S07 p.28)
- Nutrients and gases cross by **diffusion**, not by this bulk flow (S07 p.22)
? Why does fluid come back at the venous end although oncotic pressure has not changed? || **Hydrostatic pressure fell** from 35 to 15 mmHg, so the same pull of 28 now wins.

## Edema: four ways to swell [S07 p.30–34]
> Swelling is not a mystery. One of the forces above has changed, and the patient’s story tells you which.
- **Edema**: too much fluid in the interstitial space (S07 p.30)
% Causes of edema (S07 p.30–34)
| What changed | Typical cause
| **Hydrostatic pressure ↑** | Heart failure, deep vein thrombosis, faulty vein valves
| **Oncotic pressure ↓** | Starvation, liver disease, nephrotic syndrome
| **Capillary permeability ↑** | Inflammation
| **Lymph drainage ↓** | Blocked lymphatics
### Nephrotic syndrome
- Leaky glomeruli → {{protein in urine → low albumin → edema}} (S07 p.34)
? Liver disease causes edema. Link the two in one line. || The liver makes **albumin** → less albumin → lower **oncotic pressure** → fluid stays in the tissues.

map
Controlling body water
# Save water
2 | Thirst | osmolarity up 1–2%
3 | ADH | aquaporin-2 in the collecting duct
# Save salt
4 | Renin | from the kidney, low perfusion
4 | ACE | makes angiotensin II in the lungs
4 | Aldosterone | keeps Na⁺, water follows
# Kidney
1 | Nephron | filter, reabsorb, secrete
5 | GFR | about 125 mL/min
# Capillary
6 | Hydrostatic | pushes fluid out
6 | Oncotic | albumin pulls fluid in
6 | Lymph | returns about 4 L/day
# Edema
7 | Pressure up | heart failure, vein block
7 | Protein down | liver, kidney, starvation

@L8
hook You hold your breath for a minute. What happens to your blood pH? | It rises | It falls | It stays the same | 1 | CO₂ builds up and forms carbonic acid. | 5
bridge The lungs adjust pH by moving CO₂. Next, see how they move air in the first place.

## Acids, bases and pH [S08 p.5–11]
> A tiny ion, H⁺, can bend proteins out of shape. First, how do we measure it?
~fig tb_ph_scale.webp | Everyday liquids on the pH scale | OpenStax, CC BY 3.0 | https://commons.wikimedia.org/wiki/File:216_pH_Scale-01.jpg
- **Acid**: {{gives}} H⁺. **Base**: {{accepts}} H⁺. An **alkali** is a base that dissolves in water (S08 p.10–11)
- **pH = −log₁₀[H⁺]**: more H⁺ means **lower** pH (S08 p.17)
- **One pH unit = 10 times** the H⁺
- **Around the body**: stomach HCl is an acid. Bicarbonate is a base (S08 p.6)
? pH falls from 7.4 to 7.1. Has H⁺ halved or doubled? || **Doubled**: 0.3 of a unit is log₁₀ of 2, and a lower pH means more H⁺.

## The Henderson–Hasselbalch equation [S08 p.13–19]
> Strong acids let go of every H⁺. Weak acids keep some, which makes them useful. This equation tells you how much.
- **HA ⇌ H⁺ + A⁻**. A strong acid separates almost fully, a weak acid only partly (S08 p.13–14)
- **pKₐ**: how easily an acid gives H⁺. **Low pKₐ = strong acid** (S08 p.17)
- **pH = pKₐ + log₁₀([A⁻] ÷ [HA])** (S08 p.16)
- When **pH = pKₐ**, there is {{equal}} acid and base. The buffer works best here (S08 p.18–19)
? An acid has pKₐ 6.8. At pH 6.8, what share has lost its H⁺? || **Half.** When pH = pKₐ, [A⁻] = [HA].

## Buffers [S08 p.21–26]
> Your body makes acid all day, yet pH hardly moves. Something soaks it up first.
~model buffer
- **Buffer**: resists a change in pH. It takes H⁺ when there is too much and gives H⁺ when there is too little (S08 p.21)
- **More buffer = more capacity** (S08 p.26)
- **Protein**: –COO⁻ takes up H⁺, and the amino group releases it (S08 p.24)
- **Phosphate**: HPO₄²⁻ + H⁺ ⇌ H₂PO₄⁻ (S08 p.25)
- A buffer is **temporary**. The {{kidneys}} must finally remove the acid (S08 p.29)
? You add acid to a phosphate buffer. Which form increases? || **H₂PO₄⁻**, because HPO₄²⁻ picks up the H⁺.

## The body’s two main buffers [S08 p.28–34]
> Two buffers in blood do most of the work. Both are tied to CO₂, and that is the clever part.
- **Normal blood pH: {{7.35–7.45}}** (S08 p.28)
- The body makes about **1 mmol of acid per kg each day** (S08 p.29)
### Hemoglobin
- **In tissues**: Hb drops O₂ and **picks up H⁺** (S08 p.30)
- **In lungs**: Hb takes O₂ and **releases H⁺**, which becomes CO₂ and is breathed out (S08 p.31)
### Bicarbonate
~model bicarb
- **CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻** (S08 p.32)
- **pH = 6.1 + log₁₀([HCO₃⁻] ÷ (0.03 × PCO₂))** (S08 p.34)
- **Lungs** set CO₂, **kidneys** set HCO₃⁻. The normal ratio is {{20 : 1}} (S08 p.34)
- **Only the ratio matters**, which is why compensation works
? HCO₃⁻ and CO₂ both fall by half. What happens to pH? || **Nothing.** The ratio is still 20 : 1.

## Four disturbances [S08 p.36–43]
> If either number moves, pH moves. Name the one that moved first, and you have the diagnosis.
~model acid
~fig l08_acidbase.jpg | Lines of defense against acid
% Acid–base disturbances (S08 p.36–43)
| Disorder | First change | Typical cause | Compensation
| **Respiratory acidosis** | CO₂ ↑ | Too little breathing | Kidneys **make** HCO₃⁻
| **Respiratory alkalosis** | CO₂ ↓ | Too much breathing | Kidneys **excrete** HCO₃⁻
| **Metabolic acidosis** | HCO₃⁻ ↓ | Extra acid, diarrhea | Breathe **more**
| **Metabolic alkalosis** | HCO₃⁻ ↑ | Loss of acid, e.g. vomiting | Breathe **less**
- **CO₂ is an acid**: more CO₂ → lower pH. **HCO₃⁻ is a base**: more HCO₃⁻ → higher pH
- **Compensation moves the other number {{the same way}}**, which restores the ratio
- **Lungs** answer in minutes. **Kidneys** take days
? Diarrhea loses HCO₃⁻. Name the disorder and the compensation. || **Metabolic acidosis**. The patient breathes **faster and deeper** to lower CO₂.

## Reading a blood gas [S08 p.46]
> Three numbers, three questions, always in the same order.
### Steps
- **1. pH**: below 7.35 is acidosis, above 7.45 is alkalosis
- **2. Which number explains it?** CO₂ → respiratory. HCO₃⁻ → metabolic
- **3. Is the other number moving the same way?** Then there is {{compensation}}
### Peter, 6 years old, fever and cough (S08 p.46)
- **pH 7.33**: acidosis
- **PCO₂ 7.35 kPa** (normal 4.7–6.0): high, so it explains the acidosis → **respiratory**
- **HCO₃⁻ 32** (normal 19–29): also high → the kidneys are **compensating**
- **Answer**: {{respiratory acidosis, partly compensated}}. pH is still abnormal, so it is not complete
? pH 7.30, PCO₂ 3.5 kPa, HCO₃⁻ 13. What is it? || **Metabolic acidosis with respiratory compensation**. Low HCO₃⁻ explains the low pH, and low CO₂ is the response.

map
Acid–base balance
# Basics
1 | Acid / base | gives / accepts H⁺
1 | Lower pH | more H⁺, 10 × per unit
2 | pH = pKₐ | half acid, half base
# Buffers
3 | Protein, phosphate | soak up H⁺ for a time
4 | Hemoglobin | takes H⁺ when O₂ leaves
4 | Bicarbonate | ratio to CO₂ is 20 : 1
# Who controls what
4 | Lungs | CO₂, minutes
4 | Kidneys | HCO₃⁻, days
# Disorders
5 | CO₂ high / low | respiratory acidosis / alkalosis
5 | HCO₃⁻ low / high | metabolic acidosis / alkalosis
# Blood gas
6 | Step 1 | pH: acid or alkaline?
6 | Step 2 | which number explains it?
6 | Step 3 | other one compensating?
`;
