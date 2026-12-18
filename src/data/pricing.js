// BizOne plans, per user. All amounts shown include 18% GST (rounded).
// Before GST: Monthly ₹1,499 · Half-yearly ₹7,800 (₹1,300/month) · Yearly ₹11,988 (₹999/month) · Lifetime ₹36,000.
export const MONTHLY_PAID = 1770;
export const AMC = 4250; // lifetime only, yearly from year 4: 10% of ₹36,000 + GST, rounded

const per = (n, m) => Math.round(n / m).toLocaleString("en-IN");

export const PLANS = [
  { key: "monthly", name: "Monthly", note: "No commitment", price: 1770, months: 1, per: "/ month",
    breakdown: "GST included",
    feats: ["All modules included", "Free data migration & training", "Upgrade any time"] },
  { key: "halfyearly", name: "Half-yearly", note: "One payment every 6 months", price: 9200, months: 6, per: "/ 6 months",
    breakdown: `GST included · just ₹${per(9200, 6)} a month`,
    feats: ["Everything in Monthly", `₹${per(1770 * 6 - 9200, 6)} less than monthly, every month`, "Renew just twice a year"] },
  { key: "yearly", name: "Yearly", note: "One payment a year", price: 14160, months: 12, per: "/ year", tag: "Most popular", hot: true,
    breakdown: `GST included · just ₹${per(14160, 12)} a month`,
    feats: ["Everything in Half-yearly", `₹${per(1770 * 12 - 14160, 12)} less than monthly, every month`, "4 months free vs monthly"] },
  { key: "lifetime", name: "Lifetime", note: "One-time fee covers 3 years", price: 42480, months: 36, per: " one-time", tag: "Best long-term value",
    breakdown: "GST included · then AMC ₹4,250/year",
    feats: ["Everything in Yearly", "First 3 years fully covered", "From year 4: only ₹4,250/year AMC"] },
].map((p) => {
  const was = p.months > 1 ? MONTHLY_PAID * p.months : 0; // same period at the monthly rate
  return { ...p, was, save: was ? was - p.price : 0, pct: was ? Math.round(((was - p.price) / was) * 100) : 0 };
});

// Total paid for one user over y years, GST included.
export const totals = (y) => [
  ["Monthly", MONTHLY_PAID * 12 * y],
  ["Half-yearly", 9200 * 2 * y],
  ["Yearly", 14160 * y],
  ["Lifetime", 42480 + Math.max(0, y - 3) * AMC],
];

export const FREE = ["Data migration from Tally / Excel", "Setup & staff training", "WhatsApp alerts", "BizOne AI", "Mobile access"];
