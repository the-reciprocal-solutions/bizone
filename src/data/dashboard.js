// Sample businesses and figures for the hero dashboard preview (illustration only).

export const WEEK_LABELS = ["Thu", "Fri", "Sat", "Sun", "Mon", "Tue", "Today"];
export const ROTATE_MS = 4000; // how long each business is shown

// The dashboard rotates through typical BizOne customers across SME verticals.
// `scale` sizes the base figures below for that business; `trend` reshapes the 7-day chart.
// Text fields fill the live-activity feed so every business shows things it would really see.
export const BUSINESSES = [
  {
    vertical: "Textiles", icon: "layers",
    owner: "Senthil", name: "Sri Lakshmi Textiles", type: "Garment & textile unit", city: "Tiruppur",
    scale: 1, salesChange: 12, trend: [0.65, 0.85, 0.74, 0.39, 0.96, 0.89, 1],
    customer: "Arun Garments", item: "Cotton yarn 40s (18 bags left)", staff: [42, 45], invoiceTo: "Kavin Exports, Erode",
  },
  {
    vertical: "Trading", icon: "swap",
    owner: "Murugan", name: "Murugan Traders", type: "Wholesale trading", city: "Madurai",
    scale: 1.6, salesChange: 9, trend: [0.82, 0.9, 0.97, 0.55, 0.88, 0.93, 1],
    customer: "Sri Balaji Stores", item: "Toor dal 25 kg (12 bags left)", staff: [14, 15], invoiceTo: "Ganesh Provisions, Dindigul",
  },
  {
    vertical: "Retail shop", icon: "cart",
    owner: "Kavitha", name: "KPR Hardware & Paints", type: "Retail shop", city: "Coimbatore",
    scale: 0.42, salesChange: 15, trend: [0.7, 0.78, 1.05, 0.95, 0.66, 0.8, 1],
    customer: "Contractor Ramesh", item: "PVC pipe 1 inch (40 pcs left)", staff: [8, 9], invoiceTo: "Green Homes Builders",
  },
  {
    vertical: "Distribution", icon: "truck",
    owner: "Rajesh", name: "Annai Distributors", type: "FMCG distribution", city: "Salem",
    scale: 1.25, salesChange: 7, trend: [0.9, 0.86, 0.94, 0.3, 1.02, 0.91, 1],
    customer: "Kannan Retail Mart", item: "Soap 100 g cartons (9 left)", staff: [26, 28], invoiceTo: "Selvam Supermarket, Namakkal",
  },
  {
    vertical: "Manufacturing", icon: "ops",
    owner: "Prakash", name: "Velan Engineering Works", type: "Engineering & manufacturing", city: "Hosur",
    scale: 2.1, salesChange: 18, trend: [0.6, 0.72, 0.5, 0.2, 0.84, 0.92, 1],
    customer: "Hosur Auto Components", item: "MS sheet 2 mm (6 sheets left)", staff: [61, 64], invoiceTo: "Precision Pumps, Coimbatore",
  },
  {
    vertical: "Supermarket", icon: "card",
    owner: "Divya", name: "Sakthi Supermarket", type: "Supermarket", city: "Chennai",
    scale: 0.8, salesChange: 11, trend: [0.78, 0.92, 1.12, 1.18, 0.74, 0.82, 1],
    customer: "Sri Murugan Hotel", item: "Sunflower oil 1 L (24 left)", staff: [19, 20], invoiceTo: "Sri Murugan Hotel (credit)",
  },
  {
    vertical: "Auto spares", icon: "tune",
    owner: "Arun", name: "Arun Auto Spares", type: "Auto parts dealer", city: "Trichy",
    scale: 0.55, salesChange: 6, trend: [0.84, 0.95, 0.9, 0.42, 0.97, 0.88, 1],
    customer: "Raja Two Wheelers", item: "Two-wheeler brake pads (15 sets left)", staff: [6, 6], invoiceTo: "Speed Motors, Karur",
  },
];

// Base figures for a mid-size business; multiplied by each business's `scale`.
export const BRANCHES = {
  main: { label: "Main branch", share: 0.58, sales: 248500, collected: 192000, upiShare: 0.57, dues: 620000, overdue: 14, gst: 38400 },
  branch2: { label: "Branch 2", share: 0.42, sales: 176200, collected: 141500, upiShare: 0.69, dues: 385000, overdue: 9, gst: 26100 },
  all: { label: "All branches", share: 1, sales: 424700, collected: 333500, upiShare: 0.62, dues: 1005000, overdue: 23, gst: 64500 },
};
export const GST_DUE = "20 Dec";

// Live activity feed; {placeholders} are filled from the current business.
export const FEED = [
  { icon: "wallet", tone: "good", text: "{amount} received from {customer}", meta: "UPI · just now" },
  { icon: "whatsapp", tone: "wa", text: "Payment reminders sent to 6 customers", meta: "WhatsApp · 2 min ago" },
  { icon: "box", tone: "warn", text: "Low stock: {item}", meta: "Reorder alert" },
  { icon: "users", tone: "info", text: "{staff} staff checked in", meta: "Attendance · 10:05 AM" },
  { icon: "sparkle", tone: "ai", text: "{customer} usually pays after one reminder", meta: "AI tip · follow up today" },
  { icon: "receipt", tone: "info", text: "GST invoice shared on WhatsApp", meta: "{invoiceTo}" },
];
