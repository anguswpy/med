import * as THREE from 'three';

const _cache = {};

function makeCanvas(size = 512) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  return [c, c.getContext('2d')];
}

/**
 * Generates crinkled organic adventitia albedo + bump textures
 * and striated crimson tunica media cross-section texture.
 */
export function getVesselWallTextures() {
  if (_cache.vessel) return _cache.vessel;

  // 1. Outer crinkled coral-pink adventitia albedo + bump
  const [c1, ctx1] = makeCanvas(512);
  ctx1.fillStyle = '#d98a88';
  ctx1.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 420; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const r = 10 + Math.random() * 32;
    ctx1.fillStyle = i % 2 === 0 ? 'rgba(180, 95, 95, 0.16)' : 'rgba(245, 185, 180, 0.16)';
    ctx1.beginPath();
    ctx1.arc(x, y, r, 0, Math.PI * 2);
    ctx1.fill();
  }
  const adventitiaMap = new THREE.CanvasTexture(c1);
  adventitiaMap.wrapS = adventitiaMap.wrapT = THREE.RepeatWrapping;
  adventitiaMap.repeat.set(3, 1.5);
  adventitiaMap.colorSpace = THREE.SRGBColorSpace;

  // 2. Striated crimson tunica media cross-section
  const [c2, ctx2] = makeCanvas(256);
  ctx2.fillStyle = '#9e2a3b';
  ctx2.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 14) {
    ctx2.fillStyle = y % 28 === 0 ? 'rgba(245, 200, 200, 0.45)' : 'rgba(120, 20, 35, 0.45)';
    ctx2.fillRect(0, y, 256, 5);
  }
  const mediaMap = new THREE.CanvasTexture(c2);
  mediaMap.wrapS = mediaMap.wrapT = THREE.RepeatWrapping;
  mediaMap.colorSpace = THREE.SRGBColorSpace;

  _cache.vessel = { adventitiaMap, mediaMap };
  return _cache.vessel;
}

/**
 * Generates an organic cellular bump map for wet biological surfaces.
 */
export function getOrganicBumpTexture(key = 'default', base = '#808080') {
  if (_cache[`bump_${key}`]) return _cache[`bump_${key}`];
  const [c, ctx] = makeCanvas(256);
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 240; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    const r = 6 + Math.random() * 22;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.12)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  _cache[`bump_${key}`] = tex;
  return tex;
}

/**
 * Generates a soft radial ground contact shadow texture (CellNaut-style grounding).
 */
export function getContactShadowTexture() {
  if (_cache.contactShadow) return _cache.contactShadow;
  const [c, ctx] = makeCanvas(256);
  const g = ctx.createRadialGradient(128, 128, 12, 128, 128, 124);
  g.addColorStop(0, 'rgba(0, 0, 0, 0.58)');
  g.addColorStop(0.55, 'rgba(0, 0, 0, 0.22)');
  g.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  _cache.contactShadow = tex;
  return tex;
}
