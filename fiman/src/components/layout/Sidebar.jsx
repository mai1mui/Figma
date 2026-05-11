import React from "react";
import { NavLink } from "react-router-dom";
import "./Sidebar.module.css";

const items = [
  { key: "dashboard", label: "Dashboard", to: "/admin", icon: "🏠" },
  { key: "budgets",   label: "Budgets",   to: "/budgets", icon: "💰" },
  { key: "goals",     label: "Goals",     to: "/goals",   icon: "🎯" },
  { key: "txns",      label: "Transactions", to: "/transactions", icon: "📒" },
  { key: "reports",   label: "Reports",   to: "/reports", icon: "📊" },
  { key: "settings",  label: "Settings",  to: "/settings", icon: "⚙️" },
];

export default function Sidebar({ activeKey }) {
  return (
    <nav className="sidebar">
      {items.map((it) => (
        <NavLink
          key={it.key}
          to={it.to}
          className={({ isActive }) =>
            "sb-item " + ((isActive || activeKey === it.key) ? "active" : "")
          }
        >
          <span className="sb-ico" aria-hidden>{it.icon}</span>
          <span className="sb-text">{it.label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
