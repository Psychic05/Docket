import React from 'react';
import './DocketPrimitives.css';

export interface BreadcrumbItem {
  label: string;
  onClick?: () => void;
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export const Breadcrumb: React.FC<BreadcrumbProps> = ({ items }) => (
  <nav aria-label="Breadcrumb" className="dk-breadcrumb">
    {items.map((item, idx) => {
      const isLast = idx === items.length - 1;
      return (
        <React.Fragment key={item.label}>
          {idx > 0 && <span className="dk-breadcrumb__sep">/</span>}
          {isLast || !item.onClick ? (
            <span className="dk-breadcrumb__current">{item.label}</span>
          ) : (
            <button type="button" className="dk-breadcrumb__link" onClick={item.onClick}>
              {item.label}
            </button>
          )}
        </React.Fragment>
      );
    })}
  </nav>
);
