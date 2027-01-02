// Global ⌘K Dynamic Island Search Bar (FLIP-morphs from #cmd-open-btn)
import { ICONS } from './icons.js';
import { COURSES } from './registry.js';

const COURSE_ACCENT = Object.fromEntries(COURSES.map(c => [c.id, c.accent]));

let cachedIndex = null;

async function loadSearchIndex() {
  if (cachedIndex) return cachedIndex;
  const items = [];
  const loaders = [
    import('../../medu1110/data/search-index.js').then(m => items.push(...(m.SEARCH_ITEMS || []))).catch(() => {}),
    import('../../medf1010/data/search-index.js').then(m => items.push(...(m.SEARCH_ITEMS || []))).catch(() => {}),
    import('../../medf1012/data/search-index.js').then(m => items.push(...(m.SEARCH_ITEMS || []))).catch(() => {}),
    import('../../medu1131/data/search-index.js').then(m => items.push(...(m.SEARCH_ITEMS || []))).catch(() => {}),
    import('../../medf1041/data/search-index.js').then(m => items.push(...(m.SEARCH_ITEMS || []))).catch(() => {}),
    import('../../medu1140/data/search-index.js').then(m => items.push(...(m.SEARCH_ITEMS || []))).catch(() => {}),
    import('../../ugea1881/data/search-index.js').then(m => items.push(...(m.SEARCH_ITEMS || []))).catch(() => {}),
    import('../../medf1042/data/search-index.js').then(m => items.push(...(m.SEARCH_ITEMS || []))).catch(() => {}),
    import('./roots.js').then(m => items.push(...m.ROOT_SEARCH_ITEMS)).catch(() => {}),
    import('./learn-mode.js').then(m => items.push(...(m.getBioBridgeSearchItems?.() || []))).catch(() => {})
  ];
  await Promise.all(loaders);
  cachedIndex = items;
  return items;
}

export function initCommandPalette(currentCourseId = 'all') {
  if (document.getElementById('di-island')) return;

  const backdrop = document.createElement('div');
  backdrop.id = 'di-backdrop';
  backdrop.className = 'di-backdrop';

  const island = document.createElement('div');
  island.id = 'di-island';
  island.className = 'di-island';
  island.setAttribute('role', 'dialog');
  island.setAttribute('aria-modal', 'true');
  island.setAttribute('aria-label', 'Search across MED courses');
  island.innerHTML = `
    <div class="di-content">
      <div class="cmd-input-row">
        <span style="display:inline-flex;color:var(--ink-secondary)">${ICONS.search}</span>
        <input id="di-input" class="cmd-input" type="search" placeholder="Search lectures, models, structures, questions" autocomplete="off" />
        <span class="kbd-hint">ESC</span>
      </div>
      <div class="cmd-filters">
        <button class="cmd-chip is-active" data-scope="all">All Courses</button>
        ${currentCourseId !== 'all' ? `<button class="cmd-chip" data-scope="${currentCourseId}">This Course (${currentCourseId.toUpperCase()})</button>` : ''}
      </div>
      <div id="di-results" class="cmd-results"></div>
    </div>
  `;

  document.body.appendChild(backdrop);
  document.body.appendChild(island);

  const input = island.querySelector('#di-input');
  const resultsEl = island.querySelector('#di-results');
  let scope = 'all';
  let selectedIdx = 0;
  let currentMatches = [];
  let isOpen = false;

function escapeHtml(s) {
  return String(s || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function getMatchPreview(item, tokens) {
  if (!tokens || !tokens.length) return escapeHtml(item.sub || '');
  const sources = [
    ...(item.sections || []),
    ...(item.sub ? [{ label: '', text: item.sub }] : []),
    ...(item.keywords ? [{ label: '', text: item.keywords }] : [])
  ];
  const highlightAll = (rawSlice) => {
    let out = escapeHtml(rawSlice);
    for (const tok of tokens) {
      if (!tok) continue;
      const re = new RegExp(`(${tok.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
      out = out.replace(re, '<mark class="cmd-hit">$1</mark>');
    }
    return out;
  };
  for (const src of sources) {
    const raw = src.text || '';
    const lower = raw.toLowerCase();
    const idx = lower.indexOf(tokens[0]);
    if (idx === -1) continue;
    const start = Math.max(0, idx - 38);
    const end = Math.min(raw.length, idx + Math.max(tokens[0].length, 24) + 74);
    const snippet = (start > 0 ? '…' : '') + highlightAll(raw.slice(start, end)) + (end < raw.length ? '…' : '');
    const prefix = src.label ? `<strong>${escapeHtml(src.label)}</strong> · ` : '';
    return `${prefix}${snippet}`;
  }
  return escapeHtml(item.sub || '');
}

const RECENT_KEY = 'med_recent_searches_v1';
function getRecentSearches() {
  try {
    const arr = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]');
    return Array.isArray(arr) ? arr.slice(0, 5) : [];
  } catch { return []; }
}
function saveRecentSearch(q) {
  const clean = String(q || '').trim();
  if (clean.length < 2) return;
  try {
    const next = [clean, ...getRecentSearches().filter(x => x.toLowerCase() !== clean.toLowerCase())].slice(0, 5);
    localStorage.setItem(RECENT_KEY, JSON.stringify(next));
  } catch { /* ignore */ }
}

  async function renderResults() {
    const all = await loadSearchIndex();
    const q = input.value.trim().toLowerCase();
    const tokens = q.split(/\s+/).filter(Boolean);
    if (!tokens.length && scope === 'all') {
      const recent = getRecentSearches();
      const recentHtml = recent.length ? `
        <div class="mono" style="font-size:.66rem;font-weight:600;text-transform:uppercase;letter-spacing:.05em;color:var(--ink-muted);padding:6px 10px 4px">Recent Searches</div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;padding:0 10px 8px">
          ${recent.map(r => `<button type="button" class="cmd-chip" data-recent-q="${escapeHtml(r)}">${escapeHtml(r)}</button>`).join('')}
        </div>
      ` : '';
      const quick = [];
      try {
        const lv = JSON.parse(localStorage.getItem('med_last_visit_v1') || 'null');
        const m = lv && COURSES.find(c => c.id === lv.courseId && c.status === 'active');
        if (m && typeof lv.href === 'string' && lv.href.startsWith('/') && !lv.href.startsWith('//')) {
          quick.push({ course: m.id, title: `Resume ${m.code} · ${m.title}`, sub: 'Jump back to your last studied page', href: lv.href, badge: 'Last Visited' });
        }
      } catch { /* ignore */ }
      COURSES.filter(c => c.status === 'active').forEach(c => {
        quick.push({ course: c.id, title: `${c.code} · ${c.title}`, sub: c.term, href: c.path, badge: c.termGroup || 'Course' });
      });
      currentMatches = quick;
      selectedIdx = 0;
      resultsEl.innerHTML = recentHtml + `<div class="mono" style="font-size:.66rem;font-weight:600;text-transform:uppercase;letter-spacing:.05em;color:var(--ink-muted);padding:6px 10px 4px">Quick Course Jumps</div>` +
        currentMatches.map((it, idx) => `
          <a class="cmd-item ${idx === 0 ? 'is-selected' : ''}" href="${it.href}" data-idx="${idx}">
            <span class="course-dot" style="background:${COURSE_ACCENT[it.course] || 'var(--accent)'};margin-right:8px"></span>
            <div style="min-width:0;flex:1">
              <div class="cmd-item-title">${escapeHtml(it.title)}</div>
              <div class="cmd-item-sub">${escapeHtml(it.sub)}</div>
            </div>
            <span class="cmd-badge">${escapeHtml(it.badge)}</span>
          </a>
        `).join('');
      return;
    }
    let list = scope === 'all' ? all : all.filter(it => it.course === scope);
    if (tokens.length) {
      const scored = [];
      for (const it of list) {
        const titleL = it.title.toLowerCase();
        const subL = (it.sub || '').toLowerCase();
        const kwL = (it.keywords || '').toLowerCase();
        const hay = `${titleL} ${subL} ${kwL}`;
        if (!tokens.every(t => hay.includes(t))) continue;
        let score = 10;
        if (titleL.includes(q)) score += 100;
        else if (tokens.every(t => titleL.includes(t))) score += 60;
        else if ((it.sections || []).some(s => tokens.every(t => (s.text || '').toLowerCase().includes(t)))) score += 30;
        scored.push({ it, score });
      }
      scored.sort((a, b) => b.score - a.score);
      list = scored.map(x => x.it);
    }
    currentMatches = list.slice(0, 24);
    selectedIdx = 0;
    if (!currentMatches.length) {
      resultsEl.innerHTML = `<div style="padding:20px;text-align:center;color:var(--ink-muted);font-size:.88rem">No matching topics, structures, or tools found.</div>`;
      return;
    }
    resultsEl.innerHTML = currentMatches.map((it, idx) => `
      <a class="cmd-item ${idx === 0 ? 'is-selected' : ''}" href="${it.href}" data-idx="${idx}">
        <span class="course-dot" style="background:${COURSE_ACCENT[it.course] || 'var(--accent)'};margin-right:8px"></span>
        <div style="min-width:0;flex:1">
          <div class="cmd-item-title">${escapeHtml(it.title)}</div>
          <div class="cmd-item-sub">${getMatchPreview(it, tokens)}</div>
        </div>
        <span class="cmd-badge">${escapeHtml(it.course.toUpperCase())} · ${escapeHtml(it.badge || it.kind)}</span>
      </a>
    `).join('');
  }

  // The search box grows out of the center bar and shrinks back into it
  const bar = () => document.querySelector('.med-topbar-center');

  function open() {
    if (isOpen) return;
    isOpen = true;
    document.getElementById('course-menu')?.classList.remove('is-open');
    document.getElementById('settings-popover')?.classList.remove('is-open');
    document.getElementById('course-pill-btn')?.setAttribute('aria-expanded', 'false');
    document.getElementById('settings-open-btn')?.setAttribute('aria-expanded', 'false');

    const trigger = bar();
    island.classList.add('is-morphing');
    if (trigger) {
      const r = trigger.getBoundingClientRect();
      island.style.transition = 'none';
      island.style.top = `${r.top}px`;
      island.style.left = `${r.left}px`;
      island.style.width = `${r.width}px`;
      island.style.maxHeight = `${r.height}px`;
      island.style.borderRadius = getComputedStyle(trigger).borderRadius;
      island.style.opacity = '1';
      island.style.pointerEvents = 'auto';
      trigger.style.visibility = 'hidden';
      void island.offsetWidth;
    }

    input.value = '';
    renderResults();

    const targetW = Math.min(640, window.innerWidth - 24);
    island.style.transition = '';
    island.style.top = `${Math.max(8, Math.round(trigger?.getBoundingClientRect().top ?? 12))}px`;
    island.style.left = `${Math.round((window.innerWidth - targetW) / 2)}px`;
    island.style.width = `${targetW}px`;
    island.style.maxHeight = '74vh';
    island.style.borderRadius = '24px';
    island.style.opacity = '1';
    island.style.pointerEvents = 'auto';
    backdrop.classList.add('is-open');
    island.classList.add('is-open');
    setTimeout(() => { if (isOpen) input.focus({ preventScroll: true }); }, 190);
  }

  function close(restoreFocus = false) {
    if (!isOpen) return;
    isOpen = false;
    input.blur();
    backdrop.classList.remove('is-open');
    island.classList.remove('is-open');
    const trigger = bar();
    if (trigger) {
      const r = trigger.getBoundingClientRect();
      island.style.top = `${r.top}px`;
      island.style.left = `${r.left}px`;
      island.style.width = `${r.width}px`;
      island.style.maxHeight = `${r.height}px`;
      island.style.borderRadius = getComputedStyle(trigger).borderRadius;
      setTimeout(() => {
        if (!isOpen) {
          island.style.opacity = '0';
          island.style.pointerEvents = 'none';
          island.classList.remove('is-morphing');
          trigger.style.visibility = '';
          if (restoreFocus) document.getElementById('cmd-open-btn')?.focus({ preventScroll: true });
        }
      }, 280);
    } else {
      island.style.opacity = '0';
      island.style.pointerEvents = 'none';
      island.classList.remove('is-morphing');
    }
  }

  let navTimer = null;

  function navigateTo(href) {
    if (!href) return;
    saveRecentSearch(input.value);
    if (navTimer) { clearTimeout(navTimer); navTimer = null; }
    const target = new URL(href, location.href);
    close();
    if (target.pathname === location.pathname) {
      if (location.hash === target.hash) {
        window.dispatchEvent(new HashChangeEvent('hashchange'));
      } else {
        location.hash = target.hash;
      }
    } else {
      navTimer = setTimeout(() => {
        window.location.href = target.href;
      }, 260);
    }
  }

  backdrop.addEventListener('click', () => close(true));

  resultsEl.addEventListener('click', e => {
    const rec = e.target.closest('[data-recent-q]');
    if (rec) {
      input.value = rec.dataset.recentQ;
      renderResults();
      input.focus();
      return;
    }
    const item = e.target.closest('.cmd-item');
    if (!item) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigateTo(item.getAttribute('href'));
  });

  island.querySelectorAll('.cmd-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      scope = btn.dataset.scope;
      island.querySelectorAll('.cmd-chip').forEach(b => b.classList.toggle('is-active', b === btn));
      renderResults();
    });
  });

  island.addEventListener('keydown', e => {
    if (e.key === 'Escape') { e.preventDefault(); close(true); }
  });
  input.addEventListener('input', renderResults);
  input.addEventListener('keydown', e => {
    if (e.key === 'Escape') { e.preventDefault(); close(true); return; }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      selectedIdx = Math.min(currentMatches.length - 1, selectedIdx + 1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      selectedIdx = Math.max(0, selectedIdx - 1);
    } else if (e.key === 'Enter' && currentMatches[selectedIdx]) {
      e.preventDefault();
      navigateTo(currentMatches[selectedIdx].href);
      return;
    } else { return; }
    resultsEl.querySelectorAll('.cmd-item').forEach((el, i) => el.classList.toggle('is-selected', i === selectedIdx));
    resultsEl.querySelector('.cmd-item.is-selected')?.scrollIntoView({ block: 'nearest' });
  });

  document.addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (!isOpen) open();
      else close();
    }
  });

  return { open, close };
}
