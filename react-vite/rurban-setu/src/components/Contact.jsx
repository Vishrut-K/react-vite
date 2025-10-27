import React from "react";
import "./Contact.css";

function Contact() {
  return (
    <>
      {/* HEADER */}
      <header>
        <div className="header-content">
          <a href="/" className="logo">
            <div className="logo-text">
              <span className="top">Rurban</span>
              <span className="bottom">Setu</span>
            </div>
          </a>

          <nav className="nav-links">
            <a href="/" className="nav-link">Home</a>
            <a href="/about" className="nav-link">About</a>
            <a href="/contact" className="nav-link active">Contact</a>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <h1>Get In Touch</h1>
          <p>Have a question, suggestion, or want to partner with us? We'd love to hear from you. Our team is here to help connect you with authentic craftsmanship.</p>
          <p className="subtitle">Let's build something beautiful together</p>
        </div>
      </section>

      {/* CONTACT MAIN */}
      <section className="contact-main">
        <div className="contact-container">
          {/* CONTACT FORM */}
          <div className="contact-form-section">
            <h2>Send us a Message</h2>
            <p className="subtitle">Whether you're a customer, artisan, or potential partner, we're excited to connect with you and explore how we can work together.</p>

            <form className="contact-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="firstName">First Name</label>
                  <input type="text" id="firstName" name="firstName" required />
                </div>
                <div className="form-group">
                  <label htmlFor="lastName">Last Name</label>
                  <input type="text" id="lastName" name="lastName" required />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input type="email" id="email" name="email" required />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input type="tel" id="phone" name="phone" />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <select id="subject" name="subject" required>
                  <option value="">Select a topic</option>
                  <option value="general">General Inquiry</option>
                  <option value="orders">Orders & Shipping</option>
                  <option value="returns">Returns & Exchanges</option>
                  <option value="artisan">Become an Artisan Partner</option>
                  <option value="wholesale">Wholesale Opportunities</option>
                  <option value="press">Press & Media</option>
                  <option value="feedback">Feedback & Suggestions</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" placeholder="Tell us how we can help you..." required></textarea>
              </div>

              <button type="submit" className="submit-btn">Send Message</button>
            </form>
          </div>

          {/* CONTACT INFO */}
          <div className="contact-info">
            <h2>Contact Information</h2>

            <div className="info-card">
              <h3>Customer Support</h3>
              <p><strong>Email:</strong> <a href="mailto:support@rurbansetu.com">support@rurbansetu.com</a></p>
              <p><strong>Phone:</strong> <a href="tel:+911234567890">+91 123 456 7890</a></p>
              <p><strong>Hours:</strong> Mon-Fri 9AM-6PM IST</p>
            </div>

            <div className="info-card">
              <h3>Artisan Partnerships</h3>
              <p><strong>Email:</strong> <a href="mailto:artisans@rurbansetu.com">artisans@rurbansetu.com</a></p>
              <p><strong>Phone:</strong> <a href="tel:+911234567891">+91 123 456 7891</a></p>
              <p>For artisans interested in joining our platform</p>
            </div>

            <div className="info-card">
              <h3>Business Inquiries</h3>
              <p><strong>Email:</strong> <a href="mailto:business@rurbansetu.com">business@rurbansetu.com</a></p>
              <p><strong>Phone:</strong> <a href="tel:+911234567892">+91 123 456 7892</a></p>
              <p>Wholesale, partnerships, and collaborations</p>
            </div>

            <div className="info-card">
              <h3>Press & Media</h3>
              <p><strong>Email:</strong> <a href="mailto:press@rurbansetu.com">press@rurbansetu.com</a></p>
              <p>Media inquiries, press releases, and interviews</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="faq">
        <div className="faq-content">
          <h2>Frequently Asked Questions</h2>
          <p className="subtitle">Quick answers to common questions about our platform and services</p>

          <div className="faq-item">
            <div className="faq-question">How can I track my order?</div>
            <div className="faq-answer">
              Once your order is confirmed, you'll receive a tracking number via email. You can use this to monitor your shipment's progress on our website or the courier partner's platform.
            </div>
          </div>

          <div className="faq-item">
            <div className="faq-question">What is your return policy?</div>
            <div className="faq-answer">
              We offer a 7-day return policy for most items. Products must be in original condition with tags attached. Customized or personalized items cannot be returned unless defective.
            </div>
          </div>

          <div className="faq-item">
            <div className="faq-question">How do I become an artisan partner?</div>
            <div className="faq-answer">
              We welcome skilled artisans who create authentic, traditional crafts. Contact us at artisans@rurbansetu.com with samples of your work.
            </div>
          </div>

          <div className="faq-item">
            <div className="faq-question">Do you ship internationally?</div>
            <div className="faq-answer">
              Currently, we ship within India. We're working on expanding internationally soon.
            </div>
          </div>

          <div className="faq-item">
            <div className="faq-question">Are your products authentic?</div>
            <div className="faq-answer">
              Absolutely! Every product is handcrafted by verified artisans using traditional techniques.
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="ready-to-explore">
  <div className="explore-content">
    <h2>Ready to Explore</h2>
    <p>Discover our amazing services and solutions crafted for you.</p>
    <button className="cta-btn">Get Started</button>
  </div>
</section>


      {/* FOOTER */}
      <footer>
        <div className="footer-content">
          <div className="footer-brand">
            <h3>Rurban Setu</h3>
            <p>Bridging traditions with tomorrow. We celebrate traditional craftsmanship while providing sustainable livelihoods to rural communities across India.</p>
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

export default Contact;
