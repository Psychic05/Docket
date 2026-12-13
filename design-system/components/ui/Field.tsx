import React from 'react';
import './DocketPrimitives.css';

export interface FieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  value: string;
  onChange: (val: string) => void;
  error?: boolean;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
}

export const Field: React.FC<FieldProps> = ({
  value,
  onChange,
  error = false,
  leadingIcon,
  trailingIcon,
  className = '',
  disabled = false,
  ...rest
}) => (
  <div className={`dk-field-box ${error ? 'is-error' : ''} ${disabled ? 'is-disabled' : ''} ${className}`}>
    {leadingIcon && <span className="dk-field-box__icon">{leadingIcon}</span>}
    <input
      className="dk-field-box__input"
      value={value}
      disabled={disabled}
      onChange={e => onChange(e.target.value)}
      {...rest}
    />
    {trailingIcon && <span className="dk-field-box__icon">{trailingIcon}</span>}
  </div>
);
