import React from 'react';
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
  const isSkeleton = status === 'skeleton';
  return (
    <div className="dk-field-wrap">
      {label && (
        <Label required={required} showInfo={showInfo} disabled={disabled} skeleton={isSkeleton}>
          {label}
        </Label>
      )}
      <Field
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        error={Boolean(error)}
        disabled={disabled}
        status={status}
        leadingIcon={leadingIcon}
        trailingIcon={trailingIcon}
      />
      {!isSkeleton && (error ? <span className="dk-error-text">{error}</span> : hint && <span className="dk-hint">{hint}</span>)}
    </div>
  );
};
