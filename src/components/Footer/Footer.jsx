import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-info">
            <h4>BookShelf</h4>
            <p>Інтернет-книгарня. Львів, 2026.</p>
          </div>
          
          <div className="footer-brand">
            <span className="footer-logo">B</span>
            <span className="footer-brand-name">BookShelf</span>
          </div>

          <div className="footer-socials">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="social-badge" title="GitHub">
              GitHub
            </a>
            <a href="https://telegram.org" target="_blank" rel="noreferrer" className="social-badge" title="Telegram">
              Telegram
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="social-badge" title="LinkedIn">
              LinkedIn
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>2026 | IoT | IP-21 | Kruk Andrii</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;