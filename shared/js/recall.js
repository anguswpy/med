import { goTo } from './article.js';

// Recall checks: one question per lecture section, answered from memory and brought back by spaced repetition.
// Ratings live in store.state.checks, apart from practice cards, so practice counts stay unchanged.
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const rich = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
const plainTitle = (t) => String(t || '').replace(/^\d+\.\s*/, '').replace(/\*/g, '');
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;

// An item is [question, answer, number?]. The number keeps saved progress with its question when sections move.
export const recallId = (topic, i, item) => `chk-${topic}-${item?.[2] || i + 1}`;

// Every check in a course, in lecture order
export function buildChecks(RECALL, topics, label) {
  return topics.flatMap(t => (RECALL[t.id] || []).map((item, i) => ({
    id: recallId(t.id, i, item), topic: t.id, i, q: item[0], a: item[1], from: label(t), title: plainTitle(t.sections?.[i]?.title)
  })));
}

// new = never tried, missed = last try failed, due = time to try again, ok = recalled
export function checkState(store, id) {
  const c = store.state.checks[id];
  if (!c) return 'new';
  if (c.last === 1) return 'missed';
  return c.due <= Date.now() ? 'due' : 'ok';
}
export const dueChecks = (store, checks) => checks.filter(c => store.state.checks[c.id]?.due <= Date.now());
export const recalledCount = (store, checks) => checks.filter(c => ['ok', 'due'].includes(checkState(store, c.id))).length;

function whenText(due) {
  const day = new Date(); day.setHours(0, 0, 0, 0);
  const days = Math.round((due - day) / 86400000);
  if (days <= 0) return 'today';
  if (days === 1) return 'tomorrow';
  if (days < 7) return `in ${days} days`;
  return `on ${new Date(due).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}`;
}

function statusText(store, id) {
  const c = store.state.checks[id];
  if (!c) return '';
  return `${c.last === 1 ? 'Not yet' : 'Recalled'} · back ${whenText(c.due)}`;
}

const rateHtml = `
  <div class="recall-rate" role="group" aria-label="Did you recall it?">
    <button type="button" class="btn btn-sm btn-secondary" data-rate="1">Not yet</button>
    <button type="button" class="btn btn-sm btn-primary" data-rate="3">Got it</button>
  </div>`;

// Goes at the end of a lecture section
export function renderRecallHtml(RECALL, topic, i) {
  const item = RECALL[topic]?.[i];
  if (!item) return '';
  const id = recallId(topic, i, item);
  return `
    <div class="recall" data-check="${id}">
      <div class="recall-head"><span class="recall-label">Check yourself</span><span class="recall-status" aria-live="polite"></span></div>
      <p class="recall-q">${rich(item[0])}</p>
      <button type="button" class="btn btn-sm btn-secondary" data-reveal aria-expanded="false" aria-controls="${id}-a">Show answer</button>
      <div class="recall-fold" id="${id}-a" inert><div><p class="recall-a">${rich(item[1])}</p>${rateHtml}</div></div>
    </div>`;
}

// Goes near the top of a lecture
export function renderRecallPanelHtml(RECALL, topic) {
  if (!RECALL[topic]?.length) return '';
  return `
    <section class="recall-panel" id="recall-panel" aria-label="Recall progress">
      <div class="recall-row">
        <div class="recall-count" aria-live="polite"></div>
        <button type="button" class="btn btn-sm btn-primary" data-continue></button>
      </div>
      <div class="recall-track" aria-hidden="true"><span></span></div>
      <div class="recall-row recall-warm" hidden>
        <span></span>
        <button type="button" class="btn btn-sm btn-secondary" data-warm>Warm up</button>
      </div>
      <div class="recall-fold" data-deck="warm" inert><div></div></div>
    </section>`;
}

// Goes after the last section of a lecture
export function renderRecallSummaryHtml(RECALL, topic) {
  if (!RECALL[topic]?.length) return '';
  return `
    <section class="note-section recall-summary" id="sec-recall">
      <div class="note-section-head"><h2 class="note-section-title">Recall summary</h2></div>
      <div class="recall-sum-body" aria-live="polite"></div>
      <div class="recall-actions">
        <button type="button" class="btn btn-sm btn-primary" data-retry hidden></button>
        <button type="button" class="btn btn-sm btn-secondary" data-mixed>Test me in mixed order</button>
        <button type="button" class="btn btn-sm btn-secondary" data-practice>Exam questions</button>
      </div>
      <div class="recall-fold" data-deck="end" inert><div></div></div>
    </section>`;
}

function setFold(fold, open) {
  fold.classList.toggle('is-open', open);
  fold.inert = !open;
}

const shuffle = (list) => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};

// One question at a time. A missed question returns at the end until it is recalled once.
function runDeck(fold, checks, { store, onRate, onClose }) {
  const body = fold.firstElementChild;
  const queue = [...checks];
  const firstTry = new Map();
  let cur = null;

  const close = () => {
    setFold(fold, false);
    onClose?.();
  };
  const show = (focus = true) => {
    cur = queue.shift();
    if (!cur) {
      const ok = [...firstTry.values()].filter(Boolean).length;
      body.innerHTML = `
        <div class="recall-deck">
          <p class="recall-q" tabindex="-1">Done. You recalled ${ok} of ${firstTry.size} on the first try.</p>
          <button type="button" class="btn btn-sm btn-secondary" data-close>Close</button>
        </div>`;
    } else {
      body.innerHTML = `
        <div class="recall-deck">
          <div class="recall-head"><span class="recall-label">${esc(cur.from)} · ${esc(cur.title)}</span><span class="recall-status">${queue.length ? `${queue.length} more` : 'Last one'}</span></div>
          <p class="recall-q" tabindex="-1">${rich(cur.q)}</p>
          <div class="recall-actions">
            <button type="button" class="btn btn-sm btn-secondary" data-reveal aria-expanded="false">Show answer</button>
            <button type="button" class="btn btn-sm btn-ghost" data-close>Close</button>
          </div>
          <div class="recall-fold" inert><div><p class="recall-a">${rich(cur.a)}</p>${rateHtml}</div></div>
        </div>`;
    }
    if (focus) body.querySelector('.recall-q').focus({ preventScroll: true });
  };

  body.onclick = (e) => {
    e.stopPropagation();
    const btn = e.target.closest('button');
    if (!btn) return;
    if (btn.hasAttribute('data-close')) return close();
    if (btn.hasAttribute('data-reveal')) {
      const open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', open);
      btn.textContent = open ? 'Hide answer' : 'Show answer';
      return setFold(body.querySelector('.recall-fold'), open);
    }
    if (btn.dataset.rate) {
      const rating = Number(btn.dataset.rate);
      if (!firstTry.has(cur.id)) firstTry.set(cur.id, rating > 1);
      store.reviewCheck(cur.id, rating);
      if (rating === 1) queue.push(cur);
      onRate?.();
      show();
    }
  };
  show(false);
  setFold(fold, true);
}

// Wires the checks, panel and summary of one lecture
export function mountRecall(pane, { store, checks, topic, sections, onPractice, onHudUpdate }) {
  const mine = checks.filter(c => c.topic === topic);
  const panel = pane.querySelector('#recall-panel');
  const summary = pane.querySelector('#sec-recall');
  if (!mine.length || !panel || !summary) return;
  const order = [...new Set(checks.map(c => c.topic))];
  const warm = dueChecks(store, checks.filter(c => order.indexOf(c.topic) < order.indexOf(topic)))
    .sort((a, b) => store.state.checks[a.id].due - store.state.checks[b.id].due).slice(0, 3);
  const jump = (i) => goTo(pane.querySelector(`#note-${i + 1}`));
  let nextIdx = -1;

  const refresh = () => {
    const states = mine.map(c => checkState(store, c.id));
    const got = recalledCount(store, mine);
    const missed = mine.filter((c, i) => states[i] === 'missed');
    const fresh = states.filter(s => s === 'new').length;

    pane.querySelectorAll('.recall[data-check]').forEach(el => {
      const st = checkState(store, el.dataset.check);
      el.dataset.state = st;
      el.querySelector('.recall-status').textContent = st === 'due' ? 'Time to recall again' : statusText(store, el.dataset.check);
    });
    document.querySelectorAll('.toc-list [data-sec]').forEach((b, k) => {
      let tag = b.querySelector('.sec-state');
      if (!tag) { tag = document.createElement('span'); tag.className = 'sec-state'; tag.setAttribute('role', 'img'); b.append(tag); }
      tag.dataset.state = states[k] || 'new';
      tag.title = { ok: 'Recalled', due: 'Due again', missed: 'Revisit' }[states[k]] || '';
      tag.setAttribute('aria-label', tag.title);
    });

    panel.querySelector('.recall-count').innerHTML = `<strong>${got} of ${mine.length}</strong> sections recalled`;
    panel.querySelector('.recall-track span').style.transform = `scaleX(${got / mine.length})`;
    nextIdx = states.findIndex(s => s === 'new');
    if (nextIdx < 0) nextIdx = states.findIndex(s => s === 'missed' || s === 'due');
    const cont = panel.querySelector('[data-continue]');
    cont.textContent = nextIdx < 0 ? 'See summary' : states[nextIdx] === 'new'
      ? (fresh === mine.length ? 'Start' : `Continue at ${nextIdx + 1}`) : `Revisit ${nextIdx + 1}`;

    const next = mine.map(c => store.state.checks[c.id]?.due).filter(Boolean).sort((a, b) => a - b)[0];
    summary.querySelector('.recall-sum-body').innerHTML = fresh === mine.length
      ? '<p>Answer the question at the end of each section. Your results and review dates appear here.</p>'
      : `<p><strong>${got} of ${mine.length}</strong> recalled${fresh ? `, ${fresh} not tried` : ''}. Next review ${whenText(next)}.</p>
         ${missed.length ? `<p>Read again:</p><ul class="recall-missed">${missed.map(c => `<li><button type="button" data-goto="${c.i}">${esc(c.title)}</button></li>`).join('')}</ul>` : ''}`;
    const retry = summary.querySelector('[data-retry]');
    retry.hidden = !missed.length;
    retry.textContent = `Retry ${missed.length} missed`;
  };
  const rated = () => { refresh(); onHudUpdate?.(); };
  const deckRated = () => { rated(); pane.dispatchEvent(new CustomEvent('recall:rated', { bubbles: true, detail: {} })); };

  if (warm.length) {
    const row = panel.querySelector('.recall-warm');
    row.hidden = false;
    row.firstElementChild.textContent = `${plural(warm.length, 'question')} due from earlier lectures`;
  }

  pane.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    const box = btn.closest('.recall[data-check]');
    if (box) {
      const toggle = box.querySelector('[data-reveal]');
      const setOpen = (open) => {
        toggle.setAttribute('aria-expanded', open);
        toggle.textContent = open ? 'Hide answer' : 'Show answer';
        setFold(box.querySelector('.recall-fold'), open);
      };
      if (btn === toggle) return setOpen(toggle.getAttribute('aria-expanded') !== 'true');
      if (btn.dataset.rate) {
        const before = store.state.xpToday;
        store.reviewCheck(box.dataset.check, Number(btn.dataset.rate));
        toggle.focus({ preventScroll: true });
        setOpen(false);
        rated();
        box.dispatchEvent(new CustomEvent('recall:rated', { bubbles: true, detail: { el: box.querySelector('.recall-head'), xp: Math.max(0, store.state.xpToday - before) } }));
      }
      return;
    }
    if (btn.hasAttribute('data-continue')) {
      if (nextIdx < 0) goTo(summary);
      else jump(nextIdx);
    } else if (btn.hasAttribute('data-warm')) {
      const row = btn.closest('.recall-warm');
      row.hidden = true;
      runDeck(panel.querySelector('[data-deck]'), warm, { store, onRate: deckRated });
    } else if (btn.dataset.goto) {
      jump(Number(btn.dataset.goto));
    } else if (btn.hasAttribute('data-retry') || btn.hasAttribute('data-mixed')) {
      const list = btn.hasAttribute('data-retry') ? mine.filter(c => checkState(store, c.id) === 'missed') : mine;
      runDeck(summary.querySelector('[data-deck]'), shuffle(list), { store, onRate: deckRated });
    } else if (btn.hasAttribute('data-practice')) {
      onPractice?.();
    }
  });
  refresh();
}

// Course overview: everything due today in one short session
export function renderRecallDueHtml(store, checks) {
  const n = dueChecks(store, checks).length;
  if (!n) return '';
  return `
    <section class="recall-panel recall-due" id="recall-due" aria-label="Recall questions due">
      <div class="recall-row">
        <div class="recall-count"><strong>${plural(n, 'recall question')}</strong> due from your lectures</div>
        <button type="button" class="btn btn-sm btn-primary" data-review>${n > 10 ? 'Review 10' : 'Review'}</button>
      </div>
      <div class="recall-fold" data-deck="due" inert><div></div></div>
    </section>`;
}

export function mountRecallDue(root, { store, checks, onHudUpdate }) {
  const box = root.querySelector('#recall-due');
  if (!box) return;
  const btn = box.querySelector('[data-review]');
  const count = () => {
    const n = dueChecks(store, checks).length;
    box.querySelector('.recall-count').innerHTML = n
      ? `<strong>${plural(n, 'recall question')}</strong> due from your lectures`
      : '<strong>All caught up</strong> for today';
    return n;
  };
  btn.addEventListener('click', () => {
    btn.hidden = true;
    const list = dueChecks(store, checks).sort((a, b) => store.state.checks[a.id].due - store.state.checks[b.id].due).slice(0, 10);
    runDeck(box.querySelector('[data-deck]'), shuffle(list), {
      store,
      onRate: () => { count(); onHudUpdate?.(); },
      onClose: () => { btn.hidden = !count(); }
    });
  });
}
