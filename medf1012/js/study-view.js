// MEDF1012 lecture page: the shared article page with this course's models and closing parts
import { LECTURES } from '../data/lectures-index.js';
import { RECALL } from '../data/lessons.js';
import { createLessonView, proseHtml, stepsHtml } from '../../shared/js/lesson-view.js';
import { mountModels } from './models.js';
import { registerScenes } from '../../shared/js/scene3d.js';
import { SCENES } from './scenes.js';

registerScenes(SCENES);

let openLab = null;

const view = createLessonView({
  course: 'medf1012', code: 'MEDF1012', kind: 'Lecture', route: 'lecture', topics: LECTURES, recall: RECALL,
  no: (l) => Number(l.num),
  mount: mountModels,
  links: () => [['All models', () => openLab?.()]],
  extras: (l) => [
    l.tutorialCase && { id: 'sec-case', title: 'Tutorial case', html: proseHtml(l.tutorialCase.body), print: { kind: 'pearl', title: l.tutorialCase.title, body: l.tutorialCase.body } },
    l.deepDive && { id: 'sec-deepdive', title: 'Worked example', html: `<p class="sec-intro">${l.deepDive.title}</p>${stepsHtml(l.deepDive.steps)}`, print: { kind: 'pearl', title: `Worked example: ${l.deepDive.title}`, bullets: l.deepDive.steps } },
    l.traps && { id: 'sec-traps', title: 'Common exam trap', html: proseHtml(l.traps), print: { kind: 'trap', title: 'Exam trap', body: l.traps } }
  ].filter(Boolean)
});

export const CHECKS = view.checks;
export const cleanupStudyView = view.cleanup;
export function renderStudyView(container, { lectureId, onSelectLecture, onDrillLecture, onOpenLab, ...rest }) {
  openLab = onOpenLab;
  view.render(container, { topicId: lectureId, onSelect: onSelectLecture, onPractice: onDrillLecture, ...rest });
}
