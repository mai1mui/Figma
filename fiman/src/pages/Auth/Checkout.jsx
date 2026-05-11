// ============================ src/pages/checkout.jsx ============================
import React, { useMemo, useState } from "react";
import "./Checkout.css";

export default function Checkout() {
  const [form, setForm] = useState({ name: "", email: "", plan: "pro" });
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  const price = useMemo(() => {
    return form.plan === "basic" ? 0 : form.plan === "pro" ? 99000 : 199000; // VND demo
  }, [form.plan]);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  };

  const pay = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      // gọi API thật của bạn ở đây
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, amount: price }),
      });
      if (!res.ok) throw new Error("request failed");
      setDone(true);
    } catch (err) {
      alert("Thanh toán demo thất bại. Kiểm tra API /api/checkout.");
    } finally {
      setBusy(false);
    }
  };

  if (done) {
    return (
      <main className="checkout container fade-up">
        <div className="success">
          <div className="icon">✓</div>
          <h2>Thanh toán thành công</h2>
          <p>Chào mừng bạn đến với gói {form.plan.toUpperCase()} của FIMAN!</p>
        </div>
      </main>
    );
  }

  return (
    <main className="checkout container fade-up">
      <div className="co-grid">
        <section className="co-summary hover-raise">
          <h2>Đơn hàng</h2>
          <div className="row">
            <span>Gói</span>
            <select name="plan" value={form.plan} onChange={onChange}>
              <option value="basic">Basic (miễn phí)</option>
              <option value="pro">Pro</option>
              <option value="teams">Teams</option>
            </select>
          </div>
          <div className="row">
            <span>Tạm tính</span>
            <b>{price.toLocaleString("vi-VN")} đ</b>
          </div>
          <div className="row total">
            <span>Tổng</span>
            <b>{price.toLocaleString("vi-VN")} đ</b>
          </div>
          <p className="muted">Giá demo để minh hoạ UI.</p>
        </section>

        <section className="co-form hover-raise">
          <h2>Thông tin thanh toán</h2>
          <form onSubmit={pay} className="pay-form">
            <label>
              Họ tên
              <input
                className="input"
                name="name"
                value={form.name}
                onChange={onChange}
                placeholder="Nguyễn Văn A"
                required
              />
            </label>
            <label>
              Email
              <input
                className="input"
                type="email"
                name="email"
                value={form.email}
                onChange={onChange}
                placeholder="you@example.com"
                required
              />
            </label>

            <button className="btn-primary pulse" disabled={busy}>
              {busy ? "Đang xử lý..." : `Thanh toán ${price.toLocaleString("vi-VN")} đ`}
            </button>
            <div className="secure muted">Kết nối an toàn • Demo UI</div>
          </form>
        </section>
      </div>

      {/* decor */}
      <div className="bubble teal" aria-hidden="true" />
      <div className="bubble salmon" aria-hidden="true" />
      <div className="bubble yellow" aria-hidden="true" />
    </main>
  );
}
