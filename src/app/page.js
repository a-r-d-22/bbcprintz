'use client';

import React from 'react';

const HomePage = () => {
  return (
    <>
      {/* Top Bar */}
      <div className="topbar">
        <div className="container">
          <div>0247666426 / 0548068470 | bbcprintzfiapre@gmail.com</div>
          <div>Quality at Affordable Price</div>
        </div>
      </div>

      {/* Header */}
      <header className="site-header">
        <div className="container">
          <a href="/" className="site-logo">
            <img src="/logo.jpg" alt="B.B.C PRINTZ" />
          </a>
          <nav className="main-nav">
            <ul>
              <li className="active"><a href="/">Home</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#features">Why Us</a></li>
              <li><a href="/order">Order Goods</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div style={{ maxWidth: '600px' }}>
            <h1>Premium <span>Printing</span> Services You Can Trust</h1>
            <p>From business cards to large-format banners — B.B.C PRINTZ delivers quality printing at affordable prices. Serving Sunyani, Fiapre and across Ghana.</p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '2rem' }}>
              <a href="/order" className="btn btn--primary">
                Browse Services
              </a>
              <a href="#contact" className="btn btn--secondary">
                📞 Contact Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="services section-padding" id="services">
        <div className="container">
          <div className="text-center">
            <h2>Our Printing Services</h2>
            <p style={{ color: 'var(--bbc-gray-500)', marginBottom: 'var(--space-2xl)', maxWidth: '600px', margin: '0 auto' }}>Professional printing solutions for individuals and businesses. Quality you can see and feel.</p>
          </div>
          <div className="services-grid">
            <ServiceCard title="Business Cards" description="Premium double-sided business cards on 350gsm card stock. Matte or gloss finish." />
            <ServiceCard title="Flyers & Leaflets" description="Full-colour A5 flyers on 130gsm gloss paper. Great for promotions and events." />
            <ServiceCard title="Banners & Backdrops" description="Weather-resistant flex banners with eyelets. Vibrant, durable ink for indoor or outdoor." />
            <ServiceCard title="Booklets & Brochures" description="Saddle-stitched full-colour booklets. Perfect for catalogues and company profiles." />
            <ServiceCard title="Stickers & Labels" description="Custom-cut waterproof vinyl stickers and product labels. Fade-resistant." />
            <ServiceCard title="T-Shirt Printing" description="High-quality DTF/screen printing on cotton tees. Great for teams and events." />
          </div>
          <div style={{ textAlign: 'center', marginTop: 'var(--space-2xl)' }}>
            <a href="/order" className="btn btn--primary">View All Services →</a>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features section-padding" id="features">
        <div className="container">
          <div className="text-center">
            <h2>Why Choose B.B.C PRINTZ?</h2>
            <p style={{ color: 'var(--bbc-gray-500)', marginBottom: 'var(--space-2xl)', maxWidth: '600px', margin: '0 auto' }}>We combine quality craftsmanship with modern printing technology to deliver outstanding results.</p>
          </div>
          <div className="features-grid">
            <FeatureCard title="Premium Quality" description="High-resolution printing on premium materials. Every job meets our strict quality standards." />
            <FeatureCard title="Affordable Prices" description="Competitive pricing without compromising quality. The best value for your printing needs in Ghana." />
            <FeatureCard title="Fast Turnaround" description="Quick production and timely delivery. Choose your preferred booking date at checkout." />
            <FeatureCard title="Ghana-wide Delivery" description="We deliver across Ghana — Greater Accra, Kumasi, Takoradi, Bono Region and more." />
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-banner">
        <div className="container">
          <h2>Ready to Print?</h2>
          <p>Get your business cards, flyers, banners and more — designed and printed to perfection.</p>
          <a href="/order" className="btn btn--primary">Start Your Order 🖨️</a>
        </div>
      </section>

      {/* Location */}
      <section className="location section-padding" id="contact">
        <div className="container">
          <div>
            <h2>Visit Our Shop</h2>
            <p style={{ color: 'var(--bbc-gray-500)', marginBottom: 'var(--space-xl)' }}>Come see our work and discuss your printing needs in person.</p>
            <LocationDetail label="Address" value="Sunyani–Berekum Rd, Catholic University Road, Fiapre" />
            <LocationDetail label="Phone" value="0247666426 / 0548068470" />
            <LocationDetail label="Working Hours" value="Mon-Sat: 7:30am - 9:00pm | Sun: 2:00pm - 9:00pm" />
            <LocationDetail label="Email" value="bbcprintzfiapre@gmail.com" />
          </div>
          <div className="location__map">
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15774.7!2d-2.35!3d7.37!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfdb5af34c832a73%3A0x5a0b7c3d9e3f4e8a!2sFiapre!5e0!3m2!1sen!2sgh!4v1234567890" allowFullScreen="" loading="lazy" title="BBC Printz Location" />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <img src="/logo.jpg" alt="B.B.C PRINTZ" />
              <p>Quality printing at affordable price. Business cards, flyers, banners, booklets, stickers & T-shirt printing.</p>
            </div>
            <div className="footer-col">
              <h4>Quick Links</h4>
              <ul>
                <li><a href="/">Home</a></li>
                <li><a href="/order">Shop</a></li>
                <li><a href="/track">Track Order</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Services</h4>
              <ul>
                <li><a href="/order">Business Cards</a></li>
                <li><a href="/order">Flyers & Leaflets</a></li>
                <li><a href="/order">Banners</a></li>
                <li><a href="/order">T-Shirt Printing</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Contact</h4>
              <ul>
                <li>📍 Sunyani–Berekum Rd, Fiapre</li>
                <li>📞 0247666426 / 0548068470</li>
                <li>📧 bbcprintzfiapre@gmail.com</li>
                <li>🕐 Mon-Sat: 7:30am - 9:00pm</li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <span>&copy; 2026 <strong>B.B.C PRINTZ</strong>. All rights reserved.</span>
            <span>Quality at Affordable Price — <a href="#services">Order Now</a></span>
          </div>
        </div>
      </footer>
    </>
  );
};

const ServiceCard = ({ title, description }) => (
  <div className="service-card">
    <div className="service-card__body">
      <h3 className="service-card__title">{title}</h3>
      <p className="service-card__desc">{description}</p>
    </div>
  </div>
);

const FeatureCard = ({ title, description }) => (
  <div className="feature-card">
    <div className="feature-card__icon">
      <svg viewBox="0 0 24 24"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z" /></svg>
    </div>
    <h3>{title}</h3>
    <p>{description}</p>
  </div>
);

const LocationDetail = ({ label, value }) => (
  <div className="location__detail">
    <div className="location__detail-icon">
      <svg viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" /></svg>
    </div>
    <div>
      <h4>{label}</h4>
      <p>{value}</p>
    </div>
  </div>
);

export default HomePage;
