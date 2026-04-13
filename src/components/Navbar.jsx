import { NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { count } = useCart();

  return (
    <nav>
      {/* Logo */}
      <NavLink to="/" className="nav-logo">
        🪀 Toyland
      </NavLink>

      {/* Nav links */}
      <div className="nav-links">
        <NavLink
          to="/"
          end
          className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
        >
          Shop
        </NavLink>

        <NavLink
          to="/cart"
          className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
        >
          My Cart
        </NavLink>

        <NavLink to="/cart" className="cart-icon-btn">
          🛒
          {count > 0 && <span className="cart-count">{count}</span>}
        </NavLink>
      </div>
    </nav>
  );
}
