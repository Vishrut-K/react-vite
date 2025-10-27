import React from "react";
import { Link } from "react-router-dom";
import "./EcoProducts.css";

const productsData = [
  // BOOTS SECTION
  {
    id: 1,
    name: "Handcrafted Leather Ankle Boots",
    brand: "CRAFT WALK",
    price: 1299,
    originalPrice: 2599,
    rating: 4.2,
    reviews: 255,
    img: "1(boot).jpg",
    badge: "New",
    category: "boots"
  },
  {
    id: 2,
    name: "Floral Organic Saree",
    brand: "URBAN STRIDE",
    price: 1599,
    originalPrice: 2999,
    rating: 4.3,
    reviews: 189,
    img: "image copy.png",
    badge: "Sale",
    category: "boots"
  },
  {
    id: 3,
    name: "Classic Combat Boots",
    brand: "URBAN STRIDE",
    price: 1599,
    originalPrice: 2999,
    rating: 4.3,
    reviews: 189,
    img: "2(boot).jpg",
    badge: "Sale",
    category: "boots"
  },
  {
    id: 4,
    name: "Classic Bottle Green Embroided Suit",
    brand: "URBAN STRIDE",
    price: 1599,
    originalPrice: 2999,
    rating: 4.3,
    reviews: 189,
    img: "suit.jpg",
    badge: "Sale",
    category: "boots"
  },
  {
    id: 5,
    name: "Blue Skirt Suit",
    brand: "HERITAGE CRAFT",
    price: 1199,
    originalPrice: 2199,
    rating: 4.1,
    reviews: 156,
    img: "Summer Daily-20250609.jpg",
    badge: "",
    category: "boots"
  },
  {
    id: 6,
    name: "Vintage Leather Boots",
    brand: "HERITAGE CRAFT",
    price: 1199,
    originalPrice: 2199,
    rating: 4.1,
    reviews: 156,
    img: "3(boot).jpg",
    badge: "",
    category: "boots"
  },
  {
    id: 7,
    name: "Premium Leather Boots",
    brand: "ROYAL CRAFT",
    price: 1799,
    originalPrice: 3299,
    rating: 4.5,
    reviews: 298,
    img: "4(boot).jpg",
    badge: "New",
    category: "boots"
  },
  {
    id: 8,
    name: "Navy Blue Frock",
    brand: "URBAN STRIDE",
    price: 1599,
    originalPrice: 2999,
    rating: 4.3,
    reviews: 189,
    img: "[US$ 44_00] A-Line Knee-length Flower Girl Dress_Wedding Guest Dresses_Daily - Satin Scoop  - JJ's House.jpg",
    badge: "Sale",
    category: "boots"
  },
  {
    id: 9,
    name: "Artisan Leather Boots",
    brand: "ARTISAN STEPS",
    price: 1449,
    originalPrice: 2699,
    rating: 4.2,
    reviews: 167,
    img: "5(boot).jpg",
    badge: "",
    category: "boots"
  },
  // FLATS SECTION
  {
    id: 10,
    name: "Traditional Flats",
    brand: "HERITAGE STEPS",
    price: 899,
    originalPrice: 1799,
    rating: 4.1,
    reviews: 189,
    img: "1(flats).jpg",
    badge: "Sale",
    category: "flats"
  },
  {
    id: 11,
    name: "Classic Shirt Trouser Set",
    brand: "URBAN STRIDE",
    price: 1599,
    originalPrice: 2999,
    rating: 4.3,
    reviews: 189,
    img: "Sergio™ - Casual Linen Set.jpg",
    badge: "Sale",
    category: "boots"
  },
  {
    id: 12,
    name: "Handcrafted Ballet Flats",
    brand: "GRACE WALK",
    price: 749,
    originalPrice: 1299,
    rating: 4.0,
    reviews: 143,
    img: "2(flats).jpg",
    badge: "",
    category: "flats"
  },
  {
    id: 13,
    name: "Casual Comfort Flats",
    brand: "COMFORT ZONE",
    price: 649,
    originalPrice: 1199,
    rating: 4.3,
    reviews: 221,
    img: "3(flats).jpg",
    badge: "New",
    category: "flats"
  },
  {
    id: 14,
    name: "Artisan Woven Flats",
    brand: "WEAVE CRAFT",
    price: 999,
    originalPrice: 1799,
    rating: 4.4,
    reviews: 178,
    img: "4(flats).jpg",
    badge: "",
    category: "flats"
  },
  {
    id: 15,
    name: "Premium Designer Flats",
    brand: "DESIGNER STEPS",
    price: 1099,
    originalPrice: 2199,
    rating: 4.2,
    reviews: 234,
    img: "5(flats).jpg",
    badge: "Sale",
    category: "flats"
  },
  // JUTTIS SECTION
  {
    id: 16,
    name: "Traditional Punjabi Juttis",
    brand: "PUNJAB HERITAGE",
    price: 799,
    originalPrice: 1599,
    rating: 4.5,
    reviews: 367,
    img: "1(jutti).jpg",
    badge: "New",
    category: "juttis"
  },
  {
    id: 17,
    name: "Handwoven Rajasthani Juttis",
    brand: "RAJASTHAN CRAFT",
    price: 899,
    originalPrice: 1799,
    rating: 4.3,
    reviews: 298,
    img: "2(jutti).jpg",
    badge: "",
    category: "juttis"
  },
  // TRADITIONAL WEAR
  {
    id: 18,
    name: "Handwoven Khadi Kurta",
    brand: "KHADI HERITAGE",
    price: 1299,
    originalPrice: 2599,
    rating: 4.5,
    reviews: 456,
    img: "1(khadi).jpg",
    badge: "New",
    category: "traditional"
  },
  {
    id: 19,
    name: "Mirror Work Juttis",
    brand: "MIRROR CRAFT",
    price: 649,
    originalPrice: 1299,
    rating: 4.1,
    reviews: 185,
    img: "3(jutti).jpg",
    badge: "Sale",
    category: "juttis"
  },
  // KIDS SECTION
  {
    id: 20,
    name: "Kids Playful kurtt",
    brand: "PLAY TIME",
    price: 299,
    originalPrice: 599,
    rating: 4.0,
    reviews: 89,
    img: "3(kid).avif",
    badge: "Sale",
    category: "kids"
  },
  {
    id: 21,
    name: "Premium Leather Juttis",
    brand: "LUXURY STEPS",
    price: 1199,
    originalPrice: 2399,
    rating: 4.4,
    reviews: 256,
    img: "4(jutti).jpg",
    badge: "",
    category: "juttis"
  },
  {
    id: 22,
    name: "Casual Juttis",
    brand: "COTTON COMFORT",
    price: 549,
    originalPrice: 999,
    rating: 4.0,
    reviews: 134,
    img: "5(jutti).jpg",
    badge: "New",
    category: "juttis"
  },
  // SANDALS SECTION
  {
    id: 23,
    name: "Handcrafted Leather Sandals",
    brand: "COMFORT CRAFT",
    price: 699,
    originalPrice: 1399,
    rating: 4.2,
    reviews: 178,
    img: "1(sandals).jpg",
    badge: "",
    category: "sandals"
  },
  {
    id: 24,
    name: "Woven Strap Sandals",
    brand: "WOVEN WALK",
    price: 799,
    originalPrice: 1599,
    rating: 4.0,
    reviews: 145,
    img: "2(sandals).jpg",
    badge: "Sale",
    category: "sandals"
  },
  {
    id: 25,
    name: "Embroidered Beach Sandals",
    brand: "BEACH CRAFT",
    price: 599,
    originalPrice: 1199,
    rating: 4.3,
    reviews: 203,
    img: "3(sandals).jpg",
    badge: "New",
    category: "sandals"
  },
  {
    id: 26,
    name: "Premium Comfort Sandals",
    brand: "PREMIUM STEPS",
    price: 899,
    originalPrice: 1799,
    rating: 4.4,
    reviews: 289,
    img: "4(sandals).jpg",
    badge: "",
    category: "sandals"
  },
  {
    id: 27,
    name: "Casual Summer Sandals",
    brand: "SUMMER BREEZE",
    price: 449,
    originalPrice: 899,
    rating: 3.9,
    reviews: 123,
    img: "5(sandals).jpg",
    badge: "Sale",
    category: "sandals"
  },
  // TRADITIONAL WEAR CONTINUED
  {
    id: 28,
    name: "Cotton Kurta Shirt",
    brand: "BLOCK CRAFT",
    price: 999,
    originalPrice: 1999,
    rating: 4.2,
    reviews: 298,
    img: "2(khadi).jpg",
    badge: "",
    category: "traditional"
  },
  {
    id: 29,
    name: "Traditional Kurta Shirt",
    brand: "HANDLOOM CRAFT",
    price: 1599,
    originalPrice: 3199,
    rating: 4.3,
    reviews: 345,
    img: "3(khadi).jpg",
    badge: "Sale",
    category: "traditional"
  },
  {
    id: 30,
    name: "Embroidered Festive Shirt",
    brand: "FESTIVE THREADS",
    price: 1799,
    originalPrice: 3599,
    rating: 4.6,
    reviews: 567,
    img: "4(khadi).jpg",
    badge: "",
    category: "traditional"
  },
  {
    id: 31,
    name: "Simple Khadi Cotton Kurta Set With Lungi",
    brand: "SIMPLE THREADS",
    price: 899,
    originalPrice: 1799,
    rating: 4.1,
    reviews: 234,
    img: "5(khadi).jpg",
    badge: "New",
    category: "traditional"
  },
  // CASUAL WEAR SECTION
  {
    id: 32,
    name: "Cotton Dhoti Kurta Set",
    brand: "CASUAL COMFORT",
    price: 649,
    originalPrice: 1299,
    rating: 4.0,
    reviews: 189,
    img: "1(men).jpg",
    badge: "",
    category: "casual"
  },
  {
    id: 33,
    name: "Embroided Shirt",
    brand: "PRINT MASTERS",
    price: 799,
    originalPrice: 1599,
    rating: 4.2,
    reviews: 267,
    img: "2(men).jpg",
    badge: "Sale",
    category: "casual"
  },
  {
    id: 34,
    name: "Handwoven Embroided Kurta",
    brand: "WEAVE CASUAL",
    price: 999,
    originalPrice: 1999,
    rating: 4.3,
    reviews: 198,
    img: "3(men).jpg",
    badge: "New",
    category: "casual"
  },
  {
    id: 35,
    name: "Embroided Men's Suit",
    brand: "EVERYDAY WEAR",
    price: 549,
    originalPrice: 1099,
    rating: 3.9,
    reviews: 145,
    img: "4(men).jpg",
    badge: "",
    category: "casual"
  },
  {
    id: 36,
    name: "Embroided Men's Kurta Suit Set",
    brand: "POLO COMFORT",
    price: 699,
    originalPrice: 1399,
    rating: 4.1,
    reviews: 223,
    img: "5(men).jpg",
    badge: "Sale",
    category: "casual"
  },
  // KIDS SECTION CONTINUED
  {
    id: 37,
    name: "Kids Kurta Dress",
    brand: "LITTLE STARS",
    price: 399,
    originalPrice: 799,
    rating: 4.4,
    reviews: 178,
    img: "1(kid).avif",
    badge: "New",
    category: "kids"
  },
  {
    id: 38,
    name: "Kids Handwoven Kurta",
    brand: "TINY THREADS",
    price: 549,
    originalPrice: 1099,
    rating: 4.2,
    reviews: 134,
    img: "2(kid).avif",
    badge: "",
    category: "kids"
  },
  {
    id: 39,
    name: "Kids Festive Outfit",
    brand: "FESTIVAL KIDS",
    price: 699,
    originalPrice: 1399,
    rating: 4.5,
    reviews: 267,
    img: "4(kid).avif",
    badge: "",
    category: "kids"
  },
  {
    id: 40,
    name: "Kids Shrara Suit Set",
    brand: "COMFORT KIDS",
    price: 449,
    originalPrice: 899,
    rating: 4.1,
    reviews: 156,
    img: "5(kid).webp",
    badge: "New",
    category: "kids"
  },
  // ACCESSORIES/HANDBAGS SECTION
  {
    id: 41,
    name: "Handcrafted Banarasi Silk Shawl",
    brand: "LEATHER CRAFT",
    price: 1299,
    originalPrice: 2599,
    rating: 4.3,
    reviews: 234,
    img: "1(hand).jpg",
    badge: "",
    category: "accessories"
  },
  {
    id: 42,
    name: "Hand-Embroided Kurta With Shawl",
    brand: "WOVEN Kurta's",
    price: 899,
    originalPrice: 1799,
    rating: 4.0,
    reviews: 178,
    img: "2(hand).jpg",
    badge: "Sale",
    category: "accessories"
  },
  {
    id: 43,
    name: "Hand-Embroided Kurta",
    brand: "ELEGANT Clothes",
    price: 699,
    originalPrice: 1399,
    rating: 4.2,
    reviews: 145,
    img: "3(hand).jpg",
    badge: "New",
    category: "accessories"
  },
  {
    id: 44,
    name: "Yellow Shrara Suit Set",
    brand: "CANVAS CRAFT",
    price: 499,
    originalPrice: 999,
    rating: 3.9,
    reviews: 98,
    img: "4(hand).jpg",
    badge: "",
    category: "accessories"
  },
  {
    id: 45,
    name: "Premium Punjabi Patiala Suit",
    brand: "Apna punjab",
    price: 1599,
    originalPrice: 3199,
    rating: 4.4,
    reviews: 289,
    img: "5(hand).jpg",
    badge: "Sale",
    category: "accessories"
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
          <Link to="/Cloths" className="category-item">Clothing & Footwear</Link>
          <Link to="/handicrafts" className="category-item">Handicrafts</Link>
          <Link to="/eco-products" className="category-item">Eco-Products</Link>
          <Link to="/wellness" className="category-item">Wellness & Skincare</Link>
        </div>
      </nav>

      {/* ===== PAGE HEADER ===== */}
      <div className="page-header">
        <div className="page-header-content">
          <div className="page-header-text">
            <h1>Traditional Wear, Modern Flair</h1>
            <p>Where timeless design meets everyday comfort</p>
          </div>
          <div className="page-header-image">
            <img
              src="/Badshah - Blue Jutti - 11 _ Blue.jpg"
              alt="Clothing & Footwear"
              onError={(e) => {
                e.target.src =
                  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='500' height='350'%3E%3Crect width='500' height='350' fill='%23f0e6d6'/%3E%3Ctext x='250' y='175' text-anchor='middle' dominant-baseline='middle' font-family='Arial' font-size='18' fill='%231f3b2e'%3EClothing %26 Footwear%3C/text%3E%3C/svg%3E";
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
              <img src={`/${product.img}`} alt={product.name} />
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
              <div className="product-price">
                <span className="current-price">Rs. {product.price}</span>
                {product.originalPrice && (
                  <>
                    <span className="original-price">Rs. {product.originalPrice}</span>
                    <span className="discount">({Math.round((1 - product.price/product.originalPrice) * 100)}% OFF)</span>
                  </>
                )}
              </div>
              <div className="product-delivery">Free Delivery</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EcoProducts;