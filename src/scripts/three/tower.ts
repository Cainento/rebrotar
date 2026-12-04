// Hero 3D: a stylized Rebrotar hydroponic tower that "prints" itself, then grows.
// Stylized brand model — replace with the real Torre Rebrotar GLB once it exists.
import * as THREE from 'three';

const COL = {
  papel: new THREE.Color('#EFE8D6'),
  sol: new THREE.Color('#FFB938'),
  solar: new THREE.Color('#FF6A3D'),
  broto: new THREE.Color('#C3E14B'),
  folha: new THREE.Color('#3E9B4F'),
  agua: new THREE.Color('#7FD3DE'),
  floresta: new THREE.Color('#0F2E28'),
};

const R = 0.44;           // column radius
const Y0 = 0.82;          // column start (top of reservoir)
const Y1 = 6.1;           // column end
const LAYER = 0.052;      // layer height
const T_COLUMN = [0.45, 2.9]; // print time window (s)

const easeOutBack = (t: number) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));

// seeded random so every visit builds the same plant
let seed = 7;
const rand = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

function leafGeometry(len: number, width: number, bend: number, cup: number) {
  const nu = 10, nv = 6, pos: number[] = [], idx: number[] = [];
  for (let i = 0; i <= nu; i++) {
    const u = i / nu, w = width * Math.sin(Math.PI * Math.pow(u, 0.75)) * 0.5;
    for (let j = 0; j <= nv; j++) {
      const v = (j / nv) * 2 - 1;
      pos.push(v * w, u * len, bend * u * u * len + cup * v * v * w);
    }
  }
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
    const a = i * (nv + 1) + j, b = a + nv + 1;
    idx.push(a, b, a + 1, b, b + 1, a + 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

// every leaf is a damped spring: the pointer brushes it, it swings back
type Leaf = { mesh: THREE.Mesh; base: number; tip: THREE.Vector3; ox: number; oz: number; vx: number; vz: number; phase: number };

function plant(size: number, leaves: number, mats: THREE.Material[], out: Leaf[]) {
  const group = new THREE.Group();
  for (let i = 0; i < leaves; i++) {
    const a = (i / leaves) * Math.PI * 2 + rand() * 0.5;
    const len = size * (0.7 + rand() * 0.5);
    const geo = leafGeometry(len, len * 0.62, 0.35 + rand() * 0.3, 0.25);
    const m = new THREE.Mesh(geo, mats[Math.floor(rand() * mats.length)]);
    const pivot = new THREE.Group();
    pivot.rotation.y = a;
    m.rotation.x = 0.35 + rand() * 0.55; // tilt outwards
    out.push({ mesh: m, base: m.rotation.x, tip: new THREE.Vector3(0, len * 0.7, 0), ox: 0, oz: 0, vx: 0, vz: 0, phase: rand() * Math.PI * 2 });
    pivot.add(m);
    group.add(pivot);
  }
  group.scale.setScalar(0.0001);
  return group;
}

export interface TowerHandle { dispose(): void; setScroll(p: number): void; }

export function mountTower(container: HTMLElement, opts: { reducedMotion?: boolean; onReady?: () => void } = {}): TowerHandle {
  const reduced = !!opts.reducedMotion;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100);
  camera.position.set(0, 4.4, 18.5);
  const target = new THREE.Vector3(0, 3.5, 0);

  // light: warm sun from behind, soft sky, cool fill
  scene.add(new THREE.HemisphereLight('#FFE9C2', '#0F2E28', 1.1));
  const key = new THREE.DirectionalLight('#FFF4E0', 2.2); key.position.set(-5, 8, 7); scene.add(key);
  const rim = new THREE.DirectionalLight('#FFB938', 3.2); rim.position.set(6, 5, -6); scene.add(rim);
  const fill = new THREE.DirectionalLight('#7FD3DE', 0.6); fill.position.set(4, 1, 6); scene.add(fill);

  const tower = new THREE.Group();
  scene.add(tower);

  // pot (the recycled-plastic end of the story: warm), printed too: tapered wall in visible layers
  const potPts = [new THREE.Vector2(0.001, 0), new THREE.Vector2(0.8, 0), new THREE.Vector2(0.86, 0.03)];
  for (let y = 0.05, k = 0; y <= 0.66; y += 0.04, k++) {
    const r = 0.86 + ((y - 0.03) / 0.63) * 0.2;
    potPts.push(new THREE.Vector2(r + 0.012, y), new THREE.Vector2(r + (k % 2 ? 0.004 : 0.016), y + 0.02));
  }
  const resMat = new THREE.MeshStandardMaterial({ color: COL.solar, roughness: 0.6, metalness: 0.0, side: THREE.DoubleSide });
  const reservoir = new THREE.Mesh(new THREE.LatheGeometry(potPts, 56), resMat);
  tower.add(reservoir);
  // rolled rim
  const rimPts = [[1.04, 0.64], [1.2, 0.65], [1.25, 0.69], [1.26, 0.8], [1.22, 0.87], [1.12, 0.88], [1.06, 0.85], [1.05, 0.78]].map(([x, y]) => new THREE.Vector2(x, y));
  const lid = new THREE.Mesh(new THREE.LatheGeometry(rimPts, 56), new THREE.MeshStandardMaterial({ color: COL.sol, roughness: 0.5, side: THREE.DoubleSide }));
  tower.add(lid);
  // lid over the nutrient reservoir: gently domed, with a collar around the column and a fill cap
  const lidMat = lid.material as THREE.MeshStandardMaterial;
  const lidPts = [[1.2, 0.84], [1.16, 0.9], [0.9, 0.95], [0.62, 0.97], [0.56, 0.99], [0.54, 1.08], [0.5, 1.1], [0.46, 1.1]].map(([x, y]) => new THREE.Vector2(x, y));
  lid.add(new THREE.Mesh(new THREE.LatheGeometry(lidPts, 56), lidMat));
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.15, 0.1, 24), new THREE.MeshStandardMaterial({ color: COL.papel, roughness: 0.45 }));
  cap.position.set(0.82, 0.98, 0.42);
  lid.add(cap);
  reservoir.scale.setScalar(0.0001); lid.scale.setScalar(0.0001);

  // printed column: one instance per layer
  const n = Math.round((Y1 - Y0) / LAYER);
  const ringGeo = new THREE.CylinderGeometry(R, R, LAYER * 0.86, 40, 1, false);
  ringGeo.translate(0, LAYER * 0.43, 0);
  const ringMat = new THREE.MeshStandardMaterial({ roughness: 0.42, metalness: 0.0 });
  const rings = new THREE.InstancedMesh(ringGeo, ringMat, n);
  const dummy = new THREE.Object3D();
  const tmpC = new THREE.Color();
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    tmpC.copy(COL.sol).lerp(COL.papel, clamp01(t * 3.2)); // warm at the base, paper above
    rings.setColorAt(i, tmpC);
  }
  tower.add(rings);
  const ringScale = new Float32Array(n);
  let ringsInit = false;
  const ringJitter = Float32Array.from({ length: n }, () => 1 + (rand() - 0.5) * 0.012);

  // nozzle: glowing point that lays the layers
  const nozzle = new THREE.Mesh(new THREE.SphereGeometry(0.07, 16, 16), new THREE.MeshBasicMaterial({ color: '#FFD27A' }));
  const nozzleLight = new THREE.PointLight('#FFB938', 0, 3, 2);
  nozzle.add(nozzleLight);
  tower.add(nozzle);

  // pods + plants
  const podMat = new THREE.MeshStandardMaterial({ color: COL.papel, roughness: 0.45, side: THREE.DoubleSide });
  const leafMats = [
    new THREE.MeshStandardMaterial({ color: COL.broto, roughness: 0.6, side: THREE.DoubleSide }),
    new THREE.MeshStandardMaterial({ color: new THREE.Color('#9BCB3F'), roughness: 0.6, side: THREE.DoubleSide }),
    new THREE.MeshStandardMaterial({ color: COL.folha, roughness: 0.6, side: THREE.DoubleSide }),
  ];
  const cupGeo = new THREE.LatheGeometry([new THREE.Vector2(0.001, 0), new THREE.Vector2(0.13, 0.02), new THREE.Vector2(0.21, 0.34), new THREE.Vector2(0.24, 0.36)], 28);
  type Pod = { pod: THREE.Group; plant: THREE.Group; y: number; tGrow: number };
  const pods: Pod[] = [];
  const leaves: Leaf[] = [];
  const levels = [1.5, 2.55, 3.6, 4.65];
  levels.forEach((y, li) => {
    for (let k = 0; k < 3; k++) {
      const a = (k / 3) * Math.PI * 2 + li * (Math.PI / 3);
      const holder = new THREE.Group();
      holder.position.set(Math.cos(a) * (R - 0.04), y, Math.sin(a) * (R - 0.04));
      holder.rotation.y = -a + Math.PI / 2;
      const pod = new THREE.Group();
      const cup = new THREE.Mesh(cupGeo, podMat);
      cup.rotation.x = 0.75; // tilt outward and up
      pod.add(cup);
      pod.scale.setScalar(0.0001);
      holder.add(pod);
      const p = plant(0.62, 7, leafMats, leaves);
      p.position.set(0, 0.28, 0.2);
      p.rotation.x = 0.55;
      holder.add(p);
      tower.add(holder);
      pods.push({ pod, plant: p, y, tGrow: 3.0 + li * 0.18 + k * 0.08 });
    }
  });
  const top = plant(1.05, 9, leafMats, leaves);
  top.position.y = Y1 + 0.05;
  tower.add(top);
  const topGrow = 3.9;

  // water mist falling along the column
  const dropCount = 70;
  const dropGeo = new THREE.BufferGeometry();
  const dropPos = new Float32Array(dropCount * 3);
  const dropSpeed = new Float32Array(dropCount);
  for (let i = 0; i < dropCount; i++) {
    const a = rand() * Math.PI * 2, r = R + 0.25 + rand() * 0.7;
    dropPos.set([Math.cos(a) * r, Y0 + rand() * (Y1 - Y0), Math.sin(a) * r], i * 3);
    dropSpeed[i] = 0.4 + rand() * 0.7;
  }
  dropGeo.setAttribute('position', new THREE.BufferAttribute(dropPos, 3));
  const drops = new THREE.Points(dropGeo, new THREE.PointsMaterial({ color: COL.agua, size: 0.045, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
  tower.add(drops);

  // ---------- sizing ----------
  const view = { w: 1, h: 1 }; // cached: reading layout every frame would force reflows
  const resize = () => {
    const w = container.clientWidth, h = container.clientHeight;
    if (!w || !h) return;
    view.w = w; view.h = h;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // keep the tower framed on narrow screens
    camera.fov = w / h < 0.8 ? 34 : 28;
    camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(container);
  resize();

  // ---------- interaction ----------
  // pointer anywhere on the page: gentle parallax
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  // pointer over the canvas: brushes the leaves (canvas px + velocity in px/s)
  const brush = { x: -1e4, y: -1e4, vx: 0, vy: 0, t: 0, over: false };
  const canvas = renderer.domElement;
  canvas.style.touchAction = 'pan-y'; // vertical swipes still scroll the page
  canvas.style.cursor = 'grab';
  const onMove = (e: PointerEvent) => {
    pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
    const r = canvas.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    const now = performance.now(), dt = Math.max(8, now - brush.t) / 1000;
    brush.over = x >= 0 && y >= 0 && x <= r.width && y <= r.height;
    if (brush.t) { brush.vx = (x - brush.x) / dt; brush.vy = (y - brush.y) / dt; }
    brush.x = x; brush.y = y; brush.t = now;
    if (drag.on) {
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      drag.x = e.clientX; drag.y = e.clientY;
      tower.rotation.y += dx * 0.011;
      drag.vel = (dx * 0.011) / dt;
      drag.tilt = THREE.MathUtils.clamp(drag.tilt + dy * 0.004, -0.35, 0.35);
    }
  };
  window.addEventListener('pointermove', onMove, { passive: true });

  // drag to turn the tower (with inertia)
  const drag = { on: false, id: -1, x: 0, y: 0, vel: 0, tilt: 0 };
  const onDown = (e: PointerEvent) => {
    if (e.button !== 0) return;
    drag.on = true; drag.id = e.pointerId; drag.x = e.clientX; drag.y = e.clientY; drag.vel = 0;
    canvas.setPointerCapture(e.pointerId);
    canvas.style.cursor = 'grabbing';
  };
  const onUp = (e: PointerEvent) => {
    if (!drag.on || e.pointerId !== drag.id) return;
    drag.on = false;
    canvas.style.cursor = 'grab';
  };
  canvas.addEventListener('pointerdown', onDown);
  canvas.addEventListener('pointerup', onUp);
  canvas.addEventListener('pointercancel', onUp);
  canvas.addEventListener('pointerleave', () => { brush.over = false; });
  let scroll = 0;

  const tipV = new THREE.Vector3();
  function rustle(dt: number, time: number) {
    const { w, h } = view;
    const speed = Math.hypot(brush.vx, brush.vy);
    const active = brush.over && !drag.on && speed > 40 && performance.now() - brush.t < 120;
    const radius = Math.max(46, Math.min(w, h) * 0.075);
    const k = 70, c = 6.5, amp = Math.min(speed, 2400) / 2400;
    for (const L of leaves) {
      if (active) {
        tipV.copy(L.tip);
        L.mesh.localToWorld(tipV).project(camera);
        const sx = (tipV.x + 1) * 0.5 * w, sy = (1 - tipV.y) * 0.5 * h;
        const d = Math.hypot(sx - brush.x, sy - brush.y);
        if (d < radius) {
          const f = (1 - d / radius) * amp * 26 * dt * 60;
          L.vx += (brush.vy / (speed || 1)) * f * 0.35 + (rand() - 0.5) * f * 0.2;
          L.vz += -(brush.vx / (speed || 1)) * f * 0.35;
        }
      }
      const moving = Math.abs(L.vx) + Math.abs(L.vz) + Math.abs(L.ox) + Math.abs(L.oz) > 1e-4;
      if (moving) {
        L.vx += (-k * L.ox - c * L.vx) * dt;
        L.vz += (-k * L.oz - c * L.vz) * dt;
        L.ox = THREE.MathUtils.clamp(L.ox + L.vx * dt, -0.9, 0.9);
        L.oz = THREE.MathUtils.clamp(L.oz + L.vz * dt, -0.9, 0.9);
      } else if (reduced) continue; // at rest and no idle sway: nothing to update
      const idle = reduced ? 0 : Math.sin(time * 1.7 + L.phase) * 0.035;
      L.mesh.rotation.set(L.base + L.ox + idle, 0, L.oz + idle * 0.5); // one update instead of two
    }
  }

  // ---------- loop ----------
  let ready = false, visible = true, raf = 0, last = performance.now(), t = reduced ? 99 : 0, spin = 0.6;
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) loop(); }, { threshold: 0 });
  io.observe(container);
  const onVis = () => { if (!document.hidden) { last = performance.now(); loop(); } };
  document.addEventListener('visibilitychange', onVis);

  function update(dt: number) {
    t += dt;
    // reservoir pops in
    const tb = easeOutBack(clamp01(t / 0.55));
    reservoir.scale.setScalar(Math.max(tb, 0.0001));
    lid.scale.setScalar(Math.max(easeOutBack(clamp01((t - 0.2) / 0.45)), 0.0001));

    // column prints layer by layer
    const pt = clamp01((t - T_COLUMN[0]) / (T_COLUMN[1] - T_COLUMN[0]));
    const head = pt * n;
    for (let i = 0; i < n; i++) {
      const s = clamp01(head - i);
      if (ringsInit && s === ringScale[i]) continue;
      ringScale[i] = s;
      dummy.position.set(0, Y0 + i * LAYER, 0);
      const r = s === 0 ? 0.0001 : ringJitter[i] * (0.55 + 0.45 * easeOutCubic(s));
      dummy.scale.set(r, s === 0 ? 0.0001 : 1, r);
      dummy.updateMatrix();
      rings.setMatrixAt(i, dummy.matrix);
    }
    ringsInit = true;
    rings.instanceMatrix.needsUpdate = true;

    // nozzle orbits the current layer
    const printing = pt > 0 && pt < 1;
    nozzle.visible = printing;
    nozzleLight.intensity = printing ? 2.2 : 0;
    if (printing) {
      const a = t * 26;
      nozzle.position.set(Math.cos(a) * R, Y0 + head * LAYER + 0.05, Math.sin(a) * R);
    }

    // pods appear as the print passes them; plants grow after
    const headY = Y0 + head * LAYER;
    for (const p of pods) {
      const ps = headY > p.y ? easeOutBack(clamp01((headY - p.y) / 0.35)) : 0;
      p.pod.scale.setScalar(Math.max(ps, 0.0001));
      const g = easeOutBack(clamp01((t - p.tGrow) / 0.9));
      p.plant.scale.setScalar(Math.max(g, 0.0001));
    }
    top.scale.setScalar(Math.max(easeOutBack(clamp01((t - topGrow) / 1.1)), 0.0001));

    // mist once the plants are in
    const mist = clamp01((t - 4.2) / 1.2);
    (drops.material as THREE.PointsMaterial).opacity = mist * 0.85;
    if (mist > 0) {
      for (let i = 0; i < dropCount; i++) {
        let y = dropPos[i * 3 + 1] - dropSpeed[i] * dt;
        if (y < Y0) y = Y1;
        dropPos[i * 3 + 1] = y;
      }
      dropGeo.attributes.position.needsUpdate = true;
    }

    // idle motion + drag inertia
    spin = THREE.MathUtils.lerp(spin, t < T_COLUMN[1] ? 0.55 : 0.16, 0.02);
    if (!drag.on) {
      tower.rotation.y += dt * ((reduced ? 0 : spin) + drag.vel);
      drag.vel *= Math.exp(-2.6 * dt);
      drag.tilt *= Math.exp(-3 * dt);
    }
    pointer.x += (pointer.tx - pointer.x) * 0.09;
    pointer.y += (pointer.ty - pointer.y) * 0.09;
    tower.rotation.x = pointer.y * 0.09 + drag.tilt;
    tower.rotation.z = -pointer.x * 0.06;
    rustle(dt, t);
    camera.position.x = pointer.x * 1.3;
    camera.position.y = 4.4 + scroll * 2.5;
    camera.lookAt(target.x, target.y + scroll * 1.2, target.z);
  }

  function loop() {
    cancelAnimationFrame(raf);
    if (!ready || !visible || document.hidden) return;
    raf = requestAnimationFrame(loop);
    const now = performance.now();
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    update(dt);
    renderer.render(scene, camera);
  }
  // compile every shader off the main thread where supported (KHR_parallel_shader_compile),
  // so the tower never blocks the page; it starts printing once everything is ready
  renderer.compileAsync(scene, camera).catch(() => {}).then(() => {
    ready = true;
    update(0);
    renderer.render(scene, camera);
    opts.onReady?.();
    last = performance.now();
    loop();
  });

  return {
    setScroll(p: number) { scroll = p; },
    dispose() {
      cancelAnimationFrame(raf);
      io.disconnect(); ro.disconnect();
      window.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointerup', onUp);
      canvas.removeEventListener('pointercancel', onUp);
      document.removeEventListener('visibilitychange', onVis);
      renderer.dispose();
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose?.();
        const mat = m.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(mat)) mat.forEach((x) => x.dispose()); else mat?.dispose?.();
      });
      renderer.domElement.remove();
    },
  };
}
