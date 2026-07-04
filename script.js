// Four Seasons Property Care — shared behavior

document.addEventListener("DOMContentLoaded", function () {
  // Mobile nav toggle
  var navToggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector("nav.primary");
  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      nav.classList.toggle("open");
      var expanded = nav.classList.contains("open");
      navToggle.setAttribute("aria-expanded", expanded ? "true" : "false");
    });
  }

  // Footer year
  var yearEl = document.querySelector("[data-year]");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // ---- Home page season toggle ----
  var toggle = document.querySelector(".season-toggle");
  if (toggle) {
    var summerBtn = toggle.querySelector('[data-season="summer"]');
    var winterBtn = toggle.querySelector('[data-season="winter"]');
    var root = document.documentElement;

    var copy = {
      summer: {
        eyebrow: "Lawn Care Season",
        headline: "Sharp lawns, all summer long.",
        sub: "Weekly mowing, edging, and cleanup for properties across the neighborhood \u2014 handled by two people you can actually reach, not a call center.",
        icon: "icon-sun-grass"
      },
      winter: {
        eyebrow: "Snow Season",
        headline: "First ones on the driveway after the storm.",
        sub: "Reliable snow shoveling before school, before work, before you even have to ask \u2014 same two people, every time.",
        icon: "icon-snowflake"
      }
    };

    function setSeason(season) {
      var isSummer = season === "summer";
      root.style.setProperty("--accent", isSummer ? "var(--forest)" : "var(--frost)");
      root.style.setProperty("--accent-light", isSummer ? "var(--forest-light)" : "var(--frost-light)");
      root.style.setProperty("--accent-tint", isSummer ? "var(--forest-tint)" : "var(--frost-tint)");

      summerBtn.classList.toggle("active", isSummer);
      winterBtn.classList.toggle("active", !isSummer);
      summerBtn.setAttribute("aria-pressed", isSummer ? "true" : "false");
      winterBtn.setAttribute("aria-pressed", isSummer ? "false" : "true");

      var c = copy[season];
      var eyebrowEl = document.querySelector("[data-hero-eyebrow]");
      var headlineEl = document.querySelector("[data-hero-headline]");
      var subEl = document.querySelector("[data-hero-sub]");
      if (eyebrowEl) eyebrowEl.textContent = c.eyebrow;
      if (headlineEl) headlineEl.textContent = c.headline;
      if (subEl) subEl.textContent = c.sub;

      document.querySelectorAll("[data-icon]").forEach(function (el) {
        el.style.display = el.getAttribute("data-icon") === c.icon ? "block" : "none";
      });

      try {
        localStorage.setItem("fspc-season", season);
      } catch (e) {
        /* localStorage unavailable — no-op */
      }
    }

    summerBtn.addEventListener("click", function () {
      setSeason("summer");
    });
    winterBtn.addEventListener("click", function () {
      setSeason("winter");
    });

    // Default: remembered choice, else current real-world month
    var initial = null;
    try {
      initial = localStorage.getItem("fspc-season");
    } catch (e) {
      /* ignore */
    }
    if (!initial) {
      var month = new Date().getMonth(); // 0 = Jan
      var winterMonths = [10, 11, 0, 1, 2]; // Nov–Mar
      initial = winterMonths.indexOf(month) !== -1 ? "winter" : "summer";
    }
    setSeason(initial);
  }

  // ---- Contact form (no backend attached yet) ----
  var form = document.querySelector(".contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var success = document.querySelector(".form-success");
      var name = form.querySelector("#name");
      var firstName = name && name.value ? name.value.trim().split(" ")[0] : "there";
      if (success) {
        success.textContent =
          "Thanks, " + firstName + " \u2014 your message is ready to send. Since this site isn't connected to an inbox yet, " +
          "please also email or call using the details on the left so we see it right away.";
        success.classList.add("show");
        success.setAttribute("tabindex", "-1");
        success.focus();
      }
      form.reset();
    });
  }
});
