/* The colour studio: a stylised hand built from primitives, so a nail shade
   can be seen on nails that can be turned and lengthened. Three.js is
   vendored next to this file and loaded only on this page.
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
let renderer, scene, camera, hand, nailMat, nails = [];
let dragging = false, lastX = 0, lastY = 0, idleT = 0, targetY = -0.18;
function clampY(v) { return Math.max(-0.72, Math.min(0.42, v)); }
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

/* An almond nail: an oval that narrows to a soft point at the free edge,
   flattened at the back so it sits on the finger. Unit radius, base at y = -1,
   tip at y = +1, so a length change grows the free edge and nothing else. */
function nailGeometry() {
  const g = new THREE.SphereGeometry(1, 30, 24);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const t = Math.max(0, y);
    const k = 1 - 0.46 * Math.pow(t, 1.8);
    p.setX(i, x * k);
    p.setZ(i, z < 0 ? z * 0.42 : z);
  }
  g.computeVertexNormals();
  return g;
}

const NAIL_GEO = { geo: null };

function capsule(r, len, mat, radial) {
  const g = new THREE.CapsuleGeometry(r, Math.max(0.001, len), 6, radial || 20);
  const m = new THREE.Mesh(g, mat);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

function addFinger(group, skin, x, y0, len, r0, spread, curl) {
  const dir = new THREE.Vector3(spread, 1, 0).normalize();
  const pos = new THREE.Vector3(x, y0, 0);
  const axisX = new THREE.Vector3(1, 0, 0);
  const axisZ = new THREE.Vector3(0, 0, 1);
  const parts = [0.42, 0.33, 0.25];
  let r = r0;

  /* Three overlapping tapered segments: a finger, not a string of beads. */
  for (let i = 0; i < 3; i++) {
    const l = len * parts[i];
    const seg = capsule(r, l * 1.08, skin, 22);
    seg.position.copy(pos.clone().addScaledVector(dir, l / 2));
    seg.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone());
    group.add(seg);
    pos.addScaledVector(dir, l);
    dir.applyAxisAngle(axisZ, spread * 0.22).normalize();
    dir.applyAxisAngle(axisX, curl).normalize();
    r = r * 0.90;
  }

  const nail = new THREE.Mesh(NAIL_GEO.geo, nailMat);
  nail.position.set(pos.x, pos.y + r * 0.16, pos.z + r * 0.88);
  nail.rotation.set(-0.10, 0, -spread * 0.5);
  nail.scale.set(r * 0.86, 0.082, r * 0.22);
  nail.userData.baseScaleY = nail.scale.y;
  nail.userData.baseY = nail.position.y;
  group.add(nail);
  nails.push(nail);
}

function buildHand(skin) {
  const group = new THREE.Group();

  /* Forearm: a tapered lathe, closed at the bottom, opening into the wrist. */
  const profile = [
    [0.001, -1.42], [0.118, -1.40], [0.148, -1.22], [0.160, -0.98],
    [0.156, -0.74], [0.150, -0.50], [0.158, -0.30]
  ].map(function (q) { return new THREE.Vector2(q[0], q[1]); });
  const arm = new THREE.Mesh(new THREE.LatheGeometry(profile, 44), skin);
  arm.scale.z = 0.72;
  arm.castShadow = true;
  arm.receiveShadow = true;
  group.add(arm);

  /* Wrist, palm and heel as soft overlapping volumes: a hand, not a paddle. */
  const wrist = new THREE.Mesh(new THREE.SphereGeometry(0.42, 30, 22), skin);
  wrist.position.set(0, -0.33, 0);
  wrist.scale.set(0.40, 0.50, 0.30);
  wrist.castShadow = true;
  wrist.receiveShadow = true;
  group.add(wrist);

  const palm = new THREE.Mesh(new THREE.SphereGeometry(0.42, 36, 26), skin);
  palm.position.set(0, 0.02, 0);
  palm.scale.set(0.76, 0.80, 0.34);
  palm.castShadow = true;
  palm.receiveShadow = true;
  group.add(palm);

  const knuckles = new THREE.Mesh(new THREE.SphereGeometry(0.42, 32, 22), skin);
  knuckles.position.set(0, 0.135, -0.005);
  knuckles.scale.set(0.70, 0.33, 0.30);
  knuckles.castShadow = true;
  knuckles.receiveShadow = true;
  group.add(knuckles);

  addFinger(group, skin, -0.232, 0.19, 0.62, 0.052, -0.085, 0.05);
  addFinger(group, skin, -0.080, 0.215, 0.70, 0.055, -0.020, 0.05);
  addFinger(group, skin, 0.078, 0.205, 0.65, 0.051, 0.030, 0.05);
  addFinger(group, skin, 0.220, 0.155, 0.48, 0.043, 0.098, 0.06);

  /* Thumb: off the lower side of the palm, angled out and a little forward,
     with a fuller thenar behind it. */
  const thumbDir = new THREE.Vector3(-0.74, 0.60, 0.16).normalize();
  const tp = new THREE.Vector3(-0.255, -0.150, 0.02);
  const axisZ = new THREE.Vector3(0, 0, 1);
  const axisX = new THREE.Vector3(1, 0, 0);
  let tr = 0.062;
  const tSegs = [0.235, 0.195];
  for (let i = 0; i < 2; i++) {
    const l = tSegs[i];
    const seg = capsule(tr, l * 1.10, skin, 22);
    seg.position.copy(tp.clone().addScaledVector(thumbDir, l / 2));
    seg.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), thumbDir.clone());
    group.add(seg);
    tp.addScaledVector(thumbDir, l);
    thumbDir.applyAxisAngle(axisZ, -0.08).normalize();
    thumbDir.applyAxisAngle(axisX, 0.08).normalize();
    tr = tr * 0.90;
  }

  const thenar = new THREE.Mesh(new THREE.SphereGeometry(0.19, 26, 18), skin);
  thenar.position.set(-0.170, -0.190, 0.02);
  thenar.scale.set(1.05, 1.50, 0.58);
  thenar.rotation.z = -0.62;
  thenar.castShadow = true;
  thenar.receiveShadow = true;
  group.add(thenar);

  const thumbNail = new THREE.Mesh(NAIL_GEO.geo, nailMat);
  thumbNail.position.set(tp.x - tr * 0.10, tp.y + tr * 0.05, tp.z + tr * 0.92);
  thumbNail.rotation.set(-0.10, -0.40, -0.50);
  thumbNail.scale.set(tr * 0.95, 0.075, tr * 0.22);
  thumbNail.userData.baseScaleY = thumbNail.scale.y;
  thumbNail.userData.baseY = thumbNail.position.y;
  group.add(thumbNail);
  nails.push(thumbNail);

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

  camera = new THREE.PerspectiveCamera(27, stage.clientWidth / stage.clientHeight, 0.1, 40);
  camera.position.set(0, 0.05, 5.6);
  camera.lookAt(0, -0.12, 0);

  scene.add(new THREE.HemisphereLight(0xfff2e2, 0x2a1c14, 0.65));

  const key = new THREE.SpotLight(0xffe8cc, 44, 16, 0.85, 0.65, 1.4);
  key.position.set(2.2, 2.6, 3.4);
  key.castShadow = true;
  key.shadow.mapSize.set(768, 768);
  key.shadow.bias = -0.0012;
  key.shadow.radius = 5;
  scene.add(key);

  const fill = new THREE.DirectionalLight(0xffd9c0, 0.5);
  fill.position.set(-2.6, 0.4, 2.0);
  scene.add(fill);

  const rim = new THREE.DirectionalLight(0xffc78f, 1.2);
  rim.position.set(-1.6, 1.8, -2.4);
  scene.add(rim);

  /* A backdrop that takes the shadow, so the hand sits in a lit room. */
  const backdrop = new THREE.Mesh(new THREE.PlaneGeometry(9, 9), new THREE.ShadowMaterial({ opacity: 0.26 }));
  backdrop.position.z = -1.1;
  backdrop.receiveShadow = true;
  scene.add(backdrop);

  /* Pale, soft skin: no veins, no texture, no attempt at realism. */
  const skin = new THREE.MeshPhysicalMaterial({
    color: 0xecd3c4,
    roughness: 0.62,
    metalness: 0,
    clearcoat: 0.18,
    clearcoatRoughness: 0.55,
    sheen: 0.25,
    sheenColor: new THREE.Color(0xffd9cf),
    sheenRoughness: 0.8
  });

  nailMat = new THREE.MeshPhysicalMaterial({
    color: state.shade.hex,
    roughness: 0.16,
    metalness: 0.02,
    clearcoat: 0.9,
    clearcoatRoughness: 0.07,
    envMapIntensity: 0.85
  });

  NAIL_GEO.geo = nailGeometry();

  hand = new THREE.Group();
  hand.add(buildHand(skin));
  hand.rotation.set(0.02, -0.18, -0.02);
  scene.add(hand);

  stage.classList.add("ready");
  if (note) note.textContent = "Drag to turn the hand.";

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
    targetY = clampY(targetY + dx * 0.01);
    hand.rotation.y = targetY;
    hand.rotation.x = Math.max(-0.45, Math.min(0.45, hand.rotation.x + dy * 0.005));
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
    hand.rotation.y = targetY + (reduced ? 0 : Math.sin(idleT * 0.0004) * 0.09);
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
  if (nailMat) {
    nailMat.color.setHex(shade.hex);
    nailMat.needsUpdate = true;
  }
  const label = document.getElementById("stageShade");
  if (label) label.textContent = shade.name;
  const swatch = document.getElementById("stageSwatch");
  if (swatch) swatch.style.background = "#" + shade.hex.toString(16).padStart(6, "0");
  if (!silent) draw();
}

export function applyLength(len, silent) {
  state.length = len;
  for (let i = 0; i < nails.length; i++) {
    const n = nails[i];
    const base = n.userData.baseScaleY;
    n.scale.y = base * len.scale;
    /* The free edge grows upward; the cuticle stays where it is. */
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
