import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

const PAYMENT_OPTIONS = [
  { value: "card",   icon: "💳", label: "Credit / Debit Card" },
  { value: "upi",    icon: "📱", label: "UPI / GPay" },
  { value: "cod",    icon: "💵", label: "Cash on Delivery" },
  { value: "wallet", icon: "👛", label: "Paytm Wallet" },
];

export default function Checkout() {
  const navigate = useNavigate();
  const { cart, total, clearCart } = useCart();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
    payment: "card",
  });

  const [errors, setErrors] = useState({});

  const upd = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  // Basic validation
  const validate = () => {
    const e = {};
    if (!form.name.trim())    e.name    = "Name is required";
    if (!form.email.trim())   e.email   = "Email is required";
    if (!form.address.trim()) e.address = "Address is required";
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length > 0) {
      setErrors(e);
      return;
    }
    clearCart();
    navigate("/success");
  };

  if (cart.length === 0) {
    return (
      <main>
        <div className="checkout-view">
          <div className="empty-state">
            <div className="empty-icon">🛒</div>
            <h3>Nothing to checkout!</h3>
            <button className="continue-btn" onClick={() => navigate("/")}>
              Shop Now
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main>
      <div className="checkout-view">
        <button className="back-btn" onClick={() => navigate("/cart")}>
          ← Back to Cart
        </button>

        <div className="checkout-card">
          <h2 className="checkout-title">📦 Checkout</h2>

          {/* Name */}
          <div className="form-group">
            <label className="form-label">Full Name *</label>
            <input
              className="form-input"
              placeholder="Your full name"
              value={form.name}
              onChange={(e) => upd("name", e.target.value)}
            />
            {errors.name && <p style={{ color: "red", fontSize: 13, marginTop: 4 }}>{errors.name}</p>}
          </div>

          {/* Email & Phone */}
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Email *</label>
              <input
                className="form-input"
                type="email"
                placeholder="email@example.com"
                value={form.email}
                onChange={(e) => upd("email", e.target.value)}
              />
              {errors.email && <p style={{ color: "red", fontSize: 13, marginTop: 4 }}>{errors.email}</p>}
            </div>
            <div className="form-group">
              <label className="form-label">Phone</label>
              <input
                className="form-input"
                type="tel"
                placeholder="10-digit number"
                value={form.phone}
                onChange={(e) => upd("phone", e.target.value)}
              />
            </div>
          </div>

          {/* Address */}
          <div className="form-group">
            <label className="form-label">Delivery Address *</label>
            <input
              className="form-input"
              placeholder="House No, Street, Area"
              value={form.address}
              onChange={(e) => upd("address", e.target.value)}
            />
            {errors.address && <p style={{ color: "red", fontSize: 13, marginTop: 4 }}>{errors.address}</p>}
          </div>

          {/* City & PIN */}
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">City</label>
              <input
                className="form-input"
                placeholder="City"
                value={form.city}
                onChange={(e) => upd("city", e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label">PIN Code</label>
              <input
                className="form-input"
                placeholder="6-digit PIN"
                value={form.pincode}
                onChange={(e) => upd("pincode", e.target.value)}
              />
            </div>
          </div>

          {/* Payment Method */}
          <div className="form-group">
            <label className="form-label">Payment Method</label>
            <div className="payment-options">
              {PAYMENT_OPTIONS.map(({ value, icon, label }) => (
                <div
                  key={value}
                  className={`payment-opt ${form.payment === value ? "selected" : ""}`}
                  onClick={() => upd("payment", value)}
                >
                  <span className="payment-icon">{icon}</span>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Order summary */}
          <div style={{ background: "var(--bg)", borderRadius: 12, padding: 16, marginTop: 8 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 800 }}>
              <span>Order Total</span>
              <span style={{ color: "var(--accent)" }}>₹{total + (total >= 999 ? 0 : 99)}</span>
            </div>
            <div style={{ color: "var(--muted)", fontSize: 13, marginTop: 4 }}>
              {cart.length} item(s) · {form.payment.toUpperCase()} payment
            </div>
          </div>

          <button className="place-btn" onClick={handleSubmit}>
            🎉 Place Order
          </button>
        </div>
      </div>
    </main>
  );
}
