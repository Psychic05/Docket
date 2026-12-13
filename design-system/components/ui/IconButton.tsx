import React from 'react';
import './DocketPrimitives.css';

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'outline' | 'transparent';
  active?: boolean;
}

export const IconButton: React.FC<IconButtonProps> = ({
  variant = 'transparent',
  active = false,
  className = '',
  children,
  ...rest
}) => (
  <button
    className={`dk-icon-btn dk-icon-btn--${variant} ${active ? 'dk-icon-btn--active' : ''} ${className}`}
    {...rest}
  >
    {children}
  </button>
);
