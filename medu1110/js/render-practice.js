/* Practice Lab: Custom Practice Builder (Selectable Question Types), Question Bank Browser & SAQ Studio */
window.MEDUPractice = (function () {
  const MIDTERM_UNITS = new Set(['00', '01', '02', '03', '04']);

  let subTab = 'builder'; // builder | bank | saq
  let session = null;

  // Custom Practice Builder state
  let builder = {
    types: { mcq: true, pathway: true, match: false, saq: false },
    scope: 'all',     // all | midterm | final | 00..07
    source: 'all',    // all | pastpaper | highyield | mistakes
    count: 10         // 5 | 10 | 15 | 999
  };

  // Question Bank Browser state
  let bankState = {
    query: '',
    type: 'all',      // all | mcq | pathway | saq
    scope: 'all',     // all | midterm | final | 00..07
    source: 'all',    // all | pastpaper | highyield
    expanded: {}
  };

  // SAQ Studio state
  let saqUnitFilter = 'all';
  let activeSaqIdx = 0;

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
    const ppHtml = item.pastPaper
      ? `<span class="pp-badge" title="Previously tested in CUHK MEDU1110 exam">★ Tested: ${esc(item.pastPaper)}</span>`
      : `<span class="yield-badge" title="Predicted high-yield final exam pattern">High-Yield Final Pattern</span>`;
    const firstPage = (item.slidePages && item.slidePages.length) ? item.slidePages[0] : 1;
    const slideLabel = item.slideRef || `Unit ${item.unit} Slides · p.${firstPage}`;
    const slideBtn = `<button type="button" class="slide-ref-btn" data-open-slide-unit="${item.unit}" data-open-slide-page="${firstPage}" title="View lecture slide directly in site">
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>
      ${esc(slideLabel)}
    </button>`;
    const typePill = typeLabel ? `<span class="unit-num">${esc(typeLabel)}</span>` : '';
    return `<div class="q-meta-badges">${typePill}${ppHtml}${slideBtn}</div>`;
  }

  function buildMatchRound(scope) {
    const pool = [];
    Object.values(window.MEDU.units).forEach(u => {
      if (!matchesScope(u.id, scope)) return;
      (u.matchPairs || []).forEach(pair => pool.push({ left: pair[0], right: pair[1], unit: u.id }));
    });
    const picked = shuffle(pool).slice(0, 5);
    return {
      type: 'match',
      unit: picked[0]?.unit || '01',
      pairs: picked,
      leftOrder: shuffle(picked.map((p, i) => ({ idx: i, text: p.left }))),
      rightOrder: shuffle(picked.map((p, i) => ({ idx: i, text: p.right }))),
      matched: {},
      selectedLeft: null
    };
  }

  function getMatchingPool() {
    const mistakeSet = new Set(window.MEDUState.getMistakeIds());
    const mcqs = builder.types.mcq
      ? window.MEDU.mcqs.filter(q => matchesScope(q.unit, builder.scope) && matchesSource(q, builder.source, mistakeSet))
      : [];
    const pathways = builder.types.pathway
      ? window.MEDU.pathways.filter(p => matchesScope(p.unit, builder.scope) && matchesSource(p, builder.source, mistakeSet))
      : [];
    const saqs = builder.types.saq
      ? window.MEDU.saqs.filter(s => matchesScope(s.unit, builder.scope) && matchesSource(s, builder.source, mistakeSet))
      : [];
    const matchAvail = builder.types.match && builder.source !== 'mistakes' ? 1 : 0;
    return { mcqs, pathways, saqs, matchAvail, total: mcqs.length + pathways.length + saqs.length + matchAvail };
  }

  function startCustomSession(opts) {
    if (opts) {
      if (opts.scope) builder.scope = opts.scope;
      if (opts.unit) builder.scope = opts.unit;
      if (opts.source) builder.source = opts.source;
      if (opts.types) builder.types = { ...builder.types, ...opts.types };
      if (opts.count) builder.count = opts.count;
    }

    let queue = [];
    if (opts && opts.customMcqIds && opts.customMcqIds.length) {
      const idSet = new Set(opts.customMcqIds);
      const list = window.MEDU.mcqs.filter(m => idSet.has(m.id));
      queue = shuffle(list).map(q => ({ type: 'mcq', data: q }));
    } else if (opts && opts.singleItem) {
      queue = [opts.singleItem];
    } else {
      const pool = getMatchingPool();
      const candidates = [];
      pool.mcqs.forEach(q => candidates.push({ type: 'mcq', data: q }));
      pool.pathways.forEach(p => candidates.push({ type: 'pathway', data: p }));
      pool.saqs.forEach(s => candidates.push({ type: 'saq', data: s }));
      const shuffled = shuffle(candidates);
      const limit = builder.count >= 999 ? shuffled.length : Math.min(builder.count, shuffled.length);
      queue = shuffled.slice(0, limit);
      if (pool.matchAvail) {
        const round = buildMatchRound(builder.scope);
        if (round.pairs.length >= 3) {
          const insertAt = Math.min(queue.length, Math.max(1, Math.floor(queue.length / 2)));
          queue.splice(insertAt, 0, round);
        }
      }
    }

    if (queue.length === 0) {
      session = null;
      return;
    }

    subTab = 'builder';
    session = {
      queue,
      idx: 0,
      xpEarned: 0,
      combo: 0,
      hadMistake: false,
      answered: false,
      selectedOpt: null,
      pathwayPicked: [],
      pathwayResult: null,
      saqRevealed: false,
      saqChecked: {},
      completed: false
    };
  }

  function renderSubTabs() {
    const totalBank = window.MEDU.mcqs.length + window.MEDU.pathways.length + window.MEDU.saqs.length;
    return `
      <div class="mode-bar" role="tablist">
        <button class="mode-chip ${subTab === 'builder' ? 'is-active' : ''}" data-prac-tab="builder">Custom Practice</button>
        <button class="mode-chip ${subTab === 'bank' ? 'is-active' : ''}" data-prac-tab="bank">Browse Question Bank (${totalBank})</button>
        <button class="mode-chip ${subTab === 'saq' ? 'is-active' : ''}" data-prac-tab="saq">SAQ Studio (${window.MEDU.saqs.length})</button>
      </div>
    `;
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
      <option value="all" ${current === 'all' ? 'selected' : ''}>All Examinable Units (00–07)</option>
      <option value="midterm" ${current === 'midterm' ? 'selected' : ''}>Midterm &amp; Final Core (Units 00–04)</option>
      <option value="final" ${current === 'final' ? 'selected' : ''}>Post-Midterm Systems (Units 05–07)</option>
      <optgroup label="Midterm &amp; Final Core">${midOpts}</optgroup>
      <optgroup label="Post-Midterm Systems">${finOpts}</optgroup>
    `;
  }

  function renderBuilder() {
    const pool = getMatchingPool();
    const anyTypeSelected = builder.types.mcq || builder.types.pathway || builder.types.match || builder.types.saq;
    return `
      <div class="builder-card">
        <h2 style="margin-bottom:4px;">Build Your Practice Session</h2>
        <p class="muted" style="margin:0 0 18px;font-size:0.9rem;">Select any combination of question formats, exam scope, and past-paper focus. Every question links directly to its lecture slide.</p>

        <div class="builder-section-label">1. Select Question Types</div>
        <div class="type-toggle-grid">
          <button type="button" class="type-toggle-btn ${builder.types.mcq ? 'is-selected' : ''}" data-toggle-type="mcq">
            <div class="type-toggle-head"><span>MCQs (A–E)</span><span class="type-check">${builder.types.mcq ? '✓' : ''}</span></div>
            <span class="type-toggle-meta">${window.MEDU.mcqs.length} clinical &amp; spatial questions</span>
          </button>
          <button type="button" class="type-toggle-btn ${builder.types.pathway ? 'is-selected' : ''}" data-toggle-type="pathway">
            <div class="type-toggle-head"><span>Pathway Sequencer</span><span class="type-check">${builder.types.pathway ? '✓' : ''}</span></div>
            <span class="type-toggle-meta">${window.MEDU.pathways.length} anatomical tracing routes</span>
          </button>
          <button type="button" class="type-toggle-btn ${builder.types.match ? 'is-selected' : ''}" data-toggle-type="match">
            <div class="type-toggle-head"><span>Match Pairs</span><span class="type-check">${builder.types.match ? '✓' : ''}</span></div>
            <span class="type-toggle-meta">Rapid structure ↔ function board</span>
          </button>
          <button type="button" class="type-toggle-btn ${builder.types.saq ? 'is-selected' : ''}" data-toggle-type="saq">
            <div class="type-toggle-head"><span>SAQs (Rubric)</span><span class="type-check">${builder.types.saq ? '✓' : ''}</span></div>
            <span class="type-toggle-meta">${window.MEDU.saqs.length} CUHK structured questions</span>
          </button>
        </div>

        <div class="builder-section-label">2. Filter Scope, Exam Pattern &amp; Length</div>
        <div class="builder-controls-row">
          <select id="builder-scope" class="select-input">${scopeOptionsHtml(builder.scope)}</select>
          <select id="builder-source" class="select-input">
            <option value="all" ${builder.source === 'all' ? 'selected' : ''}>All Exam Patterns</option>
            <option value="pastpaper" ${builder.source === 'pastpaper' ? 'selected' : ''}>Past Paper Tested Only (Exact Year + Q#)</option>
            <option value="highyield" ${builder.source === 'highyield' ? 'selected' : ''}>High-Yield Final Predictions Only</option>
            <option value="mistakes" ${builder.source === 'mistakes' ? 'selected' : ''}>Mistake Notebook Only</option>
          </select>
          <select id="builder-count" class="select-input">
            <option value="5" ${builder.count === 5 ? 'selected' : ''}>5 items</option>
            <option value="10" ${builder.count === 10 ? 'selected' : ''}>10 items</option>
            <option value="15" ${builder.count === 15 ? 'selected' : ''}>15 items</option>
            <option value="999" ${builder.count >= 999 ? 'selected' : ''}>All matching (${pool.total})</option>
          </select>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;margin-top:22px;padding-top:16px;border-top:1px solid var(--border);">
          <span class="muted" style="font-size:0.86rem;">
            ${!anyTypeSelected ? 'Select at least one question type above.' : `<strong>${pool.total}</strong> matching item${pool.total === 1 ? '' : 's'} ready (${pool.mcqs.length} MCQ · ${pool.pathways.length} Pathway · ${pool.saqs.length} SAQ${pool.matchAvail ? ' · +1 Match Round' : ''})`}
          </span>
          <button class="btn btn-primary" id="btn-launch-custom" ${(!anyTypeSelected || pool.total === 0) ? 'disabled' : ''}>Start Practice Session →</button>
        </div>
      </div>
    `;
  }

  function renderFsrsBar(cardId) {
    const ivls = window.MEDUState.previewIntervals(cardId);
    const fmt = d => d < 1 ? `${Math.round(d * 24)}h` : `${Math.round(d)}d`;
    return `
      <div class="fsrs-prompt">Rate recall confidence to schedule next FSRS review:</div>
      <div class="fsrs-bar">
        <button class="fsrs-btn" data-fsrs="1"><strong>Again</strong><span>${fmt(ivls[1])}</span></button>
        <button class="fsrs-btn" data-fsrs="2"><strong>Hard</strong><span>${fmt(ivls[2])}</span></button>
        <button class="fsrs-btn" data-fsrs="3"><strong>Good</strong><span>${fmt(ivls[3])}</span></button>
        <button class="fsrs-btn" data-fsrs="4"><strong>Easy</strong><span>${fmt(ivls[4])}</span></button>
      </div>
    `;
  }

  function renderMcqCard(q) {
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
          <strong>${ok ? 'Correct!' : `Correct Answer: ${letters[q.answer]}`}</strong> — ${esc(q.takeaway)}
          <ul class="reasoning-chain">${(q.chain || []).map(c => `<li>${esc(c)}</li>`).join('')}</ul>
        </div>
        ${renderFsrsBar(q.id)}
      `;
    }

    return `
      <div class="question-card">
        ${renderMetaBadges(q, `Unit ${q.unit} · ${q.typeTag || 'MCQ'}`)}
        <div class="question-stem">${esc(q.stem)}</div>
        <div class="options-list">${optsHtml}</div>
        ${feedbackHtml}
      </div>
    `;
  }

  function renderPathwayCard(p) {
    const slotsHtml = `
      <div class="pathway-chip is-given">${esc(p.startGiven)}</div>
      ${session.pathwayPicked.map((step, i) => `<button class="pathway-chip is-picked" data-unpick="${i}" title="Remove">${i + 1}. ${esc(step)} ×</button>`).join('')}
      ${session.pathwayPicked.length < p.correctOrder.length ? `<span class="muted" style="font-size:0.84rem;">Pick ${p.correctOrder.length - session.pathwayPicked.length} more…</span>` : ''}
    `;

    const bankHtml = p.bank.map(step => {
      const used = session.pathwayPicked.includes(step);
      return `<button class="pathway-chip ${used ? 'is-used' : ''}" data-pick="${esc(step)}" ${used || session.pathwayResult ? 'disabled' : ''}>${esc(step)}</button>`;
    }).join('');

    let resHtml = '';
    if (session.pathwayResult) {
      const ok = session.pathwayResult === 'correct';
      resHtml = `
        <div class="feedback-box ${ok ? 'is-correct' : 'is-wrong'}">
          <strong>${ok ? 'Exact anatomical sequence!' : 'Correct Sequence:'}</strong>
          ${!ok ? `<p style="margin:6px 0;">${esc(p.startGiven)} → ${p.correctOrder.map(esc).join(' → ')}</p>` : ''}
          <p style="margin:6px 0 0;">${esc(p.explanation)}</p>
        </div>
        <div style="margin-top:14px;"><button class="btn btn-primary" id="btn-next-item">Continue →</button></div>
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
      <div class="question-card">
        ${renderMetaBadges(p, `Unit ${p.unit} · Pathway Sequencer`)}
        <div class="question-stem">${esc(p.prompt)}</div>
        <div class="pathway-slots">${slotsHtml}</div>
        <div class="pathway-bank">${bankHtml}</div>
        ${resHtml}
      </div>
    `;
  }

  function renderMatchCard(m) {
    const done = Object.keys(m.matched).length === m.pairs.length;
    return `
      <div class="question-card">
        <div class="q-meta-badges"><span class="unit-num">Match Pairs</span><span class="yield-badge">Active Recall Association</span></div>
        <div class="question-stem">Tap a structure on the left, then tap its matching anatomical fact on the right.</div>
        <div class="match-grid">
          <div class="match-col">
            ${m.leftOrder.map(item => `<button class="match-tile ${m.matched[item.idx] ? 'is-matched' : ''} ${m.selectedLeft === item.idx ? 'is-selected' : ''}" data-match-left="${item.idx}" ${m.matched[item.idx] ? 'disabled' : ''}>${esc(item.text)}</button>`).join('')}
          </div>
          <div class="match-col">
            ${m.rightOrder.map(item => `<button class="match-tile ${m.matched[item.idx] ? 'is-matched' : ''}" data-match-right="${item.idx}" ${m.matched[item.idx] ? 'disabled' : ''}>${esc(item.text)}</button>`).join('')}
          </div>
        </div>
        ${done ? `<div style="margin-top:16px;"><button class="btn btn-primary" id="btn-next-item">All Matched — Continue →</button></div>` : ''}
      </div>
    `;
  }

  function renderInlineSaqCard(saq) {
    const score = saq.rubric.reduce((sum, r, i) => sum + (session.saqChecked[i] ? r.pts : 0), 0);
    const pct = Math.round((score / saq.marks) * 100);
    return `
      <div class="question-card">
        ${renderMetaBadges(saq, `Unit ${saq.unit} · SAQ (${saq.marks} marks)`)}
        <h3 style="margin:0 0 8px;">${esc(saq.title)}</h3>
        <div class="question-stem" style="font-weight:500;">${esc(saq.prompt)}</div>
        <textarea class="saq-textarea" placeholder="Outline your answer using bullet points and precise anatomical terms..."></textarea>
        <div style="display:flex;gap:10px;margin-top:12px;">
          ${!session.saqRevealed
            ? `<button class="btn btn-primary btn-sm" id="btn-inline-saq-reveal">Reveal Rubric &amp; Model Answer</button>`
            : `<button class="btn btn-primary btn-sm" id="btn-next-item">Save &amp; Continue →</button>`}
        </div>
        ${session.saqRevealed ? `
          <div class="saq-rubric-box">
            <div class="rubric-checklist">
              ${saq.rubric.map((r, i) => `
                <label class="rubric-item">
                  <input type="checkbox" class="inline-saq-chk" data-ridx="${i}" data-pts="${r.pts}" ${session.saqChecked[i] ? 'checked' : ''} />
                  <div><strong>${esc(r.criterion)} (${r.pts}m):</strong> ${esc(r.text)}</div>
                </label>
              `).join('')}
            </div>
            <div style="margin-top:10px;display:flex;align-items:center;gap:12px;">
              <strong>Self-score: ${score} / ${saq.marks}</strong>
              <div class="progress-track" style="flex:1;max-width:220px;"><div class="progress-fill" style="width:${pct}%"></div></div>
            </div>
            <div class="model-answer"><strong>Model Answer:</strong><p style="margin:6px 0 0;">${esc(saq.modelAnswer)}</p></div>
          </div>
        ` : ''}
      </div>
    `;
  }

  function renderActiveSession() {
    if (session.completed) {
      return `
        <div class="question-card" style="text-align:center;padding:36px 24px;">
          <h2 style="margin-bottom:8px;">Practice Session Complete</h2>
          <p class="muted">You earned <strong>+${session.xpEarned} XP</strong> across ${session.queue.length} item${session.queue.length === 1 ? '' : 's'}.</p>
          <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:20px;">
            <button class="btn btn-primary" id="btn-new-same-session">Practice Again</button>
            <button class="btn btn-secondary" id="btn-back-builder">Change Question Types</button>
            <button class="btn btn-secondary" data-prac-tab="bank">Browse Question Bank</button>
          </div>
        </div>
      `;
    }

    const item = session.queue[session.idx];
    const pct = Math.round((session.idx / session.queue.length) * 100);
    const hud = `
      <div class="sprint-hud">
        <button class="btn btn-ghost btn-sm" id="btn-back-builder">← Builder</button>
        <div class="sprint-progress"><div class="sprint-progress-fill" style="width:${pct}%"></div></div>
        <span class="muted" style="font-size:0.84rem;font-weight:600;">${session.idx + 1} / ${session.queue.length}</span>
        ${session.combo >= 2 ? `<span class="combo-badge">🔥 ${session.combo}x</span>` : ''}
      </div>
    `;

    let cardHtml = '';
    if (item.type === 'mcq') cardHtml = renderMcqCard(item.data);
    else if (item.type === 'pathway') cardHtml = renderPathwayCard(item.data);
    else if (item.type === 'match') cardHtml = renderMatchCard(item);
    else if (item.type === 'saq') cardHtml = renderInlineSaqCard(item.data);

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
    const qLower = bankState.query.trim().toLowerCase();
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
          const isOpen = !!bankState.expanded[it.id];
          const typeLbl = it.kind === 'mcq' ? `Unit ${it.unit} · MCQ` : (it.kind === 'pathway' ? `Unit ${it.unit} · Pathway` : `Unit ${it.unit} · SAQ (${d.marks}m)`);
          let revealHtml = '';
          if (isOpen) {
            if (it.kind === 'mcq') {
              revealHtml = `
                <div class="bank-reveal-box">
                  <div style="display:flex;flex-direction:column;gap:5px;margin-bottom:10px;">
                    ${d.options.map((o, oi) => `<div style="font-size:0.88rem;${oi === d.answer ? 'color:var(--sage);font-weight:700;' : 'color:var(--ink-muted);'}">${letters[oi]}. ${esc(o)}${oi === d.answer ? ' ✓' : ''}</div>`).join('')}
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
                  <div style="font-size:0.88rem;margin-bottom:8px;"><strong>Model Answer:</strong> ${esc(d.modelAnswer)}</div>
                  <ul class="reasoning-chain">${d.rubric.map(r => `<li><strong>${esc(r.criterion)} (${r.pts}m):</strong> ${esc(r.text)}</li>`).join('')}</ul>
                </div>
              `;
            }
          }

          return `
            <div class="bank-item" style="--i:${idx}">
              ${renderMetaBadges(d, typeLbl)}
              <div class="bank-item-stem">${esc(it.kind === 'saq' ? d.title + ': ' + d.prompt : it.title)}</div>
              <div class="bank-item-actions">
                <button class="btn btn-secondary btn-sm" data-bank-toggle="${it.id}">${isOpen ? 'Hide Answer' : 'Reveal Answer'}</button>
                <button class="btn btn-ghost btn-sm" data-bank-practice-kind="${it.kind}" data-bank-practice-id="${it.id}">Practice This →</button>
              </div>
              ${revealHtml}
            </div>
          `;
        }).join('');

    return `
      <div class="bank-toolbar">
        <input type="search" id="bank-search-input" class="bank-search" placeholder="Search anatomy terms, past paper year (e.g. 2024-25, Midterm), or slide..." value="${esc(bankState.query)}" />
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
          <option value="highyield" ${bankState.source === 'highyield' ? 'selected' : ''}>High-Yield Final Pattern</option>
        </select>
      </div>
      <div class="bank-count">
        <span>Showing <strong>${filtered.length}</strong> question${filtered.length === 1 ? '' : 's'}</span>
        ${filtered.length > 0 ? `<button class="btn btn-primary btn-sm" id="btn-practice-filtered">Practice Filtered Set (${Math.min(filtered.length, 15)}) →</button>` : ''}
      </div>
      <div class="bank-list">${listHtml}</div>
    `;
  }

  function renderSaqStudio() {
    const filtered = saqUnitFilter === 'all'
      ? window.MEDU.saqs
      : window.MEDU.saqs.filter(s => s.unit === saqUnitFilter);
    if (activeSaqIdx >= filtered.length) activeSaqIdx = 0;
    const saq = filtered[activeSaqIdx];
    if (!saq) return '<div class="question-card"><p class="muted">No SAQs in this unit filter.</p></div>';

    const st = window.MEDUState.get();
    const saved = st.saqScores[saq.id];
    const unitOpts = ['<option value="all">All Units (16 SAQs)</option>']
      .concat(Object.keys(window.MEDU.units).sort().map(id => `<option value="${id}" ${saqUnitFilter === id ? 'selected' : ''}>Unit ${id}: ${window.MEDU.units[id].shortTitle}</option>`))
      .join('');

    return `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
        <select id="saq-unit-select" class="select-input">${unitOpts}</select>
        <span class="muted" style="font-size:0.86rem;">SAQ ${activeSaqIdx + 1} of ${filtered.length}${saved ? ` · Last score: ${saved.score}/${saved.max}` : ''}</span>
      </div>
      <div class="question-card">
        ${renderMetaBadges(saq, `Unit ${saq.unit} · SAQ (${saq.marks} marks)`)}
        <h2 style="margin-bottom:10px;">${esc(saq.title)}</h2>
        <div class="question-stem" style="font-weight:500;">${esc(saq.prompt)}</div>
        <textarea id="saq-input" class="saq-textarea" placeholder="Structure your answer clearly (bullet points, anatomical relations, clinical justification)..."></textarea>
        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px;">
          <button class="btn btn-primary btn-sm" id="btn-reveal-rubric">Reveal Grading Rubric &amp; Model Answer</button>
          <button class="btn btn-secondary btn-sm" id="btn-saq-prev" ${activeSaqIdx === 0 ? 'disabled' : ''}>Previous SAQ</button>
          <button class="btn btn-secondary btn-sm" id="btn-saq-next" ${activeSaqIdx >= filtered.length - 1 ? 'disabled' : ''}>Next SAQ</button>
        </div>
        <div id="saq-rubric-area" hidden>
          <div class="saq-rubric-box">
            <h3 style="margin-bottom:8px;">CUHK Grading Rubric (Accuracy · Understanding · Organization)</h3>
            <div class="rubric-checklist">
              ${saq.rubric.map((item, i) => `
                <label class="rubric-item">
                  <input type="checkbox" class="rubric-chk" data-pts="${item.pts}" id="rchk-${i}" />
                  <div><strong>${esc(item.criterion)} (${item.pts}m):</strong> ${esc(item.text)}</div>
                </label>
              `).join('')}
            </div>
            <div style="display:flex;align-items:center;justify-content:space-between;margin-top:12px;flex-wrap:wrap;gap:12px;">
              <div style="flex:1;max-width:260px;">
                <strong id="saq-live-score">Self-score: 0 / ${saq.marks}</strong>
                <div class="progress-track" style="margin-top:6px;"><div class="progress-fill" id="saq-score-bar" style="width:0%"></div></div>
              </div>
              <button class="btn btn-sage btn-sm" id="btn-save-saq" data-saq-id="${saq.id}" data-saq-max="${saq.marks}">Save Score &amp; Earn +25 XP</button>
            </div>
            <div class="model-answer">
              <strong>Model Answer:</strong>
              <p style="margin-top:6px;margin-bottom:0;">${esc(saq.modelAnswer)}</p>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function advanceItem() {
    session.answered = false;
    session.selectedOpt = null;
    session.pathwayPicked = [];
    session.pathwayResult = null;
    session.saqRevealed = false;
    session.saqChecked = {};
    session.idx++;
    if (session.idx >= session.queue.length) {
      session.completed = true;
    }
    render(document.getElementById('main-content'));
  }

  function render(container, opts) {
    if (opts) {
      if (opts.tab) subTab = opts.tab;
      if (opts.startSession || opts.customMcqIds || opts.unit) {
        startCustomSession(opts);
      }
    }

    let bodyHtml = '';
    if (subTab === 'builder') {
      bodyHtml = session ? renderActiveSession() : renderBuilder();
    } else if (subTab === 'bank') {
      bodyHtml = renderBankBrowser();
    } else if (subTab === 'saq') {
      bodyHtml = renderSaqStudio();
    }

    container.innerHTML = `<div class="practice-shell">${renderSubTabs()}${bodyHtml}</div>`;
    bindEvents(container);
  }

  function bindEvents(container) {
    // Sub-tab switch
    container.querySelectorAll('[data-prac-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        subTab = btn.dataset.pracTab;
        if (subTab !== 'builder') session = null;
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

    // Builder events
    container.querySelectorAll('[data-toggle-type]').forEach(btn => {
      btn.addEventListener('click', () => {
        const t = btn.dataset.toggleType;
        builder.types[t] = !builder.types[t];
        render(container);
      });
    });
    const bScope = container.querySelector('#builder-scope');
    if (bScope) bScope.addEventListener('change', () => { builder.scope = bScope.value; render(container); });
    const bSource = container.querySelector('#builder-source');
    if (bSource) bSource.addEventListener('change', () => { builder.source = bSource.value; render(container); });
    const bCount = container.querySelector('#builder-count');
    if (bCount) bCount.addEventListener('change', () => { builder.count = parseInt(bCount.value, 10); render(container); });
    const launchBtn = container.querySelector('#btn-launch-custom');
    if (launchBtn) launchBtn.addEventListener('click', () => { startCustomSession(); render(container); });

    // Session navigation
    const backBtn = container.querySelector('#btn-back-builder');
    if (backBtn) backBtn.addEventListener('click', () => { session = null; render(container); });
    const againBtn = container.querySelector('#btn-new-same-session');
    if (againBtn) againBtn.addEventListener('click', () => { startCustomSession(); render(container); });

    // Active session MCQ
    container.querySelectorAll('[data-opt]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (!session || session.answered) return;
        const idx = parseInt(btn.dataset.opt, 10);
        const q = session.queue[session.idx].data;
        session.answered = true;
        session.selectedOpt = idx;
        const ok = idx === q.answer;
        if (ok) {
          session.combo++;
          const gain = 10 + (session.combo >= 3 ? 5 : 0);
          session.xpEarned += gain;
          window.MEDUState.awardXP(gain);
          window.MEDUState.playTone('good');
        } else {
          session.combo = 0;
          session.hadMistake = true;
          window.MEDUState.recordMistake(q.id);
          window.MEDUState.playTone('bad');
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
        if (rating >= 3) window.MEDUState.clearMistake(q.id);
        advanceItem();
      });
    });

    // Active session Pathway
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
          window.MEDUState.playTone('good');
        } else {
          session.combo = 0;
          session.hadMistake = true;
          window.MEDUState.playTone('bad');
        }
        window.MEDUApp.updateHud();
        render(container);
      });
    }

    // Active session Match Pairs
    container.querySelectorAll('[data-match-left]').forEach(btn => {
      btn.addEventListener('click', () => {
        const m = session.queue[session.idx];
        m.selectedLeft = parseInt(btn.dataset.matchLeft, 10);
        render(container);
      });
    });
    container.querySelectorAll('[data-match-right]').forEach(btn => {
      btn.addEventListener('click', () => {
        const m = session.queue[session.idx];
        if (m.selectedLeft === null) return;
        const rIdx = parseInt(btn.dataset.matchRight, 10);
        if (rIdx === m.selectedLeft) {
          m.matched[rIdx] = true;
          m.selectedLeft = null;
          window.MEDUState.playTone('good');
          if (Object.keys(m.matched).length === m.pairs.length) {
            session.xpEarned += 15;
            window.MEDUState.awardXP(15);
            window.MEDUApp.updateHud();
          }
          render(container);
        } else {
          btn.classList.add('is-wrong');
          window.MEDUState.playTone('bad');
          setTimeout(() => { m.selectedLeft = null; render(container); }, 320);
        }
      });
    });

    // Inline SAQ inside session
    const inlineSaqRev = container.querySelector('#btn-inline-saq-reveal');
    if (inlineSaqRev) inlineSaqRev.addEventListener('click', () => { session.saqRevealed = true; render(container); });
    container.querySelectorAll('.inline-saq-chk').forEach(chk => {
      chk.addEventListener('change', () => {
        session.saqChecked[chk.dataset.ridx] = chk.checked;
        const saq = session.queue[session.idx].data;
        const score = saq.rubric.reduce((sum, r, i) => sum + (session.saqChecked[i] ? r.pts : 0), 0);
        window.MEDUState.saveSaqScore(saq.id, score, saq.marks);
        render(container);
      });
    });

    const nextBtn = container.querySelector('#btn-next-item');
    if (nextBtn) nextBtn.addEventListener('click', advanceItem);

    // Question Bank Browser events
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

    container.querySelectorAll('[data-bank-toggle]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.bankToggle;
        bankState.expanded[id] = !bankState.expanded[id];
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
          startCustomSession({ singleItem: { type: kind, data: obj } });
          render(container);
        }
      });
    });
    const pracFilt = container.querySelector('#btn-practice-filtered');
    if (pracFilt) {
      pracFilt.addEventListener('click', () => {
        const filtered = filterBankItems().slice(0, 15);
        subTab = 'builder';
        session = {
          queue: filtered.map(it => ({ type: it.kind, data: it.data })),
          idx: 0, xpEarned: 0, combo: 0, hadMistake: false,
          answered: false, selectedOpt: null, pathwayPicked: [], pathwayResult: null,
          saqRevealed: false, saqChecked: {}, completed: false
        };
        render(container);
      });
    }

    // SAQ Studio events
    const saqSel = container.querySelector('#saq-unit-select');
    if (saqSel) saqSel.addEventListener('change', () => { saqUnitFilter = saqSel.value; activeSaqIdx = 0; render(container); });
    const revBtn = container.querySelector('#btn-reveal-rubric');
    if (revBtn) revBtn.addEventListener('click', () => {
      const area = container.querySelector('#saq-rubric-area');
      if (area) area.hidden = false;
      revBtn.disabled = true;
    });
    const prevS = container.querySelector('#btn-saq-prev');
    if (prevS) prevS.addEventListener('click', () => { activeSaqIdx = Math.max(0, activeSaqIdx - 1); render(container); });
    const nextS = container.querySelector('#btn-saq-next');
    if (nextS) nextS.addEventListener('click', () => { activeSaqIdx++; render(container); });

    const chks = container.querySelectorAll('.rubric-chk');
    chks.forEach(c => {
      c.addEventListener('change', () => {
        let sum = 0;
        chks.forEach(x => { if (x.checked) sum += parseInt(x.dataset.pts, 10); });
        const scoreEl = container.querySelector('#saq-live-score');
        const saveBtn = container.querySelector('#btn-save-saq');
        const maxPts = saveBtn ? parseInt(saveBtn.dataset.saqMax, 10) : 10;
        if (scoreEl) scoreEl.textContent = `Self-score: ${sum} / ${maxPts}`;
        const bar = container.querySelector('#saq-score-bar');
        if (bar) bar.style.width = `${Math.round((sum / Math.max(1, maxPts)) * 100)}%`;
      });
    });

    const saveSaq = container.querySelector('#btn-save-saq');
    if (saveSaq) {
      saveSaq.addEventListener('click', () => {
        let sum = 0;
        chks.forEach(x => { if (x.checked) sum += parseInt(x.dataset.pts, 10); });
        const maxPts = parseInt(saveSaq.dataset.saqMax, 10);
        window.MEDUState.saveSaqScore(saveSaq.dataset.saqId, sum, maxPts);
        window.MEDUState.awardXP(25);
        window.MEDUState.playTone('good');
        window.MEDUApp.updateHud();
        saveSaq.textContent = `Saved (${sum}/${maxPts}) ✓`;
        saveSaq.disabled = true;
      });
    }
  }

  return { render, startCustomSession, renderMetaBadges };
})();
