(function () {
  "use strict";

  var config = window.BAKE_BYTE_CONFIG || {
    name: "BAKE BYTE",
    whatsappNumber: "918008823037",
    instagramUrl: "https://www.instagram.com/bake.byte_ongole/"
  };

  function whatsappHref(message) {
    var defaultMessage = "Hello BAKE BYTE, I would like to ask about a custom bake.";
    return "https://wa.me/" + config.whatsappNumber + "?text=" + encodeURIComponent(message || defaultMessage);
  }

  function setWhatsAppLinks(root) {
    root.querySelectorAll("[data-whatsapp-link]").forEach(function (link) {
      link.href = whatsappHref(link.getAttribute("data-message"));
    });
  }

  window.BAKE_BYTE_LINKS = Object.freeze({
    setWhatsAppLinks: setWhatsAppLinks
  });

  class BakeLoadingScreen extends HTMLElement {
    connectedCallback() {
      if (this.firstElementChild) return;
      this.innerHTML = '<div class="loading-screen" role="status" aria-live="polite"><img src="assets/images/branding/logo-placeholder.svg" alt="" width="240" height="58"><span class="loading-screen__title">BAKE BYTE</span><span class="loading-screen__note">Preparing your page</span><span class="loading-screen__mark" aria-hidden="true"></span></div>';
    }
  }

  class BakeSiteHeader extends HTMLElement {
    connectedCallback() {
      var activePage = this.getAttribute("active") || "";
      var links = [
        ["home", "index.html", "Home"],
        ["about", "about.html", "About Us"],
        ["menu", "menu.html", "Our Menu"],
        ["customization", "customization.html", "Customization"],
        ["faq", "faq.html", "FAQ"],
        ["contact", "contact.html", "Contact Us"]
      ];
      var linkMarkup = links.map(function (item) {
        var current = item[0] === activePage ? ' aria-current="page"' : "";
        return '<a href="' + item[1] + '"' + current + ">" + item[2] + "</a>";
      }).join("");

      this.innerHTML = [
        '<header class="site-header">',
        '  <div class="announcement"><span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path></svg></span><p>All orders require at least 24 hours advance notice.</p><a class="announcement__link" href="contact.html">Plan ahead</a></div>',
        '  <div class="header-main">',
        '    <div class="header-main__row">',
        '      <a class="brand" href="index.html" aria-label="BAKE BYTE home"><img src="assets/images/branding/logo-placeholder.svg" alt="BAKE BYTE logo placeholder" width="300" height="72"></a>',
        '      <button class="menu-toggle" type="button" aria-label="Open navigation" aria-expanded="false" aria-controls="primary-navigation"><span class="menu-toggle__bars" aria-hidden="true"><span></span><span></span><span></span></span></button>',
        '    </div>',
        '    <nav class="primary-navigation" id="primary-navigation" aria-label="Main navigation" aria-hidden="true">',
        '      <button class="menu-close" type="button"><span aria-hidden="true">←</span> Close menu</button>',
        linkMarkup,
        '      <a class="nav-contact" data-whatsapp-link data-message="Hello BAKE BYTE, I would like to ask about a custom bake." target="_blank" rel="noopener noreferrer"><span class="icon icon--chat" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5 8 8 0 0 1-3.2-.7L4 20l1.7-4.2a7.5 7.5 0 1 1 14.3-4.3Z"></path><path d="M9 10h.01M12 10h.01M15 10h.01"></path></svg></span>Message on WhatsApp</a>',
        '    </nav>',
        '    <div class="desktop-contact"><a class="button button--primary" data-whatsapp-link data-message="Hello BAKE BYTE, I would like to ask about a custom bake." target="_blank" rel="noopener noreferrer"><span class="icon icon--chat" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5 8 8 0 0 1-3.2-.7L4 20l1.7-4.2a7.5 7.5 0 1 1 14.3-4.3Z"></path><path d="M9 10h.01M12 10h.01M15 10h.01"></path></svg></span>WhatsApp</a></div>',
        '  </div>',
        '</header>'
      ].join("");
      setWhatsAppLinks(this);
    }
  }

  class BakeSiteFooter extends HTMLElement {
    connectedCallback() {
      this.innerHTML = [
        '<footer class="site-footer">',
        '  <div class="site-footer__inner">',
        '    <div class="site-footer__brand"><a href="index.html" aria-label="BAKE BYTE home"><img src="assets/images/branding/logo-placeholder.svg" alt="BAKE BYTE logo placeholder" width="300" height="72"></a><p>Custom Bakes &amp; Treats for Every Occasion.</p></div>',
        '    <div><h2>Quick links</h2><ul><li><a href="index.html">Home</a></li><li><a href="about.html">About Us</a></li><li><a href="menu.html">Our Menu</a></li><li><a href="customization.html">Customization</a></li><li><a href="faq.html">FAQ</a></li><li><a href="contact.html">Contact Us</a></li></ul></div>',
        '    <div><h2>Get in touch</h2><ul><li><a data-whatsapp-link data-message="Hello BAKE BYTE, I would like to ask about a custom bake." target="_blank" rel="noopener noreferrer">WhatsApp · 8008823037</a></li><li><a href="' + config.instagramUrl + '" target="_blank" rel="noopener noreferrer">Instagram</a></li></ul></div>',
        '  </div>',
        '  <p class="site-footer__notice">Please place all orders at least 24 hours in advance. Prices and quantities are discussed directly with the owner.</p>',
        '</footer>'
      ].join("");
      setWhatsAppLinks(this);
    }
  }

  class BakeFloatingActions extends HTMLElement {
    connectedCallback() {
      this.innerHTML = [
        '<div class="floating-actions">',
        '  <button class="back-to-top" type="button" aria-label="Back to top" title="Back to top" hidden><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m6 14 6-6 6 6"></path><path d="M12 8v12"></path></svg></button>',
        '  <a class="floating-whatsapp" data-whatsapp-link data-message="Hello BAKE BYTE, I would like to ask about a custom bake." aria-label="Contact BAKE BYTE on WhatsApp" title="Contact BAKE BYTE on WhatsApp" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5 8 8 0 0 1-3.2-.7L4 20l1.7-4.2a7.5 7.5 0 1 1 14.3-4.3Z"></path><path d="M9 10h.01M12 10h.01M15 10h.01"></path></svg></a>',
        '</div>'
      ].join("");
      setWhatsAppLinks(this);
    }
  }

  customElements.define("bake-loading-screen", BakeLoadingScreen);
  customElements.define("bake-site-header", BakeSiteHeader);
  customElements.define("bake-site-footer", BakeSiteFooter);
  customElements.define("bake-floating-actions", BakeFloatingActions);
})();
