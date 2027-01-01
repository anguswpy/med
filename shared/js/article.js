// Article layout for lectures: contents on the left on a computer, in a slide-in panel on a phone.
const plain = (t) => String(t || '').replace(/^\d+\.\s*/, '').replace(/\*/g, '');
const wide = window.matchMedia('(min-width: 1080px)');

export const sectionTitle = plain;

// topics: [{ id, no, title }], extras: [[id, label]] for the parts after the notes
export function renderArticleNavHtml({ kind, topics, current, sections = [], extras = [] }) {
  const now = topics.find(t => t.id === current);
  return `
    <button type="button" class="toc-open" aria-label="Contents" aria-expanded="false" aria-controls="article-toc">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h10M4 18h13"/></svg>

    </button>
    <div class="toc-shade" aria-hidden="true"></div>
    <nav class="toc" id="article-toc" aria-label="Lecture contents">
      <div class="toc-bar"><strong>Contents</strong><button type="button" class="btn btn-sm btn-ghost" data-toc-close>Close</button></div>
      <details class="toc-topics">
        <summary><span><span class="toc-kind">${kind} ${now?.no || ''}</span>${now?.title || ''}</span></summary>
        <ul>
          ${topics.map(t => `<li><button type="button" data-topic="${t.id}" ${t.id === current ? 'aria-current="page"' : ''}><span class="toc-no">${t.no}</span><span>${t.title}</span></button></li>`).join('')}
        </ul>
      </details>
      <ol class="toc-list">
        <li><button type="button" data-jump="#article-top"><span class="toc-no"></span><span>Top</span></button></li>
        ${sections.map((s, i) => `<li><button type="button" data-jump="#note-${i + 1}" data-sec="${i}"><span class="toc-no">${i + 1}</span><span>${plain(s.title)}</span></button></li>`).join('')}
        ${extras.length ? `<li class="toc-rule" aria-hidden="true"></li>${extras.map(([id, label]) => `<li><button type="button" data-jump="#${id}"><span class="toc-no"></span><span>${label}</span></button></li>`).join('')}` : ''}
      </ol>
    </nav>`;
}

let cleanup = null;
let lastBase = '';
export function cleanupArticle() { cleanup?.(); cleanup = null; revealer = null; }

// In one-section mode the target may be hidden, so the reader shows its section before we scroll to it
let revealer = null;
export function setRevealer(fn) { revealer = fn; }
export function goTo(el) {
  if (!el) return;
  revealer?.(el);
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
}

// hashBase: e.g. "unit/02"
export function mountArticle(root, { hashBase, onSelect }) {
  cleanup?.();
  const nav = root.querySelector('#article-toc');
  const shade = root.querySelector('.toc-shade');
  const openBtn = root.querySelector('.toc-open');
  const links = [...nav.querySelectorAll('.toc-list [data-jump]')];
  const targets = links.map(b => root.querySelector(b.dataset.jump));
  // A different lecture starts at the top unless the link names a section
  if (hashBase !== lastBase && location.hash.split('/').length < 3) window.scrollTo(0, 0);
  lastBase = hashBase;
  let current = -1;
  let frame = 0;

  const setOpen = (open, focus = true) => {
    nav.classList.toggle('is-open', open);
    shade.classList.toggle('is-open', open);
    openBtn.setAttribute('aria-expanded', open);
    nav.inert = !wide.matches && !open;
    document.documentElement.classList.toggle('toc-lock', open && !wide.matches);
    if (wide.matches || !focus) return;
    if (open) { nav.querySelector('[data-toc-close]').focus({ preventScroll: true }); links[current]?.scrollIntoView({ block: 'center' }); }
    else openBtn.focus({ preventScroll: true });
  };
  const jump = (sel) => {
    const el = root.querySelector(sel);
    if (!el) return;
    if (el.tagName === 'DETAILS') el.open = true;
    goTo(el);
    try { history.replaceState(null, '', `#${hashBase}${sel === '#article-top' ? '' : `/${sel.slice(1)}`}`); } catch { /* ignore */ }
  };

  const spy = () => {
    frame = 0;
    const line = innerHeight * 0.3;
    // Hidden sections have no boxes. The article itself stands for "Top" only while its opening is on show.
    const seen = targets.map((t, i) => (i === 0 ? root.querySelector('.lec-title') : t)).map((t, i) => (t?.getClientRects().length ? i : -1)).filter(i => i >= 0);
    let best = seen[0] ?? 0;
    seen.forEach(i => { if (targets[i].getBoundingClientRect().top <= line) best = i; });
    if (scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 4) best = seen.at(-1) ?? best;
    if (best === current) return;
    links[current]?.removeAttribute('aria-current');
    current = best;
    links[current].setAttribute('aria-current', 'true');
    root.dispatchEvent(new CustomEvent('article:at', { detail: links[current].dataset.jump }));
    if (wide.matches) {
      const b = links[current];
      if (b.offsetTop < nav.scrollTop + 60 || b.offsetTop + b.offsetHeight > nav.scrollTop + nav.clientHeight - 30) nav.scrollTop = b.offsetTop - nav.clientHeight / 2;
    }
  };
  const onScroll = () => { frame ||= requestAnimationFrame(spy); };
  const onKey = (e) => { if (e.key === 'Escape' && nav.classList.contains('is-open')) setOpen(false); };
  const onWide = () => setOpen(false, false);

  root.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b === openBtn || b.hasAttribute('data-toc-open')) return setOpen(true);
    if (b.hasAttribute('data-toc-close')) return setOpen(false);
    if (b.dataset.topic) { setOpen(false, false); return onSelect(b.dataset.topic); }
    if (b.dataset.jump) { if (nav.contains(b)) setOpen(false, false); jump(b.dataset.jump); }
  });
  shade.addEventListener('click', () => setOpen(false));
  window.addEventListener('scroll', onScroll, { passive: true });
  document.addEventListener('keydown', onKey);
  wide.addEventListener('change', onWide);
  setOpen(false, false);
  spy();

  cleanup = () => {
    window.removeEventListener('scroll', onScroll);
    document.removeEventListener('keydown', onKey);
    wide.removeEventListener('change', onWide);
    document.documentElement.classList.remove('toc-lock');
    cancelAnimationFrame(frame);
  };
}

// Slide figures: thumbnails at the right of the text, like an encyclopedia
// Figures marked printOnly repeat an interactive one, so they appear only in the PDF
export function renderThumbsHtml(all = []) {
  const figs = all.filter(f => !f.printOnly);
  if (!figs.length) return '';
  return `<div class="thumbs">${figs.map(f => `
    <figure class="thumb">
      <button type="button" data-zoom-src="${f.src}" data-zoom-cap="${f.caption}" aria-label="Enlarge: ${f.caption}"><img src="${f.src}" ${f.w ? `width="${f.w}" height="${f.h}"` : ''} alt="${f.caption}" loading="lazy" decoding="async" /></button>
      <figcaption>${f.caption}${f.credit ? ` <span class="thumb-credit">${f.href ? `<a href="${f.href}" target="_blank" rel="noopener">${f.credit}</a>` : f.credit}</span>` : ''}</figcaption>
    </figure>`).join('')}</div>`;
}
