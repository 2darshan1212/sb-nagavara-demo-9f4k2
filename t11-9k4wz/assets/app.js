/* The Eleven Cakes & More - page logic.
   No API key, no network call: the assistant answers from config.js and the
   whole site works offline after the first visit. */
(function () {
  var C = window.CONFIG;
  var page = document.body.getAttribute("data-page") || "home";
  var LS_ORDERS = "eleven.orders.v1";
  var LS_SETTINGS = "eleven.settings.v1";

  /* ---------------- helpers ---------------- */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function money(n) { return "\u20b9" + Math.round(n).toLocaleString("en-IN"); }
  function cakeById(id) {
    for (var i = 0; i < C.cakes.length; i++) if (C.cakes[i].id === id) return C.cakes[i];
    return null;
  }
  function tierName(id) {
    for (var i = 0; i < C.tiers.length; i++) if (C.tiers[i].id === id) return C.tiers[i].name;
    return "";
  }
  function sizeById(id) {
    for (var i = 0; i < C.sizes.length; i++) if (C.sizes[i].id === id) return C.sizes[i];
    return C.sizes[0];
  }
  var DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  function isoDate(d) {
    var m = d.getMonth() + 1, day = d.getDate();
    return d.getFullYear() + "-" + (m < 10 ? "0" : "") + m + "-" + (day < 10 ? "0" : "") + day;
  }
  function addDays(d, n) { var x = new Date(d.getTime()); x.setDate(x.getDate() + n); return x; }
  function prettyDate(iso) {
    if (!iso) return "";
    var p = iso.split("-");
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    return DAYS[d.getDay()] + " " + d.getDate() + " " + MONTHS[d.getMonth()].slice(0, 3);
  }
  function dayLabel(iso) {
    var today = isoDate(new Date());
    var tomorrow = isoDate(addDays(new Date(), 1));
    if (iso === today) return "Today";
    if (iso === tomorrow) return "Tomorrow";
    return prettyDate(iso);
  }
  function timeLabel(h) {
    var hr = Math.floor(h), mn = Math.round((h - hr) * 60);
    var ap = hr >= 12 ? "pm" : "am";
    var h12 = hr % 12; if (h12 === 0) h12 = 12;
    return h12 + ":" + (mn < 10 ? "0" : "") + mn + " " + ap;
  }
  function slots() {
    var out = [], h = C.slotFrom;
    while (h <= C.slotTo + 0.001) { out.push(timeLabel(h)); h += 0.5; }
    return out;
  }
  function toast(msg) {
    var t = $(".toast");
    if (!t) { t = el("div", "toast"); document.body.appendChild(t); }
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._h);
    t._h = setTimeout(function () { t.classList.remove("show"); }, 2600);
  }

  /* ---------------- line art ---------------- */
  function cakeSvg(variant) {
    var v = variant % 6;
    var head = '<svg viewBox="0 0 120 100" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
    var body = "";
    if (v === 0) {
      body = '<path d="M26 44h68v34a4 4 0 0 1-4 4H30a4 4 0 0 1-4-4V44z" fill="#fff" stroke="#d9a3a0"/>' +
        '<path d="M26 52c6 5 12 5 17 0s11-5 17 0 11 5 17 0 11-5 17 0" stroke="#c08a88"/>' +
        '<path d="M60 44V26"/><path d="M60 26c-4-3-4-8 0-11 4 3 4 8 0 11z" fill="#e8a15c" stroke="#c9843f"/>' +
        '<circle cx="46" cy="66" r="2.4" fill="#e8c8c4" stroke="none"/><circle cx="60" cy="70" r="2.4" fill="#e8c8c4" stroke="none"/><circle cx="74" cy="66" r="2.4" fill="#e8c8c4" stroke="none"/>' +
        '<path d="M18 82h84" stroke="#c08a88"/>';
    } else if (v === 1) {
      body = '<path d="M22 58h76v22a4 4 0 0 1-4 4H26a4 4 0 0 1-4-4V58z" fill="#fff" stroke="#d9a3a0"/>' +
        '<path d="M36 40h48v18H36z" fill="#fff" stroke="#d9a3a0"/>' +
        '<path d="M22 63c5 4 10 4 15 0s10-4 15 0 10 4 15 0 10-4 15 0 10 4 16 0" stroke="#c08a88"/>' +
        '<path d="M36 45c4 3 8 3 12 0s8-3 12 0 8 3 12 0" stroke="#c08a88"/>' +
        '<path d="M60 40V24"/><path d="M60 24c-4-3-4-8 0-11 4 3 4 8 0 11z" fill="#e8a15c" stroke="#c9843f"/>' +
        '<path d="M16 84h88" stroke="#c08a88"/>';
    } else if (v === 2) {
      body = '<path d="M24 48h72v30a4 4 0 0 1-4 4H28a4 4 0 0 1-4-4V48z" fill="#fff" stroke="#d9a3a0"/>' +
        '<path d="M24 55c7 5 13 5 20 0s13-5 20 0 13 5 20 0 7-4 12-1" stroke="#c08a88"/>' +
        '<circle cx="42" cy="44" r="5" fill="#e8c8c4" stroke="#c08a88"/><circle cx="60" cy="41" r="5" fill="#e8c8c4" stroke="#c08a88"/><circle cx="78" cy="44" r="5" fill="#e8c8c4" stroke="#c08a88"/>' +
        '<path d="M42 39c0-4 3-6 5-8M60 36c0-4 3-6 5-8M78 39c0-4 3-6 5-8" stroke="#c08a88"/>' +
        '<path d="M18 84h84" stroke="#c08a88"/>';
    } else if (v === 3) {
      body = '<path d="M34 32h44l12 46H22z" fill="#fff" stroke="#d9a3a0"/>' +
        '<path d="M34 32h44l3 11H31z" fill="#e8c8c4" stroke="#c08a88"/>' +
        '<path d="M31 43c5 4 10 4 15 0s10-4 15 0 10 4 18 0" stroke="#c08a88"/>' +
        '<path d="M60 32V22"/><path d="M60 22c-3.4-2.6-3.4-6.8 0-9.4 3.4 2.6 3.4 6.8 0 9.4z" fill="#e8a15c" stroke="#c9843f"/>' +
        '<path d="M18 86h84" stroke="#c08a88"/>';
    } else if (v === 4) {
      body = '<circle cx="60" cy="52" r="26" fill="#fff" stroke="#d9a3a0"/>' +
        '<circle cx="60" cy="52" r="9" fill="#fdf1e6" stroke="#c08a88"/>' +
        '<path d="M60 26c3 3 6 3 9 1M86 52c-3 3-3 6-1 9M60 78c-3-3-6-3-9-1M34 52c3-3 3-6 1-9" stroke="#c08a88"/>' +
        '<circle cx="48" cy="40" r="1.6" fill="#c08a88" stroke="none"/><circle cx="72" cy="46" r="1.6" fill="#c08a88" stroke="none"/><circle cx="66" cy="66" r="1.6" fill="#c08a88" stroke="none"/>' +
        '<path d="M22 84h76" stroke="#c08a88"/>';
    } else {
      body = '<path d="M26 46h68v32a4 4 0 0 1-4 4H30a4 4 0 0 1-4-4V46z" fill="#fff" stroke="#d9a3a0"/>' +
        '<path d="M26 46h68v8c-4 6-8 0-12 6s-9 0-13 6-9 0-13 6-9 0-12 4-6-1-8 0z" fill="#e8c8c4" stroke="#c08a88"/>' +
        '<path d="M60 46V30"/><path d="M60 30c-4-3-4-8 0-11 4 3 4 8 0 11z" fill="#e8a15c" stroke="#c9843f"/>' +
        '<path d="M16 84h88" stroke="#c08a88"/>';
    }
    return head + body + "</svg>";
  }

  var CAKE_VARIANTS = [0, 1, 2, 3, 5];
  function artFor(cake, i) {
    if (!cake) return cakeSvg(0);
    var seed = 0;
    for (var k = 0; k < cake.id.length; k++) seed += cake.id.charCodeAt(k);
    return cakeSvg(CAKE_VARIANTS[(seed + (i || 0)) % CAKE_VARIANTS.length]);
  }

  /* ---------------- orders store ---------------- */
  function readOrders() {
    try { return JSON.parse(localStorage.getItem(LS_ORDERS) || "[]"); } catch (e) { return []; }
  }
  function writeOrders(list) {
    try { localStorage.setItem(LS_ORDERS, JSON.stringify(list)); } catch (e) {}
  }
  function readSettings() {
    var d = { advancePct: C.advance.pct, leadDays: C.lead.days, delivery: C.delivery.charge, upiId: C.shop.upiId, limit: C.message.limit, lang: "en" };
    try {
      var s = JSON.parse(localStorage.getItem(LS_SETTINGS) || "{}");
      for (var k in s) if (s.hasOwnProperty(k) && s[k] !== "" && s[k] != null) d[k] = s[k];
    } catch (e) {}
    return d;
  }
  function writeSettings(s) {
    try { localStorage.setItem(LS_SETTINGS, JSON.stringify(s)); } catch (e) {}
  }

  /* ---------------- header ---------------- */
  function initHeader() {
    var btn = $(".menu-btn"), nav = $(".nav");
    if (btn && nav) btn.addEventListener("click", function () { nav.classList.toggle("open"); });
  }

  /* ---------------- cake cards ---------------- */
  function cakeCardHtml(cake, i) {
    return '<button class="cake" type="button" data-cake="' + cake.id + '" aria-pressed="false">' +
      '<span class="mini">' + artFor(cake, i) + "</span>" +
      '<span class="c-name">' + esc(cake.name) + "</span>" +
      '<span class="c-line">' + esc(cake.line) + "</span>" +
      '<span class="c-price">' + money(cake.price) +
      '<span class="tag example ex">500 g &middot; example</span></span>' +
      "</button>";
  }

  function renderCakeList(target, opts) {
    if (!target) return;
    opts = opts || {};
    var html = "";
    C.tiers.forEach(function (t) {
      var list = C.cakes.filter(function (c) { return c.tier === t.id; });
      if (!list.length) return;
      if (opts.grouped !== false) {
        html += '<div class="tier-head"><h3>' + esc(t.name) + '</h3><span class="price-note">' +
          money(list[0].price) + " for 500 g</span></div>" +
          '<p class="small muted" style="margin:-4px 0 10px">' + esc(t.note) + "</p>";
      }
      html += '<div class="cake-grid">';
      list.forEach(function (c, i) { html += cakeCardHtml(c, i); });
      html += "</div>";
    });
    target.innerHTML = html;
  }

  /* ---------------- builder ---------------- */
  var B = {
    cakeId: "black-forest",
    sizeId: "500",
    egg: "egg",
    message: "",
    photo: null,
    mode: "pickup",
    date: "",
    slot: "",
    name: "",
    phone: "",
    candle: true
  };

  function priceOf() {
    var s = readSettings();
    var cake = cakeById(B.cakeId) || C.cakes[0];
    var size = sizeById(B.sizeId);
    var base = Math.round(cake.price * size.mult);
    var eggAdd = B.egg === "eggless" ? C.egg.egglessAdd : 0;
    var del = B.mode === "delivery" ? s.delivery : 0;
    var total = base + eggAdd + del;
    var adv = Math.ceil(total * s.advancePct / 100);
    return { cake: cake, size: size, base: base, eggAdd: eggAdd, del: del, total: total, adv: adv, bal: total - adv, pct: s.advancePct };
  }

  function buildMessage() {
    var p = priceOf();
    var s = readSettings();
    var lines = [];
    lines.push("Cake order for " + C.shop.name);
    lines.push("");
    lines.push("Cake: " + p.cake.name);
    lines.push("Size: " + p.size.label + (p.size.real ? " (the shop's listed size)" : " (example size)"));
    lines.push("Egg: " + (B.egg === "eggless" ? "Eggless" : "With egg"));
    lines.push("Message on the cake: " + (B.message ? '"' + B.message + '"' : "none"));
    lines.push("Reference photo: " + (B.photo ? "I am sending it in this chat next" : "none"));
    lines.push("When: " + (B.date ? prettyDate(B.date) : "(date)") + " at " + (B.slot || "(time)"));
    lines.push("How: " + (B.mode === "delivery" ? "Delivery" : "Pickup from the shop"));
    if (B.name) lines.push("Name: " + B.name);
    if (B.phone) lines.push("Phone: " + B.phone);
    lines.push("");
    lines.push("Total on this page (example prices): " + money(p.total));
    lines.push("Advance " + p.pct + "% (example): " + money(p.adv));
    lines.push("Balance at " + (B.mode === "delivery" ? "delivery" : "pickup") + ": " + money(p.bal));
    lines.push("");
    lines.push("Please confirm the price and the date.");
    return lines.join("\n");
  }

  function waLink(text) {
    return "https://wa.me/" + C.shop.phone1raw + "?text=" + encodeURIComponent(text);
  }

  function renderReview() {
    var box = $("#review");
    if (!box) return;
    var p = priceOf();
    var s = readSettings();
    box.innerHTML =
      '<div class="r-top"><div class="r-art">' + artFor(p.cake, 0) + "</div>" +
      '<div><div class="r-name">' + esc(p.cake.name) + "</div>" +
      '<div class="muted small">' + esc(tierName(p.cake.tier)) + " &middot; " + esc(p.size.label) + " &middot; " + (B.egg === "eggless" ? "Eggless" : "With egg") + "</div>" +
      '<div class="r-msg">' + (B.message ? '"' + esc(B.message) + '"' : '<span class="dash">no message on the cake yet</span>') + "</div>" +
      '<div class="r-when">' + (B.date ? esc(prettyDate(B.date)) : "pick a date") + " at " + esc(B.slot || "pick a time") + " &middot; " + (B.mode === "delivery" ? "Delivery" : "Pickup") + "</div>" +
      "</div></div>" +
      '<table><tbody>' +
      "<tr><td>Cake, " + esc(p.size.label) + "</td><td>" + money(p.base) + "</td></tr>" +
      (p.eggAdd ? "<tr><td>Eggless</td><td>" + money(p.eggAdd) + "</td></tr>" : "") +
      (p.del ? "<tr><td>Delivery (example)</td><td>" + money(p.del) + "</td></tr>" : "") +
      '<tr class="total"><td>Total</td><td>' + money(p.total) + "</td></tr>" +
      "</tbody></table>" +
      '<p class="ex-note">' + (p.size.real ? "The 500 g price is the shop's Zomato listing." : "Only the 500 g price is the shop's listing; this size is an example.") + " The eggless charge, the delivery charge and the advance are examples.</p>" +
      '<div class="advance">' +
      '<div class="a-row"><div><div class="a-label">Advance to hold the date</div><div class="a-big">' + money(p.adv) + "</div></div>" +
      '<div style="text-align:right"><div class="a-label">Balance due</div><div class="a-big" style="font-size:20px">' + money(p.bal) + "</div></div></div>" +
      "<p>An example advance of " + p.pct + "%. The shop collects it on UPI or at the counter, and the cake goes into the oven once it is in. Nothing is charged on this page.</p>" +
      '<button class="btn btn-soft btn-block" type="button" id="upiBtn">' + (s.upiId ? "Open the shop's UPI app" : "UPI: the shop adds its ID in settings") + "</button>" +
      "</div>";

    var p500 = $("#p500");
    if (p500) p500.textContent = money(p.cake.price) + " for 500 g";

    window.__cakeState = { cakeId: B.cakeId, sizeId: B.sizeId, egg: B.egg, message: B.message, candle: B.candle };
    if (window.Cake3D) window.Cake3D.update(window.__cakeState);

    var upi = $("#upiBtn");
    if (upi) upi.addEventListener("click", function () {
      var st = readSettings();
      if (!st.upiId) { toast("No UPI ID set. The shop adds it on the settings page."); return; }
      var url = "upi://pay?pa=" + encodeURIComponent(st.upiId) + "&pn=" + encodeURIComponent(C.shop.name) +
        "&am=" + p.adv + "&cu=INR&tn=" + encodeURIComponent("Cake advance " + p.cake.name);
      window.location.href = url;
    });
  }

  function renderBuilder() {
    var list = $("#builderCakes");
    if (list) {
      var html = "";
      C.tiers.forEach(function (t) {
        html += '<div class="tier-head" style="margin-top:14px"><h3 style="font-size:16px">' + esc(t.name) + '</h3><span class="price-note">' + money(C.cakes.filter(function (c) { return c.tier === t.id; })[0].price) + " &middot; 500 g</span></div>";
        html += '<div class="cake-grid">';
        C.cakes.filter(function (c) { return c.tier === t.id; }).forEach(function (c, i) { html += cakeCardHtml(c, i); });
        html += "</div>";
      });
      list.innerHTML = html;
      list.addEventListener("click", function (e) {
        var b = e.target.closest(".cake");
        if (!b) return;
        B.cakeId = b.getAttribute("data-cake");
        $$(".cake", list).forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        renderReview();
      });
      var start = $('.cake[data-cake="' + B.cakeId + '"]', list);
      if (start) start.setAttribute("aria-pressed", "true");
    }

    $$("[data-size]").forEach(function (b) {
      b.addEventListener("click", function () {
        B.sizeId = b.getAttribute("data-size");
        $$("[data-size]").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        renderReview();
      });
    });
    $$("[data-egg]").forEach(function (b) {
      b.addEventListener("click", function () {
        B.egg = b.getAttribute("data-egg");
        $$("[data-egg]").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        renderReview();
      });
    });
    $$("[data-mode]").forEach(function (b) {
      b.addEventListener("click", function () {
        B.mode = b.getAttribute("data-mode");
        $$("[data-mode]").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        var dd = $("#deliveryNote");
        if (dd) dd.style.display = B.mode === "delivery" ? "block" : "none";
        renderReview();
      });
    });

    var msg = $("#cakeMessage"), cnt = $("#msgCount");
    if (msg) {
      var s = readSettings();
      msg.setAttribute("maxlength", s.limit);
      msg.addEventListener("input", function () {
        B.message = msg.value.slice(0, s.limit);
        if (cnt) cnt.textContent = B.message.length + " / " + s.limit;
        renderReview();
      });
      if (cnt) cnt.textContent = "0 / " + s.limit;
    }

    var dateInput = $("#pickDate"), slotSel = $("#pickSlot");
    if (dateInput) {
      var s2 = readSettings();
      var min = isoDate(addDays(new Date(), s2.leadDays));
      dateInput.min = min;
      dateInput.value = min;
      B.date = min;
      dateInput.addEventListener("change", function () {
        B.date = dateInput.value;
        fillSlots();
        renderReview();
      });
    }
    if (slotSel) {
      fillSlots();
      B.slot = slotSel.value;
      slotSel.addEventListener("change", function () { B.slot = slotSel.value; renderReview(); });
    }

    var nm = $("#custName"), ph = $("#custPhone");
    if (nm) nm.addEventListener("input", function () { B.name = nm.value; });
    if (ph) ph.addEventListener("input", function () { B.phone = ph.value; });

    var candle = $("#candleToggle");
    if (candle) candle.addEventListener("change", function () {
      B.candle = candle.checked;
      window.__cakeState = { cakeId: B.cakeId, sizeId: B.sizeId, egg: B.egg, message: B.message, candle: B.candle };
      if (window.Cake3D) window.Cake3D.update(window.__cakeState);
    });

    var photo = $("#photoInput"), prev = $("#photoPreview");
    if (photo) photo.addEventListener("change", function () {
      var f = photo.files && photo.files[0];
      if (!f) return;
      B.photo = f;
      if (prev) {
        var url = URL.createObjectURL(f);
        prev.innerHTML = '<img src="' + url + '" alt="Reference photo">' +
          '<div class="pp-text"><strong>' + esc(f.name) + "</strong><br><span class=\"muted\">This photo stays on your phone. It goes to the shop when you send it in the WhatsApp chat.</span></div>" +
          '<button class="link-btn" type="button" id="rmPhoto">Remove</button>';
        $("#rmPhoto").addEventListener("click", function () {
          B.photo = null; photo.value = ""; prev.innerHTML = "";
          renderReview();
        });
      }
      renderReview();
    });

    var send = $("#waSend");
    if (send) send.addEventListener("click", function () {
      if (!B.date || !B.slot) { toast("Pick a date and a time first."); return; }
      window.open(waLink(buildMessage()), "_blank");
    });
    var share = $("#waShare");
    if (share) share.addEventListener("click", function () {
      var text = buildMessage();
      if (B.photo && navigator.canShare && navigator.canShare({ files: [B.photo] })) {
        navigator.share({ files: [B.photo], text: text }).catch(function () {});
      } else if (navigator.share) {
        navigator.share({ text: text }).catch(function () {});
      } else {
        toast("This browser cannot share a photo. Send the message, then attach the photo in the chat.");
      }
    });
    var save = $("#saveOrder");
    if (save) save.addEventListener("click", function () {
      var p = priceOf();
      var order = {
        id: "o" + Date.now(),
        sample: false,
        name: B.name || "Walk-in (not filled)",
        phone: B.phone || "",
        cake: p.cake.name,
        size: p.size.label,
        egg: B.egg === "eggless" ? "Eggless" : "With egg",
        message: B.message || "",
        when: B.date,
        time: B.slot || "",
        mode: B.mode === "delivery" ? "Delivery" : "Pickup",
        total: p.total,
        advance: p.adv,
        status: "New"
      };
      var list2 = readOrders();
      list2.push(order);
      writeOrders(list2);
      toast("Added to the front desk on this phone.");
    });

    var want = (location.search.match(/[?&]cake=([a-z0-9-]+)/) || [])[1];
    if (want && cakeById(want)) {
      B.cakeId = want;
      var pick = $('.cake[data-cake="' + want + '"]');
      if (pick) {
        $$(".cake").forEach(function (x) { x.setAttribute("aria-pressed", x === pick ? "true" : "false"); });
      }
    }
    renderReview();
  }

  /* The 3D cake is a separate module and 670 KB of Three.js. It is fetched only
     on the builder page, only after the page is up, and if it never arrives the
     drawn cake card is what the customer sees. */
  function loadCake3D() {
    if (page !== "build" || !$("#cake3dStage")) return;
    var started = false;
    function go() {
      if (started) return;
      started = true;
      var sc = document.createElement("script");
      sc.type = "module";
      sc.src = "../assets/cake3d.js";
      sc.onerror = function () {
        var sh = $("#cake3d");
        if (sh) sh.classList.add("failed");
      };
      document.head.appendChild(sc);
    }
    if (window.requestIdleCallback) window.requestIdleCallback(go, { timeout: 1600 });
    else setTimeout(go, 1200);
  }

  function fillSlots() {
    var sel = $("#pickSlot");
    if (!sel) return;
    var all = slots();
    var today = isoDate(new Date());
    if (B.date === today) {
      var now = new Date();
      var cutoff = now.getHours() + now.getMinutes() / 60 + 2;
      var later = all.filter(function (t) {
        var m = t.match(/(\d+):(\d+) (am|pm)/);
        var h = +m[1] % 12 + (m[3] === "pm" ? 12 : 0);
        return h + (+m[2]) / 60 >= cutoff;
      });
      if (later.length) all = later;
    }
    sel.innerHTML = all.map(function (t) { return "<option>" + t + "</option>"; }).join("");
    B.slot = sel.value;
  }

  /* ---------------- desk ---------------- */
  function orderRows() {
    var mine = readOrders();
    var samples = C.deskSample.map(function (o) {
      var copy = JSON.parse(JSON.stringify(o));
      copy.when = o.when === "today" ? isoDate(new Date()) : isoDate(addDays(new Date(), 1));
      return copy;
    });
    return mine.concat(samples);
  }

  function renderDesk() {
    var host = $("#deskList");
    if (!host) return;
    var all = orderRows();
    var today = isoDate(new Date());
    all.sort(function (a, b) { return (a.when + a.time).localeCompare(b.when + b.time); });

    var todays = all.filter(function (o) { return o.when === today; });
    var upcoming = all.filter(function (o) { return o.when > today; });
    var balDue = all.reduce(function (n, o) { return n + Math.max(0, o.total - o.advance); }, 0);
    var advTaken = all.reduce(function (n, o) { return n + (o.advance || 0); }, 0);

    $("#sumToday").textContent = todays.length;
    $("#sumCakes").textContent = todays.length + upcoming.length;
    $("#sumDue").textContent = money(balDue);
    $("#sumAdv").textContent = money(advTaken);

    function row(o) {
      var bal = Math.max(0, o.total - o.advance);
      var chip = (o.status || "New").toLowerCase();
      return '<article class="order' + (o.sample ? " sample" : "") + '">' +
        '<div class="o-top"><div class="o-when">' + esc(dayLabel(o.when)) + "<span>" + esc(o.time) + " &middot; " + esc(o.mode) + "</span></div>" +
        '<div style="text-align:right"><span class="chip ' + esc(chip) + '">' + esc(o.status) + "</span>" +
        (o.sample ? '<div class="tag example" style="margin-top:6px">example</div>' : "") + "</div></div>" +
        '<div class="o-name">' + esc(o.name) + (o.phone ? ' <a href="tel:' + esc(o.phone.replace(/\s/g, "")) + '" class="small">' + esc(o.phone) + "</a>" : "") + "</div>" +
        '<div class="o-cake">' + esc(o.cake) + " &middot; " + esc(o.size) + " &middot; " + esc(o.egg) + "</div>" +
        '<div class="o-msg">' + (o.message ? "On the cake: \u201c" + esc(o.message) + "\u201d" : '<span class="muted">no message</span>') + "</div>" +
        '<div class="o-money"><span>Total <b>' + money(o.total) + "</b></span><span>Advance <b>" + money(o.advance) + "</b></span>" +
        '<span class="due">Balance <b>' + money(bal) + "</b></span></div>" +
        '<div class="o-actions">' +
        '<button class="btn btn-soft btn-sm" type="button" data-advance="' + esc(o.id) + '">Mark advance paid</button>' +
        '<a class="btn btn-ghost btn-sm" href="tel:+91' + esc((o.phone || C.shop.phone1).replace(/\s/g, "").slice(-10)) + '">Call</a>' +
        "</div></article>";
    }

    var html = '<div class="tier-head"><h3>Today</h3><span class="price-note">' + todays.length + " cake" + (todays.length === 1 ? "" : "s") + " to leave the shop today</span></div>";
    html += todays.length ? todays.map(row).join("") : '<p class="muted">Nothing booked for today yet.</p>';
    html += '<div class="tier-head" style="margin-top:22px"><h3>Coming up</h3><span class="price-note">' + upcoming.length + " booked</span></div>";
    html += upcoming.length ? upcoming.map(row).join("") : '<p class="muted">No cake booked for a later date yet.</p>';
    host.innerHTML = html;

    if (!host._wired) host.addEventListener("click", function (e) {
      var b = e.target.closest("[data-advance]");
      if (!b) return;
      var id = b.getAttribute("data-advance");
      var list = readOrders();
      var found = false;
      list.forEach(function (o) {
        if (o.id === id) { o.advance = o.total; o.status = "Confirmed"; found = true; }
      });
      if (!found) { toast("That is an example order. Place a real one in the builder."); return; }
      writeOrders(list);
      toast("Advance marked paid.");
      renderDesk();
    });
    host._wired = true;
  }

  /* ---------------- settings ---------------- */
  function renderSettings() {
    var form = $("#settingsForm");
    if (!form) return;
    var s = readSettings();
    $("#setAdvance").value = s.advancePct;
    $("#setLead").value = s.leadDays;
    $("#setDelivery").value = s.delivery;
    $("#setUpi").value = s.upiId || "";
    $("#setLimit").value = s.limit;
    $("#setLang").value = s.lang || "en";
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var next = {
        advancePct: Math.max(0, Math.min(100, +$("#setAdvance").value || 0)),
        leadDays: Math.max(0, Math.min(30, +$("#setLead").value || 0)),
        delivery: Math.max(0, +$("#setDelivery").value || 0),
        upiId: $("#setUpi").value.trim(),
        limit: Math.max(5, Math.min(60, +$("#setLimit").value || 25)),
        lang: $("#setLang").value
      };
      writeSettings(next);
      toast("Saved on this phone.");
    });
    var clear = $("#clearOrders");
    if (clear) clear.addEventListener("click", function () {
      writeOrders([]);
      toast("Orders on this phone cleared.");
    });
  }

  /* ---------------- assistant ---------------- */
  var ASSIST = {
    en: {
      chips: ["Cakes and prices", "Eggless?", "Message on the cake", "Advance", "Date and time", "Where and when"],
      input: "Ask about a cake, price, date...",
      cake: function (c, price, tier) { return c + " is " + price + " for 500 g. It is in the " + tier + " band."; },
      hello: "Hello. Ask me about a cake, a price, the eggless option, the date or the advance."
    },
    hi: {
      chips: ["केक और कीमत", "एगलेस?", "केक पर संदेश", "एडवांस", "तारीख और समय", "पता और समय"],
      input: "केक, कीमत, तारीख पूछें...",
      cake: function (c, price, tier) { return c + " 500 ग्राम के लिए " + price + " है। यह " + tier + " बैंड में है।"; },
      hello: "नमस्ते। केक, कीमत, एगलेस, तारीख या एडवांस के बारे में पूछें।"
    },
    kn: {
      chips: ["ಕೇಕ್ ಮತ್ತು ಬೆಲೆ", "ಎಗ್‌ಲೆಸ್?", "ಕೇಕ್ ಮೇಲೆ ಸಂದೇಶ", "ಮುಂಗಡ", "ದಿನಾಂಕ ಮತ್ತು ಸಮಯ", "ವಿಳಾಸ ಮತ್ತು ಸಮಯ"],
      input: "ಕೇಕ್, ಬೆಲೆ, ದಿನಾಂಕ ಕೇಳಿ...",
      cake: function (c, price, tier) { return c + " 500 ಗ್ರಾಂಗೆ " + price + ". ಇದು " + tier + " ಬ್ಯಾಂಡ್‌ನಲ್ಲಿದೆ."; },
      hello: "ನಮಸ್ಕಾರ. ಕೇಕ್, ಬೆಲೆ, ಎಗ್‌ಲೆಸ್, ದಿನಾಂಕ ಅಥವಾ ಮುಂಗಡ ಬಗ್ಗೆ ಕೇಳಿ."
    }
  };

  var lang = "en";

  function answer(q) {
    var t = q.toLowerCase();
    var F = C.facts[lang] || C.facts.en;
    function has() {
      for (var i = 0; i < arguments.length; i++) if (t.indexOf(arguments[i]) > -1) return true;
      return false;
    }

    // a named cake wins over everything else
    var best = null, bestLen = 0;
    C.cakes.forEach(function (c) {
      var n = c.name.toLowerCase().replace(" cake", "");
      if (t.indexOf(n) > -1 && n.length > bestLen) { best = c; bestLen = n.length; }
    });
    if (best) {
      return ASSIST[lang].cake(best.name, money(best.price), tierName(best.tier)) + " " +
        (lang === "en" ? "Bigger sizes and the eggless option are in the builder." : lang === "hi" ? "बड़े साइज़ और एगलेस विकल्प बिल्डर में हैं।" : "ದೊಡ್ಡ ಗಾತ್ರ ಮತ್ತು ಎಗ್‌ಲೆಸ್ ಆಯ್ಕೆ ಬಿಲ್ಡರ್‌ನಲ್ಲಿದೆ.");
    }

    if (has("eggless", "egg", "अंडा", "एगलेस", "ಮೊಟ್ಟೆ", "ಎಗ್")) return F.eggless;
    if (has("message", "name on", "write", "संदेश", "नाम", "ಸಂದೇಶ", "ಹೆಸರು")) return F.message;
    if (has("photo", "picture", "reference", "फोटो", "तस्वीर", "ಫೋಟೋ")) return F.photo;
    if (has("advance", "deposit", "pay", "payment", "upi", "एडवांस", "पैसे", "भुगतान", "ಮುಂಗಡ", "ಪಾವತಿ")) return F.advance;
    if (has("when", "open", "close", "hour", "time", "समय", "बंद", "खुल", "ಸಮಯ", "ತೆರೆ")) return F.hours;
    if (has("where", "address", "location", "पता", "कहाँ", "ವಿಳಾಸ", "ಎಲ್ಲಿ")) return F.where;
    if (has("phone", "number", "call", "फोन", "नंबर", "ಫೋನ್", "ನಂಬರ್")) return F.phone;
    if (has("delivery", "deliver", "date", "tomorrow", "saturday", "notice", "डिलीवरी", "तारीख", "डೆಲಿವರಿ", "ದಿನಾಂಕ")) return F.date;
    if (has("night", "closed", "after 10", "रात", "रಾತ್ರಿ")) return F.night;
    if (has("rating", "review", "google", "star", "रेटिंग", "रेಟಿಂಗ್")) return F.ratings;
    if (has("burger", "sandwich", "waffle", "donut", "brownie", "बर्गर", "ವ್ಯಾಫಲ್")) return F.other;
    if (has("cheap", "budget", "under", "सस्ता", "अग್ಗ", "ಅಗ್ಗ")) return F.cheapest;
    if (has("how many", "count", "list", "menu", "cake", "cakes", "केक", "ಮೆನು", "ಕೇಕ್", "कीमत", "price", "cost", "बेलೆ", "ಬೆಲೆ")) return F.cakes;
    if (has("hi", "hello", "hey", "नमस्ते", "ನಮಸ್ಕಾರ")) return ASSIST[lang].hello;
    return F.fallback;
  }

  function initAssistant() {
    var fab = $("#aFab"), panel = $("#assistant"), log = $("#aLog"), form = $("#aForm"), input = $("#aInput");
    if (!fab || !panel) return;
    var s = readSettings();
    lang = s.lang && ASSIST[s.lang] ? s.lang : "en";

    function paintChips() {
      var host = $("#aChips");
      host.innerHTML = ASSIST[lang].chips.map(function (c) { return "<button type=\"button\">" + esc(c) + "</button>"; }).join("");
      input.placeholder = ASSIST[lang].input;
      $$("#aLangs button").forEach(function (b) {
        b.setAttribute("aria-pressed", b.getAttribute("data-lang") === lang ? "true" : "false");
      });
    }

    function push(who, text) {
      var m = el("div", "msg " + who, esc(text).replace(/\n/g, "<br>"));
      log.appendChild(m);
      log.scrollTop = log.scrollHeight;
    }

    fab.addEventListener("click", function () {
      panel.classList.add("open");
      if (!log.childElementCount) push("bot", C.facts[lang].greeting);
      paintChips();
      setTimeout(function () { input.focus(); }, 100);
    });
    $("#aClose").addEventListener("click", function () { panel.classList.remove("open"); });

    $$("#aLangs button").forEach(function (b) {
      b.addEventListener("click", function () {
        lang = b.getAttribute("data-lang");
        paintChips();
        push("bot", C.facts[lang].greeting);
      });
    });

    $("#aChips").addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      push("me", b.textContent);
      push("bot", answer(b.textContent));
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var v = input.value.trim();
      if (!v) return;
      push("me", v);
      input.value = "";
      push("bot", answer(v));
    });

    paintChips();
  }

  /* ---------------- home page bits ---------------- */
  function initHome() {
    var homeHost = $("#homeCakes");
    renderCakeList(homeHost, {});
    if (homeHost) homeHost.addEventListener("click", function (e) {
      var b = e.target.closest(".cake");
      if (b) location.href = "build/?cake=" + b.getAttribute("data-cake");
    });
    // the hero cake card
    var hero = $("#heroCard");
    if (hero) {
      var c = cakeById("black-forest");
      hero.innerHTML = '<div class="art">' + cakeSvg(1) + "</div>" +
        '<div class="cc-body"><div class="cc-name">' + esc(c.name) + "</div>" +
        '<div class="cc-line">' + esc(c.line) + " &middot; 500 g</div>" +
        '<div class="cc-price"><b>' + money(c.price) + '</b><span class="tag example">the shop\'s listing</span></div>' +
        '<div class="cc-msg">On the cake: <span class="dash">Happy Birthday Asha</span></div>' +
        '<div class="cc-foot"><span class="tag">Saturday 6:00 pm</span><span class="tag">Eggless</span><span class="tag berry">Advance ' + money(259) + "</span></div>" +
        '<p class="small muted" style="margin:10px 0 0">An example card: the cake, the name on it, the time and the advance, all on one card the shop can read out on the phone.</p>' +
        "</div>";
    }
  }

  function initCakesPage() {
    var host = $("#allCakes");
    if (!host) return;
    renderCakeList(host, {});
    var search = $("#cakeSearch");
    if (search) search.addEventListener("input", function () {
      var q = search.value.trim().toLowerCase();
      $$(".cake", host).forEach(function (card) {
        var name = card.getAttribute("data-cake") + " " + card.textContent.toLowerCase();
        card.style.display = !q || name.indexOf(q) > -1 ? "" : "none";
      });
      $$(".tier-head", host).forEach(function (h) { h.style.display = q ? "none" : ""; });
    });
  }

  /* ---------------- boot ---------------- */
  initHeader();
  initHome();
  initCakesPage();
  renderBuilder();
  loadCake3D();
  renderDesk();
  renderSettings();
  initAssistant();

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").catch(function () {});
    });
  }
})();
