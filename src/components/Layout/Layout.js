import React from 'react';
import '../../styles/global.css';

export const Layout = ({ children }) => {
  return (
    <div className="layout">
      <header className="layout-header">
        <div className="header-content">
          <h1 className="logo">Noxer Store</h1>
          <nav className="navigation">
            <a href="#home">Home</a>
            <a href="#products">Products</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
          <div className="header-actions">
            <button className="cart-button">
              🛒 Cart
            </button>
          </div>
        </div>
      </header>

      <main className="layout-main">
        {children}
      </main>

      <footer className="layout-footer">
        <div className="footer-content">
          <div className="footer-section">
            <h3>About Us</h3>
            <p>Your trusted online store for quality products.</p>
          </div>
          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="#privacy">Privacy Policy</a></li>
              <li><a href="#terms">Terms of Service</a></li>
              <li><a href="#shipping">Shipping Info</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>Contact</h3>
            <p>Email: info@noxer.com</p>
            <p>Phone: +7 (999) 999-99-99</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 Noxer Store. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};
