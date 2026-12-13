import React from 'react';
import './DocketPrimitives.css';

export interface RadioButtonLabelProps {
  label: string;
  name: string;
  checked: boolean;
  onChange: () => void;
  disabled?: boolean;
}

export const RadioButtonLabel: React.FC<RadioButtonLabelProps> = ({
  label,
  name,
  checked,
  onChange,
  disabled = false,
}) => (
  <label className="dk-choice">
    <input
      type="radio"
      name={name}
      checked={checked}
      disabled={disabled}
      onChange={onChange}
    />
    <span>{label}</span>
  </label>
);
