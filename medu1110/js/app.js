/* Main Router, Overview Hub (ADHD-Friendly Next Best Action), Settings Drawer & Keyboard Shortcuts */
window.MEDUApp = (function () {
  let currentTab = 'overview';

  function updateHud() {
    const st = window.MEDUState.get();
    document.getElementById('hud-streak').textContent = `${st.streakDays || 0}d streak`;
    document.getElementById('hud-xp').textContent = `${st.xpToday || 0}/${st.settings.dailyGoal} XP`;
    const dueCount = window.MEDUState.getDueIds().length + window.MEDUState.getMistakeIds().length;
    const badge = document.getElementById('due-badge');
    if (dueCount > 0) { badge.textContent = dueCount; badge.hidden = false; }
    else badge.hidden = true;
  }

  function applySettingsToDom() {
    const s = window.MEDUState.get().settings;
    document.body.classList.toggle('large-text', !!s.largeText);
    document.body.classList.toggle('reduced-motion', !!s.reducedMotion);
    document.body.classList.toggle('focus-mode', !!s.focusMode);
    document.getElementById('setting-retention').value = String(s.retention);
    document.getElementById('setting-goal').value = String(s.dailyGoal);
    document.getElementById('setting-sound').checked = !!s.sound;
    document.getElementById('setting-large-text').checked = !!s.largeText;
    document.getElementById('setting-reduced-motion').checked = !!s.reducedMotion;
  }

  function renderOverview(container) {
    const st = window.MEDUState.get();
    const dueIds = window.MEDUState.getDueIds();
    const mistakeIds = window.MEDUState.getMistakeIds();
    const unitIds = Object.keys(window.MEDU.units).sort();
    const totalMcqs = window.MEDU.mcqs.length;
    const masteredCards = Object.values(st.cards).filter(c => c.s >= 3).length;
    const saqDone = Object.keys(st.saqScores).length;

    let heroTitle = `Continue Unit ${st.lastUnit}: ${window.MEDU.units[st.lastUnit]?.shortTitle || 'Respiratory'}`;
    let heroDesc = 'Start with a 5-minute mixed Duolingo sprint or jump straight into your active-recall study sheet.';
    let primaryLabel = 'Start 5-Min Sprint';
    let primaryAction = () => goPractice('sprint', st.lastUnit || 'all');

    if (mistakeIds.length >= 3) {
      heroTitle = `Clear ${mistakeIds.length} items in your Mistake Notebook`;
      heroDesc = 'Fastest score jump before the final: re-drill the exact questions you missed until FSRS locks them in.';
      primaryLabel = `Drill ${mistakeIds.length} Mistakes`;
      primaryAction = () => goPractice('sprint', 'all', mistakeIds);
    } else if (dueIds.length > 0) {
      heroTitle = `${dueIds.length} FSRS cards are due for review`;
      heroDesc = 'Review right at the forgetting threshold to push memory stability into exam-week territory.';
      primaryLabel = `Review ${dueIds.length} Due Cards`;
      primaryAction = () => goPractice('mcq', 'all', dueIds);
    }

    const cardsHtml = unitIds.map(id => {
      const u = window.MEDU.units[id];
      const totalSec = u.sections.length;
      const doneSec = u.sections.filter((_, i) => st.readSections[`${id}_${i}`]).length;
      const uMcqs = window.MEDU.mcqs.filter(m => m.unit === id);
      const uReviewed = uMcqs.filter(m => st.cards[m.id]).length;
      const pct = Math.round(((doneSec + uReviewed) / Math.max(1, totalSec + uMcqs.length)) * 100);
      return `
        <div class="unit-card">
          <div class="unit-card-top">
            <span class="unit-num">Unit ${id}</span>
            <span class="unit-weight">${uMcqs.length} MCQs · ${u.examWeight}</span>
          </div>
          <h3>${u.shortTitle}</h3>
          <p>${u.tagline}</p>
          <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
          <div class="unit-card-actions">
            <button class="btn btn-sm btn-secondary" data-open-unit="${id}">Study Sheet</button>
            <button class="btn btn-sm btn-primary" data-sprint-unit="${id}">Sprint</button>
          </div>
        </div>
      `;
    }).join('');

    container.innerHTML = `
      <section class="overview-hero">
        <div class="hero-copy">
          <h1>${heroTitle}</h1>
          <p>${heroDesc}</p>
        </div>
        <div class="hero-actions">
          <button class="btn btn-primary" id="hero-primary-btn">${primaryLabel}</button>
          <button class="btn btn-secondary" id="hero-interleaved-btn">Interleaved Mix</button>
        </div>
      </section>

      <section class="blueprint-strip" aria-label="Exam Readiness">
        <div class="stat-tile">
          <div class="stat-value">60 MCQ + 4 SAQ</div>
          <div class="stat-label">End-of-Term Exam (2 hrs, 80%)</div>
        </div>
        <div class="stat-tile">
          <div class="stat-value">${masteredCards}/${totalMcqs}</div>
          <div class="stat-label">FSRS High-Stability Cards</div>
        </div>
        <div class="stat-tile">
          <div class="stat-value">${saqDone}/${window.MEDU.saqs.length}</div>
          <div class="stat-label">SAQ Rubrics Practiced</div>
        </div>
        <div class="stat-tile">
          <div class="stat-value">${st.xpToday}/${st.settings.dailyGoal} XP</div>
          <div class="stat-label">Today's Momentum Goal</div>
        </div>
      </section>

      <div class="section-header">
        <h2>Examinable Units (00–07)</h2>
        <span class="muted" style="font-size:0.84rem;">Grounded in 2026–27 slides · Radiology excluded</span>
      </div>
      <div class="unit-grid">${cardsHtml}</div>
    `;

    document.getElementById('hero-primary-btn').addEventListener('click', primaryAction);
    document.getElementById('hero-interleaved-btn').addEventListener('click', () => goPractice('sprint', 'all'));
    container.querySelectorAll('[data-open-unit]').forEach(b => {
      b.addEventListener('click', () => { window.MEDUStudy.setUnit(b.dataset.openUnit); navigate('study'); });
    });
    container.querySelectorAll('[data-sprint-unit]').forEach(b => {
      b.addEventListener('click', () => goPractice('sprint', b.dataset.sprintUnit));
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

  function goPractice(mode, unit, customMcqIds) {
    currentTab = 'practice';
    document.querySelectorAll('.nav-tab').forEach(b => b.classList.toggle('is-active', b.dataset.nav === 'practice'));
    window.MEDUPractice.render(document.getElementById('main-content'), { mode, unit, customMcqIds });
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function init() {
    applySettingsToDom();
    updateHud();

    document.querySelectorAll('[data-nav]').forEach(btn => {
      btn.addEventListener('click', () => navigate(btn.dataset.nav));
    });

    const toggleFocus = () => {
      const st = window.MEDUState.get();
      st.settings.focusMode = !st.settings.focusMode;
      window.MEDUState.save();
      applySettingsToDom();
    };
    document.getElementById('focus-toggle-btn').addEventListener('click', toggleFocus);
    document.addEventListener('keydown', e => {
      if (e.key.toLowerCase() === 'f' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) {
        toggleFocus();
      }
    });

    // Settings Drawer
    const drawer = document.getElementById('settings-drawer');
    const backdrop = document.getElementById('settings-backdrop');
    const openDrawer = () => { drawer.hidden = false; backdrop.hidden = false; };
    const closeDrawer = () => { drawer.hidden = true; backdrop.hidden = true; };
    document.getElementById('settings-open-btn').addEventListener('click', openDrawer);
    document.getElementById('settings-close-btn').addEventListener('click', closeDrawer);
    backdrop.addEventListener('click', closeDrawer);

    document.getElementById('setting-retention').addEventListener('change', e => {
      window.MEDUState.get().settings.retention = parseFloat(e.target.value);
      window.MEDUState.save();
    });
    document.getElementById('setting-goal').addEventListener('change', e => {
      window.MEDUState.get().settings.dailyGoal = parseInt(e.target.value, 10);
      window.MEDUState.save();
      updateHud();
    });
    document.getElementById('setting-sound').addEventListener('change', e => {
      window.MEDUState.get().settings.sound = e.target.checked;
      window.MEDUState.save();
    });
    document.getElementById('setting-large-text').addEventListener('change', e => {
      window.MEDUState.get().settings.largeText = e.target.checked;
      window.MEDUState.save();
      applySettingsToDom();
    });
    document.getElementById('setting-reduced-motion').addEventListener('change', e => {
      window.MEDUState.get().settings.reducedMotion = e.target.checked;
      window.MEDUState.save();
      applySettingsToDom();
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
  return { navigate, goPractice, updateHud };
})();
