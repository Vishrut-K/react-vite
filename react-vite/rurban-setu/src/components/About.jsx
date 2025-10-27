import React from "react";
import "./About.css";
import { Link } from "react-router-dom";

function About() {
  return (
    <>
      {/* HEADER */}
      <header>
        <div className="header-content">
          <Link to="/" className="logo">
            <div className="logo-text">
              <span className="top">Rurban</span>
              <span className="bottom">Setu</span>
            </div>
          </Link>

          <nav className="nav-links">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/about" className="nav-link">About</Link>
            <Link to="/contact" className="nav-link">Contact</Link>
          </nav>
        </div>
      </header>

      {/* HERO - WITH INLINE STYLES FOR PERFECT CENTERING */}
      <section className="hero">
        <div 
          className="hero-content"
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            textAlign: 'center',
            width: '80%',
            maxWidth: '900px',
            zIndex: 2,
            padding: '40px 20px'
          }}
        >
          <h1 style={{
            textAlign: 'center', 
            margin: '0 auto 20px',
            fontSize: '48px',
            color: 'white',
            fontWeight: 600
          }}>
            About Rurban Setu
          </h1>
          <p style={{
            textAlign: 'center', 
            margin: '0 auto 10px',
            fontSize: '18px',
            color: '#f0f0f0'
          }}>
            Connecting Rural Artisans with Urban Opportunities
          </p>
          <p 
            className="subtitle" 
            style={{
              textAlign: 'center', 
              margin: '0 auto',
              fontSize: '16px',
              color: 'rgba(255, 255, 255, 0.8)',
              fontStyle: 'italic'
            }}
          >
            A Bridge Between Tradition and Tomorrow
          </p>
        </div>
      </section>

      {/* STORY */}
      <section className="story">
        <img src="/Travel Photography Portfolio.jpg" alt="Artisan at work" />
        <div className="story-content">
          <h2>Our Story</h2>
          <p>
            Rurban Setu was conceived as a digital bridge connecting{" "}
            <span className="highlight">skilled rural artisans</span> with urban consumers who value authentic craftsmanship. 
            This platform represents our commitment to preserving traditional arts while creating sustainable economic opportunities.
          </p>
          <p>
            We believe that every handcrafted product tells a story — of heritage, skill, and the dreams of artisans who have inherited 
            centuries-old techniques. Through technology, we make these stories accessible to a global audience.
          </p>
          <p>
            Our mission extends beyond commerce; we're building a community that celebrates cultural diversity, supports fair trade, 
            and ensures that traditional crafts thrive in the modern world.
          </p>
        </div>
      </section>

      {/* WHY SECTION */}
      <section className="why">
        <div className="why-content">
          <h2>Why Choose Rurban Setu</h2>
          <p className="subtitle">
            We're more than just a marketplace — we're a movement towards sustainable, authentic living
          </p>
          <div className="why-grid">
            <div className="why-card">
              <h3>Authentic Craftsmanship</h3>
              <p>
                Every product is handcrafted by skilled artisans using traditional techniques passed down through generations.
              </p>
            </div>
            <div className="why-card">
              <h3>Fair Trade Practices</h3>
              <p>
                We ensure artisans receive fair compensation, creating sustainable livelihoods in rural communities.
              </p>
            </div>
            <div className="why-card">
              <h3>Cultural Preservation</h3>
              <p>
                Supporting traditional arts and crafts helps preserve India's rich cultural heritage for future generations.
              </p>
            </div>
            <div className="why-card">
              <h3>Quality Assurance</h3>
              <p>
                Each product undergoes careful quality checks to ensure you receive only the finest handcrafted goods.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION SECTION */}
      <section className="mission">
        <div className="mission-content">
          <h2>Our Mission & Vision</h2>
          <p className="subtitle">
            Building bridges between rural heritage and urban lifestyle through meaningful connections
          </p>
          <div className="mission-grid">
            <div className="mission-card">
              <h3>Empower Artisans</h3>
              <p>
                Provide rural artisans with direct access to urban markets, eliminating middlemen and ensuring better returns for their craftsmanship.
              </p>
            </div>
            <div className="mission-card">
              <h3>Preserve Heritage</h3>
              <p>
                Celebrate and sustain traditional Indian arts and crafts by creating demand and appreciation for authentic, handmade products in modern markets.
              </p>
            </div>
            <div className="mission-card">
              <h3>Build Community</h3>
              <p>
                Foster meaningful connections between artisans and customers, creating a community that values authentic craftsmanship and cultural heritage.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* IMPACT */}
      <section className="impact">
        <div className="impact-container">
          <div className="impact-content">
            <h2>Our Impact</h2>
            <p className="subtitle">
              Building bridges between tradition and modernity, one craft at a time
            </p>
            <div className="impact-grid">
              <div className="impact-card">
                <h3>1250+</h3>
                <p>Artisans Empowered</p>
                <div className="impact-description">Skilled craftspeople across India</div>
              </div>
              <div className="impact-card">
                <h3>15,000+</h3>
                <p>Orders Fulfilled</p>
                <div className="impact-description">Happy customers worldwide</div>
              </div>
              <div className="impact-card">
                <h3>85+</h3>
                <p>Art Forms Preserved</p>
                <div className="impact-description">Traditional crafts supported</div>
              </div>
              <div className="impact-card">
                <h3>98%</h3>
                <p>Customer Satisfaction</p>
                <div className="impact-description">Quality & service excellence</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>Join Our Journey</h2>
          <p>
            Be part of a movement that celebrates authentic craftsmanship, supports rural communities, and brings the beauty of traditional Indian arts into modern homes. 
            Every purchase you make creates a positive impact on artisan lives.
          </p>
          <div className="cta-buttons">
            <Link to="/" className="btn btn-primary">Start Shopping</Link>
            <a href="#" className="btn btn-secondary">Meet Our Artisans</a>
            <a href="#" className="btn btn-secondary">Learn More</a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="footer-content">
          <div className="footer-brand">
            <h3>Rurban Setu</h3>
            <p>
              Bridging traditions with tomorrow. We celebrate traditional craftsmanship while providing sustainable livelihoods to rural communities across India.
            </p>
          </div>

          <div className="footer-section">
            <h4>Shop</h4>
            <ul className="footer-links">
              <li><a href="#">Handicrafts</a></li>
              <li><a href="#">Clothing & Footwear</a></li>
              <li><a href="#">Jewelry</a></li>
              <li><a href="#">Food Products</a></li>
              <li><a href="#">Wellness & SkinCare</a></li>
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
              <li><a href="#">Partnerships</a></li>
              <li><a href="#">Press</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Blog</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2024 Rurban Setu. All rights reserved. Bridging traditions with tomorrow.</p>
        </div>
      </footer>
    </>
  );
}

export default About;