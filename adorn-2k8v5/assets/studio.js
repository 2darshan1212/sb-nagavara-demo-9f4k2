/* The colour studio: a salon display built from primitives, a polish bottle
   and a fan of nail tips, so a shade can be seen on glass and on tips that
   can be turned and lengthened. Three.js is vendored next to this file and
   loaded only on this page.
   If WebGL is missing, or the first second of frames is slow, the page keeps
   the shade card and drops the canvas quietly. */

import * as THREE from "./three.module.min.js";

const stage = document.getElementById("stage");
const fallback = document.getElementById("stageFallback");
const note = document.getElementById("stageNote");

const SHADES = [
  { id: "espresso", name: "Espresso", hex: 0x2a1c14, sheen: 0x6b4a32 },
  { id: "chocolate", name: "Chocolate", hex: 0x3b251a, sheen: 0x7d5638 },
  { id: "chestnut", name: "Chestnut", hex: 0x5a3a26, sheen: 0x9c6a44 },
  { id: "caramel", name: "Caramel", hex: 0x8a5a34, sheen: 0xc08a56 },
  { id: "honey", name: "Honey", hex: 0xb98a4e, sheen: 0xe0bb7f },
  { id: "copper", name: "Copper", hex: 0xa5502a, sheen: 0xd47a45 },
  { id: "burgundy", name: "Burgundy", hex: 0x5a1f2a, sheen: 0x8e3a4a },
  { id: "ash", name: "Ash taupe", hex: 0x4a4038, sheen: 0x8d8073 },
  { id: "pearl", name: "Pearl", hex: 0xc9b48c, sheen: 0xefe0bd },
  { id: "black", name: "Jet black", hex: 0x14100e, sheen: 0x4a3c33 }
];

const LENGTHS = [
  { id: "short", name: "Short", scale: 0.90 },
  { id: "medium", name: "Medium", scale: 1.18 },
  { id: "long", name: "Long", scale: 1.52 }
];

let state = { shade: SHADES[0], length: LENGTHS[1] };

/* ---------- the scene ---------- */
let renderer, scene, camera, display, mats = {}, matsMirror = {}, tips = [];
let dragging = false, lastX = 0, lastY = 0, idleT = 0, targetY = -0.34;
function clampY(v) { return Math.max(-1.4, Math.min(1.4, v)); }
let reduced = false;
let visible = true, frames = 0, totalMs = 0, measured = 0, checkedSpeed = false;

function makeEnvironment(renderer) {
  /* A warm room baked into an equirect gradient: this is what puts the
     highlight on the nail without loading an HDRI. */
  const c = document.createElement("canvas");
  c.width = 256; c.height = 128;
  const g = c.getContext("2d");
  const grad = g.createLinearGradient(0, 0, 0, 128);
  grad.addColorStop(0, "#fff6e6");
  grad.addColorStop(0.4, "#d9bd93");
  grad.addColorStop(0.56, "#6d5539");
  grad.addColorStop(1, "#1a1310");
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 128);
  g.fillStyle = "rgba(255,250,240,0.80)";
  g.beginPath();
  g.ellipse(58, 30, 17, 9, 0, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = "rgba(255,232,200,0.55)";
  g.beginPath();
  g.ellipse(198, 40, 24, 12, 0, 0, Math.PI * 2);
  g.fill();
  const tex = new THREE.CanvasTexture(c);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromEquirectangular(tex).texture;
  pmrem.dispose();
  tex.dispose();
  return env;
}

/* A nail tip: a shallow dome, widest just below the free edge, flat at the
   cuticle, with a soft arc across the top instead of a point. Unit radius,
   base at y = -0.62, free edge near y = +0.74. */
function tipGeometry() {
  const g = new THREE.SphereGeometry(1, 32, 26);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x0 = p.getX(i), y0 = p.getY(i), z0 = p.getZ(i);
    const t = (y0 + 1) / 2;
    let y = y0 < -0.62 ? -0.62 + (y0 + 0.62) * 0.10 : y0;
    if (y > 0.42) y = 0.42 + (y - 0.42) * 0.22;
    const wf = 0.86 + 0.30 * Math.sin(Math.PI * Math.min(1, t * 1.05));
    p.setX(i, x0 * wf);
    p.setY(i, y);
    p.setZ(i, z0 * 0.50);
  }
  g.computeVertexNormals();
  return g;
}

const TIP_GEO = { geo: null };

/* A bottle profile, used for the glass and again, slightly smaller, for the
   liquid inside it. */
function bottleProfile(scale) {
  return [
    [0.001, 0.000], [0.330, 0.006], [0.398, 0.045], [0.404, 0.300],
    [0.398, 0.520], [0.360, 0.585], [0.280, 0.625], [0.180, 0.648],
    [0.128, 0.660]
  ].map(function (q) { return new THREE.Vector2(q[0] * scale, q[1]); });
}

function buildArrangement(m, opts) {
  opts = opts || {};
  const group = new THREE.Group();

  /* Plinth: a dark glossy slab the arrangement stands on. */
  if (opts.plinth !== false) {
    const plinth = new THREE.Mesh(new THREE.CylinderGeometry(0.88, 0.92, 0.13, 64), m.plinth);
    plinth.position.y = -0.07;
    plinth.receiveShadow = true;
    group.add(plinth);
  }

  const bottle = new THREE.Group();
  bottle.position.set(-0.06, 0, -0.06);
  bottle.scale.set(0.84, 1.16, 0.80);

  const liquid = new THREE.Mesh(new THREE.LatheGeometry(bottleProfile(0.90), 56), m.liquid);
  liquid.position.y = 0.02;
  liquid.castShadow = true;
  bottle.add(liquid);

  const glass = new THREE.Mesh(new THREE.LatheGeometry(bottleProfile(1.0), 56), m.glass);
  glass.castShadow = false;
  glass.renderOrder = 2;
  bottle.add(glass);

  /* Neck and cap. */
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.118, 0.132, 0.10, 40), m.cap);
  neck.position.y = 0.700;
  neck.castShadow = true;
  bottle.add(neck);

  const capProfile = [
    [0.001, 0.000], [0.150, 0.004], [0.156, 0.030], [0.156, 0.300],
    [0.148, 0.360], [0.110, 0.410], [0.001, 0.418]
  ].map(function (q) { return new THREE.Vector2(q[0], q[1]); });
  const cap = new THREE.Mesh(new THREE.LatheGeometry(capProfile, 48), m.cap);
  cap.position.y = 0.742;
  cap.castShadow = true;
  bottle.add(cap);

  group.add(bottle);

  /* Five almond tips standing in a fan in front of the bottle, the way a
     shade display sits in a salon window. */
  const xs = [-0.52, -0.26, 0.0, 0.26, 0.52];
  const hs = [0.118, 0.132, 0.140, 0.132, 0.118];
  for (let i = 0; i < xs.length; i++) {
    const holder = new THREE.Mesh(new THREE.CylinderGeometry(0.050, 0.058, 0.022, 28), m.cap);
    holder.position.set(xs[i], 0.011, 0.36 + Math.abs(xs[i]) * 0.10);
    holder.receiveShadow = true;
    holder.castShadow = true;
    group.add(holder);

    const tip = new THREE.Mesh(TIP_GEO.geo, m.tip);
    const hy = hs[i];
    tip.scale.set(0.056, hy, 0.026);
    tip.position.set(xs[i], 0.022 + hy, 0.36 + Math.abs(xs[i]) * 0.10);
    tip.rotation.y = -xs[i] * 0.45;
    tip.rotation.z = -xs[i] * 0.10;
    tip.castShadow = true;
    tip.userData.baseScaleY = hy;
    tip.userData.baseY = tip.position.y;
    group.add(tip);
    if (opts.track !== false) tips.push(tip);
  }

  return group;
}

function init() {
  if (!stage) return;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  } catch (e) {
    return showFallback();
  }
  if (!renderer || !renderer.getContext()) return showFallback();

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.setSize(stage.clientWidth, stage.clientHeight, false);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  stage.appendChild(renderer.domElement);

  scene = new THREE.Scene();
  scene.environment = makeEnvironment(renderer);

  camera = new THREE.PerspectiveCamera(30, stage.clientWidth / stage.clientHeight, 0.1, 40);
  camera.position.set(0, 0.95, 4.35);
  camera.lookAt(0, 0.42, 0);

  scene.add(new THREE.HemisphereLight(0xffeedd, 0x140d09, 0.42));

  const key = new THREE.SpotLight(0xfff0dc, 42, 18, 0.80, 0.55, 1.5);
  key.position.set(2.4, 3.2, 3.2);
  key.castShadow = true;
  key.shadow.mapSize.set(768, 768);
  key.shadow.bias = -0.0012;
  key.shadow.radius = 5;
  scene.add(key);

  const fill = new THREE.DirectionalLight(0xffd9c0, 0.34);
  fill.position.set(-2.6, 0.6, 2.2);
  scene.add(fill);

  const rim = new THREE.DirectionalLight(0xffc78f, 1.5);
  rim.position.set(-1.8, 1.6, -2.6);
  scene.add(rim);

  /* A backdrop that takes the shadow, so the display sits in a lit room. */
  const backdrop = new THREE.Mesh(new THREE.PlaneGeometry(9, 9), new THREE.ShadowMaterial({ opacity: 0.30 }));
  backdrop.position.z = -1.1;
  backdrop.receiveShadow = true;
  scene.add(backdrop);

  /* The shade shows three ways: liquid in the bottle, the tips, and a tint in
     the glass. All three move together when a shade is picked. */
  mats.tip = new THREE.MeshPhysicalMaterial({
    color: state.shade.hex,
    roughness: 0.14,
    metalness: 0.02,
    clearcoat: 1,
    clearcoatRoughness: 0.05,
    envMapIntensity: 0.95
  });

  mats.liquid = new THREE.MeshPhysicalMaterial({
    color: state.shade.hex,
    roughness: 0.20,
    metalness: 0.0,
    clearcoat: 0.55,
    clearcoatRoughness: 0.10,
    envMapIntensity: 0.85,
    emissive: new THREE.Color(state.shade.hex).multiplyScalar(0.04)
  });

  mats.glass = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    roughness: 0.04,
    metalness: 0,
    transparent: true,
    opacity: 0.12,
    clearcoat: 1,
    clearcoatRoughness: 0.02,
    envMapIntensity: 2.4,
    depthWrite: false
  });

  mats.cap = new THREE.MeshPhysicalMaterial({
    color: 0x0b0808,
    roughness: 0.22,
    metalness: 0.10,
    clearcoat: 1,
    clearcoatRoughness: 0.08,
    envMapIntensity: 0.9
  });

  mats.plinth = new THREE.MeshPhysicalMaterial({
    color: 0x060505,
    roughness: 0.28,
    metalness: 0.10,
    clearcoat: 0.55,
    clearcoatRoughness: 0.14,
    envMapIntensity: 0.28
  });

  TIP_GEO.geo = tipGeometry();

  /* A mirrored copy sits just under the lacquer surface: the reflection of
     the bottle and the tips on the plinth. */
  const reflMat = new THREE.MeshBasicMaterial({
    color: state.shade.hex,
    transparent: true,
    opacity: 0.20,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    depthTest: false
  });
  const matsM = { tip: reflMat, liquid: reflMat, glass: reflMat, cap: reflMat, plinth: reflMat };
  matsMirror = { tip: reflMat, liquid: reflMat };

  display = new THREE.Group();
  display.add(buildArrangement(mats, { plinth: true, track: true }));
  const mirror = buildArrangement(matsM, { plinth: false, track: false });
  mirror.scale.y = -0.26;
  mirror.position.y = 0.001;
  mirror.traverse(function (o) { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; o.renderOrder = 1; } });
  display.add(mirror);
  display.rotation.set(0.03, -0.34, 0);
  scene.add(display);

  stage.classList.add("ready");
  if (note) note.textContent = "Drag to turn the display.";

  const el = renderer.domElement;
  el.addEventListener("pointerdown", function (e) {
    dragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    el.setPointerCapture(e.pointerId);
    el.classList.add("grabbing");
  });
  el.addEventListener("pointermove", function (e) {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    targetY = clampY(targetY + dx * 0.008);
    display.rotation.y = targetY;
    display.rotation.x = Math.max(-0.16, Math.min(0.20, display.rotation.x + dy * 0.003));
    draw();
  });
  function endDrag(e) {
    dragging = false;
    el.classList.remove("grabbing");
    if (e && e.pointerId !== undefined && el.hasPointerCapture && el.hasPointerCapture(e.pointerId)) {
      el.releasePointerCapture(e.pointerId);
    }
  }
  el.addEventListener("pointerup", endDrag);
  el.addEventListener("pointercancel", endDrag);
  el.addEventListener("pointerleave", endDrag);
  el.style.touchAction = "none";

  window.addEventListener("resize", resize);
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      if (visible) draw();
    }, { threshold: 0.05 }).observe(stage);
  }

  applyShade(state.shade, true);
  applyLength(state.length, true);
  draw();
  loop();
}

function resize() {
  if (!renderer || !stage) return;
  const w = stage.clientWidth, h = stage.clientHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  draw();
}

function draw() {
  if (!renderer || !visible) return;
  renderer.render(scene, camera);
}

let last = performance.now();
function loop() {
  requestAnimationFrame(loop);
  const now = performance.now();
  const dt = Math.min(now - last, 60);
  last = now;
  if (!visible) return;
  if (!dragging) {
    idleT += dt;
    display.rotation.y = targetY + (reduced ? 0 : Math.sin(idleT * 0.00030) * 0.22);
  }
  renderer.render(scene, camera);

  frames++;
  if (!checkedSpeed) {
    if (frames > 20) { totalMs += dt; measured++; }
    if (frames === 80) {
      checkedSpeed = true;
      if (!window.__noPerfCheck && measured > 0 && totalMs / measured > 55) showFallback();
    }
  }
}

function showFallback() {
  if (stage) stage.classList.remove("ready");
  if (fallback) fallback.classList.add("on");
  if (note) note.textContent = "Showing the shade as a swatch.";
}

export function applyShade(shade, silent) {
  state.shade = shade;
  if (mats.tip && mats.liquid && mats.glass) {
    mats.tip.color.setHex(shade.hex);
    mats.liquid.color.setHex(shade.hex);
    mats.liquid.emissive.setHex(shade.hex).multiplyScalar(0.04);
    mats.glass.color.setHex(shade.hex).lerp(new THREE.Color(0xffffff), 0.80);
    mats.tip.needsUpdate = true;
    mats.liquid.needsUpdate = true;
    mats.glass.needsUpdate = true;
  }
  const label = document.getElementById("stageShade");
  if (label) label.textContent = shade.name;
  const swatch = document.getElementById("stageSwatch");
  if (swatch) swatch.style.background = "#" + shade.hex.toString(16).padStart(6, "0");
  if (!silent) draw();
}

export function applyLength(len, silent) {
  state.length = len;
  for (let i = 0; i < tips.length; i++) {
    const n = tips[i];
    const base = n.userData.baseScaleY;
    n.scale.y = base * len.scale;
    /* The free edge grows upward; the base stays on its holder. */
    n.position.y = n.userData.baseY + (n.scale.y - base) * 0.5;
  }
  const label = document.getElementById("stageLength");
  if (label) label.textContent = len.name;
  if (!silent) draw();
}

/* ---------- the page controls ---------- */
const shadeCard = document.getElementById("shadeCard");
if (shadeCard) {
  shadeCard.innerHTML = SHADES.map(function (s) {
    return '<button type="button" class="shade" data-shade="' + s.id + '">'
      + '<span class="shade-dot" style="background:#' + s.hex.toString(16).padStart(6, "0") + '"></span>'
      + '<span class="shade-name">' + s.name + "</span>"
      + '<span class="tag">example</span></button>';
  }).join("");
  shadeCard.addEventListener("click", function (e) {
    const b = e.target.closest("button[data-shade]");
    if (!b) return;
    const s = SHADES.filter(function (x) { return x.id === b.getAttribute("data-shade"); })[0];
    if (!s) return;
    [...shadeCard.querySelectorAll("button")].forEach(function (x) { x.className = x === b ? "shade on" : "shade"; });
    applyShade(s);
    const cta = document.getElementById("shadeCta");
    if (cta) cta.setAttribute("href", "../book/?s=ext&shade=" + encodeURIComponent(s.name));
    const picked = document.getElementById("pickedShade");
    if (picked) picked.textContent = s.name;
  });
}

const lengthRow = document.getElementById("lengthRow");
if (lengthRow) {
  lengthRow.addEventListener("click", function (e) {
    const b = e.target.closest("button[data-len]");
    if (!b) return;
    const l = LENGTHS.filter(function (x) { return x.id === b.getAttribute("data-len"); })[0];
    if (!l) return;
    [...lengthRow.querySelectorAll("button")].forEach(function (x) { x.className = x === b ? "on" : ""; });
    applyLength(l);
  });
}

if (stage) {
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) reduced = true;
  if (document.readyState === "complete") init();
  else window.addEventListener("load", init);
}
