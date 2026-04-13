import { createContext, useContext, useState, useCallback } from "react";

// 1. Create the context
const CartContext = createContext();

// 2. Custom hook for easy access
export function useCart() {
  return useContext(CartContext);
}

// 3. Provider component — wraps the whole app
export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  // Add item (or increase qty if already in cart)
  const addToCart = useCallback((product) => {
    setCart((prev) => {
      const exists = prev.find((i) => i.id === product.id);
      if (exists) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  }, []);

  // Remove item completely
  const removeFromCart = useCallback((id) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  }, []);

  // Increase or decrease qty
  const updateQty = useCallback((id, delta) => {
    setCart((prev) =>
      prev.map((i) =>
        i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i
      )
    );
  }, []);

  // Clear cart after order
  const clearCart = useCallback(() => setCart([]), []);

  // Derived values
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const count = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, updateQty, clearCart, total, count }}
    >
      {children}
    </CartContext.Provider>
  );
}
