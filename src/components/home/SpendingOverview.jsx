import { useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { PERIODS } from "../../data/mockData.js";
import { peso, pesoShort } from "../../utils/format.js";

const SERIES = {
  income: { label: "Income", color: "#16a34a" },
  expense: { label: "Expense", color: "#ef4444" },
};

const CHART_TYPES = [
  { key: "bar", label: "Bars" },
  { key: "line", label: "Line" },
  { key: "area", label: "Area" },
];

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="dash-tooltip">
      <strong>{label}</strong>
      {payload.map((p) => (
        <div key={p.dataKey} className="dash-tooltip__row">
          <span className="dash-dot" style={{ background: SERIES[p.dataKey].color }} />
          {SERIES[p.dataKey].label}: {peso(p.value)}
        </div>
      ))}
    </div>
  );
}

export default function SpendingOverview({ data, period, onPeriodChange, className = "" }) {
  const [type, setType] = useState("bar");
  const [visible, setVisible] = useState({ income: true, expense: true });

  // Keep at least one series on screen
  const toggleSeries = (key) => {
    const onCount = Object.values(visible).filter(Boolean).length;
    if (visible[key] && onCount === 1) return;
    setVisible({ ...visible, [key]: !visible[key] });
  };

  const keys = Object.keys(SERIES).filter((k) => visible[k]);
  const margin = { top: 8, right: 8, left: 0, bottom: 0 };

  const axes = [
    <CartesianGrid key="grid" strokeDasharray="3 3" vertical={false} />,
    <XAxis key="x" dataKey="label" tickLine={false} axisLine={false} />,
    <YAxis key="y" tickFormatter={pesoShort} tickLine={false} axisLine={false} width={52} />,
    <Tooltip
      key="tip"
      content={<ChartTooltip />}
      cursor={type === "bar" ? { fill: "rgba(128,128,128,0.12)" } : undefined}
    />,
  ];

  const renderChart = () => {
    if (type === "line") {
      return (
        <LineChart data={data} margin={margin}>
          {axes}
          {keys.map((k) => (
            <Line
              key={k}
              type="monotone"
              dataKey={k}
              name={SERIES[k].label}
              stroke={SERIES[k].color}
              strokeWidth={2.5}
              dot={{ r: 3 }}
              activeDot={{ r: 5 }}
            />
          ))}
        </LineChart>
      );
    }
    if (type === "area") {
      return (
        <AreaChart data={data} margin={margin}>
          {axes}
          {keys.map((k) => (
            <Area
              key={k}
              type="monotone"
              dataKey={k}
              name={SERIES[k].label}
              stroke={SERIES[k].color}
              fill={SERIES[k].color}
              fillOpacity={0.18}
              strokeWidth={2}
            />
          ))}
        </AreaChart>
      );
    }
    return (
      <BarChart data={data} margin={margin}>
        {axes}
        {keys.map((k) => (
          <Bar
            key={k}
            dataKey={k}
            name={SERIES[k].label}
            fill={SERIES[k].color}
            radius={[4, 4, 0, 0]}
            maxBarSize={28}
          />
        ))}
      </BarChart>
    );
  };

  const peak = data.reduce((a, b) => (b.expense > a.expense ? b : a), data[0]);

  return (
    <section className={`dash-panel ${className}`}>
      <div className="dash-panel__head">
        <div>
          <h2>Income vs expenses</h2>
          <p className="dash-muted">Click the buttons to change the view</p>
        </div>
        <div className="dash-controls">
          <div className="dash-seg" role="group" aria-label="Time period">
            {PERIODS.map((p) => (
              <button
                key={p.key}
                type="button"
                aria-pressed={period === p.key}
                onClick={() => onPeriodChange(p.key)}
              >
                {p.label}
              </button>
            ))}
          </div>
          <div className="dash-seg" role="group" aria-label="Chart type">
            {CHART_TYPES.map((t) => (
              <button
                key={t.key}
                type="button"
                aria-pressed={type === t.key}
                onClick={() => setType(t.key)}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="dash-toggles">
        {Object.entries(SERIES).map(([key, s]) => (
          <button
            key={key}
            type="button"
            className="dash-toggle"
            aria-pressed={visible[key]}
            onClick={() => toggleSeries(key)}
          >
            <span className="dash-dot" style={{ background: s.color }} />
            {s.label}
          </button>
        ))}
      </div>

      <div className="dash-chart">
        <ResponsiveContainer width="100%" height="100%">
          {renderChart()}
        </ResponsiveContainer>
      </div>

      {peak && peak.expense > 0 && (
        <p className="dash-insight">
          Highest spending: <strong>{peak.label}</strong> ({peso(peak.expense)})
        </p>
      )}
    </section>
  );
}