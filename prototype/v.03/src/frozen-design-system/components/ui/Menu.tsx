import React from 'react';
import './DocketPrimitives.css';

export interface MenuItem {
  value: string;
  label: string;
  disabled?: boolean;
  danger?: boolean;
}

export interface MenuProps {
  items: MenuItem[];
  selectedValue?: string;
  onSelect: (value: string) => void;
}

export const Menu: React.FC<MenuProps> = ({ items, selectedValue, onSelect }) => (
  <ul className="dk-menu" role="menu">
    {items.map(item => (
      <li key={item.value} role="none">
        <button
          type="button"
          role="menuitem"
          disabled={item.disabled}
          className={`dk-menu__item ${selectedValue === item.value ? 'is-selected' : ''} ${item.danger ? 'is-danger' : ''}`}
          onClick={() => onSelect(item.value)}
        >
          {item.label}
        </button>
      </li>
    ))}
  </ul>
);
