// Lectures 1–4, written from the 2025–26 slides. Format: shared/js/lesson-format.js
export default String.raw`
@L1
hook A neuron receives a stronger stimulus. What changes? | Each spike gets taller | Spikes come more often | Spikes travel faster | 1 | Every spike is the same size, so strength is coded by how often they fire. | 6
bridge One neuron can now send a signal. Next, see how thousands of signals are added up before a neuron decides to fire.

## Cells that carry electrical signals [S01 p.3–9]
> Every thought and movement starts as a small voltage change in a cell. First, meet the cells that can do this and the parts they use.
~fig tb_neuron.webp | A neuron: signals enter at the dendrites and leave along the axon | OpenStax, CC BY 4.0 | https://commons.wikimedia.org/wiki/File:1206_The_Neuron.jpg
- **Excitable cells**: can change their membrane voltage quickly. Neurons, skeletal muscle, cardiac muscle and smooth muscle (S01 p.3)
### Parts of a neuron
- **Dendrites**: branches that **receive** signals (S01 p.5)
- **Soma (cell body)**: holds the nucleus and **adds up** the signals (S01 p.5)
- **Axon hillock**: where the {{action potential starts}} (S01 p.5)
- **Axon**: carries the signal **away** from the cell body. Myelin insulates it and speeds it up (S01 p.5)
- **Axon terminals**: release neurotransmitter onto the next cell (S01 p.5)
### Charge, in one minute
- **Cations**: positive ions, e.g. Na⁺ and K⁺. **Anions**: negative ions, e.g. Cl⁻ and proteins (S01 p.8)
- Opposite charges attract. The membrane is an **insulator** that keeps them apart, and this stores energy as a **voltage** (S01 p.8)
? Put these in the order a signal meets them: axon, dendrite, axon hillock, terminal, soma. || **Dendrite → soma → axon hillock → axon → terminal**. The spike starts at the hillock.

## Crossing the membrane [S01 p.10–16]
> A voltage needs ions on the move, but ions cannot cross fat. So who gets through the membrane, and who needs a door?
- **Cross alone**: small or fat-soluble molecules, e.g. {{O₂, CO₂, steroids}}, water, urea (S01 p.11)
- **Need a protein**: large, polar or charged molecules, e.g. glucose, amino acids and **all ions** (S01 p.11)
### Passive or active
- **Simple diffusion**: down the gradient, no helper, no ATP (S01 p.13)
- **Facilitated diffusion**: down the gradient through a channel or carrier, **still no ATP** (S01 p.16)
- **Active transport**: **against** the gradient, so it costs {{ATP}} (S01 p.11)
### Three kinds of channel
- **Leak channels**: always open (S01 p.14)
- **Ligand-gated**: open when a **chemical** binds (S01 p.15)
- **Voltage-gated**: open at a certain **voltage** (S01 p.15)
? Facilitated diffusion uses a protein. Does it use ATP? || **No.** The protein is only a door. Solutes still move **down** their gradient.

## The resting membrane potential [S01 p.12, 17–22]
> Even a resting neuron is charged, like a battery waiting to be used. Two things set this up: a pump that sorts the ions, and leaks that let one of them back out.
~model ap
~fig tb_pump.webp | The pump. a outside, b membrane, c inside, d the two gradients it builds | OpenStax, CC BY 3.0 | https://commons.wikimedia.org/wiki/File:0308_Sodium_Potassium_Pump_labeled.jpg
### Step 1: the pump sorts the ions
- **Na⁺/K⁺-ATPase**: each ATP moves {{3 Na⁺ out and 2 K⁺ in}} (S01 p.21)
- This leaves K⁺ **high inside** and Na⁺ and Cl⁻ **high outside** (S01 p.12)
### Step 2: K⁺ leaks out
- The resting membrane has many open **K⁺ leak channels** and very few for Na⁺ (S01 p.17, 19)
- K⁺ leaves, negative proteins stay behind, and the inside turns **negative** (S01 p.22)
- **Result**: about {{−70 mV}} in a neuron, −85 mV in cardiac muscle, −90 mV in skeletal muscle (S01 p.20)
% Ions of a resting neuron (S01 p.28)
| Ion | Inside | Outside | Equilibrium potential
| K⁺ | 120–150 mM | 3.5–5 mM | −90 mV
| Na⁺ | 10–15 mM | 135–145 mM | +60 mV
| Cl⁻ | 4–30 mM | 110–120 mM | −75 mV
| Ca²⁺ | 0.0001 mM | 1–2 mM | +120 mV
? Why is the inside of a resting neuron negative? || K⁺ **leaks out** through open channels and leaves negative **proteins** behind. Few Na⁺ channels are open to balance it.

## Equilibrium potential and driving force [S01 p.23–31]
> K⁺ keeps leaking, yet the cell never runs out. Something must pull it back. This section puts numbers on that tug of war.
~model nernst
### Two forces on every ion
- **Chemical force**: from high to low **concentration** (S01 p.23)
- **Electrical force**: toward the **opposite charge** (S01 p.24)
- **Equilibrium potential (E)**: the voltage at which the two forces are {{equal and opposite}}. No net movement (S01 p.27)
### Nernst equation: E for one ion
- At 37 °C: **E = (61 ÷ z) × log₁₀(outside ÷ inside)**. z is the charge: +1 for K⁺, −1 for Cl⁻, +2 for Ca²⁺ (S01 p.29)
- It treats the membrane as open to **one ion only**. For several ions, use the **Goldman–Hodgkin–Katz** equation (S01 p.30)
### Why rest sits near K⁺
- The membrane is about **14 times** more permeable to K⁺ than to Na⁺, so the voltage is pulled toward {{E of K⁺ (−90 mV)}} (S01 p.26)
- So changes in **K⁺** shift the resting potential a lot, and changes in Na⁺ hardly do (S01 p.26)
### Driving force
- **Driving force = membrane voltage − E**. For Na⁺ at rest: −70 − (+60) = {{−130 mV}}, a strong pull **inward** (S01 p.31)
? Use E = 61 × log₁₀(outside ÷ inside) for K⁺ at 4 mM outside and 140 mM inside. || 61 × log₁₀(0.0286) = 61 × (−1.54) ≈ **−94 mV**, close to the −90 mV on the slides.

## The action potential [S01 p.32–37]
> Na⁺ is waiting outside with a huge inward pull. An action potential is what happens when its doors open for about a millisecond.
~scene spike
~fig l01_ap_phases.jpg | The four phases of an action potential (S01 p.35)
### Four phases
- **1. Rest**: voltage-gated channels are closed. −70 mV (S01 p.36)
- **2. Depolarization**: voltage-gated **Na⁺** channels open fast and {{Na⁺ rushes in}}. Up to +30 mV (S01 p.35)
- **3. Repolarization**: Na⁺ channels **inactivate**, slower K⁺ channels open and {{K⁺ leaves}} (S01 p.36)
- **4. Hyperpolarization**: K⁺ channels are slow to close, so the voltage dips below rest for a moment (S01 p.36)
### Why it has this shape
- It is all timing: Na⁺ channels are **fast to open and fast to shut**. K⁺ channels are **slow at both** (S01 p.33)
- The concentrations hardly change. Only the **permeability** does (S01 p.36)
? Which ion moves in each half of the spike, and which way? || Up: **Na⁺ in**. Down: **K⁺ out**. The dip at the end is K⁺ channels closing late.

## Threshold and all-or-none [S01 p.40]
> Not every nudge sets off a spike. There is a tipping point, and past it the neuron cannot stop halfway.
- **Threshold**: about {{−55 mV}}. Here, Na⁺ entry starts to beat K⁺ exit (S01 p.40)
- **Positive feedback**: depolarization opens Na⁺ channels → more depolarization → more channels open (S01 p.40)
- **All-or-none**: a full spike or nothing. It never fades along the axon (S01 p.40)
- **Strength is coded by {{frequency}}**: a stronger stimulus gives **more** spikes per second, not bigger ones (S01 p.40)
? Why can’t a spike be half size? || Past threshold, **positive feedback** opens Na⁺ channels until the full spike is reached. Below it, nothing fires.

## Travelling along the axon [S01 p.38–39]
> The spike starts at the hillock but is needed at the far end, maybe a meter away. It is copied from one patch of membrane to the next.
~scene axon
- Na⁺ entering one patch spreads and **depolarizes the next patch**, which fires its own full spike (S01 p.38)
- **One way only**: Na⁺ channels behind the spike are {{inactivated}}, so it cannot go back (S01 p.38)
### Two ways to be fast
- **Myelin**: the spike forms only at the **nodes of Ranvier** and seems to jump. This is {{saltatory conduction}} (S01 p.39)
- **A wide axon**: less internal resistance, so current spreads more easily (S01 p.39)
- **Fastest**: large and myelinated. **Slowest**: small and unmyelinated (S01 p.39)
? Name two features that make an axon fast, and say why each works. || **Myelin**: new spikes are needed only at the nodes. **Wide diameter**: lower internal resistance.

map
Excitable cells
# At rest
3 | Na⁺/K⁺ pump | 3 Na⁺ out, 2 K⁺ in
3 | K⁺ leak channels | K⁺ leaves, inside turns negative
3 | Resting potential | −70 mV in a neuron
# Forces on ions
4 | Chemical | high to low concentration
4 | Electrical | toward opposite charge
4 | Nernst equation | E for one ion: K⁺ −90, Na⁺ +60 mV
# The spike
5 | Up | Na⁺ in, to +30 mV
5 | Down | K⁺ out
6 | Threshold | −55 mV, all-or-none
6 | Stronger stimulus | more spikes, not taller ones
# Along the axon
7 | One way | Na⁺ channels behind are inactivated
7 | Faster | myelin and a wide axon
# Ways across
2 | Leak channels | always open
2 | Gated channels | opened by a chemical or a voltage

@L2
hook Two weak signals reach a neuron, one second apart. Will they add up? | Yes | No | Only if they excite it | 1 | The first has already faded, so there is nothing left to add to. | 4
bridge The nervous system senses, decides and acts to keep the body steady. Next, watch it do this for one variable: temperature.

## Homeostasis [S02 p.3–4, 45–48]
> The body faces heat, meals and blood loss, yet its inside hardly changes. This lecture is about how it notices a change and answers it.
- **Homeostasis**: keeping the internal environment within a **narrow range**. It moves a little all the time, so it is called {{dynamic constancy}} (S02 p.3)
- **Kept steady**: temperature, volume (e.g. blood) and composition (e.g. Na⁺, K⁺, glucose) (S02 p.3)
- **Run by**: the **nervous** and **endocrine** systems (S02 p.4)
### Negative feedback
- The response {{reverses}} the change and brings it back toward the **set point** (S02 p.47)
- **Example**: you get hot → you sweat and your skin flushes → you cool down (S02 p.47)
- **When it fails**: diabetes, heart failure, hypertension (S02 p.48)
? What makes feedback “negative”? || The response **opposes** the original change. It does not mean harmful.

## How the nervous system is organized [S02 p.5–10]
> To answer a change, signals must come in, be understood and go out. The nervous system is laid out in that order.
~fig tb_nervous_divisions.webp | Where the parts of the nervous system sit | OpenStax, CC BY 4.0 | https://commons.wikimedia.org/wiki/File:1205_Somatic_Autonomic_Enteric_StructuresN.jpg
### By place
- **CNS**: brain and spinal cord. It **integrates** (S02 p.5)
- **PNS**: cranial, spinal and peripheral nerves. It **connects** the CNS to the body (S02 p.5)
### By direction
- **Afferent (sensory)**: {{to}} the CNS (S02 p.6)
- **Efferent (motor)**: {{away from}} the CNS (S02 p.6)
- Memory hook: **A**fferent **a**rrives, **e**fferent **e**xits
### Motor division
- **Somatic**: skeletal muscle, voluntary (S02 p.6)
- **Autonomic**: heart, smooth muscle and glands, involuntary (S02 p.7)
- **Sympathetic**: “fight or flight”. **Parasympathetic**: “rest and digest” (S02 p.7)
### Three neuron types and two circuits
- **Sensory neuron → interneuron → motor neuron**. Interneurons sit in the CNS (S02 p.9)
- **Diverging**: one neuron → many. **Converging**: many neurons → one (S02 p.10)
? A nerve signal makes your heart beat faster. Name its division as precisely as you can. || PNS → **efferent (motor)** → **autonomic** → **sympathetic**.

## Graded potentials and action potentials [S02 p.12–15]
> A neuron receives small signals and sends big ones. The two kinds follow different rules.
% Two kinds of electrical signal (S02 p.13)
| | Graded potential | Action potential
| Where | Dendrites and cell body | Axon hillock and axon
| Distance | Short. It **fades** | Long. It does **not fade**
| Size | Depends on the stimulus | All-or-none
| Direction | Up or down | Always depolarizing
### Two graded potentials at a synapse
- **EPSP (excitatory)**: a {{depolarization}}. Moves the cell **closer** to threshold (S02 p.15)
- **IPSP (inhibitory)**: a {{hyperpolarization}}. Moves it **away** (S02 p.15)
- Why they fade: current leaks out through the membrane as it spreads (S02 p.12)
? Which type of signal can be added together, and why does that matter? || **Graded potentials**. One EPSP is too small to reach threshold, so they must **add up**.

## Summation: how a neuron decides [S02 p.16–21]
> One EPSP is almost never enough. The axon hillock adds everything that arrives and compares the total with threshold.
~model synapse
~fig l02_integration.jpg | Excitatory and inhibitory signals adding up (S02 p.20)
- **Temporal summation**: {{one}} synapse fires quickly again and again (S02 p.19)
- **Spatial summation**: {{several}} synapses fire at the same time (S02 p.19)
- **IPSPs subtract**: one at the right moment can stop the spike (S02 p.20)
- **Too far apart in time**: the first EPSP fades to rest before the next arrives, so summation **fails** (S02 p.21)
- **The decision**: if the total at the axon hillock reaches threshold, it fires (S02 p.18)
? Synapse A fires 5 times in 10 ms. Which summation is this, and what would the other kind look like? || **Temporal**: one synapse, quick repeats. **Spatial** would be several synapses firing together.

## Across the synapse [S02 p.23–28, 34]
> The spike has reached the end of the axon, but there is a gap before the next cell. Most synapses cross it with a chemical.
~scene synapse
~fig tb_synapse.webp | A chemical synapse up close | OpenStax, CC BY 4.0 | https://commons.wikimedia.org/wiki/File:1225_Chemical_Synapse.jpg
% Two kinds of synapse (S02 p.24–25)
| | Electrical | Chemical
| Joined by | Gap junctions | A cleft filled with fluid
| Speed | Very fast, synchronized | Slower
| Can be adjusted | No, it cannot “learn” | Yes
### Steps at a chemical synapse
- **1.** The action potential depolarizes the axon terminal (S02 p.27)
- **2.** Voltage-gated {{Ca²⁺}} channels open and Ca²⁺ enters (S02 p.27)
- **3.** Vesicles fuse with the membrane and release neurotransmitter: **exocytosis** (S02 p.27)
- **4.** Neurotransmitter crosses the cleft and binds **receptors** (S02 p.27)
- **5.** Ion channels open and make a **graded potential** (S02 p.28)
### Switching it off
- **Reuptake** into the terminal or astrocytes, **degradation** by enzymes, or **diffusion** away (S02 p.28)
? What is the direct trigger for vesicles to release neurotransmitter? || **Ca²⁺ entry** through voltage-gated channels at the terminal.

## Five neurotransmitters to know [S02 p.29–33]
> The chemical that crosses the gap decides what the next cell hears. These five come up again and again.
% Neurotransmitters (S02 p.29–33)
| Name | Main effect | Remember
| **Acetylcholine** | Skeletal muscle contraction, autonomic control, attention, memory | Broken down by **acetylcholinesterase**. Low in Alzheimer disease
| **Glutamate** | Main **excitatory** one in the brain | Na⁺ and Ca²⁺ enter via AMPA and NMDA receptors. Learning
| **GABA** | Main **inhibitory** one in the CNS | {{Cl⁻ enters}} and hyperpolarizes. Calming
| **Dopamine** | Reward, motivation, movement | From tyrosine via L-dopa. Excites or inhibits, depending on the receptor
| **Serotonin (5-HT)** | Mood, sleep, appetite | From tryptophan. Low levels are linked to depression
? GABA opens Cl⁻ channels. Does the cell become more or less likely to fire? || **Less**. Cl⁻ is negative, so its entry **hyperpolarizes** the cell.

## Learning changes synapses [S02 p.35–39]
> You will remember some of this tomorrow because your synapses are changing now.
- **Neuroplasticity**: the brain changes its **structure, function and connections** with experience or injury (S02 p.35)
### Two kinds of receptor
- **Ligand-gated ion channels**: **fast**, direct (S02 p.36)
- **G-protein-coupled receptors**: **slower and longer lasting**. Needed to fix a memory (S02 p.36)
### From signal to memory
- **cAMP → PKA → CREB → gene expression** → stronger synapses. This supports {{long-term potentiation (LTP)}} (S02 p.37)
- Dendritic spines get bigger and gain receptors, so the change lasts (S02 p.38)
? Why does a memory need gene expression? || New **proteins** rebuild the synapse: larger spines and more receptors. That outlasts the brief signal.

## Reflexes [S02 p.40–46]
> Sometimes there is no time to ask the brain. A reflex is the shortest path from stimulus to response.
### The reflex arc
- **Stimulus → receptor → afferent neuron → integrating center in the spinal cord → efferent neuron → effector** (S02 p.42)
- **Monosynaptic**: no interneuron, fastest. **Polysynaptic**: uses interneurons, more flexible (S02 p.41)
- The brain is not needed to start it. It is still informed and can **tune** it (S02 p.41)
### Knee jerk
~model reflex
- Tap the patellar tendon → quadriceps stretches → {{muscle spindle}} fires (S02 p.44)
- **Quadriceps contracts**: direct synapse onto its motor neuron (S02 p.44)
- **Hamstrings relax**: an **inhibitory interneuron** silences their motor neuron (S02 p.44)
- An absent or exaggerated knee jerk suggests nervous system damage (S02 p.44)
? In the knee jerk, why must the hamstrings relax? || They pull the **opposite** way. An inhibitory interneuron stops them resisting the kick.

map
Integration and control
# Homeostasis
1 | Set point | normal target for a variable
1 | Negative feedback | reverses the change
# Nervous system
2 | Afferent / efferent | arrives / exits
2 | Somatic / autonomic | voluntary / involuntary
2 | Sympathetic / parasympathetic | fight or flight / rest and digest
# Adding signals
3 | EPSP / IPSP | toward / away from threshold
4 | Temporal | one synapse, quick repeats
4 | Spatial | many synapses, same time
4 | Decided at | axon hillock
# Synapse
5 | Ca²⁺ enters | vesicles release transmitter
5 | Switched off by | reuptake, enzymes, diffusion
6 | Glutamate / GABA | excites / inhibits
# Results
7 | Learning | cAMP → CREB → stronger synapse
8 | Reflex arc | fast, no brain needed
8 | Knee jerk | quadriceps contracts, hamstrings relax

@L3
hook You have a fever of 39 °C and still shiver. Why? | Your skin sensors are broken | Your brain now wants a higher temperature | You lost too much blood | 1 | The set point rose, so 39 °C counts as too cold until the body catches up. | 6
bridge Much of temperature control is really control of blood flow to the skin. Next, see what makes blood flow at all.

## Why temperature matters [S03 p.4, 12–13]
> Your body spends much of its energy on staying near 37 °C. That is the temperature its enzymes are built for.
- **Too hot**: proteins **denature**. **Too cold**: enzymes slow down and ice crystals can damage tissue (S03 p.4)
- **Core temperature**: organs in the head, chest and abdomen. Rectal reading **37.2–37.6 °C** (S03 p.12)
- **Shell temperature**: skin and limbs. It is allowed to change (S03 p.13)
- **In the cold** the warm core {{shrinks}} toward the vital organs. **In the heat** it reaches almost to the skin (S03 p.13)
- **Heat comes from**: liver, heart and brain at rest. Muscle heat can rise **30–40 times** in hard exercise (S03 p.12)
? In the cold, why do your fingers cool first? || The body **gives up the shell** to protect the core. The ends of the limbs cool most.

## The thermostat in the hypothalamus [S03 p.6–11]
> To hold 37 °C, something must measure, compare and act. That something is the hypothalamus.
### Control center
- **Preoptic area**: sets the {{set point}} (S03 p.6)
- **Anterior nucleus**: **heat loss**. **Posterior nucleus**: **heat gain** (S03 p.7)
- It compares the real temperature with the set point and corrects the difference with nerves, hormones and behavior (S03 p.8)
### Sensors
- **Central**: hypothalamus, spinal cord, abdominal organs, great veins. They sense the **core**, and most detect **warmth** (S03 p.9–10)
- **Peripheral**: skin. Most detect {{cold}}, so you can act **before** the core cools (S03 p.10)
- **Cold receptors** fire most at 25–28 °C, **warm receptors** at about 40 °C. Beyond these, **pain** fibers take over (S03 p.11)
? Why does skin have more cold receptors than warm receptors? || As an **early warning**. You react to a cold room before your core temperature falls.

## Four ways to lose heat [S03 p.14–20]
> Heat reaches the skin in the blood. From there it has four ways out, and the weather decides which ones work.
~model heat
~fig l03_heat_exchange.jpg | Heat exchange with the surroundings (S03 p.15)
### Step 1: core to skin
- Mostly carried by **blood flow**. Skin vessels **dilate** → more heat reaches the skin. They **constrict** → heat stays inside (S03 p.16)
- Fat under the skin reduces conduction (S03 p.16)
### Step 2: skin to surroundings
% Heat loss at rest in comfortable air (S03 p.17–20)
| Route | Share | How | Depends on
| **Radiation** | about 60% | Infrared rays | Temperature of skin and nearby objects
| **Evaporation** | about 22% | Sweat and breath turn to vapor, 0.58 kcal per gram | Humidity of the air
| **Conduction to air, then convection** | about 15% | Air is warmed, then moves away | Wind
| **Conduction to objects** | about 3% | Direct contact | What you touch
- **Hotter air than skin**: the other three bring heat **in**, so {{evaporation}} is the only way out. Humid air blocks it too (S03 p.17–20)
? You are up to your neck in a 40 °C bath. How can you still lose heat? || Only from the **head and breath**, mainly by **evaporation**. Water at 40 °C gives heat to the covered skin.

## Responses to cold and heat [S03 p.16, 32, 44–48]
> You now know the controller and the exits. These are the actions it can take.
~fig tb_skin_heat.webp | Skin vessels narrow to keep heat and widen to lose it | OpenStax, CC BY 3.0 | https://commons.wikimedia.org/wiki/File:515_Thermoregulation.jpg
% What the body does (S03 p.16, 32, 47)
| | Too cold | Too hot
| Skin vessels | **Constrict** | **Dilate**
| Muscle and glands | **Shivering** | **Sweating**
| Behavior | Clothes, curl up, move | Shade, drink, rest
### Hormones that add heat
- **Thyroid hormones (T₃, T₄)**: raise basal metabolic rate. Overactive thyroid → {{heat intolerance}}. Underactive → cold intolerance (S03 p.47)
- **Adrenaline and noradrenaline**: raise metabolism in stress or exercise (S03 p.47)
- **Progesterone**: raises temperature by about 0.3–0.5 °C (S03 p.47)
? A patient always feels hot and sweats at rest. Which gland do you think of first? || The **thyroid**. Too much T₃ and T₄ raises metabolic rate and heat production.

## Normal ups and downs [S03 p.22–26]
> Not every change is illness. Know these before you call a reading abnormal.
- **Time of day**: lowest at **4–6 AM**, highest at **4–8 PM**. A swing of 0.5–1 °C (S03 p.22)
- **Menstrual cycle**: {{progesterone}} raises the set point after ovulation by 0.3–0.5 °C, which helps to spot ovulation (S03 p.23)
- **Old age**: less heat made, and weaker vasodilation and sweating. Higher risk of **both** heat stroke and hypothermia (S03 p.24)
- **Men**: usually make slightly more heat because of more muscle (S03 p.25)
- **Emotion**: sympathetic activation → adrenaline → a brief rise (S03 p.26)
? Give two reasons why a 75-year-old is at higher risk of heat stroke than a 25-year-old. || **Weaker vasodilation** and **less sweating**, so less heat can leave.

## Fever: the set point moves up [S03 p.28–32]
> In a fever nothing is broken. The thermostat has been turned up on purpose.
~model fever
### From germ to fever
- **Pyrogen**: a substance that causes fever. **Exogenous**: from outside, e.g. {{LPS}} from bacteria. **Endogenous**: your own cytokines (S03 p.28, 30–31)
- Pyrogens act at the **OVLT**, where capillaries are leaky → {{PGE₂}} is made → the preoptic area **raises the set point** (S03 p.31)
- **Paracetamol** blocks prostaglandin synthesis, so the set point falls (S03 p.29)
### What you feel
- **Going up**: you are below the new set point. Vessels constrict and you **shiver** (S03 p.32)
- **Breaking**: the set point returns to normal. You are now too hot. Vessels dilate and you **sweat** (S03 p.32)
- **Helps**: kills bacteria, boosts immunity. **Harms**: a very high fever disturbs the nervous system (S03 p.28)
? Trace the path from bacteria to fever in four steps. || Bacterial **LPS** → cytokines → **PGE₂** in the hypothalamus → higher **set point** → heat is made and kept.

## Too hot without a fever [S03 p.38–43]
> Here the thermostat still says 37 °C. The body simply cannot get rid of the heat.
- **Hyperthermia**: temperature rises while the set point is {{unchanged}} (S03 p.38)
% Two heat illnesses (S03 p.38–39)
| | Heat exhaustion | Heat stroke
| Problem | Lost water and salt → low blood volume and pressure | Cooling has failed
| Temperature | Below 40 °C | **Above 40 °C**
| Brain | Clear | **Confused**
| Action | Cool place, fluids with electrolytes, watch | Emergency. Can be fatal
### Malignant hyperthermia
- An inherited fault in {{RYR1}}, the Ca²⁺ release channel of muscle. Triggered by some **anesthetics** (S03 p.42)
- Too much Ca²⁺ → muscles stay contracted → huge heat production. Treat with **dantrolene** (S03 p.42)
### Severe burns
- Sweat glands, vessels and sensors are lost, and wet wounds evaporate fast. Risk of **hypothermia** (S03 p.43)
? Paracetamol helps in fever but not in heat stroke. Why? || It lowers a **raised set point** by blocking PGE₂. In heat stroke the set point is already **normal**.

## Hypothermia [S03 p.35–37]
> The opposite failure: heat leaves faster than the body can make it.
- **Hypothermia**: core temperature below {{35 °C}} (S03 p.35)
- Metabolism slows, and the kidneys lose more water: **cold diuresis** (S03 p.35)
### Why the heart is in danger
- Ion channels slow → repolarization is prolonged → long **QT** and **J (Osborn) waves** on ECG (S03 p.36)
- Below 28 °C there is a high risk of **ventricular fibrillation** and cardiac arrest (S03 p.36)
### Rescue
- **Foil blanket**: a shiny surface radiates little heat, and it blocks air currents (S03 p.37)
- Warm blankets and warmed IV fluid (S03 p.35)
? Which two routes of heat loss does a foil blanket reduce? || **Radiation** (shiny surfaces emit little) and **convection** (it blocks moving air).

map
Body temperature
# The thermostat
2 | Preoptic area | holds the set point
2 | Anterior / posterior | loses heat / gains heat
2 | Skin sensors | mostly cold, early warning
# Ways out
3 | Radiation | about 60% at rest
3 | Evaporation | only way out in very hot air
3 | Conduction, convection | touch and moving air
# Responses
4 | Cold | constrict, shiver
4 | Hot | dilate, sweat
5 | Normal swings | low at 4–6 AM, up after ovulation
# Set point raised
6 | Fever | pyrogen → PGE₂ → higher set point
6 | Paracetamol | blocks prostaglandins
# Set point normal
7 | Heat stroke | above 40 °C, confused
7 | Malignant hyperthermia | RYR1 fault, give dantrolene
8 | Hypothermia | below 35 °C, heart rhythm at risk

@L4
hook An artery narrows to half its radius. How much blood still flows? | About half | About a quarter | About one sixteenth | 2 | Resistance depends on the fourth power of radius: 2 × 2 × 2 × 2 = 16. | 4
bridge You know what moves blood through the vessels. Next, meet the pump that makes the pressure.

## Blood flows down a pressure gradient [S04 p.6–13]
> Blood does not move by itself. It goes from high pressure to low pressure, and the heart keeps the two apart.
- **Flow = pressure difference ÷ resistance**: {{F = ΔP ÷ R}} (S04 p.10)
- It is the **difference** that matters, not the pressure at one point (S04 p.11)
- **More flow**: raise ΔP or lower R (S04 p.11)
- **Total flow = cardiac output**, about **5 L/min** at rest (S04 p.9)
- **Perfusion**: blood flow through an organ’s capillaries. Delivering this is the whole job of the circulation (S04 p.7)
- **Ischemia**: too little perfusion. In the brain → **stroke**, in the heart → **heart attack** (S04 p.12)
? ΔP is 30 mmHg and flow is 5 mL/min. What is the resistance? || R = ΔP ÷ F = 30 ÷ 5 = **6 mmHg per mL/min** (S04 p.23).

## Two circuits, one flow [S04 p.16–19]
> The heart is two pumps joined in a loop. The same blood passes through both, but at very different pressures.
- **Pulmonary circuit**: ΔP = 15 − 0 = **15 mmHg** (S04 p.16)
- **Systemic circuit**: ΔP = 85 − 0 = **85 mmHg** (S04 p.17)
- Flow is {{the same}} in both, because it is a closed loop (S04 p.18)
- So the lungs must have much **less resistance** (S04 p.19)
? Flow is equal in both circuits, but the pulmonary ΔP is far lower. What must be true? || Pulmonary **resistance is much lower**, since R = ΔP ÷ F.

## Vessels in series and in parallel [S04 p.14–15]
> Blood vessels are wired in two ways. Each organ hangs off the aorta on its own branch, but inside an organ blood passes every vessel type in turn.
~model circuit
- **Parallel (organs)**: each gets its **own share** of flow at the same ΔP, so each can be controlled separately (S04 p.14)
- **Series (artery → arteriole → capillary → venule → vein)**: same flow through each, and pressure **falls** along the way (S04 p.15)
- **Arterioles** add the {{most resistance}} (S04 p.15)
### Adding resistance
- **Series**: R total = R₁ + R₂ + R₃. Total is **more** than any one (S04 p.15)
- **Parallel**: 1/R total = 1/R₁ + 1/R₂ + 1/R₃. Total is **less** than any one (S04 p.14)
- Slide 14 prints the series formula under parallel flow. Its text, “less than any individual”, fits the reciprocal one above
? Why does adding another organ in parallel lower the total resistance? || It gives blood **one more way through**, so more flows at the same pressure.

## What sets resistance [S04 p.23–28]
> Arterioles control flow by changing their width. A tiny change is enough, and this law shows why.
~model flow
- **Poiseuille’s law**: R = 8Lη ÷ πr⁴. It applies to smooth, **laminar** flow (S04 p.24)
- **Length (L)**: longer → more resistance. Rises with obesity (S04 p.25)
- **Viscosity (η)**: thicker blood → more resistance. Depends on **hematocrit**, normally 40–45% (S04 p.25–26)
- **Radius (r)**: to the {{fourth power}}. Half the radius → **16 times** the resistance → 1/16 of the flow (S04 p.28)
- **Why it matters most**: radius is the only one that can change **minute to minute** (S04 p.25)
? Viscosity goes up in which condition, and down in which? || Up in **polycythemia** (and severe dehydration). Down in **anemia**.

## Smooth and turbulent flow [S04 p.20–22]
> Poiseuille’s law holds only while blood flows in neat layers. When it tumbles, you can hear it.
~model bruit
% Two kinds of flow (S04 p.20)
| | Laminar | Turbulent
| Pattern | Parallel layers, fastest in the middle | Disordered
| Where | Long, smooth vessels | Aorta, narrowed vessels, valves
| Sound | Silent | **Bruit**
| Resistance | Lower | **Higher**, needs more pressure
- **Korotkoff sounds**, heard when you measure blood pressure, are {{turbulent flow}} under the cuff (S04 p.20)
? You hear a whoosh over a neck artery. What does it suggest? || **Turbulent flow**, so the vessel may be **narrowed**.

## Arterioles: the taps [S04 p.29–33]
> Turn a tap and two things happen: pressure builds behind it, and the flow after it drops. Arterioles do exactly this.
### Three jobs
- Supply **most of the resistance**, decide **which organ gets blood**, and help set **mean arterial pressure** (S04 p.30)
### When one constricts
- **Upstream** pressure {{rises}}. **Downstream** pressure and flow {{fall}} (S04 p.29)
### Who turns the tap
- **Sympathetic nerves only**: noradrenaline on {{α₁ receptors}} makes smooth muscle contract (S04 p.32)
- Dilation comes mostly from **fewer** sympathetic signals. Local factors in the tissue also act (S04 p.32–33)
? All arterioles constrict. What happens to arterial pressure and to capillary flow? || Arterial pressure **rises** (upstream). Capillary pressure and flow **fall** (downstream).

## Springy arteries, stretchy veins [S04 p.34–37]
> The heart pumps in bursts, but capillary flow is steady. Artery walls smooth it out, and veins hold the spare blood.
~fig tb_artery_vein.webp | An artery has a thicker muscle layer than a vein | OpenStax, CC BY 3.0 | https://commons.wikimedia.org/wiki/File:2102_Comparison_of_Artery_and_Vein.jpg
- **Compliance = ΔV ÷ ΔP**: how easily it **stretches**. **Elastance = ΔP ÷ ΔV**: how strongly it **springs back** (S04 p.34)
% Arteries and veins (S04 p.35–37)
| | Arteries | Veins
| Wall | Thick, elastic | Thin, stretchy
| Property | High {{elastance}} | High {{compliance}}
| Role | **Pressure reservoir** | **Volume reservoir**: 60–70% of the blood
- **Elastic recoil**: arteries stretch when the heart ejects, then spring back and keep blood moving while it refills (S04 p.36)
? Between heartbeats the heart is not ejecting. Why does blood keep flowing? || **Elastic recoil**: stretched arteries spring back and push it on.

## Getting blood back to the heart [S04 p.38–44]
> The heart can pump only what comes back. Veins have little pressure, so they need help.
~fig l04_venous_pump.jpg | The skeletal muscle pump and one-way valves (S04 p.40)
- **Venous return** = (venous pressure − right atrial pressure) ÷ venous resistance. At steady state it {{equals cardiac output}} (S04 p.38)
- **More return → larger end-diastolic volume → larger stroke volume** (S04 p.39)
### Four helpers
- **Blood volume**: more blood, more venous pressure (S04 p.39)
- **Muscle pump**: muscles squeeze veins, and **valves** stop backflow (S04 p.40)
- **Breathing in**: chest pressure falls and abdominal pressure rises, so blood is drawn to the heart (S04 p.41–42)
- **Venoconstriction**: sympathetic nerves make veins {{less compliant}} and push blood out (S04 p.43)
? Why might a soldier standing perfectly still faint? || No **muscle pump**: blood pools in the legs → less venous return → lower cardiac output → less blood to the brain.

map
Pressure and flow
# The flow equation
1 | F = ΔP ÷ R | the difference drives flow
2 | Lungs / body | 15 / 85 mmHg, same flow
# Resistance
4 | Radius⁴ | half the radius, 16 × resistance
4 | Viscosity | rises with hematocrit
3 | Series / parallel | adds up / falls
5 | Turbulence | noisy, more resistance
# Arterioles
6 | Constrict | pressure up before, flow down after
6 | Controlled by | sympathetic nerves, α₁
# Walls
7 | Arteries | elastic, pressure reservoir
7 | Veins | compliant, 60–70% of blood
# Venous return
8 | Muscle pump | needs working valves
8 | Breathing in | pulls blood to the chest
8 | Venoconstriction | pushes blood out of veins
`;
