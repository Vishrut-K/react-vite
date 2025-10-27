import React from "react";
import { Link } from "react-router-dom";
import "./Food.css";

const products = [
  {
    id: 1,
    name: "Adzuki Beans 1 Kg",
    brand: "THE EATERS",
    img: "/AdzukiBeans.png",
    rating: 4.2,
    reviews: 255,
    price: 150,
    badge: "New",
  },
  {
    id: 2,
    name: "Kidney Beans 1 Kg",
    brand: "THE EATERS",
    img: "KidneyBeans.png",
    rating: 3.9,
    reviews: 180,
    price: 130,
    badge: "Sale",
  },
  {
    id: 3,
    name: "Chickpeas 1 Kg",
    brand: "THE EATERS",
    img: "ChickPeas.png",
    rating: 4.0,
    reviews: 200,
    price: 140,
  },
  {
    id: 4,
    name: "Garam Masala 250gm",
    brand: "THE EATERS",
    img: "masala.jpg",
    rating: 4.3,
    reviews: 210,
    price: 160,
  },
 
  {
    id: 6,
    name: "Green Moong 1 Kg",
    brand: "THE EATERS",
    img: "GreenLentils.png",
    rating: 4.5,
    reviews: 220,
    price: 165,
  },
  {
    id: 7,
    name: "Brown Rice",
    brand: "THE EATERS",
    img: "BrownRice.png",
    rating: 4.0,
    reviews: 175,
    price: 145,
  },
  {
    id: 8,
    name: "Coriander Chilli Chutney",
    brand: "THE EATERS",
    img: "chutney.jpg",
    rating: 4.2,
    reviews: 180,
    price: 150,
    badge: "New",
  },
  {
    id: 9,
    name: "Olive Pickle 500gm",
    brand: "THE EATERS",
    img: "Olive.jpg",
    rating: 3.9,
    reviews: 170,
    price: 135,
  },
  {
    id: 10,
    name: "Turmeric Powder 500g",
    brand: "THE EATERS",
    img: "TurmericPowder.png",
    rating: 4.1,
    reviews: 195,
    price: 145,
  },
  {
    id: 11,
    name: "Tomato Chutney 500g",
    brand: "THE EATERS",
    img: "TomatoChutney.png",
    rating: 4.4,
    reviews: 210,
    price: 250,
    badge: "Sale",
  },
  {
    id: 12,
    name: "Tamarind Chutney 500g",
    brand: "THE EATERS",
    img: "TamarindChutney.png",
    rating: 4.3,
    reviews: 205,
    price: 260,
  },
  {
    id: 13,
    name: "Quinoa 1kg",
    brand: "THE EATERS",
    img: "Quinoa.png",
    rating: 4.2,
    reviews: 190,
    price: 240,
  },
  {
    id: 14,
    name: "Mustard 500g",
    brand: "THE EATERS",
    img: "Mustard.png",
    rating: 4.1,
    reviews: 180,
    price: 120,
  },
  {
    id: 15,
    name: "Mayoanaise 500g",
    brand: "THE EATERS",
    img: "Mayonnaise.png",
    rating: 4.5,
    reviews: 220,
    price: 140,
    badge: "New",
  },
  {
    id: 16,
    name: "Mango Pickle 500g",
    brand: "THE EATERS",
    img: "MangoPickle.png",
    rating: 4.0,
    reviews: 170,
    price: 115,
  },
  {
    id: 17,
    name: "Mango Chutney 500g",
    brand: "THE EATERS",
    img: "MangoChutney.png",
    rating: 4.3,
    reviews: 200,
    price: 125,
  },
  {
    id: 18,
    name: "Lemon Pickle 500g",
    brand: "THE EATERS",
    img: "LemonPickle.png",
    rating: 4.2,
    reviews: 185,
    price: 110,
  },
  {
    id: 19,
    name: "Green Split Peas 1kg",
    brand: "THE EATERS",
    img: "GreenSplitPeas.png",
    rating: 4.4,
    reviews: 210,
    price: 120,
    badge: "Sale",
  },
  {
    id: 20,
    name: "Coconut Chutney 500g",
    brand: "THE EATERS",
    img: "CoconutChutney.png",
    rating: 4.1,
    reviews: 190,
    price: 90,
  },
  {
    id: 21,
    name: "Mint Chutney",
    brand: "THE EATERS",
    img: "CilantaroMintChutney.png",
    rating: 4.3,
    reviews: 200,
    price: 70,
  },
  {
    id: 22,
    name: "Red Chili Powder 100g",
    brand: "THE EATERS",
    img: "RedChilliPowder.png",
    rating: 4.2,
    reviews: 195,
    price: 75,
  },
  {
    id: 23,
    name: "Cumin Seeds 100g",
    brand: "THE EATERS",
    img: "CuminSeeds.png",
    rating: 4.0,
    reviews: 180,
    price: 65,
  },
  {
    id: 24,
    name: "Coriander Seeds 100g",
    brand: "THE EATERS",
    img: "CorianderSeeds.png",
    rating: 4.1,
    reviews: 185,
    price: 70,
  },
  {
    id: 25,
    name: "Chilli Pickle 500g",
    brand: "THE EATERS",
    img: "ChilliPickle.png",
    rating: 4.2,
    reviews: 190,
    price: 80,
  },
  {
    id: 26,
    name: "White Rice 1kg",
    brand: "THE EATERS",
    img: "WhiteRice.png",
    rating: 4.0,
    reviews: 175,
    price: 65,
  },
];

function Food(){
  return (
    <>
      {/* ===== TOP NAVBAR ===== */}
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
    <Link to="/Cloths" className="category-item">Clothing & Footwear</Link>
    <Link to="/handicrafts" className="category-item">Handicrafts</Link>
    <Link to="/eco-products" className="category-item">Eco-Products</Link>
    <Link to="/wellness" className="category-item">Wellness & Skincare</Link>
  </div>
</nav>

      {/* ===== HERO SECTION ===== */}
      <div className="page-header">
        <div className="page-header-content">
          <div className="page-header-text">
            <h1>Food & Flavors</h1>
            <p>From pulses to pickles — wholesome flavors for every kitchen.</p>
          </div>
          <div className="page-header-image">
            <img
              src="/food.jpg"
              alt="Food items"
              onError={(e) => {
                e.target.src =
                  "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22500%22 height=%22350%22 viewBox=%220 0 500 350%22%3E%3Crect width=%22500%22 height=%22350%22 fill=%22%23f0e6d6%22/%3E%3Ctext x=%22250%22 y=%22175%22 text-anchor=%22middle%22 dominant-baseline=%22middle%22 font-family=%22Arial%22 font-size=%2218%22 fill=%22%231f3b2e%22%3EHandcrafted Treasures%3C/text%3E%3C/svg%3E";
              }}
            />
          </div>
        </div>
      </div>

      {/* ===== PRODUCTS SECTION ===== */}
      <div className="main-content">
        <div className="products-section">
          <div className="products-header">
            <div className="products-count">
              <strong>{products.length}</strong> <span>products</span>
            </div>
            <div className="sort-controls">
              <span className="sort-label">Sort by:</span>
              <select className="sort-select">
                <option value="recommended">Recommended</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="newest">Newest First</option>
                <option value="rating">Customer Rating</option>
              </select>
            </div>
          </div>

          {/* PRODUCT CARDS */}
          <div className="products-grid">
            {products.map((product) => (
              <div key={product.id} className="product-card">
                <div className="product-image">
                  <img
                    src={product.img}
                    alt={product.name}
                    onError={(e) => {
                      e.target.src =
                        "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22160%22 height=%22200%22 viewBox=%220 0 160 200%22%3E%3Crect width=%22160%22 height=%22200%22 fill=%22%23f0e6d6%22/%3E%3Ctext x=%2280%22 y=%22100%22 text-anchor=%22middle%22 dominant-baseline=%22middle%22 font-family=%22Arial%22 font-size=%2212%22 fill=%22%231f3b2e%22%3EProduct Image%3C/text%3E%3C/svg%3E";
                    }}
                  />
                  {product.badge && (
                    <div className={`product-badge ${product.badge.toLowerCase()}`}>
                      {product.badge}
                    </div>
                  )}
                  <button className="product-wishlist">♡</button>
                </div>

                <div className="product-info">
                  <div className="product-brand">{product.brand}</div>
                  <h3 className="product-name">{product.name}</h3>
                  <div className="product-rating">
                    <div className="stars">
                      {"★".repeat(Math.floor(product.rating)) +
                        "☆".repeat(5 - Math.floor(product.rating))}
                    </div>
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
      </div>
    </>
  );
}

export default Food;
