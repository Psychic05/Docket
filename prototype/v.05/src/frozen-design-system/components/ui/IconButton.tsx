import React from 'react';
import './DocketPrimitives.css';

/**
 * Docket `Icon Button` (Figma: 311:2065 — COMPONENT_SET)
 *
 * Usage:
 * - Interactive CTA when no text label is needed and the icon is the sole signifier.
 * - Always pass `aria-label` for accessibility.
 *
 * Variants:
 * - `variant`: `'fill' | 'outline' | 'transparent' | 'secondary' | 'secondary-outline' | 'skeleton'`
 * - `status`: `'default' | 'hover' | 'focus' | 'active' | 'disabled'`
 */
export type IconButtonVariant =
  | 'fill'
  | 'outline'
  | 'transparent'
  | 'secondary'
  | 'secondary-outline'
  | 'skeleton';
export type IconButtonStatus = 'default' | 'hover' | 'focus' | 'active' | 'disabled';

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: IconButtonVariant;
  status?: IconButtonStatus;
  active?: boolean;
}

export const IconButton: React.FC<IconButtonProps> = ({
  variant = 'transparent',
  status = 'default',
  active = false,
  disabled,
  className = '',
  children,
  ...rest
}) => {
  const isDisabled = disabled || status === 'disabled';
  const isActive = active || status === 'active';
  const statusClass = status !== 'default' && status !== 'active' ? `is-${status}` : '';

  if (variant === 'skeleton') {
    return <span className={`dk-icon-btn dk-icon-btn--skeleton ${className}`} aria-hidden="true" />;
  }

  return (
    <button
      disabled={isDisabled}
      className={`dk-icon-btn dk-icon-btn--${variant} ${statusClass} ${isActive ? 'dk-icon-btn--active' : ''} ${className}`.trim()}
      {...rest}
    >
      {children}
    </button>
  );
};
