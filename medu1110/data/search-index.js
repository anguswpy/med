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
  { course: 'medu1110', kind: 'Simulator', badge: 'Unit 02 · Lab', title: 'Heart: Cardiac Cycle, ECG & PV Loop', sub: 'Interactive 3D/2D Physiology', keywords: 'heart ecg pv loop valves auscultation', href: '/medu1110/#unit/02' },
  { course: 'medu1110', kind: 'Simulator', badge: 'Unit 03 · Lab', title: 'Hematopoiesis: Bone Marrow & Blood Cells', sub: 'Live 2D Marrow Niche', keywords: 'rbc wbc platelet hematocrit anemia', href: '/medu1110/#unit/03' },
  { course: 'medu1110', kind: 'Simulator', badge: 'Unit 07 · Lab', title: 'Kidney & Nephron Simulator', sub: 'Filtration, Countercurrent & ADH', keywords: 'kidney nephron glomerulus loop of henle', href: '/medu1110/#unit/07' },
  { course: 'medu1110', kind: '3D Recall', badge: '3D Recall', title: '3D Anatomy Recall Drill', sub: 'Click-on-3D-model MCQ & Typing', keywords: 'quiz recall practical', href: '/medu1110/#tools/recall' }
];
