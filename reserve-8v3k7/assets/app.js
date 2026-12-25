@@FILE app.js
/* 11:11 Reserve demo. One script for every page; each page calls only what it
   has markup for. No API key is needed for anything here. */

var $ = function (sel, root) { return (root || document).querySelector(sel); };
var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}
function base() { return document.body.getAttribute("data-base") || ""; }
function inr(n) { return "\u20b9" + Number(n).toLocaleString("en-IN"); }

var DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function fmtDate(d) { return DAYS[d.getDay()] + " " + d.getDate() + " " + MONTHS[d.getMonth()]; }
function isoDate(d) {
  var m = d.getMonth() + 1, day = d.getDate();
  return d.getFullYear() + "-" + (m < 10 ? "0" + m : m) + "-" + (day < 10 ? "0" + day : day);
}
function addDays(d, n) { var x = new Date(d.getTime()); x.setDate(x.getDate() + n); return x; }
function prettyISO(iso) {
  if (!iso) return "";
  var p = String(iso).split("-");
  if (p.length !== 3) return iso;
  var d = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
  if (isNaN(d.getTime())) return iso;
  return fmtDate(d);
}

/* ---------------- line art ---------------- */
var ART = {
  clock: '<circle cx="32" cy="32" r="21"/><path d="M32 19v13l-6 4"/><path d="M32 32l7-8"/><circle cx="32" cy="32" r="2.2" fill="currentColor" stroke="none"/><path d="M32 9v3M32 52v3M9 32h3M52 32h3"/>',
  slice: '<path d="M11 39l22-12 19 9-22 13z"/><path d="M11 39v7l19 9 22-13v-6"/><path d="M11 39l19 9 22-13"/><path d="M33 27v-6"/><circle cx="33" cy="17" r="3.2"/>',
  glass: '<path d="M21 13h22l-3 38a4 4 0 0 1-4 3.6H28a4 4 0 0 1-4-3.6z"/><path d="M22.3 26h19.4M23.4 36h17.2"/><path d="M28 13v-3h8v3"/><path d="M26 8h12"/>',
  loaf: '<path d="M12 43V31c0-3 4-5 9-5h22c5 0 9 2 9 5v12z"/><path d="M12 37h40"/><path d="M20 26v-5c0-2 2-3 4-3h16c2 0 4 1 4 3v5"/>',
  cake: '<path d="M10 44h44v9a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4z"/><path d="M10 44c0-7 10-10 22-10s22 3 22 10"/><path d="M32 22v9"/><path d="M32 17c2 2 2 4 0 4s-2-2 0-4z"/><path d="M18 35v9M46 35v9"/>',
  croissant: '<path d="M12 40c0-10 8-18 20-18s20 8 20 18c0 4-3 6-6 6-4 0-6-4-14-4s-10 4-14 4c-3 0-6-2-6-6z"/><path d="M22 25c3 4 4 9 4 15M42 25c-3 4-4 9-4 15"/>',
  cookie: '<circle cx="32" cy="32" r="18"/><circle cx="26" cy="26" r="2.2"/><circle cx="39" cy="29" r="2.2"/><circle cx="30" cy="39" r="2.2"/><circle cx="40" cy="39" r="2.2"/>',
  cup: '<path d="M14 24h28v14a10 10 0 0 1-10 10h-8a10 10 0 0 1-10-10z"/><path d="M42 28h3a5 5 0 0 1 0 10h-3"/><path d="M22 16c0-3 3-3 3-6M31 16c0-3 3-3 3-6"/>',
  bun: '<ellipse cx="32" cy="34" rx="18" ry="14"/><path d="M20 28c4 3 20 3 24 0"/><circle cx="28" cy="21" r="1.6"/><circle cx="36" cy="21" r="1.6"/>',
  tart: '<path d="M13 30h38l-4 16a4 4 0 0 1-4 3H21a4 4 0 0 1-4-3z"/><path d="M13 30c0-4 8-6 19-6s19 2 19 6"/><circle cx="26" cy="27" r="2.4"/><circle cx="34" cy="25" r="2.4"/><circle cx="41" cy="28" r="2.2"/>',
  broken: '<path d="M27 20l-5 5a9 9 0 0 0 0 13l3 3"/><path d="M37 44l5-5a9 9 0 0 0 0-13l-3-3"/><path d="M21 32h7M36 32h7"/><path d="M32 12l0 40" stroke-dasharray="3 5"/>',
  pin: '<path d="M32 54s14-15 14-25a14 14 0 0 0-28 0c0 10 14 25 14 25z"/><circle cx="32" cy="29" r="5"/>',
  phone: '<path d="M22 12h8l3 9-5 3a18 18 0 0 0 9 9l3-5 9 3v8a4 4 0 0 1-4 4C28 52 12 36 12 20a4 4 0 0 1 4-4z"/>',
  chat: '<path d="M12 18h40v22H30l-10 9v-9h-8z"/><path d="M22 27h20M22 34h12"/>',
  warn: '<path d="M32 12 56 52H8z"/><path d="M32 26v12"/><circle cx="32" cy="44" r="1.8" fill="currentColor" stroke="none"/>',
  lock: '<rect x="18" y="28" width="28" height="22" rx="4"/><path d="M24 28v-6a8 8 0 0 1 16 0v6"/>'
};
function art(kind, cls) {
  var body = ART[kind] || ART.cake;
  return '<svg class="' + (cls || "cake-art") + '" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + body + "</svg>";
}
function paintArt() {
  $$("[data-art]").forEach(function (el) {
    el.innerHTML = art(el.getAttribute("data-art"), el.getAttribute("data-art-class") || "cake-art");
    var svg = el.firstChild;
    if (svg) { svg.style.width = "100%"; svg.style.height = "100%"; }
    el.style.display = "inline-block";
  });
}

/* ---------------- whatsapp ---------------- */
function waUrl(text) {
  return "https://wa.me/" + CONFIG.brand.phoneRaw + "?text=" + encodeURIComponent(text);
}

/* ---------------- saved requests (this phone only) ---------------- */
var REQ_KEY = "r_requests";
function getReqs() {
  try { return JSON.parse(localStorage.getItem(REQ_KEY) || "[]"); } catch (e) { return []; }
}
function addReq(row) {
  var list = getReqs();
  row.ts = Date.now();
  list.unshift(row);
  try { localStorage.setItem(REQ_KEY, JSON.stringify(list.slice(0, 40))); } catch (e) {}
}
function cleanPhone(v) {
  var digits = String(v || "").replace(/[^0-9]/g, "");
  if (digits.length > 10 && digits.indexOf("91") === 0) digits = digits.slice(-10);
  return digits;
}
function phoneOk(v) { return cleanPhone(v).length === 10; }
function makeCode() {
  var chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  var s = "";
  for (var i = 0; i < 4; i++) s += chars.charAt(Math.floor(Math.random() * chars.length));
  return "R-" + s;
}

/* ---------------- header ---------------- */
function wireHeader() {
  var btn = $(".menu-btn");
  var nav = $(".nav");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }
  var here = location.pathname.replace(/index\.html$/, "");
  $$(".nav a").forEach(function (a) {
    var href = a.getAttribute("href") || "";
    var target = new URL(href, location.href).pathname.replace(/index\.html$/, "");
    if (target === here) a.setAttribute("aria-current", "page");
  });
}

/* ---------------- reveal ---------------- */
function wireReveal() {
  var items = $$(".reveal");
  if (!items.length) return;
  if (!("IntersectionObserver" in window)) { items.forEach(function (el) { el.classList.add("in"); }); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -8% 0px" });
  items.forEach(function (el) { io.observe(el); });
}

/* ---------------- home: menu + board preview ---------------- */
function renderHomeMenu() {
  var host = $("#menuList");
  if (!host) return;
  host.innerHTML = CONFIG.menu.map(function (g) {
    return '<div class="menu-group"><h3>' + esc(g.name) + "</h3>" + g.items.map(function (it) {
      return '<div class="menu-item"><div class="menu-row"><span class="menu-name">' + esc(it.name) +
        '</span><span class="menu-dots"></span><span class="menu-price">' + esc(it.price) + "</span></div>" +
        '<div class="menu-note">' + esc(it.note) + "</div></div>";
    }).join("") + "</div>";
  }).join("");
}
function renderHomeBoard() {
  var host = $("#homeBoard");
  if (!host) return;
  var items = (loadBoard() || CONFIG.board).slice(0, 4);
  host.innerHTML = items.map(boardRow).join("");
}
var STATUS_WORD = { on: "On the shelf", few: "Few left", out: "Sold out" };
function boardRow(it, editing) {
  var icon = it.name.toLowerCase().indexOf("cheesecake") > -1 ? "slice"
    : it.name.toLowerCase().indexOf("tiramisu") > -1 ? "glass"
    : it.name.toLowerCase().indexOf("tres") > -1 ? "loaf"
    : it.name.toLowerCase().indexOf("bun") > -1 ? "bun"
    : it.name.toLowerCase().indexOf("cookie") > -1 ? "cookie"
    : it.name.toLowerCase().indexOf("pastry") > -1 ? "croissant" : "cake";
  return '<div class="board-item' + (it.status === "out" ? " is-out" : "") + '">' + art(icon) +
    '<div class="who"><h3>' + esc(it.name) + '</h3><div class="note">' + esc(it.note || "") +
    (it.out ? " &middot; out at " + esc(it.out) : "") + "</div>" +
    (editing ? '<div class="owner-row"><label class="small" for="st-' + esc(it.id) + '">Status</label>' +
      '<select id="st-' + esc(it.id) + '" data-status="' + esc(it.id) + '">' +
      ["on", "few", "out"].map(function (s) {
        return '<option value="' + s + '"' + (it.status === s ? " selected" : "") + ">" + STATUS_WORD[s] + "</option>";
      }).join("") + "</select></div>" : "") +
    '</div>' +
    '<span class="status ' + esc(it.status) + '">' + esc(STATUS_WORD[it.status] || it.status) + "</span></div>";
}

/* ---------------- cake page ---------------- */
var cake = { id: null, flavour: null, size: null, message: "", date: "", slot: "", name: "", phone: "" };

function cakeById(id) {
  for (var i = 0; i < CONFIG.cakes.length; i++) if (CONFIG.cakes[i].id === id) return CONFIG.cakes[i];
  return null;
}
function renderCakes() {
  var host = $("#cakeGrid");
  if (!host) return;
  host.innerHTML = CONFIG.cakes.map(function (c) {
    var from = c.sizes[0].price;
    return '<button class="cake-card" type="button" data-cake="' + esc(c.id) + '" aria-pressed="false">' +
      art(c.art, "cake-art") +
      "<div><h3>" + esc(c.name) + "</h3><p>" + esc(c.line) + '</p><div class="from">From ' + inr(from) +
      ' <span class="chip">Example</span></div></div></button>';
  }).join("");
  host.addEventListener("click", function (ev) {
    var b = ev.target.closest("[data-cake]");
    if (!b) return;
    pickCake(b.getAttribute("data-cake"));
  });
}
function pickCake(id) {
  cake.id = id;
  var c = cakeById(id);
  cake.flavour = c.flavours[0];
  cake.size = null;
  $$("#cakeGrid [data-cake]").forEach(function (b) {
    b.setAttribute("aria-pressed", b.getAttribute("data-cake") === id ? "true" : "false");
  });
  renderFlavours();
  renderSizes();
  renderCakeCard();
  sync3d();
  var box = $("#cakeStep2");
  if (box) box.classList.remove("is-dim");
}
function renderFlavours() {
  var host = $("#cakeFlavours");
  if (!host) return;
  var c = cakeById(cake.id);
  if (!c) { host.innerHTML = '<p class="small">Pick a cake first.</p>'; return; }
  host.innerHTML = c.flavours.map(function (f) {
    return '<button class="pick" type="button" data-flavour="' + esc(f) + '" aria-pressed="' + (cake.flavour === f) + '">' + esc(f) + "</button>";
  }).join("");
}
function renderSizes() {
  var host = $("#cakeSizes");
  if (!host) return;
  var c = cakeById(cake.id);
  if (!c) { host.innerHTML = '<p class="small">Pick a cake first.</p>'; return; }
  host.innerHTML = c.sizes.map(function (s, i) {
    return '<button class="pick" type="button" data-size="' + i + '" aria-pressed="' + (cake.size === i) + '">' +
      esc(s.label) + "<small>serves " + esc(s.serves) + " &middot; " + inr(s.price) + " example</small></button>";
  }).join("");
}
function cakePrice() {
  var c = cakeById(cake.id);
  if (!c || cake.size == null) return null;
  return c.sizes[cake.size].price;
}
function renderCakeCard() {
  var set = function (id, v) { var el = document.getElementById(id); if (el) el.textContent = v; };
  var c = cakeById(cake.id);
  set("ccCake", c ? c.name : "Not chosen yet");
  set("ccFlavour", c && cake.flavour ? cake.flavour : "\u2014");
  set("ccSize", c && cake.size != null ? c.sizes[cake.size].label + ", serves " + c.sizes[cake.size].serves : "\u2014");
  set("ccMessage", cake.message ? "\u201c" + cake.message + "\u201d" : "\u2014");
  set("ccWhen", cake.date ? prettyISO(cake.date) + (cake.slot ? ", " + cake.slot : "") : "\u2014");
  var p = cakePrice();
  set("ccPrice", p ? inr(p) + " example" : "\u2014");
  set("ccAdvance", p ? inr(Math.round(p * CONFIG.advancePct / 100)) + " example" : "\u2014");
  var prev = $("#cakePreview");
  if (prev) {
    prev.innerHTML = art(c ? c.art : "cake") +
      '<div><div class="msg">' + esc(cake.message || "Your message here") + "</div>" +
      '<div class="sub">' + esc(c ? c.name : "Pick a cake") + (cake.flavour ? " &middot; " + esc(cake.flavour) : "") + "</div></div>";
  }
}
function renderCakeSlots() {
  var host = $("#cakeSlots");
  if (!host) return;
  host.innerHTML = CONFIG.cakeSlots.map(function (t) {
    return '<button class="slot" type="button" data-slot="' + esc(t) + '" aria-pressed="' + (cake.slot === t) + '">' + esc(t) + "</button>";
  }).join("");
}
/* The 3D cake: loaded only when its stage scrolls into view, updated on every
   choice. If the import or WebGL fails, the drawn cake above stays and the
   stage hides itself without a message. */
var cake3dLoaded = false;
function cakeState() {
  return { id: cake.id, flavour: cake.flavour, size: cake.size, message: cake.message };
}
function sync3d() {
  if (window.__cake3d) { try { window.__cake3d.update(cakeState()); } catch (e) {} }
}
function ensure3d() {
  if (cake3dLoaded) return;
  var stage = $("#cake3d");
  if (!stage) return;
  cake3dLoaded = true;
  try {
    import(base() + "assets/cake3d.js").then(function (m) {
      var inst = m.mount(stage, cakeState());
      if (inst) {
        window.__cake3d = inst;
        var step = $("#cakeStep2");
        if (step) step.classList.add("has3d");
        stage.setAttribute("data-ready", "1");
      } else {
        stage.style.display = "none";
      }
    }).catch(function () { stage.style.display = "none"; });
  } catch (e) { stage.style.display = "none"; }
}
function watch3d() {
  var stage = $("#cake3d");
  if (!stage) return;
  if (!("IntersectionObserver" in window)) { ensure3d(); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { io.disconnect(); ensure3d(); } });
  }, { rootMargin: "140px" });
  io.observe(stage);
}

function wireCake() {
  var grid = $("#cakeGrid");
  if (!grid) return;
  renderCakes();
  renderCakeSlots();
  var dateInput = $("#cakeDate");
  var min = addDays(new Date(), 2);
  if (dateInput) {
    dateInput.min = isoDate(min);
    dateInput.value = isoDate(min);
    cake.date = isoDate(min);
    dateInput.addEventListener("change", function () {
      cake.date = dateInput.value;
      renderCakeCard();
    });
  }
  var msg = $("#cakeMessage");
  if (msg) {
    msg.maxLength = CONFIG.messageMax;
    msg.addEventListener("input", function () {
      cake.message = msg.value.slice(0, CONFIG.messageMax);
      var count = $("#msgCount");
      if (count) count.textContent = cake.message.length + " / " + CONFIG.messageMax;
      renderCakeCard();
      sync3d();
    });
  }
  var flavourHost = $("#cakeFlavours");
  if (flavourHost) flavourHost.addEventListener("click", function (e) {
    var b = e.target.closest("[data-flavour]");
    if (!b) return;
    cake.flavour = b.getAttribute("data-flavour");
    renderFlavours(); renderCakeCard(); sync3d();
  });
  var sizeHost = $("#cakeSizes");
  if (sizeHost) sizeHost.addEventListener("click", function (e) {
    var b = e.target.closest("[data-size]");
    if (!b) return;
    cake.size = Number(b.getAttribute("data-size"));
    renderSizes(); renderCakeCard(); sync3d();
  });
  var slotHost = $("#cakeSlots");
  if (slotHost) slotHost.addEventListener("click", function (e) {
    var b = e.target.closest("[data-slot]");
    if (!b) return;
    cake.slot = b.getAttribute("data-slot");
    renderCakeSlots(); renderCakeCard();
  });
  var name = $("#cakeName"), phone = $("#cakePhone");
  if (name) name.addEventListener("input", function () { cake.name = name.value.trim(); });
  if (phone) phone.addEventListener("input", function () { cake.phone = phone.value.trim(); });

  var send = $("#cakeSend");
  if (send) send.addEventListener("click", function () { submitCake(false); });
  var call = $("#cakeCall");
  if (call) call.addEventListener("click", function () { submitCake(true); });
  renderCakeCard();
  watch3d();
}
function cakeError() {
  if (!cake.id) return "Pick a cake first.";
  if (cake.size == null) return "Pick a size.";
  if (!cake.date) return "Pick a collection day.";
  if (!cake.slot) return "Pick a collection time.";
  if (!cake.name || cake.name.length < 2) return "Add a name for the order.";
  if (!phoneOk(cake.phone)) return "Add a 10-digit phone number so the cafe can confirm.";
  return "";
}
function submitCake(askCall) {
  var err = cakeError();
  var box = $("#cakeMsg");
  if (err) {
    if (box) { box.className = "formmsg"; box.textContent = err; }
    return;
  }
  if (box) { box.className = "formmsg ok"; box.textContent = "Opening WhatsApp with the order\u2026"; }
  var c = cakeById(cake.id);
  var size = c.sizes[cake.size];
  var price = size.price;
  var advance = Math.round(price * CONFIG.advancePct / 100);
  var lines = [
    "Hello 11:11 Reserve, I would like to pre-order a cake.",
    "Cake: " + c.name + (cake.flavour ? " (" + cake.flavour + ")" : ""),
    "Size: " + size.label + ", serves " + size.serves,
    "On the cake: " + (cake.message ? '"' + cake.message + '"' : "nothing written"),
    "Collection: " + prettyISO(cake.date) + ", " + cake.slot,
    "Name: " + cake.name,
    "Phone: " + cake.phone,
    askCall
      ? "Please call me to confirm the price and the advance."
      : "Price on the demo: " + inr(price) + " (example). Advance: " + inr(advance) + " (example). Please confirm and tell me how to pay the advance.",
    "(Sent from the demo site. Cake sizes, prices and times there are examples.)"
  ];
  var text = lines.join("\n");
  addReq({
    type: "cake", name: cake.name, phone: cake.phone,
    summary: c.name + ", " + size.label + (cake.flavour ? ", " + cake.flavour : ""),
    message: cake.message, when: prettyISO(cake.date) + ", " + cake.slot,
    advance: askCall ? "Call back requested" : inr(advance) + " example advance"
  });
  window.open(waUrl(text), "_blank");
  var panel = $("#cakeDone");
  if (panel) {
    panel.style.display = "block";
    $("#cakeDoneText").textContent = askCall
      ? "The message asks the cafe to call you. It is in the desk list below, marked as this phone's order."
      : "The order is in the WhatsApp message, with the advance noted as an example. It is also on the front desk page.";
    panel.scrollIntoView({ behavior: "smooth", block: "center" });
  }
}

/* ---------------- table page ---------------- */
var table = { day: "", slot: "", party: null, name: "", phone: "", code: "" };

function renderTableDays() {
  var host = $("#tableDays");
  if (!host) return;
  var today = new Date();
  var html = "";
  for (var i = 0; i < 7; i++) {
    var d = addDays(today, i);
    var iso = isoDate(d);
    var label = i === 0 ? "Today" : i === 1 ? "Tomorrow" : DAYS[d.getDay()];
    html += '<button class="day" type="button" data-day="' + iso + '" aria-pressed="false">' + esc(label) +
      "<small>" + d.getDate() + " " + MONTHS[d.getMonth()] + "</small></button>";
  }
  host.innerHTML = html;
  table.day = isoDate(today);
  host.querySelector('[data-day="' + table.day + '"]').setAttribute("aria-pressed", "true");
}
function renderTableSlots() {
  var host = $("#tableSlots");
  if (!host) return;
  host.innerHTML = CONFIG.tableSlots.map(function (s) {
    return '<button class="slot' + (s.taken ? " taken" : "") + '" type="button" data-slot="' + esc(s.time) + '"' +
      (s.taken ? " disabled" : "") + ' aria-pressed="' + (table.slot === s.time) + '">' + esc(s.time) + "</button>";
  }).join("");
}
function renderParties() {
  var host = $("#tableParties");
  if (!host) return;
  host.innerHTML = CONFIG.parties.map(function (n) {
    return '<button class="pick" type="button" data-party="' + n + '" aria-pressed="' + (table.party === n) + '">' +
      n + (n === 1 ? " guest" : " guests") + "</button>";
  }).join("") + '<button class="pick" type="button" data-party="more" aria-pressed="' + (table.party === "more") + '">9 or more</button>';
}
function renderTableCard() {
  var set = function (id, v) { var el = document.getElementById(id); if (el) el.textContent = v; };
  set("tcDay", table.day ? prettyISO(table.day) : "\u2014");
  set("tcTime", table.slot || "\u2014");
  set("tcParty", table.party === "more" ? "9 or more" : (table.party ? table.party + (table.party === 1 ? " guest" : " guests") : "\u2014"));
  set("tcName", table.name || "\u2014");
  var codeEl = $("#tcCode");
  if (codeEl) codeEl.textContent = table.code || "\u2014";
}
function wireTable() {
  var days = $("#tableDays");
  if (!days) return;
  renderTableDays();
  renderTableSlots();
  renderParties();
  renderTableCard();

  days.addEventListener("click", function (e) {
    var b = e.target.closest("[data-day]");
    if (!b) return;
    table.day = b.getAttribute("data-day");
    $$("#tableDays [data-day]").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
    renderTableCard();
  });
  var slots = $("#tableSlots");
  slots.addEventListener("click", function (e) {
    var b = e.target.closest("[data-slot]");
    if (!b || b.classList.contains("taken")) return;
    table.slot = b.getAttribute("data-slot");
    $$("#tableSlots [data-slot]").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
    renderTableCard();
  });
  var parties = $("#tableParties");
  parties.addEventListener("click", function (e) {
    var b = e.target.closest("[data-party]");
    if (!b) return;
    var v = b.getAttribute("data-party");
    table.party = v === "more" ? "more" : Number(v);
    renderParties();
    renderTableCard();
  });
  var name = $("#tableName"), phone = $("#tablePhone");
  if (name) name.addEventListener("input", function () { table.name = name.value.trim(); renderTableCard(); });
  if (phone) phone.addEventListener("input", function () { table.phone = phone.value.trim(); });

  var go = $("#tableSend");
  if (go) go.addEventListener("click", function () { submitTable(); });
}
function tableError() {
  if (!table.day) return "Pick a day.";
  if (!table.slot) return "Pick a time. Crossed-out slots are taken in this example.";
  if (!table.party) return "How many of you?";
  if (!table.name || table.name.length < 2) return "Add a name for the booking.";
  if (!phoneOk(table.phone)) return "Add a 10-digit phone number for the confirmation.";
  return "";
}
function submitTable() {
  var err = tableError();
  var box = $("#tableMsg");
  if (err) {
    if (box) { box.className = "formmsg"; box.textContent = err; }
    return;
  }
  if (table.party === "more") {
    if (box) { box.className = "formmsg"; box.textContent = "For nine or more, call 86601 27415 so the cafe can set the room up."; }
    return;
  }
  table.code = makeCode();
  var picked = window.__tablePicked || null;
  var seatLine = picked ? "Table: Table " + picked.id + ", " + picked.zone : "Table: the cafe will seat us";
  var text = [
    "Hello 11:11 Reserve, a table please.",
    "Day: " + prettyISO(table.day),
    "Time: " + table.slot,
    "Party: " + table.party,
    seatLine,
    "Name: " + table.name,
    "Phone: " + table.phone,
    "Reference: " + table.code,
    "(Sent from the demo site. The slots shown there are examples.)"
  ].join("\n");
  addReq({
    type: "table", name: table.name, phone: table.phone,
    summary: table.party + (table.party === 1 ? " guest" : " guests") + (picked ? " \u00b7 Table " + picked.id : ""),
    message: "", when: prettyISO(table.day) + ", " + table.slot, code: table.code
  });
  window.open(waUrl(text), "_blank");
  renderTableCard();
  var done = $("#tableDone");
  if (done) {
    done.style.display = "block";
    $("#tableCode").textContent = table.code;
    $("#tableDoneText").textContent = table.name + ", " + table.party + (table.party === 1 ? " guest" : " guests") +
      ", " + prettyISO(table.day) + " at " + table.slot + ". " +
      (picked ? "Your table: Table " + picked.id + ", " + picked.zone + ". " : "") +
      "The message to the cafe carries the same code.";
    done.scrollIntoView({ behavior: "smooth", block: "center" });
  }
  // mark the slot taken for this phone
  CONFIG.tableSlots.forEach(function (s) { if (s.time === table.slot) s.taken = true; });
  renderTableSlots();
  if (box) { box.className = "formmsg ok"; box.textContent = "Sent to WhatsApp. The code is " + table.code + "."; }
}

/* ---------------- fresh today ---------------- */
var BOARD_KEY = "r_board";
function loadBoard() {
  try {
    var raw = localStorage.getItem(BOARD_KEY);
    if (!raw) return null;
    var list = JSON.parse(raw);
    return Array.isArray(list) && list.length ? list : null;
  } catch (e) { return null; }
}
function saveBoard(list) {
  try { localStorage.setItem(BOARD_KEY, JSON.stringify(list)); } catch (e) {}
}
function wireBoard() {
  var host = $("#boardList");
  if (!host) return;
  var editing = false;
  function paint() {
    var list = loadBoard() || CONFIG.board;
    host.innerHTML = list.map(function (it) { return boardRow(it, editing); }).join("");
    var note = $("#boardNote");
    if (note) {
      note.textContent = loadBoard()
        ? "This board is the one saved on this phone. A live version would show it to everyone."
        : "This is the example board. Turn on owner mode to change it.";
    }
  }
  paint();
  host.addEventListener("change", function (e) {
    var sel = e.target.closest("[data-status]");
    if (!sel) return;
    var list = (loadBoard() || CONFIG.board).map(function (x) { return Object.assign({}, x); });
    list.forEach(function (x) { if (x.id === sel.getAttribute("data-status")) x.status = sel.value; });
    saveBoard(list);
    paint();
  });
  var toggle = $("#boardEdit");
  if (toggle) toggle.addEventListener("click", function () {
    editing = !editing;
    toggle.setAttribute("aria-pressed", editing ? "true" : "false");
    toggle.textContent = editing ? "Done editing" : "Owner mode";
    paint();
  });
  var add = $("#boardAdd");
  if (add) add.addEventListener("click", function () {
    var nameEl = $("#boardNewName"), noteEl = $("#boardNewNote"), msg = $("#boardMsg");
    var name = nameEl ? nameEl.value.trim() : "";
    if (!name) { if (msg) { msg.className = "formmsg"; msg.textContent = "Give the item a name."; } return; }
    var list = (loadBoard() || CONFIG.board).map(function (x) { return Object.assign({}, x); });
    list.push({ id: "x" + Date.now(), name: name, note: noteEl ? noteEl.value.trim() : "", out: "", status: "on" });
    saveBoard(list);
    if (nameEl) nameEl.value = "";
    if (noteEl) noteEl.value = "";
    if (msg) { msg.className = "formmsg ok"; msg.textContent = "Added to today's board on this phone."; }
    paint();
  });
  var reset = $("#boardReset");
  if (reset) reset.addEventListener("click", function () {
    try { localStorage.removeItem(BOARD_KEY); } catch (e) {}
    paint();
    var msg = $("#boardMsg");
    if (msg) { msg.className = "formmsg ok"; msg.textContent = "Back to the example board."; }
  });
}

/* ---------------- desk ---------------- */
function wireDesk() {
  var cakesHost = $("#deskCakes");
  if (!cakesHost) return;
  var tablesHost = $("#deskTables");

  function paint() {
    var real = getReqs();
    var realCakes = real.filter(function (r) { return r.type === "cake"; });
    var realTables = real.filter(function (r) { return r.type === "table"; });

    $("#deskCakeCount").textContent = String(realCakes.length + CONFIG.deskSamples.cakes.length);
    $("#deskTableCount").textContent = String(realTables.length + CONFIG.deskSamples.tables.length);
    $("#deskPhoneCount").textContent = String(real.length);

    var cakeRows = realCakes.map(function (r) {
      return '<li><div class="top"><span class="who">' + esc(r.name) + " &middot; " + esc(r.phone) +
        '</span><span class="chip chip-pist">This phone</span></div>' +
        '<div class="meta">' + esc(r.when) + " &middot; " + esc(r.advance || "") + "</div>" +
        (r.message ? '<div class="msg">On the cake: \u201c' + esc(r.message) + "\u201d</div>" : "") +
        '<div class="meta">' + esc(r.summary) + "</div></li>";
    }).join("");
    var cakeSamples = CONFIG.deskSamples.cakes.map(function (r) {
      return '<li><div class="top"><span class="who">' + esc(r.name) + " &middot; " + esc(r.phone) +
        '</span><span class="chip">Sample</span></div>' +
        '<div class="meta">' + esc(r.when) + " &middot; " + esc(r.detail) + " &middot; " + esc(r.advance) + "</div>" +
        (r.message ? '<div class="msg">On the cake: \u201c' + esc(r.message) + "\u201d</div>" : "") + "</li>";
    }).join("");
    cakesHost.innerHTML = (cakeRows + cakeSamples) || '<li class="empty">No cake orders yet.</li>';

    var tableRows = realTables.map(function (r) {
      return '<li><div class="top"><span class="who">' + esc(r.name) + " &middot; " + esc(r.summary) +
        '</span><span class="chip chip-pist">This phone</span></div>' +
        '<div class="meta">' + esc(r.when) + " &middot; " + esc(r.code || "") + " &middot; " + esc(r.phone) + "</div></li>";
    }).join("");
    var tableSamples = CONFIG.deskSamples.tables.map(function (r) {
      return '<li><div class="top"><span class="who">' + esc(r.name) + " &middot; " + esc(r.party) + " guests" +
        '</span><span class="chip">Sample</span></div>' +
        '<div class="meta">' + esc(r.when) + " &middot; " + esc(r.code) + (r.note ? " &middot; " + esc(r.note) : "") + "</div></li>";
    }).join("");
    if (tablesHost) tablesHost.innerHTML = (tableRows + tableSamples) || '<li class="empty">No table bookings yet.</li>';
  }
  paint();
  var clear = $("#deskClear");
  if (clear) clear.addEventListener("click", function () {
    try { localStorage.removeItem(REQ_KEY); } catch (e) {}
    paint();
    var msg = $("#deskMsg");
    if (msg) { msg.className = "formmsg ok"; msg.textContent = "Cleared this phone's orders and bookings. The samples stay."; }
  });
}

/* ---------------- settings ---------------- */
var KEY_STORE = "r_groq_key";
function getKey() {
  try { return localStorage.getItem(KEY_STORE) || ""; } catch (e) { return ""; }
}
function wireSettings() {
  var save = $("#saveKey");
  if (!save) return;
  var field = $("#groqKey"), msg = $("#keyMsg"), state = $("#keyState");
  if (field) field.value = getKey();
  if (state) state.textContent = getKey() ? "A key is saved on this phone." : "No key saved. The assistant still answers from the cafe's own details.";
  save.addEventListener("click", function () {
    var v = field.value.trim();
    msg.className = "formmsg";
    if (v && v.length < 20) { msg.textContent = "That does not look like a Groq key. Keys start with gsk_."; return; }
    if (v) { try { localStorage.setItem(KEY_STORE, v); } catch (e) {} } else { try { localStorage.removeItem(KEY_STORE); } catch (e) {} }
    state.textContent = v ? "A key is saved on this phone." : "No key saved. The assistant still answers from the cafe's own details.";
    msg.className = "formmsg ok";
    msg.textContent = v ? "Key saved on this phone only. It is never in the page." : "Key removed.";
  });
  var clearKey = $("#clearKey");
  if (clearKey) clearKey.addEventListener("click", function () {
    try { localStorage.removeItem(KEY_STORE); } catch (e) {}
    if (field) field.value = "";
    state.textContent = "No key saved. The assistant still answers from the cafe's own details.";
    msg.className = "formmsg ok";
    msg.textContent = "Key removed from this phone.";
  });
  var clearAll = $("#clearAll");
  if (clearAll) clearAll.addEventListener("click", function () {
    try { localStorage.removeItem(REQ_KEY); localStorage.removeItem(BOARD_KEY); } catch (e) {}
    msg.className = "formmsg ok";
    msg.textContent = "Orders, bookings and the board on this phone are cleared.";
  });
}

/* ---------------- assistant ---------------- */
var LANG_KEY = "r_lang";
function lang() { return window.RLang || "en"; }
function facts() { return CONFIG.facts[lang()] || CONFIG.facts.en; }
function setLang(l) {
  window.RLang = l;
  try { localStorage.setItem(LANG_KEY, l); } catch (e) {}
  $$(".lang").forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-lang") === l ? "true" : "false"); });
  if (!window.RAsked) {
    var body = $("#chatBody");
    if (body) { body.innerHTML = ""; pushBubble(facts().greeting, "out"); }
  }
  var input = $("#chatInput");
  if (input) {
    input.placeholder = l === "hi" ? "मेन्यू, केक या टेबल के बारे में पूछिए" : l === "kn" ? "ಮೆನು, ಕೇಕ್ ಅಥವಾ ಟೇಬಲ್ ಬಗ್ಗೆ ಕೇಳಿ" : "Ask about the menu, cakes or a table";
  }
  var note = $("#chatNote");
  if (note && !note.getAttribute("data-keep")) { note.textContent = "Answering from the cafe's own details."; note.className = "chat-note"; }
}
function localAnswer(q) {
  var t = String(q || "").toLowerCase();
  var f = facts();
  function has() {
    for (var i = 0; i < arguments.length; i++) if (t.indexOf(arguments[i]) > -1) return true;
    return false;
  }
  if (has("letter", "future self", "post a letter", "चिट्ठी", "भविष्य", "ಪತ್ರ", "ಭವಿಷ್ಯ")) return f.letter;
  if (has("cake", "birthday", "anniversary", "pre-order", "preorder", "केक", "जन्मदिन", "ಕೇಕ್", "ಹುಟ್ಟುಹಬ್ಬ")) return f.cake;
  if (has("book", "table", "reserve", "seat", "टेबल", "बुक", "टेबल", "ಟೇಬಲ್", "ಬುಕ್")) return f.book;
  if (has("today", "fresh", "available", "left", "sold", "आज", "उपलब्ध", "इಂದು", "ಲಭ್ಯ")) return f.today;
  if (has("park", "पार्किंग", "ಪಾರ್ಕಿಂಗ್")) return f.parking;
  if (has("website", "site", "link", "google listing", "eleven11", "वेबसाइट", "ಸೈಟ್")) return f.site;
  if (has("veg", "vegetarian", "vegan", "वेज", "ಸಸ್ಯಾಹಾರ")) return f.veg;
  if (has("time", "open", "close", "hour", "timing", "when", "समय", "कब", "खुल", "ಸಮಯ", "ತೆರೆ")) return f.hours;
  if (has("where", "address", "location", "direction", "reach", "map", "कहाँ", "पता", "कैसे", "ಎಲ್ಲಿ", "ವಿಳಾಸ")) return f.where;
  if (has("phone", "call", "number", "contact", "whatsapp", "फोन", "नंबर", "ಕರೆ", "ನಂಬರ")) return f.phone;
  if (has("dessert", "sweet", "cheesecake", "tiramisu", "pastry", "cookie", "मीठा", "चीज़केक", "ಸಿಹಿ", "ಚೀಸ್")) return f.sweet;
  if (has("coffee", "latte", "brew", "matcha", "drink", "boba", "कॉफ़ी", "ಕಾಫಿ")) return f.coffee;
  if (has("best", "recommend", "famous", "signature", "अच्छा", "बेस्ट", "ಒಳ್ಳೆಯ", "ಬೆಸ್ಟ್")) return f.best;
  if (has("price", "cost", "rate", "menu", "food", "eat", "कीमत", "मेन्यू", "खाना", "ಬೆಲೆ", "ಮೆನು")) return f.menu;
  return f.fallback;
}
function systemPrompt() {
  return "You are the front desk assistant for " + CONFIG.brand.full + ", a cafe and patisserie at " + CONFIG.brand.addressLine1 + ", " +
    CONFIG.brand.addressLine2 + ", " + CONFIG.brand.addressLine3 + ", Bengaluru. Phone " + CONFIG.brand.phone + ". Open " + CONFIG.brand.hours + ". "
    + "Answer in the language the person writes in: English, Hindi or Kannada. Short, warm sentences. "
    + "Use only these facts: " + JSON.stringify({ menu: CONFIG.menu, cakes: CONFIG.cakes.map(function (c) { return { name: c.name, line: c.line }; }), hours: CONFIG.brand.hours, phone: CONFIG.brand.phone, address: CONFIG.brand.addressLine1 + ", " + CONFIG.brand.addressLine2 }) + " "
    + "Every cake size and price on the demo site is an example: say so when you give one. Never invent a dish or a price that is not in the facts. "
    + "Keep answers under 55 words.";
}
function callGroq(messages) {
  var key = getKey();
  var models = ["llama-3.3-70b-versatile", "llama-3.1-8b-instant"];
  function attempt(i) {
    return fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Authorization": "Bearer " + key },
      body: JSON.stringify({ model: models[i], messages: messages, temperature: 0.35, max_tokens: 220 })
    }).then(function (r) {
      if (r.status === 401 || r.status === 403) { var e = new Error("bad key"); e.code = "badkey"; throw e; }
      if (!r.ok) throw new Error("http " + r.status);
      return r.json();
    }).then(function (j) {
      var t = j && j.choices && j.choices[0] && j.choices[0].message && j.choices[0].message.content;
      if (!t) throw new Error("empty");
      return String(t).trim();
    }).catch(function (err) {
      if (err && err.code === "badkey") throw err;
      if (i + 1 < models.length) return attempt(i + 1);
      throw err;
    });
  }
  return attempt(0);
}
var chatHistory = [];
function pushBubble(text, side) {
  var body = $("#chatBody");
  if (!body) return null;
  var p = document.createElement("p");
  p.className = "bub " + side;
  p.textContent = text;
  body.appendChild(p);
  body.scrollTop = body.scrollHeight;
  return p;
}
function askAssistant(text) {
  if (!text) return;
  var input = $("#chatInput");
  var note = $("#chatNote");
  var local = localAnswer(text);
  window.RAsked = true;
  pushBubble(text, "in");
  if (input) input.value = "";
  if (!getKey()) {
    pushBubble(local, "out");
    if (note) { note.textContent = "Answered from the cafe's own details. No key needed."; note.className = "chat-note"; note.setAttribute("data-keep", "1"); }
    return;
  }
  var thinking = pushBubble("One moment\u2026", "out");
  chatHistory.push({ role: "user", content: text });
  var messages = [{ role: "system", content: systemPrompt() }].concat(chatHistory.slice(-6));
  callGroq(messages).then(function (reply) {
    if (thinking) thinking.textContent = reply;
    chatHistory.push({ role: "assistant", content: reply });
  }).catch(function (err) {
    if (thinking) thinking.textContent = (err && err.code === "badkey")
      ? "That key was not accepted. Check it on the settings page. Meanwhile: " + local
      : local;
  });
}
function buildAssistant() {
  function openPanel() {
    panel.classList.add("open");
    fab.style.display = "none";
    if (!$("#chatBody").children.length) pushBubble(facts().greeting, "out");
    var input = $("#chatInput");
    if (input) input.focus();
  }

  var fab = document.createElement("button");
  fab.className = "fab";
  fab.type = "button";
  fab.setAttribute("aria-label", "Ask the cafe");
  fab.innerHTML = '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 18h40v22H30l-10 9v-9h-8z"/><path d="M22 27h20M22 34h12"/></svg> Ask';

  var panel = document.createElement("div");
  panel.className = "panel";
  panel.innerHTML =
    '<div class="chat-head"><div><strong>' + esc(CONFIG.brand.name) + "</strong>" +
    "<span>Front desk &middot; English, हिंदी, ಕನ್ನಡ</span></div>" +
    '<button class="chat-close" type="button" aria-label="Close">&times;</button></div>' +
    '<div class="langs"><button class="lang" type="button" data-lang="en" aria-pressed="true">English</button>' +
    '<button class="lang" type="button" data-lang="hi" aria-pressed="false">हिंदी</button>' +
    '<button class="lang" type="button" data-lang="kn" aria-pressed="false">ಕನ್ನಡ</button></div>' +
    '<div class="chat-body" id="chatBody"></div>' +
    '<div class="chips" id="chatChips"></div>' +
    '<p class="chat-note" id="chatNote">Answering from the cafe\'s own details. No key needed.</p>' +
    '<form class="chat-foot" id="chatForm"><input id="chatInput" type="text" autocomplete="off" placeholder="Ask about the menu, cakes or a table">' +
    '<button class="chat-send" type="submit">Send</button></form>';

  document.body.appendChild(fab);
  document.body.appendChild(panel);

  var chips = [
    { label: "Menu", q: "What is on the menu?" },
    { label: "Cake", q: "Can I order a cake?" },
    { label: "A table", q: "Book a table" },
    { label: "Timings", q: "What time do you open?" },
    { label: "Where", q: "Where are you?" }
  ];
  $("#chatChips").innerHTML = chips.map(function (c) {
    return '<button type="button" data-q="' + esc(c.q) + '">' + esc(c.label) + "</button>";
  }).join("");

  fab.addEventListener("click", openPanel);
  var askLink = document.getElementById("askLink");
  if (askLink) askLink.addEventListener("click", function (e) { e.preventDefault(); openPanel(); });
  panel.querySelector(".chat-close").addEventListener("click", function () {
    panel.classList.remove("open");
    fab.style.display = "inline-flex";
  });
  panel.addEventListener("click", function (e) {
    var lb = e.target.closest("[data-lang]");
    if (lb) { setLang(lb.getAttribute("data-lang")); return; }
    var cb = e.target.closest("[data-q]");
    if (cb) { askAssistant(cb.getAttribute("data-q")); return; }
  });
  $("#chatForm").addEventListener("submit", function (e) {
    e.preventDefault();
    askAssistant($("#chatInput").value.trim());
  });
}

/* ---------------- service worker ---------------- */
function wireSW() {
  if (!("serviceWorker" in navigator)) return;
  window.addEventListener("load", function () {
    navigator.serviceWorker.register(base() + "sw.js", { scope: base() || "./" }).catch(function () {});
  });
}

/* ---------------- boot ---------------- */
function safe(fn) {
  try { fn(); } catch (e) { if (window.console) console.error("11:11 demo:", e); }
}
function boot() {
  try {
    window.RLang = localStorage.getItem(LANG_KEY) || "en";
  } catch (e) { window.RLang = "en"; }
  safe(paintArt);
  safe(wireHeader);
  safe(wireReveal);
  safe(renderHomeMenu);
  safe(renderHomeBoard);
  safe(wireCake);
  safe(wireTable);
  safe(wireBoard);
  safe(wireDesk);
  safe(wireSettings);
  safe(buildAssistant);
  safe(function () { setLang(window.RLang); });
  safe(wireSW);
  /* If anything above failed before the reveal observer ran, show the page. */
  window.setTimeout(function () {
    $$(".reveal").forEach(function (el) { el.classList.add("in"); });
  }, 900);
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
else boot();

