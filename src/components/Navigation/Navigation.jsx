import React from 'react';
import { NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import './Navigation.css';

const Navigation = () => {
  const cartItems = useSelector((state) => state.items);
  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="main-nav">
      <NavLink to="/" end className="nav-link">
        Home
      </NavLink>
      <NavLink to="/catalog" className="nav-link">
        Catalog
      </NavLink>
      <NavLink to="/cart" className="nav-link">
        Cart{totalCount > 0 ? ` (${totalCount})` : ''}
      </NavLink>
    </nav>
  );
};

export default Navigation;