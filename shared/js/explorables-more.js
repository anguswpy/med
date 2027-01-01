// More interactive figures: change one thing, see what follows. Loaded only by lectures that use them.
import { frame, seg, range, press, facts, glide, r1 } from './explorables.js';

const HEADS = '<defs><marker id="xp-h1" viewBox="0 0 8 8" refX="5" refY="4" markerWidth="11" markerHeight="11" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L8 4L0 8Z" class="xp-head is-on"/></marker><marker id="xp-h0" viewBox="0 0 8 8" refX="5" refY="4" markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L8 4L0 8Z" class="xp-head"/></marker></defs>';
const cell = (k, x, y, w, h, lines) => {
  const t = [].concat(lines);
  return `<g data-n="${k}" class="xp-cell"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9"/>${t.map((s, i) => `<text x="${x + w / 2}" y="${y + h / 2 + 4.5 + (i - (t.length - 1) / 2) * 15}" text-anchor="middle">${s}</text>`).join('')}</g>`;
};
const link = (k, d) => `<path data-l="${k}" d="${d}" class="xp-link"/>`;
const light = (f, nodes, links) => {
  f.all('[data-n]').forEach(n => n.classList.toggle('is-on', nodes.includes(n.dataset.n)));
  f.all('[data-l]').forEach(n => { const on = links.includes(n.dataset.l); n.classList.toggle('is-on', on); n.setAttribute('marker-end', `url(#xp-h${on ? 1 : 0})`); });
};
const dots = (pts, n, cls) => pts.slice(0, n).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.5" class="xp-dot ${cls}"/>`).join('');
// Evenly scattered, always the same points
const scatter = (x, y, w, h, n) => Array.from({ length: n }, (_, i) => [r1(x + w * ((i * 0.7549 + 0.13) % 1)), r1(y + h * ((i * 0.5698 + 0.21) % 1))]);
const on = (f, name, fn) => f.all(`[data-${name}]`).forEach(b => b.addEventListener('click', () => fn(b.dataset[name])));
const opts = (o) => Object.entries(o).map(([k, v]) => [k, v[0]]);

// ── Blood pH ────────────────────────────────────────────────
function buffer(el) {
  const C = {
    ok: ['Healthy', 24, 40], asthma: ['Severe asthma', 24, 65], dka: ['Diabetic ketoacidosis', 12, 40], vomit: ['Vomiting', 36, 40], fast: ['Over-breathing', 24, 25]
  };
  const X = (ph) => 30 + (Math.max(6.9, Math.min(7.9, ph)) - 6.9) * 300;
  const f = frame(el, {
    title: 'What tips blood pH, and what brings it back?', view: '0 0 360 268',
    art: `<path d="M180 122L160 164H200Z" class="xp-cellbody"/>
      <g data-beam><path d="M52 122H308" class="xp-beam"/><rect data-co2 class="xp-acid"/><rect data-hco class="xp-base"/><text data-tc text-anchor="middle" class="xp-strong">CO₂</text><text data-th text-anchor="middle" class="xp-strong">HCO₃⁻</text></g>
      <rect x="30" y="206" width="300" height="12" rx="6" class="xp-strip"/><rect x="${X(7.35)}" y="206" width="30" height="12" class="xp-okband"/>
      <text x="30" y="240" class="xp-small">acidemia</text><text x="330" y="240" text-anchor="end" class="xp-small">alkalemia</text><text x="${X(7.4)}" y="257" text-anchor="middle" class="xp-small">normal 7.35–7.45</text>
      <path data-ph class="xp-head is-on"/><text data-pt y="188" text-anchor="middle" class="xp-strong"></text>`,
    controls: seg('c', 'What happened?', opts(C)) + range('h', 'HCO₃⁻, set by the kidneys', 6, 45, 24) + range('p', 'PCO₂, set by the lungs', 15, 90, 40)
      + '<div class="xp-steps"><button type="button" class="btn btn-sm btn-primary" data-comp>Let the body compensate</button></div>'
  });
  let c = 'ok', comp = false, stop;
  const h = f.q('[data-in="h"]'), p = f.q('[data-in="p"]');
  const draw = () => {
    press(f, 'c', c);
    const H = +h.value, P = +p.value, ph = 6.1 + Math.log10(H / (0.03 * P)), ratio = H / (0.03 * P);
    const sc = 13 + P * 0.5, sh = 13 + H * 0.84;
    const put = (s, t, x, n) => { const r = f.q(s), q = f.q(t); r.setAttribute('x', x - n / 2); r.setAttribute('y', 118 - n); r.setAttribute('width', n); r.setAttribute('height', n); q.setAttribute('x', x); q.setAttribute('y', 110 - n); };
    put('[data-co2]', '[data-tc]', 84, sc); put('[data-hco]', '[data-th]', 276, sh);
    f.q('[data-beam]').setAttribute('transform', `rotate(${Math.max(-12, Math.min(12, (ph - 7.4) * 38))} 180 122)`);
    f.q('[data-ph]').setAttribute('d', `M${X(ph)} 205l-7 -11h14Z`); f.q('[data-pt]').setAttribute('x', X(ph)); f.q('[data-pt]').textContent = `pH ${ph.toFixed(2)}`;
    f.q('[data-out="h"]').textContent = `${H} mmol/L`; f.q('[data-out="p"]').textContent = `${P} mmHg`;
    const acid = ph < 7.35, alk = ph > 7.45, why = P > 45 && acid ? 'resp' : H < 22 && acid ? 'met' : H > 26 && alk ? 'met' : P < 35 && alk ? 'resp' : '';
    const say = !acid && !alk
      ? 'The ratio is close to 1 : 20, so pH is normal, even if both numbers have moved.'
      : `<strong>${why === 'resp' ? 'Respiratory' : 'Metabolic'} ${acid ? 'acidosis' : 'alkalosis'}.</strong> ${why === 'resp' ? `CO₂ is too ${acid ? 'high' : 'low'}. The kidneys correct it over days by ${acid ? 'keeping' : 'losing'} HCO₃⁻.` : `HCO₃⁻ is too ${acid ? 'low' : 'high'}. The lungs answer within minutes by breathing ${acid ? '<strong>deeper and faster</strong> (Kussmaul), to blow off CO₂' : 'less, to keep CO₂'}.`}`;
    f.q('[data-comp]').disabled = comp || c === 'ok' || c === 'own';
    f.read.innerHTML = `<p>${say}</p>${comp ? '<p>Compensation moved the <strong>other</strong> number in the same direction. pH comes back towards 7.4, but the cause is still there.</p>' : ''}${facts([['CO₂ : HCO₃⁻', `1 : ${Math.round(ratio)} (normal 1 : 20)`]])}<p class="xp-note">pH = 6.1 + log(HCO₃⁻ ÷ 0.03 PCO₂). Patient values are examples.</p>`;
  };
  const move = (H, P) => { const h0 = +h.value, p0 = +p.value; stop?.(); stop = glide(0, 1, 800, k => { h.value = h0 + (H - h0) * k; p.value = p0 + (P - p0) * k; draw(); }); };
  on(f, 'c', k => { c = k; comp = false; move(C[k][1], C[k][2]); });
  f.q('[data-comp]').addEventListener('click', () => { comp = true; const t = { asthma: [33, 65], dka: [12, 26], vomit: [36, 49], fast: [19, 25] }[c]; if (t) move(...t); });
  [h, p].forEach(i => i.addEventListener('input', () => { stop?.(); c = 'own'; comp = false; draw(); }));
  draw();
}

// ── Electron transport chain ────────────────────────────────
function etc(el) {
  const M = {
    ok: ['Nothing blocked', ['n', 'f', 'q', 'c', 'o'], ['p1', 'p3', 'p4', 'v'], 14, ['Normal', 'Normal', 'Made', 'Electrons fall down the chain to O₂. The energy pumps H⁺ out, and H⁺ flows back through <strong>ATP synthase</strong>.']],
    rot: ['Rotenone', ['f', 'q', 'c', 'o'], ['p3', 'p4', 'v'], 8, ['Lower', 'Lower', 'Less', 'Complex I is blocked, so NADH cannot unload. FADH₂ still enters at <strong>complex II</strong>, so some ATP is made.']],
    cn: ['Cyanide or CO', [], [], 2, ['Lost', 'Stops', 'Stops', 'Complex IV cannot pass electrons to O₂. Everything behind it <strong>backs up</strong>, so pumping stops too.']],
    oli: ['Oligomycin', [], [], 22, ['Very high', 'Falls', 'Stops', 'The H⁺ channel of ATP synthase is shut. H⁺ piles up outside until the pumps <strong>cannot push against it</strong>, so the chain slows as well.']],
    dnp: ['DNP or UCP1', ['n', 'f', 'q', 'c', 'o'], ['p1', 'p3', 'p4', 'leak'], 3, ['Lost', '<strong>Rises</strong>', 'Little or none', 'H⁺ leaks back without passing ATP synthase. The chain runs <strong>faster</strong>, and its energy leaves as <strong>heat</strong>.']]
  };
  const P = scatter(16, 38, 326, 42, 22);
  const cx = (k, x, w, n, y = 120, h = 66) => cell(k, x, y, w, h, n);
  const f = frame(el, {
    title: 'Poison the chain: what stops, and what speeds up?', view: '0 0 360 300',
    art: `${HEADS}<text x="10" y="20">Intermembrane space</text><text x="350" y="20" text-anchor="end" class="xp-small">dots = H⁺</text><text x="10" y="292">Matrix</text>
      <rect x="0" y="136" width="360" height="34" class="xp-membrane"/><g data-h></g>
      ${cx('1', 16, 38, 'I')}${cx('2', 72, 32, 'II', 144, 42)}${cx('3', 136, 38, 'III')}${cx('4', 208, 38, 'IV')}${cx('5', 292, 46, 'V')}
      ${link('p1', 'M35 116V92')}${link('p3', 'M155 116V92')}${link('p4', 'M227 116V92')}${link('v', 'M315 90V114')}${link('leak', 'M269 92V196')}
      ${link('n', 'M35 232V190')}${link('f', 'M88 232V190')}${link('q', 'M56 200H134')}${link('c', 'M176 128H206')}${link('o', 'M227 190V232')}
      <text x="35" y="248" text-anchor="middle">NADH</text><text x="88" y="248" text-anchor="middle">FADH₂</text><text x="227" y="248" text-anchor="middle" data-o2>O₂ → H₂O</text><text x="315" y="222" text-anchor="middle" data-atp class="xp-strong">ATP</text>
      <text x="112" y="217" class="xp-small">CoQ</text><text x="191" y="122" text-anchor="middle" class="xp-small">cyt c</text><text x="269" y="212" text-anchor="middle" data-tl class="xp-small">leak</text><path data-x class="xp-cut"/>`,
    controls: seg('m', 'Add a poison', opts(M))
  });
  const AT = { rot: [35, 153], cn: [227, 153], oli: [315, 153] };
  const draw = (m) => {
    press(f, 'm', m);
    const [, e, h, n, t] = M[m];
    const off = { rot: ['1'], cn: ['1', '2', '3', '4', '5'], oli: ['1', '2', '3', '4', '5'], dnp: ['5'] }[m] || [];
    light(f, ['1', '2', '3', '4', '5'].filter(x => !off.includes(x)), [...e, ...h]);
    f.q('[data-h]').innerHTML = dots(P, n, 'is-h');
    f.q('[data-atp]').style.opacity = ['ok', 'rot'].includes(m) ? 1 : 0.25; f.q('[data-o2]').style.opacity = e.includes('o') ? 1 : 0.35;
    f.q('[data-tl]').style.opacity = f.q('[data-l="leak"]').style.opacity = m === 'dnp' ? 1 : 0;
    const a = AT[m]; f.q('[data-x]').setAttribute('d', a ? `M${a[0] - 13} ${a[1] - 13}l26 26m0 -26l-26 26` : '');
    f.read.innerHTML = `<p>${t[3]}</p>${facts([['H⁺ gradient', t[0]], ['O₂ use', t[1]], ['ATP', t[2]]])}`;
  };
  on(f, 'm', draw); draw('ok');
}

// ── Fed and fasting ─────────────────────────────────────────
function fuel(el) {
  const M = {
    fed: ['After a meal', ['G', 'GL', 'F', 'B'], ['g-gl', 'g-f', 'g-b'], 'Insulin', 'Glucose is plentiful, so it is <strong>stored</strong>: first as glycogen, then the extra as fat.', 'Glucose'],
    night: ['Overnight', ['G', 'GL', 'L', 'F', 'B'], ['gl-g', 'l-g', 'g-b'], 'Glucagon', 'The liver <strong>releases</strong> glucose from glycogen, and starts making new glucose from lactate, amino acids and glycerol.', 'Glucose'],
    days: ['Days without food', ['G', 'L', 'F', 'K', 'B'], ['l-g', 'f-k', 'k-b', 'g-b'], 'Glucagon', 'Liver glycogen is used up. Fat becomes <strong>ketone bodies</strong>, which feed the brain and spare body protein. Gluconeogenesis supplies the glucose that is still needed.', 'Ketones and some glucose']
  };
  const f = frame(el, {
    title: 'Which way does the fuel flow?', view: '0 0 360 318',
    art: `${HEADS}${cell('G', 105, 12, 150, 38, 'Blood glucose')}${cell('GL', 8, 100, 116, 38, 'Liver glycogen')}${cell('F', 236, 100, 116, 38, 'Body fat')}
      ${cell('L', 8, 184, 130, 50, ['Lactate, glycerol,', 'amino acids'])}${cell('K', 236, 190, 116, 38, 'Ketone bodies')}${cell('B', 130, 270, 100, 38, 'Brain')}
      ${link('g-gl', 'M120 52L78 96')}${link('gl-g', 'M78 98L120 54')}${link('g-f', 'M240 52L282 96')}${link('l-g', 'M134 182L160 54')}${link('g-b', 'M184 52V266')}${link('f-k', 'M294 140V186')}${link('k-b', 'M276 230L234 270')}`,
    controls: seg('m', 'When did you last eat?', opts(M))
  });
  const draw = (m) => {
    press(f, 'm', m); light(f, M[m][1], M[m][2]);
    f.q('[data-l="g-gl"]').style.display = m === 'fed' ? '' : 'none'; f.q('[data-l="gl-g"]').style.display = m === 'fed' ? 'none' : '';
    f.read.innerHTML = `<p>${M[m][4]}</p>${facts([['Main hormone', `<strong>${M[m][3]}</strong>`], ['Brain runs on', M[m][5]]])}`;
  };
  on(f, 'm', draw); draw('fed');
}

// ── Lipoproteins ────────────────────────────────────────────
function lipo(el) {
  const T = {
    ch: ['Chylomicron', 32, 'is-tag', 'M120 288H170Q186 288 186 240Q186 176 250 170', 'Triglyceride from <strong>food</strong>', 'Intestine', 'Muscle and fat, which unload the triglyceride. The liver takes up what is left.'],
    vl: ['VLDL', 22, 'is-tag', 'M120 34H170Q186 34 186 90Q186 150 250 152', 'Triglyceride made by the <strong>liver</strong>', 'Liver', 'Muscle and fat. As it loses triglyceride it shrinks to IDL, then LDL.'],
    ld: ['LDL', 13, 'is-chol', 'M186 160H250', 'Mostly <strong>cholesterol</strong>', 'What is left of VLDL', 'Tissues and liver, by the LDL receptor.'],
    hd: ['HDL', 8, 'is-prot', 'M250 164Q186 160 186 100Q186 54 122 54', 'Most <strong>protein</strong>, so the densest', 'Liver and intestine', 'It collects spare cholesterol from tissues and returns it to the liver.']
  };
  const R = { ok: ['Working', 5, 'Cells take LDL in, so the level in blood stays low.'], fh: ['Faulty (FH)', 24, 'LDL cannot enter cells, so it <strong>stays in blood</strong>. Cholesterol settles in tendons (xanthomas) and arteries.'], st: ['More of them (statin)', 2, 'A statin blocks HMG-CoA reductase. The cell runs short of cholesterol, makes <strong>more LDL receptors</strong>, and clears more LDL.'] };
  const P = scatter(150, 76, 72, 186, 24);
  const f = frame(el, {
    title: 'Who carries fat where?', view: '0 0 360 324',
    art: `${HEADS}<rect x="138" y="6" width="96" height="312" rx="14" class="xp-blood"/><text x="186" y="24" text-anchor="middle" class="xp-small">blood</text>
      ${cell('liver', 8, 20, 110, 48, 'Liver')}${cell('gut', 8, 264, 110, 48, 'Intestine')}${cell('tis', 254, 136, 98, 48, 'Tissues')}
      <g data-many></g><path data-l="r" class="xp-link"/><path data-l="r2" d="M168 140Q160 76 122 64" class="xp-link"/><circle data-p cx="186" class="xp-part"/><text data-pn text-anchor="middle" class="xp-strong"></text>`,
    controls: seg('t', 'Particle', opts(T)) + `<div data-rec>${seg('r', 'LDL receptors', opts(R))}</div>`
  });
  let t = 'ch', r = 'ok';
  const draw = () => {
    press(f, 't', t); press(f, 'r', r);
    const [n, rad, cls, d, carry, from, to] = T[t], ld = t === 'ld', y = { ch: 226, vl: 100, ld: 160, hd: 106 }[t];
    f.q('[data-l="r"]').setAttribute('d', d);
    f.q('[data-l="r2"]').style.display = ld ? '' : 'none';
    light(f, { ch: ['gut', 'tis'], vl: ['liver', 'tis'], ld: r === 'fh' ? [] : ['tis', 'liver'], hd: ['tis', 'liver'] }[t], ld && r === 'fh' ? [] : ['r', 'r2']);
    f.q('[data-many]').innerHTML = ld ? dots(P, R[r][1], 'is-chol') : '';
    const p = f.q('[data-p]'); p.setAttribute('r', rad); p.setAttribute('cy', y); p.setAttribute('class', `xp-part ${cls}`); p.style.display = ld ? 'none' : '';
    const pn = f.q('[data-pn]'); pn.setAttribute('x', 186); pn.setAttribute('y', { ch: 152, vl: 178, ld: 290, hd: 190 }[t]); pn.textContent = n;
    f.q('[data-rec]').hidden = !ld;
    f.read.innerHTML = `${ld ? `<p>${R[r][2]}</p>` : ''}${facts([['Carries', carry], ['Comes from', from], ['Goes to', to]])}<p class="xp-note">Size order is right, but the sizes are not to scale.</p>`;
  };
  on(f, 't', k => { t = k; draw(); }); on(f, 'r', k => { r = k; draw(); }); draw();
}

// ── Protein sorting ─────────────────────────────────────────
function sorting(el) {
  const M = {
    ecm: ['Matrix protein', ['er', 'go', 'out'], ['a', 'b', 'out'], 'ER signal', 'Released all the time: <strong>constitutive</strong> secretion.'],
    ins: ['Insulin', ['er', 'go', 'gr', 'out'], ['a', 'b', 'gr', 'gr2'], 'ER signal', 'Waits in a granule until glucose rises: <strong>regulated</strong> secretion.'],
    lys: ['Lysosomal enzyme', ['er', 'go', 'ly'], ['a', 'b', 'ly'], 'ER signal, then <strong>mannose-6-phosphate</strong> added in the cis-Golgi', 'The M6P tag sends it to the lysosome.'],
    ice: ['Same enzyme, no M6P tag', ['er', 'go', 'out'], ['a', 'b', 'out'], 'ER signal only', '<strong>I-cell disease.</strong> Without its tag the enzyme follows the default route <strong>out of the cell</strong>. Lysosomes fill with undigested material.'],
    mit: ['Mitochondrial protein', ['fr', 'mi'], ['mi'], 'No ER signal. It has a mitochondrial targeting sequence', 'Finished on a free ribosome, then imported.'],
    nuc: ['Nuclear protein', ['fr', 'nu'], ['nu'], 'No ER signal. It has a nuclear targeting sequence', 'Finished on a free ribosome, then imported.'],
    cyt: ['Cytosolic protein', ['fr', 'cy'], ['cy'], 'None', 'With no signal at all, it stays where it was made.']
  };
  const f = frame(el, {
    title: 'Read the tag, predict the address', view: '0 0 360 326',
    art: `${HEADS}<rect x="4" y="4" width="352" height="268" rx="26" class="xp-cellbody"/>
      ${cell('nu', 16, 24, 84, 48, 'Nucleus')}${cell('er', 134, 24, 78, 48, 'Rough ER')}${cell('go', 244, 24, 88, 48, 'Golgi')}
      ${cell('fr', 16, 118, 104, 38, 'Free ribosome')}${cell('cy', 150, 118, 70, 38, 'Cytosol')}${cell('ly', 268, 130, 80, 40, 'Lysosome')}
      ${cell('mi', 16, 204, 104, 38, 'Mitochondria')}${cell('gr', 138, 204, 90, 38, 'Granule')}${cell('out', 120, 286, 170, 34, 'Outside the cell')}
      ${link('a', 'M102 48H130')}${link('b', 'M214 48H240')}${link('ly', 'M308 74V126')}${link('out', 'M251 74V282')}${link('gr', 'M246 74Q232 160 204 200')}${link('gr2', 'M183 244V282')}
      ${link('nu', 'M58 116V76')}${link('mi', 'M58 158V200')}${link('cy', 'M122 137H146')}`,
    controls: seg('m', 'Choose a protein', opts(M))
  });
  const draw = (m) => { press(f, 'm', m); light(f, M[m][1], M[m][2]); f.read.innerHTML = `${facts([['Tag', M[m][3]]])}<p>${M[m][4]}</p>`; };
  on(f, 'm', draw); draw('lys');
}

// ── Switching a signal off ──────────────────────────────────
function cascade(el) {
  const S = { on: ['Adrenaline present'], off: ['Adrenaline gone'] };
  const B = { ok: ['All work'], gtp: ['Gα cannot cut GTP'], pde: ['PDE is blocked'] };
  const P = scatter(256, 138, 88, 40, 16);
  const f = frame(el, {
    title: 'The hormone has gone. Does the signal stop?', view: '0 0 360 290',
    art: `${HEADS}<rect x="0" y="62" width="360" height="26" class="xp-membrane"/><circle cx="54" cy="26" r="9" data-horm class="xp-dot is-h"/><text x="70" y="31" data-hl>adrenaline</text>
      ${cell('R', 8, 52, 92, 46, ['β receptor'])}${cell('Gs', 134, 52, 78, 46, 'Gₛ–GTP')}${cell('AC', 246, 52, 108, 46, ['Adenylyl', 'cyclase'])}
      ${cell('cA', 246, 130, 108, 56, '')}${cell('PK', 134, 136, 78, 44, 'PKA')}${cell('T', 8, 136, 92, 44, ['Proteins get', 'phosphate'])}${cell('H', 8, 228, 150, 42, ['Heart beats faster,', 'and harder'])}
      ${link('h', 'M54 36V48')}${link('1', 'M102 75H130')}${link('2', 'M214 75H242')}${link('3', 'M300 100V126')}${link('4', 'M244 158H216')}${link('5', 'M132 158H104')}${link('6', 'M54 182V224')}
      <g data-c></g><text x="300" y="203" text-anchor="middle" data-tc>cAMP</text><text x="173" y="116" text-anchor="middle" class="xp-small" data-tg></text><text x="352" y="246" text-anchor="end" class="xp-small" data-tp></text>${link('pde', 'M300 210V230')}`,
    controls: seg('s', 'Signal', opts(S)) + seg('b', 'Off-switches', opts(B))
  });
  let s = 'on', b = 'ok';
  const draw = () => {
    press(f, 's', s); press(f, 'b', b);
    const sig = s === 'on', g = sig || b === 'gtp', c = g || b === 'pde';
    light(f, [sig && 'R', ...(g ? ['Gs', 'AC'] : []), ...(c ? ['cA', 'PK', 'T', 'H'] : [])].filter(Boolean), [...(sig ? ['h', '1'] : []), ...(g ? ['2', '3'] : []), ...(c ? ['4', '5', '6'] : []), b !== 'pde' && 'pde'].filter(Boolean));
    f.q('[data-horm]').style.opacity = f.q('[data-hl]').style.opacity = sig ? 1 : 0.15;
    f.q('[data-c]').innerHTML = dots(P, c ? (sig && b !== 'ok' ? 16 : 10) : 0, 'is-h');
    f.q('[data-n="Gs"] text').textContent = g ? 'Gₛ–GTP' : 'Gₛ–GDP';
    f.q('[data-tg]').textContent = b === 'gtp' ? 'stuck on' : 'cuts its own GTP'; f.q('[data-tp]').textContent = b === 'pde' ? 'PDE blocked' : 'PDE breaks it down';
    f.read.innerHTML = `<p>${sig
      ? 'The signal is on. Each step switches on <strong>many</strong> copies of the next, so a little hormone has a large effect. Now take the adrenaline away.'
      : b === 'ok' ? '<strong>It stops within seconds.</strong> Gα cuts GTP to GDP, PDE clears the cAMP, and phosphatases strip the phosphates.'
      : b === 'gtp' ? '<strong>It carries on.</strong> Gα stays in its GTP form, so adenylyl cyclase keeps making cAMP with no hormone at all.'
      : '<strong>It lingers.</strong> Gₛ has switched off and no new cAMP is made, but the old cAMP is not cleared, so PKA stays on.'}</p>
      ${!sig && b !== 'ok' ? `<p class="xp-note">${b === 'gtp' ? 'Cholera toxin does this in the gut (extra, not in the slides).' : 'Theophylline and high-dose caffeine do this (extra, not in the slides).'}</p>` : ''}`;
  };
  on(f, 's', k => { s = k; draw(); }); on(f, 'b', k => { b = k; draw(); }); draw();
}

// ── Iron ────────────────────────────────────────────────────
function iron(el) {
  const B = {
    low: ['Iron is low', 2, 3, false, 'Low', 'The gate stays <strong>open</strong>, so more dietary iron reaches blood.'],
    high: ['Stores full, or inflammation', 12, 5, true, 'High', 'Hepcidin <strong>destroys ferroportin</strong>. Iron is trapped in the gut cell as ferritin, and little reaches blood.'],
    hh: ['Hepcidin missing', 3, 16, false, 'None, although stores are full', '<strong>Hereditary hemochromatosis.</strong> The gate never closes. Iron keeps entering and settles in liver, heart and endocrine organs.']
  };
  const D = { heme: ['Meat (heme, Fe²⁺)'], non: ['Plants (non-heme, Fe³⁺)'] };
  const fe = scatter(146, 206, 62, 44, 12), bl = scatter(282, 32, 66, 130, 16);
  const f = frame(el, {
    title: 'Who opens the gate for iron?', view: '0 0 360 290',
    art: `${HEADS}<rect x="270" y="6" width="86" height="278" rx="14" class="xp-blood"/><rect x="118" y="6" width="120" height="278" rx="16" class="xp-cellbody"/>
      <text x="6" y="22">Gut</text><text x="178" y="26" text-anchor="middle">Gut cell</text><text x="313" y="26" text-anchor="middle">Blood</text>
      <text x="6" y="76" data-h1>heme</text>${link('he', 'M42 72H128')}<text x="42" y="60" class="xp-small">carrier</text>
      <text x="6" y="156" data-h2>Fe³⁺</text>${link('no', 'M42 152H128')}<text x="42" y="140" class="xp-small">vit C: Fe²⁺</text><text x="42" y="172" class="xp-small">DMT1</text>
      <text x="178" y="116" text-anchor="middle" class="xp-strong">Fe²⁺</text>${link('e1', 'M134 74L158 100')}${link('e2', 'M134 150L158 122')}${link('x', 'M196 111H284')}${link('st', 'M178 124V192')}
      <rect x="234" y="92" width="10" height="38" rx="4" data-gate class="xp-gatebar"/><text x="254" y="88" text-anchor="middle" class="xp-small">ferroportin</text>
      <rect x="136" y="196" width="84" height="62" rx="20" class="xp-strip"/><g data-fe></g><text x="178" y="275" text-anchor="middle">ferritin</text>
      <g data-bl></g>${link('hep', 'M312 212L250 136')}<text x="313" y="232" text-anchor="middle" data-hp class="xp-strong">hepcidin</text><text x="313" y="250" text-anchor="middle" class="xp-small">from liver</text>`,
    controls: seg('b', 'State of the body', opts(B)) + seg('d', 'Food', opts(D))
  });
  let b = 'low', d = 'heme';
  const draw = () => {
    press(f, 'b', b); press(f, 'd', d);
    const [, n, m, shut, hep, say] = B[b], heme = d === 'heme';
    light(f, [], [heme ? 'he' : 'no', heme ? 'e1' : 'e2', shut ? 'st' : 'x', shut && 'hep'].filter(Boolean));
    f.q('[data-gate]').classList.toggle('is-shut', shut); f.q('[data-hp]').style.opacity = shut ? 1 : 0.3; f.q('[data-l="hep"]').style.opacity = shut ? 1 : 0;
    f.q('[data-h1]').classList.toggle('xp-strong', heme); f.q('[data-h2]').classList.toggle('xp-strong', !heme);
    f.q('[data-fe]').innerHTML = dots(fe, n, 'is-fe'); f.q('[data-bl]').innerHTML = dots(bl, m, 'is-fe');
    f.read.innerHTML = `<p>${say}</p>${facts([['Hepcidin', hep], ['Way in', heme ? 'Heme carrier protein, then heme oxygenase frees Fe²⁺' : 'Duodenal cytochrome b with <strong>vitamin C</strong> turns Fe³⁺ into Fe²⁺, which enters by DMT1'], ['In blood', 'Fe³⁺ on transferrin']])}`;
  };
  on(f, 'b', k => { b = k; draw(); }); on(f, 'd', k => { d = k; draw(); }); draw();
}

// ── Coagulation ─────────────────────────────────────────────
function clot(el) {
  const M = {
    none: ['Nothing', [], ['Normal', 'Normal'], 'Both pathways meet at factor X and make <strong>prothrombin activator</strong>. Thrombin then turns fibrinogen into fibrin.'],
    8: ['Factor VIII', ['8'], ['Long', 'Normal'], '<strong>Hemophilia A.</strong> The intrinsic arm fails. The extrinsic arm can start a clot but cannot sustain it, so bleeding goes on.'],
    7: ['Factor VII', ['7'], ['Normal', 'Long'], 'The extrinsic arm fails. The intrinsic arm still reaches factor X.'],
    10: ['Factor X', ['X'], ['Long', 'Long'], 'The <strong>shared</strong> step fails, so neither arm can make thrombin.'],
    lys: ['Nothing, but add tPA', [], ['', ''], '<strong>Fibrinolysis.</strong> tPA turns plasminogen into plasmin, which cuts fibrin. This is how a healed clot is cleared.']
  };
  const f = frame(el, {
    title: 'Remove one factor: does a clot still form?', view: '0 0 360 348',
    art: `${HEADS}<text x="70" y="18" text-anchor="middle">Intrinsic</text><text x="290" y="18" text-anchor="middle">Extrinsic</text>
      ${cell('12', 24, 28, 92, 30, 'XII')}${cell('11', 24, 76, 92, 30, 'XI')}${cell('8', 24, 124, 92, 30, 'IX + VIII')}${cell('tf', 244, 28, 92, 30, 'Tissue factor')}${cell('7', 244, 100, 92, 30, 'VII')}
      ${cell('X', 82, 184, 196, 34, 'X → prothrombin activator')}${cell('T', 118, 244, 124, 32, 'Thrombin')}${cell('F', 118, 302, 124, 36, 'Fibrin clot')}
      ${link('a', 'M70 60V72')}${link('b', 'M70 108V120')}${link('c', 'M84 156L128 180')}${link('d', 'M290 60V96')}${link('e', 'M282 132L232 180')}${link('f', 'M180 220V240')}${link('g', 'M180 278V298')}${link('p', 'M312 320H248')}
      <text x="354" y="312" text-anchor="end" class="xp-small" data-pl>plasmin</text><path data-x class="xp-cut"/>`,
    controls: seg('m', 'What is missing?', opts(M))
  });
  const AT = { 8: [70, 139], 7: [290, 115], 10: [180, 201] };
  const draw = (m) => {
    press(f, 'm', m);
    const i = m !== '8', e = m !== '7', x = m !== '10', lys = m === 'lys';
    light(f, ['12', '11', 'tf', i && '8', e && '7', x && 'X', x && 'T', x && !lys && 'F'].filter(Boolean), ['a', 'b', 'd', i && 'c', e && 'e', x && 'f', x && 'g', lys && 'p'].filter(Boolean));
    f.q('[data-l="p"]').style.opacity = f.q('[data-pl]').style.opacity = lys ? 1 : 0;
    const a = AT[m]; f.q('[data-x]').setAttribute('d', a ? `M${a[0] - 12} ${a[1] - 12}l24 24m0 -24l-24 24` : '');
    f.read.innerHTML = `<p>${M[m][3]}</p>${lys ? '' : facts([['aPTT (intrinsic)', M[m][2][0]], ['PT (extrinsic)', M[m][2][1]]])}<p class="xp-note">Factor numbers are “reference only” in the slides (S12 p.26). Test names and hemophilia are extra.</p>`;
  };
  on(f, 'm', draw); draw('none');
}

// ── Body planes ─────────────────────────────────────────────
function planes(el) {
  const M = {
    sag: ['Sagittal', 0, 46, 'left from right'], cor: ['Coronal (frontal)', 1, 24, 'front from back'], tra: ['Transverse (axial)', 2, 100, 'top from bottom']
  };
  // Body as a stack of ellipses: [centre x, half-width, half-depth] at each height
  const parts = (z) => {
    const o = [], e = (c, r, a, b) => { const k = Math.sqrt(Math.max(0, 1 - ((z - c) / r) ** 2)); if (k > 0.05) o.push([0, a * k, b * k]); };
    if (z < 96) { const w = 8 + z * 0.075; o.push([-13, w, w], [13, w, w]); }
    else if (z < 166) { const t = (z - 96) / 70; o.push([0, 25 + 5 * Math.cos((t - 0.9) * 5), 14 + 3 * t]); }
    else if (z < 180) o.push([0, z < 172 ? 28 - (z - 166) * 3 : 8, 8]);
    if (z >= 178) e(197, 20, 15, 17);
    if (z > 84 && z < 168) { const x = 39 + (168 - z) * 0.06; o.push([-x, 6.5, 6.5], [x, 6.5, 6.5]); }
    return o;
  };
  const proj = (p) => [r1(180 + (p[0] - p[1]) * 0.94), r1(262 + (p[0] + p[1]) * 0.42 - p[2] * 1.06)];
  const poly = (pts, cls) => `<path d="M${pts.map(p => proj(p).join(' ')).join('L')}Z" class="${cls}"/>`;
  const f = frame(el, {
    title: 'Move the cut through the body', view: '40 0 280 330',
    art: '<g data-body></g>',
    controls: seg('m', 'Plane', opts(M)) + range('k', 'Move the cut', -100, 100, 0)
  });
  let m = 'sag';
  const inp = f.q('[data-in="k"]');
  const draw = () => {
    press(f, 'm', m);
    const ax = M[m][1], v = +inp.value / 100, c = ax === 2 ? 108 + v * 96 : v * M[m][2], gap = 15;
    const half = (side) => {            // side -1 = far half, 1 = half nearer the viewer
      let out = '', face = [[], []];
      for (let z = 0; z <= 217; z += 2.5) {
        if (ax === 2 && (side < 0 ? z > c : z < c)) continue;
        for (const [x, a, b] of parts(z).sort((p, q) => p[0] - q[0])) {
          const pts = []; let keep = false;
          for (let i = 0; i < 28; i++) {
            const t = i / 28 * Math.PI * 2, p = [x + a * Math.cos(t), b * Math.sin(t), z];
            if (ax < 2) { if (side < 0 ? p[ax] <= c : p[ax] >= c) keep = true; else p[ax] = c; p[ax] += side * gap; } else { keep = true; p[2] += side * gap * 0.8; }
            pts.push(p);
          }
          if (keep) out += poly(pts, 'xp-slice');
        }
      }
      if (side < 0) {
        if (ax === 2) parts(c).forEach(([x, a, b]) => { out += poly(Array.from({ length: 28 }, (_, i) => { const t = i / 28 * Math.PI * 2; return [x + a * Math.cos(t), b * Math.sin(t), c - gap * 0.8]; }), 'xp-face'); });
        else for (let z = 0; z <= 217; z += 2.5) parts(z).forEach(([x, a, b]) => {
          const off = ax === 0 ? (c - x) / a : c / b; if (Math.abs(off) >= 1) return;
          const w = Math.sqrt(1 - off * off) * (ax === 0 ? b : a), q = c - gap;
          out += poly(ax === 0 ? [[q, -w, z], [q, w, z], [q, w, z + 2.7], [q, -w, z + 2.7]] : [[x - w, q, z], [x + w, q, z], [x + w, q, z + 2.7], [x - w, q, z + 2.7]], 'xp-face');
        });
      }
      return out;
    };
    const s = 62, d = 40;
    const pl = ax === 0 ? [[c, -d, -4], [c, d, -4], [c, d, 226], [c, -d, 226]] : ax === 1 ? [[-s, c, -4], [s, c, -4], [s, c, 226], [-s, c, 226]] : [[-s, -d, c], [s, -d, c], [s, d, c], [-s, d, c]];
    f.q('[data-body]').innerHTML = half(-1) + poly(pl, 'xp-plane') + `<g class="xp-near">${half(1)}</g>`;
    const mid = m === 'sag' && Math.abs(c) < 3;
    f.q('[data-out="k"]').textContent = mid ? 'midline' : m === 'sag' ? (c > 0 ? 'towards the left' : 'towards the right') : m === 'cor' ? (Math.abs(c) < 3 ? 'middle' : c > 0 ? 'towards the front' : 'towards the back') : c > 176 ? 'head' : c > 130 ? 'chest' : c > 96 ? 'abdomen or pelvis' : 'legs';
    f.read.innerHTML = `<p>This cut separates <strong>${M[m][3]}</strong>.</p><p>${m === 'sag'
      ? mid ? 'Exactly in the midline it is the <strong>mid-sagittal</strong> (median) plane. Left and right halves are equal, and midline structures such as the hypothalamus and midbrain show together.' : 'Off the midline it is still sagittal, but no longer <strong>mid-sagittal</strong>. Midline structures are missed.'
      : m === 'cor' ? 'You look at the body face on, as in a front-view chest X-ray.' : 'CT scans are usually read in this plane. A real scan is viewed <strong>from the feet</strong>, so the patient’s right is on your left.'}</p>`;
  };
  on(f, 'm', k => { m = k; inp.value = 0; draw(); }); inp.addEventListener('input', draw); draw();
}

// ── Descent of the testis ───────────────────────────────────
function canal(el) {
  const L = [
    { k: 'tf', y: 92, w: 30, name: 'Transversalis fascia', gives: 'internal spermatic fascia' },
    { k: 'ta', y: 122, w: 0, name: 'Transversus abdominis', gives: null },
    { k: 'io', y: 152, w: 39, name: 'Internal oblique', gives: 'cremaster muscle' },
    { k: 'eo', y: 182, w: 48, name: 'External oblique', gives: 'external spermatic fascia' }
  ];
  const cx = 246;
  const f = frame(el, {
    title: 'Push the testis through the wall: what does it collect?', view: '0 0 360 350',
    art: `<text x="8" y="20" class="xp-small">inside the abdomen</text><text x="8" y="262" class="xp-small">scrotum</text>
      <path d="M0 212H180Q184 340 ${cx} 342Q308 340 312 212H360" class="xp-skin"/>
      <path data-pv class="xp-layer is-pv"/><text x="8" y="57">Peritoneum</text>
      ${L.map(l => `<path data-y="${l.k}" class="xp-layer is-${l.k}"/><text x="8" y="${l.y - 5}" data-t="${l.k}">${l.name}</text>`).join('')}
      <path data-cord class="xp-cordline"/><ellipse data-te rx="17" ry="22" class="xp-testis"/><path data-bowel class="xp-bowel"/>`,
    controls: range('d', 'Descent', 0, 100, 0) + `<div data-pvc>${seg('p', 'Tunnel of peritoneum (processus vaginalis)', [['shut', 'Closes'], ['open', 'Stays open']])}</div>`
  });
  let p = 'shut';
  const inp = f.q('[data-in="d"]');
  const draw = () => {
    press(f, 'p', p);
    const k = +inp.value / 100, ty = 74 + k * 212, got = [];
    const sleeve = (y, w, depth) => `M0 ${y}H${cx - w - 8}Q${cx - w} ${y} ${cx - w} ${y + 8}V${depth - w * 0.55}Q${cx - w} ${depth} ${cx} ${depth}Q${cx + w} ${depth} ${cx + w} ${depth - w * 0.55}V${y + 8}Q${cx + w} ${y} ${cx + w + 8} ${y}H360`;
    L.forEach((l, i) => {
      const path = f.q(`[data-y="${l.k}"]`), tip = ty + 22 + [5, 0, 11, 17][i];
      const hit = tip > l.y + 10;
      if (!l.gives) { path.setAttribute('d', `M0 ${l.y}H${hit ? cx - 58 : cx - 6}M${hit ? cx + 58 : cx + 6} ${l.y}H360`); return; }
      path.setAttribute('d', hit ? sleeve(l.y, l.w, tip) : `M0 ${l.y}H360`);
      if (ty > l.y) got.push(l);
      f.q(`[data-t="${l.k}"]`).classList.toggle('xp-strong', ty > l.y);
    });
    const done = k > 0.97, tube = done && p === 'shut';
    const top = 62, pb = ty - 6;
    f.q('[data-pv]').setAttribute('d', k < 0.04 ? `M0 ${top}H360` : tube
      ? `M0 ${top}H360M${cx + 10} ${ty - 22}Q${cx + 25} ${ty - 20} ${cx + 23} ${ty + 4}Q${cx + 19} ${ty - 12} ${cx + 10} ${ty - 22}Z`
      : `M0 ${top}H${cx + 4}Q${cx + 8} ${top} ${cx + 8} ${top + 8}V${pb - 24}Q${cx + 9} ${pb + 16} ${cx + 20} ${pb + 14}Q${cx + 25} ${pb + 8} ${cx + 23} ${pb - 22}V${top + 8}Q${cx + 23} ${top} ${cx + 28} ${top}H360`);
    f.q('[data-te]').setAttribute('cx', cx - 4); f.q('[data-te]').setAttribute('cy', ty);
    f.q('[data-cord]').setAttribute('d', `M${cx - 9} 30V${ty - 18}`);
    const hern = done && p === 'open';
    f.q('[data-bowel]').setAttribute('d', hern ? `M${cx + 16} 40V${ty - 34}` : '');
    f.q('[data-pvc]').hidden = !done; f.q('[data-out="d"]').textContent = done ? 'in the scrotum' : k < 0.04 ? 'behind the peritoneum' : ty > 92 ? 'in the inguinal canal' : 'at the deep ring';
    f.read.innerHTML = hern
      ? '<p><strong>Indirect inguinal hernia.</strong> The open tunnel lets bowel follow the same path: in at the deep ring, along the canal, towards the scrotum. Trapped bowel can lose its blood supply.</p>'
      : `<p>${done ? 'Each covering of the cord is a layer of the abdominal wall, stretched. The cut-off end of the tunnel stays as the <strong>tunica vaginalis</strong>.' : k < 0.04 ? 'The testis forms high on the back wall, <strong>behind</strong> the peritoneum. Drag the slider to bring it down.' : 'The testis pushes each layer ahead of it, like a finger into a glove.'}</p>
         ${got.length ? facts(got.map(l => [l.name, `<strong>${l.gives}</strong>`]).concat(ty > 122 ? [['Transversus abdominis', 'nothing']] : [])) : ''}`;
  };
  on(f, 'p', k => { p = k; draw(); }); inp.addEventListener('input', draw); draw();
}

export const MORE = { buffer, etc, fuel, lipo, sorting, cascade, iron, clot, planes, canal };
