// Rich Contextual Search Index for MEDF1010
import { LECTURES } from './lectures-index.js';

const clean = (s) => String(s || '').replace(/\{\{|\}\}|\*\*/g, '').replace(/\*/g, '').replace(/\s+/g, ' ').trim();

function buildLectureSections(l) {
  const c = l.concept || {};
  const list = [];
  if (c.summary) list.push({ label: 'Overview', text: clean(c.summary) });
  if (c.core) list.push({ label: c.title || 'Core', text: clean(c.core) });
  (l.sections || []).forEach(sec => {
    const flat = [sec.intro || '', ...(sec.bullets || []), ...(sec.tables || (sec.table ? [sec.table] : [])).flatMap(t => [t.title || '', ...(t.rows || []).map(r => r.join(' — '))])].map(clean).join(' ');
    if (flat) list.push({ label: clean(sec.title), text: flat });
  });
  if (c.mechanism) list.push({ label: 'Mechanism', text: clean(c.mechanism) });
  if (c.clinical) list.push({ label: 'Clinical', text: clean(c.clinical) });
  if (c.traps) list.push({ label: 'Exam Trap', text: clean(c.traps) });
  if (c.analogy) list.push({ label: 'Memory Hook', text: clean(c.analogy) });
  if (l.tutorialCase?.body) list.push({ label: l.tutorialCase.title || 'Tutorial Case', text: clean(l.tutorialCase.body) });
  (l.tables || []).forEach(tbl => {
    const flat = (tbl.rows || []).map(r => r.join(' — ')).join(' · ');
    if (flat) list.push({ label: tbl.title || 'Table', text: clean(flat) });
  });
  if (l.seniorTips?.length) list.push({ label: 'Senior Tips', text: l.seniorTips.map(clean).join(' · ') });
  return list;
}

export const SEARCH_ITEMS = [
  ...LECTURES.map(l => {
    const sections = buildLectureSections(l);
    return {
      course: 'medf1010',
      kind: 'Lecture',
      badge: l.code,
      title: `${l.code}: ${l.title}`,
      sub: l.concept?.summary || l.group,
      sections,
      keywords: `${l.group} ${sections.map(s => s.text).join(' ')}`,
      href: `/medf1010/#lecture/${l.id}`
    };
  }),
  { course: 'medf1010', kind: 'Figure', badge: 'L01 · Figure', title: 'Blood buffer see-saw', sub: 'Bicarbonate, CO₂ and compensation', keywords: 'acidosis alkalosis bicarbonate ph', href: '/medf1010/#lecture/L1/note-5' },
  { course: 'medf1010', kind: 'Figure', badge: 'L03 · Figure', title: 'Enzyme inhibitor graph', sub: 'Competitive vs non-competitive', keywords: 'km vmax lineweaver burk statin', href: '/medf1010/#lecture/L3/note-5' },
  { course: 'medf1010', kind: 'Figure', badge: 'L05 · Figure', title: 'Electron transport chain and cyanide', sub: 'What stops when complex IV is blocked', keywords: 'etc atp synthase cyanide', href: '/medf1010/#lecture/L5/note-4' },
  { course: 'medf1010', kind: 'Figure', badge: 'L05 · Figure', title: 'Fed, fasting and starving', sub: 'Which fuel each organ uses', keywords: 'insulin glucagon ketone gluconeogenesis', href: '/medf1010/#lecture/L5/note-7' },
  { course: 'medf1010', kind: 'Figure', badge: 'L06 · Figure', title: 'Lipoprotein carriers', sub: 'Chylomicron, VLDL, LDL, HDL', keywords: 'hypercholesterolemia ldl receptor statin', href: '/medf1010/#lecture/L6/note-4' },
  { course: 'medf1010', kind: 'Figure', badge: 'L08 · Figure', title: 'Protein sorting tags', sub: 'Signal peptide, M6P and I-cell disease', keywords: 'secretory lysosome golgi', href: '/medf1010/#lecture/L8/note-3' },
  { course: 'medf1010', kind: 'Figure', badge: 'L10 · Figure', title: 'Signalling cascade off-switches', sub: 'G protein and cAMP', keywords: 'gpcr cholera caffeine', href: '/medf1010/#lecture/L10/note-9' },
  { course: 'medf1010', kind: 'Figure', badge: 'L11 · Figure', title: 'Hepcidin iron gate', sub: 'Ferroportin and iron overload', keywords: 'hemochromatosis anemia', href: '/medf1010/#lecture/L11/note-7' },
  { course: 'medf1010', kind: 'Figure', badge: 'L12 · Figure', title: 'Clotting cascade', sub: 'Remove a factor and see what fails', keywords: 'hemophilia fibrin thrombin aptt pt', href: '/medf1010/#lecture/L12/note-5' },
  { course: 'medf1010', kind: 'practice', badge: 'Key terms', title: 'MEDF1010 key terms', sub: 'Type each term from memory', keywords: 'typing drill spelling vocabulary recall game', href: '/medf1010/#practice/terms' }
];
