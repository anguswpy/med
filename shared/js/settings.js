// System-Wide Settings Engine (Dark Mode Default, Retention, Daily Goal)
const SETTINGS_KEY = 'med_settings_v1';

const DEFAULTS = {
  theme: 'dark',
  railCollapsed: false,
  retention: 0.9,
  dailyGoal: 50
};

export function getSettings() {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (raw) return { ...DEFAULTS, ...JSON.parse(raw) };
  } catch { /* ignore */ }
  return { ...DEFAULTS };
}

export function applySettings(s = getSettings()) {
  const isDark = s.theme !== 'light';
  document.documentElement.classList.toggle('dark', isDark);
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute('content', isDark ? '#090C10' : '#F6F5F1');
  try {
    localStorage.setItem('medf1010_theme', isDark ? 'dark' : 'light');
  } catch { /* ignore */ }
  window.dispatchEvent(new CustomEvent('med:settingschange', { detail: s }));
}

let themeTransitionTimer = null;

export function updateSettings(patch) {
  const prev = getSettings();
  const next = { ...prev, ...patch };
  if (patch.theme && patch.theme !== prev.theme) {
    document.documentElement.classList.add('theme-transitioning');
    if (themeTransitionTimer) clearTimeout(themeTransitionTimer);
    themeTransitionTimer = setTimeout(() => {
      document.documentElement.classList.remove('theme-transitioning');
      themeTransitionTimer = null;
    }, 360);
  }
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(next));
  } catch { /* ignore */ }
  applySettings(next);
  return next;
}

export function exportAllProgress() {
  const payload = { version: 1, exportedAt: new Date().toISOString(), settings: getSettings(), courses: {} };
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k && k.startsWith('med_progress_v2_')) {
      try { payload.courses[k] = JSON.parse(localStorage.getItem(k)); } catch { /* ignore */ }
    }
  }
  return JSON.stringify(payload, null, 2);
}

export function importAllProgress(jsonStr) {
  const data = JSON.parse(jsonStr);
  if (!data || typeof data !== 'object' || !data.courses || typeof data.courses !== 'object') {
    throw new Error('This file is not a CUHK MED progress export.');
  }
  if (data.settings) updateSettings(data.settings);
  for (const [k, v] of Object.entries(data.courses)) {
    if (k.startsWith('med_progress_v2_') && v && typeof v === 'object' && !Array.isArray(v)) {
      localStorage.setItem(k, JSON.stringify(v));
    }
  }
}

export function clearAllData() {
  try {
    const toRemove = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && (k === SETTINGS_KEY || k === 'medf1010_theme' || k === 'med_last_visit_v1' || k === 'med_read_mode' || k === 'med_overview_view' || k === 'med_recent_searches_v1' || k.startsWith('med_progress_v2_') || /^(med[uf]1\d{3}|ugea1881)_/.test(k))) {
        toRemove.push(k);
      }
    }
    toRemove.forEach(k => localStorage.removeItem(k));
  } catch { /* ignore */ }
}

window.addEventListener('storage', e => {
  if (e.key === SETTINGS_KEY) applySettings(getSettings());
});

// Apply immediately on module load
applySettings(getSettings());
