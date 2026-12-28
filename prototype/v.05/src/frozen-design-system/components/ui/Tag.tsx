import React from 'react';
import { Plus, X } from 'lucide-react';
import './DocketPrimitives.css';

/**
 * Docket `Tag` (Figma: 315:5003 — COMPONENT_SET)
 *
 * Usage:
 * - Interactive toggleable filter/item chip.
 * - `selected={false}` (Default): white surface, `2px dashed` action border, `+` icon.
 * - `selected={true}` (Selected): `surface/active` fill, `2px solid` active border, `×` icon.
 * - Hover (both states): solid `surface/action-hover` (`#173EAD`) fill with white text & icon.
 * - Don't: Use `Tag` for read-only status badges (use `Badge` `type="pill"` instead).
 *
 * Variants:
 * - `selected`: `boolean`
 * - `status`: `'default' | 'hover' | 'focus' | 'disabled' | 'skeleton'`
 */
export type TagStatus = 'default' | 'hover' | 'focus' | 'disabled' | 'skeleton';

export interface TagProps {
  label: string;
  selected?: boolean;
  status?: TagStatus;
  disabled?: boolean;
  onClick?: () => void;
}

export const Tag: React.FC<TagProps> = ({
  label,
  selected = false,
  status = 'default',
  disabled = false,
  onClick,
}) => {
  if (status === 'skeleton') {
    return <span className="dk-tag dk-tag--skeleton" aria-hidden="true" />;
  }

  const isDisabled = disabled || status === 'disabled';
  const statusClass = status !== 'default' ? `is-${status}` : '';

  return (
    <button
      type="button"
      disabled={isDisabled}
      aria-pressed={selected}
      className={`dk-tag ${selected ? 'is-selected' : ''} ${statusClass}`.trim()}
      onClick={onClick}
    >
      <span>{label}</span>
      {selected ? <X size={16} /> : <Plus size={18} />}
    </button>
  );
};
