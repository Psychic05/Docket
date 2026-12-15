import React from 'react';
import { Button } from './Button';
import './DocketPrimitives.css';

/**
 * Docket `Pagination Bar` (Figma: 575:5190 — COMPONENT)
 *
 * Exact Figma structure:
 * - Outer white container: 20px padding, 2px border, 4px inner radius (6px outer), 8px item gap
 * - `Prev` (Outline; white bg + gray border when disabled), `1` (`Fill` active),
 *   `2`, `3`, `...`, `14` (`Secondary` borderless), `Next` (`Outline`).
 */
export interface PaginationBarProps {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
  contextText?: string;
}

export const PaginationBar: React.FC<PaginationBarProps> = ({
  page,
  totalPages,
  onChange,
  contextText,
}) => {
  const showEllipsis = totalPages > 4;
  const leadingPages = showEllipsis ? [1, 2, 3] : Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="dk-pagination-wrap">
      {contextText && <span className="dk-pagination__context">{contextText}</span>}
      <nav aria-label="Pagination" className="dk-pagination">
        <Button
          variant="outline"
          disabled={page <= 1}
          className="dk-pagination__nav-btn"
          onClick={() => onChange(page - 1)}
        >
          Prev
        </Button>

        {leadingPages.map(p => (
          <Button
            key={p}
            variant={p === page ? 'fill' : 'secondary'}
            aria-current={p === page ? 'page' : undefined}
            className="dk-pagination__page"
            onClick={() => onChange(p)}
          >
            {p}
          </Button>
        ))}

        {showEllipsis && (
          <>
            <span className="dk-pagination__dots" aria-hidden="true">...</span>
            <Button
              variant={totalPages === page ? 'fill' : 'secondary'}
              aria-current={totalPages === page ? 'page' : undefined}
              className="dk-pagination__page"
              onClick={() => onChange(totalPages)}
            >
              {totalPages}
            </Button>
          </>
        )}

        <Button
          variant="outline"
          disabled={page >= totalPages}
          className="dk-pagination__nav-btn"
          onClick={() => onChange(page + 1)}
        >
          Next
        </Button>
      </nav>
    </div>
  );
};
