// Rich Readability Formatter for Lecture Notes, Exam Radar & Clinical Correlations
export function formatStudyText(raw) {
  let s = String(raw || '');

  // 1. Cloze key terms {{term}}
  s = s.replace(/\{\{([^}]+)\}\}/g, '<span class="cloze-term" tabindex="0" role="button" title="Click to reveal">$1</span>');

  // 2. Clean flow arrows
  s = s.replace(/\s*-&gt;\s*|\s*->\s*/g, ' <span class="flow-arrow">→</span> ');

  // 3. Trailing exam/slide citations in parentheses -> subtle inline mono pill
  s = s.replace(/\s*\(([^)]*(?:Midterm|Final|PP|Mock|SAQ|S\d{2}|p\.\d)[^)]*)\)\s*\.?$/i, (m, cite) => {
    return ` <span class="cite-tag">${cite.trim()}</span>`;
  });

  // 4. Bold lead-in phrase before the first colon (if concise and free of HTML tags)
  const colonIdx = s.indexOf(':');
  if (colonIdx > 2 && colonIdx <= 68) {
    const head = s.slice(0, colonIdx);
    if (!head.includes('<') && !head.includes('http')) {
      const rest = s.slice(colonIdx + 1).trimStart();
      s = `<strong class="lead-key">${head}</strong> <span class="lead-sep">—</span> ${rest}`;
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
