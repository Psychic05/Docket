import React from 'react';
import './DocketPrimitives.css';

export interface AvatarLabelProps {
  name: string;
  /** Optional secondary line below the name (Figma: `Captions#824:20` / `↪Captions#824:23`). */
  caption?: string;
  /** Alias for `caption` (kept for backward compatibility). */
  subtitle?: string;
  initials?: string;
}

export const AvatarLabel: React.FC<AvatarLabelProps> = ({ name, caption, subtitle, initials }) => {
  const badge = initials || name.slice(0, 2).toUpperCase();
  const secondary = caption ?? subtitle;
  return (
    <div className="dk-avatar-label">
      <div className="dk-avatar-label__circle" aria-hidden="true">{badge}</div>
      <div className="dk-avatar-label__text">
        <span className="dk-avatar-label__name">{name}</span>
        {secondary && <span className="dk-avatar-label__sub">{secondary}</span>}
      </div>
    </div>
  );
};
