/* 11:11 Reserve demo - the table map.
   A drawn floor plan in plain SVG, so a guest taps the seat she wants instead of
   picking a table number out of a list. Every table, seat count, zone and taken
   state here is an example drawn for this demo. */

(function () {
  var ROAD = "100 Feet Road side";

  // x, y are the centre of the table on a 360 x 300 plan. w/h are the table top.
  var TABLES = [
    { id: 1, seats: 2, x: 62, y: 236, w: 46, h: 34, zone: "by the window on the " + ROAD },
    { id: 2, seats: 2, x: 136, y: 236, w: 46, h: 34, zone: "by the window on the " + ROAD },
    { id: 3, seats: 2, x: 210, y: 236, w: 46, h: 34, zone: "by the window on the " + ROAD },
    { id: 4, seats: 4, x: 300, y: 228, w: 56, h: 46, zone: "in the corner, by the window" },
    { id: 5, seats: 4, x: 70, y: 168, w: 56, h: 46, zone: "against the wall on the left" },
    { id: 6, seats: 4, x: 170, y: 168, w: 56, h: 46, zone: "in the middle of the room" },
    { id: 7, seats: 2, x: 268, y: 168, w: 46, h: 34, zone: "near the door, on the right" },
    { id: 8, seats: 8, x: 180, y: 92, w: 186, h: 44, zone: "the long table in the middle, under the light" },
    { id: 9, seats: 2, x: 52, y: 92, w: 46, h: 34, zone: "by the counter" }
  ];

  function hash(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return Math.abs(h);
  }

  function state() {
    var day = (document.getElementById("tcDay") || {}).textContent || "";
    var time = (document.getElementById("tcTime") || {}).textContent || "";
    var partyText = (document.getElementById("tcParty") || {}).textContent || "";
    var party = parseInt((partyText.match(/\d+/) || [0])[0], 10) || 0;
    return { day: day.trim(), time: time.trim(), party: party };
  }

  function isTaken(t, s) {
    if (!s.time || s.time === "\u2014") return false;
    var n = hash(s.day + "|" + s.time + "|" + t.id) % 100;
    return n < 34;
  }


  var CSS = [
    ".tablemap{background:#fffdf8;border:1px solid #ecdbc9;border-radius:18px;padding:10px 8px 6px}",
    ".plan{width:100%;height:auto;display:block}",
    ".plan .room{fill:#fffdf8;stroke:#e6d3c0;stroke-width:2}",
    ".plan .counter{fill:#f3e4d3;stroke:#e0cbb4;stroke-width:1.2}",
    ".plan .plan-label{font:600 9px system-ui,-apple-system,sans-serif;fill:#a08a76;letter-spacing:.08em}",
    ".plan .road-label{font:600 8px system-ui,-apple-system,sans-serif;fill:#c0a58e;letter-spacing:.14em}",
    ".plan .door{stroke:#e6d3c0;stroke-width:2;stroke-dasharray:3 4}",
    ".plan .tbl{cursor:pointer;outline:none}",
    ".plan .tbl .top{fill:#fff;stroke:#c9a98c;stroke-width:1.6}",
    ".plan .tbl .seat{fill:#e8d6c3}",
    ".plan .tbl .num{font:600 13px system-ui,-apple-system,sans-serif;fill:#3a2318}",
    ".plan .tbl:focus-visible .top,.plan .tbl:hover .top{stroke:#3a2318}",
    ".plan .tbl.is-picked .top{fill:#3a2318;stroke:#3a2318}",
    ".plan .tbl.is-picked .num{fill:#fff9f0}",
    ".plan .tbl.is-picked .seat{fill:#8a6a55}",
    ".plan .tbl.is-taken,.plan .tbl.is-small{cursor:not-allowed}",
    ".plan .tbl.is-taken .top,.plan .tbl.is-small .top{fill:#f2e8dd;stroke:#ddc9b6}",
    ".plan .tbl.is-taken .num,.plan .tbl.is-small .num{fill:#c3ad99}",
    ".plan .tbl.is-taken .seat,.plan .tbl.is-small .seat{fill:#efe2d4}",
    ".plan .cross{stroke:#c3ad99;stroke-width:1.6;stroke-linecap:round}",
    ".tablemap-picked{font-weight:600;margin:12px 2px 0}",
    ".tablemap-legend{display:flex;gap:14px;flex-wrap:wrap;margin:8px 2px 0;font-size:12px;color:#8a7566}",
    ".tablemap-legend span{display:inline-flex;align-items:center;gap:6px}",
    ".tablemap-legend i{width:12px;height:12px;border-radius:3px;border:1.6px solid #c9a98c;background:#fff;display:inline-block}",
    ".tablemap-legend i.taken{background:#f2e8dd;border-color:#ddc9b6}",
    ".tablemap-legend i.picked{background:#3a2318;border-color:#3a2318}"
  ].join("");

  var st = document.createElement("style");
  st.textContent = CSS;
  document.head.appendChild(st);

  var wrap = document.getElementById("tableMap");
  if (!wrap) return;

  var picked = null;
  var drawing = false;
  var caption = document.getElementById("tableMapPicked");
  var note = document.getElementById("tableMapNote");

  function seats(t) {
    var out = "";
    var n = t.seats;
    var i;
    if (n >= 6) {
      for (i = 0; i < 4; i++) {
        var dx = -t.w / 2 + 18 + i * ((t.w - 36) / 3);
        out += '<circle class="seat" cx="' + (t.x + dx) + '" cy="' + (t.y - t.h / 2 - 8) + '" r="4.5"/>';
        out += '<circle class="seat" cx="' + (t.x + dx) + '" cy="' + (t.y + t.h / 2 + 8) + '" r="4.5"/>';
      }
    } else if (n === 4) {
      out += '<circle class="seat" cx="' + (t.x - t.w / 4) + '" cy="' + (t.y - t.h / 2 - 8) + '" r="4.5"/>';
      out += '<circle class="seat" cx="' + (t.x + t.w / 4) + '" cy="' + (t.y - t.h / 2 - 8) + '" r="4.5"/>';
      out += '<circle class="seat" cx="' + (t.x - t.w / 4) + '" cy="' + (t.y + t.h / 2 + 8) + '" r="4.5"/>';
      out += '<circle class="seat" cx="' + (t.x + t.w / 4) + '" cy="' + (t.y + t.h / 2 + 8) + '" r="4.5"/>';
    } else {
      out += '<circle class="seat" cx="' + (t.x - t.w / 2 - 8) + '" cy="' + t.y + '" r="4.5"/>';
      out += '<circle class="seat" cx="' + (t.x + t.w / 2 + 8) + '" cy="' + t.y + '" r="4.5"/>';
    }
    return out;
  }

  function draw() {
    if (drawing) return;
    drawing = true;
    var s = state();
    var tooBig = s.party > 0 ? s.party : 0;
    var html = "";
    html += '<svg class="plan" viewBox="0 0 360 300" role="group" aria-label="Floor plan of the cafe">';
    html += '<rect class="room" x="6" y="6" width="348" height="288" rx="10"/>';
    html += '<rect class="counter" x="18" y="18" width="76" height="26" rx="4"/>';
    html += '<text class="plan-label" x="56" y="35" text-anchor="middle">COUNTER</text>';
    html += '<path class="door" d="M296 6 h34" />';
    html += '<text class="plan-label" x="313" y="22" text-anchor="middle">DOOR</text>';
    html += '<rect class="road" x="6" y="288" width="348" height="0" />';
    html += '<text class="road-label" x="180" y="296" text-anchor="middle">100 FEET ROAD</text>';

    TABLES.forEach(function (t) {
      var taken = isTaken(t, s);
      var small = tooBig > t.seats;
      var cls = "tbl";
      if (taken) cls += " is-taken";
      if (small) cls += " is-small";
      if (picked === t.id) cls += " is-picked";
      var label = "Table " + t.id + ", " + t.seats + " seats, " + t.zone;
      if (taken) label += " - taken";
      else if (small) label += " - too small for your party";
      html += '<g class="' + cls + '" data-id="' + t.id + '" data-seats="' + t.seats + '" tabindex="' + (taken || small ? "-1" : "0") + '" role="button" aria-label="' + label + '"' + (taken || small ? ' aria-disabled="true"' : "") + '>';
      html += '<rect class="top" x="' + (t.x - t.w / 2) + '" y="' + (t.y - t.h / 2) + '" width="' + t.w + '" height="' + t.h + '" rx="6"/>';
      html += seats(t);
      html += '<text class="num" x="' + t.x + '" y="' + (t.y + 5) + '" text-anchor="middle">' + t.id + "</text>";
      if (taken) html += '<path class="cross" d="M' + (t.x - t.w / 2 + 8) + " " + (t.y - t.h / 2 + 8) + " L" + (t.x + t.w / 2 - 8) + " " + (t.y + t.h / 2 - 8) + ' M' + (t.x + t.w / 2 - 8) + " " + (t.y - t.h / 2 + 8) + " L" + (t.x - t.w / 2 + 8) + " " + (t.y + t.h / 2 - 8) + '"/>';
      html += "</g>";
    });
    html += "</svg>";
    wrap.innerHTML = html;

    var gs = wrap.querySelectorAll(".tbl");
    Array.prototype.forEach.call(gs, function (g) {
      var disabled = g.getAttribute("aria-disabled") === "true";
      g.addEventListener("click", function () {
        if (disabled) {
          if (note) note.textContent = "That one is taken for this time. Pick another table, or change the time above.";
          return;
        }
        picked = parseInt(g.getAttribute("data-id"), 10);
        draw();
      });
      g.addEventListener("keydown", function (e) {
        if (disabled) return;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          picked = parseInt(g.getAttribute("data-id"), 10);
          draw();
        }
      });
    });

    var chosen = null;
    TABLES.forEach(function (t) { if (t.id === picked) chosen = t; });
    if (caption) {
      caption.textContent = chosen
        ? "Table " + chosen.id + ", " + chosen.zone
        : "Tap the table you would like.";
    }
    var row = document.getElementById("tcTable");
    var rowText = chosen ? "Table " + chosen.id : "\u2014";
    if (row && row.textContent !== rowText) row.textContent = rowText;
    if (chosen) window.__tablePicked = chosen;
    else window.__tablePicked = null;
    drawing = false;
  }

  // The slip at the top of the page is the source of truth for day, time and party.
  var slip = document.querySelector(".slip-rows");
  if (slip && !document.getElementById("tcTable")) {
    var li = document.createElement("li");
    li.innerHTML = '<span>Table</span><span id="tcTable">&mdash;</span>';
    var refRow = slip.lastElementChild;
    slip.insertBefore(li, refRow);
  }

  if (slip && window.MutationObserver) {
    var mo = new MutationObserver(function () { draw(); });
    mo.observe(slip, { childList: true, subtree: true, characterData: true });
  }

  // After the booking goes through, name the table on the confirmation.
  var done = document.getElementById("tableDone");
  var doneText = document.getElementById("tableDoneText");
  if (done && doneText && window.MutationObserver) {
    var mo2 = new MutationObserver(function () {
      if (done.style.display === "none") return;
      var t = window.__tablePicked;
      var line = t
        ? "Your table: Table " + t.id + ", " + t.zone + "."
        : "Table number: the cafe will seat you when you arrive.";
      if (doneText.textContent.indexOf("Your table:") < 0) {
        doneText.textContent = doneText.textContent + " " + line;
      }
    });
    mo2.observe(done, { attributes: true, attributeFilter: ["style"] });
  }

  draw();
  document.addEventListener("tablemap:refresh", draw);
})();

