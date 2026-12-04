# BizOne Landing Page Requirements (thebizone.com)

3 December 2026

## Overview

Build a single landing page at **thebizone.com** that introduces BizOne, an all-in-one business platform for SMEs, and turns visitors into enquiries. The page has three jobs: explain the modules, sell free migration from any existing system, and capture a short enquiry.

- **Product:** BizOne — One platform for everything. A product by The Reciprocal Solutions.
- **Primary action:** submit the enquiry form (book a demo or consultation).
- **Secondary action:** call or WhatsApp the sales team.
- **Pages in scope:** the landing page and a Terms & Conditions page. A Privacy Policy page is recommended (see open items).
- **Success measure:** enquiry form submissions per week and form completion rate. Target numbers to be set by the business.

## Audience and positioning

BizOne is sold to small and medium businesses that run on Tally, Excel, paper registers or several disconnected apps. Every message on the page speaks to the owner or manager of such a business.

| Item | Requirement |
| --- | --- |
| Primary audience | SME owners and managers: traders, distributors, wholesalers, retailers, manufacturers, service firms |
| Secondary audience | Accountants, HR and operations heads who will use the system daily |
| Core message | One platform for everything: finance, accounting, HR, payroll, operations and business management in one place |
| Main USP | We migrate your existing data from any platform to BizOne, and our team handles it |
| Commercial model | Subscription based. Say "subscription" or "plans for growing businesses"; show no prices, amounts or discounts anywhere |
| Tone | Clear, confident, plain English. Short sentences, no jargon, no hype |
| Ownership line | "A product by The Reciprocal Solutions" in the header or hero and in the footer |

## Page structure

The landing page is one scrolling page with sticky navigation; sections run in this order.

1. **Header (sticky):** BizOne logo, menu links (Modules, Migration, Why BizOne, Contact), "Book a Demo" button.
2. **Hero:** headline "One platform for everything", sub-line "Finance, accounting, HR, payroll, CRM, inventory and operations for growing SMEs", primary button "Book a Free Demo", secondary button "Talk to us", product screenshot or dashboard mock-up, line "A product by The Reciprocal Solutions".
3. **Problem strip:** 3 to 4 short pain points (data in Tally, Excel and registers; double entry; no follow-up on dues; data stuck on one computer).
4. **Modules overview:** a grid of all module cards (next section), each with an icon, name and one line.
5. **Module detail:** 3 to 4 alternating image-and-text rows for the headline modules (Finance & Accounting, HRM & Payroll, CRM & Sales, Inventory & Purchase).
6. **Migration USP:** "Move from any platform to BizOne, we handle it" with a 4-step process graphic.
7. **Why BizOne:** 4 to 6 benefit tiles (one platform, SME focused, subscription based, migration support, customisation, local support).
8. **Who it is for:** industry chips (trading, distribution, retail, manufacturing, services).
9. **Enquiry form:** minimal form with a short reassurance line.
10. **FAQ:** 5 to 6 questions, including migration, subscription and support.
11. **Footer:** logo, "A product by The Reciprocal Solutions", contact details, links to Terms & Conditions and Privacy Policy, copyright line.

## Product modules

Every module below gets a card in the Modules grid: icon, name, one-line benefit and 3 key points. Wording is a draft; the product team confirms each feature list before launch.

| Module | One-line benefit | Key points on the card |
| --- | --- | --- |
| Business Operations | Run daily operations from one dashboard | Tasks and workflows; branch and team view; real-time business overview |
| Finance | See where every rupee goes | Income and expenses; cash and bank; financial reports |
| Accounting | Keep clean books without double entry | Ledgers and vouchers; GST-ready invoices; day book and statements |
| HRM | Manage your people in one place | Employee records; roles and departments; leave management |
| Attendance + Payroll | Pay staff right, on time | Attendance tracking; salary processing; payslips |
| CRM | Win and keep more customers | Leads and enquiries; follow-ups and reminders; customer history |
| Client Management | All your clients, one record each | Client profiles; transaction history; contacts and notes |
| Credit Management | Track every due and collect on time | Credit limits; outstanding dues; payment follow-up |
| Vendor Management | Manage suppliers and what you owe | Vendor profiles; payables; purchase history |
| Purchase | Control buying from order to bill | Purchase orders; bills and receipts; approvals |
| Inventory | Know your stock in real time | Stock levels; items and categories; low-stock alerts |
| Document Management | Keep every business document safe and searchable | Upload and organise; link documents to records; access control |

**Display rules**

- Grid: 4 columns on desktop, 2 on tablet, 1 on mobile.
- Each card has an icon in brand blue, the module name, the one-liner and the 3 points.
- Card hover: slight lift and a "Learn more" link that scrolls to the matching detail row or opens a short modal.
- Section heading: "Everything your business needs, in one platform".

## Migration USP

Migration is the main reason to choose BizOne, so it gets its own full-width section right after the modules. Headline: **"Switch from any platform. We move your data for you."**

**Supported sources (shown as logo-free chips):** Tally, Excel and spreadsheets, paper registers and bills, other accounting or ERP software, any other platform.

**4-step process graphic (horizontal on desktop, vertical on mobile):**

1. **Study** — our team reviews your existing data.
2. **Clean** — we fix negative stock, duplicate items and mismatched balances.
3. **Set up** — one clean cutoff date, GST settings and opening balances carried across.
4. **Go live** — receipts matched to invoices; you start on BizOne with your history intact.

**Supporting lines under the graphic:**

- "Migration and integration handled by our team."
- "Any other migration difficulty, or need it customised for your business? We're here to help."
- Button: "Plan my migration" (scrolls to the enquiry form with Current system pre-filled if chosen).

**Content rule:** describe migration as a service the team provides. Do not state any cost or price for it on the page; whether to mention "no extra cost" is an open item.

## Enquiry form

Keep the form to 6 fields so it takes under 30 seconds. Heading: "Book a free demo"; reassurance line: "Our team will call you within one working day."

| Field | Type | Required | Validation |
| --- | --- | --- | --- |
| Full name | Text | Yes | 2 to 60 characters |
| Mobile number | Phone (+91 default) | Yes | 10-digit Indian mobile; other country codes allowed |
| Email | Email | Yes | Valid email format |
| Company name | Text | Yes | 2 to 80 characters |
| Current system | Dropdown | No | Tally, Excel, Paper registers, Other software, None |
| Message | Text area | No | Up to 500 characters; placeholder "Tell us what you need" |

**Below the fields:** consent checkbox "I agree to the Terms & Conditions and to be contacted by BizOne" (required, links to the T&C page), then the button "Request a Demo".

**On submit:**

- Show an inline success message: "Thank you. Our team will contact you shortly."
- Send the enquiry to the sales email inbox and store it in the CRM or a database. The destination email and CRM are open items.
- Send the visitor an auto-acknowledgement email.
- Block spam with a honeypot field or invisible CAPTCHA; rate-limit repeat submissions.
- Record the traffic source (UTM parameters) with each enquiry.

**Errors:** show the message under the field in plain words, keep what the visitor typed, and never clear the form on an error.

## Terms & Conditions page

The Terms & Conditions page lives at **thebizone.com/terms**, linked from the footer and the form's consent checkbox. The final legal text must be written or approved by The Reciprocal Solutions' legal adviser; the developer builds the page with these headings as placeholders.

1. Introduction and acceptance of terms
2. About BizOne and The Reciprocal Solutions
3. Subscription: plans, billing cycle, renewal and cancellation (no prices on this page)
4. Free trial or demo, if offered
5. Data migration and onboarding services
6. Customer data: ownership, security and backups
7. Acceptable use
8. Service availability and support
9. Intellectual property
10. Limitation of liability
11. Termination and data export on exit
12. Changes to these terms
13. Governing law and jurisdiction (India)
14. Contact details

**Page layout:** plain readable page, max width about 800 px, "Last updated" date at the top, a table of contents with jump links, same header and footer as the landing page.

## Design and theme

Follow the presentation-style theme of the existing HRMS product: clean full-width sections, one idea per section, large headings, generous white space, and product screens shown like slides. The designer should collect the HRMS theme files (colours, fonts, components) before starting.

| Element | Specification |
| --- | --- |
| Logo | BizOne "Growth 1" mark (rising bars forming a "1" on a gold base) with the "BizOne" wordmark; "Biz" in white or navy, "One" in light blue |
| Primary colour | Navy #0A1330 (hero, header, footer backgrounds) |
| Accent blues | #2F6BFF, #3D8BFF, #5FC8F5 (buttons, icons, highlights) |
| Highlight | Gold #F5B841 (badges, the migration USP, key numbers) |
| Light background | #F5F7FB for alternate sections; white cards |
| Headings font | Archivo 800 (matches the wordmark) or the HRMS heading font if different |
| Body font | Inter 400/500, 16 px base, 1.6 line height |
| Buttons | Rounded (8 to 12 px radius); primary = blue fill, white text; secondary = outline |
| Icons | One consistent line-icon set for all 12 modules |
| Imagery | Real product screenshots in device frames; no stock photos of handshakes |
| Motion | Subtle fade-up on scroll, card hover lift; nothing that delays reading |

**Responsive:** design for 1440, 1024, 768 and 390 px widths. On mobile the header collapses to a menu icon and a sticky "Book a Demo" bar appears at the bottom.

## Technical, SEO and accessibility

The page must load fast on Indian mobile networks and be easy to find on Google.

| Area | Requirement |
| --- | --- |
| Domain | thebizone.com with HTTPS; www redirects to the root (or the reverse, one choice) |
| Performance | Largest Contentful Paint under 2.5 s on 4G; images in WebP, lazy-loaded below the fold |
| SEO basics | Title "BizOne — One Platform for Everything / All-in-One SME Business Software"; meta description; one H1; clean headings; alt text on all images |
| SEO technical | sitemap.xml, robots.txt, canonical tags, Open Graph and Twitter cards with the BizOne logo, Organization schema |
| Analytics | Google Analytics 4 and Search Console; events for form submit, demo button clicks, phone and WhatsApp clicks |
| Accessibility | WCAG 2.1 AA: 4.5:1 text contrast, keyboard navigation, visible focus states, labelled form fields |
| Browsers | Latest Chrome, Edge, Safari and Firefox; Android Chrome and iOS Safari |
| Contact shortcuts | Click-to-call and a WhatsApp chat button; numbers are an open item |
| Content editing | Marketing can update text and images without a developer (CMS or simple admin) |
| Security | Form submissions over HTTPS, server-side validation, spam protection, no personal data in URLs |
| Legal | Cookie notice if analytics cookies are used; links to Terms & Conditions and Privacy Policy in the footer |

## Content rules, acceptance and open items

**Content rules**

- No prices, amounts, discounts or "starting at" figures anywhere on the site.
- Describe the model as subscription based, for example "Flexible subscription plans for growing businesses".
- Keep every message SME focused: owners, small teams, growing businesses.
- List only features the product team has confirmed; nothing marked "coming soon" unless approved.
- No client names, logos or testimonials without written permission.

**Acceptance criteria**

- [ ] All 11 page sections built in the order above, responsive at 1440, 1024, 768 and 390 px
- [ ] All 12 module cards present with approved wording
- [ ] Migration USP section with the 4-step graphic and "Plan my migration" button
- [ ] Enquiry form validates, submits, sends the email and the auto-reply, and stores the lead
- [ ] Terms & Conditions page live and linked from the footer and the form
- [ ] No price shown anywhere (manual check of every page)
- [ ] Lighthouse scores of 90+ for Performance, Accessibility and SEO on mobile
- [ ] GA4 events firing for form submit and contact clicks

**Open items**

- [ ] Sales email inbox and CRM that receive the enquiries
- [ ] Phone and WhatsApp numbers for the page
- [ ] HRMS theme files (colours, fonts, components) to match
- [ ] Product screenshots for each module
- [ ] Confirmed feature list per module
- [ ] Whether the page may say migration is at "no extra cost"
- [ ] Legal text for Terms & Conditions and a Privacy Policy page
- [ ] Hosting and CMS choice
