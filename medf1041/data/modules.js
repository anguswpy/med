// Lecture list. The notes themselves are in lessons/lessons.js
import { LESSONS } from './lessons.js';

export const MODULES = [
  {
    "id": "L1",
    "num": "01",
    "title": "Professionalism, Complexity, IPE & Public Health",
    "weight": "15%",
    "flow": [
      "Professionalism",
      "Patient Complexity",
      "WHO IPE → Collaboration",
      "Team Stages",
      "Ovid MEDLINE",
      "Public Health & Epi"
    ],
    "labId": "medline",
    "labLabel": "Ovid MEDLINE Query Lab",
    "quickCheck": {
      "q": "In Ovid MEDLINE, what does checking \"Explode\" on a MeSH term do?",
      "options": [
        "Limits results to articles where the MeSH term is the major point",
        "Includes the selected MeSH term and all its narrower, more specific terms",
        "Searches only the article title and abstract using multi-purpose (.mp.)",
        "Excludes pediatric and surgical articles using Boolean NOT logic"
      ],
      "ans": 1,
      "explain": "Explode widens your search by pulling in all narrower child terms under that MeSH heading; Focus narrows it to major-point articles (Rev. S7)."
    }
  },
  {
    "id": "L2",
    "num": "02",
    "title": "Communication Etiquette & Conflict Resolution",
    "weight": "6%",
    "flow": [
      "Thomas-Kilmann 5 Conflict Styles",
      "Writing Etiquette (During)",
      "Reply Etiquette (Post)"
    ],
    "labId": "conflict",
    "labLabel": "Thomas-Kilmann Conflict Matrix",
    "quickCheck": {
      "q": "In the Thomas-Kilmann model, which style represents low assertiveness and high cooperativeness (LOSE:WIN)?",
      "options": [
        "Avoiding",
        "Compromising",
        "Accommodating",
        "Collaborating"
      ],
      "ans": 2,
      "explain": "Accommodating prioritizes the other person’s needs over your own (\"You’re right, I’m wrong\" = LOSE:WIN) (Rev. S10)."
    }
  },
  {
    "id": "L3",
    "num": "03",
    "title": "Communication Models & SBAR Handover",
    "weight": "6%",
    "flow": [
      "Linear (1-Way)",
      "Transactional (2-Way + Noise/Feedback)",
      "SBAR Clinical Handover"
    ],
    "labId": "email",
    "labLabel": "Email Etiquette & SBAR Builder",
    "quickCheck": {
      "q": "A doctor documents a patient’s complaints, labs, and treatment plan in the medical record. Which communication model is this?",
      "options": [
        "Transactional model",
        "Linear communication model",
        "Interactional model",
        "Circular communication model"
      ],
      "ans": 1,
      "explain": "Medical chart documentation is one-way from sender to receiver without simultaneous real-time feedback — the Linear model (Rev. S13, 25/26 Q35)."
    }
  },
  {
    "id": "L4",
    "num": "04",
    "title": "Vital Signs: Temp, Pulse, BP & Respiration",
    "weight": "9%",
    "flow": [
      "Tympanic Temp",
      "Pulse Sites & Cutoffs",
      "AHA Blood Pressure Ranges",
      "Respiration Patterns"
    ],
    "labId": "vitals",
    "labLabel": "BP Gauge, Pulse & SpO₂ Lab",
    "quickCheck": {
      "q": "Mr Lee’s blood pressure is persistently 160/122 mmHg. Under AHA guidelines, how is this classified?",
      "options": [
        "Stage 1 hypertension",
        "Stage 2 hypertension",
        "Stage 3 hypertension",
        "Hypertensive crisis"
      ],
      "ans": 3,
      "explain": "Hypertensive Crisis is defined as Systolic > 180 AND/OR Diastolic > 120 mmHg. Because diastolic is 122 (> 120), it is Hypertensive Crisis (Rev. S18, 25/26 Q21)."
    }
  },
  {
    "id": "L5",
    "num": "05",
    "title": "Care Transition, Chinese Medicine & Med Safety",
    "weight": "27%",
    "flow": [
      "4 Seamless Transition Strategies",
      "TCM 同病異治 / 異病同治",
      "CM–WM Synergy & Interactions",
      "Medication Errors"
    ],
    "labId": "tcm",
    "labLabel": "TCM Syndrome & CM-WM Board",
    "quickCheck": {
      "q": "Both anemia and amenorrhea presenting with pale face, fatigue, and dizziness are treated by \"supplementing blood\" in TCM. Which principle is this?",
      "options": [
        "Same disease, different treatment (同病異治)",
        "Different disease, same treatment (異病同治)",
        "Integrated complementary treatment",
        "Heat vs Cold syndrome differentiation"
      ],
      "ans": 1,
      "explain": "Two distinct Western diseases sharing the same underlying TCM syndrome (Blood Deficiency) receive the same treatment — 異病同治 (Rev. S22)."
    }
  },
  {
    "id": "L6",
    "num": "06",
    "title": "Aseptic Technique & Hand Hygiene",
    "weight": "12%",
    "flow": [
      "WHO 5 Moments",
      "Most Missed Areas & Nail Rules",
      "ANTT Wound Dressing & Gloves"
    ],
    "labId": "asepsis",
    "labLabel": "WHO 5 Moments & Sterile Pack Lab",
    "quickCheck": {
      "q": "Which of the following is NOT one of the WHO \"My Five Moments for Hand Hygiene\"?",
      "options": [
        "Before touching a patient",
        "Before touching body fluid",
        "Before a clean/aseptic procedure",
        "After touching patient surroundings"
      ],
      "ans": 1,
      "explain": "Moment 3 is AFTER body fluid exposure risk, never \"before touching body fluid\" (Rev. S25, 25/26 Q31)."
    }
  },
  {
    "id": "L7",
    "num": "07",
    "title": "Basic Life Support: Adult CPR",
    "weight": "9%",
    "flow": [
      "Safety & ≤10s Check",
      "5–6 cm @ 100–120/min",
      "30:2, AED & Special Cases"
    ],
    "labId": "cpr",
    "labLabel": "CPR Metronome & AED Trainer",
    "quickCheck": {
      "q": "What is the recommended adult chest compression depth for high-quality CPR?",
      "options": [
        "At least 1.5 inches (3.8 cm) but not more than 2 inches (5 cm)",
        "At least 2 inches (5 cm) but not more than 2.4 inches (6 cm)",
        "At least 2 inches (5 cm) but not more than 2.8 inches (7 cm)",
        "At least 2.5 inches (6.3 cm) with partial chest recoil"
      ],
      "ans": 1,
      "explain": "Adult CPR compression depth is 5–6 cm (2–2.4 inches). Going deeper than 2.4 inches (like 2.8 in) is an exam trap (Rev. S28, 25/26 Q14)."
    }
  },
  {
    "id": "L8",
    "num": "08",
    "title": "Biomedical Science & Allied Health Pros",
    "weight": "15%",
    "flow": [
      "Biomedical Scientists",
      "Physiotherapy",
      "Occupational Therapy",
      "Dietitian",
      "Medical Social Worker"
    ],
    "labId": "medline",
    "labLabel": "Allied Health Referral Triage",
    "quickCheck": {
      "q": "In the Medical Social Worker bereavement intervention timeline, when is referral for bereavement counseling or a Clinical Psychologist (CP) scheduled?",
      "options": [
        "Month 0",
        "1st Month",
        "3rd Month",
        "6th Month"
      ],
      "ans": 3,
      "explain": "Month 0 = Risk assessment; 3rd Month = Review and provide intervention; 6th Month = Review and refer bereavement counseling / CP (Rev. S38)."
    }
  }
].map(t => ({ ...t, sections: LESSONS[t.id].sections }));
