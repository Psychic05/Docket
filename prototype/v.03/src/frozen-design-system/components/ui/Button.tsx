import React from 'react';
import './DocketPrimitives.css';

export type ButtonVariant = 'fill' | 'outline' | 'secondary' | 'transparent' | 'skeleton';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: 'md' | 'sm';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'fill',
  size = 'md',
  fullWidth = false,
  className = '',
  children,
  ...rest
}) => (
  <button
    className={`dk-btn dk-btn--${variant} ${size === 'sm' ? 'dk-btn--sm' : ''} ${fullWidth ? 'dk-btn--full' : ''} ${className}`}
    {...rest}
  >
    {children}
  </button>
);
