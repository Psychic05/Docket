import React from 'react';
import './DocketPrimitives.css';

export interface AvatarGroupItem {
  name: string;
  initials?: string;
}

export interface AvatarGroupProps {
  items: AvatarGroupItem[];
  maxVisible?: number;
}

export const AvatarGroup: React.FC<AvatarGroupProps> = ({ items, maxVisible = 8 }) => {
  const visible = items.slice(0, maxVisible);
  const overflow = Math.max(0, items.length - maxVisible);

  return (
    <div className="dk-avatar-group" aria-label={`${items.length} contributors`}>
      {visible.map((item, idx) => (
        <span
          key={`${item.name}-${idx}`}
          className="dk-avatar-group__item"
          title={item.name}
        >
          {item.initials || item.name.slice(0, 2).toUpperCase()}
        </span>
      ))}
      {overflow > 0 && (
        <span
          className="dk-avatar-group__item dk-avatar-group__item--more"
          title={`+${overflow} more`}
          aria-label={`${overflow} more`}
        >
          ...
        </span>
      )}
    </div>
  );
};
