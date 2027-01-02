// The MEDU1110 3D body inside another course's lecture section: a still picture first, the real model on tap.
import { BODY_VIEWS } from './body-views.js';

const IMG = '../medu1110/assets/3d/';
const find = (fig) => BODY_VIEWS[fig.dataset.body].find(v => v.id === fig.dataset.step);
const words = (v) => `<strong>${v.title}.</strong> ${v.say}`;

export function renderBodyHtml(id) {
  const list = BODY_VIEWS[id], v = list[0];
  return `
    <figure class="sec3d" data-body="${id}" data-step="${v.id}">
      <div class="sec3d-tabs" role="group" aria-label="3D views">${list.map((x, i) => `<button type="button" data-view="${x.id}" aria-pressed="${i === 0}">${x.title}</button>`).join('')}</div>
      <div class="sec3d-stage"><button type="button" class="sec3d-open" aria-label="Turn it in 3D: ${v.title}"><img src="${IMG}${v.id}.webp" width="720" height="450" loading="lazy" decoding="async" alt="3D view: ${v.title}"><span>Turn it in 3D</span></button></div>
      <figcaption><span class="sec3d-text" aria-live="polite">${words(v)}</span>
        <span class="sec3d-foot"><button type="button" class="sec3d-link" data-shut hidden>Close 3D</button></span></figcaption>
    </figure>`;
}

let current = null; // { fig, go, still }

export function closeBody() {
  if (!current) return;
  const { fig, still } = current;
  current = null;
  import('../../medu1110/js/tools-host.js').then(h => { if (!current) h.cleanupTools(); }).catch(() => {});
  fig.querySelector('.sec3d-stage').replaceChildren(still);
  fig.querySelector('[data-shut]').hidden = true;
  paint(fig);
}

function paint(fig) {
  const v = find(fig), img = fig.querySelector('.sec3d-open img');
  fig.querySelectorAll('[data-view]').forEach(b => b.setAttribute('aria-pressed', b.dataset.view === v.id));
  fig.querySelector('.sec3d-text').innerHTML = words(v);
  if (!img) return;
  img.src = `${IMG}${v.id}.webp`;
  img.alt = `3D view: ${v.title}`;
  img.parentElement.setAttribute('aria-label', `Turn it in 3D: ${v.title}`);
}

async function open(fig) {
  closeBody();
  const stage = fig.querySelector('.sec3d-stage');
  const me = current = { fig, go: null, still: stage.firstElementChild };
  fig.querySelector('[data-shut]').hidden = false;
  try {
    const host = await import('../../medu1110/js/tools-host.js');
    if (current !== me) return;
    const go = await host.mountStepViewer(stage, find(fig));
    if (current !== me) return;
    me.go = go;
    go?.(find(fig)); // the view may have changed while loading
  } catch {
    if (current !== me) return;
    closeBody();
    fig.querySelector('.sec3d-text').textContent = 'The 3D model could not open on this device. The picture above shows the same view.';
  }
}

export function mountBodies(root) {
  root.querySelectorAll('[data-body]').forEach(fig => fig.addEventListener('click', e => {
    if (e.target.closest('.sec3d-open')) { import('./scene3d.js').then(s => s.closeScene()); return open(fig); }
    if (e.target.closest('[data-shut]')) return closeBody();
    const b = e.target.closest('[data-view]');
    if (!b) return;
    fig.dataset.step = b.dataset.view;
    paint(fig);
    if (current?.fig === fig) current.go?.(find(fig));
  }));
}
