// Shared Topbar, Course Switcher, Focus Mode, Theme & Cross-Course Bridge Strip
import { COURSES, getCrossLinksFor } from './registry.js';
import { getTheme, toggleTheme } from './theme.js';
import { initCommandPalette } from './search.js';

export function mountShell({
  courseId = 'hub',
  tabs = [],
  activeTab = '',
  onTabChange = null,
  store = null
}) {
  const currentCourse = COURSES.find(c => c.id === courseId);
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
      <a class="med-brand" href="/">
        <span class="med-brand-mark">MED</span>
        <span class="med-brand-text">CUHK Study Hub</span>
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
              <div style="font-size:.74rem;color:var(--ink-secondary)">All courses & cross-course map</div>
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
      ${store ? `<span id="hud-xp" class="hud-chip">${store.state.xpToday || 0}/${store.state.settings.dailyGoal} XP</span>` : ''}
      <button id="cmd-open-btn" class="icon-btn" title="Search across courses (⌘K)">
        <span>Search</span>
        <span class="kbd-hint">⌘K</span>
      </button>
      <button id="focus-btn" class="icon-btn" title="Toggle Focus Mode (F)">Focus</button>
      <button id="theme-btn" class="icon-btn" title="Toggle Light/Dark theme">${getTheme() === 'dark' ? '☀️' : '🌙'}</button>
    </div>
  `;

  document.body.prepend(header);

  const cmd = initCommandPalette(courseId === 'hub' ? 'all' : courseId);
  header.querySelector('#cmd-open-btn').addEventListener('click', () => cmd.open());

  const pillBtn = header.querySelector('#course-pill-btn');
  const menu = header.querySelector('#course-menu');
  pillBtn.addEventListener('click', e => {
    e.stopPropagation();
    const open = menu.classList.toggle('hidden');
    pillBtn.setAttribute('aria-expanded', String(!open));
  });
  document.addEventListener('click', () => menu.classList.add('hidden'));

  header.querySelectorAll('.course-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      header.querySelectorAll('.course-tab').forEach(b => b.classList.toggle('is-active', b === btn));
      if (onTabChange) onTabChange(btn.dataset.tab);
    });
  });

  const themeBtn = header.querySelector('#theme-btn');
  themeBtn.addEventListener('click', () => {
    const next = toggleTheme();
    themeBtn.textContent = next === 'dark' ? '☀️' : '🌙';
  });

  const focusBtn = header.querySelector('#focus-btn');
  const toggleFocus = () => {
    const active = document.body.classList.toggle('focus-mode');
    focusBtn.classList.toggle('is-active', active);
  };
  focusBtn.addEventListener('click', toggleFocus);
  document.addEventListener('keydown', e => {
    if (e.key.toLowerCase() === 'f' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) {
      toggleFocus();
    }
  });

  return {
    setActiveTab(tabId) {
      header.querySelectorAll('.course-tab').forEach(b => b.classList.toggle('is-active', b.dataset.tab === tabId));
    },
    updateHud() {
      if (!store) return;
      const s = header.querySelector('#hud-streak');
      const x = header.querySelector('#hud-xp');
      if (s) s.textContent = `${store.state.streakDays || 0}d streak`;
      if (x) x.textContent = `${store.state.xpToday || 0}/${store.state.settings.dailyGoal} XP`;
    }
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
        Macro ↔ Micro Cross-Course Connections
      </div>
      <div class="bridge-grid">${cards}</div>
    </section>
  `;
}
