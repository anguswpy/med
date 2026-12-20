// MEDF1042 Search Index (clean plain text)
import { COURSE_INFO, SUBUNITS, SCHEDULE, ASSESSMENT } from './outline.js';

export const SEARCH_ITEMS = [
  {
    course: 'medf1042',
    kind: 'lecture',
    badge: 'Outline',
    title: `${COURSE_INFO.code} · ${COURSE_INFO.title}`,
    sub: '2025–26 outline preview: Public Health Ethics, AI Ethics, Medical Humanities & Vaccination Lab',
    href: '/medf1042/#overview',
    keywords: `${COURSE_INFO.overview} ${SUBUNITS.map(s => s.title).join(' ')}`
  },
  {
    course: 'medf1042',
    kind: 'lecture',
    badge: 'Syllabus',
    title: 'MEDF1042 Course Outline & 15-Week Schedule',
    sub: '4 subunits, weekly topics, museum visits & learning outcomes (slides pending)',
    href: '/medf1042/#syllabus',
    keywords: SCHEDULE.map(r => `${r.wk} ${r.topic}`).join(' ')
  },
  {
    course: 'medf1042',
    kind: 'lecture',
    badge: 'Assessment',
    title: 'MEDF1042 Assessment Scheme (No Final Exam)',
    sub: 'Humanities Project 40%, In-class Quizzes 30%, Tutorials 20%, Vaccination Lab 10%',
    href: '/medf1042/#assessment',
    keywords: ASSESSMENT.map(a => `${a.name} ${a.detail}`).join(' ')
  }
];
