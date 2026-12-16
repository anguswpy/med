// Unified Light / Dark Theme Controller (delegates to system-wide settings.js)
import { getSettings, updateSettings, applySettings } from './settings.js';

export function getTheme() {
  return getSettings().theme === 'light' ? 'light' : 'dark';
}

export function applyTheme(theme) {
  updateSettings({ theme: theme === 'light' ? 'light' : 'dark' });
}

export function toggleTheme() {
  const next = getTheme() === 'dark' ? 'light' : 'dark';
  updateSettings({ theme: next });
  return next;
}

applySettings(getSettings());
