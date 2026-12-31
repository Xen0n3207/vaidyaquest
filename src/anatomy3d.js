import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import catalogRaw from './data/anatomy-catalog.json';
import { MARMA_PINS } from './data/bamsData.js';

const catalogMap = Object.fromEntries(catalogRaw.map(x => [x.key, x]));

const PRESETS = {
  full:    { pos: [0.22, 0.96, 3.08], target: [0, 0.88, 0] },
  head:    { pos: [0.16, 1.60, 0.72], target: [0, 1.56, 0] },
  chest:   { pos: [0.24, 1.30, 0.96], target: [0, 1.24, 0.02] },
  abdomen: { pos: [0.22, 1.04, 0.92], target: [0, 0.99, 0.02] },
  limbs:   { pos: [0.42, 0.56, 1.92], target: [0, 0.48, 0] }
};

export class Anatomy3DEngine {
  constructor(container, overlayEl, { onSelect, onProgress, onLoaded, onMarmaClick } = {}) {
    this.container = container;
    this.overlayEl = overlayEl;
    this.onSelect = onSelect || (() => {});
    this.onProgress = onProgress || (() => {});
    this.onLoaded = onLoaded || (() => {});
    this.onMarmaClick = onMarmaClick || (() => {});

    this.meshesByKey = new Map();
    this.systemGroups = new Map();
    this.origMaterials = new Map();
    this.meshBoxes = new Map();
    this.visibleSystems = { skin: false, muscles: false, skeleton: true, organs: true, vessels: true, nerves: true };
    this.targetKey = 'heart';
    this.targetLabel = 'TYPE ME';
    this.showTargetTag = true;
    this.showMarma = false;
    this.xrayDim = true;
    this.autoOrbit = true;
    this.paused = false;
    this.flying = false;
    this.flyPos = new THREE.Vector3();
    this.flyTarget = new THREE.Vector3();
    this.isLight = false;
    this.clock = new THREE.Clock();

    this._initScene();
    this._bindEvents();
    this._loadModel();
    this._animate();
  }

  _initScene() {
    const w = this.container.clientWidth || 640;
    const h = this.container.clientHeight || 460;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(40, w / h, 0.02, 40);
    this.camera.position.set(...PRESETS.full.pos);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    this.renderer.setSize(w, h);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;
    this.container.appendChild(this.renderer.domElement);

    // Studio 3-point lighting
    this.hemiLight = new THREE.HemisphereLight(0xeef5f2, 0x1e2228, 1.45);
    this.scene.add(this.hemiLight);
    const key = new THREE.DirectionalLight(0xfff7ea, 1.9);
    key.position.set(2.4, 3.2, 2.8);
    this.scene.add(key);
    const fill = new THREE.DirectionalLight(0xa7dcd0, 0.95);
    fill.position.set(-2.6, 1.8, 1.2);
    this.scene.add(fill);
    const rim = new THREE.DirectionalLight(0xe9c983, 1.05);
    rim.position.set(0.4, 2.4, -2.8);
    this.scene.add(rim);

    // Whisper-soft pedestal ring
    const ringGeo = new THREE.RingGeometry(0.42, 0.43, 96);
    this.ringMat = new THREE.MeshBasicMaterial({ color: 0x2bb68d, side: THREE.DoubleSide, transparent: true, opacity: 0.24 });
    const ring = new THREE.Mesh(ringGeo, this.ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.005;
    this.scene.add(ring);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.07;
    this.controls.minDistance = 0.25;
    this.controls.maxDistance = 5.5;
    this.controls.target.set(...PRESETS.full.target);
    this.controls.addEventListener('start', () => { this.flying = false; });

    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2();
    this.downPos = { x: 0, y: 0 };

    // Overlay DOM elements (Target badge + Marma pins)
    this.targetTagEl = document.createElement('div');
    this.targetTagEl.className = 'target-tag hidden';
    this.overlayEl.appendChild(this.targetTagEl);

    this.marmaEls = new Map();
    MARMA_PINS.forEach(mp => {
      const btn = document.createElement('button');
      btn.className = 'marma-pin hidden';
      btn.style.color = mp.color;
      btn.innerHTML = `<span style="width:6px;height:6px;border-radius:999px;background:${mp.color};display:inline-block;"></span>${mp.name}`;
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.onMarmaClick(mp);
      });
      this.overlayEl.appendChild(btn);
      this.marmaEls.set(mp.id, { el: btn, data: mp });
    });

    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(this.container);
  }

  _loadModel() {
    const loader = new GLTFLoader();
    loader.setMeshoptDecoder(MeshoptDecoder);
    loader.load(
      '/models/anatomy-male.glb',
      (gltf) => {
        this.root = gltf.scene;
        this.scene.add(this.root);

        this.root.updateMatrixWorld(true);
        const topGroups = ['skin', 'skeleton', 'muscles', 'organs', 'vessels', 'nerves'];
        topGroups.forEach(g => {
          const obj = this.root.getObjectByName(g);
          if (obj) this.systemGroups.set(g, obj);
        });

        this.root.traverse((obj) => {
          if (!obj.isMesh) return;
          const key = this._resolveKey(obj);
          if (!key) return;
          obj.userData.anatomyKey = key;
          obj.userData.origScale = obj.scale.clone();
          const meta = catalogMap[key];
          if (meta?.color && obj.material) {
            obj.material = obj.material.clone();
            obj.material.color.set(meta.color);
            if (key === 'skin') {
              obj.material.transparent = true;
              obj.material.opacity = 0.16;
              obj.material.depthWrite = false;
            }
          } else if (obj.material) {
            obj.material = obj.material.clone();
          }
          if (obj.material) {
            obj.material.roughness = 0.48;
            obj.material.metalness = 0.06;
            this.origMaterials.set(obj, {
              color: obj.material.color.clone(),
              opacity: obj.material.opacity,
              transparent: obj.material.transparent,
              depthWrite: obj.material.depthWrite,
              emissive: obj.material.emissive ? obj.material.emissive.clone() : new THREE.Color(0)
            });
          }
          if (!this.meshesByKey.has(key)) this.meshesByKey.set(key, []);
          this.meshesByKey.get(key).push(obj);
        });

        // Compute world bounding box per anatomy key
        for (const [key, list] of this.meshesByKey.entries()) {
          const box = new THREE.Box3();
          list.forEach(m => box.expandByObject(m));
          this.meshBoxes.set(key, box);
        }

        this.applyLayers();
        this.highlight(this.targetKey, false);
        this.onLoaded({ count: this.meshesByKey.size });
      },
      (ev) => {
        if (ev.total > 0) this.onProgress(Math.round((ev.loaded / ev.total) * 100));
        else this.onProgress(Math.min(92, Math.round(ev.loaded / 76000)));
      },
      (err) => {
        console.error('Failed to load GLB:', err);
        this.onProgress(-1);
      }
    );
  }

  _resolveKey(obj) {
    let cur = obj;
    while (cur && cur !== this.root) {
      if (catalogMap[cur.name]) return cur.name;
      cur = cur.parent;
    }
    return null;
  }

  setSystemVisible(sys, on) {
    this.visibleSystems[sys] = on;
    this.applyLayers();
  }

  setXrayDim(on) {
    this.xrayDim = on;
    this._updateHighlights(0);
  }

  setAutoOrbit(on) { this.autoOrbit = on; }

  setTheme(isLight) {
    this.isLight = !!isLight;
    if (this.hemiLight) {
      this.hemiLight.color.setHex(this.isLight ? 0xffffff : 0xeef5f2);
      this.hemiLight.groundColor.setHex(this.isLight ? 0xd9d5cc : 0x1e2228);
      this.hemiLight.intensity = this.isLight ? 1.65 : 1.45;
    }
    if (this.ringMat) {
      this.ringMat.color.setHex(this.isLight ? 0x138a67 : 0x2bb68d);
      this.ringMat.opacity = this.isLight ? 0.18 : 0.24;
    }
  }

  setShowMarma(on) {
    this.showMarma = on;
    if (!on) this.marmaEls.forEach(({ el }) => el.classList.add('hidden'));
  }

  setPreset(name) {
    const p = PRESETS[name] || PRESETS.full;
    this.flyPos.set(...p.pos);
    this.flyTarget.set(...p.target);
    this.flying = true;
  }

  applyLayers() {
    for (const [sys, grp] of this.systemGroups.entries()) {
      grp.visible = !!this.visibleSystems[sys];
    }
    // Always keep target mesh visible even if its system is turned off!
    const tList = this.meshesByKey.get(this.targetKey);
    if (tList) {
      tList.forEach(m => {
        let p = m.parent;
        while (p && p !== this.root) {
          if (this.systemGroups.has(p.name)) p.visible = true;
          p = p.parent;
        }
        m.visible = true;
      });
    }
  }

  highlight(key, fly = true, label = null) {
    this.targetKey = key;
    if (label !== null) this.targetLabel = label;
    // Ensure its system is visible
    const meta = catalogMap[key];
    if (meta && meta.system && meta.system !== 'skin') {
      const grp = this.systemGroups.get(meta.system);
      if (grp) grp.visible = true;
    }
    this.applyLayers();
    this._updateHighlights(0);

    if (fly && this.meshBoxes.has(key)) {
      const box = this.meshBoxes.get(key);
      const center = box.getCenter(new THREE.Vector3());
      const size = box.getSize(new THREE.Vector3());
      const maxDim = Math.max(size.x, size.y, size.z, 0.16);
      const dist = Math.min(2.6, Math.max(0.56, maxDim * 3.5));
      const dir = new THREE.Vector3(0.28, 0.08, 1.0).normalize();
      if (key === 'spinal_cord' || key === 'spine_lumbar') dir.set(0.32, 0.06, -1.0).normalize();
      if (key === 'cerebellum' || key === 'brainstem' || key === 'calf_r') dir.set(0.34, 0.1, -1.0).normalize();
      this.flyTarget.set(center.x, center.y - 0.02, center.z);
      this.flyPos.copy(this.flyTarget).addScaledVector(dir, dist);
      this.flying = true;
    }
  }

  _updateHighlights(pulse) {
    for (const [key, list] of this.meshesByKey.entries()) {
      const isTarget = key === this.targetKey;
      for (const m of list) {
        const orig = this.origMaterials.get(m);
        if (!orig || !m.material) continue;
        if (isTarget) {
          m.material.transparent = false;
          m.material.opacity = 1;
          m.material.depthWrite = true;
          m.material.color.setHex(0xffc84a);
          if (m.material.emissive) {
            m.material.emissive.setHex(0xd4831a);
            m.material.emissiveIntensity = 0.45 + pulse * 0.45;
          }
        } else if (this.xrayDim && this.targetKey) {
          const isSkin = key === 'skin';
          m.material.transparent = true;
          m.material.opacity = isSkin ? 0.08 : (catalogMap[key]?.system === 'skeleton' ? 0.28 : 0.18);
          m.material.depthWrite = false;
          m.material.color.copy(orig.color);
          if (m.material.emissive) { m.material.emissive.setHex(0x000000); m.material.emissiveIntensity = 0; }
        } else {
          m.material.transparent = orig.transparent;
          m.material.opacity = orig.opacity;
          m.material.depthWrite = orig.depthWrite;
          m.material.color.copy(orig.color);
          if (m.material.emissive) { m.material.emissive.copy(orig.emissive); m.material.emissiveIntensity = 0; }
        }
      }
    }
  }

  setTargetBadge(text, visible = true) {
    this.targetLabel = text;
    this.showTargetTag = visible;
  }

  setPaused(on) {
    this.paused = !!on;
    if (!this.paused) {
      requestAnimationFrame(() => this.resize());
    }
  }

  resize() {
    if (this.paused || !this.container.offsetParent) return;
    const w = this.container.clientWidth;
    const h = this.container.clientHeight;
    if (w < 10 || h < 10) return;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
  }

  _bindEvents() {
    const el = this.renderer.domElement;
    el.addEventListener('webglcontextlost', (e) => { e.preventDefault(); });
    el.addEventListener('webglcontextrestored', () => { this.resize(); this._updateHighlights(0); });
    el.addEventListener('pointerdown', (e) => {
      this.downPos = { x: e.clientX, y: e.clientY };
    });
    el.addEventListener('pointerup', (e) => {
      if (Math.hypot(e.clientX - this.downPos.x, e.clientY - this.downPos.y) > 6) return;
      const rect = el.getBoundingClientRect();
      this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      this.raycaster.setFromCamera(this.pointer, this.camera);
      const targets = [];
      for (const [k, list] of this.meshesByKey.entries()) {
        if (k === 'skin' && !this.visibleSystems.skin) continue;
        list.forEach(m => { if (m.visible && this._isHierarchyVisible(m)) targets.push(m); });
      }
      const hits = this.raycaster.intersectObjects(targets, false);
      if (hits.length > 0) {
        const key = hits[0].object.userData.anatomyKey;
        if (key) this.onSelect(key, catalogMap[key]);
      }
    });
  }

  _isHierarchyVisible(obj) {
    let p = obj;
    while (p) { if (!p.visible) return false; p = p.parent; }
    return true;
  }

  _projectToScreen(vec) {
    const p = vec.clone().project(this.camera);
    if (p.z > 1) return null;
    const w = this.container.clientWidth;
    const h = this.container.clientHeight;
    return { x: (p.x * 0.5 + 0.5) * w, y: (-p.y * 0.5 + 0.5) * h };
  }

  _animate() {
    this._raf = requestAnimationFrame(() => this._animate());
    if (this.paused || !this.container.offsetParent || this.container.clientWidth < 10) return;
    if (this.renderer.getContext().isContextLost()) return;
    const t = this.clock.getElapsedTime();
    const pulse = (Math.sin(t * 4.5) + 1) * 0.5;

    if (this.flying) {
      this.camera.position.lerp(this.flyPos, 0.085);
      this.controls.target.lerp(this.flyTarget, 0.095);
      if (this.camera.position.distanceTo(this.flyPos) < 0.015) this.flying = false;
    } else if (this.autoOrbit && this.root) {
      this.controls.autoRotate = true;
      this.controls.autoRotateSpeed = 0.8;
    } else {
      this.controls.autoRotate = false;
    }

    // Heartbeat pulse on the real heart mesh (preserving KHR_mesh_quantization base scale!)
    const hList = this.meshesByKey.get('heart');
    if (hList) {
      const beat = 1 + Math.pow(Math.max(0, Math.sin(t * 4.2)), 6) * 0.045;
      hList.forEach(m => {
        if (m.userData.origScale) m.scale.copy(m.userData.origScale).multiplyScalar(beat);
      });
    }

    // Live emissive shimmer on target
    const tList = this.meshesByKey.get(this.targetKey);
    if (tList) {
      tList.forEach(m => {
        if (m.material?.emissive) m.material.emissiveIntensity = 0.42 + pulse * 0.45;
      });
    }

    this.controls.update();
    this.renderer.render(this.scene, this.camera);

    const w = this.container.clientWidth;
    const h = this.container.clientHeight;

    // Update projected target badge
    if (this.showTargetTag && this.meshBoxes.has(this.targetKey)) {
      const center = this.meshBoxes.get(this.targetKey).getCenter(new THREE.Vector3());
      const sp = this._projectToScreen(center);
      if (sp) {
        this.targetTagEl.classList.remove('hidden');
        this.targetTagEl.style.left = `${Math.max(68, Math.min(w - 68, sp.x))}px`;
        this.targetTagEl.style.top = `${Math.max(42, Math.min(h - 28, sp.y))}px`;
        this.targetTagEl.textContent = this.targetLabel;
      } else this.targetTagEl.classList.add('hidden');
    } else this.targetTagEl.classList.add('hidden');

    // Update projected Marma pins on collision-free left/right staggered rails
    if (this.showMarma && this.meshBoxes.size > 0) {
      const items = [];
      for (const { el, data } of this.marmaEls.values()) {
        const box = this.meshBoxes.get(data.mesh);
        if (!box) { el.classList.add('hidden'); continue; }
        const c = box.getCenter(new THREE.Vector3());
        c.x += data.off[0]; c.y += data.off[1]; c.z += data.off[2];
        const sp = this._projectToScreen(c);
        if (sp && sp.y > 10 && sp.y < h - 10) {
          items.push({ el, x: sp.x, y: sp.y, side: ['shankha','hridaya_m','nabhi','kshipra','kati'].includes(data.id) ? 'L' : 'R' });
        } else el.classList.add('hidden');
      }
      const placeRail = (arr, isLeft) => {
        arr.sort((a, b) => a.y - b.y);
        let prevY = 38;
        arr.forEach(it => {
          const ly = Math.max(prevY + 26, Math.min(h - 52, it.y));
          prevY = ly;
          it.el.classList.remove('hidden');
          it.el.style.left = `${isLeft ? Math.max(68, Math.min(w * 0.34, it.x - 90)) : Math.max(w * 0.66, Math.min(w - 68, it.x + 90))}px`;
          it.el.style.top = `${ly}px`;
        });
      };
      placeRail(items.filter(x => x.side === 'L'), true);
      placeRail(items.filter(x => x.side === 'R'), false);
    }
  }

  destroy() {
    cancelAnimationFrame(this._raf);
    this.ro.disconnect();
    this.renderer.dispose();
  }
}
