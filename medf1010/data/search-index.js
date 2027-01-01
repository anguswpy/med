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
  { course: 'medf1010', kind: '2D Lab', badge: 'L01 · Lab', title: 'Blood Bicarbonate Buffer Lab', sub: 'L01 · pH, CO₂ & Renal Compensation', keywords: 'acidosis alkalosis henderson hasselbalch', href: '/medf1010/#lecture/L1/sec-2d' },
  { course: 'medf1010', kind: '2D Lab', badge: 'L03 · Lab', title: 'Enzyme Kinetics & Lineweaver-Burk Lab', sub: 'L03 · Competitive vs Non-Competitive', keywords: 'km vmax inhibitor statin', href: '/medf1010/#lecture/L3/sec-2d' },
  { course: 'medf1010', kind: 'Diagram', badge: 'L06 · Diagram', title: 'Lipoprotein Metabolism Diagram', sub: 'L06 · Chylomicrons, VLDL, LDL & Familial Hypercholesterolemia', keywords: 'hypercholesterolemia ldl hdl statin pcsk9 apob', href: '/medf1010/#lecture/L6/sec-svg' }
];
