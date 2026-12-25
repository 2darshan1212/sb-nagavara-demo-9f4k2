/* White Garden - the 3D plate and dish views.
   Three.js is vendored in ./vendor so nothing is fetched from a CDN.
   Every model is built from primitives here: no glTF, no textures. */
import * as THREE from "./vendor/three.module.min.js";

const COL = {
  plate: 0xf7f2e6, rim: 0xd9cdb4, clay: 0xcfc0a4,
  dal: 0xd9a441, sabzi: 0xa8502c, rice: 0xf4eddd, sweet: 0xc8792e,
  bread: 0xf0dcae, kebab: 0xb9713a, steel: 0xb9bcb4
};

function webglOK() {
  try {
    const c = document.createElement("canvas");
    return !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl")));
  } catch (e) { return false; }
}

function makeRenderer(host) {
  const r = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: "high-performance" });
  r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  r.shadowMap.enabled = true;
  r.shadowMap.type = THREE.PCFSoftShadowMap;
  /* shadows are re-drawn only when the plate changes, not every frame */
  r.shadowMap.autoUpdate = false;
  r.shadowMap.needsUpdate = true;
  r.toneMapping = THREE.ACESFilmicToneMapping;
  r.toneMappingExposure = 1.05;
  r.outputColorSpace = THREE.SRGBColorSpace;
  host.appendChild(r.domElement);
  return r;
}

function lights(scene) {
  const hemi = new THREE.HemisphereLight(0xfff4dd, 0x9d8f74, 0.85);
  scene.add(hemi);
  const key = new THREE.DirectionalLight(0xfff1d0, 2.4);
  key.position.set(1.6, 2.6, 1.8);
  key.castShadow = true;
  key.shadow.mapSize.set(256, 256);
  key.shadow.camera.near = 0.5;
  key.shadow.camera.far = 8;
  key.shadow.camera.left = -2; key.shadow.camera.right = 2;
  key.shadow.camera.top = 2; key.shadow.camera.bottom = -2;
  key.shadow.radius = 2;
  key.shadow.bias = -0.0015;
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xd6e4ff, 0.5);
  fill.position.set(-2, 1.4, -1.4);
  scene.add(fill);
}

/* ---- the food, from primitives ---- */
function mat(color, rough = 0.62, metal = 0) {
  return new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal });
}
function bowlShape(radius, height, inner) {
  const pts = [];
  pts.push(new THREE.Vector2(radius * 0.55, 0));
  pts.push(new THREE.Vector2(radius * 0.92, height * 0.25));
  pts.push(new THREE.Vector2(radius, height * 0.75));
  pts.push(new THREE.Vector2(radius * 0.96, height));
  if (inner) {
    pts.push(new THREE.Vector2(radius * 0.84, height));
    pts.push(new THREE.Vector2(radius * 0.8, height * 0.7));
    pts.push(new THREE.Vector2(radius * 0.6, height * 0.18));
  } else {
    pts.push(new THREE.Vector2(0, 0));
  }
  return new THREE.LatheGeometry(pts.reverse(), 24);
}
function curryBowl(color) {
  const g = new THREE.Group();
  const bowl = new THREE.Mesh(bowlShape(0.26, 0.13, true), mat(COL.clay, 0.75));
  bowl.castShadow = true; bowl.receiveShadow = true;
  g.add(bowl);
  const fill = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.17, 0.035, 20), mat(color, 0.42));
  fill.position.y = 0.105;
  fill.castShadow = true;
  g.add(fill);
  for (let i = 0; i < 5; i++) {
    const bit = new THREE.Mesh(new THREE.SphereGeometry(0.022, 6, 5), mat(i % 2 ? 0x8f4a24 : 0xf0e2c2, 0.5));
    const a = (i / 5) * Math.PI * 2;
    bit.position.set(Math.cos(a) * 0.09, 0.135, Math.sin(a) * 0.09);
    bit.castShadow = true;
    g.add(bit);
  }
  return g;
}
function riceMound() {
  const g = new THREE.Group();
  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2), mat(COL.rice, 0.8));
  dome.scale.y = 0.55;
  dome.castShadow = true; dome.receiveShadow = true;
  g.add(dome);
  const grains = new THREE.InstancedMesh(new THREE.SphereGeometry(0.014, 5, 4), mat(0xffffff, 0.7), 36);
  const m = new THREE.Matrix4();
  for (let i = 0; i < 36; i++) {
    const a = Math.random() * Math.PI * 2, r = Math.random() * 0.19, y = 0.02 + Math.random() * 0.1;
    m.makeTranslation(Math.cos(a) * r, y, Math.sin(a) * r);
    grains.setMatrixAt(i, m);
  }
  grains.castShadow = true;
  g.add(grains);
  return g;
}
function breadStack() {
  const g = new THREE.Group();
  for (let i = 0; i < 3; i++) {
    const b = new THREE.Mesh(new THREE.CylinderGeometry(0.24 - i * 0.01, 0.25 - i * 0.01, 0.022, 20), mat(COL.bread, 0.75));
    b.position.y = 0.014 + i * 0.024;
    b.rotation.z = (i - 1) * 0.05;
    b.rotation.x = (i % 2 ? 0.03 : -0.03);
    b.castShadow = true; b.receiveShadow = true;
    g.add(b);
  }
  const ghee = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.006, 16), mat(0xf6cf7a, 0.35));
  ghee.position.y = 0.075;
  g.add(ghee);
  return g;
}
function sweetDish() {
  const g = new THREE.Group();
  const syrup = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.18, 0.03, 18), mat(0x9a5a22, 0.3));
  syrup.position.y = 0.015;
  syrup.receiveShadow = true;
  g.add(syrup);
  for (let i = 0; i < 3; i++) {
    const s = new THREE.Mesh(new THREE.SphereGeometry(0.075, 14, 10), mat(COL.sweet, 0.45));
    s.position.set(Math.cos(i * 2.1) * 0.08, 0.08, Math.sin(i * 2.1) * 0.08);
    s.castShadow = true;
    g.add(s);
  }
  return g;
}
function kebabPlate() {
  const g = new THREE.Group();
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.24, 0.03, 18), mat(COL.plate, 0.6));
  base.receiveShadow = true;
  g.add(base);
  const skewer = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.5, 6), mat(COL.steel, 0.35, 0.7));
  skewer.rotation.z = Math.PI / 2;
  skewer.position.y = 0.08;
  g.add(skewer);
  for (let i = -1; i <= 1; i++) {
    const k = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.12, 0.13), mat(COL.kebab, 0.55));
    k.position.set(i * 0.15, 0.09, 0);
    k.rotation.y = 0.4;
    k.castShadow = true;
    g.add(k);
  }
  return g;
}
function biryaniPot() {
  const g = new THREE.Group();
  const pot = new THREE.Mesh(bowlShape(0.28, 0.2, true), mat(0x8f4a2a, 0.7));
  pot.castShadow = true;
  g.add(pot);
  const rice = new THREE.Mesh(new THREE.SphereGeometry(0.23, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2), mat(0xf2e4c4, 0.75));
  rice.scale.y = 0.5;
  rice.position.y = 0.15;
  g.add(rice);
  for (let i = 0; i < 8; i++) {
    const bit = new THREE.Mesh(new THREE.SphereGeometry(0.02, 6, 5), mat(i % 3 ? 0xb4512e : 0x5c7a3a, 0.6));
    const a = (i / 8) * Math.PI * 2;
    bit.position.set(Math.cos(a) * 0.12, 0.2, Math.sin(a) * 0.12);
    g.add(bit);
  }
  return g;
}
function glassCup() {
  const g = new THREE.Group();
  const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.11, 0.34, 16, 1, true),
    new THREE.MeshStandardMaterial({ color: 0xdfeee6, roughness: 0.15, metalness: 0, transparent: true, opacity: 0.45 }));
  glass.position.y = 0.17;
  g.add(glass);
  const drink = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.1, 0.26, 16), mat(0xf3f0d8, 0.4));
  drink.position.y = 0.15;
  g.add(drink);
  return g;
}
function buildDish(kind) {
  switch (kind) {
    case "dal": return curryBowl(COL.dal);
    case "sabzi": return curryBowl(COL.sabzi);
    case "curry": return curryBowl(COL.sabzi);
    case "rice": return riceMound();
    case "bread": return breadStack();
    case "sweet": return sweetDish();
    case "kebab": return kebabPlate();
    case "pot": return biryaniPot();
    case "glass": return glassCup();
    default: return curryBowl(COL.sabzi);
  }
}

/* ---- the plate ---- */
function makePlate() {
  const g = new THREE.Group();
  const base = new THREE.Mesh(new THREE.CylinderGeometry(1.12, 1.06, 0.06, 48), mat(COL.plate, 0.5));
  base.receiveShadow = true;
  base.castShadow = true;
  g.add(base);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(1.1, 0.035, 8, 44), mat(COL.rim, 0.55));
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 0.032;
  g.add(rim);
  const inner = new THREE.Mesh(new THREE.CircleGeometry(0.98, 44), mat(0xfbf7ee, 0.6));
  inner.rotation.x = -Math.PI / 2;
  inner.position.y = 0.031;
  inner.receiveShadow = true;
  g.add(inner);
  return g;
}
const SLOTS = {
  dal: [-0.42, 0.03, -0.12],
  sabzi: [0.42, 0.03, -0.12],
  bread: [0, 0.03, -0.52],
  rice: [-0.38, 0.03, 0.44],
  sweet: [0.38, 0.03, 0.44]
};

/* ---- one scene, two uses ---- */
function scene3D(host, opts) {
  if (!webglOK()) return null;
  let renderer;
  try { renderer = makeRenderer(host); } catch (e) { return null; }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 20);
  camera.position.set(0, 1.75, 2.9);
  camera.lookAt(0, 0.08, 0);
  lights(scene);

  const root = new THREE.Group();
  scene.add(root);

  const shadowPlane = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), new THREE.ShadowMaterial({ opacity: 0.16 }));
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.y = -0.005;
  shadowPlane.receiveShadow = true;
  scene.add(shadowPlane);

  let spinner = null;
  if (opts.plate) {
    spinner = new THREE.Group();
    spinner.add(makePlate());
    root.add(spinner);
  }

  const slots = {};
  function setSlot(row, kind) {
    if (!spinner) return;
    if (slots[row]) { spinner.remove(slots[row]); slots[row].traverse(o => { if (o.geometry) o.geometry.dispose(); }); delete slots[row]; }
    renderer.shadowMap.needsUpdate = true;
    if (!kind) { render(); return; }
    const mesh = buildDish(kind);
    const p = SLOTS[row] || [0, 0.03, 0];
    mesh.position.set(p[0], p[1], p[2]);
    mesh.scale.setScalar(0.86);
    mesh.userData.pop = 0;
    spinner.add(mesh);
    slots[row] = mesh;
    renderer.shadowMap.needsUpdate = true;
    popIn(mesh);
    render();
  }
  function popIn(mesh) {
    const start = performance.now();
    function step() {
      const k = Math.min(1, (performance.now() - start) / 260);
      const s = 0.86 * (1 + 0.18 * Math.sin(k * Math.PI));
      mesh.scale.setScalar(s);
      if (k < 1) requestAnimationFrame(step); else mesh.scale.setScalar(0.86);
    }
    step();
  }
  if (opts.dish) {
    const m = buildDish(opts.dish);
    m.scale.setScalar(1.0);
    root.add(m);
  }

  /* ---- drag to turn, pinch or wheel to zoom ---- */
  let yaw = opts.plate ? -0.35 : 0.5, pitch = 0.0, dist = opts.plate ? 3.0 : 1.15;
  let dragging = false, lastX = 0, lastY = 0, pointers = new Map(), pinchStart = 0, distStart = 0;
  let auto = true, touched = false;

  function apply() {
    root.rotation.y = yaw;
    root.rotation.x = pitch * 0.35;
    const h = opts.plate ? 1.75 : 0.44;
    camera.position.set(0, h, dist);
    camera.lookAt(0, opts.plate ? 0.08 : 0.1, 0);
    render();
  }
  const el = renderer.domElement;
  el.style.touchAction = "none";
  el.addEventListener("pointerdown", e => {
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 1) { dragging = true; lastX = e.clientX; lastY = e.clientY; }
    if (pointers.size === 2) { const [a, b] = [...pointers.values()]; pinchStart = Math.hypot(a.x - b.x, a.y - b.y); distStart = dist; }
    auto = false; touched = true;
    el.setPointerCapture(e.pointerId);
  });
  el.addEventListener("pointermove", e => {
    if (!pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (pinchStart > 0) {
        const lo = opts.plate ? 2.1 : 0.75, hi = opts.plate ? 4.6 : 2.2;
        dist = Math.max(lo, Math.min(hi, distStart * (pinchStart / Math.max(1, d))));
        apply();
      }
      return;
    }
    if (!dragging) return;
    yaw += (e.clientX - lastX) * 0.012;
    pitch = Math.max(-0.5, Math.min(0.5, pitch + (e.clientY - lastY) * 0.004));
    lastX = e.clientX; lastY = e.clientY;
    apply();
  });
  function up(e) {
    pointers.delete(e.pointerId);
    if (!pointers.size) dragging = false;
  }
  el.addEventListener("pointerup", up);
  el.addEventListener("pointercancel", up);
  el.addEventListener("wheel", e => {
    e.preventDefault();
    const lo = opts.plate ? 2.1 : 0.75, hi = opts.plate ? 4.6 : 2.2;
    dist = Math.max(lo, Math.min(hi, dist + e.deltaY * 0.0016));
    auto = false; touched = true;
    apply();
  }, { passive: false });

  /* ---- size, visibility, frame budget ---- */
  function resize() {
    const w = host.clientWidth || 300, h = host.clientHeight || 300;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    render();
  }
  const ro = ("ResizeObserver" in window) ? new ResizeObserver(resize) : null;
  if (ro) ro.observe(host);
  resize();

  let visible = true;
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting;
      if (visible) loop();
    }, { threshold: 0.05 });
    io.observe(host);
  }

  let frames = 0, fps = 0, lastFps = performance.now(), raf = 0, running = false;
  const startedAt = performance.now();
  let slowHits = 0;
  function render() { renderer.render(scene, camera); }
  function loop() {
    if (running) return;
    running = true;
    let last = performance.now();
    let acc = 0;
    function tick(now) {
      if (!visible) { running = false; return; }
      raf = requestAnimationFrame(tick);
      const dt = now - last;
      last = now;
      acc += dt;
      if (acc < 32) return;   /* cap the work at about 30 frames a second */
      acc = 0;
      frames++;
      if (now - lastFps > 1000) {
        fps = Math.round((frames * 1000) / (now - lastFps));
        frames = 0; lastFps = now;
        /* Give the scene a few seconds to settle before judging it: the first
           second after mount is busy with layout, fonts and images, and one
           bad sample there used to switch the 3D off for good. */
        if (fps > 0 && fps < 8 && !touched && now - startedAt > 3000) {
          slowHits++;
          if (slowHits >= 2 && opts.onSlow) opts.onSlow(fps);
        } else if (fps >= 8) {
          slowHits = 0;
        }
      }
      if (auto && spinner) { spinner.rotation.y += dt * 0.00035; }
      renderer.render(scene, camera);
    }
    raf = requestAnimationFrame(tick);
  }
  apply();
  loop();

  return {
    setSlot,
    get filled() { return Object.keys(slots).length; },
    dispose() {
      if (raf) cancelAnimationFrame(raf);
      running = false; visible = false;
      if (ro) ro.disconnect();
      scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material && o.material.dispose) o.material.dispose(); });
      renderer.dispose();
      if (renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement);
    },
    get fps() { return fps; },
    get touched() { return touched; },
    /* how long one frame of this scene takes on this machine, in ms */
    bench(n) {
      n = n || 30;
      const t0 = performance.now();
      for (let i = 0; i < n; i++) { root.rotation.y += 0.01; renderer.render(scene, camera); }
      return (performance.now() - t0) / n;
    }
  };
}

const WG3D = {
  supported: webglOK(),
  thali(host, opts) { return scene3D(host, Object.assign({ plate: true }, opts || {})); },
  dish(host, kind, opts) { return scene3D(host, Object.assign({ dish: kind }, opts || {})); }
};
window.WG3D = WG3D;
window.dispatchEvent(new Event("wg3d-ready"));
