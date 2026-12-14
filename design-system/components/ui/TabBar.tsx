import React from 'react';
import './DocketPrimitives.css';

/**
 * Docket `Tab Bar` (Figma: 315:5637 — COMPONENT, using `.tab-items` 315:5235)
 *
 * Usage:
 * - Horizontal tab switcher for top-level views/sections (2–5 recommended, max 8 items).
 * - Do: Use for top-level view switching; use `ButtonGroup` for local mode toggles.
 * - Don't: Exceed 8 tabs or use as a form input (use `Dropdown`).
 */
export interface TabOption {
  value: string;
  label: string;
  iconLeft?: React.ReactNode;
  disabled?: boolean;
}

export interface TabBarProps {
  tabs: TabOption[];
  value: string;
  onChange: (value: string) => void;
}

export const TabBar: React.FC<TabBarProps> = ({ tabs, value, onChange }) => (
  <div className="dk-tabs" role="tablist">
    {tabs.slice(0, 8).map(tab => (
      <button
        key={tab.value}
        type="button"
        role="tab"
        disabled={tab.disabled}
        aria-selected={value === tab.value}
        className={`dk-tabs__item ${value === tab.value ? 'is-active' : ''}`}
        onClick={() => onChange(tab.value)}
      >
        {tab.iconLeft && <span className="dk-tabs__icon">{tab.iconLeft}</span>}
        <span>{tab.label}</span>
      </button>
    ))}
  </div>
);
