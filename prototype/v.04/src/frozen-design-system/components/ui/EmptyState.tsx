import React from 'react';
import './DocketPrimitives.css';

/**
 * Docket `Empty State` (Figma: 591:1547 — COMPONENT_SET)
 *
 * Variants (2):
 * - `type="page"`: Centered vertical stack — large Saira title, caption subtitle,
 *   side-by-side Outline + Fill action buttons (optional outer border).
 * - `type="compact"`: Horizontal row inside 4px-inner-radius 2px-bordered container —
 *   left title + caption subtitle, right action button.
 */
export interface EmptyStateProps {
  type?: 'page' | 'compact';
  title: string;
  description?: string;
  /** Legacy shorthand for `type="compact"` (kept for backward compatibility). */
  compact?: boolean;
  /** Optional outer border for `type="page"` (default true). */
  bordered?: boolean;
  action?: React.ReactNode;
  secondaryAction?: React.ReactNode;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  type,
  title,
  description,
  compact = false,
  bordered = true,
  action,
  secondaryAction,
}) => {
  const resolvedType = type ?? (compact ? 'compact' : 'page');

  if (resolvedType === 'compact') {
    return (
      <div className="dk-empty dk-empty--compact">
        <div className="dk-empty__copy">
          <h3 className="dk-empty__title-compact">{title}</h3>
          {description && <p className="dk-empty__desc">{description}</p>}
        </div>
        {(secondaryAction || action) && (
          <div className="dk-empty__actions">
            {secondaryAction}
            {action}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`dk-empty dk-empty--page ${bordered ? '' : 'dk-empty--borderless'}`}>
      <h3 className="dk-empty__title-page">{title}</h3>
      {description && <p className="dk-empty__desc">{description}</p>}
      {(secondaryAction || action) && (
        <div className="dk-empty__actions">
          {secondaryAction}
          {action}
        </div>
      )}
    </div>
  );
};
