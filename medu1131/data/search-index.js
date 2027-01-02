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
    title: 'Histology Lab: spot test, look-alikes and stains',
    sub: '34 zoomable slides, 78 typed spot-test stations, look-alike pairs and stains',
    keywords: 'spot test histology micrograph cilia microvilli transitional umbrella cell pacinian corpuscle tendon ligament epiphyseal plate osteon osteoclast stain pas masson trichrome',
    href: '/medu1131/#lab'
  },
  { course: 'medu1131', kind: 'practice', badge: 'Key terms', title: 'MEDU1131 key terms', sub: 'Type each term from memory', keywords: 'typing drill spelling vocabulary recall game', href: '/medu1131/#practice/terms' }
];
