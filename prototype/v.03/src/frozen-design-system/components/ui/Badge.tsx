import React from 'react';
import './DocketPrimitives.css';

export type BadgeTone = 'default' | 'neutral' | 'success' | 'warning' | 'error';

export interface BadgeProps {
  tone?: BadgeTone;
  children: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({ tone = 'default', children }) => (
  <span className={`dk-badge ${tone !== 'default' ? `dk-badge--${tone}` : ''}`}>{children}</span>
);
