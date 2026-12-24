/* S.B Coaching Centre - shared page behaviour. Reads CONFIG from config.js */

var KEY_STORE = "sb_groq_key";
/* each centre keeps its own enquiries and doubts on this phone */
var SITE = (CONFIG.centre && CONFIG.centre.slug) ? CONFIG.centre.slug : "centre";
var ENQ_STORE = "sb_enquiries_" + SITE;

function esc(s) {
  return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function courseById(id) {
  for (var i = 0; i < CONFIG.courses.length; i++) if (CONFIG.courses[i].id === id) return CONFIG.courses[i];
  return null;
}

function money(c) { return '<span class="slot">' + esc(c.fee) + "</span>"; }

/* ---- navigation: mark the current page, open the menu on phones ---- */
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

/* ---- home page: course cards ---- */
function renderHomeCourses() {
  var box = document.getElementById("homeCourses");
  if (!box) return;
  var html = "";
  for (var i = 0; i < CONFIG.courses.length; i++) {
    var c = CONFIG.courses[i];
    html += '<a class="card" href="courses/' + c.id + '/">'
      + '<div class="card-kicker">' + esc(c.level) + "</div>"
      + "<h3>" + esc(c.name) + "</h3>"
      + "<p>" + esc(c.blurb) + "</p>"
      + '<ul class="card-facts">'
      + "<li><span>Fee</span><span>" + esc(c.fee) + "</span></li>"
      + "<li><span>Batch</span><span>" + esc(c.timing.replace("Mon to Sat, ", "")) + "</span></li>"
      + "<li><span>Result</span><span>" + esc(c.result) + "</span></li>"
      + "</ul>"
      + '<span class="card-link">See the course</span></a>';
  }
  box.innerHTML = html;
}

/* ---- courses index ---- */
function renderCourseGrid() {
  var box = document.getElementById("courseGrid");
  if (!box) return;
  var html = "";
  for (var i = 0; i < CONFIG.courses.length; i++) {
    var c = CONFIG.courses[i];
    var subjects = c.subjects.map(function (s) { return s.name; }).join(" \u00b7 ");
    html += '<a class="card" href="' + c.id + '/">'
      + '<div class="card-kicker">' + esc(c.level) + "</div>"
      + "<h3>" + esc(c.name) + "</h3>"
      + "<p>" + esc(c.blurb) + "</p>"
      + '<ul class="card-facts">'
      + "<li><span>Fee</span><span>" + esc(c.fee) + "</span></li>"
      + "<li><span>Batch timings</span><span>" + esc(c.timing) + "</span></li>"
      + "<li><span>Subjects</span><span>" + esc(subjects) + "</span></li>"
      + "</ul>"
      + '<span class="card-link">Open the ' + esc(c.name) + " page</span></a>";
  }
  box.innerHTML = html;
}

/* ---- one course page ---- */
function renderCoursePage() {
  var host = document.getElementById("coursePage");
  if (!host) return;
  var c = courseById(host.getAttribute("data-course"));
  if (!c) return;

  document.title = c.name + " coaching in Nagavara | " + CONFIG.centre.name;

  var head = document.getElementById("courseHead");
  if (head) {
    head.innerHTML = '<div class="crumbs"><a href="../../">Home</a> / <a href="../">Courses</a> / ' + esc(c.name) + "</div>"
      + "<h1>" + esc(c.name) + " coaching</h1>"
      + "<p>" + esc(c.blurb) + " Batches run at our Nagavara centre, six days a week.</p>";
  }

  var facts = document.getElementById("courseFacts");
  if (facts) {
    facts.innerHTML = "<dl class=\"fact\"><dt>Fee</dt><dd>" + esc(c.fee) + "</dd></dl>"
      + "<dl class=\"fact\"><dt>Batch timings</dt><dd>" + esc(c.timing) + "</dd></dl>"
      + "<dl class=\"fact\"><dt>Duration</dt><dd>" + esc(c.duration) + "</dd></dl>"
      + "<dl class=\"fact\"><dt>Result</dt><dd>" + esc(c.result) + "</dd></dl>";
  }

  var syl = document.getElementById("courseSyllabus");
  if (syl) {
    var h = "";
    for (var i = 0; i < c.subjects.length; i++) {
      var s = c.subjects[i];
      h += '<div class="subject"><h3>' + esc(s.name) + "</h3><ul class=\"topics\">";
      for (var j = 0; j < s.topics.length; j++) h += "<li>" + esc(s.topics[j]) + "</li>";
      h += "</ul></div>";
    }
    syl.innerHTML = h;
  }

  var fac = document.getElementById("courseFaculty");
  if (fac) {
    fac.innerHTML = "<p><strong>Taught by:</strong> <span class=\"slot\">" + esc(c.faculty) + "</span></p>"
      + "<p class=\"small muted mb0\">The teacher's name, qualification and years of experience are filled in with the centre. Ask at the office, or see the class on the free demo day.</p>";
  }

  var cta = document.getElementById("courseCta");
  if (cta) {
    cta.innerHTML = '<h2>Sit one ' + esc(c.name) + " class free</h2>"
      + "<p>Come for one class, meet the teacher and see how the batch runs. No fee to try it.</p>";
  }

  var formCourse = document.getElementById("course");
  if (formCourse) formCourse.value = c.id;
}

/* ---- five questions (home) ---- */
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

/* ---- booking form + enquiries ---- */
function cleanPhone(v) {
  var d = (v || "").replace(/[^0-9]/g, "");
  if (d.length === 12 && d.slice(0, 2) === "91") d = d.slice(2);
  if (d.length === 11 && d.charAt(0) === "0") d = d.slice(1);
  return d;
}
function getEnquiries() {
  try { return JSON.parse(localStorage.getItem(ENQ_STORE) || "[]"); } catch (e) { return []; }
}
function saveEnquiry(row) {
  var list = getEnquiries();
  list.unshift(row);
  if (list.length > 60) list = list.slice(0, 60);
  try { localStorage.setItem(ENQ_STORE, JSON.stringify(list)); } catch (e) {}
}
function renderOwnerList() {
  var box = document.getElementById("ownerList");
  if (!box) return;
  var list = getEnquiries();
  if (!list.length) { box.innerHTML = '<p class="list-empty">No enquiries yet. A demo request sent from this phone appears here.</p>'; return; }
  var h = "";
  for (var i = 0; i < list.length; i++) {
    var r = list[i];
    h += '<div class="enq"><strong>' + esc(r.name) + "</strong>"
      + '<span class="small muted">' + esc(r.course) + " \u00b7 " + esc(r.slot) + " \u00b7 " + esc(r.phone) + "</span>"
      + '<span class="tiny">' + esc(r.when) + "</span></div>";
  }
  box.innerHTML = h;
}
function wireBookingForm() {
  var form = document.getElementById("bookForm");
  if (!form) return;

  var sel = document.getElementById("course");
  var h = '<option value="">Choose a course</option>';
  for (var i = 0; i < CONFIG.courses.length; i++) {
    h += '<option value="' + esc(CONFIG.courses[i].name) + '">' + esc(CONFIG.courses[i].name) + " \u2014 " + esc(CONFIG.courses[i].level) + "</option>";
  }
  h += '<option value="Not sure yet">Not sure yet</option>';
  sel.innerHTML = h;

  var slot = document.getElementById("slot");
  slot.innerHTML = '<option value="Morning">Morning</option><option value="Afternoon">Afternoon</option>'
    + '<option value="Evening">Evening</option><option value="Not sure">Not sure, please suggest</option>';

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = document.getElementById("sname");
    var phone = document.getElementById("phone");
    var msg = document.getElementById("formMsg");
    var bad = false;
    msg.className = "formmsg";
    if (name.value.trim().length < 2) { name.className = "bad"; bad = true; } else { name.className = ""; }
    if (!sel.value) { sel.className = "bad"; bad = true; } else { sel.className = ""; }
    var p = cleanPhone(phone.value);
    if (!/^[6-9][0-9]{9}$/.test(p)) { phone.className = "bad"; bad = true; } else { phone.className = ""; }
    if (bad) { msg.textContent = "Please add the student's name, a course and a 10 digit mobile number."; return; }

    var when = new Date().toLocaleString("en-IN", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
    saveEnquiry({ name: name.value.trim(), course: sel.value, phone: p, slot: slot.value, when: when });

    var text = "Demo class request - " + CONFIG.centre.name + "\n"
      + "Student: " + name.value.trim() + "\n"
      + "Course: " + sel.value + "\n"
      + "Parent phone: " + p + "\n"
      + "Preferred batch: " + slot.value;

    window.open("https://wa.me/" + CONFIG.centre.waNumber + "?text=" + encodeURIComponent(text), "_blank");
    msg.className = "formmsg ok";
    msg.textContent = "Opening WhatsApp to the centre. If nothing opens, call " + CONFIG.centre.phone + ".";
  });
}

/* ---- settings page ---- */
function getKey() {
  try { return localStorage.getItem(KEY_STORE) || ""; } catch (e) { return ""; }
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
    msg.textContent = "Key saved. The assistant on every page now works on this phone.";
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

/* ---- assistant: floating button + panel, on every page ---- */
var chatHistory = [];

function base() {
  var b = document.body.getAttribute("data-base");
  return b == null ? "" : b;
}

function currentSpeechLang() {
  var l = window.SBLang || "en";
  if (l === "kn") return "kn-IN";
  if (l === "hi") return "hi-IN";
  return "en-IN";
}

function isMuted() {
  try { return localStorage.getItem("sb_mute") === "1"; } catch (e) { return false; }
}

/* Speech: pick a real installed voice, wait for the voice list when Chrome
   has not loaded it yet, and never speak into a language with no voice. */
var currentUtterance = null;
var voicesReady = false;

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

/* Warm the engine inside a real tap: Android will not speak a reply that
   arrives after an await unless the engine was started from the gesture. */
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
    /* Chrome on Android fills the list after voiceschanged; give it a moment. */
    window.setTimeout(function () { speakAttempt(text, lang, tries + 1); }, 350);
    return;
  }
  try {
    var u = new window.SpeechSynthesisUtterance(String(text));
    var v = pickVoice(lang, voices);
    if (v) { u.voice = v; u.lang = v.lang || lang; } else { u.lang = lang; }
    u.rate = 0.95;
    u.pitch = 1;
    u.volume = 1;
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
  if (!speechAvailable()) {
    speakNote("This browser cannot speak out loud. The answer is above as text.");
    return;
  }
  speakAttempt(text, currentSpeechLang(), 0);
}


function buildChat() {
  var fab = document.createElement("button");
  fab.className = "chat-fab";
  fab.type = "button";
  fab.innerHTML = '<span class="dot"></span> Ask the centre';

  var panel = document.createElement("div");
  panel.className = "chat-panel";
  panel.innerHTML = '<div class="chat-head"><div><strong>' + esc(CONFIG.centre.name) + "</strong>"
    + "<span id=\"chatSub\">Voice and text \u00b7 answers in your language</span></div>"
    + '<div class="chat-tools">'
    + '<button class="chat-mute" type="button" id="chatMute" aria-label="Mute replies">\ud83d\udd07</button>'
    + '<button class="chat-close" type="button" aria-label="Close">&times;</button></div></div>'
    + '<p class="chat-note" id="chatVoice" style="margin:8px 16px 0;font-size:12px"></p>'
    + '<div class="chat-body" id="chatBody"></div>'
    + '<p class="chat-note" id="chatNote"></p>'
    + '<button class="chat-book" type="button" id="chatBook">Book a free demo class</button>'
    + '<form class="chat-foot" id="chatForm">'
    + '<button class="chat-mic" type="button" id="chatMic" aria-label="Speak your question">\ud83c\udfa4</button>'
    + '<input id="chatInput" type="text" autocomplete="off" placeholder="Ask about fees, batches, syllabus">'
    + '<button class="chat-send" type="submit">Send</button></form>';

  document.body.appendChild(fab);
  document.body.appendChild(panel);

  var mic = document.getElementById("chatMic");
  var mute = document.getElementById("chatMute");
  var note = document.getElementById("chatNote");
  var input = document.getElementById("chatInput");

  if (isMuted()) mute.textContent = "\ud83d\udd08";
  setVoiceState();
  if (window.speechSynthesis && window.speechSynthesis.addEventListener) {
    window.speechSynthesis.addEventListener("voiceschanged", function () { voicesReady = true; setVoiceState(); });
  }

  fab.addEventListener("click", function () {
    primeSpeech();
    panel.classList.add("open");
    fab.style.display = "none";
    note.textContent = getKey() ? "" : "The assistant needs a Groq key. Add it on the Settings page.";
    note.className = getKey() ? "chat-note" : "chat-note warn";
    if (!chatHistory.length) {
      pushBubble("Hello. Ask me about fees, batch timings or the syllabus for any course. You can type, or tap the mic and speak.", "out");
    }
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
    try { localStorage.setItem("sb_mute", m ? "1" : "0"); } catch (e) {}
    mute.textContent = m ? "\ud83d\udd08" : "\ud83d\udd07";
    setVoiceState();
    if (m && window.speechSynthesis) window.speechSynthesis.cancel();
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

/* Answers from the centre's own config when no key is set, so the
   assistant still answers and speaks in front of a customer. */
function localAnswer(q) {
  var t = String(q || "").toLowerCase();
  var c = CONFIG.centre;
  function has() {
    for (var i = 0; i < arguments.length; i++) if (t.indexOf(arguments[i]) > -1) return true;
    return false;
  }
  var i, out;
  if (has("fee", "fees", "cost", "price", "charge", "शुल्क", "फीस", "ಶುಲ್ಕ", "ಫೀಸ್", "ಫೀಸು")) {
    out = "Fees: ";
    for (i = 0; i < CONFIG.courses.length; i++) out += CONFIG.courses[i].name + " " + CONFIG.courses[i].fee + ". ";
    return out + "These are example figures, and the office confirms the exact fee for your batch.";
  }
  if (has("timing", "time", "batch", "when", "morning", "evening", "समय", "ಟೈಮ್", "ಸಮಯ")) {
    out = "Batch timings: ";
    for (i = 0; i < CONFIG.courses.length && i < 3; i++) out += CONFIG.courses[i].name + " " + CONFIG.courses[i].timing.replace("Mon to Sat, ", "") + ". ";
    return out + "Batches run Monday to Saturday.";
  }
  if (has("syllabus", "chapter", "topic", "subject", "पाठ्यक्रम", "ಪಠ್ಯ")) {
    out = "The " + CONFIG.courses[0].name + " batch covers ";
    var subs = CONFIG.courses[0].subjects || [];
    for (i = 0; i < subs.length; i++) out += subs[i].name + " (" + (subs[i].topics || []).slice(0, 3).join(", ") + ") ";
    return out + "Each course page lists the full chapter list.";
  }
  if (has("where", "address", "location", "reach", "direction", "कहाँ", "एड्रेस", "ಎಲ್ಲಿ", "ವಿಳಾಸ")) {
    return c.name + " is at " + c.address + ", " + c.area + ".";
  }
  if (has("phone", "call", "number", "contact", "whatsapp", "फोन", "नंबर", "ಫೋನ್", "ನಂಬರ್")) {
    return "Call or message " + c.phone + ".";
  }
  if (has("demo", "book", "trial", "visit", "free", "डेमो", "ಡೆಮೊ")) {
    return "One demo class is free. Book it on the booking page and the office confirms the day and time on WhatsApp, or call " + c.phone + ".";
  }
  if (has("result", "score", "marks", "percent", "परिणाम", "ಫಲಿತಾಂಶ")) {
    out = "Results: ";
    for (i = 0; i < CONFIG.courses.length && i < 3; i++) out += CONFIG.courses[i].name + " " + CONFIG.courses[i].result + ". ";
    return out + "These are example figures.";
  }
  return "I can answer about fees, batch timings, the syllabus, the address, the phone number and the free demo class. For anything else, call " + c.phone + ".";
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
    note.textContent = "Answered from the centre's own details. Add the Groq key on Settings for free-form answers.";
    note.className = "chat-note";
    speak(local);
    return;
  }
  input.value = "";
  pushBubble(text, "in");
  var thinking = pushBubble("Thinking\u2026", "out");
  thinking.classList.add("thinking");
  chatHistory.push({ role: "user", content: text });
  var messages = [{ role: "system", content: systemPrompt() }].concat(chatHistory.slice(-8));
  callGroq(messages).then(function (reply) {
    thinking.classList.remove("thinking");
    thinking.textContent = reply;
    chatHistory.push({ role: "assistant", content: reply });
    speak(reply);
  }).catch(function (err) {
    thinking.classList.remove("thinking");
    thinking.textContent = (err && err.code === "badkey")
      ? "That key was not accepted. Please check it on the Settings page."
      : "I could not reach the office just now. Please call " + CONFIG.centre.phone + ".";
  });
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
        ? "Microphone permission was blocked. Allow it in the browser settings, or type instead."
        : "Did not catch that. Tap the mic and try again, or type.";
      note.className = "chat-note warn";
    };
    recogniser.onend = function () { stopListening(); };
    try { recogniser.start(); } catch (e) { stopListening(); }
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
    centre: CONFIG.centre,
    admissions: CONFIG.admissions,
    courses: CONFIG.courses.map(function (c) {
      return { name: c.name, level: c.level, fee: c.fee, timing: c.timing, duration: c.duration, result: c.result,
               subjects: c.subjects.map(function (s) { return s.name + ": " + s.topics.join(", "); }) };
    })
  };
  return "You are the assistant for " + CONFIG.centre.name + ", a coaching centre in Nagavara, Bengaluru. "
    + "Answer parents in very simple words, in the language they write in (English, Hindi or Kannada). "
    + "Use ONLY the DATA below. If something is not in DATA, say you will check with the office and offer a free demo class. "
    + "Never invent a fee, a batch time, a result, a teacher's name or a seat count. "
    + "Keep every answer to two or three short sentences. Do not give exam or study advice. "
    + "When a parent wants to join, tell them to use the booking form and the centre will confirm the day and time on WhatsApp.\n\n"
    + "DATA:\n" + JSON.stringify(data, null, 1);
}

function callGroq(messages) {
  var key = getKey();
  var models = CONFIG.assistant.models;
  var i = 0;
  function tryNext() {
    if (i >= models.length) return Promise.reject(new Error("no model"));
    var model = models[i++];
    return fetch(CONFIG.assistant.endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Authorization": "Bearer " + key },
      body: JSON.stringify({ model: model, messages: messages, temperature: 0.2, max_tokens: 320 })
    }).then(function (res) {
      if (res.status === 401 || res.status === 403) { var e = new Error("badkey"); e.code = "badkey"; throw e; }
      if (!res.ok) return tryNext();
      return res.json().then(function (j) {
        var out = j && j.choices && j.choices[0] && j.choices[0].message && j.choices[0].message.content;
        if (!out) return tryNext();
        return out.trim();
      });
    }, function () { return tryNext(); });
  }
  return tryNext();
}


/* ---- keep repeated contact details in sync with CONFIG ---- */
function fillConfig() {
  var mk = document.querySelector(".mark");
  if (mk && CONFIG.centre.initials) mk.textContent = CONFIG.centre.initials;
  var bn = document.querySelector(".brand-name");
  if (bn) bn.textContent = CONFIG.centre.name;
  var bs = document.querySelector(".brand-sub");
  if (bs) bs.textContent = CONFIG.centre.area.split(",")[0];
  var fh = document.querySelector(".footer-grid h4");
  if (fh) fh.textContent = CONFIG.centre.name;
  if (!document.getElementById("coursePage")) {
    document.title = CONFIG.centre.name + " | " + CONFIG.centre.tagline;
  }
  var h1 = document.querySelector(".hero h1");
  if (h1 && CONFIG.heroTitle) h1.textContent = CONFIG.heroTitle;
  var lede = document.querySelector(".hero .lede");
  if (lede && CONFIG.heroLede) lede.textContent = CONFIG.heroLede;
  var eb = document.querySelector(".hero .eyebrow");
  if (eb) eb.textContent = "Admissions open \u00b7 " + CONFIG.admissions.year;
  var hc = document.querySelector(".hero-card");
  if (hc) {
    hc.innerHTML = "<h3>At a glance</h3>"
      + '<div class="stat-row"><span class="stat-num">' + esc(CONFIG.centre.rating) + '</span><span class="stat-label">Rating from ' + esc(CONFIG.centre.reviews) + ' Google reviews</span></div>'
      + '<div class="stat-row"><span class="stat-num">' + CONFIG.courses.length + '</span><span class="stat-label">Courses, from school boards to entrance exams</span></div>'
      + '<div class="stat-row"><span class="stat-num">6 days</span><span class="stat-label">Batches run Monday to Saturday</span></div>'
      + '<div class="stat-row"><span class="stat-num">' + esc(CONFIG.admissions.seatsLeft) + '</span><span class="stat-label">Seats left in each batch for ' + esc(CONFIG.admissions.year) + '</span></div>';
  }
  var tb = document.querySelector(".trustbar-in");
  if (tb) {
    tb.innerHTML = '<div class="trust-item"><strong>' + esc(CONFIG.centre.rating) + '</strong> <span class="stars">\u2605\u2605\u2605\u2605\u2605</span> <span>' + esc(CONFIG.centre.reviews) + ' Google reviews</span></div>'
      + '<div class="trust-item">' + esc(CONFIG.centre.address) + "</div>"
      + '<div class="trust-item">' + esc(CONFIG.centre.hours) + "</div>";
  }
  var foot = document.querySelectorAll(".footer-grid > div");
  if (foot.length) {
    var p1 = foot[0].querySelectorAll("p");
    if (p1[0]) p1[0].innerHTML = esc(CONFIG.centre.address) + "<br>" + esc(CONFIG.centre.area);
    if (p1[1]) p1[1].innerHTML = '<a href="tel:' + esc(CONFIG.centre.phone.replace(/ /g, "")) + '">' + esc(CONFIG.centre.phone) + "</a>";
  }
  var seats = document.querySelectorAll("[data-seats]");
  for (var i = 0; i < seats.length; i++) seats[i].textContent = CONFIG.admissions.seatsLeft;
}

/* ---- boot ---- */
document.addEventListener("DOMContentLoaded", function () {
  fillConfig();
  markNav();
  renderHomeCourses();
  renderCourseGrid();
  renderCoursePage();
  wireQA();
  wireBooking();
  renderParent();
  renderAdmin();
  renderStudent();
  renderWeeklyReport();
  wireSettings();
  buildChat();
  initReveal();
});

/* ---- three step booking ---- */
var booking = { step: 1, courseId: null, batch: null, name: "", phone: "", start: "" };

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
  window.scrollTo({ top: e.flow.getBoundingClientRect().top + window.scrollY - 90, behavior: "smooth" });
}

function renderCourseChoices() {
  var box = document.getElementById("bkCourses");
  if (!box) return;
  var h = "";
  for (var i = 0; i < CONFIG.courses.length; i++) {
    var c = CONFIG.courses[i];
    h += '<button type="button" class="choice' + (booking.courseId === c.id ? " on" : "") + '" data-course="' + c.id + '">'
      + "<strong>" + esc(c.name) + "</strong><span>" + esc(c.level) + "</span>"
      + "<em>" + esc(c.fee) + "</em></button>";
  }
  box.innerHTML = h;
  box.onclick = function (ev) {
    var b = ev.target.closest(".choice");
    if (!b) return;
    booking.courseId = b.getAttribute("data-course");
    booking.batch = null;
    renderCourseChoices();
    renderBatchChoices();
  };
}

function renderBatchChoices() {
  var box = document.getElementById("bkBatches");
  if (!box) return;
  if (!booking.courseId) { box.innerHTML = '<p class="small muted">Pick a course first.</p>'; return; }
  var list = CONFIG.batches[booking.courseId] || [];
  var h = "";
  for (var i = 0; i < list.length; i++) {
    var b = list[i];
    h += '<button type="button" class="choice' + (booking.batch === b.time ? " on" : "") + '" data-batch="' + esc(b.time) + '">'
      + "<strong>" + esc(b.time) + "</strong>"
      + '<span class="seats' + (b.seats <= 3 ? " few" : "") + '">' + b.seats + " seats left</span></button>";
  }
  box.innerHTML = h;
  box.onclick = function (ev) {
    var el = ev.target.closest(".choice");
    if (!el) return;
    booking.batch = el.getAttribute("data-batch");
    renderBatchChoices();
  };
}

function wireBooking() {
  var e = bookingEls();
  if (!e.flow) return;
  renderCourseChoices();
  renderBatchChoices();
  showStep(1);

  e.back.addEventListener("click", function () {
    if (booking.step > 1) showStep(booking.step - 1);
  });

  e.next.addEventListener("click", function () {
    if (booking.step === 1) {
      if (!booking.courseId) { e.msg.textContent = "Pick a course to continue."; return; }
      showStep(2);
      return;
    }
    if (booking.step === 2) {
      if (!booking.batch) { e.msg.textContent = "Pick a batch to continue."; return; }
      showStep(3);
      return;
    }
    var name = document.getElementById("bkName");
    var phone = document.getElementById("bkPhone");
    var start = document.getElementById("bkStart");
    var bad = false;
    e.msg.className = "formmsg";
    if (name.value.trim().length < 2) { name.className = "bad"; bad = true; } else { name.className = ""; }
    var p = cleanPhone(phone.value);
    if (!/^[6-9][0-9]{9}$/.test(p)) { phone.className = "bad"; bad = true; } else { phone.className = ""; }
    if (bad) { e.msg.textContent = "Please add the student's name and a 10 digit mobile number."; return; }

    var course = courseById(booking.courseId);
    var when = new Date().toLocaleString("en-IN", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
    saveEnquiry({ name: name.value.trim(), course: course.name, phone: p, slot: booking.batch, when: when });

    var text = "Demo class request - " + CONFIG.centre.name + "\n"
      + "Student: " + name.value.trim() + "\n"
      + "Course: " + course.name + " (" + course.level + ")\n"
      + "Batch: " + booking.batch + "\n"
      + "Preferred start: " + (start.value.trim() || "As soon as possible") + "\n"
      + "Parent phone: " + p;

    window.open("https://wa.me/" + CONFIG.centre.waNumber + "?text=" + encodeURIComponent(text), "_blank");
    e.msg.className = "formmsg ok";
    e.msg.textContent = "Opening WhatsApp to the centre. If nothing opens, call " + CONFIG.centre.phone + ".";
  });
}

/* ---- parent portal ---- */
function renderParent() {
  var host = document.getElementById("parentApp");
  if (!host) return;
  var s = CONFIG.student;
  var total = s.workingDays;
  var present = s.presentDays.length;
  var pct = Math.round((present / total) * 100);

  var strip = "";
  for (var d = 1; d <= total; d++) {
    var state = s.presentDays.indexOf(d) > -1 ? "p" : (s.absentDays.indexOf(d) > -1 ? "a" : "x");
    strip += '<span class="day ' + state + '" title="Day ' + d + '">' + d + "</span>";
  }

  var tests = "";
  for (var i = 0; i < s.tests.length; i++) {
    var t = s.tests[i];
    tests += '<div class="test-row"><div><strong>' + esc(t.name) + "</strong>"
      + '<span class="small muted">' + esc(t.subject) + " · " + esc(t.date) + "</span></div>"
      + '<span class="score">' + esc(t.score) + "</span></div>";
  }

  host.innerHTML = '<div class="portal-top">'
    + '<div><span class="pill">' + esc(s.label) + "</span>"
    + "<h2>" + esc(s.name) + "</h2>"
    + '<p class="small muted mb0">' + esc(s.course) + " · " + esc(s.batch) + " batch · " + esc(CONFIG.centre.name) + "</p></div>"
    + '<div class="att-ring"><span>' + pct + "%</span><small>attendance</small></div>"
    + "</div>"
    + '<div class="portal-grid">'
    + '<section class="card"><h3>' + esc(s.month) + " attendance</h3>"
    + '<p class="small muted">' + present + " of " + total + " days attended. The strip shows the whole month.</p>"
    + '<div class="strip-days">' + strip + "</div>"
    + '<p class="tiny mb0"><span class="key p"></span> present &nbsp; <span class="key a"></span> absent &nbsp; <span class="key x"></span> holiday</p>'
    + "</section>"
    + '<section class="card"><h3>Fees</h3>'
    + '<ul class="card-facts">'
    + "<li><span>Year fee</span><span>" + esc(s.fee.total) + "</span></li>"
    + "<li><span>Paid so far</span><span>" + esc(s.fee.paid) + "</span></li>"
    + "<li><span>Next instalment</span><span>" + esc(s.fee.due) + "</span></li>"
    + "<li><span>Due on</span><span>" + esc(s.fee.dueDate) + "</span></li>"
    + "</ul>"
    + '<p class="small muted mb0">' + esc(s.fee.note) + "</p>"
    + "</section>"
    + '<section class="card"><h3>Last three tests</h3>' + tests + "</section>"
    + "</div>";
}

/* ---- scroll reveal ---- */
function initReveal() {
  if (!("IntersectionObserver" in window)) return;
  var targets = document.querySelectorAll(".section, .band, .page-head, .card, .subject");
  var io = new IntersectionObserver(function (entries) {
    for (var i = 0; i < entries.length; i++) {
      if (entries[i].isIntersecting) {
        entries[i].target.classList.add("in");
        io.unobserve(entries[i].target);
      }
    }
  }, { rootMargin: "0px 0px -40px 0px", threshold: 0.05 });
  for (var j = 0; j < targets.length; j++) {
    if (targets[j].closest(".chat-panel")) continue;
    targets[j].classList.add("reveal");
    io.observe(targets[j]);
  }
}

/* ---- owner dashboard ---- */
function renderAdmin() {
  var host = document.getElementById("adminApp");
  if (!host) return;
  var rows = [];
  for (var i = 0; i < CONFIG.courses.length; i++) {
    var c = CONFIG.courses[i];
    var b = (CONFIG.batches[c.id] || [])[0];
    if (!b) continue;
    var total = CONFIG.admin.batchTotal;
    var filled = total - b.seats;
    rows.push({ course: c.name, time: b.time, total: total, filled: filled, present: Math.max(0, filled - 2) });
  }
  var presentSum = 0, filledSum = 0, totalSum = 0;
  var bars = "";
  for (var j = 0; j < rows.length; j++) {
    var r = rows[j];
    presentSum += r.present; filledSum += r.filled; totalSum += r.total;
    var fillPct = Math.round((r.filled / r.total) * 100);
    var attPct = Math.round((r.present / r.total) * 100);
    bars += '<div class="batch-row">'
      + '<div class="batch-name"><strong>' + esc(r.course) + "</strong><span>" + esc(r.time) + "</span></div>"
      + '<div class="batch-bars">'
      + '<div class="bar"><i style="width:' + fillPct + '%"></i></div>'
      + '<span class="small muted">' + r.filled + " / " + r.total + " seats</span>"
      + "</div>"
      + '<div class="batch-bars">'
      + '<div class="bar alt"><i style="width:' + attPct + '%"></i></div>'
      + '<span class="small muted">' + r.present + " present today</span>"
      + "</div></div>";
  }
  var attToday = totalSum ? Math.round((presentSum / totalSum) * 100) : 0;

  var enq = getEnquiries();
  var enqHtml = "";
  if (!enq.length) {
    enqHtml = '<p class="list-empty">No enquiries yet. Send one from the booking form and it appears here.</p>';
  } else {
    for (var k = 0; k < Math.min(enq.length, 6); k++) {
      var e = enq[k];
      enqHtml += '<div class="enq"><strong>' + esc(e.name) + "</strong>"
        + '<span class="small muted">' + esc(e.course) + " \u00b7 " + esc(e.slot) + " \u00b7 " + esc(e.phone) + "</span>"
        + '<span class="tiny">' + esc(e.when) + "</span></div>";
    }
  }

  host.innerHTML = '<div class="admin-head">'
    + '<div><span class="pill">Sample dashboard</span><h2>This morning at the centre</h2>'
    + '<p class="small muted mb0">Everything here is built from the centre\'s own config and the enquiries sent from this phone.</p></div>'
    + '<div class="big-stat"><span>' + attToday + '%</span><small>present today</small></div>'
    + "</div>"
    + '<div class="stat-grid">'
    + '<div class="card"><div class="card-kicker">Attendance today</div><h3>' + presentSum + " of " + totalSum + " students</h3>"
    + '<div class="bar big"><i style="width:' + attToday + '%"></i></div></div>'
    + '<div class="card"><div class="card-kicker">Fees collected this month</div><h3>' + esc(CONFIG.admin.feesCollected) + "</h3>"
    + '<p class="small muted mb0">Pending: ' + esc(CONFIG.admin.feesPending) + "</p></div>"
    + '<div class="card"><div class="card-kicker">New enquiries</div><h3>' + enq.length + " waiting</h3>"
    + '<p class="small muted mb0">From the booking form on this phone.</p></div>'
    + "</div>"
    + '<section class="card admin-batches"><h3>How full each batch is</h3>'
    + '<p class="small muted">Seats filled against seats total, and who came in today.</p>' + bars + "</section>"
    + '<section class="card"><h3>Latest enquiries</h3>' + enqHtml + "</section>";
}

/* ---- student view ---- */
var DOUBT_STORE = "sb_doubts_" + SITE;

function getDoubts() {
  try { return JSON.parse(localStorage.getItem(DOUBT_STORE) || "[]"); } catch (e) { return []; }
}

function renderDoubts() {
  var box = document.getElementById("doubtList");
  if (!box) return;
  var list = getDoubts();
  if (!list.length) { box.innerHTML = '<p class="list-empty">No doubts asked yet.</p>'; return; }
  var h = "";
  for (var i = 0; i < list.length; i++) {
    h += '<div class="enq"><span class="small">' + esc(list[i].text) + "</span>"
      + '<span class="tiny">' + esc(list[i].when) + " \u00b7 waiting for the teacher</span></div>";
  }
  box.innerHTML = h;
}

function renderStudent() {
  var host = document.getElementById("studentApp");
  if (!host) return;
  var s = CONFIG.student;
  var days = "";
  for (var i = 0; i < CONFIG.timetable.length; i++) {
    var d = CONFIG.timetable[i];
    var slots = "";
    for (var j = 0; j < d.slots.length; j++) {
      var sl = d.slots[j];
      slots += '<div class="slot-row"><span class="slot-time">' + esc(sl.time) + "</span>"
        + '<span class="slot-sub"><strong>' + esc(sl.subject) + "</strong><em>" + esc(sl.topic) + "</em></span></div>";
    }
    days += '<div class="day-block"><h4>' + esc(d.day) + "</h4>" + slots + "</div>";
  }
  var hw = "";
  for (var k = 0; k < CONFIG.homework.length; k++) {
    var w = CONFIG.homework[k];
    hw += '<div class="hw-row"><div><strong>' + esc(w.subject) + "</strong><span class=\"small muted\">" + esc(w.task) + "</span></div>"
      + '<span class="due">' + esc(w.due) + "</span></div>";
  }
  var last = s.tests[0];

  host.innerHTML = '<div class="portal-top">'
    + '<div><span class="pill">' + esc(s.label) + "</span><h2>" + esc(s.name) + "</h2>"
    + '<p class="small muted mb0">' + esc(s.course) + " \u00b7 " + esc(s.batch) + " batch</p></div>"
    + '<div class="big-stat"><span>' + esc(last.score) + "</span><small>" + esc(last.subject) + "</small></div>"
    + "</div>"
    + '<div class="portal-grid">'
    + '<section class="card"><h3>This week\'s timetable</h3>' + days + "</section>"
    + '<section class="card"><h3>Homework due</h3>' + hw + "</section>"
    + '<section class="card"><h3>Ask a doubt</h3>'
    + '<p class="small muted">Write the question. It is saved on this phone and shown to the teacher.</p>'
    + '<form id="doubtForm"><input id="doubtInput" type="text" placeholder="Which step are you stuck on?">'
    + '<button class="btn btn-primary" type="submit">Send the doubt</button></form>'
    + '<div id="doubtList"></div></section>'
    + "</div>";

  var form = document.getElementById("doubtForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var input = document.getElementById("doubtInput");
      var text = input.value.trim();
      if (text.length < 3) return;
      var list = getDoubts();
      list.unshift({ text: text, when: new Date().toLocaleString("en-IN", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" }) });
      try { localStorage.setItem(DOUBT_STORE, JSON.stringify(list.slice(0, 30))); } catch (err) {}
      input.value = "";
      renderDoubts();
    });
  }
  renderDoubts();
}

/* ---- weekly report on the parent portal ---- */
function exampleReport() {
  var s = CONFIG.student;
  return "Example report. " + s.name + " attended " + s.presentDays.length + " of " + s.workingDays
    + " days this month. The last three tests were " + s.tests.map(function (t) { return t.score + " in " + t.subject; }).join(", ")
    + ". Two things to work on: the weaker of those subjects, and one revision slot at home on the two evenings that are free.";
}

function renderWeeklyReport() {
  var host = document.getElementById("weeklyReport");
  if (!host) return;
  var s = CONFIG.student;
  host.innerHTML = '<div class="card"><div class="card-kicker">This week\'s report</div>'
    + "<h3>For " + esc(s.name) + "</h3>"
    + '<p class="report-body" id="reportBody">' + esc(exampleReport()) + "</p>"
    + '<p class="tiny mb0" id="reportNote">Example report, written from the sample numbers. '
    + (getKey() ? "" : "Add the Groq key on the Settings page for a live report.") + "</p>"
    + '<button class="btn btn-line" id="reportBtn" type="button">Write this week\'s report</button></div>';

  var btn = document.getElementById("reportBtn");
  btn.addEventListener("click", function () {
    var body = document.getElementById("reportBody");
    var note = document.getElementById("reportNote");
    if (!getKey()) {
      body.textContent = exampleReport();
      note.textContent = "Example report. Add the Groq key on the Settings page for a live report.";
      return;
    }
    body.textContent = "Writing the report\u2026";
    var langName = window.SBLang === "hi" ? "Hindi" : (window.SBLang === "kn" ? "Kannada" : "English");
    var facts = {
      student: s.name, course: s.course, batch: s.batch, month: s.month,
      daysAttended: s.presentDays.length, workingDays: s.workingDays,
      tests: s.tests, feeDue: s.fee.due, feeDueDate: s.fee.dueDate
    };
    var messages = [
      { role: "system", content: "You write a short weekly report for a parent from a coaching centre. "
          + "Use ONLY the numbers given. Do not invent scores, names or events. "
          + "Write four sentences in " + langName + ": attendance, what the last three test scores suggest, and two specific things to work on. "
          + "Plain words, no praise padding." },
      { role: "user", content: JSON.stringify(facts) }
    ];
    callGroq(messages).then(function (reply) {
      body.textContent = reply;
      note.textContent = "Written from this student's numbers by the assistant.";
      speak(reply);
    }).catch(function () {
      body.textContent = exampleReport();
      note.textContent = "Could not reach the assistant, so this is the example report.";
    });
  });
}
