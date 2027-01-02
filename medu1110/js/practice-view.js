// MEDU1110 Practice Engine: 3-Row Multi-Select Builder, Collapsible Exam Blueprint & Micro-Animations
import { createDeck, isForeignKey, recordAnswer, filterToggleHtml, takeStatus } from '../../shared/js/practice-deck.js';
import { MCQS } from '../data/mcqs.js';
import { SAQS } from '../data/saqs.js';
export { MCQS, SAQS };
import { PATHWAYS } from '../data/pathways.js';
import { UNITS } from '../data/units-index.js';
import { formatSaqPrompt, formatSaqAnswer, computeSaqTotalMarks } from '../../shared/js/format.js';

// Whole words in the citation only, so "opposite" or "upper" in a stem is not read as "PP".
const PAST_PAPER_CITE = /\b(PP|MT|Midterm|Final)\b/;

const ALL_QUESTIONS = [
  ...MCQS.map(q => {
    const isPP = Boolean(q.pastPaper) || PAST_PAPER_CITE.test(q.cite || '');
    return { ...q, qType: 'MCQ', isPP, isMock: !isPP };
  }),
  ...SAQS.map(s => {
    const isPP = Boolean(s.pastPaper) || PAST_PAPER_CITE.test(s.cite || '');
    return { ...s, qType: 'SAQ', isPP, isMock: !isPP };
  }),
  ...PATHWAYS.map(p => ({ ...p, qType: 'Pathway', isPP: true, isMock: false }))
];

let practiceKeyHandler = null;
export function cleanupPracticeView() {
  if (practiceKeyHandler) { window.removeEventListener('keydown', practiceKeyHandler); practiceKeyHandler = null; }
}

export function renderPracticeView(container, { store, unitFilter = 'all', onHudUpdate }) {
  cleanupPracticeView();
  const selUnits = new Set(unitFilter !== 'all' ? [unitFilter] : UNITS.map(u => u.id));
  const selTypes = new Set(['MCQ', 'SAQ', 'Pathway']);
  const selSources = new Set(['pp', 'mock']);
  const selStatus = new Set(takeStatus()); // optional: 'mistakes', 'due', 'unseen', 'flagged'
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
    const dIds = new Set(store.getDueIds(ALL_QUESTIONS.map(q => q.id)));
    let list = ALL_QUESTIONS.filter(q =>
      selUnits.has(q.unit) &&
      selTypes.has(q.qType) &&
      ((selSources.has('pp') && q.isPP) || (selSources.has('mock') && q.isMock))
    );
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

  function renderPanel(deckLen, now = null) {
    const mIds = new Set(store.getMistakeIds());
    const dIds = new Set(store.getDueIds(ALL_QUESTIONS.map(q => q.id)));
    const ppCount = ALL_QUESTIONS.filter(q => q.isPP).length;
    const mockCount = ALL_QUESTIONS.filter(q => q.isMock).length;
    const dueCount = dIds.size;
    const unseenCount = ALL_QUESTIONS.filter(q => !store.state.cards[q.id]).length;

    const chPills = UNITS.map(u => `
      <button class="ch-pill ${selUnits.has(u.id) ? 'is-active' : ''}" data-funit="${u.id}">${u.id} ${u.shortTitle}</button>
    `).join('');
    const typePills = ['MCQ', 'SAQ', 'Pathway'].map(t => `
      <button class="ch-pill ${selTypes.has(t) ? 'is-active' : ''}" data-ftype="${t}">${t}</button>
    `).join('');
    const sourcePills = [
      { id: 'pp', label: `Past Paper (${ppCount})` },
      { id: 'mock', label: `Mock (${mockCount})` }
    ].map(s => `
      <button class="ch-pill ${selSources.has(s.id) ? 'is-active' : ''}" data-fsrc="${s.id}">${s.label}</button>
    `).join('');
    const statusOpts = [
      { id: 'mistakes', label: `Mistakes (${mIds.size})` },
      { id: 'due', label: `Due (${dueCount})` },
      { id: 'unseen', label: `Unseen (${unseenCount})` },
      { id: 'flagged', label: `Flagged (${flaggedSet.size})` }
    ];
    const statusPills = statusOpts.map(s => `
      <button class="ch-pill ${selStatus.has(s.id) ? 'is-active' : ''}" data-fstat="${s.id}">${s.label}</button>
    `).join('');

    const weightBarsHtml = UNITS.map(u => {
      const m = String(u.examWeight || '').match(/(\d+)%/);
      const pct = m ? parseInt(m[1], 10) : 8;
      const isHigh = /Very High|High/i.test(u.examWeight || '');
      return `
        <div class="bp-bar-row">
          <span class="bp-bar-lbl">${u.id} · ${u.shortTitle}</span>
          <div class="bp-bar-track"><div class="bp-bar-fill ${isHigh ? 'is-high' : ''}" style="width:${Math.min(100, pct * 4.5)}%"></div></div>
          <span class="bp-bar-val">~${pct}%</span>
        </div>
      `;
    }).join('');

    return `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px">
        <div>
          <h1 class="display" style="margin:0;font-size:1.65rem">MEDU1110 Practice</h1>
          <p class="practice-intro" style="margin:2px 0 0;font-size:.86rem;color:var(--ink-secondary)">Multi-select chapters, question types &amp; past-paper filters · Keys 1–5 to answer, Enter for next.</p>
        </div>
        <button class="btn btn-sm btn-secondary" id="toggle-bp-btn">2026–27 Exam Blueprint ▾</button>
      </div>

      <div class="ctx-drawer ${blueprintOpen ? 'open' : ''}" id="bp-drawer" style="margin-bottom:14px">
        <div class="ctx-inner">
          <div class="callout-card is-radar" style="margin-bottom:0">
            <div class="callout-title" style="color:var(--accent)">CUHK MEDU1110 Exam Breakdown</div>
            <div class="bp-split-bar" aria-label="Assessment Split">
              <div class="bp-split-seg is-secondary" style="width:20%">Midterm 20%</div>
              <div class="bp-split-seg is-primary" style="width:80%">End-of-Term 80% (60 MCQs + 4 SAQs · 2h)</div>
            </div>
            <div class="bp-chart">${weightBarsHtml}</div>
            <div style="font-size:.86rem;color:var(--ink-secondary);margin-bottom:12px">
              <strong>High-Yield Traps:</strong> Costodiaphragmatic recess fluid pooling, Right vs Left main bronchus, Thoracic duct vs Right lymphatic duct, CN III/VII/IX/X parasympathetics, Ureter under uterine artery.
            </div>
            <div style="overflow-x:auto">
              <table class="med-table">
                <thead><tr><th>Unit</th><th>System</th><th>Exam Weight</th><th>MCQ Bank</th><th>SAQ Bank</th></tr></thead>
                <tbody>
                  ${UNITS.map(u => {
                    const mCnt = MCQS.filter(m => m.unit === u.id).length;
                    const sCnt = SAQS.filter(s => s.unit === u.id).length;
                    return `<tr><td><strong>${u.id}</strong></td><td>${u.shortTitle}</td><td>${u.examWeight || 'Core'}</td><td>${mCnt}</td><td>${sCnt}</td></tr>`;
                  }).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      ${filterToggleHtml(deckLen, `${scoreCorrect}/${scoreTotal}`, { store, items: ALL_QUESTIONS, now: now, topicOf: q => q.unit, topics: UNITS, href: id => `#unit/${id}` })}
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
            <span id="prac-streak" style="color:var(--ochre)">Streak: <strong>${streak}</strong></span>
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
    const deck = deckFor([selUnits, selTypes, selSources, selStatus], shuffled);
    if (index >= deck.length) index = 0;

    if (!deck.length) {
      container.innerHTML = `<div class="practice-wrap">${renderPanel(0)}<div class="mcq-card">No questions match your current filters.</div></div>`;
      bindPanel();
      return;
    }

    const q = deck[index];
    if (q.qType === 'Pathway') renderPathwayCard(q, deck.length);
    else if (q.qType === 'SAQ') renderSaqCard(q, deck.length);
    else renderMcqCard(q, deck.length);
  }

  function renderMcqCard(q, total) {
    const letters = ['A', 'B', 'C', 'D', 'E'];
    const isFlagged = flaggedSet.has(q.id);
    const prevChoice = answeredMap.get(q.id);
    container.innerHTML = `
      <div class="practice-wrap">
        ${renderPanel(total, q)}
        <div class="mcq-card mcq-card-enter" id="active-q-card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:8px;flex-wrap:wrap">
            <span class="pill pill-accent">${q.id} · Unit ${q.unit} · MCQ</span>
            <div style="display:flex;align-items:center;gap:8px">
              <button type="button" class="btn btn-sm ${isFlagged ? 'btn-primary' : 'btn-ghost'}" id="btn-flag-q" title="Flag question">${isFlagged ? 'Flagged ★' : 'Flag ☆'}</button>
              <span class="mono" style="font-size:.76rem;color:var(--ink-muted)">${index + 1} / ${total} · ${q.patternTag || ''}</span>
            </div>
          </div>
          <h2 style="font-size:1.08rem;line-height:1.5;margin:0 0 16px">${q.stem}</h2>
          <div id="mcq-opts">
            ${q.options.map((opt, i) => `
              <button class="mcq-opt ${prevChoice !== undefined ? (i === q.answer ? 'is-correct' : i === prevChoice ? 'is-wrong' : '') : ''}" data-opt="${i}" ${prevChoice !== undefined ? 'disabled' : ''}>
                <span class="mcq-keycap">${letters[i]}</span>
                <span>${opt}</span>
              </button>
            `).join('')}
          </div>
          <div id="mcq-feedback" class="${prevChoice !== undefined ? '' : 'hidden'}" style="margin-top:14px"></div>
          <div style="display:flex;gap:8px;margin-top:12px">
            <button class="btn btn-sm btn-secondary" id="mcq-prev">← Prev</button>
            <button class="btn btn-sm btn-secondary" id="mcq-next-bar" style="margin-left:auto">Next <span class="kbd-only">(Enter)</span> →</button>
          </div>
        </div>
      </div>
    `;
    bindPanel();
    container.querySelector('#btn-flag-q')?.addEventListener('click', () => {
      if (flaggedSet.has(q.id)) flaggedSet.delete(q.id); else flaggedSet.add(q.id);
      saveFlags();
      render();
    });
    container.querySelector('#mcq-prev')?.addEventListener('click', () => { index = (index - 1 + total) % total; render(); });
    container.querySelector('#mcq-next-bar')?.addEventListener('click', () => { index = (index + 1) % total; render(); });

    const cardEl = container.querySelector('#active-q-card');
    const opts = container.querySelectorAll('.mcq-opt');
    const fb = container.querySelector('#mcq-feedback');
    let answered = prevChoice !== undefined;

    const showMcqFb = () => {
      fb.classList.remove('hidden');
      const chainHtml = Array.isArray(q.chain) && q.chain.length
        ? `<ul class="note-bullets" style="margin-top:6px;font-size:.84rem;color:var(--ink-secondary)">${q.chain.map(c => `<li>${c}</li>`).join('')}</ul>`
        : '';
      fb.innerHTML = `
        <div class="callout-card is-radar" style="margin-bottom:10px">
          <div class="callout-title" style="color:var(--accent)">Takeaway</div>
          <div style="font-size:.9rem">${q.takeaway || ''}</div>
          ${chainHtml}
        </div>
        <div class="fsrs-bar">
          <span class="mono" style="font-size:.78rem;color:var(--ink-muted);align-self:center">Rate Recall:</span>
          <button class="btn btn-sm btn-secondary" data-rate="1">Again</button>
          <button class="btn btn-sm btn-secondary" data-rate="2">Hard</button>
          <button class="btn btn-sm btn-primary" data-rate="3">Good</button>
          <button class="btn btn-sm btn-secondary" data-rate="4">Easy</button>
        </div>
      `;
      fb.querySelectorAll('[data-rate]').forEach(rb => {
        rb.addEventListener('click', () => {
          saveResult(q.id, parseInt(rb.dataset.rate, 10));
          index = (index + 1) % total;
          render();
        });
      });
    };

    if (prevChoice !== undefined) showMcqFb();

    const choose = (chosen) => {
      if (answered) return;
      answered = true;
      answeredMap.set(q.id, chosen);
      const isRight = chosen === q.answer;
      saveResult(q.id, isRight ? 3 : 1);
      scoreTotal++;
      if (isRight) { scoreCorrect++; streak++; cardEl.classList.add('anim-correct'); }
      else { streak = 0; cardEl.classList.add('anim-wrong'); }

      opts.forEach((b, i) => {
        b.disabled = true;
        if (i === q.answer) b.classList.add('is-correct');
        else if (i === chosen) b.classList.add('is-wrong');
      });
      showMcqFb();
    };

    opts.forEach(btn => btn.addEventListener('click', () => choose(parseInt(btn.dataset.opt, 10))));

    practiceKeyHandler = (e) => {
      if (isForeignKey(e)) return;
      if (!answered && ['1', '2', '3', '4', '5'].includes(e.key)) {
        const idx = parseInt(e.key, 10) - 1;
        if (idx < opts.length) choose(idx);
      } else if (e.key === 'ArrowRight' || (answered && e.key === 'Enter')) {
        e.preventDefault();
        index = (index + 1) % total;
        render();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        index = (index - 1 + total) % total;
        render();
      }
    };
    window.addEventListener('keydown', practiceKeyHandler);
  }

  function renderPathwayCard(pw, total) {
    const picked = [];
    container.innerHTML = `
      <div class="practice-wrap">
        ${renderPanel(total, pw)}
        <div class="mcq-card mcq-card-enter">
          <div style="display:flex;justify-content:space-between;margin-bottom:10px">
            <span class="pill pill-accent">${pw.id} · Unit ${pw.unit} · Pathway</span>
            <span class="mono" style="font-size:.76rem;color:var(--ink-muted)">${index + 1} / ${total}</span>
          </div>
          <h2 style="font-size:1.05rem;margin:0 0 12px">${pw.prompt}</h2>
          <div class="mono" style="font-size:.82rem;color:var(--ink-secondary);margin-bottom:8px">Start: <strong>${pw.startGiven}</strong></div>
          <div id="pw-selected" style="min-height:42px;padding:10px;border:1px dashed var(--border-strong);border-radius:8px;margin-bottom:12px;display:flex;flex-wrap:wrap;gap:6px"></div>
          <div class="pathway-bank" id="pw-bank">
            ${(pw.bank || []).map((item, i) => `<button class="pw-chip" data-pw="${i}">${item}</button>`).join('')}
          </div>
          <div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap">
            <button class="btn btn-sm btn-primary" id="pw-check">Check Order</button>
            <button class="btn btn-sm btn-secondary" id="pw-clear">Clear</button>
            <button class="btn btn-sm btn-secondary" id="pw-prev" style="margin-left:auto">← Prev</button>
            <button class="btn btn-sm btn-secondary" id="pw-next">Next →</button>
          </div>
          <div id="pw-fb" style="margin-top:12px"></div>
        </div>
      </div>
    `;
    bindPanel();

    const selEl = container.querySelector('#pw-selected');
    const bankBtns = container.querySelectorAll('.pw-chip');
    bankBtns.forEach(b => {
      b.addEventListener('click', () => {
        if (b.classList.contains('is-used')) return;
        b.classList.add('is-used');
        picked.push(b.textContent);
        selEl.innerHTML = picked.map(x => `<span class="pill pill-accent">${x}</span>`).join(' → ');
      });
    });
    container.querySelector('#pw-clear').addEventListener('click', () => {
      picked.length = 0;
      selEl.innerHTML = '';
      bankBtns.forEach(b => b.classList.remove('is-used'));
      container.querySelector('#pw-fb').innerHTML = '';
    });
    container.querySelector('#pw-check').addEventListener('click', () => {
      if (!picked.length) {
        container.querySelector('#pw-fb').innerHTML = '<div class="callout-card">Tap the steps in order first.</div>';
        return;
      }
      const ok = JSON.stringify(picked) === JSON.stringify(pw.correctOrder);
      // The first check counts: a retry after seeing the answer is not recall.
      if (!rerateMap.has(pw.id)) saveResult(pw.id, ok ? 3 : 1);
      container.querySelector('#pw-fb').innerHTML = ok
        ? `<div class="callout-card is-tutorial"><strong style="color:var(--sage)">Exact Match!</strong></div>`
        : `<div class="callout-card is-cut"><strong>Expected:</strong> ${pw.correctOrder.join(' → ')}</div>`;
    });
    container.querySelector('#pw-prev').addEventListener('click', () => { index = (index - 1 + total) % total; render(); });
    container.querySelector('#pw-next').addEventListener('click', () => { index = (index + 1) % total; render(); });
  }

  function renderSaqCard(s, total) {
    const totalMarks = computeSaqTotalMarks(s.prompt, s.marks);
    const isFlagged = flaggedSet.has(s.id);
    const rubricItems = (s.rubric || []).map(r => ({ text: r.text, pts: Number(r.pts) || 1 }));
    const rubricMax = rubricItems.reduce((a, r) => a + r.pts, 0);
    const savedSaq = store.state.saqScores?.[s.id];
    const rubricHtml = rubricItems.length ? `
      <div style="margin-top:12px;padding-top:10px;border-top:1px solid var(--border-rule)">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:8px;flex-wrap:wrap">
          <span class="mono" style="font-size:.72rem;font-weight:600;color:var(--ink-muted);text-transform:uppercase">Self-Grade Rubric (${rubricMax} points)</span>
          <span class="mono" id="saq-tally" style="font-size:.78rem;font-weight:700;color:var(--accent)">${savedSaq ? `Saved: ${savedSaq.score}/${savedSaq.max} (${Math.round((savedSaq.score / Math.max(1, savedSaq.max)) * 100)}%)` : `0 / ${rubricMax} marks`}</span>
        </div>
        <div style="display:flex;flex-direction:column;gap:6px">
          ${rubricItems.map(r => `
            <label class="saq-rubric-check">
              <input type="checkbox" data-pts="${r.pts}" />
              <span>${r.text} <span class="cite-tag">${r.pts}m</span></span>
            </label>
          `).join('')}
        </div>
        <div class="fsrs-bar" style="margin-top:10px">
          <span class="mono" style="font-size:.78rem;color:var(--ink-muted);align-self:center">Rate Recall:</span>
          <button class="btn btn-sm btn-secondary" data-rate="1">Again</button>
          <button class="btn btn-sm btn-secondary" data-rate="2">Hard</button>
          <button class="btn btn-sm btn-primary" data-rate="3">Good</button>
          <button class="btn btn-sm btn-secondary" data-rate="4">Easy</button>
        </div>
      </div>
    ` : '';
    container.innerHTML = `
      <div class="practice-wrap">
        ${renderPanel(total, s)}
        <div class="mcq-card mcq-card-enter">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:8px;flex-wrap:wrap">
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
              <span class="pill pill-accent">${s.id} · Unit ${s.unit} · SAQ</span>
              <span class="saq-mark-pill">${totalMarks} marks</span>
              ${s.pastPaper ? `<span class="pill pill-ochre">${s.pastPaper}</span>` : ''}
            </div>
            <div style="display:flex;align-items:center;gap:8px">
              <button type="button" class="btn btn-sm ${isFlagged ? 'btn-primary' : 'btn-ghost'}" id="btn-flag-q" title="Flag question">${isFlagged ? 'Flagged ★' : 'Flag ☆'}</button>
              <span class="mono" style="font-size:.76rem;color:var(--ink-muted)">${index + 1} / ${total}</span>
            </div>
          </div>
          <h2 style="font-size:1.1rem;margin:0 0 12px">${s.title}</h2>
          ${formatSaqPrompt(s.prompt)}
          <textarea rows="5" style="width:100%;padding:10px;border-radius:8px;border:1px solid var(--border-rule);background:var(--bg-ground);color:var(--ink-primary)" placeholder="Draft your structured SAQ answer…"></textarea>
          <div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap">
            <button class="btn btn-sm btn-primary" id="saq-reveal">Reveal Model Answer</button>
            <button class="btn btn-sm btn-secondary" id="saq-prev">← Prev</button>
            <button class="btn btn-sm btn-secondary" id="saq-next" style="margin-left:auto">Next SAQ →</button>
          </div>
          <div id="saq-model" class="hidden" style="margin-top:14px">
            <div class="callout-card is-radar" style="margin-bottom:0">
              <div class="callout-title" style="color:var(--accent)">Model Answer & Marking Points</div>
              ${s.modelAnswer ? formatSaqAnswer(s.modelAnswer) : `<pre style="white-space:pre-wrap;font-family:inherit;font-size:.88rem;margin:0">${(s.markingPoints || []).join('\n• ')}</pre>`}
              ${rubricHtml}
            </div>
          </div>
        </div>
      </div>
    `;
    bindPanel();
    container.querySelector('#btn-flag-q')?.addEventListener('click', () => {
      if (flaggedSet.has(s.id)) flaggedSet.delete(s.id); else flaggedSet.add(s.id);
      saveFlags();
      render();
    });
    container.querySelector('#saq-reveal').addEventListener('click', () => container.querySelector('#saq-model').classList.remove('hidden'));
    container.querySelector('#saq-prev').addEventListener('click', () => { index = (index - 1 + total) % total; render(); });
    container.querySelector('#saq-next').addEventListener('click', () => { index = (index + 1) % total; render(); });
    const cbs = container.querySelectorAll('.saq-rubric-check input');
    const tallyEl = container.querySelector('#saq-tally');
    cbs.forEach(cb => cb.addEventListener('change', () => {
      let got = 0;
      cbs.forEach(x => { if (x.checked) got += Number(x.dataset.pts) || 0; });
      const pct = rubricMax ? Math.round((got / rubricMax) * 100) : 0;
      if (tallyEl) tallyEl.textContent = `${got} / ${rubricMax} marks (${pct}%)`;
      store.state.saqScores = store.state.saqScores || {};
      store.state.saqScores[s.id] = { score: got, max: rubricMax, date: new Date().toISOString().slice(0, 10) };
      store.save();
      const suggested = pct < 50 ? '1' : pct < 70 ? '2' : pct < 90 ? '3' : '4';
      container.querySelectorAll('#saq-model [data-rate]').forEach(rb => {
        const match = rb.dataset.rate === suggested;
        rb.classList.toggle('btn-primary', match);
        rb.classList.toggle('btn-secondary', !match);
      });
    }));
    container.querySelectorAll('#saq-model [data-rate]').forEach(rb => {
      rb.addEventListener('click', () => {
        saveResult(s.id, parseInt(rb.dataset.rate, 10));
        index = (index + 1) % total;
        render();
      });
    });
  }

  function bindPanel() {
    container.querySelector('#toggle-bp-btn').addEventListener('click', () => {
      blueprintOpen = !blueprintOpen;
      container.querySelector('#bp-drawer').classList.toggle('open', blueprintOpen);
    });
    container.querySelectorAll('[data-funit]').forEach(b => b.addEventListener('click', () => {
      const u = b.dataset.funit;
      if (selUnits.has(u)) selUnits.delete(u); else selUnits.add(u);
      index = 0; render();
    }));
    container.querySelector('#ch-all-on').addEventListener('click', () => { UNITS.forEach(u => selUnits.add(u.id)); index = 0; render(); });
    container.querySelector('#ch-all-off').addEventListener('click', () => { selUnits.clear(); index = 0; render(); });
    container.querySelectorAll('[data-ftype]').forEach(b => b.addEventListener('click', () => {
      const t = b.dataset.ftype;
      if (selTypes.has(t)) selTypes.delete(t); else selTypes.add(t);
      index = 0; render();
    }));
    container.querySelector('#type-all-on').addEventListener('click', () => { ['MCQ', 'SAQ', 'Pathway'].forEach(t => selTypes.add(t)); index = 0; render(); });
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
