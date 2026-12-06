export function renderCourseOverview(container, lectures, onSelect) {
  container.innerHTML = `
    <div class="ch-header">
      <h1>Foundation Course for Health Sciences I</h1>
      <p>Twelve interactive chapters pairing 3D darkfield specimens, kinetics laboratories, and clinical reference tables.</p>
    </div>
    <div class="overview-grid">
      ${lectures
        .map(
          (l, idx) => `
        <button class="overview-card" data-ov="${l.id}">
          <div style="font-size:12px;font-weight:600;color:var(--accent);margin-bottom:6px;">Chapter ${idx + 1}</div>
          <div style="font-family:var(--font-serif);font-weight:500;font-size:18px;color:var(--ink);margin-bottom:4px;">${l.title}</div>
          <div style="font-size:13px;color:var(--ink-muted);line-height:1.45;">${l.subtitle}</div>
        </button>`
        )
        .join('')}
    </div>
  `;
  container.querySelectorAll('[data-ov]').forEach((btn) => {
    btn.addEventListener('click', () => onSelect(btn.dataset.ov));
  });
}

export function renderChapterPage(container, lec, sim, sceneManager, handlers, activeLabKey) {
  const is3D = lec.mode === '3d' && sim;
  const is2D = lec.mode === '2d' || !!lec.lab2d;
  const hasDiagram = !!lec.diagramSvg;
  const labs3d = lec.labs3d || [];

  container.innerHTML = `
    <header class="ch-header">
      <h1>${lec.title}</h1>
      <p>${lec.subtitle}</p>
    </header>

    ${labs3d.length > 1 ? `
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        ${labs3d.map((lb) => `<button class="atlas-pill ${lb.key === activeLabKey ? 'active' : ''}" data-switch-3d="${lb.key}">${lb.label}</button>`).join('')}
      </div>
    ` : ''}

    ${is3D ? `
      <section class="figure-3d-card">
        <div id="inline-3d-stage" class="figure-stage">
          <div class="figure-stage-badge">${sim.contextPill}</div>
          <div id="inline-3d-labels" class="labels-overlay"></div>
          <div id="inline-tour-banner" class="figure-tour-banner hidden"></div>
        </div>
        <div id="inline-3d-dock" class="figure-dock"></div>
        <div class="figure-caption">
          <span>Drag to orbit, scroll to zoom, hover structures to inspect</span>
          <div class="legend-strip">
            ${sim.legend.map((l) => `<span class="legend-chip"><span class="swatch" style="background:${l.color};"></span>${l.label}</span>`).join('')}
          </div>
        </div>
      </section>
    ` : ''}

    ${is2D ? `<section id="inline-2d-host" class="section-card"></section>` : ''}

    ${hasDiagram ? `
      <section class="section-card">
        <h2>${lec.diagramTitle}</h2>
        ${lec.diagramSvg}
      </section>
    ` : ''}

    ${[...(lec.table ? [lec.table] : []), ...(lec.tables || [])].map((tbl) => `
      <section class="section-card">
        <h2>${tbl.title}</h2>
        <table class="atlas-table">
          <thead><tr>${tbl.headers.map((h) => `<th>${h}</th>`).join('')}</tr></thead>
          <tbody>${tbl.rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>
        </table>
      </section>
    `).join('')}
  `;

  if (is3D) {
    const stage = container.querySelector('#inline-3d-stage');
    sceneManager.mountTo(stage);
    renderFigureDock(container.querySelector('#inline-3d-dock'), sim, sceneManager, handlers, false);
  }
  container.querySelectorAll('[data-switch-3d]').forEach((btn) => {
    btn.addEventListener('click', () => handlers.onSwitch3DLab(btn.getAttribute('data-switch-3d')));
  });
}

export function renderFigureDock(dockEl, sim, sceneManager, handlers, inFullscreen = false, tourActive = false, quizActive = false, labelsActive = false, xrayActive = false, sliceActive = false, sliceDepth = 0.2) {
  const s = sceneManager.state;
  const tele = sim.getTelemetry ? sim.getTelemetry(s) : [];
  const pct = `${((s.time || 0) / 1000) * 100}%`;
  dockEl.innerHTML = `
    <div class="dock-row">
      <div class="dock-pills">
        ${sim.scenarios.map((sc) => `<button class="dock-pill ${s.scenario === sc.id ? 'active' : ''}" data-sc="${sc.id}">${sc.label}</button>`).join('')}
      </div>
      <div class="dock-tele">
        ${tele.map((t) => `<span><strong>${t.val}</strong> ${t.lbl}</span>`).join('')}
      </div>
    </div>
    <div class="dock-row">
      <button id="dock-cta" class="dock-cta">${s.running ? sim.primaryAction.labelRunning : sim.primaryAction.labelIdle}</button>
      <input id="dock-scrubber" class="dock-scrubber" type="range" min="0" max="1000" value="${Math.round(s.time || 0)}" style="--pct:${pct};" />
      <div class="dock-pills">
        <button id="dock-tour" class="dock-pill ${tourActive ? 'active' : ''}">${tourActive ? 'Stop Tour' : 'Guided Tour'}</button>
        <button id="dock-quiz" class="dock-pill ${quizActive ? 'active' : ''}">${quizActive ? 'Exit Quiz' : '3D Quiz'}</button>
        <button id="dock-labels" class="dock-pill ${labelsActive ? 'active' : ''}">Labels</button>
        <button id="dock-xray" class="dock-pill ${xrayActive ? 'active' : ''}">X-Ray</button>
        <button id="dock-slice" class="dock-pill ${sliceActive ? 'active' : ''}">Slice</button>
        <button id="dock-reset" class="dock-pill">Reset View</button>
        ${inFullscreen ? '' : '<button id="dock-fs" class="dock-pill">Expand Fullscreen</button>'}
      </div>
    </div>
    ${sliceActive ? `
      <div class="dock-row" style="padding-top:4px;border-top:1px solid #1e293b;">
        <span style="font-size:11.5px;color:#94a3b8;font-weight:600;">Cross-Section Plane</span>
        <input id="dock-slice-slider" class="dock-scrubber" type="range" min="-3.2" max="3.2" step="0.05" value="${sliceDepth}" style="--pct:${((sliceDepth + 3.2) / 6.4) * 100}%;flex:1;" />
        <span id="dock-slice-val" style="font-size:11.5px;color:#38bdf8;font-weight:700;min-width:44px;text-align:right;">${sliceDepth.toFixed(2)}</span>
      </div>
    ` : ''}
  `;

  dockEl.querySelectorAll('[data-sc]').forEach((b) => {
    b.addEventListener('click', () => {
      if (handlers.onScenarioChange) {
        handlers.onScenarioChange(b.dataset.sc);
      } else {
        sceneManager.setState({ scenario: b.dataset.sc });
        renderFigureDock(dockEl, sim, sceneManager, handlers, inFullscreen, tourActive, quizActive, labelsActive, xrayActive, sliceActive, sliceDepth);
      }
    });
  });
  dockEl.querySelector('#dock-cta').addEventListener('click', () => {
    sim.primaryAction.onTrigger(sceneManager.state);
    renderFigureDock(dockEl, sim, sceneManager, handlers, inFullscreen, tourActive, quizActive, labelsActive, xrayActive, sliceActive, sliceDepth);
  });
  dockEl.querySelector('#dock-scrubber').addEventListener('input', (e) => {
    const val = parseFloat(e.target.value);
    e.target.style.setProperty('--pct', `${(val / 1000) * 100}%`);
    sceneManager.setState({ time: val, running: false });
  });
  dockEl.querySelector('#dock-tour').addEventListener('click', () => handlers.onStartTour());
  dockEl.querySelector('#dock-quiz').addEventListener('click', () => handlers.onToggleQuiz());
  dockEl.querySelector('#dock-labels').addEventListener('click', () => handlers.onToggleLabels());
  dockEl.querySelector('#dock-xray').addEventListener('click', () => handlers.onToggleXRay());
  dockEl.querySelector('#dock-slice').addEventListener('click', () => handlers.onToggleSlice());
  const sliceSlider = dockEl.querySelector('#dock-slice-slider');
  if (sliceSlider) {
    sliceSlider.addEventListener('input', (e) => {
      const val = parseFloat(e.target.value);
      e.target.style.setProperty('--pct', `${((val + 3.2) / 6.4) * 100}%`);
      const valEl = dockEl.querySelector('#dock-slice-val');
      if (valEl) valEl.textContent = val.toFixed(2);
      handlers.onSliceChange(val);
    });
  }
  dockEl.querySelector('#dock-reset').addEventListener('click', () => handlers.onResetView());
  const fsBtn = dockEl.querySelector('#dock-fs');
  if (fsBtn) fsBtn.addEventListener('click', () => handlers.onOpenFullscreen());
}
