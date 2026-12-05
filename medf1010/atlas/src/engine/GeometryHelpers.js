import * as THREE from 'three';

export function tagInfo(obj, title, body, color = '#38bdf8') {
  if (obj) obj.userData.info = { title, body, color };
  return obj;
}

export const CPK = {
  C: 0x334155,
  H: 0xf1f5f9,
  O: 0xef4444,
  N: 0x3b82f6,
  P: 0xf59e0b,
  S: 0xeab308,
  Fe: 0xd97706,
  Ca: 0x10b981,
  Na: 0xa855f7,
  Cl: 0x22c55e,
};

let _glowTexCache = {};

export function createGlowTexture(hexColor = '#38bdf8') {
  if (_glowTexCache[hexColor]) return _glowTexCache[hexColor];
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(size / 2, size / 2, 2, size / 2, size / 2, size / 2);
  grad.addColorStop(0, '#ffffff');
  grad.addColorStop(0.25, hexColor);
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  _glowTexCache[hexColor] = tex;
  return tex;
}

export function createGlowSprite(hexColor = '#38bdf8', scale = 0.6) {
  const mat = new THREE.SpriteMaterial({
    map: createGlowTexture(hexColor),
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    opacity: 0.85,
  });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(scale, scale, 1);
  return sprite;
}

export function createAtom(element = 'C', radius = 0.25, emissiveIntensity = 0.12) {
  const color = CPK[element] ?? 0x94a3b8;
  const geo = new THREE.SphereGeometry(radius, 24, 18);
  const mat = new THREE.MeshPhysicalMaterial({
    color,
    roughness: 0.22,
    metalness: element === 'Fe' ? 0.55 : 0.08,
    clearcoat: 0.6,
    clearcoatRoughness: 0.15,
    emissive: color,
    emissiveIntensity,
  });
  return new THREE.Mesh(geo, mat);
}

export function createBond(p1, p2, radius = 0.055, color = 0x94a3b8) {
  const dir = new THREE.Vector3().subVectors(p2, p1);
  const len = dir.length();
  const geo = new THREE.CylinderGeometry(radius, radius, len, 12);
  const mat = new THREE.MeshStandardMaterial({
    color,
    roughness: 0.35,
    metalness: 0.15,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.copy(p1).add(p2).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  return mesh;
}

export function createDashedBond(p1, p2, color = 0x38bdf8) {
  const geo = new THREE.BufferGeometry().setFromPoints([p1, p2]);
  const mat = new THREE.LineDashedMaterial({
    color,
    dashSize: 0.14,
    gapSize: 0.1,
    transparent: true,
    opacity: 0.8,
  });
  const line = new THREE.Line(geo, mat);
  line.computeLineDistances();
  return line;
}

export function createPhospholipid(headColor = 0x38bdf8, tailColor = 0xfbbf24) {
  const g = new THREE.Group();
  const head = new THREE.Mesh(
    new THREE.SphereGeometry(0.14, 16, 12),
    new THREE.MeshPhysicalMaterial({
      color: headColor,
      roughness: 0.2,
      clearcoat: 0.7,
      emissive: headColor,
      emissiveIntensity: 0.15,
    })
  );
  head.position.y = 0.42;
  g.add(head);

  const tailMat = new THREE.MeshStandardMaterial({
    color: tailColor,
    roughness: 0.45,
    metalness: 0.05,
  });
  for (const xOff of [-0.05, 0.05]) {
    const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.02, 0.55, 8), tailMat);
    tail.position.set(xOff, 0.08, 0);
    if (xOff > 0) tail.rotation.z = 0.08;
    g.add(tail);
  }
  return g;
}

export function createAlphaHelix(turns = 3.5, radius = 0.45, height = 3.2, color = 0x38bdf8) {
  const pts = [];
  const steps = 80;
  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    const angle = u * turns * Math.PI * 2;
    pts.push(new THREE.Vector3(Math.cos(angle) * radius, (u - 0.5) * height, Math.sin(angle) * radius));
  }
  const curve = new THREE.CatmullRomCurve3(pts);
  const geo = new THREE.TubeGeometry(curve, 90, 0.11, 14, false);
  const mat = new THREE.MeshPhysicalMaterial({
    color,
    roughness: 0.25,
    clearcoat: 0.5,
    emissive: color,
    emissiveIntensity: 0.15,
  });
  return new THREE.Mesh(geo, mat);
}

export function createBiconcaveRBC(color = 0xdc2626) {
  const pts = [];
  const steps = 28;
  for (let i = 0; i <= steps; i++) {
    const r = (i / steps) * 0.65;
    // Biconcave profile
    const y = 0.22 * Math.sqrt(Math.max(0, 1 - (r / 0.65) ** 2)) * (0.28 + 1.45 * (r / 0.65) ** 2);
    pts.push(new THREE.Vector2(r, y));
  }
  for (let i = steps; i >= 0; i--) {
    const r = (i / steps) * 0.65;
    const y = -0.22 * Math.sqrt(Math.max(0, 1 - (r / 0.65) ** 2)) * (0.28 + 1.45 * (r / 0.65) ** 2);
    pts.push(new THREE.Vector2(r, y));
  }
  const geo = new THREE.LatheGeometry(pts, 32);
  const mat = new THREE.MeshPhysicalMaterial({
    color,
    roughness: 0.3,
    clearcoat: 0.65,
    emissive: 0x7f1d1d,
    emissiveIntensity: 0.22,
  });
  return new THREE.Mesh(geo, mat);
}

export function createAntibodyY(color = 0x38bdf8) {
  const g = new THREE.Group();
  const mat = new THREE.MeshPhysicalMaterial({
    color,
    roughness: 0.25,
    clearcoat: 0.5,
    emissive: color,
    emissiveIntensity: 0.25,
  });
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.32, 10), mat);
  stem.position.y = -0.14;
  g.add(stem);

  for (const dir of [-1, 1]) {
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.28, 10), mat);
    arm.position.set(dir * 0.11, 0.1, 0);
    arm.rotation.z = -dir * 0.58;
    g.add(arm);

    const tip = new THREE.Mesh(
      new THREE.SphereGeometry(0.05, 10, 10),
      new THREE.MeshStandardMaterial({ color: 0x34d399, emissive: 0x34d399, emissiveIntensity: 0.8 })
    );
    tip.position.set(dir * 0.19, 0.21, 0);
    g.add(tip);
  }
  return g;
}
