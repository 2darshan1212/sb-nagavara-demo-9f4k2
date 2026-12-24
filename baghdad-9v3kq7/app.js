/* Little Baghdad - shared behaviour for every page. Reads CONFIG.
   Cart, orders, the WhatsApp message, the line drawings and the assistant
   all live here so each page only holds its own markup. */

var CART_KEY = "lb_cart";
var ORDER_KEY = "lb_orders";
var LAST_KEY = "lb_last";
var AREA_KEY = "lb_area";
var SEQ_KEY = "lb_seq";
var KEY_STORE = "lb_key";

/* ---------- small helpers ---------- */
function esc(s) {
  return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function fmt(n) {
  n = Math.round(Number(n) || 0);
  var s = String(n), out = "", c = 0;
  for (var i = s.length - 1; i >= 0; i--) { out = s[i] + out; c++; if (c % 3 === 0 && i > 0) out = "," + out; }
  return "\u20b9" + out;
}
function store(k, v) {
  try {
    if (v === undefined) { var raw = localStorage.getItem(k); return raw ? JSON.parse(raw) : null; }
    localStorage.setItem(k, JSON.stringify(v));
  } catch (e) {}
  return null;
}
function dishById(id) {
  for (var i = 0; i < CONFIG.menu.length; i++) if (CONFIG.menu[i].i === id) return CONFIG.menu[i];
  return null;
}
function catName(id) {
  for (var i = 0; i < CONFIG.categories.length; i++) if (CONFIG.categories[i].id === id) return CONFIG.categories[i].name;
  return "";
}
function areaById(id) {
  for (var i = 0; i < CONFIG.areas.length; i++) if (CONFIG.areas[i].id === id) return CONFIG.areas[i];
  return null;
}

/* ---------- the line drawings, one stroke and one colour ---------- */
function art(kind, cls) {
  var open = '<svg class="' + (cls || "art") + '" viewBox="0 0 200 140" aria-hidden="true" focusable="false">';
  var body = "";
  if (kind === "mandi") {
    body = '<ellipse class="soft" cx="100" cy="98" rx="72" ry="24"/>'
      + '<ellipse cx="100" cy="98" rx="72" ry="24"/>'
      + '<ellipse cx="100" cy="96" rx="56" ry="16"/>'
      + '<path d="M64 94c0-22 16-34 36-34s36 12 36 34"/>'
      + '<path d="M76 80c7-6 15-9 24-9"/><path d="M92 86c6-4 12-6 18-6"/>'
      + '<circle cx="146" cy="92" r="9"/><path d="M146 83v18"/>'
      + '<path d="M40 104c14 6 34 9 54 9"/>'
  } else if (kind === "shawarma") {
    body = '<path class="soft" d="M62 34c26-10 58-8 78 4-6 34-14 62-24 84-22 6-42 4-58-6 4-28 4-54 4-82z"/>'
      + '<path d="M62 34c26-10 58-8 78 4-6 34-14 62-24 84-22 6-42 4-58-6 4-28 4-54 4-82z"/>'
      + '<path d="M66 46c24-8 50-6 70 4"/><path d="M70 62c22-6 44-4 62 4"/><path d="M72 78c18-4 36-2 52 4"/>'
      + '<path d="M78 96c12-2 24 0 34 4"/>';
  } else if (kind === "skewer") {
    body = '<path class="soft" d="M40 78c18-22 44-30 66-24 20 6 34 18 44 30-20 10-56 14-84 6z"/>'
      + '<path d="M30 100 168 44"/><path d="M52 86c4-8 12-12 20-12"/>'
      + '<circle cx="80" cy="76" r="11"/><circle cx="106" cy="66" r="11"/><circle cx="132" cy="56" r="11"/>'
      + '<path d="M70 100c14 6 34 8 52 2"/>';
  } else if (kind === "platter") {
    body = '<ellipse class="soft" cx="100" cy="84" rx="76" ry="30"/>'
      + '<ellipse cx="100" cy="84" rx="76" ry="30"/>'
      + '<ellipse cx="100" cy="84" rx="54" ry="19"/>'
      + '<path d="M74 80c0-14 11-22 26-22s26 8 26 22"/>'
      + '<circle cx="60" cy="88" r="7"/><circle cx="132" cy="76" r="7"/><circle cx="118" cy="92" r="6"/>'
      + '<path d="M38 92c10 5 24 8 38 8"/>'
  } else if (kind === "kuboos") {
    body = '<ellipse class="soft" cx="100" cy="92" rx="52" ry="18"/>'
      + '<ellipse cx="100" cy="84" rx="50" ry="20"/><ellipse cx="100" cy="74" rx="46" ry="18"/><ellipse cx="100" cy="64" rx="40" ry="15"/>'
      + '<path d="M62 64c8-6 18-9 38-9s30 3 38 9"/>';
  } else if (kind === "tea") {
    body = '<path class="soft" d="M62 66h56v22c0 12-10 20-28 20s-28-8-28-20z"/>'
      + '<path d="M62 66h56v22c0 12-10 20-28 20s-28-8-28-20z"/>'
      + '<path d="M118 72c14 0 18 18 4 22"/><path d="M76 56c0-8 8-8 8-16"/><path d="M96 56c0-8 8-8 8-16"/>'
      + '<path d="M52 116h76"/>';
  } else if (kind === "scooter") {
    body = '<path class="soft" d="M56 92h88v14H56z"/>'
      + '<circle cx="58" cy="104" r="14"/><circle cx="144" cy="104" r="14"/>'
      + '<path d="M58 104h30l14-34h20"/><path d="M118 60h18l10 44"/>'
      + '<path d="M70 76h26"/><path d="M100 52h14"/>';
  } else {
    body = '<circle class="soft" cx="100" cy="76" r="46"/><circle cx="100" cy="76" r="46"/><path d="M100 40v72M64 76h72"/>';
  }
  return open + body + "</svg>";
}

/* ---------- navigation ---------- */
function wireNav() {
  var here = location.pathname.split("/").pop() || "index.html";
  var links = document.querySelectorAll(".nav a");
  for (var i = 0; i < links.length; i++) {
    var href = links[i].getAttribute("href") || "";
    if (href === here) links[i].className = "on";
  }
  var btn = document.querySelector(".menu-btn");
  var nav = document.querySelector(".nav");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.textContent = open ? "Close" : "Menu";
    });
  }
}

/* ---------- cart ---------- */
function getCart() {
  var c = store(CART_KEY);
  if (!c || typeof c !== "object") return {};
  var out = {};
  for (var k in c) if (c[k] > 0 && dishById(k)) out[k] = c[k];
  return out;
}
function setCart(c) { store(CART_KEY, c); }
function cartCount() { var c = getCart(), n = 0; for (var k in c) n += c[k]; return n; }
function cartTotal() {
  var c = getCart(), t = 0;
  for (var k in c) { var d = dishById(k); if (d) t += d.p * c[k]; }
  return t;
}
function addToCart(id, by) {
  var c = getCart();
  c[id] = Math.max(0, (c[id] || 0) + (by || 1));
  if (!c[id]) delete c[id];
  setCart(c);
  return c[id] || 0;
}
function cartLines() {
  var c = getCart(), out = [];
  for (var k in c) { var d = dishById(k); if (d) out.push({ d: d, q: c[k] }); }
  return out;
}

/* ---------- orders ---------- */
function getOrders() { var o = store(ORDER_KEY); return Array.isArray(o) ? o : []; }
function saveOrder(o) {
  var list = getOrders();
  list.unshift(o);
  store(ORDER_KEY, list.slice(0, 40));
  store(LAST_KEY, { id: o.id, items: o.items, total: o.total, at: o.at });
}
function nextOrderNo() {
  var n = store(SEQ_KEY) || 1043;
  store(SEQ_KEY, n + 1);
  return "LB-" + n;
}
function nowLabel() {
  return new Date().toLocaleString("en-IN", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
}

/* ---------- the WhatsApp message ---------- */
function waLink(text) {
  return "https://wa.me/" + CONFIG.shop.phoneRaw + "?text=" + encodeURIComponent(text);
}
function orderText(o) {
  var lines = ["Order " + o.id + " - " + CONFIG.shop.name + " (from the website)", ""];
  for (var i = 0; i < o.items.length; i++) lines.push(o.items[i].q + " x " + o.items[i].n + " = " + fmt(o.items[i].p * o.items[i].q));
  lines.push("");
  lines.push("Subtotal: " + fmt(o.subtotal));
  lines.push("GST 5% (example): " + fmt(o.gst));
  lines.push("Total: " + fmt(o.total));
  lines.push("");
  lines.push("Name: " + o.name);
  lines.push("Phone: " + o.phone);
  if (o.area) lines.push("Deliver to: " + o.area);
  if (o.note) lines.push("Note: " + o.note);
  lines.push("Placed: " + o.at);
  return lines.join("\n");
}

/* ---------- last order ---------- */
function lastOrder() {
  var l = store(LAST_KEY);
  if (!l || !l.items || !l.items.length) return null;
  var items = [], ok = true;
  for (var i = 0; i < l.items.length; i++) {
    var d = dishById(l.items[i].id);
    if (!d) { ok = false; break; }
    items.push({ d: d, q: l.items[i].q });
  }
  if (!ok || !items.length) return null;
  return { id: l.id, at: l.at, items: items, total: l.total };
}
function repeatLast() {
  var l = lastOrder();
  if (!l) return false;
  var c = {};
  for (var i = 0; i < l.items.length; i++) c[l.items[i].d.i] = l.items[i].q;
  setCart(c);
  location.href = "menu.html#cart";
  return true;
}

/* ---------- the assistant: no key needed ---------- */
var chatLang = "en";
function facts() { return CONFIG.facts[chatLang] || CONFIG.facts.en; }

function norm(s) {
  return String(s || "").toLowerCase().replace(/[^a-z0-9\u0900-\u097f\u0c80-\u0cff ]+/g, " ").replace(/\s+/g, " ").trim();
}
function findDishes(q) {
  var n = norm(q), words = n.split(" ").filter(function (w) { return w.length > 2; });
  var hits = [];
  for (var i = 0; i < CONFIG.menu.length; i++) {
    var d = CONFIG.menu[i], dn = norm(d.n), score = 0;
    if (n && dn.indexOf(n) > -1) score = 10 + n.length;
    for (var w = 0; w < words.length; w++) if (dn.indexOf(words[w]) > -1) score += 2;
    if (score > 0) hits.push({ d: d, s: score });
  }
  hits.sort(function (a, b) { return b.s - a.s; });
  return hits.slice(0, 3);
}
function has(q, list) {
  for (var i = 0; i < list.length; i++) if (q.indexOf(list[i]) > -1) return true;
  return false;
}
function localAnswer(text) {
  var f = facts(), q = norm(text);
  var hits = findDishes(q);
  if (hits.length && hits[0].s >= 6) {
    var d = hits[0].d;
    var line = d.n + " is " + fmt(d.p) + ".";
    if (d.note) line += " " + d.note;
    if (d.spicy) line += " It is one of the hot ones.";
    if (d.veg) line += " Vegetarian.";
    if (chatLang === "en") line += " Add it on the menu page and it goes on the order.";
    return line;
  }
  if (has(q, ["price", "rate", "cost", "how much", "kitna", "daam", "बेल", "दाम", "कीमत", "ಬೆಲೆ", "ಎಷ್ಟು"]) && hits.length) {
    return hits[0].d.n + " is " + fmt(hits[0].d.p) + ".";
  }
  if (has(q, ["time", "open", "close", "hour", "timing", "khula", "समय", "खुल", "ಸಮಯ", "ತೆರೆ"])) return f.timings;
  if (has(q, ["where", "address", "location", "reach", "direction", "kahan", "पता", "कहाँ", "ವಿಳಾಸ", "ಎಲ್ಲಿ"])) return f.where;
  if (has(q, ["phone", "call", "number", "contact", "फोन", "नंबर", "ನಂಬರ", "ಕರೆ"])) return f.phone;
  if (has(q, ["deliver", "delivery", "how long", "eta", "distance", "डिलीवरी", "ಡೆಲಿವರಿ"])) return f.delivery;
  if (has(q, ["order", "how do i", "send", "cart", "ऑर्डर", "ಆರ್ಡರ್"])) return f.order;
  if (has(q, ["commission", "zomato", "swiggy", "app", "cut", "कमीशन", "ಆಪ್"])) return f.money;
  if (has(q, ["platter", "family", "group", "party", "प्लेटर", "ಪ್ಲಾಟರ್"])) return f.platter;
  if (has(q, ["repeat", "last order", "usual", "again", "फिर", "ಮತ್ತೆ"])) return f.repeat;
  if (has(q, ["popular", "best", "famous", "recommend", "suggest", "must try", "अच्छा", "ಒಳ್ಳೆಯ"])) return f.popular;
  if (has(q, ["veg", "vegetarian", "no meat", "वेज", "सब्जी", "ಸಸ್ಯಾಹಾರ"])) return f.veg;
  if (has(q, ["spicy", "hot", "teekha", "तीखा", "ಖಾರ"])) return f.spicy;
  if (has(q, ["hi", "hello", "hey", "namaste", "नमस्ते", "ನಮಸ್ಕಾರ"]) && q.length < 14) return f.greeting;
  if (has(q, ["menu", "what do you have", "dishes", "मेन्यू", "ಮೆನು"])) return f.popular;
  return f.fallback;
}

function buildChat() {
  var fab = document.createElement("button");
  fab.className = "chat-fab";
  fab.type = "button";
  fab.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12a8 8 0 0 1-8 8H8l-5 3 1.5-5A8 8 0 1 1 21 12z"/></svg><span class="fab-label">Ask the kitchen</span>';

  var panel = document.createElement("div");
  panel.className = "chat-panel";
  panel.innerHTML =
    '<div class="chat-head"><div><strong>Ask Little Baghdad</strong><span>English, हिंदी, ಕನ್ನಡ &middot; answers from this menu</span></div>'
    + '<button class="btn btn-ghost btn-sm" type="button" id="chatClose" aria-label="Close">&times;</button></div>'
    + '<div class="chat-langs" id="chatLangs">'
    + '<button type="button" data-lang="en" class="on">English</button>'
    + '<button type="button" data-lang="hi">हिंदी</button>'
    + '<button type="button" data-lang="kn">ಕನ್ನಡ</button></div>'
    + '<div class="chat-body" id="chatBody"></div>'
    + '<div class="chat-quick" id="chatQuick"></div>'
    + '<form class="chat-foot" id="chatForm"><input id="chatInput" type="text" placeholder="Ask about a dish, price, delivery" autocomplete="off"><button type="submit" aria-label="Send">&#8593;</button></form>';

  document.body.appendChild(fab);
  document.body.appendChild(panel);

  var body = panel.querySelector("#chatBody");
  var input = panel.querySelector("#chatInput");

  function push(text, side) {
    var b = document.createElement("div");
    b.className = "bub " + side;
    b.textContent = text;
    body.appendChild(b);
    body.scrollTop = body.scrollHeight;
  }
  function quickChips() {
    var q = panel.querySelector("#chatQuick");
    var chips = chatLang === "en"
      ? ["What is popular?", "Delivery time?", "Vegetarian dishes", "How much is mandi chicken?"]
      : chatLang === "hi"
      ? ["सबसे अच्छा क्या है?", "डिलीवरी कितनी देर?", "वेज क्या है?", "मंडी चिकन कितने का?"]
      : ["ಯಾವುದು ಒಳ್ಳೆಯದು?", "ಡೆಲಿವರಿ ಎಷ್ಟು ಸಮಯ?", "ಸಸ್ಯಾಹಾರ ಏನು?", "ಮಂಡಿ ಚಿಕನ್ ಎಷ್ಟು?"];
    q.innerHTML = "";
    for (var i = 0; i < chips.length; i++) {
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = chips[i];
      b.addEventListener("click", function () { ask(this.textContent); });
      q.appendChild(b);
    }
  }
  function reset() {
    body.innerHTML = "";
    push(facts().greeting, "them");
    quickChips();
  }
  function ask(text) {
    if (!text) return;
    push(text, "me");
    input.value = "";
    var answer = localAnswer(text);
    setTimeout(function () { push(answer, "them"); }, 260);
  }
  fab.addEventListener("click", function () { panel.classList.add("on"); if (!body.children.length) reset(); input.focus(); });
  panel.querySelector("#chatClose").addEventListener("click", function () { panel.classList.remove("on"); });
  panel.querySelector("#chatLangs").addEventListener("click", function (e) {
    var b = e.target.closest("[data-lang]");
    if (!b) return;
    chatLang = b.getAttribute("data-lang");
    var all = panel.querySelectorAll("#chatLangs button");
    for (var i = 0; i < all.length; i++) all[i].className = all[i] === b ? "on" : "";
    reset();
  });
  panel.querySelector("#chatForm").addEventListener("submit", function (e) { e.preventDefault(); ask(input.value.trim()); });
}

/* ---------- boot ---------- */
document.addEventListener("DOMContentLoaded", function () {
  wireNav();
  buildChat();
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
});
