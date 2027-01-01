// Lecture list. The notes themselves are in lessons/lessons.js
import { LESSONS } from './lessons.js';

export const MODULES = [
  {
    "id": "M1",
    "num": "01",
    "shortTitle": "Overview & Principles",
    "title": "Overview of Bioethics & Ethical Principles",
    "summary": "Foundations of biomedical ethics, professional vs bioethics, Beauchamp & Childress Four Principles & Jonsen’s Four-Quadrant Approach.",
    "caseId": "case-overview",
    "takeaway": "No single principle automatically trumps the others — each is **prima facie** binding until weighed against competing duties in a specific clinical case."
  },
  {
    "id": "M2",
    "num": "02",
    "shortTitle": "Beneficence & Harm",
    "title": "Beneficence & Non-maleficence: Best Interest vs. Harm",
    "summary": "Hippocratic tradition, risk–benefit ratio, enteral tube feeding vs comfort feeding only in advanced dementia & cultural considerations.",
    "caseId": "case-dementia",
    "takeaway": "When a treatment carries clear burden without proven benefit, withholding it (e.g. choosing **Comfort Feeding Only**) upholds **non-maleficence** rather than abandoning care."
  },
  {
    "id": "M3",
    "num": "03",
    "shortTitle": "Autonomy & Consent",
    "title": "Respect for Autonomy: Choice, Capacity & Refusal",
    "summary": "Conditions of autonomous decision-making, informed consent, Jehovah’s Witnesses refusing blood, organ donation & public health limits.",
    "caseId": "case-jw",
    "takeaway": "Autonomy protects a **competent adult’s informed refusal**, not a right to demand futile treatment — and it is bounded by harm to third parties."
  },
  {
    "id": "M4",
    "num": "04",
    "shortTitle": "Justice & Allocation",
    "title": "Justice: Resource Allocation in Healthcare",
    "summary": "Distributive fairness under scarcity, Persad et al. (2009) allocation principles, ventilator triage & moral limits of each criterion.",
    "caseId": "case-ventilator",
    "takeaway": "Every allocation rule embeds a value judgment — ethical triage combines **transparent, multi-principle criteria** while rejecting arbitrary social worth."
  },
  {
    "id": "M5",
    "num": "05",
    "shortTitle": "Beliefs & Bias",
    "title": "Health Beliefs & Implicit Bias in Medicine",
    "summary": "Patient vs physician subjectivity, labelling & stigma, implicit anti-fat/racial/gender bias & equitable communication.",
    "caseId": "case-bias",
    "takeaway": "Awareness alone does not eliminate bias — ethical doctors pair **self-reflection** with structured, non-judgmental clinical habits."
  },
  {
    "id": "M6",
    "num": "06",
    "shortTitle": "Moral Theories",
    "title": "Moral Theories in Biomedical Ethics",
    "summary": "Consequentialism (Utilitarianism), Deontology (Kantian duty), Care Ethics & Narrative Ethics — applied via healthcare trolley cases.",
    "caseId": "case-trolley",
    "takeaway": "Use moral theories as **complementary lenses in a toolbox**: consequentialism weighs outcomes, deontology guards inviolable rights, and care/narrative ethics preserve humanity."
  },
  {
    "id": "M7",
    "num": "07",
    "shortTitle": "Confidentiality",
    "title": "Confidentiality vs. Right to Know",
    "summary": "Genetic privacy (BRCA1/2 mutation disclosure), adult vs minor family members, duty to warn vs patient confidentiality.",
    "caseId": "case-brca",
    "takeaway": "Encourage voluntary, supported disclosure first; breaching confidentiality is strictly a **last resort** when serious, actionable harm cannot otherwise be prevented."
  }
].map(t => ({ ...t, sections: LESSONS[t.id].sections }));
