# Website check

`site-check.html` is an automated browser test of the whole site: SEO tags, structured data, robots.txt and sitemap, every section and link, pricing figures and the cost slider, every pop-up button, form validation, sending (with a fake connection, so no real enquiry is sent), the auto pop-up, the legal pages, and five screen sizes.

How to run it:

1. `npm run build`
2. Copy `tests/site-check.html` into `dist/`
3. `npm run preview`, then open http://localhost:4173/site-check.html and wait for "TOTAL: … passed, … failed".
4. Delete `dist/site-check.html` before deploying.
