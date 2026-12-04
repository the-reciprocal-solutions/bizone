// Indian number formatting helpers.

// 248500 -> "₹2,48,500"
export function formatINR(n) {
  return "₹" + Math.round(n).toLocaleString("en-IN");
}

// 248500 -> "₹2.49 L", 10050000 -> "₹1.01 Cr", 85000 -> "₹85K"
export function formatLakh(n) {
  if (n >= 1e7) return `₹${(n / 1e7).toFixed(2)} Cr`;
  if (n >= 1e5) return `₹${(n / 1e5).toFixed(2)} L`;
  if (n >= 1e3) return `₹${Math.round(n / 1e3)}K`;
  return formatINR(n);
}

export function todayLabel() {
  return new Date().toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });
}
