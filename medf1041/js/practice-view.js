// MEDF1041 Practice View: 136 MCQs (with 25/26 Exam Blueprint) + 38 3D-Flip Flashcards
import { createDeck, isForeignKey, filterToggleHtml, takeStatus } from '../../shared/js/practice-deck.js';
import { MCQS, EXAM_BLUEPRINT } from '../data/mcqs.js';
import { FLASHCARDS } from '../data/flashcards.js';
import { MODULES } from '../data/modules.js';

let keyHandler = null;

export function cleanupPracticeView() {
  if (keyHandler) {
    document.removeEventListener('keydown', keyHandler);
    keyHandler = null;
  }
}

export function renderPracticeView(container, { store, mode = 'mcq', topicFilter = 'all', onHudUpdate, onModeChange }) {
  cleanupPracticeView();

  let subMode = mode === 'cards' ? 'cards' : 'mcq';

  // MCQ state
  const selChapters = new Set(topicFilter !== 'all' ? [topicFilter] : MODULES.map(m => m.id));
  const selTypes = new Set(['pp', 'hot', 'edge']);
  const selStatus = new Set(takeStatus());
  let shuffled = false;
  let mcqIndex = 0;
  let scoreCorrect = 0;
  let scoreTotal = 0;
  let streak = 0;
  const answeredMap = new Map();
  let flaggedSet = new Set(store.state.medf1041Flags || []);
  let currentDeck = [];

  // Flashcard state
  let fcFilter = topicFilter !== 'all' ? topicFilter : 'ALL';
  let fcQueue = [];
  let fcIndex = 0;
  let fcFlipped = false;

  function saveFlags() {
    store.state.medf1041Flags = [...flaggedSet];
    store.save();
  }

  const deckFor = createDeck(() => {
    const mIds = new Set(store.getMistakeIds());
    const dIds = new Set(store.getDueIds(MCQS.map(q => q.id)));
    let list = MCQS.filter(q => selChapters.has(q.lecture) && selTypes.has(q.type));
    if (selStatus.size > 0) {
      list = list.filter(q => {
        if (selStatus.has('mistakes') && mIds.has(q.id)) return true;
        if (selStatus.has('due') && dIds.has(q.id)) return true;
        if (selStatus.has('unseen') && !store.state.cards[q.id]) return true;
        if (selStatus.has('flagged') && flaggedSet.has(q.id)) return true;
        return false;
      });
    }
    return list;
  });

  function buildMcqDeck() {
    currentDeck = deckFor([selChapters, selTypes, selStatus], shuffled);
    if (mcqIndex >= currentDeck.length) mcqIndex = 0;
  }

  function buildFcQueue() {
    fcQueue = fcFilter === 'ALL' ? [...FLASHCARDS] : FLASHCARDS.filter(c => c.lecture === fcFilter);
    fcIndex = 0;
    fcFlipped = false;
  }

  function answerMcq(optIdx) {
    const q = currentDeck[mcqIndex];
    if (!q || answeredMap.has(q.id)) return;
    answeredMap.set(q.id, optIdx);
    const ok = optIdx === q.ans;
    scoreTotal += 1;
    if (ok) { scoreCorrect += 1; streak += 1; } else { streak = 0; }
    store.reviewCard(q.id, ok ? 3 : 1);
    onHudUpdate?.();
    render();
  }

  function bindKeys() {
    cleanupPracticeView();
    keyHandler = (e) => {
      if (isForeignKey(e)) return;
      if (subMode === 'mcq' && currentDeck.length) {
        const k = e.key.toLowerCase();
        const map = { '1': 0, '2': 1, '3': 2, '4': 3, '5': 4, a: 0, b: 1, c: 2, d: 3, e: 4 };
        if (map[k] !== undefined) {
          const q = currentDeck[mcqIndex];
          if (q && map[k] < q.options.length && !answeredMap.has(q.id)) {
            e.preventDefault();
            answerMcq(map[k]);
          }
        } else if (e.key === 'Enter' || e.key === 'ArrowRight') {
          e.preventDefault();
          mcqIndex = (mcqIndex + 1) % currentDeck.length;
          render();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          mcqIndex = (mcqIndex - 1 + currentDeck.length) % currentDeck.length;
          render();
        }
      } else if (subMode === 'cards' && fcQueue.length && e.code === 'Space') {
        e.preventDefault();
        fcFlipped = !fcFlipped;
        container.querySelector('#fc-inner')?.classList.toggle('is-flipped', fcFlipped);
      }
    };
    document.addEventListener('keydown', keyHandler);
  }

  function renderSwitcher() {
    return `
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:16px">
        <h1 class="display" style="margin:0;font-size:1.75rem">MEDF1041 Practice</h1>
        <div class="ip-seg" role="tablist" aria-label="Practice Mode">
          <button class="ip-seg-btn ${subMode === 'mcq' ? 'is-active' : ''}" data-sm="mcq">MCQ Bank (${MCQS.length})</button>
          <button class="ip-seg-btn ${subMode === 'cards' ? 'is-active' : ''}" data-sm="cards">Flashcards (${FLASHCARDS.length})</button>
        </div>
      </div>
    `;
  }

  function renderMcq() {
    buildMcqDeck();
    const q = currentDeck[mcqIndex];
    const chosen = q ? answeredMap.get(q.id) : undefined;
    const isAnswered = chosen !== undefined;
    const mCount = store.getMistakeIds().filter(id => MCQS.some(x => x.id === id)).length;
    const dCount = store.getDueIds(MCQS.map(x => x.id)).length;
    const uCount = MCQS.filter(x => !store.state.cards[x.id]).length;

    const blueprintHtml = `
      <details class="ip-blueprint">
        <summary>
          <span>25/26 Exam Weighting Blueprint (40 MCQs · 60 min)</span>
          <span class="mono" style="font-size:.72rem;color:var(--ink-muted)">Expand ▾</span>
        </summary>
        <div class="ip-bp-body">
          ${EXAM_BLUEPRINT.map(b => `
            <div class="ip-bp-row">
              <span style="color:var(--ink-secondary)">${b.label}</span>
              <div class="ip-bp-track"><div class="ip-bp-fill" style="width:${Math.min(100, b.pct * 3.2)}%"></div></div>
              <span class="mono" style="text-align:right;color:var(--ink-primary);font-weight:600">${b.pct}%</span>
            </div>
          `).join('')}
        </div>
      </details>
    `;

    const filtersHtml = `
      ${filterToggleHtml(currentDeck.length, `${scoreCorrect}/${scoreTotal}`, { store, items: MCQS, now: subMode === 'mcq' ? currentDeck[mcqIndex] : null, topicOf: q => q.lecture, topics: MODULES, href: id => `#lecture/${id}` })}
      <div class="builder-panel" style="margin-bottom:14px;padding:14px 16px;border-radius:12px;border:1px solid var(--border-rule);background:var(--bg-sheet)">
        <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:8px">
          <span class="mono" style="font-size:.7rem;color:var(--ink-muted);min-width:64px">CHAPTER</span>
          ${MODULES.map(m => `<button class="ch-pill ${selChapters.has(m.id) ? 'is-active' : ''}" data-fch="${m.id}" style="padding:3px 9px;font-size:.74rem">${m.num}</button>`).join('')}
          <button class="btn btn-sm btn-ghost" id="f-ch-all" style="font-size:.72rem">All</button>
          <button class="btn btn-sm btn-ghost" id="f-ch-none" style="font-size:.72rem">None</button>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:8px">
          <span class="mono" style="font-size:.7rem;color:var(--ink-muted);min-width:64px">TYPE</span>
          <button class="ch-pill ${selTypes.has('pp') ? 'is-active' : ''}" data-ftype="pp" style="padding:3px 10px;font-size:.74rem">25/26 Past Paper (${MCQS.filter(x => x.type === 'pp').length})</button>
          <button class="ch-pill ${selTypes.has('hot') ? 'is-active' : ''}" data-ftype="hot" style="padding:3px 10px;font-size:.74rem">Hot &amp; Likely Mock (${MCQS.filter(x => x.type === 'hot').length})</button>
          <button class="ch-pill ${selTypes.has('edge') ? 'is-active' : ''}" data-ftype="edge" style="padding:3px 10px;font-size:.74rem">Extended Edge (${MCQS.filter(x => x.type === 'edge').length})</button>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center">
          <span class="mono" style="font-size:.7rem;color:var(--ink-muted);min-width:64px">STATUS</span>
          <button class="ch-pill ${selStatus.has('mistakes') ? 'is-active' : ''}" data-fst="mistakes" style="padding:3px 10px;font-size:.74rem">Mistakes (${mCount})</button>
          <button class="ch-pill ${selStatus.has('due') ? 'is-active' : ''}" data-fst="due" style="padding:3px 10px;font-size:.74rem">Due (${dCount})</button>
          <button class="ch-pill ${selStatus.has('unseen') ? 'is-active' : ''}" data-fst="unseen" style="padding:3px 10px;font-size:.74rem">Unseen (${uCount})</button>
          <button class="ch-pill ${selStatus.has('flagged') ? 'is-active' : ''}" data-fst="flagged" style="padding:3px 10px;font-size:.74rem">Flagged (${flaggedSet.size})</button>
          <button class="btn btn-sm btn-secondary" id="f-shuffle" style="margin-left:auto">${shuffled ? 'Shuffled ✓' : 'Shuffle'}</button>
        </div>
      </div>
      <div class="mono" style="display:flex;flex-wrap:wrap;gap:14px;font-size:.78rem;color:var(--ink-secondary);margin-bottom:14px">
        <span>Matching: <strong>${currentDeck.length}</strong></span>
        <span>Score: <strong>${scoreCorrect}/${scoreTotal}</strong></span>
        <span>Streak: <strong>${streak}</strong></span>
        <span style="margin-left:auto;color:var(--ink-muted)">Keys: 1–5 / Enter</span>
      </div>
    `;

    let cardHtml = '';
    if (!q) {
      cardHtml = `<div class="ip-panel" style="text-align:center;color:var(--ink-muted)">No questions match these filters. Turn on at least one chapter and type above.</div>`;
    } else {
      const isFlagged = flaggedSet.has(q.id);
      const badgeCls = q.type === 'pp' ? 'pill-ochre' : q.type === 'hot' ? 'pill-accent' : 'pill-sage';
      cardHtml = `
        <article class="ip-panel">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px">
            <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center">
              <span class="mono" style="font-size:.76rem;font-weight:600;color:var(--accent-ink)">Q${mcqIndex + 1} / ${currentDeck.length}</span>
              <span class="pill">${q.lecture.replace('L', '').padStart(2, '0')}</span>
              <span class="pill ${badgeCls}">${q.source}</span>
            </div>
            <button class="btn btn-sm ${isFlagged ? 'btn-primary' : 'btn-secondary'}" id="btn-flag-q">${isFlagged ? 'Flagged ★' : 'Flag'}</button>
          </div>
          <h2 class="display" style="margin:0;font-size:1.22rem;line-height:1.42">${q.q}</h2>
          <div style="display:grid;gap:8px">
            ${q.options.map((opt, idx) => {
              let cls = 'mcq-opt';
              if (isAnswered) {
                if (idx === q.ans) cls += ' is-correct';
                else if (idx === chosen) cls += ' is-wrong';
              }
              return `<button type="button" class="${cls}" data-opt="${idx}" ${isAnswered ? 'disabled' : ''}><span class="mono" style="font-weight:700;opacity:.7">${String.fromCharCode(65 + idx)}.</span><span>${opt}</span></button>`;
            }).join('')}
          </div>
          ${isAnswered ? `
            <div class="ip-core-bar" style="margin:0;border-left-color:${chosen === q.ans ? 'var(--sage)' : 'var(--crimson)'};background:${chosen === q.ans ? 'var(--sage-soft)' : 'var(--crimson-soft)'}">
              <div style="font-weight:700;margin-bottom:4px">${chosen === q.ans ? '✓ Correct' : `✗ Answer: ${String.fromCharCode(65 + q.ans)}`}</div>
              <div style="font-weight:600;margin-bottom:3px">${q.takeaway || ''}</div>
              <div style="font-size:.86rem;color:var(--ink-secondary)">${q.why || ''}</div>
            </div>
          ` : ''}
          <div style="display:flex;justify-content:space-between;align-items:center;padding-top:8px;border-top:1px solid var(--border-rule)">
            <button class="btn btn-sm btn-secondary" id="q-prev">← Prev</button>
            <div style="display:flex;gap:8px">
              ${isAnswered ? `<button class="btn btn-sm btn-secondary" id="q-clear">Clear</button>` : ''}
              <button class="btn btn-sm btn-primary" id="q-next">${mcqIndex < currentDeck.length - 1 ? 'Next Question →' : 'Restart Set'}</button>
            </div>
          </div>
        </article>
      `;
    }

    container.innerHTML = `<div class="practice-wrap">${renderSwitcher()}${blueprintHtml}${filtersHtml}${cardHtml}</div>`;

    container.querySelectorAll('[data-fch]').forEach(b => b.addEventListener('click', () => {
      const id = b.dataset.fch;
      if (selChapters.has(id)) selChapters.delete(id); else selChapters.add(id);
      mcqIndex = 0; render();
    }));
    container.querySelector('#f-ch-all')?.addEventListener('click', () => { MODULES.forEach(m => selChapters.add(m.id)); mcqIndex = 0; render(); });
    container.querySelector('#f-ch-none')?.addEventListener('click', () => { selChapters.clear(); mcqIndex = 0; render(); });
    container.querySelectorAll('[data-ftype]').forEach(b => b.addEventListener('click', () => {
      const t = b.dataset.ftype;
      if (selTypes.has(t)) selTypes.delete(t); else selTypes.add(t);
      mcqIndex = 0; render();
    }));
    container.querySelectorAll('[data-fst]').forEach(b => b.addEventListener('click', () => {
      const s = b.dataset.fst;
      if (selStatus.has(s)) selStatus.delete(s); else selStatus.add(s);
      mcqIndex = 0; render();
    }));
    container.querySelector('#f-shuffle')?.addEventListener('click', () => { shuffled = !shuffled; mcqIndex = 0; render(); });
    container.querySelectorAll('[data-opt]').forEach(b => b.addEventListener('click', () => answerMcq(Number(b.dataset.opt))));
    container.querySelector('#btn-flag-q')?.addEventListener('click', () => {
      if (!q) return;
      if (flaggedSet.has(q.id)) flaggedSet.delete(q.id); else flaggedSet.add(q.id);
      saveFlags(); render();
    });
    container.querySelector('#q-prev')?.addEventListener('click', () => { mcqIndex = (mcqIndex - 1 + currentDeck.length) % currentDeck.length; render(); });
    container.querySelector('#q-next')?.addEventListener('click', () => { mcqIndex = (mcqIndex + 1) % currentDeck.length; render(); });
    container.querySelector('#q-clear')?.addEventListener('click', () => { if (q) answeredMap.delete(q.id); render(); });
  }

  function renderCards() {
    if (!fcQueue.length) buildFcQueue();
    const card = fcQueue[fcIndex];
    const masteredCount = FLASHCARDS.filter(c => (store.state.cards[c.id]?.s || 0) >= 3).length;
    const isMastered = card && (store.state.cards[card.id]?.s || 0) >= 3;

    container.innerHTML = `
      <div class="practice-wrap">
        ${renderSwitcher()}
        <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:16px">
          <button class="ch-pill ${fcFilter === 'ALL' ? 'is-active' : ''}" data-ff="ALL" style="padding:4px 10px;font-size:.75rem">All (${FLASHCARDS.length})</button>
          ${MODULES.map(m => `<button class="ch-pill ${fcFilter === m.id ? 'is-active' : ''}" data-ff="${m.id}" style="padding:4px 10px;font-size:.75rem">${m.num}</button>`).join('')}
          <span class="mono" style="margin-left:auto;font-size:.78rem;color:var(--ink-secondary)">Mastered: <strong>${masteredCount}/${FLASHCARDS.length}</strong></span>
        </div>
        ${card ? `
          <div class="fc-wrap">
            <div class="mono" style="display:flex;justify-content:space-between;font-size:.76rem;color:var(--ink-muted);margin-bottom:10px">
              <span>Card ${fcIndex + 1} / ${fcQueue.length} · ${card.lecture.replace('L', '').padStart(2, '0')}</span>
              <span>${isMastered ? '★ Mastered' : 'Click card or press Space to flip'}</span>
            </div>
            <div class="fc-perspective" id="fc-trigger">
              <div class="fc-inner ${fcFlipped ? 'is-flipped' : ''}" id="fc-inner">
                <div class="fc-face">
                  <span class="pill pill-accent">Prompt</span>
                  <h2 class="fc-prompt">${card.front}</h2>
                </div>
                <div class="fc-face fc-back">
                  <span class="pill pill-sage">Answer</span>
                  <p class="fc-answer">${card.back}</p>
                </div>
              </div>
            </div>
            <div style="display:flex;justify-content:center;gap:12px;margin-top:18px">
              <button class="btn btn-secondary" id="fc-again">↺ Review Again</button>
              <button class="btn btn-primary" id="fc-gotit">✓ Got It</button>
            </div>
          </div>
        ` : `<div class="ip-panel" style="text-align:center;color:var(--ink-muted)">No flashcards in this chapter.</div>`}
      </div>
    `;

    container.querySelectorAll('[data-ff]').forEach(b => b.addEventListener('click', () => {
      fcFilter = b.dataset.ff;
      buildFcQueue();
      render();
    }));
    container.querySelector('#fc-trigger')?.addEventListener('click', () => {
      fcFlipped = !fcFlipped;
      container.querySelector('#fc-inner')?.classList.toggle('is-flipped', fcFlipped);
    });
    container.querySelector('#fc-again')?.addEventListener('click', () => {
      if (!card) return;
      store.reviewCard(card.id, 1);
      onHudUpdate?.();
      const cur = fcQueue.splice(fcIndex, 1)[0];
      fcQueue.splice(Math.min(fcQueue.length, fcIndex + 3), 0, cur);
      if (fcIndex >= fcQueue.length) fcIndex = 0;
      fcFlipped = false;
      render();
    });
    container.querySelector('#fc-gotit')?.addEventListener('click', () => {
      if (!card) return;
      store.reviewCard(card.id, 3);
      onHudUpdate?.();
      fcIndex = (fcIndex + 1) % fcQueue.length;
      fcFlipped = false;
      render();
    });
  }

  function render() {
    if (subMode === 'mcq') renderMcq();
    else renderCards();

    container.querySelectorAll('[data-sm]').forEach(b => b.addEventListener('click', () => {
      const next = b.dataset.sm;
      if (next === subMode) return;
      subMode = next;
      onModeChange?.(subMode);
      window.scrollTo({ top: 0, behavior: 'auto' });
      render();
    }));
    bindKeys();
  }

  render();
}
