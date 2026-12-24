/* The Eleven Cakes & More - the 3D cake.
   Three.js is vendored at assets/vendor/three.module.min.js, not loaded from a CDN.
   The scene is built from primitives: cylinders for the tiers, a disc of icing,
   a canvas texture for the writing, and a candle. Loaded only on the builder
   page, only after first paint, and only if the phone can draw it. */
import * as THREE from "./vendor/three.module.min.js";

(function () {
  var host = document.getElementById("cake3dStage");
  var shell = document.getElementById("cake3d");
  if (!host || !shell) return;
  function fail() { shell.classList.add("failed"); }

  var C = window.CONFIG;
  var palette = (C && C.cake3d && C.cake3d.palette) || {};

  /* ---------- renderer ---------- */
  var canvas = document.createElement("canvas");
  var gl = null;
  try {
    gl = canvas.getContext("webgl2") || canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
  } catch (e) { gl = null; }
  if (!gl) { fail(); return; } // the drawn cake card stays

  var renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: (window.devicePixelRatio || 1) < 2, alpha: true, powerPreference: "default" });
  } catch (e) { fail(); return; }
  if (!renderer || !renderer.getContext()) { fail(); return; }

  var DPR = Math.min(window.devicePixelRatio || 1, 1.75);
  renderer.setPixelRatio(DPR);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.setClearAlpha(0);
  host.appendChild(canvas);

  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(30, 1, 0.1, 40);
  camera.position.set(0, 3.05, 5.25);
  camera.lookAt(0, 0.9, 0);

  /* ---------- light: a warm key, a soft fill, and the candle ---------- */
  var hemi = new THREE.HemisphereLight(0xfff2e2, 0xe3c9c2, 0.95);
  scene.add(hemi);

  var key = new THREE.DirectionalLight(0xffe6c8, 2.35);
  key.position.set(3.4, 5.6, 3.6);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.near = 0.5;
  key.shadow.camera.far = 16;
  key.shadow.camera.left = -3.4;
  key.shadow.camera.right = 3.4;
  key.shadow.camera.top = 3.4;
  key.shadow.camera.bottom = -3.4;
  key.shadow.radius = 3;
  key.shadow.bias = -0.0008;
  scene.add(key);

  var rim = new THREE.DirectionalLight(0xffd9cd, 0.5);
  rim.position.set(-3.2, 2.4, -2.6);
  scene.add(rim);

  var flameLight = new THREE.PointLight(0xffb46b, 0.9, 3.2, 2);
  flameLight.position.set(0.3, 2.1, 0.1);
  scene.add(flameLight);

  /* ---------- the plate and the shadow it catches ---------- */
  var shadowPlane = new THREE.Mesh(
    new THREE.CircleGeometry(3.2, 48),
    new THREE.ShadowMaterial({ opacity: 0.16 })
  );
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.y = 0.001;
  shadowPlane.receiveShadow = true;
  scene.add(shadowPlane);

  var plate = new THREE.Mesh(
    new THREE.CylinderGeometry(1.42, 1.36, 0.08, 64),
    new THREE.MeshStandardMaterial({ color: 0xfdf7ee, roughness: 0.62, metalness: 0 })
  );
  plate.position.y = 0.04;
  plate.receiveShadow = true;
  plate.castShadow = true;
  scene.add(plate);

  /* ---------- the cake ---------- */
  var cakeGroup = new THREE.Group();
  scene.add(cakeGroup);

  var spongeMat = new THREE.MeshStandardMaterial({ color: 0xf0d9b5, roughness: 0.86, metalness: 0 });
  var icingMat = new THREE.MeshStandardMaterial({ color: 0xf6e7cf, roughness: 0.38, metalness: 0 });
  var icingTopMat = new THREE.MeshStandardMaterial({ color: 0xfdf6ea, roughness: 0.3, metalness: 0 });
  var detailMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.5, metalness: 0 });
  var WHITE = new THREE.Color(0xffffff);
  function tint(hex, amount) {
    var c = new THREE.Color(hex);
    return c.lerp(WHITE, amount);
  }

  var candleGroup = new THREE.Group();
  var writeMesh = null;
  var writeTexture = null;
  var built = null; // signature of what is on screen

  var TIER_R = [1.15, 0.9, 0.66];
  var TIER_H = [0.62, 0.5, 0.42];

  function disposeGroup(g) {
    for (var i = g.children.length - 1; i >= 0; i--) {
      var c = g.children[i];
      if (c.geometry) c.geometry.dispose();
      if (c.material && c.material !== spongeMat && c.material !== icingMat && c.material !== icingTopMat && c.material !== detailMat) {
        if (c.material.map) c.material.map.dispose();
        c.material.dispose();
      }
      if (c.children && c.children.length) disposeGroup(c);
      g.remove(c);
    }
  }

  function makeCandle(y) {
    var g = new THREE.Group();
    var wax = new THREE.Mesh(
      new THREE.CylinderGeometry(0.045, 0.045, 0.52, 20),
      new THREE.MeshStandardMaterial({ color: 0xfff6ec, roughness: 0.55, metalness: 0 })
    );
    wax.position.y = 0.26;
    wax.castShadow = true;
    g.add(wax);
    var flame = new THREE.Mesh(
      new THREE.ConeGeometry(0.055, 0.19, 16),
      new THREE.MeshStandardMaterial({ color: 0xffd27a, emissive: 0xffa23c, emissiveIntensity: 1.5, roughness: 0.4 })
    );
    flame.position.y = 0.6;
    g.add(flame);
    var glow = new THREE.Mesh(
      new THREE.SphereGeometry(0.075, 12, 12),
      new THREE.MeshBasicMaterial({ color: 0xffb765, transparent: true, opacity: 0.45 })
    );
    glow.position.y = 0.585;
    g.add(glow);
    g.position.set(0.34, y, 0.1);
    return g;
  }

  /* the writing, drawn on a canvas sized to the words so it stays readable */
  function makeWriting(text, y, radius, dark) {
    var line = (text || "").trim();
    if (!line) return null;
    var size = 200;
    var probe = document.createElement("canvas").getContext("2d");
    probe.font = "800 " + size + "px Nunito, Verdana, sans-serif";
    var wpx = probe.measureText(line).width;
    var cw = Math.ceil(wpx + 48), ch = Math.ceil(size * 1.42);
    var cv = document.createElement("canvas");
    cv.width = cw; cv.height = ch;
    var ctx = cv.getContext("2d");
    ctx.font = "800 " + size + "px Nunito, Verdana, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = dark ? "#fffaf3" : "#6d2145";
    ctx.fillText(line, cw / 2, ch / 2 + size * 0.04);

    var aspect = cw / ch;
    var hWorld = Math.min(0.3, radius * 0.3);
    var wWorld = hWorld * aspect;
    var maxW = radius * 1.72;
    if (wWorld > maxW) { wWorld = maxW; hWorld = wWorld / aspect; }

    var tex = new THREE.CanvasTexture(cv);
    tex.anisotropy = 8;
    var mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(wWorld, hWorld),
      new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false })
    );
    mesh.rotation.x = -Math.PI / 2;
    mesh.rotation.z = Math.PI;
    mesh.position.set(0, y, radius * 0.18);
    return { mesh: mesh, tex: tex };
  }

  function build(state) {
    var cake = null;
    if (C && C.cakes) for (var i = 0; i < C.cakes.length; i++) if (C.cakes[i].id === state.cakeId) cake = C.cakes[i];
    var pal = palette[state.cakeId] || { icing: "#f6e7cf", sponge: "#f0d9b5" };
    var tiers = state.sizeId === "1500" ? 3 : state.sizeId === "1000" ? 2 : 1;
    var eggless = state.egg === "eggless";

    icingMat.color.copy(tint(pal.icing, 0.12));
    icingMat.roughness = eggless ? 0.7 : 0.38;
    icingTopMat.color.copy(tint(pal.icing, 0.2));
    icingTopMat.roughness = eggless ? 0.62 : 0.3;
    spongeMat.color.set(pal.sponge);
    spongeMat.roughness = eggless ? 0.92 : 0.86;

    disposeGroup(cakeGroup);
    var y = 0.08;
    var topY = y;
    var topR = TIER_R[0];
    for (var t = 0; t < tiers; t++) {
      var r = TIER_R[t], h = TIER_H[t];
      var body = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 0.985, h, 56), spongeMat);
      body.position.y = y + h / 2;
      body.castShadow = true;
      body.receiveShadow = true;
      cakeGroup.add(body);

      var bandH = Math.min(0.22, h * 0.42);
      var band = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.035, r * 1.05, bandH, 56), icingMat);
      band.position.y = y + h - bandH / 2;
      band.castShadow = true;
      cakeGroup.add(band);

      var edge = new THREE.Mesh(new THREE.TorusGeometry(r * 1.042, 0.035, 10, 56), icingMat);
      edge.rotation.x = Math.PI / 2;
      edge.position.y = y + h - bandH;
      edge.castShadow = true;
      cakeGroup.add(edge);

      var cap = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.03, r * 1.03, 0.06, 56), icingTopMat);
      cap.position.y = y + h + 0.02;
      cap.castShadow = true;
      cap.receiveShadow = true;
      cakeGroup.add(cap);

      topY = y + h + 0.04;
      topR = r;
      y += h;
    }

    /* eggless: three small sugar dots on the top, so the choice is visible */
    if (eggless) {
      for (var d = 0; d < 3; d++) {
        var dot = new THREE.Mesh(new THREE.SphereGeometry(0.045, 14, 14), detailMat);
        var a = -0.9 + d * 0.9;
        dot.position.set(Math.cos(a) * topR * 0.62, topY + 0.03, Math.sin(a) * topR * 0.62);
        dot.castShadow = true;
        cakeGroup.add(dot);
      }
    }

    /* the writing */
    var dark = isDark(pal.icing);
    var w = makeWriting(state.message, topY + 0.032, topR, dark);
    if (w) { cakeGroup.add(w.mesh); writeMesh = w.mesh; writeTexture = w.tex; } else { writeMesh = null; writeTexture = null; }

    /* the candle, on the top tier and clear of the writing */
    disposeGroup(candleGroup);
    if (state.candle !== false) {
      var candle = makeCandle(topY);
      candle.position.x = topR * 0.55;
      candle.position.z = topR * 0.5;
      cakeGroup.add(candle);
      flameLight.position.set(candle.position.x, topY + 0.62, candle.position.z);
      flameLight.visible = true;
    } else {
      flameLight.visible = false;
    }

    built = state.cakeId + "|" + state.sizeId + "|" + state.egg + "|" + (state.message || "") + "|" + (state.candle === false ? "0" : "1");
  }

  function isDark(hex) {
    var c = new THREE.Color(hex);
    return (0.299 * c.r + 0.587 * c.g + 0.114 * c.b) < 0.55;
  }

  /* ---------- size ---------- */
  function resize() {
    var w = host.clientWidth || 320;
    var h = Math.max(180, Math.round(w * 0.82));
    renderer.setSize(w, h, false);
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }

  /* ---------- spin by finger, and a slow turn when left alone ---------- */
  var dragging = false, lastX = 0, lastY = 0, velX = 0, targetTilt = -0.06, tilt = -0.06;
  /* still at first, so the writing on top reads; a drag starts the slow turn */
  var autoSpin = false;

  function onDown(e) {
    dragging = true; autoSpin = false;
    var p = e.touches ? e.touches[0] : e;
    lastX = p.clientX; lastY = p.clientY;
  }
  function onMove(e) {
    if (!dragging) return;
    var p = e.touches ? e.touches[0] : e;
    var dx = p.clientX - lastX, dy = p.clientY - lastY;
    lastX = p.clientX; lastY = p.clientY;
    velX = dx * 0.011;
    cakeGroup.rotation.y += velX;
    tilt = Math.max(-0.32, Math.min(0.3, tilt + dy * 0.004));
    if (e.cancelable) e.preventDefault();
  }
  function onUp() {
    if (!dragging) return;
    dragging = false;
    setTimeout(function () { if (!dragging) autoSpin = true; }, 2200);
  }
  canvas.style.touchAction = "pan-y";
  canvas.style.cursor = "grab";
  canvas.addEventListener("pointerdown", onDown);
  window.addEventListener("pointermove", onMove, { passive: false });
  window.addEventListener("pointerup", onUp);
  window.addEventListener("pointercancel", onUp);

  /* ---------- the loop: only while the cake is on screen ---------- */
  var visible = false, running = false, raf = 0;
  var slowFrames = 0, frames = 0, lastT = 0, idleFrames = 0;

  function tick(now) {
    if (!visible || document.hidden) { running = false; return; }
    raf = requestAnimationFrame(tick);

    var dt = lastT ? Math.min(0.05, (now - lastT) / 1000) : 0.016;
    lastT = now;

    if (autoSpin && !dragging) cakeGroup.rotation.y += dt * 0.22;
    if (!dragging) velX *= 0.94;
    cakeGroup.rotation.x += (tilt - cakeGroup.rotation.x) * 0.12;

    var f = 1 + Math.sin(now * 0.012) * 0.06 + Math.sin(now * 0.031) * 0.03;
    flameLight.intensity = 0.75 * f;

    /* nothing moving: draw about ten frames a second instead of sixty */
    idleFrames = (idleFrames + 1) % 6;
    if (autoSpin || dragging || Math.abs(velX) > 0.0015 || Math.abs(tilt - cakeGroup.rotation.x) > 0.002 || idleFrames === 0) {
      renderer.render(scene, camera);
    }

    /* if the phone is struggling, drop the resolution, then give up quietly */
    frames++;
    if (dt > 0.045) slowFrames++;
    if (frames === 40) {
      if (slowFrames > 24) {
        DPR = 1;
        renderer.setPixelRatio(1);
        resize();
      } else if (slowFrames > 34) {
        stop();
        fail();
      }
      frames = 0; slowFrames = 0;
    }
  }

  function start() {
    if (running) return;
    running = true; lastT = 0;
    raf = requestAnimationFrame(tick);
  }
  function stop() {
    running = false;
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  }

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      if (visible) start(); else stop();
    }, { threshold: 0.05 }).observe(host);
  } else {
    visible = true; start();
  }
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) stop(); else if (visible) start();
  });

  var rt = 0;
  window.addEventListener("resize", function () {
    clearTimeout(rt);
    rt = setTimeout(function () { resize(); renderer.render(scene, camera); }, 120);
  });

  /* ---------- public ---------- */
  window.Cake3D = {
    update: function (state) {
      if (!state || !state.cakeId) return;
      var sig = state.cakeId + "|" + state.sizeId + "|" + state.egg + "|" + (state.message || "") + "|" + (state.candle === false ? "0" : "1");
      if (sig === built) return;
      build(state);
      resize();
      renderer.render(scene, camera);
    },
    stop: stop
  };

  resize();
  build(window.__cakeState || { cakeId: "black-forest", sizeId: "500", egg: "egg", message: "" });
  renderer.render(scene, camera);
  shell.classList.add("ready");

  /* the font the writing uses may land after the first draw */
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () {
      if (window.__cakeState) {
        built = null;
        window.Cake3D.update(window.__cakeState);
      }
    });
  }
})();
