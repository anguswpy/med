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
