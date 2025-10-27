import React from "react";
import "./Wellness.css";
import { Link } from "react-router-dom";

// Example product data
const products = [
  {
    id: 1,
    name: "Organic Face Cream",
    brand: "Nature's Bliss",
    img: "7.jpeg",
    rating: 4.5,
    reviews: 120,
    price: 799,
    badge: "New"
  },
  {
    id: 2,
    name: "Delicate Facial Cleanser",
    brand: "Green Leaf",
    img: "8.jpeg",
    rating: 4.2,
    reviews: 85,
    price: 499
  },
  {
    id: 3,
    name: "Amalkyadi Churna",
    brand: "Pure Aroma",
    img: "10.jpeg",
    rating: 4.8,
    reviews: 200,
    price: 1299,
    badge: "Sale"
  },
  {
    id: 4,
    name: "Organic Honey",
    brand: "Nature's Bliss",
    img: "11.jpeg",
    rating: 4.5,
    reviews: 120,
    price: 799,
    badge: "New"
  },
  {
    id: 5,
    name: "Aloevera Handmade Soaps",
    brand: "Green Leaf",
    img: "14.jpeg",
    rating: 4.2,
    reviews: 85,
    price: 499
  },
  {
    id: 6,
    name: "Soothing Gel",
    brand: "Pure Aroma",
    img: "15.jpeg",
    rating: 4.8,
    reviews: 200,
    price: 1299,
    badge: "Sale"
  },
  {
    id: 7,
    name: "Ketu Advance",
    brand: "Nature's Bliss",
    img: "19.jpeg",
    rating: 4.5,
    reviews: 120,
    price: 799,
    badge: "New"
  },
  {
    id: 8,
    name: "Herbal Soap",
    brand: "Green Leaf",
    img: "16.jpeg",
    rating: 4.2,
    reviews: 85,
    price: 499
  },
  {
    id: 9,
    name: "Massage Oil",
    brand: "Pure Aroma",
    img: "20.jpeg",
    rating: 4.8,
    reviews: 200,
    price: 1299,
    badge: "Sale"
  },
  {
    id: 10,
    name: "Skin Lightning Oil",
    brand: "Nature's Bliss",
    img: "21.jpeg",
    rating: 4.5,
    reviews: 120,
    price: 799,
    badge: "New"
  },
  {
    id: 11,
    name: "Herbal Hair Oil",
    brand: "Green Leaf",
    img: "22.jpeg",
    rating: 4.2,
    reviews: 85,
    price: 499
  },
  {
    id: 12,
    name: "Kukumadi Thailamt",
    brand: "Pure Aroma",
    img: "27.jpeg",
    rating: 4.8,
    reviews: 200,
    price: 1299,
    badge: "Sale"
  },
  {
    id: 13,
    name: "Peptide Serum",
    brand: "Nature's Bliss",
    img: "28.jpeg",
    rating: 4.5,
    reviews: 120,
    price: 799,
    badge: "New"
  },
  {
    id: 14,
    name: "Hair Cleanser",
    brand: "Green Leaf",
    img: "29.jpeg",
    rating: 4.2,
    reviews: 85,
    price: 499
  },
  {
    id: 15,
    name: "Face Oil",
    brand: "Pure Aroma",
    img: "30.jpeg",
    rating: 4.8,
    reviews: 200,
    price: 1299,
    badge: "Sale"
  },
   {
    id: 16,
    name: "Body Lotion",
    brand: "Green Leaf",
    img: "32.jpeg",
    rating: 4.2,
    reviews: 85,
    price: 499
  },
  {
    id: 17,
    name: "Coconut Oil",
    brand: "Pure Aroma",
    img: "33.jpeg",
    rating: 4.8,
    reviews: 200,
    price: 1299,
    badge: "Sale"
  },
  {
    id: 18,
    name: "Geranium Tanning Moisturizer",
    brand: "Nature's Bliss",
    img: "34.jpeg",
    rating: 4.5,
    reviews: 120,
    price: 799,
    badge: "New"
  },
  {
    id: 19,
    name: "Tomato Seed Oil",
    brand: "Green Leaf",
    img: "26.jpeg",
    rating: 4.2,
    reviews: 85,
    price: 499
  },
  {
    id: 15,
    name: "MalaiMoh",
    brand: "Pure Aroma",
    img: "35.jpeg",
    rating: 4.8,
    reviews: 200,
    price: 1299,
    badge: "Sale"
  },
  
  // add more products here
];

const Wellness = () => {
  return (
    <div>
      {/* HEADER */}
       <header className="header-top">
        {/* LOGO */}
        <div className="logo-text">
          <span className="top">Rurban</span>
          <span className="bottom">Setu</span>
        </div>

        {/* SEARCH BAR */}
        <div className="search-container">
          <div className="search-box">
            <input
              type="text"
              placeholder="Search for jewelry, accessories..."
            />
            <button>
              <i className="fa fa-search"></i>
            </button>
          </div>
        </div>

        {/* NAV LINKS */}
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


      {/* PAGE HEADER */}
      <div className="page-header">
        <div className="page-header-content">
          <div className="page-header-text">
            <h1>Nurture Your Body, Naturally</h1>
            <p>Pure ingredients, pure self-care.</p>
          </div>
          <div className="page-header-image">
            <img
              src="./_Ultimate Organic Skincare Routine for Dry Skin_ Nourish and Hydrate Naturally_.jpg"
              alt="Wellness Products"
              onError={(e) =>
                (e.currentTarget.src =
                  "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22500%22 height=%22350%22 viewBox=%220 0 500 350%22%3E%3Crect width=%22500%22 height=%22350%22 fill=%22%23f0e6d6%22/%3E%3Ctext x=%22250%22 y=%22175%22 text-anchor=%22middle%22 dominant-baseline=%22middle%22 font-family=%22Arial%22 font-size=%2218%22 fill=%22%231f3b2e%22%3EWellness Products%3C/text%3E%3C/svg%3E")
              }
            />
          </div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="main-content">
        <div className="products-section">
          <div className="products-header">
            <div className="products-count">
              <strong>{products.length}</strong> <span>products</span>
            </div>
          </div>
<div className="products-grid">
  {products.map((product) => (
    <div className="product-card" key={product.id}>
      <div className="product-image">
        <img src={`/${product.img}`} alt={product.name} />  {/* ✅ FIX */}
        {product.badge && (
          <span className={`product-badge ${product.badge === "Sale" ? "sale" : ""}`}>
            {product.badge}
          </span>
        )}
      </div>
      <div className="product-info">
        <div className="product-brand">{product.brand}</div>
        <div className="product-name">{product.name}</div>
        <div className="product-rating">
          <span className="stars">★★★★☆</span>
          <span className="rating-text">({product.reviews})</span>
        </div>
        <div className="product-price">₹{product.price}</div>
      </div>
    </div>
  ))}
</div>
        </div>
      </div>
    </div>
  );
};

export default Wellness;
