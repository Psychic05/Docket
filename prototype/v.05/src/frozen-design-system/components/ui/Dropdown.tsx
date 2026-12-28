import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { Label } from './Label';
import { Menu } from './Menu';
import './DocketPrimitives.css';

/**
 * Docket `Dropdown` (Figma: 313:3487 — composes `Label`, `Field`-styled trigger, `Hint Copy`, and `Menu`)
 */
export interface DropdownOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface DropdownProps {
  label?: string;
  required?: boolean;
  showInfo?: boolean;
  hint?: string;
  value: string;
  onChange: (val: string) => void;
  options: DropdownOption[];
  placeholder?: string;
  disabled?: boolean;
  skeleton?: boolean;
  defaultOpen?: boolean;
}

export const Dropdown: React.FC<DropdownProps> = ({
  label,
  required = false,
  showInfo = false,
  hint,
  value,
  onChange,
  options,
  placeholder = 'Select an option',
  disabled = false,
  skeleton = false,
  defaultOpen = false,
}) => {
  const [open, setOpen] = useState(defaultOpen);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open || defaultOpen) return;
    const onOutside = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener('mousedown', onOutside);
    return () => window.removeEventListener('mousedown', onOutside);
  }, [open, defaultOpen]);

  if (skeleton) {
    return (
      <div className="dk-field-wrap dk-dropdown">
        {label && <Label showInfo={showInfo} skeleton>{label}</Label>}
        <div className="dk-field-box dk-field-box--skeleton" aria-hidden="true" />
      </div>
    );
  }

  const current = options.find(o => o.value === value);

  return (
    <div className="dk-field-wrap dk-dropdown" ref={wrapRef}>
      {label && <Label required={required} showInfo={showInfo} disabled={disabled}>{label}</Label>}
      <button
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`dk-dropdown__trigger ${open ? 'is-open' : ''}`}
        onClick={() => setOpen(o => !o)}
      >
        <span className={current ? '' : 'dk-dropdown__placeholder'}>
          {current ? current.label : placeholder}
        </span>
        {open ? (
          <ChevronUp size={18} className="dk-dropdown__chevron" />
        ) : (
          <ChevronDown size={18} className="dk-dropdown__chevron" />
        )}
      </button>
      {hint && <span className="dk-hint">{hint}</span>}
      {open && !disabled && (
        <div className={defaultOpen ? 'dk-dropdown__inline-menu' : 'dk-dropdown__popover'}>
          <Menu
            items={options.map(o => ({ ...o, showArrow: false }))}
            selectedValue={value}
            onSelect={val => {
              onChange(val);
              if (!defaultOpen) setOpen(false);
            }}
          />
        </div>
      )}
    </div>
  );
};

export const SelectDropdown = Dropdown;
