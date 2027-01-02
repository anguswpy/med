// MEDU1131 unit page: the shared article page with this course's models, microscope checklist and trap
import { UNITS } from '../data/units-index.js';
import { RECALL } from '../data/lessons.js';
import { createLessonView, proseHtml, stepsHtml } from '../../shared/js/lesson-view.js';
import { mountModels } from './models.js';
import { registerScenes } from '../../shared/js/scene3d.js';
import { SCENES } from './scenes.js';

registerScenes(SCENES);

let openLab = null;

const view = createLessonView({
  course: 'medu1131', code: 'MEDU1131', kind: 'Unit', route: 'unit', topics: UNITS, recall: RECALL,
  no: (u) => Number(u.id),
  mount: mountModels,
  links: () => [['Histology Lab', () => openLab?.('scope')]],
  extras: (u) => [
    { id: 'sec-slideguide', title: 'At the microscope', html: `<p class="sec-intro">${u.slideGuide.title}</p>${stepsHtml(u.slideGuide.steps)}`, print: { kind: 'pearl', title: `At the microscope: ${u.slideGuide.title}`, bullets: u.slideGuide.steps } },
    { id: 'sec-traps', title: 'Common spot-test trap', html: proseHtml(u.traps), print: { kind: 'trap', title: 'Spot-test trap', body: u.traps } }
  ]
});

export const CHECKS = view.checks;
export const cleanupStudyView = view.cleanup;
export function renderStudyView(container, { unitId, onSelectUnit, onPracticeUnit, onOpenLab, ...rest }) {
  openLab = onOpenLab;
  view.render(container, { topicId: unitId, onSelect: onSelectUnit, onPractice: onPracticeUnit, ...rest });
}
