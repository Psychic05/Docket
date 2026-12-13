import React from 'react';
import './DocketPrimitives.css';

export interface EmptyStateProps {
  title: string;
  description?: string;
  compact?: boolean;
  action?: React.ReactNode;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  compact = false,
  action,
}) => (
  <div className={`dk-empty ${compact ? 'dk-empty--compact' : ''}`}>
    <h3 className="t-h6">{title}</h3>
    {description && <p className="t-body-sm" style={{ color: 'var(--text-caption)' }}>{description}</p>}
    {action && <div style={{ marginTop: 6 }}>{action}</div>}
  </div>
);
