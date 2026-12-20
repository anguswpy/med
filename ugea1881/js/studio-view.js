// UGEA1881 Interactive TCM Studio: Formula Role Explorer, Baduanjin & Healing Sounds, Meridian Polarity
export function renderStudioView(container) {
  let activeRole = 'C';
  let activeSound = 'liver';
  let activePolarity = 'yin';

  const ROLES = {
    C: { badge: 'Chief [C] · Jun 君', herb: 'Ma Huang (Ephedra) · 9 g', flavor: 'Pungent & Warm', detail: 'Treats the **principal pathogenesis** (exterior wind-cold blocking lung qi) and drives the primary diaphoretic effect.' },
    D: { badge: 'Deputy [D] · Chen 臣', herb: 'Gui Zhi (Cinnamon twig) · 6 g', flavor: 'Pungent, Sweet & Warm', detail: 'Strengthens the Chief to induce sweating, warms the channels, and relieves body aches / co-existing syndromes.' },
    A: { badge: 'Assistant [A] · Zuo 佐', herb: 'Xing Ren (Apricot kernel) · 6 g', flavor: 'Bitter & Warm', detail: 'Treats secondary symptoms (cough/wheeze), restores lung-qi descending, and moderates the harshness of C & D.' },
    E: { badge: 'Envoy [E] · Shi 使', herb: 'Gan Cao (Licorice) · 3 g', flavor: 'Sweet & Warm', detail: '**Guides** the formula to the target meridian/region and **harmonizes** the actions of all other herbs.' }
  };

  const SOUNDS = [
    { id: 'liver', organ: 'Liver', sound: 'SHHHHHH', bdj: 'Clench the Fists & Glare Fiercely' },
    { id: 'heart', organ: 'Heart', sound: 'HAWWWW', bdj: 'Sway the Head & Shake the Tail' },
    { id: 'spleen', organ: 'Spleen / Stomach', sound: 'WHHOOOO', bdj: 'Separate Heaven & Earth' },
    { id: 'lung', organ: 'Lungs', sound: 'SSSSSSSSSS', bdj: 'Drawing the Bow to Shoot the Eagle' },
    { id: 'kidney', organ: 'Kidneys', sound: 'HOOOOOO', bdj: 'Two Hands Hold the Feet' },
    { id: 'sanjiao', organ: 'San Jiao / GB', sound: 'HHEEEEEEE', bdj: 'Two Hands Hold up the Heavens' }
  ];

  function render() {
    const r = ROLES[activeRole];
    const s = SOUNDS.find(x => x.id === activeSound);

    container.innerHTML = `
      <div class="tcm-studio-shell">
        <div style="margin-bottom:18px">
          <h1 class="display" style="margin:0 0 4px;font-size:1.85rem">TCM Studio</h1>
          <p style="margin:0;color:var(--ink-secondary);font-size:.9rem">Interactive formula roles, Baduanjin &amp; Six Healing Sounds matcher, and meridian polarity.</p>
        </div>

        <section class="tcm-panel" style="margin-bottom:16px">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">
            <h2 class="display" style="margin:0;font-size:1.25rem">Ma Huang Tang · C / D / A / E Role Explorer</h2>
            <span class="pill pill-accent">Wk 8 · Lec 1</span>
          </div>
          <div class="tcm-mini-4">
            ${Object.entries(ROLES).map(([k, v]) => `
              <button class="tcm-role-card ${activeRole === k ? 'is-active' : ''}" data-role="${k}">
                <div class="mono" style="font-size:.72rem;font-weight:700;color:var(--accent-ink)">${v.badge}</div>
                <div style="font-weight:600;margin-top:4px;font-size:.9rem">${v.herb}</div>
              </button>
            `).join('')}
          </div>
          <div class="tcm-callout">
            <strong>${r.badge} — ${r.herb}</strong> <span class="mono" style="font-size:.78rem;opacity:.8">(${r.flavor})</span><br/>
            ${r.detail.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}
          </div>
        </section>

        <div class="tcm-grid">
          <section class="tcm-panel">
            <div style="display:flex;justify-content:space-between;align-items:center">
              <h2 class="display" style="margin:0;font-size:1.2rem">Six Healing Sounds &amp; Baduanjin</h2>
              <span class="pill">Wk 12–13 · Lec 4</span>
            </div>
            <div class="tcm-chip-row">
              ${SOUNDS.map(x => `<button class="btn btn-sm ${activeSound === x.id ? 'btn-primary' : 'btn-secondary'}" data-snd="${x.id}">${x.organ}</button>`).join('')}
            </div>
            <div class="tcm-subbox" style="text-align:center">
              <div class="mono" style="font-size:.72rem;color:var(--ink-muted)">LIUZIJUE HEALING SOUND</div>
              <div class="display" style="font-size:2rem;font-weight:700;color:var(--accent-ink);margin:4px 0">${s.sound}</div>
              <div style="font-size:.86rem;color:var(--ink-secondary)"><strong>Baduanjin Pair:</strong> ${s.bdj}</div>
            </div>
          </section>

          <section class="tcm-panel">
            <div style="display:flex;justify-content:space-between;align-items:center">
              <h2 class="display" style="margin:0;font-size:1.2rem">12 Regular Meridians Polarity</h2>
              <span class="pill">Wk 9 · Lec 2</span>
            </div>
            <div class="tcm-chip-row">
              <button class="btn btn-sm ${activePolarity === 'yin' ? 'btn-primary' : 'btn-secondary'}" data-pol="yin">Yin Meridians (Medial)</button>
              <button class="btn btn-sm ${activePolarity === 'yang' ? 'btn-primary' : 'btn-secondary'}" data-pol="yang">Yang Meridians (Lateral)</button>
            </div>
            ${activePolarity === 'yin' ? `
              <div class="tcm-subbox" style="font-size:.86rem;line-height:1.58">
                <strong>Origin:</strong> 5 Zang organs + Pericardium<br/>
                <strong>Aspect:</strong> Medial side of hands, feet, chest &amp; abdomen<br/>
                <strong>Hand Yin:</strong> Lung (Taiyin) · Pericardium (Jueyin) · Heart (Shaoyin)<br/>
                <strong>Foot Yin:</strong> Spleen (Taiyin) · Liver (Jueyin) · Kidney (Shaoyin)
              </div>
            ` : `
              <div class="tcm-subbox" style="font-size:.86rem;line-height:1.58">
                <strong>Origin:</strong> 6 Fu organs<br/>
                <strong>Aspect:</strong> Lateral side of hands, feet, head, face &amp; trunk<br/>
                <strong>Hand Yang:</strong> Large Intestine (Yangming) · Sanjiao (Shaoyang) · Small Intestine (Taiyang)<br/>
                <strong>Foot Yang:</strong> Stomach (Yangming) · Gallbladder (Shaoyang) · Bladder (Taiyang)
              </div>
            `}
          </section>
        </div>
      </div>
    `;

    container.querySelectorAll('[data-role]').forEach(b => b.addEventListener('click', () => { activeRole = b.dataset.role; render(); }));
    container.querySelectorAll('[data-snd]').forEach(b => b.addEventListener('click', () => { activeSound = b.dataset.snd; render(); }));
    container.querySelectorAll('[data-pol]').forEach(b => b.addEventListener('click', () => { activePolarity = b.dataset.pol; render(); }));
  }

  render();
}
