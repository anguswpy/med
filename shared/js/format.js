// Rich Readability Formatter for Lecture Notes, Exam Radar & Clinical Correlations
import { splitNote, tidy } from './split-note.js';
export function formatStudyText(raw, lead = true) {
  let s = String(raw || '');

  // 1. Cloze key terms {{term}}
  s = s.replace(/\{\{([^}]+)\}\}/g, '<span class="cloze-term" tabindex="0" role="button" title="Click to reveal">$1</span>');

  // 1b. Lightweight markdown emphasis (**bold**, *italic*, and `code`)
  s = s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/\*([^*\n]+)\*/g, '<em>$1</em>');
  s = s.replace(/`([^`\n]+)`/g, '<code class="mono" style="font-size:.86em;padding:1px 5px;border-radius:4px;background:var(--bg-ground);border:1px solid var(--border-rule)">$1</code>');

  // 2. Clean flow arrows
  s = s.replace(/\s*-&gt;\s*|\s*->\s*/g, ' <span class="flow-arrow">→</span> ');

  // 3. Trailing exam/slide citations in parentheses -> subtle inline mono pill
  s = s.replace(/\s*\(([^)]*(?:Midterm|Final|PP|Mock|SAQ|S\d{2}|p\.\d)[^)]*)\)\s*\.?$/i, (m, cite) => {
    return ` <span class="cite-tag">${cite.trim()}</span>`;
  });

  // 4. Bold lead-in phrase before the first colon (if concise and free of HTML tags)
  // Skip colons inside ratios such as 30:2 or 20:1.
  const colonIdx = s.search(/(?<!\d):|:(?!\d)/);
  if (lead && colonIdx > 2 && colonIdx <= 68) {
    const head = s.slice(0, colonIdx);
    if (!head.includes('<') && !head.includes('http')) {
      const rest = s.slice(colonIdx + 1).trimStart();
      // A note in brackets after the lead stays in normal weight, so the bold part is short
      const [, name, aside = ''] = head.match(/^(.{3,}?)(\s\([^()]*\))?$/) || [, head];
      s = `<strong class="lead-key">${name}</strong>${aside} <span class="lead-sep">—</span> ${rest}`;
    }
  }

  return s;
}

export function computeSaqTotalMarks(prompt, fallbackMarks = 0, saqParts = null) {
  if (Array.isArray(saqParts) && saqParts.length) {
    const sum = saqParts.reduce((a, p) => a + (Number(p.marks) || 0), 0);
    if (sum > 0) return sum;
  }
  const matches = [...String(prompt || '').matchAll(/[\(\[](\d+)\s*marks?[\)\]]/gi)].map(m => parseInt(m[1], 10));
  if (matches.length > 1) return matches.reduce((a, b) => a + b, 0);
  if (fallbackMarks) return fallbackMarks;
  return matches[0] || 0;
}

export function formatSaqPrompt(raw) {
  const txt = String(raw || '').replace(/\r\n/g, '\n').trim();
  if (!txt) return '';
  const chunks = txt.split(/(?:^|\n|\s+)(?=\((?:[a-e]|[1-5]|i{1,3})\)\s)/i).map(s => s.trim()).filter(Boolean);
  let stem = '';
  const parts = [];
  for (const ch of chunks) {
    const m = ch.match(/^(\((?:[a-e]|[1-5]|i{1,3})\))\s+([\s\S]+)$/i);
    if (m) {
      let body = m[2].trim();
      let markBadge = '';
      body = body.replace(/\s*[\(\[](\d+)\s*(marks?)[\)\]]\.?$/i, (_, num, word) => {
        markBadge = `${num} ${word.toLowerCase()}`;
        return '';
      }).trim();
      parts.push({ label: m[1], body, markBadge });
    } else if (!parts.length) {
      stem = stem ? `${stem} ${ch}` : ch;
    } else {
      parts[parts.length - 1].body += ` ${ch}`;
    }
  }

  let stemBadge = '';
  if (stem) {
    stem = stem.replace(/\s*[\(\[](\d+)\s*(marks?)[\)\]]\.?$/i, (_, num, word) => {
      stemBadge = `${num} ${word.toLowerCase()}`;
      return '';
    }).trim();
  }

  const stemHtml = stem
    ? `<div class="saq-stem-row"><p class="saq-stem">${stem}</p>${stemBadge ? `<span class="saq-mark-pill">${stemBadge}</span>` : ''}</div>`
    : '';
  const partsHtml = parts.length
    ? `<div class="saq-parts">${parts.map(p => `
        <div class="saq-part-row">
          <span class="saq-part-label">${p.label}</span>
          <span class="saq-part-text">${p.body}</span>
          ${p.markBadge ? `<span class="saq-mark-pill">${p.markBadge}</span>` : ''}
        </div>
      `).join('')}</div>`
    : '';
  return stemHtml + partsHtml;
}

export function formatSaqAnswer(raw) {
  const txt = String(raw || '').replace(/\r\n/g, '\n').trim();
  if (!txt) return '';
  const chunks = txt.split(/(?:^|\n|\s+)(?=\((?:[a-e]|[1-5]|i{1,3})\)\s)/i).map(s => s.trim()).filter(Boolean);
  const hasParts = chunks.some(c => /^\((?:[a-e]|[1-5]|i{1,3})\)\s/i.test(c));
  if (!hasParts) {
    return `<p style="margin:0;line-height:1.6">${txt}</p>`;
  }
  return `<div class="saq-answer-list">${chunks.map(ch => {
    const m = ch.match(/^(\((?:[a-e]|[1-5]|i{1,3})\))\s+([\s\S]+)$/i);
    if (m) {
      return `<div class="saq-answer-block"><span class="saq-part-label">${m[1]}</span><span>${m[2].trim()}</span></div>`;
    }
    return `<p style="margin:0 0 6px;line-height:1.55">${ch}</p>`;
  }).join('')}</div>`;
}

export function cleanSourceRef(raw) {
  return String(raw || '')
    .replace(/\bDr\.?\s+[A-Z][a-z]+(?:\s+[A-Z][a-z]+){1,2},?\s*/g, '')
    .replace(/\(\s*([A-Z]{2,3}),\s*(pp?\.\s*[^)]+)\)/g, '($2)')
    .replace(/\(\s*\)/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

export function formatChunkedCore(raw) {
  let txt = String(raw || '')
    .replace(/\bDr\.?\s+Po\s+Yeung\s+warns:\s*/gi, 'Exam Warning: ')
    .trim();
  if (!txt) return '';

  // Split into sentences/clauses while respecting parentheses and common abbreviations
  const parts = [];
  let cur = '';
  let depth = 0;
  for (let i = 0; i < txt.length; i++) {
    const ch = txt[i];
    if (ch === '(') depth++;
    else if (ch === ')' && depth > 0) depth--;
    cur += ch;

    if (depth === 0) {
      const next = txt[i + 1] || '';
      const next2 = txt[i + 2] || '';
      if (ch === '.' && next === ' ' && /[A-Z0-9(]/.test(next2)) {
        const tail = cur.slice(-5).toLowerCase();
        if (!/(?:vs\.|e\.g\.|i\.e\.|dr\.|p\.|pp\.)$/.test(tail)) {
          parts.push(cur.trim());
          cur = '';
          i++; // skip space
          continue;
        }
      }
      if (ch === ';' && next === ' ' && cur.trim().length >= 26 && /[A-Z0-9(]/.test(next2)) {
        parts.push(cur.slice(0, -1).trim());
        cur = '';
        i++; // skip space
      }
    }
  }
  if (cur.trim()) parts.push(cur.trim());

  if (parts.length <= 1) {
    return `<p style="margin:0;line-height:1.7">${formatStudyText(txt)}</p>`;
  }
  return `<ul class="note-bullets core-chunk-list" style="margin:0 0 8px">${parts.map(p => `<li>${formatStudyText(p)}</li>`).join('')}</ul>`;
}

export const LOADING_HTML = '<div class="view-status" role="status">Loading…</div>';
export const LOAD_ERROR_HTML = '<div class="view-status" role="alert">This part could not load. Check your connection, then reload the page.</div>';

// One section's notes: a link sentence, then bullets grouped under optional subheadings.
// heads maps a bullet index to the subheading that goes before it.
// Note lines as list items; packed lines open into second-level points. `fmt` turns study text into HTML.
export function notePointsHtml(items, fmt) {
  return items.map(b => {
    const s = splitNote(b);
    const withCite = (t) => fmt(s.cite ? `${t} ${s.cite}` : t);
    if (!s) return `<li${/^\*\*\d+\.\*\*/.test(b) ? ' class="is-step"' : ''}>${fmt(tidy(b))}</li>`;
    if (s.rows) return s.rows.map((r, i) => `<li>${i === s.rows.length - 1 ? withCite(r) : fmt(r)}</li>`).join('');
    return `<li>${withCite(tidy(s.head))}<ul class="note-subs">${s.subs.map(x => `<li>${fmt(x)}</li>`).join('')}</ul></li>`;
  }).join('');
}

export function renderNotesHtml(sec, afterIntro = '') {
  const groups = [];
  (sec.bullets || []).forEach((b, i) => {
    if (sec.heads?.[i] || !groups.length) groups.push({ head: sec.heads?.[i], items: [] });
    groups.at(-1).items.push(b);
  });
  return `${sec.intro ? `<p class="sec-intro">${formatStudyText(sec.intro, false)}</p>` : ''}${afterIntro}${groups.map(g => `
    ${g.head ? `<h3 class="sec-sub">${g.head}</h3>` : ''}
    <ul class="note-bullets">${notePointsHtml(g.items, formatStudyText)}</ul>`).join('')}`;
}

// Tables inside lecture sections (one `table` or several `tables`)
export function renderSectionTablesHtml(sec) {
  const tables = sec.tables || (sec.table ? [sec.table] : []);
  return tables.map(t => `
    <div class="med-table-wrap"${t.title ? ` role="group" aria-label="${t.title.replace(/"/g, '&quot;')}"` : ''}>
      ${t.title ? `<div class="med-table-title">${t.title}</div>` : ''}
      <table class="med-table${t.grid ? ' is-grid' : ''}">
        <thead><tr>${(t.headers || []).map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead>
        <tbody>${(t.rows || []).map(r => `<tr>${r.map(c => `<td>${formatStudyText(c)}</td>`).join('')}</tr>`).join('')}</tbody>
      </table>
    </div>`).join('');
}
