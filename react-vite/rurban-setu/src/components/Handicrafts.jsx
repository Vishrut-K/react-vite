import { FaHeart, FaStar } from "react-icons/fa";
import React from "react";
import { Link } from "react-router-dom";
import "./Handicrafts.css";

const products = [
  {
    id: 1,
    name: "Handmade Bamboo Basket",
    brand: "GreenCrafts",
    img: "1(bamboo).jpg",
    rating: 4.7,
    reviews: 120,
    price: 899,
    badge: "New",
    delivery: "Free delivery in 3 days",
  },
  {
    id: 2,
    name: "Macrame Wall Hanging",
    brand: "PotteryHouse",
    img: "1(handmade).png",
    rating: 4.4,
    reviews: 80,
    price: 1299,
    badge: "Sale",
    delivery: "Delivery in 4 days",
  },
  {
    id: 3,
    name: "Handmade Terracotta Vase",
    brand: "EcoBags",
    img: "1(pottery).jpg",
    rating: 4.6,
    reviews: 95,
    price: 699,
    badge: "New",
    delivery: "Free delivery in 2 days",
  },
  {
    id: 4,
    name: "Handwoven Jute Rug",
    brand: "ArtisanDecor",
    img: "1(rugs).jpg",
    rating: 4.8,
    reviews: 50,
    price: 1499,
    badge: "Sale",
    delivery: "Delivery in 3 days",
  },
  {
    id: 5,
    name: "Handcrafted Wooden Shelf",
    brand: "GlowMakers",
    img: "2(wooden).jpg",
    rating: 4.5,
    reviews: 70,
    price: 499,
    badge: "New",
    delivery: "Free delivery in 2 days",
  },
  {
    id: 6,
    name: "Handmade Wooden Shelf",
    brand: "GreenCrafts",
    img: "2(bamboo).jpg",
    rating: 4.7,
    reviews: 120,
    price: 899,
    badge: "New",
    delivery: "Free delivery in 3 days",
  },
  {
    id: 7,
    name: "Wooden Handpainted SEt",
    brand: "PotteryHouse",
    img: "2(handmade).jpg",
    rating: 4.4,
    reviews: 80,
    price: 1299,
    badge: "Sale",
    delivery: "Delivery in 4 days",
  },
  {
    id: 8,
    name: "Handmade Flower Vase",
    brand: "EcoBags",
    img: "2(pottery).jpg",
    rating: 4.6,
    reviews: 95,
    price: 699,
    badge: "New",
    delivery: "Free delivery in 2 days",
  },
  {
    id: 9,
    name: "Handwoven Geometric Wall Hanging",
    brand: "ArtisanDecor",
    img: "2(rugs).jpg",
    rating: 4.8,
    reviews: 50,
    price: 1499,
    badge: "Sale",
    delivery: "Delivery in 3 days",
  },
  {
    id: 10,
    name: "Sustainable Bamboo Mirror",
    brand: "GlowMakers",
    img: "3(bamboo).jpg",
    rating: 4.5,
    reviews: 70,
    price: 499,
    badge: "New",
    delivery: "Free delivery in 2 days",
  },
   {
    id: 11,
    name: "Handmade Bamboo Utensils",
    brand: "GreenCrafts",
    img: "4(bamboo).jpg",
    rating: 4.7,
    reviews: 120,
    price: 899,
    badge: "New",
    delivery: "Free delivery in 3 days",
  },
  {
    id: 12,
    name: "Handmade Wooden Set",
    brand: "PotteryHouse",
    img: "3(handmade).jpg",
    rating: 4.4,
    reviews: 80,
    price: 1299,
    badge: "Sale",
    delivery: "Delivery in 4 days",
  },
  {
    id: 13,
    name: "Handmade Ceramic Crockery",
    brand: "EcoBags",
    img: "3(pottery).jpg",
    rating: 4.6,
    reviews: 95,
    price: 699,
    badge: "New",
    delivery: "Free delivery in 2 days",
  },
  {
    id: 14,
    name: "Kashmiri Wall Hanging",
    brand: "ArtisanDecor",
    img: "3(rugs).jpg",
    rating: 4.8,
    reviews: 50,
    price: 1499,
    badge: "Sale",
    delivery: "Delivery in 3 days",
  },
  {
    id: 15,
    name: "Handcrafted Wooden Antique Mirror",
    brand: "GlowMakers",
    img: "3(wooden).jpg",
    rating: 4.5,
    reviews: 70,
    price: 499,
    badge: "New",
    delivery: "Free delivery in 2 days",
  },
  {
    id: 16,
    name: "Handmade Wooden Shelf",
    brand: "GreenCrafts",
    img: "2(bamboo).jpg",
    rating: 4.7,
    reviews: 120,
    price: 899,
    badge: "New",
    delivery: "Free delivery in 3 days",
  },
  {
    id: 17,
    name: " Handpainted Embroided",
    brand: "PotteryHouse",
    img: "4(handmade).jpg",
    rating: 4.4,
    reviews: 80,
    price: 1299,
    badge: "Sale",
    delivery: "Delivery in 4 days",
  },
  {
    id: 8,
    name: "Handmade Ceramic Pot",
    brand: "EcoBags",
    img: "4(pottery).jpg",
    rating: 4.6,
    reviews: 95,
    price: 699,
    badge: "New",
    delivery: "Free delivery in 2 days",
  },
  {
    id: 9,
    name: "Handwoven Abstract Rug",
    brand: "ArtisanDecor",
    img: "4(rugs).jpg",
    rating: 4.8,
    reviews: 50,
    price: 1499,
    badge: "Sale",
    delivery: "Delivery in 3 days",
  },
  {
    id: 10,
    name: "Sustainable Carved wall Hanging",
    brand: "GlowMakers",
    img: "4(wooden).jpg",
    rating: 4.5,
    reviews: 70,
    price: 499,
    badge: "New",
    delivery: "Free delivery in 2 days",
  },
];

const Handicrafts = () => {
  return (
    <div>
      {/* Navbar */}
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

      {/* Page header */}
      <div className="page-header">
        <div className="page-header-content">
          <div className="page-header-text">
            <h1>Beautiful Handicrafts</h1>
            <p>Explore unique handmade items crafted with love and tradition.</p>
          </div>
          <div className="page-header-image">
            <img src="treasure.avif" alt="Handicrafts" />
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <main className="main-content">
        <div className="products-section">
          <div className="products-header">
            <div className="products-count">
              <strong>{products.length} Products</strong>
            </div>
          </div>
          <div className="products-grid">
            {products.map((product) => (
              <div key={product.id} className="product-card">
                <div className="product-image">
                  <img src={product.img} alt={product.name} />
                  <span className={`product-badge ${product.badge.toLowerCase()}`}>
                    {product.badge}
                  </span>
                  <button className="product-wishlist">
                    <FaHeart />
                  </button>
                </div>
                <div className="product-info">
                  <div className="product-brand">{product.brand}</div>
                  <div className="product-name">{product.name}</div>
                  <div className="product-rating">
                    <div className="stars">
                      {Array.from({ length: 5 }, (_, i) => (
                        <FaStar key={i} color={i < Math.round(product.rating) ? "#f5b301" : "#ddd"} />
                      ))}
                    </div>
                    <span className="rating-text">({product.reviews} reviews)</span>
                  </div>
                  <div className="product-price">₹{product.price}</div>
                  <div className="product-delivery">{product.delivery}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Handicrafts;
