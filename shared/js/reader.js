// Reading aids for lecture pages: an opening question, one-section-at-a-time mode and the panel on the right.
// Call mountReader after mountRecall and before mountArticle.
import { HOOKS } from './hooks.js';
import { setRevealer } from './article.js';
import { checkState } from './recall.js';

const MODE_KEY = 'med_read_mode';
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const getReadMode = () => { try { return localStorage.getItem(MODE_KEY) === 'steps' ? 'steps' : 'page'; } catch { return 'page'; } };
export const setReadMode = (m) => { try { localStorage.setItem(MODE_KEY, m); } catch { /* ignore */ } };

export function renderHookHtml(course, topic) {
  const h = HOOKS[course]?.[topic];
  if (!h) return '';
  return `
    <section class="hook" aria-label="Opening question">
      <p class="hook-kind">Take a guess first</p>
      <p class="hook-q">${h[0]}</p>
      <div class="hook-opts">${h[1].map((o, i) => `<button type="button" data-guess="${i}">${o}</button>`).join('')}</div>
      <div class="hook-out" aria-live="polite"></div>
    </section>`;
}

// Sits at the end of the tool row under the title
export const renderModeHtml = () => `
  <div class="read-seg" role="group" aria-label="How to read">
    <button type="button" data-mode="page">Full page</button><button type="button" data-mode="steps">One section</button>
  </div>`;

// Progress at the top of a lecture: one block per section, filled as it is read, ticked once its question is answered
export const renderStepBarHtml = () => `
  <div class="lec-prog" role="group" aria-label="Progress through this lecture">
    <div class="lp-segs"></div>
    <div class="lp-row"><span class="lp-now" tabindex="-1"></span><span class="lp-done"></span><button type="button" data-mode="page">Show full page</button></div>
  </div>`;

export const renderStepNavHtml = () => `
  <div class="step-nav">
    <button type="button" class="btn btn-secondary" data-step="-1">Back</button>
    <button type="button" class="btn btn-primary" data-step="1"></button>
  </div>`;

export const renderRailHtml = () => `
  <aside class="rail" aria-label="Reading companion">
    <p class="rail-where"></p>
    <p class="rail-title"></p>
    <div class="rail-part rail-words"><h2>Key words here</h2><ul></ul></div>
    <div class="rail-part rail-check"><h2>Can you answer this?</h2><p></p><button type="button" data-rail-check>Go to the question</button></div>
  </aside>`;

export function mountReader(layout, { store, course, topic, hashBase, initialSection = null }) {
  const inner = layout.querySelector('.article-inner');
  const notes = inner.querySelector('#sec-notes');
  const secs = [...notes.querySelectorAll(':scope > .note-section')];
  const bar = inner.querySelector('.lec-prog');
  const nav = inner.querySelector('.step-nav');
  const rail = layout.querySelector('.rail');
  const kids = [...inner.children].filter(el => el !== bar && el !== nav && el !== notes);
  const isAfter = (el) => notes.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING;
  // Steps: 0 = opening page, 1..n = sections, n + 1 = everything after the notes
  const steps = [kids.filter(el => !isAfter(el)), ...secs.map(s => [s]), kids.filter(isAfter)];
  const last = steps.length - 1;
  const titles = secs.map(s => s.querySelector('.note-section-title').textContent);
  let step = 0;
  let at = '';

  const mins = secs.map(s => {
    const c = s.cloneNode(true);
    c.querySelectorAll('.recall, .xp, [data-explore], .lab-slot, .native-stage-card').forEach(x => x.remove());
    return c.textContent.trim().split(/\s+/).length / 120;
  });
  const total = Math.max(1, Math.round(mins.reduce((a, b) => a + b, 0)));
  const segs = bar.querySelector('.lp-segs');
  segs.innerHTML = secs.map((_, i) => `<button type="button" data-jump="#note-${i + 1}"><i><b></b></i></button>`).join('');
  const fills = [...segs.querySelectorAll('b')];
  [...segs.children].forEach((b, i) => { b.title = titles[i]; });

  const stepOf = (el) => Math.max(0, steps.findIndex(g => g.some(x => x === el || x.contains(el))));
  const states = () => secs.map(s => { const r = s.querySelector('.recall[data-check]'); return r ? checkState(store, r.dataset.check) : 'new'; });
  const on = () => layout.classList.contains('steps-on');

  const paint = () => {
    const st = states();
    const here = at.startsWith('#note-') ? Number(at.slice(6)) - 1 : -1;
    const now = on() ? step - 1 : here;
    [...segs.children].forEach((b, i) => {
      b.dataset.state = st[i];
      b.toggleAttribute('aria-current', i === now);
      b.setAttribute('aria-label', `Section ${i + 1}: ${titles[i]}${st[i] === 'new' ? '' : ', question answered'}`);
    });
    const done = st.filter(x => x !== 'new').length;
    bar.querySelector('.lp-now').textContent = titles[now] ? `${now + 1} of ${secs.length} · ${titles[now]}`
      : on() ? (step === 0 ? 'Start' : 'Wrap-up')
      : at && at !== '#article-top' ? 'After the notes' : `${secs.length} sections, about ${total} min`;
    bar.querySelector('.lp-done').textContent = done ? `${done} answered` : '';
    if (on()) {
      const answered = step < 1 || step > secs.length || st[step - 1] !== 'new';
      const next = nav.querySelector('[data-step="1"]');
      nav.querySelector('[data-step="-1"]').hidden = step === 0;
      next.hidden = step === last;
      next.textContent = step === secs.length ? 'Finish: mind map' : `Next: ${titles[step]}`;
      next.className = `btn ${answered ? 'btn-primary' : 'btn-secondary'}`;
    }
  };

  const railAt = () => {
    const i = at.startsWith('#note-') ? Number(at.slice(6)) - 1 : -1;
    const sec = secs[i];
    const label = layout.querySelector(`.toc-list [data-jump="${at}"] span:last-of-type`);
    rail.querySelector('.rail-where').textContent = sec ? `Section ${i + 1} of ${secs.length}` : at === '#article-top' ? 'This lecture' : 'After the notes';
    rail.querySelector('.rail-title').textContent = sec ? titles[i] : at === '#article-top' ? `${secs.length} short sections` : layout.querySelector(`.toc-list [data-jump="${at}"]`)?.children[1]?.textContent || label?.textContent || '';
    const words = sec ? [...sec.querySelectorAll('.note-bullets > li')].map((li, k) => [li.querySelector(':scope > :is(strong, .cloze-term):first-child')?.textContent.trim(), k]).filter(([w]) => w && w.length < 46).slice(0, 8) : [];
    const wordsBox = rail.querySelector('.rail-words');
    wordsBox.hidden = !words.length;
    wordsBox.querySelector('ul').innerHTML = words.map(([w, k]) => `<li><button type="button" data-word="${k}"></button></li>`).join('');
    wordsBox.querySelectorAll('button').forEach((b, k) => { b.textContent = words[k][0]; });
    const q = sec?.querySelector('.recall-q');
    const box = rail.querySelector('.rail-check');
    box.hidden = !q;
    if (q) box.querySelector('p').innerHTML = q.innerHTML;
  };

  // Fill each block by how far its section has passed the middle of the screen
  let frame = 0;
  const fill = () => {
    frame = 0;
    if (!bar.isConnected) return window.removeEventListener('scroll', onScroll);
    const line = innerHeight * 0.62;
    const end = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
    secs.forEach((s, i) => {
      const r = s.getBoundingClientRect();
      const f = r.height ? Math.min(1, Math.max(0, (line - r.top) / r.height)) : i < step - 1 ? 1 : 0;
      fills[i].style.transform = `scaleX(${r.height && end ? 1 : f.toFixed(3)})`;
    });
  };
  const onScroll = () => { frame ||= requestAnimationFrame(fill); };
  window.addEventListener('scroll', onScroll, { passive: true });
  requestAnimationFrame(fill);

  const show = (i, { scroll = true } = {}) => {
    step = Math.min(last, Math.max(0, i));
    steps.forEach((g, k) => g.forEach(el => el.classList.toggle('step-off', on() && k !== step)));
    notes.classList.toggle('step-off', on() && (step === 0 || step === last));
    paint();
    if (!on() || !scroll) return;
    window.scrollTo(0, 0);
    try { history.replaceState(null, '', `#${hashBase}${step === 0 ? '' : step === last ? '/sec-map' : `/note-${step}`}`); } catch { /* ignore */ }
    if (!calm()) inner.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 220, easing: 'cubic-bezier(.23,1,.32,1)' });
    window.dispatchEvent(new Event('scroll'));
  };
  const setMode = (m, { keep = true } = {}) => {
    const here = at.startsWith('#') ? layout.querySelector(at) : null;
    layout.classList.toggle('steps-on', m === 'steps');
    layout.querySelectorAll('.read-seg [data-mode]').forEach(b => b.setAttribute('aria-pressed', b.dataset.mode === m));
    if (!keep) return;
    setReadMode(m);
    if (m === 'steps') return show(here ? stepOf(here) : 0);
    const was = steps[step][0];
    show(0, { scroll: false });
    was?.scrollIntoView({ block: 'start' });
    window.dispatchEvent(new Event('scroll'));
  };

  layout.addEventListener('article:at', (e) => { at = e.detail; railAt(); paint(); });
  layout.addEventListener('recall:rated', (e) => {
    paint();
    const { el, xp } = e.detail;
    if (!xp || !el) return;
    const tag = document.createElement('span');
    tag.className = 'xp-pop'; tag.setAttribute('aria-hidden', 'true'); tag.textContent = `+${xp} XP`;
    el.append(tag);
    setTimeout(() => tag.remove(), 1400);
  });
  layout.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.mode) return setMode(b.dataset.mode);
    if (b.dataset.step) { show(step + Number(b.dataset.step)); return bar.querySelector('.lp-now').focus({ preventScroll: true }); }
    if (b.dataset.word) {
      const li = secs[Number(at.slice(6)) - 1]?.querySelectorAll('.note-bullets > li')[b.dataset.word];
      if (!li) return;
      li.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'center' });
      li.classList.remove('is-found'); void li.offsetWidth; li.classList.add('is-found');
      return;
    }
    if (b.hasAttribute('data-rail-check')) {
      const r = secs[Number(at.slice(6)) - 1]?.querySelector('.recall');
      r?.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'center' });
      return r?.querySelector('[data-reveal]')?.focus({ preventScroll: true });
    }
    if (b.dataset.guess) {
      const h = HOOKS[course][topic];
      const pick = Number(b.dataset.guess);
      const box = b.closest('.hook');
      box.querySelectorAll('[data-guess]').forEach((o, i) => {
        o.disabled = true;
        if (i === h[2]) o.dataset.mark = 'right'; else if (i === pick) o.dataset.mark = 'other';
      });
      box.querySelector('.hook-out').innerHTML = `<p><strong>${pick === h[2] ? 'Yes.' : `It is “${h[1][h[2]]}”.`}</strong> ${h[3]}</p><button type="button" class="btn btn-sm btn-secondary" data-jump="#note-${h[4]}">Read more in section ${h[4]}</button>`;
    }
  });

  setRevealer((el) => { if (on()) show(stepOf(el)); });
  const mode = getReadMode();
  setMode(mode, { keep: false });
  const target = initialSection && inner.querySelector(`#${CSS.escape(initialSection)}`);
  show(mode === 'steps' && target ? stepOf(target) : 0, { scroll: false });
}
