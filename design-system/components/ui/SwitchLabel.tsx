import React from 'react';
import './DocketPrimitives.css';

export interface SwitchLabelProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
}

export const SwitchLabel: React.FC<SwitchLabelProps> = ({
  label,
  checked,
  onChange,
  disabled = false,
}) => (
  <label className="dk-choice" style={{ alignItems: 'center' }}>
    <input
      type="checkbox"
      role="switch"
      aria-checked={checked}
      checked={checked}
      disabled={disabled}
      onChange={e => onChange(e.target.checked)}
    />
    <span>{label}</span>
  </label>
);
