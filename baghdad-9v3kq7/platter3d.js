/* Little Baghdad - the 3D platter.
   Three.js is vendored next to this file, no CDN. Everything on the tray is
   built from primitives in code: tray, rice mound with grains, a shawarma roll
   cut on the bias, kebab skewers, hummus with an oil swirl, pickles, flatbread
   with char marks, a salad bowl and a glass.

   Rules this file follows: it only runs on the platter page, the pixel ratio is
   capped, the loop stops when the canvas is off screen or the tab is hidden, it
   drops back to the drawn plate if frames fall below about 18 a second or if
   WebGL is missing, and it never shows an error to the guest. */

var Platter3D = (function () {
  var el, canvas, renderer, scene, camera, tray, clock;
  var ok = false, running = false, degraded = false, raf = 0;
  var spin = { vx: 0.0016, vy: 0.0009, drag: false, x: 0, y: 0, pinch: 0 };
  var cam = { dist: 10.2, phi: 0.72, target: 10.2 };
  var pool = [], wanted = [], built = false;
  var frames = 0, t0 = 0, slow = 0;
  var io = null;

  var SLOTS = [
    [0, 0],
    [1.62, 0.5], [-1.6, 0.62], [0.55, 1.62], [-0.62, -1.58],
    [2.28, -0.55], [-2.25, -0.45], [2.05, 1.15], [-2.0, 1.2],
    [0.15, 2.35], [0.9, -2.2], [-1.05, -2.15],
    [2.6, 0.45], [-2.55, 0.5]
  ];

  function webglOk() {
    try {
      var c = document.createElement("canvas");
      return !!(window.THREE && (c.getContext("webgl") || c.getContext("experimental-webgl")));
    } catch (e) { return false; }
  }

  /* ---------- materials ---------- */
  function srgb(hex) {
    var c = new THREE.Color(hex);
    if (c.convertSRGBToLinear) c.convertSRGBToLinear();
    return c;
  }
  function mat(color, rough, metal) {
    return new THREE.MeshStandardMaterial({ color: srgb(color), roughness: rough == null ? 0.85 : rough, metalness: metal || 0 });
  }
  var M = {};
  function materials() {
    M.brass = mat(0x9a7742, 0.42, 0.65);
    M.brassDark = mat(0x5e462a, 0.55, 0.55);
    M.rice = mat(0xe8dcc0, 0.95);
    M.grain = mat(0xfffaf0, 0.9);
    M.bread = mat(0xdfc08a, 0.92);
    M.breadDark = mat(0x9c6a35, 0.95);
    M.char = mat(0x5a3a22, 1);
    M.meat = mat(0x5d2711, 0.8);
    M.meatLight = mat(0x8a3d16, 0.78);
    M.metal = mat(0x8c8f93, 0.35, 0.85);
    M.hummus = mat(0xdcc189, 0.9);
    M.oil = mat(0xd9a63a, 0.45, 0.1);
    M.paprika = mat(0xa8391c, 1);
    M.pickle = mat(0x7f9a4a, 0.8);
    M.tomato = mat(0xbf3a25, 0.7);
    M.cucumber = mat(0x86b96a, 0.7);
    M.bowl = mat(0xf7f0e0, 0.6);
    M.glass = new THREE.MeshStandardMaterial({ color: srgb(0xf6e3bb), roughness: 0.25, metalness: 0.05, transparent: true, opacity: 0.72 });
    M.laban = mat(0xfaf6ee, 0.6);
  }

  /* ---------- the tray ---------- */
  function buildTray() {
    tray = new THREE.Group();
    var base = new THREE.Mesh(new THREE.CylinderGeometry(3.25, 3.35, 0.16, 72), M.brass);
    base.position.y = -0.08;
    base.receiveShadow = true;
    tray.add(base);

    var inner = new THREE.Mesh(new THREE.CylinderGeometry(3.05, 3.05, 0.06, 72), M.brassDark);
    inner.position.y = 0.01;
    inner.receiveShadow = true;
    tray.add(inner);

    var rim = new THREE.Mesh(new THREE.TorusGeometry(3.28, 0.1, 12, 72), M.brass);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.04;
    rim.castShadow = true;
    tray.add(rim);

    var cloth = new THREE.Mesh(new THREE.CircleGeometry(2.95, 64), mat(0x3d1019, 0.98));
    cloth.rotation.x = -Math.PI / 2;
    cloth.position.y = 0.045;
    cloth.receiveShadow = true;
    tray.add(cloth);
    return tray;
  }

  /* ---------- the food ---------- */
  function riceMound() {
    var g = new THREE.Group();
    var dome = new THREE.Mesh(new THREE.SphereGeometry(1.0, 40, 28, 0, Math.PI * 2, 0, Math.PI / 2), M.rice);
    dome.scale.set(1.05, 0.62, 1.05);
    dome.castShadow = true;
    dome.receiveShadow = true;
    g.add(dome);
    var grainGeo = new THREE.SphereGeometry(0.032, 5, 4);
    var grains = new THREE.InstancedMesh(grainGeo, M.grain, 150);
    var m = new THREE.Matrix4();
    for (var i = 0; i < 150; i++) {
      var a = Math.random() * Math.PI * 2, r = Math.sqrt(Math.random()) * 0.98, h = 0.62 * Math.sqrt(Math.max(0, 1 - r * r));
      m.makeTranslation(Math.cos(a) * r * 1.02, h + 0.01, Math.sin(a) * r * 1.02);
      grains.setMatrixAt(i, m);
    }
    grains.castShadow = false;
    g.add(grains);
    return g;
  }

  function meatPiece() {
    var g = new THREE.Group();
    var m = new THREE.Mesh(new THREE.SphereGeometry(0.34, 20, 16), M.meat);
    m.scale.set(1.25, 0.75, 1);
    m.position.y = 0.24;
    m.castShadow = true;
    g.add(m);
    var bone = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.5, 10), mat(0xf1e6cf, 0.8));
    bone.rotation.z = Math.PI / 2.6;
    bone.position.set(0.36, 0.3, 0);
    g.add(bone);
    return g;
  }

  function shawarmaRoll() {
    var g = new THREE.Group();
    var body = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.3, 1.5, 22), M.bread);
    body.rotation.z = Math.PI / 2;
    body.rotation.y = 0.2;
    body.position.y = 0.27;
    body.castShadow = true;
    g.add(body);
    var cut = new THREE.Mesh(new THREE.CircleGeometry(0.27, 22), M.breadDark);
    cut.rotation.y = Math.PI / 2;
    cut.position.set(0.75, 0.27, 0);
    g.add(cut);
    var filling = new THREE.Mesh(new THREE.CircleGeometry(0.2, 20), M.meatLight);
    filling.rotation.y = Math.PI / 2;
    filling.position.set(0.755, 0.27, 0);
    g.add(filling);
    var band = new THREE.Mesh(new THREE.CylinderGeometry(0.315, 0.315, 0.34, 22), mat(0xf3ece0, 0.95));
    band.rotation.z = Math.PI / 2;
    band.rotation.y = 0.2;
    band.position.set(-0.18, 0.27, 0);
    g.add(band);
    var lettuce = new THREE.Mesh(new THREE.CircleGeometry(0.09, 12), mat(0x93bd63, 0.9));
    lettuce.rotation.y = Math.PI / 2;
    lettuce.position.set(0.76, 0.33, 0.08);
    g.add(lettuce);
    return g;
  }

  function skewer() {
    var g = new THREE.Group();
    var stick = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 2.5, 8), M.metal);
    stick.rotation.z = Math.PI / 2;
    stick.position.y = 0.16;
    g.add(stick);
    for (var i = 0; i < 4; i++) {
      var chunk = new THREE.Mesh(new THREE.SphereGeometry(0.17, 14, 12), i % 2 ? M.meatLight : M.meat);
      chunk.scale.set(1, 0.82, 0.9);
      chunk.position.set(-0.6 + i * 0.4, 0.16, 0);
      chunk.castShadow = true;
      g.add(chunk);
      var char = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.02, 0.24), M.char);
      char.position.set(-0.6 + i * 0.4, 0.3, 0);
      g.add(char);
    }
    return g;
  }

  function hummus() {
    var g = new THREE.Group();
    var plate = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.6, 0.1, 32), M.bowl);
    plate.position.y = 0.06;
    plate.castShadow = true;
    plate.receiveShadow = true;
    g.add(plate);
    var dip = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.52, 0.14, 32), M.hummus);
    dip.position.y = 0.14;
    dip.castShadow = true;
    g.add(dip);
    var swirl = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.035, 8, 28), M.oil);
    swirl.rotation.x = Math.PI / 2;
    swirl.position.y = 0.21;
    g.add(swirl);
    var inner = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.028, 8, 20), M.oil);
    inner.rotation.x = Math.PI / 2;
    inner.position.y = 0.22;
    g.add(inner);
    for (var i = 0; i < 5; i++) {
      var dot = new THREE.Mesh(new THREE.SphereGeometry(0.022, 6, 5), M.paprika);
      dot.position.set(Math.cos(i * 1.3) * 0.32, 0.22, Math.sin(i * 1.3) * 0.32);
      g.add(dot);
    }
    return g;
  }

  function pickles() {
    var g = new THREE.Group();
    for (var i = 0; i < 4; i++) {
      var p = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.52, 12), M.pickle);
      p.rotation.z = Math.PI / 2;
      p.rotation.y = i * 0.35;
      p.position.set(0, 0.1 + (i % 2) * 0.08, -0.16 + i * 0.11);
      p.castShadow = true;
      g.add(p);
    }
    return g;
  }

  function flatbread() {
    var g = new THREE.Group();
    var bread = new THREE.Mesh(new THREE.CylinderGeometry(0.86, 0.9, 0.07, 40), M.bread);
    bread.position.y = 0.05;
    bread.castShadow = true;
    bread.receiveShadow = true;
    g.add(bread);
    for (var i = 0; i < 7; i++) {
      var spot = new THREE.Mesh(new THREE.CircleGeometry(0.1 + Math.random() * 0.07, 14), M.char);
      spot.rotation.x = -Math.PI / 2;
      var a = Math.random() * Math.PI * 2, r = Math.random() * 0.68;
      spot.position.set(Math.cos(a) * r, 0.09, Math.sin(a) * r);
      g.add(spot);
    }
    return g;
  }

  function saladBowl() {
    var g = new THREE.Group();
    var bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.42, 0.3, 28), M.bowl);
    bowl.position.y = 0.15;
    bowl.castShadow = true;
    bowl.receiveShadow = true;
    g.add(bowl);
    var greens = new THREE.Mesh(new THREE.SphereGeometry(0.36, 16, 12), mat(0x7fa356, 0.95));
    greens.scale.set(1, 0.5, 1);
    greens.position.y = 0.3;
    g.add(greens);
    var bits = [M.tomato, M.cucumber, M.tomato, M.cucumber];
    for (var i = 0; i < 4; i++) {
      var b = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.1, 0.12), bits[i]);
      b.position.set(Math.cos(i * 1.6) * 0.2, 0.36, Math.sin(i * 1.6) * 0.2);
      g.add(b);
    }
    return g;
  }

  function glass() {
    var g = new THREE.Group();
    var cup = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.15, 0.52, 20), M.glass);
    cup.position.y = 0.26;
    cup.castShadow = true;
    g.add(cup);
    var drink = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.14, 0.42, 20), M.laban);
    drink.position.y = 0.24;
    g.add(drink);
    return g;
  }

  function build(kind) {
    if (kind === "rice") return riceMound();
    if (kind === "meat") return meatPiece();
    if (kind === "roll") return shawarmaRoll();
    if (kind === "skewer") return skewer();
    if (kind === "hummus") return hummus();
    if (kind === "pickles") return pickles();
    if (kind === "bread") return flatbread();
    if (kind === "salad") return saladBowl();
    if (kind === "glass") return glass();
    return null;
  }

  /* ---------- scene ---------- */
  function init(host) {
    el = host;
    if (!webglOk()) { degrade(); return; }
    try {
      canvas = document.createElement("canvas");
      canvas.setAttribute("aria-label", "A 3D platter. Drag to turn it, pinch to zoom.");
      canvas.style.width = "100%";
      canvas.style.height = "100%";
      canvas.style.display = "block";
      canvas.style.touchAction = "none";
      el.appendChild(canvas);

      renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      if (THREE.sRGBEncoding !== undefined) renderer.outputEncoding = THREE.sRGBEncoding;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;

      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
      clock = new THREE.Clock();
      materials();

      var hemi = new THREE.HemisphereLight(srgb(0xffe0b8), srgb(0x2a0f18), 0.55);
      scene.add(hemi);
      var key = new THREE.DirectionalLight(srgb(0xffcf9a), 1.25);
      key.position.set(4.5, 7, 4);
      key.castShadow = true;
      key.shadow.mapSize.width = 1024;
      key.shadow.mapSize.height = 1024;
      key.shadow.camera.near = 1;
      key.shadow.camera.far = 20;
      key.shadow.camera.left = -6;
      key.shadow.camera.right = 6;
      key.shadow.camera.top = 6;
      key.shadow.camera.bottom = -6;
      key.shadow.bias = -0.0008;
      scene.add(key);
      var fill = new THREE.DirectionalLight(srgb(0xffb877), 0.35);
      fill.position.set(-5, 3, -3);
      scene.add(fill);

      var floor = new THREE.Mesh(new THREE.CircleGeometry(6, 40), new THREE.ShadowMaterial({ opacity: 0.22 }));
      floor.rotation.x = -Math.PI / 2;
      floor.position.y = -0.17;
      floor.receiveShadow = true;
      scene.add(floor);

      scene.add(buildTray());
      resize();
      bindPointer();
      ok = true;
      built = true;
      observe();
      start();
    } catch (e) {
      degrade();
    }
  }

  function resize() {
    if (!renderer || !el) return;
    var w = el.clientWidth || 320, h = el.clientHeight || 300;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }

  function place(obj, i) {
    var s = SLOTS[i % SLOTS.length];
    var ring = i >= SLOTS.length ? 1.9 : 1;
    obj.position.set(s[0] * ring, 0.06, s[1] * ring);
    obj.rotation.y = (i * 0.9) % (Math.PI * 2);
  }

  /* picks: { dishId: qty } from the platter builder */
  function sync(picks) {
    wanted = [];
    var order = ["rice", "hummus", "bread", "pickles", "roll", "skewer", "meat", "salad", "glass"];
    var buckets = { rice: 0, hummus: 0, bread: 0, pickles: 0, roll: 0, skewer: 0, meat: 0, salad: 0, glass: 0 };
    for (var id in picks) {
      var d = dishById(id);
      if (!d || !picks[id]) continue;
      var k = "meat";
      if (d.c === "mandi" || d.c === "main") { k = "meat"; buckets.rice += 1; }
      else if (d.c === "grill") k = "skewer";
      else if (d.c === "shawarma") k = "roll";
      else if (d.c === "salads") k = (d.n.toLowerCase().indexOf("hummus") > -1 || d.n.toLowerCase().indexOf("muttabal") > -1) ? "hummus" : "salad";
      else if (d.c === "bread") k = "bread";
      else if (d.c === "drinks") k = "glass";
      buckets[k] += picks[id];
    }
    for (var i = 0; i < order.length; i++) {
      var n = buckets[order[i]];
      if (order[i] === "rice") n = Math.min(1, buckets.rice);
      for (var j = 0; j < Math.min(n, 4); j++) wanted.push(order[i]);
    }
    if (buckets.rice) { if (wanted.indexOf("rice") === -1) wanted.unshift("rice"); }
    rebuild();
  }

  function rebuild() {
    if (!ok || !tray) return;
    for (var i = 0; i < pool.length; i++) if (pool[i]) tray.remove(pool[i]);
    pool = [];
    var shown = wanted.slice(0, 13);
    for (var k = 0; k < shown.length; k++) {
      var obj = build(shown[k]);
      if (!obj) continue;
      if (shown[k] === "rice") { obj.position.set(0, 0.06, 0); obj.rotation.y = 0.3; }
      else place(obj, k);
      tray.add(obj);
      pool.push(obj);
    }
  }

  function bindPointer() {
    var pts = {};
    function dist() {
      var k = Object.keys(pts);
      if (k.length < 2) return 0;
      var a = pts[k[0]], b = pts[k[1]];
      return Math.hypot(a.x - b.x, a.y - b.y);
    }
    canvas.addEventListener("pointerdown", function (e) {
      canvas.setPointerCapture(e.pointerId);
      pts[e.pointerId] = { x: e.clientX, y: e.clientY };
      spin.drag = true;
      spin.x = e.clientX; spin.y = e.clientY;
      spin.pinch = dist();
    });
    canvas.addEventListener("pointermove", function (e) {
      if (!pts[e.pointerId]) return;
      pts[e.pointerId] = { x: e.clientX, y: e.clientY };
      if (Object.keys(pts).length > 1) {
        var d = dist();
        if (spin.pinch && d) cam.target = Math.max(7.2, Math.min(13, cam.target * (spin.pinch / d)));
        spin.pinch = d;
        return;
      }
      var dx = e.clientX - spin.x, dy = e.clientY - spin.y;
      spin.x = e.clientX; spin.y = e.clientY;
      spin.vy = dx * 0.00035;
      spin.vx = Math.max(-0.06, Math.min(0.06, spin.vx + dy * 0.0004));
    });
    function up(e) {
      delete pts[e.pointerId];
      if (!Object.keys(pts).length) spin.drag = false;
    }
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointercancel", up);
    canvas.addEventListener("wheel", function (e) {
      e.preventDefault();
      cam.target = Math.max(7.2, Math.min(13, cam.target + e.deltaY * 0.002));
    }, { passive: false });
    canvas.addEventListener("dblclick", function () { cam.target = 10.2; spin.vx = 0.0016; spin.vy = 0.0009; });
  }

  function observe() {
    if (!("IntersectionObserver" in window)) return;
    io = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) start(); else stop();
      }
    }, { threshold: 0.05 });
    io.observe(el);
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) stop(); else if (visible()) start();
    });
    window.addEventListener("resize", resize);
  }

  function visible() {
    var r = el.getBoundingClientRect();
    return r.bottom > 0 && r.top < (window.innerHeight || 800);
  }

  function start() {
    if (!ok || running || degraded) return;
    running = true;
    t0 = performance.now(); frames = 0; slow = 0;
    loop();
  }
  function stop() {
    running = false;
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  }

  function loop() {
    if (!running || degraded) return;
    raf = requestAnimationFrame(loop);
    var now = performance.now();
    frames++;
    if (now - t0 > 1000) {
      var fps = (frames * 1000) / (now - t0);
      frames = 0; t0 = now;
      var forced = /(^|[?&])force3d=1/.test(location.search);
      if (fps < 18 && !forced) { slow++; if (slow >= 2) { degrade(); return; } } else slow = 0;
    }
    if (!spin.drag) { spin.vy += (0.0006 - spin.vy) * 0.02; spin.vx *= 0.94; }
    if (tray) { tray.rotation.y += spin.vy * 16; tray.rotation.x = Math.max(-0.3, Math.min(0.3, tray.rotation.x + spin.vx)); }
    cam.dist += (cam.target - cam.dist) * 0.08;
    camera.position.set(0, Math.sin(cam.phi) * cam.dist, Math.cos(cam.phi) * cam.dist);
    camera.lookAt(0, 0.3, 0);
    renderer.render(scene, camera);
  }

  /* the drawn plate takes over, quietly */
  function degrade() {
    if (degraded) return;
    degraded = true;
    stop();
    ok = false;
    try { if (renderer) renderer.dispose(); } catch (e) {}
    if (canvas && canvas.parentNode) canvas.parentNode.removeChild(canvas);
    var host = el || document.getElementById("platter3d");
    if (host) {
      host.classList.add("flat");
      var fb = document.getElementById("plateArt");
      if (fb) fb.style.display = "";
    }
    document.body.setAttribute("data-3d", "off");
  }

  return { start: init, sync: sync, degrade: degrade, alive: function () { return ok && !degraded; } };
})();
