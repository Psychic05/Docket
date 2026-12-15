import React from 'react';
import './DocketPrimitives.css';

/**
 * Docket `Field` (Figma: 312:2381 — COMPONENT_SET, 21 variants)
 *
 * Variants:
 * - Types: `Default`, `Default-Active` (`active`), `Filled`, `Filled-Active` (`active`), `Error` (`error`), `Skeleton`
 * - Statuses: `'default' | 'hover' | 'focus' | 'disabled' | 'skeleton'`
 */
export type FieldStatus = 'default' | 'hover' | 'focus' | 'disabled' | 'skeleton';

export interface FieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  value: string;
  onChange: (val: string) => void;
  active?: boolean;
  error?: boolean;
  status?: FieldStatus;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
}

export const Field: React.FC<FieldProps> = ({
  value,
  onChange,
  active = false,
  error = false,
  status = 'default',
  leadingIcon,
  trailingIcon,
  className = '',
  disabled = false,
  ...rest
}) => {
  if (status === 'skeleton') {
    return <div className={`dk-field-box dk-field-box--skeleton ${className}`.trim()} aria-hidden="true" />;
  }

  const isDisabled = disabled || status === 'disabled';
  const statusClass = status !== 'default' ? `is-${status}` : '';

  return (
    <div
      className={`dk-field-box ${active ? 'is-active' : ''} ${error ? 'is-error' : ''} ${statusClass} ${isDisabled ? 'is-disabled' : ''} ${className}`.trim()}
    >
      {leadingIcon && <span className="dk-field-box__icon">{leadingIcon}</span>}
      <input
        className="dk-field-box__input"
        value={value}
        disabled={isDisabled}
        onChange={e => onChange(e.target.value)}
        {...rest}
      />
      {trailingIcon && <span className="dk-field-box__icon">{trailingIcon}</span>}
    </div>
  );
};
