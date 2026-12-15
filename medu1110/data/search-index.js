// Lightweight Search Index for Global ⌘K Command Palette
import { UNITS } from './units-index.js';
import { SAQS } from './saqs.js';

export const SEARCH_ITEMS = [
  ...UNITS.map(u => ({
    course: 'medu1110',
    kind: 'Unit',
    title: `Unit ${u.id}: ${u.title}`,
    sub: u.tagline,
    keywords: `${u.shortTitle} ${u.examWeight} ${(u.seniorTips || []).join(' ')}`,
    href: `/medu1110/#unit/${u.id}`
  })),
  ...SAQS.map(s => ({
    course: 'medu1110',
    kind: 'SAQ',
    title: `${s.id}: ${s.title}`,
    sub: `Unit ${s.unit} · ${s.marks} marks`,
    keywords: s.prompt,
    href: `/medu1110/#practice/saq/${s.id}`
  })),
  { course: 'medu1110', kind: '3D Atlas', title: 'Full-Body 3D Z-Anatomy Atlas', sub: 'Layers, Clipping Slicer (T4–L4) & CT Slab', keywords: '3d atlas skeleton visceral cardiovascular nervous muscular', href: '/medu1110/#tools/atlas' },
  { course: 'medu1110', kind: 'Simulator', title: 'Heart: Cardiac Cycle, ECG & PV Loop', sub: 'Interactive 3D/2D Physiology', keywords: 'heart ecg pv loop valves auscultation', href: '/medu1110/#tools/sim:cv' },
  { course: 'medu1110', kind: 'Simulator', title: 'Hematopoiesis: Bone Marrow & Blood Cells', sub: 'Live 2D Marrow Niche', keywords: 'rbc wbc platelet hematocrit anemia', href: '/medu1110/#tools/sim:hema' },
  { course: 'medu1110', kind: 'Simulator', title: 'Kidney & Nephron Simulator', sub: 'Filtration, Countercurrent & ADH', keywords: 'kidney nephron glomerulus loop of henle', href: '/medu1110/#tools/sim:kidney' },
  { course: 'medu1110', kind: '3D Recall', title: '3D Anatomy Recall Drill', sub: 'Click-on-3D-model MCQ & Typing', keywords: 'quiz recall practical', href: '/medu1110/#tools/recall' }
];
