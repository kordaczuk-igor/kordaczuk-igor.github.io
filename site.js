// Small progressive enhancements. Every page works without this file.
(function () {
  "use strict";

  var root = document.documentElement;
  var darkQuery = window.matchMedia("(prefers-color-scheme: dark)");

  // Theme toggle ------------------------------------------------------------
  function currentTheme() {
    return root.getAttribute("data-theme") || (darkQuery.matches ? "dark" : "light");
  }

  function syncToggleLabel() {
    var next = currentTheme() === "dark" ? "light" : "dark";
    document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      btn.setAttribute("aria-label", "Switch to " + next + " theme");
      btn.setAttribute("title", "Switch to " + next + " theme");
    });
  }

  document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem("theme", next);
      } catch (e) {
        /* private mode: the choice lasts for this page view only */
      }
      syncToggleLabel();
    });
  });

  if (darkQuery.addEventListener) {
    darkQuery.addEventListener("change", syncToggleLabel);
  }
  syncToggleLabel();

  // Header border once the page is scrolled (IntersectionObserver, no scroll listener)
  var header = document.querySelector(".site-header");
  if (header && "IntersectionObserver" in window) {
    var sentinel = document.createElement("div");
    sentinel.setAttribute("aria-hidden", "true");
    sentinel.style.cssText = "position:absolute;top:0;left:0;width:1px;height:12px;pointer-events:none;";
    document.body.prepend(sentinel);
    new IntersectionObserver(function (entries) {
      header.classList.toggle("is-scrolled", !entries[0].isIntersecting);
    }).observe(sentinel);
  }

  // Copy e-mail address -------------------------------------------------------
  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    var label = btn.textContent;
    var timer;
    btn.addEventListener("click", function () {
      var value = btn.getAttribute("data-copy");
      if (!navigator.clipboard) {
        window.location.href = "mailto:" + value;
        return;
      }
      navigator.clipboard.writeText(value).then(
        function () {
          btn.textContent = "Copied";
          btn.setAttribute("data-copied", "true");
          clearTimeout(timer);
          timer = setTimeout(function () {
            btn.textContent = label;
            btn.removeAttribute("data-copied");
          }, 2000);
        },
        function () {
          window.location.href = "mailto:" + value;
        }
      );
    });
  });

  // Table of contents: highlight the section being read -----------------------
  var toc = document.querySelector(".toc");
  if (toc && "IntersectionObserver" in window) {
    var links = {};
    toc.querySelectorAll('a[href^="#"]').forEach(function (a) {
      links[a.getAttribute("href").slice(1)] = a;
    });

    var setActive = function (id) {
      Object.keys(links).forEach(function (key) {
        if (key === id) {
          links[key].setAttribute("aria-current", "true");
        } else {
          links[key].removeAttribute("aria-current");
        }
      });
    };

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-25% 0px -65% 0px" }
    );

    var ids = Object.keys(links);
    ids.forEach(function (id) {
      var section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    // The last section is often too short to reach the reading band: mark it once the article end is visible.
    var lastSection = document.getElementById(ids[ids.length - 1]);
    if (lastSection && lastSection.parentNode) {
      var end = document.createElement("div");
      end.setAttribute("aria-hidden", "true");
      lastSection.parentNode.appendChild(end);
      new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) setActive(lastSection.id);
      }).observe(end);
    }
  }

  // Current year in the footer ---------------------------------------------------
  var year = String(new Date().getFullYear());
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = year;
  });
})();
