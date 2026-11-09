(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var lightbox = document.getElementById("image-lightbox");
    var lightboxImage = lightbox ? lightbox.querySelector("img") : null;
    var caption = lightbox ? lightbox.querySelector(".image-lightbox__caption") : null;
    var closeButton = lightbox ? lightbox.querySelector(".image-lightbox__close") : null;

    document.querySelectorAll(".js-image-preview").forEach(function (button) {
      button.addEventListener("click", function () {
        var sourceImage = button.querySelector("img");
        if (!lightbox || !sourceImage || typeof lightbox.showModal !== "function") return;
        lightboxImage.src = sourceImage.currentSrc || sourceImage.src;
        lightboxImage.alt = sourceImage.alt;
        caption.textContent = button.querySelector(".placeholder-label")?.textContent || sourceImage.alt;
        lightbox.showModal();
        closeButton.focus();
      });
    });

    if (lightbox && closeButton) {
      closeButton.addEventListener("click", function () {
        lightbox.close();
      });
      lightbox.addEventListener("click", function (event) {
        if (event.target === lightbox) lightbox.close();
      });
      lightbox.addEventListener("close", function () {
        lightboxImage.removeAttribute("src");
      });
    }

    var revealItems = document.querySelectorAll("main > section:not(.hero)");
    if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });
      revealItems.forEach(function (section) {
        section.classList.add("js-reveal");
        observer.observe(section);
      });
    }
  });
})();
