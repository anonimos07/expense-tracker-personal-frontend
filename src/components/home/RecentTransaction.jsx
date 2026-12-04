import { Link } from "react-router-dom";
import { peso, shortDate } from "../../utils/format.js";

export default function RecentTransactions({ items }) {
  return (
    <section className="dash-panel">
      <div className="dash-panel__head">
        <div>
          <h2>Recent transactions</h2>
          <p className="dash-muted">Latest activity</p>
        </div>
        <Link to="/transactions" className="dash-link">View all</Link>
      </div>

      {items.length === 0 ? (
        <p className="dash-empty">No transactions yet.</p>
      ) : (
        <ul className="dash-tx">
          {items.map((t) => (
            <li key={t.id}>
              <span className="dash-dot dash-dot--lg" style={{ background: t.color }} />
              <div className="dash-tx__main">
                <strong>{t.description}</strong>
                <small className="dash-muted">
                  {t.category} · {t.wallet} · {shortDate(t.date)}
                </small>
              </div>
              <span className={`dash-tx__amount dash-tx__amount--${t.type}`}>
                {t.type === "income" ? "+" : "−"}
                {peso(t.amount)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}