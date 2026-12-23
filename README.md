# Kutaisi Stone Factory

The Georgian site is static. Open index.html to preview. Put the contents of this folder at the root of your existing GitHub Pages publishing branch, with index.html and CNAME at the top level. This package includes your existing CNAME. Keep the _source folder in the repository for future edits. The public canonical origin is https://www.qutstone.com/.

The editable templates are in _source. Edit catalog.mjs for the product names, measurements, image references, filters and FAQ. Edit business.json and the address and map entries in build.mjs and map.txt for business information. Update the sitemap date, FAQ phone text and llms.txt when the underlying facts change. Run `node _source/build.mjs` to regenerate HTML, legacy redirects and the sitemap. Edit style.css and site.js directly. No dependency installation is required.

Run `node --check site.js` and `python3 _source/verify.py .` after changes. Open the site on a phone and a desktop to verify the tap-to-call numbers, directions, filters, photo viewer and quote draft.

The email and mobile SMS buttons prepare a message for the customer's app. The customer reviews and sends it. No messages are stored on a server. Confirm the factory receives SMS at the primary mobile number before going public. The catalog deliberately omits price data without a unit. Enter only approved rates and units if prices are added later.

The cutting scene and the covers for tiles, stairs and pavers are AI-generated illustrations. Their WebP files start with cutting, tiles, stairs and pavers, with smaller copies. Product detail galleries open on pictures supplied with the original site. The illustrated examples are labeled in the detail viewer. Other photos, logos, business details and links came from the original site. The Noto Sans Georgian font notice is in fonts/OFL-notice.txt.
