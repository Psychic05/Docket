import React from 'react';
import './DocketPrimitives.css';

/**
 * Docket `Button` (Figma: 311:1845 — COMPONENT_SET)
 *
 * Usage:
 * - Main interactive CTA when a text label is needed. Icons are optional.
 * - Do: Use at most 1 Primary (`fill`) CTA per section; use `outline`, `transparent`,
 *   and `secondary` for lower-priority actions. Use direct Verb + Noun labels.
 * - Don't: Place two Primary (`fill`) buttons side-by-side or add drop shadows.
 *
 * Variants:
 * - `variant`: `'fill' | 'outline' | 'transparent' | 'secondary' | 'skeleton'`
 * - `status` (optional visual override for specimen/testing): `'default' | 'hover' | 'focus' | 'disabled'`
 */
export type ButtonVariant = 'fill' | 'outline' | 'transparent' | 'secondary' | 'skeleton';
export type ButtonStatus = 'default' | 'hover' | 'focus' | 'disabled';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  status?: ButtonStatus;
  size?: 'md' | 'sm';
  fullWidth?: boolean;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'fill',
  status = 'default',
  size = 'md',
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
    return <span className={`dk-btn dk-btn--skeleton ${size === 'sm' ? 'dk-btn--sm' : ''} ${className}`} aria-hidden="true" />;
  }

  return (
    <button
      disabled={isDisabled}
      className={`dk-btn dk-btn--${variant} ${statusClass} ${size === 'sm' ? 'dk-btn--sm' : ''} ${fullWidth ? 'dk-btn--full' : ''} ${className}`.trim()}
      {...rest}
    >
      {iconLeft && <span className="dk-btn__icon">{iconLeft}</span>}
      <span>{children}</span>
      {iconRight && <span className="dk-btn__icon">{iconRight}</span>}
    </button>
  );
};
