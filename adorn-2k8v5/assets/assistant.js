/* The assistant. It answers from the service list in config.js with no key
   at all. If the salon pastes a key on the settings page, the same answers
   get a language model behind them, and it falls back to the list if the
   call fails. */

var CHAT = { lang: "en", history: [], busy: false };

function langFacts() { return CONFIG.facts[CHAT.lang] || CONFIG.facts.en; }

function serviceLines() {
  var out = [];
  for (var g = 0; g < CONFIG.services.length; g++) {
    var group = CONFIG.services[g];
    var items = group.items.map(function (s) {
      return s.name + " " + money(s.price) + " (" + minsLabel(s.mins) + ")";
    });
    out.push(group.label + ": " + items.join(", "));
  }
  return out.join(". ");
}

function localAnswer(q) {
  var t = String(q || "").toLowerCase();
  var f = langFacts();
  function has() {
    for (var i = 0; i < arguments.length; i++) if (t.indexOf(arguments[i]) > -1) return true;
    return false;
  }
  if (has("allerg", "pregnan", "skin problem", "reaction", "burn", "medic", "\u090f\u0932\u0930\u094d\u091c\u0940", "\u0917\u0930\u094d\u092d", "\u090f\u0932\u0930\u094d\u091c\u0cbf", "\u0c97\u0cb0\u0ccd\u0cad")) return f.patch;
  if (has("price", "cost", "charge", "rate", "how much", "\u0915\u0940\u092e\u0924", "\u0915\u093f\u0924\u0928", "\u092c\u0947\u0932\u0946", "\u0cac\u0cc6\u0cb2\u0cc6", "\u0c8e\u0cb7\u0ccd\u0c9f\u0cc1")) {
    return f.price + " " + serviceLines();
  }
  if (has("open", "close", "hour", "time", "timing", "when", "\u0938\u092e\u092f", "\u0916\u0941\u0932", "\u0cb8\u0cae\u0caf", "\u0ca4\u0cc6\u0cb0")) return f.timings;
  if (has("where", "address", "location", "direction", "reach", "park", "\u0915\u0939\u093e\u0901", "\u092a\u0924\u093e", "\u0c8e\u0cb2\u0ccd\u0cb2\u0cbf", "\u0cb5\u0cbf\u0cb3\u0cbe\u0cb8")) return f.where;
  if (has("phone", "call", "number", "contact", "whatsapp", "\u0928\u0902\u092c\u0930", "\u092b\u094b\u0928", "\u0ca8\u0c82\u0cac\u0cb0\u0ccd")) return f.phone;
  if (has("book", "appointment", "slot", "reserve", "\u092c\u0941\u0915", "\u0905\u092a\u0949\u0907\u0902\u091f", "\u0cac\u0cc1\u0c95\u0ccd")) return f.book;
  if (has("bridal", "wedding", "engagement", "reception", "sangeet", "\u092c\u094d\u0930\u093e\u0907\u0921\u0932", "\u0936\u093e\u0926\u0940", "\u092e\u0926\u0cc1\u0cb5\u0cc6")) return f.bridal;
  if (has("patch", "test", "\u092a\u0948\u091f\u094d\u0938", "\u0caa\u0ccd\u0caf\u0cbe\u0c9a\u0ccd")) return f.patch;
  if (has("stylist", "who", "staff", "\u0938\u094d\u091f\u093e\u0907\u0932\u093f\u0938\u094d\u091f", "\u0cb8\u0ccd\u0c9f\u0cc8\u0cb2\u0cbf\u0cb8\u0ccd\u0c9f\u0ccd")) return f.stylists;
  if (has("walk", "without booking", "\u092c\u093f\u0928\u093e", "\u0cac\u0cc1\u0c95\u0cbf\u0c82\u0c97\u0ccd \u0c87\u0cb2\u0ccd\u0cb2\u0ca6\u0cc6")) return f.walkin;
  if (has("brand", "product", "loreal", "l'or\u00e9al", "matrix", "\u092a\u094d\u0930\u094b\u0921\u0915\u094d\u091f", "\u0c89\u0ca4\u0ccd\u0caa\u0ca8\u0ccd\u0ca8")) return f.brands;
  if (has("first", "bring", "wear", "\u092a\u0939\u0932\u0940", "\u092e\u094b\u0926\u0cb2")) return f.first;
  if (has("hair", "cut", "colour", "color", "facial", "clean", "nail", "manicure", "pedicure", "makeup", "keratin", "botox", "beard", "massage", "\u092c\u093e\u0932", "\u0915\u0932\u0930", "\u092b\u0947\u0936\u0932", "\u0928\u0947\u0932", "\u0915\u094d\u0930\u0940\u092e", "\u0915\u0942\u0930\u094d\u0924\u0947", "\u092e\u0947\u0915\u0905\u092a", "\u0c95\u0cc2\u0ca6\u0cb2\u0ccd", "\u0cac\u0ca3\u0ccd\u0ca3", "\u0cae\u0cc1\u0c96", "\u0ca8\u0cc7\u0cb2\u0ccd", "\u0cae\u0cc7\u0c95\u0ccd\u0c85\u0caa\u0ccd")) {
    return f.price + " " + serviceLines();
  }
  return f.fallback;
}

function buildAssistant() {
  var fab = document.createElement("button");
  fab.type = "button";
  fab.className = "chat-fab";
  fab.innerHTML = '<svg aria-hidden="true"><use href="#i-spark"></use></svg><span>Ask</span>';

  var panel = document.createElement("div");
  panel.className = "chat-panel";
  panel.innerHTML = '<div class="chat-head">'
    + '<div><strong>' + esc(CONFIG.salon.name) + "</strong><span>" + esc(CONFIG.salon.area) + " \u00b7 English, \u0939\u093f\u0902\u0926\u0940, \u0c95\u0ca8\u0ccd\u0ca8\u0ca1</span></div>"
    + '<button class="chat-close" type="button" aria-label="Close">&times;</button></div>'
    + '<div class="chat-langs">'
    + '<button type="button" data-lang="en" class="on">English</button>'
    + '<button type="button" data-lang="hi">\u0939\u093f\u0902\u0926\u0940</button>'
    + '<button type="button" data-lang="kn">\u0c95\u0ca8\u0ccd\u0ca8\u0ca1</button></div>'
    + '<div class="chat-body" id="chatBody"></div>'
    + '<div class="chat-chips" id="chatChips"></div>'
    + '<form class="chat-foot" id="chatForm"><input id="chatInput" type="text" autocomplete="off" placeholder="Ask about a service, price or timing"><button type="submit">Send</button></form>'
    + '<p class="chat-note" id="chatNote">Answers come from the salon&rsquo;s service list. No key needed.</p>';

  document.body.appendChild(fab);
  document.body.appendChild(panel);

  var body = document.getElementById("chatBody");
  var input = document.getElementById("chatInput");

  function bubble(text, side) {
    var d = document.createElement("div");
    d.className = "bubble " + side;
    d.innerHTML = text.split("\n").map(function (l) { return "<p>" + esc(l) + "</p>"; }).join("");
    body.appendChild(d);
    body.scrollTop = body.scrollHeight;
  }

  var chips = {
    en: ["Timings", "Prices", "Bridal", "Where are you?", "Book"],
    hi: ["\u0938\u092e\u092f", "\u0915\u0940\u092e\u0924", "\u092c\u094d\u0930\u093e\u0907\u0921\u0932", "\u0915\u0939\u093e\u0901", "\u092c\u0941\u0915"],
    kn: ["\u0cb8\u0cae\u0caf", "\u0cac\u0cc6\u0cb2\u0cc6", "\u0cae\u0ca6\u0cc1\u0cb5\u0cc6", "\u0c8e\u0cb2\u0ccd\u0cb2\u0cbf", "\u0cac\u0cc1\u0c95\u0ccd"]
  };

  function paintChips() {
    var host = document.getElementById("chatChips");
    host.innerHTML = chips[CHAT.lang].map(function (c) {
      return '<button type="button" data-q="' + esc(c) + '">' + esc(c) + "</button>";
    }).join("");
  }

  function reset() {
    body.innerHTML = "";
    CHAT.history = [];
    bubble(langFacts().greeting, "out");
    paintChips();
  }

  fab.addEventListener("click", function () {
    panel.classList.add("open");
    fab.classList.add("hidden");
    if (!body.children.length) reset();
    input.focus();
  });
  panel.querySelector(".chat-close").addEventListener("click", function () {
    panel.classList.remove("open");
    fab.classList.remove("hidden");
  });
  panel.querySelector(".chat-langs").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-lang]");
    if (!b) return;
    CHAT.lang = b.getAttribute("data-lang");
    var all = panel.querySelectorAll(".chat-langs button");
    for (var i = 0; i < all.length; i++) all[i].className = all[i] === b ? "on" : "";
    reset();
  });
  document.getElementById("chatChips").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-q]");
    if (!b) return;
    ask(b.getAttribute("data-q"));
  });
  document.getElementById("chatForm").addEventListener("submit", function (e) {
    e.preventDefault();
    ask(input.value.trim());
  });

  function ask(q) {
    if (!q || CHAT.busy) return;
    input.value = "";
    bubble(q, "in");
    var key = store("aa_key");
    if (!key) { bubble(localAnswer(q), "out"); return; }
    CHAT.busy = true;
    document.getElementById("chatNote").textContent = "Thinking\u2026";
    callModel(q, key, 0);
  }

  function callModel(q, key, attempt) {
    var models = CONFIG.assistant.models;
    if (attempt >= models.length) {
      CHAT.busy = false;
      document.getElementById("chatNote").textContent = "The model did not answer, so this is from the salon's list.";
      bubble(localAnswer(q), "out");
      return;
    }
    CHAT.history.push({ role: "user", content: q });
    fetch(CONFIG.assistant.endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + key },
      body: JSON.stringify({
        model: models[attempt],
        temperature: 0.3,
        max_tokens: 400,
        messages: [{ role: "system", content: systemPrompt() }].concat(CHAT.history.slice(-6))
      })
    }).then(function (r) {
      if (!r.ok) throw new Error("bad status");
      return r.json();
    }).then(function (data) {
      var text = data.choices && data.choices[0] && data.choices[0].message ? data.choices[0].message.content : "";
      if (!text) throw new Error("empty");
      CHAT.busy = false;
      document.getElementById("chatNote").textContent = "Answers from the salon's list, in your language.";
      CHAT.history.push({ role: "assistant", content: text });
      bubble(text, "out");
    }).catch(function () {
      CHAT.history.pop();
      callModel(q, key, attempt + 1);
    });
  }

  function systemPrompt() {
    return "You are the front desk assistant for " + CONFIG.salon.full + ", " + CONFIG.salon.address1 + ", " + CONFIG.salon.address2 + ", " + CONFIG.salon.address3 + ". "
      + "Phone " + CONFIG.salon.phone + ". Open " + CONFIG.salon.hours + ". "
      + "Answer only from these facts. Prices, durations and stylist rotas on the site are examples; say so when you quote one. "
      + "Never give medical advice. For allergies, pregnancy or a skin condition, say the salon will ask at the patch test and a doctor should be asked about anything medical. "
      + "Services: " + serviceLines() + " "
      + "Reply in " + (CHAT.lang === "hi" ? "Hindi" : CHAT.lang === "kn" ? "Kannada" : "English") + ", in two or three short sentences. "
      + "If the answer is not in these facts, give the salon's phone number.";
  }
}

/* The assistant sits on every page except the two focused flows, where its
   button would cover the Next button on a phone, and the settings page. */
document.addEventListener("DOMContentLoaded", function () {
  var page = document.body.getAttribute("data-page");
  if (page !== "settings" && page !== "book" && page !== "bridal") buildAssistant();
});
