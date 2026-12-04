import { useMemo, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../auth/AuthContext.jsx";
import Sidebar from "../components/home/Sidebar.jsx";
import { Icon } from "../components/home/Icons.jsx";
import SummaryCards from "../components/home/SummaryCards.jsx";
import SpendingOverview from "../components/home/SpendingOverview.jsx";
import CategoryBreakdown from "../components/home/CategoryBreakdown.jsx";
import BudgetProgress from "../components/home/BudgetProgress.jsx";
import WalletList from "../components/home/WalletList.jsx";
import RecentTransactions from "../components/home/RecentTransactions.jsx";
import {
  CHART_DATA,
  WALLETS,
  BUDGET_ROWS,
  RECENT_TRANSACTIONS,
  buildBreakdown,
} from "../data/mockData.js";
import "./Home.css";

const PERIOD_LABEL = { week: "This week", month: "This month", year: "This year" };

export default function Home() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { state } = useLocation();

  const [period, setPeriod] = useState("month");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [showWelcome, setShowWelcome] = useState(Boolean(state?.oauthSuccess));

  const onLogout = async () => {
    await logout();
    navigate("/login", { replace: true });
  };

  const data = CHART_DATA[period];

  // Everything below is derived from the selected period, so it all stays in sync
  const totals = useMemo(
    () =>
      data.reduce(
        (acc, d) => ({ income: acc.income + d.income, expense: acc.expense + d.expense }),
        { income: 0, expense: 0 }
      ),
    [data]
  );
  const breakdown = useMemo(() => buildBreakdown(period, totals.expense), [period, totals.expense]);
  const totalBalance = WALLETS.reduce((sum, w) => sum + w.balance, 0);

  const displayName = user?.name || user?.username || "there";
  const firstName = displayName.split(" ")[0];
  const today = new Date().toLocaleDateString("en-PH", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="dash">
      <Sidebar
        user={user}
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onLogout={onLogout}
      />

      <div className="dash-main">
        <header className="dash-topbar">
          <button
            type="button"
            className="dash-menu-btn"
            aria-label="Open menu"
            onClick={() => setDrawerOpen(true)}
          >
            <Icon name="menu" />
          </button>
          <div>
            <h1>Hi, {firstName}</h1>
            <p className="dash-muted">{today}</p>
          </div>
        </header>

        {showWelcome && (
          <div className="dash-banner" role="status">
            <span>Signed in with Google successfully.</span>
            <button type="button" aria-label="Dismiss" onClick={() => setShowWelcome(false)}>
              ×
            </button>
          </div>
        )}

        <SummaryCards
          totalBalance={totalBalance}
          income={totals.income}
          expense={totals.expense}
          periodLabel={PERIOD_LABEL[period]}
        />

        <div className="dash-grid">
          <SpendingOverview
            className="dash-span-2"
            data={data}
            period={period}
            onPeriodChange={setPeriod}
          />
          <CategoryBreakdown items={breakdown} periodLabel={PERIOD_LABEL[period]} />
          <BudgetProgress budgets={BUDGET_ROWS} />
          <WalletList wallets={WALLETS} />
          <RecentTransactions items={RECENT_TRANSACTIONS} />
        </div>

        <p className="dash-note">
          Showing sample data. Charts, wallets and budgets will use your real data once the
          pages are connected to the API.
        </p>
      </div>
    </div>
  );
}