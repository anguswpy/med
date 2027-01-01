// MEDU1140 lecture page: the shared article page with this course's models and closing parts
import { MODULES } from '../data/lectures.js';
import { RECALL } from '../data/lessons.js';
import { createLessonView, proseHtml } from '../../shared/js/lesson-view.js';
import { mountModels } from './models.js';

let openLab = null;

const view = createLessonView({
  course: 'medu1140', code: 'MEDU1140', kind: 'Lecture', route: 'lecture', topics: MODULES, recall: RECALL,
  mount: mountModels,
  no: (m) => Number(m.num),
  note: '',
  practiceLabel: 'Work through a case',
  extras: (m) => [{ id: 'sec-takeaway', title: 'Take away', html: proseHtml(m.takeaway), print: { kind: 'pearl', title: 'Take away', body: m.takeaway } }]
});

export const CHECKS = view.checks;
export const cleanupStudyView = view.cleanup;
export function renderStudyView(container, { moduleId, onSelectModule, onOpenCase, ...rest }) {
  openLab = onOpenCase;
  view.render(container, { topicId: moduleId, onSelect: onSelectModule, onPractice: (id) => openLab?.(MODULES.find(m => m.id === id).caseId), ...rest });
}
