import React from 'react';
import './DocketPrimitives.css';

export interface InputProps {
  label?: string;
  hint?: string;
  error?: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  type?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  hint,
  error,
  value,
  onChange,
  placeholder,
  type = 'text',
}) => (
  <div className="dk-field-wrap">
    {label && <label className="dk-label">{label}</label>}
    <input
      className={`dk-input ${error ? 'is-error' : ''}`}
      type={type}
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
    />
    {error ? <span className="dk-error-text">{error}</span> : hint && <span className="dk-hint">{hint}</span>}
  </div>
);
