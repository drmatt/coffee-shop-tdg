/* The Daily Grind: small progressive enhancements. The site works fully without JS. */
(function () {
  "use strict";

  /* ---------- Mobile navigation ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");

  function setNav(open) {
    toggle.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setNav(toggle.getAttribute("aria-expanded") !== "true");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setNav(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setNav(false);
        toggle.focus();
      }
    });
  }

  /* ---------- Ticker pause / play (WCAG 2.2.2) ---------- */
  var ticker = document.querySelector("[data-ticker]");
  var tickerBtn = document.querySelector("[data-ticker-toggle]");
  if (ticker && tickerBtn) {
    var label = tickerBtn.querySelector(".visually-hidden");
    tickerBtn.addEventListener("click", function () {
      var paused = ticker.classList.toggle("is-paused");
      tickerBtn.setAttribute("aria-pressed", String(paused));
      label.textContent = paused ? "Play scrolling banner" : "Pause scrolling banner";
    });
  }

  /* ---------- Open now / closed, in Manchester time ---------- */
  // Keep in sync with the opening hours table and the JSON-LD in index.html.
  // Index = day of week (0 = Sunday). Times are minutes since midnight.
  var HOURS = [
    [9 * 60, 16 * 60],  // Sun
    [7 * 60, 18 * 60],  // Mon
    [7 * 60, 18 * 60],  // Tue
    [7 * 60, 18 * 60],  // Wed
    [7 * 60, 18 * 60],  // Thu
    [7 * 60, 18 * 60],  // Fri
    [8 * 60, 18 * 60]   // Sat
  ];

  function ukNow() {
    try {
      var parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Europe/London", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23"
      }).formatToParts(new Date());
      var get = function (t) { return parts.find(function (p) { return p.type === t; }).value; };
      var day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
      return { day: day, mins: parseInt(get("hour"), 10) * 60 + parseInt(get("minute"), 10) };
    } catch (err) {
      var d = new Date();
      return { day: d.getDay(), mins: d.getHours() * 60 + d.getMinutes() };
    }
  }

  function fmt(mins) {
    var h = Math.floor(mins / 60), m = mins % 60;
    var suffix = h >= 12 ? "pm" : "am";
    var h12 = h % 12 || 12;
    return h12 + (m ? ":" + String(m).padStart(2, "0") : "") + suffix;
  }

  var status = document.querySelector("[data-open-status]");
  var statusText = document.querySelector("[data-open-status-text]");
  if (status && statusText) {
    var now = ukNow();
    var today = HOURS[now.day];
    if (now.mins >= today[0] && now.mins < today[1]) {
      status.classList.add("is-open");
      statusText.textContent = "Open now until " + fmt(today[1]);
    } else {
      status.classList.add("is-closed");
      var opensToday = now.mins < today[0];
      var next = opensToday ? today : HOURS[(now.day + 1) % 7];
      statusText.textContent = "Closed now. Opens " + (opensToday ? "today" : "tomorrow") + " at " + fmt(next[0]);
    }

    // Highlight today's row in the hours table
    document.querySelectorAll(".hours tr[data-days]").forEach(function (row) {
      if (row.getAttribute("data-days").split(",").indexOf(String(now.day)) !== -1) {
        row.classList.add("is-today");
      }
    });
  }

  /* ---------- Footer year ---------- */
  var year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();
})();
