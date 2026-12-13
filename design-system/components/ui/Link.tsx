import React from 'react';
import './DocketPrimitives.css';

export interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  underlined?: boolean;
}

export const Link: React.FC<LinkProps> = ({
  underlined = false,
  className = '',
  children,
  ...rest
}) => (
  <a
    className={`dk-link ${underlined ? 'dk-link--underlined' : ''} ${className}`}
    {...rest}
  >
    {children}
  </a>
);
