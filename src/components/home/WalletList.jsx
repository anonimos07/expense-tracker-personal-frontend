import { Link } from "react-router-dom";
import { Icon } from "./Icons.jsx";
import { peso } from "../../utils/format.js";

const TYPE_LABEL = { cash: "Cash", bank: "Bank", ewallet: "E-wallet", credit_card: "Credit card" };

export default function WalletList({ wallets }) {
  const total = wallets.reduce((sum, w) => sum + w.balance, 0);

  return (
    <section className="dash-panel">
      <div className="dash-panel__head">
        <div>
          <h2>Wallets</h2>
          <p className="dash-muted">Where your money is</p>
        </div>
        <Link to="/wallets" className="dash-link">Manage</Link>
      </div>

      <ul className="dash-wallets">
        {wallets.map((w) => (
          <li key={w.id}>
            <span className="dash-wallets__icon">
              <Icon name="wallet" size={18} />
            </span>
            <div className="dash-wallets__main">
              <strong>{w.name}</strong>
              <small className="dash-muted">{TYPE_LABEL[w.type] ?? w.type}</small>
            </div>
            <strong>{peso(w.balance)}</strong>
          </li>
        ))}
      </ul>

      <div className="dash-wallets__total">
        <span className="dash-muted">Total</span>
        <strong>{peso(total)}</strong>
      </div>
    </section>
  );
}