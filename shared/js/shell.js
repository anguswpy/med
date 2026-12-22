// Shared Topbar, Course Switcher, Unified Settings Popover & Cross-Course Bridge Strip
import { COURSES, getCrossLinksFor } from './registry.js';
import { getSettings, updateSettings, exportAllProgress, importAllProgress, clearAllData } from './settings.js';
import { initCommandPalette } from './search.js';
import { ICONS } from './icons.js';

let clozeKeyBound = false;

export function openLightbox(src, caption = '') {
  const prevActive = document.activeElement;
  const lb = document.createElement('div');
  lb.className = 'med-lightbox';
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-modal', 'true');
  lb.setAttribute('aria-label', 'Image preview');
  const escAttr = (v) => String(v || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  lb.innerHTML = `
    <img src="${escAttr(src)}" alt="${escAttr(caption)}" decoding="async" />
    ${caption ? `<div style="color:#EDF1F3;margin-top:12px;font-size:.9rem;text-align:center">${escAttr(caption)}</div>` : ''}
    <button type="button" class="btn btn-sm btn-secondary" style="margin-top:12px">Close (ESC)</button>
  `;
  const closeBtn = lb.querySelector('button');
  const close = () => {
    lb.remove();
    window.removeEventListener('keydown', esc, true);
    if (prevActive && typeof prevActive.focus === 'function') prevActive.focus();
  };
  function esc(ev) {
    if (ev.key === 'Escape') { ev.preventDefault(); close(); }
  }
  lb.addEventListener('click', e => { if (e.target === lb || e.target === closeBtn) close(); });
  window.addEventListener('keydown', esc, true);
  document.body.appendChild(lb);
  closeBtn?.focus({ preventScroll: true });
}

export function mountShell({
  courseId = 'hub',
  tabs = [],
  activeTab = '',
  onTabChange = null,
  store = null
}) {
  const currentCourse = COURSES.find(c => c.id === courseId);
  const s = getSettings();
  const header = document.createElement('header');
  header.className = 'med-topbar';

  const switcherLabel = currentCourse ? `${currentCourse.code}` : 'All Courses';
  if (currentCourse && typeof localStorage !== 'undefined') {
    const saveVisit = () => {
      try {
        localStorage.setItem('med_last_visit_v1', JSON.stringify({
          courseId: currentCourse.id,
          code: currentCourse.code,
          title: currentCourse.title,
          accent: currentCourse.accent,
          href: `${location.pathname}${location.hash || ''}`,
          ts: Date.now()
        }));
      } catch { /* ignore storage quota */ }
    };
    saveVisit();
    window.addEventListener('hashchange', saveVisit);
  }
  const renderMenuGroup = (label, list) => list.length ? `
    <div style="font-family:var(--font-mono);font-size:.64rem;font-weight:600;text-transform:uppercase;letter-spacing:.06em;color:var(--ink-muted);padding:6px 10px 2px">${label}</div>
    ${list.map(c => `
      <a class="course-menu-item ${c.id === courseId ? 'is-current' : ''} ${c.status === 'planned' ? 'is-planned' : ''}" href="${c.path}">
        <div style="display:flex;align-items:center;gap:9px;min-width:0">
          <span class="course-dot" style="background:${c.accent}"></span>
          <div style="min-width:0">
            <div style="font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${c.code} · ${c.title}</div>
            <div style="font-size:.74rem;color:var(--ink-secondary)">${c.term}</div>
          </div>
        </div>
        <span class="cmd-badge">${c.status === 'planned' ? 'Soon' : 'Open'}</span>
      </a>
    `).join('')}
  ` : '';
  const menuItems =
    renderMenuGroup('Term 1 · 2026–27', COURSES.filter(c => (c.termGroup || 'Term 1') === 'Term 1')) +
    renderMenuGroup('Term 2 · Archive', COURSES.filter(c => c.termGroup === 'Term 2'));

  const tabsHtml = tabs.map(t => `
    <button class="course-tab ${t.id === activeTab ? 'is-active' : ''}" data-tab="${t.id}" ${t.id === activeTab ? 'aria-current="page"' : ''}>${t.label}</button>
  `).join('');

  header.innerHTML = `
    <div class="topbar-blur" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span><span></span></div>
    <div class="med-topbar-left">
      <a class="med-brand" href="/" aria-label="CUHK Medicine Home" title="CUHK Medicine">
        <img class="cuhk-logo-img" src="/shared/assets/cuhk-med-logo.png" alt="CUHK Medicine" width="28" height="28" decoding="async" />
      </a>
      <div class="course-switcher">
        <button id="course-pill-btn" class="course-pill-btn" aria-expanded="false" aria-haspopup="true" aria-controls="course-menu">
          <span>${switcherLabel}</span>
          <span aria-hidden="true" style="display:inline-flex;opacity:.65">${ICONS.chevronDown}</span>
        </button>
        <div id="course-menu" class="course-menu" role="menu">
          <a class="course-menu-item ${courseId === 'hub' ? 'is-current' : ''}" href="/">
            <div>
              <div style="font-weight:600">MED Hub</div>
              <div style="font-size:.74rem;color:var(--ink-secondary)">All courses overview</div>
            </div>
            <span class="cmd-badge">Home</span>
          </a>
          <div style="height:1px;background:var(--border-rule);margin:4px 0"></div>
          ${menuItems}
        </div>
      </div>
    </div>

    ${tabs.length ? `
    <nav class="med-topbar-center" aria-label="Course Workspace">
      <div id="nav-indicator" class="tab-indicator"></div>
      ${tabsHtml}
    </nav>` : ''}

    <div class="med-topbar-right">
      ${store ? `<span id="hud-streak" class="hud-chip">${store.state.streakDays || 0}d streak</span>` : ''}
      ${store ? `<span id="hud-xp" class="hud-chip">${store.state.xpToday || 0}/${s.dailyGoal} XP</span>` : ''}
      <button id="cmd-open-btn" class="icon-btn" title="Search across courses (⌘K)">
        <span aria-hidden="true" style="display:inline-flex">${ICONS.search}</span>
        <span>Search</span>
        <span class="kbd-hint">⌘K</span>
      </button>
      <div class="settings-wrap">
        <button id="settings-open-btn" class="icon-btn" aria-expanded="false" aria-haspopup="true" aria-controls="settings-popover" title="System-wide Settings">
          <span aria-hidden="true" style="display:inline-flex">${ICONS.settings}</span>
          <span>Settings</span>
        </button>
        <div id="settings-popover" class="settings-popover" role="dialog" aria-label="System Settings">
          <div class="settings-row">
            <span>Theme</span>
            <button type="button" id="set-theme-btn" class="theme-toggle-btn" title="Switch theme">
              ${s.theme !== 'light' ? `${ICONS.moon}<span>Dark</span>` : `${ICONS.sun}<span>Light</span>`}
            </button>
          </div>
          <div class="settings-row">
            <span>Study Mode</span>
            <div class="mode-seg-toggle" role="group" aria-label="Study depth mode">
              <button type="button" class="mode-seg-btn ${s.studyMode === 'learn' ? 'is-active' : ''}" data-set-mode="learn">Learn</button>
              <button type="button" class="mode-seg-btn ${s.studyMode !== 'learn' ? 'is-active' : ''}" data-set-mode="revise">Revise</button>
            </div>
          </div>
          <div class="settings-divider"></div>
          <label class="settings-row">
            <span>Review Retention</span>
            <select id="set-retention">
              <option value="0.85" ${s.retention === 0.85 ? 'selected' : ''}>85%</option>
              <option value="0.9" ${s.retention === 0.9 ? 'selected' : ''}>90%</option>
              <option value="0.94" ${s.retention === 0.94 ? 'selected' : ''}>94%</option>
            </select>
          </label>
          <label class="settings-row">
            <span>Daily XP Goal</span>
            <select id="set-goal">
              <option value="30" ${s.dailyGoal === 30 ? 'selected' : ''}>30 XP</option>
              <option value="50" ${s.dailyGoal === 50 ? 'selected' : ''}>50 XP</option>
              <option value="100" ${s.dailyGoal === 100 ? 'selected' : ''}>100 XP</option>
            </select>
          </label>
          <details class="settings-dates">
            <summary><span>Exam Dates</span><span style="opacity:.6">▾</span></summary>
            <div class="settings-dates-body">
              <label class="settings-row"><span>MEDU1110</span><input type="date" data-exam-date="medu1110" value="${s.examDates?.medu1110 || ''}" /></label>
              <label class="settings-row"><span>MEDF1010</span><input type="date" data-exam-date="medf1010" value="${s.examDates?.medf1010 || ''}" /></label>
              <label class="settings-row"><span>MEDF1041</span><input type="date" data-exam-date="medf1041" value="${s.examDates?.medf1041 || ''}" /></label>
            </div>
          </details>
          <div class="settings-divider"></div>
          <div class="settings-actions">
            <button id="set-export" class="btn btn-sm btn-secondary" style="flex:1">Export</button>
            <label class="btn btn-sm btn-secondary" style="flex:1;cursor:pointer">
              Import <input id="set-import" type="file" accept=".json" class="hidden" />
            </label>
          </div>
          <div class="settings-divider"></div>
          <div id="set-clear-wrap">
            <button id="set-clear-btn" class="btn btn-sm btn-danger-ghost" style="width:100%">Clear All Data</button>
            <div id="set-clear-confirm" class="settings-actions hidden">
              <button id="set-clear-yes" class="btn btn-sm btn-danger" style="flex:1">Confirm Clear?</button>
              <button id="set-clear-no" class="btn btn-sm btn-secondary" style="flex:1">Cancel</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  const mainId = courseId === 'hub' ? 'hub-root' : 'course-root';
  const mainEl = document.getElementById(mainId);
  if (mainEl && !mainEl.hasAttribute('tabindex')) mainEl.setAttribute('tabindex', '-1');
  if (!document.querySelector('.skip-link')) {
    const skip = document.createElement('a');
    skip.className = 'skip-link';
    skip.href = `#${mainId}`;
    skip.textContent = 'Skip to main content';
    document.body.prepend(skip);
  }
  document.body.prepend(header);

  if (!clozeKeyBound) {
    clozeKeyBound = true;
    document.addEventListener('keydown', e => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target?.classList?.contains('cloze-term')) {
        e.preventDefault();
        const revealed = e.target.classList.toggle('is-revealed');
        e.target.setAttribute('aria-pressed', String(revealed));
      }
    });
  }

  const cmd = initCommandPalette(courseId === 'hub' ? 'all' : courseId);
  header.querySelector('#cmd-open-btn').addEventListener('click', () => cmd.open());

  const pillBtn = header.querySelector('#course-pill-btn');
  const menu = header.querySelector('#course-menu');
  const setBtn = header.querySelector('#settings-open-btn');
  const setPop = header.querySelector('#settings-popover');

  pillBtn.addEventListener('click', e => {
    e.stopPropagation();
    setPop.classList.remove('is-open');
    setBtn.setAttribute('aria-expanded', 'false');
    const open = menu.classList.toggle('is-open');
    pillBtn.setAttribute('aria-expanded', String(open));
  });

  setBtn.addEventListener('click', e => {
    e.stopPropagation();
    menu.classList.remove('is-open');
    pillBtn.setAttribute('aria-expanded', 'false');
    const open = setPop.classList.toggle('is-open');
    setBtn.setAttribute('aria-expanded', String(open));
  });

  setPop.addEventListener('click', e => e.stopPropagation());
  document.addEventListener('click', () => {
    menu.classList.remove('is-open');
    setPop.classList.remove('is-open');
    pillBtn.setAttribute('aria-expanded', 'false');
    setBtn.setAttribute('aria-expanded', 'false');
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      menu.classList.remove('is-open');
      setPop.classList.remove('is-open');
      pillBtn.setAttribute('aria-expanded', 'false');
      setBtn.setAttribute('aria-expanded', 'false');
    }
  });

  function moveIndicator(btn) {
    const ind = header.querySelector('#nav-indicator');
    if (!ind || !btn) return;
    ind.style.width = `${btn.offsetWidth}px`;
    ind.style.transform = `translateX(${btn.offsetLeft}px)`;
  }

  header.querySelectorAll('.course-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      header.querySelectorAll('.course-tab').forEach(b => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        if (active) b.setAttribute('aria-current', 'page');
        else b.removeAttribute('aria-current');
      });
      moveIndicator(btn);
      if (onTabChange) onTabChange(btn.dataset.tab);
    });
  });

  requestAnimationFrame(() => moveIndicator(header.querySelector('.course-tab.is-active')));
  window.addEventListener('resize', () => moveIndicator(header.querySelector('.course-tab.is-active')));

  header.querySelector('#set-theme-btn')?.addEventListener('click', () => {
    const cur = getSettings();
    updateSettings({ theme: cur.theme === 'light' ? 'dark' : 'light' });
  });
  header.querySelectorAll('[data-set-mode]').forEach(btn => {
    btn.addEventListener('click', () => updateSettings({ studyMode: btn.dataset.setMode }));
  });
  header.querySelector('#set-retention').addEventListener('change', e => updateSettings({ retention: parseFloat(e.target.value) }));
  header.querySelector('#set-goal').addEventListener('change', e => updateSettings({ dailyGoal: parseInt(e.target.value, 10) }));
  header.querySelectorAll('[data-exam-date]').forEach(inp => {
    inp.addEventListener('change', () => {
      const cur = getSettings();
      const examDates = { ...(cur.examDates || {}) };
      if (inp.value) examDates[inp.dataset.examDate] = inp.value;
      else delete examDates[inp.dataset.examDate];
      updateSettings({ examDates });
    });
  });

  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  }

  header.querySelector('#set-export').addEventListener('click', () => {
    const blob = new Blob([exportAllProgress()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cuhk-med-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });

  header.querySelector('#set-import').addEventListener('change', e => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        importAllProgress(reader.result);
        location.reload();
      } catch {
        alert('Invalid backup JSON file.');
      }
    };
    reader.readAsText(file);
  });

  const clearBtn = header.querySelector('#set-clear-btn');
  const clearConfirm = header.querySelector('#set-clear-confirm');
  clearBtn?.addEventListener('click', () => {
    clearBtn.classList.add('hidden');
    clearConfirm?.classList.remove('hidden');
  });
  header.querySelector('#set-clear-no')?.addEventListener('click', () => {
    clearConfirm?.classList.add('hidden');
    clearBtn?.classList.remove('hidden');
  });
  header.querySelector('#set-clear-yes')?.addEventListener('click', () => {
    clearAllData();
    location.reload();
  });

  function updateHud() {
    if (!store) return;
    const cur = getSettings();
    const stEl = header.querySelector('#hud-streak');
    const xpEl = header.querySelector('#hud-xp');
    if (stEl) stEl.textContent = `${store.state.streakDays || 0}d streak`;
    if (xpEl) xpEl.textContent = `${store.state.xpToday || 0}/${cur.dailyGoal} XP`;
  }

  window.addEventListener('med:settingschange', e => {
    const cur = e.detail;
    const themeBtn = header.querySelector('#set-theme-btn');
    if (themeBtn) {
      themeBtn.innerHTML = cur.theme !== 'light' ? `${ICONS.moon}<span>Dark</span>` : `${ICONS.sun}<span>Light</span>`;
    }
    const mode = cur.studyMode === 'learn' ? 'learn' : 'revise';
    header.querySelectorAll('[data-set-mode]').forEach(b => b.classList.toggle('is-active', b.dataset.setMode === mode));
    updateHud();
  });

  return {
    setActiveTab(tabId) {
      header.querySelectorAll('.course-tab').forEach(b => {
        const active = b.dataset.tab === tabId;
        b.classList.toggle('is-active', active);
        if (active) {
          b.setAttribute('aria-current', 'page');
          moveIndicator(b);
        } else {
          b.removeAttribute('aria-current');
        }
      });
    },
    updateHud
  };
}

export function renderCrossLinksHtml(courseId, topicId) {
  const links = getCrossLinksFor(courseId, topicId);
  if (!links.length) return '';
  const cards = links.map(l => `
    <a class="bridge-card" href="${l.href}">
      <div style="font-family:var(--font-mono);font-size:.72rem;color:var(--accent);font-weight:600">
        ${l.tag}
      </div>
      <div style="font-weight:600;font-size:.9rem;margin:2px 0">${l.label}</div>
      <div style="font-size:.8rem;color:var(--ink-secondary)">${l.why}</div>
    </a>
  `).join('');

  return `
    <section class="bridge-strip">
      <div style="font-family:var(--font-mono);font-size:.74rem;font-weight:600;text-transform:uppercase;letter-spacing:.05em;color:var(--ink-secondary)">
        Related Cross-Course Topics
      </div>
      <div class="bridge-grid">${cards}</div>
    </section>
  `;
}

export function renderLecturePagerHtml(items, currentId, getLabel = (it) => `${it.num || it.id} · ${it.shortTitle || it.title}`) {
  const idx = items.findIndex(it => it.id === currentId);
  if (idx === -1) return '';
  const prev = idx > 0 ? items[idx - 1] : null;
  const next = idx < items.length - 1 ? items[idx + 1] : null;
  if (!prev && !next) return '';
  return `
    <nav class="lec-pager" aria-label="Adjacent lectures">
      ${prev ? `
        <button type="button" class="lec-pager-btn" data-pager-id="${prev.id}">
          <span class="lec-pager-dir">← Previous</span>
          <span class="lec-pager-title">${getLabel(prev)}</span>
        </button>
      ` : '<div></div>'}
      ${next ? `
        <button type="button" class="lec-pager-btn is-next" data-pager-id="${next.id}">
          <span class="lec-pager-dir">Next →</span>
          <span class="lec-pager-title">${getLabel(next)}</span>
        </button>
      ` : '<div></div>'}
    </nav>
  `;
}
