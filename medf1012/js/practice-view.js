// MEDF1012 Practice Engine: Multi-Select Builder (MCQ + SAQ + Past Paper / Mock + FSRS)
import { MCQS } from '../data/mcqs.js';
import { SAQS } from '../data/saqs.js';
import { LECTURES } from '../data/lectures-index.js';
import { formatSaqPrompt, formatSaqAnswer } from '../../shared/js/format.js';

const ALL_ITEMS = [
  ...MCQS.map(q => ({ ...q, qType: 'MCQ', isPP: Boolean(q.pastPaper), isMock: !q.pastPaper })),
  ...SAQS.map(s => ({ ...s, qType: 'SAQ', isPP: Boolean(s.pastPaper), isMock: !s.pastPaper }))
];

export function renderPracticeView(container, { store, mode = 'all', topicFilter = 'all', onHudUpdate }) {
  const selTopics = new Set(topicFilter !== 'all' ? [topicFilter] : LECTURES.map(l => l.id));
  const selTypes = new Set(mode === 'saq' ? ['SAQ'] : mode === 'mcq' ? ['MCQ'] : ['MCQ', 'SAQ']);
  const selSources = new Set(['pp', 'mock']);
  const selStatus = new Set();
  let shuffled = false;
  let index = 0;
  let scoreCorrect = 0;
  let scoreTotal = 0;
  let streak = 0;

  function getDeck() {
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
        return false;
      });
    }
    if (shuffled) list = [...list].sort(() => Math.random() - 0.5);
    return list;
  }

  function render() {
    const deck = getDeck();
    if (index >= deck.length) index = 0;
    const item = deck[index];
    const mCount = store.getMistakeIds().length;
    const dCount = store.getDueIds(ALL_ITEMS.map(i => i.id)).length;
    const unseenCount = ALL_ITEMS.filter(i => !store.state.cards[i.id]).length;

    const filterHtml = `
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
          <button class="btn btn-sm btn-secondary" id="f-shuffle" style="margin-left:auto">${shuffled ? 'Shuffled ✓' : 'Shuffle'}</button>
        </div>
      </div>
      <div class="mono" style="display:flex;flex-wrap:wrap;gap:14px;font-size:.78rem;color:var(--ink-secondary);margin-bottom:14px">
        <span>Matching: <strong>${deck.length}</strong></span>
        <span>Score: <strong id="p-score">${scoreCorrect}/${scoreTotal}</strong></span>
        <span>Streak: <strong id="p-streak">${streak}</strong></span>
      </div>
    `;

    let qHtml = '';
    if (!item) {
      qHtml = `<div class="note-section" style="text-align:center;color:var(--ink-muted)">No questions match these filters.</div>`;
    } else if (item.qType === 'MCQ') {
      qHtml = `
        <div class="note-section" id="q-card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
            <span class="pill pill-accent">${item.topicId.replace('L', '').padStart(2, '0')} · MCQ</span>
            <span class="mono" style="font-size:.72rem;color:var(--ink-muted)">${index + 1} / ${deck.length} · ${item.source}</span>
          </div>
          <p style="font-size:1rem;font-weight:500;line-height:1.55;margin:0 0 14px">${item.stem}</p>
          <div id="mcq-opts">
            ${item.options.map((o, i) => `<button class="mcq-opt" data-opt="${i}"><span class="mono" style="font-weight:700;opacity:.7">${String.fromCharCode(65 + i)}.</span><span>${o}</span></button>`).join('')}
          </div>
          <div id="q-feedback" class="hidden" style="margin-top:12px"></div>
          <div style="display:flex;justify-content:space-between;margin-top:16px">
            <button class="btn btn-sm btn-secondary" id="q-prev">← Prev</button>
            <button class="btn btn-sm btn-primary" id="q-next">Next →</button>
          </div>
        </div>
      `;
    } else {
      qHtml = `
        <div class="note-section" id="q-card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
            <span class="pill pill-ochre">${item.topicId.replace('L', '').padStart(2, '0')} · SAQ</span>
            <span class="mono" style="font-size:.72rem;color:var(--ink-muted)">${index + 1} / ${deck.length} · ${item.source}</span>
          </div>
          <div style="font-size:.98rem;line-height:1.65;margin-bottom:12px">${formatSaqPrompt(item.prompt)}</div>
          <textarea style="width:100%;min-height:90px;padding:10px 12px;border-radius:8px;border:1px solid var(--border-rule);background:var(--bg-ground);color:var(--ink-primary);font-size:.9rem" placeholder="Draft your answer here…"></textarea>
          <div style="margin-top:10px"><button class="btn btn-primary" id="saq-reveal">Reveal Model Answer &amp; Rubric</button></div>
          <div id="saq-ans" class="hidden" style="margin-top:14px;padding:12px 14px;border-radius:10px;background:var(--sage-soft);border-left:3px solid var(--sage);font-size:.9rem;line-height:1.6">
            ${formatSaqAnswer(item.answer)}
          </div>
          <div style="display:flex;justify-content:space-between;margin-top:16px">
            <button class="btn btn-sm btn-secondary" id="q-prev">← Prev</button>
            <button class="btn btn-sm btn-primary" id="q-next">Next →</button>
          </div>
        </div>
      `;
    }

    container.innerHTML = `<div class="practice-wrap"><h1 class="display" style="margin:0 0 14px;font-size:1.75rem">MEDF1012 Practice</h1>${filterHtml}${qHtml}</div>`;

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
    container.querySelector('#q-prev')?.addEventListener('click', () => { index = (index - 1 + deck.length) % deck.length; render(); });
    container.querySelector('#q-next')?.addEventListener('click', () => { index = (index + 1) % deck.length; render(); });

    if (item?.qType === 'MCQ') {
      container.querySelectorAll('[data-opt]').forEach(btn => btn.addEventListener('click', () => {
        const picked = parseInt(btn.dataset.opt, 10);
        const ok = picked === item.answer;
        scoreTotal += 1;
        if (ok) { scoreCorrect += 1; streak += 1; } else { streak = 0; }
        store.reviewCard(item.id, ok ? 3 : 1);
        const scEl = container.querySelector('#p-score');
        const stEl = container.querySelector('#p-streak');
        if (scEl) scEl.textContent = `${scoreCorrect}/${scoreTotal}`;
        if (stEl) stEl.textContent = `${streak}`;
        onHudUpdate?.();
        container.querySelectorAll('[data-opt]').forEach((b, i) => {
          b.disabled = true;
          if (i === item.answer) b.classList.add('is-correct');
          else if (i === picked && !ok) b.classList.add('is-wrong');
        });
        const fb = container.querySelector('#q-feedback');
        fb.classList.remove('hidden');
        fb.innerHTML = `<div class="phys-callout" style="border-left-color:${ok ? 'var(--sage)' : 'var(--crimson)'}"><strong>${ok ? 'Correct!' : 'Review:'}</strong> ${item.explain}</div>`;
      }));
    }
    container.querySelector('#saq-reveal')?.addEventListener('click', () => {
      container.querySelector('#saq-ans')?.classList.remove('hidden');
      store.reviewCard(item.id, 3);
      onHudUpdate?.();
    });
  }

  render();
}
