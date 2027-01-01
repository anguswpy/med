// Slide viewer: turns citations such as "S02 p.8–9" into buttons that open the cited slide pages.
// The slides are the lecturers' work, so the files are locked and open only with the slide key (once per device).
import { SLIDES } from '../../slides/index.js';

const STORE = 'med_slide_key';
const RANGE = String.raw`\d+(?:[–-]\d+)?(?:, ?(?:p\.)?\d+(?:[–-]\d+)?(?![\d/ ]*Q))*`;
const CITE = new RegExp(String.raw`S(\d\d)(?:[–-]\d\d)? p\.(${RANGE})|(ETC extra slides)(?: p\.(${RANGE}))?|(Key Notes) p\.(${RANGE})|Module (\d) · (LEC|TUT)|(\d\d) Slides - [^(]*\(S(\d+[–-])S(\d+)\)`, 'g');
const SKIP = 'button, a, script, style, svg, input, textarea, summary, dialog';

const pagesOf = (text) => (text || '1').split(',').flatMap(part => {
  const [a, b = a] = part.replace(/[^\d–-]/g, '').split(/[–-]/).map(Number);
  return Array.from({ length: Math.max(1, b - a + 1) }, (_, i) => a + i);
});

const read = () => { try { return localStorage.getItem(STORE) || ''; } catch { return ''; } };
const bytes = (b64) => Uint8Array.from(atob(b64), c => c.charCodeAt(0));
let box = null;
async function unlock(code) {
  const raw = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`med-slides:${code.trim()}`));
  const key = await crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['decrypt']);
  await open(key, bytes(SLIDES.check));
  box = key;
  try { localStorage.setItem(STORE, code.trim()); } catch { /* private window: unlocked for this visit */ }
}
const open = (key, data) => crypto.subtle.decrypt({ name: 'AES-GCM', iv: data.slice(0, 12) }, key, data.slice(12));

// A link ending in #slides=KEY unlocks this device (read in shell.js, before the page changes its address)
export const useKey = (code) => unlock(code).then(() => toast('Slides unlocked on this device'), () => toast('That slide link did not work'));
function toast(text) {
  const t = document.createElement('div');
  t.className = 'slide-toast';
  t.setAttribute('role', 'status');
  t.textContent = text;
  document.body.append(t);
  setTimeout(() => t.remove(), 4000);
}

const cache = new Map();
async function page(deck, n) {
  const id = `${deck}/${n}`;
  if (!cache.has(id)) {
    const job = fetch(new URL(`../../slides/${id}.bin`, import.meta.url)).then(async r => {
      if (!r.ok) throw new Error('offline');
      return URL.createObjectURL(new Blob([await open(box, new Uint8Array(await r.arrayBuffer()))], { type: 'image/webp' }));
    });
    job.catch(() => cache.delete(id));
    cache.set(id, job);
    if (cache.size > 40) { const [old, url] = cache.entries().next().value; cache.delete(old); url.then(URL.revokeObjectURL, () => {}); }
  }
  return cache.get(id);
}

let box$ = null;
async function view(deck, cited) {
  const [name, total] = SLIDES.decks[deck];
  let at = Math.min(cited[0], total);
  box$?.remove();
  const d = box$ = document.createElement('dialog');
  d.className = 'slide-view';
  d.setAttribute('aria-label', `Slides: ${name}`);
  d.innerHTML = `
    <div class="sv-head"><div><strong>${name}</strong><span class="sv-count" aria-live="polite"></span></div><button type="button" class="sv-x" aria-label="Close">Close</button></div>
    <div class="sv-body"></div>
    <div class="sv-foot"><button type="button" data-d="-1">Previous</button><span class="sv-cited"></span><button type="button" data-d="1">Next</button></div>`;
  document.body.append(d);
  const body = d.querySelector('.sv-body');
  const show = async (n) => {
    at = Math.min(total, Math.max(1, n));
    d.querySelector('.sv-count').textContent = `Page ${at} of ${total}`;
    d.querySelector('[data-d="-1"]').disabled = at === 1;
    d.querySelector('[data-d="1"]').disabled = at === total;
    d.querySelectorAll('.sv-cited button').forEach(b => b.toggleAttribute('aria-current', +b.dataset.p === at));
    const want = at;
    try {
      const url = await page(deck, want);
      if (want !== at) return;
      body.innerHTML = `<img src="${url}" alt="Page ${want} of the ${name} slides">`;
      body.scrollTop = 0;
      if (want < total) page(deck, want + 1).catch(() => {});
    } catch { if (want === at) body.innerHTML = '<p class="sv-msg">This page could not be loaded. Check your connection and try again.</p>'; }
  };
  const ready = () => {
    d.classList.remove('is-locked');
    const list = cited.filter(n => n <= total);
    d.querySelector('.sv-cited').innerHTML = list.length > 1 && list.length <= 24 ? list.map(n => `<button type="button" data-p="${n}" aria-label="Cited page ${n}">${n}</button>`).join('') : '';
    show(at);
  };
  d.addEventListener('click', e => {
    if (e.target === d || e.target.closest('.sv-x')) return d.close();
    const b = e.target.closest('[data-d], [data-p]');
    if (b) show(b.dataset.p ? +b.dataset.p : at + +b.dataset.d);
  });
  d.addEventListener('keydown', e => {
    if (e.target.matches('input')) return e.stopPropagation();
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (step) { e.preventDefault(); show(at + step); }
    if (e.key !== 'Escape') e.stopPropagation();
  });
  let x0 = null;
  body.addEventListener('touchstart', e => { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
  body.addEventListener('touchend', e => {
    const dx = x0 === null ? 0 : e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 60 && (window.visualViewport?.scale || 1) < 1.05) show(at + (dx < 0 ? 1 : -1));
  }, { passive: true });
  d.addEventListener('close', () => { d.remove(); if (box$ === d) box$ = null; });
  d.showModal();

  if (!box && read()) await unlock(read()).catch(() => {});
  if (box) return ready();
  d.classList.add('is-locked');
  d.querySelector('.sv-count').textContent = `Page ${at} of ${total}`;
  body.innerHTML = `<form class="sv-lock"><strong>Enter the slide key</strong><p>The lecture slides belong to the lecturers, so they are locked on this public site. You enter the key once on each device.</p>
    <input aria-label="Slide key" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Slide key"><button>Unlock slides</button><p class="sv-err" role="alert"></p></form>`;
  body.querySelector('input').focus();
  body.querySelector('form').addEventListener('submit', async e => {
    e.preventDefault();
    const v = body.querySelector('input').value.trim().replace(/^.*#slides=/, '');
    try { await unlock(v); ready(); } catch { body.querySelector('.sv-err').textContent = 'That key did not work. Check for a missing letter.'; }
  });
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
