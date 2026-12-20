// MEDF1041 Interprofessional Healthcare I — Modules, Beyond Revision & Inline Examples
export const MODULES = [
  {
    "id": "L1",
    "num": "01",
    "short": "L1",
    "shortTitle": "Foundations & EBM",
    "title": "Professionalism, Complexity, IPE & Public Health",
    "slides": "Rev. Slides 2–9",
    "weight": "15%",
    "summary": "Professionalism → Patient Complexity → WHO IPE → Collaboration → Team Stages → Ovid MEDLINE → Public Health & Epi",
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
    "cards": [
      {
        "id": "c-l1-1",
        "title": "What Makes a Healthcare Worker \"Professional\"?",
        "slide": "Rev. S2",
        "core": "Not just medical knowledge — it combines technical skill, sound judgment, polite behaviour, and sticking to accepted standards.",
        "bullets": [
          "<strong>How we act:</strong> <span class=\"cloze-term\">skill, good judgment, and polite behaviour</span> expected of someone trained for the job.",
          "<strong>What we follow:</strong> a <span class=\"cloze-term\">set of standards, code of conduct</span>, and <span class=\"cloze-term\">accepted practice</span> in your field."
        ],
        "context": {
          "why": "In Year 1 you learn that clinical competence alone isn’t enough — how you treat patients and colleagues (respect, honesty, boundaries, following codes of conduct) defines professionalism.",
          "hook": "Think 2 pillars: (1) How you act = skill + judgment + politeness; (2) What you follow = standards + code of conduct."
        }
      },
      {
        "id": "c-l1-2",
        "title": "Patient Complexity (Why One Disease Is Never Simple)",
        "slide": "Rev. S3",
        "core": "A patient’s health is shaped by 5 interacting domains sitting inside their wider socio-political & physical environment.",
        "bullets": [
          "<span class=\"cloze-term\">Medical / Physical</span>: multimorbidity, polypharmacy, physical functioning, clinical guidelines. <button type=\"button\" class=\"eg-trigger\" data-eg=\"complexity\" aria-expanded=\"false\">eg</button>",
          "<span class=\"cloze-term\">Demographics</span>: age, gender, ethnicity, education.",
          "<span class=\"cloze-term\">Mental Health</span>: depression, substance use, cognitive capacity, psychological wellbeing.",
          "<span class=\"cloze-term\">Social Capital</span>: social support, caregiver strain, socioeconomic status, relationships.",
          "<span class=\"cloze-term\">Health & Social Experiences</span>: healthcare utilization, quality of life, self-management, system navigation."
        ],
        "context": {
          "why": "Two patients with the exact same diagnosis (e.g. diabetes) have totally different outcomes if one lives alone with depression and low income while the other has strong family support. That’s why doctors alone can’t solve everything — which leads directly into Interprofessional Collaboration.",
          "hook": "Picture the triangle inside a dotted circle: Outer ring = Socio-political & physical environment; 5 inner labels = Physical, Mental, Social, Demographics, Healthcare Experience."
        },
        "slideImage": {
          "src": "./assets/figures/l1-01-patient-complexity-why-one-disease-is-ne.jpg",
          "caption": "Rev. Slide 3 — Patient Complexity Unifying Framework"
        }
      },
      {
        "id": "c-l1-3",
        "title": "WHO IPE → Collaborative Practice Pathway",
        "slide": "Rev. S4–S5",
        "pastPaper": "25/26 Q25",
        "core": "Start interprofessional education early so graduates enter the workforce ready to collaborate across BOTH clinical and non-clinical care.",
        "bullets": [
          "<span class=\"cloze-term\">Interprofessional Education (IPE)</span>: ≥ 2 professions learn <span class=\"cloze-term\">about, from, and with</span> each other to improve health outcomes.",
          "<span class=\"cloze-term\">Collaborative Practice</span>: multiple health workers partnering with patients, families, carers &amp; communities across settings.",
          "Covers <span class=\"cloze-term\">both clinical AND non-clinical</span> work (diagnosis, treatment, surveillance, health communications, management, sanitation engineering).",
          "Core requirement on exam: <span class=\"cloze-term\">communication and mutual respect</span> (not autonomous siloed decisions)."
        ],
        "context": {
          "why": "Fragmented health systems fail complex patients. The WHO diagram flows diagonally upward: Local health needs → Fragmented system → IPE (Start Early!) → Collaborative practice-ready workforce → Collaborative practice → Optimal health services → Strengthened health system → Improved health outcomes.",
          "hook": "3 magic prepositions for IPE: \"about, from, and with\". And remember: non-clinical workers (like sanitation engineers & managers) STILL count in collaborative practice!"
        },
        "slideImage": {
          "src": "./assets/figures/l1-02-who-ipe-collaborative-practice-pathway.jpg",
          "caption": "Rev. Slide 4 — WHO Framework for Action on IPE & Collaborative Practice"
        }
      },
      {
        "id": "c-l1-4",
        "title": "5 Stages of Team Development (Tuckman)",
        "slide": "Rev. S6",
        "core": "Every new healthcare team passes through 5 predictable stages — Storming is the make-or-break bottleneck.",
        "bullets": [
          "<span class=\"cloze-term\">1. Forming</span>: get to know each other; discuss goals, individual roles, strategy &amp; ground rules.",
          "<span class=\"cloze-term\">2. Storming</span>: <span class=\"cloze-term\">most critical &amp; challenging stage</span> (personality/work-style clashes) — address conflicts early. <button type=\"button\" class=\"eg-trigger\" data-eg=\"tuckman\" aria-expanded=\"false\">eg</button>",
          "<span class=\"cloze-term\">3. Norming</span>: know everyone’s strengths/weaknesses/taboos; settle roles; <span class=\"cloze-term\">online forms/polls</span> help constructive feedback.",
          "<span class=\"cloze-term\">4. Performing</span>: cohesive, clear stable structure, peak performance.",
          "<span class=\"cloze-term\">5. Adjourning</span>: wrap up, debrief/reflect on performance, <span class=\"cloze-term\">joyful ceremonial celebration</span>."
        ],
        "context": {
          "why": "Students often assume \"Forming\" or \"Performing\" is most critical — the slide specifically flags Storming as the most critical and challenging stage because unresolved friction derails the whole project.",
          "hook": "F-S-N-P-A: \"Friendly Strangers Never Panic Afterwards.\" Watch for \"online forms/polls\" = Norming, and \"ceremonial celebration\" = Adjourning."
        },
        "widget": "tuckman-stepper"
      },
      {
        "id": "c-l1-5",
        "title": "Virtual Medical Library (Ovid MEDLINE & Boolean)",
        "slide": "Rev. S7",
        "pastPaper": "25/26 Q4, Q33",
        "core": "Use MeSH headings to search systematically — Explode widens, Focus narrows, and Boolean logic combines concepts cleanly.",
        "bullets": [
          "<span class=\"cloze-term\">MeSH</span> = Medical Subject Heading (controlled vocabulary). <button type=\"button\" class=\"eg-trigger\" data-eg=\"mesh\" aria-expanded=\"false\">eg</button>",
          "Unchecking \"Map Term to Subject Heading\" defaults to <span class=\"cloze-term\">.mp.</span> (multi-purpose: Title, Abstract, Subject Heading, Substance, Registry Word).",
          "<span class=\"cloze-term\">Explode</span> = include selected MeSH term + all <span class=\"cloze-term\">narrower/more specific</span> child terms (broader search). <button type=\"button\" class=\"eg-trigger\" data-eg=\"explode\" aria-expanded=\"false\">eg</button>",
          "<span class=\"cloze-term\">Focus</span> = limit results to articles where the MeSH term is the <span class=\"cloze-term\">major point</span> (narrower search).",
          "Truncation uses <span class=\"cloze-term\">* or $</span> · Boolean: <span class=\"cloze-term\">OR</span> for synonyms, <span class=\"cloze-term\">AND</span> for separate concepts, <span class=\"cloze-term\">NOT</span> to exclude. <button type=\"button\" class=\"eg-trigger\" data-eg=\"truncation\" aria-expanded=\"false\">eg</button>"
        ],
        "context": {
          "why": "Why not just Google symptoms? Last year’s exam (Q4) tested the key limitation of web-based research vs evidence-based research: web-based research lacks critical appraisal. In MEDLINE, mapping to MeSH catches articles even if authors used different spellings or synonyms.",
          "hook": "Explode = bomb blasts OUTWARD (more results, grabs narrower sub-terms). Focus = camera zooms IN (fewer results, major topic only)."
        }
      },
      {
        "id": "c-l1-6",
        "title": "Public Health & Epidemiology",
        "slide": "Rev. S8–S9",
        "pastPaper": "25/26 Q5, Q11",
        "core": "Public health protects populations collectively (NOT 1-on-1 bedside treatment); epidemiology is its core science.",
        "bullets": [
          "<span class=\"cloze-term\">Public Health</span>: what society does <span class=\"cloze-term\">collectively</span> to assure conditions in which people can be healthy.",
          "NOT a primary function of public health: <span class=\"cloze-term\">providing healthcare directly to individuals</span>. <button type=\"button\" class=\"eg-trigger\" data-eg=\"pubhealth\" aria-expanded=\"false\">eg</button>",
          "<span class=\"cloze-term\">Epidemiology</span> (Science of Public Health): study of <span class=\"cloze-term\">occurrence &amp; distribution</span> of health-related states/events in <span class=\"cloze-term\">specified populations</span>, their <span class=\"cloze-term\">determinants</span>, and <span class=\"cloze-term\">application</span> to control health problems."
        ],
        "context": {
          "why": "Clinical medicine treats one patient at a time; public health zooms out to whole populations (monitoring outbreaks, enforcing health laws, vaccination policy, health education). Epidemiology is the investigative engine answering who gets sick, where, why (determinants), and how to control it.",
          "hook": "4 underlined exam keywords on Slide 9: Occurrence · Distribution · Determinants · Application."
        }
      }
    ],
    "beyondCards": [
      {
        "id": "b-l1-trans",
        "beyond": true,
        "title": "Interdisciplinary vs. Transdisciplinary Collaboration",
        "slide": "Beyond Rev · L1 Lecture",
        "core": "Interdisciplinary blends academic/clinical disciplines; transdisciplinary goes one step further by bringing in societal partners to co-create new solutions.",
        "bullets": [
          "<strong>Interdisciplinary:</strong> <span class=\"cloze-term\">Integrates knowledge and methods</span> from different disciplines to address an issue.",
          "<strong>Transdisciplinary:</strong> Collaborates across disciplines <span class=\"cloze-term\">AND includes societal partners</span> (patients, NGOs, policymakers) to create new knowledge &amp; solutions for complex problems."
        ],
        "context": {
          "why": "The revision slides focus on WHO IPE and Collaborative Practice, but L1 also tests how deep collaboration goes. If an MCQ mentions \"societal partners\" or \"co-creating new knowledge beyond academic silos\", that is the textbook marker for transdisciplinary.",
          "hook": "<strong>TRANS = TRANSforms with society</strong> (disciplines + societal partners). <strong>INTER = INTERsects disciplines</strong>."
        }
      },
      {
        "id": "b-l1-ph",
        "beyond": true,
        "title": "Other Public Health Pillars: Biostatistics & Health Policy",
        "slide": "Beyond Rev · L1 Lecture",
        "core": "Epidemiology is only one pillar of Public Health — it works alongside Biostatistics and Health Systems, Policy & Management.",
        "bullets": [
          "<strong>Biostatistics:</strong> Application of <span class=\"cloze-term\">statistics to health problems</span>, used hand-in-hand with epidemiology to interpret population data.",
          "<strong>Health Systems, Policy &amp; Management:</strong> Combines <span class=\"cloze-term\">science, politics, and business</span> to improve public health via policies, regulations, and laws."
        ],
        "context": {
          "why": "Revision Slides 8–9 zoom in on Epidemiology and the 3 main functions of public health, leaving out these two companion pillars covered in L1.",
          "hook": "<strong>Epi finds the pattern → Biostats proves the numbers → Policy turns it into law.</strong>"
        }
      },
      {
        "id": "b-l1-hk-ph",
        "beyond": true,
        "title": "HK Public Health System (DH vs. HA) & Epidemiologist Roles",
        "slide": "L1 Extended",
        "core": "Hong Kong splits public health (Department of Health) from public clinical delivery (Hospital Authority), while epidemiologists split into applied vs. field roles.",
        "bullets": [
          "<strong>Department of Health (DH):</strong> Focuses on <span class=\"cloze-term\">public health</span> — disease prevention &amp; control, elderly/student/maternal-child health, port health, tobacco control, TB &amp; HIV.",
          "<strong>Hospital Authority (HA):</strong> Focuses on <span class=\"cloze-term\">public healthcare delivery</span> — public hospitals, GOPCs, and SOPCs.",
          "<strong>Epidemiologists:</strong> <span class=\"cloze-term\">Applied epidemiologist</span> develops health policies &amp; measures; <span class=\"cloze-term\">Field epidemiologist</span> responds rapidly to urgent public health outbreaks."
        ],
        "context": {
          "why": "Classic local Hong Kong health system distinction tested alongside Public Health functions.",
          "hook": "<strong>DH = Disease prevention &amp; Health promotion</strong>; <strong>HA = Hospitals &amp; Ambulatory clinics</strong>; <strong>Field = Frontline outbreak</strong>."
        }
      }
    ],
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
    "short": "L2",
    "shortTitle": "Teams & Conflict",
    "title": "Communication Etiquette & Conflict Resolution",
    "slides": "Rev. Slides 10–12",
    "weight": "6%",
    "summary": "Thomas-Kilmann 5 Conflict Styles → Writing Etiquette (During) → Reply Etiquette (Post)",
    "flow": [
      "Thomas-Kilmann 5 Conflict Styles",
      "Writing Etiquette (During)",
      "Reply Etiquette (Post)"
    ],
    "labId": "conflict",
    "labLabel": "Thomas-Kilmann Conflict Matrix",
    "cards": [
      {
        "id": "c-l2-1",
        "title": "Conflict Resolution Model (Thomas-Kilmann)",
        "slide": "Rev. S10",
        "pastPaper": "25/26 Q2",
        "core": "Map every conflict style on two axes: Assertiveness (your needs) vs. Cooperativeness (others’ needs).",
        "bullets": [
          "<span class=\"cloze-term\">Collaborating (WIN : WIN)</span> — High assertiveness + high cooperativeness (\"Let’s work together\"). <button type=\"button\" class=\"eg-trigger\" data-eg=\"tk\" aria-expanded=\"false\">eg</button>",
          "<span class=\"cloze-term\">Competing (WIN : LOSE)</span> — High assertiveness + low cooperativeness (\"I’m right, you’re wrong\").",
          "<span class=\"cloze-term\">Compromising (\"WIN : WIN\")</span> — Moderate both (\"Let’s find the middle ground\").",
          "<span class=\"cloze-term\">Accommodating (LOSE : WIN)</span> — Low assertiveness + high cooperativeness (\"You’re right, I’m wrong\").",
          "<span class=\"cloze-term\">Avoiding (LOSE : LOSE)</span> — Low both (\"After you, no after you\")."
        ],
        "context": {
          "why": "Notice the quotation marks on the slide! Collaborating is genuine WIN:WIN (both sides get their full needs met creatively), whereas Compromising is \"WIN:WIN\" in quotes because both sides give something up to meet in the middle. That’s why 25/26 Q2’s answer for true win-win is Collaborating.",
          "hook": "Top-right = Collaborating (Win:Win). Bottom-left = Avoiding (Lose:Lose). Top-left = Competing. Bottom-right = Accommodating."
        },
        "slideImage": {
          "src": "./assets/figures/l2-03-conflict-resolution-model-thomas-kilmann.jpg",
          "caption": "Rev. Slide 10 — Thomas-Kilmann Conflict Resolution Model"
        }
      },
      {
        "id": "c-l2-2",
        "title": "Professional Writing: During & Post-Communication",
        "slide": "Rev. S11–S12",
        "pastPaper": "25/26 Q30",
        "core": "Pick the right medium, write politely for action (no excuses/whining), wait patiently, and ALWAYS acknowledge feedback.",
        "bullets": [
          "<strong>During</strong>: choose an <span class=\"cloze-term\">appropriate medium</span> (email vs WhatsApp); write <span class=\"cloze-term\">correctly</span> (factually &amp; grammatically), with <span class=\"cloze-term\">purpose, respect &amp; empathy</span>.",
          "Write <span class=\"cloze-term\">apologetically (don’t tell a story)</span> <button type=\"button\" class=\"eg-trigger\" data-eg=\"apology\" aria-expanded=\"false\">eg</button> and <span class=\"cloze-term\">for action</span> (don’t just complain or whine). <button type=\"button\" class=\"eg-trigger\" data-eg=\"action\" aria-expanded=\"false\">eg</button>",
          "<strong>Post</strong>: don’t expect an immediate reply; don’t react immediately to unfavourable replies.",
          "Receiving feedback (e.g. from an instructor): a <span class=\"cloze-term\">simple acknowledgement reply is expected</span> (\"Thank you for your comments/feedback\") — ignoring it is unprofessional and rude. <button type=\"button\" class=\"eg-trigger\" data-eg=\"ack\" aria-expanded=\"false\">eg</button>"
        ],
        "context": {
          "why": "Last year (Q30) gave 5 sample messages to a supervisor \"Dr Lam\". The winning option used a polite salutation (\"Dear Dr Lam\"), stated the clear purpose, and asked respectfully (\"may I ask if my groupmates and I could meet you next week...\"), avoiding casual \"Hey\", guilt-tripping \"bother you\", or pushy demands.",
          "hook": "Golden rule after receiving tutor feedback: ALWAYS reply \"Thank you for your feedback\" — ghosting = rude!"
        }
      }
    ],
    "beyondCards": [
      {
        "id": "b-l2-email",
        "beyond": true,
        "title": "Communication Etiquette & Professional Email Rules",
        "slide": "Beyond Rev · L2 Lecture",
        "core": "Professional email etiquette hinges on clear recipient roles (To/CC/BCC), concise subjects, and awareness of power dynamics and urgency.",
        "bullets": [
          "<strong>5 Etiquette Factors:</strong> <span class=\"cloze-term\">Power dynamics</span>, <span class=\"cloze-term\">transactional value</span>, <span class=\"cloze-term\">emotion</span>, <span class=\"cloze-term\">urgency of response</span>, and <span class=\"cloze-term\">pressure</span>.",
          "<strong>Email Fields:</strong> Use an <span class=\"cloze-term\">official email</span> in From; <span class=\"cloze-term\">CC</span> = keep in the loop (no reply expected); <span class=\"cloze-term\">BCC</span> = recipients hidden from others; <span class=\"cloze-term\">Subject</span> = short phrase (<span class=\"cloze-term\">≤ 10 words</span>)."
        ],
        "context": {
          "why": "Revision Slides 11–12 cover \"During\" and \"Post\" written communication, while L2 specifically taught email mechanics and why tone shifts across hierarchies.",
          "hook": "<strong>CC = Courtesy Copy (FYI only)</strong>; <strong>BCC = Blind (hidden list)</strong>; Subject ≤ <strong>10 words</strong>."
        }
      },
      {
        "id": "b-l2-conflict-stages",
        "beyond": true,
        "title": "4 Stages of Conflict Communication Management",
        "slide": "Beyond Rev · L2 Lecture",
        "core": "Manage workplace conflict sequentially from Prevention to Resolution — and always keep written messages objective and third-party safe.",
        "bullets": [
          "<strong>4 Sequential Stages:</strong> <span class=\"cloze-term\">Prevention → Containment → De-escalation → Resolution</span>.",
          "<strong>Written Rule:</strong> Always <span class=\"cloze-term\">write as if others can see it</span>; state emotions <span class=\"cloze-term\">objectively</span> rather than reacting emotionally."
        ],
        "context": {
          "why": "Thomas-Kilmann (Rev. S10) tells you WHICH conflict style to pick; these 4 stages from L2 tell you the TIMELINE of containing and resolving a live conflict.",
          "hook": "<strong>P–C–D–R:</strong> <em>Prevent</em> it → <em>Contain</em> the fire → <em>De-escalate</em> tempers → <em>Resolve</em> the issue."
        }
      }
    ],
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
    "short": "L3",
    "shortTitle": "Communication",
    "title": "Communication Models & SBAR Handover",
    "slides": "Rev. Slides 13–15",
    "weight": "6%",
    "summary": "Linear (1-Way) → Transactional (2-Way + Noise/Feedback) → SBAR Clinical Handover",
    "flow": [
      "Linear (1-Way)",
      "Transactional (2-Way + Noise/Feedback)",
      "SBAR Clinical Handover"
    ],
    "labId": "email",
    "labLabel": "Email Etiquette & SBAR Builder",
    "cards": [
      {
        "id": "c-l3-1",
        "title": "Linear vs. Transactional Communication Models",
        "slide": "Rev. S13–S14",
        "pastPaper": "25/26 Q35",
        "core": "Linear is 1-way transmission (like writing in a chart); Transactional is simultaneous 2-way exchange with Noise & Feedback.",
        "bullets": [
          "<span class=\"cloze-term\">Linear Model (Lasswell’s)</span>: 1-way Speaker → Listener: <span class=\"cloze-term\">Who</span> (Sender) says <span class=\"cloze-term\">What</span> (Message) in which <span class=\"cloze-term\">Channel</span> to <span class=\"cloze-term\">Whom</span> (Receiver) with what <span class=\"cloze-term\">Effect</span>.",
          "<span class=\"cloze-term\">Transactional View</span>: each person acts as <span class=\"cloze-term\">both speaker (encoder) and listener (decoder)</span> simultaneously; elements are <span class=\"cloze-term\">interdependent</span>. <button type=\"button\" class=\"eg-trigger\" data-eg=\"models\" aria-expanded=\"false\">eg</button>",
          "<span class=\"cloze-term\">Noise</span>: anything that interferes with receiving a message. <button type=\"button\" class=\"eg-trigger\" data-eg=\"noise\" aria-expanded=\"false\">eg</button>",
          "<span class=\"cloze-term\">Feedback</span>: tells the speaker what effect they are having on listeners."
        ],
        "context": {
          "why": "Why was Q35 (doctor documenting in a medical record) the Linear Model? Because when you write a chart note or post on Instagram/Facebook, the message travels one way with no simultaneous live feedback loop. A bedside team huddle or patient consultation is Transactional.",
          "hook": "1-way = Linear (chart note, IG post). 2-way live = Transactional (simultaneous encoder/decoder + Noise + Feedback + Feedforward)."
        },
        "slideImage": {
          "src": "./assets/figures/l3-04-linear-vs-transactional-communication-mo.jpg",
          "caption": "Rev. Slide 14 — Transactional Model of Communication"
        }
      },
      {
        "id": "c-l3-2",
        "title": "SBAR Structured Clinical Handover",
        "slide": "Rev. S15",
        "pastPaper": "25/26 Q1",
        "core": "Standardised 4-step handover protocol so urgent clinical calls never drop critical symptoms or next steps.",
        "bullets": [
          "<span class=\"cloze-term\">S — Situation</span>: Who are you? Which ward/patient? Why are you calling?",
          "<span class=\"cloze-term\">B — Background</span>: Brief relevant clinical history (admission diagnosis, key comorbidities).",
          "<span class=\"cloze-term\">A — Assessment</span>: Your clinical judgement of what is happening right now (e.g. \"looks unwell, deteriorating\").",
          "<span class=\"cloze-term\">R — Recommendation</span>: Clear action request (e.g. \"please review in 15 min; any interim orders?\"). <button type=\"button\" class=\"eg-trigger\" data-eg=\"sbar\" aria-expanded=\"false\">eg</button>"
        ],
        "context": {
          "why": "In 25/26 Q1, a patient’s light-headedness was omitted during handover and the patient later fainted. Standardised handover protocols (SBAR) + documenting in the EHR prevent vital symptoms from falling through the cracks.",
          "hook": "Remember the exact order: Who/Why (S) → History (B) → What I think (A) → What I need you to do (R)."
        },
        "slideImage": {
          "src": "./assets/figures/l3-05-sbar-structured-clinical-handover.jpg",
          "caption": "Rev. Slide 15 — SBAR Handover Structure & Clinical Script"
        }
      }
    ],
    "beyondCards": [
      {
        "id": "b-l3-barriers",
        "beyond": true,
        "title": "Clinical Communication Barriers: Abbreviations & LASA",
        "slide": "Beyond Rev · L3 Lecture",
        "core": "Even with SBAR, clinical handovers fail when teams use ambiguous abbreviations or confuse Look-Alike, Sound-Alike (LASA) drug names.",
        "bullets": [
          "<strong>Abbreviation Trap:</strong> Misunderstanding <span class=\"cloze-term\">non-standard or ambiguous abbreviations</span> across departments causes handover errors.",
          "<strong>LASA Drugs:</strong> <span class=\"cloze-term\">Look-Alike, Sound-Alike</span> drug names/packaging are a top communication barrier — mitigated by <span class=\"cloze-term\">TALL man lettering</span> and LASA warning labels."
        ],
        "context": {
          "why": "This bridges L3 (Communication with Healthcare Professionals) directly to L5 (Medication Safety) — examiners love cross-chapter questions linking poor communication to drug errors.",
          "hook": "<strong>TALL man lettering</strong> (e.g., hydrOXYzine vs hydrALAzine) makes the different middle letters shout at your eyes."
        }
      },
      {
        "id": "b-l3-isobar-scores",
        "beyond": true,
        "title": "iSoBAR Extended Handover & HPO SCORES Team Model",
        "slide": "L3 Extended",
        "core": "L3 expands SBAR into iSoBAR (adding Identify, Observation & Readback) and frames high-performing teams via the 6-part HPO SCORES model.",
        "bullets": [
          "<strong>iSoBAR:</strong> <span class=\"cloze-term\">Identify</span> → <span class=\"cloze-term\">Situation</span> → <span class=\"cloze-term\">Observation</span> (vitals/assessment) → <span class=\"cloze-term\">Background</span> → <span class=\"cloze-term\">Agreed Plan</span> → <span class=\"cloze-term\">Readback</span>.",
          "<strong>HPO SCORES (High-Performing Teams):</strong> <span class=\"cloze-term\">S</span>hared info &amp; open communication, <span class=\"cloze-term\">C</span>ompelling vision, <span class=\"cloze-term\">O</span>ngoing learning, <span class=\"cloze-term\">R</span>elentless focus on patient/customer, <span class=\"cloze-term\">E</span>mpowerment, <span class=\"cloze-term\">S</span>ystems &amp; structures.",
          "<strong>Conscious Conversations:</strong> Pair <span class=\"cloze-term\">mindful listening</span> (words + non-verbal cues + emotions) with <span class=\"cloze-term\">empathy</span> — avoid blaming colleagues publicly."
        ],
        "context": {
          "why": "Core L3 communication frameworks tested alongside clinical handover tools.",
          "hook": "<strong>iSoBAR adds I (Identify) + O (Observations) + R (Readback)</strong> so the receiving clinician confirms the plan aloud."
        }
      }
    ],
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
    "short": "L4",
    "shortTitle": "Vital Signs",
    "title": "Vital Signs: Temp, Pulse, BP & Respiration",
    "slides": "Rev. Slides 16–19",
    "weight": "9%",
    "summary": "Tympanic Temp → Pulse Sites & Cutoffs → AHA Blood Pressure Ranges → Respiration Patterns",
    "flow": [
      "Tympanic Temp",
      "Pulse Sites & Cutoffs",
      "AHA Blood Pressure Ranges",
      "Respiration Patterns"
    ],
    "labId": "vitals",
    "labLabel": "BP Gauge, Pulse & SpO₂ Lab",
    "cards": [
      {
        "id": "c-l4-1",
        "title": "Tympanic Temperature: Accuracy & Contraindications",
        "slide": "Rev. S16",
        "pastPaper": "25/26 Q15",
        "core": "Ear thermometers read infrared heat from the eardrum — anything blocking or injuring the ear canal ruins the reading.",
        "bullets": [
          "<strong>3 Accuracy Factors</strong>: <span class=\"cloze-term\">ear wax (cerumen)</span>, <span class=\"cloze-term\">cleanliness of probe lens</span>, <span class=\"cloze-term\">smooth &amp; intact disposable probe cover</span>.",
          "<strong>3 Contraindications (Not suitable for)</strong>: <span class=\"cloze-term\">ear injury</span>, <span class=\"cloze-term\">ear infection</span>, or <span class=\"cloze-term\">recent ear canal treatment</span>."
        ],
        "context": {
          "why": "The tympanic membrane shares blood supply with the hypothalamus (body’s thermostat), so it’s fast and reflects core temperature — UNLESS cerumen physically blocks the IR sensor (tested in 25/26 Q15!) or the ear canal is injured/infected.",
          "hook": "Think \"Clear Canal\": No Wax (cerumen), No Wound (injury), No Infection, No Recent Ear Treatment."
        }
      },
      {
        "id": "c-l4-2",
        "title": "Pulse Sites & Rate Thresholds",
        "slide": "Rev. S17",
        "pastPaper": "25/26 Q13",
        "core": "Use Apical pulse for arrhythmia; Radial/Brachial for routine checks. Normal adult rate is 60–100 bpm.",
        "bullets": [
          "<span class=\"cloze-term\">Apical pulse</span>: apex of heart at <span class=\"cloze-term\">5th intercostal space, just medial to mid-clavicular line</span>. Mandatory if <span class=\"cloze-term\">history of arrhythmia</span>.",
          "<span class=\"cloze-term\">Peripheral pulse</span> (8 common sites): <span class=\"cloze-term\">Brachial</span> (medially in antecubital space) &amp; <span class=\"cloze-term\">Radial</span> (thumb side of inner wrist).",
          "Normal: <span class=\"cloze-term\">60–100 bpm</span> · Tachycardia: <span class=\"cloze-term\">&gt; 100 bpm</span> · Bradycardia: <span class=\"cloze-term\">&lt; 60 bpm</span>."
        ],
        "context": {
          "why": "Why can’t you trust a wrist (radial) pulse in arrhythmia? In irregular rhythms (like atrial fibrillation), some weak heartbeats don’t push enough blood to reach the wrist — causing a \"pulse deficit\". Listening directly over the heart apex with a stethoscope catches every beat.",
          "hook": "Arrhythmia = Apical (both start with A!). Location: 5th ICS, medial to MCL."
        }
      },
      {
        "id": "c-l4-3",
        "title": "AHA Blood Pressure Ranges",
        "slide": "Rev. S18",
        "pastPaper": "25/26 Q21",
        "core": "Watch the AND vs. OR logic! Either number alone can push a patient into Stage 1, Stage 2, or Hypertensive Crisis.",
        "bullets": [
          "<span class=\"cloze-term\">Hypotension</span>: &lt; 90 systolic / &lt; 60 diastolic.",
          "<span class=\"cloze-term\">Normal</span>: &lt; 120 <strong>AND</strong> &lt; 80 · <span class=\"cloze-term\">Elevated</span>: 120–129 <strong>AND</strong> &lt; 80.",
          "<span class=\"cloze-term\">Stage 1 HTN</span>: 130–139 <strong>OR</strong> 80–89 · <span class=\"cloze-term\">Stage 2 HTN</span>: ≥ 140 <strong>OR</strong> ≥ 90. <button type=\"button\" class=\"eg-trigger\" data-eg=\"bp\" aria-expanded=\"false\">eg</button>",
          "<span class=\"cloze-term\">Hypertensive Crisis</span>: &gt; 180 <strong>AND/OR</strong> &gt; 120 (consult doctor immediately)."
        ],
        "context": {
          "why": "Classic CUHK trap (25/26 Q21): Mr Lee’s BP is 160/122 mmHg. Students see 160 systolic and guess Stage 2 — WRONG! Because diastolic is 122 (> 120), it triggers Hypertensive Crisis. Since the options only listed Stage 1–4, the answer was \"None of the above\"!",
          "hook": "AHA has NO Stage 3 or Stage 4. Above 180 systolic OR above 120 diastolic = Hypertensive Crisis!"
        },
        "slideImage": {
          "src": "./assets/figures/l4-06-aha-blood-pressure-ranges.jpg",
          "caption": "Rev. Slide 18 — AHA Blood Pressure Ranges & Hypotension Cutoff"
        }
      },
      {
        "id": "c-l4-4",
        "title": "Assessing Respiration Patterns",
        "slide": "Rev. S19",
        "core": "Separate rate (fast/slow) from depth (shallow/deep) — Hyperpnea is deep breathing at a NORMAL rate.",
        "bullets": [
          "<span class=\"cloze-term\">Tachypnea</span>: <span class=\"cloze-term\">shallow</span> breathing with <span class=\"cloze-term\">increased rate</span>.",
          "<span class=\"cloze-term\">Bradypnea</span>: <span class=\"cloze-term\">decreased rate</span> but <span class=\"cloze-term\">regular</span> breathing.",
          "<span class=\"cloze-term\">Hyperpnea</span>: <span class=\"cloze-term\">deep</span> breathing at <span class=\"cloze-term\">normal rate</span>. <button type=\"button\" class=\"eg-trigger\" data-eg=\"resp\" aria-expanded=\"false\">eg</button>"
        ],
        "context": {
          "why": "The #1 mistake students make is assuming \"Hyperpnea\" means fast breathing. Look at the waveform: Hyperpnea has taller waves (deeper breaths) spaced at a normal speed, whereas Tachypnea has short, tightly packed waves (shallow + fast).",
          "hook": "Tachy = Fast & Shallow · Brady = Slow & Regular · Hyper = Deep & Normal speed."
        },
        "widget": "resp-waves"
      }
    ],
    "beyondCards": [
      {
        "id": "b-l4-spo2",
        "beyond": true,
        "title": "Pulse Oximetry (SpO₂ vs. SaO₂) & Accuracy Traps",
        "slide": "Beyond Rev · L4 Lecture",
        "core": "SpO₂ is a non-invasive peripheral estimate of arterial SaO₂ — normal is 95–100%, and CO poisoning or poor perfusion can mislead it.",
        "bullets": [
          "<strong>SpO₂ vs. SaO₂:</strong> <span class=\"cloze-term\">SpO₂</span> (pulse oximeter, peripheral) compares oxyHb to deoxyHb; <span class=\"cloze-term\">SaO₂</span> (CO-oximeter, arterial blood) compares oxyHb to <span class=\"cloze-term\">all hemoglobin types</span>.",
          "<strong>Thresholds:</strong> Normal <span class=\"cloze-term\">95–100%</span>; acceptable <span class=\"cloze-term\">90–95%</span>; concerning/hypoxaemia <span class=\"cloze-term\">&lt; 90%</span>.",
          "<strong>Accuracy Traps:</strong> Readings are distorted by <span class=\"cloze-term\">CO poisoning</span> (falsely normal/high on standard pulse oximeter), <span class=\"cloze-term\">movement</span>, and <span class=\"cloze-term\">impaired circulation</span>."
        ],
        "context": {
          "why": "The revision slides cover Temp, Pulse, BP, and Respiration (Rev. S16–S19), omitting the 5th vital sign (SpO₂) taught in L4 Vital Signs.",
          "hook": "<strong>p = peripheral (pulse ox), a = arterial (ABG / CO-ox)</strong>. Remember CO tricks a standard pulse ox because carboxyhemoglobin looks like oxyhemoglobin."
        }
      },
      {
        "id": "b-l4-ear-bp",
        "beyond": true,
        "title": "Tympanic Ear-Pull Direction & BP Cuff Prep",
        "slide": "Beyond Rev · L4 Lecture",
        "core": "Straightening the ear canal depends on age (< 3 years vs. adult), and accurate BP starts with proper cuff sizing over a bare upper arm.",
        "bullets": [
          "<strong>Pinna Pull (Tympanic):</strong> Adults = <span class=\"cloze-term\">Up → Back → Out</span>; Children <span class=\"cloze-term\">&lt; 3 years</span> = <span class=\"cloze-term\">Down → Back → Out</span> (seal outer ear canal).",
          "<strong>Upper-Arm BP Prep:</strong> <span class=\"cloze-term\">Remove restrictive clothing</span> around the upper arm, verify <span class=\"cloze-term\">correct cuff size</span>, and check <span class=\"cloze-term\">cuff tightness</span> before inflating."
        ],
        "context": {
          "why": "Rev. S16 lists tympanic accuracy factors and contraindications, while L4 lab/lecture taught the exact ear-pull anatomy difference for toddlers vs. adults.",
          "hook": "<strong>Adults grow UP</strong> (pull Up &amp; Back); <strong>Toddlers are DOWN low</strong> (pull Down &amp; Back)."
        }
      },
      {
        "id": "b-l4-temp-fever",
        "beyond": true,
        "title": "Core Temp, 4 Fever Stages & When to Take Vital Signs",
        "slide": "L4 Extended",
        "core": "Normal body temperature is 36–37.5°C (gold standard core temp = pulmonary artery catheter), and fever progresses through 4 distinct physiological stages.",
        "bullets": [
          "<strong>Core vs. Surface:</strong> <span class=\"cloze-term\">Core temp</span> (deep tissue; gold standard = <span class=\"cloze-term\">pulmonary artery catheter</span>) vs. <span class=\"cloze-term\">Surface temp</span> (skin/subcutaneous). Normal: <span class=\"cloze-term\">36–37.5°C</span> (<span class=\"cloze-term\">F = 1.8C + 32</span>).",
          "<strong>4 Fever Stages:</strong> <span class=\"cloze-term\">Prodromal</span> (nonspecific) → <span class=\"cloze-term\">Chill</span> (onset/shivering) → <span class=\"cloze-term\">Plateau</span> (new set point) → <span class=\"cloze-term\">Flush</span> (set point lowers, sweating).",
          "<strong>Pulse Methods:</strong> <span class=\"cloze-term\">Palpation</span> (finger pads, never thumb), <span class=\"cloze-term\">Doppler ultrasound</span> (hard-to-palpate pulses), <span class=\"cloze-term\">Auscultation</span> (apical pulse at <span class=\"cloze-term\">5th left ICS</span> for arrhythmias)."
        ],
        "context": {
          "why": "Also remember the 6 triggers for taking vital signs: admission baseline, after incident/injury, before &amp; after procedure, before &amp; after medication, new symptoms, and chronic conditions.",
          "hook": "<strong>P–C–P–F</strong>: <em>Prodromal</em> warning → <em>Chill</em> rising → <em>Plateau</em> peak → <em>Flush</em> cooling down."
        }
      }
    ],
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
    "short": "L5",
    "shortTitle": "TCM & Safety",
    "title": "Care Transition, Chinese Medicine & Med Safety",
    "slides": "Rev. Slides 20–24",
    "weight": "27%",
    "summary": "4 Seamless Transition Strategies → TCM 同病異治 / 異病同治 → CM–WM Synergy & Interactions → Medication Errors",
    "flow": [
      "4 Seamless Transition Strategies",
      "TCM 同病異治 / 異病同治",
      "CM–WM Synergy & Interactions",
      "Medication Errors"
    ],
    "labId": "tcm",
    "labLabel": "TCM Syndrome & CM-WM Board",
    "cards": [
      {
        "id": "c-l5-1",
        "title": "4 Strategies for Seamless Care Transition",
        "slide": "Rev. S20",
        "pastPaper": "25/26 Q6, Q8",
        "core": "Hospital discharge is the highest-risk window for medication errors and missed follow-up — 4 tools bridge the gap.",
        "bullets": [
          "<span class=\"cloze-term\">Early Discharge Planning</span>: interdisciplinary screening for high-risk patients.",
          "<span class=\"cloze-term\">Teach-Back Method</span>: ask patients/caregivers to explain back medication schedules and red-flag symptoms. <button type=\"button\" class=\"eg-trigger\" data-eg=\"teachback\" aria-expanded=\"false\">eg</button>",
          "<span class=\"cloze-term\">Shared Digital Records (eHealth)</span>: links public hospitals with private/NGO community partners.",
          "<span class=\"cloze-term\">Post-Discharge Follow-Up Call</span>: structured phone follow-up within <span class=\"cloze-term\">48 hours</span> post-discharge."
        ],
        "context": {
          "why": "L5 was the HEAVIEST chapter on last year’s exam (9 out of 33 Qs!). Look at how Q6 and Q8 tested this: Q6 showed a breakdown in provider-to-provider communication (hospital couldn’t reach primary care); Q8 showed Mr Tai returning to A&E after conflicting discharge instructions (medication-related adverse event).",
          "hook": "Timeline from bed to home: Plan Early → Teach-Back before leaving → Share on eHealth → Call within 48 hours."
        }
      },
      {
        "id": "c-l5-2",
        "title": "TCM Syndrome Differentiation: 同病異治 & 異病同治",
        "slide": "Rev. S21–S22",
        "core": "Western Medicine diagnoses by disease; TCM diagnoses and treats by underlying SYNDROME (pattern).",
        "bullets": [
          "<span class=\"cloze-term\">Same disease, different treatment (同病異治)</span>: Common cold → <em>Heat syndrome</em> (fever, sore throat, <span class=\"cloze-term\">yellow thick phlegm</span>, sweating, thin yellow tongue, floating rapid pulse → <span class=\"cloze-term\">Remove heat</span>) vs. <em>Cold syndrome</em> (aversion to cold, <span class=\"cloze-term\">clear thin phlegm</span>, no sweating, thin white tongue, floating tight pulse → <span class=\"cloze-term\">Expel cold</span>).",
          "<span class=\"cloze-term\">Different disease, same treatment (異病同治)</span>: <span class=\"cloze-term\">Anemia</span> (WM: iron) &amp; <span class=\"cloze-term\">Amenorrhea</span> (WM: hormone therapy) share pale face, dizziness, fatigue, numbness, SOB → TCM <span class=\"cloze-term\">Deficiency of blood</span> → <span class=\"cloze-term\">Supplement blood</span>. <button type=\"button\" class=\"eg-trigger\" data-eg=\"tcm\" aria-expanded=\"false\">eg</button>"
        ],
        "context": {
          "why": "In Western medicine, two common cold patients both get Paracetamol/cough syrup/antihistamine. In TCM, you check phlegm colour, sweating, tongue coating, and pulse first — giving \"remove heat\" herbs to a Cold-syndrome patient would worsen their condition!",
          "hook": "Heat = Yellow thick phlegm + Sweating + Rapid pulse. Cold = Clear thin phlegm + NO sweating + Tight pulse."
        },
        "slideImage": {
          "src": "./assets/figures/l5-07-tcm-syndrome-differentiation.jpg",
          "caption": "Rev. Slide 21 — Same Disease, Different Treatment (同病異治)"
        }
      },
      {
        "id": "c-l5-3",
        "title": "CM–WM Collaboration & Herb–Drug Safety",
        "slide": "Rev. S23",
        "pastPaper": "25/26 Q3, Q7, Q9",
        "core": "Integrating CM + WM aims for 1 + 1 > 2 synergy, while actively preventing dangerous herb–drug interactions.",
        "bullets": [
          "4 collaboration goals: <span class=\"cloze-term\">Complementary treatment</span>, <span class=\"cloze-term\">Maximize effectiveness</span>, <span class=\"cloze-term\">Reduce side effects</span>, <span class=\"cloze-term\">Avoid CM–WM drug interaction</span>.",
          "Exam Trap: <span class=\"cloze-term\">AVOID blood-circulation-promoting Chinese herbs</span> in patients taking <span class=\"cloze-term\">Western anticoagulants</span> (bleeding risk). <button type=\"button\" class=\"eg-trigger\" data-eg=\"cmwm\" aria-expanded=\"false\">eg</button>"
        ],
        "context": {
          "why": "Safe integration examples from 25/26 Q9: acupuncture & CM exercise for stroke recovery, and qi supplements for cancer fatigue or low immunity ARE acceptable. Combining blood-thinning/blood-invigorating herbs with warfarin/anticoagulants causes dangerous haemorrhage.",
          "hook": "Blood-moving herbs + Anticoagulants = Bleeding trap (NEVER combine!)."
        },
        "slideImage": {
          "src": "./assets/figures/l5-08-cm-wm-collaboration-herb-drug-safety.jpg",
          "caption": "Rev. Slide 22 — Different Disease, Same Treatment (異病同治)"
        }
      },
      {
        "id": "c-l5-4",
        "title": "Medication Errors: Definition, 5 Rights & HK Traps",
        "slide": "Rev. S24",
        "pastPaper": "25/26 Q10, Q18, Q34, Q38",
        "core": "A medication error is ANY preventable event leading to inappropriate use or harm — whether by staff, patient, or consumer.",
        "bullets": [
          "Definition: any <span class=\"cloze-term\">preventable event</span> causing inappropriate medication use or harm while under control of <span class=\"cloze-term\">healthcare professional, patient, or consumer</span>.",
          "Scale of harm (US): <span class=\"cloze-term\">1.5 million</span> harmed/yr · <span class=\"cloze-term\">$3.5 billion</span> extra hospital cost/yr · <span class=\"cloze-term\">1 error/patient/day</span>.",
          "<span class=\"cloze-term\">Five Rights</span>: Right <span class=\"cloze-term\">Patient, Drug, Dose, Route, Time</span>.",
          "HK top drug-allergy error culprits: <span class=\"cloze-term\">Penicillin &amp; eye drops</span> · <span class=\"cloze-term\">Automation</span> reduces errors (LEAST likely cause)."
        ],
        "context": {
          "why": "Notice the definition includes errors made by the patient/consumer at home (not just doctors/nurses in hospital!). And if a patient reports a drug allergy before taking a pill (25/26 Q38), withhold it, alert the prescribing doctor immediately, AND document it in the EHR.",
          "hook": "5 Rights = P-D-D-R-T (Patient, Drug, Dose, Route, Time). HK allergy pair = Penicillin + Eye drops."
        }
      }
    ],
    "beyondCards": [
      {
        "id": "b-l5-cmhk",
        "beyond": true,
        "title": "HK Chinese Medicine Ecosystem & Facilities",
        "slide": "Beyond Rev · L5 Lecture",
        "core": "Hong Kong developed CM across 3 pillars (education, regulation, public clinical integration), anchored by 18 CMCTRs and the new Tseung Kwan O CM Hospital.",
        "bullets": [
          "<strong>3 Pillars:</strong> Undergraduate training (<span class=\"cloze-term\">CUHK / HKU / HKBU</span>), statutory regulation (<span class=\"cloze-term\">Chinese Medicine Council of HK</span>), and public clinical integration.",
          "<strong>18 CMCTRs:</strong> Tripartite collaboration between <span class=\"cloze-term\">Hospital Authority, local universities, and NGOs</span>.",
          "<strong>Chinese Medicine Hospital:</strong> Located in <span class=\"cloze-term\">Tseung Kwan O</span>, operated by <span class=\"cloze-term\">HKBU</span> (opening Dec 2025) — predominantly CM collaborating with WM for clinical care, training, and research."
        ],
        "context": {
          "why": "Rev. S21–S23 focus on TCM syndrome differentiation and herb–drug safety, while L5 devoted a whole lecture to HK’s CM accreditation and public hospital infrastructure.",
          "hook": "<strong>18 districts = 18 CMCTRs</strong> (HA + Uni + NGO); <strong>TKO CM Hospital = HKBU</strong>."
        }
      },
      {
        "id": "b-l5-mederr",
        "beyond": true,
        "title": "Medication Error Stages & Root Causes (LASA / Automation)",
        "slide": "Beyond Rev · 25/26 Exam Gap",
        "pastPaper": "25/26 Q34",
        "core": "Errors occur across 4 stages (prescribing, dispensing, administration, monitoring) — driven by human/system flaws like LASA and stress, NOT automation.",
        "bullets": [
          "<strong>4 Error Stages:</strong> <span class=\"cloze-term\">Prescription → Dispensation → Administration → Monitoring</span> errors.",
          "<strong>Common Causes:</strong> Illegible handwriting, inappropriate abbreviations, <span class=\"cloze-term\">LASA</span> names/packaging (fix: <span class=\"cloze-term\">TALL man lettering</span>), and poor environment/stress.",
          "<strong>25/26 Trap:</strong> <span class=\"cloze-term\">Automation</span> (e.g., e-prescribing, barcode scanning) is the <span class=\"cloze-term\">LEAST likely cause</span> of medication errors — it is a safeguard."
        ],
        "context": {
          "why": "Rev. S24 only prints the NCC MERP definition, 5 Rights, and Penicillin/eye-drop allergy errors, yet 25/26 Q34 directly tested causes of medication errors (with Automation as the correct \"LEAST likely\" answer).",
          "hook": "<strong>P–D–A–M</strong> (Prescribe → Dispense → Administer → Monitor). Automation = <strong>Safety net</strong>, not error cause."
        }
      },
      {
        "id": "b-l5-transition-hk",
        "beyond": true,
        "title": "Care Transition Axes & HK Community Follow-Up Programs",
        "slide": "L5 Extended",
        "core": "Care transitions occur across 4 clinical axes (high-risk for patient safety) and rely on HK community follow-up programs plus medication reconciliation.",
        "bullets": [
          "<strong>4 Transition Axes:</strong> <span class=\"cloze-term\">Within settings</span> (ICU → ward), <span class=\"cloze-term\">Between settings</span> (hospital → sub-acute), <span class=\"cloze-term\">Across health states</span> (curative → palliative), <span class=\"cloze-term\">Between providers</span> (generalist → specialist).",
          "<strong>HK Community Follow-Up:</strong> Discharge support/home support teams, <span class=\"cloze-term\">Jockey Club Empowerment-based Transitional Care Project</span>, <span class=\"cloze-term\">HA-Go &amp; Telehealth</span>, and <span class=\"cloze-term\">Community Care Service Voucher Scheme</span>.",
          "<strong>2021–24 CM Policy Milestones:</strong> <span class=\"cloze-term\">30% increase</span> in subsidised CM outpatient quotas, CM right to <span class=\"cloze-term\">prescribe diagnostic imaging &amp; lab tests</span>, and deeper GBA collaboration."
        ],
        "context": {
          "why": "Rev. S20 lists the 4 broad transition strategies; L5 specifies the exact 4 transition axes, HK community schemes, and 2021–24 Policy Address CM expansions. Also note the classic lethal drug-route error: administering <strong>Vincristine intrathecally instead of intravenously</strong>.",
          "hook": "<strong>Within / Between / Across / Providers</strong> — and <strong>Vincristine = IV ONLY (never intrathecal)</strong>."
        }
      }
    ],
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
    "short": "L6",
    "shortTitle": "Asepsis & Infection",
    "title": "Aseptic Technique & Hand Hygiene",
    "slides": "Rev. Slides 25–26",
    "weight": "12%",
    "summary": "WHO 5 Moments → Most Missed Areas & Nail Rules → ANTT Wound Dressing & Gloves",
    "flow": [
      "WHO 5 Moments",
      "Most Missed Areas & Nail Rules",
      "ANTT Wound Dressing & Gloves"
    ],
    "labId": "asepsis",
    "labLabel": "WHO 5 Moments & Sterile Pack Lab",
    "cards": [
      {
        "id": "c-l6-1",
        "title": "WHO \"My Five Moments for Hand Hygiene\"",
        "slide": "Rev. S25",
        "pastPaper": "25/26 Q31",
        "core": "2 BEFOREs protect the patient; 3 AFTERs protect you and the wider ward environment.",
        "bullets": [
          "<strong>1.</strong> <span class=\"cloze-term\">Before</span> touching a patient.",
          "<strong>2.</strong> <span class=\"cloze-term\">Before</span> a clean / aseptic procedure.",
          "<strong>3.</strong> <span class=\"cloze-term\">After</span> body fluid exposure risk.",
          "<strong>4.</strong> <span class=\"cloze-term\">After</span> touching a patient.",
          "<strong>5.</strong> <span class=\"cloze-term\">After</span> touching patient surroundings."
        ],
        "context": {
          "why": "Think spatially: the dotted box around the bed is the \"Patient Zone\". You clean hands when entering (1), before touching an open/sterile site (2), after fluid risk (3), leaving the patient (4), or leaving the bedside table/rail (5). \"Before touching body fluid\" is a famous exam distractor (25/26 Q31)!",
          "hook": "2 Befores (Patient, Clean procedure) + 3 Afters (Body fluid, Patient, Surroundings). NEVER \"before body fluid\"!"
        },
        "slideImage": {
          "src": "./assets/figures/l6-09-who-my-five-moments-for-hand-hygiene.jpg",
          "caption": "Rev. Slide 25 — WHO My Five Moments for Hand Hygiene"
        }
      },
      {
        "id": "c-l6-2",
        "title": "Missed Hand Areas, Nails, ANTT & Gloves",
        "slide": "Rev. S26",
        "pastPaper": "25/26 Q19, Q26, Q36",
        "core": "Fingertips are missed most often; nails must be natural & < 0.5 cm; ANTT relies on sterile forceps & strict sterile-field borders.",
        "bullets": [
          "Most frequently missed area: <span class=\"cloze-term\">fingertips</span> (plus back of thumb &amp; web spaces).",
          "<span class=\"cloze-term\">NO artificial nails/extenders</span>; keep natural nail tips <span class=\"cloze-term\">&lt; 0.5 cm</span>; remove rings, watch &amp; bracelets.",
          "<span class=\"cloze-term\">ANTT wound dressing</span>: use <span class=\"cloze-term\">sterile forceps</span> (no direct touch); outer <span class=\"cloze-term\">1-inch</span> border is contaminated; clean least-to-most contaminated (1 swab/stroke). <button type=\"button\" class=\"eg-trigger\" data-eg=\"antt\" aria-expanded=\"false\">eg</button>",
          "<span class=\"cloze-term\">Gloves</span>: based on <span class=\"cloze-term\">standard &amp; contact precautions</span>; hand rub is STILL mandatory after removal."
        ],
        "context": {
          "why": "Look at the dark shaded zones on the Damani diagram: people rub their palms well but forget the very tips of their fingers and thumbs. For ANTT, touching sterile gauze with non-sterile clean gloves or touching the outer 1-inch margin breaks sterility.",
          "hook": "Fingertips = #1 missed · Nails < 0.5 cm · Sterile border = 1 inch · Forceps = No-Touch."
        },
        "slideImage": {
          "src": "./assets/figures/l6-10-missed-hand-areas-nails-antt-gloves.jpg",
          "caption": "Rev. Slide 26 — Parts of hands most frequently missed"
        }
      }
    ],
    "beyondCards": [
      {
        "id": "b-l6-asepsis",
        "beyond": true,
        "title": "Transmission Modes & Medical vs. Surgical Asepsis",
        "slide": "Beyond Rev · L6 Lecture",
        "core": "Asepsis means free of pathogens; sterility means free of ALL microorganisms — and surgical asepsis aims for complete elimination.",
        "bullets": [
          "<strong>3 Transmission Modes:</strong> <span class=\"cloze-term\">Airborne</span>, <span class=\"cloze-term\">Droplet</span>, and <span class=\"cloze-term\">Contact</span>.",
          "<strong>Asepsis vs. Sterility:</strong> <span class=\"cloze-term\">Asepsis</span> = absence of pathogens (disease-causing microbes); <span class=\"cloze-term\">Sterility</span> = complete elimination of <span class=\"cloze-term\">ALL microorganisms</span>.",
          "<strong>Medical vs. Surgical Asepsis:</strong> <span class=\"cloze-term\">Medical asepsis</span> reduces number &amp; transmission risk; <span class=\"cloze-term\">Surgical asepsis</span> eliminates all microbes in an area for invasive procedures."
        ],
        "context": {
          "why": "Rev. S25–S26 cover hand hygiene and ANTT briefly, but L6 defines these foundational microbiology distinctions that frequently show up as 1-word swap distractors.",
          "hook": "<strong>Medical = Minimize</strong> (clean technique); <strong>Surgical = Sterile</strong> (zero microbes)."
        }
      },
      {
        "id": "b-l6-sterile",
        "beyond": true,
        "title": "Sterile Field Setup & ANTT Wound Dressing Rules",
        "slide": "Beyond Rev · L6 Lecture",
        "core": "Open the farthest flap first, treat the outer 1-inch border and anything below waist as contaminated, and clean wounds from least to most contaminated.",
        "bullets": [
          "<strong>Opening Sterile Pack:</strong> Lift <span class=\"cloze-term\">distal flap away from you FIRST</span> → left &amp; right flaps → near flap last (never reach over sterile field).",
          "<strong>Sterile Field Numbers:</strong> Outer <span class=\"cloze-term\">1-inch border</span> is contaminated; hold items <span class=\"cloze-term\">above waist</span>; drop sterile items from <span class=\"cloze-term\">6 inches</span>; pour solution slowly from <span class=\"cloze-term\">10–15 cm</span>.",
          "<strong>ANTT Cleaning:</strong> Clean <span class=\"cloze-term\">least → most contaminated</span> (top-to-bottom / centre-to-outside), <span class=\"cloze-term\">1 swab per stroke</span>, keep <span class=\"cloze-term\">forceps tips downward</span>."
        ],
        "context": {
          "why": "These exact practical lab numbers (1-inch border, 6-inch drop, 10–15 cm pour, distal flap first) are classic procedural MCQs from L6 & the Wound Dressing Lab.",
          "hook": "<strong>Away → Sides → Towards you</strong> (so your sleeve never crosses the sterile centre). <strong>Uncertain = Contaminated</strong>."
        }
      }
    ],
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
    "short": "L7",
    "shortTitle": "CPR & AED",
    "title": "Basic Life Support: Adult CPR",
    "slides": "Rev. Slides 27–30",
    "weight": "9%",
    "summary": "Safety & ≤10s Check → 5–6 cm @ 100–120/min → 30:2, AED & Special Cases",
    "flow": [
      "Safety & ≤10s Check",
      "5–6 cm @ 100–120/min",
      "30:2, AED & Special Cases"
    ],
    "labId": "cpr",
    "labLabel": "CPR Metronome & AED Trainer",
    "cards": [
      {
        "id": "c-l7-1",
        "title": "Recognition: Scene Safety & Responsiveness",
        "slide": "Rev. S27",
        "pastPaper": "25/26 Q16",
        "core": "Before touching any collapsed victim, ALWAYS verify the scene is safe — you can’t save anyone if you become casualty #2.",
        "bullets": [
          "<span class=\"cloze-term\">Verify scene safety FIRST</span> (traffic, electricity, falling masonry, toxic chemicals/gases).",
          "Move the victim <span class=\"cloze-term\">only if absolutely necessary</span>.",
          "Check responsiveness: <span class=\"cloze-term\">tap victim’s shoulder</span> and shout <span class=\"cloze-term\">\"Are you alright?\"</span> on <span class=\"cloze-term\">both sides of the ears</span>. <button type=\"button\" class=\"eg-trigger\" data-eg=\"cpr_assess\" aria-expanded=\"false\">eg</button>"
        ],
        "context": {
          "why": "In 25/26 Q16, a 40-year-old man collapses and is unresponsive — students rushed to pick \"Start chest compressions\" or \"Check carotid pulse\", forgetting that Step 0 is ALWAYS verifying scene safety!",
          "hook": "D-R-A-B-C: Danger (scene safety) ALWAYS comes before Response, Airway, Breathing, and Compressions."
        }
      },
      {
        "id": "c-l7-2",
        "title": "High-Quality Chest Compression Numbers & Posture",
        "slide": "Rev. S28–S29",
        "pastPaper": "25/26 Q14",
        "core": "Push fast (100–120/min), push hard (5–6 cm / 2–2.4 in), arms straight vertically, full chest recoil, minimal pauses.",
        "bullets": [
          "Rate: <span class=\"cloze-term\">100–120 compressions/min</span>.",
          "Depth: <span class=\"cloze-term\">at least 2 inches (5 cm)</span> but <span class=\"cloze-term\">not more than 2.4 inches (6 cm)</span>.",
          "Hand posture: <span class=\"cloze-term\">heel of hands</span> on sternum, <span class=\"cloze-term\">interlock fingers</span> (fingers off chest wall), <span class=\"cloze-term\">arms straight</span> vertical pressure.",
          "Keep hands on sternum during upstroke, allow <span class=\"cloze-term\">full chest recoil</span>, and <span class=\"cloze-term\">minimize interruptions</span>. <button type=\"button\" class=\"eg-trigger\" data-eg=\"cpr\" aria-expanded=\"false\">eg</button>"
        ],
        "context": {
          "why": "Why does full chest recoil matter? Leaning on the chest prevents the heart chambers from refilling with venous blood between beats, dropping cardiac output. And watch the upper depth limit: 25/26 Q14 used \"2–2.8 inches\" as the wrong EXCEPT option!",
          "hook": "100–120/min · 5–6 cm (2–2.4 in, NOT 2.8!) · Heel only, fingers up, full recoil."
        },
        "slideImage": {
          "src": "./assets/figures/l7-11-high-quality-chest-compression-numbers-p.jpg",
          "caption": "Rev. Slide 29 — Proper Hand Position & Vertical Arm Posture"
        }
      },
      {
        "id": "c-l7-3",
        "title": "30:2 Cycle & Two-Rescuer Role Switch",
        "slide": "Rev. S30",
        "pastPaper": "25/26 Q37",
        "core": "Deliver 30 compressions to 2 rescue breaths; switch compressors every 5 cycles (~2 minutes) before fatigue sets in.",
        "bullets": [
          "Compression–ventilation ratio: <span class=\"cloze-term\">30 compressions : 2 ventilations</span>.",
          "After 30 compressions, open airway again and deliver <span class=\"cloze-term\">2 rescue breaths</span>.",
          "Two-rescuer switch: swap roles <span class=\"cloze-term\">after 5 cycles</span> (~2 min) — do NOT wait until someone feels tired. <button type=\"button\" class=\"eg-trigger\" data-eg=\"cpr_2rescuer\" aria-expanded=\"false\">eg</button>"
        ],
        "context": {
          "why": "Rescuer fatigue degrades compression depth within 2 minutes even before the rescuer consciously feels tired — which is why 25/26 Q37 tests switching every 5 cycles rather than \"after one is tired\".",
          "hook": "30:2 per cycle · Switch every 5 cycles (≈ 2 minutes)."
        },
        "slideImage": {
          "src": "./assets/figures/l7-12-30-2-cycle-two-rescuer-role-switch.jpg",
          "caption": "Rev. Slide 30 — 30 Compressions to 2 Rescue Breaths Cycle"
        }
      }
    ],
    "beyondCards": [
      {
        "id": "b-l7-stats",
        "beyond": true,
        "title": "CPR Statistics, Survival Decline & C-A-B Sequence",
        "slide": "Beyond Rev · L7 S3–S7",
        "core": "Sudden cardiac arrest is most commonly caused by myocardial infarction or electrical disturbances; without CPR and defibrillation, VF survival drops 10% every minute.",
        "bullets": [
          "<strong>Survival Impact:</strong> Bystander-witnessed arrest with CPR → <span class=\"cloze-term\">13.0%</span> survival to hospital discharge (unwitnessed: <span class=\"cloze-term\">7.6%</span>); early CPR (<span class=\"cloze-term\">1–2 min</span>) + prompt defibrillation → <span class=\"cloze-term\">&gt; 60%</span> survival.",
          "<strong>Time-Critical Decay:</strong> Without bystander CPR &amp; defibrillation, survival from <span class=\"cloze-term\">ventricular fibrillation (VF)</span> declines by <span class=\"cloze-term\">10% per minute</span>.",
          "<strong>C-A-B Sequence:</strong> <span class=\"cloze-term\">Compressions</span> (artificial circulation to myocardium &amp; brain) → <span class=\"cloze-term\">Airway</span> (maintain patent airway) → <span class=\"cloze-term\">Breathing</span> (artificial ventilation).",
          "<strong>BLS Equipment:</strong> Supportive care using little or no equipment — a <span class=\"cloze-term\">protective barrier device</span> and an <span class=\"cloze-term\">AED</span>."
        ],
        "context": {
          "why": "Every minute without perfusion accelerates hypoxic brain injury; starting chest compressions first (C-A-B rather than A-B-C) minimizes delay to coronary and cerebral blood flow.",
          "hook": "<strong>10%/min VF drop</strong> · Early CPR + AED → <strong>&gt; 60% survival</strong> · Always <strong>C-A-B</strong>."
        }
      },
      {
        "id": "b-l7-assess",
        "beyond": true,
        "title": "999 Activation, Simultaneous Pulse/Breathing Check & Positioning",
        "slide": "Beyond Rev · L7 S8–S13",
        "core": "Direct bystanders to call 999 and bring an AED, check breathing and unilateral carotid pulse simultaneously in ≤ 10 seconds, and position supine on a firm surface.",
        "bullets": [
          "<strong>Responsive vs Unresponsive:</strong> If responsive → check injuries, reassess, call <span class=\"cloze-term\">999</span>. If unresponsive → shout for help, ask bystanders about <span class=\"cloze-term\">head/neck/back injury</span>, direct someone to <span class=\"cloze-term\">call 999, fetch an AED, and return</span> (if alone: call 999 on mobile &amp; get AED if available).",
          "<strong>Simultaneous Check (&le; 10 s):</strong> Watch chest rise/fall (<span class=\"cloze-term\">gasping is NOT normal breathing</span>) while feeling the <span class=\"cloze-term\">carotid pulse</span> (groove between trachea and lateral neck muscles). <span class=\"cloze-term\">NEVER palpate bilateral carotid pulses simultaneously</span>; if no definite pulse within 10 s → start compressions.",
          "<strong>Positioning &amp; Surface:</strong> Place <span class=\"cloze-term\">supine on a firm surface</span>; kneel beside chest; if injury suspected, turn head, neck, and back <span class=\"cloze-term\">as a unit</span>.",
          "<strong>In-Hospital Adjustment:</strong> Insert a <span class=\"cloze-term\">backboard (cardiac board)</span> and <span class=\"cloze-term\">deflate air-filled mattresses</span> before compressing."
        ],
        "context": {
          "why": "Bilateral carotid palpation risks reducing cerebral blood flow or triggering a vagal reflex. Soft beds absorb compression force — deflating air mattresses and sliding a cardiac board ensures the 5–6 cm depth actually compresses the heart.",
          "hook": "<strong>&le; 10 s</strong> breathing + <strong>ONE-sided</strong> carotid check · Gasping = arrest · Firm surface / deflate air mattress."
        }
      },
      {
        "id": "b-l7-airway",
        "beyond": true,
        "title": "Airway Opening, Barrier Masks & Rescue Breathing",
        "slide": "Beyond Rev · L7 S17–S24, S38–S40",
        "core": "Use head-tilt chin-lift normally (jaw-thrust for suspected C-spine trauma), deliver 1-second breaths (500–600 mL) avoiding over-ventilation, and give breaths only (1 every 6 s) in respiratory arrest.",
        "bullets": [
          "<strong>Airway Maneuver:</strong> <span class=\"cloze-term\">Head-tilt chin-lift</span> normally (lifts tongue off posterior throat); <span class=\"cloze-term\">Jaw-thrust</span> for suspected <span class=\"cloze-term\">cervical spine injury</span> (lift lower jaw angles forward without moving neck; retract lower lip with thumb if closed).",
          "<strong>Barrier Mask Techniques:</strong> Align mask via <span class=\"cloze-term\">bridge of nose</span> — 1-rescuer <span class=\"cloze-term\">Lateral</span>, 2-rescuer <span class=\"cloze-term\">Cephalic</span>, or Bag-Mask <span class=\"cloze-term\">E-C clamp</span> (3 fingers \"E\" lift jaw; thumb + index \"C\" seal mask). <button type=\"button\" class=\"eg-trigger\" data-eg=\"cpr_masks\" aria-expanded=\"false\">eg</button>",
          "<strong>Breath Delivery &amp; No Chest Rise:</strong> Give steadily over <span class=\"cloze-term\">1 second</span> (<span class=\"cloze-term\">500–600 mL</span>, visible chest rise); avoid excessive ventilation (inhibits venous return &amp; drops coronary perfusion). If 1st breath fails to raise chest → reopen airway &amp; give 2nd breath; if still no rise → suspect obstruction (<span class=\"cloze-term\">never attempt &gt; 2 breaths</span> before resuming compressions).",
          "<strong>Respiratory Arrest (Pulse +, No Breathing):</strong> Give <span class=\"cloze-term\">10 breaths/min (1 every 6 s)</span>, <span class=\"cloze-term\">NO compressions</span>; O2 must be supplied within <span class=\"cloze-term\">4–6 min</span> to prevent biological death; recheck pulse <span class=\"cloze-term\">&le; 10 s every 2 min</span>."
        ],
        "context": {
          "why": "Over-ventilating spikes intrathoracic pressure, blocking venous return to the right heart and starving the coronary arteries. In respiratory arrest (pulse present!), compressions are NOT indicated — rescue breaths alone at 1 every 6 seconds.",
          "hook": "<strong>1 s / 500–600 mL</strong> · Max <strong>2 breath tries</strong> · Pulse + = <strong>1 breath / 6 s (no compressions)</strong> · Neck trauma = <strong>Jaw-thrust</strong>."
        }
      },
      {
        "id": "b-l7-aed",
        "beyond": true,
        "title": "Automated External Defibrillator (AED) Operation & Pad Placement",
        "slide": "Beyond Rev · L7 S26–S31",
        "core": "Every minute without restoring a normal rhythm drops survival by 7–10%: bare and dry the chest, place age-appropriate pads, clear everyone during analysis and shock, and immediately resume CPR for 2 minutes.",
        "bullets": [
          "<strong>Setup Steps:</strong> Turn on AED &amp; follow voice prompts → remove all chest clothing → <span class=\"cloze-term\">wipe chest dry</span> if wet → peel &amp; attach pads → plug in connector if needed.",
          "<strong>Pad Placement:</strong> <span class=\"cloze-term\">Adults &amp; children &ge; 8 yrs</span>: adult pads — below <span class=\"cloze-term\">right collarbone</span> &amp; below/lateral to <span class=\"cloze-term\">left nipple</span>. <span class=\"cloze-term\">Children 1–8 yrs</span>: child pads (or child key/switch) in adult sites; if only adult pads exist → <span class=\"cloze-term\">anterior–posterior</span> (center of chest + center of back). <button type=\"button\" class=\"eg-trigger\" data-eg=\"cpr_aed\" aria-expanded=\"false\">eg</button>",
          "<strong>Analyze &amp; Shock Safety:</strong> Ensure <span class=\"cloze-term\">NO ONE touches the victim</span> during analysis. If shock advised → shout <span class=\"cloze-term\">\"stay clear\"</span> while <span class=\"cloze-term\">spreading both arms out</span> → press Shock button.",
          "<strong>Post-Shock Action:</strong> <span class=\"cloze-term\">Immediately resume CPR for 2 minutes</span> (until the AED prompts for the next rhythm check). If no shock is advised, resume CPR immediately."
        ],
        "context": {
          "why": "Touching the victim during rhythm analysis creates motion artifacts that fool the AED, and touching during shock endangers rescuers. Never pause after a shock to feel for a pulse — immediately resume compressions for 2 minutes so the stunned myocardium gets perfused.",
          "hook": "<strong>Dry chest → Pads (&ge;8y adult / 1–8y A-P if adult pads) → Hands off analyze → \"Stay clear!\" → Shock → 2 min CPR immediately</strong>."
        }
      },
      {
        "id": "b-l7-eval",
        "beyond": true,
        "title": "Evaluation, Stopping Criteria, Recovery Position & EMS Report",
        "slide": "Beyond Rev · L7 S32–S35",
        "core": "Recheck breathing and pulse simultaneously (5–10 s) after 5 cycles, stop CPR only for EMS takeover or signs of waking up, and roll breathing pulse-positive victims TOWARDS you into recovery position.",
        "bullets": [
          "<strong>When to Reassess &amp; Stop:</strong> Check breathing + pulse <span class=\"cloze-term\">simultaneously in 5–10 s after 5 cycles</span> of 30:2. Do <span class=\"cloze-term\">NOT interrupt CPR</span> until <span class=\"cloze-term\">EMS providers take over</span> OR the victim <span class=\"cloze-term\">wakes up</span> (moves, opens eyes, breathes normally).",
          "<strong>Recovery Position (Pulse + Normal Breathing):</strong> Roll the victim <span class=\"cloze-term\">TOWARDS you</span> (for control &amp; safety) to maintain a patent airway and reduce <span class=\"cloze-term\">airway obstruction</span> &amp; <span class=\"cloze-term\">aspiration</span>.",
          "<strong>Ongoing Monitoring:</strong> Continuously assess <span class=\"cloze-term\">level of consciousness</span>, <span class=\"cloze-term\">pulse rate &amp; rhythm</span>, and <span class=\"cloze-term\">respiration &amp; rhythm</span>.",
          "<strong>EMS Handover Report:</strong> Document time, location, witness/mechanism, injuries (head/neck/back), CAB findings, C:V ratio &amp; duration, response (convulsion/vomiting), post-CPR vitals, and recovery position."
        ],
        "context": {
          "why": "An unresponsive victim who IS breathing normally with a pulse should NEVER receive chest compressions — place them in the recovery position so the tongue does not fall back and secretions drain outward.",
          "hook": "<strong>Stop CPR only for EMS or waking up</strong> · <strong>Pulse + Breathing = Roll TOWARDS you</strong>."
        }
      },
      {
        "id": "b-l7-special",
        "beyond": true,
        "title": "Two-Rescuer Roles & Drowning Cardiac Arrest",
        "slide": "Beyond Rev · L7 S37, S41",
        "core": "In two-rescuer CPR, Rescuer 1 compresses at the side while Rescuer 2 manages airway/pulse/breaths at the head; in drowning arrest, a lone rescuer gives 5 cycles of CPR BEFORE leaving to call 999.",
        "bullets": [
          "<strong>Two-Rescuer Division:</strong> <span class=\"cloze-term\">1st rescuer</span> at victim’s side (compressions); <span class=\"cloze-term\">2nd rescuer</span> at victim’s head (open airway, monitor carotid pulse, rescue breaths). Maintain <span class=\"cloze-term\">30:2</span> and switch every <span class=\"cloze-term\">2 min / 5 cycles</span> with minimal delay.",
          "<strong>Drowning — Immediate CPR:</strong> Begin CPR as soon as an unresponsive submersion victim is removed from the water; provide <span class=\"cloze-term\">supplemental O2</span> if available.",
          "<strong>Drowning — Lone Rescuer Rule:</strong> Give <span class=\"cloze-term\">5 cycles of CPR BEFORE leaving</span> the victim to call 999 (hypoxic arrest needs immediate oxygenation first!).",
          "<strong>In-Water Breaths:</strong> <span class=\"cloze-term\">Trained rescuers</span> may provide in-water rescue breathing to an unresponsive drowning victim if safe."
        ],
        "context": {
          "why": "Standard adult sudden cardiac arrest is usually cardiac (VF → call 999 + AED first), whereas drowning causes asphyxial/hypoxic arrest — delivering 5 cycles of CPR + breaths immediately reverses hypoxia before leaving to summon EMS.",
          "hook": "<strong>Drowning lone rescuer = 5 cycles FIRST, then call 999</strong> (opposite of standard witnessed adult collapse!)."
        }
      },
      {
        "id": "b-l7-comp",
        "beyond": true,
        "title": "CPR Complications & Rescuer Safety",
        "slide": "Beyond Rev · L7 S42–S44",
        "core": "Never stop CPR if ribs fracture — simply reassess hand position and depth; prevent gastric inflation by ventilating slowly with a properly opened airway; HIV/HBV transmission has never been documented from mouth-to-mouth.",
        "bullets": [
          "<strong>Chest Compression Complications:</strong> <span class=\"cloze-term\">Rib fractures</span>, sternal injury, lung contusion, liver/spleen laceration, pneumothorax, haemothorax. <span class=\"cloze-term\">If ribs fracture → DO NOT stop CPR</span>; reassess hand position &amp; compression depth and continue.",
          "<strong>Gastric Inflation:</strong> Caused by giving breaths <span class=\"cloze-term\">too quickly or forcefully</span> → air enters stomach → <span class=\"cloze-term\">regurgitation, aspiration, or pneumonia</span>. Prevent via proper airway opening + <span class=\"cloze-term\">slow ventilations (1 s)</span>.",
          "<strong>Rescuer Infection Risks:</strong> Use <span class=\"cloze-term\">Standard Precautions + PPE</span> (<span class=\"cloze-term\">SARS coronavirus</span> transmission occurred during CPR). Small risk with blood/body fluids if mouth or hand cuts exist.",
          "<strong>HIV &amp; Hepatitis B:</strong> Transmission of <span class=\"cloze-term\">HIV or Hepatitis B virus (HBV)</span> has <span class=\"cloze-term\">NEVER been documented</span> during mouth-to-mouth resuscitation."
        ],
        "context": {
          "why": "Students often panic when a question mentions a rib cracking mid-CPR — a broken rib is survivable, stopping circulation is fatal. Similarly, slow 1-second breaths keep airway pressure below lower esophageal sphincter opening pressure, preventing gastric inflation.",
          "hook": "<strong>Rib crack = Keep going (recheck hand/depth)</strong> · <strong>Fast breaths = Gastric inflation</strong> · <strong>HIV/HBV = Never documented</strong>."
        }
      }
    ],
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
    "short": "L8",
    "shortTitle": "Allied Health",
    "title": "Biomedical Science & Allied Health Pros",
    "slides": "Rev. Slides 31–38",
    "weight": "15%",
    "summary": "Biomedical Scientists → Physiotherapy → Occupational Therapy → Dietitian → Medical Social Worker",
    "flow": [
      "Biomedical Scientists",
      "Physiotherapy",
      "Occupational Therapy",
      "Dietitian",
      "Medical Social Worker"
    ],
    "labId": "medline",
    "labLabel": "Allied Health Referral Triage",
    "cards": [
      {
        "id": "c-l8-1",
        "title": "Biomedical Scientists: Bench to Bedside",
        "slide": "Rev. S31–S32",
        "core": "Translate disease mechanisms into advanced therapies (CAR-T, gene therapy) through strict QC, ethics, and long-term monitoring.",
        "bullets": [
          "4 innovation stages: <span class=\"cloze-term\">Innovation → Engineering → Experimentation → Translation</span>.",
          "Flagship advanced therapies: <span class=\"cloze-term\">CAR-T</span> and <span class=\"cloze-term\">gene therapy</span> (require close teamwork across researchers, clinicians, lab pros &amp; geneticists).",
          "Essential safeguards: <span class=\"cloze-term\">rigorous testing, quality control, ethical considerations, and long-term patient monitoring</span>."
        ],
        "context": {
          "why": "Collaboration among scientists is \"more than dividing the work\" — developing a therapy like CAR-T cells or nucleic acid nanoworms requires continuous bench-to-bedside feedback between lab scientists, geneticists, and ward clinicians.",
          "hook": "CAR-T + Gene Therapy = Biomedical Science + Clinicians + Lab + Geneticists + Strict QC/Ethics."
        }
      },
      {
        "id": "c-l8-2",
        "title": "Physiotherapy: 3 Scopes & 5 Interventions",
        "slide": "Rev. S33",
        "pastPaper": "25/26 Q20",
        "core": "Develops, maintains & restores maximum movement and functional ability across MSK, cardiopulmonary, and neurological care.",
        "bullets": [
          "<strong>3 Scopes</strong>: <span class=\"cloze-term\">Musculoskeletal/Sports</span> (pain, healing, regain function), <span class=\"cloze-term\">Cardiopulmonary</span> (heart/lung function, exercise capacity), <span class=\"cloze-term\">Neurological</span> (enhance recovery, reduce complications).",
          "<strong>5 Major Interventions</strong>: <span class=\"cloze-term\">Electrotherapy</span>, <span class=\"cloze-term\">Manipulative Therapy</span>, <span class=\"cloze-term\">Therapeutic Exercises</span>, <span class=\"cloze-term\">Dry Needling</span>, <span class=\"cloze-term\">Consultation</span>. <button type=\"button\" class=\"eg-trigger\" data-eg=\"ptot\" aria-expanded=\"false\">eg</button>"
        ],
        "context": {
          "why": "Students often think physiotherapists only do sports massage! In hospitals, cardiopulmonary physios clear chest secretions and train exercise tolerance, while neuro physios retrain walking after stroke. They do NOT prescribe medication or perform surgery (25/26 Q20).",
          "hook": "3 Scopes (MSK, Cardio, Neuro) · 5 Tools (Electro, Manipulative, Exercise, Dry needling, Consult)."
        },
        "slideImage": {
          "src": "./assets/figures/l8-13-physiotherapy-3-scopes-5-interventions.jpg",
          "caption": "Rev. Slide 33 — Scope of Physiotherapy & 5 Major Interventions"
        }
      },
      {
        "id": "c-l8-3",
        "title": "Occupational Therapy: 5 Practice Domains",
        "slide": "Rev. S34",
        "pastPaper": "25/26 Q32, Q40",
        "core": "Enables meaningful everyday \"occupations\" across all ages — NOT limited to jobs, work injuries, or self-care!",
        "bullets": [
          "<span class=\"cloze-term\">Mental Health</span>: psycho-education, social/vocational skills, stress &amp; case management.",
          "<span class=\"cloze-term\">Physical Rehab</span>: orthopaedics, burns, pressure therapy, upper limb, ADL training.",
          "<span class=\"cloze-term\">Medical &amp; Geriatric</span>: stroke, dementia, Parkinson’s, assistive tech, reality orientation, fall prevention.",
          "<span class=\"cloze-term\">Work Rehab</span>: work assessment, work hardening, job analysis, ergonomics.",
          "<span class=\"cloze-term\">Child &amp; Adolescent</span>: autism, developmental disability, sensory integration, fine/gross motor, play."
        ],
        "context": {
          "why": "Last year asked TWO questions on OT (Q32 & Q40) targeting the exact same misconception: \"occupation\" does NOT mean employment or occupational diseases! It means any activity that occupies time and gives meaning/purpose to life (including play for kids, leisure, social participation, and ADLs).",
          "hook": "PT restores MOVEMENT; OT enables MEANINGFUL DAILY LIVING (from kids’ play to dementia reality orientation)."
        }
      },
      {
        "id": "c-l8-4",
        "title": "Dietitian: ABCDE Assessment & Nutrition Therapy",
        "slide": "Rev. S35–S36",
        "pastPaper": "25/26 Q17, Q22",
        "core": "Assesses nutrition via ABCDE and delivers food/tube/dietary counseling — NOT drugs like laxatives!",
        "bullets": [
          "<span class=\"cloze-term\">A — Anthropometry</span> &amp; function (e.g. <span class=\"cloze-term\">mid-upper arm circumference</span>).",
          "<span class=\"cloze-term\">B — Biochemistry</span> · <span class=\"cloze-term\">C — Clinical exam</span> · <span class=\"cloze-term\">D — Intake</span> (daily food diary, FFQ, 24-hour recall, I/O record) · <span class=\"cloze-term\">E — Environmental/Behavioral/Social</span>. <button type=\"button\" class=\"eg-trigger\" data-eg=\"abcde\" aria-expanded=\"false\">eg</button>",
          "<strong>Interventions</strong>: <span class=\"cloze-term\">Nutrition Prescription</span> (DM 1600kcal, low Na/K soft diet, DASH, Warfarin diet), <span class=\"cloze-term\">Nutrition Education</span> (lipid-lowering, low-purine), <span class=\"cloze-term\">Counseling</span> (motivational interviewing, goal setting).",
          "High-risk elderly community teams: <span class=\"cloze-term\">CGAT</span> &amp; <span class=\"cloze-term\">ICM</span>."
        ],
        "context": {
          "why": "Two classic 25/26 questions: Q22 asked for an anthropometric measurement (mid-upper arm circumference — physical body size, NOT serum albumin which is B-Biochemistry!). Q17 asked what is NOT a nutritional intervention (administering a laxative is pharmacology, whereas snacks, supplements, low-lipid diets, and tube feeding ARE nutritional).",
          "hook": "ABCDE = Anthropometry (body measurements), Biochemistry (labs), Clinical, Diet/Intake, Environment."
        }
      },
      {
        "id": "c-l8-5",
        "title": "Medical Social Worker (MSW) & Bereavement Timeline",
        "slide": "Rev. S37–S38",
        "core": "Handles psychosocial & safety risks (suicide/family violence), discharge mobilization, and structured 0 → 3 → 6 month bereavement care.",
        "bullets": [
          "<strong>Ward Flow</strong>: Admitted → <span class=\"cloze-term\">Psychosocial assessment</span> (contact main person) → <span class=\"cloze-term\">Risk assessment</span> (suicidal ideation, family violence) → <span class=\"cloze-term\">Emotional support/Counseling</span> (refer CP/PSY) → <span class=\"cloze-term\">Tangible services</span> (facilitate discharge).",
          "<strong>Bereavement Timeline</strong>: <span class=\"cloze-term\">Month 0</span> (Risk assessment) → <span class=\"cloze-term\">3rd Month</span> (Review &amp; intervention) → <span class=\"cloze-term\">6th Month</span> (Review, refer bereavement counseling / CP).",
          "<strong>HK Community Settings</strong>: Elderly (<span class=\"cloze-term\">DECC, NEC</span>), Rehab (<span class=\"cloze-term\">ICCMW</span>), Family (<span class=\"cloze-term\">IFSC</span>), School, Hospital (MSW)."
        ],
        "context": {
          "why": "Notice the exact bereavement checkpoints: immediately at Month 0 you screen risk; at 3 months you review and intervene; if grief remains complicated at 6 months you refer for specialist bereavement counseling or a Clinical Psychologist (CP).",
          "hook": "Bereavement = 0 (Risk) → 3 (Intervene) → 6 (Refer CP). HK Centres: DECC/NEC = Elderly · ICCMW = Mental Rehab · IFSC = Family."
        },
        "slideImage": {
          "src": "./assets/figures/l8-14-medical-social-worker-msw-bereavement-ti.jpg",
          "caption": "Rev. Slide 38 — MSW Bereavement Intervention Timeline (Month 0 → 3 → 6)"
        }
      }
    ],
    "beyondCards": [
      {
        "id": "b-l8-atp",
        "beyond": true,
        "title": "Advanced Therapy Products (ATPs) & HK Innovation Hub",
        "slide": "Beyond Rev · L8 Lecture",
        "core": "ATPs are engineered gene, cell, or tissue therapies regulated under strict GMP licensing, forming a core pillar of Hong Kong’s biomedical innovation hub.",
        "bullets": [
          "<strong>3 Main ATP Types:</strong> <span class=\"cloze-term\">Gene therapy</span>, <span class=\"cloze-term\">Somatic cell therapy</span>, and <span class=\"cloze-term\">Tissue-engineered products</span> (e.g., CRISPR-Cas9 gene editing).",
          "<strong>Regulation:</strong> Manufacturing requires a controlled <span class=\"cloze-term\">GMP (Good Manufacturing Practice)</span> environment and statutory license.",
          "<strong>HK Innovation Hub Pillars:</strong> <span class=\"cloze-term\">Genomics</span> (e.g., NIPT by Prof. Dennis Lo), <span class=\"cloze-term\">Precision medicine</span> (ATPs), and <span class=\"cloze-term\">Digital health</span>."
        ],
        "context": {
          "why": "Rev. S31–S32 introduce Biomedical Scientists broadly, while L8’s Advanced Therapy lecture specifically drilled the 3 ATP categories and GMP licensing.",
          "hook": "<strong>G–C–T = Gene, Cell, Tissue</strong> — all made under <strong>GMP</strong>."
        }
      },
      {
        "id": "b-l8-pt-direct",
        "beyond": true,
        "title": "Direct Access to Physiotherapy in Hong Kong",
        "slide": "Beyond Rev · L8 Lecture",
        "core": "Direct access lets patients see a physiotherapist without a doctor’s referral — Hong Kong introduced limited direct access in July 2025.",
        "bullets": [
          "<strong>Definition:</strong> <span class=\"cloze-term\">Direct access (self-referral)</span> allows patients to consult a physiotherapist without first obtaining a medical doctor’s referral.",
          "<strong>HK Update:</strong> Historically required a doctor’s referral (except emergencies); legislation passed <span class=\"cloze-term\">July 2025</span> introduced <span class=\"cloze-term\">limited direct access</span>.",
          "<strong>4 Key Benefits:</strong> <span class=\"cloze-term\">Timelier treatment</span>, <span class=\"cloze-term\">better patient outcomes</span>, <span class=\"cloze-term\">lower hospital burden</span>, and <span class=\"cloze-term\">reduced healthcare cost</span>."
        ],
        "context": {
          "why": "Rev. S33 covers PT’s 3 scopes and 5 interventions, while L8 Allied Health I highlighted HK’s landmark 2025 direct-access policy shift — a prime local-context MCQ target.",
          "hook": "<strong>Direct access = Skip the referral bottleneck</strong> → Faster care, better outcomes, lighter hospital load, lower cost."
        }
      },
      {
        "id": "b-l8-diet-msw",
        "beyond": true,
        "title": "Dietitian Tube/IV Feeding & MSW Registration / Ward Roles",
        "slide": "L8 Extended",
        "core": "Hospital dietitians manage oral, enteral (watch for refeeding syndrome), and parenteral nutrition, while MSWs renew registration annually and handle high-risk psychosocial care.",
        "bullets": [
          "<strong>Dietitian Hospital Journey:</strong> <span class=\"cloze-term\">Nutritional risk screening</span> → Medical referral → Assessment &amp; Diagnosis (ABCDE) → Intervention → Continuous follow-up.",
          "<strong>Enteral vs. Parenteral:</strong> <span class=\"cloze-term\">Enteral</span> (NG/ND/NJ/gastrostomy/jejunostomy — key hazard: <span class=\"cloze-term\">Refeeding syndrome</span>) vs. <span class=\"cloze-term\">Parenteral</span> (<span class=\"cloze-term\">TPN / PPN</span> + vitamins/minerals).",
          "<strong>MSW Registration &amp; Roles:</strong> Renewed <span class=\"cloze-term\">every year</span> with the <span class=\"cloze-term\">Social Workers Registration Board</span>; core ward work covers psychosocial &amp; <span class=\"cloze-term\">risk assessment</span> (suicidal ideation, family violence), counselling, tangible aid, and discharge planning."
        ],
        "context": {
          "why": "Key L8 Dietetics and Medical Social Work principles tested alongside interprofessional roles.",
          "hook": "<strong>Enteral = gut (watch Refeeding!)</strong>; <strong>Parenteral = vein (TPN/PPN)</strong>; <strong>MSW renews yearly</strong>."
        }
      }
    ],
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
];

export const MODULES_BY_ID = Object.fromEntries(MODULES.map(m => [m.id, m]));

export const INLINE_EXAMPLES = {
  "complexity": {
    "title": "Patient Complexity in Practice",
    "body": "<p>An 80-year-old has diabetes + knee OA (<strong>Medical</strong>), lives alone with depression (<strong>Mental + Social</strong>), and struggles to afford clinic transport (<strong>Health Experience</strong>).</p><p>Just prescribing a stronger diabetes drug fails unless the interprofessional team addresses all 5 domains.</p>"
  },
  "tuckman": {
    "title": "Storming vs. Norming",
    "body": "<p><strong>Storming:</strong> Two groupmates clash over whether to split slides or record a video.</p><p><strong>Norming:</strong> They run a quick online poll to settle roles and set a clear Friday 8 pm draft deadline.</p>"
  },
  "mesh": {
    "title": "How MeSH Works in Ovid MEDLINE",
    "body": "<p>If you type <code>heart attack</code> with <strong>Map Term to Subject Heading</strong> checked, Ovid maps it to the standardized MeSH term <strong>\"Myocardial Infarction\"</strong>.</p><p>That catches papers using \"MI\", \"acute coronary event\", or \"cardiac arrest\" automatically — unlike plain keyword search.</p>"
  },
  "explode": {
    "title": "Explode vs. Focus",
    "body": "<p><strong>Explode</strong> \"Diabetes Mellitus\" → pulls in Type 1, Type 2, and Gestational DM (<em>broader, more hits</em>).</p><p><strong>Focus</strong> \"Diabetes Mellitus\" → only papers where DM is the main topic, not a passing mention (<em>narrower, higher precision</em>).</p>"
  },
  "truncation": {
    "title": "Truncation & Boolean Query",
    "body": "<p><code>nurs*</code> matches <em>nurse, nurses, nursing</em>.</p><p><code>(heart attack OR myocardial infarction) AND (aspirin OR antiplatelet) NOT pediatric</code></p>"
  },
  "pubhealth": {
    "title": "Public Health vs. Clinical Care",
    "body": "<p><span class=\"eg-good\">✓ Public Health:</span> City-wide HPV vaccination campaign, tobacco tax, or water sanitation (population-level).</p><p><span class=\"eg-bad\">✗ NOT Public Health:</span> Performing an appendectomy on one patient (individual clinical care).</p>"
  },
  "tk": {
    "title": "Collaborating vs. Compromising",
    "body": "<p><strong>Collaborating (Win:Win):</strong> Two students merge their ideas into a stronger joint design so both get 100% of what they need.</p><p><strong>Compromising (\"Win:Win\"):</strong> Each gives up half their idea just to meet the deadline — faster, but partial sacrifice.</p>"
  },
  "apology": {
    "title": "Apologetically (Don’t Tell a Story)",
    "body": "<p><span class=\"eg-bad\">✗ Don’t tell a story:</span> \"My alarm didn’t ring, then the MTR stalled at Tai Po Market, and my laptop froze so I missed the deadline...\"</p><p><span class=\"eg-good\">✓ Own it briefly + fix:</span> \"I apologize for missing the 5 pm submission deadline. I have attached the completed file now and will submit 24 hours early going forward.\"</p>"
  },
  "action": {
    "title": "Write for Action (Don’t Just Complain)",
    "body": "<p><span class=\"eg-bad\">✗ Complaining:</span> \"The lab timetable is super confusing and nobody knows where to go!\"</p><p><span class=\"eg-good\">✓ Action-oriented:</span> \"Could you confirm whether Group B meets in Room 302 or Lab 4 this Thursday at 2 pm so our team can arrive on time?\"</p>"
  },
  "ack": {
    "title": "Feedback Acknowledgement",
    "body": "<p><span class=\"eg-good\">✓ Good reply (within 24–48h):</span> \"Dear Dr. Lee, thank you for your helpful comments on our draft. We will revise Section 2 accordingly. Best regards, [Name].\"</p><p>Leaving an instructor’s feedback email unanswered reads as unprofessional.</p>"
  },
  "models": {
    "title": "Linear vs. Transactional",
    "body": "<p><strong>Linear (1-way):</strong> A pre-recorded hospital PA announcement — sender broadcasts with no live back-and-forth.</p><p><strong>Transactional (2-way):</strong> A doctor explaining surgery while reading the patient’s confused expression and simplifying mid-sentence.</p>"
  },
  "noise": {
    "title": "Examples of Noise",
    "body": "<p><strong>Physical:</strong> Loud ward monitor beeping. <strong>Physiological:</strong> Patient in severe pain or hard of hearing. <strong>Psychological:</strong> Anxiety/prejudice. <strong>Semantic:</strong> Saying \"myocardial ischemia\" instead of \"reduced blood flow to the heart\".</p>"
  },
  "sbar": {
    "title": "Full SBAR Phone Handover",
    "body": "<p><strong>S:</strong> \"Nurse Chan, Ward 6B, calling about Mr. Wong — BP dropped to 84/50.\"<br><strong>B:</strong> \"Admitted yesterday for GI bleed, on warfarin.\"<br><strong>A:</strong> \"Pale, HR 118, likely active re-bleeding.\"<br><strong>R:</strong> \"Please review within 10 min; should I start an IV saline bolus?\"</p>"
  },
  "bp": {
    "title": "AHA \"AND\" vs. \"OR\" Trap",
    "body": "<p>Suppose BP is <strong>128/84 mmHg</strong>: systolic (128) is <em>Elevated</em>, diastolic (84) is <em>Stage 1</em>.</p><p>Because Stage 1 uses <strong>OR</strong>, the higher category always wins → <strong>Stage 1 Hypertension</strong>.</p>"
  },
  "resp": {
    "title": "Tachypnea vs. Hyperpnea",
    "body": "<p><strong>Tachypnea:</strong> Anxious or hypoxic patient taking quick, <em>shallow</em> breaths (e.g. 28/min).</p><p><strong>Hyperpnea:</strong> Runner catching their breath with <em>deep</em> breaths at a normal rate (e.g. 16/min).</p>"
  },
  "teachback": {
    "title": "Teach-Back in Action",
    "body": "<p><span class=\"eg-bad\">✗ Weak check:</span> \"Do you understand how to take your warfarin?\" (Patients often nod politely even when unsure.)</p><p><span class=\"eg-good\">✓ Teach-Back:</span> \"To make sure I explained clearly, can you tell me in your own words when you’ll take this pill and what warning signs mean you should come back?\"</p>"
  },
  "tcm": {
    "title": "同病異治 vs. 異病同治",
    "body": "<p><strong>Same disease, different treatment:</strong> Two common-cold patients — Heat syndrome (fever, yellow phlegm) gets cooling herbs; Wind-Cold (chills, clear runny nose) gets warming herbs.</p><p><strong>Different disease, same treatment:</strong> Anemia &amp; Amenorrhea both share Blood Deficiency → same blood-tonifying formula.</p>"
  },
  "cmwm": {
    "title": "Herb–Anticoagulant Bleeding Trap",
    "body": "<p>A patient taking <strong>Warfarin</strong> (Western anticoagulant) adds blood-invigorating Chinese herbs (e.g. <strong>Danshen 丹參</strong> or <strong>Danggui 當歸</strong>).</p><p>Additive anticoagulant effect → high risk of <strong>severe bleeding / high INR</strong>.</p>"
  },
  "antt": {
    "title": "ANTT 1-Inch Border & Swab Rule",
    "body": "<p>Open a sterile dressing pack only by its outer <strong>1-inch (2.5 cm)</strong> edge. Wipe a clean surgical incision from the clean center outward using <strong>1 fresh swab per stroke</strong> — never wipe back and forth.</p>"
  },
  "cpr": {
    "title": "Why Full Recoil & 5-Cycle Switch Matter",
    "body": "<p>Leaning on the chest prevents the heart from refilling between compressions, cutting blood flow to the brain.</p><p>Swap rescuers every <strong>5 cycles (~2 min)</strong> even if you feel fine — fatigue silently drops depth below 5 cm before you notice.</p>"
  },
  "cpr_assess": {
    "title": "Responsive vs Unresponsive Branching",
    "body": "<p><strong>Responsive:</strong> Check for injuries, reassess, call <strong>999</strong>.</p><p><strong>Unresponsive:</strong> Shout for help, ask bystanders about head/neck/back trauma, direct someone to <strong>call 999, fetch an AED, and return</strong>. Check breathing + unilateral carotid pulse simultaneously in <strong>&le; 10 s</strong> (gasping is NOT normal breathing).</p>"
  },
  "cpr_2rescuer": {
    "title": "Exact Two-Rescuer Positions",
    "body": "<p><strong>Rescuer 1 (side of chest):</strong> Delivers chest compressions (100–120/min, 5–6 cm).</p><p><strong>Rescuer 2 (at head):</strong> Maintains open airway, monitors carotid pulse, delivers 2 rescue breaths after every 30 compressions. Switch roles every <strong>5 cycles (~2 min)</strong> with minimal pause.</p>"
  },
  "cpr_masks": {
    "title": "Pocket Mask vs Bag-Mask Hand Grips",
    "body": "<p><strong>1-Rescuer Lateral:</strong> Top-hand thumb &amp; index seal upper border; lower-hand thumb seals bottom border while fingers lift the bony jaw.</p><p><strong>2-Rescuer Cephalic:</strong> Both thumbs &amp; index fingers seal mask edges; remaining fingers lift both jaw angles.</p><p><strong>Bag-Mask E-C Clamp:</strong> 3 fingers form an <strong>\"E\"</strong> lifting the jaw; thumb &amp; index form a <strong>\"C\"</strong> pressing the mask onto the face.</p>"
  },
  "cpr_aed": {
    "title": "AED Pad Placement by Age",
    "body": "<p><strong>Adults &amp; children &ge; 8 yrs:</strong> Adult pads — 1 below right collarbone, 1 below &amp; lateral to left nipple.</p><p><strong>Children 1–8 yrs:</strong> Use child pads (or child key/switch) in adult positions. If only <strong>adult pads</strong> are available, place <strong>anterior–posterior</strong> (center of chest + center of back) so pads do not overlap.</p>"
  },
  "ptot": {
    "title": "PT vs. OT After a Stroke",
    "body": "<p><strong>Physiotherapist (PT):</strong> Retrains leg strength, balance, and walking gait.</p><p><strong>Occupational Therapist (OT):</strong> Retrains daily living (ADLs) like buttoning a shirt, safe cooking, and installing bathroom grab bars.</p>"
  },
  "abcde": {
    "title": "Dietitian ABCDE Snapshot",
    "body": "<p><strong>A:</strong> BMI, mid-upper arm circumference · <strong>B:</strong> HbA1c, K+, albumin · <strong>C:</strong> edema/muscle wasting · <strong>D:</strong> 24-hr food recall, fluid I/O · <strong>E:</strong> lives alone, unable to cook low-salt meals.</p>"
  }
};
