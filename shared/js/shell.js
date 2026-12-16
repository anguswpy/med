// Shared Topbar, Course Switcher, Unified Settings Popover & Cross-Course Bridge Strip
import { COURSES, getCrossLinksFor } from './registry.js';
import { getSettings, updateSettings, exportAllProgress, importAllProgress } from './settings.js';
import { initCommandPalette } from './search.js';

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
  const menuItems = COURSES.map(c => `
    <a class="course-menu-item ${c.id === courseId ? 'is-current' : ''} ${c.status === 'planned' ? 'is-planned' : ''}" href="${c.path}">
      <div>
        <div style="font-weight:600">${c.code} · ${c.title}</div>
        <div style="font-size:.74rem;color:var(--ink-secondary)">${c.term}</div>
      </div>
      <span class="cmd-badge">${c.status === 'planned' ? 'Soon' : 'Open'}</span>
    </a>
  `).join('');

  const tabsHtml = tabs.map(t => `
    <button class="course-tab ${t.id === activeTab ? 'is-active' : ''}" data-tab="${t.id}">${t.label}</button>
  `).join('');

  header.innerHTML = `
    <div class="med-topbar-left">
      <a class="med-brand" href="/" aria-label="CUHK Medicine Home" title="CUHK Medicine Home">
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M16 2.5L27 6.5V15.2C27 22.1 22.3 27.6 16 29.8C9.7 27.6 5 22.1 5 15.2V6.5L16 2.5Z" fill="#6B2146" stroke="#D4A138" stroke-width="1.6"/>
          <path d="M16 7V24.5" stroke="#D4A138" stroke-width="1.8" stroke-linecap="round"/>
          <path d="M11.5 11.5C11.5 9.8 13.5 9.2 16 10.5C18.5 11.8 20.5 11.2 20.5 9.5" stroke="#F8FAFC" stroke-width="1.5" stroke-linecap="round"/>
          <path d="M20.5 15.5C20.5 13.8 18.5 13.2 16 14.5C13.5 15.8 11.5 15.2 11.5 13.5" stroke="#F8FAFC" stroke-width="1.5" stroke-linecap="round"/>
          <path d="M12.5 19.5C12.5 18.2 14.2 17.8 16 18.8C17.8 19.8 19.5 19.4 19.5 18.1" stroke="#D4A138" stroke-width="1.4" stroke-linecap="round"/>
        </svg>
      </a>
      <div class="course-switcher">
        <button id="course-pill-btn" class="course-pill-btn" aria-expanded="false">
          <span>${switcherLabel}</span>
          <span style="opacity:.6">▾</span>
        </button>
        <div id="course-menu" class="course-menu hidden">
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

    <nav class="med-topbar-center" aria-label="Course Workspace">
      ${tabsHtml}
    </nav>

    <div class="med-topbar-right">
      ${store ? `<span id="hud-streak" class="hud-chip">${store.state.streakDays || 0}d streak</span>` : ''}
      ${store ? `<span id="hud-xp" class="hud-chip">${store.state.xpToday || 0}/${s.dailyGoal} XP</span>` : ''}
      <button id="cmd-open-btn" class="icon-btn" title="Search across courses (⌘K)">
        <span>Search</span>
        <span class="kbd-hint">⌘K</span>
      </button>
      <div class="settings-wrap">
        <button id="settings-open-btn" class="icon-btn" aria-expanded="false" title="System-wide Settings">⚙ Settings</button>
        <div id="settings-popover" class="settings-popover hidden" role="dialog" aria-label="System Settings">
          <label class="settings-row">
            <span>Dark Mode</span>
            <input type="checkbox" id="set-dark" ${s.theme !== 'light' ? 'checked' : ''} />
          </label>
          <label class="settings-row">
            <span>Focus Mode (F)</span>
            <input type="checkbox" id="set-focus" ${s.focusMode ? 'checked' : ''} />
          </label>
          <label class="settings-row">
            <span>Large Text</span>
            <input type="checkbox" id="set-large" ${s.largeText ? 'checked' : ''} />
          </label>
          <label class="settings-row">
            <span>Reduced Motion</span>
            <input type="checkbox" id="set-motion" ${s.reducedMotion ? 'checked' : ''} />
          </label>
          <div class="settings-divider"></div>
          <label class="settings-row">
            <span>FSRS Retention</span>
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
          <div class="settings-divider"></div>
          <div class="settings-actions">
            <button id="set-export" class="btn btn-sm btn-secondary" style="flex:1">Export</button>
            <label class="btn btn-sm btn-secondary" style="flex:1;cursor:pointer">
              Import <input id="set-import" type="file" accept=".json" class="hidden" />
            </label>
          </div>
        </div>
      </div>
    </div>
  `;

  document.body.prepend(header);

  const cmd = initCommandPalette(courseId === 'hub' ? 'all' : courseId);
  header.querySelector('#cmd-open-btn').addEventListener('click', () => cmd.open());

  const pillBtn = header.querySelector('#course-pill-btn');
  const menu = header.querySelector('#course-menu');
  const setBtn = header.querySelector('#settings-open-btn');
  const setPop = header.querySelector('#settings-popover');

  pillBtn.addEventListener('click', e => {
    e.stopPropagation();
    setPop.classList.add('hidden');
    const hidden = menu.classList.toggle('hidden');
    pillBtn.setAttribute('aria-expanded', String(!hidden));
  });

  setBtn.addEventListener('click', e => {
    e.stopPropagation();
    menu.classList.add('hidden');
    const hidden = setPop.classList.toggle('hidden');
    setBtn.setAttribute('aria-expanded', String(!hidden));
  });

  setPop.addEventListener('click', e => e.stopPropagation());
  document.addEventListener('click', () => {
    menu.classList.add('hidden');
    setPop.classList.add('hidden');
  });

  header.querySelectorAll('.course-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      header.querySelectorAll('.course-tab').forEach(b => b.classList.toggle('is-active', b === btn));
      if (onTabChange) onTabChange(btn.dataset.tab);
    });
  });

  header.querySelector('#set-dark').addEventListener('change', e => updateSettings({ theme: e.target.checked ? 'dark' : 'light' }));
  header.querySelector('#set-focus').addEventListener('change', e => updateSettings({ focusMode: e.target.checked }));
  header.querySelector('#set-large').addEventListener('change', e => updateSettings({ largeText: e.target.checked }));
  header.querySelector('#set-motion').addEventListener('change', e => updateSettings({ reducedMotion: e.target.checked }));
  header.querySelector('#set-retention').addEventListener('change', e => updateSettings({ retention: parseFloat(e.target.value) }));
  header.querySelector('#set-goal').addEventListener('change', e => updateSettings({ dailyGoal: parseInt(e.target.value, 10) }));

  header.querySelector('#set-export').addEventListener('click', () => {
    const blob = new Blob([exportAllProgress()], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `cuhk-med-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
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

  document.addEventListener('keydown', e => {
    if (e.key.toLowerCase() === 'f' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) {
      const next = !getSettings().focusMode;
      updateSettings({ focusMode: next });
      header.querySelector('#set-focus').checked = next;
    }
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
    header.querySelector('#set-dark').checked = cur.theme !== 'light';
    header.querySelector('#set-focus').checked = !!cur.focusMode;
    header.querySelector('#set-large').checked = !!cur.largeText;
    header.querySelector('#set-motion').checked = !!cur.reducedMotion;
    updateHud();
  });

  return {
    setActiveTab(tabId) {
      header.querySelectorAll('.course-tab').forEach(b => b.classList.toggle('is-active', b.dataset.tab === tabId));
    },
    updateHud
  };
}

export function renderCrossLinksHtml(courseId, topicId) {
  const links = getCrossLinksFor(courseId, topicId);
  if (!links.length) return '';
  const isMedu = courseId === 'medu1110';
  const cards = links.map(l => {
    const target = isMedu ? l.medf : l.medu;
    const href = isMedu
      ? `/medf1010/#lecture/${target.topic}?from=medu1110:${topicId}`
      : `/medu1110/#unit/${target.unit}?from=medf1010:${topicId}`;
    return `
      <a class="bridge-card" href="${href}">
        <div style="font-family:var(--font-mono);font-size:.72rem;color:var(--accent);font-weight:600">
          ${isMedu ? 'MEDF1010 · Molecular/Cellular' : 'MEDU1110 · Gross Anatomy'}
        </div>
        <div style="font-weight:600;font-size:.9rem;margin:2px 0">${target.label}</div>
        <div style="font-size:.8rem;color:var(--ink-secondary)">${l.why}</div>
      </a>
    `;
  }).join('');

  return `
    <section class="bridge-strip">
      <div style="font-family:var(--font-mono);font-size:.74rem;font-weight:600;text-transform:uppercase;letter-spacing:.05em;color:var(--ink-secondary)">
        Related Cross-Course Topics
      </div>
      <div class="bridge-grid">${cards}</div>
    </section>
  `;
}
