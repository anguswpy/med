export function renderBloodBufferLab(host) {
  let hco3 = 24;
  let pco2 = 40;

  const PRESETS = [
    { label: 'Normal (7.40)', hco3: 24, pco2: 40 },
    { label: 'Respiratory Acidosis', hco3: 24, pco2: 62 },
    { label: 'Metabolic Acidosis (DKA)', hco3: 12, pco2: 30 },
    { label: 'Hyperventilation', hco3: 24, pco2: 24 },
  ];

  function getDiagnosis(ph) {
    if (ph < 7.35) {
      return pco2 > 45
        ? { text: 'Acidemia (Respiratory Acidosis — CO₂ retention)', color: '#f43f5e' }
        : { text: 'Acidemia (Metabolic Acidosis — HCO₃⁻ depletion)', color: '#f43f5e' };
    }
    if (ph > 7.45) {
      return pco2 < 35
        ? { text: 'Alkalemia (Respiratory Alkalosis — CO₂ blow-off)', color: '#38bdf8' }
        : { text: 'Alkalemia (Metabolic Alkalosis — excess HCO₃⁻)', color: '#38bdf8' };
    }
    return { text: 'Normal Physiological Blood pH (7.35–7.45)', color: '#10b981' };
  }

  function render() {
    const ph = 6.1 + Math.log10(hco3 / (0.03 * pco2));
    const diag = getDiagnosis(ph);
    const pct = Math.max(0, Math.min(100, ((ph - 6.8) / 1.0) * 100));

    host.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:12px;margin-bottom:14px;">
        <div>
          <h2 style="margin:0 0 4px;">Blood Bicarbonate Buffer &amp; Henderson–Hasselbalch Lab</h2>
          <p style="margin:0;font-size:13px;color:var(--ink-muted);">CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻ &nbsp;|&nbsp; pH = 6.1 + log₁₀([HCO₃⁻] / 0.03·Pco₂)</p>
        </div>
        <div style="text-align:right;">
          <div style="font-size:26px;font-weight:800;color:${diag.color};line-height:1.1;">pH ${ph.toFixed(2)}</div>
          <div style="font-size:12px;font-weight:600;color:${diag.color};">${diag.text}</div>
        </div>
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:16px;">
        ${PRESETS.map((p, idx) => `
          <button class="atlas-pill ${hco3 === p.hco3 && pco2 === p.pco2 ? 'active' : ''}" data-preset="${idx}">${p.label}</button>
        `).join('')}
      </div>

      <div style="position:relative;height:28px;border-radius:8px;background:linear-gradient(90deg,#f43f5e 0%,#fb923c 35%,#10b981 55%,#10b981 65%,#38bdf8 85%,#6366f1 100%);margin-bottom:6px;border:1px solid var(--border);">
        <div style="position:absolute;left:55%;width:10%;top:0;bottom:0;border-left:2px dashed #ffffff;border-right:2px dashed #ffffff;background:rgba(255,255,255,0.18);"></div>
        <div style="position:absolute;left:${pct}%;top:-4px;bottom:-4px;width:4px;background:#ffffff;border-radius:2px;box-shadow:0 0 8px rgba(0,0,0,0.6);transform:translateX(-50%);"></div>
      </div>
      <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--ink-muted);margin-bottom:16px;">
        <span>6.8 (Severe Acidemia)</span>
        <span>7.35–7.45 (Normal)</span>
        <span>7.8 (Severe Alkalemia)</span>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px;">
        <label style="display:flex;flex-direction:column;gap:6px;font-size:13px;">
          <span><strong>[HCO₃⁻]</strong> (Metabolic): <strong>${hco3} mEq/L</strong></span>
          <input id="buf-hco3" type="range" min="8" max="42" step="1" value="${hco3}" />
        </label>
        <label style="display:flex;flex-direction:column;gap:6px;font-size:13px;">
          <span><strong>Pco₂</strong> (Respiratory): <strong>${pco2} mmHg</strong></span>
          <input id="buf-pco2" type="range" min="15" max="75" step="1" value="${pco2}" />
        </label>
      </div>
    `;

    host.querySelectorAll('[data-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = PRESETS[Number(btn.dataset.preset)];
        hco3 = p.hco3;
        pco2 = p.pco2;
        render();
      });
    });
    host.querySelector('#buf-hco3').addEventListener('input', (e) => {
      hco3 = Number(e.target.value);
      render();
    });
    host.querySelector('#buf-pco2').addEventListener('input', (e) => {
      pco2 = Number(e.target.value);
      render();
    });
  }

  render();
}
