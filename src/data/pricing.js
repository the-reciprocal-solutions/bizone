// BizOne pricing: the ONLY place prices are set.
// The Pricing section, cost slider, FAQ answer, page description, no-JavaScript text and the
// Google structured data are all calculated from the numbers below.
//
// Amounts are per user, GST included (rounded). Before GST:
// Monthly ₹1,499 · Half-yearly ₹7,800 (₹1,300/month) · Yearly ₹11,988 (₹999/month) · Lifetime ₹36,000.

export const PRICES = {
  monthly: 1770, // per month
  halfyearly: 9200, // per 6 months
  yearly: 14160, // per year
  lifetime: 42480, // one-time, covers the first LIFETIME_YEARS years
};
export const LIFETIME_YEARS = 3;
export const AMC = 4250; // Lifetime plan only, per year after LIFETIME_YEARS: 10% of ₹36,000 + GST, rounded

export const inr = (n) => "₹" + Math.round(n).toLocaleString("en-IN");
const perMonth = (amount, months) => inr(amount / months);
const lessPerMonth = (amount, months) => inr(PRICES.monthly - amount / months);

export const PLANS = [
  { key: "monthly", name: "Monthly", note: "No commitment", price: PRICES.monthly, months: 1, per: "/ month",
    breakdown: "GST included",
    feats: ["All modules included", "Free data migration & training", "Upgrade any time"] },
  { key: "halfyearly", name: "Half-yearly", note: "One payment every 6 months", price: PRICES.halfyearly, months: 6, per: "/ 6 months",
    breakdown: `GST included · just ${perMonth(PRICES.halfyearly, 6)} a month`,
    feats: ["Everything in Monthly", `${lessPerMonth(PRICES.halfyearly, 6)} less than monthly, every month`, "Renew just twice a year"] },
  { key: "yearly", name: "Yearly", note: "One payment a year", price: PRICES.yearly, months: 12, per: "/ year", tag: "Most popular", hot: true,
    breakdown: `GST included · just ${perMonth(PRICES.yearly, 12)} a month`,
    feats: ["Everything in Half-yearly", `${lessPerMonth(PRICES.yearly, 12)} less than monthly, every month`, "4 months free vs monthly"] },
  { key: "lifetime", name: "Lifetime", note: `One-time fee covers ${LIFETIME_YEARS} years`, price: PRICES.lifetime, months: LIFETIME_YEARS * 12, per: " one-time", tag: "Best long-term value",
    breakdown: `GST included · then AMC ${inr(AMC)}/year`,
    feats: ["Everything in Yearly", `First ${LIFETIME_YEARS} years fully covered`, `From year ${LIFETIME_YEARS + 1}: only ${inr(AMC)}/year AMC`] },
].map((p) => {
  const was = p.months > 1 ? PRICES.monthly * p.months : 0; // same period at the monthly rate (shown struck out)
  const save = was ? was - p.price : 0;
  return { ...p, was, save, pct: was ? Math.round((save / was) * 100) : 0 };
});

// Total paid for one user over y years, GST included.
export const totals = (y) => [
  ["Monthly", PRICES.monthly * 12 * y],
  ["Half-yearly", PRICES.halfyearly * 2 * y],
  ["Yearly", PRICES.yearly * y],
  ["Lifetime", PRICES.lifetime + Math.max(0, y - LIFETIME_YEARS) * AMC],
];

// One-line price summary, used by the FAQ and the no-JavaScript text.
export const PRICE_SUMMARY =
  `Monthly ${inr(PRICES.monthly)} a month, Half-yearly ${inr(PRICES.halfyearly)} every 6 months, ` +
  `Yearly ${inr(PRICES.yearly)} a year, or Lifetime ${inr(PRICES.lifetime)} one-time for ${LIFETIME_YEARS} years, then ${inr(AMC)} a year AMC`;

export const FREE = ["Data migration from Tally / Excel", "Setup & staff training", "WhatsApp alerts", "BizOne AI", "Mobile access"];
