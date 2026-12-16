// MEDF1010 Exam Practice Engine: FSRS Drill, SAQ Pool (L06-L12), Question Bank & Mistake Notebook
import { BASE_ITEMS, EXTRA_SAQ_ITEMS } from '../data/extracted-bench.js';
import { LECTURES } from '../data/lectures-index.js';

const ALL_ITEMS = [...BASE_ITEMS, ...EXTRA_SAQ_ITEMS];

export function renderPracticeView(container, { store, mode = 'drill', topicFilter = 'all', onHudUpdate }) {
  let activeMode = mode;
  let activeTopic = topicFilter;
  let index = 0;

  function filteredItems() {
    let list = activeTopic === 'all' ? ALL_ITEMS : ALL_ITEMS.filter(it => it.topicId === activeTopic);
    if (activeMode === 'saq') list = list.filter(it => it.isSaq);
    else if (activeMode === 'mistakes') {
      const mIds = new Set(store.getMistakeIds());
      list = list.filter(it => mIds.has(it.id));
    }
    return list;
  }

  function renderHeader() {
    const opts = [`<option value="all">All Lectures (L01–L12)</option>`]
      .concat(LECTURES.map(l => `<option value="${l.id}" ${activeTopic === l.id ? 'selected' : ''}>${l.code}: ${l.title.split('(')[0].trim()}</option>`))
      .join('');
    return `
      <div class="submode-bar">
        <button class="btn btn-sm ${activeMode === 'drill' ? 'btn-primary' : 'btn-secondary'}" data-pmode="drill">FSRS Drill (${ALL_ITEMS.length})</button>
        <button class="btn btn-sm ${activeMode === 'saq' ? 'btn-primary' : 'btn-secondary'}" data-pmode="saq">SAQ Pool (${ALL_ITEMS.filter(i => i.isSaq).length})</button>
        <button class="btn btn-sm ${activeMode === 'bank' ? 'btn-primary' : 'btn-secondary'}" data-pmode="bank">Question Bank</button>
        <button class="btn btn-sm ${activeMode === 'mistakes' ? 'btn-primary' : 'btn-secondary'}" data-pmode="mistakes">Mistakes (${store.getMistakeIds().length})</button>
        <select id="medf-topic-filter" class="btn btn-sm btn-secondary" style="margin-left:auto">${opts}</select>
      </div>
    `;
  }

  function renderBank() {
    const list = filteredItems().slice(0, 60);
    container.innerHTML = `
      <div class="practice-wrap">
        ${renderHeader()}
        <div class="overview-grid" style="grid-template-columns:1fr">
          ${list.map(it => `
            <div class="unit-card">
              <div style="display:flex;justify-content:space-between;gap:8px">
                <span class="pill pill-accent">${it.topicId} · ${it.isSaq ? 'SAQ' : it.type || 'Item'}</span>
                <span class="mono" style="font-size:.74rem;color:var(--ink-muted)">${it.source || ''}</span>
              </div>
              <div style="font-size:.94rem;font-weight:600">${it.prompt}</div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
    bindHeader();
  }

  function renderDrill() {
    const list = filteredItems();
    if (!list.length) {
      container.innerHTML = `<div class="practice-wrap">${renderHeader()}<div class="mcq-card">No items in this filter.</div></div>`;
      bindHeader();
      return;
    }
    if (index >= list.length) index = 0;
    const it = list[index];

    container.innerHTML = `
      <div class="practice-wrap">
        ${renderHeader()}
        <div class="mcq-card">
          <div style="display:flex;justify-content:space-between;margin-bottom:10px;gap:8px;flex-wrap:wrap">
            <span class="pill pill-accent">${it.topicId} · ${it.isSaq ? 'SAQ' : 'Active Recall'}</span>
            <span class="mono" style="font-size:.76rem;color:var(--ink-muted)">${index + 1} / ${list.length} · ${it.source || ''}</span>
          </div>
          <h2 style="font-size:1.06rem;line-height:1.5;margin:0 0 14px">${it.prompt}</h2>
          ${Array.isArray(it.options) ? `
            <div id="medf-mcq-opts">
              ${it.options.map((opt, i) => `
                <button class="mcq-opt" data-opt="${i}">
                  <span class="mono" style="font-weight:600">${['A', 'B', 'C', 'D', 'E'][i] || i + 1}.</span>
                  <span>${opt}</span>
                </button>
              `).join('')}
            </div>
            <div style="display:flex;gap:8px;margin-top:12px">
              <button class="btn btn-sm btn-secondary" id="drill-next" style="margin-left:auto">Next →</button>
            </div>
          ` : `
            <textarea id="drill-ans" rows="4" style="width:100%;padding:10px;border-radius:8px;border:1px solid var(--border-rule);background:var(--bg-ground)" placeholder="${it.placeholder || 'Type your answer from memory…'}"></textarea>
            <div style="display:flex;gap:8px;margin-top:12px">
              <button class="btn btn-sm btn-primary" id="drill-check">Check & Reveal Key Points</button>
              <button class="btn btn-sm btn-secondary" id="drill-next" style="margin-left:auto">Next →</button>
            </div>
          `}
          <div id="drill-fb" class="hidden" style="margin-top:14px"></div>
        </div>
      </div>
    `;
    bindHeader();

    const showFeedback = () => {
      const fb = container.querySelector('#drill-fb');
      fb.classList.remove('hidden');
      const units = (it.conceptUnits || []).map(u => `<li>${u.label}</li>`).join('');
      const parts = (it.saqParts || []).map(p => `<li><strong>${p.label} (${p.marks}m):</strong> ${p.placeholder || ''}</li>`).join('');
      fb.innerHTML = `
        <div class="callout-card is-radar" style="margin-bottom:10px">
          <div class="callout-title" style="color:var(--accent)">Key Concept Units</div>
          <ul class="note-bullets" style="font-size:.9rem">${units || parts || `<li>${it.explanation || it.modelAnswer || 'Review lecture notes for full marking points.'}</li>`}</ul>
        </div>
        <div class="fsrs-bar">
          <span class="mono" style="font-size:.78rem;color:var(--ink-muted);align-self:center">FSRS Rate:</span>
          <button class="btn btn-sm btn-secondary" data-rate="1">Again</button>
          <button class="btn btn-sm btn-secondary" data-rate="2">Hard</button>
          <button class="btn btn-sm btn-primary" data-rate="3">Good</button>
          <button class="btn btn-sm btn-secondary" data-rate="4">Easy</button>
        </div>
      `;
      fb.querySelectorAll('[data-rate]').forEach(rb => {
        rb.addEventListener('click', () => {
          store.reviewCard(it.id, parseInt(rb.dataset.rate, 10));
          if (onHudUpdate) onHudUpdate();
          index++;
          render();
        });
      });
    };

    container.querySelector('#drill-check')?.addEventListener('click', showFeedback);
    const mcqOpts = container.querySelectorAll('#medf-mcq-opts .mcq-opt');
    mcqOpts.forEach(btn => {
      btn.addEventListener('click', () => {
        const chosen = parseInt(btn.dataset.opt, 10);
        mcqOpts.forEach((b, i) => {
          b.disabled = true;
          if (i === it.answer) b.classList.add('is-correct');
          else if (i === chosen) b.classList.add('is-wrong');
        });
        showFeedback();
      });
    });
    container.querySelector('#drill-next').addEventListener('click', () => { index++; render(); });
  }

  function bindHeader() {
    container.querySelectorAll('[data-pmode]').forEach(b => {
      b.addEventListener('click', () => { activeMode = b.dataset.pmode; index = 0; render(); });
    });
    container.querySelector('#medf-topic-filter').addEventListener('change', e => {
      activeTopic = e.target.value; index = 0; render();
    });
  }

  function render() {
    if (activeMode === 'bank') renderBank();
    else renderDrill();
  }

  render();
}
