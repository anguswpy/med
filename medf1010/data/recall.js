// One recall question per note section, in section order: [question, answer, number?].
// number is the question's permanent id, given only when it differs from its position, so saved progress survives a reorder.
// Answers come from the notes in lecture-notes.js. Keep the order in step with the sections there.
export const RECALL = {
  "L1": [
    ["How do covalent, ionic and hydrogen bonds differ in what happens to the electrons or charges?","Covalent: electrons **shared**. Ionic: electrons **lost or gained**, then opposite charges attract. Hydrogen: an H on an electronegative atom is attracted to a **lone pair** on another."],
    ["Why does sweating cool you, in terms of water’s bonds?","Each water molecule can form up to **4 hydrogen bonds**. Breaking them takes a lot of heat, so evaporation has a **high heat of vaporization**."],
    ["pH falls from 7.4 to 6.4. What happens to [H⁺], and why does H⁺ move through water so fast?","It rises **10-fold**, because pH is logarithmic. H⁺ **hops** along hydrogen-bonded water by swapping bonds."],
    ["The bicarbonate buffer has a pKₐ of 6.1, far from 7.4. Why does it still work so well in blood?","It is an **open system**: lungs remove **CO₂** and kidneys control **HCO₃⁻ and H⁺**."],
    ["Why does a patient with diabetic ketoacidosis breathe deeply and fast?","Keto-acids use up HCO₃⁻ → metabolic acidosis → **Kussmaul breathing** blows off CO₂, pulling the equilibrium away from H⁺."],
    ["Name the monosaccharides in sucrose, lactose and maltose.","Sucrose: glucose + **fructose**. Lactose: glucose + **galactose**. Maltose: glucose + **glucose**."],
    ["How does one faulty gene lead to a protein aggregation disease?","Gene fault → **misfolded protein** → **aggregation** → wrong location and inflammation, as in Huntington’s, Alzheimer’s and Parkinson’s diseases."],
    ["Why does oleic acid melt at a much lower temperature than stearic acid, although both have 18 carbons?","Oleic acid has one **cis double bond**. The chain **bends**, packs loosely and melts more easily."],
    ["Why is G–C-rich DNA more stable than A–T-rich DNA?","G–C pairs have **3 hydrogen bonds**; A–T pairs have **2**."]
  ],
  "L2": [
    ["Insulin is a protein. How many chains does it have, and what holds them together?","**Two chains** (51 amino acids) joined by **disulfide bonds**."],
    ["Which side chains would you expect inside a membrane, and which facing water? Why?","**Nonpolar** inside, because the membrane core is hydrophobic. **Polar and charged** face water."],
    ["A protein has a pI of 8.5. What is its charge in blood, and how do you know?","**Positive**. Blood pH 7.4 is **below the pI**, so the protein holds extra H⁺."],
    ["Why can you measure protein with UV light at 280 nm?","**Tyrosine and tryptophan** have aromatic rings that absorb strongly there. Compare the sample with known standards."],
    ["Why do proline and glycine break an α-helix?","Proline has a **rigid ring** and no amide H to bond. Glycine is **too flexible**."],
    ["Why does a protein in the cytosol fold with its nonpolar side chains inside?","It **hides them from water** and leaves polar ones outside. The fold also builds the **active site**."],
    ["One amino acid changes in sickle cell disease. Explain how that blocks a blood vessel.","Glu6 → **Val** in β-globin makes a **hydrophobic patch** → deoxy-HbS **polymerizes** into fibers → rigid sickled cells block small vessels."]
  ],
  "L3": [
    ["An enzyme speeds up a reaction. What does it change, and what stays the same?","It lowers **activation energy** by stabilizing the transition state. **ΔG and K_eq** do not change."],
    ["A kinase and a ligase both use ATP. How do their jobs differ?","A kinase is a **transferase**: it moves a phosphate group. A **ligase** uses ATP to **join two molecules**."],
    ["Which coenzymes come from niacin, pantothenic acid and B6?","**NAD⁺**, **coenzyme A** and **pyridoxal phosphate (PLP)**."],
    ["What does k_cat / K_m tell you that k_cat alone does not?","**Catalytic efficiency**: it combines speed with how well the enzyme **binds** its substrate.",6],
    ["On a Lineweaver–Burk plot, two lines meet on the y-axis. Which inhibitor is it, and what happened to K_m and V_max?","**Competitive**. K_m **rises**; V_max is **unchanged**, so 1/V_max is the same.",4],
    ["Why is ethanol given for methanol poisoning?","Ethanol **competes** for alcohol dehydrogenase with a lower K_m, so less methanol becomes toxic **formic acid**.",5],
    ["Why does the pancreas make trypsinogen and not trypsin? What happens when this fails?","An inactive **zymogen** prevents **self-digestion**. Activation inside the pancreas causes **acute pancreatitis**."],
    ["ALT is higher than AST in a blood test. Which organ do you suspect, and why are enzymes in the blood at all?","The **liver**. Damaged cells **leak** their enzymes into blood."]
  ],
  "L4": [
    ["In aerobic respiration, what is oxidized, what is reduced, and which two hormones mainly control blood glucose?","**Glucose** is oxidized and **oxygen** is reduced. **Insulin and glucagon**."],
    ["How do enantiomers, epimers and anomers differ?","Enantiomers: **mirror images**. Epimers: differ at **one chiral carbon**. Anomers (α and β): differ at the **anomeric carbon** formed when the ring closes."],
    ["Why is sucrose non-reducing while maltose is reducing?","In sucrose **both anomeric carbons** are locked in the bond. Maltose still has one **free**."],
    ["Muscle stores glycogen but cannot use it to raise blood glucose. Why?","Muscle lacks **glucose-6-phosphatase**, so it cannot release free glucose. The liver can."],
    ["Why does lactose cause gas and diarrhea in someone with little lactase?","Undigested lactose reaches the colon → **bacteria ferment** it → gas and acids."],
    ["How do GAGs let cartilage absorb shock?","Their many **negative charges trap water**, making a gel that can be compressed."],
    ["What are the jobs of influenza HA and NA?","**HA binds** sialic acid to enter a cell. **NA cuts** sialic acid so new virus can leave."],
    ["Why does HbA1c show average glucose over months, not today’s glucose?","Glucose attaches to hemoglobin **without an enzyme** over the red cell’s life of about **120 days**."]
  ],
  "L5": [
    ["How can the body run a reaction with a positive ΔG?","It **couples** it to a reaction with a negative ΔG, usually **ATP hydrolysis**, so the total ΔG is negative."],
    ["Red cells have no mitochondria. Why must they make lactate?","Making lactate **regenerates NAD⁺**, which glycolysis needs to continue."],
    ["What does one turn of the Krebs cycle produce, and how many turns does one glucose give?","**3 NADH, 1 FADH₂, 1 GTP, 2 CO₂**. Two turns per glucose."],
    ["Compare cyanide with an uncoupler such as DNP. What happens to O₂ use and ATP in each?","Cyanide blocks complex IV: O₂ use and ATP **both fall**. DNP leaks H⁺: ATP falls but O₂ use **rises**, and heat is released."],
    ["How does this lecture reach 38 ATP per glucose, and why might it be 36?","Glycolysis **8** + pyruvate to acetyl-CoA **6** + Krebs **24**. Moving cytosolic NADH into mitochondria can cost **2**."],
    ["What is the net ATP cost of the Cori cycle, and why is it still useful?","**4 ATP** (6 used in the liver, 2 made in muscle). It **clears lactate** and returns glucose."],
    ["For insulin and glucagon, name the cell that makes each and the effect on glycogen.","Insulin: **β-cell**, builds glycogen. Glucagon: **α-cell**, breaks it."],
    ["What must happen to an amino acid before it is burned, and where does the nitrogen go?","The **amino group is removed**. The liver turns it into **urea**.",9],
    ["How can severe lactic acidosis stop the heart?","H⁺ enters cells → **K⁺ leaves** → **hyperkalemia** → abnormal heart action potentials.",8]
  ],
  "L6": [
    ["Why is a trans fat solid and harmful although it is unsaturated?","Its chain is **straight**, like a saturated fat, so it packs tightly. It raises **LDL** and lowers **HDL**."],
    ["Which organ makes most cholesterol, and what three inputs does it need?","The **liver** (about 70%). **Acetyl-CoA, NADPH and ATP**."],
    ["Why is HDL the densest lipoprotein, and what does it do?","It has the **highest protein-to-lipid ratio**. It carries cholesterol **back to the liver**."],
    ["In familial hypercholesterolemia, what fails and what is the shared result of all four defects? Then give the whole chain by which statins lower LDL.","The **LDL receptor** fails, so LDL stays in blood → xanthomas and atherosclerosis. Statins inhibit **HMG-CoA reductase** → less cholesterol inside the cell → **more LDL receptors** → LDL is cleared from plasma.",8],
    ["Give the four repeating steps of fatty acid synthesis, and the coenzyme used.","**Condense → reduce → dehydrate → reduce**, using **NADPH**."],
    ["How does the cell avoid making and burning fatty acids at the same time?","**Malonyl-CoA**, made during synthesis, blocks the **carnitine shuttle**, so fatty acids cannot enter mitochondria.",4],
    ["Fat holds far more energy than glucose. Why can red cells not use it?","They have **no mitochondria**, where β-oxidation happens.",6],
    ["Why does the liver make ketone bodies in prolonged fasting, and which organ cannot use them?","Gluconeogenesis depletes **OAA**, so excess acetyl-CoA from β-oxidation is diverted into ketone bodies. The **liver** makes them but cannot use them; heart, brain and muscle can.",9]
  ],
  "L7": [
    ["Why is myelin rich in lipid while mitochondrial membranes are rich in protein?","Myelin **insulates**. Mitochondrial membranes carry out **metabolism**, which needs many proteins."],
    ["How can cholesterol both raise and lower membrane fluidity?","When cold, it **stops tight packing** and keeps the membrane fluid. When warm, it **restrains movement** and lowers fluidity."],
    ["Which can cross a plain lipid bilayer: O₂, urea, glucose, Na⁺?","**O₂ and urea**. Glucose hardly crosses and Na⁺ does not, so both need proteins.",4],
    ["SGLT1 uses no ATP directly, yet counts as active transport. Why?","It moves glucose **against its gradient** using the **Na⁺ gradient**, which the Na⁺/K⁺-ATPase builds with ATP.",3],
    ["Trace a secreted protein from gene to outside the cell.","Nucleus (mRNA) → **rough ER** → vesicle → **cis-Golgi** → **trans-Golgi** → vesicle → outside."],
    ["Cytochrome c has two roles. What are they, and what changes its role?","**Electron transport** in the intermembrane space. If **released** into the cytosol, it triggers **apoptosis**."],
    ["Match the organelle: Tay–Sachs, Zellweger and von Gierke’s.","**Lysosome** (GM2 builds up), **peroxisome** (very-long-chain fatty acids) and **smooth ER** (glycogen)."]
  ],
  "L8": [
    ["Tight junctions do two jobs. What are the “barrier” and the “fence”?","Barrier: seal the gap **between cells**. Fence: stop **apical and basolateral** membrane parts mixing."],
    ["A protein has no ER signal sequence. Where is it made, and where can it end up?","On **free ribosomes**. It stays in the cytosol, or goes to **mitochondria, nucleus or peroxisomes** if it has a targeting sequence.",3],
    ["In I-cell disease the enzymes are made, but lysosomes lack them. Where do they go, and why?","They are **secreted** outside the cell, because there is no **mannose-6-phosphate** tag to send them to lysosomes.",2],
    ["During LDL uptake, what makes LDL let go of its receptor, and what happens to each?","**Low pH** in the late endosome. The receptor **recycles**; LDL goes to the **lysosome**."],
    ["Which nucleotide does each filament use: actin, microtubules and intermediate filaments?","**ATP**, **GTP** and **none**."],
    ["Match the filament: crawling, chromosome separation, and resisting stretch.","**Microfilaments**, **microtubules** and **intermediate filaments**.",8],
    ["A tumor of unknown origin stains for keratin. What tissue is it likely from? What if it were vimentin?","Keratin: **epithelial**. Vimentin: **connective tissue, muscle or glia**.",6],
    ["Taxol and vincristine do opposite things to microtubules. Why do both stop cell division?","Taxol **blocks breakdown**; vincristine **blocks assembly**. The spindle must do both, so cells arrest in **G2/M**.",7]
  ],
  "L9": [
    ["Why do proteins read DNA in the major groove more than in the minor groove?","The pattern in the major groove **differs for each base pair**. In the minor groove, G–C looks the **same in both directions**."],
    ["Why is the lagging strand made in pieces?","Polymerase builds only **5′ → 3′**, but this strand runs the other way at the fork. So it makes **Okazaki fragments**, joined by **ligase**."],
    ["Polymerase adds a wrong base. What removes it, and how does the enzyme notice?","Its **3′ → 5′ exonuclease**. The wrong pair **distorts the helix**."],
    ["What question does each checkpoint ask: G₁, G₂ and M?","G₁: ready, with **intact DNA and enough energy**? G₂: **all DNA replicated**? M: **all chromosomes attached and aligned**?"],
    ["A cell has chromosomes lined up in the middle. Which stage is it, and what comes next?","**Metaphase**. Next is **anaphase**, when chromatids are pulled apart."],
    ["On a FACS plot, why is the G₂/M peak at twice the brightness of G₁?","The dye binds DNA, and after S phase the cell has **twice the DNA**."],
    ["DNA is damaged. How does p53 stop the cell entering S phase?","p53 → **p21** → blocks CDK → **Rb stays unphosphorylated** → holds **E2F** → S-phase genes stay off."],
    ["Why does necrosis cause inflammation but apoptosis does not?","Necrosis **bursts the cell** and leaks its contents. Apoptosis packs them into **apoptotic bodies** that are eaten by phagocytes."]
  ],
  "L10": [
    ["Name the three steps of signaling, and explain how one ligand can cause different responses.","**Reception → transduction → response**. The response depends on the **receptor and the cell**."],
    ["How do paracrine, endocrine and juxtacrine signaling differ in distance?","Paracrine: **local diffusion**. Endocrine: through **blood**. Juxtacrine: **direct contact**."],
    ["Rank the four receptor families from fastest to slowest.","**Ion channel** (ms) → **GPCR** (s) → **kinase-linked** (min) → **nuclear** (h)."],
    ["What happens from ACh binding the nicotinic receptor to depolarization?","ACh binds both **α subunits** → the pore opens → **Na⁺ enters** → depolarization."],
    ["Trace adrenaline acting on a β-receptor as far as PKA.","β-receptor → **Gs** (GDP swapped for GTP) → **adenylyl cyclase** → **cAMP** rises → **PKA**."],
    ["How does insulin get glucose into a cell?","Insulin receptor **autophosphorylates** → IRS-1 → **PI3K → Akt** → **GLUT4** moves to the membrane."],
    ["Where does each class of nuclear receptor wait, and what holds it there?","Class I: **cytoplasm**, held by **heat shock proteins**. Class II: **nucleus**, held by a **corepressor**.",8],
    ["Why can one hormone molecule cause a large response?","**Amplification**: one receptor → many cAMP → many PKA targets.",9],
    ["Name three ways a GPCR signal is switched off.","Gα **breaks down GTP**; **phosphodiesterase** breaks down cAMP; **phosphatases** remove phosphates. Receptors are also taken inside the cell.",7]
  ],
  "L11": [
    ["Why are vitamins A and D more toxic in excess than vitamin C?","They are **fat-soluble** and **stored** in liver and fat. Vitamin C is water-soluble and leaves in **urine**."],
    ["Why can chronic kidney disease cause weak bones even with enough sunlight?","The kidney does the last step, **1α-hydroxylation**, to make active **calcitriol**. Without it, less calcium is absorbed.",3],
    ["For vitamins A, D and K, name one sign of deficiency each.","A: **night blindness**. D: **rickets**. K: **bleeding**, especially in newborns.",4],
    ["Match the vitamin: beriberi, neural tube defects, pernicious anemia.","**B1**, **B9 (folate)** and **B12**.",2],
    ["Stomach surgery can cause B12 deficiency years later. Why?","Parietal cells make **intrinsic factor**, which B12 needs for absorption in the **ileum**."],
    ["Why does folate or B12 lack give large red cells, but iron lack gives small ones?","Without folate or B12, **DNA cannot be made**: cells grow but do not divide. Without iron, **hemoglobin cannot be made**."],
    ["Hepcidin rises during inflammation. What happens to iron in the blood, and how?","It **falls**. Hepcidin degrades **ferroportin**, so iron cannot leave gut cells and stores."],
    ["Transferrin saturation is 60%. Is this iron deficiency or overload, and which organs are at risk?","**Overload** (above 50%). **Liver, heart and endocrine organs**."]
  ],
  "L12": [
    ["Name the three broad jobs of blood, with one example each.","**Transport** (gases), **regulation** (temperature or pH) and **protection** (white cells, clotting)."],
    ["Low albumin causes swelling. Why, and which two organs might be at fault?","Albumin holds water in blood by **oncotic pressure**. Suspect the **liver** (makes it) or **kidney** (loses it)."],
    ["A group A patient is given group B red cells. What happens, and why?","The patient’s **anti-B** antibodies bind the donor cells → **acute hemolytic reaction**."],
    ["Put the three steps of hemostasis in order. What sticks platelets to collagen?","**Vascular spasm → platelet plug → coagulation**. **vWF** links platelets to collagen."],
    ["How do the intrinsic and extrinsic pathways start, and where do they meet?","Intrinsic: a **negatively charged surface**. Extrinsic: **tissue factor**. They converge at **factor X**."],
    ["A long flight is followed by one swollen, warm, painful leg. What do you suspect, and which tests help?","**Deep vein thrombosis**. **D-dimer** and leg **venous ultrasound**."],
    ["Why is a second infection by the same microbe usually handled faster?","**Adaptive immunity** keeps **memory** of the antigen. Innate immunity has none.",8],
    ["Give the five steps of phagocytosis.","**Attach → engulf → fuse with a lysosome → digest → expel waste**.",7],
    ["Which MHC class do CD4⁺ and CD8⁺ T cells read, and on which cells?","CD4⁺: **MHC II** on antigen-presenting cells. CD8⁺: **MHC I** on all nucleated cells."],
    ["How does albuterol relieve acute asthma?","It activates **β₂ receptors**, which **relax airway smooth muscle**."]
  ]
};
