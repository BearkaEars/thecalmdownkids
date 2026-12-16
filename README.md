# The Calm Down Kids website

Plain HTML, no build step. Each page is one folder with an index.html:
- index.html (home), averys-story/, whats-in-a-box/, for-kids/, for-grown-ups/, how-it-will-work/
- shared.css and shared.js hold the nav bar, phone menu and footer that every page uses. Edit those once.
- photos/ holds the photos of Avery on the home page (cropped, with location data removed).
- logo.png is the logo and the browser-tab icon.
- CNAME tells GitHub Pages which domain serves the site.

To edit: change the text in a page's index.html and save. Each page still carries its own copy of the
page styles, but the nav and footer HTML is repeated in each page too, so a new nav link has to be
added in all six pages.
