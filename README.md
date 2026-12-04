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
| `public/` | Files copied as-is into the website (favicon) |
| `index.html` | Page title, Google search / WhatsApp link-preview text, fonts |
| `google-apps-script/` | The Google Sheet script (`Code.gs`) that saves enquiries and sends alert emails, plus `SETUP.md` |
| `assets/brand/` | BizOne logo files (PNG + SVG) and brand colours |
| `docs/requirements/` | The original landing-page brief (.docx / .md) and what has changed since |
| `docs/screenshots/` | Current screenshots of the site (desktop and mobile) |
| `.env.example` | The live Google Sheet link; copy it to `.env` before building |
| `package.json` | Project tools and the `dev` / `build` / `preview` commands |

**Ready-to-upload website:** each release on GitHub has a ZIP of the built site (`bizone-website.zip`). See **Releases** on the right of the repo page.

---

## Quick start

You need [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install          # first time only
cp .env.example .env # first time only (on Windows: copy .env.example .env)
npm run dev          # work on the site: http://localhost:5173
npm run build        # make the final website files in dist/
npm run preview      # check the final build: http://localhost:4173
```

---

## Going live on thebizone.com

### Option A: no coding (upload the ready website)

1. On this GitHub page, open **Releases** (right-hand side) → the latest release → download **`bizone-website.zip`**.
2. Unzip it. You will see `index.html`, `favicon.svg` and an `assets` folder.
3. Upload **these files** (not the folder around them) to the main folder of the thebizone.com hosting.
   On cPanel / Hostinger this folder is usually `public_html`.
4. Open thebizone.com and submit a test enquiry. Check that a row appears in the Google Sheet and that the alert email arrives.

### Option B: build it yourself (developers)

1. Run `npm install`, copy `.env.example` to `.env`, then run `npm run build`.
2. Upload **everything inside the `dist/` folder** to the web hosting for thebizone.com.
   Any static host works, for example cPanel / Hostinger file manager, Netlify, Vercel or Cloudflare Pages.
   - **Netlify / Vercel / Cloudflare Pages** settings: build command `npm run build`, output folder `dist`,
     and the environment variable `VITE_ENQUIRY_ENDPOINT` (see below).
3. Open thebizone.com and submit a test enquiry. Check that a row appears in the Google Sheet and that the alert email arrives.

The site uses relative paths (`base: "./"` in `vite.config.js`), so it works from the domain root or from a sub-folder.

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
| FAQs | `src/data/faq.js` |
| Form dropdown options | `src/data/form.js` |
| Terms & Privacy page headings | `src/data/legal.js` |
| Colours, fonts, corner radius, shadows | `src/styles/tokens.css` |
| Page title and Google/WhatsApp link preview text | `index.html` |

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
10. **Getting started**: 3 steps
11. **Tally to BizOne**: comparison, what we move, and a "Book my Tally switch call" button
12. **Book a free call**: the enquiry form and contact details
13. **FAQ**
14. **Closing call to action**
15. **Footer**: links, Reciprocal Ventures Private Ltd., Tally trademark note

The **enquiry pop-up** opens from any "Book a free call", "Plan my switch" or Tally button.
It also opens by itself once per visit: when the visitor has scrolled about halfway, or after 35 seconds.
On mobile, a fixed bottom bar offers **Call · WhatsApp · Book a free call**.

`#terms` and `#privacy-policy` show the legal pages. They have section headings only; **the final legal text must come from your legal adviser.**

---

## Folder structure

```
bizone-landing/
├─ index.html                  SEO meta + fonts (Fraunces, Plus Jakarta Sans, Archivo)
├─ vite.config.js
├─ package.json
├─ .env.example                Google Sheet web-app URL (copy to .env)
├─ public/favicon.svg          BizOne "Growth 1" mark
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

1. Edit the file (see **Editing the site** above). You can edit directly on GitHub: open the file and click the ✏️ pencil.
2. Rebuild: run `npm run build` and upload the new `dist/` contents.
   If the site is connected to Netlify, Vercel or Cloudflare Pages, it rebuilds by itself when you save on GitHub.
3. After `npm run dev`, check the change on http://localhost:5173.

## Before launch: checklist

- [ ] Confirm that the AI and WhatsApp features described on the page match the current product (`src/data/features.js`).
- [ ] Add the final Terms & Conditions and Privacy Policy text.
- [ ] Submit one test enquiry on the live site, then check the sheet row and the alert email.
- [ ] Delete test rows from the Google Sheet.

---

© Reciprocal Ventures Private Ltd. Tally is a trademark of its respective owner. BizOne is not affiliated with Tally Solutions.
