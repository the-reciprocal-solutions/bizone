// Company, contact, navigation and call-to-action settings used across the page.

export const COMPANY = {
  name: "Reciprocal Ventures Private Ltd.",
  legalName: "Reciprocal Ventures Private Ltd.",
  url: "https://thereciprocalsolutions.com",
  urlLabel: "thereciprocalsolutions.com",
};

export const BYLINE = `A product by ${COMPANY.name}`;

export const CONTACT = {
  phone: "+91 97915 97993", // calls
  phoneRaw: "+919791597993",
  whatsapp: "+91 82203 81302", // WhatsApp chat
  whatsappRaw: "+918220381302",
  email: "info@thereciprocalsolutions.com",
  site: "thebizone.com",
};

export const WHATSAPP_URL = `https://wa.me/${CONTACT.whatsappRaw.replace("+", "")}?text=${encodeURIComponent("Hi, I'd like to know more about BizOne.")}`;

export const NAV_LINKS = [
  { href: "#modules", label: "Modules" },
  { href: "#whatsapp", label: "WhatsApp & AI" },
  { href: "#migration", label: "Migration" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

export const CTA = {
  primary: "Book a free call",
  callNote: "15-minute call · No obligation · We call you back within one working day",
};

// What each "open the enquiry pop-up" button means. The key is passed to openEnquiry().
export const ENQUIRY_PRESETS = {
  demo: {
    title: "Book a free call",
    intro: "Tell us a little about your business. Our team will call you within one working day.",
    message: "",
    formName: "Popup: Book a free call",
  },
  auto: {
    title: "Book a free call",
    intro: "Exploring BizOne? Leave your number and our team will call you to show how it fits your business.",
    message: "",
    formName: "Popup: Auto (visitor exploring)",
  },
  migration: {
    title: "Plan my switch to BizOne",
    intro: "Tell us where your data is today. Our team will plan the data move, setup and staff training with you.",
    message: "I want to move my data to BizOne. Please help me plan the migration and staff training.",
    formName: "Popup: Plan my switch",
  },
  tally: {
    title: "Switch from Tally to BizOne",
    intro: "We'll move your ledgers, customers, suppliers, stock and balances from Tally, and train your staff on BizOne.",
    message: "I use Tally and want to move to BizOne.",
    system: "Tally",
    formName: "Popup: Tally switch",
  },
};

// One pop-up preset per pricing plan ("plan_monthly", "plan_yearly", ...).
for (const [key, name] of [["monthly", "Monthly"], ["halfyearly", "Half-yearly"], ["yearly", "Yearly"], ["lifetime", "Lifetime"]]) {
  ENQUIRY_PRESETS["plan_" + key] = {
    title: `Get the ${name} plan`,
    intro: "Leave your number. Our team will call you, answer your questions and get you started.",
    message: `I'm interested in the BizOne ${name} plan.`,
    formName: `Popup: ${name} plan`,
  };
}
