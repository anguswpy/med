// Shared FSRS-4.5 Spaced Repetition Engine + Streak/XP + Mistake Notebook
import { getSettings } from './settings.js';

const FSRS_W = [0.4072, 1.1829, 3.1262, 15.4722, 7.2102, 0.5316, 1.0651, 0.0234, 1.616, 0.1544, 1.0824, 1.9813, 0.0953, 0.2975, 2.2042, 0.2407, 2.9466, 0.5034, 0.6567];
const DECAY = -0.5;
const FACTOR = 19 / 81;

function dayStr(offset) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function todayStr() {
  return dayStr(0);
}

function defaultState() {
  return {
    settings: { retention: 0.9, dailyGoal: 50 },
    streakDays: 0,
    lastActiveDate: null,
    xpToday: 0,
    xpDate: todayStr(),
    lastTopic: null,
    readSections: {},
    cards: {},      // id -> { d, s, reps, lapses, due }
    mistakes: {},   // id -> count
    checks: {},     // lecture recall checks: id -> card + { last }
    saqScores: {}   // id -> { score, max, date }
  };
}

export class CourseStore {
  constructor(storageKey, legacyKey = null) {
    this.storageKey = storageKey;
    this.legacyKey = legacyKey;
    this.state = this.load();
    // Another tab saved this course: take its copy so the two tabs do not overwrite each other.
    window.addEventListener?.('storage', e => {
      if (e.key === this.storageKey && e.newValue) this.state = this.load();
    });
  }

  load() {
    try {
      const raw = localStorage.getItem(this.storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        const st = { ...defaultState(), ...parsed, settings: { ...defaultState().settings, ...(parsed.settings || {}) } };
        if (st.xpDate !== todayStr()) { st.xpToday = 0; st.xpDate = todayStr(); }
        if (![todayStr(), dayStr(-1)].includes(st.lastActiveDate)) st.streakDays = 0;
        return st;
      }
      if (this.legacyKey) {
        const leg = localStorage.getItem(this.legacyKey);
        if (leg) {
          const parsed = JSON.parse(leg);
          const st = { ...defaultState(), ...parsed };
          localStorage.setItem(this.storageKey, JSON.stringify(st));
          return st;
        }
      }
    } catch { /* ignore */ }
    return defaultState();
  }

  save() {
    try { localStorage.setItem(this.storageKey, JSON.stringify(this.state)); }
    catch (err) { console.warn('Progress could not be saved', err); }
  }

  reset() {
    this.state = defaultState();
    this.save();
  }

  addXp(amount) {
    const t = todayStr();
    if (this.state.xpDate !== t) { this.state.xpToday = 0; this.state.xpDate = t; }
    this.state.xpToday += amount;
    if (this.state.lastActiveDate !== t) {
      this.state.streakDays = this.state.lastActiveDate === dayStr(-1) ? (this.state.streakDays || 0) + 1 : 1;
      this.state.lastActiveDate = t;
    }
    this.save();
  }

  // FSRS-4.5 rating: 1=Again, 2=Hard, 3=Good, 4=Easy
  reviewCard(id, rating) {
    const { card, intervalDays } = this.schedule(this.state.cards[id], rating);
    this.state.cards[id] = card;
    if (rating === 1) {
      this.state.mistakes[id] = (this.state.mistakes[id] || 0) + 1;
    } else if (rating >= 3 && this.state.mistakes[id]) {
      delete this.state.mistakes[id];
    }
    this.addXp(rating === 1 ? 4 : 10);
    return intervalDays;
  }

  // Lecture recall checks use the same schedule but fall due at the start of the day, so an evening session returns next morning.
  reviewCheck(id, rating) {
    const prev = this.state.checks[id];
    const { card, intervalDays } = this.schedule(prev, rating);
    const due = new Date();
    due.setHours(0, 0, 0, 0);
    due.setDate(due.getDate() + intervalDays);
    this.state.checks[id] = { ...card, due: due.getTime(), last: rating };
    // A second try on the same day earns no extra XP
    if (prev && new Date(prev.lastReview).toDateString() === new Date().toDateString()) this.save();
    else this.addXp(rating === 1 ? 4 : 10);
    return intervalDays;
  }

  schedule(prev, rating) {
    const now = Date.now();
    let d, s, reps, lapses;
    if (!prev) {
      d = Math.min(10, Math.max(1, FSRS_W[4] - Math.exp(FSRS_W[5] * (rating - 1)) + 1));
      s = Math.max(0.1, FSRS_W[rating - 1]);
      reps = 1;
      lapses = rating === 1 ? 1 : 0;
    } else {
      const elapsedDays = Math.max(0, (now - (prev.lastReview || now)) / 86400000);
      const r = Math.pow(1 + FACTOR * elapsedDays / Math.max(0.1, prev.s), DECAY);
      d = Math.min(10, Math.max(1, prev.d - FSRS_W[6] * (rating - 3)));
      if (rating === 1) {
        // A lapse never lengthens the interval
        s = Math.max(0.1, Math.min(prev.s, FSRS_W[11] * Math.pow(d, -FSRS_W[12]) * (Math.pow(prev.s + 1, FSRS_W[13]) - 1) * Math.exp(FSRS_W[14] * (1 - r))));
        lapses = (prev.lapses || 0) + 1;
      } else {
        const hardPen = rating === 2 ? FSRS_W[15] : 1;
        const easyBon = rating === 4 ? FSRS_W[16] : 1;
        s = prev.s * (1 + Math.exp(FSRS_W[8]) * (11 - d) * Math.pow(prev.s, -FSRS_W[9]) * (Math.exp(FSRS_W[10] * (1 - r)) - 1) * hardPen * easyBon);
        lapses = prev.lapses || 0;
      }
      reps = (prev.reps || 0) + 1;
    }
    const reqR = getSettings().retention || 0.9;
    const intervalDays = Math.max(1, Math.round((s / FACTOR) * (Math.pow(reqR, 1 / DECAY) - 1)));
    return { card: { d, s, reps, lapses, lastReview: now, due: now + intervalDays * 86400000 }, intervalDays };
  }

  getDueIds(allIds = null) {
    const now = Date.now();
    const keys = allIds || Object.keys(this.state.cards);
    return keys.filter(id => this.state.cards[id] && this.state.cards[id].due <= now);
  }

  getMistakeIds() {
    return Object.keys(this.state.mistakes);
  }

  markSectionRead(key) {
    this.state.readSections[key] = true;
    this.save();
  }
}
