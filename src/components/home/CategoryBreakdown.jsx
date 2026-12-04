import { useState } from "react";
import { ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { peso } from "../../utils/format.js";

export default function CategoryBreakdown({ items, periodLabel }) {
  const [active, setActive] = useState(null);
  const total = items.reduce((sum, i) => sum + i.amount, 0);
  const current = active !== null ? items[active] : null;

  return (
    <section className="dash-panel">
      <div className="dash-panel__head">
        <div>
          <h2>Spending by category</h2>
          <p className="dash-muted">{periodLabel}</p>
        </div>
      </div>

      {total === 0 ? (
        <p className="dash-empty">No expenses in this period.</p>
      ) : (
        <>
          <div className="dash-donut">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={items}
                  dataKey="amount"
                  nameKey="name"
                  innerRadius={62}
                  outerRadius={90}
                  paddingAngle={2}
                  stroke="none"
                  onMouseEnter={(_, i) => setActive(i)}
                  onMouseLeave={() => setActive(null)}
                >
                  {items.map((item, i) => (
                    <Cell
                      key={item.name}
                      fill={item.color}
                      fillOpacity={active === null || active === i ? 1 : 0.3}
                    />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="dash-donut__center">
              <span className="dash-muted">{current ? current.name : "Total spent"}</span>
              <strong>{peso(current ? current.amount : total)}</strong>
            </div>
          </div>

          <ul className="dash-legend-list">
            {items.map((item, i) => (
              <li
                key={item.name}
                className={active === i ? "is-active" : ""}
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive(null)}
              >
                <span className="dash-dot" style={{ background: item.color }} />
                <span className="dash-legend-list__name">{item.name}</span>
                <span className="dash-muted">{Math.round((item.amount / total) * 100)}%</span>
                <strong>{peso(item.amount)}</strong>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}