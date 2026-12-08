import React from 'react';
import './Select.css';

const Select = ({ label, value, onChange, options }) => {
  return (
    <div className="ui-select-group">
      {label && <label className="ui-select-label">{label}</label>}
      <select className="ui-select" value={value} onChange={onChange}>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Select;