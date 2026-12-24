/* 11:11 Reserve - the cake in the order flow, in 3D.
   Three.js primitives only: a plate, a cake body, a domed icing, a ring of
   icing, a candle and a writing plane. The icing colour follows the flavour,
   the size follows the size, and the writing is drawn to a canvas texture.
   Loaded only when the cake step scrolls into view; if WebGL is missing the
   page keeps its drawn cake and nothing here runs. */

import * as THREE from "./vendor/three.module.min.js";

var ICING = {
  "cheesecake|Blueberry": "#6f5a94",
  "cheesecake|Classic vanilla": "#f2e2c6",
  "cheesecake|Pistachio": "#bcd39f",
  "tiramisu|Classic": "#c9a883",
  "tiramisu|Extra coffee": "#a9855f",
  "tresleches|Classic": "#f6e8d2",
  "tresleches|Strawberry": "#eeb3b6",
  "snuggle|Milk chocolate": "#8a5a35",
  "snuggle|Dark chocolate": "#4e3020"
};
var BODY = {
  cheesecake: "#f4e4c3",
  tiramisu: "#6d4a33",
  tresleches: "#f8e9cb",
  snuggle: "#4a2c1a"
};
var SIZE_SCALE = [0.84, 1, 1.14];
var INK = "#4a2c1a";

function hasWebGL() {
  try {
    var c = document.createElement("canvas");
    return !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl")));
  } catch (e) { return false; }
}

function writingTexture(text) {
  var size = 1024;
  var cv = document.createElement("canvas");
  cv.width = cv.height = size;
  var ctx = cv.getContext("2d");
  ctx.clearRect(0, 0, size, size);
  var msg = String(text || "").trim();
  if (msg) {
    ctx.fillStyle = INK;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    var font = "italic 600 180px Georgia, 'Times New Roman', serif";
    ctx.font = font;
    // shrink to fit two lines
    var lines = [msg];
    if (ctx.measureText(msg).width > size * 0.86) {
      var words = msg.split(" ");
      if (words.length > 1) {
        var mid = Math.ceil(words.length / 2);
        lines = [words.slice(0, mid).join(" "), words.slice(mid).join(" ")];
      }
      var w = Math.max(ctx.measureText(lines[0]).width, ctx.measureText(lines[1] || "").width);
      var scale = Math.min(1, (size * 0.76) / w);
      ctx.font = "italic 600 " + Math.round(180 * scale) + "px Georgia, 'Times New Roman', serif";
    }
    var lh = 180;
    var top = size / 2 - ((lines.length - 1) * lh) / 2;
    for (var i = 0; i < lines.length; i++) ctx.fillText(lines[i], size / 2, top + i * lh);
  }
  var tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function mount(host, state) {
  if (!host || !hasWebGL()) return null;
  var W = host.clientWidth || 320;
  var H = host.clientHeight || 280;

  var renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
  } catch (e) { return null; }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(W, H, false);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  host.appendChild(renderer.domElement);

  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(34, W / H, 0.1, 60);
  camera.position.set(0, 3.05, 4.05);
  camera.lookAt(0, 0.82, 0);

  // warm key light, soft fill
  var key = new THREE.DirectionalLight(0xffe6c8, 2.6);
  key.position.set(2.6, 5.2, 3.4);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.near = 1;
  key.shadow.camera.far = 14;
  key.shadow.camera.left = -3.2;
  key.shadow.camera.right = 3.2;
  key.shadow.camera.top = 3.2;
  key.shadow.camera.bottom = -3.2;
  key.shadow.bias = -0.0006;
  key.shadow.radius = 4;
  scene.add(key);

  var fill = new THREE.HemisphereLight(0xfff4e4, 0x8a6a55, 0.85);
  scene.add(fill);
  var rim = new THREE.DirectionalLight(0xffd9b8, 0.7);
  rim.position.set(-3.2, 2.4, -2.6);
  scene.add(rim);

  // plate + shadow catcher
  var plate = new THREE.Mesh(
    new THREE.CylinderGeometry(1.62, 1.7, 0.07, 72),
    new THREE.MeshStandardMaterial({ color: 0xf7f1e6, roughness: 0.42, metalness: 0 })
  );
  plate.position.y = 0.035;
  plate.receiveShadow = true;
  scene.add(plate);

  var shadowPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(9, 9),
    new THREE.ShadowMaterial({ color: 0x6b4a35, opacity: 0.22 })
  );
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.y = 0.002;
  shadowPlane.receiveShadow = true;
  scene.add(shadowPlane);

  // the cake, in a group so it can spin and scale on its own
  var cake = new THREE.Group();
  cake.position.y = 0.07;
  scene.add(cake);

  var bodyMat = new THREE.MeshStandardMaterial({ color: 0xf4e4c3, roughness: 0.88, metalness: 0 });
  var body = new THREE.Mesh(new THREE.CylinderGeometry(1.12, 1.12, 0.9, 72), bodyMat);
  body.position.y = 0.45;
  body.castShadow = true;
  body.receiveShadow = true;
  cake.add(body);

  var seamMat = new THREE.MeshStandardMaterial({ color: 0xe6d2ae, roughness: 0.9 });
  [0.3, 0.62].forEach(function (y) {
    var seam = new THREE.Mesh(new THREE.CylinderGeometry(1.126, 1.126, 0.05, 72), seamMat);
    seam.position.y = y;
    cake.add(seam);
  });

  var icingMat = new THREE.MeshStandardMaterial({ color: 0xf2e2c6, roughness: 0.62, metalness: 0 });
  var icing = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 0.12, 72), icingMat);
  icing.position.y = 0.96;
  icing.castShadow = true;
  cake.add(icing);

  var dome = new THREE.Mesh(new THREE.SphereGeometry(1.15, 72, 36, 0, Math.PI * 2, 0, Math.PI / 2), icingMat);
  dome.scale.y = 0.14;
  dome.position.y = 1.02;
  dome.castShadow = true;
  cake.add(dome);

  var ring = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.055, 14, 80), icingMat);
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 0.9;
  cake.add(ring);

  var writingMat = new THREE.MeshBasicMaterial({ map: writingTexture(""), transparent: true, depthWrite: false });
  var writing = new THREE.Mesh(new THREE.CircleGeometry(0.72, 72), writingMat);
  writing.rotation.x = -Math.PI / 2;
  writing.position.y = 1.196;
  cake.add(writing);

  // one candle, warm flame
  var candle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.055, 0.42, 20),
    new THREE.MeshStandardMaterial({ color: 0xfdf6ea, roughness: 0.5 })
  );
  candle.position.set(0, 1.34, -0.84);
  candle.castShadow = true;
  cake.add(candle);
  var flame = new THREE.Mesh(
    new THREE.ConeGeometry(0.05, 0.16, 16),
    new THREE.MeshStandardMaterial({ color: 0xffd39a, emissive: 0xffb066, emissiveIntensity: 2.2, roughness: 0.4 })
  );
  flame.position.set(0, 1.63, -0.84);
  cake.add(flame);
  var glow = new THREE.PointLight(0xffb877, 0.9, 2.2, 2);
  glow.position.set(0, 1.65, -0.84);
  cake.add(glow);

  // ---- state ----
  var spin = 0.4, tilt = 0.0, vel = 0, dragging = false, lastX = 0, lastY = 0, idleAt = 0;
  var running = false, raf = 0, last = performance.now();
  var current = { id: null, flavour: null, size: null, message: "" };

  function apply(s) {
    current = s || current;
    var bodyColour = BODY[current.id] || BODY.cheesecake;
    bodyMat.color.set(bodyColour);
    seamMat.color.set(bodyColour).offsetHSL(0, 0, -0.06);
    var key = (current.id || "cheesecake") + "|" + (current.flavour || "");
    icingMat.color.set(ICING[key] || "#f2e2c6");
    var scale = SIZE_SCALE[current.size == null ? 1 : current.size] || 1;
    cake.scale.setScalar(scale);
    if (writingMat.map) writingMat.map.dispose();
    writingMat.map = writingTexture(current.message);
    writingMat.needsUpdate = true;
    host.setAttribute("data-ready", "1");
  }

  // ---- pointer ----
  var el = renderer.domElement;
  el.style.touchAction = "pan-y";
  el.style.cursor = "grab";
  el.addEventListener("pointerdown", function (e) {
    dragging = true; lastX = e.clientX; lastY = e.clientY; vel = 0;
    el.setPointerCapture && el.setPointerCapture(e.pointerId);
    el.style.cursor = "grabbing";
  });
  el.addEventListener("pointermove", function (e) {
    if (!dragging) return;
    var dx = e.clientX - lastX, dy = e.clientY - lastY;
    lastX = e.clientX; lastY = e.clientY;
    spin += dx * 0.012;
    vel = dx * 0.012;
    tilt = Math.max(-0.35, Math.min(0.45, tilt + dy * 0.004));
    idleAt = performance.now();
  });
  function endDrag(e) {
    dragging = false;
    el.style.cursor = "grab";
    idleAt = performance.now();
  }
  el.addEventListener("pointerup", endDrag);
  el.addEventListener("pointercancel", endDrag);
  el.addEventListener("pointerleave", function () { if (dragging) endDrag(); });

  // ---- loop ----
  function frame(now) {
    if (!running) return;
    raf = requestAnimationFrame(frame);
    var dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!dragging) {
      spin += vel;
      vel *= 0.94;
      if (now - idleAt > 2200) spin += dt * 0.22;
    }
    cake.rotation.y = spin;
    cake.rotation.x = tilt * 0.35;
    writing.rotation.z = -spin * 0; // writing turns with the cake
    flame.scale.y = 1 + Math.sin(now / 260) * 0.08;
    glow.intensity = 0.85 + Math.sin(now / 300) * 0.12;
    renderer.render(scene, camera);
  }
  function start() {
    if (running) return;
    running = true; last = performance.now();
    raf = requestAnimationFrame(frame);
  }
  function stop() {
    running = false;
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) start(); else stop(); });
  }, { threshold: 0.05 });
  io.observe(host);

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) stop(); else if (host.getBoundingClientRect().top < window.innerHeight) start();
  });

  var ro = new ResizeObserver(function () {
    var w = host.clientWidth || W, h = host.clientHeight || H;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  });
  ro.observe(host);

  apply(state);
  start();

  return {
    update: function (s) { apply(s); },
    dispose: function () {
      stop(); io.disconnect(); ro.disconnect();
      renderer.dispose();
      if (renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement);
    }
  };
}

