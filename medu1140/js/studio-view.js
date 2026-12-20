// MEDU1140 Ethics Studio: Interactive Case Dilemma Analyzer (4-Quadrant) & Moral Theories Comparator
import { CASES, THEORIES } from '../data/cases.js';
import { formatStudyText } from '../../shared/js/format.js';

export function renderStudioView(container, { initialCaseId = null, onCaseChange = null } = {}) {
  const orderedCases = [...CASES].sort((a, b) => a.moduleId.localeCompare(b.moduleId));
  let subMode = 'cases';
  let activeCaseId = orderedCases.some(c => c.id === initialCaseId) ? initialCaseId : orderedCases[0].id;
  let revealWalkthrough = false;

  function render() {
    const c = orderedCases.find(x => x.id === activeCaseId) || orderedCases[0];

    container.innerHTML = `
      <div class="eth-studio-shell">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:18px">
          <div>
            <h1 class="display" style="margin:0 0 4px;font-size:1.85rem">Ethics Studio</h1>
            <p style="margin:0;color:var(--ink-secondary);font-size:.9rem">Interactive Jonsen Four-Quadrant case analyzer &amp; moral theories comparator for tutorials and essays.</p>
          </div>
          <div class="eth-seg" role="tablist">
            <button class="eth-seg-btn ${subMode === 'cases' ? 'is-active' : ''}" data-sm="cases">Case Dilemmas (${CASES.length})</button>
            <button class="eth-seg-btn ${subMode === 'theories' ? 'is-active' : ''}" data-sm="theories">Moral Theories</button>
          </div>
        </div>

        ${subMode === 'cases' ? `
          <div class="eth-chip-row" style="margin-bottom:14px">
            ${orderedCases.map(cs => `<button class="ch-pill ${cs.id === activeCaseId ? 'is-active' : ''}" data-cid="${cs.id}" style="padding:5px 11px;font-size:.76rem"><span class="mono" style="opacity:.75">${cs.moduleId.replace('M', '').padStart(2, '0')}</span> ${cs.title.split(':')[0]}</button>`).join('')}
          </div>

          <section class="eth-panel" style="margin-bottom:16px">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">
              <h2 class="display" style="margin:0;font-size:1.35rem">${c.title}</h2>
              <span class="pill pill-accent">Module ${c.moduleId.replace('M', '').padStart(2, '0')}</span>
            </div>
            <div class="eth-subbox" style="font-size:.96rem;line-height:1.58">${c.prompt}</div>

            <div class="eth-quad-grid">
              <div class="eth-quad-card"><div class="eth-quad-title">1. Medical Indications</div><div style="font-size:.86rem;line-height:1.5">${c.quadrants.medical}</div></div>
              <div class="eth-quad-card"><div class="eth-quad-title">2. Patient Preferences</div><div style="font-size:.86rem;line-height:1.5">${c.quadrants.preferences}</div></div>
              <div class="eth-quad-card"><div class="eth-quad-title">3. Quality of Life</div><div style="font-size:.86rem;line-height:1.5">${c.quadrants.qol}</div></div>
              <div class="eth-quad-card"><div class="eth-quad-title">4. Contextual Features</div><div style="font-size:.86rem;line-height:1.5">${c.quadrants.context}</div></div>
            </div>

            <div>
              <div class="mono" style="font-size:.72rem;font-weight:700;color:var(--ink-muted);margin-bottom:6px;text-transform:uppercase">Principles in Tension</div>
              <div class="eth-grid">
                ${c.principles.map(p => `<div class="eth-principle-row"><strong>${p.name}</strong><span style="font-size:.8rem;color:var(--ink-secondary);text-align:right">${p.stance}</span></div>`).join('')}
              </div>
            </div>

            <div style="display:flex;gap:10px;align-items:center">
              <button class="btn btn-primary" id="btn-toggle-walk">${revealWalkthrough ? 'Hide Ethical Analysis' : 'Reveal Structured Analysis'}</button>
            </div>
            ${revealWalkthrough ? `<div class="eth-callout"><strong>Structured Reasoning:</strong> ${formatStudyText(c.walkthrough)}</div>` : ''}
          </section>
        ` : `
          <div class="eth-grid">
            ${THEORIES.map(t => `
              <article class="eth-panel">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
                  <h2 class="display" style="margin:0;font-size:1.22rem">${t.name}</h2>
                  <span class="pill pill-accent">${t.lens}</span>
                </div>
                <div class="eth-subbox"><strong>Core Rule:</strong> ${t.rule}</div>
                <div style="font-size:.84rem;color:var(--ink-secondary)"><strong>Key Limitation:</strong> ${t.limit}</div>
              </article>
            `).join('')}
          </div>
        `}
      </div>
    `;

    container.querySelectorAll('[data-sm]').forEach(b => b.addEventListener('click', () => { subMode = b.dataset.sm; render(); }));
    container.querySelectorAll('[data-cid]').forEach(b => b.addEventListener('click', () => {
      activeCaseId = b.dataset.cid;
      revealWalkthrough = false;
      onCaseChange?.(activeCaseId);
      render();
    }));
    container.querySelector('#btn-toggle-walk')?.addEventListener('click', () => { revealWalkthrough = !revealWalkthrough; render(); });
  }

  render();
}
