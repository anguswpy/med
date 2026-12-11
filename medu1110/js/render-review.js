/* FSRS Review: Spaced Repetition Due Queue, Mistake Notebook & Memory Stability */
window.MEDUReview = (function () {
  function esc(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function render(container) {
    const dueIds = window.MEDUState.getDueIds();
    const mistakeIds = window.MEDUState.getMistakeIds();
    const st = window.MEDUState.get();
    const cards = Object.entries(st.cards);
    const now = Date.now();

    const rows = cards.map(([id, c]) => {
      const q = window.MEDU.mcqs.find(m => m.id === id);
      const elapsed = Math.max(0, (now - c.lastReview) / 86400000);
      const r = Math.round(Math.pow(1 + (19 / 81) * (elapsed / Math.max(0.01, c.s)), -0.5) * 100);
      const dueIn = Math.round((c.due - now) / 3600000);
      const dueStr = dueIn <= 0 ? 'Due now' : (dueIn < 24 ? `in ${dueIn}h` : `in ${Math.round(dueIn / 24)}d`);
      const firstPage = (q && q.slidePages && q.slidePages.length) ? q.slidePages[0] : 1;
      const slideBtn = q
        ? `<button type="button" class="slide-ref-btn" data-open-slide-unit="${q.unit}" data-open-slide-page="${firstPage}">Slide p.${firstPage}</button>`
        : '—';
      const ppBadge = q && q.pastPaper ? `<div style="margin-top:4px;"><span class="pp-badge">★ ${esc(q.pastPaper)}</span></div>` : '';
      return `
        <tr>
          <td>
            <div>${q ? esc(q.stem.slice(0, 82)) + '…' : esc(id)}</div>
            ${ppBadge}
          </td>
          <td>Unit ${q ? q.unit : '—'}</td>
          <td>${slideBtn}</td>
          <td>${c.s.toFixed(1)}d</td>
          <td>${r}%</td>
          <td>${dueStr}</td>
        </tr>
      `;
    }).join('');

    const unitIds = Object.keys(window.MEDU.units).sort();
    const chapterRows = unitIds.map(id => {
      const u = window.MEDU.units[id];
      const s = window.MEDUState.getUnitStats(id);
      const accStr = s.accuracyPct !== null ? `${s.accuracyPct}% <span class="muted">(${s.attCorrect}/${s.attTotal})</span>` : '<span class="muted">—</span>';
      const retStr = s.avgRetentionPct !== null ? `${s.avgRetentionPct}%` : '<span class="muted">—</span>';
      const saqStr = s.saqCount ? (s.saqDone > 0 ? `${s.saqEarned}/${s.saqMax} (${s.saqPct}%)` : `<span class="muted">0/${s.saqCount}</span>`) : '<span class="muted">—</span>';
      const alertStr = (s.dueCount + s.mistakeCount) > 0
        ? `<strong style="color:var(--crimson)">${s.dueCount} due · ${s.mistakeCount} miss</strong>`
        : '<span style="color:var(--sage)">Clear</span>';
      return `
        <tr>
          <td><strong>Unit ${id}</strong> · ${esc(u.shortTitle)}</td>
          <td>${s.readSec}/${s.totalSec}</td>
          <td>★ ${s.pastPaperCount}/${s.totalQuestions}</td>
          <td>${accStr}</td>
          <td>${s.mastered}/${s.mcqCount}</td>
          <td>${saqStr}</td>
          <td>${retStr}</td>
          <td>${alertStr}</td>
          <td><button type="button" class="btn btn-secondary btn-sm" data-drill-unit="${id}">Practice →</button></td>
        </tr>
      `;
    }).join('');

    container.innerHTML = `
      <div class="practice-shell">
        <div class="stat-grid" style="margin-bottom:20px;">
          <div class="stat-card" style="--i:0">
            <div class="stat-label">FSRS Due Now</div>
            <div class="stat-value">${dueIds.length}</div>
            <div class="stat-sub">Target retention: ${Math.round(st.settings.retention * 100)}%</div>
            <div style="margin-top:12px;">
              <button class="btn btn-primary btn-sm" id="btn-run-due" ${dueIds.length === 0 ? 'disabled' : ''}>Review ${dueIds.length} Due Cards</button>
            </div>
          </div>
          <div class="stat-card" style="--i:1">
            <div class="stat-label">Mistake Notebook</div>
            <div class="stat-value">${mistakeIds.length}</div>
            <div class="stat-sub">Cleared automatically once rated Good/Easy</div>
            <div style="margin-top:12px;">
              <button class="btn btn-secondary btn-sm" id="btn-run-mistakes" ${mistakeIds.length === 0 ? 'disabled' : ''}>Drill ${mistakeIds.length} Mistakes</button>
            </div>
          </div>
          <div class="stat-card" style="--i:2">
            <div class="stat-label">Tracked FSRS Cards</div>
            <div class="stat-value">${cards.length}</div>
            <div class="stat-sub">SAQs &amp; full bank live in Practice Lab</div>
            <div style="margin-top:12px;">
              <button class="btn btn-ghost btn-sm" id="btn-jump-bank">Browse Question Bank →</button>
            </div>
          </div>
        </div>

        <div class="question-card" style="margin-bottom:20px;">
          <h3>Chapter-by-Chapter Readiness</h3>
          <div class="table-wrap" style="margin-top:12px;">
            <table class="atlas-table">
              <thead>
                <tr>
                  <th>Chapter</th>
                  <th>Sheet</th>
                  <th>Past Paper</th>
                  <th>Accuracy</th>
                  <th>MCQs Solid</th>
                  <th>SAQ Score</th>
                  <th>Avg R</th>
                  <th>Due / Miss</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>${chapterRows}</tbody>
            </table>
          </div>
        </div>

        <div class="question-card">
          <h3>Tracked Cards Memory Stability</h3>
          ${cards.length === 0
            ? '<p class="muted" style="margin-top:8px;margin-bottom:0;">Answer MCQs in Practice Lab and rate your recall confidence (Again / Hard / Good / Easy) to populate your FSRS memory stability schedule.</p>'
            : `<div class="table-wrap" style="margin-top:12px;"><table class="atlas-table">
                <thead><tr><th>Question</th><th>Unit</th><th>Lecture Slide</th><th>Stability</th><th>Retrievability</th><th>Next Review</th></tr></thead>
                <tbody>${rows}</tbody>
              </table></div>`}
        </div>
      </div>
    `;

    const dueBtn = container.querySelector('#btn-run-due');
    if (dueBtn) dueBtn.addEventListener('click', () => window.MEDUApp.goPractice({ tab: 'practice', customMcqIds: dueIds }));
    const misBtn = container.querySelector('#btn-run-mistakes');
    if (misBtn) misBtn.addEventListener('click', () => window.MEDUApp.goPractice({ tab: 'practice', customMcqIds: mistakeIds }));
    const bankBtn = container.querySelector('#btn-jump-bank');
    if (bankBtn) bankBtn.addEventListener('click', () => window.MEDUApp.goPractice({ tab: 'bank' }));
    container.querySelectorAll('[data-drill-unit]').forEach(btn => {
      btn.addEventListener('click', () => window.MEDUApp.goPractice({ tab: 'practice', unit: btn.dataset.drillUnit, startSession: true }));
    });

    container.querySelectorAll('[data-open-slide-unit]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (window.MEDUApp && window.MEDUApp.openSlide) {
          window.MEDUApp.openSlide(btn.dataset.openSlideUnit, parseInt(btn.dataset.openSlidePage, 10) || 1);
        }
      });
    });
  }

  return { render };
})();
