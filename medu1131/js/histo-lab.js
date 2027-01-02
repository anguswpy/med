// Histology Lab: read slides on a microscope, sit a typed spot test, tell look-alikes apart, look up a stain
import { FIND, TRAY } from '../data/find-slides.js';
import { STATIONS, grade } from '../data/stations.js';
import { LOOKALIKES, STAINS } from '../data/lookalikes.js';
import { UNITS_BY_ID } from '../data/units-index.js';
import { mountFind, creditHtml } from './find-slide.js';
import { createScope } from './microscope.js';
import { recordAnswer } from '../../shared/js/practice-deck.js';
import { formatStudyText } from '../../shared/js/format.js';

const SECONDS = 60;
const MODES = [['scope', 'Microscope'], ['spot', 'Spot test'], ['lookalikes', 'Look-alikes'], ['stains', 'Stains']];
const ORDER = TRAY.flatMap(t => t[1]);
const LEAD = {
  scope: 'Pick a slide, see its parts, then test yourself on it.',
  spot: 'One slide, one question, one short typed answer, as in the exam.',
  lookalikes: 'Two real slides, one question that separates them.',
  stains: 'What each stain colors, and why you would choose it.'
};
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const mix = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const seenKey = (id) => `slide/${id}`;

let timer = null;
let run = null; // the test in progress, kept so that opening a slide and coming back does not lose it
const setup = { unit: 'all', size: 10, exam: false };
export const STATION_IDS = STATIONS.map(s => s.id);

export function cleanupHistoLab() { clearInterval(timer); timer = null; }

// Due first, then past mistakes, then new ones, then the weakest
function pickStations(store, { unit, size }) {
  const due = new Set(store.getDueIds(STATION_IDS)), now = store.state;
  const rank = (s) => due.has(s.id) ? 0 : now.mistakes[s.id] ? 1 : !now.cards[s.id] ? 2 : 3 + now.cards[s.id].s / 1000;
  const pool = mix(STATIONS.filter(s => unit === 'all' || FIND[s.slide].unit === unit)).sort((a, b) => rank(a) - rank(b));
  const list = mix(pool.slice(0, size || pool.length));
  // Stations on one slide keep the written order, so a later question never gives away an earlier one
  const bySlide = Object.groupBy ? Object.groupBy(list, s => s.slide) : list.reduce((o, s) => ((o[s.slide] ||= []).push(s), o), {});
  Object.values(bySlide).forEach(l => l.sort((a, b) => STATIONS.indexOf(a) - STATIONS.indexOf(b)));
  return list.map(s => bySlide[s.slide].shift());
}

export function renderHistoLab(container, { subtool = 'scope', onSubtoolChange, store, onHudUpdate }) {
  cleanupHistoLab();
  let slide = FIND[subtool] ? subtool : null;
  let mode = MODES.some(m => m[0] === subtool) ? subtool : 'scope';
  let body;

  /* ---------- Microscope ---------- */
  function scopeView() {
    const seen = (id) => Boolean(store.state.readSections[seenKey(id)]);
    slide ||= ORDER.find(id => !seen(id)) || ORDER[0];
    body.innerHTML = `
      <div class="lab-scope">
        <nav class="tray" aria-label="Slides"><p class="tray-count"></p>${TRAY.map(([u, ids]) => `
          <section><h2>${UNITS_BY_ID[u].shortTitle}</h2><div>${ids.map(id => `<button type="button" data-id="${id}"><img src="${FIND[id].thumb}" width="208" height="130" alt="" loading="lazy" decoding="async"><span>${FIND[id].title}</span></button>`).join('')}</div></section>`).join('')}</nav>
        <div><div data-find></div><div class="lab-key"></div></div>
      </div>`;
    const tray = body.querySelector('.tray');
    const mark = () => {
      tray.querySelector('.tray-count').textContent = `${ORDER.filter(seen).length} of ${ORDER.length} tested`;
      tray.querySelectorAll('[data-id]').forEach(b => {
        const on = b.dataset.id === slide;
        if (on) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
        b.classList.toggle('is-done', seen(b.dataset.id));
        b.title = seen(b.dataset.id) ? 'Tested' : '';
        if (on) { // scroll the tray only, never the page
          const t = tray.getBoundingClientRect(), r = b.getBoundingClientRect();
          if (r.left < t.left || r.right > t.right) tray.scrollLeft += r.left - t.left - 16;
          if (r.top < t.top || r.bottom > t.bottom) tray.scrollTop += r.top - t.top - 60;
        }
      });
      const u = UNITS_BY_ID[FIND[slide].unit];
      body.querySelector('.lab-key').innerHTML = `<details><summary>${u.slideGuide.title}</summary><ol>${u.slideGuide.steps.map(x => `<li>${formatStudyText(x)}</li>`).join('')}</ol><p><a href="#unit/${u.id}">Read unit ${u.id}, ${u.shortTitle}</a></p></details>`;
    };
    const show = (id) => { slide = id; mark(); onSubtoolChange?.(id); };
    const view = mountFind(body.querySelector('[data-find]'), ORDER, {
      tabs: false, next: (id) => ORDER[ORDER.indexOf(id) + 1], onOpen: show,
      onDone: (id) => { store.markSectionRead(seenKey(id)); mark(); }
    });
    view.open(slide);
    mark();
    tray.addEventListener('click', e => { const b = e.target.closest('[data-id]'); if (b) { view.open(b.dataset.id); show(b.dataset.id); } });
  }

  /* ---------- Spot test ---------- */
  function spotStart() {
    cleanupHistoLab();
    const pool = STATIONS.filter(s => setup.unit === 'all' || FIND[s.slide].unit === setup.unit), ids = pool.map(s => s.id);
    const due = store.getDueIds(ids).length, tried = ids.filter(id => store.state.cards[id]).length, weak = ids.filter(id => store.state.mistakes[id]).length;
    const seg = (key, list) => `<div class="lab-seg">${list.map(([v, t]) => `<button type="button" data-set="${key}" data-v="${v}" aria-pressed="${String(setup[key]) === String(v)}">${t}</button>`).join('')}</div>`;
    body.innerHTML = `<div class="spot-start">
      <div class="spot-form">
        <div><h2>Tissue</h2>${seg('unit', [['all', 'All'], ...TRAY.map(([u]) => [u, UNITS_BY_ID[u].shortTitle])])}</div>
        <div><h2>Stations</h2>${seg('size', [[10, '10'], [20, '20'], [0, `All ${pool.length}`]])}</div>
        <div><h2>Conditions</h2>${seg('exam', [[false, 'Learn as you go'], [true, 'Exam']])}<p>${setup.exam ? `${SECONDS} seconds a station. Answers come at the end.` : 'No clock. You see the answer after each station.'}</p></div>
        <button type="button" class="btn btn-primary" data-start>Start</button>
      </div>
      <div class="spot-tips"><h2>How marks are lost</h2><ul>
        <li><strong>Too general.</strong> “Ganglion” is half an answer. Say which kind</li>
        <li><strong>Short forms.</strong> Write rough endoplasmic reticulum, not RER</li>
        <li><strong>Spelling.</strong> Schwann, Ranvier, Nissl, squamous</li>
        <li><strong>Color.</strong> Judge by shape. The same dye can look different on the next slide</li></ul>
        <p>${tried} of ${ids.length} tried${due ? `, ${due} due for review` : ''}${weak ? `, ${weak} to fix` : ''}. Due and missed stations come first.</p>
      </div></div>`;
  }

  function record(station, rating) { const r = recordAnswer(store, station.id, rating); onHudUpdate?.(); return r; }

  function submit(typed, how) {
    const s = run.list[run.at];
    if (run.out[s.id]) return;
    cleanupHistoLab();
    const g = typed.trim() ? grade(s, typed) : { result: 'no', typo: '' };
    const out = run.out[s.id] = { ...g, typed: typed.trim(), how };
    out.rerate = record(s, g.result === 'full' ? 3 : g.result === 'part' ? 2 : 1);
    if (run.exam) { run.ends = 0; run.at++; return run.at < run.list.length ? station() : spotEnd(); }
    feedback(s, out);
  }

  const VERDICT = { full: 'Right.', part: 'Half right. Be more specific.', no: 'Not this time.' };
  const verdict = (o) => o.how === 'time' && o.result === 'no' ? 'Time is up.' : o.how === 'skip' ? 'Here it is.' : VERDICT[o.result];
  const overrides = (o, id) => `${o.result !== 'full' && o.typed ? `<button type="button" class="lab-link" data-rate="full" data-sid="${id}">My answer was right</button>` : ''}${o.result === 'full' ? `<button type="button" class="lab-link" data-rate="no" data-sid="${id}">Mark as wrong</button>` : ''}`;
  const answerHtml = (s, o) => `
    <p class="spot-verdict is-${o.result}">${verdict(o)}${o.typo && o.result !== 'no' ? ` <span>Check the spelling: <b>${esc(o.typo)}</b></span>` : ''}</p>
    ${o.typed ? `<p class="spot-typed">You wrote: ${esc(o.typed)}</p>` : ''}
    <p class="spot-model">${esc(s.answer)}</p><p>${esc(s.tip)}</p>`;

  function feedback(s, o) {
    const box = body.querySelector('.spot-side');
    box.querySelector('form').hidden = true;
    const last = run.at === run.list.length - 1;
    box.querySelector('.spot-out').innerHTML = `${answerHtml(s, o)}
      <div class="find-nav"><button type="button" class="btn btn-primary" data-next>${last ? 'See results' : 'Next station'}</button>${overrides(o, s.id)}</div>
      <p class="spot-more"><a href="#lab/${s.slide}">Study this slide</a> <a href="#unit/${FIND[s.slide].unit}">Read unit ${FIND[s.slide].unit}</a></p>`;
    body.querySelector('.spot-score').textContent = scoreText();
    box.querySelector('[data-next]').focus({ preventScroll: true });
  }
  const points = () => Object.values(run.out).reduce((n, o) => n + (o.result === 'full' ? 1 : o.result === 'part' ? 0.5 : 0), 0);
  const scoreText = () => { const n = Object.keys(run.out).length; return n && !run.exam ? `${points()} of ${n}` : ''; };

  function station() {
    cleanupHistoLab();
    const s = run.list[run.at], f = FIND[s.slide];
    body.innerHTML = `
      <div class="spot-bar"><p>Station ${run.at + 1} of ${run.list.length}</p><p class="spot-score">${scoreText()}</p>${run.exam ? `<p class="spot-timer" role="timer">${SECONDS} s</p>` : ''}<button type="button" class="lab-link" data-quit>End test</button></div>
      <i class="spot-prog"><b style="width:${run.at / run.list.length * 100}%"></b></i>
      <div class="find spot-run"><div class="find-main"><div class="find-stage"></div>
        <div class="find-side spot-side">
          <p class="spot-q" id="spot-q">${esc(s.q)}</p>
          <form><input type="text" aria-labelledby="spot-q" placeholder="Type a short answer" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done">
            <div class="find-nav"><button type="submit" class="btn btn-primary">${run.exam ? 'Submit' : 'Check'}</button><button type="button" class="btn btn-secondary" data-skip>I don’t know</button>${s.at ? '<button type="button" class="btn btn-secondary" data-near>Zoom to the arrow</button>' : ''}</div></form>
          <div class="spot-out" aria-live="polite"></div>
        </div></div><p class="find-credit">${creditHtml(f).replace(/href="[^"]*"/, 'href="https://commons.wikimedia.org/"')}</p></div>`;
    const scope = createScope(body.querySelector('.find-stage'));
    scope.set(f); scope.point(s.at || null);
    body.querySelector('[data-near]')?.addEventListener('click', () => scope.to([s.at[0] - 11, s.at[1] - 11 * f.ratio, s.at[0] + 11, s.at[1] + 11 * f.ratio]));
    const input = body.querySelector('input');
    if (matchMedia('(pointer: fine)').matches) input.focus({ preventScroll: true }); // on a phone the keyboard would cover the slide
    if (run.out[s.id]) return feedback(s, run.out[s.id]);
    body.querySelector('form').addEventListener('submit', e => { e.preventDefault(); if (input.value.trim()) submit(input.value, 'typed'); else input.focus(); });
    if (run.exam) {
      run.ends ||= Date.now() + SECONDS * 1000;
      const clock = body.querySelector('.spot-timer');
      const tick = () => { const left = Math.max(0, Math.ceil((run.ends - Date.now()) / 1000)); clock.textContent = `${left} s`; clock.classList.toggle('is-urgent', left <= 10); if (!left) { run.ends = 0; submit(input.value, 'time'); } };
      tick();
      if (!timer && run && run.at < run.list.length && run.ends) timer = setInterval(tick, 250);
    }
  }

  function spotEnd() {
    cleanupHistoLab();
    run.over = true;
    const done = run.list.filter(s => run.out[s.id]), bad = done.filter(s => run.out[s.id].result !== 'full');
    const row = (s) => `<li><a class="spot-thumb" href="#lab/${s.slide}" aria-label="Study this slide: ${esc(FIND[s.slide].title)}"><img src="${FIND[s.slide].thumb}" width="208" height="130" alt="" loading="lazy"></a><div><p class="spot-ask">${esc(s.q)}</p>${answerHtml(s, run.out[s.id])}<div class="find-nav">${overrides(run.out[s.id], s.id)}</div></div></li>`;
    body.innerHTML = `<div class="spot-end">
      <h2 class="display">${points()} of ${done.length}</h2>
      <p>${!done.length ? 'No stations answered.' : bad.length ? `${bad.length} to fix. They come back first next time.` : 'Every station right.'}</p>
      <div class="find-nav">${bad.length ? '<button type="button" class="btn btn-primary" data-redo>Retry these</button>' : ''}<button type="button" class="btn ${bad.length ? 'btn-secondary' : 'btn-primary'}" data-again>New test</button></div>
      ${bad.length ? `<ul class="spot-list">${bad.map(row).join('')}</ul>` : ''}
      ${bad.length < done.length ? `<details class="spot-good"><summary>Right answers (${done.length - bad.length})</summary><ul class="spot-list">${done.filter(s => !bad.includes(s)).map(row).join('')}</ul></details>` : ''}</div>`;
  }

  const startRun = (list) => { run = { list, at: 0, out: {}, exam: setup.exam, ends: 0 }; station(); };
  const spotView = () => !run ? spotStart() : run.over ? spotEnd() : station();

  function spotClick(e) {
    const b = e.target.closest('button'), d = b?.dataset;
    if (!b) return;
    if ('set' in d) { setup[d.set] = d.set === 'size' ? Number(d.v) : d.set === 'exam' ? d.v === 'true' : d.v; spotStart(); return body.querySelector(`[data-set="${d.set}"][data-v="${d.v}"]`).focus({ preventScroll: true }); }
    if ('start' in d) return startRun(pickStations(store, setup));
    if ('skip' in d) { run.ends = 0; return submit('', 'skip'); }
    if ('next' in d) { run.at++; return run.at < run.list.length ? station() : spotEnd(); }
    if ('quit' in d) return Object.keys(run.out).length ? spotEnd() : (run = null, spotStart());
    if ('again' in d) { run = null; return spotStart(); }
    if ('redo' in d) return startRun(mix(run.list.filter(s => run.out[s.id] && run.out[s.id].result !== 'full')));
    if ('rate' in d) { const o = run.out[d.sid]; o.result = d.rate; o.how = 'typed'; o.rerate(d.rate === 'full' ? 3 : 1); onHudUpdate?.(); return run.over ? spotEnd() : feedback(run.list[run.at], o); }
  }

  /* ---------- Look-alikes ---------- */
  const pairs = LOOKALIKES.filter(l => l.a[2] && l.b[2]), words = LOOKALIKES.filter(l => !(l.a[2] && l.b[2]));
  const crop = ([id, x, y = 0, w]) => { const f = FIND[id]; w ||= Math.min(100, 133.33 / f.ratio); x ??= (100 - w) / 2; const h = w * f.ratio * 3 / 4; return `<span class="la-pic"><img src="${w < 50 ? f.hi : f.img}" alt="" draggable="false" style="width:${1e4 / w}%;left:${-x * 100 / w}%;top:${-y * 100 / h}%"></span>`; };
  let la = 0, flip = false, chosen = null, laOut = {};
  function lookView() {
    const l = pairs[la], sides = flip ? [l.b, l.a] : [l.a, l.b], target = l.find === 'b' ? l.b : l.a, n = Object.keys(laOut).length;
    body.innerHTML = `
      <div class="spot-bar"><p>Pair ${la + 1} of ${pairs.length}</p><p>${n ? `${Object.values(laOut).filter(Boolean).length} of ${n} right` : ''}</p></div>
      <p class="la-ask">${chosen === null ? `Which one shows ${target[0].toLowerCase().replace('pacinian', 'Pacinian')}?` : l.ask}</p>
      <div class="la-vs-row">${sides.map((s, i) => chosen === null
        ? `<button type="button" class="la-pick" data-pick="${i}" aria-label="Picture ${i + 1}">${crop(s[2])}</button>`
        : `<div class="la-side ${i === chosen ? s === target ? 'is-ok' : 'is-no' : ''}"><a href="#lab/${s[2][0]}" aria-label="Study this slide: ${s[0]}">${crop(s[2])}</a><b class="la-name">${s[0]}</b><p>${formatStudyText(s[1])}</p></div>`).join('')}</div>
      <p class="la-result" aria-live="polite">${chosen === null ? 'Tap a picture.' : sides[chosen] === target ? '<b class="is-ok">Right.</b> Use the question above on any new slide.' : '<b class="is-no">That was the other one.</b> Ask the question above first.'}</p>
      <div class="find-nav"><button type="button" class="btn btn-secondary" data-la="-1" ${la ? '' : 'disabled'}>Back</button><button type="button" class="btn ${chosen === null ? 'btn-secondary' : 'btn-primary'}" data-la="1">${la === pairs.length - 1 ? 'Start again' : chosen === null ? 'Skip' : 'Next pair'}</button></div>
      <h2 class="la-more">More pairs, in words</h2>
      <div class="la-words">${words.map(w => `<section><h3>${w.ask}</h3>${[w.a, w.b].map(s => `<p><b class="la-name">${s[0]}</b> ${formatStudyText(s[1])}</p>`).join('')}</section>`).join('')}</div>`;
  }
  function lookClick(e) {
    const b = e.target.closest('button'), d = b?.dataset;
    if (!b) return;
    if ('pick' in d) { const l = pairs[la], s = (flip ? [l.b, l.a] : [l.a, l.b])[chosen = Number(d.pick)]; laOut[l.id] = s === (l.find === 'b' ? l.b : l.a); }
    else if ('la' in d) { la = (la + Number(d.la) + pairs.length) % pairs.length; chosen = null; flip = Math.random() < 0.5; }
    lookView();
    body.querySelector(chosen === null ? '[data-pick]' : '[data-la="1"]')?.focus({ preventScroll: true });
  }

  /* ---------- Stains ---------- */
  const stainView = () => {
    body.innerHTML = `<div class="stains">${STAINS.map(s => `<section>
      ${s.see?.length ? `<div class="stain-pics">${s.see.map(id => `<a href="#lab/${id}"><img src="${FIND[id].img}" alt="${FIND[id].title}" loading="lazy" decoding="async"><span>${FIND[id].title}</span></a>`).join('')}</div>` : s.img ? `<div class="stain-pics"><img src="${s.img[0]}" alt="${s.img[1]}" loading="lazy" decoding="async"><span>${s.img[1]}</span></div>` : ''}
      <div><h2><i style="background:${s.color}"></i>${esc(s.name)}</h2><p class="stain-for">${s.target}</p><p>${formatStudyText(s.result)}</p></div></section>`).join('')}</div>`;
  };

  function render() {
    cleanupHistoLab();
    container.innerHTML = `<div class="histo-lab-shell">
      <div class="lab-head"><div><h1 class="display">Histology Lab</h1><p>${LEAD[mode]}</p></div>
      <div class="lab-modes" role="group" aria-label="Lab tools">${MODES.map(([id, t]) => `<button type="button" class="ch-pill ${mode === id ? 'is-active' : ''}" data-hmode="${id}" aria-pressed="${mode === id}">${t}</button>`).join('')}</div></div>
      <div class="lab-body"></div></div>`;
    body = container.querySelector('.lab-body');
    container.querySelectorAll('[data-hmode]').forEach(b => b.addEventListener('click', () => { mode = b.dataset.hmode; onSubtoolChange?.(mode); render(); }));
    if (mode === 'spot') { body.addEventListener('click', spotClick); spotView(); }
    else if (mode === 'lookalikes') { body.addEventListener('click', lookClick); lookView(); }
    else if (mode === 'stains') stainView();
    else scopeView();
  }
  render();
}
