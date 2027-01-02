// Typing drill shared by 3D Recall and Key terms.
// A new name is first typed while you see it, then with first letters only, then from memory, a few turns apart.
// It counts only when typed from memory. Slips bring it back in the same round. Known names return after 1, 3, 7, 16 and 35 days.
import { ROOTS } from './roots.js';

const DAY = 864e5, GAPS = [1, 3, 7, 16, 35], ROUND = 6, SPRINT = 60;
const STAGE = { copy: 'New. Type it while you see it', hint: 'First letters only', blank: 'From memory' };
const esc = (t) => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const isLetter = (c) => /[a-z]/i.test(c);
// Text in brackets is shown, never typed
const typedPart = (name) => name.replace(/\s*\([^)]*\)/g, '').trim();
const wordParts = (name) => ROOTS.filter(r => (name.match(/[A-Za-z]{4,}/g) || []).some(w => r.re.test(w) && !r.not?.test(w))).slice(0, 2);

// o: items [{ id, name, clue, more, group, tag }], store (localStorage key), groups [{ id, label }], title, intro,
//    clueFirst (the clue is the question), find (add a Find tab), group (start filter), old (ids missed in an earlier version),
//    onShow(item, mode, stage), onSolved(item), onReveal(item), onIdle()
export function createTypeDrill(el, o) {
  let data = {};
  try { data = JSON.parse(localStorage.getItem(o.store)) || {}; } catch { /* private window */ }
  data.cards ||= {}; data.best ||= {};
  for (const id of o.old || []) data.cards[id] ||= { lv: 1, due: 0 };
  const save = () => { try { localStorage.setItem(o.store, JSON.stringify(data)); } catch { /* private window */ } };
  let mode = 'type', group = o.groups.some(g => g.id === o.group) ? o.group : 'all', straight = Boolean(data.straight);
  let askReset = false;
  let queue = [], cur = null, round = [], phase = 'type', over = null, timer = 0, endAt = 0, combo = 0, shownAt = 0, last = null;
  let run = null; // keys, slips, letters typed, seconds
  const dead = () => !el.isConnected;

  const pool = () => o.items.filter(i => group === 'all' || i.group === group);
  const card = (i) => data.cards[i.id];
  const known = (i) => (card(i)?.lv || 0) >= 2;
  const dueNow = (i) => card(i) && card(i).lv >= 1 && card(i).due <= Date.now();
  const firstStage = (i) => straight || known(i) ? 'blank' : (card(i)?.lv ? 'hint' : 'copy');

  // Sprint deals the topic again when it runs out, on the same clock
  function deal() {
    const p = pool(), solid = p.filter(known);
    return shuffle(solid.length >= 8 ? solid : p).map(it => ({ it, stage: known(it) ? 'blank' : 'hint' }));
  }
  function start(only) {
    clearInterval(timer); clearTimeout(timer); over = null; combo = 0; last = null;
    run = { keys: 0, slips: 0, letters: 0, ms: 0, combo: 0, words: 0 };
    const p = pool();
    if (mode === 'sprint') {
      queue = deal();
      round = []; endAt = 0;
    } else {
      const due = shuffle(p.filter(dueNow)), fresh = shuffle(p.filter(i => !card(i))), rest = shuffle(p.filter(i => card(i) && !dueNow(i))).sort((a, b) => card(a).due - card(b).due);
      round = (only?.length ? only : [...due, ...fresh, ...rest]).slice(0, mode === 'find' ? 10 : ROUND).map(it => ({ it, done: false, back: false, bad: new Set() }));
      queue = round.map(r => ({ it: r.it, stage: mode === 'find' ? 'find' : only ? 'hint' : firstStage(r.it) }));
    }
    next();
  }
  const rec = (it) => round.find(r => r.it === it);
  function again(stage) { queue.splice(Math.min(2, queue.length), 0, { it: cur.it, stage }); }

  function next() {
    if (dead()) return stop();
    clearTimeout(timer);
    if (!queue.length && mode === 'sprint') queue = deal();
    const q = queue.shift();
    if (!q) return finish();
    const name = q.it.name, core = typedPart(name);
    cur = { ...q, name, core, at: 0, slips: 0, miss: 0, given: new Set(), clue: o.clueFirst || q.stage !== 'blank', quit: false };
    skip(); phase = 'type'; shownAt = 0;
    o.onShow?.(cur.it, mode, cur.stage);
    paint();
  }
  const skip = () => { while (cur.at < cur.core.length && !isLetter(cur.core[cur.at])) cur.at++; };

  function key(ch) {
    if (!cur || phase !== 'type' || mode === 'find' || over || !isLetter(ch)) return;
    const want = cur.core[cur.at].toLowerCase(); ch = ch.toLowerCase();
    if (!shownAt) { shownAt = performance.now(); if (mode === 'sprint' && !endAt) clock(); }
    if (ch !== want) {
      // British spelling: the extra letter in haem-, oe- and colour is let through
      const before = (cur.core[cur.at - 1] || '').toLowerCase();
      if ((want === 'e' && (ch === 'a' || ch === 'o')) || (want === 'r' && ch === 'u' && before === 'o')) return;
      run.keys++; run.slips++; cur.slips++; cur.miss++; combo = 0;
      rec(cur.it)?.bad.add(cur.at);
      if (cur.miss >= 3) return give();
      return board('is-wrong');
    }
    run.keys++; run.letters++; combo++; run.combo = Math.max(run.combo, combo); cur.miss = 0;
    step();
  }
  function step() {
    cur.at++; skip();
    if (cur.at < cur.core.length) return board();
    if (shownAt) run.ms += performance.now() - shownAt;
    solved();
  }
  function give() { if (phase !== 'type' || mode === 'find') return; if (mode === 'sprint' && !endAt) clock(); cur.given.add(cur.at); rec(cur.it)?.bad.add(cur.at); cur.miss = 0; combo = 0; step(); }
  // "I don't know": see it, then type it once, so every turn ends with the right spelling
  function quit() {
    if (phase !== 'type') return;
    if (mode === 'sprint') { cur.quit = true; phase = 'shown'; paint(); timer = setTimeout(next, 1300); return; }
    if (mode === 'find') { o.onReveal?.(cur.it); return found(false, null); }
    cur.quit = true; cur.clue = true; cur.stage = 'copy'; cur.at = 0; skip();
    paint();
  }

  function solved() {
    const c = card(cur.it) || { lv: 0, due: 0 }, r = rec(cur.it), clean = !cur.quit && !cur.given.size && cur.slips <= 1;
    if (mode !== 'sprint' || !cur.given.size) run.words++;
    if (mode === 'type') {
      if (cur.stage === 'blank' && clean) {
        // A name that came back in this round starts again at one day
        c.lv = r.back || c.lv < 2 ? 2 : Math.min(c.lv + 1, GAPS.length + 1);
        c.due = Date.now() + GAPS[c.lv - 2] * DAY; r.done = true;
        window.dispatchEvent(new CustomEvent('med:xp', { detail: 5 }));
      } else {
        if (cur.stage === 'blank' || cur.quit) { c.lv = 1; c.due = 0; r.back = true; } else c.lv = Math.max(c.lv, 1);
        again(cur.stage === 'hint' && clean ? 'blank' : 'hint');
      }
      data.cards[cur.it.id] = c; save();
    }
    phase = 'done'; last = clean;
    o.onSolved?.(cur.it);
    paint();
    if (mode === 'sprint') timer = setTimeout(next, 260);
    else if (cur.stage !== 'blank') timer = setTimeout(next, cur.quit ? 1800 : 1000);
  }

  // Find mode: the page reports what was tapped
  function found(ok, label) {
    if (mode !== 'find' || phase !== 'type' || over) return;
    const r = rec(cur.it), c = card(cur.it) || { lv: 0, due: 0 };
    phase = 'done'; last = ok; cur.tapped = label;
    if (ok) { r.done = true; combo++; run.combo = Math.max(run.combo, combo); window.dispatchEvent(new CustomEvent('med:xp', { detail: 3 })); }
    else { combo = 0; r.back = true; run.slips++; again('find'); if (c.lv >= 2) { c.lv = 1; c.due = 0; data.cards[cur.it.id] = c; save(); } }
    paint();
  }

  function clock() {
    endAt = performance.now() + SPRINT * 1000;
    const t = setInterval(() => {
      if (dead() || mode !== 'sprint' || over) return clearInterval(t);
      const left = Math.max(0, endAt - performance.now()), b = el.querySelector('.td-clock');
      if (b) { b.style.setProperty('--left', left / (SPRINT * 1000)); b.lastElementChild.textContent = Math.ceil(left / 1000); }
      if (!left) { clearInterval(t); clearTimeout(timer); finish(); }
    }, 200);
  }
  function finish() {
    const speed = run.ms > 1500 ? Math.round(run.letters / (run.ms / 6e4)) : 0, right = run.keys ? Math.round((1 - run.slips / run.keys) * 100) : 0;
    over = { speed, right };
    if (mode === 'sprint') { const k = group, was = data.best[k] || 0; over.best = Math.max(was, run.words); over.isNew = was > 0 && run.words > was; data.best[k] = over.best; save(); }
    o.onIdle?.(); paint(); el.scrollTop = 0;
  }

  function cells() {
    let n = 0;
    const show = (ch, i) => {
      if (!isLetter(ch)) return `<i class="td-fix">${esc(ch)}</i>`;
      const first = i === 0 || /[\s-]/.test(cur.core[i - 1]), here = i === cur.at && phase === 'type', got = i < cur.at; n++;
      const text = got || phase !== 'type' ? ch : cur.stage === 'copy' || (cur.stage === 'hint' && first) ? ch : '';
      return `<i class="${[got ? (cur.given.has(i) ? 'is-given' : 'is-in') : '', here ? 'is-here' : ''].join(' ').trim()}">${esc(text)}</i>`;
    };
    let i = 0;
    return cur.core.split(' ').map(w => { const h = [...w].map((c, k) => show(c, i + k)).join(''); i += w.length + 1; return `<span>${h}</span>`; }).join('') + (phase !== 'type' && cur.name !== cur.core ? `<em>${esc(cur.name.replace(cur.core, '').trim())}</em>` : '');
  }
  function board(cls = '') {
    const b = el.querySelector('.td-board');
    if (!b) return;
    b.innerHTML = cells(); b.classList.remove('is-wrong');
    if (cls) { void b.offsetWidth; b.classList.add(cls); }
    const s = el.querySelector('.td-combo'); if (s) s.textContent = combo > 4 ? `${combo} in a row` : '';
  }
  const marked = (r) => { const core = typedPart(r.it.name); return [...core].map((c, i) => r.bad.has(i) ? `<mark>${esc(c)}</mark>` : esc(c)).join(''); };
  const KEYS = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'];

  function paint() {
    if (dead()) return;
    const tabs = [['type', 'Type'], ...(o.find ? [['find', 'Find']] : []), ['sprint', 'Sprint']];
    const counts = pool(), know = counts.filter(known).length;
    const head = `<div class="td-head"><h2>${o.title}</h2><div class="td-tabs" role="group" aria-label="Kind of drill">${tabs.map(([k, l]) => `<button type="button" data-td="mode:${k}" aria-pressed="${mode === k}">${l}</button>`).join('')}</div></div>
      <div class="td-set"><select aria-label="Topic">${[{ id: 'all', label: 'All topics' }, ...o.groups].map(g => `<option value="${g.id}" ${g.id === group ? 'selected' : ''}>${esc(g.label)}</option>`).join('')}</select><span>${know} of ${counts.length} known</span></div>`;
    let body;
    if (over) {
      const back = round.filter(r => r.back || r.bad.size > 1);
      const done = mode === 'sprint' ? `<p class="td-big">${run.words} <span>names in ${SPRINT} seconds</span></p><p>${over.isNew ? 'Your best so far.' : `Your best: ${over.best}.`}</p>`
        : mode === 'find' ? `<p class="td-big">${round.filter(r => !r.back).length} of ${round.length} <span>found on the first try</span></p>`
        : `<p class="td-big">${round.length} of ${round.length} <span>typed from memory</span></p>`;
      body = `<div class="td-end">${done}
        ${mode === 'find' ? '' : `<dl><div><dt>Right keys</dt><dd>${over.right}%</dd></div>${over.speed ? `<div><dt>Letters a minute</dt><dd>${over.speed}</dd></div>` : ''}<div><dt>Longest run without a slip</dt><dd>${run.combo}</dd></div></dl>`}
        ${back.length ? `<h3>${mode === 'find' ? 'Look again at' : 'Watch these letters'}</h3><ul>${back.map(r => `<li><b>${mode === 'find' ? esc(r.it.name) : marked(r)}</b></li>`).join('')}</ul>` : ''}
        <div class="td-acts"><button type="button" class="is-main" data-td="start">${mode === 'sprint' ? 'Sprint again' : 'Next round'}</button>${back.length && mode === 'type' ? '<button type="button" data-td="tricky">Only the tricky ones</button>' : ''}</div></div>`;
    } else if (!cur) body = '<p>Nothing to practice in this topic.</p>';
    else {
      const it = cur.it, done = phase !== 'type', roots = done || cur.stage === 'copy' ? wordParts(it.name) : [];
      const bar = mode === 'sprint' ? `<div class="td-clock" style="--left:1"><i></i><b>${endAt ? Math.ceil(Math.max(0, endAt - performance.now()) / 1000) : SPRINT}</b></div>`
        : `<div class="td-dots" role="img" aria-label="${round.filter(r => r.done).length} of ${round.length} done">${round.map(r => `<i class="${r.done ? 'is-done' : r.it === it ? 'is-now' : r.back ? 'is-back' : ''}"></i>`).join('')}</div>`;
      const facts = mode !== 'sprint' && done && (cur.stage === 'blank' || mode === 'find') ? `<div class="td-facts">${o.clueFirst ? '' : `<p>${esc(it.clue)}</p>`}${it.more ? `<p>${esc(it.more)}</p>` : ''}</div>` : '';
      const parts = roots.length && mode !== 'sprint' ? `<p class="td-roots">${roots.map(r => `<span><b>${esc(r.part)}</b> ${esc(r.means)}</span>`).join('')}</p>` : '';
      body = `${bar}<div class="td-card">
        <p class="td-stage"><span>${mode === 'find' ? 'Tap it on the model' : mode === 'sprint' && !endAt ? 'The clock starts with your first letter' : cur.quit ? 'Type it once to fix it in memory' : STAGE[cur.stage]}</span><b class="td-combo">${combo > 4 ? `${combo} in a row` : ''}</b></p>
        ${o.clueFirst ? `<p class="td-ask">${esc(it.clue)}</p>` : ''}
        ${mode === 'find' ? `<p class="td-name">${esc(it.name)}</p>` : `<div class="td-board ${done ? 'is-done' : ''}" aria-label="Type the name">${cells()}</div>`}
        ${!o.clueFirst && !done && cur.clue ? `<p class="td-clue">${esc(it.clue)}</p>` : ''}${parts}
        ${mode === 'find' && done ? `<p class="td-verdict ${last ? 'is-ok' : ''}">${last ? 'Right.' : cur.tapped ? `That was: ${esc(cur.tapped)}. The right part is lit.` : 'The right part is lit.'}</p>` : ''}${facts}
        ${done ? (cur.stage === 'blank' || mode === 'find') && mode !== 'sprint' ? `${mode === 'type' ? `<p class="td-verdict ${last ? 'is-ok' : ''}">${last ? `Known. Back in ${GAPS[(card(it)?.lv || 2) - 2]} day${card(it)?.lv > 2 ? 's' : ''}.` : 'Close. It comes back in a moment.'}</p>` : ''}<div class="td-acts"><button type="button" class="is-main" data-td="next">Next</button></div>` : ''
        : `<div class="td-acts">${mode === 'find' ? '' : '<button type="button" data-td="give">Give a letter<kbd>1</kbd></button>'}<button type="button" data-td="quit">${mode === 'find' ? 'Show me' : mode === 'sprint' ? 'Skip' : 'I don’t know'}<kbd>2</kbd></button>${!o.clueFirst && !cur.clue ? '<button type="button" data-td="clue">Clue<kbd>3</kbd></button>' : ''}</div>`}
      </div>
      ${mode === 'find' ? '' : `<div class="td-keys" aria-label="Keyboard">${KEYS.map(r => `<div>${[...r].map(k => `<button type="button" data-k="${k}">${k}</button>`).join('')}</div>`).join('')}</div>`}
      <div class="td-foot">${mode === 'type' ? `<label class="td-opt"><input type="checkbox" ${straight ? 'checked' : ''}> Start from memory, even for new names</label>` : ''}${askReset ? `<span class="td-confirm">Clear all progress and start from scratch?<button type="button" data-td="resetAll">Clear all progress</button><button type="button" data-td="resetNo">Cancel</button></span>` : `<button type="button" class="td-reset" data-td="reset">Reset progress</button>`}</div>`;
    }
    el.innerHTML = `<section class="td">${head}${body}</section>`;
  }

  const acts = {
    start: () => start(), next, give, quit, clue: () => { cur.clue = true; paint(); },
    tricky: () => start(round.filter(r => r.back || r.bad.size > 1).map(r => r.it)),
    reset: () => { askReset = true; paint(); },
    resetNo: () => { askReset = false; paint(); },
    resetAll: () => { data.cards = {}; data.best = {}; save(); askReset = false; o.onReset?.(); start(); }
  };
  // A button clicked with the mouse is blurred, so Space and Enter later go to the drill, not back to that button
  let pointer = 0;
  const onDown = () => { pointer = Date.now(); };
  el.addEventListener('pointerdown', onDown, true);
  const onClick = (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (Date.now() - pointer < 800) b.blur();
    if (b.dataset.k) return key(b.dataset.k);
    const [a, v] = (b.dataset.td || '').split(':');
    if (a === 'mode') { mode = v; api.mode = v; return start(); }
    acts[a]?.();
  };
  const onChange = (e) => {
    if (e.target.tagName === 'SELECT') { group = e.target.value; start(); }
    else if (e.target.type === 'checkbox') { straight = data.straight = e.target.checked; save(); if (Date.now() - pointer < 800) e.target.blur(); start(); }
  };
  const onKey = (e) => {
    if (dead()) return stop();
    if (e.metaKey || e.ctrlKey || e.altKey || e.isComposing) return;
    const f = document.activeElement;
    if (f && (/^(TEXTAREA|SELECT)$/.test(f.tagName) || (f.tagName === 'INPUT' && f.type !== 'checkbox'))) return;
    if (document.querySelector('.di-island.is-open, #di-island.is-open, dialog[open]')) return;
    if (/^[a-z]$/i.test(e.key) && phase === 'type' && !over && mode !== 'find') { e.preventDefault(); return key(e.key); }
    if (e.key === 'Enter' || e.key === ' ') {
      // Typing: Space and Enter are part of the answer, never a click on whatever button still has focus
      if (!over && phase === 'type' && mode !== 'find') { e.preventDefault(); return; }
      if (over) { e.preventDefault(); start(); return; }
      if (phase === 'done' && el.querySelector('[data-td=next]')) { e.preventDefault(); next(); return; }
      if (e.key === ' ' && f?.tagName === 'BUTTON' && !f.closest('.td-end')) { e.preventDefault(); return; }
    } else if ('123'.includes(e.key) && phase === 'type' && !over) el.querySelector(`[data-td=${['give', 'quit', 'clue'][e.key - 1]}]`)?.click();
  };
  el.addEventListener('click', onClick); el.addEventListener('change', onChange); window.addEventListener('keydown', onKey);
  function stop() { clearTimeout(timer); el.removeEventListener('pointerdown', onDown, true); el.removeEventListener('click', onClick); el.removeEventListener('change', onChange); window.removeEventListener('keydown', onKey); over = over || {}; }

  const api = { mode, start: () => start(), stop, found, get current() { return cur?.it; }, get waiting() { return phase === 'type' && !over; } };
  return api;
}
