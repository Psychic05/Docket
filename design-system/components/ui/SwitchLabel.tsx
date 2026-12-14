import React from 'react';
import { ControlStatus } from './CheckboxLabel';
import './DocketPrimitives.css';

/**
 * Docket `Switch Label` (Figma: 315:4736 — custom 44×24 pill switch, blue knob when off, white knob on blue when on)
 *
 * Variants:
 * - `checked`: `boolean`
 * - `status`: `'default' | 'hover' | 'focus' | 'disabled' | 'skeleton'`
 */
export interface SwitchLabelProps {
  label?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  status?: ControlStatus;
}

export const SwitchLabel: React.FC<SwitchLabelProps> = ({
  label,
  checked,
  onChange,
  disabled = false,
  status = 'default',
}) => {
  if (status === 'skeleton') {
    return <span className="dk-ctrl-skel dk-ctrl-skel--switch" aria-hidden="true" />;
  }

  const isDisabled = disabled || status === 'disabled';
  const statusClass = status !== 'default' ? `is-${status}` : '';

  return (
    <label className={`dk-control-label ${isDisabled ? 'is-disabled' : ''}`}>
      <input
        type="checkbox"
        role="switch"
        aria-checked={checked}
        className="dk-sr-input"
        checked={checked}
        disabled={isDisabled}
        onChange={e => onChange(e.target.checked)}
      />
      <span
        className={`dk-switch ${checked ? 'is-checked' : ''} ${statusClass} ${isDisabled ? 'is-disabled' : ''}`.trim()}
        aria-hidden="true"
      >
        <span className="dk-switch__thumb" />
      </span>
      {label && <span className="dk-control-label__text">{label}</span>}
    </label>
  );
};
