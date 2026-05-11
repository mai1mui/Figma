import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../../lib/api";
import "./LoginPage.css";

export default function LoginPage() {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setErr("");
    if (!email || !password) {
      setErr("Vui lòng nhập email và mật khẩu.");
      return;
    }
    try {
      setLoading(true);
      const res = await api.post("/api/login", { email, password });
      // Trả về { user, token? }
      const { user, token } = res;
      // Lưu (dùng AuthContext của bạn nếu có)
      localStorage.setItem(
        "fiman_auth",
        JSON.stringify({ token: token || null, user })
      );
      nav("/admin");
    } catch (e2) {
      setErr(e2.message || "Đăng nhập thất bại.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-wrap">
      <div className="login-card fade-up">
        <div className="brand-head">
          <div className="logo-dot">F</div>
          <div>
            <div className="brand-name">FIMAN</div>
            <div className="brand-sub">Finance Manager</div>
          </div>
        </div>

        <h1 className="title">Đăng nhập</h1>

        <form onSubmit={handleSubmit} className="form">
          <label className="field">
            <span>Email</span>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />
          </label>

          <label className="field">
            <span>Mật khẩu</span>
            <div className="pw-box">
              <input
                type={showPw ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />
              <button
                type="button"
                className="pw-toggle"
                onClick={() => setShowPw((s) => !s)}
                aria-label="Toggle password"
              >
                {showPw ? "🙈" : "👁️"}
              </button>
            </div>
          </label>

          {err && <div className="error">{err}</div>}

          <button className="btn primary" type="submit" disabled={loading}>
            {loading ? "Đang đăng nhập..." : "Đăng nhập"}
          </button>
        </form>

        <div className="foot-links">
          <Link to="/forgot">Quên mật khẩu?</Link>
        </div>
      </div>
    </div>
  );
}
