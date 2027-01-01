// MEDU1131 tissue models. Tissue keeps its slide colors (pink and blue) in both themes, on a light background like a real slide.
import { W, txt, line, arrow, facts, mountModelsFrom } from '../../shared/js/model-kit.js';

const PINK = '#F2A9C0', DEEP = '#D9668F', BLUE = '#5A4B9B', PALE = '#FBE3EA', GLASS = '#FFF9FA', MAGENTA = '#C0267E', BONE = '#EBCFA8', GEL = '#C9D3F0';
const r1 = (v) => Math.round(v * 10) / 10;
const slide = (h, y = 0) => `<rect x="4" y="${y + 4}" width="${W - 8}" height="${h}" rx="8" fill="${GLASS}" stroke="var(--border-rule)"/>`;
const label = (x, y, s, anchor = 'start', bold = false) => `<text x="${x}" y="${y}" text-anchor="${anchor}" style="fill:#3A2A3A;font-size:12px;font-weight:${bold ? 700 : 500}">${s}</text>`;
const el = (x, y, rx, ry, fill = BLUE, extra = '') => `<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="${r1(Math.max(0, rx))}" ry="${r1(Math.max(0, ry))}" fill="${fill}" ${extra}/>`;
const cell = (x, y, w, h, fill = PINK, r = 4) => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" rx="${r}" fill="${fill}" stroke="${DEEP}" stroke-width="1.2"/>`;
const times = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const rnd = (i) => { const x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };

// Epithelium from the floor (y = 196) upward
const FLOOR = 196;
function row(y, w, h, nrx, nry, shift = 0, nucleus = true, fill = PINK) {
  return times(Math.ceil(340 / w) + 1, i => { const x = 10 + i * w - shift; if (x + w < 11 || x > 349) return ''; return cell(x, y, w, h, fill) + (nucleus ? el(x + w / 2, y + h / 2, nrx, nry) : ''); });
}
function epithelium({ n, s }) {
  if (n === 'one') return s === 'flat' ? row(FLOOR - 15, 68, 15, 13, 4) : s === 'cube' ? row(FLOOR - 38, 38, 38, 9, 9) : times(13, i => cell(10 + i * 26.2, FLOOR - 92, 26.2, 92) + el(23 + i * 26.2, FLOOR - 26, 7, 12));
  if (n === 'uneven') return times(13, i => {
    const x = 10 + i * 26.2, tall = i % 3 !== 1, goblet = i % 6 === 3;
    if (!tall) return `<path d="M${x} ${FLOOR}L${x + 26.2} ${FLOOR}L${x + 13} ${FLOOR - 46}Z" fill="${PINK}" stroke="${DEEP}" stroke-width="1.2"/>${el(x + 13, FLOOR - 15, 7, 7)}`;
    return cell(x, FLOOR - 104, 26.2, 104, goblet ? PALE : PINK) + el(x + 13, FLOOR - (i % 2 ? 62 : 42), 7, 11) + (goblet ? el(x + 13, FLOOR - 88, 9, 12, '#fff', `stroke="${DEEP}"`) : times(6, k => `<path d="M${x + 3 + k * 4} ${FLOOR - 104}q2 -6 1 -12" stroke="${DEEP}" stroke-width="1.3" fill="none"/>`));
  });
  if (n === 'stretch') return s === 'flat'
    ? row(FLOOR - 16, 40, 16, 7, 5) + row(FLOOR - 30, 50, 14, 9, 4, 20) + row(FLOOR - 42, 92, 12, 15, 4, 30)
    : row(FLOOR - 26, 28, 26, 7, 8) + row(FLOOR - 52, 30, 26, 7, 7, 14) + row(FLOOR - 78, 32, 26, 8, 7, 6) + times(6, i => `<path d="M${10 + i * 56.6} ${FLOOR - 78}v-16q28 -34 56.6 0v16z" fill="${PINK}" stroke="${DEEP}" stroke-width="1.2"/>${el(38 + i * 56.6, FLOOR - 94, 9, 8)}${i % 2 ? el(50 + i * 56.6, FLOOR - 92, 7, 7) : ''}`);
  const base = row(FLOOR - 28, 26, 28, 7, 9);
  if (s === 'flat') return base + row(FLOOR - 54, 34, 26, 8, 7, 12) + row(FLOOR - 76, 42, 22, 9, 6, 4) + row(FLOOR - 90, 58, 14, 11, 4, 24) + row(FLOOR - 101, 74, 11, 13, 3, 8);
  return s === 'cube' ? base + row(FLOOR - 62, 34, 34, 8, 8, 10) : base + row(FLOOR - 50, 30, 22, 7, 7, 12) + times(13, i => cell(10 + i * 26.2, FLOOR - 126, 26.2, 76) + el(23 + i * 26.2, FLOOR - 72, 7, 11));
}
const EPI = {
  'one-flat': ['Simple squamous', 'Air sacs, blood vessels, body cavities', 'Quick exchange'],
  'one-cube': ['Simple cuboidal', 'Kidney tubules, gland ducts', 'Absorbs, secretes'],
  'one-tall': ['Simple columnar', 'Gallbladder; intestine, with microvilli', 'Absorbs, secretes'],
  'many-flat': ['Stratified squamous', 'Esophagus; skin, where the top cells lose their nuclei', 'Protects'],
  'many-cube': ['Stratified cuboidal', 'Sweat gland ducts, two layers', 'Lines larger ducts'],
  'many-tall': ['Stratified columnar', 'Rare, a few large ducts (not on the slides)', 'Protects, secretes']
};

// A tissue made of zones. Returns the zone holding v (0–100).
const zoneAt = (zones, v) => zones.findIndex((z, i) => v <= z[0] || i === zones.length - 1);

const CELLS = {
  acinar: { name: 'Pancreas cell', he: ['#8C7CC0', '#EE9DB6'], pas: [PALE, PALE], why: ['The base is <strong>blue</strong> because rough ER fills it. The top is pink with stored protein. This cell makes enzymes.', 'Little sugar here, so PAS leaves it pale.'] },
  steroid: { name: 'Steroid-making cell', he: [PINK, PINK], pas: [PALE, PALE], why: ['<strong>Pink</strong> all over: smooth ER and mitochondria take up eosin. This cell makes steroid hormones.', 'Little sugar here, so PAS leaves it pale.'] },
  goblet: { name: 'Goblet cell', he: [PINK, '#FFFFFF'], pas: [PALE, MAGENTA], why: ['The top looks <strong>empty</strong>. It is full of mucus, which H&E does not stain.', 'The mucus turns <strong>magenta</strong>. PAS stains carbohydrate.'] },
  tubule: { name: 'Kidney tubule cell', he: [PINK, PINK], pas: [PALE, PALE], why: ['<strong>Pink</strong>: packed with mitochondria. The basement membrane is hard to see.', 'The <strong>brush border</strong> and <strong>basement membrane</strong> turn magenta.'] }
};

const LAYERS = [
  [7, 'Basale', 'Dividing. One daughter cell stays, the other starts to climb.'],
  [47, 'Spinosum', 'Many-sided and strongly joined by desmosomes.'],
  [57, 'Granulosum', 'Flattening. Dark keratin granules fill the cell.'],
  [100, 'Corneum', 'Dead. No nucleus, just keratin: a waterproof sheet that will flake off.']
];
const ENTH = [
  [32, '1. Tendon', 'Fibroblasts', 'Type I', 'Parallel collagen that takes the pull.'],
  [55, '2. Soft fibrocartilage', 'Round chondrocytes in rows', 'Types I–III', 'Cushions bending near the bone. Not mineralized yet.'],
  [74, '3. Mineralized fibrocartilage', 'Large chondrocytes', 'Mostly type II, some X', 'Past the <strong>tidemark</strong>, mineral makes the tissue hard.'],
  [100, '4. Bone', 'Osteocytes, osteoblasts, osteoclasts', 'Type I', 'Fully hard. The tendon is now anchored.']
];
const PLATE = [
  [18, 'Reserve', 'Resting', 'Normal cartilage', 'Waiting. This is ordinary hyaline cartilage.'],
  [42, 'Proliferation', 'Dividing', 'New cartilage', 'Cells divide and stack like coins. <strong>The bone gets longer.</strong>'],
  [64, 'Hypertrophy', 'Swelling', 'Thin walls', 'Division stops and cells swell. <strong>The bone gets longer still.</strong>'],
  [80, 'Calcification', 'Dying', 'Hardens', 'Mineral fills the matrix and the cells die, leaving spaces.'],
  [100, 'Ossification', 'Replaced by osteoblasts', 'Bone', 'Osteoblasts move into the spaces and lay down spongy bone.']
];

export const MODELS = {
  cut: {
    title: 'One object, many shapes', h: 236,
    task: 'Make the tube look like two separate lines. Then make the ball look solid.',
    choices: [['o', 'Object', [['tube', 'Tube'], ['ball', 'Hollow ball']]]],
    sliders: [['c', 'Tilt the tube cut, or move the ball cut outward', 0, 100, 1, v => `${v}%`]],
    start: { o: 'tube', c: 0 },
    draw({ o, c }) {
      const k = c / 100; let left, right, say;
      if (o === 'tube') {
        const a = (90 - 90 * k) * Math.PI / 180, R = 34, r = 19, long = Math.min(400, R / Math.max(0.02, Math.sin(a))), li = Math.min(400, r / Math.max(0.02, Math.sin(a)));
        const dx = Math.cos(a) * 70, dy = Math.sin(a) * 62;
        left = `<rect x="18" y="84" width="128" height="58" fill="${PINK}" stroke="${DEEP}"/><rect x="18" y="97" width="128" height="32" fill="${GLASS}" stroke="${DEEP}" stroke-dasharray="4 3"/>${line(`M${82 - dx} ${113 + dy}L${82 + dx} ${113 - dy}`, '#1F7A5A', 3)}`;
        right = `<clipPath id="cutbox"><rect x="180" y="40" width="168" height="146" rx="6"/></clipPath><g clip-path="url(#cutbox)">${el(264, 113, long, R, PINK, `stroke="${DEEP}"`)}${el(264, 113, li, r, GLASS, `stroke="${DEEP}"`)}</g>`;
        say = k < 0.25 ? 'Cut straight across, a tube is a <strong>ring</strong>.' : k < 0.9 ? 'Cut at an angle, the ring stretches into an <strong>oval</strong>. The wall also looks thicker than it is.' : 'Cut lengthwise, one tube looks like <strong>two parallel walls</strong>.';
      } else {
        const d = k * 0.97, R = Math.sqrt(1 - d * d) * 62, r = Math.sqrt(Math.max(0, 0.72 * 0.72 - d * d)) * 62;
        left = `${el(82, 113, 62, 62, PINK, `stroke="${DEEP}"`)}${el(82, 113, 44.6, 44.6, GLASS, `stroke="${DEEP}" stroke-dasharray="4 3"`)}${line(`M${82 + d * 62} 46V180`, '#1F7A5A', 3)}`;
        right = el(264, 113, R, R, PINK, `stroke="${DEEP}"`) + el(264, 113, r, r, GLASS, r ? `stroke="${DEEP}"` : '');
        say = r > 20 ? 'Through the middle, a hollow ball is a <strong>ring</strong>.' : r > 0 ? 'Away from the middle, the hole looks <strong>too small</strong>.' : 'The cut missed the hole. A hollow ball now looks <strong>solid</strong>.';
      }
      return { svg: `${slide(226)}${label(82, 26, 'The object', 'middle', true)}${label(264, 26, 'On the slide', 'middle', true)}<path d="M166 36V190" stroke="${DEEP}" opacity=".35"/>${left}${right}${label(82, 212, 'green line = the cut', 'middle')}`, read: `<p>${say}</p>` };
    }
  },

  stain: {
    title: 'Predict the color', h: 236,
    task: 'Pick a cell and say its color out loud before you switch the stain.',
    choices: [['cell', 'Cell', Object.entries(CELLS).map(([id, c]) => [id, c.name])], ['stain', 'Stain', [['he', 'H&amp;E'], ['pas', 'PAS']]]],
    start: { cell: 'acinar', stain: 'he' },
    draw({ cell: id, stain }) {
      const c = CELLS[id], pas = stain === 'pas', [base, top] = c[stain], mem = pas ? MAGENTA : '#E9B9C8', brush = id === 'tubule';
      const one = (x) => `<path d="M${x} 186V70q0 -8 8 -8h48q8 0 8 8V186z" fill="${base}" stroke="${DEEP}" stroke-width="1.5"/>${top !== base ? `<path d="M${x + 4} ${id === 'goblet' ? 130 : 112}V72q0 -6 6 -6h44q6 0 6 6V${id === 'goblet' ? 130 : 112}z" fill="${top}" stroke="${DEEP}" stroke-width=".8"/>` : ''}
        ${el(x + 32, 152, id === 'goblet' ? 20 : 14, id === 'goblet' ? 8 : 14, BLUE)}${id !== 'goblet' ? el(x + 36, 150, 4, 4, '#2D2257') : ''}
        ${brush ? times(13, i => `<path d="M${x + 4 + i * 4.7} 62v-13" stroke="${pas ? MAGENTA : DEEP}" stroke-width="2.6"/>`) : ''}`;
      return {
        svg: `${slide(226)}${[16, 80, 144].map(one).join('')}<rect x="14" y="187" width="196" height="${pas ? 7 : 4}" fill="${mem}"/>
          ${label(224, 64, brush ? 'brush border' : 'top of cell')}${label(224, 156, 'nucleus: blue')}${label(224, 195, 'basement membrane')}${label(112, 220, c.name, 'middle', true)}`,
        read: `<p>${c.why[pas ? 1 : 0]}</p>`
      };
    }
  },

  epi: {
    title: 'Build an epithelium', h: 236,
    task: 'Build the lining of an air sac, then the esophagus, then a full bladder.',
    choices: [['n', 'How many layers?', [['one', 'One'], ['uneven', 'One, uneven'], ['many', 'Many'], ['stretch', 'Many, stretchy']]], ['s', 'Shape at the top', [['flat', 'Flat'], ['cube', 'Square'], ['tall', 'Tall']]]],
    start: { n: 'one', s: 'flat' },
    draw(s) {
      const [name, where, job] = s.n === 'uneven' ? ['Pseudostratified columnar', 'Trachea, bronchi', 'Traps and sweeps dust'] : s.n === 'stretch' ? ['Transitional', s.s === 'flat' ? 'Bladder, when full' : 'Bladder, when empty', 'Stretches, protects'] : EPI[`${s.n}-${s.s}`];
      return {
        svg: `${slide(226)}<rect x="10" y="${FLOOR + 3}" width="340" height="26" fill="${PALE}"/><clipPath id="epibox"><rect x="10" y="40" width="340" height="160"/></clipPath><g clip-path="url(#epibox)">${epithelium(s)}</g><rect x="10" y="${FLOOR}" width="340" height="3.5" fill="${MAGENTA}"/>
          ${label(180, 28, name, 'middle', true)}${label(18, FLOOR + 21, 'connective tissue')}`,
        read: `${facts([['Where', where], ['Job', job]])}${s.n === 'uneven' ? '<p>Short cells sit between tall ones, so nuclei lie at different heights. Every cell still touches the floor.</p>' : s.n === 'stretch' ? '<p>The same cells change shape as the bladder fills. Round tops when empty, flat when full.</p>' : ''}`
      };
    }
  },

  fibers: {
    title: 'Add fibers, then line them up', h: 236,
    task: 'Start loose. Turn it into dermis, then into a tendon.',
    presets: [['Under epithelium', { q: 20, a: 10 }], ['Dermis', { q: 85, a: 15 }], ['Tendon', { q: 95, a: 100 }]],
    sliders: [['q', 'Number of fibers', 5, 100, 5, v => `${v}%`], ['a', 'How well they line up', 0, 100, 5, v => `${v}%`]],
    start: { q: 20, a: 10 },
    draw({ q, a }) {
      const n = Math.round(6 + q * 0.62), spread = (1 - a / 100) * 1.5, reg = a > 70;
      const loose = q < 45, name = loose ? 'Loose connective tissue' : reg ? 'Dense regular' : 'Dense irregular';
      const fib = times(n, i => { const x = 20 + rnd(i) * 320, y = reg ? 44 + (i / n) * 160 : 44 + rnd(i + 50) * 160, t = (rnd(i + 99) - 0.5) * 2 * spread, L = reg ? 200 : 62, dx = Math.cos(t) * L, dy = Math.sin(t) * L; return `<path d="M${r1(x - dx)} ${r1(y - dy)}q${r1(dx / 2 - dy * 0.12)} ${r1(dy / 2 + dx * 0.12)} ${r1(dx)} ${r1(dy)}t${r1(dx)} ${r1(dy)}" stroke="${i % 3 ? '#E58BAA' : DEEP}" stroke-width="${loose ? 2.5 : 4}" fill="none" stroke-linecap="round" opacity=".85"/>`; });
      const cells = times(loose ? 12 : 9, i => { const x = 30 + rnd(i + 200) * 300, y = 54 + rnd(i + 260) * 140, t = (rnd(i + 99) - 0.5) * 114 * (1 - a / 100); return loose && i % 3 === 0 ? el(x, y, 8, 8) : `<g transform="rotate(${r1(t)} ${r1(x)} ${r1(y)})">${el(x, y, 11, 3)}</g>`; });
      const lvl = (v) => (v > 60 ? 'High' : v > 28 ? 'Medium' : 'Low'), al = a / 100;
      return {
        svg: `${slide(226)}<clipPath id="fibbox"><rect x="8" y="36" width="344" height="174" rx="6"/></clipPath><g clip-path="url(#fibbox)">${fib}${cells}</g>${label(180, 27, name, 'middle', true)}`,
        read: `${facts([['Pull side to side', lvl(q * (0.55 + 0.45 * al))], ['Pull up and down', lvl(q * 0.6 * (1 - al))]])}<p>${loose ? 'Mostly space, filled with fluid and ground substance. Good for <strong>exchange</strong>, and cells can move through it.' : reg ? 'All fibers face one way. Very strong along that line, weak across it. Like a <strong>tendon or ligament</strong>.' : 'Fibers run every way, so it resists pulls from <strong>any direction</strong>. Like the dermis.'}</p><p class="xp-note">A simplified picture of strength.</p>`
      };
    }
  },

  sarcomere: {
    title: 'Slide the filaments', h: 226,
    task: 'Contract the muscle. Watch which band never changes.',
    sliders: [['c', 'Contraction', 0, 100, 2, v => `${v}%`]],
    start: { c: 0 },
    draw({ c }) {
      const L = 3 - c / 100, u = 104, X = (v) => 180 + v * u, I = L - 1.6, gap = L - 2, z = L / 2; // lengths in µm: thick 1.6, thin 1.0
      const rows = [0, 1, 2], top = 62;
      return {
        svg: `${slide(216)}<rect x="${X(-0.8)}" y="${top - 10}" width="${1.6 * u}" height="92" fill="${DEEP}" opacity=".16"/>
          ${rows.map(i => `<path d="M${X(-0.8)} ${top + 14 + i * 24}H${X(0.8)}" stroke="${BLUE}" stroke-width="7" stroke-linecap="round"/>${times(12, k => { const x = -0.75 + k * 0.136; return Math.abs(x) < 0.1 ? '' : `<path d="M${X(x)} ${top + 14 + i * 24}l${x < 0 ? -4 : 4} -9" stroke="${BLUE}" stroke-width="2"/>`; })}`).join('')}
          ${[0, 1, 2, 3].map(i => `<path d="M${X(-z)} ${top + 2 + i * 24}h${u}M${X(z)} ${top + 2 + i * 24}h${-u}" stroke="#1F7A5A" stroke-width="3"/>`).join('')}
          ${[-1, 1].map(s => `<path d="M${X(s * z)} ${top - 12}V${top + 84}" stroke="#3A2A3A" stroke-width="4"/>${label(X(s * z), 42, 'Z line', 'middle')}`).join('')}<path d="M180 ${top - 8}V${top + 80}" stroke="${DEEP}" stroke-width="2" stroke-dasharray="4 3"/>${label(180, 42, 'M line', 'middle')}
          <path d="M${X(-0.8)} 158v6H${X(0.8)}v-6" fill="none" stroke="#3A2A3A" stroke-width="1.5"/>${label(180, 180, 'A band, dark', 'middle', true)}
          ${[-1, 1].map(s => label(X(s * (0.8 + z) / 2), 180, 'I', 'middle', true)).join('')}
          <path d="M84 200h16" stroke="${BLUE}" stroke-width="6"/>${label(106, 204, 'myosin')}<path d="M196 200h16" stroke="#1F7A5A" stroke-width="3"/>${label(218, 204, 'actin')}`,
        read: `${facts([['Sarcomere', `${L.toFixed(2)} µm`], ['A band', '1.60 µm, fixed'], ['I band', `${I.toFixed(2)} µm`]])}<p>${c < 4 ? 'Relaxed. There is a gap between the thin filaments in the middle.' : gap < 0.02 ? 'Fully overlapped. The gap is gone, yet <strong>no filament got shorter</strong>.' : 'The Z lines move in. The light band shrinks and the dark band stays the same.'}</p>`
      };
    }
  },

  myelin: {
    title: 'Race: wrapped or bare fiber', h: 226,
    task: 'Find the moment the wrapped fiber finishes. How far has the bare one gone?',
    sliders: [['t', 'Time since the start', 0, 60, 1, v => `${v} ms`], ['d', 'Fiber thickness', 1, 15, 1, v => `${v} µm`]],
    start: { t: 8, d: 10 },
    draw({ t, d }) {
      const v1 = 6 * d, v2 = Math.sqrt(d), p = [Math.min(1, v1 * t / 1000), Math.min(1, v2 * t / 1000)], th = 4 + d * 0.5, X = (q) => 24 + q * 312;
      const axon = (y) => `<path d="M24 ${y}H336" stroke="#E9B44C" stroke-width="${th}" stroke-linecap="round"/>`;
      const dot = (q, y) => `<circle cx="${X(q)}" cy="${y}" r="9" fill="#D3382F" stroke="#fff" stroke-width="2"/>`;
      return {
        svg: `${slide(216)}${label(24, 34, 'Wrapped in myelin', 'start', true)}${axon(70)}${times(8, i => `<rect x="${26 + i * 39}" y="${70 - th / 2 - 8}" width="33" height="${th + 16}" rx="8" fill="${GEL}" stroke="#7F90CF"/>`)}${dot(p[0], 70)}
          ${label(24, 116, 'Bare', 'start', true)}${axon(144)}${dot(p[1], 144)}
          <path d="M24 176H336M24 171v10M336 171v10" stroke="#3A2A3A"/>${label(24, 198, 'spine')}${label(336, 198, '1 metre away', 'end')}`,
        read: `${facts([['Wrapped', `${v1} m/s, arrives in ${Math.round(1000 / v1)} ms`], ['Bare', `${v2.toFixed(1)} m/s, arrives in ${Math.round(1000 / v2)} ms`]])}<p>The signal <strong>leaps from gap to gap</strong> in the wrapped fiber. In the bare one, every patch must fire in turn.</p><p class="xp-note">Speeds follow common textbook rules, not the slides.</p>`
      };
    }
  },

  skin: {
    title: 'Follow one skin cell', h: 268,
    task: 'Move the day slowly. Say when the cell dies.',
    choices: [['k', 'Skin', [['thin', 'Thin'], ['thick', 'Thick']]]],
    sliders: [['t', 'Day', 0, 30, 1, v => `${v}`]],
    start: { t: 0, k: 'thin' },
    draw({ t, k }) {
      const v = t / 30 * 100, z = zoneAt(LAYERS, v), thick = k === 'thick';
      const edge = thick ? [226, 200, 124, 104, 30] : [226, 200, 132, 112, 80]; // bottom of each layer, then the surface
      const lo = z ? LAYERS[z - 1][0] : 0, f = (v - lo) / (LAYERS[z][0] - lo), y = edge[z] + (edge[z + 1] - edge[z]) * f;
      const fills = ['#C7B4DE', PINK, '#D58FB4', '#F7C6C0'];
      const shape = [[10, 12, 6, 8], [15, 12, 7, 6], [19, 7, 8, 3], [22, 4, 0, 0]][z];
      return {
        svg: `${slide(258)}<rect x="10" y="226" width="226" height="30" fill="${PALE}"/>${label(18, 246, 'dermis')}
          ${fills.map((c, i) => `<rect x="10" y="${edge[i + 1]}" width="226" height="${edge[i] - edge[i + 1]}" fill="${c}" opacity="${i === z ? 1 : .5}"/>`).join('')}
          ${times(8, i => i === 3 ? '' : el(26 + i * 28, 213, 6, 8))}${[0, 1, 2].map(r => times(7, i => el(26 + i * 31 + (r % 2) * 10, 188 - r * 22 - (thick ? 2 : 0) + r * 1, 6, 5, BLUE, 'opacity=".55"'))).join('')}${times(6, i => el(34 + i * 36, (edge[2] + edge[3]) / 2, 9, 3, BLUE, 'opacity=".8"'))}
          ${times(thick ? 8 : 4, i => `<path d="M10 ${edge[4] + 6 + i * ((edge[3] - edge[4]) / (thick ? 8 : 4))}q56 6 113 0t113 0" stroke="${DEEP}" stroke-width="1" fill="none" opacity=".5"/>`)}
          <rect x="10" y="225" width="226" height="3" fill="${MAGENTA}"/>
          ${el(110, y, shape[0] + 3, shape[1] + 3, '#FFE9A8', 'stroke="#1F7A5A" stroke-width="3"')}${shape[2] ? el(110, y, shape[2], shape[3]) : ''}
          ${LAYERS.map((l, i) => label(244, (edge[i] + edge[i + 1]) / 2 + 4, l[1], 'start', i === z)).join('')}`,
        read: `${facts([['Layer', LAYERS[z][1]], ['Alive?', z === 3 ? 'No' : 'Yes']])}<p>${LAYERS[z][2]}</p>${thick ? '<p>Thick skin, as on the palm, has a much thicker corneum and no hair.</p>' : ''}<p class="xp-note">The full trip takes up to about a month. Days are approximate.</p>`
      };
    }
  },

  enthesis: {
    title: 'Walk from tendon to bone', h: 246,
    task: 'Find the point where the tissue turns hard. What is that line called?',
    sliders: [['x', 'Position', 0, 100, 1, v => `${v}%`]],
    start: { x: 10 },
    draw({ x }) {
      const z = zoneAt(ENTH, x), X = (v) => 14 + v * 3.32, e = [0, ...ENTH.map(q => q[0])], fills = [PINK, '#E3C3E2', '#B9A6D6', BONE];
      const hard = (v) => 1 / (1 + Math.exp(-(v - 60) / 6));
      const pts = Array.from({ length: 51 }, (_, i) => `${i ? 'L' : 'M'}${r1(X(i * 2))} ${r1(218 - hard(i * 2) * 50)}`).join('');
      return {
        svg: `${slide(236)}${fills.map((c, i) => `<rect x="${X(e[i])}" y="34" width="${(e[i + 1] - e[i]) * 3.32}" height="104" fill="${c}" opacity="${i === z ? 1 : .55}"/>`).join('')}
          ${times(9, i => `<path d="M14 ${42 + i * 11.5}H${X(66)}" stroke="${DEEP}" stroke-width="2" opacity=".6"/>`)}${times(8, i => el(28 + (i % 4) * 25, 48 + i * 11.5, 9, 2.4))}
          ${times(8, i => { const cx = X(36 + (i % 4) * 5), cy = 52 + Math.floor(i / 4) * 46 + (i % 2) * 12; return el(cx, cy, 6.5, 6.5, '#fff', `stroke="${BLUE}"`) + el(cx, cy, 3, 3); })}${times(4, i => { const cx = X(60 + (i % 2) * 8), cy = 56 + Math.floor(i / 2) * 48; return el(cx, cy, 9, 9, '#fff', `stroke="${BLUE}"`) + el(cx, cy, 4, 4); })}
          ${times(9, i => el(X(79 + (i % 3) * 8), 52 + Math.floor(i / 3) * 34, 6, 3.5))}
          <path d="M${X(55)} 34V138" stroke="${BLUE}" stroke-width="4"/>${label(X(55), 27, 'tidemark', 'middle')}
          ${pts ? `<path d="${pts}" fill="none" stroke="#1F7A5A" stroke-width="3"/>` : ''}${label(18, 164, 'hardness')}<circle cx="${X(x)}" cy="${218 - hard(x) * 50}" r="6" fill="#1F7A5A"/>
          <path d="M${X(x)} 34V228" stroke="#1F7A5A" stroke-width="2.5" stroke-dasharray="5 4"/>`,
        read: `${facts([['Zone', ENTH[z][1]], ['Cells', ENTH[z][2]], ['Collagen', ENTH[z][3]]])}<p>${ENTH[z][4]}</p>`
      };
    }
  },

  plate: {
    title: 'The life of one growth plate cell', h: 300,
    task: 'Follow the cell down. Which two stages make the bone longer?',
    sliders: [['t', 'Stage of life', 0, 100, 1, v => (v < 50 ? 'early' : v < 80 ? 'late' : 'end')]],
    start: { t: 5 },
    draw({ t }) {
      const z = zoneAt(PLATE, t), Y = (v) => 14 + v * 2.72, e = [0, ...PLATE.map(q => q[0])], fills = ['#D5DDF5', '#C3CDF0', '#CFC6EC', '#D9C7C9', BONE];
      const size = (v) => (v < 18 ? [8, 7] : v < 42 ? [17, 4.5] : v < 64 ? [15, 6 + (v - 42) * 0.24] : v < 80 ? [15, 11] : [0, 0]);
      const col = (cx, off) => times(18, i => { const v = 5 + i * 5.3 + off; if (v > 80) return ''; const [a, b] = size(v), dead = v > 66; if (v < 18 && i % 2) return ''; return el(cx + (v < 18 ? off * 5 : 0), Y(v), a, v >= 42 ? Math.min(b, 6.4) : b, '#fff', `stroke="${BLUE}" stroke-width="1.2"${dead ? ' stroke-dasharray="3 2"' : ''}`) + (dead ? '' : el(cx + (v < 18 ? off * 5 : 0), Y(v), 4, Math.min(3.4, b * 0.6))); });
      const [a, b] = size(t);
      return {
        svg: `${slide(290)}${fills.map((c, i) => `<rect x="12" y="${Y(e[i])}" width="210" height="${(e[i + 1] - e[i]) * 2.72}" fill="${c}" opacity="${i === z ? 1 : .6}"/>${label(230, Y((e[i] + e[i + 1]) / 2) + 4, PLATE[i][1], 'start', i === z)}`).join('')}
          ${col(44, 0)}${col(88, 1.2)}${col(190, .6)}${times(4, i => `<rect x="${22 + i * 52}" y="${Y(82)}" width="16" height="44" rx="5" fill="#C99A5B"/>`)}${times(8, i => el(36 + i * 25 - (i % 2) * 4, Y(86 + (i % 3) * 4), 5, 4, BLUE))}
          ${t <= 80 ? el(139, Y(t), a + 6, b + 4, '#FFE9A8', `stroke="#1F7A5A" stroke-width="3"${t > 66 ? ' stroke-dasharray="4 3"' : ''}`) + (t > 66 ? '' : el(139, Y(t), 5, Math.min(5, b * 0.7))) : `<rect x="118" y="${Y(t) - 8}" width="42" height="16" rx="5" fill="#C99A5B" stroke="#1F7A5A" stroke-width="3"/>`}
          ${arrow(338, 120, 338, 236, '#3A2A3A', 2)}${label(338, 110, 'shaft', 'middle')}`,
        read: `${facts([['Cell', PLATE[z][2]], ['Matrix', PLATE[z][3]]])}<p>${PLATE[z][4]}</p>`
      };
    }
  }
};

export const mountModels = (root) => mountModelsFrom(MODELS, root);
