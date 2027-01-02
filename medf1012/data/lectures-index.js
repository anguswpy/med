// MEDF1012 Health Sciences II: titles, worked examples and cases (2025–26 Archive). Lesson text is in ./lessons.
import { LESSONS } from './lessons.js';

const META = [
  {
    id: "L1",
    num: "01",
    code: "L01",
    title: "Electrochemical Signals of Excitable Cells",
    shortTitle: "Excitable Cells",
    summary: "How a cell builds a voltage, how it fires, and how the signal travels.",
    examWeight: "High",
    tutorialCase: {
      title: "Tutorial 1: high blood potassium",
      body: "**Extra K⁺ outside** makes the resting potential less negative, so cells sit closer to threshold and are irritable at first. If it lasts, the voltage-gated Na⁺ channels inactivate and cannot reopen. The result is **weakness and dangerous heart rhythms**."
    },
    traps: "Changing Na⁺ outside hardly moves the resting potential, because the resting membrane lets little Na⁺ through. A small change in **K⁺ outside** moves it a lot.",
    deepDive: {
      title: "Potassium doubles from 4 to 8 mM",
      steps: [
        "**Normal**: 61 × log(4 ÷ 140) ≈ **−94 mV**",
        "**High K⁺**: 61 × log(8 ÷ 140) ≈ **−76 mV**. The cell is now depolarized at rest",
        "**Why weakness follows**: staying depolarized keeps the Na⁺ channels inactivated, so new action potentials fail"
      ]
    }
  },
  {
    id: "L2",
    num: "02",
    code: "L02",
    title: "Integration of Signals & Body Control",
    shortTitle: "Nervous System",
    summary: "How one neuron talks to the next, and how thousands of signals become one decision.",
    traps: "Sweat glands have **sympathetic** nerves, yet those nerves release **acetylcholine**, not noradrenaline.",
    deepDive: {
      title: "Will this neuron fire?",
      steps: [
        "**Start**: resting −70 mV, threshold −55 mV. It needs +15 mV",
        "**Three synapses at once**: +10 + 10 − 6 = +14 mV. It reaches −56 mV, so **no spike**",
        "**One synapse fires again quickly**: the total passes −55 mV, so **it spikes**"
      ]
    }
  },
  {
    id: "L3",
    num: "03",
    code: "L03",
    title: "Thermoregulation & Heat Balance",
    shortTitle: "Thermoregulation",
    summary: "How the body stays near 37 °C, and why fever and heat stroke are different problems.",
    traps: "During the chills of a fever, core temperature is still **below** the new set point. That is why a person with a fever shivers.",
    deepDive: {
      title: "Fever or heat stroke?",
      steps: [
        "**Ask about the set point**: raised in fever, normal in heat stroke",
        "**Look for danger signs**: above 40 °C with confusion, seizures or coma means **heat stroke**",
        "**Choose treatment**: paracetamol lowers the set point, so it helps fever only. Heat stroke needs **fast cooling**"
      ]
    }
  },
  {
    id: "L4",
    num: "04",
    code: "L04",
    title: "Pressure, Force & Elasticity I (Hemodynamics)",
    shortTitle: "Hemodynamics",
    summary: "What makes blood flow, what slows it down, and how it gets back to the heart.",
    traps: "Blood is **slowest in the capillaries**. Each one is tiny, but together they have the largest cross-sectional area.",
    deepDive: {
      title: "An arteriole halves its radius",
      steps: [
        "**Resistance**: 1 ÷ (½)⁴ = **16 times higher**",
        "**Flow**: at the same pressure difference it falls to **one sixteenth**, about 6%",
        "**Why it matters**: small changes in arterioles make big changes in flow"
      ]
    }
  },
  {
    id: "L5",
    num: "05",
    code: "L05",
    title: "Body Circulation — Cardiovascular System",
    shortTitle: "Cardiovascular",
    summary: "How the heart beats by itself, how each beat pumps, and how blood pressure is kept steady.",
    examWeight: "Very High",
    traps: "Fast depolarization is **Na⁺** in ventricular muscle but **Ca²⁺** in the SA node. This was asked in 2025–26.",
    deepDive: {
      title: "From volumes to cardiac output",
      steps: [
        "**Given**: EDV 120 mL, ESV 50 mL, heart rate 70/min",
        "**Stroke volume**: 120 − 50 = **70 mL**",
        "**Ejection fraction**: 70 ÷ 120 ≈ **58%**, which is normal",
        "**Cardiac output**: 70 × 70 = 4,900 mL/min, about **4.9 L/min**"
      ]
    }
  },
  {
    id: "L6",
    num: "06",
    code: "L06",
    title: "Water, Electrolytes & Body Fluids I",
    shortTitle: "Body Fluids I",
    summary: "Where your body’s water sits, and how to predict which way it moves.",
    examWeight: "High",
    tutorialCase: {
      title: "Tutorials 2 and 3: too much water, or saline",
      body: "**Drinking pure water** dilutes the fluid outside cells, so water moves in and **both compartments grow**. Brain cells swell, which is the danger. **Isotonic saline** stays outside cells, so only that compartment grows and osmolarity does not change."
    },
    traps: "5% dextrose is isotonic in the bag, but cells use up the glucose. What remains is **pure water**, which spreads into both compartments and lowers blood Na⁺.",
    deepDive: {
      title: "Two liters into a 70 kg man",
      steps: [
        "**Start**: 28 L inside cells, 14 L outside, 290 mOsm/L",
        "**2 L isotonic saline**: all stays outside. Outside **16 L**, inside 28 L, still 290",
        "**2 L of 5% dextrose**: spreads as water. Outside **+0.67 L**, inside **+1.33 L**",
        "**New osmolarity**: 12,180 ÷ 44 ≈ **277 mOsm/L**, so blood Na⁺ falls"
      ]
    }
  },
  {
    id: "L7",
    num: "07",
    code: "L07",
    title: "Water, Electrolytes & Body Fluids II",
    shortTitle: "Fluids II & Edema",
    summary: "How thirst, hormones and capillaries keep the right amount of fluid in the right place.",
    traps: "Sweat is **more dilute than plasma**. Heavy sweating therefore raises plasma osmolarity, shrinks cells, and triggers both thirst and ADH.",
    deepDive: {
      title: "Measuring GFR with inulin",
      steps: [
        "**Formula**: clearance = urine concentration × urine flow ÷ plasma concentration",
        "**Inulin**: 120 × 1 ÷ 1 = **120 mL/min**. It is only filtered, so this equals GFR",
        "**Lower than GFR**: the kidney took some back. Glucose is normally 0",
        "**Higher than GFR**: the kidney added more. PAH is about 600"
      ]
    }
  },
  {
    id: "L8",
    num: "08",
    code: "L08",
    title: "Acids, Bases & ABG Compensation",
    shortTitle: "Acids & Bases",
    summary: "Why blood pH hardly moves, and how to read it when it does.",
    examWeight: "Very High",
    traps: "Bicarbonate is not the only buffer. **Hemoglobin, proteins and phosphate** also take up H⁺ within minutes.",
    deepDive: {
      title: "Reading a blood gas in diabetic ketoacidosis",
      steps: [
        "**Results**: pH 7.24, PaCO₂ 24 mmHg, HCO₃⁻ 10, Na⁺ 138, Cl⁻ 100 mmol/L",
        "**pH** is low, so this is **acidemia**",
        "**HCO₃⁻** is low and explains it: **metabolic acidosis**",
        "**Compensation**: expected PaCO₂ = 1.5 × 10 + 8 ± 2 = 21–25. The measured 24 fits",
        "**Anion gap**: 138 − 100 − 10 = **28**. Above 12 means an extra acid, here ketoacids"
      ]
    }
  },
  {
    id: "L9",
    num: "09",
    code: "L09",
    title: "Pressure, Force & Elasticity II (Lung Mechanics)",
    shortTitle: "Lung Mechanics",
    summary: "What pulls air into the lungs, what holds them open, and what makes breathing hard.",
    traps: "Emphysema **increases** compliance. The lungs fill easily but have lost the recoil needed to empty.",
    deepDive: {
      title: "Two alveoli share one airway",
      steps: [
        "**Without surfactant**: pressure = 2T ÷ r. Halve the radius and the pressure doubles",
        "**Result**: air moves from the small alveolus to the large one, and the **small one collapses**",
        "**With surfactant**: it is packed more densely in the small alveolus and lowers its tension more",
        "**Result**: the pressures even out and **both stay open**"
      ]
    }
  },
  {
    id: "L10",
    num: "10",
    code: "L10",
    title: "Gaseous Exchange — Respiratory System",
    shortTitle: "Respiratory",
    summary: "How much air you move, how much of it is useful, and what tells you to breathe.",
    tutorialCase: {
      title: "Tutorial 4: exercise-induced asthma",
      body: "Narrow airways raise resistance sharply, so air leaves slowly and **FEV₁/FVC falls below 70%**. Fast, shallow breaths then waste more of each breath in the dead space."
    },
    traps: "Severe anemia lowers the **amount** of oxygen in blood, yet PaO₂ and oxygen saturation stay **normal**.",
    deepDive: {
      title: "Same total breathing, different useful air",
      steps: [
        "**Both people** breathe 6,000 mL/min with 150 mL of dead space",
        "**Slow and deep**: 12 × (500 − 150) = **4,200 mL/min** reaches the alveoli",
        "**Fast and shallow**: 30 × (200 − 150) = **1,500 mL/min**, which is 64% less"
      ]
    }
  },
  {
    id: "L11",
    num: "11",
    code: "L11",
    title: "Food Intake & Waste Elimination — Digestive System",
    shortTitle: "Digestive",
    summary: "How the gut moves, digests and absorbs food, and how hormones coordinate it.",
    traps: "Losing the terminal ileum affects **two** things: vitamin B₁₂ and bile salts.",
    deepDive: {
      title: "After the terminal ileum is removed",
      steps: [
        "**Bile salts** are normally taken back here. Now they are lost in the stool",
        "**Fat** is poorly absorbed, with vitamins A, D, E and K. Stools become fatty",
        "**Gallstones** form more easily because bile has too few salts to dissolve cholesterol",
        "**Vitamin B₁₂** runs out after a few years, causing large-cell anemia"
      ]
    }
  },
  {
    id: "L12",
    num: "12",
    code: "L12",
    title: "Homeostasis & Perpetuation of Life — Endocrine & Reproductive",
    shortTitle: "Endocrine & Repro",
    summary: "How hormones work, who controls them, and how they run stress, glucose and reproduction.",
    traps: "Estrogen usually holds LH back. Only the **high, lasting estrogen before ovulation** flips to positive feedback and causes the LH surge.",
    deepDive: {
      title: "How feedback flips in one cycle",
      steps: [
        "**Days 1–12**: modest estrogen holds FSH and LH back, so one follicle wins",
        "**Days 12–14**: high estrogen for about two days **triggers the LH surge**, then ovulation",
        "**Days 15–28**: progesterone and estrogen from the corpus luteum hold FSH and LH back again",
        "**No pregnancy**: the corpus luteum fades, hormones fall, and a **period** starts"
      ]
    }
  }
];

export const LECTURES = META.map(l => ({ ...l, sections: LESSONS[l.id].sections }));
export const LECTURES_BY_ID = Object.fromEntries(LECTURES.map(l => [l.id, l]));
