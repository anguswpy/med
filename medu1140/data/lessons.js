// Lesson text, recall questions, hooks and mind maps for every lecture
import { parseLessons } from '../../shared/js/lesson-format.js';
import text from './lessons/lessons.js';
import { SIZES } from './figure-sizes.js';

export const { lessons: LESSONS, recall: RECALL } = parseLessons('medu1140', text, SIZES);
