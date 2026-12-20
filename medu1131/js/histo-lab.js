// MEDU1131 Histology Lab: Virtual Spot Test Simulator, Look-Alike Arena & Stain Matrix
import { SPOT_ITEMS } from '../data/spot-items.js';
import { LOOKALIKES, STAINS } from '../data/lookalikes.js';

let spotTimerId = null;

export function cleanupHistoLab() {
  if (spotTimerId) {
    clearInterval(spotTimerId);
    spotTimerId = null;
  }
}

function openLightbox(src, caption) {
  const lb = document.createElement('div');
  lb.className = 'med-lightbox';
  lb.innerHTML = `<img src="${src}" alt="${caption}" /><div style="color:#EDF1F3;margin-top:12px;font-size:.9rem;text-align:center">${caption}</div><button class="btn btn-sm btn-secondary" style="margin-top:12px">Close (ESC)</button>`;
  const close = () => { lb.remove(); window.removeEventListener('keydown', esc, true); };
  function esc(ev) { if (ev.key === 'Escape') { ev.preventDefault(); close(); } }
  lb.addEventListener('click', e => { if (e.target === lb || e.target.tagName === 'BUTTON') close(); });
  window.addEventListener('keydown', esc, true);
  document.body.appendChild(lb);
}

export function renderHistoLab(container, { subtool = 'spot', onSubtoolChange, store, onHudUpdate }) {
  cleanupHistoLab();
  let mode = ['spot', 'lookalikes', 'stains'].includes(subtool) ? subtool : 'spot';
  let spotIdx = 0;
  let timerEnabled = false;
  let timeLeft = 60;
  let stainQuery = '';

  function startTimerIfNeeded() {
    cleanupHistoLab();
    if (!timerEnabled || mode !== 'spot') return;
    timeLeft = 60;
    const tick = () => {
      const el = container.querySelector('#spot-timer-val');
      if (!el) { cleanupHistoLab(); return; }
      el.textContent = `${timeLeft}s`;
      el.classList.toggle('is-urgent', timeLeft <= 15);
      if (timeLeft <= 0) {
        cleanupHistoLab();
        container.querySelector('#spot-answer-box')?.classList.remove('hidden');
      } else {
        timeLeft -= 1;
      }
    };
    tick();
    spotTimerId = setInterval(tick, 1000);
  }

  function render() {
    cleanupHistoLab();
    const tabs = `
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:12px;margin-bottom:18px">
        <div>
          <h1 class="display" style="margin:0 0 4px;font-size:1.85rem">Histology Lab</h1>
          <p style="margin:0;color:var(--ink-secondary);font-size:.9rem">Virtual Spot Test with real micrographs, confusing-tissue arena &amp; stain hallmarks.</p>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          <button class="ch-pill ${mode === 'spot' ? 'is-active' : ''}" data-hmode="spot">Virtual Spot Test</button>
          <button class="ch-pill ${mode === 'lookalikes' ? 'is-active' : ''}" data-hmode="lookalikes">Look-Alike Arena</button>
          <button class="ch-pill ${mode === 'stains' ? 'is-active' : ''}" data-hmode="stains">Stain Matrix</button>
        </div>
      </div>
    `;

    let body = '';
    if (mode === 'spot') {
      const item = SPOT_ITEMS[spotIdx];
      body = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;flex-wrap:wrap;gap:8px">
          <div class="mono" style="font-size:.8rem;color:var(--ink-secondary)">Station <strong>${spotIdx + 1} / ${SPOT_ITEMS.length}</strong> · Unit ${item.unit}</div>
          <div style="display:flex;gap:8px;align-items:center">
            <button class="btn btn-sm ${timerEnabled ? 'btn-primary' : 'btn-secondary'}" id="spot-timer-toggle">${timerEnabled ? '60s Timer: ON' : '60s Timer: OFF'}</button>
            ${timerEnabled ? `<span class="spot-timer" id="spot-timer-val">60s</span>` : ''}
          </div>
        </div>
        <div class="spot-grid">
          <div class="spot-stage" id="spot-zoom" title="Click to zoom micrograph">
            <img src="${item.img}" alt="Histology spot test micrograph" />
          </div>
          <div class="spot-panel">
            <div style="font-weight:700;font-size:.95rem">CUHK 3-Part Spot Prompt</div>
            <div style="font-size:.88rem;line-height:1.65;color:var(--ink-secondary)">
              <div><strong>(a)</strong> Identify this tissue / structure.</div>
              <div><strong>(b)</strong> Give ONE anatomical location / example.</div>
              <div><strong>(c)</strong> State ONE diagnostic hallmark or function.</div>
            </div>
            <textarea style="width:100%;min-height:80px;padding:9px 11px;border-radius:8px;border:1px solid var(--border-rule);background:var(--bg-ground);color:var(--ink-primary);font-size:.88rem" placeholder="(a) ... (b) ... (c) ..."></textarea>
            <button class="btn btn-primary" id="spot-reveal">Reveal Answer</button>
            <div id="spot-answer-box" class="hidden" style="padding:12px;border-radius:9px;background:var(--sage-soft);border-left:3px solid var(--sage);font-size:.86rem;line-height:1.58">
              <div><strong>(a) Identify:</strong> ${item.identify}</div>
              <div style="margin-top:4px"><strong>(b) Example:</strong> ${item.example}</div>
              <div style="margin-top:4px"><strong>(c) Hallmark:</strong> ${item.hallmark}</div>
            </div>
            <div style="display:flex;justify-content:space-between;margin-top:auto;padding-top:6px">
              <button class="btn btn-sm btn-secondary" id="spot-prev">← Prev</button>
              <button class="btn btn-sm btn-primary" id="spot-next">Next Station →</button>
            </div>
          </div>
        </div>
      `;
    } else if (mode === 'lookalikes') {
      body = `
        <div class="lookalike-grid">
          ${LOOKALIKES.map(la => `
            <article class="lookalike-card">
              <div style="display:flex;justify-content:space-between;align-items:center">
                <strong style="font-size:.95rem">${la.title}</strong>
                <span class="pill pill-accent">${la.unit}</span>
              </div>
              <div class="la-vs-row">
                <div class="la-side"><strong>${la.aName}</strong>${la.aBody}</div>
                <div class="la-side"><strong>${la.bName}</strong>${la.bBody}</div>
              </div>
            </article>
          `).join('')}
        </div>
      `;
    } else {
      const q = stainQuery.trim().toLowerCase();
      const filtered = STAINS.filter(s => !q || (s.name + ' ' + s.target + ' ' + s.result).toLowerCase().includes(q));
      body = `
        <div style="margin-bottom:14px">
          <input id="stain-search" type="search" value="${stainQuery}" placeholder="Filter stains (e.g. PAS, collagen, myelin, elastic)…" style="width:100%;max-width:420px;padding:8px 12px;border-radius:8px;border:1px solid var(--border-rule);background:var(--bg-sheet);color:var(--ink-primary);font-size:.9rem" />
        </div>
        <div class="stain-grid">
          ${filtered.map(s => `
            <article class="stain-card">
              <div class="stain-swatch" style="background:${s.color}"></div>
              <strong style="font-size:.96rem;display:block;margin-bottom:2px">${s.name}</strong>
              <div class="mono" style="font-size:.72rem;color:var(--accent);margin-bottom:6px">${s.target}</div>
              <p style="margin:0;font-size:.85rem;color:var(--ink-secondary);line-height:1.5">${s.result}</p>
            </article>
          `).join('')}
        </div>
      `;
    }

    container.innerHTML = `<div class="histo-lab-shell">${tabs}${body}</div>`;

    container.querySelectorAll('[data-hmode]').forEach(b => b.addEventListener('click', () => {
      mode = b.dataset.hmode;
      onSubtoolChange?.(mode);
      render();
    }));

    if (mode === 'spot') {
      const item = SPOT_ITEMS[spotIdx];
      container.querySelector('#spot-zoom')?.addEventListener('click', () => openLightbox(item.img, `Station ${spotIdx + 1}: Reveal in panel`));
      container.querySelector('#spot-reveal')?.addEventListener('click', () => {
        container.querySelector('#spot-answer-box')?.classList.remove('hidden');
        cleanupHistoLab();
        store?.reviewCard(item.id, 3);
        onHudUpdate?.();
      });
      container.querySelector('#spot-timer-toggle')?.addEventListener('click', () => {
        timerEnabled = !timerEnabled;
        render();
      });
      container.querySelector('#spot-prev')?.addEventListener('click', () => { spotIdx = (spotIdx - 1 + SPOT_ITEMS.length) % SPOT_ITEMS.length; render(); });
      container.querySelector('#spot-next')?.addEventListener('click', () => { spotIdx = (spotIdx + 1) % SPOT_ITEMS.length; render(); });
      startTimerIfNeeded();
    } else if (mode === 'stains') {
      const inp = container.querySelector('#stain-search');
      inp?.addEventListener('input', () => {
        stainQuery = inp.value;
        const pos = inp.selectionStart;
        render();
        const nextInp = container.querySelector('#stain-search');
        nextInp?.focus();
        try { nextInp?.setSelectionRange(pos, pos); } catch { /* ignore */ }
      });
    }
  }

  render();
}
