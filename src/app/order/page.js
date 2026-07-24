'use client';

import React from 'react';

const OrderPage = () => {
  return (
    <div>
      <div className="topbar">
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between' }}>
          <div>0247666426 / 0548068470 | bbcprintzfiapre@gmail.com</div>
          <div>Quality at Affordable Price</div>
        </div>
      </div>

      <header className="site-header">
        <div className="container">
          <a href="/" className="site-logo">
            <img src="/logo.jpg" alt="B.B.C PRINTZ" />
          </a>
          <nav className="main-nav">
            <ul>
              <li><a href="/">Home</a></li>
              <li className="active"><a href="/order">Order Goods</a></li>
            </ul>
          </nav>
        </div>
      </header>

      <section style={{
        background: 'var(--bbc-gradient-hero)',
        color: 'white',
        padding: '4rem 0',
        textAlign: 'center',
      }}>
        <div className="container">
          <h1 style={{ color: 'white' }}>Place Your Order</h1>
          <p style={{ opacity: 0.8, fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>
            Select the service you need below, fill out the form, upload your designs, and complete your payment via ExpressPay safely and securely.
          </p>
        </div>
      </section>

      <section style={{ background: 'var(--bbc-off-white)', padding: '4rem 0' }}>
        <div className="container">
          <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
            <h2>Order Services</h2>
            <p style={{ color: 'var(--bbc-gray-500)' }}>Browse our printing services and place your order online.</p>
            <div style={{ marginTop: '2rem' }}>
              <a href="#services" className="btn btn--primary">View Services</a>
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-bottom" style={{ justifyContent: 'center' }}>
            <span>&copy; 2026 <strong>B.B.C PRINTZ</strong>. All rights reserved.</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default OrderPage;
