// MEDF1041 lecture page: the shared article page with this course's models and closing parts
import { MODULES } from '../data/modules.js';
import { RECALL } from '../data/lessons.js';
import { createLessonView } from '../../shared/js/lesson-view.js';
import { quickCheck } from '../../shared/js/quick-check.js';
import { mountModels } from './models.js';

let openLab = null;

const view = createLessonView({
  course: 'medf1041', code: 'MEDF1041', kind: 'Lecture', route: 'lecture', topics: MODULES, recall: RECALL,
  mount: mountModels,
  no: (m) => Number(m.num),
  note: '',
  links: (m) => (m.labId ? [[m.labLabel || 'Visual Lab', () => openLab?.(m.labId)]] : []),
  extras: (m) => [quickCheck(m.quickCheck)].filter(Boolean)
});

export const CHECKS = view.checks;
export const cleanupStudyView = view.cleanup;
export function renderStudyView(container, { lectureId, onSelectLecture, onDrillLecture, onOpenLab, ...rest }) {
  openLab = onOpenLab;
  view.render(container, { topicId: lectureId, onSelect: onSelectLecture, onPractice: onDrillLecture, ...rest });
}
