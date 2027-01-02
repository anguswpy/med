// MEDF1012 physiology models. Each one computes its own numbers, so every slider gives a real answer.
import { W, clamp, n0, n1, txt, line, box, arrow, plot, curve, build, facts, mountModelsFrom } from '../../shared/js/model-kit.js';

// ── Hodgkin–Huxley membrane, shifted so that rest is −70 mV ──
function membrane({ k, stim, gap, na, kc }) {
  const EK = 61 * Math.log10(k / 140), ENa = 60, EL = -45.4, PHI = 2;
  const rate = (V) => {
    const u = V + 5, e = Math.exp, z = (x, c) => (Math.abs(x) < 1e-6 ? c : x / (1 - e(-x / 10)));
    return [0.1 * z(u + 40, 10), 4 * e(-(u + 65) / 18), 0.07 * e(-(u + 65) / 20), 1 / (1 + e(-(u + 35) / 10)), 0.01 * z(u + 55, 10), 0.125 * e(-(u + 65) / 80)].map(r => r * PHI);
  };
  let V = -70; let [am, bm, ah, bh, an, bn] = rate(V);
  let m = am / (am + bm), h = ah / (ah + bh), n = an / (an + bn);
  const out = [], dt = 0.01;
  // Let the membrane settle at its own resting value before the first stimulus
  for (let t = -60; t <= 24; t += dt) {
    const on = (t >= 2 && t < 2.5) || (gap > 0 && t >= 2 + gap && t < 2.5 + gap);
    const gNa = 120 * (1 - na / 100) * m ** 3 * h, gK = 36 * (1 - kc / 100) * n ** 4 + 0.0;
    const rest = 0.366 * (kc / 100); // leak channels are not blocked by TEA
    V += dt * ((on ? stim : 0) - gNa * (V - ENa) - (gK + rest) * (V - EK) - 0.3 * (V - EL));
    [am, bm, ah, bh, an, bn] = rate(V);
    m += dt * (am * (1 - m) - bm * m); h += dt * (ah * (1 - h) - bh * h); n += dt * (an * (1 - n) - bn * n);
    if (t >= 0 && out.length < (t + dt) * 10) out.push([t, V, gNa, gK, h]);
  }
  return { out, EK };
}

const satVP = (T) => 0.611 * Math.exp((17.27 * T) / (T + 237.3)); // kPa

export const MODELS = {
  ap: {
    no: '01', title: 'Fire an action potential', h: 338,
    task: 'Lower the stimulus until the spike disappears. Then add a second stimulus and slide it closer until it fails.',
    presets: [['Normal', { k: 4, stim: 30, gap: 0, na: 0, kc: 0 }], ['Weak stimulus', { k: 4, stim: 8, gap: 0, na: 0, kc: 0 }], ['Two stimuli', { k: 4, stim: 30, gap: 5, na: 0, kc: 0 }], ['High K⁺', { k: 9, stim: 30, gap: 0, na: 0, kc: 0 }], ['TTX', { k: 4, stim: 30, gap: 0, na: 95, kc: 0 }], ['TEA', { k: 4, stim: 30, gap: 0, na: 0, kc: 80 }]],
    sliders: [['stim', 'Stimulus strength', 4, 60, 1, v => `${v}`], ['gap', 'Second stimulus after', 0, 16, 0.5, v => (v ? `${v} ms` : 'off')], ['k', 'K⁺ outside the cell', 2, 12, 0.5, v => `${v} mM`], ['na', 'Na⁺ channels blocked', 0, 100, 5, v => `${v}%`], ['kc', 'Gated K⁺ channels blocked', 0, 90, 5, v => `${v}%`]],
    start: { k: 4, stim: 30, gap: 0, na: 0, kc: 0 },
    draw(s) {
      const { out, EK } = membrane(s), p = plot(0, 24, -100, 60, [44, 16, 350, 205]), g = plot(0, 24, 0, 45, [44, 246, 350, 296]);
      const rest = out[0][1], first = out.filter(o => o[0] < (s.gap ? 2 + s.gap : 24)), peak = Math.max(...first.map(o => o[1]));
      const second = s.gap ? Math.max(...out.filter(o => o[0] >= 2.4 + s.gap).map(o => o[1])) : null;
      const gate = out.find(o => o[0] >= 1.9)[4];
      const fired = peak > -10;
      let why = fired ? 'Na⁺ gates open first and fast, so the inside shoots toward E<sub>Na</sub>. Na⁺ gates then inactivate while slow K⁺ gates open, which brings the voltage back down.' : 'The membrane never reached threshold, so there is <strong>no spike</strong>. A spike is all or none.';
      if (s.na >= 70) why = '<strong>TTX</strong> blocks the Na⁺ channels, so nothing can drive the upstroke. Resting potential barely moves, because rest depends on K⁺.';
      else if (s.kc >= 50) why = '<strong>TEA</strong> blocks the gated K⁺ channels, so the cell repolarizes slowly and the spike is wider.';
      else if (s.k >= 7) why = `High K⁺ outside makes rest less negative. That holds many Na⁺ channels <strong>inactivated</strong> (only ${n0(gate * 100)}% are still available), so the spike is smaller or lost. This is why severe hyperkalemia causes weakness.`;
      else if (s.gap && fired) why = second > -10 ? `The second stimulus fired. Enough Na⁺ channels had recovered after ${s.gap} ms.` : `The second stimulus failed. Na⁺ channels were still inactivated and K⁺ channels still open: the <strong>refractory period</strong>.`;
      const d = (i) => g.pts(out.map(o => [o[0], o[i]]));
      return {
        svg: `${p.axes([], [-90, -70, -55, 0, 30], '', 'mV')}
          <path class="xp-gate" d="M44 ${p.Y(-55)}H350"/>${txt(348, p.Y(-55) - 5, 'threshold', 'xp-small', 'end')}
          ${line(`M44 ${p.Y(EK)}H350`, 'var(--blue)', 1.5, '4 4')}${txt(348, p.Y(EK) + (EK < -88 ? -4 : 13), `E_K ${n0(EK)}`, 'xp-small', 'end')}
          ${line(p.pts(out.map(o => [o[0], o[1]])))}
          ${[2, s.gap && 2 + s.gap].filter(Boolean).map(t => `<path d="M${p.X(t) - 5} 214h10l-5 -8z" fill="var(--ochre)"/>`).join('')}
          ${txt(50, 232, 'Channels open:', 'xp-small')}${txt(160, 232, 'Na⁺', 'xp-small is-on')}<text x="194" y="232" class="xp-small" style="fill:var(--blue)">K⁺</text>
          ${g.axes([0, 5, 10, 15, 20], [], 'time (ms)')}${line(d(2), 'var(--red)', 2.5)}${line(d(3), 'var(--blue)', 2.5)}`,
        read: `${facts([['Rest', `${n0(rest)} mV`], ['Peak', `${n0(peak)} mV`]])}<p>${why}</p>`
      };
    }
  },

  synapse: {
    no: '02', title: 'Will this neuron fire?', h: 250,
    task: 'Find two different ways to reach threshold without making a single signal bigger.',
    presets: [['One signal', { a: 1, b: 0, i: 0, gap: 12 }], ['Same synapse, fast', { a: 2, b: 0, i: 0, gap: 2 }], ['Two synapses at once', { a: 1, b: 1, i: 0, gap: 12 }], ['Add an inhibitory one', { a: 1, b: 1, i: 1, gap: 12 }]],
    sliders: [['a', 'Signals from synapse A', 0, 4, 1, v => `${v}`], ['gap', 'Time between A signals', 1, 12, 0.5, v => `${v} ms`], ['b', 'Excitatory synapses joining in', 0, 3, 1, v => `${v}`], ['i', 'Inhibitory synapses joining in', 0, 3, 1, v => `${v}`]],
    start: { a: 1, b: 0, i: 0, gap: 12 },
    draw(s) {
      const psp = (t, size) => (t < 0 ? 0 : size * (t / 1.5) * Math.exp(1 - t / 1.5) * 0.55 + (t < 0 ? 0 : size * 0.45 * (1 - Math.exp(-t)) * Math.exp(-t / 5)));
      const starts = Array.from({ length: s.a }, (_, i) => 4 + i * s.gap), p = plot(0, 45, -85, 35, [44, 14, 350, 205]);
      const raw = (t) => -70 + starts.reduce((v, q) => v + psp(t - q, 11.5), 0) + psp(t - 4, 11.5) * s.b - psp(t - 4, 8) * s.i;
      let hit = null;
      for (let t = 0; t < 45 && hit === null; t += 0.1) if (raw(t) >= -55) hit = t;
      const spike = (t) => { const q = t - hit; if (q < 0) return raw(t); if (q < 0.7) return -55 + (85 * q) / 0.7; if (q < 2.2) return 30 - (108 * (q - 0.7)) / 1.5; return -70 - 8 * Math.exp(-(q - 2.2) / 3); };
      const f = hit === null ? raw : spike;
      const top = Math.max(...Array.from({ length: 451 }, (_, i) => raw(i / 10)));
      const how = s.i && hit === null ? 'The inhibitory signal (<strong>IPSP</strong>) cancels part of the excitation and keeps the cell below threshold.'
        : hit === null ? 'Each signal is small and fades within a few milliseconds. Below threshold, nothing travels down the axon.'
          : s.b ? '<strong>Spatial summation:</strong> signals from different synapses arrive together and add up.' : '<strong>Temporal summation:</strong> the next signal arrives before the last one has faded, so they stack.';
      return {
        svg: `${p.axes([0, 10, 20, 30, 40], [-70, -55, 0, 30], 'time (ms)', 'mV at the axon hillock')}<path class="xp-gate" d="M44 ${p.Y(-55)}H350"/>${txt(348, p.Y(-55) - 5, 'threshold', 'xp-small', 'end')}
          ${line(p.fn(f, 450), hit === null ? 'var(--blue)' : 'var(--accent)')}`,
        read: `${facts([['Highest point', hit === null ? `${n0(top)} mV` : 'reached −55 mV'], ['Result', hit === null ? 'no action potential' : 'action potential']])}<p>${how}</p>`
      };
    }
  },

  heat: {
    no: '03', title: 'Can the body keep up with the heat?', h: 262,
    task: 'Set air to 36 °C and run. Then raise the humidity and watch sweat stop working.',
    presets: [['Comfortable room', { t: 24, rh: 50, wind: 0, work: 100 }], ['Run on a humid day', { t: 33, rh: 85, wind: 0, work: 600 }], ['Hot, dry and windy', { t: 42, rh: 15, wind: 1, work: 100 }], ['Cold wind', { t: 2, rh: 60, wind: 1, work: 100 }]],
    sliders: [['t', 'Air temperature', 0, 46, 1, v => `${v} °C`], ['rh', 'Humidity', 5, 100, 5, v => `${v}%`], ['wind', 'Wind', 0, 1, 1, v => (v ? 'breezy' : 'still')], ['work', 'Heat made by the body', 100, 800, 50, v => `${v} W${v === 100 ? ' (rest)' : ''}`]],
    start: { t: 24, rh: 50, wind: 0, work: 100 },
    draw(s) {
      const skin = clamp(33 + (s.t - 24) * 0.12 + (s.work - 100) / 500, 28, 36), hc = s.wind ? 9 : 3.5, A = 1.8 * 0.62;
      const rad = 4.7 * A * (skin - s.t), conv = hc * A * (skin - s.t), cond = rad * 0.06, need = s.work - rad - conv - cond;
      const max = Math.max(0, 16.5 * hc * A * (satVP(skin) - (s.rh / 100) * satVP(s.t)) * 1.25);
      const evap = clamp(Math.max(need, 15), 0, max), left = s.work - rad - conv - cond - evap, perHour = (left * 3600) / (70 * 3490);
      const shiver = left < -12, rows = [['Radiation', rad], ['Convection', conv], ['Conduction', cond], ['Evaporation', evap]];
      const span = Math.max(300, ...rows.map(r => Math.abs(r[1]))), x0 = 172, k = 150 / span;
      const verdict = left > 12 ? `<strong>Heat is building up.</strong> Sweat cannot evaporate fast enough, so core temperature climbs about ${n1(perHour)} °C each hour. This is how heat stroke starts.`
        : shiver ? '<strong>Losing too much heat.</strong> Skin vessels constrict and shivering must make the missing heat.'
          : s.t > skin ? '<strong>In balance, but only through sweat.</strong> The air is hotter than skin, so radiation and convection now add heat.' : '<strong>In balance.</strong> Heat made equals heat lost.';
      return {
        svg: `${txt(x0, 18, 'heat gained', 'xp-small', 'end')}${txt(x0 + 8, 18, 'heat lost', 'xp-small')}<path class="xp-axis" d="M${x0} 26V214"/>
          ${rows.map(([t, v], i) => { const y = 36 + i * 45, w = Math.min(150, Math.abs(v) * k); return `${txt(x0 + (v < 0 ? 8 : -8), y + 21, t, 'xp-strong', v < 0 ? 'start' : 'end')}${box(v < 0 ? x0 - w : x0, y, w, 32, v < 0 ? 'var(--red)' : 'var(--blue)')}${w > 50 ? txt(v < 0 ? x0 - w / 2 : x0 + w / 2, y + 21, `${n0(Math.abs(v))} W`, 'xp-small', 'middle') : txt(v < 0 ? x0 - w - 6 : x0 + w + 6, y + 21, `${n0(Math.abs(v))} W`, 'xp-small', v < 0 ? 'end' : 'start')}`; }).join('')}
          ${txt(180, 246, `Made ${s.work} W  ·  ${left > 12 ? `stored ${n0(left)} W` : shiver ? `missing ${n0(-left)} W` : 'all lost'}`, 'xp-strong', 'middle')}`,
        read: `<p>${verdict}</p><p class="xp-note">Estimates for a 70 kg adult in light clothes.</p>`
      };
    }
  },

  fever: {
    no: '03', title: 'Fever or heat stroke?', h: 250,
    task: 'Slide through a fever. When does the person feel cold while hot?',
    choices: [['kind', 'Problem', [['fever', 'Fever'], ['stroke', 'Heat stroke']]]],
    play: ['t', 8, 'Play 12 hours'], sliders: [['t', 'Time', 0, 12, 0.5, v => `${v} h`]], start: { kind: 'fever', t: 2 },
    draw(s) {
      const p = plot(0, 12, 36, 42, [40, 16, 350, 200]), fev = s.kind === 'fever';
      const set = (t) => (fev && t >= 1 && t < 8 ? 39.5 : 37);
      const core = fev ? curve([[0, 37], [1, 37], [4, 39.5], [8, 39.5], [11, 37], [12, 37]]) : curve([[0, 37], [1, 37], [5, 41], [12, 41.3]]);
      const gap = core(s.t) - set(s.t);
      const say = !fev ? (gap < 0.3 ? 'Core temperature and set point match.' : 'The <strong>set point is still 37 °C</strong>. The body cannot lose heat fast enough. Cooling the person is the treatment. Antipyretics do not help, because the set point never moved.')
        : gap < -0.3 ? '<strong>Chills.</strong> Pyrogens make PGE₂, which raises the set point. Blood is now “too cold” for the thermostat, so the person shivers and skin vessels constrict.'
          : gap > 0.3 ? '<strong>The fever breaks.</strong> The set point has fallen back, so the person flushes and sweats.'
            : s.t >= 4 && s.t < 8 ? '<strong>Plateau.</strong> The set point and core temperature match at a higher level. Antipyretics block PGE₂ and lower the set point.' : 'Core temperature and set point match.';
      return {
        svg: `${p.axes([0, 4, 8, 12], [37, 38, 39, 40, 41], 'hours', '°C')}${line(p.pts([[0, 37], ...(fev ? [[1, 37], [1, 39.5], [8, 39.5], [8, 37]] : []), [12, 37]]), 'var(--ochre)', 2.5, '6 5')}${line(p.fn(core), 'var(--red)')}
          <path class="xp-now" d="M${p.X(s.t)} 16V200"/><circle cx="${p.X(s.t)}" cy="${p.Y(core(s.t))}" r="6" fill="var(--red)"/>
          ${txt(345, p.Y(fev ? 37.6 : 37.3), 'set point (dashed)', 'xp-small', 'end')}<text x="${fev ? 160 : 210}" y="${p.Y(fev ? 39.9 : 41.55)}" class="xp-small is-on">core temperature</text>`,
        read: `${facts([['Core', `${n1(core(s.t))} °C`], ['Set point', `${n1(set(s.t))} °C`]])}<p>${say}</p>`
      };
    }
  },

  flow: {
    no: '04', title: 'What controls blood flow?', h: 215,
    task: 'Halve the radius. How many times more pressure would you need to get normal flow back?',
    presets: [['Normal', { r: 100, l: 100, v: 100, p: 100 }], ['Half the radius', { r: 50, l: 100, v: 100, p: 100 }], ['Vasodilated', { r: 120, l: 100, v: 100, p: 100 }], ['Thick blood', { r: 100, l: 100, v: 180, p: 100 }]],
    sliders: [['r', 'Radius', 50, 140, 5, v => `${v}%`], ['l', 'Length', 50, 200, 10, v => `${v}%`], ['v', 'Blood viscosity', 60, 200, 10, v => `${v}%`], ['p', 'Pressure difference', 50, 200, 10, v => `${v}%`]],
    start: { r: 100, l: 100, v: 100, p: 100 },
    draw(s) {
      const R = (s.l * s.v) / 1e4 / (s.r / 100) ** 4, F = s.p / 100 / R, h = 0.34 * s.r, w = 90 + s.l * 0.9, x = 180 - w / 2, y = 62;
      const lanes = [-0.66, -0.33, 0, 0.33, 0.66].map(k => { const len = clamp(Math.sqrt(F) * (1 - k * k) * 58, 3, w - 16); return arrow(x + 8, y + k * h, x + 8 + len, y + k * h, 'var(--red)', 2.5); }).join('');
      const bar = (yy, name, v, col) => `${txt(12, yy + 14, name, 'xp-small')}${box(92, yy, clamp(v, 0.02, 4.6) * 52, 18, col)}${txt(97 + clamp(v, 0.02, 4.6) * 52 - (v > 4 ? 50 : 0), yy + 14, `${v >= 10 ? n0(v) : n1(v)}×`, 'xp-strong')}`;
      const other = s.r === 100 ? 'Length and viscosity change resistance one for one.' : `Radius counts to the <strong>fourth power</strong>: (${(s.r / 100).toFixed(2)})⁴ = ${((s.r / 100) ** 4).toFixed(2)}.`;
      return {
        svg: `<path d="M${x} ${y - h}H${x + w}M${x} ${y + h}H${x + w}" stroke="var(--red)" stroke-width="5" stroke-linecap="round"/><rect x="${x}" y="${y - h}" width="${w}" height="${2 * h}" class="xp-blood"/>${lanes}
          ${bar(140, 'Resistance', R, 'var(--ochre)')}${bar(172, 'Flow', F, 'var(--red)')}<path class="xp-guide" d="M144 134V196"/>${txt(144, 208, 'normal', 'xp-small xp-dim', 'middle')}`,
        read: `<p>Flow = pressure difference ÷ resistance. ${other}</p><p>Flow is now <strong>${F >= 10 ? n0(F) : F.toFixed(2)}×</strong> normal. To restore it, the pressure difference would have to be ${R >= 10 ? n0(R) : n1(R)}× normal. This is why arterioles control flow by changing radius.</p>`
      };
    }
  },

  pv: {
    no: '05', title: 'Pressure–volume loop of the left ventricle', h: 270,
    task: 'Raise afterload, then bring stroke volume back using only contractility.',
    presets: [['Normal', { edv: 120, ea: 100, c: 100 }], ['More preload', { edv: 150, ea: 100, c: 100 }], ['More afterload', { edv: 120, ea: 160, c: 100 }], ['More contractility', { edv: 120, ea: 100, c: 160 }], ['Failing heart', { edv: 155, ea: 110, c: 45 }]],
    sliders: [['edv', 'Preload (end-diastolic volume)', 80, 170, 5, v => `${v} mL`], ['ea', 'Afterload', 60, 200, 10, v => `${v}%`], ['c', 'Contractility', 40, 200, 10, v => `${v}%`]],
    start: { edv: 120, ea: 100, c: 100 },
    draw(s) {
      const p = plot(0, 180, 0, 200, [44, 16, 350, 222]), ed = (v) => 1.2 * Math.exp(0.0158 * v);
      const calc = ({ edv, ea, c }) => { const Es = (2.5 * c) / 100, Ea = (1.43 * ea) / 100, esv = (Ea * edv + Es * 10) / (Es + Ea); return { edv, esv, Es, esp: Ea * (edv - esv), sv: edv - esv }; };
      const loop = (d) => { const open = d.esp * 0.8, fill = Array.from({ length: 13 }, (_, i) => { const v = d.esv + (d.sv * i) / 12; return [v, ed(v)]; }); const ej = Array.from({ length: 21 }, (_, i) => { const t = i / 20; return [d.edv - d.sv * t, open + (d.esp - open) * t + d.esp * 0.22 * Math.sin(Math.PI * t)]; }); return `${p.pts([...fill, ...ej])}Z`; };
      const d = calc(s), nrm = calc({ edv: 120, ea: 100, c: 100 }), ef = (d.sv / d.edv) * 100;
      const say = d.sv > nrm.sv + 2 ? 'The loop is wider, so each beat ejects more.' : d.sv < nrm.sv - 2 ? 'The loop is narrower, so each beat ejects less.' : 'Stroke volume is about normal.';
      const extra = s.edv > 120 && s.c >= 100 ? ' More filling stretches the muscle and it contracts harder (<strong>Frank–Starling</strong>).' : s.ea > 100 && s.c >= 100 ? ' The ventricle must build more pressure before the aortic valve opens, and more blood is left behind.' : s.c > 100 ? ' The steeper line means a stronger beat at the same volume, so end-systolic volume falls.' : s.c < 100 ? ' A weak ventricle empties poorly, so volume backs up and ejection fraction falls.' : '';
      return {
        svg: `${p.axes([0, 50, 100, 150], [0, 50, 100, 150], 'volume in the left ventricle (mL)', 'pressure (mmHg)')}
          ${line(p.pts([[10, 0], [10 + 190 / d.Es, 190]].map(([v, q]) => (v > 180 ? [180, d.Es * 170] : [v, q]))), 'var(--ochre)', 1.5, '5 4')}${line(loop(nrm), 'var(--ink-muted)', 1.5, '4 4')}${line(loop(d))}
          <circle cx="${p.X(d.edv)}" cy="${p.Y(ed(d.edv))}" r="5" fill="var(--blue)"/><circle cx="${p.X(d.esv)}" cy="${p.Y(d.esp)}" r="5" fill="var(--red)"/>`,
        read: `${facts([['Stroke volume', `${n0(d.sv)} mL`], ['End-systolic volume', `${n0(d.esv)} mL`], ['Ejection fraction', `${n0(ef)}%`]])}<p>${say}${extra}</p><p class="xp-key"><i class="is-dash"></i>normal loop</p>`
      };
    }
  },

  wiggers: {
    no: '05', title: 'One heartbeat, step by step', h: 350,
    task: 'Find the two short moments when all valves are shut. What does volume do then?',
    play: ['t', 9, 'Play the beat'], sliders: [['t', 'Time in the beat', 0, 800, 10, v => `${v} ms`]], start: { t: 60 },
    draw(s) {
      const lv = curve([[0, 5], [60, 6], [100, 12], [130, 9], [180, 80], [290, 120], [430, 95], [500, 8], [560, 3], [800, 5]]);
      const ao = curve([[0, 84], [180, 80], [295, 119], [425, 97], [450, 92], [475, 98], [800, 84]]);
      const la = curve([[0, 5], [70, 9], [120, 5], [160, 8], [200, 3], [480, 10], [530, 5], [800, 5]]);
      const vol = curve([[0, 105], [50, 107], [115, 120], [180, 120], [320, 65], [430, 50], [500, 50], [620, 92], [800, 105]]);
      const ecg = curve([[0, 0], [20, 0], [50, 0.18], [80, 0], [108, 0], [115, -0.12], [128, 1], [142, -0.25], [152, 0], [300, 0], [370, 0.32], [430, 0], [800, 0]]);
      const P = [[0, 50, 'Ventricles relaxed', 'Mitral valve open. Most of the blood has already run in passively.', 1, 0], [50, 120, 'Atrial contraction', 'The P wave fires the atria. They add the last part of the filling.', 1, 0], [120, 180, 'Isovolumetric contraction', 'The QRS fires the ventricles. Pressure shuts the mitral valve (<strong>first heart sound</strong>). Both valves are shut, so volume cannot change.', 0, 0], [180, 430, 'Ejection', 'Ventricular pressure passes aortic pressure and the aortic valve opens. Volume falls from about 120 to 50 mL.', 0, 1], [430, 500, 'Isovolumetric relaxation', 'After the T wave the ventricle relaxes and the aortic valve shuts (<strong>second heart sound</strong>). Both valves are shut again.', 0, 0], [500, 801, 'Filling', 'Ventricular pressure drops below atrial pressure, the mitral valve opens and blood rushes in.', 1, 0]];
      const ph = P.find(q => s.t >= q[0] && s.t < q[1]), b = (a, c, y0, y1) => plot(0, 800, y0, y1, [44, a, 350, c]);
      const p1 = b(20, 150, 0, 130), p2 = b(178, 240, 40, 130), p3 = b(262, 308, -0.35, 1.1), x = p1.X(s.t);
      return {
        svg: `<rect x="${p1.X(ph[0])}" y="16" width="${p1.X(Math.min(800, ph[1])) - p1.X(ph[0])}" height="296" class="xp-phase is-on"/>
          ${p1.axes([], [0, 40, 80, 120], '', '')}${line(p1.fn(ao, 200), 'var(--red)', 2.5)}${line(p1.fn(lv, 200), 'var(--accent)')}${line(p1.fn(la, 200), 'var(--blue)', 2)}
          ${txt(344, 52, 'aorta', 'xp-small is-on', 'end')}${txt(228, 118, 'left ventricle', 'xp-small xp-strong', 'middle')}<text x="344" y="${p1.Y(14)}" text-anchor="end" class="xp-small" style="fill:var(--blue)">left atrium</text>${txt(50, 14, 'pressure (mmHg)', 'xp-small')}
          ${p2.axes([], [50, 120], '', '')}${line(p2.fn(vol, 200), 'var(--violet)', 2.5)}${txt(50, 172, 'ventricular volume (mL)', 'xp-small')}
          ${line(p3.fn(ecg, 400), 'var(--ink-primary)', 2)}${txt(50, 258, 'ECG', 'xp-small')}
          ${[[128, 'S1'], [440, 'S2']].map(([t, n]) => `<path d="M${p1.X(t)} 318v12" stroke="var(--ochre)" stroke-width="5" stroke-linecap="round"/>${txt(p1.X(t) + 8, 330, n, 'xp-small xp-strong')}`).join('')}${txt(44, 330, 'sounds', 'xp-small')}
          <path class="xp-now" d="M${x} 16V312"/>`,
        read: `${facts([['Phase', `<strong>${ph[2]}</strong>`], ['Mitral valve', ph[4] ? 'open' : 'shut'], ['Aortic valve', ph[5] ? 'open' : 'shut'], ['Volume', `${n0(vol(s.t))} mL`]])}<p>${ph[3]}</p>`
      };
    }
  },

  fluid: {
    no: '06', title: 'Where does the added fluid go?', h: 268,
    task: 'Add pure water, then press “Water has moved”. Which box grew more, and why?',
    presets: [['2 L isotonic saline', { v: 2, o: 300 }], ['2 L pure water', { v: 2, o: 0 }], ['1 L 3% saline', { v: 1, o: 1026 }], ['Lose 3 L of sweat', { v: -3, o: 100 }], ['Lose 3 L of diarrhea', { v: -3, o: 300 }]],
    choices: [['step', 'Show', [['1', 'Just added'], ['2', 'Water has moved']]]],
    sliders: [['v', 'Volume gained or lost', -3, 3, 0.5, v => `${v > 0 ? '+' : ''}${String(v).replace('-', '−')} L`], ['o', 'Solute in that fluid', 0, 1026, 2, v => `${v} mOsm/L`]],
    start: { v: 2, o: 0, step: '2' },
    draw(s) {
      const E0 = 14, I0 = 28, O = 300, ecfS = E0 * O + s.v * s.o, tot = (ecfS + I0 * O) / (E0 + I0 + s.v), moved = s.step === '2';
      const I = moved ? (I0 * O) / tot : I0, E = E0 + I0 + s.v - I, oI = moved ? tot : O, oE = moved ? tot : ecfS / E;
      const k = 7.2, m = 226, base = 214, h = (o) => o * 0.52, dI = I - I0, dE = E - E0;
      const sh = (d) => (Math.abs(d) < 0.05 ? 'no change' : `${d > 0 ? '+' : ''}${n1(d)} L`);
      const say = !moved ? 'The fluid enters the extracellular space first. Water has not crossed the cell membranes yet.' : tot < 298 ? 'The extracellular fluid was diluted, so water moved <strong>into cells</strong> until both sides matched. Cells swell. In the brain this is dangerous.' : tot > 302 ? 'The extracellular fluid became more concentrated, so water moved <strong>out of cells</strong>. Cells shrink.' : 'The fluid has the same osmolarity as the body, so there is no pull on water. All of it stays <strong>outside cells</strong>.';
      return {
        svg: `${box(m - I * k, base - h(oI), I * k, h(oI), 'var(--blue)')}${box(m, base - h(oE), E * k, h(oE), 'var(--red)')}
          <path d="M${m - I0 * k} ${base - h(O)}H${m + E0 * k}V${base}H${m - I0 * k}ZM${m} ${base - h(O)}V${base}" fill="none" stroke="var(--ink-primary)" stroke-width="1.5" stroke-dasharray="4 4"/>
          ${txt(m - 90, base - 70, 'Inside cells', 'xp-strong', 'middle')}${txt(m - 90, base - 52, `${n1(I)} L`, '', 'middle')}${txt(m + 52, base - 70, 'Outside', 'xp-strong', 'middle')}${txt(m + 52, base - 52, `${n1(E)} L`, '', 'middle')}
          ${moved && Math.abs(dI) > 0.05 ? arrow(dI > 0 ? m + 26 : m - 26, base - 22, dI > 0 ? m - 26 : m + 26, base - 22, 'var(--ink-primary)', 4) : ''}
          ${txt(180, 238, 'width = volume, height = osmolarity', 'xp-small', 'middle')}${txt(180, 256, 'dashed line = before', 'xp-small xp-dim', 'middle')}`,
        read: `${facts([['Inside cells', sh(dI)], ['Outside cells', sh(dE)], ['Osmolarity', moved ? `${n0(tot)} mOsm/L` : `${n0(oE)} outside, 300 inside`]])}<p>${say}</p>`
      };
    }
  },

  gfr: {
    no: '07', title: 'Squeeze the arterioles, change the GFR', h: 250,
    task: 'Lower blood pressure to 82, then restore GFR using only the efferent arteriole.',
    presets: [['Normal', { a: 100, e: 100, map: 90 }], ['Afferent constricts', { a: 95, e: 100, map: 90 }], ['Efferent constricts', { a: 100, e: 95, map: 90 }], ['Afferent dilates', { a: 104, e: 100, map: 90 }]],
    sliders: [['a', 'Afferent arteriole radius', 92, 110, 1, v => `${v}%`], ['e', 'Efferent arteriole radius', 88, 110, 1, v => `${v}%`], ['map', 'Mean arterial pressure', 75, 110, 1, v => `${v} mmHg`]],
    start: { a: 100, e: 100, map: 90 },
    draw(s) {
      const Ra = 35 / (s.a / 100) ** 4, Re = 40 / (s.e / 100) ** 4, q = (s.map - 15) / (Ra + Re), pgc = s.map - q * Ra, rpf = 625 * q;
      let gfr = 125; for (let i = 0; i < 60; i++) { const on = 25 + 25 * clamp(gfr / rpf, 0, 0.7); gfr = gfr * 0.6 + 0.4 * Math.max(0, 12.5 * (pgc - 15 - on)); }
      const ff = gfr / rpf, ra = 11 + (s.a - 100) * 0.6, re = 9 + (s.e - 100) * 0.6, g = clamp(gfr / 125, 0, 2);
      return {
        svg: `<circle cx="180" cy="92" r="62" fill="color-mix(in srgb, var(--ochre) 12%, var(--bg-sheet))" stroke="var(--ochre)" stroke-width="2"/>
          <path d="M20 92H122" stroke="var(--red)" stroke-width="${2 * ra}"/><path d="M238 92H340" stroke="color-mix(in srgb, var(--red) 65%, var(--blue))" stroke-width="${2 * re}"/>
          <path d="M122 92C130 52 150 60 158 92S182 132 194 92S226 62 238 92M122 92C136 128 154 118 166 92S196 50 210 92S230 118 238 92" fill="none" stroke="var(--red)" stroke-width="7" stroke-linecap="round"/>
          ${[150, 180, 210].map(x => (g > 0.04 ? arrow(x, 138, x, 138 + 10 + 22 * g, 'var(--accent)', 2 + 2.5 * g) : '')).join('')}
          ${txt(66, 60, 'afferent', 'xp-small xp-strong', 'middle')}${txt(296, 60, 'efferent', 'xp-small xp-strong', 'middle')}${txt(180, 22, `glomerular pressure ${n0(pgc)} mmHg`, 'xp-small xp-strong', 'middle')}
          ${txt(180, 214, `GFR ${n0(gfr)} mL/min`, 'xp-strong', 'middle')}${txt(180, 234, 'filtered fluid enters the tubule', 'xp-small xp-dim', 'middle')}`,
        read: `${facts([['GFR', `${n0(gfr)} mL/min`], ['Renal plasma flow', `${n0(rpf)} mL/min`], ['Filtration fraction', `${n0(ff * 100)}%`]])}<p>${s.e < 100 && s.a >= 100 ? 'Narrowing the exit holds pressure inside the glomerulus. GFR is protected while plasma flow falls. Angiotensin II does this.' : s.a < 100 ? 'Narrowing the entrance lowers both flow and glomerular pressure, so GFR falls.' : s.a > 100 ? 'Widening the entrance raises both flow and glomerular pressure, so GFR rises.' : 'Glomerular pressure pushes fluid out. Capsule pressure and plasma proteins push back.'}</p><p class="xp-note">The kidney’s own autoregulation is switched off here, so you can see each vessel act alone.</p>`
      };
    }
  },

  starling: {
    no: '07', title: 'Why does tissue swell?', h: 262,
    presetLabel: 'Choose a cause', task: 'Name the changed force before you read the explanation.',
    presets: [['Normal', { pc: 0, al: 100, lk: 0, ly: 100 }], ['Heart failure', { pc: 10, al: 100, lk: 0, ly: 100 }], ['Low albumin', { pc: 0, al: 55, lk: 0, ly: 100 }], ['Inflammation', { pc: 0, al: 100, lk: 60, ly: 100 }], ['Blocked lymphatics', { pc: 0, al: 100, lk: 0, ly: 10 }]],
    sliders: [['pc', 'Rise in capillary pressure', 0, 15, 1, v => `+${v} mmHg`], ['al', 'Plasma albumin', 40, 120, 5, v => `${v}%`], ['lk', 'Protein leak through the wall', 0, 80, 10, v => `${v}%`], ['ly', 'Lymph drainage', 0, 100, 10, v => `${v}%`]],
    start: { pc: 0, al: 100, lk: 0, ly: 100 },
    draw(s) {
      const pi = (25 * s.al) / 100, pull = (pi - 3) * (1 - s.lk / 100) - s.lk * 0.03, P = (x) => 35 - 20 * x + s.pc, net = (x) => P(x) - pull;
      const total = Array.from({ length: 41 }, (_, i) => net(i / 40)).reduce((a, b) => a + b) / 41 - 3 * (s.ly / 100), swell = clamp(total, 0, 16);
      const why = [s.pc > 0 && 'higher <strong>capillary hydrostatic pressure</strong> pushes more out (heart failure, vein blockage)', s.al < 90 && 'less albumin means a weaker <strong>oncotic pull</strong> back in (liver disease, nephrotic syndrome)', s.lk > 0 && 'a <strong>leaky wall</strong> lets protein out, which drags water with it', s.ly < 90 && 'fluid and protein are <strong>not drained</strong> by lymph'].filter(Boolean);
      return {
        svg: `<rect x="20" y="${150 - swell * 2.2}" width="320" height="${58 + swell * 4.4}" rx="14" fill="color-mix(in srgb, var(--blue) ${6 + swell * 2}%, var(--bg-sheet))" stroke="var(--blue)" stroke-dasharray="4 4"/>
          <rect x="20" y="84" width="320" height="40" fill="color-mix(in srgb, var(--red) 20%, var(--bg-sheet))"/><path d="M20 84H340M20 124H340" stroke="var(--red)" stroke-width="4" ${s.lk ? 'stroke-dasharray="20 9"' : ''}/>
          ${txt(28, 108, 'arteriole end', 'xp-small')}${txt(332, 108, 'venule end', 'xp-small', 'end')}
          ${[0.05, 0.28, 0.5, 0.72, 0.95].map(x => { const v = net(x), L = clamp(Math.abs(v) * 2, 4, 42), X = 34 + x * 292; return v > 0 ? arrow(X, 130, X, 130 + L, 'var(--red)', 3) : arrow(X, 130 + L, X, 130, 'var(--blue)', 3); }).join('')}
          ${txt(180, 24, 'red: fluid pushed out', 'xp-small is-on', 'middle')}<text x="180" y="42" text-anchor="middle" class="xp-small" style="fill:var(--blue)">blue: fluid pulled back in</text>
          ${txt(180, 250, swell > 1 ? 'fluid collects: edema' : 'lymph clears the small surplus', 'xp-strong', 'middle')}`,
        read: `${facts([['Push out, arteriole end', `${n0(P(0))} mmHg`], ['Push out, venule end', `${n0(P(1))} mmHg`], ['Net pull back in', `${n0(pull)} mmHg`]])}<p>${why.length ? `Here, ${why.join(', and ')}.` : 'Hydrostatic pressure falls along the capillary. Oncotic pull stays the same. So fluid leaves at the start and returns at the end.'}</p>`
      };
    }
  },

  adh: {
    no: '07', title: 'ADH sets the final urine', h: 270,
    task: 'Remove ADH. Which parts of the tubule do not change at all?',
    presets: [['Dehydrated', { adh: 100 }], ['Usual day', { adh: 45 }], ['Drank 2 L of water', { adh: 5 }], ['Diabetes insipidus', { adh: 0 }]],
    sliders: [['adh', 'ADH level', 0, 100, 5, v => `${v}%`]], start: { adh: 45 },
    draw(s) {
      const a = s.adh / 100, dct = 100 + 190 * Math.sqrt(a) * (a > 0.02 ? 1 : 0), u = 60 + (1200 - 60) * a ** 1.3, seg5 = [['Proximal', 300, 300], ['Loop, down', 300, 1200], ['Loop, up', 1200, 100], ['Distal', 100, dct], ['Collecting duct', dct, u]];
      const p = plot(0, 5, 0, 1250, [46, 16, 350, 206]), vol = 650 / u;
      return {
        svg: `${p.axes([], [0, 300, 600, 900, 1200], '', 'mOsm/L in the tubule')}${line(`M46 ${p.Y(300)}H350`, 'var(--ochre)', 1.5, '5 4')}${txt(60, p.Y(300) - 6, 'same as blood', 'xp-small')}
          ${seg5.map(([t, y0, y1], i) => `${line(p.pts([[i, y0], [i + 1, y1]]), i > 2 ? 'var(--accent)' : 'var(--ink-muted)', i > 2 ? 4 : 3)}${i ? `<path class="xp-guide" d="M${p.X(i)} 16V206"/>` : ''}${t.split(/,? /).map((w, j) => txt(p.X(i + 0.5), 222 + j * 14, w, 'xp-small', 'middle')).join('')}`).join('')}
          <circle cx="${p.X(5)}" cy="${p.Y(u)}" r="6" fill="var(--accent)"/>${txt(180, 264, `Urine: ${n0(u)} mOsm/L, about ${vol < 1 ? vol.toFixed(1) : n1(vol)} L a day`, 'xp-strong', 'middle')}`,
        read: `<p>${a >= 0.7 ? 'ADH puts <strong>aquaporin-2</strong> channels into the collecting duct. Water leaves into the salty medulla, so urine is small in volume and concentrated.' : a <= 0.1 ? 'With little or no ADH the collecting duct is <strong>watertight</strong>. The dilute fluid from the loop passes straight out as a large volume of pale urine.' : 'Some water channels are open, so some water is taken back.'}</p><p>The first three parts do not depend on ADH. The ascending limb pumps out salt but never lets water follow.</p>`
      };
    }
  },

  acid: {
    no: '08', title: 'Read a blood gas', h: 270,
    presetLabel: 'Patient', task: 'Name each patient’s disorder from the numbers before reading the answer.',
    presets: [['Healthy', { c: 40, b: 24 }], ['A: deep, fast breathing', { c: 26, b: 12 }], ['B: days of vomiting', { c: 47, b: 34 }], ['C: opioid overdose', { c: 70, b: 27 }], ['D: panic attack', { c: 24, b: 22 }], ['E: long-term COPD', { c: 60, b: 31 }]],
    sliders: [['c', 'PaCO₂ (set by the lungs)', 15, 85, 1, v => `${v} mmHg`], ['b', 'HCO₃⁻ (set by the kidneys)', 6, 44, 1, v => `${v} mM`]],
    start: { c: 40, b: 24 },
    draw(s) {
      const ph = 6.1 + Math.log10(s.b / (0.03 * s.c)), p = plot(7, 7.8, 4, 46, [44, 16, 350, 222]), lowC = s.c < 35, hiC = s.c > 45, lowB = s.b < 22, hiB = s.b > 26;
      const acid = ph < 7.35, alk = ph > 7.45; let dx, why;
      if (acid && hiC && lowB) { dx = 'Mixed acidosis'; why = 'Both numbers push toward acid.'; }
      else if (alk && lowC && hiB) { dx = 'Mixed alkalosis'; why = 'Both numbers push toward alkali.'; }
      else if (acid && lowB) { dx = `Metabolic acidosis${lowC ? ' with breathing compensation' : ''}`; why = `Low HCO₃⁻ explains the acid pH. Expected PaCO₂ is 1.5 × ${s.b} + 8 = ${n0(1.5 * s.b + 8)} ± 2.`; }
      else if (acid && hiC) { dx = `Respiratory acidosis${hiB ? ' with renal compensation' : ''}`; why = 'High PaCO₂ explains the acid pH. The kidneys need days to raise HCO₃⁻ fully.'; }
      else if (alk && hiB) { dx = `Metabolic alkalosis${hiC ? ' with breathing compensation' : ''}`; why = 'High HCO₃⁻ explains the alkaline pH. Slower breathing keeps CO₂.'; }
      else if (alk && lowC) { dx = `Respiratory alkalosis${lowB ? ' with renal compensation' : ''}`; why = 'Low PaCO₂ explains the alkaline pH.'; }
      else if ((hiC && hiB) || (lowC && lowB)) { dx = 'Near-normal pH, but not healthy'; why = 'Both numbers are abnormal and cancel out. Think of a well-compensated or a mixed disorder.'; }
      else { dx = 'Normal'; why = 'pH follows the ratio HCO₃⁻ : dissolved CO₂, which is normally 20 : 1.'; }
      return {
        svg: `<rect x="${p.X(7.35)}" y="16" width="${p.X(7.45) - p.X(7.35)}" height="206" fill="var(--sage)" opacity=".16"/>${p.axes([7.0, 7.2, 7.4, 7.6, 7.8], [10, 24, 40], 'blood pH', 'HCO₃⁻ (mM)')}
          ${[20, 40, 80].map(c => { const a = []; for (let x = 7; x <= 7.8; x += 0.02) { const y = 0.03 * c * 10 ** (x - 6.1); if (y > 4 && y < 46) a.push([x, y]); } const e = a[a.length - 1]; return `${line(p.pts(a), c === 40 ? 'var(--ochre)' : 'var(--ink-muted)', c === 40 ? 2 : 1.3, c === 40 ? '' : '4 4')}${txt(Math.min(p.X(e[0]), 346), p.Y(e[1]) + (e[1] > 44 ? 12 : -8), `CO₂ ${c}`, 'xp-small', 'end')}`; }).join('')}
          <circle cx="${p.X(clamp(ph, 7, 7.8))}" cy="${p.Y(s.b)}" r="8" fill="var(--accent)" stroke="var(--bg-sheet)" stroke-width="2"/>`,
        read: `${facts([['pH', `${ph.toFixed(2)} (${acid ? 'acid' : alk ? 'alkaline' : 'normal'})`], ['HCO₃⁻ : CO₂', `${n0(s.b / (0.03 * s.c))} : 1`]])}<details class="xp-answer"><summary>Show the diagnosis</summary><p><strong>${dx}.</strong> ${why}</p></details>`
      };
    }
  },

  lungs: {
    no: '09', title: 'The pressures in one breath', h: 300,
    task: 'Find the moments when alveolar pressure is zero. Is air moving then?',
    choices: [['hole', 'Chest wall', [['no', 'Intact'], ['yes', 'Punctured']]]],
    play: ['t', 8, 'Play one breath'], sliders: [['t', 'Time in the breath', 0, 4, 0.1, v => `${v.toFixed(1)} s`]], start: { t: 1, hole: 'no' },
    draw(s) {
      const hole = s.hole === 'yes', insp = s.t < 2, vol = (t) => (hole ? 0 : t < 2 ? 0.5 * (1 - Math.cos((Math.PI * t) / 2)) / 2 : 0.5 * (1 + Math.cos((Math.PI * (t - 2)) / 2)) / 2);
      const alv = (t) => (hole ? 0 : t < 2 ? -Math.sin((Math.PI * t) / 2) : Math.sin((Math.PI * (t - 2)) / 2)), ppl = (t) => (hole ? 0 : -5 - 6 * vol(t) + alv(t) * 0.5);
      const p = plot(0, 4, -9, 2, [40, 20, 350, 168]), q = plot(0, 4, 0, 0.6, [40, 200, 350, 256]), tp = alv(s.t) - ppl(s.t);
      const edge = Math.abs(alv(s.t)) < 0.08;
      return {
        svg: `${p.axes([], [-8, -5, 0], '', '')}${txt(46, 14, 'pressure compared with air (cm H₂O)', 'xp-small')}${line(p.fn(alv), 'var(--blue)')}${line(p.fn(ppl), 'var(--red)')}
          <text x="346" y="${p.Y(hole ? 0.7 : 1.25)}" text-anchor="end" class="xp-small" style="fill:var(--blue)">in the alveoli</text>${hole ? '' : txt(346, p.Y(-4.2), 'in the pleural space', 'xp-small is-on', 'end')}
          ${q.axes([0, 1, 2, 3, 4], [], 'seconds', '')}${line(q.fn(vol), 'var(--accent)')}${txt(46, 194, 'air added to the lungs (L)', 'xp-small')}${hole ? '' : `<path class="xp-guide" d="M${p.X(2)} 20V256"/>`}
          <path class="xp-now" d="M${p.X(s.t)} 20V256"/>`,
        read: `${facts([['Alveoli', `${n1(alv(s.t))} cm H₂O`], ['Pleural space', `${n1(ppl(s.t))} cm H₂O`], ['Transpulmonary', `${n1(tp)} cm H₂O`]])}<p>${hole ? 'Air enters the pleural space, so its pressure rises to zero. Nothing holds the lung open any more and it recoils: <strong>pneumothorax</strong>.' : edge ? 'Alveolar pressure equals air pressure, so <strong>no air is moving</strong>.' : insp ? 'The chest expands, pleural pressure drops, the lung is pulled open and alveolar pressure goes <strong>below</strong> air pressure. Air flows in.' : 'The lung recoils and squeezes the alveoli <strong>above</strong> air pressure. Air flows out.'}</p>`
      };
    }
  },

  laplace: {
    no: '09', title: 'Why small alveoli need surfactant', h: 240,
    task: 'Remove surfactant and compare the two pressures.',
    choices: [['surf', 'Surfactant', [['yes', 'Present'], ['no', 'Missing']]]],
    sliders: [['r', 'Radius of the small alveolus', 30, 100, 5, v => `${v} µm`]], start: { surf: 'no', r: 50 },
    draw(s) {
      const has = s.surf === 'yes', T = (r) => (has ? 0.25 * r : 50), P = (r) => (2 * T(r)) / r * 7.5, a = P(s.r), b = P(100), same = Math.abs(a - b) < 0.3, r1 = s.r * 0.58, r2 = 58;
      return {
        svg: `<path d="M180 14V60M180 60L${100} 100M180 60L${262} 88" stroke="var(--blue)" stroke-width="12" stroke-linecap="round" fill="none" opacity=".45"/>
          ${[[96, 130, r1, a, `${s.r} µm`], [264, 130, r2, b, '100 µm']].map(([x, y, r, v, n]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="color-mix(in srgb, var(--blue) 16%, var(--bg-sheet))" stroke="${has ? 'var(--ochre)' : 'var(--red)'}" stroke-width="4"/>${txt(x, y + 5, n1(v), 'xp-strong', 'middle')}${txt(x, 212, n, 'xp-small', 'middle')}`).join('')}
          ${same ? '' : arrow(128, 74, 232, 74, 'var(--ink-primary)', 4)}${txt(180, 232, 'pressure needed to stay open (mmHg)', 'xp-small xp-dim', 'middle')}`,
        read: `<p>Law of Laplace: <strong>P = 2T ÷ r</strong>. T is surface tension and r is radius.</p><p>${same ? (has ? 'Surfactant molecules crowd together in the small alveolus and lower its tension more. Both pressures match, so both stay open.' : 'The two alveoli are the same size, so the pressures match.') : `The small alveolus needs ${n1(a / b)}× the pressure. Its air empties into the large one and it <strong>collapses</strong>. Premature babies who lack surfactant have this problem.`}</p>`
      };
    }
  },

  spiro: {
    no: '10', title: 'Read a spirometry trace', h: 300,
    task: 'Both diseases lower FEV₁. Which number tells them apart?',
    choices: [['d', 'Lungs', [['n', 'Healthy'], ['o', 'Obstructive'], ['r', 'Restrictive']]]], start: { d: 'o' },
    draw(s) {
      const D = { n: [5, 0.8, 1.2, 'Healthy', 'Most of the air is out within one second.'], o: [3.6, 0.5, 3, 'Obstructive (asthma, COPD)', 'Narrow airways let air out <strong>slowly</strong>. Air is trapped, so residual volume rises.'], r: [3, 0.87, 0.8, 'Restrictive (fibrosis)', 'Stiff lungs <strong>hold less</strong>, but airways are open. FEV₁ and FVC fall together, so the ratio stays normal or rises.'] };
      const p = plot(0, 6, 0, 5.5, [40, 16, 236, 236]), f = (k) => (t) => D[k][0] * (1 - Math.exp(t * Math.log(1 - D[k][1]))), [fvc, ra, rv, , say] = D[s.d], f1 = fvc * ra, Y = (v) => 236 - v * 33;
      return {
        svg: `${p.axes([0, 1, 2, 4, 6], [1, 3, 5], 'seconds', 'litres breathed out')}${s.d === 'n' ? '' : line(p.fn(f('n')), 'var(--ink-muted)', 1.5, '4 4')}${line(p.fn(f(s.d)))}
          <path class="xp-gate" d="M${p.X(1)} 236V${p.Y(f1)}H40"/><circle cx="${p.X(1)}" cy="${p.Y(f1)}" r="6" fill="var(--ochre)"/>${txt(p.X(1) + 10, p.Y(f1) + 14, 'FEV₁', 'xp-small xp-strong')}
          ${box(266, Y(rv), 70, rv * 33, 'var(--red)')}${box(266, Y(rv + fvc), 70, fvc * 33, 'var(--accent)')}${txt(301, Y(rv / 2) + 4, `RV ${n1(rv)}`, 'xp-small', 'middle')}${txt(301, Y(rv + fvc / 2) + 4, `FVC ${n1(fvc)}`, 'xp-small', 'middle')}${txt(301, 252, 'lung size (L)', 'xp-small', 'middle')}`,
        read: `${facts([['FEV₁', `${n1(f1)} L`], ['FVC', `${n1(fvc)} L`], ['FEV₁ ÷ FVC', `<strong>${n0(ra * 100)}%</strong>`]])}<p>${say}</p>${s.d === 'n' ? '' : '<p class="xp-key"><i class="is-dash"></i>healthy trace</p>'}`
      };
    }
  },

  o2: {
    no: '10', title: 'How much oxygen does blood let go?', h: 290,
    task: 'Make the muscle hot and acidic. How much more oxygen is unloaded?',
    presets: [['At rest', { ph: 7.4, t: 37, d: 5, pt: 40 }], ['Working muscle', { ph: 7.2, t: 39.5, d: 5, pt: 25 }], ['High altitude, days', { ph: 7.44, t: 37, d: 8, pt: 40 }], ['Stored blood', { ph: 7.4, t: 37, d: 1, pt: 40 }]],
    sliders: [['ph', 'pH of the blood', 7, 7.7, 0.02, v => v.toFixed(2)], ['t', 'Temperature', 33, 42, 0.5, v => `${v} °C`], ['d', '2,3-BPG', 0, 10, 1, v => `${v} mM`], ['pt', 'PO₂ in the tissue', 10, 60, 1, v => `${v} mmHg`]],
    start: { ph: 7.4, t: 37, d: 5, pt: 40 },
    draw(s) {
      const p50 = 26.8 * 10 ** (0.48 * (7.4 - s.ph) + 0.024 * (s.t - 37)) * (1 + 0.065 * (s.d - 5)), sat = (q) => (100 * q ** 2.7) / (q ** 2.7 + p50 ** 2.7), base = (q) => (100 * q ** 2.7) / (q ** 2.7 + 26.8 ** 2.7);
      const p = plot(0, 105, 0, 105, [44, 14, 350, 238]), a = sat(100), v = sat(s.pt), dir = p50 > 27.3 ? 'right' : p50 < 26.3 ? 'left' : '';
      return {
        svg: `${p.axes([0, 20, 40, 60, 80, 100], [25, 50, 75, 100], 'PO₂ (mmHg)', '')}${txt(50, 12, '% of hemoglobin carrying O₂', 'xp-small')}<rect x="${p.X(s.pt)}" y="${p.Y(a)}" width="${p.X(100) - p.X(s.pt)}" height="${p.Y(v) - p.Y(a)}" fill="var(--red)" opacity=".14"/>
          ${line(p.fn(base), 'var(--ink-muted)', 1.5, '4 4')}${line(p.fn(sat))}<circle cx="${p.X(100)}" cy="${p.Y(a)}" r="6" fill="var(--red)"/><circle cx="${p.X(s.pt)}" cy="${p.Y(v)}" r="6" fill="var(--blue)"/>
          ${txt(p.X(100), p.Y(a) + 20, 'lungs', 'xp-small', 'middle')}${txt(p.X(s.pt) + 10, p.Y(v) + 15, 'tissue', 'xp-small')}${txt(p.X(100) - 6, p.Y((a + v) / 2) + 14, 'unloaded', 'xp-small is-on', 'end')}`,
        read: `${facts([['P50', `${n0(p50)} mmHg`], ['O₂ unloaded', `<strong>${n0(a - v)}%</strong> of the load`]])}<p>${dir === 'right' ? 'The curve moved <strong>right</strong>: hemoglobin holds O₂ less tightly and gives more to the tissue. CO₂, acid, 2,3-BPG and heat all do this.' : dir === 'left' ? 'The curve moved <strong>left</strong>: hemoglobin holds on more tightly and gives up less.' : 'P50 is the PO₂ at which half the hemoglobin is full. A higher P50 means looser binding.'}</p>`
      };
    }
  },

  gi: {
    no: '11', title: 'Which hormone answers this meal?', h: 300,
    task: 'Cover the text. For each stimulus, say the hormone and its job.',
    choices: [['m', 'What arrives', [['protein', 'Protein in the stomach'], ['acid', 'Acid in the duodenum'], ['fat', 'Fat in the duodenum'], ['sugar', 'Glucose in the duodenum'], ['empty', 'Nothing for hours']]]], start: { m: 'acid' },
    draw(s) {
      const M = {
        protein: ['Gastrin', 'G cells of the stomach', ['stomach'], 'Parietal cells make more <strong>acid</strong> and the stomach churns harder. Once the stomach is very acid, gastrin is switched off.'],
        acid: ['Secretin', 'S cells of the duodenum', ['pancreas', 'stomach'], 'Pancreatic ducts pour out <strong>bicarbonate</strong> to neutralise the acid. Gastric acid falls.'],
        fat: ['CCK', 'I cells of the duodenum', ['pancreas', 'gall', 'stomach'], 'The gallbladder squeezes out <strong>bile</strong>, the pancreas adds <strong>enzymes</strong>, and the stomach empties more slowly.'],
        sugar: ['GIP', 'K cells of the duodenum', ['pancreas'], 'The pancreas releases <strong>insulin</strong> before blood glucose has peaked. GLP-1 does the same.'],
        empty: ['Motilin and ghrelin', 'duodenum and stomach', ['stomach'], 'Motilin sweeps the empty gut clean. Ghrelin makes you hungry.']
      }[s.m], on = (k) => M[2].includes(k), col = (k) => (on(k) ? 'var(--accent)' : 'var(--ink-muted)'), src = s.m === 'protein' ? [150, 92] : [176, 190];
      const shape = (d, k) => `<path d="${d}" fill="color-mix(in srgb, ${col(k)} ${on(k) ? 28 : 8}%, var(--bg-sheet))" stroke="${col(k)}" stroke-width="2.5" stroke-linejoin="round"/>`;
      return {
        svg: `${shape('M196 20V48C236 30 262 62 252 104C244 142 204 158 168 148C158 145 150 140 146 134L158 118C186 128 204 112 204 88C204 72 186 66 184 48V20Z', 'stomach')}
          <path d="M140 128C112 130 104 150 104 180C104 222 126 236 168 232" fill="none" stroke="var(--ochre)" stroke-width="22" stroke-linecap="round" opacity=".55"/>
          ${shape('M130 196C140 178 168 178 196 178C240 176 280 160 300 166C310 172 300 186 276 192C236 202 196 208 158 212C140 214 126 208 130 196Z', 'pancreas')}${shape('M44 92C60 84 74 98 72 118C70 134 58 142 48 134C36 124 32 100 44 92Z', 'gall')}<path d="M70 126C84 150 92 160 102 172" fill="none" stroke="${col('gall')}" stroke-width="4"/>
          ${txt(262, 84, 'stomach', 'xp-small')}${txt(56, 78, 'gallbladder', 'xp-small', 'middle')}${txt(250, 222, 'pancreas', 'xp-small')}${txt(56, 206, 'duodenum', 'xp-small', 'middle')}
          <circle cx="${s.m === 'protein' ? 176 : 106}" cy="${s.m === 'protein' ? 134 : 184}" r="9" fill="var(--ochre)" stroke="var(--bg-sheet)" stroke-width="2"/>${txt(180, 268, M[0], 'xp-strong', 'middle')}${txt(180, 288, `from ${M[1]}`, 'xp-small', 'middle')}`,
        read: `<p>Released by ${M[1]}: <strong>${M[0]}</strong>.</p><p>${M[3]}</p><p class="xp-key">Lit organs respond to the hormone.</p>`
      };
    }
  },

  cycle: {
    no: '12', title: 'The menstrual cycle day by day', h: 300,
    task: 'Stop on day 13. What just changed estrogen from a brake into an accelerator?',
    play: ['d', 14, 'Play the month'], sliders: [['d', 'Day', 1, 28, 1, v => `day ${v}`]], start: { d: 13 },
    draw(s) {
      const C = { LH: [curve([[1, 9], [10, 13], [12, 24], [13.5, 100], [15, 30], [17, 13], [28, 7]]), 'var(--red)'], FSH: [curve([[1, 24], [4, 30], [11, 14], [13.5, 48], [15.5, 16], [24, 8], [28, 22]]), 'var(--ochre)'], Estrogen: [curve([[1, 8], [7, 18], [12.5, 92], [15, 34], [21, 58], [28, 8]]), 'var(--blue)'], Progesterone: [curve([[1, 3], [14, 5], [21, 88], [24, 74], [28, 4]]), 'var(--violet)'] };
      const p = plot(1, 28, 0, 105, [20, 44, 350, 214]), lining = curve([[1, 20], [5, 5], [14, 24], [22, 34], [28, 30]]), x = p.X(s.d);
      const P = s.d <= 5 ? ['Menstruation', 'Progesterone has fallen, so the lining is shed. FSH rises and a new group of follicles starts to grow.'] : s.d <= 11 ? ['Follicular phase', 'The leading follicle makes estrogen, which rebuilds the lining. Moderate estrogen <strong>holds back</strong> FSH and LH (negative feedback).'] : s.d <= 13 ? ['LH surge', 'Estrogen has been high for about two days. It now <strong>drives</strong> LH up (positive feedback).'] : s.d === 14 ? ['Ovulation', 'The LH surge makes the follicle release its egg.'] : s.d <= 25 ? ['Luteal phase', 'The empty follicle becomes the <strong>corpus luteum</strong>. Its progesterone keeps the lining ready, holds back FSH and LH, and warms the body slightly.'] : ['Late luteal phase', 'Without pregnancy the corpus luteum dies. Progesterone falls and the next period begins.'];
      return {
        svg: `${Object.entries(C).map(([n, [, c]], i) => `<rect x="${[20, 74, 136, 222][i]}" y="14" width="12" height="4" fill="${c}"/>${txt([36, 90, 152, 238][i], 20, n, 'xp-small')}`).join('')}<path class="xp-axis" d="M20 44V214H350"/>${Object.values(C).map(([f, c]) => line(p.fn(f, 160), c, 2.5)).join('')}
          <path d="${p.pts([])}M20 262${Array.from({ length: 55 }, (_, i) => `L${p.X(1 + i / 2).toFixed(1)} ${(262 - lining(1 + i / 2)).toFixed(1)}`).join('')}L350 262Z" fill="color-mix(in srgb, var(--red) 35%, var(--bg-sheet))"/>${txt(24, 276, 'uterine lining', 'xp-small')}${[7, 14, 21, 28].map(d => txt(p.X(d), 276, d === 28 ? '28' : String(d), 'xp-small xp-dim', d === 28 ? 'end' : 'middle')).slice(1).join('')}
          <path class="xp-now" d="M${x} 36V262"/>`,
        read: `${facts([['Phase', `<strong>${P[0]}</strong>`]])}<p>${P[1]}</p>`
      };
    }
  },

  nernst: {
    no: '01', title: 'Which way will the ion go?', h: 250,
    task: 'Set the membrane to E<sub>K</sub>. The push on K⁺ vanishes, even though the concentrations still differ.',
    presets: [['K⁺ at rest', { ion: 'K', out: 4, vm: -70 }], ['Na⁺ at rest', { ion: 'Na', out: 145, vm: -70 }], ['High K⁺ outside', { ion: 'K', out: 10, vm: -70 }]],
    choices: [['ion', 'Ion', [['K', 'K⁺'], ['Na', 'Na⁺']]]],
    sliders: [['out', 'Concentration outside', 2, 160, 1, v => `${v} mM`], ['vm', 'Membrane potential', -100, 70, 1, v => `${n0(v)} mV`]],
    start: { ion: 'K', out: 4, vm: -70 },
    draw(s) {
      const inn = s.ion === 'K' ? 140 : 15, nm = `${s.ion}⁺`, E = 61 * Math.log10(s.out / inn), DF = s.vm - E, still = Math.abs(DF) < 1.5, out = DF > 0;
      const X = (v) => 30 + ((v + 110) / 190) * 300, cx = clamp(X(E), 30, 330), w = clamp(Math.abs(DF) / 22, 1.5, 7);
      return {
        svg: `<rect x="20" y="14" width="320" height="52" rx="8" fill="color-mix(in srgb, var(--blue) 10%, var(--bg-sheet))"/><rect x="20" y="82" width="320" height="52" rx="8" fill="color-mix(in srgb, var(--ochre) 14%, var(--bg-sheet))"/>
          <path d="M20 74H156M204 74H340" stroke="var(--ink-muted)" stroke-width="10"/>${txt(32, 44, `Outside: ${s.out} mM`, 'xp-strong')}${txt(32, 113, `Inside: ${inn} mM`, 'xp-strong')}
          ${still ? txt(180, 79, 'no net flow', 'xp-small', 'middle') : out ? arrow(180, 110, 180, 36, 'var(--accent)', w) : arrow(180, 36, 180, 110, 'var(--accent)', w)}${txt(196, 44, `${nm}${still ? '' : out ? ' moves out' : ' moves in'}`, 'xp-strong is-on')}
          <path class="xp-axis" d="M30 190H330"/>${[-90, -60, -30, 0, 30, 60].map(v => `<path class="xp-axis" d="M${X(v)} 186v8"/>${txt(X(v), 210, n0(v), 'xp-small xp-dim', 'middle')}`).join('')}${txt(180, 230, 'membrane potential (mV)', 'xp-small', 'middle')}
          <path d="M${X(s.vm)} 190H${cx}" stroke="var(--accent)" stroke-width="7" opacity=".45"/><circle cx="${X(s.vm)}" cy="190" r="7" fill="var(--ink-primary)"/><path d="M${cx} 180l8 10l-8 10l-8 -10z" fill="var(--ochre)"/>
          ${txt(clamp(X(s.vm), 36, 318), 172, 'now', 'xp-strong', 'middle')}${Math.abs(X(s.vm) - cx) > 34 ? `<text x="${cx}" y="172" class="xp-strong" text-anchor="middle" style="fill:var(--ochre)">E ${nm}</text>` : ''}`,
        read: `${facts([[`E for ${nm}`, `${n0(E)} mV`], ['Driving force', `${n0(s.vm)} − (${n0(E)}) = ${n0(DF)} mV`]])}<p>${still ? 'The electrical pull exactly balances the concentration push, so there is <strong>no net flow</strong>. This voltage is the equilibrium potential.' : `The membrane is ${n0(Math.abs(DF))} mV away from E, so ${nm} moves <strong>${out ? 'out' : 'in'}</strong>, which drags the voltage toward ${n0(E)} mV if its channels are open.`}</p><p class="xp-note">${s.ion === 'Na' ? 'At rest Na⁺ has a huge driving force but few open channels, so little gets in.' : 'At rest many K⁺ channels are open, so the membrane sits close to E<sub>K</sub>.'}</p>`
      };
    }
  },

  ecg: {
    no: '05', title: 'Link each wave to the heart', h: 330,
    task: 'Slide through one beat. Stop on the flat line after P: where is the signal waiting?',
    choices: [['k', 'Rhythm', [['ok', 'Normal'], ['slow', 'Slow AV node'], ['sa', 'SA node stops']]]],
    play: ['t', 8, 'Play the beat'], sliders: [['t', 'Time in the beat', 0, 100, 1, v => `${v}%`]], start: { k: 'ok', t: 20 },
    draw(s) {
      const sa = s.k === 'sa', pr = s.k === 'slow' ? 0.3 : 0.16, P0 = sa ? null : 0.08, Q = sa ? 0.2 : P0 + pr, beat = sa ? 1.2 : 0.83, t = (s.t / 100) * 0.83;
      const g = (x, m, w, a) => a * Math.exp(-(((x - m) / w) ** 2));
      const wave = (x) => (sa ? 0 : g(x, P0 + 0.045, 0.022, 0.16)) + g(x, Q + 0.012, 0.007, -0.12) + g(x, Q + 0.04, 0.012, 1) + g(x, Q + 0.07, 0.009, -0.25) + g(x, Q + 0.27, 0.042, 0.28);
      const p = plot(0, 0.83, -0.4, 1.15, [24, 196, 350, 306]);
      const ph = !sa && t < P0 ? 0 : !sa && t < P0 + 0.09 ? 1 : sa && t < Q ? 0 : t < Q ? 2 : t < Q + 0.09 ? 3 : t < Q + 0.18 ? 4 : t < Q + 0.36 ? 5 : 6;
      const S = [
        ['Resting', sa ? 'The SA node is silent, so there is no P wave. The heart waits for a backup pacemaker lower down.' : 'The next beat starts when the <strong>SA node</strong> fires by itself.'],
        ['P wave', 'The signal spreads from the SA node across both <strong>atria</strong>, which depolarize.'],
        ['PR segment', `The signal waits in the <strong>AV node</strong>. This delay lets the ventricles fill before they contract.${s.k === 'slow' ? ' Here the wait is too long, so the <strong>PR interval is long</strong>.' : ''}`],
        ['QRS complex', 'The signal races down the bundle of His, bundle branches and Purkinje fibers, and the <strong>ventricles depolarize</strong>. The atria repolarize now too, but the QRS hides it.'],
        ['ST segment', 'All of the ventricle is depolarized, so there is no voltage difference to record. The line is flat.'],
        ['T wave', 'The <strong>ventricles repolarize</strong>.'],
        ['Resting', 'Everything is recovered and ready for the next beat.']
      ][ph];
      const on = (c, a) => `fill="color-mix(in srgb, ${c} ${a ? 50 : 9}%, var(--bg-sheet))" stroke="${c}" stroke-width="2"`;
      const A = ph === 1, V = ph === 3 || ph === 4, T = ph === 5, hot = (a) => `stroke="${a ? 'var(--ochre)' : 'var(--ink-muted)'}" stroke-width="${a ? 5 : 2.5}" fill="none" stroke-linecap="round"`;
      const r = sa ? 50 : 72;
      return {
        svg: `<path d="M84 30q46 -22 54 6v32H90q-22 -18 -6 -38z" ${on('var(--accent)', A)}/><path d="M142 36q20 -28 52 -4q14 20 -6 36H142z" ${on('var(--accent)', A)}/>
          <path d="M88 74H138V150Q100 130 88 74z" ${on(T ? 'var(--blue)' : 'var(--red)', V || T)}/><path d="M142 74H194Q196 128 146 162L142 152z" ${on(T ? 'var(--blue)' : 'var(--red)', V || T)}/>
          <path d="M98 42Q114 46 128 62M98 38Q150 20 180 44" ${hot(A)}/><path d="M133 72V92M133 92Q128 126 134 140Q108 122 98 92M145 92Q150 128 146 150Q176 128 186 92M133 92H145" ${hot(ph === 3)}/>
          <circle cx="96" cy="40" r="6" fill="${sa ? 'var(--ink-muted)' : 'var(--ochre)'}"/><circle cx="133" cy="68" r="${ph === 2 || (sa && ph === 0) ? 9 : 6}" fill="var(--ochre)"/>
          ${txt(78, 30, 'SA node', `xp-small ${A ? 'is-on' : ''}`, 'end')}${txt(78, 74, 'AV node', `xp-small ${ph === 2 ? 'is-on' : ''}`, 'end')}<path class="xp-guide" d="M80 70H124"/>
          ${txt(216, 40, S[0], 'xp-strong is-on')}${[['P', 'atria depolarize', 1], ['QRS', 'ventricles depolarize', 3], ['T', 'ventricles repolarize', 5]].map(([a, b, i], k) => `${txt(216, 72 + k * 34, a, ph === i ? 'xp-strong is-on' : 'xp-strong')}${txt(216, 87 + k * 34, b, 'xp-small xp-dim')}`).join('')}
          <path class="xp-guide" d="M24 ${p.Y(0)}H350" opacity=".5"/>${line(p.fn(wave, 400), 'var(--ink-muted)', 1.8)}${line(p.pts(Array.from({ length: 300 }, (_, i) => [(t * i) / 299, wave((t * i) / 299)])), 'var(--accent)', 3)}<path class="xp-now" d="M${p.X(t)} 196V306"/><circle cx="${p.X(t)}" cy="${p.Y(wave(t))}" r="5" fill="var(--accent)"/>
          ${sa ? '' : `<path d="M${p.X(P0)} 312v6H${p.X(Q)}v-6" fill="none" stroke="var(--ochre)" stroke-width="2"/>${txt(p.X(Q) + 8, 321, `PR interval ${pr.toFixed(2)} s`, 'xp-small')}`}`,
        read: `${facts([['Pacemaker', sa ? 'AV node' : 'SA node'], ['Rate', `about ${r} a minute`]])}<p><strong>${S[0]}.</strong> ${S[1]}</p>${sa ? '<p class="xp-note">When the SA node (70–80 a minute) stops, the AV node takes over at 40–60. If that fails too, His and Purkinje fibers manage only 20–40.</p>' : ''}`
      };
    }
  },

  tonic: {
    no: '06', title: 'Will the cell swell or shrink?', h: 252,
    task: 'Make a solution of 300 mOsm that still bursts the cell.',
    presets: [['Normal saline', { np: 300, pen: 0 }], ['Water', { np: 0, pen: 0 }], ['Only urea', { np: 0, pen: 300 }], ['Saline plus urea', { np: 300, pen: 300 }], ['Strong saline', { np: 600, pen: 0 }]],
    sliders: [['np', 'Solute that stays out (NaCl)', 0, 600, 20, v => `${v} mOsm`], ['pen', 'Solute that gets in (urea)', 0, 600, 20, v => `${v} mOsm`]], start: { np: 300, pen: 0 },
    draw(s) {
      const osm = s.np + s.pen, vol = s.np ? 300 / s.np : 9, burst = vol > 1.7, R = 50 * Math.cbrt(clamp(vol, 0.4, 1.7)) ** 1.5, cx = 180, cy = 118;
      const ton = Math.abs(s.np - 300) < 15 ? 'isotonic' : s.np < 300 ? 'hypotonic' : 'hypertonic', om = Math.abs(osm - 300) < 15 ? 'iso-osmotic' : osm < 300 ? 'hypo-osmotic' : 'hyperosmotic';
      const dots = (n, inside, color, seed) => Array.from({ length: n }, (_, i) => {
        const a = (i * 2.39996 + seed), q = inside ? R * 0.82 * Math.sqrt((i + 0.5) / n) : 0;
        let x = cx + q * Math.cos(a), y = cy + q * Math.sin(a);
        if (!inside) { const j = i >> 1, k = (j * 0.7549 + seed * 0.37) % 1; x = (i % 2 ? 18 : 268) + k * 74; y = 32 + ((j * 0.5698 + seed * 0.21 + (i % 2) * 0.3) % 1) * 174; }
        return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" fill="${color}"/>`;
      }).join('');
      const wall = burst ? `stroke-dasharray="26 12"` : '';
      const ar = ton === 'isotonic' ? '' : [0, 1, 2, 3].map(i => { const a = Math.PI / 4 + (i * Math.PI) / 2, c = Math.cos(a), d = Math.sin(a), [u, v] = s.np < 300 ? [R + 26, R + 5] : [R + 5, R + 26]; return arrow(cx + u * c, cy + u * d, cx + v * c, cy + v * d, 'var(--blue)', 3.5); }).join('');
      return {
        svg: `<rect x="8" y="22" width="344" height="196" rx="10" fill="color-mix(in srgb, var(--blue) 9%, var(--bg-sheet))"/><circle cx="${cx}" cy="${cy}" r="50" fill="none" class="xp-guide"/>
          <circle cx="${cx}" cy="${cy}" r="${R.toFixed(1)}" fill="color-mix(in srgb, var(--red) 16%, var(--bg-sheet))" stroke="var(--red)" stroke-width="3" ${wall}/>
          ${dots(15, true, 'var(--red)', 1)}${dots(Math.round(s.np / 20), false, 'var(--ochre)', 3)}${dots(Math.round(s.pen / 20), false, 'var(--accent)', 5)}${dots(Math.round(s.pen / 40), true, 'var(--accent)', 4)}${ar}
          ${txt(180, 15, burst ? 'the cell bursts' : ton === 'isotonic' ? 'cell keeps its size' : ton === 'hypotonic' ? 'water goes in: cell swells' : 'water goes out: cell shrinks', 'xp-strong', 'middle')}
          <circle cx="16" cy="236" r="4" fill="var(--ochre)"/>${txt(25, 240, 'NaCl, stays out', 'xp-small')}<circle cx="136" cy="236" r="4" fill="var(--accent)"/>${txt(145, 240, 'urea, both sides', 'xp-small')}<circle cx="258" cy="236" r="4" fill="var(--red)"/>${txt(267, 240, 'trapped inside', 'xp-small')}`,
        read: `${facts([['Total outside', `${osm} mOsm: ${om}`], ['Effect on the cell', `<strong>${ton}</strong>`]])}<p>${s.pen && ton === 'hypotonic' ? 'Urea crosses the membrane until it is equal on both sides, so it cannot hold water outside. Only the NaCl counts.' : s.pen ? 'The urea raises the total, but it spreads to both sides, so the final cell size is set by the NaCl alone.' : s.np ? 'NaCl stays outside, so it holds water there.' : 'Nothing outside holds water, so it rushes into the cell.'} <strong>Osmolarity counts every particle. Tonicity counts only those that cannot get in.</strong></p><p class="xp-note">The picture shows the cell after it settles. Dashed gray circle: normal size.</p>`
      };
    }
  },

  vent: {
    no: '10', title: 'How much of each breath is useful?', h: 236,
    task: 'Press all three patterns. Total air is the same 6 L a minute. Which one brings the most fresh air to the alveoli?',
    presets: [['Fast, shallow', { f: 20, tv: 300 }], ['Normal', { f: 12, tv: 500 }], ['Slow, deep', { f: 6, tv: 1000 }]],
    sliders: [['f', 'Breaths per minute', 4, 40, 1, v => `${v}`], ['tv', 'Size of each breath', 150, 1500, 50, v => `${v} mL`]], start: { f: 12, tv: 500 },
    draw(s) {
      const DS = 150, tot = s.f * s.tv, alv = s.f * (s.tv - DS), k = 320 / 1500, m = 320 / Math.max(8000, tot), pct = ((s.tv - DS) / s.tv) * 100;
      return {
        svg: `${txt(20, 24, `One breath: ${s.tv} mL`, 'xp-strong')}${box(20, 34, DS * k, 42, 'var(--ochre)')}${box(20 + DS * k, 34, (s.tv - DS) * k, 42, 'var(--accent)')}${txt(20 + (DS * k) / 2, 60, '150', 'xp-small', 'middle')}${s.tv >= 300 ? txt(20 + ((DS + s.tv) / 2) * k, 60, String(s.tv - DS), 'xp-strong', 'middle') : ''}
          ${txt(20, 116, `One minute: ${s.f} breaths, ${tot} mL`, 'xp-strong')}${box(20, 126, s.f * DS * m, 42, 'var(--ochre)')}${box(20 + s.f * DS * m, 126, alv * m, 42, 'var(--accent)')}${alv * m > 46 ? txt(20 + (s.f * DS + alv / 2) * m, 152, String(alv), 'xp-strong', 'middle') : ''}
          ${box(20, 192, 14, 14, 'var(--ochre)')}${txt(42, 204, 'dead space: fills the airways, no gas exchange', 'xp-small')}${box(20, 214, 14, 14, 'var(--accent)')}${txt(42, 226, 'reaches the alveoli', 'xp-small')}`,
        read: `${facts([['Alveolar ventilation', `${s.f} × (${s.tv} − 150) = <strong>${alv} mL/min</strong>`], ['Useful share', `${n0(pct)}%`]])}<p>${alv <= 0 ? 'The breath only moves air up and down the airways. <strong>No fresh air reaches the alveoli</strong>, however fast you pant.' : s.tv < 400 ? 'Every breath pays the same 150 mL first. Small breaths lose a big share to it.' : s.tv > 700 ? 'The 150 mL is paid fewer times, so more of the air is useful. <strong>Deeper beats faster.</strong>' : 'About a third of a normal breath never reaches the alveoli.'}</p><p class="xp-note">Dead space is fixed at 150 mL here. Whether this is too little or too much depends on how much CO₂ the body is making.</p>`
      };
    }
  },

  axis: {
    no: '12', title: 'Where is the fault?', h: 300,
    task: 'Cover the graph. For each fault, predict which hormones go up and which go down.',
    choices: [['ax', 'Hormone system', [['thy', 'Thyroid'], ['adr', 'Cortisol']]], ['f', 'Fault', [['ok', 'None'], ['g0', 'Gland fails'], ['p0', 'Pituitary fails'], ['g1', 'Gland overactive'], ['p1', 'Pituitary tumor'], ['pill', 'Long-term tablets']]]], start: { ax: 'thy', f: 'g0' },
    draw(s) {
      const N = s.ax === 'thy' ? ['TRH', 'TSH', 'T₃ and T₄', 'Thyroid', 'thyroid hormone', 'Hashimoto disease', 'Graves disease'] : ['CRH', 'ACTH', 'Cortisol', 'Adrenal cortex', 'steroid', 'Addison disease', 'an adrenal tumor'];
      const L = { ok: [1, 1, 1], g0: [2, 2, 0], p0: [2, 0, 0], g1: [0, 0, 2], p1: [0, 2, 2], pill: [0, 0, 2] }[s.f], W3 = ['low', 'normal', 'high'], col = ['var(--blue)', 'var(--ink-muted)', 'var(--red)'];
      const say = { ok: `The final hormone holds back both levels above it: <strong>negative feedback</strong>.`, g0: `The gland itself fails (for example ${N[5]}). With no brake, ${N[1]} climbs. <strong>Low hormone with high ${N[1]} points to the gland.</strong>`, p0: `The gland is healthy but gets no signal. <strong>Low hormone with low ${N[1]} points to the pituitary.</strong>`, g1: `The gland works without orders (for example ${N[6]}). The extra hormone shuts ${N[1]} down.`, p1: `The tumor ignores the brake. <strong>High hormone with high ${N[1]} points to the pituitary.</strong>`, pill: `The tablets act as the brake. The person’s own gland is idle and shrinks, ${s.ax === 'adr' ? 'so stopping steroid tablets suddenly is dangerous.' : 'because TSH is held down.'}` }[s.f];
      const Y = [22, 112, 202], names = ['Hypothalamus', 'Pituitary', N[3]], bad = { g0: 2, g1: 2, p0: 1, p1: 1 }[s.f];
      return {
        svg: `${names.map((n, i) => `${box(40, Y[i], 128, 44, bad === i ? 'var(--ochre)' : 'var(--ink-muted)', bad === i)}${txt(104, Y[i] + 27, n, 'xp-strong', 'middle')}`).join('')}
          ${[0, 1, 2].map(i => `${arrow(104, Y[i] + 48, 104, Y[i] + (i < 2 ? 84 : 76), col[L[i]], [1.5, 3.5, 7][L[i]])}<text x="188" y="${Y[i] + 72}" class="xp-strong" style="fill:${col[L[i]]}">${N[i]}: ${W3[L[i]]}</text>`).join('')}
          <path d="M40 260C6 250 6 60 34 46M22 140L34 134" fill="none" stroke="${col[L[2]]}" stroke-width="${[1.2, 2.5, 4.5][L[2]]}" stroke-dasharray="6 5"/>${txt(188, 250, 'dashed: brake', 'xp-small xp-dim')}${s.f === 'pill' ? txt(188, 232, 'from tablets', 'xp-small') : ''}`,
        read: `<p>${say}</p>`
      };
    }
  },
  reflex: {
    no: '02', title: 'Run the knee jerk', h: 306,
    task: 'Play it once. Then block one neuron, predict what the leg does, and play it again.',
    play: ['t', 5, 'Tap the knee'],
    choices: [['cut', 'Block', [['no', 'Nothing'], ['sen', 'Sensory neuron'], ['mot', 'Motor neuron'], ['int', 'Interneuron']]]],
    sliders: [['t', 'Time', 0, 100, 1, v => (v < 8 ? 'tap' : v < 45 ? 'signal in' : v < 55 ? 'spinal cord' : v < 82 ? 'signal out' : 'response')]],
    start: { t: 0, cut: 'no' },
    draw({ t, cut }) {
      const part = (a, b) => clamp((t - a) / (b - a), 0, 1), K = { sen: 'var(--blue)', mot: 'var(--red)', int: 'var(--violet)' };
      const sens = cut !== 'sen', quad = sens && cut !== 'mot', inhib = sens && cut !== 'int';
      const kick = quad ? part(82, 100) * (cut === 'int' ? 22 : 50) : 0, th = (kick * Math.PI) / 180;
      const knee = [286, 214], foot = [knee[0] + 66 * Math.sin(th), knee[1] + 66 * Math.cos(th)];
      // A path, and a dot that travels along it
      const along = (P, u) => { const L = P.slice(1).map((p, i) => Math.hypot(p[0] - P[i][0], p[1] - P[i][1])); let d = u * L.reduce((a, b) => a + b, 0), i = 0; while (i < L.length - 1 && d > L[i]) d -= L[i++]; const f = L[i] ? d / L[i] : 0; return [P[i][0] + (P[i + 1][0] - P[i][0]) * f, P[i][1] + (P[i + 1][1] - P[i][1]) * f]; };
      const path = (P) => `M${P.map(p => p.join(' ')).join('L')}`;
      const A = [[232, 196], [286, 120], [214, 50], [158, 50], [122, 62], [104, 84]], M1 = [[98, 104], [150, 126], [196, 150], [206, 192]], I = [[122, 62], [74, 72]], M2 = [[66, 104], [110, 158], [150, 206], [190, 238]];
      const wire = (P, c, on, dead) => line(path(P), `color-mix(in srgb, ${c} ${on ? 100 : 42}%, var(--bg-sheet))`, on ? 3.5 : 2.2, dead ? '3 6' : '');
      const dot = (P, u, c) => (u > 0 && u < 1 ? (([x, y]) => `<circle cx="${x}" cy="${y}" r="6.5" fill="${c}" stroke="var(--bg-sheet)" stroke-width="2"/>`)(along(P, u)) : '');
      const X = (x, y) => line(`M${x - 7} ${y - 7}L${x + 7} ${y + 7}M${x + 7} ${y - 7}L${x - 7} ${y + 7}`, 'var(--ink-primary)', 3.5);
      const tight = quad ? part(82, 100) : 0, slack = inhib && t > 55;
      const say = cut === 'sen' ? '<strong>No kick.</strong> The stretch is never reported to the cord. The muscle itself is fine and can still be moved on purpose.'
        : cut === 'mot' ? '<strong>No kick.</strong> The cord gets the message but cannot answer. The quadriceps also cannot be moved on purpose: this is why an absent jerk can mean nerve damage.'
        : cut === 'int' ? '<strong>A weaker kick.</strong> The quadriceps contracts, but nothing tells the hamstrings to let go, so they pull against it.'
        : ['<strong>1. Tap.</strong> The tendon is pulled, so the quadriceps is stretched.', '<strong>2. In.</strong> The muscle spindle fires. The sensory neuron carries the signal through the dorsal root.', '<strong>3. Two jobs in the cord.</strong> It excites the quadriceps motor neuron directly, and it excites an inhibitory interneuron.', '<strong>4. Out.</strong> The quadriceps motor neuron fires. The hamstring motor neuron is held silent.', '<strong>5. Kick.</strong> The quadriceps contracts while the hamstrings relax. The brain was not needed.'][t < 8 ? 0 : t < 45 ? 1 : t < 55 ? 2 : t < 82 ? 3 : 4];
      return {
        svg: `<ellipse cx="86" cy="86" rx="72" ry="54" fill="color-mix(in srgb, var(--ochre) 16%, var(--bg-sheet))"/>
          <path d="M86 78C98 74 108 58 124 54C130 62 116 76 112 86C122 98 122 116 108 120C96 122 96 100 86 96C76 100 76 122 64 120C50 116 50 98 60 86C56 76 42 62 48 54C64 58 74 74 86 78Z" fill="color-mix(in srgb, var(--ink-muted) 34%, var(--bg-sheet))"/>
          ${txt(86, 24, 'back', 'xp-small xp-dim', 'middle')}${txt(86, 156, 'front', 'xp-small xp-dim', 'middle')}
          <g stroke-linecap="round" fill="none"><path d="M150 216H286" stroke="color-mix(in srgb, var(--ochre) 30%, var(--bg-sheet))" stroke-width="15"/><path d="M${knee}L${foot}" stroke="color-mix(in srgb, var(--ochre) 30%, var(--bg-sheet))" stroke-width="13"/>
          <path d="M${foot}l${20 * Math.cos(th)} ${-20 * Math.sin(th)}" stroke="color-mix(in srgb, var(--ochre) 30%, var(--bg-sheet))" stroke-width="10"/></g>
          <path d="M152 206C180 ${192 - 12 * tight} 234 ${190 - 12 * tight} 272 205L${knee[0] + 9} ${knee[1] - 7}L${knee[0] + 9 + 16 * Math.sin(th)} ${knee[1] + 16 * Math.cos(th)}" fill="none" stroke="color-mix(in srgb, var(--red) ${55 + 45 * tight}%, var(--bg-sheet))" stroke-width="${9 + 6 * tight}" stroke-linejoin="round" stroke-linecap="round"/>
          <path d="M152 228C190 ${240 + (slack ? 5 : 0)} 244 ${240 + (slack ? 5 : 0)} ${knee[0] - 7 + 10 * Math.sin(th)} ${knee[1] + 14}" fill="none" stroke="color-mix(in srgb, var(--red) ${slack ? 30 : 55}%, var(--bg-sheet))" stroke-width="9" stroke-linecap="round"/>
          ${wire(M2, K.mot, false, slack)}${wire(M1, K.mot, quad && t > 55, cut === 'mot')}${wire(A, K.sen, sens && t > 8, cut === 'sen')}${wire(I, K.int, inhib && t > 46, cut === 'int')}
          <circle cx="172" cy="50" r="8" fill="${K.sen}"/>${[[98, 104, K.mot], [66, 104, K.mot], [72, 74, K.int]].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="7.5" fill="${c}"/>`).join('')}
          ${line('M70 82L67 94M60 94H74', K.int, 2.5)}
          ${cut === 'sen' ? X(250, 85) : cut === 'mot' ? X(174, 138) : cut === 'int' ? X(96, 68) : ''}
          ${sens ? dot(A, part(8, 46), K.sen) : ''}${inhib ? dot(I, part(44, 54), K.int) : ''}${quad ? dot(M1, part(54, 82), K.mot) : ''}
          ${t < 8 ? `${arrow(342, 218, 306, 224, 'var(--ink-primary)', 4)}${txt(354, 206, 'tap', 'xp-strong', 'end')}` : ''}
          ${txt(184, 38, 'sensory neuron', 'xp-small')}${txt(202, 138, 'motor neuron', 'xp-small')}${txt(354, 176, 'quadriceps', 'xp-small', 'end')}${txt(178, 258, 'hamstrings', 'xp-small')}${t >= 82 && slack ? txt(178, 274, 'relaxed', 'xp-small xp-dim') : ''}
          ${txt(6, 182, 'interneuron', 'xp-small')}<circle cx="82" cy="178" r="5" fill="${K.int}"/>`,
        read: `<p>${say}</p>`
      };
    }
  },

  gametes: {
    no: '12', title: 'One cell, four sperm or one egg', h: 330,
    task: 'Step through sperm first. Then switch to egg and compare the size and number of cells you end with.',
    play: ['step', 7, 'Divide'],
    choices: [['who', 'Make', [['m', 'Sperm'], ['f', 'Egg']]]],
    sliders: [['step', 'Stage', 0, 3, 1, v => ['start', 'after meiosis I', 'after meiosis II', 'finished'][v]]],
    start: { who: 'm', step: 0 },
    draw({ who, step }) {
      const R = 'var(--red)', B = 'var(--blue)';
      // kind 2: two pairs, doubled. 1: one of each, doubled. 0: one of each, single.
      const chrom = (x, y, s, kind, flip) => {
        const X = (dx, h, c) => line(`M${x + dx - 2.6 * s} ${y - h * s}Q${x + dx} ${y} ${x + dx - 2.6 * s} ${y + h * s}M${x + dx + 2.6 * s} ${y - h * s}Q${x + dx} ${y} ${x + dx + 2.6 * s} ${y + h * s}`, c, 2.4 * s);
        const I = (dx, h, c) => line(`M${x + dx} ${y - h * s}V${y + h * s}`, c, 2.4 * s);
        return kind === 2 ? X(-13 * s, 9, R) + X(-5 * s, 9, B) + X(5 * s, 5, R) + X(13 * s, 5, B) : (kind ? X : I)(-5 * s, 9, flip ? B : R) + (kind ? X : I)(5 * s, 5, flip ? R : B);
      };
      const cell = (x, y, r, kind, on, flip, c = 'var(--ochre)') => `<g opacity="${on ? 1 : 0.13}"><circle cx="${x}" cy="${y}" r="${r}" fill="color-mix(in srgb, ${c} 20%, var(--bg-sheet))" stroke="${c}" stroke-width="1.8"/>${chrom(x, y, Math.min(1, r / 24), kind, flip)}</g>`;
      const go = (a, b, c, d, on) => `<g opacity="${on ? 1 : 0.13}">${arrow(a, b, c, d, 'var(--ink-muted)', 2)}</g>`;
      const s1 = step > 0, s2 = step > 1, s3 = step > 2;
      const male = () => `${cell(180, 40, 30, 2, 1)}${go(160, 68, 122, 98, s1)}${go(200, 68, 238, 98, s1)}
        ${cell(104, 124, 24, 1, s1)}${cell(256, 124, 24, 1, s1, 1)}${[[92, 48], [116, 140], [244, 220], [268, 312]].map(([a, b]) => go(a, 150, b, 182, s2)).join('')}
        ${[[48, 0], [140, 0], [220, 1], [312, 1]].map(([x, f]) => cell(x, 204, 17, 0, s2, f) + go(x, 226, x, 248, s3) + `<g opacity="${s3 ? 1 : 0.13}"><ellipse cx="${x}" cy="266" rx="9" ry="13" fill="color-mix(in srgb, var(--ochre) 45%, var(--bg-sheet))" stroke="var(--ochre)" stroke-width="1.8"/>${line(`M${x} 280q7 8 0 16t0 16`, 'var(--ochre)', 2.2)}</g>`).join('')}
        ${txt(222, 36, 'primary spermatocyte', 'xp-small')}${txt(222, 52, '46, doubled', 'xp-small xp-dim')}${s1 ? txt(180, 120, 'secondary', 'xp-small', 'middle') + txt(180, 136, '23, doubled', 'xp-small xp-dim', 'middle') : ''}${s2 ? txt(180, 209, '23', 'xp-strong', 'middle') + txt(180, 238, 'spermatids', 'xp-small', 'middle') : ''}${s3 ? txt(180, 272, 'sperm', 'xp-small', 'middle') : ''}`;
      const female = () => `${cell(120, 46, 36, 2, 1)}${go(120, 86, 120, 108, s1)}${go(148, 74, 208, 124, s1)}${cell(120, 150, 36, 1, s1)}${cell(222, 138, 12, 1, s1 && !s3, 1)}
        ${go(120, 190, 120, 212, s2)}${go(148, 178, 208, 228, s2)}${cell(120, 254, 36, 0, s2)}${cell(222, 242, 12, 0, s2 && !s3)}
        ${s2 ? `<g><ellipse cx="68" cy="284" rx="6" ry="9" transform="rotate(50 68 284)" fill="var(--blue)"/>${line('M61 290q-8 2 -12 10t-12 8', 'var(--blue)', 2.2)}</g>` : ''}
        ${txt(168, 40, 'primary oocyte', 'xp-small')}${txt(168, 56, '46, doubled', 'xp-small xp-dim')}${s1 ? txt(242, 134, 'first polar body', 'xp-small') + txt(242, 150, s3 ? 'breaks down' : 'tiny', 'xp-small xp-dim') + txt(76, 148, '23,', 'xp-small xp-dim', 'end') + txt(76, 163, 'doubled', 'xp-small xp-dim', 'end') : ''}${s2 ? txt(242, 238, 'second polar body', 'xp-small') + txt(242, 254, s3 ? 'breaks down' : 'tiny', 'xp-small xp-dim') + txt(76, 246, '23', 'xp-strong', 'end') : ''}`;
      const S = who === 'm'
        ? ['The <strong>primary spermatocyte</strong> has copied its DNA. Two pairs stand in for all 23 pairs: red from one parent, blue from the other.', '<strong>Meiosis I separates the pairs.</strong> Two equal cells, each with one of every pair.', '<strong>Meiosis II separates the two copies.</strong> Four equal <strong>spermatids</strong>.', 'No more division. Each spermatid only changes shape. <strong>One cell gives four sperm.</strong>']
        : ['The <strong>primary oocyte</strong> starts meiosis I before birth, then <strong>pauses in prophase I</strong> for years.', 'The LH surge lets meiosis I finish. Nearly all the cytoplasm goes to one cell. The <strong>secondary oocyte pauses in metaphase II</strong> and is ovulated.', '<strong>Only if a sperm enters</strong> does meiosis II finish. The second polar body leaves.', '<strong>One cell gives one large egg.</strong> The polar bodies were only a way to throw out extra chromosomes and keep the food.'];
      return { svg: who === 'm' ? male() : female(), read: `<p>${S[step]}</p>` };
    }
  },

  circuit: {
    no: '04', title: 'Series or parallel', h: 250,
    task: 'Narrow vessel 1 in each layout. In which one do the other vessels lose flow too?',
    choices: [['way', 'Layout', [['par', 'Parallel (organs)'], ['ser', 'Series (inside an organ)']]]],
    sliders: [['n', 'Number of vessels', 2, 5, 1, v => `${v}`], ['r', 'Resistance of vessel 1', 1, 8, 1, v => `${v}×`]],
    start: { way: 'par', n: 3, r: 1 },
    draw({ way, n, r }) {
      const Rs = Array.from({ length: n }, (_, i) => (i ? 1 : r)), P = 100, par = way === 'par';
      const total = par ? 1 / Rs.reduce((a, x) => a + 1 / x, 0) : Rs.reduce((a, x) => a + x, 0), flow = P / total;
      const hue = (p) => `color-mix(in srgb, var(--red) ${Math.round(p)}%, var(--blue))`, wide = (x) => 15 / x ** 0.25;
      let svg = '';
      if (par) {
        const Y = (i) => 125 + (i - (n - 1) / 2) * 42;
        svg = `${line(`M12 125H52M52 ${Y(0)}V${Y(n - 1)}`, hue(100), 17)}${line(`M308 ${Y(0)}V${Y(n - 1)}M308 125H348`, hue(0), 17)}
          ${Rs.map((x, i) => `${Array.from({ length: 12 }, (_, k) => line(`M${62 + k * 19.7} ${Y(i)}h19.7`, hue(100 - k * 9), wide(x) * (k > 2 && k < 9 ? 1 : 1.1))).join('')}<text x="180" y="${Y(i) - 13}" class="xp-small" text-anchor="middle">${i + 1}: flow ${n0(P / x)}</text>`).join('')}`;
      } else {
        const w = 320 / n; let p = P;
        svg = Rs.map((x, i) => { const a = p, d = (P * x) / total; p -= d; return `${Array.from({ length: 8 }, (_, k) => line(`M${20 + i * w + (k * w) / 8} 110h${w / 8}`, hue(a - (d * k) / 7), wide(x) * 1.7)).join('')}${txt(20 + (i + 0.5) * w, 84, String(i + 1), 'xp-strong', 'middle')}${txt(20 + (i + 0.5) * w, 150, `−${n0(d)}`, 'xp-small', 'middle')}`; }).join('') + txt(180, 170, 'pressure lost in each (mmHg)', 'xp-small xp-dim', 'middle') + txt(180, 205, `same flow through every one: ${n0(flow)}`, 'xp-strong', 'middle');
      }
      return {
        svg: svg + txt(6, 16, 'pressure in: 100', 'xp-small') + txt(354, 16, 'pressure out: 0', 'xp-small', 'end'),
        read: `${facts([['Total resistance', n1(total)], ['Total flow', n0(flow)]])}<p>${par
          ? `Total resistance is <strong>less than any single vessel</strong>, because each one is another way through. ${r > 1 ? 'Only vessel 1 lost flow. Vessels beside it did not change: <strong>each organ is controlled separately</strong>.' : 'Every vessel feels the full pressure.'}`
          : `Resistances <strong>add up</strong>. ${r > 1 ? 'Narrowing one vessel cut the flow through <strong>all</strong> of them, and most of the pressure is lost there. In the body this is the <strong>arteriole</strong>.' : 'The same blood passes through each in turn, losing pressure each time.'}`}</p>`
      };
    }
  },

  bruit: {
    no: '04', title: 'When flow becomes noisy', h: 236,
    task: 'Narrow the artery until you would hear it. Then try the same artery in exercise, or with thin blood.',
    choices: [['hct', 'Blood', [['n', 'Normal'], ['a', 'Anemia (thin)']]]],
    sliders: [['nar', 'Narrowing of the width', 0, 75, 5, v => `${v}%`], ['q', 'Flow', 1, 2, 0.25, v => (v === 1 ? 'rest' : `${v}× rest`)]],
    start: { nar: 0, q: 1, hct: 'n' },
    draw({ nar, q, hct }) {
      const d = 1 - nar / 100, v = q / d ** 2, Re = (1060 * 0.4 * v * 0.007 * d) / (hct === 'a' ? 0.0025 : 0.0035), rough = Re > 2000 ? clamp(0.35 + (Re - 2000) / 3000, 0, 1) : 0;
      const half = (x) => { const u = (x - 130) / 34; return 42 * (1 - (nar / 100) * Math.exp(-u * u)); }, C = 84;
      const edge = (k) => Array.from({ length: 60 }, (_, i) => { const x = 8 + i * 5.85; return `${x.toFixed(1)} ${(C + k * half(x)).toFixed(1)}`; }).join('L');
      const stream = [-0.8, -0.55, -0.28, 0, 0.28, 0.55, 0.8].map((f, j) => `M${Array.from({ length: 116 }, (_, i) => { const x = 8 + i * 3; const w = rough * clamp((x - 142) / 50, 0, 1); const y = f * half(x) + w * 15 * (Math.sin(x / 6.5 + j * 2.4) + 0.6 * Math.sin(x / 3.9 + j * 4.1)); return `${x} ${(C + clamp(y, -half(x) + 3, half(x) - 3)).toFixed(1)}`; }).join('L')}`);
      const sound = `M8 200${Array.from({ length: 170 }, (_, i) => `L${10 + i * 2} ${(200 + rough * 17 * Math.sin(i * 2.1) * (0.6 + 0.4 * Math.sin(i * 0.77))).toFixed(1)}`).join('')}`;
      return {
        svg: `<path d="M${edge(-1)}L${edge(1).split('L').reverse().join('L')}Z" fill="color-mix(in srgb, var(--red) 15%, var(--bg-sheet))"/>${line(`M${edge(-1)}`, 'var(--red)', 3.5)}${line(`M${edge(1)}`, 'var(--red)', 3.5)}
          ${stream.map(s => line(s, 'var(--blue)', 1.7)).join('')}${nar ? txt(130, 28, `${n1(v)}× faster here`, 'xp-small', 'middle') : ''}${txt(8, 156, 'flow →', 'xp-small xp-dim')}
          ${txt(8, 176, 'through the stethoscope', 'xp-small')}${line(sound, rough ? 'var(--ochre)' : 'var(--ink-muted)', 2)}`,
        read: `${facts([['Flow is', rough ? 'turbulent' : 'laminar'], ['You hear', rough ? 'a bruit' : 'nothing'], ['Speed there', `${n1(v)}× rest`]])}<p>${rough ? 'The blood shoots through too fast to stay in layers. It tumbles <strong>after</strong> the narrow part, shakes the wall, and wastes energy.' : nar > 20 ? 'Faster in the narrow part, but the layers still hold. <strong>A silent artery can still be narrowed.</strong>' : 'Neat layers, fastest in the middle and still at the wall.'}</p><p class="xp-note">The switch point uses a Reynolds number of 2,000, which is not on the slides. Real vessels vary.</p>`
      };
    }
  },

  buffer: {
    no: '08', title: 'Add acid, watch the pH', h: 306,
    task: 'Add 5 mmol of acid to each beaker. Then keep going until the buffer fails, and see which bar has run out.',
    play: ['a', 6, 'Pour in acid'],
    choices: [['mix', 'In the beaker', [['w', 'Water'], ['lo', 'Phosphate 10 mM'], ['hi', 'Phosphate 30 mM']]]],
    sliders: [['a', 'Acid added to 1 L', 0, 20, 0.5, v => `${v} mmol`]],
    start: { mix: 'lo', a: 0 },
    draw({ mix, a }) {
      const Ka = 10 ** -6.8, C = { w: 0, lo: 0.01, hi: 0.03 };
      const solve = (c, mmol) => {
        const x = mmol / 1000; if (!c) return { pH: -Math.log10(x + 1e-7), b: 0, h: 0 };
        const k = 10 ** 0.6, B = (c * k) / (1 + k), A = c - B, q = B - x + Ka, h = (-q + Math.sqrt(q * q + 4 * Ka * (A + x))) / 2;
        return { pH: -Math.log10(h), b: Math.max(0, B - x + h) * 1000, h: Math.min(c, A + x - h) * 1000 };
      };
      const p = plot(0, 20, 1, 8, [34, 16, 350, 182]), now = solve(C[mix], a), W1 = (v) => v * 8.4, lines = [['w', 'water'], ['lo', '10 mM'], ['hi', '30 mM']];
      const start = C[mix] ? 7.4 : 7;
      return {
        svg: `${p.axes([0, 5, 10, 15, 20], [2, 4, 6, 7.4].map(v => v), '', 'pH').replace('>7<', '>7.4<')}${lines.map(([k]) => line(p.fn(x => solve(C[k], x).pH, 160), k === mix ? 'var(--accent)' : 'color-mix(in srgb, var(--ink-muted) 45%, var(--bg-sheet))', k === mix ? 3.5 : 2)).join('')}
          ${txt(346, p.Y(solve(0.03, 20).pH) - 8, '30 mM', 'xp-small', 'end')}${txt(346, p.Y(solve(0.01, 20).pH) - 8, '10 mM', 'xp-small', 'end')}${txt(56, p.Y(3) + 4, 'water', 'xp-small')}
          <circle cx="${p.X(a)}" cy="${p.Y(now.pH)}" r="7" fill="var(--accent)" stroke="var(--bg-sheet)" stroke-width="2"/>${txt(192, 214, 'acid added (mmol)', 'xp-small xp-dim', 'middle')}
          ${C[mix] ? `${txt(6, 246, 'HPO₄²⁻', 'xp-small')}${box(66, 232, W1(now.b), 20, 'var(--blue)')}${txt(74 + W1(now.b), 247, now.b < 0.1 ? 'used up' : n1(now.b), 'xp-small')}${txt(6, 280, 'H₂PO₄⁻', 'xp-small')}${box(66, 266, W1(now.h), 20, 'var(--red)')}${txt(74 + W1(now.h), 281, n1(now.h), 'xp-small')}` : txt(6, 256, 'Nothing here can hold on to H⁺.', 'xp-small')}`,
        read: `${facts([['pH now', now.pH.toFixed(2)], ['Change', `−${Math.max(0, start - now.pH).toFixed(2)}`]])}<p>${!C[mix] ? 'Every H⁺ stays free, so even a little acid sends the pH crashing.' : now.b < 0.1 ? '<strong>The buffer is spent.</strong> No HPO₄²⁻ is left to take H⁺, so the next drop of acid acts as it would in water.' : a ? '<strong>HPO₄²⁻ + H⁺ → H₂PO₄⁻.</strong> The blue bar shrinks, the red bar grows by the same amount, and the pH slides instead of crashing.' : 'Plenty of HPO₄²⁻ (blue) is ready to catch H⁺.'}</p>`
      };
    }
  }
};

export function mountModel(el, id) { if (MODELS[id]) build(el, MODELS[id]); }
export const mountModels = (root) => mountModelsFrom(MODELS, root);
