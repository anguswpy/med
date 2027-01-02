// MEDF1010 Practice Engine: 3-Row Multi-Select Builder, Collapsible Exam Blueprint & Micro-Animations
import { questionSwitch } from '../../shared/js/terms.js';
import { createDeck, isForeignKey, recordAnswer, filterToggleHtml, takeStatus } from '../../shared/js/practice-deck.js';
import { BASE_ITEMS, EXTRA_SAQ_ITEMS } from '../data/extracted-bench.js';
import { MEDF_MCQS } from '../data/mcqs.js';
import { LECTURES } from '../data/lectures-index.js';
import { formatSaqPrompt, formatSaqAnswer, computeSaqTotalMarks } from '../../shared/js/format.js';

export const ALL_ITEMS = [...MEDF_MCQS, ...BASE_ITEMS, ...EXTRA_SAQ_ITEMS].map(it => {
  const isPP = !!(it.ppYears?.length || (!/mock/i.test(it.source || '') && /\bPP\b|Past Paper|202[0-5]|Part B/i.test(it.source || '')));
  return {
    ...it,
    qType: it.isSaq ? 'SAQ' : Array.isArray(it.options) ? 'MCQ' : 'Free Recall',
    isPP,
    isMock: !isPP
  };
});

let practiceKeyHandler = null;
export function cleanupPracticeView() {
  if (practiceKeyHandler) { window.removeEventListener('keydown', practiceKeyHandler); practiceKeyHandler = null; }
}

export function renderPracticeView(container, { store, mode = 'drill', topicFilter = 'all', onHudUpdate }) {
  cleanupPracticeView();
  const selTopics = new Set(topicFilter !== 'all' ? [topicFilter] : LECTURES.map(l => l.id));
  const selTypes = new Set(mode === 'saq' ? ['SAQ'] : ['MCQ', 'SAQ', 'Free Recall']);
  const selSources = new Set(['pp', 'mock']);
  const selStatus = new Set(takeStatus()); // optional: 'saqpool', 'mistakes', 'due', 'unseen', 'flagged'
  const flaggedSet = new Set(store.state.flaggedIds || []);
  const answeredMap = new Map();
  const rerateMap = new Map(); // question id -> replaces the result saved this session

  // Every answer is saved at once; rating buttons then adjust that result instead of adding a second one.
  function saveResult(id, rating) {
    if (rerateMap.has(id)) rerateMap.get(id)(rating);
    else rerateMap.set(id, recordAnswer(store, id, rating));
    onHudUpdate?.();
  }
  let blueprintOpen = false;
  let shuffled = false;
  let index = 0;
  let scoreCorrect = 0;
  let scoreTotal = 0;
  let streak = 0;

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
        if (selStatus.has('saqpool') && ['L6', 'L7', 'L8', 'L9', 'L10', 'L11', 'L12'].includes(it.topicId)) return true;
        if (selStatus.has('mistakes') && mIds.has(it.id)) return true;
        if (selStatus.has('due') && dIds.has(it.id)) return true;
        if (selStatus.has('unseen') && !store.state.cards[it.id]) return true;
        if (selStatus.has('flagged') && flaggedSet.has(it.id)) return true;
        return false;
      });
    }
    return list;
  });

  function renderPanel(deckLen, now = null) {
    const mIds = new Set(store.getMistakeIds());
    const dIds = new Set(store.getDueIds(ALL_ITEMS.map(i => i.id)));
    const ppCount = ALL_ITEMS.filter(i => i.isPP).length;
    const mockCount = ALL_ITEMS.filter(i => i.isMock).length;
    const unseenCount = ALL_ITEMS.filter(i => !store.state.cards[i.id]).length;

    const chPills = LECTURES.map(l => `
      <button class="ch-pill ${selTopics.has(l.id) ? 'is-active' : ''}" data-ftop="${l.id}">${l.code}</button>
    `).join('');
    const typePills = ['MCQ', 'SAQ', 'Free Recall'].map(t => `
      <button class="ch-pill ${selTypes.has(t) ? 'is-active' : ''}" data-ftype="${t}">${t}</button>
    `).join('');
    const sourcePills = [
      { id: 'pp', label: `Past Paper (${ppCount})` },
      { id: 'mock', label: `Mock (${mockCount})` }
    ].map(s => `
      <button class="ch-pill ${selSources.has(s.id) ? 'is-active' : ''}" data-fsrc="${s.id}">${s.label}</button>
    `).join('');
    const statusOpts = [
      { id: 'saqpool', label: 'SAQ Pool (L06–L12)' },
      { id: 'mistakes', label: `Mistakes (${mIds.size})` },
      { id: 'due', label: `Due (${dIds.size})` },
      { id: 'unseen', label: `Unseen (${unseenCount})` },
      { id: 'flagged', label: `Flagged (${flaggedSet.size})` }
    ];
    const statusPills = statusOpts.map(s => `
      <button class="ch-pill ${selStatus.has(s.id) ? 'is-active' : ''}" data-fstat="${s.id}">${s.label}</button>
    `).join('');

    const lecBarsHtml = LECTURES.map(l => `
      <div class="bp-bar-row">
        <span class="bp-bar-lbl">${l.code} · ${(l.shortTitle || l.title).split('(')[0].trim()}</span>
        <div class="bp-bar-track"><div class="bp-bar-fill ${l.saqPool ? 'is-high' : ''}" style="width:${Math.round((l.mcqs / 7) * 100)}%"></div></div>
        <span class="bp-bar-val">${l.mcqs} MCQs${l.saqPool ? ' + SAQ' : ''}</span>
      </div>
    `).join('');

    return `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px">
        <div>
          <div class="q-top"><h1 class="display" style="margin:0;font-size:1.65rem">MEDF1010 Practice</h1>${questionSwitch('q')}</div>
          <p class="practice-intro" style="margin:2px 0 0;font-size:.86rem;color:var(--ink-secondary)">Multi-select lectures, question types &amp; past-paper filters · Keys 1–5 to answer, Enter for next.</p>
        </div>
        <button class="btn btn-sm btn-secondary" id="toggle-bp-btn">2026–27 Exam Blueprint ▾</button>
      </div>

      <div class="ctx-drawer ${blueprintOpen ? 'open' : ''}" id="bp-drawer" style="margin-bottom:14px">
        <div class="ctx-inner">
          <div class="callout-card is-radar" style="margin-bottom:0">
            <div class="callout-title" style="color:var(--accent)">CUHK MEDF1010 Written Exam Breakdown</div>
            <div class="bp-split-bar" aria-label="Assessment Split">
              <div class="bp-split-seg is-primary" style="width:60%">Part A: 60 MCQs (60%)</div>
              <div class="bp-split-seg is-secondary" style="width:40%">Part B: 4×10m SAQs (40% · L06–L12)</div>
            </div>
            <div class="bp-chart">${lecBarsHtml}</div>
            <div style="overflow-x:auto">
              <table class="med-table">
                <thead><tr><th>Lecture</th><th>Topic</th><th>MCQs</th><th>SAQ Eligibility</th></tr></thead>
                <tbody>
                  ${LECTURES.map(l => `<tr><td><strong>${l.code}</strong></td><td>${l.shortTitle || l.title}</td><td>${l.mcqs}</td><td>${l.saqPool ? 'High-Yield SAQ Pool' : 'Pre-Midterm Core'}</td></tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      ${filterToggleHtml(deckLen, `${scoreCorrect}/${scoreTotal}`, { store, items: ALL_ITEMS, now: now, topicOf: q => q.topicId, topics: LECTURES, href: id => `#lecture/${id}` })}
      <div class="filter-panel">
        <div class="filter-row">
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;flex:1">
            <span class="filter-label">Chapters</span>
            ${chPills}
          </div>
          <div style="display:flex;gap:6px">
            <button class="btn btn-sm btn-secondary" id="ch-all-on">All On</button>
            <button class="btn btn-sm btn-ghost" id="ch-all-off">All Off</button>
          </div>
        </div>
        <div class="filter-row">
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;flex:1">
            <span class="filter-label">Types</span>
            ${typePills}
          </div>
          <div style="display:flex;gap:6px">
            <button class="btn btn-sm btn-secondary" id="type-all-on">All Types</button>
            <button class="btn btn-sm btn-ghost" id="type-all-off">Clear</button>
          </div>
        </div>
        <div class="filter-row">
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;flex:1">
            <span class="filter-label">Source</span>
            ${sourcePills}
          </div>
        </div>
        <div class="filter-row">
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;flex:1">
            <span class="filter-label">Status</span>
            ${statusPills}
          </div>
          <div class="mono" style="display:flex;align-items:center;gap:12px;font-size:.78rem">
            <button class="btn btn-sm ${shuffled ? 'btn-primary' : 'btn-secondary'}" id="btn-shuffle">Shuffle</button>
            <span>Matching: <strong>${deckLen}</strong></span>
            <span>Score: <strong>${scoreCorrect}/${scoreTotal}</strong></span>
            <span style="color:var(--ochre)">Streak: <strong>${streak}</strong></span>
          </div>
        </div>
      </div>
    `;
  }

  function clearKeys() {
    cleanupPracticeView();
  }

  function render() {
    clearKeys();
    const deck = deckFor([selTopics, selTypes, selSources, selStatus], shuffled);
    if (index >= deck.length) index = 0;

    if (!deck.length) {
      container.innerHTML = `<div class="practice-wrap">${renderPanel(0)}<div class="mcq-card">No questions match your current filters.</div></div>`;
      bindPanel();
      return;
    }

    const it = deck[index];
    const isMcq = Array.isArray(it.options);
    const isSaq = it.qType === 'SAQ' || !!it.isSaq;
    const saqMarks = isSaq ? computeSaqTotalMarks(it.prompt, it.marks, it.saqParts) : 0;

    const isFlagged = flaggedSet.has(it.id);
    const prevChoice = answeredMap.get(it.id);

    container.innerHTML = `
      <div class="practice-wrap">
        ${renderPanel(deck.length, it)}
        <div class="mcq-card mcq-card-enter" id="medf-q-card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:8px;flex-wrap:wrap">
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
              <span class="pill pill-accent">${it.topicId} · ${it.qType}</span>
              ${saqMarks ? `<span class="saq-mark-pill">${saqMarks} marks</span>` : ''}
            </div>
            <div style="display:flex;align-items:center;gap:8px">
              <button type="button" class="btn btn-sm ${isFlagged ? 'btn-primary' : 'btn-ghost'}" id="btn-flag-q" title="Flag question">${isFlagged ? 'Flagged ★' : 'Flag ☆'}</button>
              <span class="mono" style="font-size:.76rem;color:var(--ink-muted)">${index + 1} / ${deck.length} · ${it.source || ''}</span>
            </div>
          </div>
          ${isSaq ? formatSaqPrompt(it.prompt) : `<h2 style="font-size:1.06rem;line-height:1.5;margin:0 0 14px">${it.prompt}</h2>`}
          ${isMcq ? `
            <div id="medf-mcq-opts">
              ${it.options.map((opt, i) => `
                <button class="mcq-opt ${prevChoice !== undefined ? (i === it.answer ? 'is-correct' : i === prevChoice ? 'is-wrong' : '') : ''}" data-opt="${i}" ${prevChoice !== undefined ? 'disabled' : ''}>
                  <span class="mcq-keycap">${['A', 'B', 'C', 'D', 'E'][i] || i + 1}</span>
                  <span>${opt}</span>
                </button>
              `).join('')}
            </div>
            <div style="display:flex;gap:8px;margin-top:12px">
              <button class="btn btn-sm btn-secondary" id="drill-prev">← Prev</button>
              <button class="btn btn-sm btn-secondary" id="drill-next" style="margin-left:auto">Next <span class="kbd-only">(Enter)</span> →</button>
            </div>
          ` : `
            <textarea id="drill-ans" rows="${isSaq ? 5 : 4}" style="width:100%;padding:10px;border-radius:8px;border:1px solid var(--border-rule);background:var(--bg-ground);color:var(--ink-primary)" placeholder="${it.placeholder || 'Type your answer from memory…'}"></textarea>
            <div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap">
              <button class="btn btn-sm btn-primary" id="drill-check">${isSaq ? 'Reveal Model Answer & Rubric' : 'Check & Reveal Key Points'}</button>
              <button class="btn btn-sm btn-secondary" id="drill-prev">← Prev</button>
              <button class="btn btn-sm btn-secondary" id="drill-next" style="margin-left:auto">Next →</button>
            </div>
          `}
          <div id="drill-fb" class="${prevChoice !== undefined ? '' : 'hidden'}" style="margin-top:14px"></div>
        </div>
      </div>
    `;
    bindPanel();

    container.querySelector('#btn-flag-q')?.addEventListener('click', () => {
      if (flaggedSet.has(it.id)) flaggedSet.delete(it.id); else flaggedSet.add(it.id);
      saveFlags();
      render();
    });

    const cardEl = container.querySelector('#medf-q-card');
    const fb = container.querySelector('#drill-fb');
    let answered = prevChoice !== undefined;

    const showFeedback = () => {
      fb.classList.remove('hidden');
      const rubricItems = isSaq && (it.saqParts || []).length
        ? it.saqParts.map((p, idx) => ({ idx, label: `${p.label}${p.placeholder ? ` — ${p.placeholder}` : ''}`, pts: Number(p.marks) || 1 }))
        : (isSaq && (it.conceptUnits || []).length
            ? it.conceptUnits.map((u, idx) => ({ idx, label: u.label, pts: Number(u.marks || u.pts) || 1 }))
            : []);
      const totalRubricPts = rubricItems.reduce((a, r) => a + r.pts, 0);
      const savedSaq = store.state.saqScores?.[it.id];
      const rubricCheckHtml = rubricItems.length ? `
        <div style="margin-top:10px;padding-top:10px;border-top:1px solid var(--border-rule)">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:8px;flex-wrap:wrap">
            <span class="mono" style="font-size:.72rem;font-weight:600;color:var(--ink-muted);text-transform:uppercase">Self-Grade Rubric</span>
            <span class="mono" id="saq-tally" style="font-size:.78rem;font-weight:700;color:var(--accent)">${savedSaq ? `Saved: ${savedSaq.score}/${savedSaq.max} (${Math.round((savedSaq.score / Math.max(1, savedSaq.max)) * 100)}%)` : `0 / ${totalRubricPts} marks`}</span>
          </div>
          <div style="display:flex;flex-direction:column;gap:6px">
            ${rubricItems.map(r => `
              <label class="saq-rubric-check">
                <input type="checkbox" data-pts="${r.pts}" />
                <span>${r.label} <span class="cite-tag">${r.pts}m</span></span>
              </label>
            `).join('')}
          </div>
        </div>
      ` : '';
      const units = !rubricItems.length ? (it.conceptUnits || []).map(u => `<li>${u.label}</li>`).join('') : '';
      const parts = !rubricItems.length ? (it.saqParts || []).map(p => `<li><strong>${p.label} <span class="cite-tag">${p.marks}m</span></strong>${p.placeholder ? ` — ${p.placeholder}` : ''}</li>`).join('') : '';
      const modelCore = it.model?.core || it.modelAnswer || it.explanation || '';
      const modelHtml = modelCore ? `<div style="margin-bottom:10px">${formatSaqAnswer(modelCore)}</div>` : '';
      const mechHtml = it.model?.mechanism ? `<div style="font-size:.86rem;color:var(--ink-secondary);margin-bottom:6px"><strong>Mechanism:</strong> ${it.model.mechanism}</div>` : '';
      const clinHtml = it.model?.clinical ? `<div style="font-size:.86rem;color:var(--sage);margin-bottom:8px"><strong>Clinical:</strong> ${it.model.clinical}</div>` : '';
      fb.innerHTML = `
        <div class="callout-card is-radar" style="margin-bottom:10px">
          <div class="callout-title" style="color:var(--accent)">${isSaq ? 'Model Answer & Marking Scheme' : 'Key Concept Units'}</div>
          ${modelHtml}
          ${mechHtml}
          ${clinHtml}
          ${(units || parts) ? `<ul class="note-bullets" style="font-size:.88rem;margin:0">${units || parts}</ul>` : ''}
          ${rubricCheckHtml}
        </div>
        <div class="fsrs-bar">
          <span class="mono" style="font-size:.78rem;color:var(--ink-muted);align-self:center">Rate Recall:</span>
          <button class="btn btn-sm btn-secondary" data-rate="1">Again</button>
          <button class="btn btn-sm btn-secondary" data-rate="2">Hard</button>
          <button class="btn btn-sm btn-primary" data-rate="3">Good</button>
          <button class="btn btn-sm btn-secondary" data-rate="4">Easy</button>
        </div>
      `;
      if (rubricItems.length) {
        const checkboxes = fb.querySelectorAll('.saq-rubric-check input');
        const tallyEl = fb.querySelector('#saq-tally');
        const updateTally = () => {
          let got = 0;
          checkboxes.forEach(cb => { if (cb.checked) got += Number(cb.dataset.pts) || 0; });
          const pct = totalRubricPts ? Math.round((got / totalRubricPts) * 100) : 0;
          if (tallyEl) tallyEl.textContent = `${got} / ${totalRubricPts} marks (${pct}%)`;
          store.state.saqScores = store.state.saqScores || {};
          store.state.saqScores[it.id] = { score: got, max: totalRubricPts, date: new Date().toISOString().slice(0, 10) };
          store.save();
          const suggested = pct < 50 ? '1' : pct < 70 ? '2' : pct < 90 ? '3' : '4';
          fb.querySelectorAll('[data-rate]').forEach(rb => {
            const match = rb.dataset.rate === suggested;
            rb.classList.toggle('btn-primary', match);
            rb.classList.toggle('btn-secondary', !match);
          });
        };
        checkboxes.forEach(cb => cb.addEventListener('change', updateTally));
      }
      fb.querySelectorAll('[data-rate]').forEach(rb => {
        rb.addEventListener('click', () => {
          saveResult(it.id, parseInt(rb.dataset.rate, 10));
          index = (index + 1) % deck.length;
          render();
        });
      });
    };

    if (prevChoice !== undefined) showFeedback();

    container.querySelector('#drill-check')?.addEventListener('click', showFeedback);
    container.querySelector('#drill-prev')?.addEventListener('click', () => { index = (index - 1 + deck.length) % deck.length; render(); });
    container.querySelector('#drill-next')?.addEventListener('click', () => { index = (index + 1) % deck.length; render(); });

    const mcqOpts = container.querySelectorAll('#medf-mcq-opts .mcq-opt');
    const chooseMcq = (chosen) => {
      if (answered) return;
      answered = true;
      answeredMap.set(it.id, chosen);
      const isRight = chosen === it.answer;
      saveResult(it.id, isRight ? 3 : 1);
      scoreTotal++;
      if (isRight) { scoreCorrect++; streak++; cardEl.classList.add('anim-correct'); }
      else { streak = 0; cardEl.classList.add('anim-wrong'); }
      mcqOpts.forEach((b, i) => {
        b.disabled = true;
        if (i === it.answer) b.classList.add('is-correct');
        else if (i === chosen) b.classList.add('is-wrong');
      });
      showFeedback();
    };
    mcqOpts.forEach(btn => btn.addEventListener('click', () => chooseMcq(parseInt(btn.dataset.opt, 10))));

    practiceKeyHandler = (e) => {
      if (isForeignKey(e)) return;
      if (isMcq && !answered && ['1', '2', '3', '4', '5'].includes(e.key)) {
        const idx = parseInt(e.key, 10) - 1;
        if (idx < mcqOpts.length) chooseMcq(idx);
      } else if (e.key === 'ArrowRight' || (answered && e.key === 'Enter')) {
        e.preventDefault();
        index = (index + 1) % deck.length;
        render();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        index = (index - 1 + deck.length) % deck.length;
        render();
      }
    };
    window.addEventListener('keydown', practiceKeyHandler);
  }

  function bindPanel() {
    container.querySelector('#toggle-bp-btn').addEventListener('click', () => {
      blueprintOpen = !blueprintOpen;
      container.querySelector('#bp-drawer').classList.toggle('open', blueprintOpen);
    });
    container.querySelectorAll('[data-ftop]').forEach(b => b.addEventListener('click', () => {
      const t = b.dataset.ftop;
      if (selTopics.has(t)) selTopics.delete(t); else selTopics.add(t);
      index = 0; render();
    }));
    container.querySelector('#ch-all-on').addEventListener('click', () => { LECTURES.forEach(l => selTopics.add(l.id)); index = 0; render(); });
    container.querySelector('#ch-all-off').addEventListener('click', () => { selTopics.clear(); index = 0; render(); });
    container.querySelectorAll('[data-ftype]').forEach(b => b.addEventListener('click', () => {
      const t = b.dataset.ftype;
      if (selTypes.has(t)) selTypes.delete(t); else selTypes.add(t);
      index = 0; render();
    }));
    container.querySelector('#type-all-on').addEventListener('click', () => { ['MCQ', 'SAQ', 'Free Recall'].forEach(t => selTypes.add(t)); index = 0; render(); });
    container.querySelector('#type-all-off').addEventListener('click', () => { selTypes.clear(); index = 0; render(); });
    container.querySelectorAll('[data-fsrc]').forEach(b => b.addEventListener('click', () => {
      const s = b.dataset.fsrc;
      if (selSources.has(s)) selSources.delete(s); else selSources.add(s);
      index = 0; render();
    }));
    container.querySelectorAll('[data-fstat]').forEach(b => b.addEventListener('click', () => {
      const s = b.dataset.fstat;
      if (selStatus.has(s)) selStatus.delete(s); else selStatus.add(s);
      index = 0; render();
    }));
    container.querySelector('#btn-shuffle').addEventListener('click', () => { shuffled = !shuffled; index = 0; render(); });
  }

  render();
}
