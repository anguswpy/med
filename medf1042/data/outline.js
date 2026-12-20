// MEDF1042 Interprofessional Healthcare II — 2025–26 Official Course Outline & Introduction Preview
export const COURSE_INFO = {
  code: 'MEDF1042',
  title: 'Interprofessional Healthcare II',
  units: '2 Units · 26 Contact Hours',
  term: 'Year 1 · Term 2 (2025–26 Outline Preview)',
  overview: 'Explores the intersection of ethical, social, and technological challenges in healthcare: public health ethics & Hong Kong’s health system, AI ethics & professionalism, medical humanities & sociology (with guided museum visits and creative group work), and hands-on vaccination injection techniques (intradermal, intranasal & intramuscular).'
};

export const SUBUNITS = [
  {
    id: 'S1',
    num: '01',
    title: 'Public Health & Healthcare Ethics',
    hours: '8 hr (6 hr Lec · 2 hr Tut)',
    outcomes: [
      'Describe functions, objectives, disciplines, and development of public health.',
      'Understand basic structure, components, and building blocks of health systems.',
      'Describe the structure and policy of Hong Kong’s health system.',
      'Apply bioethical principles and theories to public health and healthcare dilemmas.',
      'Collaborate on resolving moral dilemmas in topical public health cases.'
    ]
  },
  {
    id: 'S2',
    num: '02',
    title: 'AI Ethics in Medicine & Professionalism',
    hours: '4 hr (2 hr Lec · 2 hr Tut)',
    outcomes: [
      'Appreciate ethical complexities in healthcare settings and the importance of professionalism (integrity, altruism, mutual respect).',
      'Apply bioethical principles and theories to contemporary AI issues in medicine.',
      'Demonstrate logical, coherent ethical argumentation.',
      'Describe how emerging technology and AI are used in diagnosis, treatment planning & delivery.'
    ]
  },
  {
    id: 'S3',
    num: '03',
    title: 'Medical Humanities & Sociology',
    hours: '8 hr (4 hr Lec · 2 hr Showcase · 2 hr Visit)',
    outcomes: [
      'Examine fundamental healthcare values: life & death, suffering, illness experiences, social inequalities, stigma & doctor–patient relationship.',
      'Enhance observation, interpretation & history-of-medicine insight via guided museum visits and arts/culture.',
      'Foster empathy, humanity, and professionalism through creative interdisciplinary group work.'
    ]
  },
  {
    id: 'S4',
    num: '04',
    title: 'Clinical Skills: Vaccination Injection Techniques',
    hours: '6 hr (4 hr Lec · 2 hr Lab)',
    outcomes: [
      'Demonstrate proficiency in intramuscular (IM), intradermal (ID), and intranasal (IN) injection techniques on a manikin.',
      'Select appropriate sites, needles/equipment, and apply safety protocols to minimise discomfort and complications.',
      'Learn basic theory and skill practice of acupoint massage in TCM (Week 14).'
    ]
  }
];

export const SCHEDULE = [
  { wk: '01', unit: 'I', type: 'Lecture + Quiz', topic: 'Course Introduction & Foundational Concepts of Public Health' },
  { wk: '02', unit: 'I', type: 'Lecture + Quiz', topic: 'Health System in Hong Kong (Structure, Levels & Policy)' },
  { wk: '03', unit: 'III', type: 'Lecture + Quiz', topic: 'Medical Humanities & Sociology I + Group Assignment & Museum Briefing' },
  { wk: '04', unit: 'I', type: 'Lecture + Quiz', topic: 'Biomedical Ethics in Healthcare Settings — Principlism' },
  { wk: '05', unit: 'I', type: 'Tutorial 1 (10%)', topic: 'Case-Based Discussion: Public Health & Healthcare Ethics' },
  { wk: '06', unit: 'III', type: 'Lecture', topic: 'Medical Humanities & Sociology II — Film / Patient & Caregiver Sharing' },
  { wk: '07', unit: '—', type: 'Holiday', topic: 'Lunar New Year Holiday (No Class)' },
  { wk: '08–09', unit: 'III', type: 'Museum Visit', topic: 'Guided Visits: HK Museum of Medical Sciences, CUHK Art Museum, Mind Space or Tung Wah Coffin Home' },
  { wk: '10', unit: 'II', type: 'Lecture + Quiz', topic: 'Professionalism in Medicine & Healthcare (Integrity, Altruism, Respect)' },
  { wk: '11', unit: 'II', type: 'Tut 2 (10%) + Quiz', topic: 'AI in Medicine & Healthcare (Online Modules + Ethical Governance Discussion)' },
  { wk: '12', unit: 'III', type: 'Showcase', topic: 'Medical Humanities Group Assignment Creative Work Showcase' },
  { wk: '13', unit: 'IV', type: 'Lecture + Quiz', topic: 'Vaccination Injection Technique I: Intradermal (ID) & Intranasal (IN)' },
  { wk: '14', unit: 'IV', type: 'Lecture + Quiz', topic: 'Vaccination Injection Technique II: Intramuscular (IM) + TCM Acupoint Massage' },
  { wk: '15', unit: 'IV', type: 'Skills Lab (10%)', topic: 'Hands-on Vaccination Injection Practice & Assessment (ID, IN, IM on Manikin)' }
];

export const ASSESSMENT = [
  {
    name: 'Medical Humanities & Sociology Group Assignment',
    weight: 40,
    detail: 'Creative group work (poem, story, photo/painting, skit, music, ≤5 min if audio/video; no AI tools permitted) = 90% of component + individual museum visit attendance = 10%.'
  },
  {
    name: 'In-class Quizzes',
    weight: 30,
    detail: 'Short quizzes administered during lectures and online AI module sessions across Weeks 1–14.'
  },
  {
    name: 'Case-Based Discussion (2 Tutorials)',
    weight: 20,
    detail: '10% each for Tutorial 1 (Public Health & Ethics) and Tutorial 2 (AI in Medicine & Healthcare). Graded on communication, preparation & constructive contribution.'
  },
  {
    name: 'Clinical Skills Lab Performance',
    weight: 10,
    detail: 'Individual manikin competency assessment performing ID, IN, and IM vaccination injection techniques. Absence or >10 min late scores 0.'
  }
];

export const HUMANITIES_RUBRIC = [
  ['Focus & structure (message & complexity)', '30%'],
  ['Production & presentation (audio/visual, engagement)', '20%'],
  ['Relevance to visit, medicine & humanities', '15%'],
  ['Reflections & multi-perspective insights', '15%'],
  ['Creativity & originality', '10%'],
  ['Museum visit attendance (individual)', '10%']
];

export const MUSEUM_VENUES = [
  { name: 'HK Museum of Medical Sciences', note: '2.5 hr indoor & outdoor guided tour' },
  { name: 'CUHK Art Museum', note: '2 hr guided tour & hands-on workshop' },
  { name: 'Mind Space (Castle Peak Hospital)', note: '2 hr mental health experience tour' },
  { name: 'Tung Wah Coffin Home', note: '1.5 hr guided heritage tour' }
];
