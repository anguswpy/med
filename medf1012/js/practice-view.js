// MEDF1012 Practice Engine: Multi-Select Builder (MCQ + SAQ + Past Paper / Mock + Flag + Keyboard + FSRS)
import { questionSwitch } from '../../shared/js/terms.js';
import { MCQS } from '../data/mcqs.js';
import { SAQS } from '../data/saqs.js';
import { LECTURES } from '../data/lectures-index.js';
import { formatSaqPrompt, formatSaqAnswer } from '../../shared/js/format.js';
import { createDeck, isForeignKey, recordAnswer, filterToggleHtml, takeStatus } from '../../shared/js/practice-deck.js';

const ALL_ITEMS = [
  ...MCQS.map(q => ({ ...q, qType: 'MCQ', isPP: Boolean(q.pastPaper), isMock: !q.pastPaper })),
  ...SAQS.map(s => ({ ...s, qType: 'SAQ', isPP: Boolean(s.pastPaper), isMock: !s.pastPaper }))
];

let keyHandler = null;
export function cleanupPracticeView() {
  if (keyHandler) { document.removeEventListener('keydown', keyHandler); keyHandler = null; }
}

export function renderPracticeView(container, { store, mode = 'all', topicFilter = 'all', onHudUpdate }) {
  cleanupPracticeView();
  const selTopics = new Set(topicFilter !== 'all' ? [topicFilter] : LECTURES.map(l => l.id));
  const selTypes = new Set(mode === 'saq' ? ['SAQ'] : mode === 'mcq' ? ['MCQ'] : ['MCQ', 'SAQ']);
  const selSources = new Set(['pp', 'mock']);
  const selStatus = new Set(takeStatus());
  let shuffled = false;
  let index = 0;
  let scoreCorrect = 0;
  let scoreTotal = 0;
  let streak = 0;
  const answeredMap = new Map();
  const ratedMap = new Map(); // SAQ id -> { rating, rerate }
  const flaggedSet = new Set(store.state.flaggedIds || []);
  let currentDeck = [];

  function saveFlags() {
    store.state.flaggedIds = [...flaggedSet];
    store.save();
  }

  const deckFor = createDeck(() => {
    const mIds = new Set(store.getMistakeIds());
    const dIds = new Set(store.getDueIds(ALL_ITEMS.map(i => i.id)));
    let list = ALL_ITEMS.filter(it =>
      selTopics.has(it.topicId) &&
      selTypes.has(it.qType) &&
      ((selSources.has('pp') && it.isPP) || (selSources.has('mock') && it.isMock))
    );
    if (selStatus.size > 0) {
      list = list.filter(it => {
        if (selStatus.has('mistakes') && mIds.has(it.id)) return true;
        if (selStatus.has('due') && dIds.has(it.id)) return true;
        if (selStatus.has('unseen') && !store.state.cards[it.id]) return true;
        if (selStatus.has('flagged') && flaggedSet.has(it.id)) return true;
        return false;
      });
    }
    return list;
  });

  function answerMcq(picked) {
    const item = currentDeck[index];
    if (!item || item.qType !== 'MCQ' || answeredMap.has(item.id)) return;
    answeredMap.set(item.id, picked);
    const ok = picked === item.answer;
    scoreTotal += 1;
    if (ok) { scoreCorrect += 1; streak += 1; } else { streak = 0; }
    store.reviewCard(item.id, ok ? 3 : 1);
    onHudUpdate?.();
    render();
  }

  function bindKeys() {
    cleanupPracticeView();
    keyHandler = (e) => {
      if (isForeignKey(e) || !currentDeck.length) return;
      const item = currentDeck[index];
      const k = e.key.toLowerCase();
      const map = { '1': 0, '2': 1, '3': 2, '4': 3, '5': 4, a: 0, b: 1, c: 2, d: 3, e: 4 };
      if (item?.qType === 'MCQ' && map[k] !== undefined && map[k] < item.options.length && !answeredMap.has(item.id)) {
        e.preventDefault(); answerMcq(map[k]);
      } else if (e.key === 'Enter' || e.key === 'ArrowRight') {
        e.preventDefault(); index = (index + 1) % currentDeck.length; render();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault(); index = (index - 1 + currentDeck.length) % currentDeck.length; render();
      }
    };
    document.addEventListener('keydown', keyHandler);
  }

  function render() {
    currentDeck = deckFor([selTopics, selTypes, selSources, selStatus], shuffled);
    if (index >= currentDeck.length) index = 0;
    const item = currentDeck[index];
    const mCount = store.getMistakeIds().length;
    const dCount = store.getDueIds(ALL_ITEMS.map(i => i.id)).length;
    const unseenCount = ALL_ITEMS.filter(i => !store.state.cards[i.id]).length;
    const isFlagged = item && flaggedSet.has(item.id);
    const chosen = item ? answeredMap.get(item.id) : undefined;
    const isAnswered = chosen !== undefined;

    const filterHtml = `
      ${filterToggleHtml(currentDeck.length, `${scoreCorrect}/${scoreTotal}`, { store, items: ALL_ITEMS, now: currentDeck[index], topicOf: q => q.topicId, topics: LECTURES, href: id => `#lecture/${id}` })}
      <div class="builder-panel" style="margin-bottom:18px;padding:14px 16px;border-radius:12px;border:1px solid var(--border-rule);background:var(--bg-sheet)">
        <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:8px">
          <span class="mono" style="font-size:.7rem;color:var(--ink-muted);min-width:64px">CHAPTER</span>
          ${LECTURES.map(l => `<button class="ch-pill ${selTopics.has(l.id) ? 'is-active' : ''}" data-ftop="${l.id}" style="padding:3px 9px;font-size:.74rem">${l.num}</button>`).join('')}
          <button class="btn btn-sm btn-ghost" id="f-all-on" style="font-size:.72rem">All</button>
          <button class="btn btn-sm btn-ghost" id="f-all-off" style="font-size:.72rem">None</button>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:8px">
          <span class="mono" style="font-size:.7rem;color:var(--ink-muted);min-width:64px">TYPE</span>
          ${['MCQ', 'SAQ'].map(t => `<button class="ch-pill ${selTypes.has(t) ? 'is-active' : ''}" data-ftype="${t}" style="padding:3px 10px;font-size:.74rem">${t}</button>`).join('')}
          <span class="mono" style="font-size:.7rem;color:var(--ink-muted);margin-left:10px">SOURCE</span>
          <button class="ch-pill ${selSources.has('pp') ? 'is-active' : ''}" data-fsrc="pp" style="padding:3px 10px;font-size:.74rem">Past Paper</button>
          <button class="ch-pill ${selSources.has('mock') ? 'is-active' : ''}" data-fsrc="mock" style="padding:3px 10px;font-size:.74rem">Mock</button>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center">
          <span class="mono" style="font-size:.7rem;color:var(--ink-muted);min-width:64px">STATUS</span>
          <button class="ch-pill ${selStatus.has('mistakes') ? 'is-active' : ''}" data-fst="mistakes" style="padding:3px 10px;font-size:.74rem">Mistakes (${mCount})</button>
          <button class="ch-pill ${selStatus.has('due') ? 'is-active' : ''}" data-fst="due" style="padding:3px 10px;font-size:.74rem">Due (${dCount})</button>
          <button class="ch-pill ${selStatus.has('unseen') ? 'is-active' : ''}" data-fst="unseen" style="padding:3px 10px;font-size:.74rem">Unseen (${unseenCount})</button>
          <button class="ch-pill ${selStatus.has('flagged') ? 'is-active' : ''}" data-fst="flagged" style="padding:3px 10px;font-size:.74rem">Flagged (${flaggedSet.size})</button>
          <button class="btn btn-sm btn-secondary" id="f-shuffle" style="margin-left:auto">${shuffled ? 'Shuffled ✓' : 'Shuffle'}</button>
        </div>
      </div>
      <div class="mono" style="display:flex;flex-wrap:wrap;gap:14px;font-size:.78rem;color:var(--ink-secondary);margin-bottom:14px">
        <span>Matching: <strong>${currentDeck.length}</strong></span>
        <span>Score: <strong id="p-score">${scoreCorrect}/${scoreTotal}</strong></span>
        <span>Streak: <strong id="p-streak">${streak}</strong></span>
        <span style="margin-left:auto;color:var(--ink-muted)">Keys: 1–5 / Enter</span>
      </div>
    `;

    let qHtml = '';
    if (!item) {
      qHtml = `<div class="note-section" style="text-align:center;color:var(--ink-muted)">No questions match these filters.</div>`;
    } else if (item.qType === 'MCQ') {
      const ok = isAnswered && chosen === item.answer;
      qHtml = `
        <div class="note-section" id="q-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px">
            <div style="display:flex;gap:8px;align-items:center">
              <span class="pill pill-accent">${item.topicId.replace('L', '').padStart(2, '0')} · MCQ</span>
              <span class="mono" style="font-size:.72rem;color:var(--ink-muted)">${index + 1} / ${currentDeck.length} · ${item.source}</span>
            </div>
            <button class="btn btn-sm ${isFlagged ? 'btn-primary' : 'btn-secondary'}" id="btn-flag-q">${isFlagged ? 'Flagged ★' : 'Flag'}</button>
          </div>
          <p style="font-size:1rem;font-weight:500;line-height:1.55;margin:0 0 14px">${item.stem}</p>
          <div id="mcq-opts">
            ${item.options.map((o, i) => {
              let cls = 'mcq-opt';
              if (isAnswered) {
                if (i === item.answer) cls += ' is-correct';
                else if (i === chosen) cls += ' is-wrong';
              }
              return `<button class="${cls}" data-opt="${i}" ${isAnswered ? 'disabled' : ''}><span class="mono" style="font-weight:700;opacity:.7">${String.fromCharCode(65 + i)}.</span><span>${o}</span></button>`;
            }).join('')}
          </div>
          ${isAnswered ? `<div id="q-feedback" style="margin-top:12px"><div class="phys-callout" style="border-left-color:${ok ? 'var(--sage)' : 'var(--crimson)'}"><strong>${ok ? 'Correct!' : 'Review:'}</strong> ${item.explain}</div></div>` : ''}
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:16px">
            <button class="btn btn-sm btn-secondary" id="q-prev">← Prev</button>
            <div style="display:flex;gap:8px">
              ${isAnswered ? `<button class="btn btn-sm btn-secondary" id="q-clear">Clear</button>` : ''}
              <button class="btn btn-sm btn-primary" id="q-next">Next →</button>
            </div>
          </div>
        </div>
      `;
    } else {
      qHtml = `
        <div class="note-section" id="q-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px">
            <div style="display:flex;gap:8px;align-items:center">
              <span class="pill pill-ochre">${item.topicId.replace('L', '').padStart(2, '0')} · SAQ</span>
              <span class="mono" style="font-size:.72rem;color:var(--ink-muted)">${index + 1} / ${currentDeck.length} · ${item.source}</span>
            </div>
            <button class="btn btn-sm ${isFlagged ? 'btn-primary' : 'btn-secondary'}" id="btn-flag-q">${isFlagged ? 'Flagged ★' : 'Flag'}</button>
          </div>
          <div style="font-size:.98rem;line-height:1.65;margin-bottom:12px">${formatSaqPrompt(item.prompt)}</div>
          <textarea style="width:100%;min-height:90px;padding:10px 12px;border-radius:8px;border:1px solid var(--border-rule);background:var(--bg-ground);color:var(--ink-primary);font-size:.9rem" placeholder="Draft your answer here…"></textarea>
          <div style="margin-top:10px"><button class="btn btn-primary" id="saq-reveal">Reveal Model Answer &amp; Rubric</button></div>
          <div id="saq-ans" class="${ratedMap.has(item.id) ? '' : 'hidden'}" style="margin-top:14px;padding:12px 14px;border-radius:10px;background:var(--sage-soft);border-left:3px solid var(--sage);font-size:.9rem;line-height:1.6">
            ${formatSaqAnswer(item.answer)}
          </div>
          <div id="saq-rate" class="fsrs-bar ${ratedMap.has(item.id) ? '' : 'hidden'}" style="margin-top:10px">
            <span style="font-size:.82rem;color:var(--ink-muted);align-self:center">How well did you recall it?</span>
            ${[[1, 'Again'], [2, 'Hard'], [3, 'Good'], [4, 'Easy']].map(([r, label]) => `<button class="btn btn-sm ${ratedMap.get(item.id)?.rating === r ? 'btn-primary' : 'btn-secondary'}" data-rate="${r}" aria-pressed="${ratedMap.get(item.id)?.rating === r}">${label}</button>`).join('')}
          </div>
          <div style="display:flex;justify-content:space-between;margin-top:16px">
            <button class="btn btn-sm btn-secondary" id="q-prev">← Prev</button>
            <button class="btn btn-sm btn-primary" id="q-next">Next →</button>
          </div>
        </div>
      `;
    }

    container.innerHTML = `<div class="practice-wrap"><div class="q-top"><h1 class="display" style="margin:0 0 14px;font-size:1.75rem">MEDF1012 Practice</h1>${questionSwitch('q')}</div>${filterHtml}${qHtml}</div>`;

    container.querySelectorAll('[data-ftop]').forEach(b => b.addEventListener('click', () => {
      const id = b.dataset.ftop;
      if (selTopics.has(id)) selTopics.delete(id); else selTopics.add(id);
      index = 0; render();
    }));
    container.querySelector('#f-all-on').addEventListener('click', () => { LECTURES.forEach(l => selTopics.add(l.id)); index = 0; render(); });
    container.querySelector('#f-all-off').addEventListener('click', () => { selTopics.clear(); index = 0; render(); });
    container.querySelectorAll('[data-ftype]').forEach(b => b.addEventListener('click', () => {
      const t = b.dataset.ftype;
      if (selTypes.has(t)) selTypes.delete(t); else selTypes.add(t);
      index = 0; render();
    }));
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
    container.querySelector('#q-prev')?.addEventListener('click', () => { index = (index - 1 + currentDeck.length) % currentDeck.length; render(); });
    container.querySelector('#q-next')?.addEventListener('click', () => { index = (index + 1) % currentDeck.length; render(); });
    container.querySelector('#q-clear')?.addEventListener('click', () => { if (item) answeredMap.delete(item.id); render(); });
    container.querySelector('#btn-flag-q')?.addEventListener('click', () => {
      if (!item) return;
      if (flaggedSet.has(item.id)) flaggedSet.delete(item.id); else flaggedSet.add(item.id);
      saveFlags(); render();
    });
    container.querySelectorAll('[data-opt]').forEach(btn => btn.addEventListener('click', () => answerMcq(parseInt(btn.dataset.opt, 10))));
    container.querySelector('#saq-reveal')?.addEventListener('click', () => {
      container.querySelector('#saq-ans')?.classList.remove('hidden');
      container.querySelector('#saq-rate')?.classList.remove('hidden');
    });
    container.querySelectorAll('[data-rate]').forEach(b => b.addEventListener('click', () => {
      const rating = Number(b.dataset.rate);
      const rated = ratedMap.get(item.id);
      if (rated) { rated.rerate(rating); rated.rating = rating; }
      else ratedMap.set(item.id, { rating, rerate: recordAnswer(store, item.id, rating) });
      onHudUpdate?.();
      render();
    }));
    bindKeys();
  }

  render();
}
