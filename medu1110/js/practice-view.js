// MEDU1110 Practice Engine: 3-Row Multi-Select Builder, Collapsible Exam Blueprint & Micro-Animations
import { MCQS } from '../data/mcqs.js';
import { SAQS } from '../data/saqs.js';
import { PATHWAYS } from '../data/pathways.js';
import { UNITS } from '../data/units-index.js';
import { formatSaqPrompt, formatSaqAnswer, computeSaqTotalMarks } from '../../shared/js/format.js';

const ALL_QUESTIONS = [
  ...MCQS.map(q => {
    const isPP = Boolean(q.pastPaper) || /PP|MT|Midterm|Final/i.test(`${q.cite || ''} ${q.patternTag || ''} ${q.stem || ''}`);
    return { ...q, qType: 'MCQ', isPP, isMock: !isPP };
  }),
  ...SAQS.map(s => {
    const isPP = Boolean(s.pastPaper) || /PP|MT|Midterm|Final/i.test(`${s.cite || ''} ${s.stem || ''}`);
    return { ...s, qType: 'SAQ', isPP, isMock: !isPP };
  }),
  ...PATHWAYS.map(p => ({ ...p, qType: 'Pathway', isPP: true, isMock: false }))
];

export function renderPracticeView(container, { store, unitFilter = 'all', onHudUpdate }) {
  const selUnits = new Set(unitFilter !== 'all' ? [unitFilter] : UNITS.map(u => u.id));
  const selTypes = new Set(['MCQ', 'SAQ', 'Pathway']);
  const selSources = new Set(['pp', 'mock']);
  const selStatus = new Set(); // optional: 'mistakes', 'due', 'unseen'
  let blueprintOpen = false;
  let shuffled = false;
  let index = 0;
  let scoreCorrect = 0;
  let scoreTotal = 0;
  let streak = 0;

  function getDeck() {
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
        return false;
      });
    }
    if (shuffled) list = [...list].sort(() => Math.random() - 0.5);
    return list;
  }

  function renderPanel(deckLen) {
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
      { id: 'unseen', label: `Unseen (${unseenCount})` }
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
          <p style="margin:2px 0 0;font-size:.86rem;color:var(--ink-secondary)">Multi-select chapters, question types &amp; past-paper filters · Keys 1–5 to answer, Enter for next.</p>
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

  let keyHandler = null;
  function clearKeys() {
    if (keyHandler) { window.removeEventListener('keydown', keyHandler); keyHandler = null; }
  }

  function render() {
    clearKeys();
    const deck = getDeck();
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
    container.innerHTML = `
      <div class="practice-wrap">
        ${renderPanel(total)}
        <div class="mcq-card mcq-card-enter" id="active-q-card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:8px;flex-wrap:wrap">
            <span class="pill pill-accent">${q.id} · Unit ${q.unit} · MCQ</span>
            <span class="mono" style="font-size:.76rem;color:var(--ink-muted)">${index + 1} / ${total} · ${q.patternTag || ''}</span>
          </div>
          <h2 style="font-size:1.08rem;line-height:1.5;margin:0 0 16px">${q.stem}</h2>
          <div id="mcq-opts">
            ${q.options.map((opt, i) => `
              <button class="mcq-opt" data-opt="${i}">
                <span class="mcq-keycap">${letters[i]}</span>
                <span>${opt}</span>
              </button>
            `).join('')}
          </div>
          <div id="mcq-feedback" class="hidden" style="margin-top:14px"></div>
        </div>
      </div>
    `;
    bindPanel();

    const cardEl = container.querySelector('#active-q-card');
    const opts = container.querySelectorAll('.mcq-opt');
    const fb = container.querySelector('#mcq-feedback');
    let answered = false;

    const choose = (chosen) => {
      if (answered) return;
      answered = true;
      const isRight = chosen === q.answer;
      scoreTotal++;
      if (isRight) { scoreCorrect++; streak++; cardEl.classList.add('anim-correct'); }
      else { streak = 0; cardEl.classList.add('anim-wrong'); }

      opts.forEach((b, i) => {
        b.disabled = true;
        if (i === q.answer) b.classList.add('is-correct');
        else if (i === chosen) b.classList.add('is-wrong');
      });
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
          <button class="btn btn-sm btn-secondary" id="mcq-next" style="margin-left:auto">Next (Enter) →</button>
        </div>
      `;
      fb.querySelectorAll('[data-rate]').forEach(rb => {
        rb.addEventListener('click', () => {
          store.reviewCard(q.id, parseInt(rb.dataset.rate, 10));
          if (onHudUpdate) onHudUpdate();
          index++;
          render();
        });
      });
      fb.querySelector('#mcq-next').addEventListener('click', () => { index++; render(); });
    };

    opts.forEach(btn => btn.addEventListener('click', () => choose(parseInt(btn.dataset.opt, 10))));

    keyHandler = (e) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
      if (!answered && ['1', '2', '3', '4', '5'].includes(e.key)) {
        const idx = parseInt(e.key, 10) - 1;
        if (idx < opts.length) choose(idx);
      } else if (answered && e.key === 'Enter') {
        e.preventDefault();
        index++;
        render();
      }
    };
    window.addEventListener('keydown', keyHandler);
  }

  function renderPathwayCard(pw, total) {
    const picked = [];
    container.innerHTML = `
      <div class="practice-wrap">
        ${renderPanel(total)}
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
          <div style="display:flex;gap:8px;margin-top:12px">
            <button class="btn btn-sm btn-primary" id="pw-check">Check Order</button>
            <button class="btn btn-sm btn-secondary" id="pw-clear">Clear</button>
            <button class="btn btn-sm btn-secondary" id="pw-next" style="margin-left:auto">Next →</button>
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
      const ok = JSON.stringify(picked) === JSON.stringify(pw.correctOrder);
      container.querySelector('#pw-fb').innerHTML = ok
        ? `<div class="callout-card is-tutorial"><strong style="color:var(--sage)">Exact Match!</strong></div>`
        : `<div class="callout-card is-cut"><strong>Expected:</strong> ${pw.correctOrder.join(' → ')}</div>`;
    });
    container.querySelector('#pw-next').addEventListener('click', () => { index++; render(); });
  }

  function renderSaqCard(s, total) {
    const totalMarks = computeSaqTotalMarks(s.prompt, s.marks);
    const rubricHtml = (s.rubric || []).length ? `
      <div style="margin-top:12px;padding-top:10px;border-top:1px solid var(--border-rule)">
        <div class="mono" style="font-size:.72rem;font-weight:600;color:var(--ink-muted);text-transform:uppercase;margin-bottom:6px">Marking Scheme (${s.rubric.reduce((a, r) => a + (r.pts || 1), 0)} points)</div>
        <ul class="note-bullets" style="font-size:.86rem;margin:0">
          ${s.rubric.map(r => `<li>${r.text} <span class="cite-tag">${r.pts || 1}m</span></li>`).join('')}
        </ul>
      </div>
    ` : '';
    container.innerHTML = `
      <div class="practice-wrap">
        ${renderPanel(total)}
        <div class="mcq-card mcq-card-enter">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:8px;flex-wrap:wrap">
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
              <span class="pill pill-accent">${s.id} · Unit ${s.unit} · SAQ</span>
              <span class="saq-mark-pill">${totalMarks} marks</span>
              ${s.pastPaper ? `<span class="pill pill-ochre">${s.pastPaper}</span>` : ''}
            </div>
            <span class="mono" style="font-size:.76rem;color:var(--ink-muted)">${index + 1} / ${total}</span>
          </div>
          <h2 style="font-size:1.1rem;margin:0 0 12px">${s.title}</h2>
          ${formatSaqPrompt(s.prompt)}
          <textarea rows="5" style="width:100%;padding:10px;border-radius:8px;border:1px solid var(--border-rule);background:var(--bg-ground);color:var(--ink-primary)" placeholder="Draft your structured SAQ answer…"></textarea>
          <div style="display:flex;gap:8px;margin-top:12px">
            <button class="btn btn-sm btn-primary" id="saq-reveal">Reveal Model Answer</button>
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
    container.querySelector('#saq-reveal').addEventListener('click', () => container.querySelector('#saq-model').classList.remove('hidden'));
    container.querySelector('#saq-next').addEventListener('click', () => { index++; render(); });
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
