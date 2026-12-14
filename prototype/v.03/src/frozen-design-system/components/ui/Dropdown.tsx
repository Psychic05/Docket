import React from 'react';
import './DocketPrimitives.css';

export interface DropdownOption {
  value: string;
  label: string;
}

export interface DropdownProps {
  label?: string;
  value: string;
  onChange: (val: string) => void;
  options: DropdownOption[];
}

export const Dropdown: React.FC<DropdownProps> = ({ label, value, onChange, options }) => (
  <div className="dk-field-wrap">
    {label && <label className="dk-label">{label}</label>}
    <select className="dk-select" value={value} onChange={e => onChange(e.target.value)}>
      {options.map(o => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  </div>
);

export const SelectDropdown = Dropdown;
