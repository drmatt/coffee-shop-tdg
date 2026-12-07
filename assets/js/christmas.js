/* CHRISTMAS: snowfall over the hero, with an on/off button (remembered per visitor).
   Decorative only; skipped entirely for people who prefer reduced motion. */
(function () {
  "use strict";
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var hero = document.querySelector(".hero");
  var toggle = document.querySelector("[data-snow-toggle]");
  if (!hero) return;

  var snow = document.createElement("div");
  snow.className = "snow";
  snow.setAttribute("aria-hidden", "true");

  var count = window.innerWidth < 700 ? 22 : 40;
  for (var i = 0; i < count; i++) {
    var f = document.createElement("span");
    var size = 6 + Math.random() * 9;
    f.className = "flake";
    f.style.width = f.style.height = size.toFixed(1) + "px";
    f.style.left = (Math.random() * 100).toFixed(2) + "%";
    f.style.setProperty("--sway", (Math.random() * 60 - 30).toFixed(0) + "px");
    f.style.animationDuration = (9 + Math.random() * 10).toFixed(1) + "s";
    f.style.animationDelay = (-Math.random() * 19).toFixed(1) + "s";
    f.style.opacity = (0.75 + Math.random() * 0.25).toFixed(2);
    snow.appendChild(f);
  }
  hero.insertBefore(snow, hero.firstChild);

  if (!toggle) return;
  var KEY = "tdg-snow";
  function set(on) {
    snow.classList.toggle("is-off", !on);
    toggle.setAttribute("aria-pressed", String(on));
    try { localStorage.setItem(KEY, on ? "on" : "off"); } catch (e) {}
  }
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  set(saved !== "off");
  toggle.hidden = false;
  toggle.addEventListener("click", function () {
    set(toggle.getAttribute("aria-pressed") !== "true");
  });
})();
