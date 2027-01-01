// Lesson text, recall questions, hooks and mind maps for every lecture
import { parseLessons } from '../../shared/js/lesson-format.js';
import part1 from './lessons/part1.js';
import part2 from './lessons/part2.js';
import part3 from './lessons/part3.js';
import { SIZES } from './figure-sizes.js';

export const { lessons: LESSONS, recall: RECALL } = parseLessons('medf1012', part1 + part2 + part3, SIZES);
