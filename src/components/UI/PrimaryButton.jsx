import React from 'react';
import './PrimaryButton.css';

const PrimaryButton = ({ children, onClick, type = 'button', variant = 'primary', className = '' }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`ui-btn ui-btn-${variant} ${className}`}
    >
      {children}
    </button>
  );
};

export default PrimaryButton;