(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var categories = window.BAKE_BYTE_MENU ? window.BAKE_BYTE_MENU.categories : [];
    var nav = document.getElementById("menu-category-links");
    var list = document.getElementById("menu-category-list");
    if (!nav || !list || !categories.length) return;

    var navFragment = document.createDocumentFragment();
    var sectionFragment = document.createDocumentFragment();

    categories.forEach(function (category, index) {
      var link = document.createElement("a");
      link.className = "menu-category-nav__link";
      link.href = "#category-" + category.id;
      link.textContent = category.name;
      link.setAttribute("aria-label", "Jump to " + category.name);
      navFragment.appendChild(link);

      var section = document.createElement("section");
      section.className = "menu-category";
      section.id = "category-" + category.id;
      section.setAttribute("aria-labelledby", "heading-" + category.id);

      var heading = document.createElement("div");
      heading.className = "menu-category__heading";

      var indexLabel = document.createElement("p");
      indexLabel.className = "eyebrow";
      indexLabel.textContent = "Category " + String(index + 1).padStart(2, "0");

      var title = document.createElement("h2");
      title.id = "heading-" + category.id;
      title.textContent = category.name;

      var intro = document.createElement("p");
      intro.className = "menu-category__intro";
      intro.textContent = "Product names and descriptions for this category have not been supplied.";

      heading.append(indexLabel, title, intro);

      var placeholder = document.createElement("article");
      placeholder.className = "menu-placeholder-card";

      var figure = document.createElement("figure");
      figure.className = "menu-placeholder-card__media";

      var image = document.createElement("img");
      image.src = "assets/images/placeholders/photo-placeholder.svg";
      image.alt = category.name + " category image placeholder. No approved product photo supplied.";
      image.loading = "lazy";
      image.width = 800;
      image.height = 960;

      var caption = document.createElement("figcaption");
      caption.className = "placeholder-label";
      caption.textContent = "Category image placeholder";
      figure.append(image, caption);

      var copy = document.createElement("div");
      copy.className = "menu-placeholder-card__copy";

      var categoryLabel = document.createElement("p");
      categoryLabel.className = "product-card__eyebrow";
      categoryLabel.textContent = category.name;

      var note = document.createElement("p");
      note.textContent = "Approved menu details will appear here when provided.";

      copy.append(categoryLabel, note);
      placeholder.append(figure, copy);
      section.append(heading, placeholder);
      sectionFragment.appendChild(section);
    });

    nav.appendChild(navFragment);
    list.appendChild(sectionFragment);

    function updateStickyOffset() {
      var siteHeader = document.querySelector("bake-site-header .site-header");
      var headerHeight = siteHeader ? siteHeader.getBoundingClientRect().height : 0;
      document.documentElement.style.setProperty("--site-header-height", Math.ceil(headerHeight) + "px");
    }

    updateStickyOffset();
    window.addEventListener("resize", updateStickyOffset, { passive: true });
    window.addEventListener("load", updateStickyOffset, { once: true });

    if ("IntersectionObserver" in window) {
      var links = Array.from(nav.querySelectorAll("a"));
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          links.forEach(function (item) {
            if (item.hash === "#" + entry.target.id) {
              item.setAttribute("aria-current", "location");
              item.scrollIntoView({ block: "nearest", inline: "nearest" });
            } else {
              item.removeAttribute("aria-current");
            }
          });
        });
      }, { rootMargin: "-28% 0px -62% 0px", threshold: 0 });

      categories.forEach(function (category) {
        var section = document.getElementById("category-" + category.id);
        if (section) observer.observe(section);
      });
    }
  });
})();
