/* White Garden - shared page behaviour. Reads CONFIG. */
var KEY_STORE = "wg_key";
var CART_STORE = "wg_cart";
var OPT_STORE = "wg_opts";
var ORDER_STORE = "wg_orders";
var TABLE_STORE = "wg_tables";
var BULK_STORE = "wg_bulk";
var LANG_STORE = "wg_lang";
var TOKEN_STORE = "wg_token";

function esc(s) {
  return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function money(n) { return "\u20b9" + Number(n || 0).toLocaleString("en-IN"); }
function base() { var b = document.body.getAttribute("data-base"); return b == null ? "" : b; }
function lang() { return window.WGLang || "en"; }
function facts() { return CONFIG.facts[lang()] || CONFIG.facts.en; }
function dishById(id) {
  for (var i = 0; i < CONFIG.menu.length; i++) if (CONFIG.menu[i].id === id) return CONFIG.menu[i];
  return null;
}
function catLabel(id) {
  for (var i = 0; i < CONFIG.categories.length; i++) if (CONFIG.categories[i].id === id) return CONFIG.categories[i].label;
  return "";
}
function store(key, val) {
  try {
    if (val === undefined) return localStorage.getItem(key);
    localStorage.setItem(key, val);
  } catch (e) { return null; }
}

/* ---- one drawn family for the food ---- */
function art(kind) {
  var I = {
    bowl: '<path d="M16 42h64c0 19-14 32-32 32S16 61 16 42z"/><path d="M10 78h76"/><path d="M34 34c4-7 4-12 0-18M48 32c4-8 4-14 0-20M62 34c4-7 4-12 0-18"/>',
    pot: '<path d="M20 40h56v18c0 13-10 22-28 22S20 71 20 58z"/><path d="M14 40h68"/><path d="M34 30c0-6 4-8 14-8s14 2 14 8"/><path d="M76 48h8v8h-8"/>',
    skewer: '<path d="M12 74 84 22"/><rect x="26" y="40" width="18" height="18" rx="4"/><rect x="44" y="26" width="18" height="18" rx="4"/><rect x="58" y="50" width="16" height="16" rx="4"/>',
    kebab: '<path d="M14 78 82 20"/><circle cx="32" cy="58" r="11"/><circle cx="50" cy="42" r="11"/><circle cx="68" cy="28" r="9"/>',
    bread: '<ellipse cx="48" cy="48" rx="34" ry="24"/><path d="M28 40c8 6 32 6 40 0M28 56c8 6 32 6 40 0"/>',
    pasta: '<circle cx="48" cy="48" r="32"/><path d="M30 40c10-8 26 8 36 0M30 52c10-8 26 8 36 0M34 64c8-6 20 6 28 0"/>',
    pizza: '<path d="M48 14 84 78H12z"/><circle cx="48" cy="46" r="5"/><circle cx="36" cy="64" r="5"/><circle cx="60" cy="64" r="5"/>',
    sweet: '<circle cx="48" cy="46" r="22"/><path d="M26 46h44"/><path d="M18 82c10-8 50-8 60 0"/>',
    glass: '<path d="M30 20h36l-5 60H35z"/><path d="M26 20h44"/><path d="M60 22 74 8"/>',
    cup: '<path d="M26 34h38v22a19 19 0 0 1-38 0z"/><path d="M64 40h8a9 9 0 0 1 0 18h-8"/><path d="M18 82h52"/>',
    plate: '<circle cx="48" cy="48" r="34"/><circle cx="48" cy="48" r="22"/>',
    leaf: '<path d="M78 18C44 18 20 36 20 60c0 8 4 14 10 18 4-24 22-38 44-42"/><path d="M30 78c6-14 16-24 30-30"/>',
    box: '<path d="M14 34 48 18l34 16v34L48 84 14 68z"/><path d="M14 34l34 16 34-16M48 50v34"/>',
    flame: '<path d="M48 14c14 16 22 26 22 38a22 22 0 0 1-44 0c0-12 8-22 22-38z"/><path d="M48 62c-6-6-4-12 0-18 4 6 6 12 0 18z"/>',
    clock: '<circle cx="48" cy="48" r="34"/><path d="M48 26v24l16 10"/>',
    check: '<path d="M18 50l20 20 40-44"/>'
  };
  return '<svg class="art" viewBox="0 0 96 96" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">' + (I[kind] || I.bowl) + "</svg>";
}

/* ---- navigation ---- */
function markNav() {
  var path = location.pathname.replace(/index\.html$/, "");
  var rootEl = document.querySelector("a.brand");
  var rootPath = rootEl ? new URL(rootEl.getAttribute("href"), location.href).pathname.replace(/index\.html$/, "") : "/";
  var links = document.querySelectorAll(".nav a");
  var best = null, bestLen = -1;
  for (var i = 0; i < links.length; i++) {
    var href = links[i].getAttribute("href");
    if (!href) continue;
    var target = new URL(href, location.href).pathname.replace(/index\.html$/, "");
    var hit = (target === path) || (target !== rootPath && path.indexOf(target) === 0);
    if (hit && target.length > bestLen) { best = links[i]; bestLen = target.length; }
  }
  if (best) best.className = "on";
  var btn = document.querySelector(".menu-btn");
  var nav = document.querySelector(".nav");
  if (btn && nav) {
    btn.setAttribute("aria-expanded", "false");
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.textContent = open ? "Close" : "Menu";
    });
    var navLinks = nav.querySelectorAll("a");
    for (var k = 0; k < navLinks.length; k++) {
      navLinks[k].addEventListener("click", function () {
        nav.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
        btn.textContent = "Menu";
      });
    }
  }
}

/* ---- the cart ---- */
function getCart() {
  try { return JSON.parse(store(CART_STORE) || "{}") || {}; } catch (e) { return {}; }
}
function setCart(c) { store(CART_STORE, JSON.stringify(c)); }
function qty(id) { var c = getCart(); return c[cartKey(id)] || 0; }
function cartKey(dishId) {
  if (typeof tableMode === "function" && tableMode()) return dishId + "|" + activeGuest();
  return dishId;
}
function setQty(id, n) {
  var c = getCart(), key = cartKey(id);
  if (n <= 0) delete c[key]; else c[key] = n;
  setCart(c);
  renderCartBar();
  if (document.getElementById("menuList")) renderMenuPage();
  if (document.getElementById("cartPage")) renderCartPage();
  if (typeof renderGuests === "function") renderGuests();
}
function cartCount() { var c = getCart(), n = 0; for (var k in c) n += c[k]; return n; }
function cartLines() {
  var c = getCart(), out = [];
  for (var key in c) {
    var parts = String(key).split("|");
    var d = dishById(parts[0]);
    if (d) out.push({ key: key, dish: d, guest: parts[1] || null, qty: c[key], amount: d.price * c[key] });
  }
  return out;
}
function cartTotal() { var t = 0, l = cartLines(); for (var i = 0; i < l.length; i++) t += l[i].amount; return t; }

function renderCartBar() {
  var bar = document.getElementById("cartBar");
  if (!bar) return;
  var n = cartCount(), t = cartTotal();
  if (!n) { bar.className = "cartbar"; return; }
  bar.className = "cartbar on";
  bar.innerHTML = '<span class="count">' + n + " item" + (n > 1 ? "s" : "") + ' &middot; <span class="sum">' + money(t) + "</span></span>"
    + '<button type="button" id="cartGo">View cart</button>';
  var go = document.getElementById("cartGo");
  if (go) go.onclick = function () { location.href = base() + "menu/#cart"; };
}

/* ---- menu page ---- */
var menuCat = "all";
function renderMenuPage() {
  var host = document.getElementById("menuList");
  if (!host) return;
  var chips = document.getElementById("catChips");
  if (chips && !chips.getAttribute("data-built")) {
    var ch = '<button type="button" class="chip on" data-cat="all">Everything</button>';
    for (var i = 0; i < CONFIG.categories.length; i++) {
      ch += '<button type="button" class="chip" data-cat="' + CONFIG.categories[i].id + '">' + esc(CONFIG.categories[i].label) + "</button>";
    }
    chips.innerHTML = ch;
    chips.setAttribute("data-built", "1");
    chips.onclick = function (ev) {
      var b = ev.target.closest(".chip");
      if (!b) return;
      menuCat = b.getAttribute("data-cat");
      var all = chips.querySelectorAll(".chip");
      for (var k = 0; k < all.length; k++) all[k].className = all[k].getAttribute("data-cat") === menuCat ? "chip on" : "chip";
      renderMenuPage();
    };
  }
  var cats = CONFIG.categories.filter(function (c) { return menuCat === "all" || c.id === menuCat; });
  var h = "";
  for (var c = 0; c < cats.length; c++) {
    var cat = cats[c];
    var items = CONFIG.menu.filter(function (d) { return d.cat === cat.id; });
    if (!items.length) continue;
    h += '<div class="cat-head"><h3>' + esc(cat.label) + "</h3><span>" + items.length + " dishes</span></div>";
    for (var j = 0; j < items.length; j++) {
      var d = items[j], q = qty(d.id);
      h += '<div class="dish">'
        + '<div class="dish-art">' + art(d.art) + "</div>"
        + '<div><p class="dish-name"><button type="button" class="dish-open" data-open="' + d.id + '">' + esc(d.name) + '</button>'
        + (d.tags.indexOf("signature") > -1 ? '<span class="tag">House</span>' : "")
        + (d.tags.indexOf("tandoor") > -1 ? '<span class="tag">Tandoor</span>' : "")
        + '</p><p class="dish-note">' + esc(d.note) + "</p></div>"
        + '<div class="dish-right"><span class="dish-price">' + money(d.price) + "</span>"
        + (q ? '<div class="stepper" data-id="' + d.id + '"><button type="button" data-step="-1">&minus;</button><span>' + q + '</span><button type="button" data-step="1">+</button></div>'
             : '<button type="button" class="add" data-add="' + d.id + '">Add</button>')
        + "</div></div>";
    }
  }
  host.innerHTML = h;
  host.onclick = function (ev) {
    var o = ev.target.closest("[data-open]");
    if (o) { openDishSheet(o.getAttribute("data-open")); return; }
    var a = ev.target.closest("[data-add]");
    if (a) { setQty(a.getAttribute("data-add"), qty(a.getAttribute("data-add")) + 1); return; }
    var s = ev.target.closest("[data-step]");
    if (s) {
      var box = s.closest(".stepper");
      var id = box.getAttribute("data-id");
      setQty(id, qty(id) + parseInt(s.getAttribute("data-step"), 10));
    }
  };
}

/* ---- diet and spice: they travel with every order ---- */
var CUSTOM_STORE = "wg_custom";
function getOpts() {
  try { return JSON.parse(store(OPT_STORE) || "") || { diet: "regular", spice: "medium" }; }
  catch (e) { return { diet: "regular", spice: "medium" }; }
}
function setOpts(o) { store(OPT_STORE, JSON.stringify(o)); renderOptRows(); renderCartPage(); }
function optLabel(list, id) {
  for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i].label;
  return "";
}
function renderOptRows() {
  var o = getOpts();
  var d = document.getElementById("dietRow");
  if (d) {
    var h = "";
    for (var i = 0; i < CONFIG.options.diet.length; i++) {
      var x = CONFIG.options.diet[i];
      h += '<button type="button" class="optbtn' + (o.diet === x.id ? " on" : "") + '" data-diet="' + x.id + '">' + esc(x.label)
        + (x.note ? "<small>" + esc(x.note) + "</small>" : "") + "</button>";
    }
    d.innerHTML = h;
    d.onclick = function (ev) {
      var b = ev.target.closest("[data-diet]");
      if (!b) return;
      var oo = getOpts(); oo.diet = b.getAttribute("data-diet"); setOpts(oo);
    };
  }
  var s = document.getElementById("spiceRow");
  if (s) {
    var hs = "";
    for (var j = 0; j < CONFIG.options.spice.length; j++) {
      var y = CONFIG.options.spice[j];
      hs += '<button type="button" class="optbtn' + (o.spice === y.id ? " on" : "") + '" data-spice="' + y.id + '">' + esc(y.label) + "</button>";
    }
    s.innerHTML = hs;
    s.onclick = function (ev) {
      var b = ev.target.closest("[data-spice]");
      if (!b) return;
      var oo = getOpts(); oo.spice = b.getAttribute("data-spice"); setOpts(oo);
    };
  }
}

/* ---- custom lines (a built thali, a bulk quote) ---- */
function getCustom() {
  try { return JSON.parse(store(CUSTOM_STORE) || "[]") || []; } catch (e) { return []; }
}
function addCustom(line) {
  var l = getCustom(); l.push(line); store(CUSTOM_STORE, JSON.stringify(l));
  renderCartBar(); renderCartPage();
}
function removeCustom(key) {
  var l = getCustom().filter(function (x) { return x.key !== key; });
  store(CUSTOM_STORE, JSON.stringify(l));
  renderCartBar(); renderCartPage();
}
function allLines() {
  var l = cartLines();
  var c = getCustom();
  for (var i = 0; i < c.length; i++) l.push({ custom: c[i], amount: c[i].amount });
  return l;
}
function orderTotal() {
  var l = allLines(), t = 0;
  for (var i = 0; i < l.length; i++) t += l[i].amount;
  return t;
}
function orderCount() {
  var l = allLines(), n = 0;
  for (var i = 0; i < l.length; i++) n += (l[i].qty || 1);
  return n;
}

/* ---- the cart page ---- */
function renderCartPage() {
  var host = document.getElementById("cartPage");
  if (!host) return;
  var lines = allLines();
  var o = getOpts();
  if (!lines.length) {
    host.innerHTML = '<p class="empty">Nothing in the cart yet. <a href="' + base() + 'menu/">Open the menu</a> or <a href="' + base() + 'thali/">build a thali</a>.</p>';
    var send = document.getElementById("sendOrder");
    if (send) send.disabled = true;
    return;
  }
  var h = "";
  for (var i = 0; i < lines.length; i++) {
    var L = lines[i];
    if (L.custom) {
      h += '<div class="line"><div><div class="nm">' + esc(L.custom.label) + '</div>'
        + '<div class="meta">' + esc(L.custom.kind === "thali" ? "Built thali" : "Bulk quote") + "</div></div>"
        + '<div><div class="amt">' + money(L.amount) + '</div><button type="button" class="rm" data-rmcustom="' + esc(L.custom.key) + '">Remove</button></div></div>';
    } else {
      h += '<div class="line"><div><div class="nm">' + esc(L.dish.name) + '</div>'
        + '<div class="meta">' + L.qty + " &times; " + money(L.dish.price) + (L.guest && typeof guestName === "function" ? " &middot; " + esc(guestName(L.guest)) : "") + "</div></div>"
        + '<div><div class="amt">' + money(L.amount) + "</div>"
        + '<div class="stepper" data-id="' + esc(L.key || L.dish.id) + '" style="margin-top:6px"><button type="button" data-step="-1">&minus;</button><span>' + L.qty + '</span><button type="button" data-step="1">+</button></div></div></div>';
    }
  }
  var sub = orderTotal();
  h += '<div class="totals"><div><span>Items</span><span>' + orderCount() + "</span></div>"
    + '<div><span>' + esc(optLabel(CONFIG.options.diet, o.diet)) + "</span><span>" + esc(optLabel(CONFIG.options.spice, o.spice)) + "</span></div>"
    + '<div class="grand"><span>Total</span><span>' + money(sub) + "</span></div></div>"
    + '<p class="tiny" style="margin-top:10px">Example prices. The restaurant confirms the total when it accepts the order. Delivery charges, if any, are added at the restaurant.</p>';
  host.innerHTML = h;
  host.onclick = function (ev) {
    var s = ev.target.closest("[data-step]");
    if (s) {
      var box = s.closest(".stepper");
      var id = box.getAttribute("data-id");
      setQty(id, qty(id) + parseInt(s.getAttribute("data-step"), 10));
      return;
    }
    var r = ev.target.closest("[data-rmcustom]");
    if (r) removeCustom(r.getAttribute("data-rmcustom"));
  };
  var send = document.getElementById("sendOrder");
  if (send) send.disabled = false;
}

/* ---- the order that goes to the kitchen ---- */
function nextToken() {
  var n = parseInt(store(TOKEN_STORE) || "0", 10) + 1;
  store(TOKEN_STORE, String(n));
  return CONFIG.tokenPrefix + "-" + (100 + n);
}
function saveOrder(order) {
  var list = [];
  try { list = JSON.parse(store(ORDER_STORE) || "[]") || []; } catch (e) {}
  list.unshift(order);
  if (list.length > 80) list = list.slice(0, 80);
  store(ORDER_STORE, JSON.stringify(list));
}
function orderText(order) {
  var t = "Order " + order.token + " - " + CONFIG.shop.name + ", " + CONFIG.shop.area + "\n";
  for (var i = 0; i < order.items.length; i++) t += "- " + order.items[i] + "\n";
  t += "Total: " + money(order.total) + " (example prices)\n";
  t += "Diet: " + order.diet + "\nSpice: " + order.spice + "\n";
  t += "Type: " + order.mode + "\n";
  t += "Name: " + order.name + "\nPhone: " + order.phone + "\n";
  if (order.address) t += "Address: " + order.address + "\n";
  if (order.note) t += "Note: " + order.note + "\n";
  return t;
}
function wireCheckout() {
  var send = document.getElementById("sendOrder");
  if (!send) return;
  renderOptRows();
  renderCartPage();
  send.addEventListener("click", function () {
    var msg = document.getElementById("orderMsg");
    var name = document.getElementById("ordName");
    var phone = document.getElementById("ordPhone");
    var addr = document.getElementById("ordAddress");
    var note = document.getElementById("ordNote");
    var mode = document.querySelector('input[name="ordMode"]:checked');
    var bad = false;
    msg.className = "formmsg";
    if (name.value.trim().length < 2) { name.className = "bad"; bad = true; } else name.className = "";
    var p = (phone.value || "").replace(/[^0-9]/g, "");
    if (p.length === 12 && p.slice(0, 2) === "91") p = p.slice(2);
    if (!/^[6-9][0-9]{9}$/.test(p)) { phone.className = "bad"; bad = true; } else phone.className = "";
    var m = mode ? mode.value : "Delivery";
    if (m === "Delivery" && addr.value.trim().length < 6) { addr.className = "bad"; bad = true; } else addr.className = "";
    if (!allLines().length) { msg.textContent = "Add something to the cart first."; return; }
    if (bad) { msg.textContent = "Please add your name, a 10 digit mobile number" + (m === "Delivery" ? " and a delivery address." : "."); return; }
    var o = getOpts();
    var lines = allLines(), items = [];
    for (var i = 0; i < lines.length; i++) {
      if (lines[i].custom) items.push(lines[i].custom.label);
      else items.push(lines[i].qty + " x " + lines[i].dish.name);
    }
    var order = {
      token: nextToken(), items: items, total: orderTotal(),
      diet: optLabel(CONFIG.options.diet, o.diet), spice: optLabel(CONFIG.options.spice, o.spice),
      mode: m, name: name.value.trim(), phone: p, address: m === "Delivery" ? addr.value.trim() : "",
      note: note.value.trim(), at: new Date().toLocaleString("en-IN", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" }),
      state: "new"
    };
    saveOrder(order);
    var card = document.getElementById("tokenCard");
    if (card) {
      card.innerHTML = '<div class="token"><p class="lbl">Your token</p><p class="num">' + esc(order.token) + '</p>'
        + "<p>Sent to the kitchen. It is on the kitchen screen now, with " + esc(order.diet.toLowerCase()) + " and " + esc(order.spice.toLowerCase()) + " marked.</p></div>";
      card.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    window.open("https://wa.me/" + CONFIG.shop.phone1raw + "?text=" + encodeURIComponent(orderText(order)), "_blank");
    msg.className = "formmsg ok";
    msg.textContent = "Order " + order.token + " sent. If WhatsApp did not open, call " + CONFIG.shop.phone1 + ".";
    store(CART_STORE, "{}"); store(CUSTOM_STORE, "[]");
    renderCartBar(); renderCartPage();
  });
}

/* ---- build your thali ---- */
var thali = {};
function thaliState() {
  if (!Object.keys(thali).length) {
    for (var i = 0; i < CONFIG.thali.rows.length; i++) thali[CONFIG.thali.rows[i].id] = null;
    thali.extras = [];
  }
  return thali;
}
function thaliPick(rowId, optId) { thaliState()[rowId] = optId; renderThali(); }
function thaliTotal() {
  var s = thaliState(), t = CONFIG.thali.base;
  for (var i = 0; i < CONFIG.thali.rows.length; i++) {
    var r = CONFIG.thali.rows[i];
    var pick = s[r.id];
    for (var j = 0; j < r.options.length; j++) if (r.options[j].id === pick) t += r.options[j].price;
  }
  for (var k = 0; k < CONFIG.thali.extras.length; k++) if (s.extras.indexOf(CONFIG.thali.extras[k].id) > -1) t += CONFIG.thali.extras[k].price;
  return t;
}
function thaliLabel() {
  var s = thaliState(), parts = [];
  for (var i = 0; i < CONFIG.thali.rows.length; i++) {
    var r = CONFIG.thali.rows[i];
    for (var j = 0; j < r.options.length; j++) if (r.options[j].id === s[r.id]) parts.push(r.options[j].name);
  }
  for (var k = 0; k < CONFIG.thali.extras.length; k++) if (s.extras.indexOf(CONFIG.thali.extras[k].id) > -1) parts.push(CONFIG.thali.extras[k].name);
  return "Thali: " + parts.join(", ");
}
function renderThali() {
  var host = document.getElementById("thaliRows");
  if (!host) return;
  var s = thaliState();
  var h = "";
  for (var i = 0; i < CONFIG.thali.rows.length; i++) {
    var r = CONFIG.thali.rows[i];
    h += '<div class="thali-row"><div class="rlabel"><b>' + esc(r.label) + "</b><span>pick one</span></div><div class=\"pick\">";
    for (var j = 0; j < r.options.length; j++) {
      var op = r.options[j];
      h += '<button type="button" class="' + (s[r.id] === op.id ? "on" : "") + '" data-row="' + r.id + '" data-opt="' + op.id + '"><b>' + esc(op.name) + "</b><span>" + (op.price ? money(op.price) : "included") + "</span></button>";
    }
    h += "</div></div>";
  }
  h += '<div class="thali-row"><div class="rlabel"><b>Add to the plate</b><span>optional</span></div><div class="pick">';
  for (var k = 0; k < CONFIG.thali.extras.length; k++) {
    var ex = CONFIG.thali.extras[k];
    h += '<button type="button" class="' + (s.extras.indexOf(ex.id) > -1 ? "on" : "") + '" data-extra="' + ex.id + '"><b>' + esc(ex.name) + "</b><span>" + money(ex.price) + "</span></button>";
  }
  h += "</div></div>";
  host.innerHTML = h;
  host.onclick = function (ev) {
    var b = ev.target.closest("[data-row]");
    if (b) { thaliPick(b.getAttribute("data-row"), b.getAttribute("data-opt")); return; }
    var e = ev.target.closest("[data-extra]");
    if (e) {
      var id = e.getAttribute("data-extra");
      var idx = s.extras.indexOf(id);
      if (idx > -1) s.extras.splice(idx, 1); else s.extras.push(id);
      renderThali();
    }
  };
  renderPlate();
  if (typeof syncThali3D === "function") syncThali3D();
  if (typeof watchPlate === "function") watchPlate();
  var price = document.getElementById("thaliPrice");
  if (price) price.textContent = money(thaliTotal());
  var full = document.getElementById("thaliFull");
  if (full) {
    var done = CONFIG.thali.rows.filter(function (r) { return !!s[r.id]; }).length;
    full.textContent = done + " of " + CONFIG.thali.rows.length + " chosen";
  }
}
function renderPlate() {
  var svg = document.getElementById("plate");
  if (!svg) return;
  var s = thaliState();
  var slots = svg.querySelectorAll("[data-slot]");
  for (var i = 0; i < slots.length; i++) {
    var row = slots[i].getAttribute("data-slot");
    var on = row === "extras" ? s.extras.length > 0 : !!s[row];
    slots[i].className.baseVal = "slot" + (row === "sweet" ? " sweet" : "") + (on ? " full" : "");
  }
}
function wireThali() {
  if (!document.getElementById("thaliRows")) return;
  renderThali();
  var add = document.getElementById("thaliAdd");
  if (!add) return;
  add.addEventListener("click", function () {
    var s = thaliState();
    var missing = CONFIG.thali.rows.filter(function (r) { return !s[r.id]; });
    var msg = document.getElementById("thaliMsg");
    if (missing.length) {
      msg.className = "formmsg";
      msg.textContent = "Pick your " + missing.map(function (r) { return r.label.toLowerCase(); }).join(", ") + " first.";
      return;
    }
    addCustom({ key: "thali-" + Date.now(), kind: "thali", label: thaliLabel(), amount: thaliTotal() });
    msg.className = "formmsg ok";
    msg.textContent = "Thali added to the order. Open the cart to send it.";
    var bar = document.getElementById("cartBar");
    if (bar) renderCartBar();
  });
}

/* ---- table and pre-order ---- */
var tableState = { day: null, slot: null, size: 2 };
function dayList() {
  var out = [], d = new Date();
  for (var i = 0; i < 7; i++) {
    var x = new Date(d.getTime() + i * 86400000);
    out.push({
      iso: x.toISOString().slice(0, 10),
      label: i === 0 ? "Today" : (i === 1 ? "Tomorrow" : x.toLocaleDateString("en-IN", { weekday: "short" })),
      sub: x.toLocaleDateString("en-IN", { day: "2-digit", month: "short" })
    });
  }
  return out;
}
function renderTable() {
  var days = document.getElementById("dayRow");
  if (!days) return;
  if (!tableState.day) tableState.day = dayList()[0].iso;
  var dl = dayList(), h = "";
  for (var i = 0; i < dl.length; i++) {
    h += '<button type="button" class="day' + (tableState.day === dl[i].iso ? " on" : "") + '" data-day="' + dl[i].iso + '">' + esc(dl[i].label) + "<small>" + esc(dl[i].sub) + "</small></button>";
  }
  days.innerHTML = h;
  days.onclick = function (ev) {
    var b = ev.target.closest("[data-day]");
    if (!b) return;
    tableState.day = b.getAttribute("data-day");
    renderTable();
  };
  var slots = document.getElementById("slotGrid");
  var sh = "";
  for (var j = 0; j < CONFIG.table.slots.length; j++) {
    var s = CONFIG.table.slots[j];
    sh += '<button type="button" class="slot' + (tableState.slot === s.time ? " on" : "") + '" data-slot="' + esc(s.time) + '"' + (s.full ? " disabled" : "") + ">" + esc(s.time) + "</button>";
  }
  slots.innerHTML = sh;
  slots.onclick = function (ev) {
    var b = ev.target.closest("[data-slot]");
    if (!b || b.disabled) return;
    tableState.slot = b.getAttribute("data-slot");
    renderTable();
  };
  var sizes = document.getElementById("sizeRow");
  var zh = "";
  for (var k = 0; k < CONFIG.table.sizes.length; k++) {
    var z = CONFIG.table.sizes[k];
    zh += '<button type="button" class="size' + (tableState.size === z ? " on" : "") + '" data-size="' + z + '">' + z + "</button>";
  }
  sizes.innerHTML = zh;
  sizes.onclick = function (ev) {
    var b = ev.target.closest("[data-size]");
    if (!b) return;
    tableState.size = parseInt(b.getAttribute("data-size"), 10);
    renderTable();
  };
  var sum = document.getElementById("tableSum");
  if (sum) {
    var dayLbl = (dayList().filter(function (d) { return d.iso === tableState.day; })[0] || {}).label || "";
    var pre = allLines().length ? " and " + orderCount() + " pre-ordered items (" + money(orderTotal()) + ")" : "";
    sum.textContent = tableState.slot
      ? "A table for " + tableState.size + ", " + dayLbl.toLowerCase() + " at " + tableState.slot + pre + "."
      : "Pick a time to see the table.";
  }
}
function wireTable() {
  if (!document.getElementById("dayRow")) return;
  renderTable();
  var send = document.getElementById("sendTable");
  if (!send) return;
  send.addEventListener("click", function () {
    var msg = document.getElementById("tableMsg");
    var name = document.getElementById("tabName");
    var phone = document.getElementById("tabPhone");
    var bad = false;
    msg.className = "formmsg";
    if (!tableState.slot) { msg.textContent = "Pick a time first."; return; }
    if (name.value.trim().length < 2) { name.className = "bad"; bad = true; } else name.className = "";
    var p = (phone.value || "").replace(/[^0-9]/g, "");
    if (p.length === 12 && p.slice(0, 2) === "91") p = p.slice(2);
    if (!/^[6-9][0-9]{9}$/.test(p)) { phone.className = "bad"; bad = true; } else phone.className = "";
    if (bad) { msg.textContent = "Please add your name and a 10 digit mobile number."; return; }
    var dayLbl = (dayList().filter(function (d) { return d.iso === tableState.day; })[0] || {}).label || tableState.day;
    var lines = allLines(), items = [];
    for (var i = 0; i < lines.length; i++) items.push(lines[i].custom ? lines[i].custom.label : lines[i].qty + " x " + lines[i].dish.name);
    var row = {
      kind: "table", day: dayLbl, iso: tableState.day, slot: tableState.slot, size: tableState.size,
      name: name.value.trim(), phone: p, items: items, total: orderTotal(),
      at: new Date().toLocaleString("en-IN", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })
    };
    var list = [];
    try { list = JSON.parse(store(TABLE_STORE) || "[]") || []; } catch (e) {}
    list.unshift(row); store(TABLE_STORE, JSON.stringify(list));
    var text = "Table request - " + CONFIG.shop.name + "\n"
      + "Name: " + row.name + "\nPhone: " + row.phone + "\n"
      + "Table for: " + row.size + "\nDay: " + row.day + " (" + row.iso + ")\nTime: " + row.slot + "\n";
    if (items.length) {
      text += "Pre-order:\n";
      for (var k = 0; k < items.length; k++) text += "- " + items[k] + "\n";
      text += "Pre-order total: " + money(row.total) + " (example prices)\n";
    }
    window.open("https://wa.me/" + CONFIG.shop.phone1raw + "?text=" + encodeURIComponent(text), "_blank");
    msg.className = "formmsg ok";
    msg.textContent = "Table request sent. The restaurant confirms on WhatsApp.";
    store(CART_STORE, "{}"); store(CUSTOM_STORE, "[]");
    renderCartBar();
    renderTable();
  });
}

/* ---- bulk and party orders ---- */
var bulkState = { heads: 30, tier: "full" };
function bulkTotal() {
  var t = 0;
  for (var i = 0; i < CONFIG.bulk.tiers.length; i++) if (CONFIG.bulk.tiers[i].id === bulkState.tier) t = CONFIG.bulk.tiers[i].per;
  return t * bulkState.heads;
}
function renderBulk() {
  var host = document.getElementById("bulkTiers");
  if (!host) return;
  var h = "";
  for (var i = 0; i < CONFIG.bulk.tiers.length; i++) {
    var t = CONFIG.bulk.tiers[i];
    h += '<button type="button" class="tier' + (bulkState.tier === t.id ? " on" : "") + '" data-tier="' + t.id + '">'
      + '<span class="tname">' + esc(t.label) + "<span>" + money(t.per) + " a head</span></span>"
      + '<span class="titems">' + esc(t.items) + "</span></button>";
  }
  host.innerHTML = h;
  host.onclick = function (ev) {
    var b = ev.target.closest("[data-tier]");
    if (!b) return;
    bulkState.tier = b.getAttribute("data-tier");
    renderBulk();
  };
  var n = document.getElementById("headCount");
  if (n) n.textContent = bulkState.heads;
  var q = document.getElementById("quoteAmount");
  if (q) q.textContent = money(bulkTotal());
  var qn = document.getElementById("quoteNote");
  if (qn) {
    var tier = CONFIG.bulk.tiers.filter(function (x) { return x.id === bulkState.tier; })[0];
    qn.textContent = bulkState.heads + " people, " + (tier ? tier.label.toLowerCase() : "") + " menu, at " + money(tier ? tier.per : 0) + " a head. Example prices.";
  }
}
function wireBulk() {
  if (!document.getElementById("bulkTiers")) return;
  renderBulk();
  var minus = document.getElementById("headMinus"), plus = document.getElementById("headPlus");
  if (minus) minus.onclick = function () { bulkState.heads = Math.max(CONFIG.bulk.minHeads, bulkState.heads - 5); renderBulk(); };
  if (plus) plus.onclick = function () { bulkState.heads = Math.min(CONFIG.bulk.maxHeads, bulkState.heads + 5); renderBulk(); };
  var send = document.getElementById("sendBulk");
  if (!send) return;
  send.addEventListener("click", function () {
    var msg = document.getElementById("bulkMsg");
    var name = document.getElementById("bulkName");
    var phone = document.getElementById("bulkPhone");
    var when = document.getElementById("bulkWhen");
    var bad = false;
    msg.className = "formmsg";
    if (name.value.trim().length < 2) { name.className = "bad"; bad = true; } else name.className = "";
    var p = (phone.value || "").replace(/[^0-9]/g, "");
    if (p.length === 12 && p.slice(0, 2) === "91") p = p.slice(2);
    if (!/^[6-9][0-9]{9}$/.test(p)) { phone.className = "bad"; bad = true; } else phone.className = "";
    if (bad) { msg.textContent = "Please add your name and a 10 digit mobile number."; return; }
    var tier = CONFIG.bulk.tiers.filter(function (x) { return x.id === bulkState.tier; })[0];
    var row = { kind: "bulk", heads: bulkState.heads, tier: tier.label, per: tier.per, total: bulkTotal(), when: when.value.trim(), name: name.value.trim(), phone: p, at: new Date().toLocaleString("en-IN", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" }) };
    var list = [];
    try { list = JSON.parse(store(BULK_STORE) || "[]") || []; } catch (e) {}
    list.unshift(row); store(BULK_STORE, JSON.stringify(list));
    var text = "Bulk order enquiry - " + CONFIG.shop.name + "\n"
      + "Name: " + row.name + "\nPhone: " + row.phone + "\n"
      + "People: " + row.heads + "\nMenu: " + row.tier + " (" + tier.items + ")\n"
      + "Quoted here: " + money(row.total) + " at " + money(row.per) + " a head (example prices)\n"
      + (row.when ? "Date: " + row.when + "\n" : "");
    window.open("https://wa.me/" + CONFIG.shop.phone1raw + "?text=" + encodeURIComponent(text), "_blank");
    msg.className = "formmsg ok";
    msg.textContent = "Enquiry sent. The restaurant confirms the quote on WhatsApp.";
  });
}

/* ---- the kitchen screen ---- */
function getOrders() {
  try { return JSON.parse(store(ORDER_STORE) || "[]") || []; } catch (e) { return []; }
}
function setOrderState(token, state) {
  var list = getOrders();
  for (var i = 0; i < list.length; i++) if (list[i].token === token) list[i].state = state;
  store(ORDER_STORE, JSON.stringify(list));
  renderKitchen();
}
function renderKitchen() {
  var host = document.getElementById("kitchenList");
  if (!host) return;
  var list = getOrders();
  var live = list.filter(function (o) { return o.state !== "done"; });
  var k = document.getElementById("kpiRow");
  if (k) {
    k.innerHTML = '<div><b>' + live.length + '</b><span>live orders</span></div>'
      + '<div><b>' + list.filter(function (o) { return o.state === "new"; }).length + '</b><span>not started</span></div>'
      + '<div><b>' + list.filter(function (o) { return o.state === "ready"; }).length + '</b><span>ready to hand over</span></div>';
  }
  if (!list.length) {
    host.innerHTML = '<p class="empty">No orders yet. An order sent from the menu page lands here at once, with its diet and spice marked.</p>';
    return;
  }
  var h = "";
  for (var i = 0; i < list.length; i++) {
    var o = list[i];
    var flags = "";
    if (o.diet && o.diet !== "Regular") flags += '<span class="flag jain">' + esc(o.diet) + "</span>";
    if (o.spice) flags += '<span class="flag' + (o.spice === "Hot" ? " hot" : "") + '">' + esc(o.spice) + "</span>";
    flags += '<span class="flag">' + esc(o.mode) + "</span>";
    var items = "";
    for (var j = 0; j < o.items.length; j++) items += "<li><span>" + esc(o.items[j]) + "</span></li>";
    var where = o.kind === "dinein" ? ("Table " + o.table + " &middot; " + (o.guests ? o.guests.length : 0) + " guests") : esc(o.mode);
    h += '<div class="order" data-state="' + esc(o.state) + '">'
      + '<div class="order-top"><span class="tok">' + esc(o.token) + ' <span class="tablebadge">' + (o.kind === "dinein" ? "T" + o.table : "DEL") + "</span></span><span class=\"when\">" + esc(o.at) + "</span></div>"
      + '<div class="tiny" style="margin-bottom:6px">' + where + "</div>"
      + '<div class="flags">' + flags + "</div>"
      + "<ul>" + items + "</ul>"
      + '<div class="tiny" style="margin-top:8px">' + esc(o.name) + (o.phone ? " &middot; " + esc(o.phone) : "") + (o.address ? " &middot; " + esc(o.address) : "") + (o.note ? " &middot; " + esc(o.note) : "") + "</div>"
      + (o.split && o.split.length ? '<div class="split-mini"><b>' + esc(o.payMode) + "</b> " + o.split.map(esc).join(" &middot; ") + "</div>" : "")
      + '<div class="acts">'
      + (o.state === "new" ? '<button class="go" type="button" data-tok="' + esc(o.token) + '" data-to="cooking">Start cooking</button>' : "")
      + (o.state === "cooking" ? '<button class="go" type="button" data-tok="' + esc(o.token) + '" data-to="ready">Mark ready</button>' : "")
      + (o.state === "ready" ? '<button class="go" type="button" data-tok="' + esc(o.token) + '" data-to="done">Handed over</button>' : "")
      + '<button type="button" data-tok="' + esc(o.token) + '" data-to="done">Clear</button>'
      + "</div></div>";
  }
  host.innerHTML = h;
  host.onclick = function (ev) {
    var b = ev.target.closest("[data-to]");
    if (!b) return;
    setOrderState(b.getAttribute("data-tok"), b.getAttribute("data-to"));
  };
}

/* ---- the front desk ---- */
function renderDesk() {
  var host = document.getElementById("deskApp");
  if (!host) return;
  var orders = getOrders();
  var tables = [], bulks = [];
  try { tables = JSON.parse(store(TABLE_STORE) || "[]") || []; } catch (e) {}
  try { bulks = JSON.parse(store(BULK_STORE) || "[]") || []; } catch (e) {}
  var money_today = 0;
  for (var i = 0; i < orders.length; i++) money_today += orders[i].total || 0;
  var oh = orders.length
    ? '<ul class="list">' + orders.map(function (o) {
        return "<li><b>" + esc(o.token) + " &middot; " + money(o.total) + "</b><span class=\"sub\">" + esc(o.items.join(", ")) + " &middot; " + esc(o.diet) + ", " + esc(o.spice) + " &middot; " + esc(o.mode) + " &middot; " + esc(o.name) + " " + esc(o.phone) + " &middot; " + esc(o.at) + "</span></li>";
      }).join("") + "</ul>"
    : '<p class="empty">No orders from this phone yet.</p>';
  var services = [];
  try { services = JSON.parse(store(SERVICE_STORE) || "[]") || []; } catch (e) {}
  var svh = services.length
    ? '<ul class="list">' + services.slice(0, 8).map(function (x) {
        return "<li><b>Table " + x.table + " &middot; " + esc(x.kind === "bill" ? "asked for the bill" : "called for assistance") + "</b><span class=\"sub\">" + esc(x.at) + "</span></li>";
      }).join("") + "</ul>"
    : '<p class="empty">No calls from a table yet.</p>';
  var th = tables.length
    ? '<ul class="list">' + tables.map(function (t) {
        return "<li><b>" + esc(t.day) + " " + esc(t.slot) + " &middot; " + t.size + " people</b><span class=\"sub\">" + esc(t.name) + " " + esc(t.phone) + (t.items.length ? " &middot; pre-order: " + esc(t.items.join(", ")) + " (" + money(t.total) + ")" : "") + "</span></li>";
      }).join("") + "</ul>"
    : '<p class="empty">No table requests from this phone yet.</p>';
  var bh = bulks.length
    ? '<ul class="list">' + bulks.map(function (b) {
        return "<li><b>" + b.heads + " people &middot; " + esc(b.tier) + " &middot; " + money(b.total) + "</b><span class=\"sub\">" + esc(b.name) + " " + esc(b.phone) + (b.when ? " &middot; " + esc(b.when) : "") + " &middot; " + esc(b.at) + "</span></li>";
      }).join("") + "</ul>"
    : '<p class="empty">No bulk enquiries from this phone yet.</p>';
  host.innerHTML = '<p class="eyebrow">Front desk</p>'
    + "<h1 style=\"margin-bottom:8px\">Today at White Garden</h1>"
    + '<p class="muted" style="font-size:17px">Everything sent from this phone in this browser. Orders also appear on the kitchen screen the moment they are placed.</p>'
    + '<div class="kpi"><div><b>' + orders.length + '</b><span>orders</span></div>'
    + '<div><b>' + tables.length + '</b><span>table requests</span></div>'
    + '<div><b>' + bulks.length + '</b><span>bulk enquiries</span></div></div>'
    + '<div class="panel"><h3>Orders &middot; ' + money(money_today) + "</h3>" + oh + "</div>"
    + '<div class="panel"><h3>Tables and pre-orders</h3>' + th + "</div>"
    + '<div class="panel"><h3>Bulk enquiries</h3>' + bh + "</div>"
    + '<div class="panel"><h3>From the tables</h3>' + svh + "</div>"
    + '<p class="tiny">These lists live in this browser only. In the real build they sit on the restaurant\'s own phone or tablet.</p>';
}

/* ---- the assistant ---- */
var speechOn = false, recognition = null;
function getKey() { return store(KEY_STORE) || ""; }
function localAnswer(q) {
  var t = (q || "").toLowerCase();
  var f = facts();
  function has() { for (var i = 0; i < arguments.length; i++) if (t.indexOf(arguments[i]) > -1) return true; return false; }
  if (has("hour", "open", "close", "time", "समय", "बजे", "ಸಮಯ")) return f.hours;
  if (has("where", "address", "location", "reach", "कहाँ", "पता", "ಎಲ್ಲಿ", "ವಿಳಾಸ")) return f.where;
  if (has("phone", "call", "number", "फोन", "नंबर", "ಫೋನ್")) return f.phone;
  if (has("thali", "थाली", "ಥಾಲಿ")) return f.thali;
  if (has("table", "book a table", "reserve", "टेबल", "ಟೇಬಲ್")) return f.table;
  if (has("bulk", "party", "function", "पार्टी", "ಬಲ್ಕ್")) return f.bulk;
  if (has("jain", "onion", "garlic", "जैन", "प्याज़", "ಲಸುಣ")) return f.diet;
  if (has("pay", "card", "cash", "upi", "भुगतान", "ಪಾವತಿ")) return f.pay;
  if (has("menu", "dish", "order", "delivery", "मेन्यू", "ऑर्डर", "ಮೆನು", "ಆರ್ಡರ್")) return f.order;
  return null;
}
function pushBubble(text, side) {
  var body = document.getElementById("chatBody");
  if (!body) return;
  var p = document.createElement("p");
  p.className = "bub " + side;
  p.textContent = text;
  body.appendChild(p);
  body.scrollTop = body.scrollHeight;
}
function speak(text) {
  if (!speechOn || !("speechSynthesis" in window)) return;
  var map = { en: "en-IN", hi: "hi-IN", kn: "kn-IN" };
  var u = new SpeechSynthesisUtterance(text);
  u.lang = map[lang()] || "en-IN";
  u.rate = 0.98;
  var voices = window.speechSynthesis.getVoices() || [];
  for (var i = 0; i < voices.length; i++) if (voices[i].lang && voices[i].lang.indexOf(u.lang.slice(0, 2)) === 0) { u.voice = voices[i]; break; }
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(u);
}
function askAssistant(text) {
  pushBubble(text, "in");
  var local = localAnswer(text);
  if (local) { pushBubble(local, "out"); speak(local); return; }
  var brain = menuBrain(text);
  if (brain && brain.picks.length) {
    renderBrainReply(brain);
    speak(brain.lead);
    return;
  }
  var key = getKey();
  var note = document.getElementById("chatNote");
  if (!key) {
    var f = facts();
    pushBubble(f.fallback, "out");
    speak(f.fallback);
    if (note) { note.textContent = "Add the restaurant's key on the settings page for answers in its own words."; note.className = "chat-note warn"; }
    return;
  }
  if (note) { note.textContent = ""; note.className = "chat-note"; }
  var f2 = facts();
  var sys = "You are the assistant on the website of " + CONFIG.shop.name + ", a vegetarian restaurant at " + CONFIG.shop.address + ". Phone " + CONFIG.shop.phone1 + ". Hours: lunch " + CONFIG.shop.hoursLunch + ", dinner " + CONFIG.shop.hoursDinner + ". The menu on the site is an example menu, say so if asked about a specific dish's price. Answer in one or two short sentences, in the language of the question. Do not invent dishes, prices, offers or timings beyond these facts.";
  pushBubble("\u2026", "out");
  fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", "Authorization": "Bearer " + key },
    body: JSON.stringify({
      model: "llama-3.1-8b-instant",
      messages: [{ role: "system", content: sys }, { role: "user", content: text }],
      temperature: 0.3, max_tokens: 160
    })
  }).then(function (r) { return r.json(); }).then(function (d) {
    var body = document.getElementById("chatBody");
    if (body && body.lastChild) body.removeChild(body.lastChild);
    var out = (d.choices && d.choices[0] && d.choices[0].message && d.choices[0].message.content) || f2.fallback;
    pushBubble(out.trim(), "out");
    speak(out.trim());
  }).catch(function () {
    var body = document.getElementById("chatBody");
    if (body && body.lastChild) body.removeChild(body.lastChild);
    pushBubble(f2.fallback, "out");
  });
}
function buildChat() {
  if (document.getElementById("chatFab")) return;
  var fab = document.createElement("button");
  fab.className = "chat-fab";
  fab.id = "chatFab";
  fab.type = "button";
  fab.textContent = "Ask about the menu";
  var panel = document.createElement("div");
  panel.className = "chat-panel";
  panel.id = "chatPanel";
  panel.innerHTML = '<div class="chat-head"><div><strong>' + esc(CONFIG.shop.name) + '</strong><span>' + esc(facts().greeting) + '</span></div>'
    + '<div class="chat-tools"><button type="button" id="chatSpeak" title="Spoken replies">&#128266;</button><button type="button" id="chatClose">Close</button></div></div>'
    + '<div class="chat-body" id="chatBody"></div>'
    + '<p class="chat-note" id="chatNote"></p>'
    + '<div class="chat-foot"><button class="chat-mic" type="button" id="chatMic" title="Speak">&#127908;</button>'
    + '<input id="chatInput" type="text" placeholder="Ask about the menu, thali or a table">'
    + '<button class="chat-send" type="button" id="chatSend">Send</button></div>';
  document.body.appendChild(fab);
  document.body.appendChild(panel);
  fab.onclick = function () {
    panel.classList.toggle("open");
    if (panel.classList.contains("open")) {
      pushBubble(facts().greeting, "out");
      var inp = document.getElementById("chatInput");
      if (inp) inp.focus();
    }
  };
  document.getElementById("chatClose").onclick = function () { panel.classList.remove("open"); };
  document.getElementById("chatSpeak").onclick = function () {
    speechOn = !speechOn;
    this.style.opacity = speechOn ? "1" : ".6";
  };
  function sendIt() {
    var inp = document.getElementById("chatInput");
    var v = inp.value.trim();
    if (!v) return;
    inp.value = "";
    askAssistant(v);
  }
  document.getElementById("chatSend").onclick = sendIt;
  document.getElementById("chatInput").addEventListener("keydown", function (e) { if (e.key === "Enter") sendIt(); });
  var mic = document.getElementById("chatMic");
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  mic.onclick = function () {
    if (!SR) { var n = document.getElementById("chatNote"); n.textContent = "This browser cannot listen. Type instead."; n.className = "chat-note warn"; return; }
    if (recognition) { recognition.stop(); recognition = null; mic.classList.remove("listening"); return; }
    recognition = new SR();
    recognition.lang = { en: "en-IN", hi: "hi-IN", kn: "kn-IN" }[lang()] || "en-IN";
    recognition.interimResults = false;
    mic.classList.add("listening");
    recognition.onresult = function (ev) {
      var txt = ev.results[0][0].transcript;
      mic.classList.remove("listening");
      recognition = null;
      askAssistant(txt);
    };
    recognition.onerror = function () { mic.classList.remove("listening"); recognition = null; };
    recognition.start();
  };
}

/* ---- settings ---- */
function wireSettings() {
  var save = document.getElementById("saveKey");
  if (!save) return;
  var field = document.getElementById("groqKey");
  var msg = document.getElementById("keyMsg");
  var state = document.getElementById("keyState");
  field.value = getKey();
  state.textContent = getKey() ? "A key is saved on this phone." : "No key saved yet.";
  save.onclick = function () {
    var v = field.value.trim();
    if (v.length < 20) { msg.className = "formmsg"; msg.textContent = "That does not look like a key."; return; }
    store(KEY_STORE, v);
    state.textContent = "A key is saved on this phone.";
    msg.className = "formmsg ok";
    msg.textContent = "Key saved. The assistant now answers in its own words.";
  };
  document.getElementById("clearKey").onclick = function () {
    store(KEY_STORE, "");
    field.value = "";
    state.textContent = "No key saved yet.";
    msg.className = "formmsg";
    msg.textContent = "Key removed from this phone.";
  };
  document.getElementById("clearLists").onclick = function () {
    store(ORDER_STORE, "[]"); store(TABLE_STORE, "[]"); store(BULK_STORE, "[]");
    msg.className = "formmsg ok";
    msg.textContent = "Orders, tables and bulk enquiries cleared from this phone.";
    renderDesk();
  };
  var langSel = document.getElementById("langPick");
  if (langSel) {
    langSel.value = lang();
    langSel.onchange = function () {
      store(LANG_STORE, langSel.value);
      window.WGLang = langSel.value;
      msg.className = "formmsg ok";
      msg.textContent = "Assistant language set to " + langSel.options[langSel.selectedIndex].text + ".";
    };
  }
}

/* ---- boot ---- */
document.addEventListener("DOMContentLoaded", function () {
  window.WGLang = store(LANG_STORE) || "en";
  markNav();
  renderCartBar();
  renderMenuPage();
  wireCheckout();
  wireThali();
  wireTable();
  wireBulk();
  wireTableOrder();
  renderKitchen();
  renderDesk();
  wireSettings();
  buildChat();
  if (document.getElementById("kitchenList")) setInterval(renderKitchen, 20000);
});

/* ---- at the table: the QR code lands here ---- */
var GUEST_STORE = "wg_guests";
var SERVICE_STORE = "wg_service";
function tableMode() {
  var el = document.body.getAttribute("data-table");
  return el != null && el !== "";
}
function tableNo() { return parseInt(document.body.getAttribute("data-table"), 10) || 0; }
function getGuests() {
  var g = [];
  try { g = JSON.parse(store(GUEST_STORE + tableNo()) || "[]") || []; } catch (e) {}
  if (!g.length) g = [{ id: "g1", name: "Guest 1" }];
  return g;
}
function setGuests(g) { store(GUEST_STORE + tableNo(), JSON.stringify(g)); }
function activeGuest() { return store("wg_active_" + tableNo()) || getGuests()[0].id; }
function setActiveGuest(id) { store("wg_active_" + tableNo(), id); renderGuests(); renderMenuPage(); renderCartPage(); }
function guestName(id) {
  var g = getGuests();
  for (var i = 0; i < g.length; i++) if (g[i].id === id) return g[i].name;
  return "Guest";
}
function addGuest(name) {
  var g = getGuests();
  var id = "g" + (g.length + 1);
  g.push({ id: id, name: name || ("Guest " + (g.length + 1)) });
  setGuests(g);
  setActiveGuest(id);
}
function renderGuests() {
  var host = document.getElementById("guestRow");
  if (!host) return;
  var g = getGuests(), act = activeGuest(), h = "";
  for (var i = 0; i < g.length; i++) {
    var mine = 0, lines = cartLines();
    for (var j = 0; j < lines.length; j++) if (lines[j].guest === g[i].id) mine += lines[j].amount;
    h += '<button type="button" class="guest' + (act === g[i].id ? " on" : "") + '" data-guest="' + g[i].id + '">'
      + '<b>' + esc(g[i].name) + "</b><span>" + (mine ? money(mine) : "nothing yet") + "</span></button>";
  }
  host.innerHTML = h;
  host.onclick = function (ev) {
    var b = ev.target.closest("[data-guest]");
    if (b) { setActiveGuest(b.getAttribute("data-guest")); return; }
  };
  var join = document.getElementById("guestJoin");
  if (join) {
    join.onclick = function () {
      var names = ["Priya", "Arun", "Meera", "Kabir", "Nisha", "Rahul"];
      var used = getGuests().map(function (x) { return x.name; });
      var next = names.filter(function (n) { return used.indexOf(n) === -1; })[0] || ("Guest " + (used.length + 1));
      addGuest(next);
    };
  }
  renderSplit();
  if (typeof syncTablePlate === "function") syncTablePlate();
}
function splitBy() {
  var g = getGuests(), out = [];
  var lines = cartLines(), customs = getCustom();
  for (var i = 0; i < g.length; i++) {
    var total = 0, items = [];
    for (var j = 0; j < lines.length; j++) {
      if (lines[j].guest === g[i].id) { total += lines[j].amount; items.push(lines[j].qty + " x " + lines[j].dish.name); }
    }
    for (var k = 0; k < customs.length; k++) {
      if ((customs[k].guest || g[0].id) === g[i].id) { total += customs[k].amount; items.push(customs[k].label); }
    }
    out.push({ id: g[i].id, name: g[i].name, total: total, items: items });
  }
  return out;
}
function renderSplit() {
  var host = document.getElementById("splitList");
  if (!host) return;
  var rows = splitBy(), h = "", grand = 0;
  for (var i = 0; i < rows.length; i++) {
    grand += rows[i].total;
    h += '<div class="split-row"><span class="who">' + esc(rows[i].name) + "</span>"
      + '<span class="what">' + (rows[i].items.length ? esc(rows[i].items.join(", ")) : "nothing yet") + "</span>"
      + '<span class="amt">' + money(rows[i].total) + "</span></div>";
  }
  h += '<div class="split-row total"><span class="who">Table</span><span class="what">' + rows.length + " guests</span><span class=\"amt\">" + money(grand) + "</span></div>";
  host.innerHTML = h;
  var pay = document.getElementById("payMode");
  if (pay) {
    pay.onclick = function (ev) {
      var b = ev.target.closest("[data-pay]");
      if (!b) return;
      store("wg_paymode_" + tableNo(), b.getAttribute("data-pay"));
      renderSplit();
    };
    var mode = store("wg_paymode_" + tableNo()) || "split";
    var all = pay.querySelectorAll("[data-pay]");
    for (var k = 0; k < all.length; k++) all[k].className = all[k].getAttribute("data-pay") === mode ? "optbtn on" : "optbtn";
  }
}
function payMode() { return store("wg_paymode_" + tableNo()) || "split"; }
function serviceRequest(kind) {
  var list = [];
  try { list = JSON.parse(store(SERVICE_STORE) || "[]") || []; } catch (e) {}
  list.unshift({ kind: kind, table: tableNo(), at: new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }) });
  store(SERVICE_STORE, JSON.stringify(list));
  var msg = document.getElementById("serviceMsg");
  if (msg) {
    msg.className = "formmsg ok";
    msg.textContent = kind === "bill" ? "The bill is on its way to table " + tableNo() + "." : "Someone is coming to table " + tableNo() + ".";
  }
}
function wireTableOrder() {
  if (!tableMode()) return;
  var banner = document.getElementById("tableNo");
  if (banner) banner.textContent = "Table " + tableNo();
  renderGuests();
  buildTablePlateSection();
  var call = document.getElementById("callWaiter"), bill = document.getElementById("callBill");
  if (call) call.onclick = function () { serviceRequest("assist"); };
  if (bill) bill.onclick = function () { serviceRequest("bill"); };
  var send = document.getElementById("sendOrder");
  if (!send) return;
  send.addEventListener("click", function () {
    var msg = document.getElementById("orderMsg");
    var lines = allLines();
    if (!lines.length) { msg.className = "formmsg"; msg.textContent = "Add something to the order first."; return; }
    var rows = splitBy();
    var items = [], guests = [], split = [];
    for (var i = 0; i < lines.length; i++) {
      var who = lines[i].guest ? guestName(lines[i].guest) : (lines[i].custom && lines[i].custom.guest ? guestName(lines[i].custom.guest) : "Table");
      items.push((lines[i].custom ? lines[i].custom.label : lines[i].qty + " x " + lines[i].dish.name) + " (" + who + ")");
    }
    for (var j = 0; j < rows.length; j++) {
      guests.push(rows[j].name);
      split.push(rows[j].name + " " + money(rows[j].total));
    }
    var o = getOpts();
    var order = {
      token: nextToken(), kind: "dinein", table: tableNo(), items: items, total: orderTotal(),
      diet: optLabel(CONFIG.options.diet, o.diet), spice: optLabel(CONFIG.options.spice, o.spice),
      mode: "Dine-in, table " + tableNo(), name: guests.join(", "), phone: "", address: "",
      note: "", guests: guests, split: split, payMode: payMode() === "all" ? "One guest pays for all" : "Split per guest",
      at: new Date().toLocaleString("en-IN", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" }),
      state: "new"
    };
    saveOrder(order);
    var card = document.getElementById("tokenCard");
    if (card) {
      card.innerHTML = '<div class="token"><p class="lbl">Sent to the kitchen</p><p class="num">' + esc(order.token) + '</p>'
        + "<p>Table " + tableNo() + " &middot; " + guests.length + " guests &middot; " + esc(order.payMode.toLowerCase()) + ". The kitchen sees every guest's items and the split.</p></div>";
      card.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    var text = "Dine-in order " + order.token + " - " + CONFIG.shop.name + "\nTable: " + tableNo() + "\n";
    for (var k = 0; k < items.length; k++) text += "- " + items[k] + "\n";
    text += "Total: " + money(order.total) + " (example prices)\nDiet: " + order.diet + "\nSpice: " + order.spice + "\n";
    text += "Split: " + split.join("; ") + "\nBill: " + order.payMode + "\n";
    window.open("https://wa.me/" + CONFIG.shop.phone1raw + "?text=" + encodeURIComponent(text), "_blank");
    msg.className = "formmsg ok";
    msg.textContent = "Order " + order.token + " sent to the kitchen.";
    store(CART_STORE, "{}"); store(CUSTOM_STORE, "[]");
    renderCartBar(); renderCartPage(); renderGuests();
  });
}

/* ---- the menu brain: answers from the card, with or without a key ---- */
function pickDish(q) {
  var t = (q || "").toLowerCase();
  var best = null, bestLen = 0;
  for (var i = 0; i < CONFIG.menu.length; i++) {
    var d = CONFIG.menu[i];
    var words = d.name.toLowerCase().split(/\s+/).filter(function (w) { return w.length > 3; });
    var hits = 0;
    for (var j = 0; j < words.length; j++) if (t.indexOf(words[j]) > -1) hits++;
    if (hits > bestLen) { best = d; bestLen = hits; }
  }
  return bestLen ? best : null;
}
function menuBrain(q) {
  var t = (q || "").toLowerCase();
  var spicy = /(spicy|hot|teekha|chilli|तीखा|खारा|ಖಾರ)/.test(t);
  var light = /(not oily|less oil|light|healthy|diet|no oil)/.test(t);
  var filling = /(filling|hungry|heavy|stuffed|full)/.test(t);
  var surprise = /(surprise|anything|whatever|you pick|dealer)/.test(t);
  var budget = 0;
  var m = t.match(/(\d{3,4})/);
  if (m && /(rupee|rs|budget|under|only|have|spend|₹)/.test(t)) budget = parseInt(m[1], 10);
  var people = 1;
  var pm = t.match(/(\d+)\s*(people|persons|of us|guests|adults|friends)/);
  var words = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10 };
  if (pm) people = parseInt(pm[1], 10);
  else for (var w in words) if (t.indexOf("for " + w) > -1 || t.indexOf(w + " of us") > -1) people = words[w];

  function score(d) {
    var s = 0;
    if (spicy) s += d.spicy ? 3 : -2;
    if (light) s += d.light ? 3 : -2;
    if (filling) s += d.filling ? 2 : 0;
    if (d.tags.indexOf("signature") > -1) s += 1;
    return s;
  }
  function byScore(list) { return list.slice().sort(function (a, b) { return score(b) - score(a); }); }
  var mains = byScore(CONFIG.menu.filter(function (d) { return d.cat === "curry" || d.cat === "rice" || d.cat === "italian"; }));
  var breads = byScore(CONFIG.menu.filter(function (d) { return d.cat === "bread"; }));
  var sweets = CONFIG.menu.filter(function (d) { return d.cat === "sweet"; });
  var drinks = CONFIG.menu.filter(function (d) { return d.cat === "drink"; });
  var starters = byScore(CONFIG.menu.filter(function (d) { return d.cat === "small"; }));

  var picks = [];
  function add(d, qty) {
    if (!d) return;
    for (var i = 0; i < picks.length; i++) if (picks[i].id === d.id) { picks[i].qty += (qty || 1); return; }
    picks.push({ id: d.id, qty: qty || 1 });
  }
  var total = function () { var s = 0; for (var i = 0; i < picks.length; i++) { var d = dishById(picks[i].id); s += d.price * picks[i].qty; } return s; };

  var pair = pickDish(t);
  if (pair && /(with|goes|along|pair|side)/.test(t)) {
    add(pair);
    if (pair.cat === "curry" || pair.cat === "rice") { add(breads[0]); if (pair.cat === "curry") add(CONFIG.menu.filter(function (d) { return d.id === "jeera-rice"; })[0]); }
    if (pair.cat === "small") { add(breads[0]); add(drinks[0]); }
    if (pair.cat === "sweet") add(drinks[0]);
    return { picks: picks, lead: "With the " + pair.name.toLowerCase() + ", I would put these on the table." };
  }
  if (surprise) {
    add(starters[0]);
    add(mains[0]);
    add(breads[0]);
    add(sweets[0]);
    return { picks: picks, lead: "Surprise: a starter, a main, a bread and a sweet." };
  }
  if (budget) {
    var room = budget;
    var affordable = mains.filter(function (d) { return d.price <= room - 70; });
    if (!affordable.length) affordable = CONFIG.menu.filter(function (d) { return d.price <= room && d.cat !== "sweet" && d.cat !== "drink"; }).sort(function (a, b) { return b.price - a.price; });
    var cheapMain = affordable[0];
    if (cheapMain && cheapMain.cat === "bread") {
      var cheapestCurry = mains.filter(function (d) { return d.cat === "curry"; }).sort(function (a, b) { return a.price - b.price; })[0];
      add(cheapMain, 2);
      if (cheapestCurry && cheapMain.price * 2 + cheapestCurry.price <= budget) { add(cheapestCurry); }
      return { picks: picks, lead: "Under " + money(budget) + " the example menu only has breads on their own" + (cheapestCurry ? ", so this is bread now and the cheapest curry (" + cheapestCurry.name.toLowerCase() + " at " + money(cheapestCurry.price) + ") if you can stretch." : ".") };
    }
    if (!cheapMain) {
      var cheapest = CONFIG.menu.slice().sort(function (a, b) { return a.price - b.price; })[0];
      add(cheapest);
      return { picks: picks, lead: "Nothing on the example menu comes in under " + money(budget) + ". The cheapest thing on it is the " + cheapest.name.toLowerCase() + " at " + money(cheapest.price) + "." };
    }
    add(cheapMain); room -= cheapMain.price;
    var b = breads.filter(function (d) { return d.price <= room - 40; })[0];
    if (b) { add(b); room -= b.price; }
    if (room >= 200 && sweets.length) { add(sweets[0]); room -= sweets[0].price; }
    if (room >= 110 && drinks.length) add(drinks[0]);
    return { picks: picks, lead: "For " + money(budget) + ", this is the most food: " + (filling ? "a filling main and a bread, inside the budget." : "a main and a bread, inside the budget.") };
  }
  if (people > 1) {
    add(mains[0], people);
    add(breads[0], people);
    add(CONFIG.menu.filter(function (d) { return d.id === "jeera-rice"; })[0], Math.ceil(people / 2));
    if (people >= 3) add(starters[0], Math.ceil(people / 2));
    return { picks: picks, lead: "For " + people + " people, scale it like this." };
  }
  add(mains[0]);
  add(breads[0]);
  if (spicy) add(starters[0]);
  return { picks: picks, lead: spicy ? "Spicy, and still a proper meal:" : (light ? "Light, and still a full plate:" : "This is the safest order on the card:") };
}
function renderBrainReply(brain) {
  var body = document.getElementById("chatBody");
  if (!body) return;
  var wrap = document.createElement("div");
  wrap.className = "bub out brain";
  var total = 0, h = '<p style="margin:0 0 8px">' + esc(brain.lead) + "</p><ul class=\"brainlist\">";
  for (var i = 0; i < brain.picks.length; i++) {
    var d = dishById(brain.picks[i].id);
    if (!d) continue;
    total += d.price * brain.picks[i].qty;
    h += "<li><span>" + brain.picks[i].qty + " &times; " + esc(d.name) + "</span><span>" + money(d.price * brain.picks[i].qty) + "</span></li>";
  }
  h += "</ul><p class=\"braintotal\"><span>Total</span><span>" + money(total) + "</span></p>"
    + '<button type="button" class="btn btn-primary btn-sm" style="width:100%" data-addall="1">Add all to the cart</button>';
  wrap.innerHTML = h;
  body.appendChild(wrap);
  body.scrollTop = body.scrollHeight;
  wrap.querySelector("[data-addall]").onclick = function () {
    for (var j = 0; j < brain.picks.length; j++) setQty(brain.picks[j].id, qty(brain.picks[j].id) + brain.picks[j].qty);
    this.textContent = "Added to the cart";
    this.disabled = true;
    speak("Added to the cart.");
  };
}

/* ---- change a dish before it goes in ---- */
var dishEdit = { id: null, addons: [], qty: 1 };
function openDishSheet(id) {
  var d = dishById(id);
  if (!d) return;
  dishEdit = { id: id, addons: [], qty: 1 };
  var sheet = document.getElementById("dishSheet");
  if (!sheet) {
    sheet = document.createElement("div");
    sheet.className = "sheet";
    sheet.id = "dishSheet";
    document.body.appendChild(sheet);
  }
  sheet.className = "sheet on";
  renderDishSheet();
}
function renderDishSheet() {
  var d = dishById(dishEdit.id);
  var sheet = document.getElementById("dishSheet");
  if (!d || !sheet) return;
  var extra = 0;
  for (var i = 0; i < CONFIG.addons.length; i++) if (dishEdit.addons.indexOf(CONFIG.addons[i].id) > -1) extra += CONFIG.addons[i].price;
  var unit = d.price + extra;
  var h = '<div class="sheet-in">'
    + '<div class="sheet-head"><div><p class="eyebrow" style="margin-bottom:4px">Make it yours</p><h3 style="font-size:24px">' + esc(d.name) + "</h3></div>"
    + '<button class="sheet-x" type="button" id="dishClose" aria-label="Close">&times;</button></div>'
    + '<p class="small muted">' + esc(d.note) + "</p>"
    + '<div class="dish3d" id="dish3d"></div>'
    + '<div class="dish-preview">' + art(d.art) + '<span class="dp-price">' + money(unit) + "</span></div>"
    + '<h4 style="margin:16px 0 6px">Add something</h4><div class="optrow">';
  for (var j = 0; j < CONFIG.addons.length; j++) {
    var a = CONFIG.addons[j];
    h += '<button type="button" class="optbtn' + (dishEdit.addons.indexOf(a.id) > -1 ? " on" : "") + '" data-addon="' + a.id + '">' + esc(a.label)
      + "<small>" + (a.price ? "+" + money(a.price) : esc(a.note || "no charge")) + "</small></button>";
  }
  h += "</div>"
    + '<div class="qtyrow"><span>How many?</span><div class="stepper" id="dishQty"><button type="button" data-dq="-1">&minus;</button><span>' + dishEdit.qty + '</span><button type="button" data-dq="1">+</button></div></div>'
    + '<p style="margin:16px 0 0"><button class="btn btn-primary btn-block" type="button" id="dishAdd">Add ' + dishEdit.qty + " for " + money(unit * dishEdit.qty) + "</button></p>"
    + '<p class="tiny" style="margin-top:8px">The changes travel to the kitchen with the order, printed next to the dish.</p>'
    + "</div>";
  sheet.innerHTML = h;
  if (dishEdit.mountedFor !== d.id) {
    dishEdit.mountedFor = d.id;
    if (typeof mountDish3D === "function") mountDish3D(ART3D[d.art] || "curry");
  }
  document.getElementById("dishClose").onclick = function () {
    sheet.className = "sheet";
    if (typeof wg3d !== "undefined" && wg3d.dish) { try { wg3d.dish.dispose(); } catch (e) {} wg3d.dish = null; }
    dishEdit.mountedFor = null;
  };
  sheet.onclick = function (ev) {
    if (ev.target === sheet) { sheet.className = "sheet"; return; }
    var a = ev.target.closest("[data-addon]");
    if (a) {
      var id = a.getAttribute("data-addon"), idx = dishEdit.addons.indexOf(id);
      if (idx > -1) dishEdit.addons.splice(idx, 1); else dishEdit.addons.push(id);
      renderDishSheet();
      return;
    }
    var q = ev.target.closest("[data-dq]");
    if (q) {
      dishEdit.qty = Math.max(1, dishEdit.qty + parseInt(q.getAttribute("data-dq"), 10));
      renderDishSheet();
      return;
    }
    if (ev.target.id === "dishAdd") {
      var names = [];
      for (var k = 0; k < dishEdit.addons.length; k++) {
        for (var m = 0; m < CONFIG.addons.length; m++) if (CONFIG.addons[m].id === dishEdit.addons[k]) names.push(CONFIG.addons[m].label);
      }
      var label = dishEdit.qty + " x " + d.name + (names.length ? " (" + names.join(", ") + ")" : "");
      addCustom({ key: "dish-" + Date.now(), kind: "dish", label: label, amount: unit * dishEdit.qty, guest: typeof tableMode === "function" && tableMode() ? activeGuest() : null });
      sheet.className = "sheet";
      var msg = document.getElementById("orderMsg");
      if (msg) { msg.className = "formmsg ok"; msg.textContent = "Added: " + label + "."; }
    }
  };
}

/* ---- the 3D plate and dish views, loaded only when needed ---- */
var wg3d = { loading: false, failed: false, thali: null, dish: null, table: null, pending: false, watched: false };
function load3D(cb) {
  if (window.WG3D) { cb(); return; }
  if (wg3d.failed) return;
  if (wg3d.loading) { window.addEventListener("wg3d-ready", function () { cb(); }, { once: true }); return; }
  wg3d.loading = true;
  var s = document.createElement("script");
  s.type = "module";
  s.src = base() + "assets/three-scene.js?v=5";
  s.onload = function () { cb(); };
  s.onerror = function () { wg3d.failed = true; document.body.classList.remove("pre3d"); };
  document.head.appendChild(s);
}
function drop3D() {
  if (wg3d.thali) { try { wg3d.thali.dispose(); } catch (e) {} wg3d.thali = null; }
  if (wg3d.dish) { try { wg3d.dish.dispose(); } catch (e) {} wg3d.dish = null; }
  if (wg3d.table) { try { wg3d.table.dispose(); } catch (e) {} wg3d.table = null; }
  wg3d.failed = true;
  document.body.classList.remove("has3d");
  document.body.classList.remove("pre3d");
  var host = document.getElementById("plate3d");
  if (host) host.innerHTML = "";
}
function syncThali3D() {
  if (!wg3d.thali) return;
  var s = thaliState();
  wg3d.thali.setSlot("dal", s.dal ? "dal" : null);
  wg3d.thali.setSlot("sabzi", s.sabzi ? "sabzi" : null);
  wg3d.thali.setSlot("bread", s.bread ? "bread" : null);
  wg3d.thali.setSlot("rice", s.rice ? "rice" : null);
  wg3d.thali.setSlot("sweet", s.sweet ? "sweet" : null);
}
function mountThali3D() {
  var host = document.getElementById("plate3d");
  if (!host || wg3d.thali || wg3d.failed) return;
  load3D(function () {
    if (!window.WG3D || !window.WG3D.supported) { wg3d.failed = true; document.body.classList.remove("pre3d"); return; }
    var inst = window.WG3D.thali(host, { onSlow: function () { drop3D(); } });
    if (!inst) { wg3d.failed = true; document.body.classList.remove("pre3d"); return; }
    wg3d.thali = inst;
    document.body.classList.add("has3d");
    syncThali3D();
  });
}
function watchPlate() {
  var host = document.getElementById("plate3d");
  if (!host || wg3d.watched) return;
  wg3d.watched = true;
  /* Hide the flat plate the moment we commit to the 3D, so the two never show
     together and the box does not change height. If anything fails, drop3D()
     or the branches in mountThali3D() take this class off again and the flat
     plate comes back. */
  document.body.classList.add("pre3d");
  mountThali3D();
}
/* ---- the shared plate on a table page: same scene, same rules ---- */
function tablePlateKinds() {
  var lines = cartLines(), customs = getCustom();
  var want = { dal: null, sabzi: null, bread: null, rice: null, sweet: null };
  var queue = [], dishes = 0, i, n;
  for (i = 0; i < customs.length; i++) {
    if (customs[i].kind === "thali") { queue.push("thali"); dishes++; }
  }
  for (i = 0; i < lines.length; i++) {
    dishes++;
    for (n = 0; n < lines[i].qty; n++) queue.push(lines[i].dish.cat);
  }
  function put(slot, kind) { if (!want[slot]) want[slot] = kind; }
  for (i = 0; i < queue.length; i++) {
    var c = queue[i];
    if (c === "thali") { put("dal", "dal"); put("sabzi", "sabzi"); put("bread", "bread"); put("rice", "rice"); put("sweet", "sweet"); }
    else if (c === "curries") { if (!want.sabzi) put("sabzi", "curry"); else put("dal", "dal"); }
    else if (c === "rice") put("rice", "rice");
    else if (c === "breads") put("bread", "bread");
    else if (c === "sweets") put("sweet", "sweet");
    else if (c === "small") { if (!want.sabzi) put("sabzi", "kebab"); else put("dal", "kebab"); }
  }
  return { slots: want, dishes: dishes };
}
function syncTablePlate() {
  if (!wg3d.table) return;
  var k = tablePlateKinds(), s = k.slots;
  wg3d.table.setSlot("dal", s.dal);
  wg3d.table.setSlot("sabzi", s.sabzi);
  wg3d.table.setSlot("bread", s.bread);
  wg3d.table.setSlot("rice", s.rice);
  wg3d.table.setSlot("sweet", s.sweet);
  var cap = document.getElementById("plateCap");
  if (cap) {
    var guests = getGuests().length;
    var shown = 0;
    for (var key in s) if (s[key]) shown++;
    cap.textContent = k.dishes
      ? (k.dishes + (k.dishes === 1 ? " dish" : " dishes") + " chosen by " + guests + (guests === 1 ? " guest" : " guests") + (shown < 5 ? " \u00b7 the plate fills as more goes on" : " \u00b7 the plate is full"))
      : "Nothing on the table yet. Add a dish and it appears on the plate.";
  }
}
function hideTablePlate() {
  wg3d.failed = true;
  document.body.classList.remove("pre3d");
  document.body.classList.remove("has3d");
  var sec = document.getElementById("plateSection");
  if (sec) sec.style.display = "none";
}
function mountTablePlate() {
  var host = document.getElementById("plate3d");
  if (!host || wg3d.table || wg3d.pending) return;
  wg3d.pending = true;
  document.body.classList.add("pre3d");
  /* Build the scene once the plate is actually on screen: a scene built while
     the section was still below the fold could come up with an empty plate. */
  var started = false;
  function begin() {
    if (started) return;
    started = true; wg3d.pending = false;
    attempt();
    /* the cart may already hold dishes, so fill the plate right after it exists */
    setTimeout(function () { syncTablePlate(); if (wg3d.table && wg3d.table.filled === 0) syncTablePlate(); }, 350);
  }
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); begin(); } }, { threshold: 0.12 });
    io.observe(host);
    setTimeout(function () { if (!started) { io.disconnect(); begin(); } }, 2500);
  } else {
    begin();
  }
  var tries = 0;
  function attempt() {
    tries++;
    /* one canvas per host: a second mount would stack a fresh empty plate on
       top of the one that already has dishes on it */
    host.innerHTML = "";
    if (!window.WG3D) {
      if (tries > 1 || wg3d.failed) { hideTablePlate(); return; }
      window.addEventListener("wg3d-ready", attempt, { once: true });
      return;
    }
    if (!window.WG3D.supported) { hideTablePlate(); return; }
    var inst = window.WG3D.thali(host, { onSlow: function () { if (wg3d.table) { try { wg3d.table.dispose(); } catch (e) {} wg3d.table = null; } hideTablePlate(); } });
    if (!inst) { hideTablePlate(); return; }
    wg3d.table = inst;
    document.body.classList.add("has3d");
    syncTablePlate();
  }
  load3D(attempt);
}
function buildTablePlateSection() {
  if (!tableMode() || !document.getElementById("cartPage") || document.getElementById("plateSection")) return;
  var cartSection = document.getElementById("cartPage").closest("section");
  if (!cartSection || !cartSection.parentNode) return;
  var sec = document.createElement("section");
  sec.className = "section-sm";
  sec.id = "plateSection";
  sec.innerHTML = '<div class="wrap"><p class="eyebrow">On this table</p>'
    + '<h2 style="margin-bottom:6px">The shared thali, filling up</h2>'
    + '<p class="muted" id="plateCap">Nothing on the table yet. Add a dish and it appears on the plate.</p>'
    + '<div class="plate3d" id="plate3d"></div>'
    + '<p class="tiny plate-hint">Drag to turn the plate. Pinch or scroll to zoom.</p></div>';
  cartSection.parentNode.insertBefore(sec, cartSection);
  mountTablePlate();
}
var ART3D = { bowl: "curry", pot: "pot", skewer: "kebab", kebab: "kebab", bread: "bread", sweet: "sweet", glass: "glass", cup: "glass", pasta: "curry", pizza: "curry", plate: "curry" };
function mountDish3D(kind) {
  var host = document.getElementById("dish3d");
  if (!host) return;
  if (wg3d.dish) { try { wg3d.dish.dispose(); } catch (e) {} wg3d.dish = null; }
  host.innerHTML = "";
  host.className = "dish3d";
  /* The sheet can open before the module has finished evaluating. In that case
     wait for the ready signal and try once more, so a guest who taps a dish
     straight after the page loads still gets the 3D instead of the flat icon. */
  var tries = 0;
  function attempt() {
    tries++;
    if (!window.WG3D) {
      if (tries > 1 || wg3d.failed) { host.className = "dish3d off"; return; }
      window.addEventListener("wg3d-ready", attempt, { once: true });
      return;
    }
    if (!window.WG3D.supported) { host.className = "dish3d off"; return; }
    var inst = window.WG3D.dish(host, kind, { onSlow: function () { host.className = "dish3d off"; } });
    if (!inst) { host.className = "dish3d off"; return; }
    wg3d.dish = inst;
  }
  load3D(attempt);
}
document.addEventListener("DOMContentLoaded", function () {
  if (document.getElementById("plate3d")) { watchPlate(); }
});
