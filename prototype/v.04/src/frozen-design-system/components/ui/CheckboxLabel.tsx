import React from 'react';
import { Check } from 'lucide-react';
import './DocketPrimitives.css';

/**
 * Docket `Checkbox Label` (Figma: 315:4585 — custom 24×24 flat 2px-bordered checkbox)
 *
 * Variants:
 * - `checked`: `boolean`
 * - `status`: `'default' | 'hover' | 'focus' | 'disabled' | 'skeleton'`
 */
export type ControlStatus = 'default' | 'hover' | 'focus' | 'disabled' | 'skeleton';

export interface CheckboxLabelProps {
  label?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  status?: ControlStatus;
}

export const CheckboxLabel: React.FC<CheckboxLabelProps> = ({
  label,
  checked,
  onChange,
  disabled = false,
  status = 'default',
}) => {
  if (status === 'skeleton') {
    return <span className="dk-ctrl-skel dk-ctrl-skel--box" aria-hidden="true" />;
  }

  const isDisabled = disabled || status === 'disabled';
  const statusClass = status !== 'default' ? `is-${status}` : '';

  return (
    <label className={`dk-control-label ${isDisabled ? 'is-disabled' : ''}`}>
      <input
        type="checkbox"
        className="dk-sr-input"
        checked={checked}
        disabled={isDisabled}
        onChange={e => onChange(e.target.checked)}
      />
      <span
        className={`dk-checkbox ${checked ? 'is-checked' : ''} ${statusClass} ${isDisabled ? 'is-disabled' : ''}`.trim()}
        aria-hidden="true"
      >
        {checked && <Check size={14} strokeWidth={2.5} />}
      </span>
      {label && <span className="dk-control-label__text">{label}</span>}
    </label>
  );
};
