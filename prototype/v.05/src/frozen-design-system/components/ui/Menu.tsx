import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Menu as MenuIcon } from 'lucide-react';
import { IconButton } from './IconButton';
import './DocketPrimitives.css';

/**
 * Docket `Menu` (Figma: 432:2386 — COMPONENT_SET)
 *
 * Variants:
 * - `type="open"` (313:3319): Always-open `246px` menu list of `.menu-item` rows (used inside `Dropdown` or standalone).
 * - `type="default"` (432:2387): Interactive `36×36` hamburger `IconButton` trigger that toggles the open menu panel.
 */
export type MenuItemStatus = 'default' | 'hover' | 'disabled' | 'skeleton';

export interface MenuItem {
  value: string;
  label: string;
  disabled?: boolean;
  danger?: boolean;
  status?: MenuItemStatus;
  showArrow?: boolean;
}

export interface MenuProps {
  items: MenuItem[];
  selectedValue?: string;
  onSelect: (value: string) => void;
  type?: 'open' | 'default';
}

export const Menu: React.FC<MenuProps> = ({
  items,
  selectedValue,
  onSelect,
  type = 'open',
}) => {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (type !== 'default' || !open) return;
    const onOutside = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener('mousedown', onOutside);
    return () => window.removeEventListener('mousedown', onOutside);
  }, [type, open]);

  const list = (
    <ul className="dk-menu" role="menu">
      {items.map(item => {
        const isSelected = selectedValue === item.value;
        const isDisabled = Boolean(item.disabled || item.status === 'disabled');
        const isSkeleton = item.status === 'skeleton';
        const showArrow = item.showArrow !== false;

        if (isSkeleton) {
          return (
            <li key={item.value} role="none" className="dk-menu__row">
              <div className="dk-menu__item dk-menu__item--skeleton" aria-hidden="true">
                <span className="dk-menu__skel-bar" />
                {showArrow && <ArrowRight size={16} />}
              </div>
            </li>
          );
        }

        return (
          <li key={item.value} role="none" className="dk-menu__row">
            <button
              type="button"
              role="menuitem"
              disabled={isDisabled}
              className={`dk-menu__item ${isSelected ? 'is-selected' : ''} ${item.status === 'hover' ? 'is-hover' : ''} ${item.danger ? 'is-danger' : ''}`.trim()}
              onClick={() => {
                onSelect(item.value);
                if (type === 'default') setOpen(false);
              }}
            >
              <span>{item.label}</span>
              {showArrow && <ArrowRight size={16} className="dk-menu__arrow" />}
            </button>
          </li>
        );
      })}
    </ul>
  );

  if (type === 'default') {
    return (
      <div className="dk-menu-trigger-wrap" ref={wrapRef}>
        <IconButton
          variant="transparent"
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen(o => !o)}
        >
          <MenuIcon size={24} />
        </IconButton>
        {open && <div className="dk-menu-trigger-popover">{list}</div>}
      </div>
    );
  }

  return list;
};
