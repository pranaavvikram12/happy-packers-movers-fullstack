import React from "react";
import LegacyPage from "../components/LegacyPage";

const markup = `
<div class="top-bar">
  <div class="container">
    <div class="top-bar-content">
      <a class="top-bar-item" href="tel:+919894525335">📞 +91 98945 25335</a>
      <span class="top-bar-divider">|</span>
      <a class="top-bar-item" href="tel:+919789397878">📞 +91 97893 97878</a>
      <span class="top-bar-divider">|</span>
      <span class="top-bar-item top-bar-gst">GSTIN: 33BMJPA0538B1ZU</span>
      <span class="top-bar-divider hide-mobile">|</span>
      <span class="top-bar-item top-bar-location hide-mobile">📍 Coimbatore — <strong>All Over India Service</strong></span>
    </div>
  </div>
</div>

<nav class="navbar" id="navbar">
  <div class="container">
    <a class="nav-brand" href="/">
      <div class="logo-icon">
        <img alt="Happy Packers & Movers logo" height="46" src="assets/images/logo.svg" width="110"/>
      </div>
      <h2>Happy<span>Packers</span> &amp; Movers and Logistics</h2>
    </a>
    <div class="nav-links" id="navLinks">
      <a href="/">Home</a>
      <a href="/services">Services</a>
      <a href="/logistics" class="active">Logistics</a>
      <a href="/about">About Us</a>
      <a href="/contact">Contact</a>
      <a class="btn btn-primary btn-sm nav-call-btn" href="tel:+919894525335">📞 +91 98945 25335</a>
    </div>
    <div class="nav-toggle" id="navToggle"><span></span><span></span><span></span></div>
  </div>
</nav>

<section class="page-hero">
  <div class="container">
    <div class="page-hero-content">
      <div class="breadcrumb">
        <a href="/">Home</a>
        <span class="separator">›</span>
        <span class="current">Logistics</span>
      </div>
      <h1>Reliable Logistics Services Across India</h1>
      <p>Moving goods safely, efficiently and on time with dependable logistics solutions from Coimbatore to destinations across India.</p>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="about-story">
      <div class="reveal">
        <img
          alt="Professional goods transportation and logistics"
          src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80&auto=format&fit=crop"
        />
      </div>
      <div class="reveal">
        <span class="section-tag">Our Logistics Services</span>
        <h2>Complete Logistics Solutions for Your Business</h2>
        <p style="margin-bottom:20px;">
          Happy Packers &amp; Movers and Logistics provides dependable logistics and goods transportation solutions designed to meet the needs of individuals and businesses.
        </p>
        <p style="margin-bottom:20px;">
          From goods collection and transportation to careful handling and delivery, we focus on providing a smooth and reliable experience for every customer.
        </p>
        <p style="margin-bottom:20px;">
          With our base in Coimbatore and service coverage across India, we aim to make goods movement simple, convenient and stress-free.
        </p>
        <a class="btn btn-primary" href="/contact">Enquire Now →</a>
      </div>
    </div>
  </div>
</section>

<section class="section section-gray">
  <div class="container">
    <div class="section-header reveal">
      <span class="section-tag">What We Provide</span>
      <h2>Our Logistics Solutions</h2>
      <p>Transportation and goods handling solutions for different requirements.</p>
    </div>

    <div class="services-grid">
      <div class="service-card reveal">
        <div class="sc-icon blue">🚛</div>
        <h3>Goods Transportation</h3>
        <p>Reliable transportation of goods between cities and destinations across India.</p>
      </div>

      <div class="service-card reveal">
        <div class="sc-icon orange">📦</div>
        <h3>Cargo Handling</h3>
        <p>Careful handling and coordination of goods during transportation.</p>
      </div>

      <div class="service-card reveal">
        <div class="sc-icon green">🏭</div>
        <h3>Commercial Logistics</h3>
        <p>Goods movement solutions for shops, offices and business requirements.</p>
      </div>

      <div class="service-card reveal">
        <div class="sc-icon purple">🚚</div>
        <h3>Door-to-Door Delivery</h3>
        <p>Convenient pickup and delivery coordination based on your transportation needs.</p>
      </div>

      <div class="service-card reveal">
        <div class="sc-icon blue">📍</div>
        <h3>Pan-India Transportation</h3>
        <p>Transportation support from Coimbatore to major cities and destinations across India.</p>
      </div>

      <div class="service-card reveal">
        <div class="sc-icon orange">🤝</div>
        <h3>Business Logistics Support</h3>
        <p>Transportation coordination to support the goods movement needs of businesses.</p>
      </div>
    </div>
  </div>
</section>

<section class="section section-dark">
  <div class="container">
    <div class="section-header reveal">
      <span class="section-tag">Why Choose Us</span>
      <h2>Your Goods, Our Responsibility</h2>
      <p style="color:rgba(255,255,255,0.6);">We focus on reliable service and customer satisfaction.</p>
    </div>

    <div class="why-grid">
      <div class="why-card reveal">
        <div class="wc-icon">🛡️</div>
        <h3>Careful Handling</h3>
        <p>We prioritise the safe handling of goods throughout the transportation process.</p>
      </div>

      <div class="why-card reveal">
        <div class="wc-icon">⏱️</div>
        <h3>Timely Coordination</h3>
        <p>We focus on planned transportation and dependable delivery coordination.</p>
      </div>

      <div class="why-card reveal">
        <div class="wc-icon">🌐</div>
        <h3>All India Service</h3>
        <p>Logistics and transportation support connecting Coimbatore with destinations across India.</p>
      </div>

      <div class="why-card reveal">
        <div class="wc-icon">⭐</div>
        <h3>Customer Focus</h3>
        <p>Our priority is understanding your requirements and providing suitable solutions.</p>
      </div>
    </div>
  </div>
</section>

<section class="cta-banner">
  <div class="container">
    <h2>Looking for Reliable Logistics Services?</h2>
    <p>Contact Happy Packers &amp; Movers and Logistics for your goods transportation requirements.</p>
    <div class="cta-buttons">
      <a class="btn btn-lg" href="tel:+919894525335" style="background:var(--white);color:var(--orange-dark);">📞 Call Now — +91 98945 25335</a>
      <a class="btn btn-outline btn-lg" href="/contact">Get a Quote →</a>
    </div>
  </div>
</section>

<footer class="footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <img alt="Happy Packers & Movers logo" class="footer-logo" height="50" src="assets/images/logo.svg" width="120"/>
        <h3>Happy<span>Packers</span> &amp; Movers and Logistics</h3>
        <p>Your trusted relocation and logistics partner in Coimbatore, serving destinations across India.</p>
        <p style="margin-top:8px;font-size:0.8rem;color:rgba(255,255,255,0.5);">GSTIN: 33BMJPA0538B1ZU</p>
      </div>

      <div class="footer-col">
        <h4>Quick Links</h4>
        <ul>
          <li><a href="/">Home</a></li>
          <li><a href="/services">Services</a></li>
          <li><a href="/logistics">Logistics</a></li>
          <li><a href="/about">About Us</a></li>
          <li><a href="/contact">Contact</a></li>
        </ul>
      </div>

      <div class="footer-col">
        <h4>Our Services</h4>
        <ul>
          <li><a href="/services">House Shifting</a></li>
          <li><a href="/services">Office Shifting</a></li>
          <li><a href="/logistics">Goods Transportation</a></li>
          <li><a href="/logistics">Commercial Logistics</a></li>
          <li><a href="/logistics">Cargo Handling</a></li>
          <li><a href="/services#local-shifting">Local Shifting</a></li>
          <li><a href="/services#storage">Storage Warehouse</a></li>
          <li><a href="/logistics">Logistics Services</a></li>
          <li><a href="/services#insurance">Insurance Facility</a></li>
        </ul>
      </div>

      <div class="footer-col">
        <h4>Contact Us</h4>
        <p>📍 Coimbatore - 641 107<br/>Tamil Nadu, India</p>
        <p>📞 <a href="tel:+919894525335">+91 98945 25335</a></p>
        <p>📞 <a href="tel:+919789397878">+91 97893 97878</a></p>
        <p>📸 <a href="https://www.instagram.com/happypackersmovers/" target="_blank" rel="noopener noreferrer">Follow us on Instagram</a></p>
        <p>✉️ <a href="mailto:happypackersandmoverslogistics@gmail.com">happypackersandmoverslogistics@gmail.com</a></p>
      </div>
    </div>

    <div class="footer-bottom">
      <p>© 2026 Happy Packers &amp; Movers and Logistics. All rights reserved.</p>
    </div>
  </div>
</footer>
`;

export default function LogisticsPage() {
  return <LegacyPage markup={markup} />;
}