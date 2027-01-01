// Small models inside the MEDF1041 lectures
import { W, clamp, facts, line, mountModelsFrom, n0, plot, txt } from '../../shared/js/model-kit.js';

const GOOD = '#2F8F6B', WARN = '#C77A1B', BAD = '#C2412D';

// American Heart Association groups, worst first. Each number is graded on its own and the worse one counts.
const GROUPS = ['Hypertensive crisis', 'Stage 2', 'Stage 1', 'Elevated', 'Normal'];
const group = (s, d) => {
  const a = [181, 140, 130, 120, 0].findIndex(l => s >= l);
  const b = [121, 90, 80, 999, 0].findIndex(l => d >= l);
  return [Math.min(a, b), a, b];
};

const breathName = (rate, depth) => {
  if (rate > 20 && depth < 45) return ['Tachypnea', 'Fast and shallow. Typical when someone is anxious or short of oxygen.'];
  if (rate < 12) return ['Bradypnea', 'Slow but regular.'];
  if (rate <= 20 && depth > 65) return ['Hyperpnea', 'Deep, at a normal rate. The name says more air, not more breaths.'];
  if (rate > 20) return ['Fast breathing', 'Fast but not shallow, so it does not fit the slide’s definition of tachypnea.'];
  return ['Normal', '12 to 20 quiet breaths a minute in an adult.'];
};

export const MODELS = {
  breathing: {
    title: 'Rate and depth are two different things', h: 250,
    task: 'Start at normal. Change only the depth to make hyperpnea, then only the rate to make bradypnea.',
    presets: [['Normal', { rate: 16, depth: 50 }], ['Tachypnea', { rate: 30, depth: 25 }], ['Bradypnea', { rate: 8, depth: 50 }], ['Hyperpnea', { rate: 16, depth: 90 }]],
    sliders: [['rate', 'Breaths per minute', 6, 36, 1, n0], ['depth', 'Depth of each breath', 15, 100, 5, v => (v < 45 ? 'shallow' : v > 65 ? 'deep' : 'normal')]],
    start: { rate: 16, depth: 50 },
    draw({ rate, depth }) {
      const p = plot(0, 30, 0, 100, [20, 20, 350, 210]), [name, why] = breathName(rate, depth);
      const wave = (r, d) => p.fn(t => 50 - (d / 2) * Math.cos((t * r * 2 * Math.PI) / 60), 240);
      return {
        svg: `${p.axes([0, 10, 20, 30], [], 'seconds', '')}${line(wave(16, 50), 'var(--ink-muted)', 1.5, '4 4')}${line(wave(rate, depth), name === 'Normal' ? GOOD : 'var(--accent)')}${txt(W - 10, 14, 'dashed: normal', 'xp-small xp-dim', 'end')}`,
        read: `${facts([['Pattern', `<strong>${name}</strong>`], ['Rate', `${rate} a minute`], ['Depth', depth < 45 ? 'shallow' : depth > 65 ? 'deep' : 'normal']])}<p>${why}</p>`
      };
    }
  },

  bp: {
    title: 'Which number decides?', h: 290,
    task: 'Set 160 over 122. Which group do you expect, and which number put it there?',
    presets: [['118/76', { s: 118, d: 76 }], ['128/84', { s: 128, d: 84 }], ['160/122', { s: 160, d: 122 }]],
    sliders: [['s', 'Systolic (top number)', 80, 220, 1, n0], ['d', 'Diastolic (bottom number)', 40, 140, 1, n0]],
    start: { s: 118, d: 76 },
    draw({ s, d }) {
      const low = s < 90 || d < 60, [g, a, b] = group(s, d), colors = [BAD, '#D2622A', WARN, '#B99A1E', GOOD];
      const X = v => 44 + ((v - 40) / 100) * 300, Y = v => 250 - ((v - 80) / 140) * 226;
      const zone = (i, sTop, dTop) => `<rect x="44" y="${Y(sTop)}" width="${X(dTop) - 44}" height="${250 - Y(sTop)}" fill="color-mix(in srgb, ${colors[i]} 30%, var(--bg-sheet))" stroke="var(--bg-sheet)" stroke-width="1.5"/>`;
      const x = X(clamp(d, 40, 140)), y = Y(s);
      return {
        svg: `${zone(0, 220, 140)}${zone(1, 180, 120)}${zone(2, 140, 90)}${zone(3, 130, 80)}${zone(4, 120, 80)}
          ${txt(338, 40, 'Crisis', 'xp-small xp-strong', 'end')}${txt(278, 106, 'Stage 2', 'xp-small xp-strong', 'end')}${txt(190, 166, 'Stage 1', 'xp-small xp-strong', 'end')}${txt(52, 180, 'Elevated', 'xp-small')}${txt(52, 206, 'Normal', 'xp-small')}
          ${[120, 130, 140, 180].map(v => txt(38, Y(v) + 4, v, 'xp-small xp-dim', 'end')).join('')}${[80, 90, 120].map(v => txt(X(v), 266, v, 'xp-small xp-dim', 'middle')).join('')}
          ${txt(194, 284, 'diastolic', 'xp-small', 'middle')}${txt(44, 16, 'systolic', 'xp-small')}
          <path d="M44 ${y}H${x}V250" fill="none" stroke="var(--ink-primary)" stroke-width="1.5" stroke-dasharray="4 4"/><circle cx="${x}" cy="${y}" r="7" fill="var(--ink-primary)" stroke="var(--bg-sheet)" stroke-width="2"/>`,
        read: `${facts([['Group', `<strong>${low && g === 4 ? 'Hypotension' : GROUPS[g]}</strong>`], ['Top number alone', s < 90 ? 'Low' : GROUPS[a]], ['Bottom number alone', d < 60 ? 'Low' : GROUPS[b]]])}<p>${low && g === 4 ? 'Below 90 systolic or below 60 diastolic counts as low.' : a === b ? 'Both numbers agree.' : `The ${a < b ? 'top' : 'bottom'} number is worse, so it decides.`}${g === 0 ? ' Consult a doctor immediately.' : ''}</p>`
      };
    }
  }
};

export const mountModels = (root) => mountModelsFrom(MODELS, root);
