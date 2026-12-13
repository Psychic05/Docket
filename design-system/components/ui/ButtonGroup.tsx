import React from 'react';
import './DocketPrimitives.css';

export interface ButtonGroupOption {
  value: string;
  label: string;
}

export interface ButtonGroupProps {
  options: ButtonGroupOption[];
  value: string;
  onChange: (val: string) => void;
  fullWidth?: boolean;
}

export const ButtonGroup: React.FC<ButtonGroupProps> = ({
  options,
  value,
  onChange,
  fullWidth = false,
}) => (
  <div className={`dk-btn-group ${fullWidth ? 'dk-btn-group--full' : ''}`} role="group">
    {options.map(opt => (
      <button
        key={opt.value}
        type="button"
        className={`dk-btn-group__item ${value === opt.value ? 'is-selected' : ''}`}
        onClick={() => onChange(opt.value)}
      >
        {opt.label}
      </button>
    ))}
  </div>
);
