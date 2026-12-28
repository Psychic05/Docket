import React from 'react';
import './DocketPrimitives.css';

/**
 * Docket `Button` (Figma: 311:1845 — COMPONENT_SET)
 *
 * Canonical single size (36px height, 6px 12px inner padding + 2px border, body-md 16px/20px)
 * matching Figma `Docket_Proto` 1:1.
 *
 * Variants:
 * - `variant`: `'fill' | 'outline' | 'outline-secondary' | 'transparent' | 'secondary' | 'skeleton'`
 * - `status` (optional visual override for specimen/testing): `'default' | 'hover' | 'focus' | 'active' | 'disabled'`
 */
export type ButtonVariant = 'fill' | 'outline' | 'outline-secondary' | 'transparent' | 'secondary' | 'skeleton';
export type ButtonStatus = 'default' | 'hover' | 'focus' | 'active' | 'disabled';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  status?: ButtonStatus;
  fullWidth?: boolean;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'fill',
  status = 'default',
  fullWidth = false,
  iconLeft,
  iconRight,
  disabled,
  className = '',
  children,
  ...rest
}) => {
  const isDisabled = disabled || status === 'disabled';
  const statusClass = status !== 'default' ? `is-${status}` : '';

  if (variant === 'skeleton') {
    return <span className={`dk-btn dk-btn--skeleton ${className}`.trim()} aria-hidden="true" />;
  }

  return (
    <button
      disabled={isDisabled}
      className={`dk-btn dk-btn--${variant} ${statusClass} ${fullWidth ? 'dk-btn--full' : ''} ${className}`.trim()}
      {...rest}
    >
      {iconLeft && <span className="dk-btn__icon">{iconLeft}</span>}
      <span>{children}</span>
      {iconRight && <span className="dk-btn__icon">{iconRight}</span>}
    </button>
  );
};
