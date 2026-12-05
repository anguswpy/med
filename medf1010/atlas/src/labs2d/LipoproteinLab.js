export function renderLipoproteinLab(container) {
  let selected = 'ldl';
  const data = {
    chylomicron: { name: 'Chylomicron', size: '75–1200 nm', density: '< 0.95', chol: 5, prot: 2 },
    vldl: { name: 'VLDL', size: '30–80 nm', density: '0.95–1.006', chol: 20, prot: 8 },
    ldl: { name: 'LDL', size: '18–25 nm', density: '1.019–1.063', chol: 50, prot: 22 },
    hdl: { name: 'HDL', size: '5–12 nm', density: '1.063–1.21', chol: 20, prot: 50 },
  };

  function render() {
    const d = data[selected];
    container.innerHTML = `
      <h2>Interactive Lipoprotein Density &amp; Composition Explorer</h2>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin:10px 0 14px;">
        ${Object.keys(data).map((k) => `<button class="atlas-pill ${selected === k ? 'active' : ''}" data-lp="${k}">${data[k].name}</button>`).join('')}
      </div>
      <div class="metric-row">
        <div class="metric-chip"><strong>${d.size}</strong><span>Diameter</span></div>
        <div class="metric-chip"><strong>${d.density}</strong><span>Density (g/mL)</span></div>
        <div class="metric-chip"><strong>${d.chol}%</strong><span>Cholesterol</span></div>
        <div class="metric-chip"><strong>${d.prot}%</strong><span>Protein</span></div>
      </div>
    `;
    container.querySelectorAll('[data-lp]').forEach((b) => b.addEventListener('click', () => { selected = b.dataset.lp; render(); }));
  }
  render();
}
