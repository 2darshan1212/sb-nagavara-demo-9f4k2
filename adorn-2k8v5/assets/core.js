/* Shared code for every page: helpers, the line-art sprite, the service
   menu, and the slot logic. Pages call render functions by their body
   data-page value. */

/* ---------- small helpers ---------- */
function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}

function base() {
  var b = document.body.getAttribute("data-base");
  return b || "";
}

function store(key, value) {
  try {
    if (value === undefined) {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    }
    localStorage.setItem(key, JSON.stringify(value));
    return value;
  } catch (e) { return null; }
}

function minsLabel(mins) {
  if (mins < 60) return mins + " min";
  var h = Math.floor(mins / 60), m = mins % 60;
  return h + " hr" + (m ? " " + m + " min" : "");
}

function money(v) {
  return String(v).charAt(0) === "\u20b9" || /^from/.test(v) ? v : "\u20b9" + v;
}

/* All services in one flat list, each with its group. */
function allServices() {
  var out = [];
  for (var g = 0; g < CONFIG.services.length; g++) {
    var group = CONFIG.services[g];
    for (var i = 0; i < group.items.length; i++) {
      var item = group.items[i];
      item.group = group.id;
      item.groupLabel = group.label;
      out.push(item);
    }
  }
  return out;
}

function serviceById(id) {
  var list = allServices();
  for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
  return null;
}

function stylistById(id) {
  for (var i = 0; i < CONFIG.stylists.length; i++) if (CONFIG.stylists[i].id === id) return CONFIG.stylists[i];
  return CONFIG.stylists[0];
}

/* ---------- days and slots ---------- */
function nowHours() {
  var d = new Date();
  return d.getHours() + d.getMinutes() / 60;
}

function dayList(count) {
  var out = [], d = new Date();
  /* After closing time there is nothing left to book today, so the list
     starts tomorrow. */
  if (nowHours() >= CONFIG.salon.closes - 0.5) d.setDate(d.getDate() + 1);
  for (var i = 0; i < (count || 7); i++) {
    var day = new Date(d.getFullYear(), d.getMonth(), d.getDate() + i);
    out.push({
      iso: day.getFullYear() + "-" + ("0" + (day.getMonth() + 1)).slice(-2) + "-" + ("0" + day.getDate()).slice(-2),
      date: day,
      top: i === 0 ? "Next open day" : null,
      dow: day.toLocaleDateString("en-IN", { weekday: "short" }),
      num: day.getDate(),
      month: day.toLocaleDateString("en-IN", { month: "short" }),
      full: day.toLocaleDateString("en-IN", { weekday: "short", day: "2-digit", month: "short" })
    });
  }
  return out;
}

/* A fixed, boring hash so a slot looks taken the same way on every visit. */
function hashOf(str) {
  var h = 2166136261;
  for (var i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = (h * 16777619) >>> 0;
  }
  return h;
}

function realToday() {
  var d = new Date();
  return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2);
}

function lastDayIso() {
  var list = dayList(7);
  return list[list.length - 1].iso;
}

/* state: free | taken | gone | late */
function slotState(stylistId, day, slot, mins) {
  if (day === realToday() && slot.h <= nowHours() + 0.25) return "gone";
  if (mins && slot.h + mins / 60 > CONFIG.salon.closes) return "late";
  /* The far end of the week is booked out, so the waitlist has somewhere to
     show itself. Every slot state on this page is an example. */
  if (day === lastDayIso()) return "taken";
  var h = hashOf(stylistId + "|" + day + "|" + slot.t);
  return h % 100 < 34 ? "taken" : "free";
}

/* ---------- reference and WhatsApp ---------- */
function makeRef(prefix) {
  var abc = "ACDEFGHJKLMNPQRTUVWXY3456789";
  var out = "";
  for (var i = 0; i < 4; i++) out += abc.charAt(Math.floor(Math.random() * abc.length));
  var d = new Date();
  return (prefix || "AA") + "-" + out + "-" + ("0" + d.getDate()).slice(-2);
}

function waLink(text) {
  return "https://wa.me/" + CONFIG.salon.phoneRaw + "?text=" + encodeURIComponent(text);
}

/* ---------- line art ---------- */
var SPRITE = '<svg xmlns="http://www.w3.org/2000/svg" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true" focusable="false">'
  + '<symbol id="i-scissors" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">'
  + '<circle cx="16" cy="46" r="8"/><circle cx="34" cy="46" r="8"/><path d="M21 40 48 12M29 40 2 12"/><path d="M40 22l6 6"/></symbol>'
  + '<symbol id="i-comb" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">'
  + '<rect x="8" y="12" width="48" height="12" rx="3"/><path d="M14 24v24M22 24v20M30 24v24M38 24v20M46 24v24M54 24v18"/></symbol>'
  + '<symbol id="i-polish" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">'
  + '<rect x="18" y="24" width="28" height="32" rx="4"/><path d="M26 24v-8h12v8"/><path d="M26 12h12"/><path d="M18 38h28"/></symbol>'
  + '<symbol id="i-brush" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">'
  + '<path d="M32 6v22"/><rect x="26" y="28" width="12" height="10" rx="2"/><path d="M24 38c0 10 3 20 8 20s8-10 8-20"/><path d="M27 44h10M28 50h8"/></symbol>'
  + '<symbol id="i-ring" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">'
  + '<circle cx="32" cy="42" r="15"/><path d="M32 12l9 10-9 8-9-8 9-10z"/></symbol>'
  + '<symbol id="i-spark" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">'
  + '<path d="M32 6v14M32 44v14M6 32h14M44 32h14M14 14l9 9M41 41l9 9M50 14l-9 9M23 41l-9 9"/></symbol>'
  + '<symbol id="i-clock" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">'
  + '<circle cx="32" cy="32" r="22"/><path d="M32 18v15l10 6"/></symbol>'
  + '<symbol id="i-pin" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">'
  + '<path d="M32 56s18-17 18-30A18 18 0 0 0 14 26c0 13 18 30 18 30z"/><circle cx="32" cy="26" r="7"/></symbol>'
  + '<symbol id="i-phone" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">'
  + '<path d="M22 10h20a4 4 0 0 1 4 4v36a4 4 0 0 1-4 4H22a4 4 0 0 1-4-4V14a4 4 0 0 1 4-4z"/><path d="M28 48h8"/></symbol>'
  + '<symbol id="i-cal" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">'
  + '<rect x="10" y="14" width="44" height="40" rx="4"/><path d="M10 26h44M22 8v12M42 8v12"/><path d="M20 36h6M30 36h6M40 36h4M20 46h6M30 46h6"/></symbol>'
  + '<symbol id="i-check" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">'
  + '<path d="M12 34l14 14 26-30"/></symbol>'
  + '<symbol id="i-star" viewBox="0 0 64 64" fill="currentColor"><path d="M32 8l7.4 15.6 17 2.3-12.4 11.9 3 16.9L32 46.6 17 54.7l3-16.9L7.6 25.9l17-2.3z"/></symbol>'
  + '<symbol id="i-wa" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">'
  + '<path d="M14 50l3.5-10A21 21 0 1 1 27 50.5L14 50z"/><path d="M24 24c0 9 7 16 16 16 2 0 3-1 3-3l-4-3-3 3c-3-1-6-4-7-7l3-3-3-4c-2 0-5 1-5 3z"/></symbol>'
  + '</svg>';

function icon(name, cls) {
  return '<svg class="ic ' + (cls || "") + '" aria-hidden="true"><use href="#i-' + name + '"></use></svg>';
}

function mountSprite() {
  var holder = document.createElement("div");
  holder.innerHTML = SPRITE;
  document.body.insertBefore(holder.firstChild, document.body.firstChild);
}

/* ---------- service menu rendering ---------- */
function serviceRow(s, opts) {
  opts = opts || {};
  var tag = s.published
    ? '<span class="tag tag-pub">published on ' + esc(CONFIG.salon.site) + "</span>"
    : '<span class="tag">' + esc(CONFIG.exampleTag) + "</span>";
  var patch = s.patch ? '<span class="tag tag-patch">patch test first</span>' : "";
  var body = '<div class="svc-main">'
    + '<div class="svc-name">' + esc(s.name) + "</div>"
    + '<p class="svc-desc">' + esc(s.desc) + "</p>"
    + '<p class="svc-tags">' + tag + patch + "</p>"
    + "</div>"
    + '<div class="svc-time">' + icon("clock") + esc(minsLabel(s.mins)) + "</div>"
    + '<div class="svc-price">' + esc(money(s.price)) + "</div>";
  if (opts.link) {
    return '<a class="svc-row" href="' + base() + "book/?s=" + encodeURIComponent(s.id) + '">' + body + "</a>";
  }
  return '<div class="svc-row">' + body + "</div>";
}

function renderMenu(hostId, opts) {
  var host = document.getElementById(hostId);
  if (!host) return;
  opts = opts || {};
  var html = "";
  for (var g = 0; g < CONFIG.services.length; g++) {
    var group = CONFIG.services[g];
    var items = group.items;
    if (opts.limit) items = items.slice(0, opts.limit);
    html += '<section class="svc-group" id="g-' + group.id + '">'
      + '<div class="svc-head">'
      + '<div class="svc-ico">' + icon(group.id === "hair" ? "scissors" : group.id === "colour" ? "brush" : group.id === "skin" ? "spark" : group.id === "nails" ? "polish" : "ring") + "</div>"
      + "<h3>" + esc(group.label) + "</h3>"
      + '<p class="svc-line">' + esc(group.line) + "</p>"
      + "</div>"
      + '<div class="svc-list">'
      + items.map(function (s) { return serviceRow(s, opts); }).join("")
      + "</div></section>";
  }
  host.innerHTML = html;
}

/* ---------- page boot ---------- */
function markNav() {
  var page = document.body.getAttribute("data-page");
  var links = document.querySelectorAll(".nav a[data-nav]");
  for (var i = 0; i < links.length; i++) {
    if (links[i].getAttribute("data-nav") === page) links[i].className = "on";
  }
  var mb = document.querySelector(".menu-btn");
  if (mb) {
    mb.addEventListener("click", function () {
      document.querySelector(".site-header").classList.toggle("open");
    });
  }
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
}

document.addEventListener("DOMContentLoaded", function () {
  mountSprite();
  markNav();
  var page = document.body.getAttribute("data-page");
  if (page === "home") {
    renderMenu("homeMenu", { limit: 3, link: true });
    var facts = document.getElementById("homeFacts");
    if (facts) {
      facts.innerHTML = '<div class="fact">' + icon("clock") + "<div><strong>" + esc(CONFIG.salon.hours) + "</strong><span>Open all seven days, including Sunday</span></div></div>"
        + '<div class="fact">' + icon("pin") + "<div><strong>" + esc(CONFIG.salon.address1) + "</strong><span>" + esc(CONFIG.salon.address2) + "<br>" + esc(CONFIG.salon.address3) + "</span></div></div>"
        + '<div class="fact">' + icon("star") + "<div><strong>" + esc(CONFIG.salon.rating) + " on Google</strong><span>" + esc(CONFIG.salon.reviews) + " reviews, from the salon's listing</span></div></div>";
    }
  }
  if (page === "services") renderMenu("fullMenu", {});
  if (window.SW_REGISTER) registerSW();
});

function registerSW() {
  if (!("serviceWorker" in navigator)) return;
  window.addEventListener("load", function () {
    navigator.serviceWorker.register(base() + "sw.js").catch(function () {});
  });
}
