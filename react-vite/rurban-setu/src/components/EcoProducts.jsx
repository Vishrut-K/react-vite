import React from "react";
import { Link } from "react-router-dom";
import "./EcoProducts.css";

const productsData = [
  {
    id: 1,
    name: "Handmade Jeans Bag",
    brand: "THE NATURE",
    price: 150,
    rating: 4.2,
    reviews: 255,
    img: "5(scrap).jpg",
    badge: "New",
  },
  {
    id: 2,
    name: "Paper Buckets 3 Set",
    brand: "INDIA MART",
    price: 499,
    rating: 4.4,
    reviews: 136,
    img: "5(paper).jpg",
    badge: "",
  },
  {
    id: 3,
    name: "Flower Wall Hanging",
    brand: "MARTIFY",
    price: 299,
    rating: 4.1,
    reviews: 89,
    img: "5(plastic).jpg",
    badge: "Sale",
  },
  {
    id: 4,
    name: "Pen Holder",
    brand: "ECO-PRO",
    price: 169,
    rating: 4.2,
    reviews: 156,
    img: "5(metal).jpg",
    badge: "",
  },
  {
    id: 5,
    name: "Eco-friendly Umbrella",
    brand: "EARTHY",
    price: 99,
    rating: 4.3,
    reviews: 356,
    img: "4(wrap).jpg",
    badge: "New",
  },
  {
    id: 6,
    name: "Wooden Side Chair",
    brand: "EARTHY",
    price: 351,
    rating: 4.3,
    reviews: 356,
    img: "4(scrap).jpg",
    badge: "",
  },
  {
    id: 7,
    name: "A HandBag",
    brand: "THE NATURE",
    price: 150,
    rating: 4.2,
    reviews: 255,
    img: "eco1.jpeg",
    badge: "New",
  },
  {
    id: 8,
    name: "Clothes Basket Set of 2",
    brand: "INDIA MART",
    price: 499,
    rating: 4.4,
    reviews: 136,
    img: "4(paper).jpg",
    badge: "",
  },
  {
    id: 9,
    name: "Potli Bags",
    brand: "MARTIFY",
    price: 299,
    rating: 4.1,
    reviews: 89,
    img: "eco3.jpeg",
    badge: "Sale",
  },
  {
    id: 10,
    name: "Pen Holder",
    brand: "ECO-PRO",
    price: 169,
    rating: 4.2,
    reviews: 156,
    img: "4(metal).jpg",
    badge: "",
  },
  {
    id: 11,
    name: "Eco-friendly",
    brand: "EARTHY",
    price: 99,
    rating: 4.3,
    reviews: 356,
    img: "3(wrap).jpg",
    badge: "New",
  },
  {
    id: 12,
    name: "Handmade Bookmarks",
    brand: "EARTHY",
    price: 351,
    rating: 4.3,
    reviews: 356,
    img: "3(scrap).jpg",
    badge: "",
  },
  {
    id: 13,
    name: "Handmade Jeans Bag",
    brand: "THE NATURE",
    price: 150,
    rating: 4.2,
    reviews: 255,
    img: "5(scrap).jpg",
    badge: "New",
  },
  {
    id: 14,
    name: "Ceramic Bowls",
    brand: "INDIA MART",
    price: 499,
    rating: 4.4,
    reviews: 136,
    img: "3(paper).jpg",
    badge: "",
  },
  {
    id: 15,
    name: "Plastic Geometry",
    brand: "MARTIFY",
    price: 299,
    rating: 4.1,
    reviews: 89,
    img: "3(plastic).jpg",
    badge: "Sale",
  },
  {
    id:16,
    name: "Innovative Lamp",
    brand: "ECO-PRO",
    price: 169,
    rating: 4.2,
    reviews: 156,
    img: "3(metal).jpg",
    badge: "",
  },
  {
    id: 17,
    name: "Eco-friendly Pouch",
    brand: "EARTHY",
    price: 99,
    rating: 4.3,
    reviews: 356,
    img: "2(wrap).jpg",
    badge: "New",
  },
  {
    id: 18,
    name: "Cloth Pouch",
    brand: "EARTHY",
    price: 351,
    rating: 4.3,
    reviews: 356,
    img: "2(scrap).jpg",
    badge: "",
  }
];

const EcoProducts = () => {
  return (
    <div>
      {/* ===== TOP NAVBAR ===== */}
      <header className="header-top">
        <div className="logo-text">
          <div className="top">Rurban</div>
          <div className="bottom">Setu</div>
        </div>
        <div className="search-container">
          <div className="search-box">
            <input type="text" placeholder="Search products..." />
            <button>🔍</button>
          </div>
        </div>
        <nav className="top-nav">
                <Link to="/" className="nav-link-top">
                  Home
                </Link>
                <Link to="/about" className="nav-link-top">
                  About
                </Link>
                <Link to="/contact" className="nav-link-top">
                  Contact
                </Link>
                <Link to="/cart" className="nav-link-top">
                  🛒 Cart
                </Link>
                <Link to="/account" className="nav-link-top">
                  👤 Account
                </Link>
              </nav>
            </header>

      {/* ===== CATEGORY NAVBAR ===== */}
      <nav className="categories-navbar">
        <div className="categories-list">
          <Link to="/food" className="category-item">Food</Link>
          <Link to="/jewellery" className="category-item">Jewellery</Link>
          <Link to="/clothing" className="category-item">Clothing & Footwear</Link>
          <Link to="/handicrafts" className="category-item">Handicrafts</Link>
          <Link to="/eco-products" className="category-item">Eco-Products</Link>
          <Link to="/wellness" className="category-item">Wellness & Skincare</Link>
        </div>
      </nav>

      {/* ===== PAGE HEADER ===== */}
      <div className="page-header">
        <div className="page-header-content">
          <div className="page-header-text">
            <h1>Eco-Friendly Products</h1>
            <p>Eco-friendly essentials that care for you and the planet.</p>
          </div>
          <div className="page-header-image">
            <img
              src="/Go Green in 2025_ 10 Eco-Friendly Craft Materials.jpg"
              alt="Eco-friendly products"
              onError={(e) => {
                e.target.src =
                  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='500' height='350'%3E%3Crect width='500' height='350' fill='%23f0e6d6'/%3E%3Ctext x='250' y='175' text-anchor='middle' dominant-baseline='middle' font-family='Arial' font-size='18' fill='%231f3b2e'%3EEco-Friendly Products%3C/text%3E%3C/svg%3E";
              }}
            />
          </div>
        </div>
      </div>

      {/* ===== PRODUCTS GRID ===== */}
      <div className="products-grid">
  {productsData.map((product) => (
    <div key={product.id} className="product-card">
      <div className="product-image">
        <img src={`/${product.img}`} alt={product.name} />  {/* YEH CHANGE KIYA */}
        {product.badge && (
          <div className={`product-badge ${product.badge === "Sale" ? "sale" : "new"}`}>
            {product.badge}
          </div>
        )}
        <button className="product-wishlist">♡</button>
      </div>
      <div className="product-info">
        <div className="product-brand">{product.brand}</div>
        <h3 className="product-name">{product.name}</h3>
        <div className="product-rating">
          {"★".repeat(Math.floor(product.rating))}
          {"☆".repeat(5 - Math.floor(product.rating))}
          <span className="rating-text">
            {product.rating} | {product.reviews} reviews
          </span>
        </div>
        <div className="product-price">Rs. {product.price}</div>
        <div className="product-delivery">Free Delivery</div>
      </div>
    </div>
  ))}
</div>
    </div>
  );
};

export default EcoProducts;