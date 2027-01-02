// The cut-open beating heart, one phase at a time, for other lectures (shared/js/body-views.js: beat, tags).
import * as THREE from 'three';
import { beatingHeart, RING } from './motion.js';
import { stepById } from './section-3d.js';

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
// Where each name sits, clear of the valve itself
const SIDE = { tri: [-0.03, 0.022, 0.01], mit: [0.03, 0.022, 0.01], pul: [0.04, 0.012, 0], aor: [-0.045, 0.012, 0] };

export function playHeart(viewer, step, stage) {
  const base = stepById('cv_g1b'), [a, b] = step.beat;
  viewer.tour = { lit: null, flyMs: calm() ? 1 : 900, frame: null, onTap: null, undo: null };
  viewer.contextFocus = false;
  viewer.tourScene(base, {});
  const go = beatingHeart(viewer);
  viewer.tourLook(viewer.matchKeys(base.focusKeys), [0.06, 0.06, 0.4], 0.74);
  viewer.pins = Object.entries(step.tags).map(([k, label]) => ({ id: `valve-${k}`, label, pos: RING[k].c.clone().add(new THREE.Vector3(...SIDE[k])), meshes: [{ visible: true }], meshKeys: [] }));
  viewer.showLabels = viewer.pinsEnabled = true;
  // A thin line from each name to the valve it names
  const lead = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(Object.keys(step.tags).flatMap(k => [RING[k].c.clone(), RING[k].c.clone().add(new THREE.Vector3(...SIDE[k]))])), new THREE.LineBasicMaterial({ color: 0xffffff, depthTest: false, transparent: true, opacity: 0.85 }));
  lead.renderOrder = 999;
  viewer.scene.add(lead);

  const chip = document.createElement('div');
  chip.className = 'scene-chip';
  stage.append(chip);
  const pause = document.createElement('button');
  pause.type = 'button'; pause.className = 'scene-hold';
  stage.append(pause);
  let held = calm(), clock = a * go.ms, last = performance.now(), told = '';
  const name = () => { pause.textContent = held ? 'Play' : 'Pause'; };
  name();
  pause.addEventListener('click', () => { held = !held; last = performance.now(); name(); });
  if (held) clock = ((a + b) / 2) * go.ms;
  const rest = b - a < 1 ? 700 : 0;
  viewer.tour.frame = (now) => {
    if (!held) clock += Math.min(now - last, 100) * 0.6;
    last = now;
    if (clock > b * go.ms + rest * 0.6) clock = a * go.ms;
    const at = Math.min(clock, b * go.ms - 1);
    go(at);
    const text = go.phases.findLast(x => at / go.ms >= x[0])[1];
    if (text !== told) chip.textContent = told = text;
  };
  return () => { viewer.tour.frame = null; go.undo?.(); viewer.resetPose(); viewer.tour = null; viewer.pins = []; lead.removeFromParent(); lead.geometry.dispose(); lead.material.dispose(); chip.remove(); pause.remove(); };
}
