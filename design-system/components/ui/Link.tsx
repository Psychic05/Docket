import React from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import './DocketPrimitives.css';

/**
 * Docket `Link` (Figma: 313:3875 — COMPONENT_SET)
 *
 * Usage:
 * - Inline navigation link to other pages.
 * - Do: Keep `iconRight` visible (`true` by default) to signify a link; `iconLeft` is optional.
 * - Don't: Use `Link` for primary form submissions or destructive actions (use `Button`).
 *
 * Variants:
 * - `variant`: `'default' | 'action' | 'underlined' | 'act-underlined'`
 * - `status`: `'default' | 'hover' | 'focus' | 'disabled'`
 */
export type LinkVariant = 'default' | 'action' | 'underlined' | 'act-underlined';
export type LinkStatus = 'default' | 'hover' | 'focus' | 'disabled';

export interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: LinkVariant;
  status?: LinkStatus;
  underlined?: boolean;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode | boolean;
  /** Set true only for external URLs (renders ExternalLink ↗); internal links render ArrowRight →. */
  external?: boolean;
  disabled?: boolean;
}

export const Link: React.FC<LinkProps> = ({
  variant,
  status = 'default',
  underlined = false,
  iconLeft,
  iconRight = true,
  external = false,
  disabled = false,
  className = '',
  children,
  onClick,
  ...rest
}) => {
  const resolvedVariant: LinkVariant = variant || (underlined ? 'act-underlined' : 'action');
  const isDisabled = disabled || status === 'disabled';
  const statusClass = status !== 'default' ? `is-${status}` : '';

  return (
    <a
      aria-disabled={isDisabled || undefined}
      tabIndex={isDisabled ? -1 : rest.tabIndex}
      className={`dk-link dk-link--${resolvedVariant} ${statusClass} ${isDisabled ? 'is-disabled' : ''} ${className}`.trim()}
      onClick={e => {
        if (isDisabled) {
          e.preventDefault();
          return;
        }
        onClick?.(e);
      }}
      {...rest}
    >
      {iconLeft && <span className="dk-link__icon">{iconLeft}</span>}
      <span className="dk-link__label">{children}</span>
      {iconRight && (
        <span className="dk-link__icon">
          {iconRight === true ? (external ? <ExternalLink size={16} /> : <ArrowRight size={16} />) : iconRight}
        </span>
      )}
    </a>
  );
};
