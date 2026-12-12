/* Study Sheets Renderer: Exam Radar, Cloze Blur, Anatomical Visual Gallery, Dual-Coding SVG Schematics, Interactive Learning Lab, Micro-Chunks */
window.MEDUStudy = (function () {
  let activeUnitId = '01';
  let lastRenderedUnitId = null;
  let blurOn = false;

  // High-yield anatomical graphics extracted directly from MEDU1110 slides & course atlas
  const UNIT_FIGURES = {
    '00': [
      { src: '/medu1110/assets/figures/u00_planes.jpg', title: 'Orthogonal Anatomical Planes (Fig. 1.11)', caption: 'Frontal/coronal, midsagittal, and transverse sections in standard anatomical position', slide: 1 }
    ],
    '01': [
      { src: '/medu1110/assets/figures/u01_p15.jpg', title: 'Trachea, Carina & Main Bronchi', caption: 'Right main bronchus is shorter, wider & more vertical (foreign body aspiration)', slide: 15 },
      { src: '/medu1110/assets/figures/u01_p21.jpg', title: 'Pleural Cavity & Costodiaphragmatic Recess', caption: 'Lung apex above medial clavicle + dependent recess where hemothorax pools', slide: 21 }
    ],
    '02': [
      { src: '/medu1110/assets/figures/u02_p14.jpg', title: 'Heart Valve Auscultation Landmarks', caption: 'Aortic (2R), Pulmonary (2L), Tricuspid (4–5L) & Mitral (5L MCL)', slide: 14 },
      { src: '/medu1110/assets/figures/u02_p22.jpg', title: 'Coronary Circulation & Venous Drainage', caption: 'Ascending aorta coronary origins and posterior coronary sinus into RA', slide: 22 }
    ],
    '03': [
      { src: '/medu1110/assets/figures/u03_p03.jpg', title: 'Thoracic Duct vs. Right Lymphatic Duct', caption: 'Asymmetric 3/4 vs. 1/4 drainage territories & cisterna chyli (L1–L2)', slide: 3 },
      { src: '/medu1110/assets/figures/u03_p05.jpg', title: 'Lymph Node Micro-Architecture', caption: 'Multiple convex afferents, outer B-cell follicles, paracortex T-cell zone & hilum', slide: 5 }
    ],
    '04': [
      { src: '/medu1110/assets/figures/u04_p21.jpg', title: 'Spinal Cord Ascending & Descending Tracts', caption: 'Dorsal columns (DC-ML), anterolateral spinothalamic tract & corticospinal tracts', slide: 21 },
      { src: '/medu1110/assets/figures/u04_p33.jpg', title: 'Cerebrospinal Fluid (CSF) Circulation', caption: 'Choroid plexus production → ventricles → subarachnoid space → arachnoid granulations', slide: 33 }
    ],
    '05': [
      { src: '/medu1110/assets/figures/u05_p11.jpg', title: 'Long Bone Architecture & Epiphyseal Plate', caption: 'Diaphysis, epiphyses, epiphyseal growth plate & medullary cavity', slide: 11 },
      { src: '/medu1110/assets/figures/u05_p23.jpg', title: 'Typical Synovial Joint Anatomy', caption: 'Articular hyaline cartilage, joint cavity, synovial membrane & fibrous capsule', slide: 23 }
    ],
    '06': [
      { src: '/medu1110/assets/figures/u06_p31.jpg', title: 'Liver Dual Blood Supply (75% / 25%)', caption: 'Hepatic portal vein + hepatic artery proper → sinusoids → hepatic veins → IVC', slide: 31 },
      { src: '/medu1110/assets/figures/u06_p33.jpg', title: 'Hepatic Portal System & Portosystemic Shunts', caption: 'Esophageal, paraumbilical (caput medusae) & rectal collateral anastomoses', slide: 33 }
    ],
    '07': [
      { src: '/medu1110/assets/figures/u07_p11.jpg', title: 'Renal & Gonadal Venous Asymmetry', caption: 'Left gonadal vein enters left renal vein at 90° → left-sided varicocele', slide: 11 },
      { src: '/medu1110/assets/figures/u07_p24.jpg', title: 'Pelvic Peritoneal Pouches (Male vs. Female)', caption: 'Rectovesical pouch vs. vesicouterine & rectouterine (Douglas) pouches', slide: 24 }
    ]
  };

  // Per-unit interactive Learning Lab state (preserved across clicks, zero full-page refresh)
  const labStateByUnit = {};

  function getLabState(unitId, toolData) {
    if (!labStateByUnit[unitId]) {
      labStateByUnit[unitId] = {
        tab: 'diagram', // 'diagram' | 'matrix' | 'lesions' | 'vault'
        // Diagram Pin-Drop Lab
        diagMode: 'explore', // 'explore' | 'quiz'
        selectedPinId: toolData && toolData.diagram && toolData.diagram.pins[0] ? toolData.diagram.pins[0].id : null,
        quizOrder: [],
        quizIdx: 0,
        quizSolved: {},
        quizWrongId: null,
        quizMistakes: 0,
        quizDone: false,
        quizXpAwarded: false,
        // Confusion-Buster Matrix
        matrixMode: 'table', // 'table' | 'sort'
        maskedCells: {},
        allMasked: false,
        sortOrder: [],
        sortIdx: 0,
        sortAnswered: null, // { chosenCol, isCorrect }
        sortScore: 0,
        sortDone: false,
        sortXpAwarded: false,
        // Clinical Lesion Simulator
        lesionIdx: 0,
        revealedSteps: 1
      };
    }
    return labStateByUnit[unitId];
  }

  function shuffleIds(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function formatCloze(text) {
    return String(text || '').replace(/\{\{([^}]+)\}\}/g, '<span class="cloze-term" tabindex="0" role="button" title="Click to reveal">$1</span>');
  }

  function escHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function startPinQuiz(ls, pins) {
    ls.diagMode = 'quiz';
    ls.quizOrder = shuffleIds(pins.map(p => p.id));
    ls.quizIdx = 0;
    ls.quizSolved = {};
    ls.quizWrongId = null;
    ls.quizMistakes = 0;
    ls.quizDone = false;
  }

  function startSortChallenge(ls, clues) {
    ls.sortOrder = shuffleIds(clues.map((_, i) => i));
    ls.sortIdx = 0;
    ls.sortAnswered = null;
    ls.sortScore = 0;
    ls.sortDone = false;
  }

  function openFigureLightbox(fig, unitId) {
    const existing = document.getElementById('fig-lightbox');
    if (existing) existing.remove();
    const wrap = document.createElement('div');
    wrap.id = 'fig-lightbox';
    wrap.className = 'fig-lightbox-backdrop';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.innerHTML = `
      <div class="fig-lightbox-dialog">
        <div class="fig-lightbox-head">
          <div>
            <strong style="font-size:0.96rem;">${escHtml(fig.title)}</strong>
            <div class="muted" style="font-size:0.78rem;">${escHtml(fig.caption)}</div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <button type="button" class="btn btn-sm btn-secondary" id="fig-open-slide">Slide p.${fig.slide}</button>
            <button type="button" class="btn btn-sm btn-secondary" id="fig-close-btn">Close</button>
          </div>
        </div>
        <div class="fig-lightbox-body">
          <img src="${escHtml(fig.src)}" alt="${escHtml(fig.title)}" />
        </div>
      </div>
    `;
    const close = () => {
      wrap.remove();
      document.removeEventListener('keydown', onKey);
    };
    const onKey = e => { if (e.key === 'Escape') close(); };
    wrap.addEventListener('click', e => { if (e.target === wrap) close(); });
    wrap.querySelector('#fig-close-btn').addEventListener('click', close);
    wrap.querySelector('#fig-open-slide').addEventListener('click', () => {
      close();
      if (window.MEDUApp && window.MEDUApp.openSlide) window.MEDUApp.openSlide(unitId, fig.slide);
    });
    document.addEventListener('keydown', onKey);
    document.body.appendChild(wrap);
  }

  function renderDiagramTool(unitId, toolData, ls) {
    const d = toolData.diagram;
    if (!d) return '';
    const pins = d.pins || [];
    const targetPinId = ls.diagMode === 'quiz' && !ls.quizDone ? ls.quizOrder[ls.quizIdx] : null;
    const targetPin = targetPinId ? pins.find(p => p.id === targetPinId) : null;
    const selectedPin = pins.find(p => p.id === ls.selectedPinId) || pins[0];
    const wrongPin = ls.quizWrongId ? pins.find(p => p.id === ls.quizWrongId) : null;
    const solvedCount = Object.keys(ls.quizSolved).length;

    const pinsSvg = pins.map((pin, i) => {
      const isSolved = ls.diagMode === 'quiz' && !!ls.quizSolved[pin.id];
      const isSelected = ls.diagMode === 'explore' && selectedPin && selectedPin.id === pin.id;
      const isWrong = ls.diagMode === 'quiz' && ls.quizWrongId === pin.id;
      const cls = [
        'diag-pin',
        isSelected ? 'is-selected' : '',
        isSolved ? 'is-solved' : '',
        isWrong ? 'is-wrong' : ''
      ].filter(Boolean).join(' ');
      const glyph = isSolved ? '✓' : String(i + 1);
      return `
        <g class="${cls}" data-pin-id="${pin.id}" tabindex="0" role="button" aria-label="Pin ${i + 1}${ls.diagMode === 'explore' ? ': ' + escHtml(pin.label) : ''}">
          <circle cx="${pin.x}" cy="${pin.y}" r="18" class="diag-pin-hit"/>
          <circle cx="${pin.x}" cy="${pin.y}" r="13" class="diag-pin-halo"/>
          <circle cx="${pin.x}" cy="${pin.y}" r="10.5" class="diag-pin-dot"/>
          <text x="${pin.x}" y="${pin.y + 3.8}" text-anchor="middle" class="diag-pin-num">${glyph}</text>
        </g>
      `;
    }).join('');

    let bannerHtml = '';
    if (ls.diagMode === 'quiz') {
      if (ls.quizDone) {
        bannerHtml = `
          <div class="tool-quiz-banner is-complete">
            <div>
              <strong>All ${pins.length} landmarks pinned!</strong>
              <span class="muted">Mistakes: ${ls.quizMistakes} · ${ls.quizXpAwarded ? '+15 XP earned' : 'Completed'}</span>
            </div>
            <button type="button" class="btn btn-sm btn-secondary" data-diag-action="restart-quiz">Replay Quiz</button>
          </div>
        `;
      } else if (targetPin) {
        bannerHtml = `
          <div class="tool-quiz-banner">
            <div>
              <span class="tool-kicker">Find Landmark ${solvedCount + 1}/${pins.length}</span>
              <strong class="tool-quiz-target">${escHtml(targetPin.label)}</strong>
              ${wrongPin ? `<span class="tool-wrong-hint">That pin was ${escHtml(wrongPin.label)} — try another pin.</span>` : ''}
            </div>
            <button type="button" class="btn btn-sm btn-secondary" data-diag-action="restart-quiz">Reset</button>
          </div>
        `;
      }
    }

    let detailHtml = '';
    if (ls.diagMode === 'explore' && selectedPin) {
      const idx = pins.findIndex(p => p.id === selectedPin.id) + 1;
      detailHtml = `
        <div class="tool-detail-card">
          <div class="tool-detail-head">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span class="tool-pin-badge">#${idx}</span>
              <strong>${escHtml(selectedPin.label)}</strong>
            </div>
            <button type="button" class="slide-ref-btn" data-open-slide="${unitId}:${selectedPin.slide}">${escHtml(selectedPin.cite)} · Slide p.${selectedPin.slide}</button>
          </div>
          <p class="tool-detail-body">${escHtml(selectedPin.detail)}</p>
        </div>
      `;
    } else if (ls.diagMode === 'quiz' && solvedCount > 0) {
      const lastSolvedId = ls.quizOrder[Math.max(0, ls.quizIdx - (ls.quizDone ? 0 : 1))];
      const lastPin = pins.find(p => p.id === lastSolvedId);
      if (lastPin) {
        detailHtml = `
          <div class="tool-detail-card is-solved-note">
            <div class="tool-detail-head">
              <strong>✓ ${escHtml(lastPin.label)}</strong>
              <button type="button" class="slide-ref-btn" data-open-slide="${unitId}:${lastPin.slide}">${escHtml(lastPin.cite)} · Slide p.${lastPin.slide}</button>
            </div>
            <p class="tool-detail-body">${escHtml(lastPin.detail)}</p>
          </div>
        `;
      }
    }

    return `
      <div class="tool-pane-head">
        <div>
          <h4>${escHtml(d.title)}</h4>
          <p class="muted tool-pane-sub">${escHtml(d.subtitle)}</p>
        </div>
        <div class="tool-seg" role="group" aria-label="Diagram mode">
          <button type="button" class="tool-seg-btn ${ls.diagMode === 'explore' ? 'is-active' : ''}" data-diag-mode="explore">Explore Pins</button>
          <button type="button" class="tool-seg-btn ${ls.diagMode === 'quiz' ? 'is-active' : ''}" data-diag-mode="quiz">Pin-Drop Quiz</button>
        </div>
      </div>
      ${bannerHtml}
      <div class="diag-stage">
        <svg class="diag-svg" viewBox="0 0 640 270" role="img" aria-label="${escHtml(d.title)}">
          ${d.svgBody}
          ${pinsSvg}
        </svg>
      </div>
      ${detailHtml}
    `;
  }

  function renderMatrixTool(toolData, ls) {
    const m = toolData.matrix;
    if (!m) return '';
    const cols = m.columns || [];
    const rows = m.rows || [];
    const clues = m.sortClues || [];

    let bodyHtml = '';
    if (ls.matrixMode === 'table') {
      const rowsHtml = rows.map((r, rIdx) => `
        <tr>
          <th scope="row" class="matrix-feature-cell">${escHtml(r.feature)}</th>
          ${r.values.map((val, cIdx) => {
            const key = `${rIdx}_${cIdx}`;
            const isMasked = !!ls.maskedCells[key];
            return `
              <td>
                <button type="button" class="matrix-cell-btn ${isMasked ? 'is-masked' : ''}" data-matrix-cell="${key}" title="${isMasked ? 'Click to reveal' : 'Click to mask for self-test'}">
                  <span>${escHtml(val)}</span>
                </button>
              </td>
            `;
          }).join('')}
        </tr>
      `).join('');

      bodyHtml = `
        <div class="matrix-controls">
          <span class="muted" style="font-size:0.8rem;">Click any cell to hide/reveal it for rapid side-by-side recall.</span>
          <div style="display:flex;gap:6px;">
            <button type="button" class="btn btn-sm btn-secondary" data-matrix-action="mask-all">Mask All</button>
            <button type="button" class="btn btn-sm btn-secondary" data-matrix-action="reveal-all">Reveal All</button>
          </div>
        </div>
        <div class="table-wrap">
          <table class="atlas-table matrix-table">
            <thead>
              <tr>
                <th>Feature</th>
                ${cols.map(c => `<th>${escHtml(c)}</th>`).join('')}
              </tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
      `;
    } else {
      if (!ls.sortOrder.length && clues.length) {
        ls.sortOrder = shuffleIds(clues.map((_, i) => i));
      }
      if (ls.sortDone) {
        bodyHtml = `
          <div class="tool-quiz-banner is-complete">
            <div>
              <strong>Sort-It Complete: ${ls.sortScore}/${clues.length} correct on first try</strong>
              <span class="muted">${ls.sortXpAwarded ? '+10 XP earned' : 'Completed'}</span>
            </div>
            <button type="button" class="btn btn-sm btn-secondary" data-matrix-action="restart-sort">Retry Sort-It</button>
          </div>
        `;
      } else {
        const clueIndex = ls.sortOrder[ls.sortIdx] != null ? ls.sortOrder[ls.sortIdx] : 0;
        const clue = clues[clueIndex] || clues[0];
        const ans = ls.sortAnswered;
        bodyHtml = `
          <div class="sort-card">
            <div class="sort-meta">
              <span class="tool-kicker">Exam Clue ${ls.sortIdx + 1} of ${clues.length}</span>
              <span class="mono-cite">Score: ${ls.sortScore}/${clues.length}</span>
            </div>
            <p class="sort-clue">${escHtml(clue.clue)}</p>
            <div class="sort-choices">
              ${cols.map((c, idx) => {
                let cls = 'sort-choice-btn';
                if (ans) {
                  if (idx === clue.col) cls += ' is-correct';
                  else if (idx === ans.chosenCol && !ans.isCorrect) cls += ' is-wrong';
                }
                return `<button type="button" class="${cls}" data-sort-pick="${idx}" ${ans ? 'disabled' : ''}>${escHtml(c)}</button>`;
              }).join('')}
            </div>
            ${ans ? `
              <div class="sort-feedback ${ans.isCorrect ? 'is-correct' : 'is-wrong'}">
                <span>${ans.isCorrect ? 'Correct!' : `Belongs to: ${escHtml(cols[clue.col])}`}</span>
                <button type="button" class="btn btn-sm btn-primary" data-matrix-action="next-sort">${ls.sortIdx + 1 >= clues.length ? 'Finish' : 'Next Clue'}</button>
              </div>
            ` : ''}
          </div>
        `;
      }
    }

    return `
      <div class="tool-pane-head">
        <div>
          <h4>${escHtml(m.title)}</h4>
          <p class="muted tool-pane-sub">Lock in high-confusion exam distinctions with masked tables or rapid sorting.</p>
        </div>
        <div class="tool-seg" role="group" aria-label="Comparison trainer mode">
          <button type="button" class="tool-seg-btn ${ls.matrixMode === 'table' ? 'is-active' : ''}" data-matrix-mode="table">Compare Table</button>
          <button type="button" class="tool-seg-btn ${ls.matrixMode === 'sort' ? 'is-active' : ''}" data-matrix-mode="sort">Sort-It Challenge</button>
        </div>
      </div>
      ${bodyHtml}
    `;
  }

  function renderLesionsTool(unitId, toolData, ls) {
    const lesions = toolData.lesions || [];
    if (!lesions.length) return '';
    const idx = Math.min(ls.lesionIdx, lesions.length - 1);
    const cur = lesions[idx];
    const totalSteps = cur.steps.length;
    const shown = Math.min(Math.max(1, ls.revealedSteps), totalSteps);
    const allShown = shown >= totalSteps;

    const tabsHtml = lesions.map((l, i) => `
      <button type="button" class="lesion-pill ${i === idx ? 'is-active' : ''}" data-lesion-idx="${i}">
        ${escHtml(l.title)}
      </button>
    `).join('');

    const stepsHtml = cur.steps.map((step, i) => {
      const visible = i < shown;
      return `
        <li class="lesion-step ${visible ? 'is-revealed' : 'is-locked'}">
          <span class="lesion-step-num">${i + 1}</span>
          <span>${visible ? escHtml(step) : 'Hidden causal step — predict the consequence before revealing.'}</span>
        </li>
      `;
    }).join('');

    return `
      <div class="tool-pane-head">
        <div>
          <h4>Clinical Lesion &amp; Cause-Effect Simulator</h4>
          <p class="muted tool-pane-sub">Trace the anatomical domino chain step by step before checking the clinical outcome.</p>
        </div>
      </div>
      <div class="lesion-pills" role="tablist">${tabsHtml}</div>
      <div class="lesion-trigger">
        <span class="tool-kicker">Clinical Trigger</span>
        <strong>${escHtml(cur.trigger)}</strong>
      </div>
      <ol class="lesion-chain">${stepsHtml}</ol>
      <div class="lesion-actions">
        ${!allShown ? `
          <button type="button" class="btn btn-sm btn-primary" data-lesion-action="next">Reveal Step ${shown + 1}/${totalSteps}</button>
          <button type="button" class="btn btn-sm btn-secondary" data-lesion-action="all">Reveal Full Chain</button>
        ` : `
          <button type="button" class="btn btn-sm btn-secondary" data-lesion-action="reset">Hide &amp; Trace Again</button>
        `}
        <button type="button" class="slide-ref-btn" data-open-slide="${unitId}:${cur.slide}">${escHtml(cur.cite)} · Slide p.${cur.slide}</button>
      </div>
      ${allShown ? `
        <div class="lesion-outcome">
          <span class="tool-kicker">Exam / Clinical Outcome</span>
          <strong>${escHtml(cur.outcome)}</strong>
        </div>
      ` : ''}
    `;
  }

  function renderVaultTool(toolData) {
    const v = toolData.vault;
    if (!v) return '';
    const mnemonicsHtml = (v.mnemonics || []).map(item => `
      <li class="vault-item">
        <span class="vault-hook">${escHtml(item.hook)}</span>
        <span class="vault-meaning">${escHtml(item.meaning)}</span>
      </li>
    `).join('');

    const etymHtml = (v.etymology || []).map(item => `
      <li class="vault-item">
        <div class="vault-etym-head">
          <strong>${escHtml(item.term)}</strong>
          <span class="mono-cite">${escHtml(item.root)}</span>
        </div>
        <span class="vault-meaning">${escHtml(item.sense)}</span>
      </li>
    `).join('');

    const trapsHtml = (v.traps || []).map(t => `<li>${escHtml(t)}</li>`).join('');

    return `
      <div class="tool-pane-head">
        <div>
          <h4>Mnemonics, Root-Word &amp; CUHK Exam-Trap Vault</h4>
          <p class="muted tool-pane-sub">Fast memory hooks, Greek/Latin etymology, and classic past-paper distractors.</p>
        </div>
      </div>
      <div class="vault-grid">
        <div class="vault-card">
          <h5>Memory Hooks</h5>
          <ul class="vault-list">${mnemonicsHtml}</ul>
        </div>
        <div class="vault-card">
          <h5>Greek &amp; Latin Roots</h5>
          <ul class="vault-list">${etymHtml}</ul>
        </div>
      </div>
      <div class="vault-traps">
        <h5>CUHK Exam Traps to Watch</h5>
        <ul>${trapsHtml}</ul>
      </div>
    `;
  }

  function renderLearningLabHtml(unit) {
    const toolData = window.MEDU && window.MEDU.tools && window.MEDU.tools[unit.id];
    if (!toolData) return '';
    const ls = getLabState(unit.id, toolData);

    const tabs = [
      { id: 'diagram', label: 'Diagram Pin-Drop' },
      { id: 'matrix', label: 'Confusion-Buster' },
      { id: 'lesions', label: 'Lesion Simulator' },
      { id: 'vault', label: 'Mnemonics & Traps' }
    ];

    let paneHtml = '';
    if (ls.tab === 'diagram') paneHtml = renderDiagramTool(unit.id, toolData, ls);
    else if (ls.tab === 'matrix') paneHtml = renderMatrixTool(toolData, ls);
    else if (ls.tab === 'lesions') paneHtml = renderLesionsTool(unit.id, toolData, ls);
    else paneHtml = renderVaultTool(toolData);

    return `
      <div class="tools-lab-head">
        <div>
          <span class="tool-kicker">Unit ${unit.id} Interactive Lab</span>
          <h3>Active-Understanding Toolkit</h3>
        </div>
        <div class="tools-tabs" role="tablist" aria-label="Chapter Learning Tools">
          ${tabs.map(t => `
            <button type="button" role="tab" aria-selected="${ls.tab === t.id}" class="tool-tab ${ls.tab === t.id ? 'is-active' : ''}" data-tool-tab="${t.id}">
              ${t.label}
            </button>
          `).join('')}
        </div>
      </div>
      <div class="tools-lab-body">
        ${paneHtml}
      </div>
    `;
  }

  function mountLearningLab(labEl, unit) {
    const toolData = window.MEDU && window.MEDU.tools && window.MEDU.tools[unit.id];
    if (!labEl || !toolData) return;
    const ls = getLabState(unit.id, toolData);

    const redraw = () => {
      labEl.innerHTML = renderLearningLabHtml(unit);
      bindEvents();
    };

    const bindEvents = () => {
      labEl.querySelectorAll('[data-tool-tab]').forEach(btn => {
        btn.addEventListener('click', () => {
          ls.tab = btn.dataset.toolTab;
          redraw();
        });
      });

      // Slide jump buttons inside tools
      labEl.querySelectorAll('[data-open-slide]').forEach(btn => {
        btn.addEventListener('click', () => {
          const [uId, pg] = btn.dataset.openSlide.split(':');
          if (window.MEDUApp && window.MEDUApp.openSlide) window.MEDUApp.openSlide(uId, parseInt(pg, 10) || 1);
        });
      });

      // 1. Diagram Pin-Drop events
      labEl.querySelectorAll('[data-diag-mode]').forEach(btn => {
        btn.addEventListener('click', () => {
          const mode = btn.dataset.diagMode;
          if (mode === 'quiz' && (ls.diagMode !== 'quiz' || !ls.quizOrder.length)) {
            startPinQuiz(ls, toolData.diagram.pins);
          } else {
            ls.diagMode = mode;
            ls.quizWrongId = null;
          }
          redraw();
        });
      });

      labEl.querySelectorAll('[data-diag-action="restart-quiz"]').forEach(btn => {
        btn.addEventListener('click', () => {
          startPinQuiz(ls, toolData.diagram.pins);
          redraw();
        });
      });

      labEl.querySelectorAll('[data-pin-id]').forEach(pinEl => {
        const handlePin = () => {
          const pid = pinEl.dataset.pinId;
          if (ls.diagMode === 'explore') {
            ls.selectedPinId = pid;
            redraw();
            return;
          }
          if (ls.quizDone || ls.quizSolved[pid]) return;
          const targetId = ls.quizOrder[ls.quizIdx];
          if (pid === targetId) {
            ls.quizSolved[pid] = true;
            ls.quizWrongId = null;
            if (ls.quizIdx + 1 >= ls.quizOrder.length) {
              ls.quizDone = true;
              if (window.MEDUState) window.MEDUState.playTone('combo');
              if (!ls.quizXpAwarded && window.MEDUState) {
                ls.quizXpAwarded = true;
                window.MEDUState.awardXP(15);
                if (window.MEDUApp) window.MEDUApp.updateHud();
              }
            } else {
              ls.quizIdx += 1;
              if (window.MEDUState) window.MEDUState.playTone('correct');
            }
          } else {
            ls.quizWrongId = pid;
            ls.quizMistakes += 1;
            if (window.MEDUState) window.MEDUState.playTone('wrong');
          }
          redraw();
        };
        pinEl.addEventListener('click', handlePin);
        pinEl.addEventListener('keydown', e => {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handlePin(); }
        });
      });

      // 2. Confusion-Buster Matrix events
      labEl.querySelectorAll('[data-matrix-mode]').forEach(btn => {
        btn.addEventListener('click', () => {
          const nextMode = btn.dataset.matrixMode;
          if (nextMode === 'sort' && !ls.sortOrder.length) {
            startSortChallenge(ls, toolData.matrix.sortClues || []);
          }
          ls.matrixMode = nextMode;
          redraw();
        });
      });

      labEl.querySelectorAll('[data-matrix-cell]').forEach(btn => {
        btn.addEventListener('click', () => {
          const key = btn.dataset.matrixCell;
          ls.maskedCells[key] = !ls.maskedCells[key];
          redraw();
        });
      });

      labEl.querySelectorAll('[data-matrix-action]').forEach(btn => {
        btn.addEventListener('click', () => {
          const act = btn.dataset.matrixAction;
          const m = toolData.matrix;
          if (act === 'mask-all') {
            m.rows.forEach((r, rIdx) => r.values.forEach((_, cIdx) => { ls.maskedCells[`${rIdx}_${cIdx}`] = true; }));
            ls.allMasked = true;
          } else if (act === 'reveal-all') {
            ls.maskedCells = {};
            ls.allMasked = false;
          } else if (act === 'restart-sort') {
            startSortChallenge(ls, m.sortClues || []);
          } else if (act === 'next-sort') {
            if (ls.sortIdx + 1 >= m.sortClues.length) {
              ls.sortDone = true;
              if (window.MEDUState) window.MEDUState.playTone('combo');
              if (!ls.sortXpAwarded && window.MEDUState) {
                ls.sortXpAwarded = true;
                window.MEDUState.awardXP(10);
                if (window.MEDUApp) window.MEDUApp.updateHud();
              }
            } else {
              ls.sortIdx += 1;
              ls.sortAnswered = null;
            }
          }
          redraw();
        });
      });

      labEl.querySelectorAll('[data-sort-pick]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (ls.sortAnswered) return;
          const chosenCol = parseInt(btn.dataset.sortPick, 10);
          const clueIndex = ls.sortOrder[ls.sortIdx] != null ? ls.sortOrder[ls.sortIdx] : 0;
          const clue = toolData.matrix.sortClues[clueIndex];
          const isCorrect = chosenCol === clue.col;
          ls.sortAnswered = { chosenCol, isCorrect };
          if (isCorrect) {
            ls.sortScore += 1;
            if (window.MEDUState) window.MEDUState.playTone('correct');
          } else {
            if (window.MEDUState) window.MEDUState.playTone('wrong');
          }
          redraw();
        });
      });

      // 3. Clinical Lesion Simulator events
      labEl.querySelectorAll('[data-lesion-idx]').forEach(btn => {
        btn.addEventListener('click', () => {
          ls.lesionIdx = parseInt(btn.dataset.lesionIdx, 10) || 0;
          ls.revealedSteps = 1;
          redraw();
        });
      });

      labEl.querySelectorAll('[data-lesion-action]').forEach(btn => {
        btn.addEventListener('click', () => {
          const act = btn.dataset.lesionAction;
          const cur = toolData.lesions[ls.lesionIdx] || toolData.lesions[0];
          if (act === 'next') {
            ls.revealedSteps = Math.min(cur.steps.length, ls.revealedSteps + 1);
          } else if (act === 'all') {
            ls.revealedSteps = cur.steps.length;
          } else if (act === 'reset') {
            ls.revealedSteps = 1;
          }
          redraw();
        });
      });
    };

    redraw();
  }

  function render(container, unitId) {
    if (unitId && window.MEDU.units[unitId]) activeUnitId = unitId;
    const unitIds = Object.keys(window.MEDU.units).sort();
    const unit = window.MEDU.units[activeUnitId] || window.MEDU.units[unitIds[0]];
    if (!unit) {
      container.innerHTML = '<p class="muted">No unit data loaded.</p>';
      return;
    }

    const st = window.MEDUState.get();
    st.lastUnit = unit.id;
    window.MEDUState.save();

    const renderRailItem = id => {
      const u = window.MEDU.units[id];
      const totalSec = u.sections.length;
      const doneSec = u.sections.filter((_, idx) => st.readSections[`${id}_${idx}`]).length;
      return `<button class="rail-item ${id === unit.id ? 'is-active' : ''}" data-unit-select="${id}">
        <span class="unit-num">${id}</span>
        <span>${u.shortTitle}</span>
        <span class="rail-frac">${doneSec}/${totalSec}</span>
      </button>`;
    };
    const midRail = unitIds.filter(id => parseInt(id, 10) <= 4).map(renderRailItem).join('');
    const finRail = unitIds.filter(id => parseInt(id, 10) > 4).map(renderRailItem).join('');
    const railHtml = `<div class="rail-group"><span class="rail-title">Midterm</span>${midRail}</div><div class="rail-group"><span class="rail-title">Post-Midterm</span>${finRail}</div>`;

    const radarHtml = `
      <section class="exam-radar" aria-label="Professor's Exam Radar">
        <div class="exam-radar-head">
          <h3>Professor's Exam Radar — Past-Paper Patterns (2013–2026)</h3>
          <span class="mono-cite">${unit.primarySource}</span>
        </div>
        <ul class="radar-list">
          ${unit.examRadar.patterns.map(p => `<li>${p}</li>`).join('')}
        </ul>
        ${unit.examRadar.cutWatch ? `<div class="syllabus-note"><strong>2026–27 Syllabus Check:</strong> ${unit.examRadar.cutWatch}</div>` : ''}
      </section>
    `;

    const figs = UNIT_FIGURES[unit.id] || [];
    const figuresHtml = figs.length ? `
      <section class="study-figures-card" aria-label="Anatomical Slide Figures">
        <div class="study-section-head" style="margin-bottom:4px;">
          <h3>High-Yield Anatomical Figures</h3>
          <span class="muted" style="font-size:0.8rem;">Tap any figure to zoom</span>
        </div>
        <div class="figures-grid">
          ${figs.map((f, i) => `
            <button type="button" class="figure-tile" data-fig-idx="${i}">
              <div class="figure-img-wrap">
                <img src="${escHtml(f.src)}" alt="${escHtml(f.title)}" loading="lazy" />
                <span class="figure-zoom-badge">Zoom · p.${f.slide}</span>
              </div>
              <div class="figure-meta">
                <strong>${escHtml(f.title)}</strong>
                <span>${escHtml(f.caption)}</span>
              </div>
            </button>
          `).join('')}
        </div>
      </section>
    ` : '';

    const schematicHtml = unit.schematicSvg ? `
      <section class="schematic-card">
        <div class="study-section-head">
          <h3>${unit.schematicTitle || 'Dual-Coding Schematic'}</h3>
          <span class="muted" style="font-size:0.82rem">Visual Anchor</span>
        </div>
        ${unit.schematicSvg}
      </section>
    ` : '';

    const hasTools = !!(window.MEDU && window.MEDU.tools && window.MEDU.tools[unit.id]);
    const learningLabShell = hasTools ? `<section class="tools-lab" id="chapter-tools-lab" aria-label="Unit ${unit.id} Interactive Learning Lab"></section>` : '';

    const sectionsHtml = unit.sections.map((sec, idx) => {
      const isRead = !!st.readSections[`${unit.id}_${idx}`];
      const tableHtml = sec.table ? `
        <div class="table-wrap">
          <table class="atlas-table">
            <thead><tr>${sec.table.headers.map(h => `<th>${h}</th>`).join('')}</tr></thead>
            <tbody>
              ${sec.table.rows.map(r => `<tr>${r.map(c => `<td>${formatCloze(c)}</td>`).join('')}</tr>`).join('')}
            </tbody>
          </table>
        </div>
      ` : '';
      const pearlHtml = sec.pearl ? `
        <details class="pearl-box">
          <summary>Clinical Correlation: ${sec.pearl.title}</summary>
          <p>${formatCloze(sec.pearl.body)}</p>
        </details>
      ` : '';
      return `
        <article class="study-section" id="sec-${unit.id}-${idx}">
          <div class="study-section-head">
            <h2>${sec.title}</h2>
            <div style="display:flex;align-items:center;gap:8px;">
              ${sec.cite ? `<span class="mono-cite">${sec.cite}</span>` : ''}
              <button class="btn btn-sm ${isRead ? 'btn-sage' : 'btn-secondary'}" data-mark-read="${unit.id}:${idx}">
                ${isRead ? 'Reviewed' : 'Mark Reviewed'}
              </button>
            </div>
          </div>
          <ul class="chunk-list">
            ${sec.bullets.map(b => `<li>${formatCloze(b)}</li>`).join('')}
          </ul>
          ${tableHtml}
          ${pearlHtml}
        </article>
      `;
    }).join('');

    const isNewUnit = lastRenderedUnitId !== unit.id;
    lastRenderedUnitId = unit.id;
    const us = window.MEDUState.getUnitStats(unit.id);
    const chapterStatsHtml = `
      <div class="chapter-stats-strip" aria-label="Chapter Statistics">
        <button type="button" class="chapter-stat-pill is-clickable" id="btn-chapter-slides" title="Open lecture slides for Unit ${unit.id}">
          <span>Slides</span><strong>${us.slideCount}p</strong>
        </button>
        <div class="chapter-stat-pill">
          <span>Questions</span><strong>${us.mcqCount} MCQ · ${us.pathwayCount} PW · ${us.saqCount} SAQ</strong>
        </div>
        <div class="chapter-stat-pill">
          <span>Past-Paper</span><strong>★ ${us.pastPaperCount}/${us.totalQuestions}</strong>
        </div>
        <div class="chapter-stat-pill ${us.accuracyPct !== null ? (us.accuracyPct >= 80 ? 'is-good' : (us.accuracyPct < 60 ? 'is-warn' : '')) : ''}">
          <span>Accuracy</span><strong>${us.accuracyPct !== null ? `${us.accuracyPct}% (${us.attCorrect}/${us.attTotal})` : 'Not tried'}</strong>
        </div>
        <div class="chapter-stat-pill ${(us.dueCount + us.mistakeCount) > 0 ? 'is-warn' : (us.trackedCount > 0 ? 'is-good' : '')}">
          <span>FSRS</span><strong>${us.dueCount} due · ${us.mistakeCount} miss${us.avgRetentionPct !== null ? ` · R ${us.avgRetentionPct}%` : ''}</strong>
        </div>
      </div>
    `;
    container.innerHTML = `
      <div class="study-layout">
        <aside class="study-rail" aria-label="Course Units">
          ${railHtml}
        </aside>
        <div class="study-column ${blurOn ? 'is-blur-on' : ''} ${isNewUnit ? 'is-unit-enter' : ''}" id="study-column">
          <div class="study-toolbar">
            <div>
              <span class="unit-num">Unit ${unit.id}</span>
              <h1 style="margin-top:6px;">${unit.title}</h1>
              <p class="muted" style="margin:4px 0 0;font-size:0.9rem;">${unit.subtitle}</p>
            </div>
            <div class="study-controls">
              <button class="btn btn-sm ${blurOn ? 'btn-primary' : 'btn-secondary'}" id="btn-toggle-blur">
                ${blurOn ? 'Active-Recall Blur: ON' : 'Active-Recall Blur: OFF'}
              </button>
              <button class="btn btn-sm btn-primary" data-launch-sprint="${unit.id}">Practice Unit ${unit.id}</button>
            </div>
          </div>
          ${chapterStatsHtml}
          ${radarHtml}
          ${figuresHtml}
          ${schematicHtml}
          ${learningLabShell}
          ${sectionsHtml}
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:20px;gap:12px;flex-wrap:wrap;">
            <span class="muted" style="font-size:0.88rem;">Finished scanning Unit ${unit.id}? Lock it in with immediate retrieval.</span>
            <button class="btn btn-primary" data-launch-sprint="${unit.id}">Start Unit ${unit.id} Custom Practice</button>
          </div>
        </div>
      </div>
    `;

    // Mount interactive Learning Lab independently (re-renders only itself)
    const labEl = container.querySelector('#chapter-tools-lab');
    if (labEl) mountLearningLab(labEl, unit);

    // Bind figure zoom lightbox
    container.querySelectorAll('[data-fig-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        const fig = figs[parseInt(btn.dataset.figIdx, 10)];
        if (fig) openFigureLightbox(fig, unit.id);
      });
    });

    // Bind events
    container.querySelectorAll('[data-unit-select]').forEach(btn => {
      btn.addEventListener('click', () => render(container, btn.dataset.unitSelect));
    });

    const blurBtn = container.querySelector('#btn-toggle-blur');
    if (blurBtn) {
      blurBtn.addEventListener('click', () => {
        blurOn = !blurOn;
        render(container, unit.id);
      });
    }

    container.querySelectorAll('.cloze-term').forEach(el => {
      const reveal = () => { if (blurOn) el.classList.toggle('is-revealed'); };
      el.addEventListener('click', reveal);
      el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); reveal(); } });
    });

    container.querySelectorAll('[data-mark-read]').forEach(btn => {
      btn.addEventListener('click', () => {
        const [uId, sIdx] = btn.dataset.markRead.split(':');
        window.MEDUState.markSectionRead(uId, sIdx);
        window.MEDUState.awardXP(5);
        window.MEDUApp.updateHud();
        render(container, unit.id);
      });
    });

    const slideStatBtn = container.querySelector('#btn-chapter-slides');
    if (slideStatBtn) {
      slideStatBtn.addEventListener('click', () => {
        if (window.MEDUApp && window.MEDUApp.openSlide) window.MEDUApp.openSlide(unit.id, 1);
      });
    }

    container.querySelectorAll('[data-launch-sprint]').forEach(btn => {
      btn.addEventListener('click', () => {
        window.MEDUApp.goPractice({ tab: 'practice', unit: btn.dataset.launchSprint, startSession: true });
      });
    });
  }

  return { render, setUnit: (id) => { activeUnitId = id; }, figures: UNIT_FIGURES };
})();
