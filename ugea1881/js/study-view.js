// UGEA1881 lecture page: the shared article page with this course's models and closing parts
import { LECTURES } from '../data/lectures.js';
import { RECALL } from '../data/lessons.js';
import { createLessonView, proseHtml } from '../../shared/js/lesson-view.js';
import { quickCheck } from '../../shared/js/quick-check.js';
import { mountModels } from './models.js';

let openLab = null;

const view = createLessonView({
  course: 'ugea1881', code: 'UGEA1881', kind: 'Lecture', route: 'lecture', topics: LECTURES, recall: RECALL,
  mount: mountModels,
  no: (l) => (l.num.startsWith('F') ? l.num : Number(l.num)),
  links: () => [['TCM Studio', () => openLab?.()]],
  extras: (l) => [
    { id: 'sec-traps', title: 'Common exam trap', html: proseHtml(l.traps), print: { kind: 'trap', title: 'Exam trap', body: l.traps } },
    quickCheck(l.quickCheck)
  ]
});

export const CHECKS = view.checks;
export const cleanupStudyView = view.cleanup;
export function renderStudyView(container, { lectureId, onSelectLecture, onDrillLecture, onOpenStudio, ...rest }) {
  openLab = onOpenStudio;
  view.render(container, { topicId: lectureId, onSelect: onSelectLecture, onPractice: onDrillLecture, ...rest });
}
