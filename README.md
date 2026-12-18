# BizOne Landing Page

The marketing website for **BizOne**, "One platform for everything", at **thebizone.com**.
BizOne is a product by **Reciprocal Ventures Private Ltd.**

The page is built for growing SMEs in Tamil Nadu and across India. Its goal is to get visitors to **book a free call**.
Every enquiry form saves to a Google Sheet and sends an email alert to the sales inbox.

Built with **React 18** and **Vite 5**. No backend server is needed: it is a static website.

| Desktop | Mobile |
|---|---|
| ![Desktop hero](docs/screenshots/desktop-hero.png) | ![Mobile hero](docs/screenshots/mobile-hero.png) |

More screenshots are in [`docs/screenshots/`](docs/screenshots).

---

## What's in this repository

| Folder / file | What it is |
|---|---|
| `src/` | The website source code (React) |
| `public/` | Files copied as-is into the website: favicon, share image (`og-image.png`), phone icon, `robots.txt`, `sitemap.xml`, and `googleed5dfadb8b3a3af3.html` (Google Search Console ownership check — **do not delete**) |
| `index.html` | Page title, Google search / WhatsApp link-preview text, fonts |
| `vite.plugins.js` | Build helpers: puts Google structured data and the current prices into `index.html`; serves the site check during preview |
| `tests/` | `site-check.html`: an automated browser check of the whole site |
| `google-apps-script/` | The Google Sheet script (`Code.gs`) that saves enquiries and sends alert emails, plus `SETUP.md` |
| `assets/brand/` | BizOne logo files (PNG + SVG) and brand colours |
| `docs/requirements/` | The original landing-page brief (.docx / .md) and what has changed since |
| `docs/screenshots/` | Current screenshots of the site (desktop and mobile) |
| `.env.example` | The live Google Sheet link; copy it to `.env` before building |
| `package.json` | Project tools and the `dev` / `build` / `preview` commands |

---

## Quick start

You need [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install          # first time only
cp .env.example .env # first time only (on Windows: copy .env.example .env)
npm run dev          # work on the site: http://localhost:5173
npm run build        # make the final website files in dist/
npm run preview      # check the final build: http://localhost:4173
                     # and run the automated check: http://localhost:4173/site-check.html
```

---

## Deploying (Vercel)

The live site **www.thebizone.com** is deployed by **Vercel** from the `main` branch of this repository.
`thebizone.com` redirects to `www.thebizone.com`.

**Vercel project settings** (already set; check them only if something breaks):

| Setting | Value |
|---|---|
| Framework preset | Vite |
| Build command | `npm run build` |
| Output directory | `dist` |
| Node.js version | 18 or newer |
| Environment variable | `VITE_ENQUIRY_ENDPOINT` = the URL in `.env.example` (Production **and** Preview) |

**How a change goes live:**

1. Make the change on a new branch and open a pull request into `main`.
2. Vercel builds a **preview** link for the pull request automatically (shown on the pull request).
3. Before merging, run the site check (below) and look at the preview.
4. Merge the pull request. Vercel deploys `main` to www.thebizone.com within a minute or two.
5. Open www.thebizone.com and check the change. To undo a bad deploy, open the Vercel project → **Deployments**, pick the previous one and choose **Promote to Production** (or revert the pull request on GitHub).

**Site check before every merge:**

```bash
npm run build
npm run preview
```

Open http://localhost:4173/site-check.html and wait for **TOTAL: … passed, 0 failed** (about a minute).
It checks SEO tags, every section and link, all prices and the cost slider, every pop-up button, form validation and sending, the auto pop-up, the legal pages, and five screen sizes.
Form sending is faked during the check, so **no real enquiry reaches the Google Sheet**. The check file is never deployed.
If you change wording or prices on purpose, update the expected values in `tests/site-check.html`.

**If the enquiry form stops saving to the sheet:** check that `VITE_ENQUIRY_ENDPOINT` is set in Vercel (Settings → Environment Variables), then redeploy.
Without it, the form still shows "Thank you" but nothing is saved.

### Other hosting (only if you move away from Vercel)

Run `npm install`, copy `.env.example` to `.env`, run `npm run build`, and upload **everything inside `dist/`** to the hosting (for example `public_html` on cPanel / Hostinger).
The site uses relative paths (`base: "./"` in `vite.config.js`), so it works from the domain root or a sub-folder.

---

## Enquiry forms → Google Sheet + email alert

Every form on the page (the "Book a free call" section and every pop-up) sends to a **Google Apps Script web app**:

- **The sheet:** each enquiry becomes a row in the **Enquiries** tab of the BizOne Google Sheet. The script creates the tab on first use.
- **The email:** an alert goes to **info@thereciprocalsolutions.com**.
- **The [Migration] tag:** enquiries about migration or Tally get **[Migration]** in the email subject and are marked in the sheet.
- **The Form column:** shows which form the lead came from: "Book a call section", "Popup: Book a free call", "Popup: Plan my switch", "Popup: Tally switch" or "Popup: Auto".

| Sheet columns |
|---|
| Received at · Name · Mobile / WhatsApp · Business name · Email · Current system · Best time to call · Message · Migration / Tally lead · Form · Consent · Source · Page · Status |

**Setting:** the web-app URL goes in `.env` as `VITE_ENQUIRY_ENDPOINT`. `.env.example` already holds the live URL, so copying it to `.env` is enough.

**Script source:** `google-apps-script/Code.gs`. Setup steps are in `google-apps-script/SETUP.md`.
To change the script, edit it in Apps Script and use **Deploy → Manage deployments → Edit → New version**. That keeps the same URL.
"New deployment" creates a new URL, which must then be put in `.env` before you rebuild.

**Testing:** forms cannot send from the claude.ai preview, because that sandbox blocks outside connections. The page then shows a "preview copy" note.
Test on `npm run preview` (localhost) or on the live site.

Spam protection: a hidden "honeypot" field silently drops bot submissions.

---

## Editing the site

| To change… | Edit this file |
|---|---|
| Company name, phone, WhatsApp, email, menu, button labels, pop-up titles | `src/data/site.js` |
| Hero dashboard businesses (rotating SME examples) and sample figures | `src/data/dashboard.js` |
| The 12 modules | `src/data/modules.js` |
| Problems, WhatsApp alerts, AI features | `src/data/features.js` |
| Migration, onboarding & training, Tally section | `src/data/migration.js` |
| Why BizOne, audience, getting-started steps | `src/data/why.js` |
| **Prices** (all plans, AMC) | `src/data/pricing.js` — the **only** place prices are set; the Pricing section, slider, FAQ answer, Google data and page description all update from it |
| FAQs | `src/data/faq.js` |
| Form dropdown options | `src/data/form.js` |
| Terms & Conditions and Privacy Policy text | `src/data/legal.js` |
| Colours, fonts, corner radius, shadows | `src/styles/tokens.css` |
| Page title and Google/WhatsApp link preview text | `index.html` |
| Website address used for Google (`https://www.thebizone.com/`) | `index.html`, `vite.plugins.js`, `public/robots.txt`, `public/sitemap.xml` |

All wording lives in `src/data/`. Sections only display it, so text changes never touch the layout code.

**Current contact settings** (`src/data/site.js`):
- **Calls:** +91 97915 97993
- **WhatsApp:** +91 82203 81302
- **Email:** info@thereciprocalsolutions.com
- **Website link:** thereciprocalsolutions.com

---

## Page sections (in order)

1. **Header**: logo, menu, "Book a free call"
2. **Hero**: headline, "Still on Tally or Excel?" strip, and a live owner dashboard that rotates through SME types (textiles, trading, retail, distribution, manufacturing, supermarket, auto spares)
3. **Done-for-you switch**: we move your data, set it up and train your staff
4. **Problems**: the everyday struggle with Tally, Excel and registers
5. **12 Modules**
6. **WhatsApp alerts & reports**: with a phone mock-up
7. **BizOne AI**: an interactive question-and-answer demo, plus 6 features
8. **Migration, onboarding & full staff training**
9. **Why BizOne + who it's for**
10. **Pricing**: Monthly, Half-yearly, Yearly and Lifetime plans (per user, GST included), savings, a 1–10 year cost slider, and a "Choose plan" button that opens the pop-up with the plan filled in
11. **Getting started**: 3 steps
12. **Tally to BizOne**: comparison, what we move, and a "Book my Tally switch call" button
13. **Book a free call**: the enquiry form and contact details
14. **FAQ**
15. **Closing call to action**
16. **Footer**: links, Reciprocal Ventures Private Ltd., Tally trademark note

The **enquiry pop-up** opens from any "Book a free call", "Plan my switch", Tally or "Choose plan" button.
It also opens by itself once per visit: when the visitor has scrolled about halfway, or after 35 seconds.
On mobile, a fixed bottom bar offers **Call · WhatsApp · Book a free call**.

`#terms` and `#privacy-policy` show the full Terms & Conditions and Privacy Policy (19 sections each). **Have them reviewed by your legal adviser.**

---

## Folder structure

```
bizone-landing/
├─ index.html                  SEO meta + fonts (Fraunces, Plus Jakarta Sans, Archivo)
├─ vite.config.js
├─ vite.plugins.js             structured data + prices into index.html; site check in preview
├─ package.json
├─ .env.example                Google Sheet web-app URL (copy to .env)
├─ public/                     favicon, og-image.png (share image), apple-touch-icon.png, robots.txt, sitemap.xml
├─ tests/site-check.html       automated browser check of the whole site
├─ assets/brand/               logo files (PNG, SVG) + brand colours
├─ docs/
│  ├─ requirements/            original brief (.docx/.md) + what changed since
│  └─ screenshots/             current desktop and mobile screenshots
├─ google-apps-script/
│  ├─ Code.gs                  saves enquiries to the sheet + sends the alert email
│  └─ SETUP.md                 step-by-step Google setup
└─ src/
   ├─ main.jsx                 entry (global styles load first)
   ├─ App.jsx                  section order, pop-up wiring, legal-page routing
   ├─ styles/                  tokens.css (theme) and base.css (shared styles)
   ├─ data/                    all page wording, one file per topic
   ├─ components/
   │  ├─ ui/                   Icon, Logo, SectionHead
   │  ├─ layout/               Header, Footer, FloatingActions (+ mobile bottom bar)
   │  └─ enquiry/              EnquiryForm, EnquiryModal (pop-up)
   ├─ sections/                one folder per page section, each with its .jsx and .css
   ├─ hooks/                   useEnquiryPopup, useReveal, useCountUp, useCycle, useHashRoute
   ├─ services/enquiry.js      sends forms to the Google Sheet
   └─ utils/                   validation.js, format.js (₹ Indian number format)
```

---

## Updating the site later

1. Edit the file (see **Editing the site** above) on a new branch.
2. Run `npm run dev` and check the change on http://localhost:5173.
3. Open a pull request, run the site check, then merge. Vercel deploys it (see **Deploying**).

## Checklist

- [ ] Have a legal adviser review the Terms & Conditions and Privacy Policy (`src/data/legal.js`).
- [ ] Confirm that the AI and WhatsApp features described on the page match the current product (`src/data/features.js`).
- [ ] Google Search Console: add `https://www.thebizone.com/` (URL prefix) and submit `sitemap.xml`.
- [ ] After any change to the form or the Google script, submit one test enquiry on the live site, check the sheet row and alert email, then delete the test row.

---

© Reciprocal Ventures Private Ltd. Tally is a trademark of its respective owner. BizOne is not affiliated with Tally Solutions.
