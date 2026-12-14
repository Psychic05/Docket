import React from 'react';
import './DocketPrimitives.css';

export interface CheckboxLabelProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
}

export const CheckboxLabel: React.FC<CheckboxLabelProps> = ({
  label,
  checked,
  onChange,
  disabled = false,
}) => (
  <label className="dk-choice">
    <input
      type="checkbox"
      checked={checked}
      disabled={disabled}
      onChange={e => onChange(e.target.checked)}
    />
    <span>{label}</span>
  </label>
);
