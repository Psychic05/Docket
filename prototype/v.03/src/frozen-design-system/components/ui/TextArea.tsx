import React from 'react';
import './DocketPrimitives.css';

export interface TextAreaProps {
  label?: string;
  hint?: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  rows?: number;
}

export const TextArea: React.FC<TextAreaProps> = ({
  label,
  hint,
  value,
  onChange,
  placeholder,
  rows = 4,
}) => (
  <div className="dk-field-wrap">
    {label && <label className="dk-label">{label}</label>}
    <textarea
      className="dk-textarea"
      rows={rows}
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
    />
    {hint && <span className="dk-hint">{hint}</span>}
  </div>
);
