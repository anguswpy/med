// Lesson text, recall questions, hooks and mind maps for every unit
import { parseLessons } from '../../shared/js/lesson-format.js';
import part1 from './lessons/part1.js';
import part2 from './lessons/part2.js';
import { SIZES } from './figure-sizes.js';

export const { lessons: LESSONS, recall: RECALL } = parseLessons('medu1131', part1 + part2, SIZES);
