// Small models inside the UGEA1881 lectures
import { arrow, facts, mountModelsFrom, txt } from '../../shared/js/model-kit.js';

// element, zang, fu, emotion, season, color. Listed in the feeding order.
const FIVE = [
  ['Wood', 'Liver', 'Gallbladder', 'anger', 'spring', '#2F8F6B'],
  ['Fire', 'Heart', 'Small intestine', 'joy', 'summer', '#C2412D'],
  ['Earth', 'Spleen', 'Stomach', 'worry', 'late summer', '#B88A1E'],
  ['Metal', 'Lung', 'Large intestine', 'grief', 'autumn', '#7D8794'],
  ['Water', 'Kidney', 'Bladder', 'fear', 'winter', '#2E6FB7']
];
const FEEDS = ['wood burns', 'fire leaves ash, which becomes earth', 'metal is dug from the earth', 'metal gathers water on its surface', 'water grows trees'];
const HOLDS = ['roots hold the soil', 'fire melts metal', 'banks hold back a river', 'an axe cuts wood', 'water puts out fire'];
const at = (i, r = 96) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5; return [180 + r * Math.cos(a), 138 + r * Math.sin(a)]; };
const link = (i, j, color, w) => { const [x1, y1] = at(i), [x2, y2] = at(j), d = Math.hypot(x2 - x1, y2 - y1), k = 34 / d; return arrow(x1 + (x2 - x1) * k, y1 + (y2 - y1) * k, x2 - (x2 - x1) * k, y2 - (y2 - y1) * k, color, w); };

export const MODELS = {
  wuxing: {
    title: 'What does each element feed, and what does it hold back?', h: 270,
    task: 'Pick an element and say both answers aloud before you look. Feeding goes to the next one; controlling skips one.',
    choices: [['e', 'Element', FIVE.map((f, i) => [String(i), f[0]])], ['c', 'Show', [['feed', 'Feeding cycle'], ['hold', 'Controlling cycle']]]],
    start: { e: '0', c: 'feed' },
    draw({ e, c }) {
      const i = Number(e), feed = c === 'feed', step = feed ? 1 : 2, j = (i + step) % 5, f = FIVE[i], t = FIVE[j];
      return {
        svg: `${FIVE.map((_, k) => (k === i ? '' : link(k, (k + step) % 5, 'var(--border-strong)', 1.5))).join('')}${link(i, j, f[5], 4)}
          ${FIVE.map((x, k) => { const [cx, cy] = at(k), on = k === i || k === j; return `<circle cx="${cx}" cy="${cy}" r="30" fill="color-mix(in srgb, ${x[5]} ${on ? 34 : 10}%, var(--bg-sheet))" stroke="${x[5]}" stroke-width="${k === i ? 3.5 : 1.5}"/>${txt(cx, cy - 2, x[0], 'xp-strong', 'middle')}${txt(cx, cy + 14, x[1], 'xp-small', 'middle')}`; }).join('')}`,
        read: `${facts([['Element', `<strong>${f[0]}</strong>`], ['Organs', `${f[1]}, ${f[2].toLowerCase()}`], ['Emotion', f[3]], ['Season', f[4]], [feed ? 'Feeds' : 'Holds back', `<strong>${t[0]}</strong> (${t[1].toLowerCase()})`]])}<p>Picture it: ${(feed ? FEEDS : HOLDS)[i]}.</p>`
      };
    }
  }
};

export const mountModels = (root) => mountModelsFrom(MODELS, root);
