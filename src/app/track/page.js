'use client';

import React from 'react';

const TrackPage = () => {
  return (
    <div>
      <header style={{ background: 'var(--bbc-blue)', padding: '15px 0' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'center' }}>
          <a href="/">
            <img src="/logo.png" alt="BBC Printz" style={{ height: '40px' }} />
          </a>
        </div>
      </header>

      <main className="container" style={{ flex: 1, padding: '40px 15px', maxWidth: '600px', margin: '0 auto' }}>
        <div style={{
          background: 'white',
          borderRadius: 'var(--radius-xl)',
          padding: 'var(--space-2xl)',
          boxShadow: 'var(--shadow-lg)',
          border: '1px solid var(--bbc-gray-200)',
          marginBottom: 'var(--space-2xl)',
        }}>
          <h2 style={{ textAlign: 'center', color: 'var(--bbc-blue)', marginBottom: '5px' }}>Track Your Order</h2>
          <p style={{ textAlign: 'center', color: 'var(--bbc-gray-500)', marginBottom: '30px' }}>
            Enter your Order ID and Phone Number to check your order status or message our team.
          </p>

          <form onSubmit={(e) => {
            e.preventDefault();
            alert('Track functionality coming soon!');
          }}>
            <div className="form-group">
              <label>Order ID</label>
              <input type="number" className="form-control" placeholder="e.g. 1024" required />
            </div>
            <div className="form-group">
              <label>Phone Number</label>
              <input type="tel" className="form-control" placeholder="The number you used to order" required />
            </div>
            <button type="submit" className="btn btn--primary" style={{ width: '100%' }}>Access Order</button>
          </form>
        </div>
      </main>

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

export default TrackPage;
