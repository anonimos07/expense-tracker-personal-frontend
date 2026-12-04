import { peso } from "../../utils/format.js";

export default function SummaryCards({ totalBalance, income, expense, periodLabel }) {
  const net = income - expense;
  const rate = income > 0 ? Math.round((net / income) * 100) : null;

  const cards = [
    { key: "balance", label: "Total balance", value: peso(totalBalance), hint: "Across all wallets" },
    { key: "income", label: "Income", value: peso(income), hint: periodLabel },
    { key: "expense", label: "Expenses", value: peso(expense), hint: periodLabel },
    {
      key: net >= 0 ? "net-pos" : "net-neg",
      label: "Net savings",
      value: peso(net),
      hint: rate === null ? "No income in this period" : `${rate}% of income`,
    },
  ];

  return (
    <section className="dash-cards" aria-label="Summary">
      {cards.map((c) => (
        <article key={c.key} className={`dash-panel dash-stat dash-stat--${c.key}`}>
          <span className="dash-stat__label">{c.label}</span>
          <strong className="dash-stat__value">{c.value}</strong>
          <span className="dash-stat__hint">{c.hint}</span>
        </article>
      ))}
    </section>
  );
}