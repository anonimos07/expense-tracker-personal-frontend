import { Link } from "react-router-dom";
import { peso } from "../../utils/format.js";

export default function BudgetProgress({ budgets }) {
  return (
    <section className="dash-panel">
      <div className="dash-panel__head">
        <div>
          <h2>Monthly budgets</h2>
          <p className="dash-muted">This month</p>
        </div>
        <Link to="/budget" className="dash-link">Manage</Link>
      </div>

      <ul className="dash-budgets">
        {budgets.map((b) => {
          const pct = Math.round((b.spent / b.budget) * 100);
          const state = pct > 100 ? "over" : pct >= 80 ? "warn" : "ok";
          const remaining = b.budget - b.spent;

          return (
            <li key={b.category}>
              <div className="dash-budgets__row">
                <span className="dash-budgets__name">
                  <span className="dash-dot" style={{ background: b.color }} />
                  {b.category}
                </span>
                <span className="dash-muted">
                  {peso(b.spent)} / {peso(b.budget)}
                </span>
              </div>
              <div
                className="dash-bar"
                role="progressbar"
                aria-label={`${b.category} budget`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.min(pct, 100)}
              >
                <div
                  className={`dash-bar__fill dash-bar__fill--${state}`}
                  style={{ width: `${Math.min(pct, 100)}%` }}
                />
              </div>
              <small className={`dash-budgets__note dash-budgets__note--${state}`}>
                {remaining >= 0 ? `${peso(remaining)} left` : `Over by ${peso(-remaining)}`} · {pct}%
              </small>
            </li>
          );
        })}
      </ul>
    </section>
  );
}