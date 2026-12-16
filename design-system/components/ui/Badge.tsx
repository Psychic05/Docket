import React from 'react';
import './DocketPrimitives.css';

/**
 * Docket `Badge` (Figma: 315:4915 — COMPONENT_SET)
 *
 * Usage:
 * - Strictly read-only glanceable indicator (no `onClick` — use `Tag` for clickable filters).
 * - `type="number"`: 32×32 solid circle for ≤2 digits (with or without `-`).
 * - `type="dot"`: 24×24 solid circle for ≥3 digits or standard status dot.
 * - `type="dot-small"`: 12×12 compact status dot to conserve space.
 * - `type="pill"` (default): soft-tinted borderless 2px-radius pill for short status text
 *   (e.g., `Verified`, `Best`, `Mixed`, `Overstated`).
 *
 * Variants:
 * - `tone`: `'default' | 'neutral' | 'success' | 'warning' | 'error' | 'skeleton'`
 * - `type`: `'pill' | 'number' | 'dot' | 'dot-small'`
 */
export type BadgeTone = 'default' | 'neutral' | 'success' | 'warning' | 'error' | 'skeleton';
export type BadgeType = 'pill' | 'number' | 'dot' | 'dot-small';

export interface BadgeProps {
  tone?: BadgeTone;
  type?: BadgeType;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({
  tone = 'default',
  type = 'pill',
  style,
  children,
}) => {
  const isDot = type === 'dot' || type === 'dot-small';
  return (
    <span
      className={`dk-badge dk-badge--${type} dk-badge--${tone}`}
      style={style}
      aria-hidden={tone === 'skeleton' || isDot ? true : undefined}
    >
      {!isDot && tone !== 'skeleton' ? children : null}
    </span>
  );
};
