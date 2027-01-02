// Slide viewer: turns citations such as "S02 p.8–9" into buttons that open the cited slide pages.
// The page files are encrypted; the key is in slides/index.js, so they open without asking.
import { SLIDES } from '../../slides/index.js';

const RANGE = String.raw`\d+(?:[–-]\d+)?(?:, ?(?:p\.)?\d+(?:[–-]\d+)?(?![\d/ ]*Q))*`;
const CITE = new RegExp(String.raw`S(\d\d)(?:[–-]\d\d)? p\.(${RANGE})|(ETC extra slides)(?: p\.(${RANGE}))?|(Key Notes) p\.(${RANGE})|Module (\d) · (LEC|TUT)|(\d\d) Slides - [^(]*\(S(\d+[–-])S(\d+)\)`, 'g');
const SKIP = 'button, a, script, style, svg, input, textarea, summary, dialog';

const pagesOf = (text) => (text || '1').split(',').flatMap(part => {
  const [a, b = a] = part.replace(/[^\d–-]/g, '').split(/[–-]/).map(Number);
  return Array.from({ length: Math.max(1, b - a + 1) }, (_, i) => a + i);
});

let ready = null;
const unlock = () => ready ||= crypto.subtle.digest('SHA-256', new TextEncoder().encode(`med-slides:${SLIDES.key}`))
  .then(raw => crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['decrypt']));
const open = async (data) => crypto.subtle.decrypt({ name: 'AES-GCM', iv: data.slice(0, 12) }, await unlock(), data.slice(12));

const cache = new Map();
async function page(deck, n) {
  const id = `${deck}/${n}`;
  if (!cache.has(id)) {
    const job = fetch(new URL(`../../slides/${id}.bin`, import.meta.url)).then(async r => {
      if (!r.ok) throw new Error('offline');
      return URL.createObjectURL(new Blob([await open(new Uint8Array(await r.arrayBuffer()))], { type: 'image/webp' }));
    });
    job.catch(() => cache.delete(id));
    cache.set(id, job);
    if (cache.size > 40) { const [old, url] = cache.entries().next().value; cache.delete(old); url.then(URL.revokeObjectURL, () => {}); }
  }
  return cache.get(id);
}

// Decks of one lecture: 1131 units 1-3 share a deck, 1012 L11 and L12 are decks 12 and 13; 1010 L10 and L11 are decks 11 and 10
const NOT_A_DECK = { 'medf1010/L10': '11', 'medf1010/L11': '10', 'medf1012/L11': '12', 'medf1012/L12': '13', 'medu1131/02': '01', 'medu1131/03': '01' };
function decksOf(course, id) {
  const raw = String(id ?? '');
  const no = NOT_A_DECK[`${course}/${raw}`] || raw.replace(/\D/g, '').padStart(2, '0');
  return Object.keys(SLIDES.decks).filter(k => {
    const [c, d] = k.split('/');
    return c === course && (d === no || d.startsWith(`${no}-`) || d.startsWith(`${raw}-`) || d.startsWith(`M${+no}-`));
  });
}
const KIND = { key: 'Key notes', etc: 'Extra slides', tut: 'Tutorial', lec: 'Lecture' };
const deckLabel = (k) => KIND[k.split('-')[1]] || (/\/L\d-/.test(k) ? SLIDES.decks[k][0] : 'Slides');

// "Slides" button for a lecture's tool row; empty when the course has no decks for it
export const slidesButtonHtml = (course, id) => (decksOf(course, id).length ? `<button type="button" data-slides="${course}|${id}">Slides</button>` : '');
document.addEventListener('click', e => {
  const b = e.target.closest?.('[data-slides]');
  if (!b) return;
  const list = decksOf(...b.dataset.slides.split('|'));
  view(list[0], [], list);
});

let box$ = null;
function view(deck, cited, siblings = []) {
  const [name, total] = SLIDES.decks[deck];
  let at = Math.min(cited[0] || 1, total);
  box$?.remove();
  const d = box$ = document.createElement('dialog');
  d.className = 'slide-view';
  d.tabIndex = -1;
  d.setAttribute('aria-label', `Slides: ${name}`);
  d.innerHTML = `
    <div class="sv-head"><div><strong>${name}</strong><span class="sv-count" aria-live="polite"></span></div><button type="button" class="sv-x" aria-label="Close">Close</button></div>
    ${siblings.length > 1 ? `<div class="sv-decks">${siblings.map(k => `<button type="button" data-deck="${k}"${k === deck ? ' aria-current="true"' : ''}>${deckLabel(k)}</button>`).join('')}</div>` : ''}
    <div class="sv-body"></div>
    ${cited.length ? '' : `<input class="sv-range" type="range" min="1" max="${total}" value="1" aria-label="Go to page">`}
    <div class="sv-foot"><button type="button" data-d="-1">Previous</button><span class="sv-cited"></span><button type="button" data-d="1">Next</button></div>`;
  document.body.append(d);
  const body = d.querySelector('.sv-body');
  const show = async (n) => {
    at = Math.min(total, Math.max(1, n));
    d.querySelector('.sv-count').textContent = `Page ${at} of ${total}`;
    d.querySelector('[data-d="-1"]').disabled = at === 1;
    d.querySelector('[data-d="1"]').disabled = at === total;
    d.querySelectorAll('.sv-cited button').forEach(b => b.toggleAttribute('aria-current', +b.dataset.p === at));
    const range = d.querySelector('.sv-range');
    if (range) range.value = at;
    const want = at;
    try {
      const url = await page(deck, want);
      if (want !== at) return;
      body.innerHTML = `<img src="${url}" alt="Page ${want} of the ${name} slides">`;
      body.scrollTop = 0;
      if (want < total) page(deck, want + 1).catch(() => {});
    } catch { if (want === at) body.innerHTML = '<p class="sv-msg">This page could not be loaded. Check your connection and try again.</p>'; }
  };
  d.addEventListener('click', e => {
    if (e.target === d || e.target.closest('.sv-x')) return d.close();
    const other = e.target.closest('[data-deck]');
    if (other) return view(other.dataset.deck, [], siblings);
    const b = e.target.closest('[data-d], [data-p]');
    if (b) show(b.dataset.p ? +b.dataset.p : at + +b.dataset.d);
  });
  d.addEventListener('keydown', e => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (step) { e.preventDefault(); show(at + step); }
    if (e.key !== 'Escape') e.stopPropagation();
  });
  let slide = 0;
  d.querySelector('.sv-range')?.addEventListener('input', e => {
    const n = +e.target.value;
    d.querySelector('.sv-count').textContent = `Page ${n} of ${total}`;
    clearTimeout(slide); slide = setTimeout(() => show(n), 140);
  });
  let x0 = null;
  body.addEventListener('touchstart', e => { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
  body.addEventListener('touchend', e => {
    const dx = x0 === null ? 0 : e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 60 && (window.visualViewport?.scale || 1) < 1.05) show(at + (dx < 0 ? 1 : -1));
  }, { passive: true });
  d.addEventListener('close', () => { d.remove(); if (box$ === d) box$ = null; });
  d.showModal();
  // The dialog takes the focus itself, so no button opens with a ring around it
  d.focus();
  const list = cited.filter(n => n <= total);
  d.querySelector('.sv-cited').innerHTML = list.length > 1 && list.length <= 24 ? list.map(n => `<button type="button" data-p="${n}" aria-label="Cited page ${n}">${n}</button>`).join('') : '';
  show(at);
}

const deckFor = (course, m, before) => {
  if (m[1]) return [`${course}/${course === 'medu1131' && +m[1] < 4 ? '01' : m[1]}`, m[2]];
  const near = before.match(/S(\d\d) /)?.[1] || ({ L5: '05', L12: '12' })[location.hash.match(/L\d+/)?.[0]] || '05';
  if (m[3]) return [`${course}/05-etc`, m[4]];
  if (m[5]) return [`${course}/${near}-key`, m[6]];
  if (m[7]) return [`${course}/M${m[7]}-${m[8].toLowerCase()}`, ''];
  return [`${course}/${m[9]}`, m[10] + m[11]];
};

function link(root, course) {
  if (!root.isConnected || root.closest?.(SKIP)) return;
  const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const hits = [];
  while (walk.nextNode()) { const t = walk.currentNode; CITE.lastIndex = 0; if (t.length > 6 && CITE.test(t.data) && !t.parentElement.closest(SKIP)) hits.push(t); }
  for (const t of hits) {
    const out = document.createDocumentFragment();
    let end = 0;
    for (const m of t.data.matchAll(CITE)) {
      const [deck, range] = deckFor(course, m, t.data.slice(0, m.index));
      if (!SLIDES.decks[deck]) continue;
      const pages = pagesOf(range);
      if (pages[0] > SLIDES.decks[deck][1]) continue;
      out.append(t.data.slice(end, m.index));
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'slide-ref';
      b.textContent = m[0];
      b.title = 'Open this slide';
      b.addEventListener('click', e => { e.stopPropagation(); view(deck, pages); });
      out.append(b);
      end = m.index + m[0].length;
    }
    if (!end) continue;
    out.append(t.data.slice(end));
    t.replaceWith(out);
  }
}

// Links every citation inside root, now and whenever the page redraws
export function mountSlideLinks(root, course) {
  link(root, course);
  new MutationObserver(list => {
    for (const r of list) for (const n of r.addedNodes) if (n.nodeType === 1 && !n.classList.contains('slide-ref')) link(n, course);
  }).observe(root, { childList: true, subtree: true });
}
