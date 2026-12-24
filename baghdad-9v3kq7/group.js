/* Little Baghdad - the shared group order.
   No server, so the order travels inside the link itself: everyone's name and
   dishes are encoded in the address. Each person opens the link, adds their
   own plates, then sends the updated link back to the group. The page says
   that plainly; it never pretends to be live sync. */

var GKEY = "lb_group";
var group = { host: "", people: [] };
var me = "";

/* ---------- the link ---------- */
function enc(state) {
  var json = JSON.stringify(state);
  return btoa(unescape(encodeURIComponent(json))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function dec(str) {
  try {
    var s = str.replace(/-/g, "+").replace(/_/g, "/");
    while (s.length % 4) s += "=";
    return JSON.parse(decodeURIComponent(escape(atob(s))));
  } catch (e) { return null; }
}
function groupLink() {
  return location.origin + location.pathname + "#g=" + enc({ host: group.host, people: group.people, at: Date.now() });
}
function readHash() {
  var m = /#g=([^&]+)/.exec(location.hash || "");
  if (!m) return null;
  var s = dec(m[1]);
  if (!s || !Array.isArray(s.people)) return null;
  return s;
}

/* ---------- state helpers ---------- */
function person(name) {
  for (var i = 0; i < group.people.length; i++) if (group.people[i].n === name) return group.people[i];
  return null;
}
function addPerson(name) {
  var p = person(name);
  if (!p) { p = { n: name, items: {} }; group.people.push(p); }
  return p;
}
function addMine(id, by) {
  var p = person(me);
  if (!p) return;
  p.items[id] = Math.max(0, (p.items[id] || 0) + by);
  if (!p.items[id]) delete p.items[id];
}
function totals() {
  var grand = 0, heads = 0, counts = {};
  for (var i = 0; i < group.people.length; i++) {
    var p = group.people[i], has = 0;
    for (var id in p.items) {
      var d = dishById(id);
      if (!d) continue;
      grand += d.p * p.items[id];
      counts[id] = (counts[id] || 0) + p.items[id];
      has += p.items[id];
    }
    if (has) heads++;
  }
  return { grand: grand, heads: heads, counts: counts };
}

/* ---------- rendering ---------- */
function renderPeople() {
  var host = document.getElementById("groupPeople");
  if (!host) return;
  if (!group.people.length) {
    host.innerHTML = '<p class="small muted" style="margin:0">Nobody at the table yet. Put your name in first, then send the link to the others.</p>';
    return;
  }
  var h = "";
  for (var i = 0; i < group.people.length; i++) {
    var p = group.people[i], sub = 0, lines = [];
    for (var id in p.items) {
      var d = dishById(id);
      if (!d) continue;
      sub += d.p * p.items[id];
      lines.push(p.items[id] + " x " + d.n);
    }
    h += '<div class="cart-line"><span><strong>' + esc(p.n) + (p.n === me ? " (you)" : "") + '</strong><br><span class="q">' + (lines.length ? esc(lines.join(", ")) : "nothing yet") + '</span></span><span>' + (sub ? fmt(sub) : "&ndash;") + '</span></div>';
  }
  host.innerHTML = h;
}

function renderMine() {
  var host = document.getElementById("myPlate");
  if (!host) return;
  var p = person(me);
  if (!p) { host.innerHTML = '<p class="small muted" style="margin:0">Add your name above and the dishes you pick land under it.</p>'; return; }
  var ids = Object.keys(p.items);
  if (!ids.length) { host.innerHTML = '<p class="small muted" style="margin:0">Nothing on your plate yet. Add from the list below.</p>'; return; }
  var h = "";
  for (var i = 0; i < ids.length; i++) {
    var d = dishById(ids[i]);
    if (!d) continue;
    h += '<div class="dish" style="padding:10px 0"><div class="info"><span class="nm" style="font-size:15.5px">' + esc(d.n) + '</span><span class="pr" style="font-size:17px">' + fmt(d.p * p.items[ids[i]]) + '</span></div>'
      + '<div class="add"><div class="qty"><button type="button" data-gminus="' + esc(ids[i]) + '" aria-label="One less">&minus;</button><span class="n">' + p.items[ids[i]] + '</span><button type="button" data-gplus="' + esc(ids[i]) + '" aria-label="One more">+</button></div></div></div>';
  }
  host.innerHTML = h;
}

function renderPicker() {
  var host = document.getElementById("groupPicker");
  if (!host) return;
  var h = "";
  for (var i = 0; i < CONFIG.categories.length; i++) {
    var cat = CONFIG.categories[i];
    var dishes = CONFIG.menu.filter(function (d) { return d.c === cat.id; });
    if (!dishes.length) continue;
    h += '<h3 style="margin:20px 0 2px">' + esc(cat.name) + '</h3>';
    for (var k = 0; k < dishes.length; k++) {
      var d = dishes[k];
      h += '<div class="dish" style="padding:9px 0"><div class="info"><span class="nm" style="font-size:15px">' + esc(d.n) + '</span><span class="pr" style="font-size:16px">' + fmt(d.p) + '</span></div>'
        + '<div class="add"><button class="btn btn-soft btn-sm" type="button" data-gadd="' + esc(d.i) + '">Add</button></div></div>';
    }
  }
  host.innerHTML = h;
}

function renderTotals() {
  var t = totals();
  var bar = document.getElementById("groupBar");
  if (bar) {
    bar.classList.toggle("on", t.grand > 0);
    bar.querySelector(".t").textContent = t.heads + (t.heads === 1 ? " person" : " people") + ", " + (function () { var n = 0; for (var k in t.counts) n += t.counts[k]; return n; })() + " plates";
    bar.querySelector(".v").textContent = fmt(t.grand);
  }
  var sum = document.getElementById("groupSum");
  if (sum) {
    var gst = Math.round(t.grand * 0.05);
    sum.innerHTML = '<div class="total-row"><span>Subtotal</span><span>' + fmt(t.grand) + '</span></div>'
      + '<div class="total-row"><span class="small muted">GST 5% (example)</span><span>' + fmt(gst) + '</span></div>'
      + '<div class="total-row big"><span>Total</span><span>' + fmt(t.grand + gst) + '</span></div>'
      + (t.heads ? '<p class="tiny" style="margin:6px 0 0">' + fmt(Math.round((t.grand + gst) / t.heads)) + ' a head across ' + t.heads + (t.heads === 1 ? " person." : " people.") + '</p>' : "");
  }
  var send = document.getElementById("groupSend");
  if (send) send.disabled = t.grand === 0;
  var head = document.getElementById("groupHead");
  if (head) head.textContent = t.heads + (t.heads === 1 ? " person" : " people");
  var upd = document.getElementById("groupUpdate");
  if (upd) upd.disabled = t.grand === 0;
}

function paint() { renderPeople(); renderMine(); renderTotals(); }

/* ---------- the link panel ---------- */
function showLink(keepUrl) {
  var box = document.getElementById("linkBox");
  var url = groupLink();
  if (!keepUrl) { try { history.replaceState(null, "", url); } catch (e) {} }
  if (!box) return;
  box.classList.remove("hide");
  box.innerHTML = '<label for="linkField" style="margin-top:0">This is the link. Send it to the group.</label>'
    + '<input id="linkField" type="text" readonly value="' + esc(url) + '">'
    + '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">'
    + '<button class="btn btn-soft btn-sm" type="button" id="copyLink">Copy the link</button>'
    + '<a class="btn btn-primary btn-sm" id="waShare" target="_blank" rel="noopener" href="https://wa.me/?text=' + encodeURIComponent("Our Little Baghdad order: " + url + " - open it, add your dishes, then send the new link back.") + '">Send it on WhatsApp</a>'
    + '</div>'
    + '<p class="tiny" style="margin:10px 0 0">Everyone opens this same link, adds their own plates, and sends the new link back. The link carries the order; it is not live sync.</p>';
  var copy = document.getElementById("copyLink");
  if (copy) copy.addEventListener("click", function () {
    var f = document.getElementById("linkField");
    f.select();
    var done = function () { copy.textContent = "Copied"; setTimeout(function () { copy.textContent = "Copy the link"; }, 1800); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(f.value).then(done, function () { try { document.execCommand("copy"); done(); } catch (e) {} });
    else { try { document.execCommand("copy"); done(); } catch (e) {} }
  });
}

/* ---------- sending to the kitchen ---------- */
function groupText(order) {
  var lines = ["Group order " + order.id + " - " + CONFIG.shop.name + " (from the website)", order.heads + " people", ""];
  for (var i = 0; i < group.people.length; i++) {
    var p = group.people[i], any = false, block = [];
    for (var id in p.items) {
      var d = dishById(id);
      if (!d) continue;
      any = true;
      block.push("  " + p.items[id] + " x " + d.n + " = " + fmt(d.p * p.items[id]));
    }
    if (any) { lines.push(p.n); lines = lines.concat(block); }
  }
  lines.push("");
  lines.push("Subtotal: " + fmt(order.subtotal));
  lines.push("GST 5% (example): " + fmt(order.gst));
  lines.push("Total: " + fmt(order.total));
  lines.push("");
  lines.push("Name: " + order.name);
  lines.push("Phone: " + order.phone);
  if (order.area) lines.push("Deliver to: " + order.area);
  if (order.note) lines.push("Note: " + order.note);
  lines.push("Placed: " + order.at);
  return lines.join("\n");
}

function wireSend() {
  var form = document.getElementById("groupForm");
  if (!form) return;
  var areaSel = document.getElementById("groupArea");
  var opts = '<option value="">Choose your area</option>';
  for (var i = 0; i < CONFIG.areas.length; i++) opts += '<option value="' + esc(CONFIG.areas[i].id) + '">' + esc(CONFIG.areas[i].name) + '</option>';
  areaSel.innerHTML = opts;
  var saved = store(AREA_KEY);
  if (saved) areaSel.value = saved;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var msg = document.getElementById("groupMsg");
    var name = document.getElementById("groupName");
    var phone = document.getElementById("groupPhone");
    var note = document.getElementById("groupNote");
    var t = totals();
    if (!t.grand) { msg.textContent = "Add at least one plate first."; return; }
    var bad = false;
    msg.className = "formmsg";
    if (name.value.trim().length < 2) { name.className = "bad"; bad = true; } else name.className = "";
    var p = phone.value.replace(/[^0-9]/g, "").replace(/^91/, "");
    if (!/^[6-9][0-9]{9}$/.test(p)) { phone.className = "bad"; bad = true; } else phone.className = "";
    if (bad) { msg.textContent = "Add the name and mobile number the kitchen should call."; return; }

    var items = [], subtotal = 0;
    for (var id in t.counts) {
      var d = dishById(id);
      if (!d) continue;
      subtotal += d.p * t.counts[id];
      items.push({ id: id, n: d.n, q: t.counts[id], p: d.p });
    }
    var gst = Math.round(subtotal * 0.05);
    var a = areaById(areaSel.value);
    var order = {
      id: nextOrderNo(), items: items, subtotal: subtotal, gst: gst, total: subtotal + gst,
      name: name.value.trim(), phone: p, area: a ? a.name : "",
      note: (note.value.trim() ? note.value.trim() + " · " : "") + "Group order, " + t.heads + (t.heads === 1 ? " person" : " people"),
      at: nowLabel(), status: "new", group: true, heads: t.heads
    };
    saveOrder(order);
    var url = waLink(groupText(order));
    window.open(url, "_blank");
    var done = document.getElementById("groupDone");
    done.classList.remove("hide");
    done.innerHTML = '<p class="eyebrow">Group order placed</p><h2 style="margin-bottom:6px">' + esc(order.id) + '</h2>'
      + '<p class="small muted">' + esc(order.at) + " &middot; " + t.heads + (t.heads === 1 ? " person" : " people") + " &middot; " + fmt(order.total) + ' with GST</p>'
      + '<p class="small">The whole table is written into one WhatsApp message, each person against their own plates.</p>'
      + '<a class="btn btn-primary btn-block" href="' + esc(url) + '" target="_blank" rel="noopener">Open WhatsApp with ' + esc(order.id) + '</a>'
      + '<a class="btn btn-ghost btn-block" style="margin-top:10px" href="kitchen.html">See it on the kitchen screen</a>';
    done.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

/* ---------- boot ---------- */
document.addEventListener("DOMContentLoaded", function () {
  var fromLink = readHash();
  var saved = store(GKEY);
  if (fromLink) {
    group.host = fromLink.host || "";
    group.people = fromLink.people.filter(function (p) { return p && p.n; });
    var mineSaved = saved && saved.me;
    if (mineSaved && person(mineSaved)) me = mineSaved;
  } else if (saved && saved.people) {
    group.host = saved.host || "";
    group.people = saved.people;
    me = saved.me || "";
  }

  renderPicker();
  wireSend();

  var join = document.getElementById("joinForm");
  join.addEventListener("submit", function (e) {
    e.preventDefault();
    var f = document.getElementById("joinName");
    var n = f.value.trim();
    if (n.length < 2) { document.getElementById("joinMsg").textContent = "A name the kitchen can read, please."; return; }
    me = n;
    addPerson(n);
    if (!group.host) group.host = n;
    store(GKEY, { host: group.host, people: group.people, me: me });
    document.getElementById("joinCard").classList.add("hide");
    document.getElementById("groupBody").classList.remove("hide");
    paint();
    showLink();
  });

  document.getElementById("groupBody").addEventListener("click", function (e) {
    var add = e.target.closest("[data-gadd]");
    var plus = e.target.closest("[data-gplus]");
    var minus = e.target.closest("[data-gminus]");
    if (add) { addMine(add.getAttribute("data-gadd"), 1); }
    else if (plus) { addMine(plus.getAttribute("data-gplus"), 1); }
    else if (minus) { addMine(minus.getAttribute("data-gminus"), -1); }
    else return;
    store(GKEY, { host: group.host, people: group.people, me: me });
    paint();
  });

  document.getElementById("groupUpdate").addEventListener("click", function () { showLink(); });
  window.addEventListener("hashchange", function () {
    var s = readHash();
    if (!s) return;
    group.host = s.host || group.host;
    group.people = s.people.filter(function (p) { return p && p.n; });
    if (me && !person(me)) me = "";
    if (me) { document.getElementById("joinCard").classList.add("hide"); document.getElementById("groupBody").classList.remove("hide"); }
    paint();
    showLink(true);
  });

  if (me) {
    document.getElementById("joinCard").classList.add("hide");
    document.getElementById("groupBody").classList.remove("hide");
  }
  paint();
  if (fromLink) showLink();
});
