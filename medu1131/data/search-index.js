// MEDU1131 Global Search Index
import { UNITS } from './units-index.js';

export const SEARCH_ITEMS = [
  ...UNITS.map(u => ({
    course: 'medu1131',
    kind: 'Unit',
    badge: u.id,
    title: `${u.id} · ${u.title}`,
    sub: u.tagline,
    keywords: [u.title, u.shortTitle, u.tagline, u.traps || '', ...(u.sections || []).map(s => s.title + ' ' + s.bullets.join(' '))].join(' ').replace(/\{\{|\}\}|\*\*|\*/g, '').toLowerCase(),
    sections: (u.sections || []).map(s => ({ label: s.title, text: s.bullets.join(' ').replace(/\{\{|\}\}|\*\*|\*/g, '') })),
    href: `/medu1131/#unit/${u.id}`
  })),
  {
    course: 'medu1131',
    kind: 'Lab',
    badge: 'Lab',
    title: 'MEDU1131 Histology Lab (Spot Test, Look-Alike Arena & Stain Matrix)',
    sub: 'Timed Virtual Spot Test with real micrographs, 10 confusing-tissue pairs & 7 stain hallmarks',
    keywords: 'spot test histology micrograph cilia microvilli transitional umbrella cell pacinian corpuscle tendon ligament epiphyseal plate osteon osteoclast stain pas masson trichrome',
    href: '/medu1131/#lab'
  }
];
