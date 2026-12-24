/* The menu page: categories, plates, the cart, and the order that turns into
   a WhatsApp message with an order number. */

function renderMenuPage() {
  var list = document.getElementById("dishList");
  if (!list) return;

  var nav = document.getElementById("catNav");
  var h = "";
  for (var i = 0; i < CONFIG.categories.length; i++) {
    var c = CONFIG.categories[i];
    h += '<button type="button" data-cat="' + esc(c.id) + '">' + esc(c.name) + '</button>';
  }
  if (nav) nav.innerHTML = h;

  var out = "";
  for (var j = 0; j < CONFIG.categories.length; j++) {
    var cat = CONFIG.categories[j];
    var dishes = CONFIG.menu.filter(function (d) { return d.c === cat.id; });
    if (!dishes.length) continue;
    out += '<h2 class="cat-head" id="cat-' + esc(cat.id) + '">' + esc(cat.name) + ' <span>' + dishes.length + ' plates</span></h2>';
    for (var k = 0; k < dishes.length; k++) {
      var d = dishes[k];
      out += '<div class="dish" data-dish="' + esc(d.i) + '">'
        + '<div class="info"><span class="nm">' + esc(d.n) + '</span>'
        + '<span class="pr">' + fmt(d.p) + '</span>'
        + (d.note ? '<p class="note">' + esc(d.note) + '</p>' : '')
        + '<div class="tags">'
        + (d.pop ? '<span class="tag">Most ordered</span>' : '')
        + (d.spicy ? '<span class="tag spicy">Hot</span>' : '')
        + (d.veg ? '<span class="tag veg">Veg</span>' : '')
        + '<span class="tag" style="background:transparent;color:var(--ink-3)">Feeds ' + d.f + '</span>'
        + '</div></div>'
        + '<div class="add" data-slot="' + esc(d.i) + '"></div></div>';
    }
  }
  list.innerHTML = out;

  if (nav) {
    nav.addEventListener("click", function (e) {
      var b = e.target.closest("[data-cat]");
      if (!b) return;
      var target = document.getElementById("cat-" + b.getAttribute("data-cat"));
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      var all = nav.querySelectorAll("button");
      for (var i = 0; i < all.length; i++) all[i].className = all[i] === b ? "on" : "";
    });
  }

  list.addEventListener("click", function (e) {
    var plus = e.target.closest("[data-plus]");
    var minus = e.target.closest("[data-minus]");
    if (plus) { addToCart(plus.getAttribute("data-plus"), 1); paintAll(); return; }
    if (minus) { addToCart(minus.getAttribute("data-minus"), -1); paintAll(); return; }
  });
}

/* each plate's control: Add, or a stepper once it is in the cart */
function paintSlots() {
  var cart = getCart();
  var slots = document.querySelectorAll("[data-slot]");
  for (var i = 0; i < slots.length; i++) {
    var id = slots[i].getAttribute("data-slot");
    var q = cart[id] || 0;
    slots[i].innerHTML = q
      ? '<div class="qty"><button type="button" data-minus="' + esc(id) + '" aria-label="One less">&minus;</button><span class="n">' + q + '</span><button type="button" data-plus="' + esc(id) + '" aria-label="One more">+</button></div>'
      : '<button class="btn btn-primary btn-sm" type="button" data-plus="' + esc(id) + '">Add</button>';
  }
}

function paintCart() {
  var lines = cartLines(), total = 0, count = 0;
  var box = document.getElementById("cartLines");
  var bar = document.getElementById("cartBar");
  if (!box) return;
  if (!lines.length) {
    box.innerHTML = '<p class="empty small muted">Nothing in the cart yet. Add a plate above and it lands here.</p>';
  } else {
    var h = "";
    for (var i = 0; i < lines.length; i++) {
      var l = lines[i];
      total += l.d.p * l.q;
      count += l.q;
      h += '<div class="cart-line"><span>' + l.q + ' &times; ' + esc(l.d.n) + '</span><span>' + fmt(l.d.p * l.q) + '</span></div>';
    }
    box.innerHTML = h;
  }
  var gst = Math.round(total * 0.05);
  var gstEl = document.getElementById("gstLine");
  var subEl = document.getElementById("subLine");
  var totEl = document.getElementById("totLine");
  if (subEl) subEl.textContent = fmt(total);
  if (gstEl) gstEl.textContent = fmt(gst);
  if (totEl) totEl.textContent = fmt(total + gst);

  if (bar) {
    if (count) {
      bar.classList.add("on");
      bar.querySelector(".t").textContent = count + (count === 1 ? " item" : " items") + " in the cart";
      bar.querySelector(".v").textContent = fmt(total + gst);
    } else bar.classList.remove("on");
  }
  var send = document.getElementById("sendBtn");
  if (send) send.disabled = count === 0;
  var areaSel = document.getElementById("orderArea");
  if (areaSel && !areaSel.value) {
    var saved = store(AREA_KEY);
    if (saved) areaSel.value = saved;
  }
  var etaNote = document.getElementById("orderEta");
  if (etaNote) {
    var a = areaById(areaSel ? areaSel.value : "");
    etaNote.textContent = a ? "About " + a.eta + " to " + a.name + ". Example time, the kitchen confirms it." : "Pick your area and you will see about how long it takes.";
  }
}

function paintAll() { paintSlots(); paintCart(); }

function wireCheckout() {
  var form = document.getElementById("orderForm");
  if (!form) return;
  var areaSel = document.getElementById("orderArea");
  if (areaSel) {
    var opts = '<option value="">Choose your area</option>';
    for (var i = 0; i < CONFIG.areas.length; i++) opts += '<option value="' + esc(CONFIG.areas[i].id) + '">' + esc(CONFIG.areas[i].name) + '</option>';
    areaSel.innerHTML = opts;
    areaSel.addEventListener("change", function () { store(AREA_KEY, areaSel.value); paintCart(); });
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var msg = document.getElementById("orderMsg");
    var name = document.getElementById("orderName");
    var phone = document.getElementById("orderPhone");
    var note = document.getElementById("orderNote");
    var bad = false;
    msg.className = "formmsg";
    if (name.value.trim().length < 2) { name.className = "bad"; bad = true; } else name.className = "";
    var p = phone.value.replace(/[^0-9]/g, "").replace(/^91/, "");
    if (!/^[6-9][0-9]{9}$/.test(p)) { phone.className = "bad"; bad = true; } else phone.className = "";
    if (bad) { msg.textContent = "Add your name and a 10 digit mobile number."; return; }
    if (!cartCount()) { msg.textContent = "The cart is empty. Add a plate first."; return; }

    var lines = cartLines(), subtotal = 0;
    var items = [];
    for (var i = 0; i < lines.length; i++) {
      subtotal += lines[i].d.p * lines[i].q;
      items.push({ id: lines[i].d.i, n: lines[i].d.n, q: lines[i].q, p: lines[i].d.p });
    }
    var gst = Math.round(subtotal * 0.05);
    var a = areaById(areaSel ? areaSel.value : "");
    var order = {
      id: nextOrderNo(), items: items, subtotal: subtotal, gst: gst, total: subtotal + gst,
      name: name.value.trim(), phone: p, area: a ? a.name : "", note: note ? note.value.trim() : "",
      at: nowLabel(), status: "new"
    };
    saveOrder(order);
    setCart({});

    var text = orderText(order);
    var url = waLink(text);
    var win = window.open(url, "_blank");

    document.getElementById("cartPanel").classList.add("hide");
    var done = document.getElementById("donePanel");
    done.classList.remove("hide");
    done.innerHTML =
      '<p class="eyebrow">Order placed</p>'
      + '<h2 style="margin-bottom:6px">' + esc(order.id) + '</h2>'
      + '<p class="small muted">' + esc(order.at) + ' &middot; ' + (order.area ? esc(order.area) + " &middot; " : "") + fmt(order.total) + ' with GST</p>'
      + '<p class="small">The order is written in WhatsApp, ready to send to ' + esc(CONFIG.shop.phone) + '. If the WhatsApp window did not open, use the button below.</p>'
      + '<a class="btn btn-primary btn-block" href="' + esc(url) + '" target="_blank" rel="noopener">Open WhatsApp with ' + esc(order.id) + '</a>'
      + '<a class="btn btn-ghost btn-block" style="margin-top:10px" href="kitchen.html">See it land on the kitchen screen</a>'
      + '<p class="tiny" style="margin-top:14px">On this demo the kitchen screen reads the orders kept in this browser. With the restaurant live, the same order number would reach their phone and their screen.</p>';
    done.scrollIntoView({ behavior: "smooth", block: "start" });
    if (!win) msg.className = "formmsg";
  });
}

document.addEventListener("DOMContentLoaded", function () {
  renderMenuPage();
  wireCheckout();
  paintAll();
  var jump = document.getElementById("cartJump");
  if (jump) jump.addEventListener("click", function () {
    var p = document.getElementById("cartPanel");
    if (p) p.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});
