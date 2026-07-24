'use client';

import React from 'react';

const AdminPage = () => {
  return (
    <div>
      <header style={{
        background: 'linear-gradient(90deg, var(--bbc-navy) 0%, var(--bbc-blue) 100%)',
        padding: '18px 30px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        color: 'white',
      }}>
        <img src="/logo.png" alt="BBC Printz" style={{ height: '38px' }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <span style={{ fontSize: '0.9rem' }}>Logged in as: <strong>Admin</strong></span>
          <button style={{
            background: 'var(--bbc-navy)',
            border: '1px solid rgba(255,255,255,0.2)',
            color: 'white',
            padding: '8px 24px',
            borderRadius: '30px',
            cursor: 'pointer',
            textDecoration: 'none',
            fontSize: '0.95rem',
            fontWeight: '700',
          }}>Log Out</button>
        </div>
      </header>

      <main style={{ flex: 1, padding: '30px', textAlign: 'center' }}>
        <div className="container">
          <h1>Admin Dashboard</h1>
          <p style={{ color: 'var(--bbc-gray-500)', marginBottom: '2rem' }}>
            Staff portal for order management, worker registration, and order tracking.
          </p>
          <div style={{ marginTop: '2rem' }}>
            <a href="/" className="btn btn--primary">Back to Home</a>
          </div>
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

export default AdminPage;
