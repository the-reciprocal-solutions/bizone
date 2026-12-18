# Website check

`site-check.html` is an automated browser test of the whole site: SEO tags, structured data, robots.txt and sitemap, every section and link, pricing figures and the cost slider, every pop-up button, form validation, sending (with a fake connection, so no real enquiry is sent), the auto pop-up, the legal pages, and five screen sizes.

How to run it:

1. `npm run build`
2. `npm run preview`
3. Open http://localhost:4173/site-check.html and wait for "TOTAL: … passed, 0 failed".

The preview server serves this file directly from `tests/` (see `siteCheckPlugin` in `vite.plugins.js`); it is never copied into `dist/`, so it is never deployed.
