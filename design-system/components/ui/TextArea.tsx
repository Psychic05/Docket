import React, { useId } from 'react';
import { FieldStatus } from './Field';
import { Label } from './Label';
import './DocketPrimitives.css';

/**
 * Docket `Text Area` (Figma: 315:4763 — `Label`, optional `Hint Copy` ABOVE box, and multiline textarea)
 *
 * Variants:
 * - `status`: `'default' | 'hover' | 'focus' | 'disabled' | 'skeleton'`
 */
export interface TextAreaProps {
  label?: string;
  required?: boolean;
  showInfo?: boolean;
  hint?: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  rows?: number;
  disabled?: boolean;
  status?: FieldStatus;
}

export const TextArea: React.FC<TextAreaProps> = ({
  label,
  required = false,
  showInfo = false,
  hint,
  value,
  onChange,
  placeholder,
  rows = 4,
  disabled = false,
  status = 'default',
}) => {
  const areaId = useId();
  const hintId = useId();

  if (status === 'skeleton') {
    return (
      <div className="dk-field-wrap">
        {label && <Label showInfo={showInfo} skeleton>{label}</Label>}
        <div className="dk-textarea dk-textarea--skeleton" aria-hidden="true" />
      </div>
    );
  }

  const isDisabled = disabled || status === 'disabled';
  const statusClass = status !== 'default' ? `is-${status}` : '';

  return (
    <div className="dk-field-wrap">
      {label && <Label htmlFor={areaId} required={required} showInfo={showInfo} disabled={isDisabled}>{label}</Label>}
      {hint && <span id={hintId} className="dk-hint">{hint}</span>}
      <textarea
        id={areaId}
        className={`dk-textarea ${statusClass} ${isDisabled ? 'is-disabled' : ''}`.trim()}
        rows={rows}
        value={value}
        disabled={isDisabled}
        aria-describedby={hint ? hintId : undefined}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </div>
  );
};
