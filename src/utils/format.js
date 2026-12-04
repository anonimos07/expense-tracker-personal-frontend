const pesoFormatter = new Intl.NumberFormat("en-PH", {
  style: "currency",
  currency: "PHP",
  maximumFractionDigits: 0,
});

export const peso = (n) => pesoFormatter.format(n);

// Compact version for chart axes: 25000 -> ₱25k, 1500 -> ₱1.5k
export const pesoShort = (n) => {
  if (n >= 1000) {
    const k = n / 1000;
    return `₱${Number.isInteger(k) ? k : k.toFixed(1)}k`;
  }
  return `₱${n}`;
};

// "2026-11-15" -> "Nov 15"
export const shortDate = (iso) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("en-PH", {
    month: "short",
    day: "numeric",
  });