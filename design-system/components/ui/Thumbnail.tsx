import React from 'react';
import './DocketPrimitives.css';

export interface ThumbnailProps {
  src?: string;
  alt: string;
  glyph?: string;
  tint?: string;
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
}

export const Thumbnail: React.FC<ThumbnailProps> = ({
  src,
  alt,
  glyph,
  tint = 'var(--surface-default)',
  size = 'md',
  onClick,
}) => (
  <div
    className={`dk-thumb dk-thumb--${size} ${onClick ? 'is-clickable' : ''}`}
    style={{ background: tint }}
    role={onClick ? 'button' : undefined}
    tabIndex={onClick ? 0 : undefined}
    aria-label={alt}
    onClick={onClick}
    onKeyDown={onClick ? e => { if (e.key === 'Enter' || e.key === ' ') onClick(); } : undefined}
  >
    {src ? (
      <img src={src} alt={alt} className="dk-thumb__img" />
    ) : (
      <span className="dk-thumb__glyph">{glyph || alt.slice(0, 4).toUpperCase()}</span>
    )}
  </div>
);
