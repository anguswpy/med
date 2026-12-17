export function renderCellCycleLab(container) {
  let p53Arrest = false;

  function render() {
    container.innerHTML = `
      <h2>Interactive Cyclin–CDK Oscilloscope &amp; p53 Checkpoint</h2>
      <div style="display:flex;gap:8px;margin:10px 0 14px;">
        <button class="atlas-pill ${!p53Arrest ? 'active' : ''}" id="cc-normal">Normal Cell Cycle (G1 → S → G2 → M)</button>
        <button class="atlas-pill ${p53Arrest ? 'active' : ''}" id="cc-p53">DNA Damage → p53 → p21 Arrest</button>
      </div>
      <svg viewBox="0 0 600 140" width="100%" style="background:var(--stage-bg);border:1px solid var(--stage-border);border-radius:12px;">
        <line x1="20" y1="115" x2="580" y2="115" stroke="var(--border-strong)" stroke-width="1.2"/>
        <line x1="20" y1="55" x2="580" y2="55" stroke="#a78bfa" stroke-width="2.5" stroke-dasharray="6 4"/>
        <text x="26" y="46" fill="#a78bfa" font-size="11">CDK Level (Constant)</text>
        ${p53Arrest
          ? `<path d="M20,110 Q90,105 150,110 L580,110" fill="none" stroke="#fb7185" stroke-width="3"/>
             <text x="180" y="95" fill="#fb7185" font-size="12">p21 inhibits Cyclin-CDK → G1 Arrest</text>`
          : `<path d="M20,110 Q100,20 180,110 Q280,25 360,110 Q460,15 550,110" fill="none" stroke="#34d399" stroke-width="3"/>
             <text x="70" y="132" fill="var(--ink-muted)" font-size="11">G1/S Cyclin</text>
             <text x="255" y="132" fill="var(--ink-muted)" font-size="11">S-Cyclin</text>
             <text x="445" y="132" fill="var(--ink-muted)" font-size="11">M-Cyclin (MPF)</text>`
        }
      </svg>
    `;
    container.querySelector('#cc-normal').addEventListener('click', () => { p53Arrest = false; render(); });
    container.querySelector('#cc-p53').addEventListener('click', () => { p53Arrest = true; render(); });
  }
  render();
}
