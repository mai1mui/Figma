// ========================= src/pages/ForgotPasword.jsx =========================
import React, { useState } from "react";
import "./ForgotPasword.css";

export default function ForgotPasword() {
  const [form, setForm] = useState({ accountId: "", email: "" });
  const [status, setStatus] = useState({ loading: false, ok: null, msg: "" });

  const canSubmit = form.accountId.trim() !== "" || form.email.trim() !== "";

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!canSubmit) return;
    setStatus({ loading: true, ok: null, msg: "" });
    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Request failed");
      const data = await res.json().catch(() => ({}));
      setStatus({
        loading: false,
        ok: true,
        msg:
          data.message ||
          "Nếu email/Account hợp lệ, liên kết đặt lại mật khẩu đã được gửi.",
      });
    } catch (err) {
      setStatus({ loading: false, ok: false, msg: "Có lỗi xảy ra, thử lại sau." });
    }
  };

  return (
    <main className="page-auth fade-up">
      <section className="auth-card hover-raise">
        <h1 className="title">
          Quên mật khẩu <span className="brand">FIMAN</span>
        </h1>
        <p className="sub">
          Nhập <b>Account ID</b> hoặc <b>Email</b> để nhận liên kết đặt lại mật khẩu.
        </p>

        <form onSubmit={onSubmit} className="auth-form">
          <div className="field">
            <label htmlFor="accountId">Account ID</label>
            <input
              id="accountId"
              name="accountId"
              value={form.accountId}
              onChange={onChange}
              placeholder="VD: ADM001 hoặc U002"
              className="input"
              autoComplete="username"
            />
          </div>

          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              name="email"
              value={form.email}
              onChange={onChange}
              placeholder="you@example.com"
              className="input"
              autoComplete="email"
            />
          </div>

          <button
            className="btn-primary pulse"
            type="submit"
            disabled={!canSubmit || status.loading}
          >
            {status.loading ? "Đang gửi..." : "Gửi liên kết"}
          </button>

          {status.msg && (
            <div className={`note ${status.ok ? "ok" : "err"}`}>{status.msg}</div>
          )}

          <div className="hint">
            <span className="dot" />
            Nếu tài khoản đang dùng mật khẩu khởi tạo theo mẫu
            <code> TênViếtHoa@123 </code> (ví dụ: <b>Minh@123</b>), bạn nên
            đổi ngay sau khi đăng nhập.
          </div>
        </form>

        {/* bubbles */}
        <div className="bubble teal" aria-hidden="true" />
        <div className="bubble salmon" aria-hidden="true" />
        <div className="bubble yellow" aria-hidden="true" />
      </section>
    </main>
  );
}
