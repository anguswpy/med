// UGEA1881 Practice Engine: past-paper and mock MCQs
import { MCQS } from '../data/practice.js';
import { LECTURES } from '../data/lectures.js';
import { createDeck, isForeignKey, filterToggleHtml, takeStatus } from '../../shared/js/practice-deck.js';

let keyHandler = null;
export function cleanupPracticeView() {
  if (keyHandler) { document.removeEventListener('keydown', keyHandler); keyHandler = null; }
}

export function renderPracticeView(container, { store, topicFilter = 'all', onHudUpdate }) {
  cleanupPracticeView();
  const selTopics = new Set(topicFilter !== 'all' ? [topicFilter] : LECTURES.map(l => l.id));
  const selSources = new Set(['pp', 'mock']);
  const selStatus = new Set(takeStatus());
  let shuffled = false;
  let index = 0;
  let scoreCorrect = 0;
  let scoreTotal = 0;
  let streak = 0;
  const answered = new Map();
  let deck = [];

  const deckFor = createDeck(() => {
    const mIds = new Set(store.getMistakeIds());
    const dIds = new Set(store.getDueIds(MCQS.map(q => q.id)));
    let list = MCQS.filter(q =>
      selTopics.has(q.topicId) &&
      ((selSources.has('pp') && q.pastPaper) || (selSources.has('mock') && !q.pastPaper))
    );
    if (selStatus.size > 0) {
      list = list.filter(q =>
        (selStatus.has('mistakes') && mIds.has(q.id)) ||
        (selStatus.has('due') && dIds.has(q.id)) ||
        (selStatus.has('unseen') && !store.state.cards[q.id])
      );
    }
    return list;
  });

  function answer(optIdx) {
    const q = deck[index];
    if (!q || answered.has(q.id)) return;
    answered.set(q.id, optIdx);
    const ok = optIdx === q.ans;
    scoreTotal += 1;
    if (ok) { scoreCorrect += 1; streak += 1; } else streak = 0;
    store.reviewCard(q.id, ok ? 3 : 1);
    onHudUpdate?.();
    render();
  }

  function bindKeys() {
    cleanupPracticeView();
    keyHandler = (e) => {
      if (isForeignKey(e) || !deck.length) return;
      const map = { '1': 0, '2': 1, '3': 2, '4': 3, '5': 4, a: 0, b: 1, c: 2, d: 3, e: 4 };
      const k = e.key.toLowerCase();
      if (map[k] !== undefined && !answered.has(deck[index].id)) { e.preventDefault(); answer(map[k]); }
      else if (e.key === 'Enter' || e.key === 'ArrowRight') { e.preventDefault(); index = (index + 1) % deck.length; render(); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); index = (index - 1 + deck.length) % deck.length; render(); }
    };
    document.addEventListener('keydown', keyHandler);
  }

  function render() {
    deck = deckFor([selTopics, selSources, selStatus], shuffled);
    if (index >= deck.length) index = 0;
    const q = deck[index];
    const picked = q ? answered.get(q.id) : undefined;
    const isAns = picked !== undefined;
    const ppCount = MCQS.filter(x => x.pastPaper).length;
    const mockCount = MCQS.length - ppCount;
    const mCount = store.getMistakeIds().filter(id => MCQS.some(x => x.id === id)).length;
    const dCount = store.getDueIds(MCQS.map(x => x.id)).length;
    const uCount = MCQS.filter(x => !store.state.cards[x.id]).length;

    container.innerHTML = `
      <div class="practice-wrap">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:8px;margin-bottom:14px">
          <h1 class="display" style="margin:0;font-size:1.75rem">UGEA1881 Practice</h1>
          <span class="mono" style="font-size:.74rem;color:var(--ink-muted)">${ppCount} Verified Past-Paper MCQs + ${mockCount} Mocks</span>
        </div>
        ${filterToggleHtml(deck.length, `${scoreCorrect}/${scoreTotal}`, { store, items: MCQS, now: deck[index], topicOf: q => q.topicId, topics: LECTURES, href: id => `#lecture/${id}` })}
        <div class="builder-panel" style="margin-bottom:14px;padding:14px 16px;border-radius:12px;border:1px solid var(--border-rule);background:var(--bg-sheet)">
          <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:8px">
            <span class="mono" style="font-size:.7rem;color:var(--ink-muted);min-width:64px">CHAPTER</span>
            ${LECTURES.map(l => `<button class="ch-pill ${selTopics.has(l.id) ? 'is-active' : ''}" data-ftop="${l.id}" style="padding:3px 9px;font-size:.74rem">${l.num}</button>`).join('')}
            <button class="btn btn-sm btn-ghost" id="f-all-on">All</button>
            <button class="btn btn-sm btn-ghost" id="f-all-off">None</button>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:8px">
            <span class="mono" style="font-size:.7rem;color:var(--ink-muted);min-width:64px">SOURCE</span>
            <button class="ch-pill ${selSources.has('pp') ? 'is-active' : ''}" data-fsrc="pp" style="padding:3px 10px;font-size:.74rem">Past Paper (${ppCount})</button>
            <button class="ch-pill ${selSources.has('mock') ? 'is-active' : ''}" data-fsrc="mock" style="padding:3px 10px;font-size:.74rem">Mock (${mockCount})</button>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center">
            <span class="mono" style="font-size:.7rem;color:var(--ink-muted);min-width:64px">STATUS</span>
            <button class="ch-pill ${selStatus.has('mistakes') ? 'is-active' : ''}" data-fst="mistakes" style="padding:3px 10px;font-size:.74rem">Mistakes (${mCount})</button>
            <button class="ch-pill ${selStatus.has('due') ? 'is-active' : ''}" data-fst="due" style="padding:3px 10px;font-size:.74rem">Due (${dCount})</button>
            <button class="ch-pill ${selStatus.has('unseen') ? 'is-active' : ''}" data-fst="unseen" style="padding:3px 10px;font-size:.74rem">Unseen (${uCount})</button>
            <button class="btn btn-sm btn-secondary" id="f-shuffle" style="margin-left:auto">${shuffled ? 'Shuffled ✓' : 'Shuffle'}</button>
          </div>
        </div>
        <div class="mono" style="display:flex;flex-wrap:wrap;gap:14px;font-size:.78rem;color:var(--ink-secondary);margin-bottom:14px">
          <span>Matching: <strong>${deck.length}</strong></span>
          <span>Score: <strong>${scoreCorrect}/${scoreTotal}</strong></span>
          <span>Streak: <strong>${streak}</strong></span>
          <span style="margin-left:auto;color:var(--ink-muted)">Keys: 1–5 / Enter</span>
        </div>
        ${q ? `
          <article class="tcm-panel">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
              <div style="display:flex;gap:6px;align-items:center">
                <span class="mono" style="font-size:.76rem;font-weight:600;color:var(--accent-ink)">Q${index + 1} / ${deck.length}</span>
                <span class="pill">${q.topicId.replace('L', '').padStart(2, '0')}</span>
                <span class="pill ${q.pastPaper ? 'pill-ochre' : 'pill-accent'}">${q.source}</span>
              </div>
            </div>
            <h2 class="display" style="margin:0;font-size:1.18rem;line-height:1.45">${q.q}</h2>
            <div style="display:grid;gap:8px">
              ${q.options.map((o, i) => {
                let cls = 'mcq-opt';
                if (isAns) {
                  if (i === q.ans) cls += ' is-correct';
                  else if (i === picked) cls += ' is-wrong';
                }
                return `<button type="button" class="${cls}" data-opt="${i}" ${isAns ? 'disabled' : ''}><span class="mono" style="font-weight:700;opacity:.7">${String.fromCharCode(65 + i)}.</span><span>${o}</span></button>`;
              }).join('')}
            </div>
            ${isAns ? `<div class="tcm-callout" style="border-left-color:${picked === q.ans ? 'var(--sage)' : 'var(--crimson)'};background:${picked === q.ans ? 'var(--sage-soft)' : 'var(--crimson-soft)'}"><strong>${picked === q.ans ? '✓ Correct' : `✗ Answer: ${String.fromCharCode(65 + q.ans)}`}</strong> — ${q.explain}</div>` : ''}
            <div style="display:flex;justify-content:space-between;padding-top:8px;border-top:1px solid var(--border-rule)">
              <button class="btn btn-sm btn-secondary" id="q-prev">← Prev</button>
              <button class="btn btn-sm btn-primary" id="q-next">${index < deck.length - 1 ? 'Next →' : 'Restart'}</button>
            </div>
          </article>
        ` : `<div class="tcm-panel" style="text-align:center;color:var(--ink-muted)">No questions match these filters.</div>`}
      </div>
    `;

    container.querySelectorAll('[data-ftop]').forEach(b => b.addEventListener('click', () => {
      const id = b.dataset.ftop;
      if (selTopics.has(id)) selTopics.delete(id); else selTopics.add(id);
      index = 0; render();
    }));
    container.querySelector('#f-all-on').addEventListener('click', () => { LECTURES.forEach(l => selTopics.add(l.id)); index = 0; render(); });
    container.querySelector('#f-all-off').addEventListener('click', () => { selTopics.clear(); index = 0; render(); });
    container.querySelectorAll('[data-fsrc]').forEach(b => b.addEventListener('click', () => {
      const s = b.dataset.fsrc;
      if (selSources.has(s)) selSources.delete(s); else selSources.add(s);
      index = 0; render();
    }));
    container.querySelectorAll('[data-fst]').forEach(b => b.addEventListener('click', () => {
      const s = b.dataset.fst;
      if (selStatus.has(s)) selStatus.delete(s); else selStatus.add(s);
      index = 0; render();
    }));
    container.querySelector('#f-shuffle').addEventListener('click', () => { shuffled = !shuffled; index = 0; render(); });
    container.querySelectorAll('[data-opt]').forEach(b => b.addEventListener('click', () => answer(Number(b.dataset.opt))));
    container.querySelector('#q-prev')?.addEventListener('click', () => { index = (index - 1 + deck.length) % deck.length; render(); });
    container.querySelector('#q-next')?.addEventListener('click', () => { index = (index + 1) % deck.length; render(); });
    bindKeys();
  }

  render();
}
