/* Review & SAQ Studio: FSRS Due Queue, Mistake Notebook, and Structured CUHK SAQ Trainer */
window.MEDUReview = (function () {
  let subTab = 'saq'; // fsrs | saq
  let activeSaqIdx = 0;
  let saqUnitFilter = 'all';
  let rubricRevealed = false;
  let draftText = '';

  function render(container, initialSub) {
    if (initialSub) subTab = initialSub;
    const dueIds = window.MEDUState.getDueIds();
    const mistakeIds = window.MEDUState.getMistakeIds();

    const headerHtml = `
      <div class="mode-bar">
        <button class="mode-chip ${subTab === 'saq' ? 'is-active' : ''}" data-rev-tab="saq">SAQ Studio (${window.MEDU.saqs.length})</button>
        <button class="mode-chip ${subTab === 'fsrs' ? 'is-active' : ''}" data-rev-tab="fsrs">FSRS Due Queue (${dueIds.length}) &amp; Mistakes (${mistakeIds.length})</button>
      </div>
    `;

    const bodyHtml = subTab === 'fsrs' ? renderFsrs(dueIds, mistakeIds) : renderSaq();
    container.innerHTML = `<div class="review-shell">${headerHtml}${bodyHtml}</div>`;
    bindEvents(container, dueIds, mistakeIds);
  }

  function renderFsrs(dueIds, mistakeIds) {
    const st = window.MEDUState.get();
    const cardsList = Object.entries(st.cards);
    const now = Date.now();
    return `
      <div class="overview-hero" style="margin-bottom:18px;">
        <div class="hero-copy">
          <h2>FSRS Spaced Repetition Queue</h2>
          <p>${dueIds.length} cards due now · ${mistakeIds.length} items in Mistake Notebook · Target retention ${Math.round(st.settings.retention * 100)}%</p>
        </div>
        <div class="hero-actions">
          <button class="btn btn-primary" id="btn-drill-due" ${dueIds.length === 0 ? 'disabled' : ''}>Review Due (${dueIds.length})</button>
          <button class="btn btn-secondary" id="btn-drill-mistakes" ${mistakeIds.length === 0 ? 'disabled' : ''}>Drill Mistakes (${mistakeIds.length})</button>
        </div>
      </div>
      <div class="study-section">
        <h3>Tracked Cards Memory Stability</h3>
        ${cardsList.length === 0
          ? '<p class="muted" style="margin-top:8px;">Complete a Practice Lab sprint and rate your confidence to start FSRS scheduling.</p>'
          : `<div class="table-wrap"><table class="atlas-table">
              <thead><tr><th>Question</th><th>Unit</th><th>Stability (S)</th><th>Difficulty (D)</th><th>Retrievability</th><th>Next Due</th></tr></thead>
              <tbody>
                ${cardsList.slice(0, 25).map(([id, c]) => {
                  const q = window.MEDU.mcqs.find(m => m.id === id);
                  const elapsed = Math.max(0, (now - c.lastReview) / 86400000);
                  const rPct = Math.round(window.MEDUState.retrievability(elapsed, c.s) * 100);
                  const dueDiff = (c.due - now) / 86400000;
                  return `<tr>
                    <td><span class="mono-cite">${id}</span> ${q ? q.stem.slice(0, 56) + '...' : ''}</td>
                    <td>${q ? q.unit : '-'}</td>
                    <td>${c.s.toFixed(1)}d</td>
                    <td>${c.d.toFixed(1)}/10</td>
                    <td>${rPct}%</td>
                    <td>${dueDiff <= 0 ? '<strong style="color:var(--crimson)">Due now</strong>' : window.MEDUState.formatInterval(dueDiff)}</td>
                  </tr>`;
                }).join('')}
              </tbody>
            </table></div>`
        }
      </div>
    `;
  }

  function renderSaq() {
    const filtered = saqUnitFilter === 'all'
      ? window.MEDU.saqs
      : window.MEDU.saqs.filter(s => s.unit === saqUnitFilter);
    if (activeSaqIdx >= filtered.length) activeSaqIdx = 0;
    const saq = filtered[activeSaqIdx];
    if (!saq) return '<div class="question-card"><p class="muted">No SAQs in this unit filter.</p></div>';

    const st = window.MEDUState.get();
    const saved = st.saqScores[saq.id];
    const unitOpts = ['<option value="all">All Units</option>']
      .concat(Object.keys(window.MEDU.units).sort().map(id => `<option value="${id}" ${saqUnitFilter === id ? 'selected' : ''}>Unit ${id}: ${window.MEDU.units[id].shortTitle}</option>`))
      .join('');

    return `
      <div class="filter-row">
        <select id="saq-unit-select" class="select-input">${unitOpts}</select>
        <span class="muted" style="font-size:0.86rem;">SAQ ${activeSaqIdx + 1} of ${filtered.length}</span>
        ${saved ? `<span class="mono-cite" style="margin-left:auto;">Last self-score: ${saved.score}/${saved.max}</span>` : ''}
      </div>
      <div class="question-card">
        <div class="question-meta">
          <span>Unit ${saq.unit} · End-of-Term SAQ Format (${saq.marks} marks)</span>
          <span class="mono-cite">${saq.cite}</span>
        </div>
        <h2 style="margin-bottom:10px;">${saq.title}</h2>
        <div class="question-stem" style="font-weight:500;">${saq.prompt}</div>
        <textarea id="saq-input" class="saq-textarea" placeholder="Structure your answer clearly (bullet points or short labeled paragraphs — CUHK awards marks for accuracy, understanding, and organization)...">${draftText}</textarea>
        <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;">
          <button class="btn btn-primary" id="btn-reveal-rubric">${rubricRevealed ? 'Hide Marking Rubric' : 'Check Against Professor\'s Rubric'}</button>
          <button class="btn btn-secondary btn-sm" id="btn-saq-prev" ${activeSaqIdx === 0 ? 'disabled' : ''}>Previous SAQ</button>
          <button class="btn btn-secondary btn-sm" id="btn-saq-next" ${activeSaqIdx >= filtered.length - 1 ? 'disabled' : ''}>Next SAQ</button>
        </div>
        ${rubricRevealed ? `
          <div class="rubric-box">
            <h3>Professor's Marking Rubric — Tick Each Point You Included</h3>
            <div style="margin-top:8px;">
              ${saq.rubric.map((item, i) => `
                <label class="rubric-item">
                  <input type="checkbox" class="rubric-check" data-pts="${item.pts}" />
                  <span><strong>[${item.criterion} · ${item.pts}m]</strong> ${item.text}</span>
                </label>
              `).join('')}
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px;">
              <div style="flex:1;max-width:260px;"><strong id="saq-live-score">Self-score: 0 / ${saq.marks}</strong><div class="progress-track" style="margin-top:6px;"><div id="saq-score-bar" class="progress-fill" style="width:0%"></div></div></div>
              <button class="btn btn-sage btn-sm" id="btn-save-saq" data-saq-id="${saq.id}" data-saq-max="${saq.marks}">Save Self-Score (+25 XP)</button>
            </div>
            <div class="model-answer">
              <strong>Model Structured Answer:</strong>
              <p style="margin-top:6px;margin-bottom:0;">${saq.modelAnswer}</p>
            </div>
          </div>
        ` : ''}
      </div>
    `;
  }

  function bindEvents(container, dueIds, mistakeIds) {
    container.querySelectorAll('[data-rev-tab]').forEach(btn => {
      btn.addEventListener('click', () => { subTab = btn.dataset.revTab; render(container); });
    });
    const dDue = container.querySelector('#btn-drill-due');
    if (dDue) dDue.addEventListener('click', () => window.MEDUApp.goPractice('mcq', 'all', dueIds));
    const dMis = container.querySelector('#btn-drill-mistakes');
    if (dMis) dMis.addEventListener('click', () => window.MEDUApp.goPractice('sprint', 'all', mistakeIds));

    const sel = container.querySelector('#saq-unit-select');
    if (sel) sel.addEventListener('change', () => { saqUnitFilter = sel.value; activeSaqIdx = 0; rubricRevealed = false; draftText = ''; render(container); });
    const ta = container.querySelector('#saq-input');
    if (ta) ta.addEventListener('input', () => { draftText = ta.value; });
    const rev = container.querySelector('#btn-reveal-rubric');
    if (rev) rev.addEventListener('click', () => { rubricRevealed = !rubricRevealed; render(container); });
    const prev = container.querySelector('#btn-saq-prev');
    if (prev) prev.addEventListener('click', () => { activeSaqIdx--; rubricRevealed = false; draftText = ''; render(container); });
    const next = container.querySelector('#btn-saq-next');
    if (next) next.addEventListener('click', () => { activeSaqIdx++; rubricRevealed = false; draftText = ''; render(container); });

    const checks = container.querySelectorAll('.rubric-check');
    const scoreEl = container.querySelector('#saq-live-score');
    const calcScore = () => Array.from(checks).reduce((sum, c) => sum + (c.checked ? parseFloat(c.dataset.pts) : 0), 0);
    checks.forEach(c => c.addEventListener('change', () => {
      const sc = calcScore();
      const mx = parseFloat(container.querySelector('#btn-save-saq')?.dataset.saqMax || '1');
      if (scoreEl) scoreEl.textContent = `Self-score: ${sc} / ${mx}`;
      const bar = container.querySelector('#saq-score-bar');
      if (bar) bar.style.width = `${Math.min(100, Math.round((sc / mx) * 100))}%`;
    }));

    const saveBtn = container.querySelector('#btn-save-saq');
    if (saveBtn) saveBtn.addEventListener('click', () => {
      window.MEDUState.saveSaqScore(saveBtn.dataset.saqId, calcScore(), parseFloat(saveBtn.dataset.saqMax));
      window.MEDUState.awardXP(25);
      window.MEDUState.playTone('combo');
      window.MEDUApp.updateHud();
      saveBtn.textContent = 'Saved (+25 XP)';
      saveBtn.disabled = true;
    });
  }

  return { render };
})();
