/* S.B Coaching Centre demo page - tabs, WhatsApp preview, booking link */

var Q = {
  en: {
    fees: "Fee is different for each course and batch. Ask at the centre for the exact amount for your class, and ask whether it can be paid in instalments.",
    timings: "Every class has its own batch timing. Ask at the centre which batch is running for your class right now, and whether a morning or evening batch is free.",
    syllabus: "Ask at the centre which chapters the batch has finished so far, and what will be covered before the exam.",
    results: "Ask at the centre for last year's results for your class. They are not printed here because they have not been confirmed.",
    demo: "One demo class is free. Fill the form below, it opens WhatsApp to the centre, and they confirm the day and time with you."
  },
  hi: {
    fees: "\u092b\u0940\u0938 \u0939\u0930 \u0915\u094b\u0930\u094d\u0938 \u0914\u0930 \u092c\u0948\u091a \u0915\u0947 \u0932\u093f\u090f \u0905\u0932\u0917 \u0939\u094b\u0924\u0940 \u0939\u0948\u0964 \u0905\u092a\u0928\u0940 \u0915\u094d\u0932\u093e\u0938 \u0915\u0940 \u0938\u0939\u0940 \u092b\u0940\u0938 \u0938\u0947\u0902\u091f\u0930 \u092a\u0930 \u092a\u0942\u091b\u0947\u0902, \u0914\u0930 \u092f\u0939 \u092d\u0940 \u092a\u0942\u091b\u0947\u0902 \u0915\u093f \u0915\u093f\u0936\u094d\u0924\u094b\u0902 \u092e\u0947\u0902 \u091c\u092e\u093e \u0939\u094b \u0938\u0915\u0924\u0940 \u0939\u0948 \u092f\u093e \u0928\u0939\u0940\u0902\u0964",
    timings: "\u0939\u0930 \u0915\u094d\u0932\u093e\u0938 \u0915\u093e \u092c\u0948\u091a \u0938\u092e\u092f \u0905\u0932\u0917 \u0939\u094b\u0924\u093e \u0939\u0948\u0964 \u0938\u0947\u0902\u091f\u0930 \u092a\u0930 \u092a\u0942\u091b\u0947\u0902 \u0915\u093f \u0906\u092a\u0915\u0940 \u0915\u094d\u0932\u093e\u0938 \u0915\u093e \u0905\u092d\u0940 \u0915\u094c\u0928 \u0938\u093e \u092c\u0948\u091a \u091a\u0932 \u0930\u0939\u093e \u0939\u0948, \u0914\u0930 \u0938\u0941\u092c\u0939 \u092f\u093e \u0936\u093e\u092e \u0915\u093e \u092c\u0948\u091a \u0916\u093e\u0932\u0940 \u0939\u0948 \u092f\u093e \u0928\u0939\u0940\u0902\u0964",
    syllabus: "\u0938\u0947\u0902\u091f\u0930 \u092a\u0930 \u092a\u0942\u091b\u0947\u0902 \u0915\u093f \u092c\u0948\u091a \u092e\u0947\u0902 \u0905\u092c \u0924\u0915 \u0915\u094c\u0928 \u0938\u0947 \u091a\u0948\u092a\u094d\u091f\u0930 \u0939\u094b \u091a\u0941\u0915\u0947 \u0939\u0948\u0902 \u0914\u0930 \u092a\u0930\u0940\u0915\u094d\u0937\u093e \u0938\u0947 \u092a\u0939\u0932\u0947 \u0915\u094d\u092f\u093e \u092a\u0942\u0930\u093e \u0939\u094b\u0917\u093e\u0964",
    results: "\u0905\u092a\u0928\u0940 \u0915\u094d\u0932\u093e\u0938 \u0915\u0947 \u092a\u093f\u091b\u0932\u0947 \u0938\u093e\u0932 \u0915\u0947 \u0930\u093f\u091c\u0932\u094d\u091f \u0938\u0947\u0902\u091f\u0930 \u092a\u0930 \u092a\u0942\u091b\u0947\u0902\u0964 \u092f\u0939\u093e\u0901 \u0930\u093f\u091c\u0932\u094d\u091f \u0907\u0938\u0932\u093f\u090f \u0928\u0939\u0940\u0902 \u0932\u093f\u0916\u0947 \u0915\u093f \u0935\u0947 \u0905\u092d\u0940 \u0915\u0928\u094d\u092b\u0930\u094d\u092e \u0928\u0939\u0940\u0902 \u0939\u0948\u0902\u0964",
    demo: "\u090f\u0915 \u0921\u0947\u092e\u094b \u0915\u094d\u0932\u093e\u0938 \u092b\u094d\u0930\u0940 \u0939\u0948\u0964 \u0928\u0940\u091a\u0947 \u092b\u0949\u0930\u094d\u092e \u092d\u0930\u0947\u0902, \u0935\u0939 \u0938\u0947\u0902\u091f\u0930 \u0915\u0947 WhatsApp \u092a\u0930 \u0916\u0941\u0932\u0947\u0917\u093e, \u0914\u0930 \u0935\u0947 \u0906\u092a\u0938\u0947 \u0926\u093f\u0928 \u0914\u0930 \u0938\u092e\u092f \u0915\u0928\u094d\u092b\u0930\u094d\u092e \u0915\u0930\u0947\u0902\u0917\u0947\u0964"
  },
  kn: {
    fees: "\u0cb6\u0cc1\u0cb2\u0ccd\u0c95 \u0caa\u0ccd\u0cb0\u0ca4\u0cbf \u0c95\u0ccb\u0cb0\u0ccd\u0cb8\u0ccd \u0cae\u0ca4\u0ccd\u0ca4\u0cc1 \u0cac\u0ccd\u0caf\u0cbe\u0c9a\u0ccd\u200c\u0c97\u0cc6 \u0cac\u0cc7\u0cb0\u0cc6 \u0cac\u0cc7\u0cb0\u0cc6 \u0c87\u0cb0\u0cc1\u0ca4\u0ccd\u0ca4\u0ca6\u0cc6. \u0ca8\u0cbf\u0cae\u0ccd\u0cae \u0ca4\u0cb0\u0c97\u0ca4\u0cbf\u0caf \u0ca8\u0cbf\u0c96\u0cb0 \u0cb6\u0cc1\u0cb2\u0ccd\u0c95\u0cb5\u0ca8\u0ccd\u0ca8\u0cc1 \u0c95\u0cc7\u0c82\u0ca6\u0ccd\u0cb0\u0ca6\u0cb2\u0ccd\u0cb2\u0cbf \u0c95\u0cc7\u0cb3\u0cbf, \u0cae\u0ca4\u0ccd\u0ca4\u0cc1 \u0c95\u0c82\u0ca4\u0cc1\u0c97\u0cb3\u0cb2\u0ccd\u0cb2\u0cbf \u0c95\u0c9f\u0ccd\u0c9f\u0cac\u0cb9\u0cc1\u0ca6\u0cc7 \u0c8e\u0c82\u0ca6\u0cc2 \u0c95\u0cc7\u0cb3\u0cbf.",
    timings: "\u0caa\u0ccd\u0cb0\u0ca4\u0cbf \u0ca4\u0cb0\u0c97\u0ca4\u0cbf\u0c97\u0cc6 \u0cac\u0cc7\u0cb0\u0cc6 \u0cac\u0ccd\u0caf\u0cbe\u0c9a\u0ccd \u0cb8\u0cae\u0caf \u0c87\u0cb0\u0cc1\u0ca4\u0ccd\u0ca4\u0ca6\u0cc6. \u0ca8\u0cbf\u0cae\u0ccd\u0cae \u0ca4\u0cb0\u0c97\u0ca4\u0cbf\u0caf \u0caf\u0cbe\u0cb5 \u0cac\u0ccd\u0caf\u0cbe\u0c9a\u0ccd \u0c88\u0c97 \u0ca8\u0ca1\u0cc6\u0caf\u0cc1\u0ca4\u0ccd\u0ca4\u0cbf\u0ca6\u0cc6, \u0cac\u0cc6\u0cb3\u0c97\u0ccd\u0c97\u0cc6 \u0c85\u0ca5\u0cb5\u0cbe \u0cb8\u0c82\u0c9c\u0cc6 \u0cac\u0ccd\u0caf\u0cbe\u0c9a\u0ccd \u0c96\u0cbe\u0cb2\u0cbf \u0c87\u0ca6\u0cc6\u0caf\u0cc7 \u0c8e\u0c82\u0ca6\u0cc1 \u0c95\u0cc7\u0c02\u0ca6\u0ccd\u0cb0\u0ca6\u0cb2\u0ccd\u0cb2\u0cbf \u0c95\u0cc7\u0cb3\u0cbf.",
    syllabus: "\u0cac\u0ccd\u0caf\u0cbe\u0c9a\u0ccd\u200c\u0ca8\u0cb2\u0ccd\u0cb2\u0cbf \u0c87\u0cb2\u0ccd\u0cb2\u0cbf\u0caf\u0cb5\u0cb0\u0cc6\u0c97\u0cc6 \u0caf\u0cbe\u0cb5 \u0caa\u0cbe\u0ca0\u0c97\u0cb3\u0cc1 \u0cae\u0cc1\u0c97\u0cbf\u0ca6\u0cbf\u0cb5\u0cc6, \u0caa\u0cb0\u0cc0\u0c95\u0ccd\u0cb7\u0cc6\u0caf \u0cae\u0cca\u0ca6\u0cb2\u0cc1 \u0c8f\u0ca8\u0cc1 \u0cae\u0cc1\u0c97\u0cbf\u0cb8\u0cc1\u0ca4\u0ccd\u0ca4\u0cbe\u0cb0\u0cc6 \u0c8e\u0c82\u0ca6\u0cc1 \u0c95\u0cc7\u0c02\u0ca6\u0ccd\u0cb0\u0ca6\u0cb2\u0ccd\u0cb2\u0cbf \u0c95\u0cc7\u0cb3\u0cbf.",
    results: "\u0ca8\u0cbf\u0cae\u0ccd\u0cae \u0ca4\u0cb0\u0c97\u0ca4\u0cbf\u0caf \u0c95\u0cb3\u0cc6\u0ca6 \u0cb5\u0cb0\u0ccd\u0cb7\u0ca6 \u0cab\u0cb2\u0cbf\u0ca4\u0cbe\u0c82\u0cb6\u0cb5\u0ca8\u0ccd\u0ca8\u0cc1 \u0c95\u0cc7\u0c02\u0ca6\u0ccd\u0cb0\u0ca6\u0cb2\u0ccd\u0cb2\u0cbf \u0c95\u0cc7\u0cb3\u0cbf. \u0c96\u0c9a\u0cbf\u0ca4\u0caa\u0ca1\u0cbf\u0cb8\u0ca6 \u0c95\u0cbe\u0cb0\u0ca3 \u0c88 \u0caa\u0cc1\u0c9f\u0ca6\u0cb2\u0ccd\u0cb2\u0cbf \u0cab\u0cb2\u0cbf\u0ca4\u0cbe\u0c82\u0cb6 \u0cac\u0cb0\u0cc6\u0ca6\u0cbf\u0cb2\u0ccd\u0cb2.",
    demo: "\u0c92\u0c82\u0ca6\u0cc1 \u0ca1\u0cc6\u0cae\u0cca \u0ca4\u0cb0\u0c97\u0ca4\u0cbf \u0c89\u0c9a\u0cbf\u0ca4. \u0c95\u0cc6\u0cb3\u0c97\u0cbf\u0ca8 \u0cab\u0cbe\u0cb0\u0ccd\u0cae\u0ccd \u0ca4\u0cc1\u0c82\u0cac\u0cbf, \u0c85\u0ca6\u0cc1 \u0c95\u0cc7\u0c02\u0ca6\u0ccd\u0cb0\u0ca6 WhatsApp \u0ca4\u0cc6\u0cb0\u0cc6\u0caf\u0cc1\u0ca4\u0ccd\u0ca4\u0ca6\u0cc6, \u0c85\u0cb5\u0cb0\u0cc1 \u0ca6\u0cbf\u0ca8 \u0cae\u0ca4\u0ccd\u0ca4\u0cc1 \u0cb8\u0cae\u0caf \u0c96\u0c9a\u0cbf\u0ca4\u0caa\u0ca1\u0cbf\u0cb8\u0cc1\u0ca4\u0ccd\u0ca4\u0cbe\u0cb0\u0cc6."
  }
};

var WA = {
  en: "Good evening.\nYour child attended today's class (Wed, 24 Dec).\nCovered in class: quadratic equations, exercise 4.2.\nNext fee instalment: \u20b9[amount], due [date].\nAny doubt, reply here.\n\u2014 S.B Coaching Centre",
  hi: "\u0928\u092e\u0938\u094d\u0924\u0947\u0964\n\u0906\u092a\u0915\u093e \u092c\u091a\u094d\u091a\u093e \u0906\u091c \u0915\u0940 \u0915\u094d\u0932\u093e\u0938 \u092e\u0947\u0902 \u0906\u092f\u093e \u0925\u093e (\u092c\u0941\u0927\u0935\u093e\u0930, 24 \u0926\u093f\u0938\u0902\u092c\u0930)\u0964\n\u0915\u094d\u0932\u093e\u0938 \u092e\u0947\u0902 \u092a\u0922\u093e\u092f\u093e: \u0926\u094d\u0935\u093f\u0918\u093e\u0924 \u0938\u092e\u0940\u0915\u0930\u0923, \u090f\u0915\u094d\u0938\u0930\u0938\u093e\u0907\u091c 4.2\u0964\n\u0905\u0917\u0932\u0940 \u092b\u0940\u0938 \u0915\u093f\u0936\u094d\u0924: \u20b9[\u0930\u0915\u092e], [\u0924\u093e\u0930\u0940\u0916] \u0924\u0915\u0964\n\u0915\u094b\u0908 \u0938\u0935\u093e\u0932 \u0939\u094b \u0924\u094b \u092f\u0939\u0940\u0902 \u091c\u0935\u093e\u092c \u0926\u0947\u0902\u0964\n\u2014 S.B Coaching Centre",
  kn: "\u0ca8\u0cae\u0cb8\u0ccd\u0c95\u0cbe\u0cb0.\n\u0ca8\u0cbf\u0cae\u0ccd\u0cae \u0cae\u0c97\u0cc1 \u0c87\u0c82\u0ca6\u0cbf\u0ca8 \u0ca4\u0cb0\u0c97\u0ca4\u0cc6\u0c97\u0cc6 \u0cac\u0c82\u0ca6\u0cbf\u0ca4\u0ccd\u0ca4\u0cc1 (\u0cac\u0cc1\u0ca7\u0cb5\u0cbe\u0cb0, 24 \u0ca1\u0cbf\u0cb8\u0cc6\u0c82\u0cac\u0cb0).\n\u0ca4\u0cb0\u0c97\u0ca4\u0cbf\u0caf\u0cb2\u0ccd\u0cb2\u0cbf \u0c95\u0cb2\u0cbf\u0cb8\u0cbf\u0ca6\u0ccd\u0ca6\u0cc1: \u0cb5\u0cb0\u0ccd\u0c97 \u0cb8\u0cae\u0cc0\u0c95\u0cb0\u0ca3\u0c97\u0cb3\u0cc1, \u0cb5\u0ccd\u0caf\u0cbe\u0caf\u0cbe\u0cae 4.2.\n\u0cae\u0cc1\u0c82\u0ca6\u0cbf\u0ca8 \u0cb6\u0cc1\u0cb2\u0ccd\u0c95 \u0c95\u0c82\u0ca4\u0cc1: \u20b9[\u0cae\u0cca\u0ca4\u0ccd\u0ca4], [\u0ca6\u0cbf\u0ca8\u0cbe\u0c82\u0c95] \u0c92\u0cb3\u0c97\u0cc6.\n\u0c8f\u0ca8\u0cbe\u0ca6\u0cb0\u0cc2 \u0caa\u0ccd\u0cb0\u0cb6\u0ccd\u0ca8\u0cc6 \u0c87\u0ca6\u0ccd\u0ca6\u0cb0\u0cc6 \u0c87\u0cb2\u0ccd\u0cb2\u0cbf\u0caf\u0cc7 \u0c89\u0ca4\u0ccd\u0ca4\u0cb0\u0cbf\u0cb8\u0cbf.\n\u2014 S.B Coaching Centre"
};

var OWNER_WEEKLY = "Monday summary \u2014 week of 22 Dec\nAbsent 3 days in a row: [2 students]\nFees outstanding this month: \u20b9[amount]\nNot paid yet: [3 names]\nSeats left in the evening batch: [number]";

var currentQ = "fees";
var currentLang = "en";

function paintAnswer() {
  var box = document.getElementById("answerBox");
  if (box) box.textContent = Q[currentLang][currentQ];
}

function paintWa() {
  var box = document.getElementById("waParent");
  if (box) box.textContent = WA[currentLang];
}

function setLang(lang) {
  currentLang = lang;
  var langBtns = document.querySelectorAll("#langTabs .lang");
  for (var i = 0; i < langBtns.length; i++) {
    langBtns[i].className = langBtns[i].getAttribute("data-lang") === lang ? "lang on" : "lang";
  }
  var waBtns = document.querySelectorAll("#waLangs .lang");
  for (var j = 0; j < waBtns.length; j++) {
    waBtns[j].className = waBtns[j].getAttribute("data-wa") === lang ? "lang on" : "lang";
  }
  paintAnswer();
  paintWa();
}

document.getElementById("qTabs").addEventListener("click", function (e) {
  var b = e.target.closest(".tab");
  if (!b) return;
  var tabs = this.querySelectorAll(".tab");
  for (var i = 0; i < tabs.length; i++) tabs[i].className = "tab";
  b.className = "tab on";
  currentQ = b.getAttribute("data-q");
  paintAnswer();
});

document.getElementById("langTabs").addEventListener("click", function (e) {
  var b = e.target.closest(".lang");
  if (b) setLang(b.getAttribute("data-lang"));
});

document.getElementById("waLangs").addEventListener("click", function (e) {
  var b = e.target.closest(".lang");
  if (b) setLang(b.getAttribute("data-wa"));
});

var CENTRE_WA = "919611529511";

function cleanPhone(v) {
  var d = (v || "").replace(/[^0-9]/g, "");
  if (d.length === 12 && d.slice(0, 2) === "91") d = d.slice(2);
  if (d.length === 11 && d.charAt(0) === "0") d = d.slice(1);
  return d;
}

document.getElementById("demoForm").addEventListener("submit", function (e) {
  e.preventDefault();
  var name = document.getElementById("sname");
  var course = document.getElementById("course");
  var phone = document.getElementById("phone");
  var slot = document.getElementById("slot");
  var msg = document.getElementById("formMsg");
  var bad = false;

  msg.className = "formmsg";

  if (name.value.trim().length < 2) { name.className = "bad"; bad = true; } else { name.className = ""; }
  if (!course.value) { course.className = "bad"; bad = true; } else { course.className = ""; }

  var p = cleanPhone(phone.value);
  if (!/^[6-9][0-9]{9}$/.test(p)) { phone.className = "bad"; bad = true; } else { phone.className = ""; }

  if (bad) {
    msg.textContent = "Please fill the student name, class and a 10 digit mobile number.";
    return;
  }

  var text = "Demo class request - S.B Coaching Centre\n"
    + "Student: " + name.value.trim() + "\n"
    + "Class / course: " + course.value + "\n"
    + "Parent phone: " + p + "\n"
    + "Preferred batch: " + slot.value;

  window.open("https://wa.me/" + CENTRE_WA + "?text=" + encodeURIComponent(text), "_blank");
  msg.className = "formmsg ok";
  msg.textContent = "Opening WhatsApp. If nothing opens, call +91 96115 29511.";
});

paintAnswer();
paintWa();
document.getElementById("waOwner").textContent = OWNER_WEEKLY;
