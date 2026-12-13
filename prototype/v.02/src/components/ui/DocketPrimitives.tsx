import React, { useEffect } from 'react';
import { Plus, X } from 'lucide-react';
import './DocketPrimitives.css';

export type ButtonVariant = 'fill' | 'outline' | 'secondary' | 'transparent';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: 'md' | 'sm';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'fill',
  size = 'md',
  fullWidth = false,
  className = '',
  children,
  ...rest
}) => (
  <button
    className={`dk-btn dk-btn--${variant} ${size === 'sm' ? 'dk-btn--sm' : ''} ${fullWidth ? 'dk-btn--full' : ''} ${className}`}
    {...rest}
  >
    {children}
  </button>
);

interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'outline' | 'transparent';
  active?: boolean;
}

export const IconButton: React.FC<IconButtonProps> = ({
  variant = 'transparent',
  active = false,
  className = '',
  children,
  ...rest
}) => (
  <button
    className={`dk-icon-btn dk-icon-btn--${variant} ${active ? 'dk-icon-btn--active' : ''} ${className}`}
    {...rest}
  >
    {children}
  </button>
);

export const ButtonGroup: React.FC<{
  options: Array<{ value: string; label: string }>;
  value: string;
  onChange: (val: string) => void;
  fullWidth?: boolean;
}> = ({ options, value, onChange, fullWidth = false }) => (
  <div className={`dk-btn-group ${fullWidth ? 'dk-btn-group--full' : ''}`} role="group">
    {options.map(opt => (
      <button
        key={opt.value}
        type="button"
        className={`dk-btn-group__item ${value === opt.value ? 'is-selected' : ''}`}
        onClick={() => onChange(opt.value)}
      >
        {opt.label}
      </button>
    ))}
  </div>
);

export const Badge: React.FC<{
  tone?: 'default' | 'neutral' | 'success' | 'warning' | 'error';
  children: React.ReactNode;
}> = ({ tone = 'default', children }) => (
  <span className={`dk-badge ${tone !== 'default' ? `dk-badge--${tone}` : ''}`}>{children}</span>
);

export const Tag: React.FC<{
  label: string;
  selected?: boolean;
  onClick?: () => void;
}> = ({ label, selected = false, onClick }) => (
  <button type="button" className={`dk-tag ${selected ? 'is-selected' : ''}`} onClick={onClick}>
    <span>{label}</span>
    {selected ? <X size={13} /> : <Plus size={13} />}
  </button>
);

export const Input: React.FC<{
  label?: string;
  hint?: string;
  error?: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  type?: string;
}> = ({ label, hint, error, value, onChange, placeholder, type = 'text' }) => (
  <div className="dk-field-wrap">
    {label && <label className="dk-label">{label}</label>}
    <input
      className={`dk-input ${error ? 'is-error' : ''}`}
      type={type}
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
    />
    {error ? <span className="dk-error-text">{error}</span> : hint && <span className="dk-hint">{hint}</span>}
  </div>
);

export const SelectDropdown: React.FC<{
  label?: string;
  value: string;
  onChange: (val: string) => void;
  options: Array<{ value: string; label: string }>;
}> = ({ label, value, onChange, options }) => (
  <div className="dk-field-wrap">
    {label && <label className="dk-label">{label}</label>}
    <select className="dk-select" value={value} onChange={e => onChange(e.target.value)}>
      {options.map(o => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  </div>
);

export const TextArea: React.FC<{
  label?: string;
  hint?: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  rows?: number;
}> = ({ label, hint, value, onChange, placeholder, rows = 4 }) => (
  <div className="dk-field-wrap">
    {label && <label className="dk-label">{label}</label>}
    <textarea
      className="dk-textarea"
      rows={rows}
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
    />
    {hint && <span className="dk-hint">{hint}</span>}
  </div>
);

export const ProgressBar: React.FC<{ label: string; percent: number }> = ({ label, percent }) => (
  <div className="dk-progress">
    <span className="dk-progress__label">{label}</span>
    <div className="dk-progress__track">
      <div className="dk-progress__fill" style={{ width: `${Math.min(100, Math.max(0, percent))}%` }} />
    </div>
  </div>
);

export const DialogShell: React.FC<{
  size?: 'sm' | 'md' | 'lg';
  onClose: () => void;
  children: React.ReactNode;
}> = ({ size = 'md', onClose, children }) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="dk-backdrop" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className={`dk-dialog dk-dialog--${size}`} role="dialog" aria-modal="true">
        <IconButton
          variant="transparent"
          className="dk-dialog__close"
          aria-label="Close dialog"
          onClick={onClose}
        >
          <X size={18} />
        </IconButton>
        {children}
      </div>
    </div>
  );
};

export const Snackbar: React.FC<{ message: string | null; onDismiss: () => void }> = ({ message, onDismiss }) => {
  if (!message) return null;
  return (
    <div className="dk-snackbar" role="status">
      <span>{message}</span>
      <IconButton variant="transparent" aria-label="Dismiss" onClick={onDismiss} style={{ width: 24, height: 24 }}>
        <X size={14} />
      </IconButton>
    </div>
  );
};
