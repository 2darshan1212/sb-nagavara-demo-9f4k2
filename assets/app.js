/* S.B Coaching Centre - shared page behaviour. Reads CONFIG from config.js */

var KEY_STORE = "sb_groq_key";
var ENQ_STORE = "sb_enquiries";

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
  if (btn && nav) btn.addEventListener("click", function () { nav.classList.toggle("open"); });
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

function buildChat() {
  var fab = document.createElement("button");
  fab.className = "chat-fab";
  fab.type = "button";
  fab.innerHTML = '<span class="dot"></span> Ask the centre';

  var panel = document.createElement("div");
  panel.className = "chat-panel";
  panel.innerHTML = '<div class="chat-head"><div><strong>' + esc(CONFIG.centre.name) + "</strong>"
    + "<span>Usually replies in a minute</span></div>"
    + '<button class="chat-close" type="button" aria-label="Close">&times;</button></div>'
    + '<div class="chat-body" id="chatBody"></div>'
    + '<p class="chat-note" id="chatNote"></p>'
    + '<button class="chat-book" type="button" id="chatBook">Book a free demo class</button>'
    + '<form class="chat-foot" id="chatForm"><input id="chatInput" type="text" autocomplete="off" placeholder="Ask about fees, batches, syllabus">'
    + '<button type="submit">Send</button></form>';

  document.body.appendChild(fab);
  document.body.appendChild(panel);

  fab.addEventListener("click", function () {
    panel.classList.add("open");
    fab.style.display = "none";
    var note = document.getElementById("chatNote");
    note.textContent = getKey() ? "" : "The assistant needs a Groq key. Add it on the Settings page.";
    note.className = getKey() ? "chat-note" : "chat-note warn";
    if (!chatHistory.length) {
      pushBubble("Hello. Ask me about fees, batch timings or the syllabus for any course. I answer from the centre's own details.", "out");
    }
    document.getElementById("chatInput").focus();
  });

  panel.querySelector(".chat-close").addEventListener("click", function () {
    panel.classList.remove("open");
    fab.style.display = "flex";
  });

  document.getElementById("chatBook").addEventListener("click", function () {
    location.href = base() + "book/";
  });

  document.getElementById("chatForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var input = document.getElementById("chatInput");
    var text = input.value.trim();
    if (!text) return;
    if (!getKey()) {
      var note = document.getElementById("chatNote");
      note.textContent = "The assistant needs a Groq key. Add it on the Settings page.";
      note.className = "chat-note warn";
      return;
    }
    input.value = "";
    pushBubble(text, "in");
    var thinking = pushBubble("Checking the centre's details\u2026", "out");
    chatHistory.push({ role: "user", content: text });
    var messages = [{ role: "system", content: systemPrompt() }].concat(chatHistory.slice(-8));
    callGroq(messages).then(function (reply) {
      thinking.textContent = reply;
      chatHistory.push({ role: "assistant", content: reply });
    }).catch(function (err) {
      thinking.textContent = (err && err.code === "badkey")
        ? "That key was not accepted. Please check it on the Settings page."
        : "I could not reach the office just now. Please call " + CONFIG.centre.phone + ".";
    });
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
  wireBookingForm();
  wireSettings();
  buildChat();
});
