// System-Wide Settings Engine (Dark Mode Default, Focus, Large Text, Reduced Motion, FSRS)
const SETTINGS_KEY = 'med_settings_v1';

const DEFAULTS = {
  theme: 'dark',
  focusMode: false,
  largeText: false,
  reducedMotion: false,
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
  try {
    localStorage.setItem('medf1010_theme', isDark ? 'dark' : 'light');
  } catch { /* ignore */ }
  if (document.body) {
    document.body.classList.toggle('focus-mode', !!s.focusMode);
    document.body.classList.toggle('large-text', !!s.largeText);
    document.body.classList.toggle('reduced-motion', !!s.reducedMotion);
  }
  window.dispatchEvent(new CustomEvent('med:settingschange', { detail: s }));
}

export function updateSettings(patch) {
  const next = { ...getSettings(), ...patch };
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
  if (data.settings) updateSettings(data.settings);
  if (data.courses && typeof data.courses === 'object') {
    for (const [k, v] of Object.entries(data.courses)) {
      if (k.startsWith('med_progress_v2_')) {
        localStorage.setItem(k, JSON.stringify(v));
      }
    }
  }
}

window.addEventListener('storage', e => {
  if (e.key === SETTINGS_KEY) applySettings(getSettings());
});

// Apply immediately on module load
applySettings(getSettings());
