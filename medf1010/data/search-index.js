// Lightweight Search Index for MEDF1010
import { LECTURES } from './lectures-index.js';

export const SEARCH_ITEMS = [
  ...LECTURES.map(l => ({
    course: 'medf1010',
    kind: l.saqPool ? 'SAQ Pool' : 'Lecture',
    title: `${l.code}: ${l.title}`,
    sub: `${l.mcqs} MCQs · ${l.group}`,
    keywords: `${l.concept?.summary || ''} ${(l.seniorTips || []).join(' ')}`,
    href: `/medf1010/#lecture/${l.id}`
  })),
  { course: 'medf1010', kind: '2D Lab', title: 'Blood Bicarbonate Buffer Lab', sub: 'L01 · pH, CO₂ & Renal Compensation', keywords: 'acidosis alkalosis henderson hasselbalch', href: '/medf1010/#lecture/L1?tool=lab2d' },
  { course: 'medf1010', kind: '2D Lab', title: 'Enzyme Kinetics & Lineweaver-Burk Lab', sub: 'L03 · Competitive vs Non-Competitive', keywords: 'km vmax inhibitor statin', href: '/medf1010/#lecture/L3?tool=lab2d' },
  { course: 'medf1010', kind: '3D Atlas', title: 'MEDF1010 3D Molecular & Cellular Studio', sub: '16 Interactive Procedural 3D Scenes', keywords: 'hemoglobin atp synthase lipoprotein gpcr rtk dna', href: '/medf1010/#tools' }
];
