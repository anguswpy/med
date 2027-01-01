// Every lecture of this course. Format: shared/js/lesson-format.js
export default String.raw`
@M1
hook A patient refuses a treatment that would clearly help. Which two principles pull in opposite directions? | Justice and autonomy | Autonomy and beneficence | Justice and non-maleficence | 1 | Autonomy says respect the choice. Beneficence says act for the patient's good. Most cases in this course are clashes like this. | 2
bridge Next, two of the four principles up close: doing good and avoiding harm, when feeding itself may hurt.

## Professional Ethics vs. Bioethics [Module 1 · LEC]
> Professional ethics tells you what the rules are. Bioethics asks what is right when the rules or values conflict.
- **Professional Ethics**: prescriptive and normative — grounded in codes defining professional values, conduct, and standards.
- **Bioethics**: analytical inquiry examining moral conflicts in clinical practice, biomedical research, and health policy.
- Goal: identify competing interests, articulate principles in tension, and build **clear, justified arguments**.
? A code says doctors must keep records private. Is that professional ethics or bioethics? || **Professional ethics**: it sets a standard. Bioethics examines what to do when values clash.

## Four Principles (Beauchamp & Childress) [Module 1 · Reading 2]
> Each of the four counts by default, but none always wins.
- Four **prima facie** (equally basic, non-absolute) principles balanced in context:
- **Respect for Autonomy**: respect the decision-making capacities of autonomous persons.
- **Beneficence**: obligation to provide benefits and act in the patient’s best interests.
- **Non-maleficence**: obligation to avoid causing net harm (primum non nocere).
- **Justice**: fair distribution of benefits, risks, and scarce healthcare resources.
% Beauchamp & Childress Four Principles
| Principle | Core Obligation | Key Tension Example
| Autonomy | Respect informed self-determination | Jehovah’s Witness refusing life-saving transfusion
| Beneficence | Act positively in patient’s best interest | Paternalism overriding risky patient preference
| Non-maleficence | Avoid harm / unfavorable risk–benefit | Tube feeding burdens in advanced dementia
| Justice | Fairness & equitable allocation | Triaging scarce ventilators during pandemic
? What does prima facie mean? || A principle is **binding unless a stronger duty outweighs it** in this case.

## Jonsen’s Four-Quadrant Approach [Module 1 · Reading 1]
> Before judging a case, sort its facts into four boxes.
~fig m01_frameworks.jpg | Clinical Ethics Analysis: Jonsen’s Four-Quadrant Approach & Four Principles
- Practical bedside framework organizing clinical facts before moral judgment:
- 1. **Medical Indications** (Beneficence & Non-maleficence)
- 2. **Patient Preferences** (Respect for Autonomy)
- 3. **Quality of Life** (Beneficence, Non-maleficence, Autonomy)
- 4. **Contextual Features** (Justice, law, family, culture, cost)
? A family cannot pay for care. Which quadrant? || **Contextual features**, which also hold law, family and culture.

## Key Historical Milestones in Bioethics [Module 1 · LEC]
> The first and third followed real harm to people in research.
- **Nuremberg Code (1947)**: established **voluntary informed consent** as essential for human experimentation after WWII atrocities.
- **Declaration of Helsinki (1964, WMA)**: ethical principles for medical research involving human subjects.
- **Belmont Report (1979)**: articulated three research ethics pillars — **Respect for Persons, Beneficence, and Justice** (following the Tuskegee Syphilis Study).
? Which document made voluntary consent essential, and after what? || The **Nuremberg Code (1947)**, after the wartime experiments.

map
Thinking about right and wrong
# Two kinds of ethics
1 | Professional | codes and standards
1 | Bioethics | examines conflicts
# Four principles
2 | Autonomy | respect choices
2 | Beneficence | do good
2 | Non-maleficence | avoid net harm
2 | Justice | share fairly
# Four quadrants
3 | Medical indications | what can medicine do
3 | Patient preferences | what they want
3 | Quality of life | what life will be like
3 | Contextual features | law, family, cost
# History
4 | Nuremberg 1947 | voluntary consent
4 | Helsinki 1964 | research on people
4 | Belmont 1979 | respect, beneficence, justice

@M2
hook A person with advanced dementia stops eating well. Does a feeding tube reliably make them live longer? | Yes | No | Only at home | 1 | In advanced dementia it does not reliably extend life or prevent aspiration pneumonia, and it has harms of its own. | 2
bridge Here others decided for the patient. Next: what if the patient can decide, and says no to life-saving care?

## Beneficence vs. Non-maleficence in Clinical Care [Module 2 · LEC]
> One is a duty to act, the other a duty to hold back.
- **Beneficence**: positive duty to help patients, relieve suffering, and promote best interests.
- **Non-maleficence**: negative duty to avoid unnecessary harm and ensure a **favorable risk–benefit ratio**.
- Unlike strict paternalism, modern best-interest decisions must incorporate the patient’s **known values and prior wishes**.
? Which is the duty to hold back: beneficence or non-maleficence? || **Non-maleficence**. Beneficence is the duty to help.

## Case Focus: Tube Feeding vs. Comfort Feeding Only [Module 2 · HA Guideline]
> A clear test case: a common treatment whose harm may outweigh its benefit.
- In **advanced dementia**, enteral/NG tube feeding does **not** reliably prolong survival, prevent aspiration pneumonia, or improve comfort.
- Harms of tube feeding: physical restraint, agitation, discomfort, aspiration risk, loss of social enjoyment of tasting food.
- **Comfort Feeding Only (CFO)**: careful hand-feeding focused on patient comfort and human connection, stopping if signs of distress occur.
- **HA Guideline on Life-Sustaining Treatment**: carefully weigh **clinical benefit vs. burden** and involve family in shared decision-making while clarifying that withholding futile care is ethically permissible.
- Hong Kong cultural context: families often equate food with **filial piety (Xiao)** and love — requiring empathetic communication, not blunt refusal.
? A family says stopping tube feeding is starving their mother. What can you offer? || **Comfort feeding**: careful hand-feeding. Acknowledge that food means love and filial piety.

map
Help, or at least do not harm
# Two duties
1 | Beneficence | act to help
1 | Non-maleficence | avoid needless harm
1 | Best interests | include their known wishes
# Tube feeding in dementia
2 | Not proven | longer life, less pneumonia, comfort
2 | Harms | restraint, agitation, lost taste
# Comfort feeding
2 | How | careful hand-feeding, stop if distressed
2 | HA guideline | weigh benefit against burden
# Family
2 | Filial piety | food means love
2 | Approach | empathy, shared decision

@M3
hook A competent adult refuses blood, knowing he may die. What should the doctor do? | Transfuse to save him | Respect the refusal | Ask the family to overrule him | 1 | A competent, informed adult may refuse even life-saving treatment. The doctor checks capacity and looks for alternatives. | 2
bridge One patient's choice can be respected at the bedside. Next: what if there are more patients than machines?

## Three Conditions of Autonomous Action [Module 3 · LEC]
> A choice counts as autonomous only when all three conditions are met.
- Respect for autonomy means respecting **competent, informed choices** — not blindly obeying every impulse.
- Three conditions: {{Intentionality}}, {{Understanding}} (disclosure + comprehension), and {{Non-control / Voluntariness}} (free from coercion).
? A patient signs a form but did not follow a word of it. Which condition fails? || **Understanding**. Disclosure alone is not enough.

## Refusal of Blood Transfusion (Jehovah’s Witnesses) [Module 3 · TUT]
> The classic test of whether we really respect autonomy.
- A **competent adult** has the legal and ethical right to refuse life-saving treatment (including blood transfusion), even if death results.
- Clinical duty: verify capacity, explore acceptable alternatives (e.g. bloodless surgery, erythropoietin, cell salvage), and document clearly.
- **Capacity assessment elements**: Understand relevant info, Appreciate consequences to oneself, Reason through options, and Communicate a consistent choice.
- **Broader applications**: **Organ donation** (valid explicit/informed consent vs. opt-out debates) and **public health limits** (autonomy may be constrained during serious **harm to others**, e.g. infectious isolation/quarantine).
? Name the four parts of a capacity assessment. || **Understand, appreciate, reason, communicate** a choice.

map
The patient's own choice
# Three conditions
1 | Intentional | they mean it
1 | Understanding | told and grasped
1 | Voluntary | no coercion
# Capacity
2 | Understand | the facts
2 | Appreciate | it applies to me
2 | Reason | compare options
2 | Communicate | a steady choice
# Refusing blood
2 | Right | even if death results
2 | Doctor's part | alternatives, documentation
# Limits
2 | Harm to others | isolation, quarantine

@M4
hook Two patients need the last ventilator. Giving it to whoever arrived first seems fair. Who does this rule favor? | The sickest | People who live near the hospital | The youngest | 1 | Arriving first depends on distance, money and contacts, so a simple queue is not neutral. | 2
bridge Unfairness is not always written in a rule. Next: how it hides in a doctor's own mind.

## Four Categories of Allocation Principles (Persad et al., 2009) [Module 4 · Reading 1]
> There are only a few basic ways to choose who gets a scarce resource. Each protects one value and gives up another.
~fig m04_allocation.svg | Persad et al. (2009) Resource Allocation Framework & Complete Lives System
- **Treating people equally**: **lottery** (random chance), **first-come first-served**.
- **Favoring the worst-off (Prioritarianism)**: **sickest first**, **youngest first**.
- **Maximizing total benefits (Utilitarianism)**: **saving the most lives**, **saving the most life-years / QALYs**.
- **Promoting social usefulness**: **instrumental value** (e.g. frontline workers during a pandemic), **reciprocity** (rewarding past contribution).
- Persad et al. argue for the **Complete Lives System** (combining youngest-first, prognosis, save the most lives, lottery, and instrumental value).
~model triage
% Persad et al. (2009) Allocation Criteria Comparison
| Category | Example Rule | Key Ethical Critique
| Equal treatment | Lottery / First-come | Ignores prognosis & urgency
| Worst-off first | Sickest / Youngest first | May save fewer total lives
| Maximize benefits | Most lives / Life-years | Can disadvantage elderly or disabled
| Social usefulness | Frontline workers / Reciprocity | Risk of subjective "social worth" bias
? Saving the most life-years belongs to which category? || **Maximizing total benefits** (utilitarian).

## Why No Single Criterion Suffices [Module 4 · TUT]
> Every rule, used alone, fails somebody.
- First-come first-served favors the **wealthy, well-connected, or those living closer** to hospitals.
- Sickest-first can waste scarce ventilators on patients unlikely to survive.
- Social-worth scoring risks **unfair discrimination** (as seen in the historic Seattle "God Committee").
- Fair allocation requires **transparent, multi-principle frameworks** with public accountability.
? Why not treat the sickest first every time? || Scarce machines may go to patients **unlikely to survive**.

map
Who gets the last one
# Equal
1 | Lottery | pure chance
1 | First come | favors the well placed
# Worst-off first
1 | Sickest first | may save fewer
1 | Youngest first | least life lived
# Most benefit
1 | Most lives | count people
1 | Life-years, QALYs | hard on old and disabled
# Usefulness
1 | Instrumental | frontline workers
1 | Reciprocity | past contribution
# Together
1 | Complete Lives System | combines several rules
2 | Fair process | transparent, accountable

@M5
hook A doctor believes she treats everyone the same. Can she still be biased? | No | Yes, without knowing it | Only if she is rude | 1 | Implicit bias works below awareness, so good intentions alone do not remove it. | 2
bridge You have seen many clashes of values. Next: the deeper theories that explain why an act is right or wrong.

## Subjectivity, Labeling & Stigma [Module 5 · LEC]
> Nobody enters the consulting room as a blank page, neither patient nor doctor.
- Both patients (cultural health beliefs, fears) and doctors (life/professional experience) bring **subjective frames** into the consultation.
- Harmful cascades: {{labeling}} (e.g. race/sexuality), {{stigma}} (e.g. HIV+, obesity, substance use), and {{misperception}} (e.g. reading an inquisitive patient as "distrustful").
- Explicit discrimination violates **Justice** and **Non-maleficence**.
? A patient asks many questions and the notes say "distrustful". What went wrong? || **Misperception**: curiosity was read as distrust.

## Implicit Bias & Reflective Practice [Module 5 · LEC]
> The bias you cannot see is the one that needs a method.
- **Implicit bias** operates **unconsciously**, affecting clinical empathy, pain management, and diagnostic anchoring — even among well-intentioned clinicians.
- Survey finding cited in lecture: ~75% of first-year medical students exhibited implicit **anti-fat bias**.
- **Practical mitigation strategies**: **perspective-taking** (imagining the patient’s lived experience), **individuation** (seeing unique traits instead of group stereotypes), **counter-stereotypic imaging**, structured clinical checklists, and cultural humility.
? Name two practical ways to reduce implicit bias. || Any two: **perspective-taking, individuation**, counter-stereotypic imaging, checklists, cultural humility.

map
Bias in the clinic
# Both sides
1 | Patient | beliefs, fears
1 | Doctor | life and work experience
# Harm
1 | Labeling | race, sexuality
1 | Stigma | HIV, obesity, drug use
1 | Misperception | inquisitive seen as distrustful
# Implicit bias
2 | Unconscious | empathy, pain relief, diagnosis
2 | Survey | about 75% anti-fat bias
# What helps
2 | Perspective-taking | imagine their life
2 | Individuation | see the person
2 | Checklists | structure beats instinct

@M6
hook Killing one healthy person could save five with his organs. Which theory forbids it outright? | Act utilitarianism | Deontology | Neither | 1 | Kant says never use a person merely as a means to an end, whatever the total. | 2
bridge Last, one case that needs everything so far: a secret in a patient's genes that could save a sister.

## Why Moral Theories Matter Alongside Principles [Module 6 · LEC]
> When two principles collide, a theory explains which one should give way, and why.
- The Four Principles act as **mid-level tools**; moral theories explain why an action is right or wrong when principles conflict.
- **Consequentialism / Utilitarianism**: judges actions purely by **outcomes** (**Act Utilitarianism** evaluates each individual act; **Rule Utilitarianism** follows rules that generally maximize well-being).
- **Deontology (Kant)**: judges actions by **moral duty & rules** — follow the **Universalizability** test and **Humanity formula** (never treat a person merely as a means to an end).
? "Would it be fine if everyone did this?" Whose test is it? || **Kant's** universalizability test, from deontology.

## Relational & Contextual Theories [Module 6 · LEC]
> These two start from people and their stories instead of rules.
~fig m06_theories.svg | Core Moral Theories Compared & Applied to the Transplant Case
- **Care Ethics**: centers relationships, vulnerability, empathy, and context over abstract universal rules.
- **Narrative Ethics**: treats the patient’s **lived story** and personal identity as central to ethical decision-making.
- Classic tension (Transplant Surgeon case): Utilitarianism might seem tempted to harvest 1 healthy person to save 5, whereas **Deontology** categorically forbids violating the innocent individual’s dignity and rights.
% Core Moral Theories Compared
| Theory | Focus | Key Question
| Utilitarianism | Consequences / Outcomes | Which option produces the greatest net good?
| Deontology | Duty / Respect for persons | Does this uphold universal moral duty without using people as mere means?
| Care Ethics | Relationships / Vulnerability | What responds best to this person’s needs and trust?
| Narrative Ethics | Patient’s life story | What aligns with who this patient is and values?
? Which theory asks who this patient is and what their life has been about? || **Narrative ethics**. Care ethics centers on relationships and needs.

map
Four moral theories
# Outcomes
1 | Act utilitarian | judge each act
1 | Rule utilitarian | follow rules that do most good
# Duty
1 | Universalizability | could everyone do it
1 | Humanity | never merely a means
# Relationships
2 | Care ethics | needs, trust, vulnerability
# Story
2 | Narrative ethics | who the patient is
# Test case
2 | One for five | outcomes tempt, duty forbids

@M7
hook A woman carries a BRCA mutation and will not tell her adult sister. What should the doctor do first? | Call the sister | Encourage and support her to tell | Say nothing ever again | 1 | Supported, voluntary disclosure comes first. Breaking confidentiality is a last resort. | 2
bridge That is the last module. Open the Ethics Studio and work a full case using all four quadrants.

## Confidentiality & Its Justifications [Module 7 · TUT]
> Patients tell the truth only if they trust you to keep it.
- Medical {{confidentiality}} fosters **patient trust** so patients disclose sensitive symptoms honestly without fear of stigma.
- It is not absolute — exceptions may arise when there is a **serious, imminent, preventable risk of harm** to an identifiable third party.
? When may confidentiality be broken? || When there is a **serious, imminent, preventable** risk to an **identifiable** person, as a last resort.

## Genetic Risk Dilemma (BRCA1/2 Mutation) [Module 7 · TUT]
> A gene is shared, so one person's result is also news about the family.
- Inherited **BRCA1/2** mutations carry substantially elevated lifetime **breast and ovarian cancer risk** (high penetrance, autosomal dominant — 50% chance to first-degree relatives).
- Creates tension between the index patient’s privacy and blood relatives’ **right to know** (and **right not to know**).
- For **adult relatives (e.g. 25-year-old)**: actionable screening/prevention exists — encourage **voluntary, supported family disclosure** first before even considering any breach.
- For **minors (e.g. 16-year-old)**: predictive testing/disclosure is usually deferred until adulthood unless immediate childhood medical intervention changes management — protecting the child’s **open future / future autonomy**.
? Why not test a healthy 16-year-old for BRCA? || Nothing would change in childhood, so **wait and let them choose as an adult**.

map
Secrets that affect others
# Confidentiality
1 | Why | trust, honest history
1 | Not absolute | serious, imminent, identifiable harm
# BRCA1/2
2 | Risk | breast and ovarian cancer
2 | Inheritance | 50% for first-degree relatives
# Two rights
2 | To know | relatives can act
2 | Not to know | also respected
# What to do
2 | Adult relative | support the patient to tell
2 | Minor | wait for adulthood
2 | Breach | last resort

`;
