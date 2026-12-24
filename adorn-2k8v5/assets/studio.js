/* The colour studio. A stylised bust built from primitives, with the hair
   as a lathe shell plus strand tubes so the shade catches light. Three.js is
   vendored next to this file and loaded only on this page.
   If WebGL is missing, or the first second of frames is slow, the page keeps
   the shade card and drops the canvas quietly. */

import * as THREE from "./three.module.min.js";

const stage = document.getElementById("stage");
const fallback = document.getElementById("stageFallback");
const note = document.getElementById("stageNote");

const SHADES = [
  { id: "espresso", name: "Espresso brown", hex: 0x2a1c14, sheen: 0x6b4a32 },
  { id: "chocolate", name: "Chocolate", hex: 0x3b251a, sheen: 0x7d5638 },
  { id: "chestnut", name: "Chestnut", hex: 0x5a3a26, sheen: 0x9c6a44 },
  { id: "caramel", name: "Caramel", hex: 0x8a5a34, sheen: 0xc08a56 },
  { id: "honey", name: "Honey blonde", hex: 0xb98a4e, sheen: 0xe0bb7f },
  { id: "copper", name: "Copper", hex: 0xa5502a, sheen: 0xd47a45 },
  { id: "burgundy", name: "Burgundy", hex: 0x5a1f2a, sheen: 0x8e3a4a },
  { id: "ash", name: "Ash brown", hex: 0x4a4038, sheen: 0x8d8073 },
  { id: "pearl", name: "Pearl blonde", hex: 0xc9b48c, sheen: 0xefe0bd },
  { id: "black", name: "Global black", hex: 0x14100e, sheen: 0x4a3c33 }
];

const LENGTHS = [
  { id: "shoulder", name: "Shoulder", end: -0.62, drop: 0.55 },
  { id: "mid", name: "Mid-back", end: -1.15, drop: 0.85 },
  { id: "long", name: "Long", end: -1.62, drop: 1.15 }
];

let state = { shade: SHADES[0], length: LENGTHS[0] };

/* ---------- the scene ---------- */
let renderer, scene, camera, bust, hairGroup, hairMat, keyLight;
let dragging = false, lastX = 0, lastY = 0, velocity = 0, autoSpin = true;
let visible = true, frames = 0, totalMs = 0, measured = 0, checkedSpeed = false;

function makeEnvironment(renderer) {
  /* A warm room baked into an equirect gradient: this is what gives the hair
     its shine without loading an HDRI. */
  const c = document.createElement("canvas");
  c.width = 256; c.height = 128;
  const g = c.getContext("2d");
  const grad = g.createLinearGradient(0, 0, 0, 128);
  grad.addColorStop(0, "#fff3df");
  grad.addColorStop(0.42, "#c8a878");
  grad.addColorStop(0.55, "#6b5136");
  grad.addColorStop(1, "#1a1310");
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 128);
  g.fillStyle = "rgba(255,246,228,0.95)";
  g.beginPath();
  g.ellipse(64, 30, 34, 20, 0, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = "rgba(255,226,186,0.5)";
  g.beginPath();
  g.ellipse(196, 44, 26, 14, 0, 0, Math.PI * 2);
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

function hairProfile(length) {
  const end = length.end;
  const mid = (end + 0.14) / 2;
  /* A soft S: wide at the crown, drawn in at the nape, then a gentle flare at
     the ends, so the silhouette reads as hair rather than a bell. */
  return [
    new THREE.Vector2(0.001, 0.94),
    new THREE.Vector2(0.36, 0.90),
    new THREE.Vector2(0.62, 0.76),
    new THREE.Vector2(0.76, 0.54),
    new THREE.Vector2(0.80, 0.30),
    new THREE.Vector2(0.80, 0.06),
    new THREE.Vector2(0.78, mid * 0.5),
    new THREE.Vector2(0.78, mid),
    new THREE.Vector2(0.74, end * 0.85),
    new THREE.Vector2(0.66, end)
  ];
}

/* A procedural strand map: fine vertical lines around the lathe, which read
   as hair running down the form, and give the surface something to catch the
   light on. No image files. */
function strandTexture() {
  const c = document.createElement("canvas");
  c.width = 512; c.height = 512;
  const g = c.getContext("2d");
  g.fillStyle = "#d8d8d8";
  g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 520; i++) {
    const x = Math.random() * 512;
    const w = 0.6 + Math.random() * 2.4;
    const light = Math.random() > 0.5;
    const a = 0.05 + Math.random() * 0.22;
    g.fillStyle = light ? "rgba(255,255,255," + a + ")" : "rgba(40,28,20," + a + ")";
    g.fillRect(x, 0, w, 512);
  }
  for (let i = 0; i < 14; i++) {
    const x = Math.random() * 512;
    g.fillStyle = "rgba(255,244,224,0.10)";
    g.fillRect(x, 0, 3 + Math.random() * 5, 512);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.repeat.set(3, 1);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/* A hair form on a stand, the way a salon shows a shade: one solid glossy
   mass, no face, raised locks that catch the key light, and a slim stand. */
function buildHair(length) {
  const group = new THREE.Group();
  const profile = hairProfile(length);

  const shell = new THREE.Mesh(new THREE.LatheGeometry(profile, 96), hairMat);
  shell.scale.z = 0.92;
  shell.castShadow = true;
  shell.receiveShadow = true;
  group.add(shell);

  const lockMat = hairMat.clone();
  lockMat.roughness = Math.max(0.14, hairMat.roughness - 0.22);
  lockMat.clearcoat = 1;
  lockMat.clearcoatRoughness = 0.12;
  for (let i = 0; i < 10; i++) {
    const phi = (i / 10) * Math.PI * 2;
    const slice = new THREE.LatheGeometry(profile.map(function (v) {
      return new THREE.Vector2(v.x * 1.03 + 0.003, v.y);
    }), 4, phi, 0.10);
    const mesh = new THREE.Mesh(slice, lockMat);
    mesh.scale.z = 0.92;
    group.add(mesh);
  }

  /* The part: a shallow groove at the crown. */
  const part = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.015, 0.46), new THREE.MeshStandardMaterial({ color: 0x0d0906, roughness: 1 }));
  part.position.set(0, 0.83, 0.18);
  part.rotation.x = -0.26;
  group.add(part);

  return group;
}

/* A slim stand and a base, in shadow: this is a form in a salon window, not a
   person. */
function buildBust() {
  const group = new THREE.Group();
  const dark = new THREE.MeshStandardMaterial({ color: 0x1a1411, roughness: 0.95, metalness: 0 });

  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.10, 0.86, 24), dark);
  stem.position.y = -0.86;
  stem.castShadow = true;
  group.add(stem);

  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.48, 0.07, 40), dark);
  base.position.y = -1.30;
  base.castShadow = true;
  base.receiveShadow = true;
  group.add(base);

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
  renderer.toneMappingExposure = 0.95;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  stage.appendChild(renderer.domElement);

  scene = new THREE.Scene();
  scene.environment = makeEnvironment(renderer);

  camera = new THREE.PerspectiveCamera(26, stage.clientWidth / stage.clientHeight, 0.1, 40);
  camera.position.set(0, 0.20, 8.2);
  camera.lookAt(0, -0.30, 0);

  scene.add(new THREE.HemisphereLight(0xfff0da, 0x2a1c14, 0.55));

  keyLight = new THREE.SpotLight(0xffe2b8, 52, 14, 0.8, 0.6, 1.5);
  keyLight.position.set(2.4, 3.0, 3.2);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(768, 768);
  keyLight.shadow.bias = -0.0012;
  keyLight.shadow.radius = 4;
  scene.add(keyLight);

  const fill = new THREE.DirectionalLight(0xffd9c0, 0.42);
  fill.position.set(-2.6, 0.6, 1.6);
  scene.add(fill);

  const rim = new THREE.DirectionalLight(0xffc78f, 1.6);
  rim.position.set(-1.4, 1.6, -3.0);
  scene.add(rim);

  /* A shadow catcher under the base, so the form sits on something. */
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), new THREE.ShadowMaterial({ opacity: 0.4 }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -1.34;
  floor.receiveShadow = true;
  scene.add(floor);

  bust = new THREE.Group();
  bust.add(buildBust());

  const strandMap = strandTexture();
  hairMat = new THREE.MeshPhysicalMaterial({
    color: state.shade.hex,
    map: strandMap,
    bumpMap: strandMap,
    bumpScale: 0.012,
    roughnessMap: strandMap,
    roughness: 0.30,
    metalness: 0.02,
    clearcoat: 0.85,
    clearcoatRoughness: 0.2,
    sheen: 0.55,
    sheenColor: new THREE.Color(state.shade.sheen),
    sheenRoughness: 0.5
  });

  hairGroup = buildHair(state.length);
  bust.add(hairGroup);
  bust.rotation.y = -0.32;
  bust.rotation.z = 0.03;
  scene.add(bust);

  stage.classList.add("ready");
  if (note) note.textContent = "Drag to turn.";

  /* Drag to turn. */
  const el = renderer.domElement;
  el.addEventListener("pointerdown", function (e) {
    dragging = true;
    autoSpin = false;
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
    bust.rotation.y += dx * 0.011;
    bust.rotation.x = Math.max(-0.22, Math.min(0.18, bust.rotation.x + dy * 0.004));
    velocity = dx * 0.011;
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

  /* Touch: keep the page from scrolling while the bust is turned. */
  el.style.touchAction = "none";

  window.addEventListener("resize", resize);
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      if (visible) draw();
    }, { threshold: 0.05 }).observe(stage);
  }

  applyShade(state.shade, true);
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

/* Slow spin when nobody is touching it, and a frame check so a weak phone
   gets the swatch instead of a slideshow. */
let last = performance.now();
function loop() {
  requestAnimationFrame(loop);
  const now = performance.now();
  const dt = Math.min(now - last, 60);
  last = now;
  if (!visible) return;
  if (!dragging) {
    if (autoSpin) bust.rotation.y += dt * 0.00012;
    else if (Math.abs(velocity) > 0.0002) {
      bust.rotation.y += velocity;
      velocity *= 0.94;
    }
  }
  renderer.render(scene, camera);

  frames++;
  if (!checkedSpeed) {
    /* Skip the first frames: shader compile makes them slow on any phone. */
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
  if (hairMat) {
    hairMat.color.setHex(shade.hex);
    hairMat.sheenColor.setHex(shade.sheen);
    if (hairMat.sheenColor.convertSRGBToLinear) hairMat.sheenColor.convertSRGBToLinear();
    hairMat.needsUpdate = true;
  }
  const label = document.getElementById("stageShade");
  if (label) label.textContent = shade.name;
  const swatch = document.getElementById("stageSwatch");
  if (swatch) swatch.style.background = "#" + shade.hex.toString(16).padStart(6, "0");
  if (!silent) draw();
}

export function applyLength(len) {
  state.length = len;
  if (!bust) return;
  bust.remove(hairGroup);
  hairGroup.traverse(function (o) { if (o.geometry) o.geometry.dispose(); });
  hairGroup = buildHair(len);
  bust.add(hairGroup);
  draw();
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
    if (cta) cta.setAttribute("href", "../book/?s=global&shade=" + encodeURIComponent(s.name));
    const name = document.getElementById("pickedShade");
    if (name) name.textContent = s.name;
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
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) autoSpin = false;
  if (document.readyState === "complete") init();
  else window.addEventListener("load", init);
}
