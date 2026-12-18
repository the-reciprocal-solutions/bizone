// Builds the Google structured data (JSON-LD) from the site's own data files,
// so prices, FAQ answers and contact details in search results always match the page.
import { FAQS } from "./src/data/faq.js";
import { PLANS } from "./src/data/pricing.js";
import { COMPANY, CONTACT } from "./src/data/site.js";

const SITE = "https://www.thebizone.com/";

export function structuredData() {
  const org = {
    "@type": "Organization",
    "@id": SITE + "#organization",
    name: COMPANY.legalName,
    url: COMPANY.url,
    email: CONTACT.email,
    contactPoint: [
      { "@type": "ContactPoint", telephone: CONTACT.phoneRaw, contactType: "sales", areaServed: "IN", availableLanguage: ["English", "Tamil"] },
      { "@type": "ContactPoint", telephone: CONTACT.whatsappRaw, contactType: "customer support", areaServed: "IN" },
    ],
    brand: { "@type": "Brand", name: "BizOne", logo: SITE + "apple-touch-icon.png" },
  };
  const website = { "@type": "WebSite", "@id": SITE + "#website", url: SITE, name: "BizOne", publisher: { "@id": SITE + "#organization" }, inLanguage: "en-IN" };
  const app = {
    "@type": "SoftwareApplication",
    name: "BizOne",
    url: SITE,
    image: SITE + "og-image.png",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web, Android, iOS",
    description: "All-in-one business management platform for SMEs: billing, GST accounting, finance, inventory, purchase, vendors, CRM, credit, HR, attendance, payroll and documents, with WhatsApp alerts and AI insights.",
    publisher: { "@id": SITE + "#organization" },
    offers: PLANS.map((p) => ({
      "@type": "Offer",
      name: `${p.name} plan (per user)`,
      price: String(p.price),
      priceCurrency: "INR",
      description: `${p.note}. ${p.breakdown}.`,
      url: SITE + "#pricing",
      availability: "https://schema.org/InStock",
    })),
  };
  const faq = {
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return { "@context": "https://schema.org", "@graph": [org, website, app, faq] };
}

// Vite plugin: puts the JSON-LD into index.html at build time.
export function seoPlugin() {
  return {
    name: "bizone-seo",
    transformIndexHtml(html) {
      const json = JSON.stringify(structuredData()).replace(/</g, "\\u003c");
      return html.replace("<!-- structured-data -->", `<script type="application/ld+json">${json}</script>`);
    },
  };
}
