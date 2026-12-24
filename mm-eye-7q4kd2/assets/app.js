/* M M Eye Clinic - shared page behaviour. Reads CONFIG from config.js */

var KEY_STORE = "mmeye_groq_key";
var ENQ_STORE = "mmeye_enquiries";

function esc(s) {
  return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function needById(id) {
  for (var i = 0; i < CONFIG.needs.length; i++) if (CONFIG.needs[i].id === id) return CONFIG.needs[i];
  return null;
}
function base() {
  var b = document.body.getAttribute("data-base");
  return b == null ? "" : b;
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

/* ---- follow-up sequence and yearly recall, from CONFIG ---- */
function renderFollowUp() {
  var host = document.getElementById("followUp");
  if (!host) return;
  var f = CONFIG.followUp;
  var h = '<span class="sample-tag">Sample sequence</span>'
    + "<h2>" + esc(f.title) + "</h2>"
    + '<p class="lede muted">' + esc(f.subtitle) + "</p>"
    + '<ol class="seq">';
  for (var i = 0; i < f.steps.length; i++) {
    var st = f.steps[i];
    h += "<li>"
      + '<span class="when">' + esc(st.when) + "</span>"
      + '<div class="bubble"><h3>' + esc(st.head) + "</h3><ul class=\"msg\">";
    for (var j = 0; j < st.lines.length; j++) h += "<li>" + esc(st.lines[j]) + "</li>";
    h += "</ul></div></li>";
  }
  h += "</ol><p class=\"tiny\">" + esc(f.footer) + "</p>";
  host.innerHTML = h;
}

function renderRecall() {
  var host = document.getElementById("recall");
  if (!host) return;
  var r = CONFIG.recall;
  var h = '<div class="recall"><span class="sample-tag">Sample recall</span>'
    + "<h3>" + esc(r.title) + "</h3>"
    + '<p class="small muted">' + esc(r.subtitle) + "</p><ul class=\"msg\">";
  for (var i = 0; i < r.lines.length; i++) h += "<li style=\"font-size:19px;margin-bottom:10px\">" + esc(r.lines[i]) + "</li>";
  h += "</ul><p class=\"tiny mb0\">" + esc(r.footer) + "</p></div>";
  host.innerHTML = h;
}

/* ---- five questions ---- */
var qaLang = "en";
var qaIndex = 0;
function renderQA() {
  var tabs = document.getElementById("qaTabs");
  var box = document.getElementById("qaAnswer");
  if (!tabs || !box) return;
  var list = CONFIG.fiveQuestions[qaLang];
  var h = "";
  for (var i = 0; i < list.length; i++) {
    h += '<button class="tab' + (i === qaIndex ? " on" : "") + '" data-i="' + i + '">' + esc(list[i].q) + "</button>";
  }
  tabs.innerHTML = h;
  box.textContent = list[qaIndex].a;
}
function wireQA() {
  var tabs = document.getElementById("qaTabs");
  if (!tabs) return;
  tabs.addEventListener("click", function (e) {
    var b = e.target.closest(".tab");
    if (!b) return;
    qaIndex = parseInt(b.getAttribute("data-i"), 10);
    renderQA();
  });
  var langs = document.getElementById("qaLangs");
  if (langs) {
    langs.addEventListener("click", function (e) {
      var b = e.target.closest(".lang");
      if (!b) return;
      qaLang = b.getAttribute("data-lang");
      window.SBLang = qaLang;
      qaIndex = 0;
      var all = langs.querySelectorAll(".lang");
      for (var i = 0; i < all.length; i++) all[i].className = all[i] === b ? "lang on" : "lang";
      renderQA();
    });
  }
  renderQA();
}

/* ---- enquiries ---- */
function getEnquiries() {
  try { return JSON.parse(localStorage.getItem(ENQ_STORE) || "[]"); } catch (e) { return []; }
}
function saveEnquiry(row) {
  var list = getEnquiries();
  list.unshift(row);
  if (list.length > 60) list = list.slice(0, 60);
  try { localStorage.setItem(ENQ_STORE, JSON.stringify(list)); } catch (e) {}
}
function cleanPhone(v) {
  var d = (v || "").replace(/[^0-9]/g, "");
  if (d.length === 12 && d.slice(0, 2) === "91") d = d.slice(2);
  if (d.length === 11 && d.charAt(0) === "0") d = d.slice(1);
  return d;
}

/* ---- three step booking ---- */
var booking = { step: 1, needId: null, slot: null, name: "", phone: "", day: "" };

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
  window.scrollTo({ top: Math.max(0, e.flow.getBoundingClientRect().top + window.scrollY - 80), behavior: "smooth" });
}
function renderNeeds() {
  var box = document.getElementById("bkNeeds");
  if (!box) return;
  var h = "";
  for (var i = 0; i < CONFIG.needs.length; i++) {
    var c = CONFIG.needs[i];
    h += '<button type="button" class="choice' + (booking.needId === c.id ? " on" : "") + '" data-need="' + c.id + '">'
      + "<strong>" + esc(c.name) + "</strong><span>" + esc(c.note) + "</span></button>";
  }
  box.innerHTML = h;
  box.onclick = function (ev) {
    var b = ev.target.closest(".choice");
    if (!b) return;
    booking.needId = b.getAttribute("data-need");
    renderNeeds();
  };
}
function renderSlots() {
  var box = document.getElementById("bkSlots");
  if (!box) return;
  var h = "";
  for (var i = 0; i < CONFIG.slots.length; i++) {
    var t = CONFIG.slots[i];
    h += '<button type="button" class="choice' + (booking.slot === t ? " on" : "") + '" data-slot="' + esc(t) + '"><strong>' + esc(t) + "</strong></button>";
  }
  box.innerHTML = h;
  box.onclick = function (ev) {
    var b = ev.target.closest(".choice");
    if (!b) return;
    booking.slot = b.getAttribute("data-slot");
    renderSlots();
  };
}
function wireBooking() {
  var e = bookingEls();
  if (!e.flow) return;
  renderNeeds();
  renderSlots();
  showStep(1);
  e.back.addEventListener("click", function () { if (booking.step > 1) showStep(booking.step - 1); });
  e.next.addEventListener("click", function () {
    if (booking.step === 1) {
      if (!booking.needId) { e.msg.textContent = "Choose what you need first."; return; }
      showStep(2); return;
    }
    if (booking.step === 2) {
      if (!booking.slot) { e.msg.textContent = "Choose a morning or an evening time."; return; }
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
    if (bad) { e.msg.textContent = "Please add the patient's name and a 10 digit mobile number."; return; }

    var need = needById(booking.needId);
    var when = new Date().toLocaleString("en-IN", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
    saveEnquiry({ name: name.value.trim(), need: need.name, slot: booking.slot, day: day.value.trim(), phone: p, when: when });

    var text = "Appointment request - " + CONFIG.centre.name + "\n"
      + "Patient: " + name.value.trim() + "\n"
      + "For: " + need.name + "\n"
      + "Preferred time: " + booking.slot + "\n"
      + "Preferred day: " + (day.value.trim() || "Any day") + "\n"
      + "Phone: " + p;
    window.open("https://wa.me/" + CONFIG.centre.waNumber + "?text=" + encodeURIComponent(text), "_blank");
    e.msg.className = "formmsg ok";
    e.msg.textContent = "Opening WhatsApp to the clinic. If nothing opens, call " + CONFIG.centre.phone + ".";
  });
}

/* ---- owner dashboard ---- */
function renderAdmin() {
  var host = document.getElementById("adminApp");
  if (!host) return;
  var list = getEnquiries();
  var d = CONFIG.dashboard;
  var today = new Date().toDateString();
  var todayCount = 0;
  for (var i = 0; i < list.length; i++) {
    var when = list[i].when || "";
    if (when.indexOf(new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short" })) > -1) todayCount++;
  }

  var enq = "";
  if (!list.length) {
    enq = '<p class="empty">No appointment requests yet. A request sent from this phone appears here.</p>';
  } else {
    enq = '<ul class="list">';
    for (var k = 0; k < list.length; k++) {
      var r = list[k];
      enq += "<li><strong>" + esc(r.name) + " &middot; " + esc(r.phone) + "</strong>"
        + '<span class="when">' + esc(r.need) + "</span>"
        + '<span class="note">' + esc(r.slot) + (r.day ? " &middot; " + esc(r.day) : "") + " &middot; asked " + esc(r.when) + "</span></li>";
    }
    enq += "</ul>";
  }

  var fu = '<ul class="list">';
  for (var a = 0; a < d.followUpsThisWeek.length; a++) {
    fu += "<li><strong>" + esc(d.followUpsThisWeek[a].name) + '</strong><span class="when">' + esc(d.followUpsThisWeek[a].when) + '</span><span class="note">' + esc(d.followUpsThisWeek[a].note) + "</span></li>";
  }
  fu += "</ul>";

  var rc = '<ul class="list">';
  for (var b = 0; b < d.recallsThisMonth.length; b++) {
    rc += "<li><strong>" + esc(d.recallsThisMonth[b].name) + '</strong><span class="when">' + esc(d.recallsThisMonth[b].when) + '</span><span class="note">' + esc(d.recallsThisMonth[b].note) + "</span></li>";
  }
  rc += "</ul>";

  host.innerHTML = '<span class="sample-tag">Sample dashboard</span>'
    + '<h1 style="margin-bottom:10px">Today at the clinic</h1>'
    + '<p class="lede muted">Appointment requests are real, sent from this phone. The follow-up and recall lists are samples.</p>'
    + '<div class="stat-row">'
    + '<div class="stat"><span class="num">' + todayCount + "</span><span class=\"label\">Appointment requests today</span></div>"
    + '<div class="stat"><span class="num">' + d.followUpsThisWeek.length + "</span><span class=\"label\">Follow-ups due this week</span></div>"
    + '<div class="stat"><span class="num">' + d.recallsThisMonth.length + "</span><span class=\"label\">Recalls due this month</span></div>"
    + "</div>"
    + '<div class="card"><h3>Appointment requests</h3>' + enq + "</div>"
    + '<div class="card"><h3>Follow-ups due this week</h3>' + fu + "</div>"
    + '<div class="card"><h3>Recalls due this month</h3>' + rc + "</div>"
    + '<p class="tiny">Follow-up and recall names are placeholders. The clinic\'s real list would come from its records.</p>';
}

/* ---- settings ---- */
function getKey() {
  try { return localStorage.getItem(KEY_STORE) || ""; } catch (e) { return ""; }
}
function renderOwnerList() {
  var box = document.getElementById("ownerList");
  if (!box) return;
  var list = getEnquiries();
  if (!list.length) { box.innerHTML = '<p class="empty">No appointment requests yet.</p>'; return; }
  var h = '<ul class="list">';
  for (var i = 0; i < list.length; i++) {
    var r = list[i];
    h += "<li><strong>" + esc(r.name) + " &middot; " + esc(r.phone) + '</strong><span class="when">' + esc(r.need) + '</span><span class="note">' + esc(r.slot) + " &middot; " + esc(r.when) + "</span></li>";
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
    msg.textContent = "Key saved. The assistant now answers in its own words on this phone.";
  });
  document.getElementById("clearKey").addEventListener("click", function () {
    try { localStorage.removeItem(KEY_STORE); } catch (e) {}
    field.value = "";
    document.getElementById("keyState").textContent = "No key saved yet.";
    msg.className = "formmsg ok";
    msg.textContent = "Key removed from this phone.";
  });
  document.getElementById("clearEnq").addEventListener("click", function () {
    try { localStorage.removeItem(ENQ_STORE); } catch (e) {}
    renderOwnerList();
  });
  renderOwnerList();
}

/* ---- assistant ---- */
var chatHistory = [];

function currentSpeechLang() {
  var l = window.SBLang || "en";
  if (l === "kn") return "kn-IN";
  if (l === "hi") return "hi-IN";
  return "en-IN";
}
function isMuted() {
  try { return localStorage.getItem("mmeye_mute") === "1"; } catch (e) { return false; }
}

/* Speech: pick a real installed voice, wait for the voice list when Chrome
   has not loaded it yet, and never speak into a language with no voice. */
var currentUtterance = null;

function voiceList() {
  try { return window.speechSynthesis.getVoices() || []; } catch (e) { return []; }
}
function pickVoice(lang, voices) {
  voices = voices || voiceList();
  if (!voices.length) return null;
  var want = String(lang || "en-IN").toLowerCase();
  var base = want.split("-")[0];
  var i, v, l;
  for (i = 0; i < voices.length; i++) { v = voices[i]; l = (v.lang || "").toLowerCase(); if (l === want) return v; }
  for (i = 0; i < voices.length; i++) { v = voices[i]; l = (v.lang || "").toLowerCase(); if (l.indexOf(base) === 0) return v; }
  for (i = 0; i < voices.length; i++) { v = voices[i]; l = (v.lang || "").toLowerCase(); if (l.indexOf("en") === 0) return v; }
  return voices[0];
}
function speechAvailable() {
  return !!(window.speechSynthesis && typeof window.SpeechSynthesisUtterance !== "undefined");
}
function setVoiceState() {
  var el = document.getElementById("chatVoice");
  if (!el) return;
  if (!speechAvailable()) {
    el.textContent = "Voice: not available in this browser. Answers show as text.";
    el.className = "chat-note warn";
    return;
  }
  if (isMuted()) {
    el.textContent = "Voice: off. Tap the speaker to turn it back on.";
    el.className = "chat-note";
    return;
  }
  var v = pickVoice(currentSpeechLang(), voiceList());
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
function speakAttempt(text, lang, tries) {
  var synth = window.speechSynthesis;
  var voices = voiceList();
  if (!voices.length && tries < 4) {
    window.setTimeout(function () { speakAttempt(text, lang, tries + 1); }, 350);
    return;
  }
  try {
    var u = new window.SpeechSynthesisUtterance(String(text));
    var v = pickVoice(lang, voices);
    if (v) { u.voice = v; u.lang = v.lang || lang; } else { u.lang = lang; }
    u.rate = 0.95; u.pitch = 1; u.volume = 1;
    var started = false;
    u.onstart = function () { started = true; };
    u.onerror = function (ev) {
      var err = (ev && ev.error) ? ev.error : "";
      if (err && err !== "interrupted" && err !== "canceled") {
        speakNote("The phone blocked the spoken reply (" + err + "). The answer is above as text.");
      }
    };
    u.onend = function () {
      currentUtterance = null;
      if (!started) speakNote("The phone did not play the spoken reply. The answer is above as text.");
    };
    currentUtterance = u;
    if (synth.speaking || synth.pending) synth.cancel();
    window.setTimeout(function () {
      try { synth.resume(); synth.speak(u); }
      catch (e) { speakNote("The phone could not speak the reply. The answer is above as text."); }
    }, 80);
  } catch (e) {
    speakNote("The phone could not speak the reply. The answer is above as text.");
  }
}
function speak(text) {
  if (!text) return;
  if (isMuted()) return;
  if (!speechAvailable()) { speakNote("This browser cannot speak out loud. The answer is above as text."); return; }
  speakAttempt(text, currentSpeechLang(), 0);
}

/* Answers from the clinic's own details when no key is set. */
function localAnswer(q) {
  var t = String(q || "").toLowerCase();
  var c = CONFIG.centre;
  function has() {
    for (var i = 0; i < arguments.length; i++) if (t.indexOf(arguments[i]) > -1) return true;
    return false;
  }
  if (has("pain", "red", "sudden", "bleeding", "injury", "emergency", "दर्द", "ನೋವು", "ತುರ್ತು")) {
    return "For pain, sudden loss of sight, or an injury, call the clinic now on " + c.phone + ". If the clinic is closed, go to the nearest hospital.";
  }
  if (has("timing", "time", "open", "close", "hours", "when", "समय", "ಸಮಯ")) {
    return "The clinic sees patients " + c.hours + ". Sunday closed. The clinic's timings are an example on this site, so call " + c.phone + " before coming.";
  }
  if (has("where", "address", "location", "direction", "reach", "कहाँ", "पता", "ಎಲ್ಲಿ", "ವಿಳಾಸ")) {
    return c.name + " is at " + c.address + ", " + c.area + ". The visit page has directions and a call button.";
  }
  if (has("book", "appointment", "visit", "slot", "अपॉइंट", "अपಾಯಿಂಟ್")) {
    return "Book on the booking page in three steps, or call " + c.phone + ". The clinic confirms the day and time on WhatsApp.";
  }
  if (has("bring", "carry", "glasses", "report", "साथ", "ತರಬೇಕು")) {
    return "Bring your glasses, any eye drops you use, and reports from another doctor. Come with someone if you can, because the drops used for the test blur your vision for a few hours.";
  }
  if (has("follow", "after surgery", "operation", "cataract", "drops", "मोतियाबिंद", "ಶಸ್ತ್ರ")) {
    return "After cataract surgery the clinic sends a message on WhatsApp on the day of surgery, then at day 1, day 7 and day 30, with the drop timings and when to come in. The whole sequence is on the home page. For anything urgent, call " + c.phone + ".";
  }
  if (has("cost", "fee", "charge", "price", "payment", "खर्च", "फीस", "ಖರ್ಚು", "ಶುಲ್ಕ")) {
    return "The clinic tells you the charge before anything is done. Ask on the phone on " + c.phone + " or at the desk when you arrive.";
  }
  if (has("phone", "call", "number", "contact", "whatsapp", "फोन", "ನಂಬರ್")) {
    return "Call or message the clinic on " + c.phone + ".";
  }
  return "I can help with timings, the address, booking a visit, what to bring, and the follow-up messages after surgery. For anything about your eyes, the doctor needs to see you: call " + c.phone + ".";
}

function buildChat() {
  var fab = document.createElement("button");
  fab.className = "chat-fab";
  fab.type = "button";
  fab.textContent = "Ask the clinic";

  var panel = document.createElement("div");
  panel.className = "chat-panel";
  panel.innerHTML = '<div class="chat-head"><div><strong>' + esc(CONFIG.centre.name) + "</strong>"
    + '<span id="chatSub">Questions about timings, booking or follow-up</span></div>'
    + '<div class="chat-tools"><button class="chat-mute" type="button" id="chatMute" aria-label="Turn spoken replies on or off">&#128266;</button>'
    + '<button class="chat-close" type="button" aria-label="Close">&times;</button></div></div>'
    + '<p class="chat-note" id="chatVoice"></p>'
    + '<div class="chat-body" id="chatBody"></div>'
    + '<p class="chat-note" id="chatNote"></p>'
    + '<button class="chat-book" type="button" id="chatBook">Book a visit</button>'
    + '<form class="chat-foot" id="chatForm">'
    + '<button class="chat-mic" type="button" id="chatMic" aria-label="Speak your question">&#127908;</button>'
    + '<input id="chatInput" type="text" autocomplete="off" placeholder="Ask about timings or booking">'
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
    note.textContent = getKey() ? "" : "Answering from the clinic's own details. The clinic can add a key on the Settings page for free-form answers.";
    note.className = getKey() ? "chat-note" : "chat-note";
    if (!chatHistory.length) {
      pushBubble("Hello. Ask me about the clinic's timings, how to book a visit, what to bring, or the follow-up messages after surgery.", "out");
    }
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
    try { localStorage.setItem("mmeye_mute", m ? "1" : "0"); } catch (e) {}
    mute.textContent = m ? "\uD83D\uDD08" : "\uD83D\uDD06";
    if (m && window.speechSynthesis) window.speechSynthesis.cancel();
    setVoiceState();
  });
  document.getElementById("chatBook").addEventListener("click", function () {
    location.href = base() + "book/";
  });
  document.getElementById("chatForm").addEventListener("submit", function (e) {
    e.preventDefault();
    primeSpeech();
    askAssistant(input.value.trim());
  });
  setupVoice(mic, input, note);
}

function askAssistant(text) {
  if (!text) return;
  var input = document.getElementById("chatInput");
  var note = document.getElementById("chatNote");
  if (!getKey()) {
    var local = localAnswer(text);
    input.value = "";
    pushBubble(text, "in");
    pushBubble(local, "out");
    note.textContent = "Answered from the clinic's own details.";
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
      : "I could not reach the clinic's assistant just now. Please call " + CONFIG.centre.phone + ".";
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
    clinic: CONFIG.centre,
    needs: CONFIG.needs,
    slots: CONFIG.slots,
    whatToBring: CONFIG.whatToBring,
    followUp: CONFIG.followUp.steps.map(function (s) { return { when: s.when, head: s.head, lines: s.lines }; }),
    recall: CONFIG.recall.lines
  };
  return "You are the front desk assistant for " + CONFIG.centre.name + ", an eye clinic in " + CONFIG.centre.area + ". "
    + "Answer in the language the patient writes in: English, Hindi or Kannada. "
    + "Use short sentences, plain words, and a calm tone. Many patients are over sixty. "
    + "Use ONLY the facts in this JSON: " + JSON.stringify(data) + " "
    + "Never give medical advice, never suggest a diagnosis, never name a medicine or a drop schedule of your own, and never invent fees, qualifications, awards, surgery counts or years of experience. "
    + "For any question about symptoms, pain, sudden change in sight, or medicine, say the doctor needs to see the patient and give the clinic phone number. For anything urgent, tell them to call the clinic or go to the nearest hospital. "
    + "If you do not know something, say so and give the phone number. Keep answers under 60 words.";
}

function callGroq(messages) {
  var key = getKey();
  var models = ["llama-3.3-70b-versatile", "llama-3.1-8b-instant", "openai/gpt-oss-20b"];
  function attempt(i) {
    return fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Authorization": "Bearer " + key },
      body: JSON.stringify({ model: models[i], messages: messages, temperature: 0.3, max_tokens: 220 })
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

/* ---- boot ---- */
document.addEventListener("DOMContentLoaded", function () {
  markNav();
  renderFollowUp();
  renderRecall();
  wireQA();
  wireBooking();
  renderAdmin();
  wireSettings();
  buildChat();
});
