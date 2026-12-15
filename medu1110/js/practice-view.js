// MEDU1110 Exam Practice Engine: 5-Min Sprint, MCQ Drill, Pathway Sequencer, SAQ Studio & Mistake Notebook
import { MCQS } from '../data/mcqs.js';
import { SAQS } from '../data/saqs.js';
import { PATHWAYS } from '../data/pathways.js';
import { UNITS } from '../data/units-index.js';

export function renderPracticeView(container, { store, mode = 'mcq', unitFilter = 'all', onHudUpdate }) {
  let activeMode = mode;
  let activeUnit = unitFilter;
  let index = 0;

  function filteredMcqs() {
    let list = activeUnit === 'all' ? MCQS : MCQS.filter(m => m.unit === activeUnit);
    if (activeMode === 'mistakes') {
      const mIds = new Set(store.getMistakeIds());
      list = list.filter(m => mIds.has(m.id));
    } else if (activeMode === 'sprint') {
      list = [...list].sort(() => Math.random() - 0.5).slice(0, 10);
    }
    return list;
  }

  function renderHeader() {
    const unitOpts = [`<option value="all">All Units (00–07)</option>`]
      .concat(UNITS.map(u => `<option value="${u.id}" ${activeUnit === u.id ? 'selected' : ''}>Unit ${u.id}: ${u.shortTitle}</option>`))
      .join('');

    return `
      <div class="submode-bar">
        <button class="btn btn-sm ${activeMode === 'mcq' ? 'btn-primary' : 'btn-secondary'}" data-pmode="mcq">MCQ Drill (${MCQS.length})</button>
        <button class="btn btn-sm ${activeMode === 'sprint' ? 'btn-primary' : 'btn-secondary'}" data-pmode="sprint">5-Min Sprint (10 Q)</button>
        <button class="btn btn-sm ${activeMode === 'pathway' ? 'btn-primary' : 'btn-secondary'}" data-pmode="pathway">Pathway Sequencer (${PATHWAYS.length})</button>
        <button class="btn btn-sm ${activeMode === 'saq' ? 'btn-primary' : 'btn-secondary'}" data-pmode="saq">SAQ Studio (${SAQS.length})</button>
        <button class="btn btn-sm ${activeMode === 'mistakes' ? 'btn-primary' : 'btn-secondary'}" data-pmode="mistakes">Mistake Notebook (${store.getMistakeIds().length})</button>
        <select id="prac-unit-filter" class="btn btn-sm btn-secondary" style="margin-left:auto">${unitOpts}</select>
      </div>
    `;
  }

  function renderMcq() {
    const list = filteredMcqs();
    if (!list.length) {
      container.innerHTML = `<div class="practice-wrap">${renderHeader()}<div class="mcq-card">No questions in this filter. Great job!</div></div>`;
      bindHeader();
      return;
    }
    if (index >= list.length) index = 0;
    const q = list[index];
    const letters = ['A', 'B', 'C', 'D', 'E'];

    container.innerHTML = `
      <div class="practice-wrap">
        ${renderHeader()}
        <div class="mcq-card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:8px;flex-wrap:wrap">
            <span class="pill pill-accent">${q.id} · Unit ${q.unit}</span>
            <span class="mono" style="font-size:.76rem;color:var(--ink-muted)">${index + 1} / ${list.length} · ${q.patternTag || ''}</span>
          </div>
          <h2 style="font-size:1.08rem;line-height:1.5;margin:0 0 16px">${q.stem}</h2>
          <div id="mcq-opts">
            ${q.options.map((opt, i) => `
              <button class="mcq-opt" data-opt="${i}">
                <span class="mono" style="font-weight:600">${letters[i]}.</span>
                <span>${opt}</span>
              </button>
            `).join('')}
          </div>
          <div id="mcq-feedback" class="hidden" style="margin-top:14px"></div>
        </div>
      </div>
    `;
    bindHeader();

    const opts = container.querySelectorAll('.mcq-opt');
    const fb = container.querySelector('#mcq-feedback');
    opts.forEach(btn => {
      btn.addEventListener('click', () => {
        const chosen = parseInt(btn.dataset.opt, 10);
        opts.forEach((b, i) => {
          b.disabled = true;
          if (i === q.answer) b.classList.add('is-correct');
          else if (i === chosen) b.classList.add('is-wrong');
        });
        fb.classList.remove('hidden');
        fb.innerHTML = `
          <div class="callout-card is-radar" style="margin-bottom:10px">
            <div class="callout-title" style="color:var(--accent)">Takeaway</div>
            <div style="font-size:.9rem">${q.takeaway || ''}</div>
          </div>
          <div class="fsrs-bar">
            <span class="mono" style="font-size:.78rem;color:var(--ink-muted);align-self:center">FSRS Rate:</span>
            <button class="btn btn-sm btn-secondary" data-rate="1">Again</button>
            <button class="btn btn-sm btn-secondary" data-rate="2">Hard</button>
            <button class="btn btn-sm btn-primary" data-rate="3">Good</button>
            <button class="btn btn-sm btn-secondary" data-rate="4">Easy</button>
            <button class="btn btn-sm btn-secondary" id="mcq-next" style="margin-left:auto">Next →</button>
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
      });
    });
  }

  function renderPathway() {
    const list = activeUnit === 'all' ? PATHWAYS : PATHWAYS.filter(p => p.unit === activeUnit);
    if (!list.length) {
      container.innerHTML = `<div class="practice-wrap">${renderHeader()}<div class="mcq-card">No pathways for this unit.</div></div>`;
      bindHeader();
      return;
    }
    if (index >= list.length) index = 0;
    const pw = list[index];
    const picked = [];

    container.innerHTML = `
      <div class="practice-wrap">
        ${renderHeader()}
        <div class="mcq-card">
          <div style="display:flex;justify-content:space-between;margin-bottom:10px">
            <span class="pill pill-accent">${pw.id} · Unit ${pw.unit}</span>
            <span class="mono" style="font-size:.76rem;color:var(--ink-muted)">${index + 1} / ${list.length}</span>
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
    bindHeader();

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

  function renderSaq() {
    const list = activeUnit === 'all' ? SAQS : SAQS.filter(s => s.unit === activeUnit);
    if (!list.length) {
      container.innerHTML = `<div class="practice-wrap">${renderHeader()}<div class="mcq-card">No SAQs for this unit.</div></div>`;
      bindHeader();
      return;
    }
    if (index >= list.length) index = 0;
    const s = list[index];

    container.innerHTML = `
      <div class="practice-wrap">
        ${renderHeader()}
        <div class="mcq-card">
          <div style="display:flex;justify-content:space-between;margin-bottom:10px">
            <span class="pill pill-accent">${s.id} · Unit ${s.unit} (${s.marks} marks)</span>
            <span class="mono" style="font-size:.76rem;color:var(--ink-muted)">${index + 1} / ${list.length}</span>
          </div>
          <h2 style="font-size:1.1rem;margin:0 0 8px">${s.title}</h2>
          <p style="font-size:.94rem;line-height:1.55;margin:0 0 14px">${s.prompt}</p>
          <textarea rows="5" style="width:100%;padding:10px;border-radius:8px;border:1px solid var(--border-rule);background:var(--bg-ground)" placeholder="Draft your structured SAQ answer…"></textarea>
          <div style="display:flex;gap:8px;margin-top:12px">
            <button class="btn btn-sm btn-primary" id="saq-reveal">Reveal Model Answer</button>
            <button class="btn btn-sm btn-secondary" id="saq-next" style="margin-left:auto">Next SAQ →</button>
          </div>
          <div id="saq-model" class="hidden" style="margin-top:14px">
            <div class="callout-card is-radar">
              <div class="callout-title" style="color:var(--accent)">Model Answer & Marking Points</div>
              <pre style="white-space:pre-wrap;font-family:inherit;font-size:.88rem;margin:0">${s.modelAnswer || (s.markingPoints || []).join('\n• ')}</pre>
            </div>
          </div>
        </div>
      </div>
    `;
    bindHeader();
    container.querySelector('#saq-reveal').addEventListener('click', () => {
      container.querySelector('#saq-model').classList.remove('hidden');
    });
    container.querySelector('#saq-next').addEventListener('click', () => { index++; render(); });
  }

  function bindHeader() {
    container.querySelectorAll('[data-pmode]').forEach(b => {
      b.addEventListener('click', () => { activeMode = b.dataset.pmode; index = 0; render(); });
    });
    container.querySelector('#prac-unit-filter').addEventListener('change', e => {
      activeUnit = e.target.value; index = 0; render();
    });
  }

  function render() {
    if (activeMode === 'pathway') renderPathway();
    else if (activeMode === 'saq') renderSaq();
    else renderMcq();
  }

  render();
}
