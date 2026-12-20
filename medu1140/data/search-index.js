// MEDU1140 Bioethics I Search Index (clean plain text, zero HTML / cloze braces)
import { MODULES } from './lectures.js';
import { CASES } from './cases.js';

const clean = (s) => String(s || '').replace(/\{\{|\}\}|\*\*/g, '').replace(/\s+/g, ' ').trim();

export const SEARCH_ITEMS = [
  ...MODULES.map(m => ({
    course: 'medu1140',
    kind: 'lecture',
    badge: `${m.num} · Module`,
    title: `${m.num} ${m.title}`,
    sub: clean(m.summary),
    href: `/medu1140/#lecture/${m.id}`,
    keywords: clean([m.title, m.shortTitle, m.summary, ...m.flow, ...m.sections.map(s => s.title + ' ' + s.bullets.join(' '))].join(' ')),
    sections: m.sections.map(s => ({ label: clean(s.title), text: clean(s.bullets.join(' ')) }))
  })),
  ...CASES.map(c => ({
    course: 'medu1140',
    kind: 'lab',
    badge: 'Ethics Case',
    title: c.title,
    sub: clean(c.prompt),
    href: `/medu1140/#studio/${c.id}`,
    keywords: clean([c.title, c.prompt, c.walkthrough, ...Object.values(c.quadrants)].join(' '))
  }))
];
