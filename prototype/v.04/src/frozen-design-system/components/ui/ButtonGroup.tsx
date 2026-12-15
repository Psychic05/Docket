import React from 'react';
import './DocketPrimitives.css';

/**
 * Docket `Button Group` (Figma: 316:6105 — COMPONENT_SET)
 *
 * Usage:
 * - Groups related buttons/choices in the same category (e.g., SKU variant selector,
 *   Grid/List mode toggle, Claimed vs. Reality verdicts).
 * - Do: Use for local display mode switches or in-place filters (2–4 options).
 * - Don't: Use for top-level view switching (use `TabBar`) or 5+ options (use `Dropdown`).
 *
 * Variants:
 * - `type`: `'default'` (text + optional icon) | `'icon'` (icon-only square segments)
 */
export interface ButtonGroupOption {
  value: string;
  label: string;
  icon?: React.ReactNode;
  disabled?: boolean;
}

export interface ButtonGroupProps {
  options: ButtonGroupOption[];
  value: string;
  onChange: (val: string) => void;
  type?: 'default' | 'icon';
  fullWidth?: boolean;
}

export const ButtonGroup: React.FC<ButtonGroupProps> = ({
  options,
  value,
  onChange,
  type = 'default',
  fullWidth = false,
}) => (
  <div
    className={`dk-btn-group ${type === 'icon' ? 'dk-btn-group--icon' : ''} ${fullWidth ? 'dk-btn-group--full' : ''}`.trim()}
    role="group"
  >
    {options.map(opt => (
      <button
        key={opt.value}
        type="button"
        disabled={opt.disabled}
        aria-pressed={value === opt.value}
        aria-label={type === 'icon' ? opt.label : undefined}
        className={`dk-btn-group__item ${value === opt.value ? 'is-selected' : ''}`}
        onClick={() => onChange(opt.value)}
      >
        {opt.icon && <span className="dk-btn-group__icon">{opt.icon}</span>}
        {type !== 'icon' && <span>{opt.label}</span>}
      </button>
    ))}
  </div>
);
