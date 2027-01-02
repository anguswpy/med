import { MODELS } from '../js/models.js';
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
  ...LECTURES.flatMap(l => (l.sections || []).flatMap((x, i) => (x.models || []).map(m => ({
    course: 'medf1012', kind: 'Model', badge: 'Model',
    title: MODELS[m].title, sub: `Interactive, in ${l.title}`,
    keywords: `interactive model simulation lab ${MODELS[m].title} ${x.title} ${l.title}`.toLowerCase(),
    href: `/medf1012/#lecture/${l.id}/note-${i + 1}`
  })))),
  { course: 'medf1012', kind: 'practice', badge: 'Key terms', title: 'MEDF1012 key terms', sub: 'Type each term from memory', keywords: 'typing drill spelling vocabulary recall game', href: '/medf1012/#practice/terms' }
];
