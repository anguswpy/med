// Match the pairs: every pair has to be recalled, none is shown first. Missed pairs come back in a second pass.
const mix = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// sets: [{ id, label, left, right, note, pairs: [[a, b, why?]] }]
export function mountMatch(el, { title, intro, sets, store }) {
  let best = {};
  try { best = JSON.parse(localStorage.getItem(store)) || {}; } catch { /* private window */ }
  let set = sets[0], pairs, left, right, done, missed, pick, bad, say, second;
  function start(only) {
    second = Boolean(only); pairs = only || set.pairs; left = mix(pairs.map((_, i) => i)); right = mix(pairs.map((_, i) => i));
    if (pairs.length > 2 && left.every((x, i) => x === right[i])) right.push(right.shift());
    done = new Set(); missed = new Set(); pick = null; bad = null; say = ''; paint();
  }
  function tap(side, i) {
    bad = null;
    if (!pick || pick.side === side) { pick = pick?.side === side && pick.i === i ? null : { side, i }; return paint(); }
    const a = side === 'a' ? i : pick.i, b = side === 'b' ? i : pick.i;
    if (pairs[a][1] === pairs[b][1]) { done.add(a); say = pairs[a][2] || ''; }
    else { missed.add(a); bad = { a, b }; say = ''; }
    pick = null;
    if (done.size === pairs.length && !second) { best[set.id] = Math.max(best[set.id] || 0, pairs.length - missed.size); try { localStorage.setItem(store, JSON.stringify(best)); } catch { /* private window */ } window.dispatchEvent(new CustomEvent('med:xp', { detail: 5 })); }
    paint();
  }
  const cell = (side, i) => {
    const on = done.has(i), c = on ? 'is-done' : bad?.[side] === i ? 'is-bad' : pick?.side === side && pick.i === i ? 'is-pick' : '';
    return `<button type="button" data-m="${side}:${i}" class="${c}" ${on ? 'disabled' : ''} aria-pressed="${c === 'is-pick'}">${pairs[i][side === 'a' ? 0 : 1]}</button>`;
  };
  function paint() {
    const end = done.size === pairs.length;
    el.innerHTML = `<section class="mp"><h1 class="display">${title}</h1><p class="mp-intro">${intro}</p>
      <div class="mp-sets" role="group" aria-label="Set">${sets.map(s => `<button type="button" data-s="${s.id}" aria-pressed="${s === set}">${s.label}${best[s.id] ? `<small>${best[s.id]}/${s.pairs.length}</small>` : ''}</button>`).join('')}</div>
      ${end ? `<p class="mp-score">${pairs.length - missed.size} of ${pairs.length} <span>on the first try</span></p>
        <table><thead><tr><th>${set.left}</th><th>${set.right}</th></tr></thead><tbody>${pairs.map((p, i) => `<tr class="${missed.has(i) ? 'is-miss' : ''}"><td>${p[0]}</td><td>${p[1]}${p[2] ? `<small>${p[2]}</small>` : ''}</td></tr>`).join('')}</tbody></table>${set.note ? `<p>${set.note}</p>` : ''}
        <div class="td-acts">${missed.size ? '<button type="button" class="is-main" data-go="missed">Only the missed ones</button>' : ''}<button type="button" ${missed.size ? '' : 'class="is-main"'} data-go="again">Again</button></div>`
      : `<div class="mp-cols"><div><h2>${set.left}</h2>${left.map(i => cell('a', i)).join('')}</div><div><h2>${set.right}</h2>${right.map(i => cell('b', i)).join('')}</div></div>
        <p class="mp-say" aria-live="polite">${bad ? 'Not a pair. Try again.' : say || (pick ? 'Now tap its partner.' : 'Tap one on each side.')}</p>`}</section>`;
  }
  el.onclick = (e) => {
    const b = e.target.closest('button'); if (!b || !el.querySelector('.mp')) return;
    if (b.dataset.s) { set = sets.find(s => s.id === b.dataset.s); return start(); }
    if (b.dataset.m) { const [s, i] = b.dataset.m.split(':'); return tap(s, +i); }
    if (b.dataset.go === 'missed') return start(pairs.filter((_, i) => missed.has(i)));
    if (b.dataset.go === 'again') start();
  };
  start();
}
