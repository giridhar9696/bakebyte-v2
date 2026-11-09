# BAKE BYTE

A static bakery showcase website built with HTML, CSS, and vanilla JavaScript.
There is no build step or application framework.

## Implementation status

The homepage, About Us, Our Menu, Customization, FAQ, and Contact Us pages are
implemented. Product, logo, address, map, and business-hours placeholders remain
until approved materials and details are supplied.

robots.txt allows crawling. sitemap.xml is prepared but does not list URLs
yet because the production site origin has not been provided. No canonical URL
or sitemap host is guessed.

## Project structure

- index.html — homepage
- css/ — design tokens, shared styles, responsive rules, and motion
- js/config.js — business contact details and shared copy
- js/components.js — reusable header, footer, and floating actions
- js/main.js — shared navigation and back-to-top behavior
- js/home.js — homepage image preview and reveal behavior
- js/menu-data.js and js/menu.js — menu categories and category navigation
- js/faq.js — FAQ accordion behavior
- assets/images/branding/ — logo placeholder
- assets/images/placeholders/ — clearly labelled image placeholder
- assets/images/products/ and assets/images/gallery/ — reserved for approved images

## Local preview

Run a static file server from this folder:

    python -m http.server 8000

Then open http://localhost:8000.

Replace placeholder assets only when approved BAKE BYTE logo and product
photographs are available. No prices, product names, address, or opening hours
are fabricated in the current homepage.
