// Reads tour sentences aloud from recorded clips (scripts/build-voice.mjs), or with the browser's own voice if a clip is missing.
export const plain = (t) => t.replace(/\*\*/g, '');
export const clipName = (t) => {
  let h = 0x811c9dc5;
  for (const c of plain(t)) h = Math.imul(h ^ c.codePointAt(0), 0x01000193) >>> 0;
  return `${h.toString(36)}.m4a`;
};
const url = (t) => new URL(`../assets/voice/${clipName(t)}`, import.meta.url).href;

export function makeVoice() {
  // One player for every clip: phones only let a player speak unprompted once a tap has started it
  const player = new Audio();
  player.preload = 'auto';
  let turn = 0;
  const stop = () => {
    turn++;
    player.pause();
    try { speechSynthesis.cancel(); } catch { /* not supported */ }
  };
  const browserVoice = (text, done) => {
    if (!('speechSynthesis' in window)) return done?.();
    const u = new SpeechSynthesisUtterance(plain(text));
    u.lang = 'en-GB';
    u.rate = 0.95;
    u.onend = () => done?.();
    speechSynthesis.speak(u);
  };
  return {
    stop,
    say(text, then, upNext) {
      stop();
      const mine = turn;
      const done = () => { if (mine === turn) then?.(); };
      let failed = false;
      const fallback = () => { if (mine === turn && !failed) { failed = true; browserVoice(text, done); } };
      player.onended = done;
      player.onerror = fallback;
      player.src = url(text);
      player.play().then(() => { if (upNext) fetch(url(upNext)).catch(() => {}); }, fallback);
    }
  };
}
