// Shared practice helpers: stable question decks, fair shuffling, safe keyboard handling, editable ratings

export function shuffleList(list) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

// Holds one deck until the filters change. Answering a question changes its status
// (mistake / due / unseen), so rebuilding on every render would drop it mid-review.
export function createDeck(build) {
  let signature = null;
  let items = [];
  return function getDeck(filters, shuffled) {
    const next = JSON.stringify([filters.map(f => [...f].sort()), shuffled]);
    if (next !== signature) {
      signature = next;
      items = shuffled ? shuffleList(build()) : build();
    }
    return items;
  };
}

// True when a key press belongs to the browser or a focused control, not to the question card.
export function isForeignKey(e) {
  if (e.metaKey || e.ctrlKey || e.altKey) return true;
  const el = document.activeElement;
  if (!el) return false;
  if (['INPUT', 'TEXTAREA', 'SELECT'].includes(el.tagName) || el.isContentEditable) return true;
  return (e.key === 'Enter' || e.key === ' ') && Boolean(el.closest('button, a, summary, [role="button"]'));
}

// Saves a result straight away and returns a function that replaces it with the learner's own rating.
export function recordAnswer(store, id, rating) {
  const before = {
    card: store.state.cards[id],
    mistakes: store.state.mistakes[id],
    xp: store.state.xpDate === new Date().toLocaleDateString('en-CA') ? store.state.xpToday : 0
  };
  store.reviewCard(id, rating);
  const gained = store.state.xpToday - before.xp;
  return function rerate(next) {
    if (before.card) store.state.cards[id] = before.card; else delete store.state.cards[id];
    if (before.mistakes) store.state.mistakes[id] = before.mistakes; else delete store.state.mistakes[id];
    store.state.xpToday = Math.max(0, store.state.xpToday - gained);
    return store.reviewCard(id, next);
  };
}

// Phones: practice filters fold into one button so the question is visible first. CSS shows the button only on narrow screens.
let filtersOpen = false;
export function filterToggleHtml(count, score) {
  return `<button type="button" class="filter-toggle" aria-expanded="${filtersOpen}"><span>Filters</span><span class="filter-toggle-meta">${count} question${count === 1 ? '' : 's'} · ${score}</span></button>`;
}
globalThis.document?.addEventListener?.('click', (e) => {
  const btn = e.target.closest?.('.filter-toggle');
  if (!btn) return;
  filtersOpen = !filtersOpen;
  btn.setAttribute('aria-expanded', String(filtersOpen));
});
