(function () {
  "use strict";

  // Kein Cookie-Banner: Die Seite setzt keine Cookies. Google Maps wird erst
  // nach Klick auf "Karte laden" eingebunden (siehe technik/main.js).

  function setCurrentYear() {
    var year = String(new Date().getFullYear());
    var yearNodes = document.querySelectorAll("#current-year");
    yearNodes.forEach(function (node) {
      node.textContent = year;
    });
  }

  function initTopLinks() {
    var topLinks = document.querySelectorAll('a[href="#top"]');
    if (!topLinks.length) {
      return;
    }

    topLinks.forEach(function (link) {
      link.addEventListener("click", function (event) {
        event.preventDefault();

        var topTarget = document.getElementById("top");
        if (topTarget && typeof topTarget.scrollIntoView === "function") {
          topTarget.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }

        if (window.location.hash !== "#top") {
          history.replaceState(null, "", "#top");
        }
      });
    });
  }

  function initBackToTop() {
    var btn = document.getElementById("back-to-top");
    if (!btn) {
      return;
    }

    var updateVisibility = function () {
      btn.classList.toggle("is-visible", window.scrollY > 400);
    };

    window.addEventListener("scroll", updateVisibility, { passive: true });
    updateVisibility();

    btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  var THEME_KEY = "hayat-theme";
  var THEME_ICON_MOON = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 14.5A8.5 8.5 0 1 1 9.5 3 7 7 0 0 0 21 14.5z"/></svg>';
  var THEME_ICON_SUN = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';

  function readTheme() {
    try {
      var saved = localStorage.getItem(THEME_KEY);
      if (saved === "dark" || saved === "light") {
        return saved;
      }
    } catch (error) {
      // Ignore storage failures.
    }
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      return "dark";
    }
    return "light";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", theme === "dark" ? "#14110e" : "#d26a2c");
    }
    var button = document.getElementById("theme-toggle");
    if (!button) {
      return;
    }
    var isDark = theme === "dark";
    button.setAttribute("aria-pressed", isDark ? "true" : "false");
    button.innerHTML = isDark ? THEME_ICON_MOON : THEME_ICON_SUN;
    button.setAttribute("aria-label", isDark ? "Hellen Modus einschalten" : "Dunklen Modus einschalten");
  }

  function initThemeToggle() {
    applyTheme(readTheme());
    var nav = document.querySelector(".site-nav");
    if (!nav || document.getElementById("theme-toggle")) {
      return;
    }
    var button = document.createElement("button");
    button.type = "button";
    button.id = "theme-toggle";
    button.className = "theme-toggle";
    nav.appendChild(button);
    applyTheme(readTheme());
    button.addEventListener("click", function () {
      var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch (error) {
        // Ignore storage failures.
      }
      applyTheme(next);
    });
  }

  applyTheme(readTheme());

  function init() {
    setCurrentYear();
    initTopLinks();
    initBackToTop();
    initThemeToggle();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
