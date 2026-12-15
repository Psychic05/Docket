import React from 'react';
import './DocketPrimitives.css';

export interface AvatarLabelProps {
  name: string;
  subtitle?: string;
  initials?: string;
}

export const AvatarLabel: React.FC<AvatarLabelProps> = ({ name, subtitle, initials }) => {
  const badge = initials || name.slice(0, 2).toUpperCase();
  return (
    <div className="dk-avatar-label">
      <div className="dk-avatar-label__circle" aria-hidden="true">{badge}</div>
      <div className="dk-avatar-label__text">
        <span className="dk-avatar-label__name">{name}</span>
        {subtitle && <span className="dk-avatar-label__sub">{subtitle}</span>}
      </div>
    </div>
  );
};
