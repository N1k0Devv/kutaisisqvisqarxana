# Kutaisi Stone Factory

The Georgian site is static. To publish it, put the contents of this folder at the root of your existing GitHub Pages branch, with index.html and CNAME at the top level. Keep the _source folder in the repository for future edits. The public address is https://www.qutstone.com/.

To preview it on your computer, run `python3 -m http.server` in this folder and open http://localhost:8000. Opening index.html directly also shows the pages, but the home link will not work.

## Facts to fill in

Open _source/facts.mjs. It has empty places for prices, the usual lead time, delivery, the colours of Kursebi stone and a GoatCounter code for counting calls. Anything left empty stays off the site. Prices also go into the product data that Google reads. Enter only approved prices, and check the unit next to each one.

## Photos

Save your own photos as WebP, about 1600 pixels wide, in the images folder: memorial-1.webp, memorial-2.webp and so on for gravestones, granite-steps-1.webp for steps, and the same for any other product page name. They go first on that product's page and card. Once there is a memorial photo, the gravestone page stops showing the plain slabs.

## Other edits

The templates are in _source. Edit catalog.mjs for product names, texts, measurements, photos and the home page questions. Edit business.json for the phone, email, address and opening hours, and build.mjs and map.txt for the short address and the map. Edit style.css and site.js directly.

After any change, run:

    node _source/build.mjs
    node --check site.js
    python3 _source/verify.py .

The first command rebuilds the HTML, the sitemap, llms.txt and the redirects. A page gets a new sitemap date only when it has changed. No dependency installation is required. Then open the site on a phone and a desktop to check the call buttons, directions, filters, photo viewer and price request.

The email and SMS buttons prepare a message for the customer's app. The customer reviews and sends it. No messages are stored on a server.

## Images

The AI-generated illustrations start with cutting, tiles, stairs and pavers. No page uses them now. They are kept in case you want them back. Other photos, logos, business details and links came from the original site. The Noto Sans Georgian font notice is in fonts/OFL-notice.txt.
