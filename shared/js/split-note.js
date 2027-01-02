// Breaks a packed note line into a short main point and second-level points.
// "Plasma (92% water): Albumin (carrier), Globulins (antibodies), Fibrinogen (clotting)." -> main "Plasma (92% water)" + three points.
// Returns null when the line reads better whole.
const bare = (s) => s.replace(/\*\*|\{\{|\}\}/g, '').trim();

// Cuts at a separator that is not inside brackets, bold or a key term
function cut(s, test) {
  const out = [];
  let depth = 0, bold = false, quote = false, from = 0;
  for (let i = 0; i < s.length; i++) {
    const two = s.slice(i, i + 2);
    if (two === '**') { bold = !bold; i++; continue; }
    if (two === '{{') { depth++; i++; continue; }
    if (two === '}}') { depth--; i++; continue; }
    if (s[i] === '"') { quote = !quote; continue; }
    if ('([{'.includes(s[i])) depth++;
    else if (')]}'.includes(s[i])) depth = Math.max(0, depth - 1);
    else if (!depth && !bold && !quote) {
      const n = test(s, i);
      if (n) { out.push(s.slice(from, i + (n < 0 ? 1 : 0))); from = i + Math.abs(n); i = from - 1; }
    }
  }
  out.push(s.slice(from));
  return out.map(x => x.trim()).filter(Boolean);
}
const sentence = (s, i) => (s[i] === '.' && /^\. +[A-Z0-9*{"“(]/.test(s.slice(i, i + 4)) && !/(?:\b(?:e\.g|i\.e|vs|Mr|Mrs|Prof|Rev|etc|Dr|No|Fig|approx|p|pp|St|cf)|\b[A-Z])$/.test(s.slice(0, i)) ? -2 : 0);
const semi = (s, i) => (s[i] === ';' ? 1 : 0);
const comma = (s, i) => (s[i] === ',' && s[i + 1] === ' ' ? 1 : 0);
const colon = (s, i) => (s[i] === ':' && /[ *]/.test(s[i + 1] || '') && !/\d : ?\d/.test(s.slice(i - 2, i + 3)) ? 1 : s.slice(i, i + 3) === ' — ' ? 3 : 0);
const named = (x) => /^(?:\*\*|\{\{)/.test(x) || /\([^)]{2,}\)/.test(x) || /^[^ ]+(?: [^ ]+){0,3} = /.test(x);

// Starts with a name followed by : or =
const titled = (x) => /^(?!Example|Memory|Exception|Normal|And )[A-Z][\w-]+(?: [\w-]+)?: /.test(x) || /^(?:\*\*|\{\{)[^:=]{2,60}(?::| = )/.test(x);

function parts(body) {
  const s = cut(body, sentence);
  if (s.length > 1) return s;
  const c = cut(body, semi);
  if (c.length > 1) return c;
  const k = cut(body, comma).map(x => x.replace(/^(?:and|or)(?: the largest, the)? /, ''));
  // A comma list is split only when every item carries its own note, such as "Albumin (carrier)"
  return k.length > 2 && k.every(named) ? k : null;
}

// Split lines read as a list: each starts with a capital and drops its closing mark.
// Names that must stay lowercase (pH, mRNA, cAMP, α-, cis-, p53) are left alone.
export const tidy = (x) => x.trim()
  .replace(/^((?:\*\*|\{\{)*)(?!(?:cis|trans|vs|mm|kg|mL|t|i|d|x|n|p|k)\b)([a-z])(?=[a-z]*(?:[\s,:;'’*}.\/()-]|$))/, (_, b, c) => b + c.toUpperCase())
  .replace(/[;,]$/, '').replace(/([^.]{3})\.((?:\*\*|\}\})*)(\s*\([^()]*\))?\.?$/, '$1$2$3').replace(/(\((?:S\d|Key|Midterm|p\.)[^()]*\))\.$/, '$1');

export function splitNote(raw) {
  const text = String(raw || '').trim();
  const [, main, cite = ''] = text.match(/^(.*?)(\s*\([^()]*(?:S\d{2}|p\.\s?\d)[^()]*\)\.?)?$/s) || [, text];
  if (bare(main).length < 95 || /^\*\*\d+\.\*\*/.test(main)) return null;
  const at = cut(main, colon);
  let head = '', body = main;
  if (at.length > 1 && bare(at[0]).length <= 80) { head = at[0]; body = main.slice(main.indexOf(at[0]) + at[0].length).replace(/^\s*(?::|—)\s*/, ''); }
  let list = parts(body);
  if (!head) {
    // No label: the first sentence is the point, the rest explains it
    if (!list || list.length < 2 || cut(main, sentence).length < 2) return null;
    head = list[0]; list = list.slice(1);
  }
  if (!list || list.some(x => bare(x).length < 4)) return null;
  // "Acidemia: ...; alkalemia: ..." names equals, so they become neighbours instead of parent and child
  const chunks = cut(main, sentence).length > 1 ? cut(main, sentence) : cut(main, semi);
  if (chunks.length > 1 && chunks.every(titled)) return { rows: chunks.map(tidy), cite: cite.trim() };
  if (list.length < 2 && bare(main).length < 140) return null;
  return { head, subs: list.map(tidy), cite: cite.trim() };
}
