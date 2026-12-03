(function () {
  "use strict";

  var header = document.getElementById("ninebotdash_header");
  var menuToggle = document.querySelector(".ninebotdash_menu-toggle");
  var nav = document.getElementById("ninebotdash_nav");
  var backTop = document.querySelector(".ninebotdash_back-top");
  var filterButtons = document.querySelectorAll("[data-theme-filter]");
  var themeCards = document.querySelectorAll("[data-theme-category]");
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function updatePageState() {
    var hasScrolled = window.scrollY > 12;
    if (header) {
      header.classList.toggle("is-scrolled", hasScrolled);
    }
    if (backTop) {
      backTop.classList.toggle("is-visible", window.scrollY > 580);
    }
  }

  function closeMenu() {
    if (!menuToggle || !nav) {
      return;
    }
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "打开导航菜单");
    nav.classList.remove("is-open");
    document.body.classList.remove("ninebotdash_menu-open");
  }

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", function () {
      var willOpen = menuToggle.getAttribute("aria-expanded") !== "true";
      menuToggle.setAttribute("aria-expanded", String(willOpen));
      menuToggle.setAttribute("aria-label", willOpen ? "关闭导航菜单" : "打开导航菜单");
      nav.classList.toggle("is-open", willOpen);
      document.body.classList.toggle("ninebotdash_menu-open", willOpen);
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeMenu();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 900) {
        closeMenu();
      }
    });
  }

  if (backTop) {
    backTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    });
  }

  window.addEventListener("scroll", updatePageState, { passive: true });
  updatePageState();

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var selectedFilter = button.getAttribute("data-theme-filter");

      filterButtons.forEach(function (item) {
        var isActive = item === button;
        item.classList.toggle("is-active", isActive);
        item.setAttribute("aria-pressed", String(isActive));
      });

      themeCards.forEach(function (card) {
        var categories = (card.getAttribute("data-theme-category") || "").split(" ");
        var shouldShow = selectedFilter === "all" || categories.indexOf(selectedFilter) !== -1;
        card.classList.toggle("is-hidden", !shouldShow);
      });
    });
  });

  document.querySelectorAll(".ninebotdash_accordion details").forEach(function (item) {
    item.addEventListener("toggle", function () {
      if (!item.open) {
        return;
      }
      document.querySelectorAll(".ninebotdash_accordion details").forEach(function (otherItem) {
        if (otherItem !== item) {
          otherItem.open = false;
        }
      });
    });
  });

  var revealItems = document.querySelectorAll(".ninebotdash_reveal");
  if (!reducedMotion && "IntersectionObserver" in window) {
    revealItems.forEach(function (item) {
      item.classList.add("is-pending");
    });

    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) {
            return;
          }
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );

    revealItems.forEach(function (item) {
      revealObserver.observe(item);
    });
  } else {
    revealItems.forEach(function (item) {
      item.classList.add("is-visible");
    });
  }
})();
