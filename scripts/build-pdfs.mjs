// Makes the ready-made PDF files behind every "Download PDF" button: one per lecture and one per course (pdf/all.pdf).
// Run from the site folder after changing notes:  python3 server.py 8177   then   node scripts/build-pdfs.mjs [course ...]
// Needs Google Chrome. Files whose content has not changed are left alone (see scripts/pdf-hashes.json).
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const BASE = process.env.MED_URL || 'http://127.0.0.1:8177/';
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
// Page that carries the PDF button in each course
const COURSES = { medu1110: 'study', medf1010: 'study', medf1012: 'study', medf1041: 'study', medf1042: 'syllabus', medu1131: 'study', medu1140: 'study', ugea1881: 'lecture/L1' };
const pick = process.argv.slice(2);
const hashFile = path.join(root, 'scripts/pdf-hashes.json');
const hashes = fs.existsSync(hashFile) ? JSON.parse(fs.readFileSync(hashFile, 'utf8')) : {};
const wait = (ms) => new Promise(r => setTimeout(r, ms));

const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'med-pdf-'));
const chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--no-first-run', 'about:blank'], { stdio: 'ignore' });
const portFile = path.join(profile, 'DevToolsActivePort');
while (!fs.existsSync(portFile) || !fs.readFileSync(portFile, 'utf8').trim()) await wait(100);
const port = fs.readFileSync(portFile, 'utf8').split('\n')[0];
const target = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' })).json();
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
  for (const course of Object.keys(COURSES).filter(c => !pick.length || pick.includes(c))) {
    await send('Page.navigate', { url: `${BASE}${course}/?pdf#${COURSES[course]}` });
    const ids = await run(`
      const until = async (f) => { for (let i = 0; i < 100; i++) { const x = f(); if (x) return x; await new Promise(r => setTimeout(r, 100)); } throw new Error('No PDF button on ' + location.href); };
      await until(() => location.pathname.includes('${course}'));
      (await until(() => document.querySelector('#btn-export-pdf, #btn-export-outline'))).click();
      await until(() => document.querySelector('#pdf-save-btn'));
      const m = await import('/shared/js/pdf-export.js');
      window.__m = m;
      return m.lastExport.items.map(x => x.id);`);
    const dir = path.join(root, course, 'pdf');
    fs.mkdirSync(dir, { recursive: true });
    for (const id of [...ids, 'all']) {
      const html = await run(`const { courseCode, items } = __m.lastExport; const list = ${JSON.stringify(id)} === 'all' ? items : items.filter(x => x.id === ${JSON.stringify(id)}); return __m.buildPdfPage(list, courseCode + ' ' + (list.length === 1 ? (list[0].badge || '') + ' ' + list[0].title : 'all notes'));`);
      const key = `${course}/pdf/${id}.pdf`;
      const hash = crypto.createHash('sha1').update(html).digest('hex').slice(0, 12);
      const file = path.join(root, key);
      if (hashes[key] === hash && fs.existsSync(file)) { console.log('same ', key); continue; }
      const sheet = await (await fetch(`http://127.0.0.1:${port}/json/new?${encodeURIComponent(`${BASE}${course}/`)}`, { method: 'PUT' })).json();
      const s = new WebSocket(sheet.webSocketDebuggerUrl);
      await new Promise(r => { s.onopen = r; });
      const call = (method, params = {}) => new Promise((ok, no) => { const i = ++n; const h = ({ data }) => { const m = JSON.parse(data); if (m.id === i) { s.removeEventListener('message', h); m.error ? no(new Error(m.error.message)) : ok(m.result); } }; s.addEventListener('message', h); s.send(JSON.stringify({ id: i, method, params })); });
      await wait(700);
      // Same address as the course page so that relative figure links resolve
      await call('Runtime.evaluate', { awaitPromise: true, expression: `(async()=>{document.open();document.write(${JSON.stringify(html)});document.close();await document.fonts.ready;document.querySelectorAll('img').forEach(i=>{i.loading='eager'});await Promise.race([Promise.all([...document.images].map(i=>i.complete?0:new Promise(r=>{i.onload=i.onerror=r}))),new Promise(r=>setTimeout(r,15000))])})()` });
      const { data } = await call('Page.printToPDF', { preferCSSPageSize: true, printBackground: true });
      fs.writeFileSync(file, Buffer.from(data, 'base64'));
      hashes[key] = hash;
      s.close();
      await fetch(`http://127.0.0.1:${port}/json/close/${sheet.id}`);
      console.log('wrote', key, `${Math.round(data.length * 0.75 / 1024)} KB`);
    }
  }
} finally {
  fs.writeFileSync(hashFile, JSON.stringify(hashes, null, 1) + '\n');
  ws.close();
  chrome.kill();
}
await wait(300);
fs.rmSync(profile, { recursive: true, force: true });
