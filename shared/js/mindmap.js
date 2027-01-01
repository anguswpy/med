// Draws a mind map as one SVG, so the same drawing works on screen, on paper and in the PDF export.
// Wide: the centre with branches on both sides. Narrow (phone): the centre on top with branches below it.
import { MINDMAPS } from './mindmaps.js';
import { goTo } from './article.js';

const FONT = "'Plus Jakarta Sans', system-ui, sans-serif";
const PRINT = ['#b3372f', '#2b66a5', '#8a5a12', '#6b47a8', '#2c7a5b', '#0e6a7d'];
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
let ctx = null;
const widthOf = (text, size, weight) => {
  ctx ||= document.createElement('canvas').getContext('2d');
  ctx.font = `${weight} ${size}px ${FONT}`;
  return ctx.measureText(text).width * 1.03;
};
function wrap(text, max, size, weight) {
  const lines = [];
  let line = '';
  // A hyphenated word wider than the column may break after its hyphen
  const words = text.split(' ').flatMap(w => (widthOf(w, size, weight) > max ? w.split(/(?<=[–-])/) : [w]));
  for (const word of words) {
    const next = line ? `${line}${/[–-]$/.test(line) && !text.includes(`${line.split(' ').at(-1)} `) ? '' : ' '}${word}` : word;
    if (line && widthOf(next, size, weight) > max) { lines.push(line); line = word; } else line = next;
  }
  return [...lines, line];
}

export function getMindmap(course, topic) {
  const src = MINDMAPS[course]?.[topic];
  if (!src) return null;
  const [root, ...rows] = src.split('\n');
  const branches = [];
  for (const row of rows) {
    if (row.startsWith('# ')) branches.push({ name: row.slice(2), leaves: [] });
    else { const [sec, term, detail] = row.split(' | '); branches.at(-1).leaves.push({ sec: Number(sec), term, detail }); }
  }
  return { root, branches };
}

const T = 13.5, D = 12.5, B = 13.5, LH = 17, LEAF_GAP = 11, BRANCH_GAP = 22;

// print: fixed colours on white, for the PDF export. Otherwise the style sheet colours it.
export function mindmapSvg(map, { width, print = false }) {
  const wide = width >= 600;
  const rootW = wide ? Math.max(112, ...map.root.split(' ').map(w => widthOf(w, 15, 700) + 22)) : Math.min(230, width - 40);
  const branchW = 110;
  const gapRoot = wide ? 26 : 0, gapLeaf = wide ? 20 : 24;
  const leafW = wide ? (width - rootW) / 2 - gapRoot - branchW - gapLeaf : width - 20 - branchW - gapLeaf;
  const ink = (c) => (print ? ` fill="${{ term: '#0f172a', detail: '#475569', name: '#0f172a', root: '#ffffff' }[c]}" font-family="Plus Jakarta Sans, sans-serif"` : '');
  const text = (cls, lines, x, y, size, weight, anchor) => lines.map((l, i) =>
    `<text class="mm-${cls}" x="${x.toFixed(1)}" y="${(y + i * LH).toFixed(1)}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}"${ink(cls)}>${esc(l)}</text>`).join('');

  const items = map.branches.map((b, i) => {
    const leaves = b.leaves.map(l => {
      const term = wrap(l.term, leafW, T, 600), detail = wrap(l.detail, leafW, D, 400);
      return { ...l, lines: term, more: detail, h: (term.length + detail.length) * LH + 5 };
    });
    const name = wrap(b.name, branchW - 14, B, 600);
    const own = name.length * LH + 16;
    const inner = leaves.reduce((s, l) => s + l.h, 0) + (leaves.length - 1) * LEAF_GAP;
    return { ...b, i, leaves, name, own, inner, h: Math.max(own, inner) };
  });
  const stack = (list) => list.reduce((s, b) => s + b.h, 0) + (list.length - 1) * BRANCH_GAP;

  // Read down the left side first, then the right. Split where the two sides are closest in height.
  let cut = items.length;
  if (wide) {
    let best = Infinity;
    for (let k = 1; k < items.length; k++) { const d = Math.max(stack(items.slice(0, k)), stack(items.slice(k))); if (d < best) { best = d; cut = k; } }
  }
  const rootLines = wrap(map.root, rootW - 20, 15, 700);
  const rootH = rootLines.length * 19 + 24;
  const sides = wide ? [items.slice(0, cut), items.slice(cut)] : [items];
  const height = wide ? Math.max(rootH, ...sides.map(stack)) + 12 : rootH + 26 + stack(items) + 8;
  const rootX = wide ? (width - rootW) / 2 : 0;
  const rootY = wide ? (height - rootH) / 2 : 2;
  const col = (i) => (print ? `style="--c:${PRINT[i % 6]}"` : `data-hue="${i % 6}"`);
  const stroke = (i, w) => (print ? ` fill="none" stroke="${PRINT[i % 6]}" stroke-width="${w}" stroke-linecap="round"` : ` stroke-width="${w}"`);
  let lines = '', nodes = '';

  sides.forEach((list, s) => {
    const left = wide && s === 0;
    let y = wide ? (height - stack(list)) / 2 : rootH + 28;
    for (const b of list) {
      const mid = y + b.h / 2;
      const bx = wide ? (left ? rootX - gapRoot - branchW : rootX + rootW + gapRoot) : 20;
      const lx = left ? 0 : bx + branchW + gapLeaf;
      const inner = left ? bx + branchW : bx, outer = left ? bx : bx + branchW;
      if (wide) {
        const x0 = left ? rootX + 8 : rootX + rootW - 8, y0 = rootY + rootH / 2 + Math.max(-rootH * .3, Math.min(rootH * .3, (mid - height / 2) * .12)), m = (x0 + inner) / 2;
        lines += `<path class="mm-line" data-hue="${b.i % 6}" d="M${x0} ${y0}C${m} ${y0} ${left ? inner + 24 : inner - 24} ${mid} ${inner} ${mid}"${stroke(b.i, 4)}/>`;
      } else {
        lines += `<path class="mm-line" data-hue="${b.i % 6}" d="M7 ${mid - 14}Q7 ${mid} 20 ${mid}"${stroke(b.i, 3)}/>`;
        if (b === list.at(-1)) lines = `<path class="mm-line mm-stem" d="M7 ${rootY + rootH - 10}V${mid - 14}" stroke-width="3"/>${lines}`;
      }
      const tint = print ? ` fill="#ffffff" stroke="${PRINT[b.i % 6]}" stroke-width="2"` : '';
      nodes += `<g ${col(b.i)}><rect class="mm-branch" x="${bx}" y="${mid - b.own / 2}" width="${branchW}" height="${b.own}" rx="10"${tint}/>${text('name', b.name, bx + branchW / 2, mid - b.own / 2 + 8 + 12.5, B, 600, 'middle')}`;
      let ly = y + (b.h - b.inner) / 2;
      for (const l of b.leaves) {
        const lm = ly + l.h / 2, edge = left ? lx + leafW : lx, m = (outer + edge) / 2;
        lines += `<path class="mm-line" data-hue="${b.i % 6}" d="M${outer} ${mid}C${m} ${mid} ${m} ${lm} ${left ? edge + 6 : edge - 6} ${lm}"${stroke(b.i, 1.75)}/>`;
        const tx = left ? lx + leafW : lx, anchor = left ? 'end' : 'start', dy = ly + 14 + l.lines.length * LH;
        nodes += `<g class="mm-leaf" data-sec="${l.sec}"${print ? '' : ` role="button" tabindex="0"`}><rect class="mm-hit" x="${lx - 4}" y="${ly - 4}" width="${leafW + 8}" height="${l.h + 8}" rx="6" fill="none"/>${text('term', l.lines, tx, ly + 14, T, 600, anchor)}${text('detail', l.more, tx, dy, D, 400, anchor)}${print ? '' : `<rect class="mm-cover" x="${lx}" y="${dy - 12}" width="${leafW}" height="${l.more.length * LH - 2}" rx="5"/>`}</g>`;
        ly += l.h + LEAF_GAP;
      }
      nodes += '</g>';
      y += b.h + BRANCH_GAP;
    }
  });
  const rootFill = print ? ' fill="#0f172a"' : '';
  return `<svg class="mm" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${Math.round(width)} ${Math.ceil(height)}" role="group" aria-label="Mind map: ${esc(map.root)}">${lines}${nodes}<rect class="mm-root" x="${rootX}" y="${rootY}" width="${rootW}" height="${rootH}" rx="16"${rootFill}/>${text('root', rootLines, rootX + rootW / 2, rootY + 26, 15, 700, 'middle')}</svg>`;
}

export const mindmapDiagrams = (course, topic) => {
  const map = getMindmap(course, topic);
  return map ? [{ title: 'Mind map', svg: mindmapSvg(map, { width: 760, print: true }) }] : [];
};

export const renderMindmapHtml = (course, topic) => (getMindmap(course, topic) ? `
  <section class="note-section mm-section" id="sec-map">
    <div class="note-section-head"><h2 class="note-section-title">Mind map</h2></div>
    <div class="mm-tools"><p>Tap a point to read its section.</p><button type="button" class="btn btn-sm btn-secondary" data-mm-test aria-pressed="false">Hide the details</button></div>
    <div class="mm-stage"></div>
  </section>` : '');

export function mountMindmap(layout, course, topic) {
  const sec = layout.querySelector('#sec-map');
  const map = getMindmap(course, topic);
  if (!sec || !map) return;
  const stage = sec.querySelector('.mm-stage');
  const btn = sec.querySelector('[data-mm-test]');
  const tip = sec.querySelector('.mm-tools p');
  let last = 0;
  const points = map.branches.flatMap(b => b.leaves);
  const label = () => stage.querySelectorAll('.mm-leaf').forEach((l, i) => {
    const p = points[i], hidden = stage.classList.contains('is-testing') && !l.classList.contains('is-shown');
    l.setAttribute('aria-label', hidden ? `${p.term}. Show the detail` : `${p.term}: ${p.detail}. Go to section ${p.sec}`);
  });
  const draw = (force) => {
    // The map may sit in a hidden step, so measure the article column instead of the map itself
    const box = layout.querySelector('.article-inner');
    const w = Math.min(box.clientWidth, 800);
    if (!w || (!force && Math.abs(w - last) < 2)) return;
    last = w;
    const open = new Set([...stage.querySelectorAll('.mm-leaf')].flatMap((l, i) => (l.classList.contains('is-shown') ? [i] : [])));
    stage.innerHTML = mindmapSvg(map, { width: w });
    stage.querySelectorAll('.mm-leaf').forEach((l, i) => l.classList.toggle('is-shown', open.has(i)));
    label();
  };
  draw();
  document.fonts?.ready.then(() => stage.isConnected && draw(true));
  new ResizeObserver(() => draw()).observe(layout.querySelector('.article-inner'));

  btn.addEventListener('click', () => {
    const on = !stage.classList.contains('is-testing');
    stage.classList.toggle('is-testing', on);
    stage.querySelectorAll('.is-shown').forEach(l => l.classList.remove('is-shown'));
    label();
    btn.setAttribute('aria-pressed', on);
    btn.textContent = on ? 'Show the details' : 'Hide the details';
    tip.textContent = on ? 'Say each point aloud, then tap to check it.' : 'Tap a point to read its section.';
  });
  const pick = (leaf) => {
    if (stage.classList.contains('is-testing') && !leaf.classList.contains('is-shown')) { leaf.classList.add('is-shown'); return label(); }
    goTo(layout.querySelector(`#note-${leaf.dataset.sec}`));
  };
  stage.addEventListener('click', (e) => { const l = e.target.closest('.mm-leaf'); if (l) pick(l); });
  stage.addEventListener('keydown', (e) => {
    const l = e.target.closest('.mm-leaf');
    if (l && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); pick(l); }
  });
}
