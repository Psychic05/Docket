import React from 'react';
import { ControlStatus } from './CheckboxLabel';
import './DocketPrimitives.css';

/**
 * Docket `Radio Button Label` (Figma: 315:4676 — custom 24×24 circle w/ thick selected ring)
 *
 * Variants:
 * - `checked`: `boolean`
 * - `status`: `'default' | 'hover' | 'focus' | 'disabled' | 'skeleton'`
 */
export interface RadioButtonLabelProps {
  label?: string;
  name: string;
  checked: boolean;
  onChange: () => void;
  disabled?: boolean;
  status?: ControlStatus;
}

export const RadioButtonLabel: React.FC<RadioButtonLabelProps> = ({
  label,
  name,
  checked,
  onChange,
  disabled = false,
  status = 'default',
}) => {
  if (status === 'skeleton') {
    return <span className="dk-ctrl-skel dk-ctrl-skel--circle" aria-hidden="true" />;
  }

  const isDisabled = disabled || status === 'disabled';
  const statusClass = status !== 'default' ? `is-${status}` : '';

  return (
    <label className={`dk-control-label ${isDisabled ? 'is-disabled' : ''}`}>
      <input
        type="radio"
        name={name}
        className="dk-sr-input"
        checked={checked}
        disabled={isDisabled}
        onChange={onChange}
      />
      <span
        className={`dk-radio ${checked ? 'is-checked' : ''} ${statusClass} ${isDisabled ? 'is-disabled' : ''}`.trim()}
        aria-hidden="true"
      >
        {checked && <span className="dk-radio__dot" />}
      </span>
      {label && <span className="dk-control-label__text">{label}</span>}
    </label>
  );
};
