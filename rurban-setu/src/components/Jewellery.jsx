import React from "react";
import "./Jewellery.css";
import { Link } from "react-router-dom";


const jewelleryProducts = [
  { id: 1, name: "Lakk Bangles", brand: "EVERSTYLISH", img: "1(artisan).jpg", rating: 4.7, reviews: 210, price: 1599, badge: "New" },
  { id: 2, name: "Set Of 5 Bnagles", brand: "Sangria", img: "3(artisan).jpg", rating: 4.4, reviews: 98, price: 899,  badge: "Sale" },
  { id: 3, name: "Sustainable Wooden Bangle Set", brand: "ECO JEWELS", img: "2(artisan).jpg", rating: 4.6, reviews: 150, price: 1799,},
  { id: 4, name: "Gold Bangles", brand: "ECO JEWELS", img: "download (3).jpg", rating: 4.8, reviews: 260, price: 2499, badge: "New" },
  { id: 5, name: "Sterling Silver Anklet", brand: "925 Silver", img: "anklet.jpg", rating: 4.9, reviews: 310, price: 3999,  },
  { id: 6, name: "Silver Anklet", brand: "925 Silver", img: "download (9).jpg", rating: 4.5, reviews: 180, price: 2199,  badge: "Sale" },
  { id: 7, name: "Gold Anklet", brand: "925 Silver", img: "download (10).jpg", rating: 4.6, reviews: 205, price: 1899 },
  { id: 8, name: "Beads Bracelet", brand: "Mango", img: "Flower Beaded Bracelet for Women_ladies Floral Zircon Bracelet_girls Natural Crystal Bracelet_adjustable Bracelet_handmade Jewelry Gift - Etsy.jpg", rating: 4.4, reviews: 140, price: 799  },
  { id: 9, name: "Sapphire Bracelet", brand: "Salty", img: "Silver Crystal Leaf Tennis Bracelet.jpg", rating: 4.7, reviews: 175, price: 2299 },
  { id: 10, name: "Pearl Bracelet", brand: "Salty", img: "download (1).jpg", rating: 4.8, reviews: 240, price: 2999,  badge: "New" },
  { id: 11, name: "Handcrafted Beaded Earrings", brand: "Tribal Arts", img: "3(beadwork).jpg", rating: 4.5, reviews: 195, price: 1799,  },
  { id: 12, name: "Handcrafted Beaded Earrings", brand: "Tribal Arts", img: "Rhinestone & Faux Pearl Decor Cherry Design Stud Earrings.jpg", rating: 4.6, reviews: 160, price: 999,  },
  { id: 13, name: "Handcrafted Beaded Earrings", brand: "Tribal Arts", img: "Delicate Huggie Hoops - Elise.jpg", rating: 4.7, reviews: 210, price: 2699,  badge: "Sale" },
  { id: 14, name: "Traditional Silver Earrings", brand: "Silver Beauty", img: "1(silver).png", rating: 4.4, reviews: 125, price: 899,  },
  { id: 15, name: "Floral Resin Earrings", brand: "Silver Beauty", img: "Pink Resin Floral Jhumka 🌸✨.jpg", rating: 4.8, reviews: 280, price: 2999,  badge: "New" },
  { id: 16, name: "Statement Necklace", brand: "EVERSTYLISH", img: "Rhinestone Decor Cuff Ring.jpg", rating: 4.7, reviews: 210, price: 1599, badge: "New" },
  { id: 17, name: "Butterfly Ring Set", brand: "Sangria", img: "download (6).jpg", rating: 4.4, reviews: 98, price: 899,  badge: "Sale" },
  { id: 18, name: "Minimal Ring", brand: "ECO JEWELS", img: "download (5).jpg", rating: 4.6, reviews: 150, price: 1799,},
  { id: 19, name: "Statement Necklace Set", brand: "ECO JEWELS", img: "3pcs Cubic Zirconia Decor Jewelry Set.jpg", rating: 4.8, reviews: 260, price: 2499, badge: "New" },
  { id: 20, name: "Traditional Beads Set", brand: "925 Silver", img: "4(beadwork).jpg", rating: 4.9, reviews: 310, price: 3999,  },
  { id: 21, name: "Statement Necklace", brand: "925 Silver", img: "download (11).jpg", rating: 4.5, reviews: 180, price: 2199,  badge: "Sale" },
  { id: 22, name: "Pearl Necklace", brand: "925 Silver", img: "download (2).jpg", rating: 4.6, reviews: 205, price: 1899 },
  { id: 23, name: "Colorful Beads Statement Necklace", brand: "Mango", img: "4(artisan).jpg", rating: 4.4, reviews: 140, price: 799  },
  { id: 24, name: "Traditional Beads Set", brand: "Salty", img: "1(beadwork).jpg", rating: 4.7, reviews: 175, price: 2299 },
  { id: 25, name: "Handmade Silver Pendant", brand: "Salty", img: "His Fragile Rose.jpg", rating: 4.8, reviews: 240, price: 2999,  badge: "New" },
  { id: 26, name: "Handcrafted Silver Pendant", brand: "Tribal Arts", img: "Elegant Silver Choker Necklace with Diamond Solitaire _ Minimalist & Stylish for Any Occasion.jpg", rating: 4.5, reviews: 195, price: 1799,  },
  { id: 27, name: "Pendant", brand: "Tribal Arts", img: "pendant.jpg", rating: 4.6, reviews: 160, price: 999,  }
];

function Jewellery() {
  return (
    <div className="jewellery-page">
      {/* TOP NAVBAR */}
      <div className="header-top">
        <div className="logo-text">
          <span className="top">Rurban</span>
          <span className="bottom">Setu</span>
        </div>

        <div className="search-container">
          <div className="search-box">
            <input
              type="text"
              placeholder="Search jewellery, rings, necklaces..."
            />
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
      </div>

      {/* CATEGORY BAR */}
      <div className="categories-navbar">
        <div className="categories-list">
          <a href="/food" className="category-item">Food</a>
<a href="/handicrafts" className="category-item">Handicrafts</a>
          <a href="/cloths" className="category-item">Clothing & Footwear</a>
          <a href="eco-products" className="category-item">Eco-Products</a>
          <a href="/wellness" className="category-item">Wellness & Skincare</a>
        </div>
      </div>

      {/* HERO SECTION */}
      <section className="page-header">
        <div className="page-header-content">
          <div className="page-header-text">
            <h1>Elegant Handcrafted Jewellery</h1>
            <p>
              Discover our exquisite collection of timeless designs that add
              grace and sparkle to every moment.
            </p>
          </div>
          <div className="page-header-image">
            <img src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&h=600&fit=crop" alt="Jewellery Collection" />
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <main className="main-content">
        <div className="products-section">
          <div className="products-header">
            <div className="products-count">
              <strong>{jewelleryProducts.length}</strong> Products Found
            </div>
            <div className="sort-controls">
              <label className="sort-label">Sort by:</label>
              <select className="sort-select">
                <option>Featured</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Newest</option>
              </select>
            </div>
          </div>

          <div className="products-grid">
            {jewelleryProducts.map(product => (
              <div key={product.id} className="product-card">
                <div className="product-image">
                  <img src={product.img} alt={product.name} />
                  {product.badge && (
                    <span
                      className={`product-badge ${product.badge === "Sale" ? "sale" : "new"}`}
                    >
                      {product.badge}
                    </span>
                  )}
                  <button className="product-wishlist">♡</button>
                </div>
                <div className="product-info">
                  <div className="product-brand">{product.brand}</div>
                  <div className="product-name">{product.name}</div>
                  <div className="product-rating">
                    <span className="stars">⭐ {product.rating}</span>
                    <span className="rating-text">({product.reviews} reviews)</span>
                  </div>
                  <div className="product-price">
                    <span className="current-price">₹{product.price}</span>
                   
                  </div>
                  <div className="product-delivery">Free Delivery</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

export default Jewellery;
