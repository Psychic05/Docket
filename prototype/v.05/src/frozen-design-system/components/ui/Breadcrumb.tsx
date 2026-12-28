import React from 'react';
import { ChevronRight } from 'lucide-react';
import './DocketPrimitives.css';

/**
 * Docket `Breadcrumb` (Figma: 314:4532 — COMPONENT, using `.breadcrumb-items` 314:4327)
 *
 * Usage:
 * - Displays the hierarchical path of pages taken by the user. Flexible item count.
 * - Leading items render a right chevron (`>`); the last/current item hides the chevron
 *   and uses the active/current style.
 */
export interface BreadcrumbItem {
  label: string;
  onClick?: () => void;
  active?: boolean;
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export const Breadcrumb: React.FC<BreadcrumbProps> = ({ items }) => (
  <nav aria-label="Breadcrumb" className="dk-breadcrumb">
    {items.map((item, idx) => {
      const isLast = idx === items.length - 1;
      return (
        <span key={`${item.label}-${idx}`} className="dk-breadcrumb__item">
          {isLast || !item.onClick ? (
            <span
              className={`dk-breadcrumb__current ${item.active ? 'is-active' : ''}`}
              aria-current={isLast ? 'page' : undefined}
            >
              {item.label}
            </span>
          ) : (
            <button type="button" className="dk-breadcrumb__link" onClick={item.onClick}>
              {item.label}
            </button>
          )}
          {!isLast && <ChevronRight size={16} className="dk-breadcrumb__sep" aria-hidden="true" />}
        </span>
      );
    })}
  </nav>
);
