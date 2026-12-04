// Problems, WhatsApp alerts and AI features copy.

export const PROBLEMS = [
  { title: "No clear picture at day end", text: "Sales in one book, collections in another. You only know your real profit when the auditor visits.", icon: "chart" },
  { title: "Money stuck with customers", text: "Dues keep piling up because nobody follows up on time.", icon: "wallet" },
  { title: "Same entry, three times", text: "Bill in Tally, stock in Excel, attendance on paper. Mistakes creep in.", icon: "repeat" },
  { title: "Tied to the office computer", text: "Your accounts sit on one PC. Away from the shop, you're in the dark.", icon: "lock" },
];

export const WHATSAPP_ALERTS = [
  { icon: "chart", title: "Daily sales & collection report", text: "Today's sales, money collected and pending dues, every evening.", when: "Daily, 8 PM" },
  { icon: "wallet", title: "Payment received", text: "Know the moment a customer pays by UPI, bank or cash.", when: "Instant" },
  { icon: "bell", title: "Payment reminders to customers", text: "Polite, automatic reminders with the bill attached, so you don't have to ask.", when: "On due date" },
  { icon: "box", title: "Low-stock alerts", text: "Reorder before you run out, especially before festival season.", when: "Instant" },
  { icon: "users", title: "Staff attendance", text: "Who's in, who's late and who's on leave, every morning.", when: "Daily, 10 AM" },
  { icon: "receipt", title: "GST & due-date reminders", text: "Never miss a GST filing, EMI or supplier payment date.", when: "Before due date" },
  { icon: "doc", title: "Monthly reports as PDF", text: "Profit & loss, sales and expense reports, ready to forward to your auditor.", when: "Monthly" },
];

// Messages shown in the phone mock-up.
export const WHATSAPP_CHAT = [
  { kind: "report", title: "📊 Today's summary · Tiruppur", lines: [["Sales", "₹2,48,500"], ["Collected", "₹1,92,000"], ["Pending dues", "₹56,500"], ["Top item", "Cotton yarn 40s"]], time: "8:00 PM" },
  { kind: "text", text: "✅ Payment received: ₹85,000 from Arun Distributors via UPI.", time: "8:04 PM" },
  { kind: "text", text: "⚠️ Low stock: Cotton yarn 40s, 18 bags left (reorder level 50).", time: "8:10 PM" },
  { kind: "file", name: "November_Profit_and_Loss.pdf", meta: "PDF · 3 pages", time: "8:15 PM" },
];

export const AI_FEATURES = [
  { icon: "search", title: "Ask in plain words", text: "Type a question like \"Who owes me the most?\" and get the answer from your own data." },
  { icon: "bell", title: "Smart payment follow-ups", text: "AI suggests which customers to remind today, based on how each one usually pays." },
  { icon: "trend", title: "Cash-flow forecast", text: "See the money coming in and going out over the next 30 days, before it happens." },
  { icon: "box", title: "Festival-season stock planning", text: "Plan stock for Pongal, Deepavali and wedding season using last year's sales." },
  { icon: "scan", title: "Bill scanning", text: "Take a photo of a supplier bill. AI reads it and fills in the entry for you." },
  { icon: "shield", title: "Unusual activity alerts", text: "A sudden expense, a missed entry or a big discount? AI flags it for you." },
];

export const AI_CONVERSATIONS = [
  {
    q: "Who owes me the most money right now?",
    a: "Top 3 pending payments:",
    rows: [["Kumar Agencies", "₹1,85,000 · 52 days"], ["Arun Distributors", "₹96,000 · 38 days"], ["SR Traders", "₹64,500 · 21 days"]],
    action: "Send WhatsApp reminders to all 3",
  },
  {
    q: "How are sales this month compared to last month?",
    a: "Sales this month are ₹48.6 L, up 14% from October.",
    rows: [["Best seller", "Cotton yarn 40s"], ["Best branch", "Tiruppur (+18%)"], ["Slow mover", "Polyester blend 2/30s"]],
    action: "Open full sales report",
  },
  {
    q: "What should I reorder before Pongal?",
    a: "Based on last year's Pongal sales, reorder these 3 items:",
    rows: [["Dhoti cotton 2x1", "120 bundles"], ["Silk border sarees", "80 pieces"], ["Towels 30x60", "200 pieces"]],
    action: "Create purchase orders",
  },
];
