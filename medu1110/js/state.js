/* FSRS-4.5 Spaced Repetition Engine + Practice XP/Streak + LocalStorage Persistence */
window.MEDU = window.MEDU || { units: {}, mcqs: [], pathways: [], saqs: [], blueprint: null };

(function () {
  const STORAGE_KEY = 'medu1110_platform_v1';
  const FSRS_W = [0.4072, 1.1829, 3.1262, 15.4722, 7.2102, 0.5316, 1.0651, 0.0234, 1.616, 0.1544, 1.0824, 1.9813, 0.0953, 0.2975, 2.2042, 0.2407, 2.9466, 0.5034, 0.6567];
  const DECAY = -0.5;
  const FACTOR = 19 / 81;

  function todayStr() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function defaultState() {
    return {
      settings: {
        retention: 0.90,
        dailyGoal: 120,
        sound: true,
        theme: 'dark'
      },
      xpTotal: 0,
      xpToday: 0,
      lastActiveDate: null,
      streakDays: 0,
      lastUnit: '01',
      readSections: {},
      cards: {},      // id -> { s, d, reps, lapses, lastReview, due, state }
      mistakes: {},   // id -> { count, lastMissed }
      mcqAttempts: {},// id -> { correct, total }
      saqScores: {}   // id -> { score, max, updatedAt }
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const def = defaultState();
      const merged = { ...def, ...parsed, settings: { ...def.settings, ...(parsed.settings || {}) } };
      if (merged.lastActiveDate !== todayStr()) {
        const prev = merged.lastActiveDate ? new Date(merged.lastActiveDate + 'T00:00:00') : null;
        const now = new Date(todayStr() + 'T00:00:00');
        const diffDays = prev ? Math.round((now - prev) / 86400000) : 99;
        if (diffDays > 1) merged.streakDays = 0;
        merged.xpToday = 0;
      }
      return merged;
    } catch {
      return defaultState();
    }
  }

  let state = loadState();

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
  }

  // FSRS-4.5 Math
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

  function retrievability(elapsedDays, stability) {
    if (!stability || stability <= 0) return 0;
    return Math.pow(1 + FACTOR * (elapsedDays / stability), DECAY);
  }

  function nextInterval(stability, retention) {
    const r = clamp(retention || state.settings.retention || 0.90, 0.75, 0.97);
    const ivl = (stability / FACTOR) * (Math.pow(r, 1 / DECAY) - 1);
    return Math.max(0.01, ivl);
  }

  function initDifficulty(rating) {
    return clamp(FSRS_W[4] - Math.exp(FSRS_W[5] * (rating - 1)) + 1, 1, 10);
  }

  function initStability(rating) {
    return Math.max(0.1, FSRS_W[rating - 1]);
  }

  function nextDifficulty(d, rating) {
    const nextD = d - FSRS_W[6] * (rating - 3);
    const meanRev = FSRS_W[7] * initDifficulty(3) + (1 - FSRS_W[7]) * nextD;
    return clamp(meanRev, 1, 10);
  }

  function nextRecallStability(d, s, r, rating) {
    const hardPenalty = rating === 2 ? FSRS_W[15] : 1;
    const easyBonus = rating === 4 ? FSRS_W[16] : 1;
    return s * (1 + Math.exp(FSRS_W[8]) * (11 - d) * Math.pow(s, -FSRS_W[9]) * (Math.exp((1 - r) * FSRS_W[10]) - 1) * hardPenalty * easyBonus);
  }

  function nextForgetStability(d, s, r) {
    return Math.max(0.1, FSRS_W[11] * Math.pow(d, -FSRS_W[12]) * (Math.pow(s + 1, FSRS_W[13]) - 1) * Math.exp((1 - r) * FSRS_W[14]));
  }

  function previewFSRS(cardId, rating) {
    const now = Date.now();
    const prev = state.cards[cardId];
    let s, d, reps, lapses;
    if (!prev || !prev.s) {
      d = initDifficulty(rating);
      s = initStability(rating);
      reps = 1;
      lapses = rating === 1 ? 1 : 0;
    } else {
      const elapsedDays = Math.max(0, (now - prev.lastReview) / 86400000);
      const r = retrievability(elapsedDays, prev.s);
      d = nextDifficulty(prev.d, rating);
      if (rating === 1) {
        s = nextForgetStability(prev.d, prev.s, r);
        lapses = (prev.lapses || 0) + 1;
      } else {
        s = nextRecallStability(prev.d, prev.s, r, rating);
        lapses = prev.lapses || 0;
      }
      reps = (prev.reps || 0) + 1;
    }
    let intervalDays = rating === 1 ? 0.007 : nextInterval(s, state.settings.retention); // ~10 mins on Again
    if (rating === 2 && intervalDays < 0.25) intervalDays = 0.25; // 6 hrs min on Hard
    const due = now + intervalDays * 86400000;
    return { s, d, reps, lapses, lastReview: now, due, intervalDays };
  }

  function formatInterval(days) {
    if (days < 0.04) return `${Math.max(1, Math.round(days * 1440))}m`;
    if (days < 1) return `${Math.round(days * 24)}h`;
    if (days < 30) return `${Math.round(days)}d`;
    return `${(days / 30).toFixed(1)}mo`;
  }

  function reviewCard(cardId, rating) {
    const res = previewFSRS(cardId, rating);
    state.cards[cardId] = { s: res.s, d: res.d, reps: res.reps, lapses: res.lapses, lastReview: res.lastReview, due: res.due };
    if (rating === 1) {
      state.mistakes[cardId] = { count: (state.mistakes[cardId]?.count || 0) + 1, lastMissed: Date.now() };
    } else if (rating >= 3 && state.mistakes[cardId]) {
      delete state.mistakes[cardId];
    }
    saveState();
    return res;
  }

  function awardXP(amount) {
    const today = todayStr();
    if (state.lastActiveDate !== today) {
      const prev = state.lastActiveDate ? new Date(state.lastActiveDate + 'T00:00:00') : null;
      const now = new Date(today + 'T00:00:00');
      const diff = prev ? Math.round((now - prev) / 86400000) : 99;
      state.streakDays = diff === 1 ? (state.streakDays || 0) + 1 : 1;
      state.lastActiveDate = today;
      state.xpToday = 0;
    }
    state.xpTotal += amount;
    state.xpToday += amount;
    if (typeof window !== 'undefined' && window.MEDUApp && typeof window.MEDUApp.floatXP === 'function') {
      window.MEDUApp.floatXP(amount);
    }
    saveState();
  }

  // Subtle Web Audio chimes
  let audioCtx = null;
  function playTone(type) {
    if (!state.settings.sound) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      if (type === 'correct') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.exponentialRampToValueAtTime(659.25, now + 0.11);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        osc.start(now); osc.stop(now + 0.23);
      } else if (type === 'combo') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(587.33, now);
        osc.frequency.setValueAtTime(783.99, now + 0.08);
        osc.frequency.setValueAtTime(1046.5, now + 0.16);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
        osc.start(now); osc.stop(now + 0.35);
      } else if (type === 'wrong') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(175, now + 0.14);
        gain.gain.setValueAtTime(0.07, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
        osc.start(now); osc.stop(now + 0.21);
      }
    } catch {}
  }

  function recordMcqAttempt(id, isCorrect) {
    if (!state.mcqAttempts) state.mcqAttempts = {};
    const prev = state.mcqAttempts[id] || { correct: 0, total: 0 };
    state.mcqAttempts[id] = { correct: prev.correct + (isCorrect ? 1 : 0), total: prev.total + 1 };
    saveState();
  }

  function getUnitStats(unitId) {
    const u = window.MEDU.units && window.MEDU.units[unitId];
    const mcqs = (window.MEDU.mcqs || []).filter(m => m.unit === unitId);
    const pathways = (window.MEDU.pathways || []).filter(p => p.unit === unitId);
    const saqs = (window.MEDU.saqs || []).filter(s => s.unit === unitId);
    const slidesDeck = window.MEDU.slides && window.MEDU.slides[unitId];
    const slideCount = slidesDeck && slidesDeck.pages ? slidesDeck.pages.length : 0;

    const totalSec = u && u.sections ? u.sections.length : 0;
    const readSec = totalSec ? u.sections.filter((_, i) => state.readSections && state.readSections[`${unitId}_${i}`]).length : 0;

    const now = Date.now();
    let mastered = 0, dueCount = 0, mistakeCount = 0, trackedCount = 0, retSum = 0;
    let attCorrect = 0, attTotal = 0, uniqueAttempted = 0;

    mcqs.forEach(m => {
      const c = state.cards && state.cards[m.id];
      if (c && c.s) {
        trackedCount++;
        if (c.s >= 7) mastered++;
        if (c.due <= now) dueCount++;
        const elapsed = Math.max(0, (now - c.lastReview) / 86400000);
        retSum += retrievability(elapsed, c.s);
      }
      if (state.mistakes && state.mistakes[m.id]) mistakeCount++;
      const a = state.mcqAttempts && state.mcqAttempts[m.id];
      if (a && a.total > 0) {
        uniqueAttempted++;
        attCorrect += a.correct;
        attTotal += a.total;
      }
    });

    let saqDone = 0, saqEarned = 0, saqMax = 0;
    saqs.forEach(s => {
      const sc = state.saqScores && state.saqScores[s.id];
      if (sc) {
        saqDone++;
        saqEarned += sc.score;
        saqMax += sc.max;
      }
    });

    const pastPaperCount = [...mcqs, ...pathways, ...saqs].filter(x => x.pastPaper && x.pastPaper.trim()).length;
    const totalQuestions = mcqs.length + pathways.length + saqs.length;
    const accuracyPct = attTotal > 0 ? Math.round((attCorrect / attTotal) * 100) : null;
    const avgRetentionPct = trackedCount > 0 ? Math.round((retSum / trackedCount) * 100) : null;
    const saqPct = saqMax > 0 ? Math.round((saqEarned / saqMax) * 100) : null;
    const masteryPct = mcqs.length ? Math.round((mastered / mcqs.length) * 100) : (totalSec > 0 && readSec >= totalSec ? 100 : 0);

    return {
      unitId, slideCount, totalSec, readSec, reviewed: totalSec > 0 && readSec >= totalSec,
      mcqCount: mcqs.length, pathwayCount: pathways.length, saqCount: saqs.length,
      totalQuestions, pastPaperCount,
      mastered, trackedCount, dueCount, mistakeCount,
      uniqueAttempted, attCorrect, attTotal, accuracyPct, avgRetentionPct,
      saqDone, saqEarned, saqMax, saqPct, masteryPct
    };
  }

  window.MEDUState = {
    get: () => state,
    save: saveState,
    reset: () => { state = defaultState(); saveState(); },
    replace: (next) => { state = { ...defaultState(), ...next }; saveState(); },
    previewFSRS,
    reviewCard,
    formatInterval,
    retrievability,
    awardXP,
    playTone,
    recordMcqAttempt,
    getUnitStats,
    getDueIds: () => {
      const now = Date.now();
      return Object.entries(state.cards)
        .filter(([, c]) => c.due <= now)
        .sort((a, b) => a[1].due - b[1].due)
        .map(([id]) => id);
    },
    getMistakeIds: () => Object.keys(state.mistakes),
    markMistake: (id) => {
      state.mistakes[id] = { count: (state.mistakes[id]?.count || 0) + 1, lastMissed: Date.now() };
      saveState();
    },
    markSectionRead: (unitId, secIdx) => {
      state.readSections[`${unitId}_${secIdx}`] = true;
      state.lastUnit = unitId;
      saveState();
    },
    saveSaqScore: (id, score, max) => {
      state.saqScores[id] = { score, max, updatedAt: Date.now() };
      saveState();
    }
  };
})();
