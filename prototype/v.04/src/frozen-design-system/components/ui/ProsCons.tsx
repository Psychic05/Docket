import React from 'react';
import './DocketPrimitives.css';

/**
 * Docket `Pros&Cons` (Figma: 561:3953 — COMPONENT_SET)
 *
 * Variants (6):
 * - `padding`: `'lg'` (12px pad + 2px border) | `'sm'` (8px pad + 2px border) | `'none'` (0 pad, no border)
 * - `status`: `'default'` (green/red borderless pills) | `'skeleton'` (two flat #E5E5E5 bars)
 */
export interface ProsConsProps {
  pro?: string;
  con?: string;
  padding?: 'lg' | 'sm' | 'none';
  status?: 'default' | 'skeleton';
}

export const ProsCons: React.FC<ProsConsProps> = ({
  pro = '',
  con = '',
  padding = 'none',
  status = 'default',
}) => {
  const padClass =
    padding === 'lg'
      ? 'dk-pros-cons--lg'
      : padding === 'sm'
        ? 'dk-pros-cons--sm'
        : '';

  if (status === 'skeleton') {
    return (
      <div className={`dk-pros-cons ${padClass} dk-pros-cons--skeleton`} aria-hidden="true">
        <div className="dk-pros-cons__skel-row" />
        <div className="dk-pros-cons__skel-row" />
      </div>
    );
  }

  return (
    <div className={`dk-pros-cons ${padClass}`}>
      <div className="dk-pros-cons__row dk-pros-cons__row--pro">{pro}</div>
      <div className="dk-pros-cons__row dk-pros-cons__row--con">{con}</div>
    </div>
  );
};
