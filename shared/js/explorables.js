// Small interactive figures placed beside the lecture text they explain. Plain SVG, no libraries.
const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const r1 = (n) => Math.round(n * 10) / 10;

export function frame(el, { title, view, art, controls, wideStage = false }) {
  el.innerHTML = `
    <figure class="xp ${wideStage ? 'is-wide' : ''}">
      <h4 class="xp-title">${title}</h4>
      <div class="xp-body">
        <div class="xp-stage"><svg viewBox="${view}" role="img" aria-label="${title}">${art}</svg></div>
        <div class="xp-side">${controls}<div class="xp-read" aria-live="polite"></div></div>
      </div>
    </figure>`;
  const q = (s) => el.querySelector(s);
  return { q, all: (s) => [...el.querySelectorAll(s)], svg: q('svg'), read: q('.xp-read') };
}
export const seg = (name, label, opts) => `
  <div class="xp-seg" role="group" aria-label="${label}">
    <span class="xp-label">${label}</span>
    <div>${opts.map(([v, t]) => `<button type="button" data-${name}="${v}" aria-pressed="false">${t}</button>`).join('')}</div>
  </div>`;
export const range = (id, label, min, max, val) => `
  <label class="xp-range"><span><span class="xp-label">${label}</span><output data-out="${id}"></output></span>
  <input type="range" data-in="${id}" min="${min}" max="${max}" value="${val}"></label>`;
export const press = (f, name, value) => f.all(`[data-${name}]`).forEach(b => b.setAttribute('aria-pressed', b.dataset[name] === value));
export const facts = (rows) => `<dl>${rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>`;

// Moves a number to a target, stopping if the figure leaves the page
export function glide(from, to, ms, draw, done) {
  if (calm()) { draw(to); done?.(); return () => {}; }
  let raf; const t0 = performance.now();
  const step = (t) => {
    const k = Math.min(1, (t - t0) / ms);
    draw(from + (to - from) * (1 - (1 - k) ** 3));
    if (k < 1) raf = requestAnimationFrame(step); else done?.();
  };
  raf = requestAnimationFrame(step);
  return () => cancelAnimationFrame(raf);
}

// ── Breathing ───────────────────────────────────────────────
function breathing(el) {
  const STATES = {
    out: [0, 'Quiet breath out', 'No muscle contracts. The lungs and chest wall spring back (<strong>elastic recoil</strong>) and the diaphragm domes up.', []],
    in: [1, 'Quiet breath in', 'The <strong>diaphragm</strong> (phrenic nerve) contracts and flattens. The <strong>external intercostals</strong> lift the ribs. The chest gets bigger, so air flows in.', ['dia', 'ext']],
    deep: [2, 'Deep breath in', 'The <strong>scalenes</strong> and <strong>sternocleidomastoid</strong> also pull up the upper ribs and sternum. Only now does the lung fill the costodiaphragmatic recess.', ['dia', 'ext', 'neck']],
    force: [-1, 'Forced breath out', 'The <strong>internal intercostals</strong> pull the ribs down. The <strong>abdominal muscles</strong> push the diaphragm up.', ['int', 'abd']]
  };
  const f = frame(el, {
    title: 'Which muscles move each breath?', view: '0 0 360 300',
    art: `
      <defs><clipPath id="xp-lung"><path data-clip /></clipPath></defs>
      <path data-abd class="xp-muscle" /><path data-skin class="xp-line" />
      <g clip-path="url(#xp-lung)"><path data-lung="-1" class="xp-lung" /><path data-lung="1" class="xp-lung" /></g>
      <path d="M180 34V84M180 84l-20 22M180 84l20 22" class="xp-airway" />
      <g data-ribs></g><path data-dia class="xp-muscle xp-thick" />
      <path data-neck class="xp-muscle xp-thick" />
      <text data-tdia x="180" text-anchor="middle">diaphragm</text>
      <text x="238" y="40" data-tneck>neck muscles</text><text x="286" y="130" data-trib>intercostals</text><text x="286" y="286" data-tabd>abdominals</text>`,
    controls: seg('b', 'Choose a breath', Object.entries(STATES).map(([k, s]) => [k, s[1]]))
  });
  let v = 0, stop;
  const draw = (x) => {
    v = x;
    const W = 84 + 9 * v, lift = 5 * v, base = 222, h = 36 - 15 * v, cx = 180;
    const curve = `M${cx - W} ${base}Q${cx} ${base - 2 * h} ${cx + W} ${base}`;
    f.q('[data-dia]').setAttribute('d', curve);
    f.q('[data-clip]').setAttribute('d', `${curve}V0H${cx - W}Z`);
    const top = 78 - lift * 0.8, inW = W - 9;
    f.all('[data-lung]').forEach(p => {
      const s = Number(p.dataset.lung);
      const x0 = (d) => cx + s * d;
      const low = Math.min(base - 2, base - 12 + 6 * v);
      p.setAttribute('d', `M${x0(16)} ${top + 34}C${x0(14)} ${top} ${x0(40)} ${top - 6} ${x0(inW * 0.68)} ${top + 30}C${x0(inW)} ${top + 70} ${x0(inW)} ${base - 50} ${x0(inW)} ${low}L${x0(14)} ${low}Z`);
    });
    f.q('[data-skin]').setAttribute('d', `M${cx - 24} 24V56Q${cx - W - 8} ${66 - lift} ${cx - W - 10} 120V${base}Q${cx - W - 4} 260 ${cx - W + 2} 292M${cx + 24} 24V56Q${cx + W + 8} ${66 - lift} ${cx + W + 10} 120V${base}Q${cx + W + 4} 260 ${cx + W - 2} 292`);
    const prof = [0.6, 0.8, 0.92, 0.98, 1, 1];
    let ribs = '', inter = '';
    prof.forEach((p, i) => {
      const y = 92 + i * 21 - lift, e = y + 14 - lift;
      [-1, 1].forEach(s => {
        ribs += `M${cx + s * 7} ${y}Q${cx + s * W * p * 0.75} ${y - 6} ${cx + s * W * p} ${e}`;
        if (i < 5) { const n = prof[i + 1]; inter += `M${cx + s * (W * p - 5)} ${e + 2}L${cx + s * (W * n - 9)} ${e + 17}M${cx + s * (W * p - 14)} ${e - 1}L${cx + s * (W * n - 18)} ${e + 14}`; }
      });
    });
    f.q('[data-ribs]').innerHTML = `<path d="${ribs}" class="xp-rib"/><path d="M${cx} ${86 - lift}V${176 - lift}" class="xp-rib"/><path data-int d="${inter}" class="xp-muscle"/>`;
    f.q('[data-neck]').setAttribute('d', `M${cx - 9} ${84 - lift}L${cx - 30} 28M${cx + 9} ${84 - lift}L${cx + 30} 28`);
    f.q('[data-abd]').setAttribute('d', [-1, 1].map(s => `M${cx + s * (W - 2)} ${base + 10}Q${cx + s * (W - 8 + 7 * v)} 258 ${cx + s * (W - 6)} 292H${cx + s * (W - 18)}Q${cx + s * (W - 20 + 7 * v)} 258 ${cx + s * (W - 14)} ${base + 10}Z`).join(''));
    f.q('[data-tdia]').setAttribute('y', base - h + 20);
    light();
  };
  let key = 'in';
  const light = () => {
    const on = STATES[key][3];
    const set = (s, yes) => f.all(s).forEach(n => n.classList.toggle('is-on', yes));
    set('[data-dia],[data-tdia]', on.includes('dia')); set('[data-int],[data-trib]', on.includes('ext') || on.includes('int'));
    set('[data-neck],[data-tneck]', on.includes('neck')); set('[data-abd],[data-tabd]', on.includes('abd'));
  };
  const pick = (k, first) => {
    key = k; press(f, 'b', k); f.read.innerHTML = `<p>${STATES[k][2]}</p><p class="xp-key"><i class="is-on"></i>Contracting now</p>`;
    stop?.(); if (first) draw(STATES[k][0]); else stop = glide(v, STATES[k][0], 900, draw);
  };
  f.all('[data-b]').forEach(b => b.addEventListener('click', () => pick(b.dataset.b)));
  pick('in', true);
}

// ── Blood through the heart ─────────────────────────────────
function heart(el) {
  const S = [
    ['Body tissues', 'Blood gives up oxygen in the capillaries.', 'M180 332', 0],
    ['Venae cavae', 'The <strong>SVC</strong> and <strong>IVC</strong> return blood from the body. The <strong>coronary sinus</strong> returns it from the heart wall.', 'M180 332H72V210', 0],
    ['Right atrium', 'Receives all three venous inlets.', 'M72 210V140H126', 0],
    ['Tricuspid valve', 'Right AV valve. Open while the ventricle is relaxed.', 'M126 140L130 172', 0, 'av'],
    ['Right ventricle', 'Pumps to the lungs only, so its wall is thinner.', 'M130 172L142 222', 0],
    ['Pulmonary valve', 'Semilunar. Pushed open when the ventricle contracts.', 'M142 222Q166 222 166 178', 0, 'sl'],
    ['Pulmonary trunk', 'Splits into the pulmonary arteries. These carry <strong>deoxygenated</strong> blood.', 'M166 178V88', 0],
    ['Lungs', 'Blood picks up oxygen.', 'M166 88V34', 1],
    ['Pulmonary veins', 'These carry <strong>oxygenated</strong> blood.', 'M166 34H234V84', 1],
    ['Left atrium', 'Receives blood from the pulmonary veins.', 'M234 84V140', 1],
    ['Mitral valve', 'Left AV valve, also called bicuspid.', 'M234 140L230 172', 1, 'av'],
    ['Left ventricle', 'Thickest wall: it must push blood round the whole body.', 'M230 172L218 222', 1],
    ['Aortic valve', 'Semilunar. Pushed open when the ventricle contracts.', 'M218 222Q194 222 194 178', 1, 'sl'],
    ['Aorta', 'Carries blood to the body. The coronary arteries leave just above the valve.', 'M194 178V108Q194 86 216 86H270Q292 86 292 108V332H180', 1]
  ];
  const leaf = (k, x, y, w) => `<g data-valve="${k}" class="xp-valve"><path data-open d="M${x - w} ${y}l${w * 0.35} ${k === 'av' ? w : -w}M${x + w} ${y}l${-w * 0.35} ${k === 'av' ? w : -w}"/><path data-shut d="M${x - w} ${y}L${x} ${y + (k === 'av' ? 4 : -4)}L${x + w} ${y}"/></g>`;
  const f = frame(el, {
    title: 'Follow one drop of blood', view: '0 0 360 360',
    art: `
      <path d="M180 332H72V140H112" class="xp-vessel is-blue"/><path d="M194 190V108Q194 86 216 86H270Q292 86 292 108V332H180" class="xp-vessel is-red"/>
      <path d="M234 34V120" class="xp-casing"/><path d="M180 34H234V120" class="xp-vessel is-red"/>
      <path d="M100 126Q100 100 130 100H230Q262 100 262 130V216Q262 246 196 274Q186 278 176 274Q100 246 100 210Z" class="xp-heart"/>
      <rect data-c="2" x="108" y="112" width="46" height="52" rx="12" class="xp-chamber is-blue"/><path data-c="4" d="M108 178H176V252Q108 236 108 204Z" class="xp-chamber is-blue"/>
      <rect data-c="9" x="206" y="112" width="46" height="52" rx="12" class="xp-chamber is-red"/><path data-c="11" d="M186 184H244V206Q244 232 186 250Z" class="xp-chamber is-red xp-wall"/>
      <path d="M166 190V34" class="xp-casing"/><path d="M166 190V34" class="xp-vessel is-blue"/><path d="M194 190V108Q194 86 216 86" class="xp-vessel is-red"/>
      <rect x="120" y="12" width="120" height="40" rx="20" class="xp-box"/><text x="206" y="37" text-anchor="middle">Lungs</text>
      <rect x="120" y="312" width="120" height="40" rx="20" class="xp-box"/><text x="212" y="337" text-anchor="middle">Body</text>
      <text x="131" y="142" text-anchor="middle">RA</text><text x="136" y="220" text-anchor="middle">RV</text><text x="229" y="142" text-anchor="middle">LA</text><text x="216" y="220" text-anchor="middle">LV</text>
      <text x="60" y="230" text-anchor="end" class="xp-dim">veins</text><text x="304" y="230" class="xp-dim">aorta</text>
      ${leaf('av', 131, 171, 13)}${leaf('av', 229, 171, 13)}${leaf('sl', 166, 180, 9)}${leaf('sl', 194, 180, 9)}
      <circle data-drop r="8" class="xp-drop"/>`,
    controls: seg('m', 'Show', [['drop', 'Path of blood'], ['sound', 'Valves and sounds']]) + `
      <div data-panel="drop" class="xp-steps"><button type="button" class="btn btn-sm btn-secondary" data-go="-1">Back</button><button type="button" class="btn btn-sm btn-primary" data-go="1">Next stop</button></div>
      <div data-panel="sound">${seg('p', 'The ventricles', [['con', 'Contract'], ['rel', 'Relax']])}</div>`
  });
  let i = 0, mode = 'drop', phase = 'con', stop;
  const drop = f.q('[data-drop]');
  const ruler = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  const place = (n, k) => { ruler.setAttribute('d', S[n][2]); const p = ruler.getPointAtLength(ruler.getTotalLength() * k); drop.setAttribute('cx', p.x); drop.setAttribute('cy', p.y); };
  const valves = (open) => f.all('[data-valve]').forEach(v => v.classList.toggle('is-open', v.dataset.valve === open));
  const show = (dir) => {
    press(f, 'm', mode);
    f.all('[data-panel]').forEach(p => { p.hidden = p.dataset.panel !== mode; });
    drop.style.display = mode === 'drop' ? '' : 'none';
    stop?.();
    if (mode === 'sound') {
      press(f, 'p', phase);
      const con = phase === 'con';
      valves(con ? 'sl' : 'av');
      f.all('[data-c]').forEach(c => c.classList.toggle('is-on', ['4', '11'].includes(c.dataset.c) === con));
      f.read.innerHTML = con
        ? facts([['Sound', '<strong>S1, “lub”</strong>: the AV valves close'], ['AV valves', 'Shut. Ventricular pressure is now higher than atrial. Chordae tendineae and papillary muscles hold the cusps.'], ['Semilunar valves', 'Pushed open. Blood leaves the heart.']])
        : facts([['Sound', '<strong>S2, “dup”</strong>: the semilunar valves close'], ['Semilunar valves', 'Shut. Blood falls back and fills the cusps.'], ['AV valves', 'Open. Atrial pressure is higher, so the ventricles fill.']]);
      return;
    }
    const s = S[i];
    valves(s[4] || (i >= 5 && i <= 6 || i === 13 ? 'sl' : 'av'));
    f.all('[data-c]').forEach(c => c.classList.toggle('is-on', Number(c.dataset.c) === i));
    drop.classList.toggle('is-red', !!s[3]);
    f.read.innerHTML = `<p><span class="xp-count">${i + 1} of ${S.length}</span><strong>${s[0]}</strong></p><p>${s[1]}</p>`;
    if (dir > 0) stop = glide(0, 1, 700, k => place(i, k)); else place(i, 1);
  };
  f.all('[data-go]').forEach(b => b.addEventListener('click', () => { const d = Number(b.dataset.go); i = (i + d + S.length) % S.length; show(d); }));
  f.all('[data-m]').forEach(b => b.addEventListener('click', () => { mode = b.dataset.m; show(0); }));
  f.all('[data-p]').forEach(b => b.addEventListener('click', () => { phase = b.dataset.p; show(0); }));
  show(0);
}

// ── Lymph drainage ──────────────────────────────────────────
function lymph(el) {
  const T = 'L150 178V112Q150 94 166 92';
  const P = {
    rHead: ['Right head and neck', 'M138 46L134 92', 'R'], rArm: ['Right arm', 'M80 206L104 100L134 92', 'R'], rChest: ['Right chest', 'M126 132L134 92', 'R'],
    lHead: ['Left head and neck', 'M162 46L166 92', 'L'], lArm: ['Left arm', 'M220 206L196 100L166 92', 'L'], lChest: ['Left chest', 'M174 132L166 92', 'L'],
    gut: ['Abdomen', `M150 208${T}`, 'C'], rLeg: ['Right leg', `M124 366L132 232${T}`, 'C'], lLeg: ['Left leg', `M176 366L168 232${T}`, 'C']
  };
  const shape = {
    rHead: 'M149 14C131 14 124 28 124 42C124 55 131 65 138 69V80H149Z', lHead: 'M151 14C169 14 176 28 176 42C176 55 169 65 162 69V80H151Z',
    rArm: 'M104 88Q92 90 89 104L66 204Q66 218 78 219Q89 218 92 208L106 148Z', lArm: 'M196 88Q208 90 211 104L234 204Q234 218 222 219Q211 218 208 208L194 148Z',
    rChest: 'M149 82H122Q107 84 107 98L109 156H149Z', lChest: 'M151 82H178Q193 84 193 98L191 156H151Z',
    gut: 'M109 159H191L190 220H110Z', rLeg: 'M110 223H148L142 372Q140 386 128 386Q116 386 115 372Z', lLeg: 'M190 223H152L158 372Q160 386 172 386Q184 386 185 372Z'
  };
  const f = frame(el, {
    title: 'Which duct drains it?', view: '40 4 220 388',
    art: `${Object.entries(shape).map(([k, d]) => `<path d="${d}" data-r="${k}" class="xp-region"/>`).join('')}
      <g class="xp-noclick"><path d="M150 178V112Q150 94 166 92" class="xp-duct"/><path d="M128 88L134 92" class="xp-duct"/><circle cx="150" cy="180" r="6" class="xp-node"/>
      <circle cx="134" cy="92" r="4.5" class="xp-node"/><circle cx="166" cy="92" r="4.5" class="xp-node"/><path data-route class="xp-route"/></g>`,
    controls: seg('r', 'Tap the body, or choose a region', Object.entries(P).map(([k, p]) => [k, p[0]])) + '<p class="xp-note">You are facing the person, so their right side is on your left.</p>'
  });
  const pick = (k, first) => {
    const [name, d, t] = P[k];
    f.all('button[data-r]').forEach(b => b.setAttribute('aria-pressed', b.dataset.r === k));
    f.all('path[data-r]').forEach(n => { n.classList.toggle('is-on', n.dataset.r === k); n.classList.toggle('is-right', P[n.dataset.r][2] === 'R'); });
    const route = f.q('[data-route]');
    route.setAttribute('d', d);
    const len = route.getTotalLength();
    route.style.strokeDasharray = len;
    route.getAnimations?.().forEach(a => a.cancel());
    if (!first && !calm()) route.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }], { duration: 900, easing: 'cubic-bezier(.3,0,.2,1)' });
    f.read.innerHTML = facts([
      ['Region', name],
      ['Duct', t === 'R' ? '<strong>Right lymphatic duct</strong> (about 1 cm)' : '<strong>Thoracic duct</strong> (about 40 cm)'],
      ['Route', t === 'C' ? `${k === 'gut' ? 'Intestinal trunks' : 'Lumbar trunks'} → cisterna chyli (L1–L2) → up between the aorta and azygos vein` : 'Lymph trunks join the duct at the root of the neck'],
      ['Enters blood at', t === 'R' ? 'Right internal jugular and subclavian junction' : 'Left internal jugular and subclavian junction']
    ]);
  };
  f.all('[data-r]').forEach(b => b.addEventListener('click', () => pick(b.dataset.r)));
  pick('rArm', true);
}

// ── Spinal tracts: where a cut shows ────────────────────────
function tracts(el) {
  const TR = {
    dc: { name: 'Touch and position (DC-ML)', cross: 'medulla', up: true, what: 'fine touch, vibration and position sense' },
    st: { name: 'Pain and temperature (spinothalamic)', cross: 'cord', up: true, what: 'pain, temperature and crude touch' },
    cs: { name: 'Movement (corticospinal)', cross: 'medulla', up: false, what: 'voluntary movement' }
  };
  const CUT = { none: null, cordL: ['cord', -1], cordR: ['cord', 1], brainL: ['brain', -1], brainR: ['brain', 1] };
  // s: body side, -1 = body's right (viewer's left)
  const X = (s, d) => 180 + s * d;
  const pathOf = (t, s) => t === 'st'
    ? `M${X(s, 96)} 318H${X(s, 26)}L${X(-s, 26)} 290V118Q${X(-s, 26)} 90 ${X(-s, 44)} 60`
    : `M${X(s, 96)} 318H${X(s, 14)}V206L${X(-s, 14)} 172V118Q${X(-s, 14)} 90 ${X(-s, 40)} 56`;
  const f = frame(el, {
    title: 'Cut the cord: what is lost, and on which side?', view: '0 0 360 372',
    art: `
      <path d="M176 22C120 8 74 34 76 76C78 104 116 112 176 104ZM184 22C240 8 286 34 284 76C282 104 244 112 184 104Z" class="xp-brain"/>
      <path d="M150 112H210L204 232H156Z" class="xp-brain"/><rect x="146" y="234" width="68" height="112" rx="10" class="xp-brain"/>
      <text x="222" y="190">brainstem</text><text x="222" y="274">cord</text><text x="294" y="62" class="xp-dim">left brain</text><text x="66" y="62" text-anchor="end" class="xp-dim">right</text>
      <text x="40" y="322" text-anchor="middle">right</text><text x="40" y="337" text-anchor="middle">side</text><text x="320" y="322" text-anchor="middle">left</text><text x="320" y="337" text-anchor="middle">side</text>
      <path data-t="-1" class="xp-tract"/><path data-t="1" class="xp-tract is-alt"/>
      <circle cx="84" cy="318" r="7" class="xp-end"/><circle cx="276" cy="318" r="7" class="xp-end is-alt"/>
      <path data-cut class="xp-cut"/>`,
    controls: seg('k', 'Pathway', Object.entries(TR).map(([k, t]) => [k, t.name])) + seg('c', 'Damage', [['none', 'None'], ['cordR', 'Left half of cord'], ['cordL', 'Right half of cord'], ['brainR', 'Left brain'], ['brainL', 'Right brain']])
  });
  let t = 'dc', c = 'cordR';
  const lostSide = (key) => {
    const cut = CUT[c]; if (!cut) return 0;
    const [where, side] = cut;
    return where === 'brain' ? -side : TR[key].cross === 'cord' ? -side : side;
  };
  const side = (s) => (s < 0 ? 'right' : 'left');
  const draw = () => {
    press(f, 'k', t); press(f, 'c', c);
    const lost = lostSide(t);
    f.all('[data-t]').forEach(p => { const s = Number(p.dataset.t); p.setAttribute('d', pathOf(t, s)); p.classList.toggle('is-lost', s === lost); p.classList.toggle('is-down', !TR[t].up); });
    const cut = CUT[c], m = f.q('[data-cut]');
    if (!cut) m.setAttribute('d', ''); else {
      const [w, s] = cut, y = w === 'cord' ? 256 : 92, a = w === 'cord' ? 3 : 8, b = w === 'cord' ? 40 : 70;
      m.setAttribute('d', `M${X(s, a)} ${y}H${X(s, b)}`);
    }
    f.read.innerHTML = cut
      ? `<p><strong>Lost on the body’s ${side(lost)} side:</strong> ${TR[t].what}, below the damage.</p>
         <p>${CUT[c][0] === 'brain' ? 'Every one of these pathways has crossed before it reaches the brain, so the loss is on the opposite side.' : TR[t].cross === 'cord' ? 'This pathway crosses <strong>as soon as it enters the cord</strong>. The cut side is carrying signals from the other side of the body.' : 'This pathway crosses <strong>higher up, in the brainstem</strong>. In the cord it is still on its own side, so the loss is on the same side as the cut.'}</p>
         ${facts(Object.entries(TR).map(([k, x]) => [x.name.split(' (')[0], `${side(lostSide(k))} side`]))}`
      : `<p>${TR[t].cross === 'cord' ? 'Crosses in the <strong>spinal cord</strong>, soon after entering.' : t === 'cs' ? 'About <strong>80%</strong> crosses in the brainstem. The other 20% enters the cord uncrossed and is not drawn.' : 'Climbs on its own side and crosses in the <strong>brainstem</strong>.'} Now choose some damage.</p>`;
  };
  f.all('[data-k]').forEach(b => b.addEventListener('click', () => { t = b.dataset.k; draw(); }));
  f.all('[data-c]').forEach(b => b.addEventListener('click', () => { c = b.dataset.c; draw(); }));
  draw();
}

// ── Elbow lever ─────────────────────────────────────────────
function elbow(el) {
  const f = frame(el, {
    title: 'The elbow as a class 3 lever', view: '0 0 360 404',
    art: `<path data-arcs class="xp-arc"/><path data-arc2 class="xp-arc is-alt"/>
      <path data-tri class="xp-belly"/><path data-bi class="xp-belly"/>
      <path d="M120 34V182" class="xp-bone"/><path data-fore class="xp-bone"/><circle cx="120" cy="188" r="11" class="xp-joint"/>
      <circle data-ball r="17" class="xp-load"/><path data-eff class="xp-arrow is-eff"/><path data-load class="xp-arrow"/>
      <text x="62" y="208" text-anchor="middle">fulcrum</text><text data-te>effort</text><text data-tl text-anchor="middle">load</text>
      <text data-tb x="158" y="76">biceps</text><text x="58" y="96" text-anchor="middle" data-tt>triceps</text>`,
    controls: range('a', 'Bend the elbow', 10, 130, 80)
  });
  const E = [120, 188], R = 176, I = 25;
  const at = (a, r) => [E[0] + Math.sin(a) * r, E[1] + Math.cos(a) * r];
  const belly = (a, b, w) => { const dx = b[0] - a[0], dy = b[1] - a[1], n = Math.hypot(dx, dy), nx = -dy / n * w, ny = dx / n * w, mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; return `M${r1(a[0])} ${r1(a[1])}Q${r1(mx + nx)} ${r1(my + ny)} ${r1(b[0])} ${r1(b[1])}Q${r1(mx - nx)} ${r1(my - ny)} ${r1(a[0])} ${r1(a[1])}Z`; };
  const arc = (r, a) => { const p = at(0, r), q = at(a, r); return `M${p.join(' ')}A${r} ${r} 0 0 0 ${q.join(' ')}`; };
  let prev = 80;
  const draw = (deg) => {
    const a = deg * Math.PI / 180, h = at(a, R * 0.94), ins = at(a, I), back = at(a + Math.PI, 15), k = Math.min(1, deg / 130);
    const head = [h[0], h[1]];
    f.q('[data-fore]').setAttribute('d', `M${back.join(' ')}L${at(a, R * 0.86).join(' ')}`);
    f.q('[data-ball]').setAttribute('cx', head[0]); f.q('[data-ball]').setAttribute('cy', head[1]);
    f.q('[data-bi]').setAttribute('d', belly([132, 40], ins, 24 + 20 * k)); f.q('[data-tri]').setAttribute('d', belly([108, 40], back, 30 - 12 * k));
    f.q('[data-arcs]').setAttribute('d', arc(R * 0.94, a)); f.q('[data-arc2]').setAttribute('d', arc(I, a));
    const u = [132 - ins[0], 40 - ins[1]], n = Math.hypot(...u), tip = [ins[0] + u[0] / n * 54, ins[1] + u[1] / n * 54];
    const arrow = (p, q) => { const d = Math.atan2(q[1] - p[1], q[0] - p[0]), w = (s) => `L${r1(q[0] - 9 * Math.cos(d + s))} ${r1(q[1] - 9 * Math.sin(d + s))}`; return `M${p.map(r1).join(' ')}L${q.map(r1).join(' ')}${w(0.5)}M${q.map(r1).join(' ')}${w(-0.5)}`; };
    f.q('[data-eff]').setAttribute('d', arrow(ins, tip)); f.q('[data-load]').setAttribute('d', arrow([h[0], h[1] + 4], [h[0], h[1] + 40]));
    const te = f.q('[data-te]'); te.setAttribute('x', tip[0] + 22); te.setAttribute('y', tip[1] + 16);
    const tl = f.q('[data-tl]'); tl.setAttribute('x', h[0] + 26); tl.setAttribute('y', h[1] + 38);
    f.q('[data-out="a"]').textContent = `${deg}°`;
    const dir = deg === prev ? 0 : deg - prev; prev = deg;
    const flex = dir >= 0;
    f.all('[data-bi],[data-tb]').forEach(n2 => n2.classList.toggle('is-on', flex)); f.all('[data-tri],[data-tt]').forEach(n2 => n2.classList.toggle('is-on', !flex));
    f.read.innerHTML = `<p>${flex ? '<strong>Flexion.</strong> The biceps shortens and the triceps lengthens.' : '<strong>Extension.</strong> The triceps shortens and the biceps lengthens.'}</p>
      <p>The effort acts <strong>between</strong> the fulcrum and the load. That is what makes it class 3.</p>
      <p>In this drawing the hand travels about <strong>${Math.round(R * 0.94 / I)} times</strong> as far as the point where the biceps pulls. You gain distance and speed, and pay with force.</p>`;
  };
  f.q('[data-in="a"]').addEventListener('input', e => draw(Number(e.target.value)));
  draw(80);
}

// ── Portal blood in cirrhosis ───────────────────────────────
function portal(el) {
  const SITE = {
    eso: ['Lower esophagus', 'Left gastric vein', 'Esophageal veins', 'Esophageal varices'],
    umb: ['Umbilicus', 'Paraumbilical veins', 'Epigastric veins', 'Caput medusae'],
    ano: ['Anal canal', 'Superior rectal vein', 'Inferior rectal veins', 'Rectal varices / hemorrhoids (as listed on the slide)']
  };
  const D = { eso: 'M190 236H100V66', umb: 'M190 252H46V160', ano: 'M190 300V356' };
  const OUT = { eso: 'M100 66V28H292', umb: 'M46 160V104', ano: 'M190 356H314V250' };
  const pin = (k, n, x, y) => `<g data-site="${k}" class="xp-pin"><circle cx="${x}" cy="${y}" r="15"/><text x="${x}" y="${y + 5}" text-anchor="middle">${n}</text></g>`;
  const f = frame(el, {
    title: 'Where does portal blood go when the liver is scarred?', view: '0 0 360 384',
    art: `
      <path d="M314 356V44" class="xp-vessel is-blue"/>
      <path data-main d="M190 290V190" class="xp-flow is-portal"/><path data-thru d="M190 190Q190 140 262 140H314" class="xp-flow is-portal"/>
      ${Object.keys(D).map(k => `<path data-d="${k}" d="${D[k]}" class="xp-flow is-portal"/><path data-d="${k}" d="${OUT[k]}" class="xp-flow is-blue"/>`).join('')}
      <path d="M128 130Q130 96 176 94Q246 92 268 118Q262 150 226 170Q184 194 146 184Q126 172 128 130Z" class="xp-liver"/><g data-scar class="xp-scar"><circle cx="160" cy="126" r="9"/><circle cx="188" cy="116" r="8"/><circle cx="216" cy="128" r="10"/><circle cx="176" cy="150" r="9"/><circle cx="206" cy="154" r="8"/><circle cx="150" cy="160" r="7"/><circle cx="240" cy="122" r="7"/></g>
      <text x="196" y="112" text-anchor="middle" class="xp-strong">Liver</text>
      <rect x="132" y="276" width="116" height="36" rx="18" class="xp-box"/><text x="190" y="299" text-anchor="middle">Gut, spleen</text>
      <rect x="276" y="10" width="76" height="36" rx="18" class="xp-box"/><text x="314" y="33" text-anchor="middle">Heart</text>
      <text x="306" y="220" text-anchor="end" class="xp-dim">IVC</text><text x="200" y="222" class="xp-dim">portal vein</text>
      ${pin('eso', 1, 100, 66)}${pin('umb', 2, 46, 160)}${pin('ano', 3, 190, 352)}`,
    controls: seg('l', 'Liver', [['ok', 'Healthy'], ['cir', 'Cirrhosis']]) + seg('s', 'Detour', [['eso', '1 Esophagus'], ['umb', '2 Umbilicus'], ['ano', '3 Anal canal']])
  });
  let l = 'ok', s = 'eso';
  const draw = () => {
    press(f, 'l', l); press(f, 's', s);
    const sick = l === 'cir';
    f.svg.classList.toggle('is-sick', sick);
    f.all('[data-d]').forEach(p => { p.classList.toggle('is-wide', sick); p.classList.toggle('is-on', p.dataset.d === s); });
    f.q('[data-thru]').classList.toggle('is-thin', sick);
    f.all('[data-site]').forEach(p => p.classList.toggle('is-on', p.dataset.site === s));
    const r = SITE[s];
    f.read.innerHTML = `<p>${sick ? 'Scar tissue blocks the way, so <strong>portal pressure rises</strong>. Blood backs up and widens the small veins that link to systemic veins. The spleen enlarges too.' : 'Nearly all portal blood passes through the liver sinusoids, then the hepatic veins and the IVC. The three detours carry very little.'}</p>
      ${facts([['Site', r[0]], ['Portal side', r[1]], ['Systemic side', r[2]], ['If it swells', `<strong>${r[3]}</strong>`]])}`;
  };
  f.all('[data-l]').forEach(b => b.addEventListener('click', () => { l = b.dataset.l; draw(); }));
  f.all('[data-s]').forEach(b => b.addEventListener('click', () => { s = b.dataset.s; draw(); }));
  f.all('[data-site]').forEach(b => b.addEventListener('click', () => { s = b.dataset.site; draw(); }));
  draw();
}

// ── Enzyme kinetics ─────────────────────────────────────────
function enzyme(el) {
  const KM = 25, VM = 100;
  const MODE = {
    none: ['No inhibitor', () => [KM, VM], 'Each curve starts at zero and flattens as the active sites fill up.'],
    comp: ['Competitive', a => [KM * a, VM], 'The inhibitor blocks the <strong>active site</strong>. Enough substrate outcompetes it, so V<sub>max</sub> is unchanged and K<sub>m</sub> rises. The straight lines meet <strong>on the y-axis</strong>.'],
    non: ['Non-competitive', a => [KM, VM / a], 'The inhibitor binds an <strong>allosteric site</strong>. More substrate cannot fix that, so V<sub>max</sub> falls and K<sub>m</sub> is unchanged. The lines meet <strong>on the x-axis</strong>.'],
    unc: ['Uncompetitive', a => [KM / a, VM / a], 'The inhibitor binds only the <strong>ES complex</strong>. Both V<sub>max</sub> and K<sub>m</sub> fall together, so the lines stay <strong>parallel</strong>.']
  };
  const ax = (x) => 44 + x / 200 * 280, ay = (v) => 176 - v / 110 * 150;
  const bx = (x) => 150 + x / 0.1 * 174, by = (y) => 400 - y / 0.06 * 150;
  const f = frame(el, {
    title: 'How each inhibitor changes the graph', view: '0 0 340 420',
    art: `
      <path d="M44 22V176H326" class="xp-axis"/><text x="326" y="194" text-anchor="end">[S]</text><text x="50" y="20">rate v</text>
      <path data-half class="xp-guide"/><path data-mm0 class="xp-curve is-base"/><path data-mm class="xp-curve"/><circle data-dot r="6" class="xp-drop"/>
      <text data-vt x="326" text-anchor="end" class="xp-small">Vmax</text><text data-kt y="194" text-anchor="middle" class="xp-small">Km</text>
      <path d="M44 400H326M150 236V400" class="xp-axis"/><text x="326" y="417" text-anchor="end">1/[S]</text><text x="156" y="240">1/v</text>
      <path data-lb0 class="xp-curve is-base"/><path data-lb class="xp-curve"/><circle data-yi r="4.5" class="xp-node"/><circle data-xi r="4.5" class="xp-node"/>`,
    controls: seg('m', 'Inhibitor', Object.entries(MODE).map(([k, m]) => [k, m[0]])) + range('s', 'Substrate [S]', 2, 200, 50) + range('i', 'Inhibitor strength', 0, 100, 60)
  });
  let m = 'comp';
  const mmPath = (k, v) => { let d = ''; for (let x = 0; x <= 200; x += 4) d += `${x ? 'L' : 'M'}${r1(ax(x))} ${r1(ay(v * x / (k + x)))}`; return d; };
  const lbPath = (k, v) => { const x0 = Math.max(-0.061, -1 / k), x1 = 0.1, y = (x) => k / v * x + 1 / v; const xe = Math.min(x1, (0.064 - 1 / v) * v / k); return `M${r1(bx(x0))} ${r1(by(y(x0)))}L${r1(bx(xe))} ${r1(by(y(xe)))}`; };
  f.q('[data-mm0]').setAttribute('d', mmPath(KM, VM)); f.q('[data-lb0]').setAttribute('d', lbPath(KM, VM));
  const draw = () => {
    press(f, 'm', m);
    const s = Number(f.q('[data-in="s"]').value), i = Number(f.q('[data-in="i"]').value);
    f.q('[data-in="i"]').disabled = m === 'none';
    const [k, v] = MODE[m][1](1 + i / 100 * 2), rate = v * s / (k + s);
    f.q('[data-mm]').setAttribute('d', mmPath(k, v)); f.q('[data-lb]').setAttribute('d', lbPath(k, v));
    f.q('[data-half]').setAttribute('d', `M44 ${r1(ay(v))}H326M44 ${r1(ay(v / 2))}H${r1(ax(k))}V176`);
    f.q('[data-vt]').setAttribute('y', r1(ay(v) - 5)); f.q('[data-kt]').setAttribute('x', r1(ax(k)));
    f.q('[data-dot]').setAttribute('cx', ax(s)); f.q('[data-dot]').setAttribute('cy', ay(rate));
    f.q('[data-yi]').setAttribute('cx', bx(0)); f.q('[data-yi]').setAttribute('cy', by(1 / v)); f.q('[data-xi]').setAttribute('cx', bx(-1 / k)); f.q('[data-xi]').setAttribute('cy', by(0));
    f.q('[data-out="s"]').textContent = s; f.q('[data-out="i"]').textContent = m === 'none' ? 'none' : `${i}%`;
    const mark = (a, b) => (Math.abs(a - b) < 0.5 ? 'unchanged' : a > b ? 'higher' : 'lower');
    f.read.innerHTML = `<p>${MODE[m][2]}</p>${facts([['K<sub>m</sub>', `${Math.round(k)} (${mark(k, KM)})`], ['V<sub>max</sub>', `${Math.round(v)} (${mark(v, VM)})`], ['Rate now', `${Math.round(rate)}, or ${Math.round(rate / v * 100)}% of V<sub>max</sub>`]])}
      <p class="xp-key"><i class="is-dash"></i>Dashed curve: no inhibitor. Numbers are examples.</p>`;
  };
  f.all('[data-m]').forEach(b => b.addEventListener('click', () => { m = b.dataset.m; draw(); }));
  f.all('[data-in]').forEach(b => b.addEventListener('input', draw));
  draw();
}

// ── Cell cycle ──────────────────────────────────────────────
function cycle(el) {
  const PH = [
    ['G₁', 0, 0.45, 'The cell grows and copies its organelles. This is usually the longest and most variable phase.', 'G₁/S: is the DNA intact, and are there growth factors and ATP?'],
    ['S', 0.45, 0.7, 'DNA is replicated, so its amount climbs from 1× to 2×.', ''],
    ['G₂', 0.7, 0.9, 'The cell prepares for mitosis and makes tubulin.', 'G₂/M: is all the DNA replicated?'],
    ['M', 0.9, 1, 'Mitosis and cytokinesis. Each daughter cell ends with 1× DNA.', 'Spindle: are all chromosomes attached and aligned?']
  ];
  const X = (t) => 76 + t * 272;
  const bump = (t, c, w) => Math.exp(-(((t - c) / w) ** 2));
  const g1 = (t) => 0.06 + 0.86 * bump(t, 0.44, 0.09);
  const cb = (t) => t < 0.95 ? 0.05 + 0.9 * (Math.max(0, Math.min(1, (t - 0.55) / 0.38)) ** 1.6) : Math.max(0.05, 0.95 - (t - 0.95) * 22);
  const dna = (t) => t < 0.45 ? 1 : t < 0.7 ? 1 + (t - 0.45) / 0.25 : t < 0.985 ? 2 : 1;
  const line = (fn, y0, h, end = 1) => { let d = ''; for (let i = 0; i <= 200; i++) { const t = i / 200; if (t > end) break; d += `${i ? 'L' : 'M'}${r1(X(t))} ${r1(y0 - h * fn(t))}`; } return d; };
  const f = frame(el, {
    title: 'What drives the cell from one phase to the next?', view: '0 0 360 330',
    art: `
      ${PH.map(([n, a, b], i) => `<rect data-ph="${i}" x="${X(a)}" y="12" width="${X(b) - X(a)}" height="292" class="xp-phase"/><text x="${(X(a) + X(b)) / 2}" y="32" text-anchor="middle" class="xp-strong">${n}</text>`).join('')}
      <text x="8" y="94">DNA</text><path data-dna class="xp-curve is-dna"/><text x="68" y="113" text-anchor="end" class="xp-small">1×</text><text x="68" y="71" text-anchor="end" class="xp-small">2×</text>
      <path d="M${X(0)} 178H${X(1)}" class="xp-curve is-cdk"/><text x="8" y="182">CDK</text><text x="8" y="262">Cyclins</text>
      <path data-g1 class="xp-curve is-g1"/><path data-cb class="xp-curve is-cb"/>
      <text x="${X(0.43)}" y="228" text-anchor="end" class="xp-small">G₁/S cyclin</text><text x="${X(0.84)}" y="212" text-anchor="end" class="xp-small">cyclin B</text>
      <path d="M${X(0.45)} 40V304M${X(0.9)} 40V304M${X(0.96)} 40V304" class="xp-gate"/><path d="M${X(0)} 304H${X(1)}" class="xp-axis"/>
      <path data-now class="xp-now"/><text data-stop x="${X(0.45) + 8}" y="150" class="xp-strong xp-stop">stopped here</text>`,
    controls: seg('d', 'DNA', [['ok', 'Intact'], ['bad', 'Damaged in G₁']]) + range('t', 'Move through the cycle', 0, 100, 20)
  });
  let bad = false;
  const inp = f.q('[data-in="t"]');
  const draw = () => {
    press(f, 'd', bad ? 'bad' : 'ok');
    const t = Number(inp.value) / 100, end = bad ? 0.45 : 1, now = Math.min(t, end);
    f.svg.classList.toggle('is-held', bad && t >= 0.45);
    f.q('[data-dna]').setAttribute('d', line(x => dna(x) - 0.5, 130, 42, end)); f.q('[data-g1]').setAttribute('d', line(g1, 300, 66, end)); f.q('[data-cb]').setAttribute('d', line(cb, 300, 100, end));
    f.q('[data-now]').setAttribute('d', `M${X(now)} 40V304`);
    const i = bad ? 0 : Math.max(0, PH.findIndex(p => now < p[2] || p[2] === 1)), p = PH[i];
    f.all('[data-ph]').forEach(r => r.classList.toggle('is-on', Number(r.dataset.ph) === i));
    f.q('[data-out="t"]').textContent = p[0];
    f.read.innerHTML = bad && t >= 0.45
      ? '<p><strong>Held at the G₁/S checkpoint.</strong> Damage activates <strong>p53</strong>, which switches on <strong>p21</strong>. p21 inhibits cyclin–CDK, so Rb keeps hold of E2F and S phase cannot start.</p><p>If the damage cannot be repaired, p53 triggers apoptosis.</p>'
      : `<p>${p[3]}</p>${facts([['DNA', `${r1(dna(now))}× ${i === 1 ? '(rising)' : ''}`], ['Driver', i === 0 ? 'Cyclin–CDK phosphorylates Rb → E2F is released → S-phase genes' : i === 1 ? 'S-phase genes are on' : 'Cyclin B activates CDK1'], ...(p[4] ? [['Checkpoint', p[4]]] : [])])}
         <p>CDK is always there. It works only when a <strong>cyclin</strong> is present, and cyclins are made and destroyed on time.</p>`;
  };
  f.all('[data-d]').forEach(b => b.addEventListener('click', () => { bad = b.dataset.d === 'bad'; if (bad && Number(inp.value) < 45) inp.value = 60; draw(); }));
  inp.addEventListener('input', draw);
  draw();
}

const FIGURES = { breathing, heart, lymph, tracts, elbow, portal, enzyme, cycle };
export function mountExplorables(root) {
  const later = [...root.querySelectorAll('[data-explore]')].filter(el => {
    const draw = FIGURES[el.dataset.explore];
    draw?.(el);
    return !draw;
  });
  if (later.length) import('./explorables-more.js').then(({ MORE }) => later.forEach(el => el.isConnected && MORE[el.dataset.explore]?.(el))).catch(() => {});
}
