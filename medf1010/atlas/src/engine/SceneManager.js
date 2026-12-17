import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { getContactShadowTexture, getOrganicBumpTexture } from './ProceduralTextures.js';

export class SceneManager {
  constructor(canvas, onTick, onHover = null, onClick = null) {
    this.canvas = canvas;
    this.onTick = onTick;
    this.onHover = onHover;
    this.onClick = onClick;
    this.quizMode = false;
    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2();

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.18;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.localClippingEnabled = true;

    this.clipPlane = new THREE.Plane(new THREE.Vector3(0, 0, -1), 4.0);
    this.sliceActive = false;

    this.scene = new THREE.Scene();

    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
    this.scene.environment = this.envRT.texture;
    this.scene.environmentIntensity = 0.78;
    pmrem.dispose();

    this.camera = new THREE.PerspectiveCamera(42, 1, 0.1, 200);
    this.camera.position.set(0, 1.4, 9.5);

    this.controls = new OrbitControls(this.camera, canvas);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.06;
    this.controls.minDistance = 2.5;
    this.controls.maxDistance = 32;

    this._setupLights();
    this._setupBokehParticles();
    this._syncBokehTheme();
    this._onThemeChange = () => this._syncBokehTheme();
    window.addEventListener('med:settingschange', this._onThemeChange);

    this.focusBeacon = new THREE.Mesh(
      new THREE.TorusGeometry(0.32, 0.018, 10, 32),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.65, depthTest: false })
    );
    this.focusBeacon.visible = false;
    this.focusBeacon.renderOrder = 999;
    this.scene.add(this.focusBeacon);

    this.activeModule = null;
    this.state = {};
    this.paused = false;
    this.speed = 1.0;
    this.elapsed = 0;
    this.tween = null;
    this.timeTween = null;

    this._resizeObserver = new ResizeObserver(() => this.resize());
    if (canvas.parentElement) this._resizeObserver.observe(canvas.parentElement);
    this.resize();

    this._lastTime = performance.now();
    this._raf = requestAnimationFrame((now) => this._loop(now));

    this._onPointerMove = (e) => {
      if (!this.onHover || !this.activeModule) return;
      const rect = this.canvas.getBoundingClientRect();
      this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      this.raycaster.setFromCamera(this.pointer, this.camera);
      const hits = this.raycaster.intersectObjects(this.activeModule.group.children, true);
      let info = null;
      let hitMesh = null;
      for (const h of hits) {
        if (!this._isObjectVisible(h.object)) continue;
        let cur = h.object;
        while (cur) {
          if (cur.userData?.info) { info = cur.userData.info; hitMesh = h.object; break; }
          cur = cur.parent;
        }
        if (info) break;
      }
      this.canvas.style.cursor = info ? 'pointer' : 'grab';
      if (this._hoveredMesh && this._hoveredMesh !== hitMesh) {
        if (this._hoveredMesh.material && this._hoveredOrigEmissive !== undefined) {
          this._hoveredMesh.material.emissiveIntensity = this._hoveredOrigEmissive;
        }
        this._hoveredMesh = null;
      }
      if (info && hitMesh?.material && 'emissiveIntensity' in hitMesh.material) {
        const m = hitMesh;
        if (this._hoveredMesh !== m) {
          this._hoveredMesh = m;
          this._hoveredOrigEmissive = m.material.emissiveIntensity;
          m.material.emissiveIntensity = Math.min(1.0, (this._hoveredOrigEmissive || 0.1) + 0.35);
        }
      }
      this.onHover(this.quizMode ? null : info, e.clientX, e.clientY);
    };
    this._downPos = { x: 0, y: 0 };
    this._onPointerDown = (e) => {
      this._downPos = { x: e.clientX, y: e.clientY };
    };
    this._onPointerUp = (e) => {
      if (!this.onClick || !this.activeModule) return;
      const dist = Math.hypot(e.clientX - this._downPos.x, e.clientY - this._downPos.y);
      if (dist > 5) return;
      const rect = this.canvas.getBoundingClientRect();
      this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      this.raycaster.setFromCamera(this.pointer, this.camera);
      const hits = this.raycaster.intersectObjects(this.activeModule.group.children, true);
      for (const h of hits) {
        if (!this._isObjectVisible(h.object)) continue;
        let cur = h.object;
        while (cur) {
          if (cur.userData?.info) {
            const center = new THREE.Box3().setFromObject(cur).getCenter(new THREE.Vector3());
            this.onClick(cur.userData.info, center);
            return;
          }
          cur = cur.parent;
        }
      }
    };
    this._onPointerLeave = () => {
      this.canvas.style.cursor = 'grab';
      if (this._hoveredMesh?.material && this._hoveredOrigEmissive !== undefined) {
        this._hoveredMesh.material.emissiveIntensity = this._hoveredOrigEmissive;
      }
      this._hoveredMesh = null;
      if (this.onHover) this.onHover(null, 0, 0);
    };
    this.canvas.addEventListener('pointermove', this._onPointerMove);
    this.canvas.addEventListener('pointerdown', this._onPointerDown);
    this.canvas.addEventListener('pointerup', this._onPointerUp);
    this.canvas.addEventListener('pointerleave', this._onPointerLeave);
  }

  _setupLights() {
    this.scene.add(new THREE.HemisphereLight(0xfff1f2, 0x0b1220, 0.85));
    const key = new THREE.DirectionalLight(0xfff8f2, 2.25);
    key.position.set(6, 10, 8);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.bias = -0.0005;
    key.shadow.camera.left = -6;
    key.shadow.camera.right = 6;
    key.shadow.camera.top = 6;
    key.shadow.camera.bottom = -6;
    this.scene.add(key);

    const rim = new THREE.DirectionalLight(0x38bdf8, 1.15);
    rim.position.set(-8, 4, -7);
    this.scene.add(rim);

    const bounce = new THREE.DirectionalLight(0xfdba74, 0.45);
    bounce.position.set(0, -6, 5);
    this.scene.add(bounce);

    const contactShadow = new THREE.Mesh(
      new THREE.CircleGeometry(4.4, 48),
      new THREE.MeshBasicMaterial({ map: getContactShadowTexture(), transparent: true, depthWrite: false })
    );
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.position.y = -2.9;
    this.scene.add(contactShadow);
  }

  _setupBokehParticles() {
    const count = 90;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 26;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 16;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20 - 3;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.06,
      transparent: true,
      opacity: 0.25,
      depthWrite: false,
    });
    this.bokeh = new THREE.Points(geo, mat);
    this.scene.add(this.bokeh);
  }

  _syncBokehTheme() {
    if (!this.bokeh?.material) return;
    const isDark = document.documentElement.classList.contains('dark');
    this.bokeh.material.color.setHex(isDark ? 0xffffff : 0x64748b);
    this.bokeh.material.opacity = isDark ? 0.22 : 0.14;
  }

  mountTo(containerEl) {
    if (!containerEl) return;
    this._resizeObserver.disconnect();
    containerEl.appendChild(this.canvas);
    this._resizeObserver.observe(containerEl);
    this.resize();
  }

  resize() {
    const parent = this.canvas.parentElement;
    if (!parent) return;
    const w = Math.max(1, parent.clientWidth);
    const h = Math.max(1, parent.clientHeight);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
  }

  loadModule(mod) {
    if (this._hoveredMesh?.material && this._hoveredOrigEmissive !== undefined) {
      this._hoveredMesh.material.emissiveIntensity = this._hoveredOrigEmissive;
    }
    this._hoveredMesh = null;
    if (this.activeModule) {
      this.scene.remove(this.activeModule.group);
      this._disposeObject(this.activeModule.group);
    }
    this.setFocusPoint(null);
    this.timeTween = null;
    this.xrayMode = false;
    this.sliceActive = false;
    this.activeModule = mod;
    this.elapsed = 0;
    this.state = { ...(mod?.defaultState || {}) };
    if (mod) {
      const microBump = getOrganicBumpTexture('micro');
      mod.group.traverse((obj) => {
        if (!obj.isMesh || !obj.material) return;
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        for (const mat of mats) {
          if (mat.isMeshPhysicalMaterial || mat.isMeshStandardMaterial) {
            if (!mat.transparent) {
              obj.castShadow = true;
              obj.receiveShadow = true;
            }
            if (!mat.bumpMap && !mat.map) {
              mat.bumpMap = microBump;
              mat.bumpScale = 0.012;
            }
            mat.envMapIntensity = 1.15;
          }
        }
      });
      this.scene.add(mod.group);
      if (typeof mod.applyState === 'function') mod.applyState(this.state);
      const cam = mod.cameraPresets?.[0];
      if (cam) this.setCameraImmediate(cam.position, cam.target);
    }
  }

  setSlice(active, depth = 0.2) {
    this.sliceActive = Boolean(active);
    this.clipPlane.constant = depth;
    if (!this.activeModule?.group) return;
    this.activeModule.group.traverse((obj) => {
      if (!obj.isMesh || !obj.material) return;
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      for (const mat of mats) {
        mat.clippingPlanes = this.sliceActive ? [this.clipPlane] : [];
        mat.clipShadows = true;
        mat.needsUpdate = true;
      }
    });
  }

  setXRayMode(enabled) {
    this.xrayMode = Boolean(enabled);
    if (!this.activeModule?.group) return;
    this.activeModule.group.traverse((obj) => {
      if (!obj.isMesh || !obj.material) return;
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      for (const mat of mats) {
        if (!mat.userData._origXray) {
          mat.userData._origXray = {
            transparent: mat.transparent,
            opacity: mat.opacity,
            depthWrite: mat.depthWrite,
          };
        }
        const orig = mat.userData._origXray;
        if (this.xrayMode) {
          mat.transparent = true;
          mat.opacity = orig.transparent ? Math.min(orig.opacity, 0.14) : 0.32;
          mat.depthWrite = false;
        } else {
          mat.transparent = orig.transparent;
          mat.opacity = orig.opacity;
          mat.depthWrite = orig.depthWrite;
        }
        mat.needsUpdate = true;
      }
    });
  }

  setQuizMode(enabled) {
    this.quizMode = Boolean(enabled);
    if (this.quizMode && this.onHover) this.onHover(null, 0, 0);
  }

  _isObjectVisible(obj) {
    let cur = obj;
    while (cur) {
      if (!cur.visible) return false;
      cur = cur.parent;
    }
    return true;
  }

  getTaggedStructures() {
    if (!this.activeModule?.group) return [];
    const seen = new Map();
    this.activeModule.group.traverse((obj) => {
      if (this._isObjectVisible(obj) && obj.userData?.info?.title && !seen.has(obj.userData.info.title)) {
        seen.set(obj.userData.info.title, { ...obj.userData.info, object: obj });
      }
    });
    return Array.from(seen.values());
  }

  getProjectedLabels() {
    if (!this.activeModule?.group) return [];
    const w = this.canvas.clientWidth || 1;
    const h = this.canvas.clientHeight || 1;
    const items = this.getTaggedStructures();
    const v = new THREE.Vector3();
    const box = new THREE.Box3();
    const out = [];
    for (const item of items) {
      const obj = item.object;
      if (obj.isInstancedMesh) {
        obj.getWorldPosition(v);
      } else {
        box.setFromObject(obj);
        if (box.isEmpty()) obj.getWorldPosition(v);
        else box.getCenter(v);
      }
      v.project(this.camera);
      if (v.z > -1 && v.z < 1) {
        const x = (v.x * 0.5 + 0.5) * w;
        const y = (-v.y * 0.5 + 0.5) * h;
        if (x >= 24 && x <= w - 24 && y >= 24 && y <= h - 24) {
          out.push({ title: item.title, body: item.body, color: item.color, x, y });
        }
      }
    }
    return out;
  }

  tweenTime(targetTime, duration = 0.85) {
    const startTime = this.state.time ?? 0;
    this.timeTween = { t: 0, duration, startTime, endTime: targetTime };
  }

  setFocusPoint(targetArrOrNull) {
    if (!targetArrOrNull) {
      this.focusBeacon.visible = false;
      return;
    }
    this.focusBeacon.position.set(targetArrOrNull[0], targetArrOrNull[1], targetArrOrNull[2]);
    this.focusBeacon.visible = true;
  }

  setState(patch) {
    if ('time' in patch) this.timeTween = null;
    this.state = { ...this.state, ...patch };
    if (this.activeModule?.applyState) this.activeModule.applyState(this.state);
    if (this.activeModule?.update) this.activeModule.update(0, this.elapsed, this.state);
  }

  setSleeping(sleeping) {
    if (sleeping) {
      if (this._raf) {
        cancelAnimationFrame(this._raf);
        this._raf = null;
      }
      this._resizeObserver?.disconnect();
      this.loadModule(null);
    } else {
      this._lastTime = performance.now();
      if (!this._raf) {
        this._raf = requestAnimationFrame((now) => this._loop(now));
      }
    }
  }

  setCameraImmediate(pos, target = [0, 0, 0]) {
    this.tween = null;
    this.camera.position.set(pos[0], pos[1], pos[2]);
    this.controls.target.set(target[0], target[1], target[2]);
    this.controls.update();
  }

  focusCamera(pos, target = [0, 0, 0], duration = 0.7) {
    this.tween = {
      t: 0,
      duration,
      startPos: this.camera.position.clone(),
      endPos: new THREE.Vector3(...pos),
      startTarget: this.controls.target.clone(),
      endTarget: new THREE.Vector3(...target),
    };
  }

  _loop(now) {
    this._raf = requestAnimationFrame((t) => this._loop(t));
    const rawDt = Math.min((now - this._lastTime) / 1000, 0.05);
    this._lastTime = now;

    if (this.tween) {
      this.tween.t += rawDt / this.tween.duration;
      const k = Math.min(1, this.tween.t);
      const ease = 1 - Math.pow(1 - k, 3);
      this.camera.position.lerpVectors(this.tween.startPos, this.tween.endPos, ease);
      this.controls.target.lerpVectors(this.tween.startTarget, this.tween.endTarget, ease);
      if (k >= 1) this.tween = null;
    }

    if (this.timeTween) {
      this.timeTween.t += rawDt / this.timeTween.duration;
      const k = Math.min(1, this.timeTween.t);
      const ease = 1 - Math.pow(1 - k, 2);
      this.state.time = this.timeTween.startTime + (this.timeTween.endTime - this.timeTween.startTime) * ease;
      if (this.activeModule?.applyState) this.activeModule.applyState(this.state);
      if (this.activeModule?.update) this.activeModule.update(0, this.elapsed, this.state);
      if (k >= 1) this.timeTween = null;
    }

    this.controls.update();
    if (this.bokeh) this.bokeh.rotation.y += rawDt * 0.01;

    const dt = this.paused ? 0 : rawDt * this.speed;
    this.elapsed += dt;

    if (!this.paused && this.activeModule?.update) {
      this.activeModule.update(dt, this.elapsed, this.state);
    }
    if (this.focusBeacon.visible) {
      const s = 1 + Math.sin(this.elapsed * 4) * 0.14;
      this.focusBeacon.scale.setScalar(s);
      this.focusBeacon.quaternion.copy(this.camera.quaternion);
    }

    this.renderer.render(this.scene, this.camera);
    if (this.onTick) this.onTick(this.elapsed, this.state);
  }

  _disposeObject(obj) {
    obj.traverse((child) => {
      if (child.geometry) child.geometry.dispose();
      if (child.material) {
        const mats = Array.isArray(child.material) ? child.material : [child.material];
        for (const m of mats) m.dispose();
      }
    });
  }

  dispose() {
    if (this._raf) cancelAnimationFrame(this._raf);
    this._resizeObserver?.disconnect();
    this.canvas?.removeEventListener('pointermove', this._onPointerMove);
    this.canvas?.removeEventListener('pointerdown', this._onPointerDown);
    this.canvas?.removeEventListener('pointerleave', this._onPointerLeave);
    if (this._onThemeChange) window.removeEventListener('med:settingschange', this._onThemeChange);
    if (this.activeModule?.group) {
      this._disposeObject(this.activeModule.group);
      this.scene.remove(this.activeModule.group);
    }
    this.envRT?.dispose();
    this.controls?.dispose();
    this.renderer?.dispose();
  }
}
