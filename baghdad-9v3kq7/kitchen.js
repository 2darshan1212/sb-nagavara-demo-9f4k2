/* The kitchen screen. Orders placed on this phone appear here, newest first.
   Sample orders fill it out until the first real one arrives. */

var STATUS_FLOW = ["new", "cooking", "out", "done"];
var STATUS_WORD = { new: "New", cooking: "Cooking", out: "Out for delivery", done: "Delivered" };
var lastSeen = null;

function allOrders() {
  var real = getOrders();
  var samples = CONFIG.sampleOrders.map(function (o) {
    var copy = JSON.parse(JSON.stringify(o));
    copy.sample = true;
    return copy;
  });
  return real.concat(samples);
}

function renderKitchen() {
  var host = document.getElementById("orders");
  if (!host) return;
  var list = allOrders();
  var open = 0, cooking = 0, money = 0;
  var h = "";
  for (var i = 0; i < list.length; i++) {
    var o = list[i];
    if (o.status === "new") open++;
    if (o.status === "cooking") cooking++;
    if (o.status !== "done") money += o.total;
    var items = "";
    for (var k = 0; k < o.items.length; k++) items += '<li><span>' + o.items[k].q + " &times; " + esc(o.items[k].n) + '</span><span>' + fmt(o.items[k].p * o.items[k].q) + '</span></li>';
    var next = STATUS_FLOW[Math.min(STATUS_FLOW.indexOf(o.status) + 1, 3)];
    h += '<div class="order ' + esc(o.status) + '">'
      + '<div class="top"><span class="id">' + esc(o.id) + '</span><span class="pill-state">' + esc(STATUS_WORD[o.status] || o.status) + '</span></div>'
      + '<p class="meta">' + esc(o.at) + " &middot; " + esc(o.name) + " &middot; " + esc(o.area || "pickup") + " &middot; " + esc(o.phone) + (o.sample ? ' &middot; example order' : "") + '</p>'
      + '<ul>' + items + '</ul>'
      + '<p class="meta" style="margin:0"><strong>' + fmt(o.total) + '</strong> with GST' + (o.note ? " &middot; note: " + esc(o.note) : "") + '</p>'
      + (o.sample ? "" : '<div class="acts"><button class="btn btn-soft btn-sm" type="button" data-adv="' + esc(o.id) + '">Mark ' + esc(STATUS_WORD[next]) + '</button>'
        + '<a class="btn btn-ghost btn-sm" href="tel:+91' + esc(o.phone) + '">Call</a></div>')
      + '</div>';
  }
  host.innerHTML = h || '<p class="small muted">No orders yet.</p>';
  var s1 = document.getElementById("sNew"), s2 = document.getElementById("sCooking"), s3 = document.getElementById("sValue");
  if (s1) s1.textContent = open;
  if (s2) s2.textContent = cooking;
  if (s3) s3.textContent = fmt(money);
}

function advance(id) {
  var list = getOrders();
  for (var i = 0; i < list.length; i++) {
    if (list[i].id === id) {
      var n = STATUS_FLOW[Math.min(STATUS_FLOW.indexOf(list[i].status) + 1, 3)];
      list[i].status = n;
    }
  }
  store(ORDER_KEY, list);
  renderKitchen();
}

/* A soft chime when a new order lands, so the screen is worth leaving open. */
function chime() {
  try {
    var Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    var ctx = new Ctx();
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.type = "sine"; o.frequency.value = 740;
    g.gain.value = 0.06;
    o.connect(g); g.connect(ctx.destination);
    o.start();
    setTimeout(function () { o.stop(); ctx.close(); }, 220);
  } catch (e) {}
}

document.addEventListener("DOMContentLoaded", function () {
  renderKitchen();
  lastSeen = getOrders().length;
  var host = document.getElementById("orders");
  if (host) host.addEventListener("click", function (e) {
    var b = e.target.closest("[data-adv]");
    if (b) advance(b.getAttribute("data-adv"));
  });
  setInterval(function () {
    var n = getOrders().length;
    if (n !== lastSeen) { lastSeen = n; chime(); renderKitchen(); }
  }, 2500);
  window.addEventListener("storage", renderKitchen);
});
