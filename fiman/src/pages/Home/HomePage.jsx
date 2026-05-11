// HomeUser.jsx
import React from "react";

import Navbar from "../../components/layout/Navbar";
import "./HomePage.module.css";

const HomeUser = () => {
  return (
    <>
      {/* Navbar */}
      <header>
        <Navbar />
      </header>

      {/* line-under dưới navbar */}
      <div className="nav-bottom-line" aria-hidden="true" />

      {/* Hero */}
      <main className="container">
        <section className="hero fade-up">
          <div className="hero-card hover-raise">
            <h1>
              Welcome to <span className="brand">FIMAN</span>
              <br />
             Personal Expense Management
            </h1>
          </div>

          <a className="cta-btn pulse" href="#start">
            Bắt đầu
          </a>

          {/* decorative bubbles */}
          <div className="bubble teal" aria-hidden="true" />
          <div className="bubble salmon" aria-hidden="true" />
          <div className="bubble yellow" aria-hidden="true" />
        </section>

        {/* Features */}
        <section id="start" className="features">
          <div className="feature-card">
            <h3>Track your spending</h3>
            <p>Ghi nhanh từng giao dịch, phân loại theo Needs/Wants/Savings.</p>
          </div>
          <div className="feature-card">
            <h3>Monthly budget</h3>
            <p>50/30/20 hoặc Zero-based, hiển thị chênh lệch theo thời gian thực.</p>
          </div>
          <div className="feature-card">
            <h3>Savings goals</h3>
            <p>Đặt mục tiêu, tự tính mức góp/tháng và tiến độ hoàn thành.</p>
          </div>
        </section>
      </main>
    </>
  );
};

export default HomeUser;
