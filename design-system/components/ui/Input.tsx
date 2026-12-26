import React, { useId } from 'react';
import { Field, FieldStatus } from './Field';
import { Label } from './Label';
import './DocketPrimitives.css';

/**
 * Docket `Input` (Figma: 312:2716 — composes `Label` + `Field` + `Hint Copy`)
 */
export interface InputProps {
  label?: string;
  required?: boolean;
  showInfo?: boolean;
  hint?: string;
  error?: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  type?: string;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
  disabled?: boolean;
  status?: FieldStatus;
}

export const Input: React.FC<InputProps> = ({
  label,
  required = false,
  showInfo = false,
  hint,
  error,
  value,
  onChange,
  placeholder,
  type = 'text',
  leadingIcon,
  trailingIcon,
  disabled = false,
  status = 'default',
}) => {
  const fieldId = useId();
  const descId = useId();
  const isSkeleton = status === 'skeleton';
  const hasDesc = !isSkeleton && Boolean(error || hint);

  return (
    <div className="dk-field-wrap">
      {label && (
        <Label htmlFor={fieldId} required={required} showInfo={showInfo} disabled={disabled} skeleton={isSkeleton}>
          {label}
        </Label>
      )}
      <Field
        id={fieldId}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        error={Boolean(error)}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={hasDesc ? descId : undefined}
        disabled={disabled}
        status={status}
        leadingIcon={leadingIcon}
        trailingIcon={trailingIcon}
      />
      {!isSkeleton && (error ? (
        <span id={descId} className="dk-error-text" role="alert">{error}</span>
      ) : hint ? (
        <span id={descId} className="dk-hint">{hint}</span>
      ) : null)}
    </div>
  );
};
