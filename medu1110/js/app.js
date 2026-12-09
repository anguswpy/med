/* Main Router, Overview Hub, Categorized Unit Grid, Theme Switcher, Settings Drawer & Keyboard Shortcuts */
window.MEDUApp = (function () {
  let currentTab = 'overview';
  let overviewFilter = 'all'; // all | midterm | final | review

  const MIDTERM_UNITS = new Set(['00', '01', '02', '03', '04']);

  function updateHud() {
    const st = window.MEDUState.get();
    document.getElementById('hud-streak').textContent = `${st.streakDays || 0}d`;
    document.getElementById('hud-xp').textContent = `${st.xpToday || 0} XP`;
    const dueCount = window.MEDUState.getDueIds().length + window.MEDUState.getMistakeIds().length;
    const badge = document.getElementById('due-badge');
    badge.textContent = dueCount;
    badge.hidden = dueCount === 0;
  }

  function floatXP(amount) {
    if (!amount || typeof document === 'undefined') return;
    const hud = document.querySelector('.hud-pill');
    if (hud) {
      hud.classList.remove('is-bumped');
      void hud.offsetWidth;
      hud.classList.add('is-bumped');
      setTimeout(() => hud.classList.remove('is-bumped'), 260);
      const rect = hud.getBoundingClientRect();
      const el = document.createElement('div');
      el.className = 'xp-float';
      el.textContent = `+${amount} XP`;
      el.style.left = `${Math.max(12, rect.left + rect.width / 2 - 28)}px`;
      el.style.top = `${rect.bottom + 4}px`;
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 820);
    }
  }

  function applySettingsToDom() {
    const s = window.MEDUState.get().settings;
    const theme = s.theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
    document.body.classList.toggle('focus-mode', !!s.focusMode);

    const retEl = document.getElementById('setting-retention');
    if (retEl) retEl.value = String(s.retention || 0.90);
    const goalEl = document.getElementById('setting-daily-goal');
    if (goalEl) goalEl.value = String(s.dailyGoal || 120);
    const sndEl = document.getElementById('setting-sound');
    if (sndEl) sndEl.checked = s.sound !== false;

    document.querySelectorAll('[data-set-theme]').forEach(btn => {
      btn.classList.toggle('is-active', btn.dataset.setTheme === theme);
    });
    const themeBtn = document.getElementById('btn-theme');
    if (themeBtn) {
      themeBtn.title = theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode';
      themeBtn.innerHTML = theme === 'dark'
        ? '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>'
        : '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    }
  }

  function unitReadStats(id, st) {
    const u = window.MEDU.units[id];
    const totalSec = (u && u.sections ? u.sections.length : 0);
    const readSec = totalSec ? u.sections.filter((_, i) => st.readSections && st.readSections[`${id}_${i}`]).length : 0;
    return { readSec, totalSec, reviewed: totalSec > 0 && readSec >= totalSec };
  }

  function renderUnitCard(id, idx, st) {
    const u = window.MEDU.units[id];
    const { readSec, totalSec, reviewed } = unitReadStats(id, st);
    const uMcqs = window.MEDU.mcqs.filter(m => m.unit === id);
    const mastered = uMcqs.filter(m => (st.cards[m.id]?.s || 0) >= 7).length;
    const pct = uMcqs.length ? Math.round((mastered / uMcqs.length) * 100) : (reviewed ? 100 : 0);
    const isMid = MIDTERM_UNITS.has(id);
    const readLabel = reviewed ? 'Sheet complete' : (readSec > 0 ? `${readSec}/${totalSec} sections read` : 'Not started');
    return `
      <div class="unit-card" style="--i:${idx}">
        <div class="unit-card-top">
          <span class="unit-num">Unit ${id}</span>
          <span class="unit-weight">${u.examWeight || (isMid ? 'Midterm + Final' : 'Final Exam')}</span>
        </div>
        <h3>${u.shortTitle}</h3>
        <p>${u.subtitle}</p>
        <div>
          <div style="display:flex;justify-content:space-between;font-size:0.78rem;color:var(--ink-muted);margin-bottom:4px;">
            <span>${readLabel}</span>
            <span>${mastered}/${uMcqs.length} MCQs solid</span>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
        </div>
        <div class="unit-card-actions">
          <button class="btn btn-secondary btn-sm" style="flex:1;" data-open-unit="${id}">Study</button>
          <button class="btn btn-primary btn-sm" style="flex:1;" data-sprint-unit="${id}">Practice</button>
        </div>
      </div>
    `;
  }

  function renderOverview(container) {
    const st = window.MEDUState.get();
    const dueIds = window.MEDUState.getDueIds();
    const mistakeIds = window.MEDUState.getMistakeIds();
    const unitIds = Object.keys(window.MEDU.units).sort();
    const totalMcqs = window.MEDU.mcqs.length;
    const masteredMcqs = Object.values(st.cards).filter(c => (c.s || 0) >= 7).length;
    const saqDone = Object.keys(st.saqScores).length;

    let heroTitle = `Continue Unit ${st.lastUnit}: ${window.MEDU.units[st.lastUnit]?.shortTitle || 'Respiratory'}`;
    let heroSub = 'Pick your exact question types (MCQ, Pathway, Match Pairs, SAQ) or browse all 120 questions with slide & past-paper citations.';
    let heroActionLabel = 'Open Practice Builder';
    let heroMode = 'sprint';

    if (dueIds.length > 0) {
      heroTitle = `${dueIds.length} FSRS Card${dueIds.length > 1 ? 's' : ''} Due for Review`;
      heroSub = `Targeted right at your ${Math.round(st.settings.retention * 100)}% retention threshold for maximum memory gain.`;
      heroActionLabel = `Review ${dueIds.length} Due Now`;
      heroMode = 'due';
    } else if (mistakeIds.length > 0) {
      heroTitle = `Clear ${mistakeIds.length} Item${mistakeIds.length > 1 ? 's' : ''} in Mistake Notebook`;
      heroSub = 'Recover previously missed anatomy questions to lock them into long-term memory.';
      heroActionLabel = 'Drill Mistakes Now';
      heroMode = 'mistakes';
    }

    const filterCheck = id => {
      if (overviewFilter === 'midterm') return MIDTERM_UNITS.has(id);
      if (overviewFilter === 'final') return !MIDTERM_UNITS.has(id);
      if (overviewFilter === 'review') {
        const uMcqs = window.MEDU.mcqs.filter(m => m.unit === id);
        const mastered = uMcqs.filter(m => (st.cards[m.id]?.s || 0) >= 7).length;
        const { reviewed } = unitReadStats(id, st);
        return !reviewed || mastered < uMcqs.length;
      }
      return true;
    };

    const midIds = unitIds.filter(id => MIDTERM_UNITS.has(id) && filterCheck(id));
    const finIds = unitIds.filter(id => !MIDTERM_UNITS.has(id) && filterCheck(id));

    let sectionsHtml = '';
    if (midIds.length > 0) {
      sectionsHtml += `
        <div class="category-group-head">
          <h3>Midterm &amp; Final Core</h3>
          <span class="scope-pill is-midterm">Units 00–04 · 20% Midterm + 80% Final</span>
        </div>
        <div class="unit-grid">${midIds.map((id, i) => renderUnitCard(id, i, st)).join('')}</div>
      `;
    }
    if (finIds.length > 0) {
      sectionsHtml += `
        <div class="category-group-head">
          <h3>Post-Midterm Systems</h3>
          <span class="scope-pill is-final">Units 05–07 · End-of-Term Final</span>
        </div>
        <div class="unit-grid">${finIds.map((id, i) => renderUnitCard(id, i + midIds.length, st)).join('')}</div>
      `;
    }
    if (!sectionsHtml) {
      sectionsHtml = `<div class="question-card"><p class="muted" style="margin:0;">All units in this filter are mastered! Switch back to "All Units" to review any system.</p></div>`;
    }

    container.innerHTML = `
      <section class="overview-hero">
        <div class="hero-copy">
          <h1>${heroTitle}</h1>
          <p>${heroSub}</p>
        </div>
        <div class="hero-actions">
          <button class="btn btn-primary" id="hero-primary-btn">${heroActionLabel}</button>
          <button class="btn btn-secondary" id="hero-bank-btn">Browse Question Bank</button>
          <button class="btn btn-secondary" id="hero-saq-btn">SAQ Studio</button>
        </div>
      </section>

      <div class="blueprint-strip">
        <div class="stat-tile" style="--i:0">
          <div class="stat-value">60 MCQ + 4 SAQ</div>
          <div class="stat-label">End-of-Term Final (80% · 2 hrs)</div>
        </div>
        <div class="stat-tile" style="--i:1">
          <div class="stat-value">${masteredMcqs}/${totalMcqs}</div>
          <div class="stat-label">FSRS High-Stability Cards</div>
        </div>
        <div class="stat-tile" style="--i:2">
          <div class="stat-value">${saqDone}/${window.MEDU.saqs.length}</div>
          <div class="stat-label">SAQ Rubrics Practiced</div>
        </div>
        <div class="stat-tile" style="--i:3">
          <div class="stat-value">${st.xpToday}/${st.settings.dailyGoal} XP</div>
          <div class="stat-label">Today's Goal · ${st.streakDays || 0}d Streak</div>
        </div>
      </div>

      <div class="section-header">
        <div>
          <h2>Examinable Curriculum (2026–27)</h2>
          <span class="muted" style="font-size:0.83rem;">Grounded in lecture slides &amp; Unit 03 Post-Lecture Note · Radiology excluded</span>
        </div>
        <div class="mode-bar" style="margin:0;">
          <button class="mode-chip ${overviewFilter === 'all' ? 'is-active' : ''}" data-ov-filter="all">All (8)</button>
          <button class="mode-chip ${overviewFilter === 'midterm' ? 'is-active' : ''}" data-ov-filter="midterm">Midterm Core (00–04)</button>
          <button class="mode-chip ${overviewFilter === 'final' ? 'is-active' : ''}" data-ov-filter="final">Post-Midterm (05–07)</button>
          <button class="mode-chip ${overviewFilter === 'review' ? 'is-active' : ''}" data-ov-filter="review">Needs Review</button>
        </div>
      </div>
      ${sectionsHtml}
    `;

    document.getElementById('hero-primary-btn').addEventListener('click', () => {
      if (heroMode === 'due') goPractice({ tab: 'builder', customMcqIds: dueIds });
      else if (heroMode === 'mistakes') goPractice({ tab: 'builder', customMcqIds: mistakeIds });
      else goPractice({ tab: 'builder', scope: st.lastUnit });
    });
    const bankBtn = document.getElementById('hero-bank-btn');
    if (bankBtn) bankBtn.addEventListener('click', () => goPractice({ tab: 'bank' }));
    const saqBtn = document.getElementById('hero-saq-btn');
    if (saqBtn) saqBtn.addEventListener('click', () => goPractice({ tab: 'saq' }));
    container.querySelectorAll('[data-ov-filter]').forEach(b => {
      b.addEventListener('click', () => { overviewFilter = b.dataset.ovFilter; renderOverview(container); });
    });
    container.querySelectorAll('[data-open-unit]').forEach(b => {
      b.addEventListener('click', () => { window.MEDUStudy.setUnit(b.dataset.openUnit); navigate('study'); });
    });
    container.querySelectorAll('[data-sprint-unit]').forEach(b => {
      b.addEventListener('click', () => goPractice({ tab: 'builder', unit: b.dataset.sprintUnit, startSession: true }));
    });
  }

  function navigate(tab) {
    currentTab = tab;
    document.querySelectorAll('.nav-tab').forEach(b => b.classList.toggle('is-active', b.dataset.nav === tab));
    const main = document.getElementById('main-content');
    if (tab === 'overview') renderOverview(main);
    else if (tab === 'study') window.MEDUStudy.render(main);
    else if (tab === 'practice') window.MEDUPractice.render(main);
    else if (tab === 'review') window.MEDUReview.render(main);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function goPractice(opts) {
    currentTab = 'practice';
    document.querySelectorAll('.nav-tab').forEach(b => b.classList.toggle('is-active', b.dataset.nav === 'practice'));
    window.MEDUPractice.render(document.getElementById('main-content'), opts || {});
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  // Global In-Site Lecture Slide Viewer Modal
  let slideState = { unit: '01', pageIdx: 0 };
  function escHtml(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function renderSlideModal() {
    const deck = window.MEDU.slides && window.MEDU.slides[slideState.unit];
    const backdrop = document.getElementById('slide-modal-backdrop');
    if (!deck || !backdrop) return;
    const pages = deck.pages || [];
    slideState.pageIdx = Math.max(0, Math.min(slideState.pageIdx, pages.length - 1));
    const pg = pages[slideState.pageIdx] || { p: 1, title: 'Slide', lines: [] };
    document.getElementById('slide-modal-deck').textContent = deck.deck;
    document.getElementById('slide-modal-page-ind').textContent = `Slide ${pg.p} of ${pages.length}`;
    document.getElementById('slide-modal-body').innerHTML = `
      <div class="slide-page-card">
        <h3>${escHtml(pg.title)}</h3>
        ${pg.lines && pg.lines.length
          ? `<ul class="slide-page-lines">${pg.lines.map(l => `<li>${escHtml(l)}</li>`).join('')}</ul>`
          : `<p class="muted" style="margin:0;">Visual / diagram slide — open the Study Sheet for full structured summary.</p>`}
      </div>
    `;
    const prevBtn = document.getElementById('btn-slide-prev');
    const nextBtn = document.getElementById('btn-slide-next');
    if (prevBtn) prevBtn.disabled = slideState.pageIdx <= 0;
    if (nextBtn) nextBtn.disabled = slideState.pageIdx >= pages.length - 1;
  }
  function openSlide(unit, pageNum) {
    const deck = window.MEDU.slides && window.MEDU.slides[unit];
    const backdrop = document.getElementById('slide-modal-backdrop');
    if (!deck || !backdrop) return;
    const idx = Math.max(0, (deck.pages || []).findIndex(p => p.p === pageNum));
    slideState = { unit, pageIdx: idx >= 0 ? idx : 0 };
    renderSlideModal();
    backdrop.classList.add('is-open');
    backdrop.setAttribute('aria-hidden', 'false');
  }
  function closeSlide() {
    const backdrop = document.getElementById('slide-modal-backdrop');
    if (!backdrop) return;
    backdrop.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
  }

  function setTheme(theme) {
    window.MEDUState.get().settings.theme = theme === 'light' ? 'light' : 'dark';
    window.MEDUState.save();
    applySettingsToDom();
  }

  function init() {
    applySettingsToDom();
    updateHud();

    document.querySelectorAll('[data-nav]').forEach(btn => {
      btn.addEventListener('click', () => navigate(btn.dataset.nav));
    });

    const themeBtn = document.getElementById('btn-theme');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const cur = window.MEDUState.get().settings.theme === 'light' ? 'light' : 'dark';
        setTheme(cur === 'dark' ? 'light' : 'dark');
      });
    }

    document.querySelectorAll('[data-set-theme]').forEach(btn => {
      btn.addEventListener('click', () => setTheme(btn.dataset.setTheme));
    });

    const toggleFocus = () => {
      const st = window.MEDUState.get();
      st.settings.focusMode = !st.settings.focusMode;
      window.MEDUState.save();
      applySettingsToDom();
    };
    document.getElementById('btn-focus').addEventListener('click', toggleFocus);

    const drawer = document.getElementById('settings-drawer');
    const backdrop = document.getElementById('drawer-backdrop');
    const openDrawer = () => {
      drawer.classList.add('is-open');
      backdrop.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
    };
    const closeDrawer = () => {
      drawer.classList.remove('is-open');
      backdrop.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
    };
    document.getElementById('btn-settings').addEventListener('click', openDrawer);
    document.getElementById('btn-close-settings').addEventListener('click', closeDrawer);
    backdrop.addEventListener('click', closeDrawer);

    const slideBackdrop = document.getElementById('slide-modal-backdrop');
    const slideClose = document.getElementById('btn-close-slide');
    const slidePrev = document.getElementById('btn-slide-prev');
    const slideNext = document.getElementById('btn-slide-next');
    const slideStudy = document.getElementById('btn-slide-to-study');
    if (slideClose) slideClose.addEventListener('click', closeSlide);
    if (slideBackdrop) slideBackdrop.addEventListener('click', e => { if (e.target === slideBackdrop) closeSlide(); });
    if (slidePrev) slidePrev.addEventListener('click', () => { slideState.pageIdx--; renderSlideModal(); });
    if (slideNext) slideNext.addEventListener('click', () => { slideState.pageIdx++; renderSlideModal(); });
    if (slideStudy) slideStudy.addEventListener('click', () => {
      closeSlide();
      window.MEDUStudy.setUnit(slideState.unit);
      navigate('study');
    });

    document.addEventListener('keydown', e => {
      if (e.target.tagName === 'TEXTAREA' || e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
      if (e.key === 'f' || e.key === 'F') toggleFocus();
      if (e.key === 'Escape') { closeDrawer(); closeSlide(); }
      if (currentTab === 'practice') {
        if (['1', '2', '3', '4', '5'].includes(e.key)) {
          const opt = document.querySelector(`.option-btn[data-opt="${parseInt(e.key, 10) - 1}"]:not(:disabled)`);
          if (opt) opt.click();
        } else if (e.key === 'Enter') {
          const nextBtn = document.querySelector('#btn-next-item') || document.querySelector('.fsrs-btn[data-fsrs="3"]');
          if (nextBtn) nextBtn.click();
        }
      }
    });

    document.getElementById('setting-retention').addEventListener('change', e => {
      window.MEDUState.get().settings.retention = parseFloat(e.target.value);
      window.MEDUState.save();
    });
    document.getElementById('setting-daily-goal').addEventListener('change', e => {
      window.MEDUState.get().settings.dailyGoal = parseInt(e.target.value, 10);
      window.MEDUState.save();
      updateHud();
    });
    document.getElementById('setting-sound').addEventListener('change', e => {
      window.MEDUState.get().settings.sound = e.target.checked;
      window.MEDUState.save();
    });

    document.getElementById('btn-export-json').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(window.MEDUState.get(), null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'medu1110-progress.json';
      a.click();
    });
    document.getElementById('input-import-json').addEventListener('change', e => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          window.MEDUState.replace(JSON.parse(reader.result));
          applySettingsToDom();
          updateHud();
          navigate(currentTab);
          closeDrawer();
        } catch { alert('Invalid JSON backup file.'); }
      };
      reader.readAsText(file);
    });
    document.getElementById('btn-reset-progress').addEventListener('click', () => {
      if (confirm('Reset all FSRS cards, XP, and SAQ scores?')) {
        window.MEDUState.reset();
        applySettingsToDom();
        updateHud();
        navigate('overview');
        closeDrawer();
      }
    });

    navigate('overview');
  }

  document.addEventListener('DOMContentLoaded', init);
  return { navigate, goPractice, updateHud, floatXP, openSlide, closeSlide };
})();
