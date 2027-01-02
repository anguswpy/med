// Lessons are written as plain text and turned into the same section objects the article page uses.
// Each lesson starts with "@id". Lines:
//   hook question | option | option | option | right option (from 0) | reason | section
//   bridge sentence            ## Title [S01 p.3–9]            > section intro
//   ### heading                - note                          ? question || answer
//   ~model id   ~body id (3D body)   ~scene id (small 3D scene)  ~fig file | caption | credit | link
//   % table title              | cell | cell                   (first row is the header)
//   map                        the rest of the lesson is the mind map (same format as mindmaps.js)
import { HOOKS } from './hooks.js';
import { MINDMAPS } from './mindmaps.js';
import { LECTURE_BRIDGES } from './lecture-bridges.js';

const cells = (s) => s.split(' | ').map(x => x.trim());
const row = (line) => line.slice(1).split('|').map(x => x.trim());

export function parseLessons(course, text, sizes = {}) {
  const lessons = {};
  const recall = {};
  const hooks = HOOKS[course] ||= {};
  const maps = MINDMAPS[course] ||= {};
  const bridges = LECTURE_BRIDGES[course] ||= {};
  for (const block of text.split(/^@/m).slice(1)) {
    const lines = block.split('\n');
    const id = lines.shift().trim();
    const sections = [];
    let sec = null;
    for (let n = 0; n < lines.length; n++) {
      const line = lines[n].trim();
      if (!line) continue;
      if (line === 'map') { maps[id] = lines.slice(n + 1).join('\n').trim(); break; }
      let m;
      if ((m = line.match(/^hook (.+)$/))) {
        const p = cells(m[1]);
        hooks[id] = [p[0], p.slice(1, -3), Number(p.at(-3)), p.at(-2), Number(p.at(-1))];
      } else if ((m = line.match(/^bridge (.+)$/))) bridges[id] = m[1];
      else if ((m = line.match(/^## (.+?)(?: \[(.+)\])?$/))) {
        sec = { title: `${sections.length + 1}. ${m[1]}`, cite: m[2] || '', heads: {}, bullets: [], tables: [], figures: [], models: [], bodies: [], scenes: [] };
        sections.push(sec);
      } else if (line.startsWith('> ')) sec.intro = line.slice(2);
      else if (line.startsWith('### ')) sec.heads[sec.bullets.length] = line.slice(4);
      else if (line.startsWith('- ')) sec.bullets.push(line.slice(2));
      else if (line.startsWith('? ')) (recall[id] ||= [])[sections.length - 1] = line.slice(2).split(' || ');
      else if (line.startsWith('~model ')) sec.models.push(line.slice(7));
      else if (line.startsWith('~scene ')) sec.scenes.push(line.slice(7));
      else if (line.startsWith('~body ')) sec.bodies.push(line.slice(6));
      else if (line.startsWith('~fig ')) {
        const [file, caption, credit, href] = cells(line.slice(5));
        const [w, h] = sizes[file] || [];
        sec.figures.push({ src: `./assets/figures/${file}`, caption, credit, href, w, h });
      } else if (line.startsWith('% ')) sec.tables.push({ title: line.slice(2), headers: null, rows: [] });
      else if (line.startsWith('| ')) {
        const t = sec.tables.at(-1);
        if (t.headers) t.rows.push(row(line)); else t.headers = row(line);
      } else throw new Error(`${course} ${id}: cannot read "${line}"`);
    }
    lessons[id] = { sections };
  }
  return { lessons, recall };
}
