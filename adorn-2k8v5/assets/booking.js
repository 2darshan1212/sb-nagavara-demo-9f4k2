/* The booking flow, the bridal enquiry, the front desk and the settings
   page. Each one renders only if its host element is on the page. */

/* ================= booking ================= */
var BOOK = {
  step: 1,
  serviceId: null,
  stylistId: "any",
  day: null,
  slot: null,
  ref: null
};

function days() { return dayList(7); }

function currentService() { return BOOK.serviceId ? serviceById(BOOK.serviceId) : null; }

function renderServiceChoices() {
  var host = document.getElementById("bkServices");
  if (!host) return;
  var html = "";
  for (var g = 0; g < CONFIG.services.length; g++) {
    var group = CONFIG.services[g];
    html += '<div class="pick-group"><p class="pick-label">' + esc(group.label) + "</p><div class=\"pick-grid\">";
    for (var i = 0; i < group.items.length; i++) {
      var s = group.items[i];
      html += '<button type="button" class="pick' + (BOOK.serviceId === s.id ? " on" : "") + '" data-s="' + esc(s.id) + '">'
        + '<span class="pick-name">' + esc(s.name) + "</span>"
        + '<span class="pick-meta">' + esc(minsLabel(s.mins)) + " &middot; " + esc(money(s.price)) + "</span>"
        + '<span class="pick-ex">' + esc(CONFIG.exampleTag) + "</span>"
        + "</button>";
    }
    html += "</div></div>";
  }
  host.innerHTML = html;
}

function renderStylistChoices() {
  var host = document.getElementById("bkStylists");
  if (!host) return;
  var html = "";
  for (var i = 0; i < CONFIG.stylists.length; i++) {
    var st = CONFIG.stylists[i];
    html += '<button type="button" class="pick pick-wide' + (BOOK.stylistId === st.id ? " on" : "") + '" data-st="' + esc(st.id) + '">'
      + '<span class="pick-name">' + esc(st.name) + "</span>"
      + '<span class="pick-meta">' + esc(st.role) + "</span>"
      + "</button>";
  }
  host.innerHTML = html;
}

function renderDays() {
  var host = document.getElementById("bkDays");
  if (!host) return;
  var list = days();
  if (!BOOK.day) BOOK.day = list[0].iso;
  var html = "";
  for (var i = 0; i < list.length; i++) {
    var d = list[i];
    html += '<button type="button" class="day' + (BOOK.day === d.iso ? " on" : "") + '" data-day="' + d.iso + '">'
      + '<span class="day-dow">' + esc(d.dow) + "</span>"
      + '<span class="day-num">' + d.num + "</span>"
      + '<span class="day-mon">' + esc(d.month) + "</span>"
      + "</button>";
  }
  host.innerHTML = html;
}

function renderSlots() {
  var host = document.getElementById("bkSlots");
  if (!host) return;
  var svc = currentService();
  var mins = svc ? svc.mins : 60;
  var html = "";
  for (var i = 0; i < CONFIG.slotTimes.length; i++) {
    var slot = CONFIG.slotTimes[i];
    var state = slotState(BOOK.stylistId, BOOK.day, slot, mins);
    var label = state === "taken" ? "Taken" : state === "gone" ? "Gone" : state === "late" ? "Too late" : "Free";
    html += '<button type="button" class="slot ' + state + (BOOK.slot === slot.t ? " on" : "") + '"'
      + (state === "free" ? ' data-slot="' + esc(slot.t) + '"' : " disabled")
      + "><span class=\"slot-time\">" + esc(slot.t) + "</span>"
      + '<span class="slot-state">' + label + ' <em>' + esc(CONFIG.exampleTag) + "</em></span></button>";
  }
  host.innerHTML = html;
  var note = document.getElementById("slotNote");
  if (note) {
    note.innerHTML = "Availability here is an example. " + (svc && svc.mins >= 120
      ? "This service takes " + minsLabel(svc.mins) + ", so the late slots are marked too late for it."
      : "The salon confirms the real slot on WhatsApp.");
  }
  var free = 0;
  for (var k = 0; k < CONFIG.slotTimes.length; k++) {
    if (slotState(BOOK.stylistId, BOOK.day, CONFIG.slotTimes[k], mins) === "free") free++;
  }
  renderWaitlist(free, svc);
}

/* When the day is full, a name and a number is a better answer than a closed
   tab. The place shown is only what this phone can see, and says so. */
function renderWaitlist(free, svc) {
  var host = document.getElementById("waitBlock");
  if (!host) return;
  if (free > 0) { host.innerHTML = ""; host.className = ""; return; }
  var prior = (store("aa_requests") || []).filter(function (r) {
    return r.kind === "waitlist" && r.day === BOOK.day && r.service === (svc ? svc.name : "");
  }).length;
  host.className = "wait";
  host.innerHTML = '<h3>Nothing free that day</h3>'
    + '<p class="small">Join the waitlist and the desk messages you the moment a slot opens. Most openings come the day before, when someone moves a booking.</p>'
    + '<div class="form-grid two">'
    + '<div class="field"><label for="wlName">Name</label><input id="wlName" type="text" autocomplete="name" placeholder="Your name"></div>'
    + '<div class="field"><label for="wlPhone">Mobile</label><input id="wlPhone" type="tel" inputmode="numeric" autocomplete="tel" placeholder="10 digit mobile number"></div>'
    + "</div>"
    + '<button class="btn btn-primary btn-block" type="button" id="wlSend">Join the waitlist on WhatsApp</button>'
    + '<p class="tiny" style="margin-top:10px">This would be request ' + (prior + 1) + " from this phone for that day. The desk confirms your place on the list; this page cannot see the salon's queue.</p>"
    + '<p class="formmsg" id="wlMsg"></p>';
  var send = document.getElementById("wlSend");
  send.addEventListener("click", function () {
    var name = document.getElementById("wlName");
    var phone = document.getElementById("wlPhone");
    var msg = document.getElementById("wlMsg");
    var bad = false;
    if (!name.value.trim() || name.value.trim().length < 2) { name.className = "bad"; bad = true; } else name.className = "";
    var digits = phone.value.replace(/\D/g, "").slice(-10);
    if (!/^[6-9][0-9]{9}$/.test(digits)) { phone.className = "bad"; bad = true; } else phone.className = "";
    if (bad) { msg.className = "formmsg"; msg.textContent = "Add your name and a 10 digit mobile number."; return; }
    var day = null, list = days();
    for (var i = 0; i < list.length; i++) if (list[i].iso === BOOK.day) day = list[i];
    var ref = makeRef("WL");
    var row = {
      kind: "waitlist", ref: ref, name: name.value.trim(), phone: digits,
      service: svc ? svc.name : "Any service", mins: svc ? svc.mins : 0,
      day: BOOK.day, dayLabel: day ? day.full : BOOK.day,
      stylist: BOOK.stylistId, stylistName: stylistById(BOOK.stylistId).name,
      when: new Date().toLocaleString("en-IN", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })
    };
    var saved = store("aa_requests") || [];
    saved.unshift(row);
    store("aa_requests", saved);

    var text = "Waitlist request \u00b7 " + CONFIG.salon.full + ", Kalyan Nagar\n"
      + "Reference: " + ref + "\n"
      + "Service: " + row.service + (row.mins ? " (" + minsLabel(row.mins) + ")" : "") + "\n"
      + "Day: " + row.dayLabel + "\n"
      + "Stylist: " + row.stylistName + "\n"
      + "Name: " + row.name + "\n"
      + "Phone: " + row.phone + "\n"
      + "Every slot I could see for that day was taken. Please tell me if anything opens, and my place on the list.\n"
      + "Sent from the booking page.";
    window.open(waLink(text), "_blank");
    msg.className = "formmsg ok";
    msg.innerHTML = "Joined with reference <strong>" + esc(ref) + "</strong>. If WhatsApp did not open, <a href=\"" + esc(waLink(text)) + "\" target=\"_blank\" rel=\"noopener\">open the message here</a>.";
    send.disabled = true;
    send.textContent = "Waitlist request sent";
  });
}

function renderSummary() {
  var host = document.getElementById("bkSummary");
  if (!host) return;
  var svc = currentService();
  var st = stylistById(BOOK.stylistId);
  var day = null, list = days();
  for (var i = 0; i < list.length; i++) if (list[i].iso === BOOK.day) day = list[i];
  if (!BOOK.ref) BOOK.ref = makeRef("AA");
  host.innerHTML = '<p class="eyebrow">Your booking</p>'
    + '<div class="sum-row"><span>Service</span><strong>' + (svc ? esc(svc.name) : "Not picked") + "</strong></div>"
    + '<div class="sum-row"><span>Price</span><strong>' + (svc ? esc(money(svc.price)) : "-") + (svc ? ' <em class="tag">' + esc(CONFIG.exampleTag) + "</em>" : "") + "</strong></div>"
    + '<div class="sum-row"><span>Time taken</span><strong>' + (svc ? esc(minsLabel(svc.mins)) : "-") + "</strong></div>"
    + (BOOK.shade ? '<div class="sum-row"><span>Shade</span><strong>' + esc(BOOK.shade) + "</strong></div>" : "")
    + '<div class="sum-row"><span>Stylist</span><strong>' + esc(st.name) + "</strong></div>"
    + '<div class="sum-row"><span>Day</span><strong>' + (day ? esc(day.full) : "-") + "</strong></div>"
    + '<div class="sum-row"><span>Slot</span><strong>' + (BOOK.slot ? esc(BOOK.slot) : "Not picked") + "</strong></div>"
    + '<div class="sum-row"><span>Reference</span><strong class="mono">' + esc(BOOK.ref) + "</strong></div>"
    + (svc && svc.patch ? '<p class="patch-note">' + icon("spark") + "This service needs a patch test at the salon 48 hours before. The desk will book it with you.</p>" : "")
    + '<p class="tiny">Prices and slots are examples. Nothing is charged on this page.</p>';
}

function showBookStep(n) {
  BOOK.step = n;
  var panes = document.querySelectorAll("#bookFlow .pane");
  for (var i = 0; i < panes.length; i++) {
    panes[i].className = panes[i].getAttribute("data-step") == n ? "pane on" : "pane";
  }
  var marks = document.querySelectorAll("#bookFlow .steps li");
  for (var j = 0; j < marks.length; j++) {
    var num = parseInt(marks[j].getAttribute("data-step"), 10);
    marks[j].className = num === n ? "on" : num < n ? "done" : "";
  }
  var back = document.getElementById("bkBack");
  var next = document.getElementById("bkNext");
  if (back) back.style.visibility = n === 1 ? "hidden" : "visible";
  if (next) next.textContent = n === 4 ? "Send on WhatsApp" : "Next";
  var msg = document.getElementById("bkMsg");
  if (msg) { msg.textContent = ""; msg.className = "formmsg"; }
  renderSummary();
}

function wireBooking() {
  var flow = document.getElementById("bookFlow");
  if (!flow) return;

  var params = new URLSearchParams(location.search);
  var wanted = params.get("s");
  if (wanted && serviceById(wanted)) BOOK.serviceId = wanted;
  var shade = params.get("shade");
  if (shade) {
    BOOK.shade = shade;
    var noteEl = document.getElementById("bkNote");
    if (noteEl && !noteEl.value) noteEl.value = "Shade: " + shade;
  }

  renderServiceChoices();
  renderStylistChoices();
  renderDays();
  renderSlots();
  renderSummary();

  document.getElementById("bkServices").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-s]");
    if (!b) return;
    BOOK.serviceId = b.getAttribute("data-s");
    BOOK.slot = null;
    renderServiceChoices();
    renderSlots();
    renderSummary();
    showBookStep(2);
  });

  document.getElementById("bkStylists").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-st]");
    if (!b) return;
    BOOK.stylistId = b.getAttribute("data-st");
    BOOK.slot = null;
    renderStylistChoices();
    renderSlots();
    renderSummary();
    showBookStep(3);
  });

  document.getElementById("bkDays").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-day]");
    if (!b) return;
    BOOK.day = b.getAttribute("data-day");
    BOOK.slot = null;
    renderDays();
    renderSlots();
    renderSummary();
  });

  document.getElementById("bkSlots").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-slot]");
    if (!b || b.disabled) return;
    BOOK.slot = b.getAttribute("data-slot");
    renderSlots();
    renderSummary();
  });

  document.getElementById("bkBack").addEventListener("click", function () {
    if (BOOK.step > 1) showBookStep(BOOK.step - 1);
  });

  document.getElementById("bkNext").addEventListener("click", function () {
    var msg = document.getElementById("bkMsg");
    if (BOOK.step === 1) {
      if (!BOOK.serviceId) { msg.textContent = "Pick a service first."; return; }
      showBookStep(2); return;
    }
    if (BOOK.step === 2) { showBookStep(3); return; }
    if (BOOK.step === 3) {
      if (!BOOK.slot) { msg.textContent = "Pick a time that is free."; return; }
      showBookStep(4); return;
    }
    sendBooking();
  });

  showBookStep(1);
}

function sendBooking() {
  var msg = document.getElementById("bkMsg");
  var name = document.getElementById("bkName");
  var phone = document.getElementById("bkPhone");
  var note = document.getElementById("bkNote");
  var svc = currentService();
  var st = stylistById(BOOK.stylistId);
  var day = null, list = days();
  for (var i = 0; i < list.length; i++) if (list[i].iso === BOOK.day) day = list[i];

  var bad = false;
  if (!name.value.trim() || name.value.trim().length < 2) { name.className = "bad"; bad = true; } else name.className = "";
  var digits = phone.value.replace(/\D/g, "").slice(-10);
  if (!/^[6-9][0-9]{9}$/.test(digits)) { phone.className = "bad"; bad = true; } else phone.className = "";
  if (bad) { msg.textContent = "Add your name and a 10 digit mobile number."; msg.className = "formmsg"; return; }

  var when = new Date().toLocaleString("en-IN", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
  var row = {
    kind: "booking",
    ref: BOOK.ref,
    name: name.value.trim(),
    phone: digits,
    service: svc.name,
    mins: svc.mins,
    price: money(svc.price),
    stylist: BOOK.stylistId,
    stylistName: st.name,
    day: BOOK.day,
    dayLabel: day ? day.full : BOOK.day,
    slot: BOOK.slot,
    patch: !!svc.patch,
    note: note.value.trim(),
    when: when
  };
  var saved = store("aa_requests") || [];
  saved.unshift(row);
  store("aa_requests", saved);

  var text = "Booking request \u00b7 " + CONFIG.salon.full + ", Kalyan Nagar\n"
    + "Reference: " + row.ref + "\n"
    + "Service: " + row.service + " (" + minsLabel(row.mins) + ")\n"
    + "Price: " + row.price + " (example price on the demo site)\n"
    + "Stylist: " + row.stylistName + "\n"
    + "Day: " + row.dayLabel + "\n"
    + "Time: " + row.slot + "\n"
    + "Name: " + row.name + "\n"
    + "Phone: " + row.phone + "\n"
    + (row.note ? "Note: " + row.note + "\n" : "")
    + (BOOK.shade && row.note.indexOf(BOOK.shade) === -1 ? "Shade: " + BOOK.shade + "\n" : "")
    + (row.patch ? "This service needs a patch test 48 hours before.\n" : "")
    + "Sent from the booking page. Please confirm the price and the slot.";

  window.open(waLink(text), "_blank");

  msg.className = "formmsg ok";
  msg.innerHTML = "Request built with reference <strong>" + esc(row.ref) + "</strong>. WhatsApp should open; if it does not, <a href=\"" + esc(waLink(text)) + "\" target=\"_blank\" rel=\"noopener\">open the message here</a>.";

  var done = document.getElementById("bkDone");
  if (done) {
    done.className = "done on";
    done.innerHTML = '<h3>Sent to the desk</h3>'
      + '<p>Reference <strong class="mono">' + esc(row.ref) + "</strong> \u00b7 " + esc(row.service) + " \u00b7 " + esc(row.dayLabel) + " at " + esc(row.slot) + "</p>"
      + '<p class="small">The request is also saved on this phone, so it shows on the <a href="' + base() + 'desk/">front desk page</a>.</p>'
      + '<p><a class="btn btn-ghost" href="' + base() + 'desk/">See it on the front desk</a></p>';
  }
}

/* ================= bridal enquiry ================= */
var BRIDAL = { kind: "bridal", services: [], people: 2 };

function wireBridal() {
  var form = document.getElementById("bridalForm");
  if (!form) return;

  var kinds = document.getElementById("brKinds");
  kinds.addEventListener("click", function (e) {
    var b = e.target.closest("button[data-k]");
    if (!b) return;
    BRIDAL.kind = b.getAttribute("data-k");
    var all = kinds.querySelectorAll("button[data-k]");
    for (var i = 0; i < all.length; i++) all[i].className = all[i] === b ? "pick on" : "pick";
  });

  var people = document.getElementById("brPeople");
  var count = document.getElementById("brCount");
  function paintCount() { count.textContent = BRIDAL.people + (BRIDAL.people === 1 ? " person" : " people"); }
  people.addEventListener("click", function (e) {
    var b = e.target.closest("button[data-n]");
    if (!b) return;
    BRIDAL.people = Math.max(1, Math.min(12, BRIDAL.people + parseInt(b.getAttribute("data-n"), 10)));
    paintCount();
  });
  paintCount();

  var picks = document.getElementById("brServices");
  var bridalGroup = CONFIG.services.filter(function (g) { return g.id === "bridal"; })[0];
  picks.innerHTML = bridalGroup.items.map(function (s) {
    return '<button type="button" class="pick" data-s="' + esc(s.id) + '">'
      + '<span class="pick-name">' + esc(s.name) + "</span>"
      + '<span class="pick-meta">' + esc(minsLabel(s.mins)) + " &middot; " + esc(money(s.price)) + "</span>"
      + '<span class="pick-ex">' + esc(CONFIG.exampleTag) + "</span></button>";
  }).join("");
  picks.addEventListener("click", function (e) {
    var b = e.target.closest("button[data-s]");
    if (!b) return;
    var id = b.getAttribute("data-s");
    var at = BRIDAL.services.indexOf(id);
    if (at > -1) BRIDAL.services.splice(at, 1); else BRIDAL.services.push(id);
    b.className = at > -1 ? "pick" : "pick on";
  });

  var dateInput = document.getElementById("brDate");
  var today = new Date();
  dateInput.min = today.getFullYear() + "-" + ("0" + (today.getMonth() + 1)).slice(-2) + "-" + ("0" + today.getDate()).slice(-2);

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var msg = document.getElementById("brMsg");
    var name = document.getElementById("brName");
    var phone = document.getElementById("brPhone");
    var place = document.getElementById("brPlace");
    var note = document.getElementById("brNote");
    var bad = false;
    if (!name.value.trim()) { name.className = "bad"; bad = true; } else name.className = "";
    var digits = phone.value.replace(/\D/g, "").slice(-10);
    if (!/^[6-9][0-9]{9}$/.test(digits)) { phone.className = "bad"; bad = true; } else phone.className = "";
    if (!dateInput.value) { dateInput.className = "bad"; bad = true; } else dateInput.className = "";
    if (!BRIDAL.services.length) { msg.textContent = "Pick at least one service."; msg.className = "formmsg"; return; }
    if (bad) { msg.textContent = "Add the date, your name and a 10 digit mobile number."; msg.className = "formmsg"; return; }

    var ref = makeRef("AA-B");
    var dateLabel = new Date(dateInput.value + "T12:00:00").toLocaleDateString("en-IN", { weekday: "short", day: "2-digit", month: "short", year: "numeric" });
    var names = BRIDAL.services.map(function (id) { var s = serviceById(id); return s ? s.name : id; });
    var row = {
      kind: "enquiry", ref: ref, name: name.value.trim(), phone: digits,
      event: BRIDAL.kind, date: dateInput.value, dateLabel: dateLabel,
      people: BRIDAL.people, services: names, place: place.value, note: note.value.trim(),
      when: new Date().toLocaleString("en-IN", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })
    };
    var saved = store("aa_requests") || [];
    saved.unshift(row);
    store("aa_requests", saved);

    var text = "Bridal / event enquiry \u00b7 " + CONFIG.salon.full + ", Kalyan Nagar\n"
      + "Reference: " + ref + "\n"
      + "Event: " + BRIDAL.kind + "\n"
      + "Date: " + dateLabel + "\n"
      + "People: " + BRIDAL.people + "\n"
      + "Services: " + names.join(", ") + "\n"
      + "Where: " + (place.value || "To discuss") + "\n"
      + "Name: " + row.name + "\n"
      + "Phone: " + row.phone + "\n"
      + (row.note ? "Note: " + row.note + "\n" : "")
    + (BOOK.shade && row.note.indexOf(BOOK.shade) === -1 ? "Shade: " + BOOK.shade + "\n" : "")
      + "Prices on the site are examples. Please send a plan and a quote.";

    window.open(waLink(text), "_blank");
    msg.className = "formmsg ok";
    msg.innerHTML = "Enquiry built with reference <strong>" + esc(ref) + "</strong>. WhatsApp should open; if it does not, <a href=\"" + esc(waLink(text)) + "\" target=\"_blank\" rel=\"noopener\">open it here</a>.";
    var done = document.getElementById("brDone");
    if (done) {
      done.className = "done on";
      done.innerHTML = '<h3>Enquiry ready</h3><p>Reference <strong class="mono">' + esc(ref) + "</strong> \u00b7 " + esc(dateLabel) + " \u00b7 " + BRIDAL.people + " people</p>"
        + '<p class="small">It is saved on this phone and shows on the <a href="' + base() + 'desk/">front desk page</a>.</p>';
    }
  });
}

/* ================= front desk ================= */
function todayIso() { return realToday(); }

function requestLine(r) {
  if (r.kind === "waitlist") {
    return '<li class="req"><div class="req-top"><strong>' + esc(r.name) + '</strong><span class="mono">' + esc(r.ref) + "</span></div>"
      + '<p class="req-what">Waitlist \u00b7 ' + esc(r.service) + " \u00b7 " + esc(r.dayLabel) + "</p>"
      + '<p class="req-when">' + esc(r.phone) + " &middot; asked " + esc(r.when) + "</p>"
      + '<p class="req-act"><a class="link" href="' + esc("https://wa.me/91" + r.phone) + '" target="_blank" rel="noopener">Reply on WhatsApp</a></p></li>';
  }
  if (r.kind === "enquiry") {
    return '<li class="req"><div class="req-top"><strong>' + esc(r.name) + '</strong><span class="mono">' + esc(r.ref) + "</span></div>"
      + '<p class="req-what">' + esc(r.event) + " \u00b7 " + esc(r.dateLabel) + " \u00b7 " + r.people + " people</p>"
      + '<p class="req-what">' + esc(r.services.join(", ")) + "</p>"
      + '<p class="req-when">' + esc(r.phone) + " &middot; asked " + esc(r.when) + (r.place ? " &middot; " + esc(r.place) : "") + "</p>"
      + '<p class="req-act"><a class="link" href="' + esc("https://wa.me/91" + r.phone) + '" target="_blank" rel="noopener">Reply on WhatsApp</a></p></li>';
  }
  return '<li class="req"><div class="req-top"><strong>' + esc(r.name) + '</strong><span class="mono">' + esc(r.ref) + "</span></div>"
    + '<p class="req-what">' + esc(r.service) + " \u00b7 " + esc(minsLabel(r.mins)) + " \u00b7 " + esc(r.price) + "</p>"
    + '<p class="req-what">' + esc(r.stylistName) + " \u00b7 " + esc(r.dayLabel) + " at " + esc(r.slot) + (r.patch ? " \u00b7 patch test first" : "") + "</p>"
    + '<p class="req-when">' + esc(r.phone) + " &middot; asked " + esc(r.when) + (r.note ? " &middot; " + esc(r.note) : "") + "</p>"
    + '<p class="req-act"><a class="link" href="' + esc("https://wa.me/91" + r.phone) + '" target="_blank" rel="noopener">Reply on WhatsApp</a></p></li>';
}

function renderDesk() {
  var host = document.getElementById("deskApp");
  if (!host) return;
  var saved = store("aa_requests") || [];
  var today = todayIso();
  var todays = saved.filter(function (r) { return r.kind === "booking" && r.day === today; });
  var enquiries = saved.filter(function (r) { return r.kind === "enquiry"; });

  var columns = "";
  for (var i = 0; i < CONFIG.stylists.length; i++) {
    var st = CONFIG.stylists[i];
    var rows = [];
    for (var j = 0; j < CONFIG.deskSample.length; j++) {
      var s = CONFIG.deskSample[j];
      if (s.stylist === st.id) rows.push({ time: s.time, client: s.client, service: s.service, sample: true });
    }
    for (var k = 0; k < todays.length; k++) {
      if (todays[k].stylist === st.id) rows.push({ time: todays[k].slot, client: todays[k].name, service: todays[k].service, ref: todays[k].ref, sample: false });
    }
    rows.sort(function (a, b) { return a.time.localeCompare(b.time); });
    columns += '<div class="desk-col"><h3>' + esc(st.name) + ' <span class="tiny">' + esc(st.role) + "</span></h3>"
      + (rows.length ? '<ul class="desk-list">' + rows.map(function (r) {
        return "<li><span class=\"desk-time\">" + esc(r.time) + "</span><div><strong>" + esc(r.client) + "</strong><span>" + esc(r.service) + (r.ref ? " &middot; " + esc(r.ref) : ' <em class="tiny">sample</em>') + "</span></div></li>";
      }).join("") + "</ul>" : '<p class="empty">Nothing booked yet.</p>')
      + "</div>";
  }

  var later = saved.filter(function (r) { return r.kind === "booking" && r.day !== today; });
  var waits = saved.filter(function (r) { return r.kind === "waitlist"; });
  var upcoming = "";
  if (later.length) {
    upcoming = '<h2 class="sub">Coming up</h2><ul class="req-list">' + later.map(requestLine).join("") + "</ul>";
  }

  host.innerHTML = '<p class="eyebrow">Front desk</p>'
    + '<h1 class="page-title">Today at the salon</h1>'
    + '<p class="lede">Bookings sent from this phone are real and sit next to the sample day below. The sample rows are labelled.</p>'
    + '<div class="stat-row">'
    + '<div class="stat"><strong>' + todays.length + "</strong><span>bookings for today</span></div>"
    + '<div class="stat"><strong>' + saved.length + "</strong><span>requests on this phone</span></div>"
    + '<div class="stat"><strong>' + enquiries.length + "</strong><span>bridal enquiries</span></div>"
    + '<div class="stat"><strong>' + CONFIG.deskSample.length + "</strong><span>sample bookings</span></div>"
    + "</div>"
    + '<h2 class="sub">By stylist</h2>'
    + '<div class="desk-grid">' + columns + "</div>"
    + upcoming
    + (waits.length ? '<h2 class="sub">Waitlist</h2><ul class="req-list">' + waits.map(requestLine).join("") + "</ul>" : "")
    + '<h2 class="sub">Requests that came in</h2>'
    + (saved.length ? '<ul class="req-list">' + saved.map(requestLine).join("") + "</ul>"
      : '<p class="empty">No requests yet. A booking or a bridal enquiry sent from this phone appears here with its reference, even after the salon has closed.</p>')
    + '<div class="desk-note"><h3>Why this beats the phone</h3>'
    + '<p>At 9:05 pm the salon&rsquo;s line is closed. A request sent here still arrives with the service, the stylist, the day, the slot, the price and a reference, so the desk can confirm it in one reply instead of calling back to ask what the booking was for.</p></div>';
}

/* ================= settings ================= */
function wireSettings() {
  var input = document.getElementById("groqKey");
  if (!input) return;
  var msg = document.getElementById("keyMsg");
  var state = document.getElementById("keyState");
  function paint() {
    var has = !!store("aa_key");
    state.textContent = has ? "A key is saved on this phone." : "No key saved. The assistant answers from the service list.";
  }
  paint();
  document.getElementById("saveKey").addEventListener("click", function () {
    var v = input.value.trim();
    if (v.length < 10) { msg.className = "formmsg"; msg.textContent = "That does not look like a key."; return; }
    store("aa_key", v);
    input.value = "";
    msg.className = "formmsg ok";
    msg.textContent = "Saved on this phone only.";
    paint();
  });
  document.getElementById("clearKey").addEventListener("click", function () {
    store("aa_key", "");
    msg.className = "formmsg ok";
    msg.textContent = "Key removed.";
    paint();
  });
  document.getElementById("clearReq").addEventListener("click", function () {
    store("aa_requests", []);
    renderSettingsList();
  });
  renderSettingsList();
}

function renderSettingsList() {
  var host = document.getElementById("settingsList");
  if (!host) return;
  var saved = store("aa_requests") || [];
  host.innerHTML = saved.length
    ? '<ul class="req-list">' + saved.map(requestLine).join("") + "</ul>"
    : '<p class="empty">Nothing saved on this phone yet.</p>';
}

document.addEventListener("DOMContentLoaded", function () {
  var page = document.body.getAttribute("data-page");
  if (page === "book") wireBooking();
  if (page === "bridal") wireBridal();
  if (page === "desk") renderDesk();
  if (page === "settings") wireSettings();
});
