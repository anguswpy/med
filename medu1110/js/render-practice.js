/* Practice Lab: Instant-Start Practice (MCQ, Pathway, Match, SAQ) & Searchable Question Bank */
window.MEDUPractice = (function () {
  const MIDTERM_UNITS = new Set(['00', '01', '02', '03', '04']);

  let subTab = 'practice'; // practice | bank
  let session = null;
  let lastAnimatedKey = '';
  let matchErrorTimer = null;

  let cfg = {
    types: { mcq: true, pathway: true, match: false, saq: true },
    scope: 'all',    // all | midterm | final | 00..07
    source: 'all'    // all | pastpaper | highyield | mistakes
  };

  let bankState = {
    query: '',
    type: 'all',     // all | mcq | pathway | saq
    scope: 'all',
    source: 'all',
    showOpts: {},    // id -> true (expand options WITHOUT revealing answer)
    showAns: {}      // id -> true (reveal answer & explanation)
  };

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function esc(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function matchesScope(unit, scope) {
    if (!scope || scope === 'all') return true;
    if (scope === 'midterm') return MIDTERM_UNITS.has(unit);
    if (scope === 'final') return !MIDTERM_UNITS.has(unit);
    return unit === scope;
  }

  function matchesSource(item, source, mistakeSet) {
    if (!source || source === 'all') return true;
    if (source === 'pastpaper') return !!(item.pastPaper && item.pastPaper.trim());
    if (source === 'highyield') return !(item.pastPaper && item.pastPaper.trim());
    if (source === 'mistakes') return mistakeSet.has(item.id);
    return true;
  }

  function renderMetaBadges(item, typeLabel) {
    const idHtml = item.id ? `<span class="q-id-badge" title="Unique Question ID — searchable in Question Bank">#${esc(item.id)}</span>` : '';
    const ppHtml = item.pastPaper
      ? `<span class="pp-badge" title="Previously tested in CUHK MEDU1110 exam">★ Tested: ${esc(item.pastPaper)}</span>`
      : `<span class="yield-badge" title="High-yield final exam pattern">High-Yield Final</span>`;
    const firstPage = (item.slidePages && item.slidePages.length) ? item.slidePages[0] : 1;
    const slideLabel = item.slideRef || `Unit ${item.unit} Slides · p.${firstPage}`;
    const slideBtn = `<button type="button" class="slide-ref-btn" data-open-slide-unit="${item.unit}" data-open-slide-page="${firstPage}" title="View lecture slide directly in site">
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>
      ${esc(slideLabel)}
    </button>`;
    const typePill = typeLabel ? `<span class="unit-num">${esc(typeLabel)}</span>` : '';
    return `<div class="q-meta-badges">${idHtml}${typePill}${ppHtml}${slideBtn}</div>`;
  }

  function formatSkimmableModel(text) {
    const raw = String(text || '').trim();
    if (!raw) return '';
    // Split on (a), (b), (c), (d) markers if present
    const parts = raw.split(/(?=\([a-d]\)\s)/i).map(s => s.trim()).filter(Boolean);
    if (parts.length > 1) {
      return `<ul class="saq-model-bullets">${parts.map(p => {
        const m = p.match(/^(\([a-d]\))\s*([\s\S]+)$/i);
        const tag = m ? m[1] : '•';
        const body = m ? m[2] : p;
        return `<li><span class="saq-part-tag">${esc(tag)}</span><span>${esc(body)}</span></li>`;
      }).join('')}</ul>`;
    }
    // Otherwise split cleanly by sentence for easy skimming
    const sents = raw.split(/(?<=\.)\s+/).filter(Boolean);
    return `<ul class="saq-model-bullets">${sents.map((s, i) => `<li><span class="saq-part-tag">${i + 1}</span><span>${esc(s)}</span></li>`).join('')}</ul>`;
  }

  function buildMatchRound(scope) {
    const pool = [];
    Object.values(window.MEDU.units).forEach(u => {
      if (!matchesScope(u.id, scope)) return;
      (u.matchPairs || []).forEach(pair => {
        const left = Array.isArray(pair) ? pair[0] : (pair && pair.left);
        const right = Array.isArray(pair) ? pair[1] : (pair && pair.right);
        if (left && right) pool.push({ left, right, unit: u.id });
      });
    });
    const picked = shuffle(pool).slice(0, 5);
    const scopeTag = scope === 'all' ? 'MIX' : `U${scope.toUpperCase()}`;
    return {
      type: 'match',
      id: `MP-${scopeTag}`,
      unit: picked[0]?.unit || '01',
      pairs: picked,
      leftOrder: shuffle(picked.map((p, i) => ({ idx: i, text: p.left }))),
      rightOrder: shuffle(picked.map((p, i) => ({ idx: i, text: p.right }))),
      matched: {},
      selectedLeft: null,
      selectedRight: null,
      errorPair: null,
      statusMsg: '',
      statusType: ''
    };
  }

  function buildLiveQueue(opts) {
    if (opts && opts.customMcqIds && opts.customMcqIds.length) {
      const idSet = new Set(opts.customMcqIds);
      return shuffle(window.MEDU.mcqs.filter(m => idSet.has(m.id))).map(q => ({ type: 'mcq', data: q }));
    }
    if (opts && opts.singleItem) return [opts.singleItem];
    if (opts && opts.customQueue && opts.customQueue.length) return opts.customQueue;

    const mistakeSet = new Set(window.MEDUState.getMistakeIds());
    const candidates = [];
    if (cfg.types.mcq) {
      window.MEDU.mcqs
        .filter(q => matchesScope(q.unit, cfg.scope) && matchesSource(q, cfg.source, mistakeSet))
        .forEach(q => candidates.push({ type: 'mcq', data: q }));
    }
    if (cfg.types.pathway) {
      window.MEDU.pathways
        .filter(p => matchesScope(p.unit, cfg.scope) && matchesSource(p, cfg.source, mistakeSet))
        .forEach(p => candidates.push({ type: 'pathway', data: p }));
    }
    if (cfg.types.saq) {
      window.MEDU.saqs
        .filter(s => matchesScope(s.unit, cfg.scope) && matchesSource(s, cfg.source, mistakeSet))
        .forEach(s => candidates.push({ type: 'saq', data: s }));
    }

    const queue = shuffle(candidates);
    if (cfg.types.match && cfg.source !== 'mistakes') {
      const round = buildMatchRound(cfg.scope);
      if (round.pairs.length >= 3) {
        const pos = queue.length === 0 ? 0 : Math.min(queue.length, Math.max(1, Math.floor(Math.random() * Math.min(4, queue.length))));
        queue.splice(pos, 0, round);
      }
    }
    return queue;
  }

  function startSession(opts) {
    if (opts) {
      if (opts.scope) cfg.scope = opts.scope;
      if (opts.unit) cfg.scope = opts.unit;
      if (opts.source) cfg.source = opts.source;
      if (opts.types) cfg.types = { ...cfg.types, ...opts.types };
    }
    const queue = buildLiveQueue(opts);
    session = {
      queue,
      idx: 0,
      xpEarned: 0,
      combo: 0,
      answered: false,
      selectedOpt: null,
      pathwayPicked: [],
      pathwayResult: null,
      saqDraft: '',
      saqRevealed: false,
      saqChecked: {},
      saqQuality: {},   // ridx -> awarded pts (0, partial, full)
      saqSaved: false,
      completed: queue.length === 0
    };
  }

  function scopeOptionsHtml(current) {
    const unitIds = Object.keys(window.MEDU.units).sort();
    const midOpts = unitIds.filter(id => MIDTERM_UNITS.has(id)).map(id =>
      `<option value="${id}" ${current === id ? 'selected' : ''}>Unit ${id}: ${window.MEDU.units[id].shortTitle}</option>`
    ).join('');
    const finOpts = unitIds.filter(id => !MIDTERM_UNITS.has(id)).map(id =>
      `<option value="${id}" ${current === id ? 'selected' : ''}>Unit ${id}: ${window.MEDU.units[id].shortTitle}</option>`
    ).join('');
    return `
      <option value="all" ${current === 'all' ? 'selected' : ''}>All Units (00–07)</option>
      <option value="midterm" ${current === 'midterm' ? 'selected' : ''}>Midterm Core (00–04)</option>
      <option value="final" ${current === 'final' ? 'selected' : ''}>Post-Midterm (05–07)</option>
      <optgroup label="Midterm &amp; Final Core">${midOpts}</optgroup>
      <optgroup label="Post-Midterm Systems">${finOpts}</optgroup>
    `;
  }

  function renderSubTabs() {
    const totalBank = window.MEDU.mcqs.length + window.MEDU.pathways.length + window.MEDU.saqs.length;
    return `
      <div class="mode-bar" role="tablist">
        <button class="mode-chip ${subTab === 'practice' ? 'is-active' : ''}" data-prac-tab="practice">Practice</button>
        <button class="mode-chip ${subTab === 'bank' ? 'is-active' : ''}" data-prac-tab="bank">Question Bank (${totalBank})</button>
      </div>
    `;
  }

  function renderPracticeDock() {
    return `
      <div class="practice-dock">
        <div class="dock-types" role="group" aria-label="Question types">
          <button type="button" class="type-pill ${cfg.types.mcq ? 'is-selected' : ''}" data-toggle-type="mcq"><span class="pill-dot"></span>MCQ</button>
          <button type="button" class="type-pill ${cfg.types.pathway ? 'is-selected' : ''}" data-toggle-type="pathway"><span class="pill-dot"></span>Pathway</button>
          <button type="button" class="type-pill ${cfg.types.match ? 'is-selected' : ''}" data-toggle-type="match"><span class="pill-dot"></span>Match</button>
          <button type="button" class="type-pill ${cfg.types.saq ? 'is-selected' : ''}" data-toggle-type="saq"><span class="pill-dot"></span>SAQ</button>
        </div>
        <div class="dock-filters">
          <select id="dock-scope" class="select-input" aria-label="Unit filter">${scopeOptionsHtml(cfg.scope)}</select>
          <select id="dock-source" class="select-input" aria-label="Exam pattern filter">
            <option value="all" ${cfg.source === 'all' ? 'selected' : ''}>All Patterns</option>
            <option value="pastpaper" ${cfg.source === 'pastpaper' ? 'selected' : ''}>Past Paper Tested</option>
            <option value="highyield" ${cfg.source === 'highyield' ? 'selected' : ''}>High-Yield Final</option>
            <option value="mistakes" ${cfg.source === 'mistakes' ? 'selected' : ''}>Mistake Notebook</option>
          </select>
          <button type="button" class="icon-btn" id="btn-reshuffle" title="Shuffle new question" aria-label="Shuffle questions">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg>
          </button>
        </div>
      </div>
    `;
  }

  function renderFsrsBar(cardId) {
    const fmt = r => window.MEDUState.formatInterval(window.MEDUState.previewFSRS(cardId, r).intervalDays);
    return `
      <div class="fsrs-bar">
        <div class="fsrs-prompt"><span>Rate recall confidence to schedule next FSRS review:</span></div>
        <div class="fsrs-buttons">
          <button class="fsrs-btn" data-fsrs="1"><strong>Again</strong><span>${fmt(1)}</span></button>
          <button class="fsrs-btn" data-fsrs="2"><strong>Hard</strong><span>${fmt(2)}</span></button>
          <button class="fsrs-btn" data-fsrs="3"><strong>Good</strong><span>${fmt(3)}</span></button>
          <button class="fsrs-btn" data-fsrs="4"><strong>Easy</strong><span>${fmt(4)}</span></button>
        </div>
      </div>
    `;
  }

  function renderMcqCard(q, popCls) {
    const letters = ['A', 'B', 'C', 'D', 'E'];
    const optsHtml = q.options.map((opt, i) => {
      let cls = 'option-btn';
      if (session.answered) {
        if (i === q.answer) cls += ' is-correct';
        else if (i === session.selectedOpt) cls += ' is-wrong';
      }
      return `
        <button class="${cls}" data-opt="${i}" ${session.answered ? 'disabled' : ''}>
          <span class="opt-letter">${letters[i]}</span>
          <span>${esc(opt)}</span>
        </button>
      `;
    }).join('');

    let feedbackHtml = '';
    if (session.answered) {
      const ok = session.selectedOpt === q.answer;
      feedbackHtml = `
        <div class="feedback-box ${ok ? 'is-correct' : 'is-wrong'}">
          <strong>${ok ? '✓ Correct!' : `✗ Correct Answer: ${letters[q.answer]}`}</strong> — ${esc(q.takeaway)}
          <ul class="reasoning-chain">${(q.chain || []).map(c => `<li>${esc(c)}</li>`).join('')}</ul>
        </div>
        ${renderFsrsBar(q.id)}
      `;
    }

    const subTag = (q.typeTag || '').replace(/\s*MCQ$/i, '').trim();
    return `
      <div class="question-card ${popCls}">
        ${renderMetaBadges(q, subTag)}
        <div class="question-stem">${esc(q.stem)}</div>
        <div class="options-list">${optsHtml}</div>
        ${feedbackHtml}
      </div>
    `;
  }

  function renderPathwayCard(p, popCls) {
    const checked = !!session.pathwayResult;
    const slotsHtml = `
      <div class="pathway-chip is-given">${esc(p.startGiven)}</div>
      ${session.pathwayPicked.map((step, i) => {
        let chipCls = 'pathway-chip is-picked';
        let suffix = ' ×';
        if (checked) {
          const rightSpot = step === p.correctOrder[i];
          chipCls = `pathway-chip ${rightSpot ? 'is-correct' : 'is-wrong'}`;
          suffix = rightSpot ? ' ✓' : ' ✗';
        }
        return `<button class="${chipCls}" data-unpick="${i}" ${checked ? 'disabled' : 'title="Remove"'}>${i + 1}. ${esc(step)}${suffix}</button>`;
      }).join('')}
      ${!checked && session.pathwayPicked.length < p.correctOrder.length ? `<span class="muted" style="font-size:0.84rem;">Pick ${p.correctOrder.length - session.pathwayPicked.length} more…</span>` : ''}
    `;

    const bankHtml = p.bank.map(step => {
      const used = session.pathwayPicked.includes(step);
      return `<button class="pathway-chip ${used ? 'is-used' : ''}" data-pick="${esc(step)}" ${used || checked ? 'disabled' : ''}>${esc(step)}</button>`;
    }).join('');

    let resHtml = '';
    if (checked) {
      const ok = session.pathwayResult === 'correct';
      const rightCount = session.pathwayPicked.filter((s, i) => s === p.correctOrder[i]).length;
      resHtml = `
        <div class="feedback-box ${ok ? 'is-correct' : 'is-wrong'}">
          <strong>${ok ? '✓ Correct! Exact anatomical sequence (+20 XP)' : `✗ Incorrect — ${rightCount} / ${p.correctOrder.length} steps in the right position`}</strong>
          ${!ok ? `<p style="margin:8px 0 4px;"><strong>Correct Order:</strong> ${esc(p.startGiven)} → ${p.correctOrder.map(esc).join(' → ')}</p>` : ''}
          <p style="margin:6px 0 0;">${esc(p.explanation)}</p>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px;">
          ${!ok ? `<button class="btn btn-secondary" id="btn-retry-pathway">Try Again</button>` : ''}
          <button class="btn btn-primary" id="btn-next-item">Next Question →</button>
        </div>
      `;
    } else {
      resHtml = `
        <div style="display:flex;gap:10px;margin-top:14px;">
          <button class="btn btn-primary" id="btn-check-pathway" ${session.pathwayPicked.length !== p.correctOrder.length ? 'disabled' : ''}>Check Sequence</button>
          <button class="btn btn-secondary" id="btn-clear-pathway">Clear</button>
        </div>
      `;
    }

    return `
      <div class="question-card ${popCls}">
        ${renderMetaBadges(p, `Unit ${p.unit}`)}
        <div class="question-stem">${esc(p.prompt)}</div>
        <div class="pathway-slots">${slotsHtml}</div>
        <div class="pathway-bank">${bankHtml}</div>
        ${resHtml}
      </div>
    `;
  }

  function renderMatchCard(m, popCls) {
    const matchedCount = Object.keys(m.matched).length;
    const done = matchedCount === m.pairs.length;
    const errL = m.errorPair ? m.errorPair[0] : null;
    const errR = m.errorPair ? m.errorPair[1] : null;
    const statusPill = m.statusMsg
      ? `<span class="match-status-pill ${m.statusType === 'wrong' ? 'is-wrong' : 'is-correct'}">${esc(m.statusMsg)}</span>`
      : '';
    return `
      <div class="question-card ${popCls}">
        <div class="q-meta-badges">
          <span class="q-id-badge">#${esc(m.id || 'MP-MIX')}</span>
          <span class="unit-num">Match Pairs</span>
          <span class="yield-badge">Matched ${matchedCount} / ${m.pairs.length}</span>
          ${statusPill}
        </div>
        <div class="question-stem">Tap any structure and its matching anatomical fact (either side first).</div>
        <div class="match-grid">
          <div class="match-col">
            ${m.leftOrder.map(item => {
              const cls = [
                'match-tile',
                m.matched[item.idx] ? 'is-matched' : '',
                errL === item.idx ? 'is-wrong' : (m.selectedLeft === item.idx ? 'is-selected' : '')
              ].filter(Boolean).join(' ');
              return `<button type="button" class="${cls}" data-match-left="${item.idx}" ${m.matched[item.idx] ? 'disabled' : ''}>${esc(item.text)}</button>`;
            }).join('')}
          </div>
          <div class="match-col">
            ${m.rightOrder.map(item => {
              const cls = [
                'match-tile',
                m.matched[item.idx] ? 'is-matched' : '',
                errR === item.idx ? 'is-wrong' : (m.selectedRight === item.idx ? 'is-selected' : '')
              ].filter(Boolean).join(' ');
              return `<button type="button" class="${cls}" data-match-right="${item.idx}" ${m.matched[item.idx] ? 'disabled' : ''}>${esc(item.text)}</button>`;
            }).join('')}
          </div>
        </div>
        ${done ? `<div style="margin-top:16px;"><button class="btn btn-primary" id="btn-next-item">All Matched (+15 XP) — Next Question →</button></div>` : ''}
      </div>
    `;
  }

  function computeSaqScores(saq) {
    let total = 0;
    let max = 0;
    saq.rubric.forEach((r, i) => {
      const pts = r.pts || 1;
      max += pts;
      if (session.saqChecked[i]) total += pts;
    });
    return { total, max };
  }

  function renderSaqCard(saq, popCls) {
    const scores = computeSaqScores(saq);
    const pct = Math.round((scores.total / Math.max(1, scores.max)) * 100);
    const saved = window.MEDUState.get().saqScores[saq.id];

    return `
      <div class="question-card ${popCls}">
        ${renderMetaBadges(saq, `Unit ${saq.unit} · ${scores.max}m`)}
        <div style="display:flex;justify-content:space-between;align-items:baseline;gap:10px;flex-wrap:wrap;margin-bottom:8px;">
          <h3 style="margin:0;">${esc(saq.title)}</h3>
          ${saved ? `<span class="muted" style="font-size:0.8rem;">Previous best: ${saved.score}/${saved.max}</span>` : ''}
        </div>
        <div class="question-stem" style="font-weight:500;">${esc(saq.prompt)}</div>

        <textarea id="saq-draft-input" class="saq-textarea" placeholder="Write bullet points or key anatomical terms here — your answer stays saved when you check the model answer below...">${esc(session.saqDraft)}</textarea>

        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px;">
          ${!session.saqRevealed
            ? `<button class="btn btn-primary btn-sm" id="btn-inline-saq-reveal">Check My Answer &amp; Reveal Checklist</button>`
            : `<button class="btn btn-sage btn-sm" id="btn-saq-save-next">${session.saqSaved ? 'Next Question →' : `Save Score (${scores.total}/${scores.max} · +25 XP) & Next →`}</button>`}
        </div>

        ${session.saqRevealed ? `
          <div class="saq-rubric-box">
            <div class="model-answer" style="margin-top:0;">
              <strong>Key-Point Model Answer (Quick Skim)</strong>
              ${formatSkimmableModel(saq.modelAnswer)}
            </div>

            <div class="saq-grade-section-title">Content Points — Check each point you included (${scores.total} / ${scores.max})</div>
            <div class="rubric-checklist">
              ${saq.rubric.map((r, i) => {
                const checked = !!session.saqChecked[i];
                return `
                  <label class="saq-rubric-card ${checked ? 'is-checked' : ''}">
                    <input type="checkbox" class="inline-saq-chk" data-ridx="${i}" ${checked ? 'checked' : ''} />
                    <div style="font-size:0.88rem;line-height:1.45;">${esc(r.text)}</div>
                    <span class="saq-pts-pill">+${r.pts || 1}m</span>
                  </label>
                `;
              }).join('')}
            </div>

            <div style="margin-top:14px;padding-top:12px;border-top:1px solid var(--border);display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
              <div style="flex:1;min-width:200px;">
                <strong style="font-size:0.95rem;">Total Self-Score: ${scores.total} / ${scores.max} (${pct}%)</strong>
                <div class="progress-track" style="margin-top:6px;"><div class="progress-fill" style="width:${pct}%"></div></div>
              </div>
              <button class="btn btn-sage btn-sm" id="btn-saq-save-next-bottom">${session.saqSaved ? 'Next Question →' : 'Save & Next →'}</button>
            </div>
          </div>
        ` : ''}
      </div>
    `;
  }

  function renderActivePractice() {
    if (!session) startSession();

    if (session.queue.length === 0) {
      const key = 'empty';
      const popCls = lastAnimatedKey !== key ? 'q-pop-in' : '';
      lastAnimatedKey = key;
      return `
        <div class="question-card ${popCls}" style="text-align:center;padding:32px 20px;">
          <h3 style="margin-bottom:6px;">No Matching Questions</h3>
          <p class="muted" style="margin:0 0 16px;">Try switching the exam pattern filter back to "All Patterns" or enabling another question type above.</p>
          <button class="btn btn-primary btn-sm" id="btn-reset-filters">Reset Filters</button>
        </div>
      `;
    }

    if (session.completed) {
      const key = `done:${session.queue.length}`;
      const popCls = lastAnimatedKey !== key ? 'q-pop-in' : '';
      lastAnimatedKey = key;
      return `
        <div class="question-card ${popCls}" style="text-align:center;padding:36px 24px;">
          <h2 style="margin-bottom:8px;">Set Complete</h2>
          <p class="muted">You earned <strong>+${session.xpEarned} XP</strong> across ${session.queue.length} item${session.queue.length === 1 ? '' : 's'}.</p>
          <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:20px;">
            <button class="btn btn-primary" id="btn-reshuffle-again">Shuffle Next Set →</button>
            <button class="btn btn-secondary" data-prac-tab="bank">Browse Question Bank</button>
          </div>
        </div>
      `;
    }

    const item = session.queue[session.idx];
    const itemKey = `${session.idx}:${item.type}:${item.data ? item.data.id : item.id}`;
    const popCls = lastAnimatedKey !== itemKey ? 'q-pop-in' : '';
    lastAnimatedKey = itemKey;

    const pct = Math.round(((session.idx + 1) / session.queue.length) * 100);
    const hud = `
      <div class="sprint-hud">
        <div class="sprint-progress"><div class="sprint-progress-fill" style="width:${pct}%"></div></div>
        <span class="muted" style="font-size:0.82rem;font-weight:600;white-space:nowrap;">${session.idx + 1} / ${session.queue.length}</span>
        ${session.combo >= 2 ? `<span class="combo-badge">🔥 ${session.combo}x</span>` : ''}
        <button class="btn btn-ghost btn-sm" id="btn-skip-item" title="Skip to next question (→)">Skip →</button>
      </div>
    `;

    let cardHtml = '';
    if (item.type === 'mcq') cardHtml = renderMcqCard(item.data, popCls);
    else if (item.type === 'pathway') cardHtml = renderPathwayCard(item.data, popCls);
    else if (item.type === 'match') cardHtml = renderMatchCard(item, popCls);
    else if (item.type === 'saq') cardHtml = renderSaqCard(item.data, popCls);

    return hud + cardHtml;
  }

  function getUnifiedBank() {
    const items = [];
    window.MEDU.mcqs.forEach(q => items.push({ kind: 'mcq', id: q.id, unit: q.unit, title: q.stem, data: q }));
    window.MEDU.pathways.forEach(p => items.push({ kind: 'pathway', id: p.id, unit: p.unit, title: p.prompt, data: p }));
    window.MEDU.saqs.forEach(s => items.push({ kind: 'saq', id: s.id, unit: s.unit, title: `${s.title} — ${s.prompt}`, data: s }));
    return items;
  }

  function filterBankItems() {
    const qLower = bankState.query.trim().toLowerCase().replace(/^#/, '');
    return getUnifiedBank().filter(it => {
      if (bankState.type !== 'all' && it.kind !== bankState.type) return false;
      if (!matchesScope(it.unit, bankState.scope)) return false;
      if (bankState.source === 'pastpaper' && !(it.data.pastPaper && it.data.pastPaper.trim())) return false;
      if (bankState.source === 'highyield' && (it.data.pastPaper && it.data.pastPaper.trim())) return false;
      if (qLower) {
        const hay = [
          it.id, it.unit, it.title,
          it.data.pastPaper || '',
          it.data.slideRef || '',
          it.data.takeaway || '',
          it.data.explanation || '',
          it.data.modelAnswer || '',
          ...(it.data.options || []),
          ...(it.data.correctOrder || [])
        ].join(' ').toLowerCase();
        if (!hay.includes(qLower)) return false;
      }
      return true;
    });
  }

  function renderBankBrowser() {
    const filtered = filterBankItems();
    const letters = ['A', 'B', 'C', 'D', 'E'];

    const listHtml = filtered.length === 0
      ? `<div class="question-card"><p class="muted" style="margin:0;">No questions match your current search and filters.</p></div>`
      : filtered.map((it, idx) => {
          const d = it.data;
          const optsOpen = !!bankState.showOpts[it.id];
          const ansOpen = !!bankState.showAns[it.id];
          const typeLbl = it.kind === 'mcq' ? '' : (it.kind === 'pathway' ? `Unit ${it.unit}` : `Unit ${it.unit} · ${d.marks}m`);

          let optsHtml = '';
          if (optsOpen && !ansOpen) {
            if (it.kind === 'mcq') {
              optsHtml = `
                <div class="bank-options-box">
                  ${d.options.map((o, oi) => `<div class="bank-opt-row"><strong>${letters[oi]}.</strong><span>${esc(o)}</span></div>`).join('')}
                </div>
              `;
            } else if (it.kind === 'pathway') {
              optsHtml = `
                <div class="bank-options-box">
                  <div style="font-size:0.84rem;color:var(--ink-secondary);"><strong>Start:</strong> ${esc(d.startGiven)}</div>
                  <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:4px;">
                    ${d.bank.map(step => `<span class="pathway-chip" style="cursor:default;">${esc(step)}</span>`).join('')}
                  </div>
                </div>
              `;
            } else {
              optsHtml = `
                <div class="bank-options-box">
                  <div style="font-size:0.86rem;color:var(--ink-secondary);"><strong>Content Checklist:</strong> ${d.rubric.length} atomic points (1 mark each)</div>
                </div>
              `;
            }
          }

          let revealHtml = '';
          if (ansOpen) {
            if (it.kind === 'mcq') {
              revealHtml = `
                <div class="bank-reveal-box">
                  <div style="display:flex;flex-direction:column;gap:5px;margin-bottom:10px;">
                    ${d.options.map((o, oi) => `<div class="bank-opt-row ${oi === d.answer ? 'is-correct' : ''}"><strong>${letters[oi]}.</strong><span>${esc(o)}${oi === d.answer ? ' ✓' : ''}</span></div>`).join('')}
                  </div>
                  <div style="font-size:0.88rem;"><strong>Takeaway:</strong> ${esc(d.takeaway)}</div>
                  <ul class="reasoning-chain">${(d.chain || []).map(c => `<li>${esc(c)}</li>`).join('')}</ul>
                </div>
              `;
            } else if (it.kind === 'pathway') {
              revealHtml = `
                <div class="bank-reveal-box">
                  <div style="font-size:0.88rem;color:var(--sage);font-weight:600;margin-bottom:6px;">${esc(d.startGiven)} → ${d.correctOrder.map(esc).join(' → ')}</div>
                  <div style="font-size:0.88rem;color:var(--ink-muted);">${esc(d.explanation)}</div>
                </div>
              `;
            } else {
              revealHtml = `
                <div class="bank-reveal-box">
                  <strong style="font-size:0.88rem;">Key-Point Model Answer:</strong>
                  ${formatSkimmableModel(d.modelAnswer)}
                  <ul class="reasoning-chain" style="margin-top:10px;">${d.rubric.map(r => `<li><strong>${esc(r.criterion)} (${r.pts}m):</strong> ${esc(r.text)}</li>`).join('')}</ul>
                </div>
              `;
            }
          }

          const optBtnLabel = it.kind === 'mcq' ? (optsOpen ? 'Hide Options' : 'Show Options') : (it.kind === 'pathway' ? (optsOpen ? 'Hide Steps' : 'Show Steps') : (optsOpen ? 'Hide Marks' : 'Show Marks'));

          return `
            <div class="bank-item" style="--i:${idx}">
              ${renderMetaBadges(d, typeLbl)}
              <div class="bank-item-stem">${esc(it.kind === 'saq' ? d.title + ': ' + d.prompt : it.title)}</div>
              <div class="bank-item-actions">
                <button class="btn btn-secondary btn-sm" data-bank-opts="${it.id}">${optBtnLabel}</button>
                <button class="btn btn-secondary btn-sm" data-bank-ans="${it.id}">${ansOpen ? 'Hide Answer' : 'Reveal Answer'}</button>
                <button class="btn btn-ghost btn-sm" data-bank-practice-kind="${it.kind}" data-bank-practice-id="${it.id}">Practice This →</button>
              </div>
              ${optsHtml}
              ${revealHtml}
            </div>
          `;
        }).join('');

    return `
      <div class="bank-toolbar">
        <input type="search" id="bank-search-input" class="bank-search" placeholder="Search by ID (#MCQ-01-05, #PW-01, #SAQ-02), anatomy term, or year (2024-25)..." value="${esc(bankState.query)}" />
        <select id="bank-type-filter" class="select-input">
          <option value="all" ${bankState.type === 'all' ? 'selected' : ''}>All Types</option>
          <option value="mcq" ${bankState.type === 'mcq' ? 'selected' : ''}>MCQs (${window.MEDU.mcqs.length})</option>
          <option value="pathway" ${bankState.type === 'pathway' ? 'selected' : ''}>Pathways (${window.MEDU.pathways.length})</option>
          <option value="saq" ${bankState.type === 'saq' ? 'selected' : ''}>SAQs (${window.MEDU.saqs.length})</option>
        </select>
        <select id="bank-scope-filter" class="select-input">${scopeOptionsHtml(bankState.scope)}</select>
        <select id="bank-source-filter" class="select-input">
          <option value="all" ${bankState.source === 'all' ? 'selected' : ''}>All Sources</option>
          <option value="pastpaper" ${bankState.source === 'pastpaper' ? 'selected' : ''}>Past Paper Tested</option>
          <option value="highyield" ${bankState.source === 'highyield' ? 'selected' : ''}>High-Yield Final</option>
        </select>
      </div>
      <div class="bank-count">
        <span>Showing <strong>${filtered.length}</strong> question${filtered.length === 1 ? '' : 's'}</span>
        ${filtered.length > 0 ? `<button class="btn btn-primary btn-sm" id="btn-practice-filtered">Practice Filtered (${filtered.length}) →</button>` : ''}
      </div>
      <div class="bank-list">${listHtml}</div>
    `;
  }

  function advanceItem() {
    if (!session) return;
    session.answered = false;
    session.selectedOpt = null;
    session.pathwayPicked = [];
    session.pathwayResult = null;
    session.saqDraft = '';
    session.saqRevealed = false;
    session.saqChecked = {};
    session.saqQuality = {};
    session.saqSaved = false;
    session.idx++;
    if (session.idx >= session.queue.length) {
      session.completed = true;
    }
    render(document.getElementById('main-content'));
  }

  function render(container, opts) {
    if (opts) {
      if (opts.tab === 'bank') subTab = 'bank';
      else subTab = 'practice';
      if (opts.customMcqIds || opts.unit || opts.scope || opts.source || opts.types || opts.singleItem || opts.startSession) {
        startSession(opts);
      }
    }
    if (subTab === 'practice' && !session) {
      startSession();
    }

    const bodyHtml = subTab === 'bank'
      ? renderBankBrowser()
      : `${renderPracticeDock()}${renderActivePractice()}`;

    container.innerHTML = `<div class="practice-shell">${renderSubTabs()}${bodyHtml}</div>`;
    bindEvents(container);
  }

  function tryResolveMatch(m, container) {
    if (matchErrorTimer) { clearTimeout(matchErrorTimer); matchErrorTimer = null; m.errorPair = null; }
    if (m.selectedLeft === null || m.selectedRight === null) {
      m.statusMsg = '';
      m.statusType = '';
      render(container);
      return;
    }
    if (m.selectedLeft === m.selectedRight) {
      m.matched[m.selectedLeft] = true;
      m.selectedLeft = null;
      m.selectedRight = null;
      m.errorPair = null;
      m.statusMsg = '✓ Matched!';
      m.statusType = 'correct';
      window.MEDUState.playTone('correct');
      if (Object.keys(m.matched).length === m.pairs.length) {
        m.statusMsg = '✓ All pairs matched!';
        session.xpEarned += 15;
        window.MEDUState.awardXP(15);
        window.MEDUApp.updateHud();
      }
      render(container);
    } else {
      window.MEDUState.playTone('wrong');
      m.errorPair = [m.selectedLeft, m.selectedRight];
      m.statusMsg = '✗ Not a match — try again';
      m.statusType = 'wrong';
      render(container);
      matchErrorTimer = setTimeout(() => {
        m.selectedLeft = null;
        m.selectedRight = null;
        m.errorPair = null;
        matchErrorTimer = null;
        render(container);
      }, 550);
    }
  }

  function bindEvents(container) {
    container.querySelectorAll('[data-prac-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        subTab = btn.dataset.pracTab;
        if (subTab === 'practice' && !session) startSession();
        render(container);
      });
    });

    // Slide Viewer buttons
    container.querySelectorAll('[data-open-slide-unit]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        if (window.MEDUApp && window.MEDUApp.openSlide) {
          window.MEDUApp.openSlide(btn.dataset.openSlideUnit, parseInt(btn.dataset.openSlidePage, 10) || 1);
        }
      });
    });

    // Live Practice Dock controls
    container.querySelectorAll('[data-toggle-type]').forEach(btn => {
      btn.addEventListener('click', () => {
        const t = btn.dataset.toggleType;
        const activeCount = Object.values(cfg.types).filter(Boolean).length;
        if (cfg.types[t] && activeCount <= 1) return;
        cfg.types[t] = !cfg.types[t];
        startSession();
        render(container);
      });
    });

    const dScope = container.querySelector('#dock-scope');
    if (dScope) dScope.addEventListener('change', () => { cfg.scope = dScope.value; startSession(); render(container); });
    const dSource = container.querySelector('#dock-source');
    if (dSource) dSource.addEventListener('change', () => { cfg.source = dSource.value; startSession(); render(container); });
    const reshuf = container.querySelector('#btn-reshuffle');
    if (reshuf) reshuf.addEventListener('click', () => { startSession(); render(container); });
    const reshufAgain = container.querySelector('#btn-reshuffle-again');
    if (reshufAgain) reshufAgain.addEventListener('click', () => { startSession(); render(container); });
    const resetFilt = container.querySelector('#btn-reset-filters');
    if (resetFilt) resetFilt.addEventListener('click', () => {
      cfg = { types: { mcq: true, pathway: true, match: false, saq: true }, scope: 'all', source: 'all' };
      startSession();
      render(container);
    });
    const skipBtn = container.querySelector('#btn-skip-item');
    if (skipBtn) skipBtn.addEventListener('click', advanceItem);

    // Active MCQ
    container.querySelectorAll('[data-opt]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (!session || session.answered) return;
        const idx = parseInt(btn.dataset.opt, 10);
        const q = session.queue[session.idx].data;
        session.answered = true;
        session.selectedOpt = idx;
        const ok = idx === q.answer;
        if (window.MEDUState.recordMcqAttempt) window.MEDUState.recordMcqAttempt(q.id, ok);
        if (ok) {
          session.combo++;
          const gain = 10 + (session.combo >= 3 ? 5 : 0);
          session.xpEarned += gain;
          window.MEDUState.awardXP(gain);
          window.MEDUState.playTone(session.combo >= 3 ? 'combo' : 'correct');
        } else {
          session.combo = 0;
          window.MEDUState.markMistake(q.id);
          window.MEDUState.playTone('wrong');
        }
        window.MEDUApp.updateHud();
        render(container);
      });
    });

    container.querySelectorAll('[data-fsrs]').forEach(btn => {
      btn.addEventListener('click', () => {
        const rating = parseInt(btn.dataset.fsrs, 10);
        const q = session.queue[session.idx].data;
        window.MEDUState.reviewCard(q.id, rating);
        advanceItem();
      });
    });

    // Active Pathway
    container.querySelectorAll('[data-pick]').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = session.queue[session.idx];
        if (session.pathwayPicked.length < item.data.correctOrder.length) {
          session.pathwayPicked.push(btn.dataset.pick);
          render(container);
        }
      });
    });
    container.querySelectorAll('[data-unpick]').forEach(btn => {
      btn.addEventListener('click', () => {
        session.pathwayPicked.splice(parseInt(btn.dataset.unpick, 10), 1);
        render(container);
      });
    });
    const clearP = container.querySelector('#btn-clear-pathway');
    if (clearP) clearP.addEventListener('click', () => { session.pathwayPicked = []; render(container); });
    const retryP = container.querySelector('#btn-retry-pathway');
    if (retryP) retryP.addEventListener('click', () => { session.pathwayPicked = []; session.pathwayResult = null; render(container); });
    const checkP = container.querySelector('#btn-check-pathway');
    if (checkP) {
      checkP.addEventListener('click', () => {
        const item = session.queue[session.idx];
        const ok = JSON.stringify(session.pathwayPicked) === JSON.stringify(item.data.correctOrder);
        session.pathwayResult = ok ? 'correct' : 'wrong';
        if (ok) {
          session.combo++;
          session.xpEarned += 20;
          window.MEDUState.awardXP(20);
          window.MEDUState.playTone(session.combo >= 3 ? 'combo' : 'correct');
        } else {
          session.combo = 0;
          window.MEDUState.playTone('wrong');
        }
        window.MEDUApp.updateHud();
        render(container);
      });
    }

    // Active Match Pairs (Bidirectional: Left->Right OR Right->Left)
    container.querySelectorAll('[data-match-left]').forEach(btn => {
      btn.addEventListener('click', () => {
        const m = session.queue[session.idx];
        const lIdx = parseInt(btn.dataset.matchLeft, 10);
        m.selectedLeft = (m.selectedLeft === lIdx) ? null : lIdx;
        tryResolveMatch(m, container);
      });
    });
    container.querySelectorAll('[data-match-right]').forEach(btn => {
      btn.addEventListener('click', () => {
        const m = session.queue[session.idx];
        const rIdx = parseInt(btn.dataset.matchRight, 10);
        m.selectedRight = (m.selectedRight === rIdx) ? null : rIdx;
        tryResolveMatch(m, container);
      });
    });

    // Active SAQ — preserves typed draft in textarea, auto-calculates content + 1-tap quality pills
    const saqDraftEl = container.querySelector('#saq-draft-input');
    if (saqDraftEl) {
      saqDraftEl.addEventListener('input', () => { session.saqDraft = saqDraftEl.value; });
    }
    const inlineSaqRev = container.querySelector('#btn-inline-saq-reveal');
    if (inlineSaqRev) inlineSaqRev.addEventListener('click', () => { session.saqRevealed = true; render(container); });
    container.querySelectorAll('.inline-saq-chk').forEach(chk => {
      chk.addEventListener('change', () => {
        session.saqChecked[chk.dataset.ridx] = chk.checked;
        render(container);
      });
    });
    container.querySelectorAll('[data-qidx]').forEach(btn => {
      btn.addEventListener('click', () => {
        session.saqQuality[btn.dataset.qidx] = parseInt(btn.dataset.qpts, 10);
        render(container);
      });
    });
    const saveSaqHandler = () => {
      if (!session.saqSaved) {
        const saq = session.queue[session.idx].data;
        const scores = computeSaqScores(saq);
        window.MEDUState.saveSaqScore(saq.id, scores.total, scores.max);
        session.xpEarned += 25;
        window.MEDUState.awardXP(25);
        window.MEDUState.playTone('correct');
        window.MEDUApp.updateHud();
        session.saqSaved = true;
      }
      advanceItem();
    };
    const saqSaveNext = container.querySelector('#btn-saq-save-next');
    if (saqSaveNext) saqSaveNext.addEventListener('click', saveSaqHandler);
    const saqSaveBottom = container.querySelector('#btn-saq-save-next-bottom');
    if (saqSaveBottom) saqSaveBottom.addEventListener('click', saveSaqHandler);

    const nextBtn = container.querySelector('#btn-next-item');
    if (nextBtn) nextBtn.addEventListener('click', advanceItem);

    // Question Bank Browser
    const searchEl = container.querySelector('#bank-search-input');
    if (searchEl) {
      searchEl.addEventListener('input', () => {
        bankState.query = searchEl.value;
        const caret = searchEl.selectionStart;
        render(container);
        const el2 = container.querySelector('#bank-search-input');
        if (el2) { el2.focus(); try { el2.setSelectionRange(caret, caret); } catch {} }
      });
    }
    const bt = container.querySelector('#bank-type-filter');
    if (bt) bt.addEventListener('change', () => { bankState.type = bt.value; render(container); });
    const bs = container.querySelector('#bank-scope-filter');
    if (bs) bs.addEventListener('change', () => { bankState.scope = bs.value; render(container); });
    const bsrc = container.querySelector('#bank-source-filter');
    if (bsrc) bsrc.addEventListener('change', () => { bankState.source = bsrc.value; render(container); });

    container.querySelectorAll('[data-bank-opts]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.bankOpts;
        bankState.showOpts[id] = !bankState.showOpts[id];
        if (bankState.showOpts[id]) bankState.showAns[id] = false;
        render(container);
      });
    });
    container.querySelectorAll('[data-bank-ans]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.bankAns;
        bankState.showAns[id] = !bankState.showAns[id];
        render(container);
      });
    });
    container.querySelectorAll('[data-bank-practice-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        const kind = btn.dataset.bankPracticeKind;
        const id = btn.dataset.bankPracticeId;
        let obj = null;
        if (kind === 'mcq') obj = window.MEDU.mcqs.find(x => x.id === id);
        else if (kind === 'pathway') obj = window.MEDU.pathways.find(x => x.id === id);
        else if (kind === 'saq') obj = window.MEDU.saqs.find(x => x.id === id);
        if (obj) {
          subTab = 'practice';
          startSession({ singleItem: { type: kind, data: obj } });
          render(container);
        }
      });
    });
    const pracFilt = container.querySelector('#btn-practice-filtered');
    if (pracFilt) {
      pracFilt.addEventListener('click', () => {
        const filtered = filterBankItems();
        subTab = 'practice';
        startSession({ customQueue: filtered.map(it => ({ type: it.kind, data: it.data })) });
        render(container);
      });
    }
  }

  return { render, startSession, renderMetaBadges };
})();
