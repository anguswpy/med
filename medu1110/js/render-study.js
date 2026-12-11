/* Study Sheets Renderer: Exam Radar, Cloze Blur, Dual-Coding SVG Schematics, Micro-Chunks */
window.MEDUStudy = (function () {
  let activeUnitId = '01';
  let lastRenderedUnitId = null;
  let blurOn = false;

  function formatCloze(text) {
    return String(text || '').replace(/\{\{([^}]+)\}\}/g, '<span class="cloze-term" tabindex="0" role="button" title="Click to reveal">$1</span>');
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

    const schematicHtml = unit.schematicSvg ? `
      <section class="schematic-card">
        <div class="study-section-head">
          <h3>${unit.schematicTitle || 'Dual-Coding Schematic'}</h3>
          <span class="muted" style="font-size:0.82rem">Visual Anchor</span>
        </div>
        ${unit.schematicSvg}
      </section>
    ` : '';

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
          ${schematicHtml}
          ${sectionsHtml}
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:20px;gap:12px;flex-wrap:wrap;">
            <span class="muted" style="font-size:0.88rem;">Finished scanning Unit ${unit.id}? Lock it in with immediate retrieval.</span>
            <button class="btn btn-primary" data-launch-sprint="${unit.id}">Start Unit ${unit.id} Custom Practice</button>
          </div>
        </div>
      </div>
    `;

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

  return { render, setUnit: (id) => { activeUnitId = id; } };
})();
