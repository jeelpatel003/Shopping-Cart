# 🪀 Toyland — React Toy Shop App

A full-featured toy shop built with **React + Vite**, covering all concepts from Practical 7.

---

## 🚀 How to Run

```bash
# Step 1 — Install dependencies
npm install

# Step 2 — Start the dev server
npm run dev

# Open http://localhost:5173 in your browser
```

---

## 📁 Project Structure

```
toy-shop/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── main.jsx              ← App entry point
    ├── App.jsx               ← Router setup
    ├── index.css             ← Global styles
    ├── context/
    │   └── CartContext.jsx   ← Global state (Context API)
    ├── components/
    │   ├── Navbar.jsx        ← Navigation bar
    │   ├── ProductList.jsx   ← Home page — all toys (uses Axios)
    │   ├── ProductDetail.jsx ← Single toy detail page
    │   ├── Cart.jsx          ← Cart page
    │   └── Checkout.jsx      ← Checkout form
    └── pages/
        └── Success.jsx       ← Order success page
```

---

## ✅ Features Implemented

| Feature | How |
|---|---|
| Product List | `ProductList.jsx` with grid layout |
| Product Detail | `ProductDetail.jsx` using `useParams()` |
| Shopping Cart | `Cart.jsx` with qty controls + remove |
| Checkout Form | `Checkout.jsx` with validation |
| Routing | `react-router-dom` v6 |
| API Integration | `axios` in `ProductList` + `ProductDetail` |
| Global State | Context API in `CartContext.jsx` |

---

## 🔗 Routes

| Path | Component |
|---|---|
| `/` | ProductList |
| `/product/:id` | ProductDetail |
| `/cart` | Cart |
| `/checkout` | Checkout |
| `/success` | Success |

---

## 📦 Packages Used

```bash
npm install react-router-dom axios
```
