/* Zia Luxury Spa - shared page behaviour. Reads CONFIG. */

var KEY_STORE = "zia_groq_key";
var REQ_STORE = "zia_requests";

function esc(s) {
  return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
/* installable: register the offline shell from the spa root */
if ("serviceWorker" in navigator && location.protocol === "https:") {
  window.addEventListener("load", function () {
    navigator.serviceWorker.register(base() + "sw.js", { scope: base() || "./" }).catch(function () {});
  });
}

function base() {
  var b = document.body.getAttribute("data-base");
  return b == null ? "" : b;
}
function treatmentById(id) {
  for (var i = 0; i < CONFIG.treatments.length; i++) if (CONFIG.treatments[i].id === id) return CONFIG.treatments[i];
  return null;
}
function lang() { return window.SBLang || "en"; }
function facts() { return CONFIG.facts[lang()] || CONFIG.facts.en; }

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

/* ---- treatment menu ---- */
function renderMenu() {
  var host = document.getElementById("menuList");
  if (!host) return;
  var h = "";
  var lastSide = "";
  for (var i = 0; i < CONFIG.treatments.length; i++) {
    var t = CONFIG.treatments[i];
    if (t.side !== lastSide) {
      lastSide = t.side;
      var gt = (CONFIG.groupTitles && CONFIG.groupTitles[t.side]) || "Treatments";
      h += '<h3 class="menu-group">' + esc(gt) + "</h3>";
    }
    h += '<div class="treat"><div class="top"><h3>' + esc(t.name) + '</h3><span class="meta">' + esc(t.time) + " &middot; " + esc(t.price) + "</span></div>"
      + "<p>" + esc(t.oil) + "</p>"
      + '<p class="best"><strong>Best for.</strong> ' + esc(t.best) + "</p>"
      + '<p style="margin-top:14px"><a class="btn btn-soft" href="' + base() + 'book/?t=' + esc(t.id) + '">Book ' + esc(t.name) + "</a>"
      + ' <button class="btn btn-ghost" type="button" data-walk="' + esc(t.id) + '">What happens</button></p></div>';
  }
  host.innerHTML = h;
  host.onclick = function (ev) {
    var b = ev.target.closest("[data-walk]");
    if (b) { openWalkthrough(b.getAttribute("data-walk")); return; }
  };
}

/* ---- the quiz: three taps, no typing ---- */
var quiz = { side: null, area: null, feeling: null, last: null, want: null, salonTime: null, step: 0 };

function renderQuizOptions() {
  var areas = document.getElementById("qAreas");
  var feelings = document.getElementById("qFeelings");
  var last = document.getElementById("qLast");
  var h = "";
  for (var i = 0; i < CONFIG.quiz.areas.length; i++) {
    var a = CONFIG.quiz.areas[i];
    h += '<button class="opt" type="button" data-area="' + a.id + '">' + esc(a.label) + "</button>";
  }
  if (areas) areas.innerHTML = h;
  h = "";
  for (var j = 0; j < CONFIG.quiz.feelings.length; j++) {
    var f = CONFIG.quiz.feelings[j];
    h += '<button class="opt" type="button" data-feel="' + f.id + '">' + esc(f.label) + "</button>";
  }
  if (feelings) feelings.innerHTML = h;
  h = "";
  for (var k = 0; k < CONFIG.quiz.lastVisit.length; k++) {
    var l = CONFIG.quiz.lastVisit[k];
    h += '<button class="opt" type="button" data-last="' + l.id + '">' + esc(l.label) + "</button>";
  }
  if (last) last.innerHTML = h;
  var sides = document.getElementById("qSides");
  if (sides) {
    var hs = "";
    for (var si = 0; si < CONFIG.quiz.sides.length; si++) {
      var sd = CONFIG.quiz.sides[si];
      hs += '<button class="opt" type="button" data-side="' + sd.id + '"><strong>' + esc(sd.label) + "</strong>"
        + '<span class="opt-note">' + esc(sd.note) + "</span></button>";
    }
    sides.innerHTML = hs;
  }
  var wants = document.getElementById("qSalonWants");
  if (wants) {
    var hw = "";
    for (var wi = 0; wi < CONFIG.quiz.salonWants.length; wi++) {
      var w = CONFIG.quiz.salonWants[wi];
      hw += '<button class="opt" type="button" data-want="' + w.id + '">' + esc(w.label) + "</button>";
    }
    wants.innerHTML = hw;
  }
  var times = document.getElementById("qSalonTimes");
  if (times) {
    var ht = "";
    for (var ti = 0; ti < CONFIG.quiz.salonTimes.length; ti++) {
      var tm = CONFIG.quiz.salonTimes[ti];
      ht += '<button class="opt" type="button" data-time="' + tm.id + '">' + esc(tm.label) + "</button>";
    }
    times.innerHTML = ht;
  }
}

function showQuizStep(n) {
  quiz.step = n;
  var steps = document.querySelectorAll(".qstep");
  for (var i = 0; i < steps.length; i++) {
    steps[i].className = steps[i].getAttribute("data-q") == n ? "qstep on" : "qstep";
  }
  var dots = document.querySelectorAll(".qdots span");
  for (var j = 0; j < dots.length; j++) dots[j].className = j < n ? "on" : "";
}

/* The recommendation: one treatment, in plain words. */
function recommend(area, feeling, last) {
  var map = {
    neck: { stiff: "deep-tissue", tired: "aroma", stressed: "aroma", sore: "deep-tissue" },
    back: { stiff: "deep-tissue", tired: "swedish", stressed: "swedish", sore: "hot-stone" },
    legs: { stiff: "foot", tired: "foot", stressed: "foot", sore: "foot" },
    whole: { stiff: "thai", tired: "balinese", stressed: "balinese", sore: "swedish" },
    head: { stiff: "aroma", tired: "aroma", stressed: "aroma", sore: "swedish" }
  };
  var id = (map[area] && map[area][feeling]) || "swedish";
  var ar = aromaById(getAroma());
  if (ar && (feeling === "stressed" || feeling === "tired") && area !== "legs") id = ar.leans;
  var firstTimer = (last === "never" || last === "long");
  if (firstTimer && id === "deep-tissue") id = "swedish";
  var t = treatmentById(id);
  var why = "";
  if (id === "foot") why = "Your legs and feet are carrying the day. The foot massage works the feet and calves and takes 45 minutes.";
  else if (id === "deep-tissue") why = "A firm, slow massage on the tight area. Tell the therapist if you want it lighter; they will follow you, not the other way round.";
  else if (id === "aroma") why = "Warm oil and a slow pace, with the head and shoulders given the most time. Good when the week is in your shoulders.";
  else if (id === "thai") why = "No oil, more stretching and movement. You keep loose clothing on, and you can go back out afterwards.";
  else if (id === "balinese") why = "A long, even session over the whole body. It is the one to pick when you want an hour and a quarter to yourself.";
  else if (id === "hot-stone") why = "Warm stones worked over the back with oil, so the heat gets into the muscle instead of just sitting on the skin.";
  else why = "Long, warm strokes at an easy pace. It settles a tired body rather than working hard on one spot.";
  if (firstTimer && id === "swedish") why += " Since it has been a while, this is a good one to start with.";
  if (ar) why += " You picked " + ar.name.toLowerCase() + ", so the room will be set that way.";
  return { treatment: t, why: why };
}

function startQuiz() {
  quiz = { side: null, area: null, feeling: null, last: null, want: null, salonTime: null, step: 0 };
  document.getElementById("quizSteps").style.display = "";
  document.getElementById("quizDots").style.display = "";
  var res = document.getElementById("quizResult");
  res.className = "result";
  res.innerHTML = "";
  showQuizStep(0);
  var host = document.getElementById("quiz");
  if (host) window.scrollTo({ top: Math.max(0, host.getBoundingClientRect().top + window.scrollY - 20), behavior: "smooth" });
}

function wireQuiz() {
  var host = document.getElementById("quiz");
  if (!host) return;
  renderQuizOptions();
  showQuizStep(0);
  host.addEventListener("click", function (e) {
    var b = e.target.closest(".opt");
    if (!b) return;
    if (b.hasAttribute("data-side")) {
      quiz.side = b.getAttribute("data-side");
      showQuizStep(quiz.side === "couple" ? "s1" : 1);
      return;
    }
    if (b.hasAttribute("data-want")) {
      quiz.want = b.getAttribute("data-want");
      showQuizStep("s2");
      return;
    }
    if (b.hasAttribute("data-time")) {
      quiz.salonTime = b.getAttribute("data-time");
      renderQuizResult(recommendSalon(quiz.want, quiz.salonTime));
      return;
    }
    if (b.hasAttribute("data-area")) {
      quiz.area = b.getAttribute("data-area");
      showQuizStep(2);
      return;
    }
    if (b.hasAttribute("data-feel")) {
      quiz.feeling = b.getAttribute("data-feel");
      showQuizStep(3);
      return;
    }
    if (b.hasAttribute("data-last")) {
      quiz.last = b.getAttribute("data-last");
      renderQuizResult(recommend(quiz.area, quiz.feeling, quiz.last));
    }
  });
}
function resetQuiz() {
  quiz = { side: null, area: null, feeling: null, last: null, want: null, salonTime: null, step: 0 };
  var res = document.getElementById("quizResult");
  res.className = "result";
  res.innerHTML = "";
  document.getElementById("quizSteps").style.display = "";
  document.getElementById("quizDots").style.display = "";
  showQuizStep(0);
}

/* ---- requests ---- */
function getRequests() {
  try { return JSON.parse(localStorage.getItem(REQ_STORE) || "[]"); } catch (e) { return []; }
}
function saveRequest(row) {
  var list = getRequests();
  list.unshift(row);
  if (list.length > 60) list = list.slice(0, 60);
  try { localStorage.setItem(REQ_STORE, JSON.stringify(list)); } catch (e) {}
}
function cleanPhone(v) {
  var d = (v || "").replace(/[^0-9]/g, "");
  if (d.length === 12 && d.slice(0, 2) === "91") d = d.slice(2);
  if (d.length === 11 && d.charAt(0) === "0") d = d.slice(1);
  return d;
}


/* ---- pressure dial ---- */
var PRESSURE_STORE = "zia_pressure";
var SLOT_STORE = "zia_slot";
function getPressure() {
  try { return localStorage.getItem(PRESSURE_STORE) || "medium"; } catch (e) { return "medium"; }
}
function pressureWord(p) {
  if (p === "soft") return "Soft, light and even";
  if (p === "firm") return "Firm, slow and deep";
  return "Medium, steady pressure";
}
function applyPressure(p) {
  document.documentElement.setAttribute("data-pressure", p);
  var all = document.querySelectorAll("#pressureDial .press");
  for (var i = 0; i < all.length; i++) all[i].className = all[i].getAttribute("data-p") === p ? "press on" : "press";
}

/* ---- which area a treatment works on ---- */
function areaFor(id) {
  if (id === "foot") return "legs";
  if (id === "deep-tissue" || id === "hot-stone") return "back";
  if (id === "aroma") return "neck";
  if (id === "couple") return "whole";
  return "whole";
}
function renderFigure() {
  var svg = document.getElementById("figure");
  if (!svg) return;
  var area = booking.treatmentId ? areaFor(booking.treatmentId) : "";
  var parts = svg.querySelectorAll("[data-area]");
  for (var i = 0; i < parts.length; i++) {
    var a = parts[i].getAttribute("data-area");
    var on = area === "whole" || (area && a === area);
    if (on) { parts[i].classList.add("on"); } else { parts[i].classList.remove("on"); }
  }
  var cap = document.getElementById("figureCap");
  if (cap) {
    cap.textContent = area
      ? (area === "whole" ? "This treatment works over the whole body." : (area === "back" ? "This treatment works on the lower back and the back of the body." : (area === "legs" ? "This treatment works on the legs and feet." : "This treatment works on the neck and shoulders.")))
      : "Pick a treatment and the figure shows where it works.";
  }
}

/* ---- the appointment card ---- */
function renderCard() {
  var card = document.getElementById("apptCard");
  if (!card) return;
  var t = booking.treatmentId ? treatmentById(booking.treatmentId) : null;
  var ar = aromaById(getAroma());
  var pr = getPressure();
  var set = function (id, v) { var el = document.getElementById(id); if (el) el.textContent = v; };
  set("cardTreatment", t ? t.name : "Not chosen yet");
  set("cardDuration", t ? t.time : "\u2014");
  set("cardAroma", ar ? ar.name : "Not chosen yet");
  set("cardPressure", pressureWord(pr));
  set("cardSlot", booking.slot || "Not chosen yet");
  set("cardDay", booking.day || "Any day");
  var priceTxt = "\u2014";
  if (t) {
    if (t.guests === 2) {
      var pair = couplePair();
      priceTxt = inr(priceNum(pair.a.price) + priceNum(pair.b.price)) + " (example, both)";
    } else {
      priceTxt = t.price + " (example)";
    }
  }
  set("cardPrice", priceTxt);
  var gRow = document.getElementById("cardGuestsRow");
  if (gRow) {
    if (t && t.guests === 2) {
      var pr2 = couplePair();
      gRow.style.display = "";
      set("cardGuests", "Two \u00b7 " + pr2.a.name + " + " + pr2.b.name);
    } else {
      gRow.style.display = "none";
    }
  }
  var sw = document.getElementById("cardSwatch");
  if (sw) sw.style.background = ar ? ar.accent : "#cfcabb";
  var ready = !!(t && booking.slot);
  card.setAttribute("data-ready", ready ? "yes" : "no");
  var walkBtn = document.getElementById("cardWalk");
  if (walkBtn) {
    walkBtn.textContent = t ? ("See what happens in " + t.name) : "See what happens";
    walkBtn.onclick = function () { if (booking.treatmentId) openWalkthrough(booking.treatmentId); };
  }
  var hint = document.getElementById("cardHint");
  if (hint) hint.textContent = ready
    ? "This is what the spa will receive. Check it before you send."
    : "Fill in a treatment and a time and this card completes.";
}

/* ---- your hour ---- */
function renderTimeline() {
  var host = document.getElementById("hourStrip");
  if (!host) return;
  var t = booking.treatmentId ? treatmentById(booking.treatmentId) : null;
  var mins = t ? parseInt(t.time, 10) || 60 : 60;
  var parts = [
    { name: "Two minutes to talk", pct: 8 },
    { name: "Oil and settling in", pct: 12 },
    { name: "The main work", pct: 64 },
    { name: "The quiet finish", pct: 16 }
  ];
  var h = '<p class="small muted" style="margin-bottom:12px">' + (t ? esc(t.name) + ", " + mins + " minutes, roughly like this:" : "A normal session, roughly like this:") + "</p>";
  h += '<div class="strip" id="stripBars">';
  for (var i = 0; i < parts.length; i++) {
    var m = Math.max(2, Math.round(mins * parts[i].pct / 100));
    h += '<div class="seg" style="--w:' + parts[i].pct + '%"><span class="seg-name">' + esc(parts[i].name) + "</span><span class=\"seg-min\">" + m + " min</span></div>";
  }
  h += "</div>";
  host.innerHTML = h;
  fillStrip();
}
function fillStrip() {
  var bars = document.getElementById("stripBars");
  if (!bars) return;
  var r = bars.getBoundingClientRect();
  if (r.top < window.innerHeight - 40) bars.classList.add("in");
}


/* ---- build the booking extras in place (kept in one file so the page stays simple) ---- */
function ensureBookingUI() {
  var flow = document.getElementById("bookFlow");
  if (!flow) return;

  if (!document.getElementById("apptCard")) {
    var slip = document.createElement("div");
    slip.className = "slip";
    slip.id = "apptCard";
    slip.innerHTML = '<div class="slip-top"><p class="eyebrow" style="margin:0">Your appointment</p><span class="swatch" id="cardSwatch"></span></div>'
      + '<h2 id="cardTreatment" style="margin:10px 0 14px">Not chosen yet</h2>'
      + '<ul class="slip-rows">'
      + "<li><span>Duration</span><span id=\"cardDuration\">&mdash;</span></li>"
      + '<li><span>Aroma</span><span id="cardAroma">Not chosen yet</span></li>'
      + '<li><span>Pressure</span><span id="cardPressure">Medium, steady pressure</span></li>'
      + '<li><span>Time</span><span id="cardSlot">Not chosen yet</span></li>'
      + '<li><span>Day</span><span id="cardDay">Any day</span></li>'
      + '<li><span>Price</span><span id="cardPrice">&mdash;</span></li>'
      + "</ul>"
      + '<p class="tiny" id="cardHint">Fill in a treatment and a time and this card completes.</p>'
      + '<p style="margin:10px 0 0"><button class="btn btn-ghost" type="button" id="cardWalk">See what happens</button></p>';
    flow.parentNode.insertBefore(slip, flow);
  }

  var step1 = flow.querySelector('.step[data-step="1"]');
  if (step1 && !document.getElementById("figure")) {
    var wrap = document.createElement("div");
    wrap.className = "figure-wrap";
    wrap.innerHTML = '<svg id="figure" viewBox="0 0 120 270" role="img" aria-label="Simple outline of a person, showing the area a treatment works on">'
      + '<circle cx="60" cy="26" r="15" data-area="neck"/>'
      + '<path d="M52 44 L52 58 L68 58 L68 44" data-area="neck"/>'
      + '<path d="M40 62 Q60 54 80 62 L84 118 Q60 128 36 118 Z" data-area="back"/>'
      + '<path d="M40 64 L26 116 L22 158" class="limb"/>'
      + '<path d="M80 64 L94 116 L98 158" class="limb"/>'
      + '<path d="M46 126 L42 196 L40 246" data-area="legs"/>'
      + '<path d="M74 126 L78 196 L80 246" data-area="legs"/>'
      + "</svg>"
      + '<p class="tiny" id="figureCap">Pick a treatment and the figure shows where it works.</p>';
    step1.appendChild(wrap);
  }

  var step2 = flow.querySelector('.step[data-step="2"]');
  if (step2 && !document.getElementById("pressureDial")) {
    var dial = document.createElement("div");
    dial.innerHTML = '<h3 style="margin:26px 0 8px">How firm do you like it?</h3>'
      + '<p class="small muted">The therapist starts where you set this and follows you from there.</p>'
      + '<div class="dial" id="pressureDial">'
      + '<button class="press" type="button" data-p="soft">Soft</button>'
      + '<button class="press on" type="button" data-p="medium">Medium</button>'
      + '<button class="press" type="button" data-p="firm">Firm</button>'
      + "</div>";
    step2.appendChild(dial);
  }

  if (!document.getElementById("hourStrip")) {
    var block = document.createElement("div");
    block.className = "block";
    block.style.marginTop = "28px";
    block.innerHTML = '<h3 style="margin-bottom:8px">Your hour</h3><div id="hourStrip"></div>'
      + '<p class="tiny mb0">A normal session, not a promise. The therapist follows what your body wants on the day.</p>';
    flow.parentNode.insertBefore(block, flow.nextSibling);
  }
}


/* ---- one set of line drawings, same stroke, same palette ---- */
function art(kind) {
  /* One drawn family: 96x96 grid, 3.2 stroke, round caps and joins,
     content kept inside 14..82 so every icon sits at the same optical size. */
  var ICONS = {
    oil:
      '<rect x="41" y="10" width="14" height="13" rx="4"/>' +
      '<path d="M44 23v7M52 23v7"/>' +
      '<rect x="30" y="30" width="36" height="54" rx="13"/>' +
      '<path d="M39 46h18"/>' +
      '<path d="M48 58c3.4 3.8 5.2 6.4 5.2 8.7a5.2 5.2 0 0 1-10.4 0c0-2.3 1.8-4.9 5.2-8.7z"/>',
    towel:
      '<rect x="22" y="28" width="52" height="19" rx="8"/>' +
      '<rect x="22" y="51" width="52" height="19" rx="8"/>' +
      '<path d="M36 28v19M36 51v19"/>' +
      '<path d="M50 60h16"/>',
    shirt:
      '<path d="M36 23 22 31l7 14 7-4v37h24V41l7 4 7-14-14-8"/>' +
      '<path d="M36 23c3 6 21 6 24 0"/>',
    mat:
      '<ellipse cx="48" cy="24" rx="17" ry="7"/>' +
      '<path d="M31 24v48a17 7 0 0 0 34 0V24"/>' +
      '<path d="M39 24c0-3 18-3 18 0"/>' +
      '<path d="M31 50h34"/>',
    cup:
      '<path d="M28 40h34v18a15 15 0 0 1-15 15h-4a15 15 0 0 1-15-15z"/>' +
      '<path d="M62 45h7a8 8 0 0 1 0 16h-7"/>' +
      '<path d="M38 32c4-4 0-8 4-12M50 32c4-4 0-8 4-12"/>' +
      '<path d="M22 78h46"/>',
    shower:
      '<path d="M20 20h8a16 16 0 0 1 16 16v6"/>' +
      '<path d="M28 42h32l-5 15H33z"/>' +
      '<path d="M36 61v8M44 63v10M52 61v8"/>',
    foot:
      '<path d="M46 34c9 0 14 7 14 15 0 6-2 9-2 14 0 8-5 13-12 13s-12-5-12-13c0-5-2-8-2-14 0-8 5-15 14-15z"/>' +
      '<circle cx="36" cy="22" r="4"/><circle cx="45" cy="19" r="4"/>' +
      '<circle cx="54" cy="21" r="4"/><circle cx="61" cy="27" r="3.4"/>',
    hand:
      '<path d="M34 80V54" />' +
      '<path d="M34 54 34 32a4.5 4.5 0 0 1 9 0v18"/>' +
      '<path d="M43 50 43 22a4.5 4.5 0 0 1 9 0v28"/>' +
      '<path d="M52 50 52 26a4.5 4.5 0 0 1 9 0v26"/>' +
      '<path d="M61 52 61 36a4.5 4.5 0 0 1 9 0v24"/>' +
      '<path d="M70 60v-4"/>' +
      '<path d="M34 60c-7-1-11 3-11 8s5 8 11 7"/>' +
      '<path d="M34 80h34a8 8 0 0 0 8-8V60"/>' +
      '<path d="M34 80a8 8 0 0 1-8-8V68"/>',
    forearm:
      '<path d="M14 34h16a10 10 0 0 1 10 10v8a10 10 0 0 1-10 10H14"/>' +
      '<path d="M40 44h20a10 10 0 0 1 10 10 10 10 0 0 1-10 10H40"/>' +
      '<path d="M50 44v20M60 46v16"/>' +
      '<path d="M70 54h6"/>',
    elbow:
      '<path d="M28 16v22a20 20 0 0 0 20 20h18"/>' +
      '<path d="M44 16v22a4 4 0 0 0 4 4h18"/>' +
      '<path d="M28 50a10 10 0 0 1 10 10"/>',
    knee:
      '<path d="M68 16v22a20 20 0 0 1-20 20H30"/>' +
      '<path d="M52 16v22a4 4 0 0 1-4 4H30"/>' +
      '<path d="M44 52a9 9 0 0 1 14 0"/>',
    lying:
      '<path d="M10 78h76"/>' +
      '<circle cx="28" cy="52" r="8"/>' +
      '<path d="M36 58h28l14 8"/>' +
      '<path d="M40 60l-8 14"/>' +
      '<path d="M36 70h40"/>',
    side:
      '<path d="M10 78h76"/>' +
      '<circle cx="26" cy="46" r="8"/>' +
      '<path d="M34 52c9-3 20-2 27 5l9 5"/>' +
      '<path d="M70 62l-4 16"/>' +
      '<path d="M70 62l12-2"/>' +
      '<path d="M36 54l-6 16"/>',
    seated:
      '<path d="M16 78h64"/>' +
      '<circle cx="46" cy="24" r="8"/>' +
      '<path d="M46 32v20"/>' +
      '<path d="M46 52h18v22"/>' +
      '<path d="M46 40l-10 14"/>' +
      '<path d="M36 54h22"/>',
    'legs-up':
      '<path d="M10 78h76"/>' +
      '<circle cx="26" cy="56" r="7"/>' +
      '<path d="M33 62h22"/>' +
      '<path d="M55 62l10-26 12 8"/>' +
      '<path d="M33 64l-6 12"/>',
    scissors:
      '<circle cx="26" cy="72" r="8"/><circle cx="46" cy="72" r="8"/>' +
      '<path d="M32 66 68 22"/><path d="M40 66 62 22"/>' +
      '<path d="M56 34h8"/>',
    comb:
      '<rect x="26" y="22" width="44" height="12" rx="4"/>' +
      '<path d="M34 34v32M44 34v32M54 34v32M64 34v26"/>',
    dryer:
      '<path d="M22 28h26a14 14 0 0 1 0 28H22z"/>' +
      '<path d="M48 42h16"/>' +
      '<path d="M34 56v22"/>' +
      '<path d="M68 34l8-4M70 42h10M68 50l8 4"/>',
    bottle:
      '<rect x="34" y="40" width="28" height="38" rx="6"/>' +
      '<path d="M43 40V28h10v12"/>' +
      '<path d="M43 24h10"/>' +
      '<path d="M40 56h16"/>',
    mask:
      '<path d="M32 34c0-7 8-11 16-11s16 4 16 11c0 15-8 30-16 30s-16-15-16-30z"/>' +
      '<path d="M40 42h3M53 42h3"/>' +
      '<path d="M43 56c3 2 7 2 10 0"/>',
    spool:
      '<rect x="30" y="28" width="36" height="42" rx="8"/>' +
      '<path d="M30 40h36M30 58h36"/>' +
      '<path d="M66 48c9 1 10 10 2 14"/>',
    strip:
      '<rect x="22" y="34" width="50" height="28" rx="6" transform="rotate(-8 47 48)"/>' +
      '<path d="M34 46l22 6"/>',
    mirror:
      '<ellipse cx="48" cy="38" rx="20" ry="24"/>' +
      '<path d="M48 62v14M36 78h24"/>',
    chair:
      '<path d="M34 26v30h28"/>' +
      '<path d="M62 56v22M38 56h28"/>' +
      '<path d="M34 78h10M56 78h10"/>',
    talk:
      '<path d="M14 78h68"/>' +
      '<circle cx="30" cy="34" r="7"/><path d="M30 41v20h12v15"/>' +
      '<circle cx="66" cy="34" r="7"/><path d="M66 41v20H54v15"/>' +
      '<path d="M40 30h16"/>'
  };
  var ALIAS = { hands: "hand", clothes: "shirt", thumbs: "forearm", feet: "foot", stretch: "legs-up", sitting: "seated" };
  var key = ICONS[kind] ? kind : (ALIAS[kind] || "towel");
  var body = ICONS[key];
  return '<svg class="art" viewBox="0 0 96 96" aria-hidden="true" fill="none" stroke="currentColor"'
    + ' stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">' + body + '</svg>';
}

/* ---- the walkthrough sheet ---- */
function openWalkthrough(tid) {
  var t = treatmentById(tid);
  var steps = (CONFIG.walkthroughs && CONFIG.walkthroughs[tid]) || [];
  if (!t || !steps.length) return;
  var old = document.getElementById("walkSheet");
  if (old) old.parentNode.removeChild(old);
  var sheet = document.createElement("div");
  sheet.className = "sheet";
  sheet.id = "walkSheet";
  var h = '<div class="sheet-in">'
    + '<div class="sheet-head"><div><p class="eyebrow" style="margin:0">What happens</p><h2 style="margin:6px 0 0">' + esc(t.name) + "</h2>"
    + '<p class="small muted" style="margin:6px 0 0">' + esc(t.time) + " &middot; " + esc(t.price) + " (example)</p></div>"
    + '<button class="sheet-x" type="button" id="walkClose" aria-label="Close">&times;</button></div>'
    + '<ol class="walk">';
  for (var i = 0; i < steps.length; i++) {
    h += '<li><span class="art-wrap">' + art(steps[i].art) + "</span><p>" + esc(steps[i].line) + "</p></li>";
  }
  h += "</ol>"
    + '<p class="tiny">A normal session for this treatment. The therapist follows what you want on the day.</p>'
    + '<p style="margin-top:14px">' + (document.getElementById("bookFlow")
        ? '<button class="btn btn-primary btn-block" type="button" id="walkBack">Back to your booking</button>'
        : '<a class="btn btn-primary btn-block" href="' + base() + "book/?t=" + esc(t.id) + '">Book ' + esc(t.name) + "</a>")
      + "</p>"
    + "</div>";
  sheet.innerHTML = h;
  document.body.appendChild(sheet);
  document.body.style.overflow = "hidden";
  var close = function () {
    if (sheet && sheet.parentNode) sheet.parentNode.removeChild(sheet);
    document.body.style.overflow = "";
  };
  document.getElementById("walkClose").addEventListener("click", close);
  var wb = document.getElementById("walkBack");
  if (wb) wb.addEventListener("click", function () {
    close();
    var f = document.getElementById("bookFlow");
    if (f) f.scrollIntoView({ block: "start" });
  });
  sheet.addEventListener("click", function (e) { if (e.target === sheet) close(); });
}

/* ---- booking ---- */
var booking = { step: 1, treatmentId: null, slot: null, name: "", phone: "", day: "", cpA: "swedish", cpB: "swedish" };

function priceNum(s) { return parseInt(String(s || "").replace(/[^0-9]/g, ""), 10) || 0; }
function inr(n) { return "\u20b9" + Number(n).toLocaleString("en-IN"); }
function isCouple() {
  var t = booking.treatmentId ? treatmentById(booking.treatmentId) : null;
  return !!(t && t.guests === 2);
}
function singleTreatments() {
  return CONFIG.treatments.filter(function (t) { return !t.guests; });
}
function couplePair() {
  var a = treatmentById(booking.cpA) || singleTreatments()[0];
  var b = treatmentById(booking.cpB) || a;
  return { a: a, b: b };
}
/* The couple booking: two people, two treatments, one slot. */
function renderCoupleBox() {
  var box = document.getElementById("coupleBox");
  if (!box) return;
  if (!isCouple()) { box.innerHTML = ""; return; }
  var list = singleTreatments();
  function opts(cur) {
    var h = "";
    for (var i = 0; i < list.length; i++) {
      h += '<option value="' + list[i].id + '"' + (cur === list[i].id ? " selected" : "") + ">"
        + esc(list[i].name) + " \u00b7 " + esc(list[i].time) + "</option>";
    }
    return h;
  }
  box.innerHTML = '<div class="couple-box">'
    + '<p class="eyebrow">' + esc(CONFIG.couple.heading) + "</p>"
    + '<p class="small muted">' + esc(CONFIG.couple.lede) + "</p>"
    + '<label for="cpA">Guest one</label><select id="cpA">' + opts(booking.cpA) + "</select>"
    + '<label for="cpB">Guest two</label><select id="cpB">' + opts(booking.cpB) + "</select>"
    + '<p class="tiny mb0">' + esc(CONFIG.couple.note) + "</p></div>";
  var a = document.getElementById("cpA"), b = document.getElementById("cpB");
  if (a) a.addEventListener("change", function () { booking.cpA = a.value; renderCard(); });
  if (b) b.addEventListener("change", function () { booking.cpB = b.value; renderCard(); });
}

function bookingEls() {
  return {
    flow: document.getElementById("bookFlow"),
    steps: document.querySelectorAll("#bookFlow .steps li"),
    panes: document.querySelectorAll("#bookFlow .step"),
    back: document.getElementById("bkBack"),
    next: document.getElementById("bkNext"),
    msg: document.getElementById("bkMsg")
  };
}
function showStep(n) {
  var e = bookingEls();
  if (!e.flow) return;
  booking.step = n;
  for (var i = 0; i < e.panes.length; i++) {
    e.panes[i].className = e.panes[i].getAttribute("data-step") == n ? "step on" : "step";
  }
  for (var j = 0; j < e.steps.length; j++) {
    var num = parseInt(e.steps[j].getAttribute("data-step"), 10);
    e.steps[j].className = num === n ? "on" : (num < n ? "done" : "");
  }
  e.back.style.visibility = n === 1 ? "hidden" : "visible";
  e.next.textContent = n === 3 ? "Send on WhatsApp" : "Next";
  e.msg.textContent = "";
  e.msg.className = "formmsg";
  renderCard();
  window.scrollTo({ top: Math.max(0, e.flow.getBoundingClientRect().top + window.scrollY - 70), behavior: "smooth" });
}
function renderTreatmentChoices() {
  var box = document.getElementById("bkTreatments");
  if (!box) return;
  var h = "";
  for (var i = 0; i < CONFIG.treatments.length; i++) {
    var t = CONFIG.treatments[i];
    h += '<button type="button" class="choice' + (booking.treatmentId === t.id ? " on" : "") + '" data-t="' + t.id + '">'
      + "<strong>" + esc(t.name) + "</strong><span>" + esc(t.time) + " &middot; " + esc(t.price) + "</span></button>";
  }
  box.innerHTML = h;
  box.onclick = function (ev) {
    var b = ev.target.closest(".choice");
    if (!b) return;
    booking.treatmentId = b.getAttribute("data-t");
    renderTreatmentChoices();
    renderCoupleBox();
    renderFigure();
    renderCard();
    renderTimeline();
  };
}
function renderSlotChoices() {
  var box = document.getElementById("bkSlots");
  if (!box) return;
  var h = "";
  for (var i = 0; i < CONFIG.slots.length; i++) {
    var s = CONFIG.slots[i];
    h += '<button type="button" class="choice' + (booking.slot === s.time ? " on" : "") + '" data-slot="' + esc(s.time) + '"' + (s.taken ? " disabled" : "") + ">"
      + "<strong>" + esc(s.time) + "</strong>"
      + '<span class="' + (s.taken ? "taken" : "") + '">' + (s.taken ? "Taken" : "Free") + "</span></button>";
  }
  box.innerHTML = h;
  box.onclick = function (ev) {
    var b = ev.target.closest(".choice");
    if (!b || b.disabled) return;
    booking.slot = b.getAttribute("data-slot");
    try { localStorage.setItem(SLOT_STORE, booking.slot); } catch (e) {}
    renderSlotChoices();
    renderCard();
  };
}
function wireBooking() {
  ensureBookingUI();
  var e = bookingEls();
  if (!e.flow) return;
  var q = new URLSearchParams(location.search).get("t");
  if (q && treatmentById(q)) booking.treatmentId = q;
  try {
    var savedSlot = localStorage.getItem(SLOT_STORE);
    if (savedSlot && CONFIG.slots.some(function (x) { return x.time === savedSlot && !x.taken; })) booking.slot = savedSlot;
  } catch (e) {}
  renderTreatmentChoices();
  renderCoupleBox();
  renderSlotChoices();
  applyPressure(getPressure());
  var dial = document.getElementById("pressureDial");
  if (dial) {
    dial.addEventListener("click", function (ev) {
      var b = ev.target.closest(".press");
      if (!b) return;
      var p = b.getAttribute("data-p");
      try { localStorage.setItem(PRESSURE_STORE, p); } catch (e) {}
      applyPressure(p);
      renderCard();
    });
  }
  var dayInput = document.getElementById("bkDay");
  if (dayInput) {
    dayInput.addEventListener("input", function () { booking.day = dayInput.value.trim(); renderCard(); });
  }
  renderFigure();
  renderCard();
  renderTimeline();
  window.addEventListener("scroll", fillStrip, { passive: true });
  showStep(1);
  e.back.addEventListener("click", function () { if (booking.step > 1) showStep(booking.step - 1); });
  e.next.addEventListener("click", function () {
    if (booking.step === 1) {
      if (!booking.treatmentId) { e.msg.textContent = "Pick a treatment first."; return; }
      showStep(2); return;
    }
    if (booking.step === 2) {
      if (!booking.slot) { e.msg.textContent = "Pick a time that is free."; return; }
      showStep(3); return;
    }
    var name = document.getElementById("bkName");
    var phone = document.getElementById("bkPhone");
    var day = document.getElementById("bkDay");
    var bad = false;
    e.msg.className = "formmsg";
    if (name.value.trim().length < 2) { name.className = "bad"; bad = true; } else { name.className = ""; }
    var p = cleanPhone(phone.value);
    if (!/^[6-9][0-9]{9}$/.test(p)) { phone.className = "bad"; bad = true; } else { phone.className = ""; }
    if (bad) { e.msg.textContent = "Please add your name and a 10 digit mobile number."; return; }

    var t = treatmentById(booking.treatmentId);
    var when = new Date().toLocaleString("en-IN", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
    var ar = aromaById(getAroma());
    var stampCount = addStamp();
    var pair = (t.guests === 2) ? couplePair() : null;
    var treatLine = pair ? (t.name + " (" + t.time + ") - two guests: " + pair.a.name + " + " + pair.b.name) : (t.name + " (" + t.time + ")");
    var priceLine = pair ? (inr(priceNum(pair.a.price) + priceNum(pair.b.price)) + " for both (example)") : (t.price + " (example)");
    saveRequest({ name: name.value.trim(), treatment: treatLine, slot: booking.slot, day: day.value.trim(), phone: p, when: when, aroma: ar ? ar.name : "", pressure: pressureWord(getPressure()), ref: getRef(), stamps: stampCount });

    var text = "Booking request - " + CONFIG.spa.name + ", " + CONFIG.spa.branch + "\n"
      + "Name: " + name.value.trim() + "\n"
      + "Treatment: " + treatLine + "\n"
      + (pair ? "Guests: 2, one room\n" : "")
      + "Preferred time: " + booking.slot + "\n"
      + "Preferred day: " + (day.value.trim() || "Any day") + "\n"
      + (ar ? "Room light: " + ar.name + "\n" : "")
      + "Pressure: " + pressureWord(getPressure()) + "\n"
      + "Price: " + priceLine + "\n"
      + "Phone: " + p + "\n"
      + "Bring-a-friend code: " + getRef();
    window.open("https://wa.me/" + CONFIG.spa.phone1raw + "?text=" + encodeURIComponent(text), "_blank");
    e.msg.className = "formmsg ok";
    e.msg.textContent = "Opening WhatsApp to the spa. If nothing opens, call " + CONFIG.spa.phone1 + ".";
  });
}

/* ---- gift vouchers ---- */
function wireGifts() {
  var host = document.getElementById("giftApp");
  if (!host) return;
  var picked = null;
  var amounts = document.getElementById("amounts");
  var h = "";
  for (var i = 0; i < CONFIG.voucherAmounts.length; i++) {
    h += '<button class="amount" type="button" data-amt="' + esc(CONFIG.voucherAmounts[i]) + '">' + esc(CONFIG.voucherAmounts[i]) + "</button>";
  }
  amounts.innerHTML = h;
  amounts.addEventListener("click", function (e) {
    var b = e.target.closest(".amount");
    if (!b) return;
    picked = b.getAttribute("data-amt");
    var all = amounts.querySelectorAll(".amount");
    for (var k = 0; k < all.length; k++) all[k].className = all[k] === b ? "amount on" : "amount";
  });

  document.getElementById("giftForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var msg = document.getElementById("giftMsg");
    var to = document.getElementById("giftTo").value.trim();
    var note = document.getElementById("giftNote").value.trim();
    if (!picked) { msg.textContent = "Pick an amount first."; msg.className = "formmsg"; return; }
    var code = "ZS-" + Math.random().toString(36).slice(2, 6).toUpperCase() + "-" + new Date().getDate();
    var card = document.getElementById("voucher");
    card.innerHTML = '<div class="voucher-card">'
      + "<h3>Gift voucher</h3>"
      + '<p class="small" style="color:#3f5559;margin:0">' + esc(CONFIG.spa.name) + ", " + esc(CONFIG.spa.branch) + "</p>"
      + '<p class="amt">' + esc(picked) + "</p>"
      + (to ? '<p class="small" style="color:#3f5559;margin:0">For ' + esc(to) + "</p>" : "")
      + (note ? '<p class="msg">&ldquo;' + esc(note) + "&rdquo;</p>" : "")
      + '<p class="code">' + esc(code) + "</p>"
      + '<p class="tiny" style="color:#3f5559;margin-top:14px">Example voucher. The amount and the code are examples; the spa issues the real one at the desk.</p>'
      + "</div>"
      + '<p style="margin-top:16px"><a class="btn btn-primary btn-block" id="giftSend" href="#">Send it on WhatsApp</a></p>';
    card.className = "voucher on";
    var text = "Gift voucher request - " + CONFIG.spa.name + ", " + CONFIG.spa.branch + "\n"
      + "Amount: " + picked + "\n"
      + (to ? "For: " + to + "\n" : "")
      + (note ? "Message: " + note + "\n" : "")
      + "Code: " + code;
    document.getElementById("giftSend").href = "https://wa.me/" + CONFIG.spa.phone1raw + "?text=" + encodeURIComponent(text);
    msg.className = "formmsg ok";
    msg.textContent = "Voucher ready. Send it, or take a screenshot.";
  });
}

/* ---- front desk ---- */
function renderDesk() {
  var host = document.getElementById("deskApp");
  if (!host) return;
  var list = getRequests();
  var todayKey = new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short" });
  var today = 0;
  for (var i = 0; i < list.length; i++) if ((list[i].when || "").indexOf(todayKey) > -1) today++;

  var reqs = "";
  if (!list.length) reqs = '<p class="empty">No requests yet. A booking sent from this phone appears here.</p>';
  else {
    reqs = '<ul class="list">';
    for (var k = 0; k < list.length; k++) {
      var r = list[k];
      reqs += "<li><strong>" + esc(r.name) + " &middot; " + esc(r.phone) + '</strong><span class="when">' + esc(r.treatment) + " &middot; " + esc(r.slot) + (r.day ? " &middot; " + esc(r.day) : "") + (r.aroma ? " &middot; " + esc(r.aroma) : "") + (r.pressure ? " &middot; " + esc(r.pressure) : "") + '</span><span class="note">asked ' + esc(r.when) + (r.ref ? " &middot; code " + esc(r.ref) : "") + "</span>" + followUpFor(r) + "</li>";
    }
    reqs += "</ul>";
  }

  var taken = '<ul class="list">';
  for (var a = 0; a < CONFIG.slots.length; a++) {
    var s = CONFIG.slots[a];
    taken += "<li><strong>" + esc(s.time) + '</strong><span class="note">' + (s.taken ? "Taken (sample booking)" : "Free") + "</span></li>";
  }
  taken += "</ul>";

  host.innerHTML = '<p class="eyebrow">Front desk</p>'
    + "<h1 style=\"margin-bottom:10px\">Today at the spa</h1>"
    + '<p class="muted" style="font-size:19px">Requests sent from this phone are real. The sample bookings and slots below are examples.</p>'
    + '<div class="stat-row">'
    + '<div class="stat"><span class="num">' + today + '</span><span class="label">Requests today</span></div>'
    + '<div class="stat"><span class="num">' + list.length + '</span><span class="label">Requests waiting</span></div>'
    + '<div class="stat"><span class="num">' + CONFIG.slots.filter(function (x) { return x.taken; }).length + '</span><span class="label">Slots taken today</span></div>'
    + "</div>"
    + '<div class="block"><h3 style="margin-bottom:8px">Requests</h3>' + reqs + "</div>"
    + '<div class="block"><h3 style="margin-bottom:8px">Slots today</h3>' + taken + "</div>";
}

/* ---- settings ---- */
function getKey() {
  try { return localStorage.getItem(KEY_STORE) || ""; } catch (e) { return ""; }
}
function renderOwnerList() {
  var box = document.getElementById("ownerList");
  if (!box) return;
  var list = getRequests();
  if (!list.length) { box.innerHTML = '<p class="empty">No requests yet.</p>'; return; }
  var h = '<ul class="list">';
  for (var i = 0; i < list.length; i++) {
    var r = list[i];
    h += "<li><strong>" + esc(r.name) + " &middot; " + esc(r.phone) + '</strong><span class="when">' + esc(r.treatment) + " &middot; " + esc(r.slot) + '</span><span class="note">' + esc(r.when) + "</span></li>";
  }
  box.innerHTML = h + "</ul>";
}
function wireSettings() {
  var save = document.getElementById("saveKey");
  if (!save) return;
  var field = document.getElementById("groqKey");
  var msg = document.getElementById("keyMsg");
  field.value = getKey();
  document.getElementById("keyState").textContent = getKey() ? "A key is saved on this phone." : "No key saved yet.";
  save.addEventListener("click", function () {
    var v = field.value.trim();
    msg.className = "formmsg";
    if (v.length < 20) { msg.textContent = "That does not look like a Groq key. Keys start with gsk_."; return; }
    try { localStorage.setItem(KEY_STORE, v); } catch (e) {}
    document.getElementById("keyState").textContent = "A key is saved on this phone.";
    msg.className = "formmsg ok";
    msg.textContent = "Key saved. The assistant now answers in its own words.";
  });
  document.getElementById("clearKey").addEventListener("click", function () {
    try { localStorage.removeItem(KEY_STORE); } catch (e) {}
    field.value = "";
    document.getElementById("keyState").textContent = "No key saved yet.";
    msg.className = "formmsg ok";
    msg.textContent = "Key removed from this phone.";
  });
  document.getElementById("clearReq").addEventListener("click", function () {
    try { localStorage.removeItem(REQ_STORE); } catch (e) {}
    renderOwnerList();
  });
  renderOwnerList();
}

/* ---- speech ---- */
var currentUtterance = null;
function currentSpeechLang() {
  var l = lang();
  if (l === "kn") return "kn-IN";
  if (l === "hi") return "hi-IN";
  return "en-IN";
}
function isMuted() {
  try { return localStorage.getItem("zia_mute") === "1"; } catch (e) { return false; }
}
function voiceList() {
  try { return window.speechSynthesis.getVoices() || []; } catch (e) { return []; }
}
function pickVoice(l, voices) {
  voices = voices || voiceList();
  if (!voices.length) return null;
  var want = String(l || "en-IN").toLowerCase();
  var base = want.split("-")[0];
  var i, v, x;
  for (i = 0; i < voices.length; i++) { v = voices[i]; x = (v.lang || "").toLowerCase(); if (x === want) return v; }
  for (i = 0; i < voices.length; i++) { v = voices[i]; x = (v.lang || "").toLowerCase(); if (x.indexOf(base) === 0) return v; }
  /* No voice for this language on this phone: say so rather than reading
     Kannada text with an English voice. */
  if (base !== "en") return null;
  for (i = 0; i < voices.length; i++) { v = voices[i]; x = (v.lang || "").toLowerCase(); if (x.indexOf("en") === 0) return v; }
  return voices[0];
}
function speechAvailable() {
  return !!(window.speechSynthesis && typeof window.SpeechSynthesisUtterance !== "undefined");
}
function setVoiceState() {
  var el = document.getElementById("chatVoice");
  if (!el) return;
  if (!speechAvailable()) { el.textContent = "Voice: not available in this browser. Answers show as text."; el.className = "chat-note warn"; return; }
  if (isMuted()) { el.textContent = "Voice: off. Tap the speaker to turn it back on."; el.className = "chat-note"; return; }
  var v = pickVoice(currentSpeechLang(), voiceList());
  if (!v && voiceList().length) {
    el.textContent = "Voice: no " + speechLangName(currentSpeechLang()) + " voice on this phone. Answers show as text.";
    el.className = "chat-note warn";
    return;
  }
  el.textContent = v ? ("Voice: on, " + (v.name || v.lang) + ".") : "Voice: on. Loading the phone's voices\u2026";
  el.className = "chat-note";
}
function primeSpeech() {
  if (!speechAvailable()) return;
  try {
    window.speechSynthesis.getVoices();
    if (!primeSpeech.done) {
      primeSpeech.done = true;
      var warm = new window.SpeechSynthesisUtterance(" ");
      warm.volume = 0;
      warm.lang = currentSpeechLang();
      var wv = pickVoice(warm.lang);
      if (wv) { warm.voice = wv; warm.lang = wv.lang || warm.lang; }
      currentUtterance = warm;
      window.speechSynthesis.speak(warm);
    }
  } catch (e) {}
}
function speakNote(msg) {
  var note = document.getElementById("chatNote");
  if (!note) return;
  note.textContent = msg;
  note.className = "chat-note warn";
}
function speakAttempt(text, l, tries) {
  var synth = window.speechSynthesis;
  var voices = voiceList();
  if (!voices.length && tries < 4) { window.setTimeout(function () { speakAttempt(text, l, tries + 1); }, 350); return; }
  try {
    var u = new window.SpeechSynthesisUtterance(String(text));
    var v = pickVoice(l, voices);
    if (v) { u.voice = v; u.lang = v.lang || l; } else { u.lang = l; }
    u.rate = 0.95; u.pitch = 1; u.volume = 1;
    var started = false;
    u.onstart = function () { started = true; };
    u.onerror = function (ev) {
      var err = (ev && ev.error) ? ev.error : "";
      if (err && err !== "interrupted" && err !== "canceled") speakNote("The phone blocked the spoken reply (" + err + "). The answer is above as text.");
    };
    u.onend = function () { currentUtterance = null; if (!started) speakNote("The phone did not play the spoken reply. The answer is above as text."); };
    currentUtterance = u;
    if (synth.speaking || synth.pending) synth.cancel();
    window.setTimeout(function () {
      try { synth.resume(); synth.speak(u); } catch (e) { speakNote("The phone could not speak the reply. The answer is above as text."); }
    }, 80);
  } catch (e) { speakNote("The phone could not speak the reply. The answer is above as text."); }
}
function speechLangName(l) {
  var b = String(l || "").toLowerCase().split("-")[0];
  return b === "hi" ? "Hindi" : (b === "kn" ? "Kannada" : "English");
}
function speak(text) {
  if (!text) return;
  if (isMuted()) return;
  if (!speechAvailable()) { speakNote("This browser cannot speak out loud. The answer is above as text."); return; }
  if (voiceList().length && !pickVoice(currentSpeechLang(), voiceList())) {
    speakNote("This phone has no " + speechLangName(currentSpeechLang()) + " voice installed, so the reply is text only.");
    return;
  }
  speakAttempt(text, currentSpeechLang(), 0);
}

/* ---- assistant ---- */
var chatHistory = [];

function localAnswer(q) {
  var t = String(q || "").toLowerCase();
  var f = facts();
  var s = CONFIG.spa;
  function has() { for (var i = 0; i < arguments.length; i++) if (t.indexOf(arguments[i]) > -1) return true; return false; }
  if (has("pregnan", "injur", "surgery", "medic", "गर्भ", "चोट", "ಗರ್ಭ", "ಗಾಯ")) return f.care;
  if (has("price", "cost", "charge", "rate", "कितन", "कीमत", "खर्च", "ಎಷ್ಟು", "ದರ")) {
    return f.treatments + " " + "Prices are examples on this site; the spa confirms the price when you book.";
  }
  if (has("time", "open", "close", "hour", "when", "समय", "ಸಮಯ")) return f.timings;
  if (has("where", "address", "location", "direction", "reach", "कहाँ", "पता", "ಎಲ್ಲಿ", "ವಿಳಾಸ")) return f.where;
  if (has("phone", "call", "number", "contact", "whatsapp", "email", "फोन", "ನಂಬರ್")) return f.phone;
  if (has("book", "appointment", "slot", "reserve", "बुक", "अपॉइंट", "ಬುಕ್")) return f.book;
  if (has("first", "wear", "bring", "oil", "early", "पहली", "ಮೊದಲ")) return f.first;
  if (has("gift", "voucher", "coupon", "उपहार", "गिफ्ट", "ಉಡುಗೊರೆ")) return f.gift;
  if (has("swedish", "aroma", "thai", "deep", "balinese", "foot", "massage", "treatment", "मसाज", "उपचार", "ಮಸಾಜ್", "ಚಿಕಿತ್ಸೆ")) return f.treatments;
  return f.fallback;
}

function buildChat() {
  var fab = document.createElement("button");
  fab.className = "chat-fab";
  fab.type = "button";
  fab.textContent = "Ask the spa";

  var panel = document.createElement("div");
  panel.className = "chat-panel";
  panel.innerHTML = '<div class="chat-head"><div><strong>' + esc(CONFIG.spa.name) + "</strong>"
    + '<span id="chatSub">' + esc(CONFIG.spa.branch) + " &middot; English, हिंदी, ಕನ್ನಡ</span></div>"
    + '<div class="chat-tools"><button id="chatMute" type="button" aria-label="Turn spoken replies on or off">&#128266;</button>'
    + '<button class="chat-close" type="button" aria-label="Close">&times;</button></div></div>'
    + '<div id="chatLangs" style="display:flex;gap:8px;padding:12px 20px 0">'
    + '<button type="button" data-lang="en" style="font-family:inherit;font-size:15px;padding:9px 14px;border-radius:999px;border:0;background:#e6e2d6;color:#1d2a22;cursor:pointer">English</button>'
    + '<button type="button" data-lang="hi" style="font-family:inherit;font-size:15px;padding:9px 14px;border-radius:999px;border:0;background:#e6e2d6;color:#1d2a22;cursor:pointer">हिंदी</button>'
    + '<button type="button" data-lang="kn" style="font-family:inherit;font-size:15px;padding:9px 14px;border-radius:999px;border:0;background:#e6e2d6;color:#1d2a22;cursor:pointer">ಕನ್ನಡ</button>'
    + '</div>'
    + '<p class="chat-note" id="chatVoice"></p>'
    + '<div class="chat-body" id="chatBody"></div>'
    + '<p class="chat-note" id="chatNote"></p>'
    + '<button class="chat-book" type="button" id="chatBook">Book a treatment</button>'
    + '<form class="chat-foot" id="chatForm">'
    + '<button class="chat-mic" type="button" id="chatMic" aria-label="Speak your question">&#127908;</button>'
    + '<input id="chatInput" type="text" autocomplete="off" placeholder="Ask about treatments or booking">'
    + '<button class="chat-send" type="submit">Send</button></form>';

  document.body.appendChild(fab);
  document.body.appendChild(panel);

  var mic = document.getElementById("chatMic");
  var mute = document.getElementById("chatMute");
  var note = document.getElementById("chatNote");
  var input = document.getElementById("chatInput");
  if (isMuted()) mute.textContent = "\uD83D\uDD08";
  setVoiceState();
  if (window.speechSynthesis && window.speechSynthesis.addEventListener) {
    window.speechSynthesis.addEventListener("voiceschanged", setVoiceState);
  }

  fab.addEventListener("click", function () {
    primeSpeech();
    panel.classList.add("open");
    fab.style.display = "none";
    note.textContent = getKey() ? "" : "Answering from the spa's own details.";
    note.className = "chat-note";
    if (!chatHistory.length) pushBubble(facts().greeting, "out");
    setVoiceState();
    input.focus();
  });
  panel.querySelector(".chat-close").addEventListener("click", function () {
    panel.classList.remove("open");
    fab.style.display = "flex";
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    stopListening();
  });
  mute.addEventListener("click", function () {
    var m = !isMuted();
    try { localStorage.setItem("zia_mute", m ? "1" : "0"); } catch (e) {}
    mute.textContent = m ? "\uD83D\uDD08" : "\uD83D\uDD06";
    if (m && window.speechSynthesis) window.speechSynthesis.cancel();
    setVoiceState();
  });
  document.getElementById("chatBook").addEventListener("click", function () { location.href = base() + "book/"; });
  document.getElementById("chatForm").addEventListener("submit", function (e) {
    e.preventDefault();
    primeSpeech();
    askAssistant(input.value.trim());
  });
  var langRow = document.getElementById("chatLangs");
  if (langRow) {
    langRow.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-lang]");
      if (!b) return;
      window.SBLang = b.getAttribute("data-lang");
      var all = langRow.querySelectorAll("button[data-lang]");
      for (var i = 0; i < all.length; i++) {
        var on = all[i] === b;
        all[i].style.background = on ? "#1f3b2c" : "#e6e2d6";
        all[i].style.color = on ? "#eadfc9" : "#1d2a22";
      }
      var body = document.getElementById("chatBody");
      if (body && !window.SBUserAsked) {
        body.innerHTML = "";
        pushBubble(facts().greeting, "out");
      }
      setVoiceState();
    });
  }
  setupVoice(mic, input, note);
}

function askAssistant(text) {
  if (!text) return;
  var input = document.getElementById("chatInput");
  var note = document.getElementById("chatNote");
  if (!getKey()) {
    var local = localAnswer(text);
    input.value = "";
    window.SBUserAsked = true;
    pushBubble(text, "in");
    pushBubble(local, "out");
    note.textContent = "Answered from the spa's own details.";
    note.className = "chat-note";
    speak(local);
    return;
  }
  input.value = "";
  pushBubble(text, "in");
  var thinking = pushBubble("One moment\u2026", "out");
  chatHistory.push({ role: "user", content: text });
  var messages = [{ role: "system", content: systemPrompt() }].concat(chatHistory.slice(-8));
  callGroq(messages).then(function (reply) {
    thinking.textContent = reply;
    chatHistory.push({ role: "assistant", content: reply });
    speak(reply);
  }).catch(function (err) {
    thinking.textContent = (err && err.code === "badkey")
      ? "That key was not accepted. Please check it on the Settings page."
      : "I could not reach the assistant just now. Please call " + CONFIG.spa.phone1 + ".";
  });
}
function pushBubble(text, side) {
  var body = document.getElementById("chatBody");
  var p = document.createElement("p");
  p.className = "bub " + side;
  p.textContent = text;
  body.appendChild(p);
  body.scrollTop = body.scrollHeight;
  return p;
}
function systemPrompt() {
  var data = {
    spa: CONFIG.spa,
    treatments: CONFIG.treatments,
    slots: CONFIG.slots.map(function (s) { return { time: s.time, taken: s.taken }; }),
    firstVisit: CONFIG.firstVisit,
    voucherAmounts: CONFIG.voucherAmounts
  };
  return "You are the front desk assistant for " + CONFIG.spa.name + ", " + CONFIG.spa.branch + " branch, a Thai wellness spa in Bengaluru. "
    + "Answer in the language the person writes in: English, Hindi or Kannada. Warm, short sentences, no hard sell. "
    + "Use ONLY these facts: " + JSON.stringify(data) + " "
    + "Every price and duration is an example: say so when you give one. Never invent a Nagavara phone number; the only numbers are the two in the facts, which are the brand's lines. "
    + "Never make a medical claim, never promise a cure or a specific therapist, and never advise on pregnancy, injury, surgery or medication beyond telling them to call the spa first and speak to the therapist. "
    + "Keep answers under 55 words.";
}
function callGroq(messages) {
  var key = getKey();
  var models = ["llama-3.3-70b-versatile", "llama-3.1-8b-instant", "openai/gpt-oss-20b"];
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

/* ---- voice input ---- */
var recogniser = null;
var listening = false;
function stopListening() {
  listening = false;
  if (recogniser) { try { recogniser.stop(); } catch (e) {} }
  var mic = document.getElementById("chatMic");
  if (mic) mic.classList.remove("listening");
}
function setupVoice(mic, input, note) {
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!mic) return;
  if (!SR) { mic.style.display = "none"; return; }
  mic.addEventListener("click", function () {
    if (listening) { stopListening(); return; }
    primeSpeech();
    try {
      recogniser = new SR();
      recogniser.lang = currentSpeechLang();
      recogniser.interimResults = true;
      recogniser.maxAlternatives = 1;
      recogniser.continuous = false;
    } catch (e) { mic.style.display = "none"; return; }
    var heard = "";
    listening = true;
    mic.classList.add("listening");
    note.textContent = "Listening\u2026 speak now (" + currentSpeechLang() + ")";
    note.className = "chat-note";
    recogniser.onresult = function (ev) {
      heard = "";
      for (var i = 0; i < ev.results.length; i++) heard += ev.results[i][0].transcript;
      input.value = heard;
      if (ev.results[ev.results.length - 1].isFinal) {
        note.textContent = "Heard: \u201c" + heard.trim() + "\u201d";
        stopListening();
        if (heard.trim().length > 1) askAssistant(heard.trim());
      }
    };
    recogniser.onerror = function (ev) {
      stopListening();
      note.textContent = ev.error === "not-allowed"
        ? "Microphone permission was blocked. Allow it in the browser, or type instead."
        : "Did not catch that. Tap the mic and try again, or type.";
      note.className = "chat-note warn";
    };
    recogniser.onend = function () { stopListening(); };
    try { recogniser.start(); } catch (e) { stopListening(); }
  });
}


/* ---- room light: the page takes its colour, and the booking remembers it ---- */
var AROMA_STORE = "zia_aroma";
function getAroma() {
  try { return localStorage.getItem(AROMA_STORE) || ""; } catch (e) { return ""; }
}
function aromaById(id) {
  var list = CONFIG.aromas || [];
  for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
  return null;
}
function setAromaNote(id) {
  var note = document.getElementById("aromaNote");
  if (!note) return;
  var a = aromaById(id);
  if (!a) { note.textContent = ""; return; }
  var lean = treatmentById(a.leans);
  note.textContent = "The room will be " + a.name.toLowerCase() + ". Your booking carries the same note to the desk"
    + (lean ? ", and the suggestion leans towards " + lean.name.toLowerCase() : "") + ".";
}
function applyAroma(id) {
  var a = aromaById(id);
  if (!a) { document.documentElement.removeAttribute("data-aroma"); return; }
  document.documentElement.setAttribute("data-aroma", a.id);
  setAromaNote(a.id);
}
function renderAromas() {
  var host = document.getElementById("aromaList");
  if (!host) return;
  var current = getAroma();
  var h = "";
  for (var i = 0; i < CONFIG.aromas.length; i++) {
    var a = CONFIG.aromas[i];
    h += '<button class="aroma' + (current === a.id ? " on" : "") + '" type="button" data-aroma="' + a.id + '">'
      + '<strong><span class="dot" style="background:' + a.accent + '"></span>' + esc(a.name) + "</strong>"
      + "<span>" + esc(a.note) + "</span></button>";
  }
  host.innerHTML = h;
  host.onclick = function (ev) {
    var b = ev.target.closest(".aroma");
    if (!b) return;
    var id = b.getAttribute("data-aroma");
    try { localStorage.setItem(AROMA_STORE, id); } catch (e) {}
    applyAroma(id);
    renderAromas();
    setAromaNote(id);
  };
}

/* ---- the thirty-second calm ---- */
var calm = { timer: null, ctx: null, osc: null, gain: null, end: 0 };
function calmTone(on) {
  try {
    if (on) {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!calm.ctx) calm.ctx = new Ctx();
      if (calm.ctx.state === "suspended") calm.ctx.resume();
      calm.osc = calm.ctx.createOscillator();
      calm.gain = calm.ctx.createGain();
      calm.osc.type = "sine";
      calm.osc.frequency.value = 174;
      calm.gain.gain.value = 0;
      calm.osc.connect(calm.gain);
      calm.gain.connect(calm.ctx.destination);
      calm.osc.start();
      calm.gain.gain.linearRampToValueAtTime(0.035, calm.ctx.currentTime + 2.5);
    } else if (calm.osc) {
      try {
        calm.gain.gain.linearRampToValueAtTime(0, calm.ctx.currentTime + 1.2);
        calm.osc.stop(calm.ctx.currentTime + 1.4);
      } catch (e) {}
      calm.osc = null;
    }
  } catch (e) {}
}
function startCalm() {
  var ring = document.getElementById("calmRing");
  var count = document.getElementById("calmCount");
  var btn = document.getElementById("calmStart");
  var stop = document.getElementById("calmStop");
  if (!ring || calm.timer) return;
  calm.end = Date.now() + 30000;
  ring.classList.add("run");
  calmTone(true);
  if (btn) btn.style.display = "none";
  if (stop) stop.style.display = "inline-flex";
  count.textContent = "30";
  calm.timer = window.setInterval(function () {
    var left = Math.max(0, Math.round((calm.end - Date.now()) / 1000));
    count.textContent = left > 0 ? String(left) : "0";
    if (left <= 0) stopCalm(true);
  }, 250);
}
function stopCalm(done) {
  var ring = document.getElementById("calmRing");
  var btn = document.getElementById("calmStart");
  var stop = document.getElementById("calmStop");
  if (calm.timer) window.clearInterval(calm.timer);
  calm.timer = null;
  calmTone(false);
  if (ring) ring.classList.remove("run");
  if (btn) btn.style.display = "inline-flex";
  if (stop) stop.style.display = "none";
  if (done) {
    var after = document.getElementById("calmAfter");
    if (after) after.className = "after on";
  }
}

/* ---- stamp card and referral ---- */
var STAMP_STORE = "zia_stamps";
var REF_STORE = "zia_ref";
function getStamps() {
  try { return parseInt(localStorage.getItem(STAMP_STORE) || "0", 10) || 0; } catch (e) { return 0; }
}
function addStamp() {
  var n = getStamps() + 1;
  try { localStorage.setItem(STAMP_STORE, String(n)); } catch (e) {}
  return n;
}
function getRef() {
  var code = "";
  try { code = localStorage.getItem(REF_STORE) || ""; } catch (e) {}
  if (!code) {
    code = "ZS" + Math.random().toString(36).slice(2, 6).toUpperCase();
    try { localStorage.setItem(REF_STORE, code); } catch (e) {}
  }
  return code;
}
function renderStamps() {
  var host = document.getElementById("stampCard");
  if (!host) return;
  var n = getStamps();
  var need = CONFIG.loyalty.needed;
  var shown = Math.min(n, need);
  var h = "<h2 style=\"margin-bottom:6px\">Your card</h2>"
    + '<p class="muted" style="font-size:18px">' + esc(CONFIG.loyalty.line) + "</p><div class=\"stamps\">";
  for (var i = 0; i < need; i++) h += '<span class="stamp' + (i < shown ? " on" : "") + '">' + (i < shown ? "\u2713" : i + 1) + "</span>";
  h += "</div>";
  h += '<p class="small" style="margin-bottom:10px">' + (n >= need ? "<strong>Your next massage is free.</strong> Show this card at the desk." : (need - n) + " more to the free one.") + "</p>";
  h += '<p class="small muted" style="margin-bottom:6px">Bring a friend. Your code goes with every booking:</p>'
    + '<div class="referral"><code>' + esc(getRef()) + "</code><span class=\"tiny\">They mention it at the desk.</span></div>";
  host.innerHTML = h;
}

/* ---- the desk follow-up loop ---- */
function followUpFor(row) {
  var out = "";
  for (var i = 0; i < CONFIG.followUpLoop.length; i++) {
    var f = CONFIG.followUpLoop[i];
    var text = f.text.replace("{treatment}", row.treatment || "massage").replace("{slot}", row.slot || "your slot");
    out += '<div class="loop"><span class="when">' + esc(f.when) + "</span><h3 style=\"font-size:19px;margin-bottom:10px\">" + esc(f.head) + '</h3><p class="msgtext mb0">' + esc(text) + "</p></div>";
  }
  return out;
}

/* ---- boot ---- */
document.addEventListener("DOMContentLoaded", function () {
  markNav();
  applyAroma(getAroma());
  renderAromas();
  renderStamps();
  renderMenu();
  wireQuiz();
  wireBooking();
  wireGifts();
  renderDesk();
  wireSettings();
  buildChat();
});

/* ---- salon side of the quiz ---- */
function recommendSalon(want, time) {
  var t = treatmentById("couple") || CONFIG.treatments[0];
  var why = "Two tables in one room, two therapists, one start time, one bill. ";
  if (want === "same") why += "You picked the same treatment for both, which is the simplest to hold: one slot, one length, nothing to line up.";
  else if (want === "each") why += "Each of you picks on the booking page. The desk lines the two lengths up before it confirms.";
  else why += "If you cannot decide, the same treatment for both is the easiest to line up.";
  if (time === "long") why += " Ninety minutes is the one that does not feel cut short.";
  if (time === "open") why += " Take the later slot and you are not watching the clock.";
  var ar = aromaById(getAroma());
  if (ar) why += " The room can be set to " + ar.name.toLowerCase() + " if you ask.";
  return { treatment: t, why: why, couple: true };
}

function renderQuizResult(r) {
  var res = document.getElementById("quizResult");
  res.innerHTML = '<p class="eyebrow" style="margin-bottom:8px">Your pick</p>'
    + '<p class="rec">' + esc(r.treatment.name) + "</p>"
    + '<p class="why">' + esc(r.why) + "</p>"
    + '<p class="small muted" style="margin-top:10px">' + esc(r.treatment.time) + " &middot; " + esc(r.treatment.price) + " (example price). " + esc(r.treatment.oil) + ".</p>"
    + '<p style="margin-top:18px"><a class="btn btn-primary btn-block" href="' + base() + "book/?t=" + esc(r.treatment.id) + '">Book ' + esc(r.treatment.name) + "</a></p>"
    + '<p style="margin-top:10px"><button class="btn btn-ghost btn-block" type="button" id="quizAgain">Start again</button></p>';
  document.getElementById("quizSteps").style.display = "none";
  document.getElementById("quizDots").style.display = "none";
  res.className = "result on";
  var again = document.getElementById("quizAgain");
  if (again) again.addEventListener("click", resetQuiz);
}
