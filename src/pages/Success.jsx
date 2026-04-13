import { useNavigate } from "react-router-dom";

export default function Success() {
  const navigate = useNavigate();

  return (
    <main>
      <div className="success-view">
        <span className="success-icon">🎊</span>
        <h2 className="success-title">Order Placed!</h2>
        <p className="success-desc">
          Thank you for shopping at Toyland! Your toys are being packed with
          love and will be delivered to you soon. 🚚
        </p>
        <button className="continue-btn" onClick={() => navigate("/")}>
          🛍️ Continue Shopping
        </button>
      </div>
    </main>
  );
}
