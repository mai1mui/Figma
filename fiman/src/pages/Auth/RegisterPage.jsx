import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../../lib/api";
import "./RegisterPage.css";

export default function Register() {
  const nav = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [showPw2, setShowPw2] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errs, setErrs] = useState({});

  function validate() {
    const e = {};
    if (!name.trim()) e.name = "Vui lòng nhập tên.";
    if (!email.trim()) e.email = "Vui lòng nhập email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Email không hợp lệ.";
    if (!pw) e.pw = "Vui lòng nhập mật khẩu.";
    else if (pw.length < 8) e.pw = "Mật khẩu tối thiểu 8 ký tự.";
    if (pw2 !== pw) e.pw2 = "Xác nhận mật khẩu chưa khớp.";
    return e;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const e2 = validate();
    setErrs(e2);
    if (Object.keys(e2).length) return;

    try {
      setLoading(true);
      // BE nên tạo AccountID & hash mật khẩu.
      const res = await api.post("/api/register", {
        name,
        email,
        password: pw,
      });

      // Nếu BE trả {message, user} coi như thành công
      if (res?.message) {
        // chuyển sang trang đăng nhập (có thể truyền state để hiển thị "đăng ký thành công")
        nav("/login", { state: { justRegistered: true, email } });
      } else {
        // fallback
        nav("/login");
      }
    } catch (err) {
      setErrs({ server: err.message || "Đăng ký thất bại." });
    } finally {
      setLoading(false);
    }
  }

  // hiển thị độ mạnh mật khẩu (đơn giản)
  const pwScore =
    (!pw ? 0 : (pw.length >= 8) + /[A-Z]/.test(pw) + /[a-z]/.test(pw) + /\d/.test(pw) + /[^A-Za-z0-9]/.test(pw));
  const pwLabel = ["Yếu", "Yếu", "Trung bình", "Khá", "Mạnh", "Rất mạnh"][pwScore];

  return (
    <div className="reg-wrap">
      <div className="reg-card rise">
        <div className="brand-head">
          <div className="logo-dot">F</div>
          <div>
            <div className="brand-name">FIMAN</div>
            <div className="brand-sub">Finance Manager</div>
          </div>
        </div>

        <h1 className="title">Tạo tài khoản</h1>

        <form onSubmit={handleSubmit} className="form">
          <label className="field">
            <span>Họ và tên</span>
            <input
              type="text"
              placeholder="Nguyễn Văn A"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            {errs.name && <small className="err">{errs.name}</small>}
          </label>

          <label className="field">
            <span>Email</span>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />
            {errs.email && <small className="err">{errs.email}</small>}
          </label>

          <label className="field">
            <span>Mật khẩu</span>
            <div className="pw-box">
              <input
                type={showPw ? "text" : "password"}
                placeholder="••••••••"
                value={pw}
                onChange={(e) => setPw(e.target.value)}
                autoComplete="new-password"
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
            <div className={`pw-meter s${pwScore}`}>
              <div className="bar" />
              <div className="bar" />
              <div className="bar" />
              <div className="bar" />
              <div className="bar" />
              <span className="pw-label">{pw ? pwLabel : ""}</span>
            </div>
            {errs.pw && <small className="err">{errs.pw}</small>}
          </label>

          <label className="field">
            <span>Nhập lại mật khẩu</span>
            <div className="pw-box">
              <input
                type={showPw2 ? "text" : "password"}
                placeholder="••••••••"
                value={pw2}
                onChange={(e) => setPw2(e.target.value)}
                autoComplete="new-password"
              />
              <button
                type="button"
                className="pw-toggle"
                onClick={() => setShowPw2((s) => !s)}
                aria-label="Toggle password confirm"
              >
                {showPw2 ? "🙈" : "👁️"}
              </button>
            </div>
            {errs.pw2 && <small className="err">{errs.pw2}</small>}
          </label>

          {errs.server && <div className="server-err">{errs.server}</div>}

          <button className="btn primary" type="submit" disabled={loading}>
            {loading ? "Đang tạo..." : "Đăng ký"}
          </button>
        </form>

        <div className="foot">
          Đã có tài khoản? <Link to="/login">Đăng nhập</Link>
        </div>
      </div>
    </div>
  );
}
