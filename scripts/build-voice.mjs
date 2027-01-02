// Records the guided-tour narration with Kokoro, a free speech model that runs on this computer.
// One small file per sentence, named after its text, so a changed sentence gets a new file and the rest are left alone.
// Setup once: npm i kokoro-js in any folder, then from MED: node scripts/build-voice.mjs <that folder>
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { TOURS } from '../medu1110/data/tours.js';
import { clipName, plain } from '../medu1110/js/voice.js';

const kit = path.resolve(process.argv[2] || '.');
const { KokoroTTS } = await import(pathToFileURL(createRequire(path.join(kit, 'x.js')).resolve('kokoro-js')));
const OUT = new URL('../medu1110/assets/voice/', import.meta.url).pathname.replace(/%20/g, ' ');
fs.mkdirSync(OUT, { recursive: true });

// How the written form is said
const spoken = (t) => plain(t)
  .replace(/\(II\)/g, ', nerve two,').replace(/\(X\)/g, ', nerve ten,')
  .replace(/\bIVC\b/g, 'I V C').replace(/\bLAD\b/g, 'L A D').replace(/\bCT\b/g, 'C T')
  .replace(/\b([CTLS])(\d+)\b/g, '$1 $2')
  .replace(/[“”]/g, '').replace(/\s*\(([^)]+)\)/g, ', $1,').replace(/,+\s*([.,:])/g, '$1').replace(/:/g, ',');

const lines = [...new Set(Object.values(TOURS).flat().flatMap(s => [...s.beats.map(b => b[0]), s.ask[0]]))];
const want = new Set(lines.map(clipName));
for (const f of fs.readdirSync(OUT)) if (!want.has(f)) fs.unlinkSync(OUT + f);
const todo = lines.filter(t => !fs.existsSync(OUT + clipName(t)));
console.log(`${todo.length} of ${lines.length} to record`);
const tts = todo.length && await KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX', { dtype: 'fp32', device: 'cpu' });
for (const t of todo) {
  const a = await tts.generate(spoken(t), { voice: 'bf_emma', speed: 0.95 });
  const secs = a.audio.length / a.sampling_rate, words = t.split(/\s+/).length;
  await a.save('/tmp/voice.wav');
  execFileSync('afconvert', ['-f', 'm4af', '-d', 'aac', '-b', '40000', '/tmp/voice.wav', OUT + clipName(t)]);
  // Real speech runs at about 1.5 to 4.5 words a second; anything else deserves a listen
  console.log(`${secs.toFixed(1)}s ${words / secs < 1.3 || words / secs > 4.5 ? 'CHECK ' : ''}${spoken(t)}`);
}
