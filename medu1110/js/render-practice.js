/* Practice Lab: Duolingo Mixed Sprint (with Mistake Recovery & Combo XP), MCQ Drill, Pathway Sequencer, Match Pairs, Timed Mock Exam */
window.MEDUPractice = (function () {
  let mode = 'sprint'; // sprint | mcq | pathway | match | mock
  let unitFilter = 'all';
  let session = null;
  let mockTimer = null;

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function clearTimer() {
    if (mockTimer) { clearInterval(mockTimer); mockTimer = null; }
  }

  function filterByUnit(list) {
    if (unitFilter === 'all') return list;
    return list.filter(x => x.unit === unitFilter);
  }

  function buildMatchRound(uFilter) {
    const pool = uFilter === 'all'
      ? Object.values(window.MEDU.units).flatMap(u => (u.matchPairs || []).map(p => ({ ...p, unit: u.id })))
      : (window.MEDU.units[uFilter]?.matchPairs || []).map(p => ({ ...p, unit: uFilter }));
    const chosen = shuffle(pool).slice(0, 4);
    if (chosen.length < 3) return null;
    return {
      type: 'match',
      id: 'match_' + uFilter + '_' + Date.now(),
      unit: uFilter === 'all' ? 'Mixed' : uFilter,
      pairs: chosen,
      leftOrder: shuffle(chosen.map((p, i) => ({ idx: i, text: p.left }))),
      rightOrder: shuffle(chosen.map((p, i) => ({ idx: i, text: p.right }))),
      matched: new Set(),
      selectedLeft: null,
      mistakes: 0
    };
  }

  function startSession(nextMode, nextUnit, customMcqIds) {
    clearTimer();
    mode = nextMode || mode;
    if (nextUnit !== undefined) unitFilter = nextUnit;

    if (mode === 'sprint') {
      const mcqs = customMcqIds
        ? window.MEDU.mcqs.filter(m => customMcqIds.includes(m.id))
        : shuffle(filterByUnit(window.MEDU.mcqs)).slice(0, 4);
      const pathways = shuffle(filterByUnit(window.MEDU.pathways)).slice(0, 1);
      const match = buildMatchRound(unitFilter);
      const queue = [
        ...mcqs.map(q => ({ type: 'mcq', data: q, isRecovery: false })),
        ...pathways.map(p => ({ type: 'pathway', data: p, isRecovery: false })),
        ...(match ? [match] : [])
      ];
      session = {
        mode: 'sprint',
        queue,
        idx: 0,
        totalInitial: queue.length,
        cleared: 0,
        combo: 0,
        maxCombo: 0,
        xpEarned: 0,
        hadMistake: false,
        answered: false,
        selectedOption: null,
        pathwayPicked: [],
        done: false
      };
    } else if (mode === 'mcq') {
      const mcqs = customMcqIds
        ? window.MEDU.mcqs.filter(m => customMcqIds.includes(m.id))
        : shuffle(filterByUnit(window.MEDU.mcqs));
      session = {
        mode: 'mcq',
        queue: mcqs.map(q => ({ type: 'mcq', data: q })),
        idx: 0,
        totalInitial: mcqs.length,
        cleared: 0,
        combo: 0,
        maxCombo: 0,
        xpEarned: 0,
        answered: false,
        selectedOption: null,
        done: false
      };
    } else if (mode === 'pathway') {
      const list = shuffle(filterByUnit(window.MEDU.pathways));
      session = {
        mode: 'pathway',
        queue: list.map(p => ({ type: 'pathway', data: p })),
        idx: 0,
        totalInitial: list.length,
        cleared: 0,
        combo: 0,
        xpEarned: 0,
        answered: false,
        pathwayPicked: [],
        done: false
      };
    } else if (mode === 'match') {
      const m = buildMatchRound(unitFilter);
      session = {
        mode: 'match',
        queue: m ? [m] : [],
        idx: 0,
        totalInitial: 1,
        cleared: 0,
        combo: 0,
        xpEarned: 0,
        answered: false,
        done: !m
      };
    } else if (mode === 'mock') {
      session = { mode: 'mock', setup: true };
    }
  }

  function startMock(size) {
    clearTimer();
    const count = size === 'full' ? Math.min(60, window.MEDU.mcqs.length) : Math.min(10, window.MEDU.mcqs.length);
    const durationSec = size === 'full' ? 120 * 60 : 15 * 60;
    const mcqs = shuffle(window.MEDU.mcqs).slice(0, count);
    session = {
      mode: 'mock',
      setup: false,
      size,
      mcqs,
      answers: {},
      idx: 0,
      remainingSec: durationSec,
      submitted: false
    };
    mockTimer = setInterval(() => {
      if (!session || session.mode !== 'mock' || session.submitted) { clearTimer(); return; }
      session.remainingSec--;
      const el = document.getElementById('mock-timer-text');
      if (el) el.textContent = formatTime(session.remainingSec);
      if (session.remainingSec <= 0) {
        session.submitted = true;
        clearTimer();
        render(document.getElementById('main-content'));
      }
    }, 1000);
  }

  function formatTime(sec) {
    const m = Math.floor(Math.max(0, sec) / 60);
    const s = Math.max(0, sec) % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function renderHeader() {
    const unitOptions = ['<option value="all">All Units (Interleaved)</option>']
      .concat(Object.keys(window.MEDU.units).sort().map(id => `<option value="${id}" ${unitFilter === id ? 'selected' : ''}>Unit ${id}: ${window.MEDU.units[id].shortTitle}</option>`))
      .join('');

    return `
      <div class="mode-bar" role="tablist">
        <button class="mode-chip ${mode === 'sprint' ? 'is-active' : ''}" data-mode="sprint">Duolingo Sprint (Mixed)</button>
        <button class="mode-chip ${mode === 'mcq' ? 'is-active' : ''}" data-mode="mcq">MCQ Drill</button>
        <button class="mode-chip ${mode === 'pathway' ? 'is-active' : ''}" data-mode="pathway">Pathway Sequencer</button>
        <button class="mode-chip ${mode === 'match' ? 'is-active' : ''}" data-mode="match">Match Pairs</button>
        <button class="mode-chip ${mode === 'mock' ? 'is-active' : ''}" data-mode="mock">Timed Mock Exam</button>
      </div>
      ${mode !== 'mock' ? `
        <div class="filter-row">
          <select id="practice-unit-select" class="select-input" aria-label="Filter by Unit">${unitOptions}</select>
          <button class="btn btn-sm btn-secondary" id="btn-new-set">New Set</button>
        </div>
      ` : ''}
    `;
  }

  function renderFsrsBar(cardId) {
    const labels = [
      { r: 1, name: 'Again' },
      { r: 2, name: 'Hard' },
      { r: 3, name: 'Good' },
      { r: 4, name: 'Easy' }
    ];
    return `
      <div class="fsrs-bar">
        <div class="fsrs-prompt">
          <span>Rate recall confidence (FSRS schedules next review)</span>
          <span>Target: ${Math.round(window.MEDUState.get().settings.retention * 100)}%</span>
        </div>
        <div class="fsrs-buttons">
          ${labels.map(l => {
            const prev = window.MEDUState.previewFSRS(cardId, l.r);
            return `<button class="fsrs-btn" data-rating="${l.r}" data-card="${cardId}">${l.name}<span>${window.MEDUState.formatInterval(prev.intervalDays)}</span></button>`;
          }).join('')}
        </div>
      </div>
    `;
  }

  function render(container, opts) {
    if (opts && opts.mode) startSession(opts.mode, opts.unit, opts.customMcqIds);
    else if (!session) startSession('sprint', unitFilter);

    let bodyHtml = '';

    if (mode === 'mock') {
      bodyHtml = renderMockBody();
    } else if (!session.queue || session.queue.length === 0) {
      bodyHtml = `<div class="question-card"><p class="muted">No items match this filter yet. Switch to "All Units (Interleaved)" to practice.</p></div>`;
    } else if (session.done || session.idx >= session.queue.length) {
      const bonus = !session.hadMistake && session.mode === 'sprint' ? 20 : 0;
      bodyHtml = `
        <div class="question-card" style="text-align:center;padding:34px 26px;">
          <h1>Sprint Complete</h1>
          <p class="muted" style="margin:8px auto 18px;">
            You cleared all ${session.totalInitial} items${session.maxCombo >= 2 ? ` with a ${session.maxCombo}x combo streak` : ''}.
            ${bonus ? 'Clean run: +20 Clinical Precision Bonus XP!' : 'Every missed item was recovered cleanly.'}
          </p>
          <div style="display:flex;justify-content:center;gap:12px;margin-bottom:22px;flex-wrap:wrap;">
            <span class="combo-badge">+${session.xpEarned} XP Earned</span>
            <span class="mono-cite">FSRS Queue Updated</span>
          </div>
          <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
            <button class="btn btn-primary" id="btn-another-sprint">Start Another Sprint</button>
            <button class="btn btn-secondary" data-nav-jump="review">Open SAQ Studio</button>
          </div>
        </div>
      `;
    } else {
      const item = session.queue[session.idx];
      const pct = Math.min(100, Math.round((session.cleared / Math.max(1, session.totalInitial)) * 100));
      const hudHtml = `
        <div class="sprint-hud">
          <div class="sprint-progress"><div class="sprint-progress-fill" style="width:${pct}%"></div></div>
          <span class="muted" style="font-size:0.82rem;white-space:nowrap;">${session.cleared}/${session.totalInitial}</span>
          ${session.combo >= 2 ? `<span class="combo-badge">${session.combo}x Combo</span>` : ''}
          ${item.isRecovery ? `<span class="recovery-pill">Mistake Recovery</span>` : ''}
        </div>
      `;

      if (item.type === 'mcq') bodyHtml = hudHtml + renderMcqCard(item.data);
      else if (item.type === 'pathway') bodyHtml = hudHtml + renderPathwayCard(item.data);
      else if (item.type === 'match') bodyHtml = hudHtml + renderMatchCard(item);
    }

    container.innerHTML = `<div class="practice-shell">${renderHeader()}${bodyHtml}</div>`;
    bindEvents(container);
  }

  function renderMcqCard(q) {
    const letters = ['A', 'B', 'C', 'D', 'E'];
    const optsHtml = q.options.map((opt, i) => {
      let cls = '';
      if (session.answered) {
        if (i === q.answer) cls = 'is-correct';
        else if (i === session.selectedOption) cls = 'is-wrong';
      }
      return `<button class="option-btn ${cls}" data-opt="${i}" ${session.answered ? 'disabled' : ''}>
        <span class="option-letter">${letters[i]}</span>
        <span>${opt}</span>
      </button>`;
    }).join('');

    const feedbackHtml = session.answered ? `
      <div class="feedback-panel">
        <div class="feedback-takeaway" style="color:${session.selectedOption === q.answer ? 'var(--sage)' : 'var(--crimson)'}">
          ${session.selectedOption === q.answer ? 'Correct — ' : 'Not quite — '}${q.takeaway}
        </div>
        <ol class="feedback-chain">
          ${q.chain.map(step => `<li>${step}</li>`).join('')}
        </ol>
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">
          <span class="mono-cite">${q.cite}</span>
          ${q.patternTag ? `<span class="muted" style="font-size:0.8rem;">Exam Pattern: ${q.patternTag}</span>` : ''}
        </div>
        ${renderFsrsBar(q.id)}
      </div>
    ` : '';

    return `
      <div class="question-card">
        <div class="question-meta">
          <span>Unit ${q.unit} · ${q.typeTag || 'Clinical Vignette MCQ'}</span>
          <span class="mono-cite">${q.id}</span>
        </div>
        <div class="question-stem">${q.stem}</div>
        <div class="options-list">${optsHtml}</div>
        ${feedbackHtml}
      </div>
    `;
  }

  function renderPathwayCard(p) {
    const usedSet = new Set(session.pathwayPicked);
    const slotsHtml = `
      <span class="pathway-chip is-given">${p.startGiven}</span>
      ${session.pathwayPicked.map((t, i) => `<button class="pathway-chip" data-remove-slot="${i}" ${session.answered ? 'disabled' : ''}>${i + 1}. ${t}</button>`).join('')}
      ${!session.answered && session.pathwayPicked.length < p.correctOrder.length ? `<span class="muted" style="font-size:0.84rem;">Pick ${p.correctOrder.length - session.pathwayPicked.length} more...</span>` : ''}
    `;

    const bankHtml = p.bank.map(item => `
      <button class="pathway-chip ${usedSet.has(item) ? 'is-used' : ''}" data-pick-tile="${encodeURIComponent(item)}" ${session.answered ? 'disabled' : ''}>${item}</button>
    `).join('');

    const isRight = session.answered && JSON.stringify(session.pathwayPicked) === JSON.stringify(p.correctOrder);
    const feedbackHtml = session.answered ? `
      <div class="feedback-panel">
        <div class="feedback-takeaway" style="color:${isRight ? 'var(--sage)' : 'var(--crimson)'}">
          ${isRight ? 'Exact anatomical sequence!' : 'Correct order: ' + p.startGiven + ' → ' + p.correctOrder.join(' → ')}
        </div>
        <p class="muted" style="font-size:0.9rem;">${p.explanation}</p>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px;">
          <span class="mono-cite">${p.cite}</span>
          <button class="btn btn-primary" id="btn-next-item">Continue</button>
        </div>
      </div>
    ` : `
      <div style="display:flex;gap:10px;align-items:center;">
        <button class="btn btn-primary" id="btn-check-pathway" ${session.pathwayPicked.length !== p.correctOrder.length ? 'disabled' : ''}>Check Sequence</button>
        <button class="btn btn-secondary btn-sm" id="btn-clear-pathway">Clear</button>
      </div>
    `;

    return `
      <div class="question-card">
        <div class="question-meta">
          <span>Unit ${p.unit} · Pathway Sequencer (Midterm Q25 Format)</span>
          <span class="mono-cite">${p.id}</span>
        </div>
        <div class="question-stem">${p.prompt}</div>
        <div class="pathway-slots">${slotsHtml}</div>
        <div class="pathway-bank">${bankHtml}</div>
        ${feedbackHtml}
      </div>
    `;
  }

  function renderMatchCard(m) {
    const allDone = m.matched.size === m.pairs.length;
    return `
      <div class="question-card">
        <div class="question-meta">
          <span>Unit ${m.unit} · Rapid Match Pairs</span>
          <span>${m.matched.size}/${m.pairs.length} matched</span>
        </div>
        <div class="question-stem">Tap a structure on the left, then tap its matching function, landmark, or clinical feature on the right.</div>
        <div class="match-grid">
          <div class="match-col">
            ${m.leftOrder.map(l => `<button class="match-tile ${m.matched.has(l.idx) ? 'is-matched' : ''} ${m.selectedLeft === l.idx ? 'is-selected' : ''}" data-match-left="${l.idx}">${l.text}</button>`).join('')}
          </div>
          <div class="match-col">
            ${m.rightOrder.map(r => `<button class="match-tile ${m.matched.has(r.idx) ? 'is-matched' : ''}" data-match-right="${r.idx}">${r.text}</button>`).join('')}
          </div>
        </div>
        ${allDone ? `<div style="display:flex;justify-content:flex-end;"><button class="btn btn-primary" id="btn-next-item">Continue</button></div>` : ''}
      </div>
    `;
  }

  function renderMockBody() {
    if (session.setup) {
      return `
        <div class="question-card">
          <h2>Timed Mock Exam Simulator</h2>
          <p class="muted" style="margin:8px 0 18px;">Clean, distraction-free exam mode calibrated to CUHK MEDU1110 (no combo sounds or hints until submission). Pair with SAQ Studio for the 4 written questions.</p>
          <div style="display:flex;gap:12px;flex-wrap:wrap;">
            <button class="btn btn-primary" data-start-mock="mini">15-Min Mini-Mock (10 MCQs)</button>
            <button class="btn btn-secondary" data-start-mock="full">2-Hour Final Mock (${Math.min(60, window.MEDU.mcqs.length)} MCQs)</button>
          </div>
        </div>
      `;
    }
    if (session.submitted) {
      let correct = 0;
      const byUnit = {};
      session.mcqs.forEach(q => {
        byUnit[q.unit] = byUnit[q.unit] || { ok: 0, total: 0 };
        byUnit[q.unit].total++;
        if (session.answers[q.id] === q.answer) { correct++; byUnit[q.unit].ok++; }
        else window.MEDUState.markMistake(q.id);
      });
      const pct = Math.round((correct / session.mcqs.length) * 100);
      return `
        <div class="question-card">
          <h2>Mock Exam Results: ${correct}/${session.mcqs.length} (${pct}%)</h2>
          <p class="muted" style="margin:6px 0 16px;">Missed questions were automatically added to your Mistake Notebook.</p>
          <div class="table-wrap">
            <table class="atlas-table">
              <thead><tr><th>Unit</th><th>Score</th><th>Accuracy</th></tr></thead>
              <tbody>
                ${Object.keys(byUnit).sort().map(u => `<tr><td>Unit ${u} · ${window.MEDU.units[u]?.shortTitle || ''}</td><td>${byUnit[u].ok}/${byUnit[u].total}</td><td>${Math.round(byUnit[u].ok / byUnit[u].total * 100)}%</td></tr>`).join('')}
              </tbody>
            </table>
          </div>
          <div style="margin-top:18px;display:flex;gap:10px;flex-wrap:wrap;">
            <button class="btn btn-primary" data-start-mock="mini">Retake Mini-Mock</button>
            <button class="btn btn-secondary" data-nav-jump="review">Drill Missed Questions</button>
          </div>
        </div>
      `;
    }
    const q = session.mcqs[session.idx];
    const letters = ['A', 'B', 'C', 'D', 'E'];
    const chosen = session.answers[q.id];
    const answeredCount = Object.keys(session.answers).length;
    return `
      <div class="sprint-hud">
        <span class="mono-cite" id="mock-timer-text">${formatTime(session.remainingSec)}</span>
        <span class="muted" style="font-size:0.86rem;">Question ${session.idx + 1} of ${session.mcqs.length} (${answeredCount} answered)</span>
        <button class="btn btn-sm btn-primary" id="btn-submit-mock" style="margin-left:auto;">Submit Exam</button>
      </div>
      <div class="question-card">
        <div class="question-meta"><span>Unit ${q.unit}</span><span class="mono-cite">${q.id}</span></div>
        <div class="question-stem">${q.stem}</div>
        <div class="options-list">
          ${q.options.map((o, i) => `
            <button class="option-btn ${chosen === i ? 'is-correct' : ''}" data-mock-opt="${i}">
              <span class="option-letter">${letters[i]}</span><span>${o}</span>
            </button>
          `).join('')}
        </div>
        <div style="display:flex;justify-content:space-between;margin-top:18px;">
          <button class="btn btn-secondary btn-sm" id="btn-mock-prev" ${session.idx === 0 ? 'disabled' : ''}>Previous</button>
          <button class="btn btn-primary btn-sm" id="btn-mock-next" ${session.idx === session.mcqs.length - 1 ? 'disabled' : ''}>Next</button>
        </div>
      </div>
    `;
  }

  function advanceItem() {
    session.idx++;
    session.answered = false;
    session.selectedOption = null;
    session.pathwayPicked = [];
    if (session.idx >= session.queue.length) {
      session.done = true;
      if (!session.hadMistake && session.mode === 'sprint') {
        session.xpEarned += 20;
        window.MEDUState.awardXP(20);
        window.MEDUState.playTone('combo');
      }
      window.MEDUApp.updateHud();
    }
    render(document.getElementById('main-content'));
  }

  function bindEvents(container) {
    container.querySelectorAll('[data-mode]').forEach(b => {
      b.addEventListener('click', () => { startSession(b.dataset.mode, unitFilter); render(container); });
    });
    const sel = container.querySelector('#practice-unit-select');
    if (sel) sel.addEventListener('change', () => { startSession(mode, sel.value); render(container); });
    const newBtn = container.querySelector('#btn-new-set');
    if (newBtn) newBtn.addEventListener('click', () => { startSession(mode, unitFilter); render(container); });
    const another = container.querySelector('#btn-another-sprint');
    if (another) another.addEventListener('click', () => { startSession(mode, unitFilter); render(container); });
    container.querySelectorAll('[data-nav-jump]').forEach(b => {
      b.addEventListener('click', () => window.MEDUApp.navigate(b.dataset.navJump));
    });

    // MCQ answer click
    container.querySelectorAll('[data-opt]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (session.answered) return;
        const item = session.queue[session.idx];
        const q = item.data;
        const pick = parseInt(btn.dataset.opt, 10);
        session.answered = true;
        session.selectedOption = pick;
        if (pick === q.answer) {
          session.combo++;
          session.maxCombo = Math.max(session.maxCombo, session.combo);
          const gain = 10 + (session.combo >= 3 ? 5 : 0);
          session.xpEarned += gain;
          session.cleared++;
          window.MEDUState.awardXP(gain);
          window.MEDUState.playTone(session.combo >= 3 ? 'combo' : 'correct');
        } else {
          session.combo = 0;
          session.hadMistake = true;
          window.MEDUState.markMistake(q.id);
          window.MEDUState.playTone('wrong');
          if (session.mode === 'sprint') {
            session.queue.push({ type: 'mcq', data: q, isRecovery: true });
          } else {
            session.cleared++;
          }
        }
        window.MEDUApp.updateHud();
        render(container);
      });
    });

    // FSRS rating click
    container.querySelectorAll('.fsrs-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        window.MEDUState.reviewCard(btn.dataset.card, parseInt(btn.dataset.rating, 10));
        window.MEDUApp.updateHud();
        advanceItem();
      });
    });

    // Pathway tiles
    container.querySelectorAll('[data-pick-tile]').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = session.queue[session.idx];
        if (session.pathwayPicked.length < item.data.correctOrder.length) {
          session.pathwayPicked.push(decodeURIComponent(btn.dataset.pickTile));
          render(container);
        }
      });
    });
    container.querySelectorAll('[data-remove-slot]').forEach(btn => {
      btn.addEventListener('click', () => {
        session.pathwayPicked.splice(parseInt(btn.dataset.removeSlot, 10), 1);
        render(container);
      });
    });
    const clearP = container.querySelector('#btn-clear-pathway');
    if (clearP) clearP.addEventListener('click', () => { session.pathwayPicked = []; render(container); });
    const checkP = container.querySelector('#btn-check-pathway');
    if (checkP) checkP.addEventListener('click', () => {
      const item = session.queue[session.idx];
      session.answered = true;
      const ok = JSON.stringify(session.pathwayPicked) === JSON.stringify(item.data.correctOrder);
      if (ok) {
        session.combo++;
        session.maxCombo = Math.max(session.maxCombo, session.combo);
        session.xpEarned += 15;
        session.cleared++;
        window.MEDUState.awardXP(15);
        window.MEDUState.playTone('combo');
      } else {
        session.combo = 0;
        session.hadMistake = true;
        window.MEDUState.playTone('wrong');
        if (session.mode === 'sprint') session.queue.push({ type: 'pathway', data: item.data, isRecovery: true });
        else session.cleared++;
      }
      window.MEDUApp.updateHud();
      render(container);
    });

    // Match pairs
    container.querySelectorAll('[data-match-left]').forEach(btn => {
      btn.addEventListener('click', () => {
        session.queue[session.idx].selectedLeft = parseInt(btn.dataset.matchLeft, 10);
        render(container);
      });
    });
    container.querySelectorAll('[data-match-right]').forEach(btn => {
      btn.addEventListener('click', () => {
        const m = session.queue[session.idx];
        if (m.selectedLeft === null) return;
        const rIdx = parseInt(btn.dataset.matchRight, 10);
        if (m.selectedLeft === rIdx) {
          m.matched.add(rIdx);
          m.selectedLeft = null;
          window.MEDUState.playTone('correct');
          if (m.matched.size === m.pairs.length) {
            session.combo++;
            session.xpEarned += 15;
            session.cleared++;
            window.MEDUState.awardXP(15);
            window.MEDUApp.updateHud();
          }
          render(container);
        } else {
          m.mistakes++;
          session.combo = 0;
          window.MEDUState.playTone('wrong');
          btn.classList.add('is-error');
          setTimeout(() => { m.selectedLeft = null; render(container); }, 320);
        }
      });
    });

    const nextBtn = container.querySelector('#btn-next-item');
    if (nextBtn) nextBtn.addEventListener('click', advanceItem);

    // Mock exam events
    container.querySelectorAll('[data-start-mock]').forEach(btn => {
      btn.addEventListener('click', () => { startMock(btn.dataset.startMock); render(container); });
    });
    container.querySelectorAll('[data-mock-opt]').forEach(btn => {
      btn.addEventListener('click', () => {
        const q = session.mcqs[session.idx];
        session.answers[q.id] = parseInt(btn.dataset.mockOpt, 10);
        render(container);
      });
    });
    const mp = container.querySelector('#btn-mock-prev');
    if (mp) mp.addEventListener('click', () => { session.idx--; render(container); });
    const mn = container.querySelector('#btn-mock-next');
    if (mn) mn.addEventListener('click', () => { session.idx++; render(container); });
    const ms = container.querySelector('#btn-submit-mock');
    if (ms) ms.addEventListener('click', () => { session.submitted = true; clearTimer(); render(container); });
  }

  return { render, startSession };
})();
