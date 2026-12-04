// Done-for-you switching: migration, onboarding, staff training and the Tally section.

export const SWITCH_PROMISE = [
  { icon: "swap", title: "We move your data", text: "From Tally, Excel, paper or any software" },
  { icon: "tune", title: "We set it up for you", text: "The way your business already works" },
  { icon: "grad", title: "We train your staff", text: "Until everyone is confident" },
];

export const ONBOARDING_PILLARS = [
  {
    icon: "swap",
    title: "Data migration",
    text: "We collect, clean and move all your records from Tally, Excel, paper registers or any other software.",
    points: ["Opening balances and GST details", "Customers, suppliers and stock", "Staff and past transactions", "Every balance checked with you"],
  },
  {
    icon: "tune",
    title: "Onboarding & setup",
    text: "We set up BizOne around how your business works, not the other way round.",
    points: ["Branches, godowns and users", "Invoice formats and GST settings", "WhatsApp alerts and reports", "Any custom workflow you need"],
  },
  {
    icon: "grad",
    title: "Full staff training",
    text: "Hands-on training for everyone who will use BizOne, until they're confident.",
    points: ["Accounts and billing team", "Store, stock and HR staff", "Owner and manager reports", "Support continues after go-live"],
  },
];

export const MIGRATION_SOURCES = ["Tally", "Excel & Google Sheets", "Paper registers & bills", "Busy, Marg & other software", "Any other platform"];

export const MIGRATION_STEPS = [
  { title: "Collect", text: "We gather your existing data from Tally, Excel, paper records or any other software." },
  { title: "Clean", text: "We fix errors such as negative stock, duplicate items and mismatched balances." },
  { title: "Set up & move", text: "Opening balances, GST details, customers, suppliers, staff and stock go into BizOne." },
  { title: "Train & go live", text: "Your team is trained, and you start work on BizOne with your full history intact." },
];

export const TALLY_COMPARE = [
  ["Accounts in Tally, everything else in Excel and registers", "Accounts, GST billing, HR, payroll, CRM, stock and documents in one platform"],
  ["Often tied to one office computer", "Check your business from your phone, anywhere"],
  ["Open reports to find out how the day went", "Daily reports arrive on your WhatsApp"],
  ["Following up dues is a manual job", "Automatic payment reminders to customers"],
  ["Numbers, but no guidance", "AI insights tell you what needs attention today"],
];

export const TALLY_DATA = [
  "Ledgers and account groups",
  "Customers and suppliers with GSTIN",
  "Stock items, units, HSN codes and godowns",
  "Opening and closing balances",
  "Outstanding bills (receivables and payables)",
  "Past vouchers and transaction history",
];
