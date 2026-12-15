// Unified Light / Dark Theme Controller
const THEME_KEY = 'med_theme';

export function getTheme() {
  return localStorage.getItem(THEME_KEY) || 'light';
}

export function applyTheme(theme) {
  const isDark = theme === 'dark';
  document.documentElement.classList.toggle('dark', isDark);
  localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
  window.dispatchEvent(new CustomEvent('med:themechange', { detail: { theme: isDark ? 'dark' : 'light' } }));
}

export function toggleTheme() {
  const next = getTheme() === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  return next;
}

// Initialize immediately
applyTheme(getTheme());
