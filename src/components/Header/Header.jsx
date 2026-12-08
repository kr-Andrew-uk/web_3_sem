import React from 'react';
import Navigation from '../Navigation/Navigation';
import './Header.css';

const Header = () => {
  return (
    <header className="site-header">
      <div className="header-container">
        <div className="logo-box">
          <span className="logo-mark">B</span>
          <span className="logo-title">BookShelf</span>
        </div>
        <Navigation />
      </div>
    </header>
  );
};

export default Header;