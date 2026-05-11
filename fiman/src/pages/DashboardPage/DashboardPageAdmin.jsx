import React from "react";
import { Link } from "react-router-dom";
import Sidebar from "../../components/layout/Sidebar";
import "./DashboardPageAdmin.module.css";

export default function DashboardPageAdmin() {
  return (
    <div className="admin-shell">
      {/* LEFT: logo + sidebar */}
      <aside className="left-rail">
        <div className="logo-box">
          {/* Nếu có logo riêng, đổi src bên dưới */}
          <div className="logo-circle">F</div>
          <div className="brand">
            <span className="brand-name">FIMAN</span>
            <span className="brand-sub">Finance Manager</span>
          </div>
        </div>
        <Sidebar activeKey="dashboard" />
      </aside>

      {/* RIGHT: top bar + main */}
      <section className="main-wrap">
        <header className="topbar">
          <div className="topbar-left">
            <h1 className="page-title">Dashboard</h1>
          </div>

          <div className="topbar-right">
            {/* click để sang Profile.jsx */}
            <Link to="/profile" className="account-chip">
              <span className="avatar">A</span>
              <span className="account-name">admin</span>
            </Link>
          </div>
        </header>

        <main className="content">
          {/* demo cards */}
          <div className="cards">
            <div className="card kpi teal fade-up">
              <div className="kpi-title">Total Balance</div>
              <div className="kpi-value">₫ 125,450,000</div>
              <div className="kpi-sub">+3.2% vs last month</div>
            </div>

            <div className="card kpi navy fade-up" style={{ animationDelay: "60ms" }}>
              <div className="kpi-title">Monthly Budget</div>
              <div className="kpi-value">₫ 20,000,000</div>
              <div className="kpi-sub">50/30/20 model</div>
            </div>

            <div className="card kpi salmon fade-up" style={{ animationDelay: "120ms" }}>
              <div className="kpi-title">Spent</div>
              <div className="kpi-value">₫ 6,800,000</div>
              <div className="kpi-sub">Week-to-date</div>
            </div>

            <div className="card kpi yellow fade-up" style={{ animationDelay: "180ms" }}>
              <div className="kpi-title">Goals Progress</div>
              <div className="kpi-value">72%</div>
              <div className="kpi-sub">Vacation Fund</div>
            </div>
          </div>

          <div className="panel fade-up" style={{ animationDelay: "240ms" }}>
            <div className="panel-title">Recent Transactions</div>
            <div className="table">
              <div className="row head">
                <div>Date</div><div>Category</div><div>Amount</div><div>Status</div>
              </div>
              {[
                ["28/10", "Groceries", "-₫320,000", "Cleared"],
                ["27/10", "Transport", "-₫120,000", "Pending"],
                ["27/10", "Salary", "+₫22,000,000", "Cleared"],
              ].map((r, i) => (
                <div className="row" key={i}>
                  <div>{r[0]}</div><div>{r[1]}</div><div>{r[2]}</div><div>{r[3]}</div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </section>
    </div>
  );
}
