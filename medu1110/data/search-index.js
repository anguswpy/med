// Rich Contextual Search Index for MEDU1110
import { UNITS } from './units-index.js';
import { SAQS } from './saqs.js';

const clean = (s) => String(s || '').replace(/\{\{([^}]+)\}\}/g, '$1').replace(/\s+/g, ' ').trim();

function buildUnitSections(u) {
  const list = [];
  if (u.tagline) list.push({ label: 'Overview', text: clean(u.tagline) });
  if (u.examRadar?.patterns?.length) {
    list.push({ label: 'Exam Radar', text: u.examRadar.patterns.map(clean).join(' · ') });
  }
  (u.sections || []).forEach(sec => {
    const body = [
      clean(sec.intro),
      ...(sec.bullets || []).map(clean),
      ...(sec.tables || (sec.table ? [sec.table] : [])).flatMap(t => [t.title || '', ...(t.rows || []).map(r => clean(r.join(' — ')))]),
      sec.pearl ? `${sec.pearl.title}: ${clean(sec.pearl.body)}` : ''
    ].filter(Boolean).join(' · ');
    if (body) list.push({ label: sec.title, text: body });
  });
  if (u.seniorTips?.length) {
    list.push({ label: 'Senior Tips', text: u.seniorTips.map(clean).join(' · ') });
  }
  return list;
}

export const SEARCH_ITEMS = [
  ...UNITS.map(u => {
    const sections = buildUnitSections(u);
    return {
      course: 'medu1110',
      kind: 'Unit',
      badge: `Unit ${u.id}`,
      title: `Unit ${u.id}: ${u.title}`,
      sub: u.tagline,
      sections,
      keywords: `${u.shortTitle} ${sections.map(s => s.text).join(' ')}`,
      href: `/medu1110/#unit/${u.id}`
    };
  }),
  ...SAQS.map(s => ({
    course: 'medu1110',
    kind: 'SAQ',
    badge: `Unit ${s.unit} · SAQ`,
    title: `${s.id}: ${s.title}`,
    sub: s.prompt,
    sections: [{ label: 'SAQ Prompt', text: clean(s.prompt) }],
    keywords: clean(s.prompt),
    href: `/medu1110/#practice/saq/${s.id}`
  })),
  { course: 'medu1110', kind: 'Anatomy Lab', badge: '3D Body', title: 'Full-Body 3D Anatomy', sub: 'Layers, Cross-Section Slicer (T4–L4) & CT Mode', keywords: '3d body anatomy lab skeleton visceral cardiovascular nervous muscular', href: '/medu1110/#tools/atlas' },
  { course: 'medu1110', kind: 'Simulator', badge: 'Unit 02 · Simulator', title: 'Heart valves and murmurs', sub: 'Watch the valves, then make one leak or narrow', keywords: 'heart valves murmur mitral aortic regurgitation stenosis pump', href: '/medu1110/#anatomy/sim:heart' },
  { course: 'medu1110', kind: 'Simulator', badge: 'Unit 01 · Simulator', title: 'Breathing', sub: 'Cut a nerve or let air into the chest', keywords: 'breathing diaphragm phrenic pneumothorax lungs', href: '/medu1110/#anatomy/sim:lungs' },
  { course: 'medu1110', kind: 'Simulator', badge: 'Unit 03 · Simulator', title: 'Lymph routes', sub: 'Which duct drains which part', keywords: 'lymph thoracic duct venous angle', href: '/medu1110/#anatomy/sim:lymph' },
  { course: 'medu1110', kind: 'Simulator', badge: 'Unit 04 · Simulator', title: 'Crossing pathways', sub: 'Touch, pain and movement, and where each crosses', keywords: 'spinothalamic dorsal column corticospinal decussation', href: '/medu1110/#anatomy/sim:pathways' },
  { course: 'medu1110', kind: 'Simulator', badge: 'Unit 05 · Simulator', title: 'Joints and their nerves', sub: 'Cut a nerve and see which movement is lost', keywords: 'elbow shoulder knee nerve palsy muscle', href: '/medu1110/#anatomy/sim:joints' },
  { course: 'medu1110', kind: 'Simulator', badge: 'Unit 06 · Simulator', title: 'Gallstone', sub: 'Where it blocks decides what goes wrong', keywords: 'gallstone bile duct jaundice ampulla pancreatitis', href: '/medu1110/#anatomy/sim:gall' },
  { course: 'medu1110', kind: 'Simulator', badge: 'Unit 07 · Simulator', title: 'Kidney stone', sub: 'Three narrow points of the ureter', keywords: 'kidney stone ureter renal colic', href: '/medu1110/#anatomy/sim:stones' },
  { course: 'medu1110', kind: 'Simulator', badge: 'Unit 07 · Simulator', title: 'Nephron', sub: 'Filtration, countercurrent and ADH', keywords: 'kidney nephron glomerulus loop of henle', href: '/medu1110/#anatomy/sim:kidney' },
  { course: 'medu1110', kind: '3D Recall', badge: '3D Recall', title: '3D Anatomy Recall Drill', sub: 'Click-on-3D-model MCQ & Typing', keywords: 'quiz recall practical', href: '/medu1110/#tools/recall' }
];
