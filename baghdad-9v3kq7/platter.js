/* The family platter builder: pick a headcount, pick the dishes, watch the
   plate fill and the price add up. */

var platter = { size: 4, pick: {} };

function platterFeeds() {
  var n = 0;
  for (var id in platter.pick) {
    var d = dishById(id);
    if (!d) continue;
    if (d.c === "salads" || d.c === "bread" || d.c === "drinks") continue;
    n += d.f * platter.pick[id];
  }
  return n;
}
function platterTotal() {
  var t = 0;
  for (var id in platter.pick) {
    var d = dishById(id);
    if (d) t += d.p * platter.pick[id];
  }
  return t;
}

function renderSizes() {
  var host = document.getElementById("platterSizes");
  if (!host) return;
  var h = "";
  for (var i = 0; i < CONFIG.platter.sizes.length; i++) {
    var s = CONFIG.platter.sizes[i];
    h += '<button type="button" data-size="' + s + '" class="' + (s === platter.size ? "on" : "") + '">' + s + '</button>';
  }
  host.innerHTML = h;
  host.addEventListener("click", function (e) {
    var b = e.target.closest("[data-size]");
    if (!b) return;
    platter.size = Number(b.getAttribute("data-size"));
    var all = host.querySelectorAll("button");
    for (var i = 0; i < all.length; i++) all[i].className = all[i] === b ? "on" : "";
    paintPlatter();
  });
}

function renderPlatterMenu() {
  var host = document.getElementById("platterMenu");
  if (!host) return;
  var out = "";
  for (var i = 0; i < CONFIG.categories.length; i++) {
    var cat = CONFIG.categories[i];
    var dishes = CONFIG.menu.filter(function (d) { return d.c === cat.id && d.c !== "rolls"; });
    if (!dishes.length) continue;
    out += '<h3 style="margin:22px 0 2px">' + esc(cat.name) + '</h3>';
    for (var k = 0; k < dishes.length; k++) {
      var d = dishes[k];
      out += '<div class="dish" style="padding:11px 0"><div class="info">'
        + '<span class="nm" style="font-size:15.5px">' + esc(d.n) + '</span>'
        + '<span class="pr" style="font-size:17px">' + fmt(d.p) + '</span>'
        + '<span class="tiny" style="display:block;margin-top:2px">Feeds ' + d.f + '</span>'
        + '</div><div class="add" data-pslot="' + esc(d.i) + '"></div></div>';
    }
  }
  host.innerHTML = out;
  host.addEventListener("click", function (e) {
    var plus = e.target.closest("[data-pplus]");
    var minus = e.target.closest("[data-pminus]");
    if (plus) { var id = plus.getAttribute("data-pplus"); platter.pick[id] = (platter.pick[id] || 0) + 1; }
    if (minus) { var id2 = minus.getAttribute("data-pminus"); platter.pick[id2] = Math.max(0, (platter.pick[id2] || 0) - 1); if (!platter.pick[id2]) delete platter.pick[id2]; }
    if (plus || minus) paintPlatter();
  });
}

function paintPlatterSlots() {
  var slots = document.querySelectorAll("[data-pslot]");
  for (var i = 0; i < slots.length; i++) {
    var id = slots[i].getAttribute("data-pslot");
    var q = platter.pick[id] || 0;
    slots[i].innerHTML = q
      ? '<div class="qty"><button type="button" data-pminus="' + esc(id) + '" aria-label="One less">&minus;</button><span class="n">' + q + '</span><button type="button" data-pplus="' + esc(id) + '" aria-label="One more">+</button></div>'
      : '<button class="btn btn-soft btn-sm" type="button" data-pplus="' + esc(id) + '">Add</button>';
  }
}

/* The plate itself: one mark per plate on the table, arranged around a dish. */
function paintPlateArt() {
  var host = document.getElementById("plateArt");
  if (!host) return;
  var marks = [], total = 0, i, id;
  for (id in platter.pick) total += platter.pick[id];
  var angle = -Math.PI / 2;
  for (id in platter.pick) {
    var d = dishById(id);
    for (i = 0; i < platter.pick[id]; i++) {
      var ring = marks.length < 7 ? 44 : 62;
      marks.push('<circle cx="' + (100 + Math.cos(angle) * ring).toFixed(1) + '" cy="' + (78 + Math.sin(angle) * ring * 0.62).toFixed(1) + '" r="' + (d && d.c === "drinks" ? 6 : 8) + '" fill="' + (d && d.veg ? "#6b8f57" : "#b4521f") + '" opacity=".85"/>');
      angle += 0.9;
    }
  }
  host.innerHTML = '<svg viewBox="0 0 200 140" aria-hidden="true" focusable="false">'
    + '<ellipse cx="100" cy="80" rx="82" ry="34" fill="#e9d3aa"/>'
    + '<ellipse cx="100" cy="80" rx="70" ry="27" fill="#fffdf8" stroke="#2b1220" stroke-opacity=".2" stroke-width="1.5"/>'
    + '<path d="M72 84c0-13 12-21 28-21s28 8 28 21" fill="none" stroke="#2b1220" stroke-opacity=".18" stroke-width="1.5"/>'
    + marks.join("")
    + (total ? "" : '<text x="100" y="84" text-anchor="middle" font-size="12" fill="#7d6670">empty plate</text>')
    + '</svg>';
}

function paintPlatter() {
  paintPlatterSlots();
  paintPlateArt();
  if (window.Platter3D && Platter3D.alive()) {
    Platter3D.sync(platter.pick);
    var art = document.getElementById("plateArt");
    if (art) art.style.display = "none";
    var hint = document.getElementById("stageHint");
    if (hint) hint.textContent = platterFeeds() ? "Drag to turn it, pinch to zoom" : "Add a plate and it lands on the tray";
  }
  var feeds = platterFeeds(), size = platter.size, total = platterTotal();
  var bar = document.getElementById("fillBar");
  if (bar) bar.style.width = Math.min(100, Math.round((feeds / size) * 100)) + "%";
  var word = document.getElementById("fillWord");
  if (word) {
    if (!feeds) word.textContent = "An empty plate. Start with a mandi or a grill plate.";
    else if (feeds < size) word.textContent = "Feeds about " + feeds + " of " + size + ". Room for " + (size - feeds) + " more.";
    else if (feeds === size) word.textContent = "Feeds " + size + ". That is the table covered.";
    else word.textContent = "Feeds about " + feeds + " for " + size + " people. That is one plate extra, which is fine.";
  }
  var price = document.getElementById("platterPrice");
  if (price) price.textContent = fmt(total);
  var head = document.getElementById("platterHead");
  if (head) head.textContent = total ? fmt(Math.round(total / size)) + " a head" : "";
  var send = document.getElementById("platterSend");
  if (send) send.disabled = !feeds;
  var count = document.getElementById("platterCount");
  if (count) count.textContent = feeds ? feeds + " fed" : "nothing picked";
  var chips = document.getElementById("plateItems");
  if (chips) {
    var h = "";
    for (var id2 in platter.pick) {
      var dd = dishById(id2);
      if (dd) h += '<span class="chip">' + platter.pick[id2] + " &times; " + esc(dd.n) + ' <button type="button" data-chipdel="' + esc(id2) + '" aria-label="Remove">&times;</button></span>';
    }
    chips.innerHTML = h;
  }
}

function platterToCart() {
  var c = {};
  for (var id in platter.pick) if (platter.pick[id]) c[id] = platter.pick[id];
  if (!Object.keys(c).length) return;
  setCart(c);
  store("lb_platter", { size: platter.size, at: nowLabel() });
  location.href = "menu.html#cart";
}

document.addEventListener("DOMContentLoaded", function () {
  var stage = document.getElementById("platter3d");
  if (stage && window.Platter3D) Platter3D.start(stage);
  renderSizes();
  renderPlatterMenu();
  var preset = document.getElementById("platterPreset");
  if (preset) preset.addEventListener("click", function () {
    var p = CONFIG.platter.presets[platter.size] || CONFIG.platter.presets[4];
    platter.pick = {};
    for (var i = 0; i < p.length; i++) platter.pick[p[i]] = 1;
    paintPlatter();
  });
  var send = document.getElementById("platterSend");
  if (send) send.addEventListener("click", platterToCart);
  var chips = document.getElementById("plateItems");
  if (chips) chips.addEventListener("click", function (e) {
    var b = e.target.closest("[data-chipdel]");
    if (!b) return;
    delete platter.pick[b.getAttribute("data-chipdel")];
    paintPlatter();
  });
  paintPlatter();
});
