import React from 'react';
import './DocketPrimitives.css';

export interface PaginationBarProps {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}

export const PaginationBar: React.FC<PaginationBarProps> = ({ page, totalPages, onChange }) => {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  return (
    <nav aria-label="Pagination" className="dk-pagination">
      <button
        type="button"
        className="dk-pagination__btn"
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
      >
        Previous
      </button>
      {pages.map(p => (
        <button
          key={p}
          type="button"
          className={`dk-pagination__btn ${p === page ? 'is-active' : ''}`}
          aria-current={p === page ? 'page' : undefined}
          onClick={() => onChange(p)}
        >
          {p}
        </button>
      ))}
      <button
        type="button"
        className="dk-pagination__btn"
        disabled={page >= totalPages}
        onClick={() => onChange(page + 1)}
      >
        Next
      </button>
    </nav>
  );
};
