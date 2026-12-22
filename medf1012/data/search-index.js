// MEDF1012 Global Search Index
import { LECTURES } from './lectures-index.js';

export const SEARCH_ITEMS = [
  ...LECTURES.map(l => ({
    course: 'medf1012',
    kind: 'Lecture',
    badge: l.num,
    title: `${l.num} · ${l.title}`,
    sub: l.summary,
    keywords: [l.title, l.shortTitle, l.summary, l.labLabel || '', l.traps || '', l.deepDive?.title || '', ...(l.deepDive?.steps || []), ...(l.sections || []).map(s => s.title + ' ' + s.bullets.join(' '))].join(' ').replace(/\{\{|\}\}|\*\*|\*|`+/g, '').toLowerCase(),
    sections: (l.sections || []).map(s => ({ label: s.title, text: s.bullets.join(' ').replace(/\{\{|\}\}|\*\*|\*/g, '') })),
    href: `/medf1012/#lecture/${l.id}`
  })),
  {
    course: 'medf1012',
    kind: 'Lab',
    badge: 'Lab',
    title: 'MEDF1012 Physiology Labs (5 Interactive Simulators)',
    sub: 'Action Potential, PV-Loop, Darrow-Yannet Fluid Shifts, Davenport ABG & O2-Hb Bohr Shift',
    keywords: 'action potential nernst ghk hyperkalemia pv loop cardiac cycle baroreceptor darrow yannet fluid shift davenport abg acid base winter bohr shift laplace surfactant',
    href: '/medf1012/#labs'
  }
];
