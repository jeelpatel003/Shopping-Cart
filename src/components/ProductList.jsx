import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useCart } from "../context/CartContext";

// Static toy data — in a real app this could come from an API like:
// const res = await axios.get("https://your-toy-api.com/toys");
const TOY_DATA = [
  { id: 1, title: "LEGO City Space Set",     category: "Building",      price: 799,  rating: 4.8, image: "https://m.media-amazon.com/images/I/81eEfLUb0RL.jpg", description: "Build an amazing space station with rockets, astronauts, and rovers. 650+ pieces for endless fun!" },
  { id: 2, title: "Stuffed Teddy Bear",       category: "Plushies",      price: 349,  rating: 4.9, image: "https://m.media-amazon.com/images/I/61fwcBkXVOL._AC_UF1000,1000_QL80_.jpg", description: "Super soft 40cm teddy bear made with child-safe materials. Perfect bedtime companion!" },
  { id: 3, title: "Remote Control Car",       category: "Vehicles",      price: 1199, rating: 4.7, image: "https://finebuy.co.in/wp-content/uploads/2023/06/jeep14.webp", description: "Turbo-speed RC car with 2.4GHz remote, 360° rotation, LED lights, and rechargeable battery." },
  { id: 4, title: "Magic Drawing Board",      category: "Creative",      price: 249,  rating: 4.6, image: "https://www.mabelandfox.com/cdn/shop/files/liewood-zora-magic-lcd-drawing-board-tuscany-rose-64510245765496_1800x1800.jpg?v=1771552967", description: "Mess-free magnetic drawing board. Draw, erase, repeat! Great for creativity and fine motor skills." },
  { id: 5, title: "Puzzle Adventure Kit",     category: "Puzzles",       price: 449,  rating: 4.5, image: "https://m.media-amazon.com/images/I/81IqTw9ealL._AC_UF1000,1000_QL80_.jpg", description: "3D puzzle set with 3 different themed scenes. 200 pieces total. Builds patience and problem-solving." },
  { id: 6, title: "Dinosaur Figure Set",      category: "Action Figures",price: 599,  rating: 4.8, image: "https://m.media-amazon.com/images/I/8118-K71PlL._AC_UF1000,1000_QL80_.jpg", description: "Set of 12 realistic dinosaur figures with hand-painted details, perfect for imaginative play." },
  { id: 7, title: "Mini Kitchen Playset",     category: "Pretend Play",  price: 1599, rating: 4.9, image: "https://m.media-amazon.com/images/I/71QGh2PItnL.jpg", description: "Complete toy kitchen with 25 accessories. Realistic sounds, opening doors, and working knobs!" },
  { id: 8, title: "Glow-in-Dark Stars",       category: "Room Decor",    price: 199,  rating: 4.7, image: "https://i.etsystatic.com/7831577/r/il/8d8a9c/2144291611/il_570xN.2144291611_my00.jpg", description: "Set of 200 adhesive glow stars for the ceiling. Safe, non-toxic, and reusable." },
];

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [search, setSearch]     = useState("");
  const { addToCart, cart }     = useCart();
  const navigate                = useNavigate();

  // Simulate Axios API call with local data
  useEffect(() => {
    // Replace the line below with a real API call, e.g.:
    // axios.get("https://your-api.com/toys").then(res => setProducts(res.data));
    axios.get("https://jsonplaceholder.typicode.com/todos/1")  // dummy call to show axios usage
      .then(() => {
        setProducts(TOY_DATA);   // use our toy data
        setLoading(false);
      })
      .catch(() => {
        setProducts(TOY_DATA);   // fallback
        setLoading(false);
      });
  }, []);

  const filtered = products.filter(
    (p) =>
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <main>
        <div className="empty-state">
          <div className="empty-icon">⏳</div>
          <h3>Loading Toys...</h3>
        </div>
      </main>
    );
  }

  return (
    <main>
      {/* Hero Banner */}
      <div className="hero">
        <h1>Welcome to Toyland! 🎉</h1>
        <p>Discover amazing toys for every age. Free delivery on orders above ₹999!</p>
        <span className="hero-emoji">🎁</span>
      </div>

      {/* Search Bar */}
      <div className="search-bar">
        <input
          className="search-input"
          placeholder="🔍  Search toys, categories..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Product Grid */}
      <h2 className="section-title">{filtered.length} Toys Available</h2>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🔍</div>
          <h3>No toys found</h3>
          <p>Try a different search term</p>
        </div>
      ) : (
        <div className="products-grid">
          {filtered.map((product) => {
            const inCart = cart.some((i) => i.id === product.id);
            return (
              <div
                key={product.id}
                className="product-card"
                onClick={() => navigate(`/product/${product.id}`)}
              >
                <div className="product-img">
                  <img src={product.image} alt={product.name} />
                </div>
                <div className="product-info">
                  <span className="product-cat">{product.category}</span>
                  <div className="product-title">{product.title}</div>
                  <div className="product-price">₹{product.price}</div>
                  <button
                    className={`add-btn ${inCart ? "added" : ""}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      addToCart(product);
                    }}
                  >
                    {inCart ? "✓ Added to Cart" : "+ Add to Cart"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}
