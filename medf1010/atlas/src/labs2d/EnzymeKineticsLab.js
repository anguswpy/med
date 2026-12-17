export function renderEnzymeKineticsLab(container) {
  let mode = 'normal';
  let sub = 50;
  let inh = 40;

  const toSvg = (x, y) => [85 + x * 80, 145 - y * 70];
  const [nx1, ny1] = toSvg(-0.55, 0.65 * -0.55 + 0.35);
  const [nx2, ny2] = toSvg(1.8, 0.65 * 1.8 + 0.35);

  container.innerHTML = `
    <h2>Interactive Lineweaver-Burk &amp; Michaelis-Menten Lab</h2>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin:10px 0 14px;">
      <button class="atlas-pill" data-m="normal">Normal Catalysis</button>
      <button class="atlas-pill" data-m="competitive">Competitive (Ethanol / Statin)</button>
      <button class="atlas-pill" data-m="noncompetitive">Non-Competitive</button>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:18px;align-items:center;">
      <div>
        <div style="margin-bottom:12px;">
          <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:6px;"><span>[Substrate]</span><strong id="ek-sub-val">${sub} mM</strong></div>
          <input id="ek-sub" class="atlas-slider" type="range" min="5" max="100" step="1" value="${sub}" style="--pct:${((sub - 5) / 95) * 100}%;" />
        </div>
        <div>
          <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:6px;"><span>[Inhibitor]</span><strong id="ek-inh-val">${inh} µM</strong></div>
          <input id="ek-inh" class="atlas-slider" type="range" min="0" max="100" step="1" value="${inh}" style="--pct:${inh}%;" />
        </div>
        <div class="metric-row">
          <div class="metric-chip"><strong id="ek-v">0</strong><span>Velocity (V)</span></div>
          <div class="metric-chip"><strong id="ek-km">25</strong><span>Apparent Km</span></div>
          <div class="metric-chip"><strong id="ek-vmax">100</strong><span>Apparent Vmax</span></div>
        </div>
      </div>
      <svg viewBox="0 0 260 170" width="100%" style="background:var(--stage-bg);border:1px solid var(--stage-border);border-radius:12px;">
        <line x1="20" y1="145" x2="245" y2="145" stroke="var(--border-strong)" stroke-width="1.2"/>
        <line x1="85" y1="12" x2="85" y2="162" stroke="var(--border-strong)" stroke-width="1.2"/>
        <line x1="${nx1}" y1="${ny1}" x2="${nx2}" y2="${ny2}" stroke="#38bdf8" stroke-width="1.8" stroke-dasharray="4 3" opacity="0.65"/>
        <line id="ek-curve" x1="${nx1}" y1="${ny1}" x2="${nx2}" y2="${ny2}" stroke="#34d399" stroke-width="2.6"/>
        <text x="215" y="160" fill="var(--ink-muted)" font-size="10">1/[S]</text>
        <text x="90" y="22" fill="var(--ink-muted)" font-size="10">1/V</text>
      </svg>
    </div>
  `;

  const subInput = container.querySelector('#ek-sub');
  const inhInput = container.querySelector('#ek-inh');
  const subValEl = container.querySelector('#ek-sub-val');
  const inhValEl = container.querySelector('#ek-inh-val');
  const vEl = container.querySelector('#ek-v');
  const kmEl = container.querySelector('#ek-km');
  const vmaxEl = container.querySelector('#ek-vmax');
  const curveEl = container.querySelector('#ek-curve');
  const modeBtns = Array.from(container.querySelectorAll('[data-m]'));

  function update() {
    const km = mode === 'competitive' ? 25 + inh * 0.45 : 25;
    const vmax = mode === 'noncompetitive' ? 100 - inh * 0.55 : 100;
    const v = ((vmax * sub) / (km + sub)).toFixed(1);

    const yInt = mode === 'noncompetitive' ? 0.35 + (inh / 100) * 0.45 : 0.35;
    const slope = mode === 'competitive' ? 0.65 + (inh / 100) * 0.85 : mode === 'noncompetitive' ? 0.65 * (yInt / 0.35) : 0.65;
    const [x1, y1] = toSvg(-0.55, slope * -0.55 + yInt);
    const [x2, y2] = toSvg(1.8, slope * 1.8 + yInt);

    subValEl.textContent = `${sub} mM`;
    inhValEl.textContent = `${inh} µM`;
    subInput.style.setProperty('--pct', `${((sub - 5) / 95) * 100}%`);
    inhInput.style.setProperty('--pct', `${inh}%`);
    vEl.textContent = v;
    kmEl.textContent = km.toFixed(0);
    vmaxEl.textContent = vmax.toFixed(0);

    curveEl.setAttribute('x1', String(x1));
    curveEl.setAttribute('y1', String(y1));
    curveEl.setAttribute('x2', String(x2));
    curveEl.setAttribute('y2', String(y2));
    curveEl.setAttribute('stroke', mode === 'normal' ? '#34d399' : '#fb7185');

    modeBtns.forEach((b) => b.classList.toggle('active', b.dataset.m === mode));
  }

  modeBtns.forEach((b) => b.addEventListener('click', () => { mode = b.dataset.m; update(); }));
  subInput.addEventListener('input', (e) => { sub = +e.target.value; update(); });
  inhInput.addEventListener('input', (e) => { inh = +e.target.value; update(); });

  update();
}
