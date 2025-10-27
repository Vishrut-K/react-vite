import React, { useState, useEffect, useRef } from 'react';
import './HomePage.css';
import { Link } from "react-router-dom";


const HomePage = () => {
  const [cartCount, setCartCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const productsTrackRef = useRef(null);
  const [productScrollPosition, setProductScrollPosition] = useState(0);

  // Stats Counter Animation
  useEffect(() => {
    const animateCounter = (element, target) => {
      const duration = 2000;
      const increment = target / (duration / 16);
      let current = 0;
      
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          element.textContent = Math.floor(target);
          clearInterval(timer);
        } else {
          element.textContent = Math.floor(current);
        }
      }, 16);
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = parseInt(entry.target.dataset.target);
          animateCounter(entry.target, target);
          observer.unobserve(entry.target);
        }
      });
    });

    document.querySelectorAll('.stat-number').forEach(counter => {
      observer.observe(counter);
    });

    return () => observer.disconnect();
  }, []);

  // Search functionality
  const handleSearch = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    setShowSearchResults(query.length > 0);
  };

  // Products Slider
  const handleProductsScroll = (direction) => {
    const track = productsTrackRef.current;
    if (!track) return;
    
    const cardWidth = 325; // 300px width + 25px gap
    const scrollAmount = direction === 'next' ? cardWidth : -cardWidth;
    
    track.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  };

  return (
    <div className="rurban-setu-app">
      {/* HEADER */}
      <header>
        {/* TOP TIER */}
        <div className="header-top">
          <div className="logo">
            <div className="logo-text">
              <span className="top">Rurban</span>
              <span className="bottom">Setu</span>
            </div>
          </div>
          
          <div className="search-container">
            <input 
              type="text" 
              className="search-bar" 
              placeholder="Search for handicrafts, foods, clothing..."
              value={searchQuery}
              onChange={handleSearch}
            />
            <button className="search-btn">🔍</button>
            <div className={`search-results ${showSearchResults ? 'show' : ''}`}>
              {/* Search results would go here */}
            </div>
          </div>
          
          <nav className="top-nav">
            <a href="/" className="nav-link-top">Home</a>
            <a href="/About" className="nav-link-top">About</a>
            <a href="/Contact" className="nav-link-top">Contact</a>
          
            <button className="cart-icon">
              🛒 Cart
              <span className={`cart-badge ${cartCount === 0 ? 'hidden' : ''}`}>
                {cartCount}
              </span>
            </button>
            
            <button className="user-profile">
              👤 Account
            </button>
          </nav>
        </div>
        
        {/* BOTTOM TIER - CATEGORIES */}
        <div className="header-bottom">
          <nav className="categories-nav">
            <div className="nav-item">
              <a href="#" className="nav-link has-dropdown">Handicrafts</a>
              <div className="dropdown">
                <ul className="category-items">
                  <li><a href="#">Wooden carvings & furniture</a></li>
                  <li><a href="#">Bamboo & cane products</a></li>
                  <li><a href="#">Pottery & terracotta</a></li>
                  <li><a href="#">Handmade paintings</a></li>
                  <li><a href="#">Rugs, carpets & wall hangings</a></li>
                </ul>
              </div>
            </div>
            
            <div className="nav-item">
              <a href="#" className="nav-link has-dropdown">Clothing & Footwear</a>
              <div className="dropdown">
                <ul className="category-items">
                  <li><a href="#">Men's ethnic wear</a></li>
                  <li><a href="#">Women's traditional attire</a></li>
                  <li><a href="#">Kids' festive wear</a></li>
                  <li><a href="#">Khadi & organic cotton</a></li>
                  <li><a href="#">Hand-embroidered garments</a></li>
                  <li><a href="#">Sneakers</a></li>
                  <li><a href="#">Flats</a></li>
                  <li><a href="#">Boots</a></li>
                  <li><a href="#">Sandals</a></li>
                  <li><a href="#">Heels</a></li>
                </ul>
              </div>
            </div>
            
            <div className="nav-item">
              <a href="#" className="nav-link has-dropdown">Jewelry</a>
              <div className="dropdown">
                <ul className="category-items">
                  <li><a href="#">Beadwork & tribal jewelry</a></li>
                  <li><a href="#">Silver ornaments</a></li>
                  <li><a href="#">Handmade bags & purses</a></li>
                  <li><a href="#">Traditional footwear</a></li>
                  <li><a href="#">Artisan accessories</a></li>
                </ul>
              </div>
            </div>
            
            <div className="nav-item">
              <a href="#" className="nav-link has-dropdown">Eco-Products</a>
              <div className="dropdown">
                <ul className="category-items">
                  <li><a href="#">Recycled plastic crafts</a></li>
                  <li><a href="#">Upcycled wrapper products</a></li>
                  <li><a href="#">Repurposed metal items</a></li>
                  <li><a href="#">Cloth scrap products</a></li>
                  <li><a href="#">Paper-mâché decor</a></li>
                </ul>
              </div>
            </div>
            
            <div className="nav-item">
              <a href="#" className="nav-link has-dropdown">Food</a>
              <div className="dropdown">
                <ul className="category-items">
                  <li><a href="#">Organic grains & pulses</a></li>
                  <li><a href="#">Pickles & chutneys</a></li>
                  <li><a href="#">Local spices & condiments</a></li>
                  <li><a href="#">Herbal teas & drinks</a></li>
                  <li><a href="#">Homemade snacks & sweets</a></li>
                </ul>
              </div>
            </div>
            
            <div className="nav-item">
              <a href="#" className="nav-link has-dropdown">Wellness & SkinCare</a>
              <div className="dropdown">
                <ul className="category-items">
                  <li><a href="#">Ayurvedic products</a></li>
                  <li><a href="#">Herbal skincare</a></li>
                  <li><a href="#">Essential oils</a></li>
                  <li><a href="#">Handcrafted soaps</a></li>
                  <li><a href="#">Serum</a></li>
                  <li><a href="#">Shampoo & Conditioner</a></li>
                  <li><a href="#">Face Creams</a></li>
                  <li><a href="#">Uptans & Face-Packs</a></li>
                </ul>
              </div>
            </div>
          </nav>
        </div>
      </header>

      {/* HERO SLIDER */}
      <div className="hero-slider">
        <div className="slide active">
          <div className="bg" style={{backgroundImage: 'url(./buddha.jpg)'}}></div>
          <div className="overlay"></div>
          <div className="hero-content">
            <h1><span>Wearing</span> <span>Dreams,</span> <span>One</span> <span>Craft</span> <span>at</span> <span>a</span> <span>Time</span></h1>
            <p className="desc">From the heart of rural communities to your home — every piece tells a story of tradition, skill, and hope.</p>
            <div className="hero-ctas">
              <a href="#" className="btn-primary">Shop Now</a>
              <a href="#categories" className="btn-ghost">Explore Categories</a>
            </div>
          </div>
        </div>

        <div className="slide">
          <div className="bg" style={{backgroundImage: 'url(./spices.png)'}}></div>
          <div className="overlay"></div>
          <div className="hero-content">
            <h1><span>Where</span> <span>Heritage</span> <span>Meets</span> <span>Your</span> <span>Home</span></h1>
            <p className="desc">Bringing vibrant crafts, timeless designs, and rural artistry right to your doorstep.</p>
            <div className="hero-ctas">
              <a href="#" className="btn-primary">Shop Now</a>
              <a href="#categories" className="btn-ghost">Explore Categories</a>
            </div>
          </div>
        </div>

        <div className="slide">
          <div className="bg" style={{backgroundImage: 'url(./hands.png)'}}></div>
          <div className="overlay"></div>
          <div className="hero-content">
            <h1><span>From</span> <span>Rural</span> <span>Hands</span> <span>to</span> <span>Urban</span> <span>Homes</span></h1>
            <p className="desc">We connect artisans directly with customers, ensuring fair trade and authentic quality.</p>
            <div className="hero-ctas">
              <a href="#" className="btn-primary">Shop Now</a>
              <a href="#categories" className="btn-ghost">Explore Categories</a>
            </div>
          </div>
        </div>

        <div className="slide">
          <div className="bg" style={{backgroundImage: 'url(./saree.jpg)'}}></div>
          <div className="overlay"></div>
          <div className="hero-content">
            <h1><span>Draped</span> <span>in</span> <span>Traditions</span></h1>
            <p className="desc">Celebrating India's timeless elegance through handwoven sarees and stories of heritage.</p>
            <div className="hero-ctas"> 
              <a href="#" className="btn-primary">Shop Now</a>
              <a href="#categories" className="btn-ghost">Explore Categories</a>
            </div>
          </div>
        </div>

        <div className="slide">
          <div className="bg" style={{backgroundImage: 'url(./gajra.png)'}}></div>
          <div className="overlay"></div>
          <div className="hero-content">
            <h1><span>Adorned</span> <span>With</span> <span>Stories</span></h1>
            <p className="desc">Handcrafted jewelry that carries the legacy of rural artisans, crafted to grace your modern life.</p>
            <div className="hero-ctas">
              <a href="#" className="btn-primary">Shop Now</a>
              <a href="#categories" className="btn-ghost">Explore Categories</a>
            </div>
          </div>
        </div>

        <div className="slide">
          <div className="bg" style={{backgroundImage: 'url(./ayurved.jpg)'}}></div>
          <div className="overlay"></div>
          <div className="hero-content">
            <h1><span>Ancient</span> <span>Wisdom,</span> <span>Modern</span> <span>Wellbeing</span></h1>
            <p className="desc">Pure Ayurvedic treasures, crafted in harmony with nature, to nurture body, mind, and soul.</p>
            <div className="hero-ctas">
              <a href="#" className="btn-primary">Shop Now</a>
              <a href="#categories" className="btn-ghost">Explore Categories</a>
            </div>
          </div>
        </div>

        <div className="slide">
          <div className="bg" style={{backgroundImage: 'url(./mat.jpg)'}}></div>
          <div className="overlay"></div>
          <div className="hero-content">
            <h1><span>Celebrating</span> <span>Local</span> <span>Craft</span> <span>&</span> <span>Culture</span></h1>
            <p className="desc">Every purchase supports livelihoods and preserves heritage.</p>
            <div className="hero-ctas">
              <a href="#" className="btn-primary">Shop Now</a>
              <a href="#categories" className="btn-ghost">Explore Categories</a>
            </div>
          </div>
        </div>
        <div className="dots">
          <div className="dot"></div>
          <div className="dot"></div>
          <div className="dot"></div>
          <div className="dot"></div>
          <div className="dot"></div>
          <div className="dot"></div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="container">
        {/* CATEGORIES SECTION */}
        <section id="categories">
          <div className="categories-header">
            <h2>Explore Our Categories</h2>
            <p>Discover authentic products crafted by rural artisans across India</p>
          </div>
          
          <div className="categories-slider">
            <div className="categories-track">
               <Link to="/handicrafts" className="category-card">
                <div className="category-image">
                  <img src="./handicraft.png" alt="Handicrafts" />
                </div>
                <div className="category-name"><h3>Handicrafts</h3></div>
              </Link>
            <Link to="/Cloths" className="category-card">  {/* YEH CHANGE KIYA */}
    <div className="category-image">
      <img src="/Handcrafted Women's Heel Jutti, Traditional Punjabi Jutti, Embroidered Bridal Jutti, Comfortable Indian Footwear, Traditional Punjabi jutti.jpg" alt="Clothing & Footwear" />
    </div>
    <div className="category-name"><h3>Clothing & Footwear</h3></div>
  </Link>
  
  <Link to="/food" className="category-card">
    <div className="category-image">
      <img src="/food.png" alt="Food" />
    </div>
    <div className="category-name"><h3>Food</h3></div>
  </Link>

  <Link to="/jewellery" className="category-card">  {/* YEH CHANGE KIYA */}
    <div className="category-image">
      <img src="/jewel.jpg" alt="Jewelry" />
    </div>
    <div className="category-name"><h3>Jewelry</h3></div>
  </Link>
  
  <Link to="/eco-products" className="category-card">  {/* YEH CHANGE KIYA */}
    <div className="category-image">
      <img src="/eco.jpg" alt="Eco-Products" />
    </div>
    <div className="category-name"><h3>Eco-Products</h3></div>
  </Link>
  
  <Link to="/wellness" className="category-card">
    <div className="category-image">
      <img src="/W&S.jpg" alt="Wellness & SkinCare" />
    </div>
    <div className="category-name"><h3>Wellness & SkinCare</h3></div>
  </Link>
</div>
          </div>
        </section>

        {/* BEST SELLERS SECTION */}
        <section className="best-sellers">
          <h2>Our Best Sellers</h2>
          <p>Handpicked products loved by our customers</p>
          
          <div className="products-slider">
            <button className="slider-nav-btn prev" onClick={() => handleProductsScroll('prev')}>‹</button>
            <div className="products-track" ref={productsTrackRef}>
              <div className="product-card">
                <div className="product-image">
                  <img src="basket.jpg" alt="Handwoven Bamboo Basket" />
                </div>
                <div className="product-info">
                  <div className="product-brand">Rural Crafts Co.</div>
                  <h3 className="product-name">Handwoven Bamboo Basket</h3>
                  <p className="product-description">Traditional bamboo basket crafted by artisans from Assam. Perfect for storage and home decoration.</p>
                  <div className="product-price">₹899</div>
                  <button className="shop-now-btn">Shop Now</button>
                </div>
              </div>
              
              <div className="product-card">
                <div className="product-image">
                  <img src="./sareeis.jpg" alt="Pure Silk Saree" />
                </div>
                <div className="product-info">
                  <div className="product-brand">Khadi Heritage</div>
                  <h3 className="product-name">Pure Silk Saree</h3>
                  <p className="product-description">Hand-spun silk saree with traditional block prints. Comfortable and eco-friendly.</p>
                  <div className="product-price">₹1,299</div>
                  <button className="shop-now-btn">Shop Now</button>
                </div>
              </div>
              
              <div className="product-card">
                <div className="product-image">
                  <img src="./pendant.jpg" alt="Silver Necklace" />
                </div>
                <div className="product-info">
                  <div className="product-brand">Tribal Arts</div>
                  <h3 className="product-name">Silver Necklace</h3>
                  <p className="product-description">Minimal silver necklace . Handcrafted by skilled artisans.</p>
                  <div className="product-price">₹499</div>
                  <button className="shop-now-btn">Shop Now</button>
                </div>
              </div>
              
              <div className="product-card">
                <div className="product-image">
                  <img src="./3(bamboo).jpg" alt="Bamboo Mirror" />
                </div>
                <div className="product-info">
                  <div className="product-brand">ECO CRAFTERS</div>
                  <h3 className="product-name">Bamboo Mirror</h3>
                  <p className="product-description">Bring the warmth of nature into your space with our handcrafted bamboo mirror. </p>
                  <div className="product-price">₹799</div>
                  <button className="shop-now-btn">Shop Now</button>
                </div>
              </div>
              
              <div className="product-card">
                <div className="product-image">
                  <img src="./ChilliPickle.png" alt="Organic Chilli Pickle" />
                </div>
                <div className="product-info">
                  <div className="product-brand">Spice Valley</div>
                  <h3 className="product-name">Organic Chilli Pickle</h3>
                  <p className="product-description">Authentic blend of organic spices with chillies in the form of Pickle.</p>
                  <div className="product-price">₹199</div>
                  <button className="shop-now-btn">Shop Now</button>
                </div>
              </div>
              
              <div className="product-card">
                <div className="product-image">
                  <img src="./jute.jpg" alt="Handwoven Jute Bag" />
                </div>
                <div className="product-info">
                  <div className="product-brand">Eco Friendly</div>
                  <h3 className="product-name">Handwoven Jute Bag</h3>
                  <p className="product-description">Sustainable jute bag with beautiful embroidery. Perfect for daily use and eco-conscious living.</p>
                  <div className="product-price">₹399</div>
                  <button className="shop-now-btn">Shop Now</button>
                </div>
              </div>

              <div className="product-card">
                <div className="product-image">
                  <img src="./wall.jpg" alt="Madhubani Wall Art" />
                </div>
                <div className="product-info">
                  <div className="product-brand">Folk Art Collection</div>
                  <h3 className="product-name">Madhubani Wall Art</h3>
                  <p className="product-description">Traditional Madhubani painting on handmade paper. Authentic folk art from Bihar artisans.</p>
                  <div className="product-price">₹1,899</div>
                  <button className="shop-now-btn">Shop Now</button>
                </div>
              </div>

              <div className="product-card">
                <div className="product-image">
                  <img src="./bowl.jpg" alt="Handcarved Wooden Bowl Set" />
                </div>
                <div className="product-info">
                  <div className="product-brand">Wood Craft India</div>
                  <h3 className="product-name">Handcarved Wooden Bowl Set</h3>
                  <p className="product-description">Set of 4 wooden bowls carved from sustainable teak wood. Perfect for serving and decoration.</p>
                  <div className="product-price">₹1,599</div>
                  <button className="shop-now-btn">Shop Now</button>
                </div>
              </div>

              <div className="product-card">
                <div className="product-image">
                  <img src="./vase4.jpg" alt="Blue Pottery Vase" />
                </div>
                <div className="product-info">
                  <div className="product-brand">Potter's Guild</div>
                  <h3 className="product-name">Blue Pottery Vase</h3>
                  <p className="product-description">Hand-thrown ceramic vase with traditional blue pottery glaze from Rajasthan artisans.</p>
                  <div className="product-price">₹799</div>
                  <button className="shop-now-btn">Shop Now</button>
                </div>
              </div>

              <div className="product-card">
                <div className="product-image">
                  <img src="./scarf.jpg" alt="Pashmina Wool Scarf" />
                </div>
                <div className="product-info">
                  <div className="product-brand">Weaver's Pride</div>
                  <h3 className="product-name">Pashmina Wool Scarf</h3>
                  <p className="product-description">Luxurious handwoven pashmina scarf from Kashmir. Soft, warm, and elegantly designed.</p>
                  <div className="product-price">₹2,899</div>
                  <button className="shop-now-btn">Shop Now</button>
                </div>
              </div>

              <div className="product-card">
                <div className="product-image">
                  <img src="./diya.jpg" alt="Traditional Brass Diya" />
                </div>
                <div className="product-info">
                  <div className="product-brand">Metal Craft Co.</div>
                  <h3 className="product-name">Traditional Brass Diya</h3>
                  <p className="product-description">Handcrafted brass oil lamp with intricate engravings. Perfect for festivals and home decoration.</p>
                  <div className="product-price">₹459</div>
                  <button className="shop-now-btn">Shop Now</button>
                </div>
              </div>

              <div className="product-card">
                <div className="product-image">
                  <img src="./diya.jpg" alt="Kutch Embroidered Cushion" />
                </div>
                <div className="product-info">
                  <div className="product-brand">Textile Traditions</div>
                  <h3 className="product-name">Kutch Embroidered Cushion</h3>
                  <p className="product-description">Handembroidered cushion cover with mirror work from Gujarat. Adds elegance to any space.</p>
                  <div className="product-price">₹649</div>
                  <button className="shop-now-btn">Shop Now</button>
                </div>
              </div>
            </div>
            <button className="slider-nav-btn next" onClick={() => handleProductsScroll('next')}>›</button>
          </div>
        </section>

        {/* FEATURE SECTION */}
        <section className="feature" id="about">
          <div className="text">
            <h2>A marketplace connecting rural artisans to urban consumers</h2>
            <p>Explore a curated collection of handcrafted goods that celebrate local craft, sustainable practices, and fair livelihoods. We work directly with artisan groups to bring you authentic products with transparent sourcing.</p>
          </div>
          <div className="panel">
            <img src="./work.png" alt="Artisan at work" />
          </div>
        </section>

        {/* STATS COUNTER SECTION */}
        <section className="stats-section">
          <div className="stats-container">
            <div className="stats-header">
              <h2>Our Impact</h2>
              <p>Building bridges between tradition and modernity, one craft at a time</p>
            </div>
            
            <div className="stats-grid">
              <div className="stat-card">
                <span className="stat-number" data-target="1250">0</span>
                <div className="stat-label">Artisans Joined</div>
                <div className="stat-description">Skilled craftspeople from across India</div>
              </div>
              
              <div className="stat-card">
                <span className="stat-number" data-target="15000">0</span>
                <div className="stat-label">Orders Shipped</div>
                <div className="stat-description">Happy customers worldwide</div>
              </div>
              
              <div className="stat-card">
                <span className="stat-number" data-target="85">0</span>
                <div className="stat-label">Art Forms</div>
                <div className="stat-description">Traditional crafts preserved</div>
              </div>
              
              <div className="stat-card">
                <span className="stat-number" data-target="98">0</span>
                <div className="stat-label">Satisfaction Rate</div>
                <div className="stat-description">Customer happiness %</div>
              </div>
            </div>
          </div>
        </section>

        {/* COLLABORATORS SECTION */}
        <section className="collaborators-section">
          <div className="collaborators-header">
            <h2>Our Brand Partners</h2>
            <p>Trusted by leading brands who value authentic craftsmanship</p>
          </div>
          
          <div className="brands-grid">
            <div className="brand-item">
              <div className="brand-logo">
                <img src="./farm.png" alt="FabIndia" />
              </div>
            </div>

            <div className="brand-item">
              <div className="brand-logo">
                <img src="./herbs.png" alt="Good Earth" />
              </div>
            </div>

            <div className="brand-item">
              <div className="brand-logo">
                <img src="./shoetree.png" alt="Shoe Tree" />
              </div>
            </div>

            <div className="brand-item">
              <div className="brand-logo">
                <img src="./vasu.png" alt="Vasu" />
              </div>
            </div>

            <div className="brand-item">
              <div className="brand-logo">
                <img src="./renee.png" alt="Renee" />
              </div>
            </div>

            <div className="brand-item">
              <div className="brand-logo">
                <img src="./hc.png" alt="HC" />
              </div>
            </div>

            <div className="brand-item">
              <div className="brand-logo">
                <img src="./achaar gali.png" alt="Achaar Gali" />
              </div>
            </div>

            <div className="brand-item">
              <div className="brand-logo">
                <img src="./ever.png" alt="Ever" />
              </div>
            </div>

            <div className="brand-item">
              <div className="brand-logo">
                <img src="./itokri.png" alt="iTokri" />
              </div>
            </div>

            <div className="brand-item">
              <div className="brand-logo">
                <img src="./Achutney.png" alt="Achutney" />
              </div>
            </div>

            <div className="brand-item">
              <div className="brand-logo">
                <img src="./snitch.png" alt="Snitch" />
              </div>
            </div>

            <div className="brand-item">
              <div className="brand-logo">
                <img src="./spic.png" alt="Spic" />
              </div>
            </div>

            <div className="brand-item">
              <div className="brand-logo">
                <img src="./pashmina.png" alt="Pashmina" />
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* MODERN FOOTER */}
      <footer className="modern-footer">
        <div className="footer-content">
          <div className="footer-brand">
            <h3>Rurban Setu</h3>
            <p>Bridging the gap between rural artisans and urban consumers. We celebrate traditional craftsmanship while providing sustainable livelihoods to rural communities across India.</p>
            <div className="social-links">
              <a href="#" className="social-link">📘</a>
              <a href="#" className="social-link">📷</a>
              <a href="#" className="social-link">🐦</a>
              <a href="#" className="social-link">💼</a>
            </div>
          </div>
          
          <div className="footer-section">
            <h4>Shop</h4>
            <ul className="footer-links">
              <li><a href="#">Handicrafts</a></li>
              <li><a href="#">Clothing</a></li>
              <li><a href="#">Jewelry</a></li>
              <li><a href="#">Food Products</a></li>
              <li><a href="#">Wellness</a></li>
              <li><a href="#">Eco-Products</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Support</h4>
            <ul className="footer-links">
              <li><a href="#">Help Center</a></li>
              <li><a href="#">Shipping Info</a></li>
              <li><a href="#">Returns</a></li>
              <li><a href="#">Size Guide</a></li>
              <li><a href="#">Track Order</a></li>
              <li><a href="#">Contact Us</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Company</h4>
            <ul className="footer-links">
              <li><a href="#">About Us</a></li>
              <li><a href="#">Our Artisans</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Press</a></li>
              <li><a href="#">Blog</a></li>
              <li><a href="#">Partnerships</a></li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <div className="copyright">
              © 2024 Rurban Setu. All rights reserved.
            </div>
            <div className="footer-bottom-links">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
              <a href="#">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;