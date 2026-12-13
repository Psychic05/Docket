import React from 'react';
import './DocketPrimitives.css';

export interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  required?: boolean;
  optional?: boolean;
  disabled?: boolean;
}

export const Label: React.FC<LabelProps> = ({
  required = false,
  optional = false,
  disabled = false,
  className = '',
  children,
  ...rest
}) => (
  <label
    className={`dk-label ${disabled ? 'dk-label--disabled' : ''} ${className}`}
    {...rest}
  >
    <span>{children}</span>
    {required && <span className="dk-label__req" aria-hidden="true">*</span>}
    {optional && !required && <span className="dk-label__opt">(Optional)</span>}
  </label>
);
