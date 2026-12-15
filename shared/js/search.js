// Global ⌘K Command Palette (lazy-loads course search manifests)
let cachedIndex = null;

async function loadSearchIndex() {
  if (cachedIndex) return cachedIndex;
  const items = [];
  const loaders = [
    import('../../medu1110/data/search-index.js').then(m => items.push(...(m.SEARCH_ITEMS || []))).catch(() => {}),
    import('../../medf1010/data/search-index.js').then(m => items.push(...(m.SEARCH_ITEMS || []))).catch(() => {})
  ];
  await Promise.all(loaders);
  cachedIndex = items;
  return items;
}

export function initCommandPalette(currentCourseId = 'all') {
  if (document.getElementById('cmd-backdrop')) return;
  const backdrop = document.createElement('div');
  backdrop.id = 'cmd-backdrop';
  backdrop.className = 'cmd-backdrop hidden';
  backdrop.innerHTML = `
    <div class="cmd-modal" role="dialog" aria-label="Search across MED courses">
      <div class="cmd-input-row">
        <span style="opacity:.6">🔍</span>
        <input id="cmd-input" class="cmd-input" type="search" placeholder="Search lectures, 3D models, anatomy structures, SAQs…" autocomplete="off" />
        <span class="kbd-hint">ESC</span>
      </div>
      <div class="cmd-filters">
        <button class="cmd-chip is-active" data-scope="all">All Courses</button>
        ${currentCourseId !== 'all' ? `<button class="cmd-chip" data-scope="${currentCourseId}">This Course (${currentCourseId.toUpperCase()})</button>` : ''}
      </div>
      <div id="cmd-results" class="cmd-results"></div>
    </div>
  `;
  document.body.appendChild(backdrop);

  const input = backdrop.querySelector('#cmd-input');
  const resultsEl = backdrop.querySelector('#cmd-results');
  let scope = 'all';
  let selectedIdx = 0;
  let currentMatches = [];

  async function renderResults() {
    const all = await loadSearchIndex();
    const q = input.value.trim().toLowerCase();
    let list = scope === 'all' ? all : all.filter(it => it.course === scope);
    if (q) {
      list = list.filter(it =>
        it.title.toLowerCase().includes(q) ||
        (it.sub || '').toLowerCase().includes(q) ||
        (it.keywords || '').toLowerCase().includes(q)
      );
    }
    currentMatches = list.slice(0, 24);
    selectedIdx = 0;
    if (!currentMatches.length) {
      resultsEl.innerHTML = `<div style="padding:20px;text-align:center;color:var(--ink-muted);font-size:.88rem">No matching topics, structures, or tools found.</div>`;
      return;
    }
    resultsEl.innerHTML = currentMatches.map((it, idx) => `
      <a class="cmd-item ${idx === 0 ? 'is-selected' : ''}" href="${it.href}" data-idx="${idx}">
        <div>
          <div class="cmd-item-title">${it.title}</div>
          <div class="cmd-item-sub">${it.sub || ''}</div>
        </div>
        <span class="cmd-badge">${it.course.toUpperCase()} · ${it.kind}</span>
      </a>
    `).join('');
  }

  function open() {
    backdrop.classList.remove('hidden');
    input.value = '';
    renderResults();
    setTimeout(() => input.focus(), 20);
  }

  function close() {
    backdrop.classList.add('hidden');
  }

  backdrop.addEventListener('click', e => {
    if (e.target === backdrop) close();
  });

  backdrop.querySelectorAll('.cmd-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      scope = btn.dataset.scope;
      backdrop.querySelectorAll('.cmd-chip').forEach(b => b.classList.toggle('is-active', b === btn));
      renderResults();
    });
  });

  input.addEventListener('input', renderResults);
  input.addEventListener('keydown', e => {
    if (e.key === 'Escape') { close(); return; }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      selectedIdx = Math.min(currentMatches.length - 1, selectedIdx + 1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      selectedIdx = Math.max(0, selectedIdx - 1);
    } else if (e.key === 'Enter' && currentMatches[selectedIdx]) {
      e.preventDefault();
      window.location.href = currentMatches[selectedIdx].href;
      close();
      return;
    } else { return; }
    resultsEl.querySelectorAll('.cmd-item').forEach((el, i) => el.classList.toggle('is-selected', i === selectedIdx));
  });

  document.addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (backdrop.classList.contains('hidden')) open();
      else close();
    }
  });

  return { open, close };
}
