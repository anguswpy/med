// Takes the still picture of every guided 3D view for the lecture sections (medu1110/assets/3d).
// Run from the site folder after changing a view:  python3 server.py 8177   then   node scripts/build-3d-stills.mjs [step ids]
// Needs Google Chrome.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const out = path.join(path.dirname(fileURLToPath(import.meta.url)), '../medu1110/assets/3d');
const BASE = process.env.MED_URL || 'http://127.0.0.1:8177/';
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const wait = (ms) => new Promise(r => setTimeout(r, ms));
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'med-3d-'));
const chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--no-first-run', ...(process.platform === 'darwin' ? ['--use-angle=metal', '--enable-gpu'] : ['--use-angle=swiftshader', '--enable-unsafe-swiftshader']), '--disable-backgrounding-occluded-windows', '--disable-renderer-backgrounding', '--window-size=900,700', 'about:blank'], { stdio: 'ignore' });
const portFile = path.join(profile, 'DevToolsActivePort');
while (!fs.existsSync(portFile) || !fs.readFileSync(portFile, 'utf8').trim()) await wait(100);
const port = fs.readFileSync(portFile, 'utf8').split('\n')[0];
const target = await (await fetch(`http://127.0.0.1:${port}/json/new?${encodeURIComponent(`${BASE}medu1110/#assessment`)}`, { method: 'PUT' })).json();
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise(r => { ws.onopen = r; });
let n = 0;
const open = new Map();
ws.onmessage = ({ data }) => { const m = JSON.parse(data); const p = open.get(m.id); if (p) { open.delete(m.id); m.error ? p[1](new Error(m.error.message)) : p[0](m.result); } };
const send = (method, params = {}) => new Promise((ok, no) => { open.set(++n, [ok, no]); ws.send(JSON.stringify({ id: n, method, params })); });
const run = async (code) => {
  const r = await send('Runtime.evaluate', { expression: `(async()=>{${code}})()`, awaitPromise: true, returnByValue: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || 'page error');
  return r.result.value;
};
try {
  fs.mkdirSync(out, { recursive: true });
  await wait(2500);
  const ids = await run(`
    // A sleeping screen stops frames, so drive them from a timer
    window.requestAnimationFrame = (f) => setTimeout(() => f(performance.now()), 16);
    window.cancelAnimationFrame = clearTimeout;
    const { SECTION_3D, stepById } = await import('/medu1110/js/section-3d.js');
    const host = await import('/medu1110/js/tools-host.js');
    const box = document.createElement('div');
    box.className = 'sec3d-stage';
    box.style.cssText = 'position:fixed;left:0;top:0;width:720px;height:450px;max-height:none;z-index:9999';
    document.body.append(box);
    document.head.insertAdjacentHTML('beforeend', '<style>.scene-hold{display:none}</style>');
    const { BODY_VIEWS } = await import('/shared/js/body-views.js');
    const extra = Object.fromEntries(Object.values(BODY_VIEWS).flat().map(v => [v.id, v]));
    window.__step = (id) => extra[id] || stepById(id);
    const ids = Object.values(SECTION_3D).flatMap(u => Object.values(u).flat()).filter(x => !x.startsWith('sim:')).concat(Object.keys(extra));
    window.__go = await host.mountStepViewer(box, stepById(ids[0]));
    return ids;`);
  const only = process.argv.slice(2);
  for (const id of ids.filter(x => !only.length || only.includes(x))) {
    await run(`__go(__step('${id}'));`);
    await wait(1800);
    const { data } = await send('Page.captureScreenshot', { format: 'webp', quality: 72, clip: { x: 0, y: 0, width: 720, height: 450, scale: 1 } });
    fs.writeFileSync(path.join(out, `${id}.webp`), Buffer.from(data, 'base64'));
    console.log(id, `${Math.round(data.length * 0.75 / 1024)} KB`);
  }
} finally {
  ws.close();
  chrome.kill();
}
await wait(300);
fs.rmSync(profile, { recursive: true, force: true });
