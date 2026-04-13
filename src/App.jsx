import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import Navbar       from "./components/Navbar";
import ProductList  from "./components/ProductList";
import ProductDetail from "./components/ProductDetail";
import Cart         from "./components/Cart";
import Checkout     from "./components/Checkout";
import Success      from "./pages/Success";

function App() {
  return (
    // CartProvider wraps everything so all pages share cart state
    <CartProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/"              element={<ProductList />}  />
          <Route path="/product/:id"   element={<ProductDetail />} />
          <Route path="/cart"          element={<Cart />}          />
          <Route path="/checkout"      element={<Checkout />}      />
          <Route path="/success"       element={<Success />}       />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
