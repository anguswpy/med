// Customizable Export PDF Studio with Live Paginated Preview, Page Numbers & Clean Print Output
import { formatStudyText, notePointsHtml } from './format.js';

function formatPdfText(raw, { refs = true, keyTerms = 'highlight' } = {}, lead = true) {
  let html = formatStudyText(raw, lead);
  if (!refs) {
    html = html.replace(/<span class="cite-tag">[\s\S]*?<\/span>/g, '');
  }
  if (keyTerms === 'plain') {
    html = html.replace(/<span class="cloze-term"[^>]*>([\s\S]*?)<\/span>/g, '<strong>$1</strong>');
  } else if (keyTerms === 'blank') {
    html = html.replace(/<span class="cloze-term"[^>]*>([\s\S]*?)<\/span>/g, '<span class="pdf-blank">________</span>');
  } else {
    html = html.replace(/<span class="cloze-term"[^>]*>([\s\S]*?)<\/span>/g, '<span class="pdf-key">$1</span>');
  }
  return html;
}

// Bullets in groups of at most `size`, never running across a subheading
function bulletSlices(sec, size) {
  const out = [];
  (sec.bullets || []).forEach((b, i) => {
    const head = sec.heads?.[i];
    if (head || !out.length || out.at(-1).items.length >= size) out.push({ head, items: [] });
    out.at(-1).items.push(b);
  });
  return out;
}
const bulletsHtml = ({ head, items }, opts) => `${head ? `<h3 class="pdf-sub">${head}</h3>` : ''}<ul class="pdf-list">${notePointsHtml(items, t => formatPdfText(t, opts))}</ul>`;

function renderSectionParts(sec, opts) {
  const figsHtml = opts.figures && sec.figures?.length ? `
    <div class="pdf-fig-grid">
      ${sec.figures.map(f => `
        <figure class="pdf-fig">
          <img src="${new URL(f.src, location.href).href}" alt="${f.caption}" />
          <figcaption>${f.caption}${f.credit ? ` (${f.credit})` : ''}</figcaption>
        </figure>
      `).join('')}
    </div>
  ` : '';
  const secTables = sec.tables || (sec.table ? [sec.table] : []);
  const tableHtmlList = opts.tables ? secTables.map(tbl => `
    <table class="pdf-table">
      ${tbl.title && tbl.title !== sec.title ? `<caption style="text-align:left;font-weight:600;padding:4px 0">${tbl.title}</caption>` : ''}
      <thead><tr>${(tbl.headers || []).map(h => `<th>${h}</th>`).join('')}</tr></thead>
      <tbody>${(tbl.rows || []).map(r => `<tr>${r.map(c => `<td>${formatPdfText(c, opts)}</td>`).join('')}</tr>`).join('')}</tbody>
    </table>
  `) : [];
  const pearlHtml = opts.pearls && sec.pearl ? `
    <div class="pdf-pearl">
      <strong>${sec.pearl.title}:</strong> ${formatPdfText(sec.pearl.body, opts)}
    </div>
  ` : '';
  return { figsHtml, tableHtmlList, pearlHtml };
}

function renderItemBlocks(item, opts) {
  const blocks = [];
  blocks.push(`
    <div class="pdf-unit-head">
      <div class="pdf-unit-tag">${item.badge}</div>
      <h1 class="pdf-unit-title">${item.title}</h1>
      ${item.summary ? `<p class="pdf-unit-sub">${item.summary}</p>` : ''}
    </div>
  `);

  if (opts.outcomes && item.outcomes?.length) {
    blocks.push(`
      <div class="pdf-card">
        <div class="pdf-card-title">Learning Outcomes</div>
        <ul class="pdf-list">${item.outcomes.map(o => `<li>${formatPdfText(o, opts)}</li>`).join('')}</ul>
      </div>
    `);
  }

  if (opts.radar && item.radar?.length) {
    blocks.push(`
      <div class="pdf-card pdf-card-accent">
        <div class="pdf-card-title">Exam Radar</div>
        <ul class="pdf-list">${item.radar.map(r => `<li>${formatPdfText(r, opts)}</li>`).join('')}</ul>
      </div>
    `);
  }

  for (const sec of item.sections || []) {
    const { figsHtml, tableHtmlList, pearlHtml } = renderSectionParts(sec, opts);
    blocks.push(`
      <div class="pdf-section">
        <div class="pdf-sec-head">
          <h2>${sec.title}</h2>
          ${opts.refs && sec.cite ? `<span class="pdf-cite">${sec.cite}</span>` : ''}
        </div>
        ${sec.text ? `<p class="pdf-para">${formatPdfText(sec.text, opts)}</p>` : ''}
        ${sec.subtext ? `<p class="pdf-para pdf-para-muted"><strong>Mechanism:</strong> ${formatPdfText(sec.subtext, opts)}</p>` : ''}
        ${sec.intro ? `<p class="pdf-para pdf-para-muted">${formatPdfText(sec.intro, opts, false)}</p>` : ''}
        ${sec.roots ? `<p class=\"pdf-para pdf-para-muted\" style=\"font-size:.92em\">${sec.roots}</p>` : ''}
        ${bulletSlices(sec, Infinity).map(s => bulletsHtml(s, opts)).join('')}
        ${tableHtmlList.join('')}
        ${figsHtml}
        ${pearlHtml}
      </div>
    `);
  }

  if (opts.figures && item.diagrams?.length) {
    for (const d of item.diagrams) {
      if (!d.svg) continue;
      blocks.push(`
        <div class="pdf-section">
          <div class="pdf-sec-head"><h2>${d.title}</h2></div>
          <div class="pdf-svg-wrap">${d.svg}</div>
        </div>
      `);
    }
  }

  if (opts.pearls && item.callouts?.length) {
    for (const c of item.callouts) {
      if (c.kind === 'trap' && !opts.radar) continue;
      blocks.push(`
        <div class="pdf-card ${c.kind === 'trap' ? 'pdf-card-warn' : 'pdf-card-pearl'}">
          <div class="pdf-card-title">${c.title}</div>
          ${c.body ? `<p class="pdf-para" style="margin:0">${formatPdfText(c.body, opts)}</p>` : ''}
          ${c.bullets?.length ? `<ul class="pdf-list">${c.bullets.map(b => `<li>${formatPdfText(b, opts)}</li>`).join('')}</ul>` : ''}
        </div>
      `);
    }
  }

  return blocks;
}

function renderPreviewChunks(item, opts) {
  const chunks = [];
  chunks.push(`
    <div class="pdf-unit-head">
      <div class="pdf-unit-tag">${item.badge}</div>
      <h1 class="pdf-unit-title">${item.title}</h1>
      ${item.summary ? `<p class="pdf-unit-sub">${item.summary}</p>` : ''}
    </div>
  `);

  if (opts.outcomes && item.outcomes?.length) {
    chunks.push(`
      <div class="pdf-card">
        <div class="pdf-card-title">Learning Outcomes</div>
        <ul class="pdf-list">${item.outcomes.map(o => `<li>${formatPdfText(o, opts)}</li>`).join('')}</ul>
      </div>
    `);
  }

  if (opts.radar && item.radar?.length) {
    chunks.push(`
      <div class="pdf-card pdf-card-accent">
        <div class="pdf-card-title">Exam Radar</div>
        <ul class="pdf-list">${item.radar.map(r => `<li>${formatPdfText(r, opts)}</li>`).join('')}</ul>
      </div>
    `);
  }

  for (const sec of item.sections || []) {
    const { figsHtml, tableHtmlList, pearlHtml } = renderSectionParts(sec, opts);
    const secHeadHtml = `
      <div class="pdf-sec-head">
        <h2>${sec.title}</h2>
        ${opts.refs && sec.cite ? `<span class="pdf-cite">${sec.cite}</span>` : ''}
      </div>
      ${sec.intro ? `<p class="pdf-para pdf-para-muted">${formatPdfText(sec.intro, opts, false)}</p>` : ''}
      ${sec.roots ? `<p class=\"pdf-para pdf-para-muted\" style=\"font-size:.92em\">${sec.roots}</p>` : ''}
      ${sec.text ? `<p class="pdf-para">${formatPdfText(sec.text, opts)}</p>` : ''}
      ${sec.subtext ? `<p class="pdf-para pdf-para-muted"><strong>Mechanism:</strong> ${formatPdfText(sec.subtext, opts)}</p>` : ''}
    `;
    const parts = [];
    if (sec.bullets?.length) {
      for (const s of bulletSlices(sec, 3)) parts.push(bulletsHtml(s, opts));
    }
    for (const t of tableHtmlList) parts.push(t);
    if (figsHtml) parts.push(figsHtml);
    if (pearlHtml) parts.push(pearlHtml);

    if (!parts.length) {
      chunks.push(`<div class="pdf-section">${secHeadHtml}</div>`);
    } else {
      parts.forEach((p, idx) => {
        const cls = idx === 0 ? 'pdf-section pdf-sec-slice' : 'pdf-section pdf-sec-slice pdf-sec-cont';
        chunks.push(`<div class="${cls}">${idx === 0 ? secHeadHtml : ''}${p}</div>`);
      });
    }
  }

  if (opts.figures && item.diagrams?.length) {
    for (const d of item.diagrams) {
      if (!d.svg) continue;
      chunks.push(`
        <div class="pdf-section">
          <div class="pdf-sec-head"><h2>${d.title}</h2></div>
          <div class="pdf-svg-wrap">${d.svg}</div>
        </div>
      `);
    }
  }

  if (opts.pearls && item.callouts?.length) {
    for (const c of item.callouts) {
      if (c.kind === 'trap' && !opts.radar) continue;
      chunks.push(`
        <div class="pdf-card ${c.kind === 'trap' ? 'pdf-card-warn' : 'pdf-card-pearl'}">
          <div class="pdf-card-title">${c.title}</div>
          ${c.body ? `<p class="pdf-para" style="margin:0">${formatPdfText(c.body, opts)}</p>` : ''}
          ${c.bullets?.length ? `<ul class="pdf-list">${c.bullets.map(b => `<li>${formatPdfText(b, opts)}</li>`).join('')}</ul>` : ''}
        </div>
      `);
    }
  }

  return chunks;
}

// Page size, header and page numbers
function getPageCss(opts) {
  const size = opts.paper === 'Letter' ? 'letter' : 'A4';
  let pageNumRule = 'content: none;';
  if (opts.showPageNumbers) {
    if (opts.pageNumFormat === '1 / N') pageNumRule = 'content: counter(page) " / " counter(pages);';
    else if (opts.pageNumFormat === '1') pageNumRule = 'content: counter(page);';
    else pageNumRule = 'content: "Page " counter(page) " of " counter(pages);';
  }

  const posBox = opts.pageNumPos === 'top-right'
    ? '@top-right'
    : opts.pageNumPos === 'bottom-center'
      ? '@bottom-center'
      : '@bottom-right';

  const headerBox = opts.runningHeader
    ? `@top-left { content: "${(opts.filename || 'Study Notes').replace(/"/g, '\\"')}"; font-family: -apple-system, BlinkMacSystemFont, sans-serif; font-size: 7.5pt; color: #64748b; }`
    : '';

  return `
    @page {
      size: ${size};
      margin: 15mm 13mm 16mm 13mm;
      ${headerBox}
      ${posBox} { ${pageNumRule} font-family: ui-monospace, Menlo, monospace; font-size: 8pt; color: #475569; }
    }
  `;
}

function getPrintCss(opts) {
  const fontSize = opts.density === 'compact' ? '9.2pt' : opts.density === 'spacious' ? '10.6pt' : '9.8pt';
  const pad = opts.density === 'compact' ? '8px 11px' : opts.density === 'spacious' ? '14px 16px' : '10px 13px';
  const gap = opts.density === 'compact' ? '8px' : opts.density === 'spacious' ? '14px' : '11px';

  return `
    * { box-sizing: border-box; box-shadow: none !important; text-shadow: none !important; }
    :host, body {
      display: block;
      margin: 0;
      font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      font-size: ${fontSize};
      line-height: 1.5;
      color: #0f172a;
      background: #ffffff;
    }
    .pdf-doc { display: block; }
    .pdf-doc > * { margin-bottom: ${gap}; }
    .pdf-doc > *:last-child { margin-bottom: 0; }
    .pdf-unit-head { border-bottom: 1.5px solid #0f172a; padding-bottom: 8px; margin-bottom: ${gap}; break-inside: avoid; page-break-inside: avoid; }
    .pdf-unit-tag { font-family: ui-monospace, Menlo, monospace; font-size: 7.5pt; font-weight: 700; color: #145e6e; text-transform: uppercase; letter-spacing: .04em; }
    .pdf-unit-title { font-family: 'Newsreader', Georgia, serif; font-size: 16pt; margin: 3px 0 3px; color: #0f172a; line-height: 1.2; }
    .pdf-unit-sub { margin: 0; font-size: 9pt; color: #475569; }
    .pdf-card, .pdf-section {
      border: 1px solid #d5dde5;
      border-radius: 6px;
      padding: ${pad};
      background: #ffffff;
    }
    .pdf-card { break-inside: avoid; page-break-inside: avoid; }
    .pdf-section { break-inside: auto; page-break-inside: auto; }
    .pdf-card-accent { border-left: 3px solid #145e6e; }
    .pdf-card-warn { border-left: 3px solid #b42318; background: #fffbfa; }
    .pdf-card-pearl { border-left: 3px solid #9a6316; background: #fffdf8; }
    .pdf-card-title { font-size: 8pt; font-weight: 700; text-transform: uppercase; letter-spacing: .04em; color: #145e6e; margin-bottom: 5px; break-after: avoid; page-break-after: avoid; }
    .pdf-sub { margin: 8px 0 3px; font-size: 10.5pt; font-weight: 600; break-after: avoid; page-break-after: avoid; }
    .pdf-sec-head { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; margin-bottom: 6px; break-after: avoid; page-break-after: avoid; break-inside: avoid; }
    .pdf-sec-head h2 { font-family: 'Newsreader', Georgia, serif; font-size: 11.5pt; margin: 0; color: #0f172a; }
    .pdf-cite { font-family: ui-monospace, Menlo, monospace; font-size: 7.5pt; color: #64748b; white-space: nowrap; }
    .pdf-list { margin: 0; padding-left: 16px; }
    .note-subs { margin: 2px 0 0; padding-left: 15px; list-style: circle; }
    .pdf-list .note-subs li { margin-bottom: 2px; }
    .pdf-list li { margin-bottom: 4px; break-inside: avoid; page-break-inside: avoid; }
    .pdf-para { margin: 0 0 6px; }
    .pdf-para-muted { color: #334155; }
    .pdf-key { font-weight: 700; color: #0d424e; background: #eaf4f6; padding: 0 3px; border-radius: 2px; }
    .pdf-list li > :is(strong, .pdf-key):not(:first-child), td :is(strong, .pdf-key) { font-weight: 400; color: inherit; background: none; padding: 0; }
    .pdf-list li > :is(strong, .pdf-key):first-child, .pdf-list li > :first-child :is(strong, .pdf-key) { font-weight: 700; color: #0e5a6a; background: none; padding: 0; }
    .pdf-blank { display: inline-block; min-width: 64px; border-bottom: 1px solid #334155; color: transparent; }
    .cite-tag { font-family: ui-monospace, Menlo, monospace; font-size: 7pt; color: #64748b; background: #f1f5f9; border: 1px solid #e2e8f0; border-radius: 3px; padding: 0 4px; }
    .flow-arrow { color: #145e6e; font-weight: 700; }
    .lead-key { color: #0e5a6a; font-weight: 700; }
    .lead-sep { color: #64748b; }
    .pdf-table { width: 100%; border-collapse: collapse; margin-top: 7px; font-size: 8.5pt; }
    .pdf-table thead { break-after: avoid; page-break-after: avoid; }
    .pdf-table tr { break-inside: avoid; page-break-inside: avoid; }
    .pdf-table th, .pdf-table td { text-align: left; padding: 5px 7px; border-bottom: 1px solid #e2e8f0; }
    .pdf-table th { background: #f8fafc; color: #334155; font-weight: 700; }
    .pdf-fig-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 8px; margin-top: 8px; }
    .pdf-fig { margin: 0; border: 1px solid #e2e8f0; border-radius: 5px; padding: 6px; background: #ffffff; break-inside: avoid; page-break-inside: avoid; }
    .pdf-fig img { width: 100%; max-height: 180px; object-fit: contain; display: block; border-radius: 3px; }
    .pdf-fig figcaption { font-size: 7.5pt; color: #475569; margin-top: 4px; text-align: center; }
    .pdf-pearl { margin-top: 7px; padding: 6px 9px; border-left: 2.5px solid #9a6316; background: #fffdf8; font-size: 8.5pt; break-inside: avoid; page-break-inside: avoid; }
    .pdf-svg-wrap { overflow: hidden; break-inside: avoid; page-break-inside: avoid; }
    .pdf-svg-wrap svg { max-width: 100%; height: auto; display: block; }
    .pdf-unit-break { page-break-before: always; break-before: page; }
  `;
}

const docHtml = (items, opts) => items.map((item, idx) => `<section class="${idx > 0 ? 'pdf-unit-break' : ''} pdf-doc">${renderItemBlocks(item, opts).join('')}</section>`).join('');

const defaults = () => ({
  outcomes: true, radar: true, figures: true, tables: true, pearls: true, refs: true, keyTerms: 'highlight', paper: 'A4', density: 'standard',
  showPageNumbers: true, pageNumFormat: 'Page {n} of {total}', pageNumPos: 'bottom-right', runningHeader: true
});

// Used by scripts/build-pdfs.mjs to make the ready-made files in each course's pdf folder
export let lastExport = null;
export function buildPdfPage(items, filename) {
  const opts = { ...defaults(), filename };
  return `<!doctype html><html><head><meta charset="utf-8"><title>${filename}</title><style>${getPageCss(opts)}${getPrintCss(opts)}</style></head><body>${docHtml(items, opts)}</body></html>`;
}

export function openPdfExportModal({ courseCode, items, currentId }) {
  lastExport = { courseCode, items };
  document.querySelector('#med-pdf-modal')?.remove();

  const prevDocTitle = document.title;

  const curItem = items.find(i => i.id === currentId) || items[0];
  let userEditedName = false;
  const opts = {
    scope: 'current',
    selectedIds: new Set([curItem.id]),
    filename: `${courseCode} ${curItem.badge} Study Notes`.replace(/\s+/g, ' ').trim(),
    ...defaults()
  };

  const getSafeTitle = () => {
    const raw = (opts.filename || `${courseCode} Study Notes`).replace(/[\\/:*?"<>|]/g, '-').replace(/\s+/g, ' ').trim();
    return raw || `${courseCode} Study Notes`;
  };
  const syncDocTitle = () => {
    document.title = getSafeTitle();
  };
  syncDocTitle();

  const modal = document.createElement('div');
  modal.id = 'med-pdf-modal';
  modal.className = 'pdf-modal-backdrop';
  modal.innerHTML = `
    <div class="pdf-modal" role="dialog" aria-label="Save as PDF">
      <div class="pdf-modal-head">
        <div>
          <strong style="font-size:1rem">Save as PDF</strong>
          <span class="mono" style="font-size:.74rem;color:var(--ink-muted);margin-left:8px" id="pdf-page-count">1 page</span>
        </div>
        <div style="display:flex;gap:8px;align-items:center">
          <button class="btn btn-sm btn-secondary" id="pdf-close-btn">Cancel</button>
          <button class="btn btn-sm btn-secondary" id="pdf-print-btn">Print</button>
          <a class="btn btn-sm btn-primary" id="pdf-save-btn">Download</a>
        </div>
      </div>
      <div class="pdf-modal-body">
        <aside class="pdf-controls">
          <p class="pdf-hint" id="pdf-hint"></p>
          <label class="pdf-field">
            <span>File Name</span>
            <input type="text" id="pdf-filename" value="${opts.filename}" />
          </label>

          <div class="pdf-field">
            <span>Chapters</span>
            <div class="pdf-seg">
              <button type="button" class="is-active" data-scope="current">Current Only</button>
              <button type="button" data-scope="all">All (${items.length})</button>
              <button type="button" data-scope="custom">Custom</button>
            </div>
            <div id="pdf-chapter-list" class="pdf-chapter-list hidden">
              ${items.map(i => `
                <label class="pdf-check-row">
                  <input type="checkbox" value="${i.id}" ${opts.selectedIds.has(i.id) ? 'checked' : ''} />
                  <span>${i.badge} · ${i.title}</span>
                </label>
              `).join('')}
            </div>
          </div>

          <div class="pdf-field">
            <span>Include Sections</span>
            <div class="pdf-checks-grid">
              <label class="pdf-check-row"><input type="checkbox" data-opt="outcomes" checked /> Outcomes</label>
              <label class="pdf-check-row"><input type="checkbox" data-opt="radar" checked /> Exam Radar</label>
              <label class="pdf-check-row"><input type="checkbox" data-opt="figures" checked /> Figures</label>
              <label class="pdf-check-row"><input type="checkbox" data-opt="tables" checked /> Tables</label>
              <label class="pdf-check-row"><input type="checkbox" data-opt="pearls" checked /> Tips & Pearls</label>
              <label class="pdf-check-row"><input type="checkbox" data-opt="refs" checked /> Page Refs</label>
            </div>
          </div>

          <div class="pdf-field-row">
            <label class="pdf-field" style="flex:1">
              <span>Paper</span>
              <select id="pdf-paper">
                <option value="A4" selected>A4</option>
                <option value="Letter">US Letter</option>
              </select>
            </label>
            <label class="pdf-field" style="flex:1">
              <span>Density</span>
              <select id="pdf-density">
                <option value="compact">Compact</option>
                <option value="standard" selected>Standard</option>
                <option value="spacious">Spacious</option>
              </select>
            </label>
          </div>

          <label class="pdf-field">
            <span>Key Terms Style</span>
            <select id="pdf-keyterms">
              <option value="highlight" selected>Highlighted</option>
              <option value="plain">Bold Plain Text</option>
              <option value="blank">Blank Recall Lines</option>
            </select>
          </label>

          <div class="pdf-field">
            <label class="pdf-check-row" style="justify-content:space-between">
              <span>Page Numbers</span>
              <input type="checkbox" id="pdf-pagenum-on" checked />
            </label>
            <div class="pdf-field-row" id="pdf-pagenum-opts" style="margin-top:6px">
              <select id="pdf-pagenum-fmt" style="flex:1">
                <option value="Page {n} of {total}" selected>Page 1 of N</option>
                <option value="1 / N">1 / N</option>
                <option value="1">1</option>
              </select>
              <select id="pdf-pagenum-pos" style="flex:1">
                <option value="bottom-right" selected>Bottom Right</option>
                <option value="bottom-center">Bottom Center</option>
                <option value="top-right">Top Right</option>
              </select>
            </div>
          </div>

          <label class="pdf-check-row" style="justify-content:space-between">
            <span>Running Header</span>
            <input type="checkbox" id="pdf-header-on" checked />
          </label>
        </aside>

        <main class="pdf-preview-pane" id="pdf-preview-pane"></main>
      </div>
    </div>
  `;

  document.body.appendChild(modal);
  const previewPane = modal.querySelector('#pdf-preview-pane');
  const countEl = modal.querySelector('#pdf-page-count');
  const nameInput = modal.querySelector('#pdf-filename');
  const chListEl = modal.querySelector('#pdf-chapter-list');

  function formatPageNumText(n, total) {
    if (!opts.showPageNumbers) return '';
    if (opts.pageNumFormat === '1 / N') return `${n} / ${total}`;
    if (opts.pageNumFormat === '1') return `${n}`;
    return `Page ${n} of ${total}`;
  }

  function getActiveItems() {
    if (opts.scope === 'current') return [curItem];
    if (opts.scope === 'all') return items;
    const chosen = items.filter(i => opts.selectedIds.has(i.id));
    return chosen.length ? chosen : [curItem];
  }

  // The ready-made file matches the standard settings. Anything else goes through the print window.
  const saveBtn = modal.querySelector('#pdf-save-btn');
  function syncSave() {
    const std = Object.entries(defaults()).every(([k, v]) => opts[k] === v);
    const only = opts.scope === 'current' || (opts.scope === 'custom' && getActiveItems().length === 1);
    const ready = std && (only || opts.scope === 'all');
    saveBtn.hidden = !ready;
    saveBtn.href = new URL(`pdf/${opts.scope === 'all' ? 'all' : getActiveItems()[0].id}.pdf`, location.href.split('#')[0]).href;
    saveBtn.download = `${getSafeTitle()}.pdf`;
    modal.querySelector('#pdf-print-btn').className = `btn btn-sm ${ready ? 'btn-secondary' : 'btn-primary'}`;
    modal.querySelector('#pdf-hint').textContent = ready ? 'Download saves a ready-made PDF. Change a setting below to print your own version.' : 'These settings need the print window. Press Print, then choose Save as PDF.';
  }

  function renderLivePreview() {
    const activeItems = getActiveItems();
    syncSave();
    const isLetter = opts.paper === 'Letter';
    const pageW = isLetter ? 680 : 660;
    const pageH = isLetter ? 880 : 933;
    const innerH = pageH - 84;

    const measurer = document.createElement('div');
    measurer.className = `pdf-doc-surface pdf-density-${opts.density}`;
    measurer.style.cssText = `position:fixed;left:-9999px;top:0;width:${pageW - 64}px;visibility:hidden;pointer-events:none;`;
    document.body.appendChild(measurer);

    const pages = [[]];
    let curH = 0;

    activeItems.forEach((item, idx) => {
      if (idx > 0 && pages[pages.length - 1].length > 0) {
        pages.push([]);
        curH = 0;
      }
      const blocks = renderPreviewChunks(item, opts);
      for (const bHtml of blocks) {
        measurer.innerHTML = bHtml;
        const h = measurer.firstElementChild?.getBoundingClientRect().height || 40;
        if (curH > 0 && curH + h + 10 > innerH) {
          pages.push([bHtml]);
          curH = h;
        } else {
          pages[pages.length - 1].push(bHtml);
          curH += h + 10;
        }
      }
    });
    measurer.remove();

    const total = pages.length;
    countEl.textContent = `${total} ${total === 1 ? 'page' : 'pages'}`;

    previewPane.innerHTML = pages.map((pBlocks, idx) => {
      const n = idx + 1;
      const numTxt = formatPageNumText(n, total);
      const topRightNum = opts.showPageNumbers && opts.pageNumPos === 'top-right' ? numTxt : '';
      const botRightNum = opts.showPageNumbers && opts.pageNumPos === 'bottom-right' ? numTxt : '';
      const botCenterNum = opts.showPageNumbers && opts.pageNumPos === 'bottom-center' ? numTxt : '';
      return `
        <div class="pdf-sheet pdf-density-${opts.density}" style="width:${pageW}px;min-height:${pageH}px">
          <div class="pdf-sheet-head">
            <span>${opts.runningHeader ? opts.filename : ''}</span>
            <span>${topRightNum}</span>
          </div>
          <div class="pdf-sheet-content">${pBlocks.join('')}</div>
          <div class="pdf-sheet-foot">
            <span></span>
            <span>${botCenterNum}</span>
            <span>${botRightNum}</span>
          </div>
        </div>
      `;
    }).join('');
  }

  // Print from this page, in the same tap, because phones and some browsers ignore printing from a hidden frame
  function printPdf() {
    document.querySelector('#pdf-print-root')?.remove();
    document.querySelector('#pdf-print-style')?.remove();
    syncDocTitle();
    const root = document.createElement('div');
    root.id = 'pdf-print-root';
    root.attachShadow({ mode: 'open' }).innerHTML = `<style>${getPrintCss(opts)}</style>${docHtml(getActiveItems(), opts)}`;
    const style = document.createElement('style');
    style.id = 'pdf-print-style';
    style.textContent = `${getPageCss(opts)} @media screen { #pdf-print-root { display: none; } } @media print { html, body { background: #fff !important; height: auto !important; overflow: visible !important; } body > *:not(#pdf-print-root) { display: none !important; } }`;
    document.head.append(style);
    document.body.append(root);
    window.print();
  }

  // Event bindings
  nameInput.addEventListener('input', () => {
    userEditedName = true;
    opts.filename = nameInput.value;
    syncDocTitle();
    renderLivePreview();
  });

  modal.querySelectorAll('[data-scope]').forEach(btn => btn.addEventListener('click', () => {
    opts.scope = btn.dataset.scope;
    modal.querySelectorAll('[data-scope]').forEach(b => b.classList.toggle('is-active', b === btn));
    chListEl.classList.toggle('hidden', opts.scope !== 'custom');
    if (!userEditedName) {
      opts.filename = opts.scope === 'current'
        ? `${courseCode} ${curItem.badge} Study Notes`.replace(/\s+/g, ' ').trim()
        : `${courseCode} Study Notes`;
      nameInput.value = opts.filename;
      syncDocTitle();
    }
    renderLivePreview();
  }));

  chListEl.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.addEventListener('change', () => {
    if (cb.checked) opts.selectedIds.add(cb.value);
    else opts.selectedIds.delete(cb.value);
    renderLivePreview();
  }));

  modal.querySelectorAll('[data-opt]').forEach(cb => cb.addEventListener('change', () => {
    opts[cb.dataset.opt] = cb.checked;
    renderLivePreview();
  }));

  modal.querySelector('#pdf-paper').addEventListener('change', e => { opts.paper = e.target.value; renderLivePreview(); });
  modal.querySelector('#pdf-density').addEventListener('change', e => { opts.density = e.target.value; renderLivePreview(); });
  modal.querySelector('#pdf-keyterms').addEventListener('change', e => { opts.keyTerms = e.target.value; renderLivePreview(); });

  const pgOn = modal.querySelector('#pdf-pagenum-on');
  const pgOpts = modal.querySelector('#pdf-pagenum-opts');
  pgOn.addEventListener('change', () => {
    opts.showPageNumbers = pgOn.checked;
    pgOpts.style.opacity = opts.showPageNumbers ? '1' : '0.45';
    renderLivePreview();
  });
  modal.querySelector('#pdf-pagenum-fmt').addEventListener('change', e => { opts.pageNumFormat = e.target.value; renderLivePreview(); });
  modal.querySelector('#pdf-pagenum-pos').addEventListener('change', e => { opts.pageNumPos = e.target.value; renderLivePreview(); });
  modal.querySelector('#pdf-header-on').addEventListener('change', e => { opts.runningHeader = e.target.checked; renderLivePreview(); });

  const closeModal = () => {
    document.querySelector('#pdf-print-root')?.remove();
    document.querySelector('#pdf-print-style')?.remove();
    document.title = prevDocTitle;
    modal.remove();
    window.removeEventListener('keydown', onEsc, true);
  };
  function onEsc(e) {
    if (e.key === 'Escape') { e.preventDefault(); closeModal(); }
  }
  window.addEventListener('keydown', onEsc, true);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  modal.querySelector('#pdf-close-btn').addEventListener('click', closeModal);
  modal.querySelector('#pdf-print-btn').addEventListener('click', printPdf);

  renderLivePreview();
}
