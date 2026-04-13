import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart, removeFromCart, updateQty, total } = useCart();
  const navigate = useNavigate();

  const delivery = total >= 999 ? 0 : 99;
  const grandTotal = total + delivery;

  if (cart.length === 0) {
    return (
      <main>
        <div className="cart-view">
          <h2 className="section-title">Your Cart</h2>
          <div className="empty-state">
            <div className="empty-icon">🛒</div>
            <h3>Your cart is empty!</h3>
            <p>Add some amazing toys to get started.</p>
            <button
              className="continue-btn"
              style={{ marginTop: 16 }}
              onClick={() => navigate("/")}
            >
              Browse Toys
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main>
      <div className="cart-view">
        <h2 className="section-title">Your Cart ({cart.length} items)</h2>

        {/* Cart Items */}
        {cart.map((item) => (
          <div key={item.id} className="cart-item">
            {/* Emoji thumbnail */}
            <div className="cart-item-img">
              <img src={item.image} alt={item.title} />
            </div>

            {/* Name & price */}
            <div className="cart-item-info">
              <div className="cart-item-title">{item.title}</div>
              <div className="cart-item-price">₹{item.price} each</div>
            </div>

            {/* Quantity controls */}
            <div className="qty-controls">
              <button className="qty-btn" onClick={() => updateQty(item.id, -1)}>−</button>
              <span className="qty-val">{item.qty}</span>
              <button className="qty-btn" onClick={() => updateQty(item.id, +1)}>+</button>
            </div>

            {/* Line total */}
            <div className="item-total">₹{item.price * item.qty}</div>

            {/* Remove */}
            <button className="remove-btn" onClick={() => removeFromCart(item.id)}>✕</button>
          </div>
        ))}

        {/* Order Summary */}
        <div className="cart-summary">
          <div className="cart-summary-row">
            <span>Subtotal</span>
            <span>₹{total}</span>
          </div>
          <div className="cart-summary-row">
            <span>Delivery</span>
            <span className={delivery === 0 ? "free-delivery" : ""}>
              {delivery === 0 ? "FREE 🎉" : `₹${delivery}`}
            </span>
          </div>
          {delivery > 0 && (
            <div className="cart-summary-row" style={{ color: "var(--muted)", fontSize: 13 }}>
              <span>Add ₹{999 - total} more for free delivery!</span>
            </div>
          )}
          <div className="cart-summary-total">
            <span>Total</span>
            <span>₹{grandTotal}</span>
          </div>
          <button className="checkout-btn" onClick={() => navigate("/checkout")}>
            ✨ Proceed to Checkout
          </button>
        </div>
      </div>
    </main>
  );
}
