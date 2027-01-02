// Histology Lab: name an unlabelled micrograph, compare look-alikes, look up a stain
import { SPOT_ITEMS } from '../data/spot-items.js';
import { LOOKALIKES, STAINS } from '../data/lookalikes.js';
import { mountFind } from './find-slide.js';
import { openLightbox } from '../../shared/js/shell.js';
import { formatStudyText } from '../../shared/js/format.js';

const SECONDS = 60;
const MODES = [['find', 'Find it'], ['spot', 'Spot test'], ['lookalikes', 'Look-alikes'], ['stains', 'Stains']];
const FIND_ORDER = ['columnar', 'skeletal', 'squamous', 'bone', 'fat', 'trachea', 'neuron', 'smooth', 'loose', 'transitional', 'elasticcart', 'elastic'];
let timer = null;

export function cleanupHistoLab() {
  clearInterval(timer);
  timer = null;
}

const shuffled = (item) => { // same order every time a station opens, but different between stations
  const seed = Number(item.id.slice(2)), all = [item.name, ...item.wrong];
  return all.map((t, i) => [((i + 1) * (seed + 3) * 7919) % 101, t]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
};

export function renderHistoLab(container, { subtool = 'spot', onSubtoolChange, store, onHudUpdate }) {
  cleanupHistoLab();
  let mode = MODES.some(m => m[0] === subtool) ? subtool : 'spot';
  let idx = 0, timed = false;
  const picked = {}; // station id -> chosen name ('' when time ran out)

  function spotHtml() {
    const item = SPOT_ITEMS[idx], done = item.id in picked, right = picked[item.id] === item.name;
    const tried = Object.keys(picked).length, score = SPOT_ITEMS.filter(i => picked[i.id] === i.name).length;
    return `
      <div class="spot-bar">
        <span>Picture ${idx + 1} of ${SPOT_ITEMS.length}${tried ? ` · ${score}/${tried} right` : ''}</span>
        <div>${timed && !done ? `<span class="spot-timer" id="spot-time">${SECONDS}s</span>` : ''}<button class="btn btn-sm btn-secondary" id="spot-timed" aria-pressed="${timed}">${timed ? 'Timer on' : 'Timer off'}</button></div>
      </div>
      <div class="spot-grid">
        <button class="spot-stage" id="spot-zoom" aria-label="Enlarge the picture"><img src="${item.img}" alt="Unlabelled micrograph" /></button>
        <div>
          <p class="spot-q">What is this?</p>
          ${shuffled(item).map(o => `<button class="mcq-opt ${done && o === item.name ? 'is-correct' : done && o === picked[item.id] ? 'is-wrong' : ''}" data-opt="${o.replace(/&/g, '&amp;')}" ${done ? 'disabled' : ''}>${o.replace(/&/g, '&amp;')}</button>`).join('')}
          ${done ? `<div class="spot-answer ${right ? '' : 'is-wrong'}" role="status">
            <p><strong>${right ? 'Right.' : picked[item.id] ? 'Not this time.' : 'Time is up.'}</strong> ${formatStudyText(item.why)}</p>
            <p>Found in: ${item.where}.</p>
            <p><a href="#unit/${item.unit}">Read unit ${item.unit}</a></p>
          </div>` : ''}
          <div class="spot-nav"><button class="btn btn-sm btn-secondary" data-step="-1">Back</button><button class="btn btn-sm ${done ? 'btn-primary' : 'btn-secondary'}" data-step="1">${done ? 'Next picture' : 'Skip'}</button></div>
        </div>
      </div>`;
  }

  const side = ([name, body, img]) => `<div class="la-side">${img ? `<img src="./assets/figures/spot_${img}.webp" alt="${name} under the microscope" loading="lazy" decoding="async" />` : ''}<b class="la-name">${name}</b><p>${formatStudyText(body)}</p></div>`;
  const lookHtml = () => `<div class="lookalike-grid">${LOOKALIKES.map(l => `<article><p class="la-ask">${l.ask}</p><div class="la-vs-row">${side(l.a)}${side(l.b)}</div></article>`).join('')}</div>`;
  const stainHtml = () => `<div class="stain-grid">${STAINS.map(s => `
    <article class="stain-card"><div class="stain-swatch" style="background:${s.color}"></div><strong>${s.name.replace(/&/g, '&amp;')}</strong><p>${s.target}</p><p>${formatStudyText(s.result)}</p></article>`).join('')}</div>`;

  function answer(name) {
    const item = SPOT_ITEMS[idx];
    if (item.id in picked) return;
    picked[item.id] = name;
    store?.reviewCard(item.id, name === item.name ? 3 : 1);
    onHudUpdate?.();
    render();
  }

  function render() {
    cleanupHistoLab();
    container.innerHTML = `
      <div class="histo-lab-shell">
        <div class="lab-head">
          <div><h1 class="display">Histology Lab</h1><p>${{ find: 'Name the tissue, then tap the parts on a real slide.', spot: 'Name each tissue, then check how you could tell.', lookalikes: 'Pairs that get mixed up, and the one question that separates them.', stains: 'What each stain colors, and why you would choose it.' }[mode]}</p></div>
          <div class="lab-modes">${MODES.map(([id, t]) => `<button class="ch-pill ${mode === id ? 'is-active' : ''}" data-hmode="${id}" aria-pressed="${mode === id}">${t}</button>`).join('')}</div>
        </div>
        ${mode === 'find' ? '<div data-find></div>' : mode === 'spot' ? spotHtml() : mode === 'lookalikes' ? lookHtml() : stainHtml()}
        ${mode === 'stains' || mode === 'find' ? '' : '<p class="xp-note">Most pictures: OpenStax Anatomy and Physiology, CC BY. The transitional, PAS, pancreas and growth plate pictures come from the lecture slides.</p>'}
      </div>`;
    container.querySelectorAll('[data-hmode]').forEach(b => b.addEventListener('click', () => { mode = b.dataset.hmode; onSubtoolChange?.(mode); render(); }));
    if (mode === 'find') mountFind(container.querySelector('[data-find]'), FIND_ORDER);
    if (mode !== 'spot') return;
    const item = SPOT_ITEMS[idx];
    container.querySelector('#spot-zoom').addEventListener('click', () => openLightbox(item.img, item.id in picked ? item.name : 'What is this?'));
    container.querySelectorAll('[data-opt]').forEach(b => b.addEventListener('click', () => answer(b.dataset.opt)));
    container.querySelectorAll('[data-step]').forEach(b => b.addEventListener('click', () => { idx = (idx + Number(b.dataset.step) + SPOT_ITEMS.length) % SPOT_ITEMS.length; render(); }));
    container.querySelector('#spot-timed').addEventListener('click', () => { timed = !timed; render(); });
    if (timed && !(item.id in picked)) {
      let left = SECONDS;
      timer = setInterval(() => {
        const el = container.querySelector('#spot-time');
        if (!el) return cleanupHistoLab();
        left -= 1;
        el.textContent = `${left}s`;
        el.classList.toggle('is-urgent', left <= 15);
        if (left <= 0) answer('');
      }, 1000);
    }
  }

  render();
}
