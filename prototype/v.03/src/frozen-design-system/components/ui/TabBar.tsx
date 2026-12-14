import React from 'react';
import './DocketPrimitives.css';

export interface TabOption {
  value: string;
  label: string;
}

export interface TabBarProps {
  tabs: TabOption[];
  value: string;
  onChange: (value: string) => void;
}

export const TabBar: React.FC<TabBarProps> = ({ tabs, value, onChange }) => (
  <div className="dk-tabs" role="tablist">
    {tabs.map(tab => (
      <button
        key={tab.value}
        type="button"
        role="tab"
        aria-selected={value === tab.value}
        className={`dk-tabs__item ${value === tab.value ? 'is-active' : ''}`}
        onClick={() => onChange(tab.value)}
      >
        {tab.label}
      </button>
    ))}
  </div>
);
