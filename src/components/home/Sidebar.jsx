import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Icon } from "./Icons.jsx";

const NAV = [
  { to: "/home", label: "Dashboard", icon: "home", end: true },
  { to: "/wallets", label: "Wallets", icon: "wallet" },
  { to: "/budget", label: "Budget", icon: "pie" },
  { to: "/transactions", label: "Transactions", icon: "list" },
];

const initials = (name) =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join("");

export default function Sidebar({ user, open, onClose, onLogout }) {
  const [imgFailed, setImgFailed] = useState(false);
  const name = user?.name || user?.username || "User";

  return (
    <>
      <div className={`dash-overlay ${open ? "is-open" : ""}`} onClick={onClose} />

      <aside className={`dash-sidebar ${open ? "is-open" : ""}`} aria-label="Main navigation">
        <div className="dash-brand">
          <span className="dash-brand__mark">₱</span>
          <span>Expense Tracker</span>
        </div>

        <div className="dash-profile">
          {user?.avatar && !imgFailed ? (
            <img
              className="dash-avatar"
              src={user.avatar}
              alt=""
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
            />
          ) : (
            <div className="dash-avatar dash-avatar--fallback" aria-hidden="true">
              {initials(name)}
            </div>
          )}
          <div className="dash-profile__name">{name}</div>
          {user?.email && <div className="dash-profile__email">{user.email}</div>}
          <NavLink to="/profile" className="dash-profile__link" onClick={onClose}>
            View profile
          </NavLink>
        </div>

        <nav className="dash-nav">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={onClose}
              className={({ isActive }) => `dash-nav__link ${isActive ? "is-active" : ""}`}
            >
              <Icon name={item.icon} />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <button type="button" className="dash-logout" onClick={onLogout}>
          <Icon name="logout" />
          Log out
        </button>
      </aside>
    </>
  );
}