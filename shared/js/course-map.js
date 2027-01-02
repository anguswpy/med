// How the lectures of a course connect. Only for courses whose topics really build on each other.
// at: column and row of each lecture. links: [from, to, words on the line, the full reason]. Keep links between neighbors so lines never cross a box.
const MAPS = {
  medu1110: {
    note: ['00', 'gives the position words used in every other lecture.'],
    at: { '01': [0, 0], '04': [1, 0], '05': [2, 0], '03': [0, 1], '02': [1, 1], '07': [2, 1], '06': [1, 2] },
    links: [
      ['04', '01', 'drives the diaphragm', 'The phrenic nerve (C3 to C5) makes the diaphragm contract, so a high cord injury can stop breathing.'],
      ['04', '05', 'makes muscle contract', 'Lower motor neurons end on muscle. Without them a muscle is weak and wastes.'],
      ['01', '02', 'loads oxygen', 'Blood in the lung capillaries picks up oxygen from the alveoli and gives up carbon dioxide.'],
      ['04', '02', 'sets the heart rate', 'The vagus nerve slows the heart and sympathetic nerves speed it up.'],
      ['05', '02', 'squeezes veins', 'Contracting leg muscles squeeze the deep veins and push blood back up to the heart.'],
      ['03', '02', 'returns leaked fluid', 'Capillaries leak fluid into the tissues. Lymph vessels bring it back to the veins at the neck.'],
      ['02', '07', 'brings blood to filter', 'The renal arteries carry blood from the aorta to the kidneys, which filter it into urine.'],
      ['05', '07', 'holds the pelvic organs', 'The pelvic floor muscles support the bladder, the uterus and the rectum.'],
      ['06', '02', 'sends nutrients by portal vein', 'The portal vein carries absorbed nutrients from the gut to the liver before they reach the heart.'],
      ['06', '03', 'sends fat as chyle', 'Lacteals in the small intestine absorb fat into lymph, which then travels up the thoracic duct.'],
      ['06', '07', 'shares the peritoneum', 'The peritoneum covers the gut, then dips between the pelvic organs. The kidneys lie behind it.']
    ]
  },
  medf1010: {
    at: { L1: [1, 0], L2: [0, 1], L4: [1, 1], L6: [2, 1], L3: [0, 2], L5: [1, 2], L7: [2, 2], L11: [0, 3], L10: [1, 3], L8: [2, 3], L12: [0, 4], L9: [2, 4] },
    links: [
      ['L1', 'L2', 'amino acids', 'Proteins are one of the four macromolecules. Amino acids are their building blocks.'],
      ['L1', 'L4', 'sugars', 'Carbohydrates are another of the four macromolecules, built from simple sugars.'],
      ['L1', 'L6', 'fats', 'Lipids are the macromolecules that avoid water, which is why they can form membranes.'],
      ['L2', 'L3', 'fold into enzymes', 'Most enzymes are proteins. Their folded shape makes the active site.'],
      ['L4', 'L5', 'glucose is fuel', 'Glycolysis splits glucose, and the rest of the pathway turns it into ATP.'],
      ['L6', 'L5', 'fat is fuel', 'Fatty acids are cut into acetyl-CoA, which enters the same citric acid cycle as glucose.'],
      ['L3', 'L5', 'run every step', 'Each step of metabolism has its own enzyme, and a few of them set the pace.'],
      ['L6', 'L7', 'build membranes', 'Phospholipids form the bilayer and cholesterol keeps its fluidity steady.'],
      ['L7', 'L5', 'house the ATP maker', 'The electron transport chain sits in the inner membrane of the mitochondrion.'],
      ['L11', 'L3', 'supply cofactors', 'Many enzymes need a mineral or a vitamin-derived coenzyme to work.'],
      ['L11', 'L5', 'carry electrons', 'NAD⁺ is made from niacin (B3) and FAD from riboflavin (B2).'],
      ['L7', 'L8', 'send cargo between them', 'Proteins made on the rough ER travel in vesicles through the Golgi to where they are needed.'],
      ['L10', 'L7', 'start at the membrane', 'Water-soluble signals cannot cross the membrane, so their receptors sit in it.'],
      ['L11', 'L10', 'act through nuclear receptors', 'Vitamins A and D switch genes on through nuclear receptors, like steroid hormones.'],
      ['L10', 'L9', 'tell cells to divide', 'Growth factor signals push a cell into the cell cycle. Lost control of this leads to cancer.'],
      ['L8', 'L9', 'pull chromosomes apart', 'Microtubules form the mitotic spindle that separates the chromosomes.'],
      ['L11', 'L12', 'build blood', 'Iron, folate and B12 are needed to make red cells. Vitamin K is needed for clotting.'],
      ['L10', 'L12', 'direct white cells', 'Cytokines are signals that tell immune cells to multiply, move or attack.']
    ]
  },
  medf1012: {
    at: { L1: [0, 0], L2: [1, 0], L3: [2, 0], L4: [0, 1], L5: [1, 1], L12: [2, 1], L9: [0, 2], L10: [1, 2], L6: [2, 2], L11: [0, 3], L8: [1, 3], L7: [2, 3] },
    links: [
      ['L1', 'L2', 'reach the synapse', 'An action potential travels down the axon. At the synapse it becomes a chemical message.'],
      ['L2', 'L3', 'hold the set point', 'The hypothalamus compares body temperature with its set point and sends out the corrections.'],
      ['L1', 'L5', 'fire each heartbeat', 'The heartbeat is an action potential that starts in the SA node and spreads through the heart.'],
      ['L2', 'L5', 'set the heart rate', 'Sympathetic nerves raise heart rate and force. Parasympathetic nerves slow the heart.'],
      ['L2', 'L12', 'control the pituitary', 'The hypothalamus links the nervous system to the hormones of the pituitary.'],
      ['L12', 'L3', 'raise heat production', 'Thyroid hormone raises the metabolic rate, so the body makes more heat.'],
      ['L4', 'L5', 'explain blood flow', 'Flow is the pressure difference divided by resistance. Narrow arterioles set most of the resistance.'],
      ['L4', 'L9', 'explain airflow too', 'The same rule works for air: pressure difference divided by airway resistance.'],
      ['L5', 'L10', 'carries the gases', 'The circulation takes oxygen from the lungs to the tissues and brings carbon dioxide back.'],
      ['L9', 'L10', 'refreshes the air', 'Ventilation brings fresh air to the alveoli, which keeps gases diffusing.'],
      ['L6', 'L5', 'fills the vessels', 'Plasma is part of the extracellular fluid. Lose fluid and blood pressure falls.'],
      ['L12', 'L6', 'control water and salt', 'ADH saves water and aldosterone saves sodium. Both act on the kidney.'],
      ['L6', 'L7', 'kept in balance by', 'Osmolarity says where water will move. The kidney decides how much water and salt stay.'],
      ['L10', 'L8', 'sets carbon dioxide', 'Breathing out carbon dioxide removes acid. Breathing too little makes the blood acidic.'],
      ['L7', 'L8', 'sets bicarbonate', 'The kidneys remove acid and keep or make bicarbonate. They take days; the lungs take minutes.'],
      ['L11', 'L8', 'can lose acid or base', 'Vomiting loses stomach acid, and diarrhea loses bicarbonate. Each shifts the pH of the blood.']
    ]
  }
};

export const hasCourseMap = (course) => Boolean(MAPS[course]);

// topics: [{ id, no, title }]. card: the lecture card beside it, redrawn by the caller
export function mountCourseMap(box, { course, topics, picked, onPick }) {
  const map = MAPS[course];
  const by = Object.fromEntries(topics.map(t => [t.id, t]));
  box.innerHTML = `<div class="cmap"><svg class="cmap-lines" aria-hidden="true"></svg>${Object.entries(map.at).map(([id, [c, r]]) =>
    `<button type="button" class="cmap-node" data-map="${id}" style="grid-area:${r + 1}/${c + 1}"><small>${by[id].no}</small>${by[id].title}</button>`).join('')}
    ${map.links.map((l, i) => `<span class="cmap-word" data-i="${i}" aria-hidden="true">${l[2]}</span>`).join('')}</div>
    ${map.note ? `<p class="cmap-note"><button type="button" data-map="${map.note[0]}">${by[map.note[0]].no}. ${by[map.note[0]].title}</button> ${map.note[1]}</p>` : ''}`;
  const field = box.querySelector('.cmap'), svg = box.querySelector('svg');
  let on = picked;
  const paint = () => {
    const near = new Set([on]);
    map.links.forEach(([a, b], i) => {
      const hit = a === on || b === on;
      if (hit) { near.add(a); near.add(b); }
      svg.children[i]?.classList.toggle('is-on', hit);
      field.querySelector(`.cmap-word[data-i="${i}"]`).classList.toggle('is-on', hit);
    });
    box.querySelectorAll('[data-map]').forEach(n => { n.setAttribute('aria-pressed', n.dataset.map === on); n.classList.toggle('is-near', near.has(n.dataset.map)); });
  };
  const draw = () => {
    if (!field.isConnected) { ro.disconnect(); return; }
    const f = field.getBoundingClientRect();
    if (!f.width) return;
    const mid = (id) => { const b = field.querySelector(`[data-map="${id}"]`).getBoundingClientRect(); return [b.left - f.left + b.width / 2, b.top - f.top + b.height / 2, b.width / 2, b.height / 2]; };
    svg.innerHTML = map.links.map(([a, b], i) => {
      const [x1, y1, w1, h1] = mid(a), [x2, y2, w2, h2] = mid(b);
      // The word sits in the middle of the visible part of the line
      const cut = (w, h) => Math.min(x1 === x2 ? 9 : w / Math.abs(x2 - x1), Math.abs(y1 - y2) < 1 ? 9 : h / Math.abs(y2 - y1));
      const t = (cut(w1, h1) + 1 - cut(w2, h2)) / 2;
      const word = field.querySelector(`.cmap-word[data-i="${i}"]`);
      word.style.left = `${x1 + (x2 - x1) * t}px`;
      word.style.top = `${y1 + (y2 - y1) * t}px`;
      return `<path d="M${x1} ${y1}L${x2} ${y2}"/>`;
    }).join('');
    paint();
  };
  const ro = new ResizeObserver(draw);
  ro.observe(field);
  box.addEventListener('click', e => { const id = e.target.closest('[data-map]')?.dataset.map; if (id) onPick(id); });
  return (id) => { on = id; paint(); };
}

// The reasons, listed in the lecture card
export function linksHtml(course, id, topics) {
  const list = MAPS[course].links.filter(l => l[0] === id || l[1] === id);
  const name = (x) => topics.find(t => t.id === x).title;
  return list.length ? `<ul class="cmap-why">${list.map(([a, b, , why]) => { const o = a === id ? b : a; return `<li><button type="button" data-map="${o}">${name(o)}</button>${why}</li>`; }).join('')}</ul>` : '';
}
