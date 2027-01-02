// Small step-through drawings of routes and loops, shared by several courses. Same format as model-kit.js models.
// Place one with `~model <id>` in a lesson file, or MODEL_AT in medf1010/js/study-view.js.
import { clamp, n0, txt, line, box, arrow, facts } from './model-kit.js';

const RED = 'var(--red)', BLUE = 'var(--blue)', OCHRE = 'var(--ochre)', SAGE = 'var(--sage)';
const mix = (c, p) => `color-mix(in srgb, ${c} ${p}%, var(--bg-sheet))`;
const DIM = mix('var(--ink-muted)', 45);
const mid = (x, y, s, cls = 'xp-small') => txt(x, y, s, cls, 'middle');
// A dot with a letter on it
const ball = (x, y, r, c, t = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="var(--bg-sheet)" stroke-width="2"/>${t ? `<text x="${x}" y="${y + 4}" text-anchor="middle" style="fill:var(--bg-sheet);font-size:11px;font-weight:700">${t}</text>` : ''}`;
const lungs = (x, y, c) => `<g transform="translate(${x} ${y})" fill="${mix(c, 30)}" stroke="${c}" stroke-width="2" stroke-linejoin="round"><path d="M-5 -6C-16 -14 -28 4 -28 22C-28 32 -12 30 -5 24Z"/><path d="M5 -6C16 -14 28 4 28 22C28 32 12 30 5 24Z"/><path d="M0 -22V-6M0 -6L-5 2M0 -6L5 2" fill="none" stroke-width="3"/></g>`;
const kidney = (x, y, c) => `<path transform="translate(${x} ${y})" d="M6 -24C-16 -26 -24 -8 -22 4C-20 24 -4 30 8 24C18 19 10 10 4 4C0 0 4 -4 10 -8C18 -14 16 -23 6 -24Z" fill="${mix(c, 30)}" stroke="${c}" stroke-width="2"/>`;

export const PATHS = {
  bicarb: {
    title: 'The bicarbonate buffer, with lungs and kidneys', h: 318,
    task: 'Pick a problem and press 1, 2, 3. Before each press, say which way the reaction will move.',
    choices: [
      ['why', 'Problem', [['acid', 'Extra acid'], ['air', 'Too little breathing']]],
      ['at', 'Step', [['0', '1 Normal'], ['1', '2 Problem'], ['2', '3 Body corrects']]]
    ],
    start: { why: 'acid', at: '0' },
    draw({ why, at }) {
      const i = Number(at), acid = why === 'acid';
      const [co2, bic] = [[40, 24], acid ? [40, 14] : [60, 26], acid ? [29, 14] : [60, 34]][i];
      const ratio = bic / (0.03 * co2), pH = 6.1 + Math.log10(ratio);
      // +1: toward H+ and HCO3-, -1: toward CO2
      const way = i === 0 ? 0 : acid ? -1 : 1;
      const X = (v) => 30 + ((v - 7) / 0.8) * 300, ok = pH >= 7.35 && pH <= 7.45;
      const pair = (x) => way
        ? arrow(way > 0 ? x : x + 34, 142, way > 0 ? x + 34 : x, 142, way > 0 ? RED : BLUE, 4)
        : `${arrow(x, 137, x + 34, 137, DIM, 2)}${arrow(x + 34, 149, x, 149, DIM, 2)}`;
      const lungOn = i > 0 && !(acid && i === 1), kidOn = !acid && i === 2;
      const lungWord = acid && i === 2 ? ['breathe faster', 'CO₂ leaves'] : !acid && i > 0 ? ['breathe too little', 'CO₂ stays'] : ['lungs', 'set CO₂'];
      const kidWord = kidOn ? ['kidneys keep', 'more HCO₃⁻'] : ['kidneys', 'set HCO₃⁻'];
      const say = [
        '<strong>Balanced.</strong> About 20 HCO₃⁻ for each dissolved CO₂, so pH is 7.4.',
        acid ? '<strong>HCO₃⁻ catches the H⁺.</strong> The reaction moves left, toward CO₂. HCO₃⁻ is used up, the ratio falls, and so does pH.' : '<strong>CO₂ builds up.</strong> The reaction moves right and makes H⁺. The ratio falls, and so does pH.',
        acid ? '<strong>The lungs help within minutes.</strong> Faster breathing removes CO₂, so the ratio climbs back. The kidneys must still replace the lost HCO₃⁻.' : '<strong>The kidneys help over days.</strong> They keep more HCO₃⁻, so the ratio climbs back even though CO₂ is still high.'
      ][i];
      return {
        svg: `${lungs(52, 42, lungOn ? BLUE : DIM)}${txt(92, 34, lungWord[0], `xp-small${lungOn ? ' xp-strong' : ''}`)}${txt(92, 51, lungWord[1], 'xp-small xp-dim')}
          ${kidney(316, 42, kidOn ? OCHRE : DIM)}${txt(286, 34, kidWord[0], `xp-small${kidOn ? ' xp-strong' : ''}`, 'end')}${txt(286, 51, kidWord[1], 'xp-small xp-dim', 'end')}
          ${acid && i === 2 ? arrow(44, 120, 44, 82, BLUE, 4) : !acid && i > 0 ? `${line('M44 120V98', BLUE, 4)}${line('M32 88H56', BLUE, 4)}` : line('M44 120V84', DIM, 2)}
          ${kidOn ? arrow(316, 82, 316, 120, OCHRE, 4) : line('M316 84V120', DIM, 2)}
          ${box(8, 124, 74, 38, BLUE, co2 !== 40)}${mid(45, 148, 'CO₂ + H₂O', 'xp-small xp-strong')}${pair(88)}
          ${box(128, 124, 56, 38, 'var(--ink-muted)', false)}${mid(156, 148, 'H₂CO₃', 'xp-small xp-strong')}${pair(190)}
          ${ball(246, 143, 15, RED, 'H⁺')}${mid(270, 148, '+')}${box(280, 124, 72, 38, OCHRE, bic !== 24)}${mid(316, 148, 'HCO₃⁻', 'xp-small xp-strong')}
          ${acid && i === 1 ? `${arrow(246, 92, 246, 122, RED, 4)}${mid(226, 84, 'acid adds H⁺', 'xp-small xp-strong')}` : ''}
          ${mid(45, 180, `PCO₂ ${co2}`)}${mid(316, 180, `${bic} mmol/L`)}
          <path d="M30 244H330" stroke="${DIM}" stroke-width="8" stroke-linecap="round"/><path d="M${X(7.35)} 244H${X(7.45)}" stroke="${SAGE}" stroke-width="8"/>
          ${mid(X(7.4), 272, 'normal')}${mid(X(7), 272, '7.0', 'xp-small xp-dim')}${mid(X(7.8), 272, '7.8', 'xp-small xp-dim')}${mid(X(7.12), 300, 'acidosis', 'xp-small xp-dim')}${mid(X(7.68), 300, 'alkalosis', 'xp-small xp-dim')}
          <path d="M${X(pH)} 238l-8 -13h16Z" fill="${ok ? SAGE : RED}"/>${mid(X(pH), 218, `pH ${pH.toFixed(2)}`, 'xp-strong')}`,
        read: `${facts([['HCO₃⁻ : CO₂', `<strong>${n0(ratio)} : 1</strong>`], ['pH', pH.toFixed(2)]])}<p>${say}</p><p class="xp-note">Example numbers, worked out with pH = 6.1 + log₁₀(HCO₃⁻ ÷ (0.03 × PCO₂)).</p>`
      };
    }
  },

  baro: {
    title: 'The baroreceptor loop', h: 330,
    task: 'Choose a change, then play. Watch the spikes at the sensor: do they crowd together or spread out?',
    play: ['t', 7, 'Run the loop'],
    choices: [['dir', 'Blood pressure', [['dn', 'Falls'], ['up', 'Rises']]]],
    sliders: [['t', 'Step', 0, 5, 1, v => ['start', 'sensor', 'brain', 'nerves', 'heart and vessels', 'pressure again'][v]]],
    start: { dir: 'dn', t: 0 },
    draw({ dir, t }) {
      const dn = dir === 'dn', on = (k) => t === k, c = (k, col) => (t >= k ? col : DIM), up = '↑', down = '↓';
      const node = (x, y, w, h, k, col, a, b) => `${box(x, y, w, h, c(k, col), on(k))}${mid(x + w / 2, y + 19, a, 'xp-small xp-strong')}${b ? mid(x + w / 2, y + 36, b) : ''}`;
      const gap = t < 1 ? 14 : dn ? 26 : 7;
      let spikes = 'M232 128';
      for (let x = 232; x + gap <= 346; x += gap) spikes += `H${x + gap / 2 - 2}l2 -18l2 22l1 -4H${x + gap}`;
      const say = [
        dn ? 'You stand up, and blood drops to the legs. <strong>Pressure falls.</strong>' : 'Something pushes <strong>pressure up</strong>.',
        dn ? '<strong>Less stretch, fewer impulses.</strong> The sensors sit in the carotid arteries and the aortic arch.' : '<strong>More stretch, more impulses</strong> from the carotid arteries and the aortic arch.',
        `The <strong>medulla</strong> reads ${dn ? 'the quiet signal as low' : 'the busy signal as high'} pressure.`,
        dn ? '<strong>Sympathetic up, parasympathetic down.</strong>' : '<strong>Sympathetic down, parasympathetic up.</strong>',
        dn ? 'The heart beats <strong>faster and harder</strong>, and arterioles <strong>narrow</strong>. CO and TPR rise.' : 'The heart <strong>slows</strong>, and arterioles <strong>widen</strong>. CO and TPR fall.',
        `<strong>Pressure comes back ${dn ? 'up' : 'down'}.</strong> The response cancels the change, so this is negative feedback.`
      ][t];
      return {
        svg: `${node(96, 8, 168, 46, t === 5 ? 5 : 0, RED, 'Blood pressure (MAP)', t === 5 ? 'back to normal' : dn ? `${down} falls` : `${up} rises`)}
          ${arrow(268, 31, 300, 62, c(1, BLUE), 3)}${node(226, 68, 126, 78, 1, BLUE, 'Baroreceptors', '')}${line(spikes, c(1, BLUE), 2)}${mid(289, 164, t < 1 ? 'impulses' : dn ? `impulses ${down}` : `impulses ${up}`)}
          ${arrow(300, 172, 284, 200, c(2, 'var(--violet)'), 3)}${node(212, 206, 110, 30, 2, 'var(--violet)', 'Medulla')}
          ${arrow(262, 240, 240, 268, c(3, OCHRE), 3)}${node(128, 274, 224, 46, 3, OCHRE, t < 3 ? 'Sympathetic' : `Sympathetic ${dn ? up : down}`, t < 3 ? 'Parasympathetic' : `Parasympathetic ${dn ? down : up}`)}
          ${arrow(122, 296, 76, 238, c(4, RED), 3)}${node(8, 124, 136, 108, 4, RED, 'Heart and vessels', t < 4 ? 'CO × TPR' : `CO ${dn ? up : down}   TPR ${dn ? up : down}`)}
          <circle cx="76" cy="190" r="${t < 4 ? 20 : 22}" fill="${mix(c(4, RED), 30)}" stroke="${c(4, RED)}" stroke-width="2"/><circle cx="76" cy="190" r="${t < 4 ? 11 : dn ? 6 : 16}" fill="var(--bg-sheet)" stroke="${c(4, RED)}" stroke-width="2"/>${mid(76, 227, 'arteriole', 'xp-small xp-dim')}
          ${arrow(76, 120, 110, 60, c(5, SAGE), 3)}`,
        read: `<p>${say}</p>`
      };
    }
  },

  cori: {
    title: 'The Cori cycle', h: 292,
    task: 'Play it once. Then say where ATP is gained, and where more of it is spent.',
    play: ['t', 7, 'Follow one glucose'],
    sliders: [['t', 'Step', 0, 100, 1, v => (v < 25 ? 'in muscle' : v < 50 ? 'blood, to liver' : v < 75 ? 'in liver' : 'blood, to muscle')]],
    start: { t: 0 },
    draw({ t }) {
      const k = Math.min(3, Math.floor(t / 25)), u = clamp((t - k * 25) / 25, 0, 1), R = 86, cx = 180, cy = 148;
      // Clockwise from the muscle on the left: over the top to the liver, back along the bottom
      const arc = (a) => [cx + 112 * Math.cos(a), cy - R * Math.sin(a)];
      const pos = k === 0 ? [68, cy + 34 - 68 * u] : k === 1 ? arc(Math.PI - 0.42 - (Math.PI - 0.84) * u) : k === 2 ? [292, cy - 34 + 68 * u] : arc(-0.42 - (Math.PI - 0.84) * u);
      const lac = k === 1 || (k === 0 && u > 0.5) || (k === 2 && u < 0.5);
      const sweep = (a, b) => { const [p, q] = [arc(a), arc(b)]; return `M${p[0].toFixed(1)} ${p[1].toFixed(1)}A112 ${R} 0 0 1 ${q[0].toFixed(1)} ${q[1].toFixed(1)}`; };
      const say = [
        '<strong>Muscle, short of oxygen.</strong> Glycolysis turns glucose into lactate and gains <strong>2 ATP</strong>.',
        '<strong>Lactate leaves</strong> the muscle and travels in the blood to the liver.',
        '<strong>Liver.</strong> Gluconeogenesis rebuilds glucose from lactate and spends <strong>6 ATP</strong>.',
        '<strong>Glucose returns</strong> to the muscle in the blood. One turn costs the body <strong>4 ATP</strong>, but it clears the lactate.'
      ][k];
      return {
        svg: `${line(sweep(Math.PI - 0.5, 0.5), k === 1 ? OCHRE : DIM, k === 1 ? 5 : 3)}${line(sweep(-0.5, -Math.PI + 0.5), k === 3 ? BLUE : DIM, k === 3 ? 5 : 3)}
          <path d="M68 78C96 92 104 120 100 148C96 182 86 204 68 218C50 204 40 182 36 148C32 120 40 92 68 78Z" fill="${mix(RED, k === 0 ? 30 : 12)}" stroke="${RED}" stroke-width="2"/>
          <path d="M240 112C268 92 326 94 348 112C354 140 340 176 312 196C286 206 262 192 248 170C238 150 234 128 240 112Z" fill="${mix(OCHRE, k === 2 ? 34 : 14)}" stroke="${OCHRE}" stroke-width="2"/>
          ${mid(68, 64, 'Muscle', 'xp-strong')}${mid(298, 80, 'Liver', 'xp-strong')}
          ${mid(180, 46, 'lactate in blood', `xp-small${k === 1 ? ' xp-strong' : ''}`)}${mid(180, 258, 'glucose in blood', `xp-small${k === 3 ? ' xp-strong' : ''}`)}
          ${mid(68, 242, '+ 2 ATP', 'xp-strong')}${mid(298, 224, '− 6 ATP', 'xp-strong')}
          ${mid(170, 142, 'Net cost')}${mid(170, 164, '4 ATP', 'xp-strong')}
          ${lac ? ball(pos[0], pos[1], 11, OCHRE, 'L') : ball(pos[0], pos[1], 11, BLUE, 'G')}
          ${ball(128, 284, 6, BLUE)}${txt(138, 288, 'glucose', 'xp-small')}${ball(200, 284, 6, OCHRE)}${txt(210, 288, 'lactate', 'xp-small')}`,
        read: `<p>${say}</p>`
      };
    }
  },

  b12: {
    title: 'Vitamin B12 changes partner twice', h: 330,
    task: 'Play the normal route. Then remove the parietal cells and predict where B12 gets stuck.',
    play: ['t', 7, 'Swallow B12'],
    choices: [['cell', 'Parietal cells', [['ok', 'Working'], ['no', 'Lost']]]],
    sliders: [['t', 'Place', 0, 3, 1, v => ['stomach', 'duodenum', 'small intestine', 'ileum'][v]]],
    start: { cell: 'ok', t: 0 },
    draw({ cell, t }) {
      const ok = cell === 'ok', R = 'var(--violet)', F = SAGE;
      const at = [[92, 84], [196, 110], [196, 196], [150, 284]][t];
      const on = (k) => (t === k ? ' xp-strong' : '');
      const say = [
        `<strong>Stomach.</strong> <strong>R-protein</strong> holds B12 and protects it. ${ok ? 'Parietal cells release <strong>intrinsic factor</strong>, which waits its turn.' : 'No parietal cells, so <strong>no intrinsic factor</strong> is made.'}`,
        '<strong>Duodenum.</strong> Proteases from the pancreas cut R-protein away. B12 is free.',
        ok ? '<strong>Intrinsic factor takes over</strong> and carries B12 down the gut.' : '<strong>No partner arrives.</strong> B12 travels on alone.',
        ok ? '<strong>Ileum.</strong> The wall recognizes intrinsic factor and absorbs B12 into the blood.' : '<strong>Ileum.</strong> B12 alone is hardly absorbed and is lost. The result is <strong>pernicious anemia</strong>, with large red cells.'
      ][t];
      return {
        svg: `<path d="M92 10V40C60 44 48 76 58 104C70 138 118 142 136 124C146 112 150 104 160 104V86C140 86 136 72 130 56C124 42 116 40 112 38V10Z" fill="${mix(RED, t === 0 ? 26 : 10)}" stroke="${RED}" stroke-width="2" stroke-linejoin="round"/>
          <path d="M160 95C190 92 206 104 200 138C194 176 196 206 214 226C232 252 206 284 90 284" fill="none" stroke="${OCHRE}" stroke-width="40" stroke-linecap="round"/><path d="M158 95C190 92 206 104 200 138C194 176 196 206 214 226C232 252 206 284 90 284" fill="none" stroke="${mix(OCHRE, 14)}" stroke-width="36" stroke-linecap="round"/>
          <path d="M238 92C262 80 300 84 340 74C346 86 330 100 300 104C276 108 254 108 238 106Z" fill="${mix(BLUE, t === 1 ? 34 : 12)}" stroke="${BLUE}" stroke-width="2"/>${txt(342, 64, 'pancreas', `xp-small${on(1)}`, 'end')}
          ${t === 1 ? `${arrow(244, 100, 220, 106, BLUE, 3)}${txt(246, 126, 'proteases', 'xp-small')}` : ''}
          ${txt(6, 34, 'stomach', `xp-small${on(0)}`)}${txt(152, 64, 'duodenum', `xp-small${on(1)}`)}${txt(30, 262, 'ileum', `xp-small${on(3)}`)}
          ${[[62, 108], [72, 122], [88, 131]].map(([x, y]) => (ok ? ball(x, y, 6, F) : `<circle cx="${x}" cy="${y}" r="6" fill="none" stroke="${DIM}" stroke-width="2" stroke-dasharray="3 3"/>`)).join('')}${txt(6, 152, ok ? 'parietal cells' : 'parietal cells lost', 'xp-small')}
          ${t === 0 ? line(`M${at[0] - 15} ${at[1] - 8}A17 17 0 1 1 ${at[0] - 15} ${at[1] + 8}`, R, 6) : t === 1 ? `${line(`M${at[0] - 22} ${at[1] + 22}a15 15 0 0 1 4 -14`, R, 6)}${line(`M${at[0] + 2} ${at[1] + 32}a15 15 0 0 1 -14 2`, R, 6)}` : ok ? line(`M${at[0] - 15} ${at[1] - 8}A17 17 0 1 1 ${at[0] - 15} ${at[1] + 8}`, F, 6) : ''}
          ${ball(at[0], at[1], 11, RED)}
          ${t === 3 ? (ok ? `${arrow(150, 262, 150, 236, SAGE, 4)}${mid(140, 226, 'into blood', 'xp-small xp-strong')}` : `${arrow(126, 284, 84, 284, RED, 4)}${txt(6, 318, 'lost in stool', 'xp-small xp-strong')}`) : ''}
          ${ball(252, 246, 6, RED)}${txt(264, 250, 'B12', 'xp-small')}${ball(252, 268, 6, R)}${txt(264, 272, 'R-protein', 'xp-small')}${ball(252, 290, 6, F)}${txt(264, 294, 'intrinsic factor', 'xp-small')}`,
        read: `<p>${say}</p>`
      };
    }
  },

  hairs: {
    title: 'Which of these can move?', h: 292,
    task: 'Play it and see which one moves. Then pick each name and compare length and core.',
    play: ['t', 5, 'Let them move'],
    choices: [['k', 'Look at', [['c', 'Cilia'], ['m', 'Microvilli'], ['s', 'Stereocilia']]]],
    sliders: [['t', 'Time', 0, 100, 1, () => '']],
    start: { k: 'c', t: 0 },
    draw({ k, t }) {
      const cols = [['c', 8, BLUE, 'Cilia'], ['m', 128, SAGE, 'Microvilli'], ['s', 248, OCHRE, 'Stereocilia']];
      const hair = (id, x) => {
        const y = 150;
        if (id === 'c') return Array.from({ length: 8 }, (_, i) => { const h = x + 12 + i * 11.4, b = 15 * Math.sin((t / 100) * Math.PI * 6 - i * 0.5); return `M${h} ${y}C${h} ${y - 18} ${h + b * 0.4} ${y - 30} ${h + b} ${y - 44}`; }).join('');
        if (id === 'm') return Array.from({ length: 21 }, (_, i) => `M${x + 6 + i * 4.6} ${y}v-14`).join('');
        return Array.from({ length: 11 }, (_, i) => { const h = x + 10 + i * 8.2, lean = (5 - i) * 1.9 + (i % 2 ? 2 : -2); return `M${h} ${y}C${h + 2} ${y - 30} ${h + lean} ${y - 50} ${h + lean} ${y - (i % 3 ? 84 : 76)}`; }).join('');
      };
      const core = k === 'c'
        ? `${Array.from({ length: 9 }, (_, i) => { const a = (i / 9) * 2 * Math.PI; return [-2.8, 2.8].map(d => `<circle cx="${(54 + 24 * Math.cos(a) - d * Math.sin(a)).toFixed(1)}" cy="${(250 + 24 * Math.sin(a) + d * Math.cos(a)).toFixed(1)}" r="2.8" fill="${BLUE}"/>`).join(''); }).join('')}<circle cx="49.5" cy="250" r="3.4" fill="${BLUE}"/><circle cx="58.5" cy="250" r="3.4" fill="${BLUE}"/>`
        : Array.from({ length: 7 }, (_, i) => { const a = (i / 6) * 2 * Math.PI, r = i === 6 ? 0 : 13; return `<circle cx="${(54 + r * Math.cos(a)).toFixed(1)}" cy="${(250 + r * Math.sin(a)).toFixed(1)}" r="2.6" fill="${k === 'm' ? SAGE : OCHRE}"/>`; }).join('');
      const info = {
        c: ['9 pairs + 2 in the middle', 'microtubules', [['Moves', '<strong>Yes</strong>, it beats'], ['Job', 'Sweeps fluid and mucus'], ['Where', 'Trachea, uterine tube']]],
        m: ['no microtubule core', 'actin filaments', [['Moves', 'No'], ['Job', 'Absorbs: more surface'], ['Where', 'Small intestine'], ['Looks like', 'An even brush border']]],
        s: ['same core as microvilli', 'actin filaments', [['Moves', 'No'], ['Job', 'Absorbs'], ['Where', 'Epididymis'], ['Trap', 'Named like cilia, but really <strong>long microvilli</strong>']]]
      }[k];
      return {
        svg: `${cols.map(([id, x, c, name]) => `<g opacity="${id === k ? 1 : 0.55}">${line(hair(id, x), c, id === 'm' ? 2.4 : id === 'c' ? 3 : 2.2)}<rect x="${x}" y="150" width="104" height="44" rx="4" fill="${mix(c, 18)}" stroke="${c}" stroke-width="${id === k ? 2.5 : 1.2}"/><ellipse cx="${x + 52}" cy="175" rx="13" ry="9" fill="${mix('var(--violet)', 55)}"/></g>${mid(x + 52, 40, name, `xp-small${id === k ? ' xp-strong' : ''}`)}`).join('')}
          <circle cx="54" cy="250" r="33" fill="${mix(k === 'c' ? BLUE : k === 'm' ? SAGE : OCHRE, 10)}" stroke="${k === 'c' ? BLUE : k === 'm' ? SAGE : OCHRE}" stroke-width="2"/>${core}
          ${txt(104, 232, 'Cut across one:', 'xp-small xp-dim')}${txt(104, 252, info[0], 'xp-small xp-strong')}${txt(104, 271, info[1], 'xp-small')}`,
        read: facts(info[2])
      };
    }
  }
};
