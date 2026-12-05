export const PERIODS = [
  { key: "week", label: "Week" },
  { key: "month", label: "Month" },
  { key: "year", label: "Year" },
];

export const CHART_DATA = {
  week: [
    { label: "Mon", income: 0, expense: 320 },
    { label: "Tue", income: 0, expense: 180 },
    { label: "Wed", income: 1200, expense: 640 },
    { label: "Thu", income: 0, expense: 410 },
    { label: "Fri", income: 3000, expense: 980 },
    { label: "Sat", income: 0, expense: 1450 },
    { label: "Sun", income: 0, expense: 520 },
  ],
  month: [
    { label: "Week 1", income: 25000, expense: 3610 },
    { label: "Week 2", income: 3000, expense: 1790 },
    { label: "Week 3", income: 0, expense: 1449 },
    { label: "Week 4", income: 0, expense: 800 },
  ],
  year: [
    { label: "Jan", income: 28000, expense: 19200 },
    { label: "Feb", income: 28000, expense: 17850 },
    { label: "Mar", income: 31000, expense: 21400 },
    { label: "Apr", income: 28000, expense: 18900 },
    { label: "May", income: 28000, expense: 20350 },
    { label: "Jun", income: 33500, expense: 24100 },
    { label: "Jul", income: 28000, expense: 19800 },
    { label: "Aug", income: 28000, expense: 22600 },
    { label: "Sep", income: 30000, expense: 18400 },
    { label: "Oct", income: 28000, expense: 20900 },
    { label: "Nov", income: 28000, expense: 23750 },
    { label: "Dec", income: 41000, expense: 31200 },
  ],
};

export const CATEGORY_COLORS = {
  "Food & Dining": "#ef4444",
  Transport: "#f59e0b",
  "Bills & Utilities": "#3b82f6",
  Shopping: "#ec4899",
  Health: "#10b981",
  Entertainment: "#8b5cf6",
  Education: "#14b8a6",
  Other: "#6b7280",
};

const MONTH_BREAKDOWN = [
  ["Food & Dining", 2680],
  ["Bills & Utilities", 2400],
  ["Shopping", 1799],
  ["Transport", 770],
];

const SHARES = {
  week: [
    ["Food & Dining", 40],
    ["Transport", 20],
    ["Shopping", 15],
    ["Entertainment", 15],
    ["Other", 10],
  ],
  year: [
    ["Food & Dining", 31],
    ["Bills & Utilities", 24],
    ["Transport", 14],
    ["Shopping", 13],
    ["Health", 8],
    ["Entertainment", 6],
    ["Other", 4],
  ],
};

export function buildBreakdown(period, expenseTotal) {
  if (period === "month") {
    return MONTH_BREAKDOWN.map(([name, amount]) => ({
      name,
      amount,
      color: CATEGORY_COLORS[name],
    }));
  }
  const shares = SHARES[period];
  const amounts = shares.map(([, pct]) => Math.round((expenseTotal * pct) / 100));
  amounts[0] += expenseTotal - amounts.reduce((a, b) => a + b, 0);
  return shares.map(([name], i) => ({
    name,
    amount: amounts[i],
    color: CATEGORY_COLORS[name],
  }));
}

const BUDGETS = [
  { category: "Food & Dining", budget: 6000 },
  { category: "Transport", budget: 2000 },
  { category: "Shopping", budget: 1500 },
];

const monthSpent = Object.fromEntries(MONTH_BREAKDOWN);

export const BUDGET_ROWS = BUDGETS.map((b) => ({
  ...b,
  color: CATEGORY_COLORS[b.category],
  spent: monthSpent[b.category] ?? 0,
}));

export const WALLETS = [
  { id: 1, name: "BDO", type: "bank", balance: 30801 },
  { id: 2, name: "Cash", type: "cash", balance: 1470 },
  { id: 3, name: "GCash", type: "ewallet", balance: 580 },
];

export const RECENT_TRANSACTIONS = [
  { id: 9, type: "expense", description: "Grab to the airport", category: "Transport", wallet: "GCash", amount: 420, date: "2026-11-15" },
  { id: 8, type: "income", description: "Freelance logo project", category: "Freelance", wallet: "GCash", amount: 3000, date: "2026-11-12" },
  { id: 7, type: "expense", description: "Dinner with friends", category: "Food & Dining", wallet: "GCash", amount: 650, date: "2026-11-10" },
  { id: 6, type: "expense", description: "New shoes", category: "Shopping", wallet: "BDO", amount: 1799, date: "2026-11-08" },
  { id: 5, type: "expense", description: "Groceries", category: "Food & Dining", wallet: "GCash", amount: 1850, date: "2026-11-05" },
  { id: 4, type: "expense", description: "Lunch at Larsian", category: "Food & Dining", wallet: "Cash", amount: 180, date: "2026-11-04" },
].map((t) => ({ ...t, color: t.type === "income" ? "#22c55e" : CATEGORY_COLORS[t.category] }));