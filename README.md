# Elite Ecology website

A static website: no build step, no database, no server code. Upload the files and it runs.

## What is inside

| File | Purpose |
| --- | --- |
| `index.html` | Homepage |
| `tree-surgery.html` | Tree surgery services (keeps the address `/tree-surgery`) |
| `contact-us.html` | Contact page with the enquiry form (keeps the address `/contact-us`) |
| `404.html` | Not found page |
| `assets/css/styles.css` | One stylesheet |
| `assets/js/site.js` | Menu, scroll reveals, office finder, enquiry form |
| `assets/fonts/` | Roundo and Author (Indian Type Foundry, via Fontshare, ITF Free Font License) |
| `assets/img/logo-elite-ecology.png` | The original company logo file, unchanged |
| `assets/img/` | Photographs from the company's existing website, resized for the web |
| `.htaccess` | Apache and cPanel: clean addresses, caching, 404 page |
| `netlify.toml`, `_headers` | Cache settings for Netlify and Cloudflare Pages |
| `sitemap.xml`, `robots.txt` | For search engines |

## Deploy

1. Extract this folder. Everything sits at the top level, next to `index.html`.
2. Upload all of it, including the hidden files (`.htaccess`, `.nojekyll`, `_headers`), to your hosting.
3. Point the domain at the hosting and load the site.

**cPanel**: open File Manager, go to `public_html`, upload the ZIP and click Extract.
**GitHub Pages**: upload the files to a repository, then Settings, Pages, choose the main branch. Add the domain under Custom domain.
**Netlify**: drag the folder onto app.netlify.com/drop, then Domain settings, Add custom domain.
**Cloudflare Pages**: Workers and Pages, Create, Direct Upload, then Custom domains.

## Before the site goes live

- **Enquiry form**: the form opens the visitor's own email app with the message addressed to admin@eliteecology.co.uk.
  Nothing is stored on the website. To capture enquiries without an email app, connect the form to a
  form service such as Formspree, Netlify Forms or Web3Forms and replace the submit handler at the end
  of `assets/js/site.js`.
- **Other pages**: the uploaded copy of the existing website contained only the tree surgery page.
  The other service pages it links to (bat surveys, flood risk assessments and so on) are not included.
  Re-create them from your content, or add them here, before removing the old site.
- **Search engines**: the Google Search Console and Bing verification codes from the existing site are kept.
  Submit `https://www.eliteecology.co.uk/sitemap.xml` after the domain is connected.
- **Copyright year**: shown as 2026.

## Editing

Text and images sit in the HTML files. Colours, type sizes and spacing are variables at the top of
`assets/css/styles.css`. Photographs are WebP with a JPEG fallback.
