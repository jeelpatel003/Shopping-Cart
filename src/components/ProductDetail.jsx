import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useCart } from "../context/CartContext";

// Same toy data — in a real app you'd call:
// axios.get(`https://your-api.com/toys/${id}`)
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

export default function ProductDetail() {
  const { id }            = useParams();           // gets :id from URL
  const navigate          = useNavigate();
  const { addToCart, cart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call: axios.get(`https://your-api.com/toys/${id}`)
    setLoading(true);
    setTimeout(() => {
      const found = TOY_DATA.find((t) => t.id === Number(id));
      setProduct(found || null);
      setLoading(false);
    }, 300);
  }, [id]);

  if (loading) {
    return (
      <main>
        <div className="empty-state">
          <div className="empty-icon">⏳</div>
          <h3>Loading...</h3>
        </div>
      </main>
    );
  }

  if (!product) {
    return (
      <main>
        <div className="empty-state">
          <div className="empty-icon">😕</div>
          <h3>Toy not found</h3>
          <button className="continue-btn" onClick={() => navigate("/")}>
            Back to Shop
          </button>
        </div>
      </main>
    );
  }

  const inCart = cart.some((i) => i.id === product.id);

  return (
    <main>
      <div className="detail-view">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← Back
        </button>

        <div className="detail-content">
          {/* Product Image */}
          <div className="detail-img">
            <img src={product.image} alt={product.name} />
          </div>

          {/* Product Info */}
          <div>
            <span className="detail-cat">{product.category}</span>
            <h2 className="detail-title">{product.title}</h2>
            <div className="detail-rating">
              {"★".repeat(Math.floor(product.rating))} {product.rating}
            </div>
            <p className="detail-desc">{product.description}</p>
            <div className="detail-price">₹{product.price}</div>
            <button
              className="detail-add-btn"
              onClick={() => addToCart(product)}
            >
              {inCart ? "✓ Added! Add Again" : "🛒 Add to Cart"}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
