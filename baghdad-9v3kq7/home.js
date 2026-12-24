/* Home page: the two ratings, the commission argument, the delivery estimate,
   the regulars shortcut and the popular plates. */

function renderDuo() {
  var host = document.getElementById("duo");
  if (!host) return;
  var d = CONFIG.ratings.delivery, n = CONFIG.ratings.dining;
  host.innerHTML =
    '<div class="box delivery"><span class="score">' + esc(d.score) + '</span>'
    + '<span class="num">' + esc(d.count) + '</span>'
    + '<span class="lbl">' + esc(d.label) + '</span></div>'
    + '<div class="box"><span class="score">' + esc(n.score) + '</span>'
    + '<span class="num">' + esc(n.count) + '</span>'
    + '<span class="lbl">' + esc(n.label) + '</span></div>';
}

/* The commission math. Everything here is the guest's own number plus the
   public commission figure, labelled as an example. */
function renderMoney() {
  var value = document.getElementById("orderValue");
  var out = document.getElementById("moneyOut");
  var perDay = document.getElementById("perDay");
  if (!value || !out) return;
  var pct = CONFIG.ratings.commissionPct / 100;

  function paint() {
    var v = Number(value.value) || 600;
    var cut = Math.round(v * pct);
    var daily = Number(perDay ? perDay.value : 20) || 20;
    var monthCut = Math.round(cut * daily * 30);
    out.innerHTML =
      '<div class="money-row lose"><span class="k">Through the app, on a ' + fmt(v) + ' order</span><span class="v">' + fmt(cut) + ' gone</span></div>'
      + '<div class="money-row keep"><span class="k">On this page, same ' + fmt(v) + ' order</span><span class="v">' + fmt(v) + ' theirs</span></div>'
      + '<div class="money-row"><span class="k">' + daily + ' such orders a day, over a month</span><span class="v">' + fmt(monthCut) + '</span></div>'
      + '<p class="tiny" style="margin:12px 0 0;color:#c9b1b7">' + esc(CONFIG.ratings.commissionLine) + ' The order count is an example you set yourself, not their sales figure.</p>';
    var lbl = document.getElementById("sliderVal");
    if (lbl) lbl.textContent = fmt(v);
  }
  value.addEventListener("input", paint);
  if (perDay) perDay.addEventListener("input", paint);
  paint();
}

/* Delivery estimate before the order, from the area list. Times are examples. */
function renderEta() {
  var sel = document.getElementById("etaArea");
  var out = document.getElementById("etaOut");
  if (!sel || !out) return;
  var opts = '<option value="">Choose your area</option>';
  for (var i = 0; i < CONFIG.areas.length; i++) opts += '<option value="' + esc(CONFIG.areas[i].id) + '">' + esc(CONFIG.areas[i].name) + '</option>';
  sel.innerHTML = opts;
  var saved = store(AREA_KEY);
  if (saved) sel.value = saved;
  function paint() {
    var a = areaById(sel.value);
    if (!a) { out.innerHTML = '<p class="small muted" style="margin:10px 0 0">Pick the area and you will see about how long it takes.</p>'; return; }
    store(AREA_KEY, a.id);
    out.innerHTML = '<p style="margin:10px 0 4px"><strong>' + esc(a.name) + '</strong> &middot; about <strong>' + esc(a.eta) + '</strong></p>'
      + '<p class="tiny" style="margin:0">Example time, not a measured one. The kitchen confirms the real time on WhatsApp before it leaves.</p>'
      + '<a class="btn btn-soft btn-block" style="margin-top:12px" href="menu.html">Order to ' + esc(a.name) + '</a>';
  }
  sel.addEventListener("change", paint);
  paint();
}

/* Popular plates, straight from the menu file. */
function renderPopular() {
  var host = document.getElementById("popular");
  if (!host) return;
  var picks = CONFIG.menu.filter(function (d) { return d.pop; }).slice(0, 5);
  var h = "";
  for (var i = 0; i < picks.length; i++) {
    var d = picks[i];
    h += '<div class="dish"><div class="info"><span class="nm">' + esc(d.n) + '</span>'
      + '<span class="pr">' + fmt(d.p) + '</span>'
      + '<p class="note">' + esc(catName(d.c)) + (d.note ? " &middot; " + esc(d.note) : "") + '</p></div>'
      + '<div class="add"><button class="btn btn-soft btn-sm" type="button" data-add="' + esc(d.i) + '">Add</button></div></div>';
  }
  host.innerHTML = h;
  host.addEventListener("click", function (e) {
    var b = e.target.closest("[data-add]");
    if (!b) return;
    addToCart(b.getAttribute("data-add"), 1);
    var d = dishById(b.getAttribute("data-add"));
    toast((d ? d.n : "Item") + " added. " + cartCount() + " in your cart, " + fmt(cartTotal()) + ".");
  });
}

function toast(msg) {
  var t = document.getElementById("toast");
  if (!t) return;
  t.textContent = msg;
  t.style.display = "block";
  clearTimeout(t._h);
  t._h = setTimeout(function () { t.style.display = "none"; }, 3200);
}

/* Repeat the last order, the one tap a delivery business lives on. */
function renderRepeat() {
  var host = document.getElementById("repeatCard");
  if (!host) return;
  var l = lastOrder();
  if (!l) {
    host.innerHTML = '<h3 style="margin-bottom:6px">Your usual, one tap away</h3>'
      + '<p class="small muted" style="margin:0">Order once on this phone and this card turns into a single button that puts the same plate back in the cart.</p>';
    return;
  }
  var names = [];
  for (var i = 0; i < l.items.length; i++) names.push(l.items[i].q + " x " + l.items[i].d.n);
  host.innerHTML = '<h3 style="margin-bottom:4px">Your last order</h3>'
    + '<p class="small muted" style="margin:0 0 4px">' + esc(l.id) + " &middot; " + esc(l.at || "") + " &middot; " + fmt(l.total) + '</p>'
    + '<p class="small" style="margin:0 0 14px">' + esc(names.join(", ")) + '</p>'
    + '<button class="btn btn-primary btn-block" type="button" id="repeatBtn">Repeat this order</button>';
  var b = document.getElementById("repeatBtn");
  if (b) b.addEventListener("click", function () { repeatLast(); });
}

document.addEventListener("DOMContentLoaded", function () {
  renderDuo();
  renderMoney();
  renderEta();
  renderPopular();
  renderRepeat();
});

/* the two line drawings on the home page */
document.addEventListener("DOMContentLoaded", function () {
  var h = document.getElementById("heroArt");
  if (h) h.innerHTML = art("platter", "art");
  var p = document.getElementById("platterArt");
  if (p) p.innerHTML = art("platter", "art");
});
