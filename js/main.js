(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    if (window.BAKE_BYTE_LINKS) {
      window.BAKE_BYTE_LINKS.setWhatsAppLinks(document);
    }

    var loadingScreen = document.querySelector("bake-loading-screen");
    if (loadingScreen) {
      window.requestAnimationFrame(function () {
        loadingScreen.classList.add("is-hidden");
        loadingScreen.setAttribute("aria-hidden", "true");
      });
    }

    var header = document.querySelector("bake-site-header");
    var menuButton = header ? header.querySelector(".menu-toggle") : null;
    var navigation = header ? header.querySelector(".primary-navigation") : null;
    var closeButton = header ? header.querySelector(".menu-close") : null;
    var backToTop = document.querySelector(".back-to-top");

    function closeNavigation(restoreFocus) {
      if (!menuButton || !navigation) return;
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
      navigation.setAttribute("aria-hidden", window.innerWidth >= 1024 ? "false" : "true");
      navigation.classList.remove("is-open");
      document.body.classList.remove("menu-open");
      if (restoreFocus) menuButton.focus();
    }

    function syncNavigationMode() {
      if (!menuButton || !navigation) return;
      if (window.innerWidth >= 1024) {
        navigation.setAttribute("aria-hidden", "false");
        menuButton.setAttribute("aria-expanded", "false");
      } else if (menuButton.getAttribute("aria-expanded") !== "true") {
        navigation.setAttribute("aria-hidden", "true");
      }
    }

    syncNavigationMode();

    if (menuButton && navigation) {
      menuButton.addEventListener("click", function () {
        var isOpen = menuButton.getAttribute("aria-expanded") === "true";
        if (isOpen) {
          closeNavigation(false);
          return;
        }
        menuButton.setAttribute("aria-expanded", "true");
        menuButton.setAttribute("aria-label", "Close navigation");
        navigation.setAttribute("aria-hidden", "false");
        navigation.classList.add("is-open");
        document.body.classList.add("menu-open");
        var headerShell = header.querySelector(".site-header");
        if (headerShell) {
          navigation.style.top = Math.ceil(headerShell.getBoundingClientRect().bottom) + "px";
        }
        if (closeButton) closeButton.focus();
      });

      if (closeButton) {
        closeButton.addEventListener("click", function () {
          closeNavigation(true);
        });
      }

      navigation.addEventListener("click", function (event) {
        if (event.target.closest("a")) closeNavigation(false);
        if (event.target === navigation) closeNavigation(false);
      });

      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
          closeNavigation(true);
          return;
        }
        if (event.key === "Tab" && menuButton.getAttribute("aria-expanded") === "true") {
          var focusableItems = Array.from(navigation.querySelectorAll('a[href], button:not([disabled])'));
          var firstItem = focusableItems[0];
          var lastItem = focusableItems[focusableItems.length - 1];
          if (event.shiftKey && document.activeElement === firstItem) {
            event.preventDefault();
            lastItem.focus();
          } else if (!event.shiftKey && document.activeElement === lastItem) {
            event.preventDefault();
            firstItem.focus();
          }
        }
      });

      window.addEventListener("resize", function () {
        if (window.innerWidth >= 1024) closeNavigation(false);
        syncNavigationMode();
      });
    }

    function updateBackToTop() {
      if (!backToTop) return;
      backToTop.hidden = window.scrollY < 480;
    }

    updateBackToTop();
    window.addEventListener("scroll", updateBackToTop, { passive: true });

    if (backToTop) {
      backToTop.addEventListener("click", function () {
        var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
      });
    }
  });
})();
