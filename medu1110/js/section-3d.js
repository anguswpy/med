// The Anatomy Lab inside the lecture: each section shows a still of the matching 3D view, which opens as a short guided tour in place.
// The stills are made by scripts/build-3d-stills.mjs.
import { GUIDED_STEPS } from '../data/medu1110-curriculum.js';

const STEPS = Object.fromEntries(Object.entries(GUIDED_STEPS).flatMap(([system, list]) => list.map(s => [s.id, { ...s, system }])));

// unit -> section (0-based) -> 3D views, and the simulator that fits it best
export const SECTION_3D = {
  '00': { 0: ['term_1'], 3: ['term_2', 'term_3', 'term_4'] },
  '01': { 1: ['resp_g1'], 2: ['resp_g2'], 3: ['resp_g3'], 5: ['resp_g4', 'resp_g5', 'resp_g7'], 6: ['resp_g6', 'sim:lungs'] },
  '02': { 0: ['cv_g5', 'cv_g10'], 1: ['cv_g1', 'cv_g1b', 'cv_g2', 'cv_g9', 'sim:heart'], 2: ['cv_g3', 'cv_g7'], 3: ['cv_g6'], 4: ['cv_g4'] },
  '03': { 1: ['lymph_g1', 'lymph_g2', 'lymph_g5', 'sim:lymph'], 2: ['lymph_g3'], 4: ['lymph_g6'], 5: ['lymph_g4'] },
  '04': { 2: ['ns_g7', 'ns_g8', 'ns_g13'], 3: ['ns_g12', 'sim:pathways'], 5: ['ns_g5'], 6: ['ns_g2', 'ns_g4'], 7: ['ns_g1', 'ns_g3'], 8: ['ns_g10', 'ns_g11', 'ns_g6'] },
  '05': { 0: ['msk_g1', 'msk_g6'], 3: ['msk_g9', 'msk_g5'], 5: ['msk_g2'], 6: ['msk_g7', 'msk_g8', 'sim:joints'], 7: ['msk_g3', 'msk_g4'] },
  '06': { 0: ['dig_g7'], 1: ['dig_g9'], 2: ['dig_g1', 'dig_g6'], 4: ['dig_g2'], 6: ['dig_g3', 'dig_g8'], 7: ['dig_g4', 'sim:gall'], 8: ['dig_g5'], 9: ['dig_g10', 'dig_g11'] },
  '07': { 0: ['ug_g1'], 2: ['ug_g2', 'sim:stones'], 4: ['ug_g3'], 5: ['ug_g5'], 6: ['ug_g7'], 7: ['ug_g4'], 8: ['ug_g6'] }
};
const SIMS = { lungs: 'Breathing simulator', heart: 'Heart valve simulator', lymph: 'Lymph route simulator', pathways: 'Nerve damage simulator', joints: 'Joint and nerve simulator', gall: 'Gallstone simulator', stones: 'Kidney stone simulator' };

export const SYSTEM_OF = { '00': 'terminology', '01': 'respiratory', '02': 'cardiovascular', '03': 'lymphatic', '04': 'nervous', '05': 'musculoskeletal', '06': 'digestive', '07': 'urogenital' };
export const stepById = (id) => STEPS[id];
const short = (t) => t.replace(/\s*\(.*?\)/g, '');

export function renderSection3dHtml(unitId, idx) {
  const list = SECTION_3D[unitId]?.[idx];
  if (!list) return '';
  const views = list.filter(x => !x.startsWith('sim:'));
  const sim = list.find(x => x.startsWith('sim:'));
  const simBtn = sim ? `<button type="button" class="sec3d-link" data-sim="${sim}">${SIMS[sim.slice(4)]}</button>` : '';
  if (!views.length) return `<p class="sec3d-only">Try it: ${simBtn}</p>`;
  const first = STEPS[views[0]];
  return `
    <figure class="sec3d" data-step="${first.id}">
      ${views.length > 1 ? `<div class="sec3d-tabs" role="group" aria-label="3D views">${views.map((id, i) => `<button type="button" data-view="${id}" aria-pressed="${i === 0}">${short(STEPS[id].title)}</button>`).join('')}</div>` : ''}
      <div class="sec3d-stage"><button type="button" class="sec3d-open" aria-label="Open in 3D: ${short(first.title)}"><img src="./assets/3d/${first.id}.webp" width="720" height="450" loading="lazy" decoding="async" alt="3D view: ${short(first.title)}"><span>Guide me in 3D</span></button></div>
      <figcaption><span class="sec3d-text"><strong>${short(first.title)}.</strong> ${first.lookFor || first.concept}</span>
        <span class="sec3d-foot"><button type="button" class="sec3d-link" data-tour>Full guided tour</button><button type="button" class="sec3d-link" data-lab>Explore freely</button>${simBtn}<button type="button" class="sec3d-link" data-shut hidden>Close 3D</button></span></figcaption>
    </figure>`;
}

let current = null; // { fig, go, still }

export function closeSection3d() {
  if (!current) return;
  const { fig, still } = current;
  current = null;
  import('./tools-host.js').then(h => { if (!current) h.cleanupTools(); });
  const stage = fig.querySelector('.sec3d-stage');
  fig.classList.remove('is-tour');
  stage.replaceChildren(still);
  fig.querySelector('[data-shut]').hidden = true;
  paint(fig);
}

function paint(fig) {
  const s = STEPS[fig.dataset.step];
  fig.querySelectorAll('[data-view]').forEach(b => b.setAttribute('aria-pressed', b.dataset.view === s.id));
  fig.querySelector('.sec3d-text').innerHTML = `<strong>${short(s.title)}.</strong> ${s.lookFor || s.concept}`;
  const img = fig.querySelector('.sec3d-open img');
  if (img) {
    img.src = `./assets/3d/${s.id}.webp`;
    img.alt = `3D view: ${short(s.title)}`;
    img.parentElement.setAttribute('aria-label', `Open in 3D: ${short(s.title)}`);
  }
}

async function openView(fig) {
  closeSection3d();
  const stage = fig.querySelector('.sec3d-stage');
  const me = current = { fig, go: null, still: stage.firstElementChild };
  fig.querySelector('[data-shut]').hidden = false;
  fig.classList.add('is-tour');
  try {
    const host = await import('./tools-host.js');
    const ids = [...fig.querySelectorAll('[data-view]')].map(b => b.dataset.view);
    const views = ids.length ? ids : [fig.dataset.step];
    const tour = await host.mountTourPlayer(stage, { system: STEPS[views[0]].system, stops: views, start: views.indexOf(fig.dataset.step) });
    if (current === me) me.go = tour?.jump;
  } catch {
    if (current !== me) return;
    closeSection3d();
    fig.querySelector('.sec3d-text').textContent = 'The 3D model could not open on this device. The picture above shows the same view.';
  }
}

export function mountSection3d(root, { onOpenFullTool }) {
  root.addEventListener('click', e => {
    const sim = e.target.closest('[data-sim]');
    if (sim) return onOpenFullTool(sim.dataset.sim);
    const fig = e.target.closest('.sec3d');
    if (!fig) return;
    if (e.target.closest('.sec3d-open')) return openView(fig);
    if (e.target.closest('[data-shut]')) return closeSection3d();
    if (e.target.closest('[data-tour]')) return onOpenFullTool(`tour:${STEPS[fig.dataset.step].system}`);
    if (e.target.closest('[data-lab]')) return onOpenFullTool(`atlas:${STEPS[fig.dataset.step].system}`);
    const view = e.target.closest('[data-view]');
    if (view) {
      fig.dataset.step = view.dataset.view;
      paint(fig);
      if (current?.fig === fig) current.go?.(fig.dataset.step);
    }
  });
}
