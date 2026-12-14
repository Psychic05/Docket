import React from 'react';
import { HelpCircle } from 'lucide-react';
import './DocketPrimitives.css';

/**
 * Docket `Label` (Figma: 311:2160 — COMPONENT_SET)
 *
 * Usage:
 * - Form field label paired with `Field`, `Input`, `Dropdown`, or `TextArea`.
 * - Required `*` indicator renders on the LEFT in `--text-error`.
 * - Optional blue info icon (`?`) renders on the RIGHT in `--icon-action`.
 *
 * Variants:
 * - `required`: renders leading red `*`
 * - `showInfo`: renders trailing blue `?` help icon
 * - `skeleton`: renders loading skeleton block + `?` icon
 */
export interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  required?: boolean;
  optional?: boolean;
  showInfo?: boolean;
  disabled?: boolean;
  skeleton?: boolean;
}

export const Label: React.FC<LabelProps> = ({
  required = false,
  optional = false,
  showInfo = false,
  disabled = false,
  skeleton = false,
  className = '',
  children,
  ...rest
}) => {
  if (skeleton) {
    return (
      <span className={`dk-label dk-label--skeleton ${className}`.trim()} aria-hidden="true">
        <span className="dk-label__skel-bar" />
        {showInfo && <HelpCircle size={16} className="dk-label__info" />}
      </span>
    );
  }

  return (
    <label
      className={`dk-label ${disabled ? 'dk-label--disabled' : ''} ${className}`.trim()}
      {...rest}
    >
      {required && <span className="dk-label__req" aria-hidden="true">*</span>}
      <span>{children}</span>
      {optional && !required && <span className="dk-label__opt">(Optional)</span>}
      {showInfo && <HelpCircle size={20} className="dk-label__info" aria-hidden="true" />}
    </label>
  );
};
