// UGEA1881 Search Index (clean plain text, zero HTML / cloze braces)
import { LECTURES } from './lectures.js';

const clean = (s) => String(s || '').replace(/\{\{|\}\}|\*\*/g, '').replace(/\s+/g, ' ').trim();

export const SEARCH_ITEMS = [
  ...LECTURES.map(l => ({
    course: 'ugea1881',
    kind: 'lecture',
    badge: `${l.num} · Lecture`,
    title: `${l.num} ${l.title}`,
    sub: clean(l.summary),
    href: `/ugea1881/#lecture/${l.id}`,
    keywords: clean([l.title, l.shortTitle, l.summary, ...l.flow, ...l.sections.map(s => s.title + ' ' + s.bullets.join(' '))].join(' ')),
    sections: l.sections.map(s => ({ label: clean(s.title), text: clean(s.bullets.join(' ')) }))
  })),
  { course: 'ugea1881', kind: 'lab', badge: 'TCM Studio', title: 'TCM Formula, Baduanjin & Healing Sounds Studio', sub: 'Interactive C/D/A/E formula explorer, Baduanjin organ map & Six Healing Sounds', href: '/ugea1881/#studio', keywords: 'ma huang tang baduanjin san jiao lung liuzijue six healing sounds meridian jing luo yin yang' },
  { course: 'ugea1881', kind: 'practice', badge: 'Practice', title: 'UGEA1881 Final Exam MCQs (68 Qs)', sub: 'All 60 verified 2025–26 Final Exam MCQs + 8 high-yield Mock MCQs', href: '/ugea1881/#practice', keywords: 'ugea1881 past paper final exam mcq 2025 2026 mock' }
];
