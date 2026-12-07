import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  return (
    <div className="flex justify-between items-center py-4">
      <button
        onClick={() => onPageChange('prev')}
        disabled={currentPage === 1}
        className="flex items-center gap-1.5 px-4 py-2 text-sm font-semibold tracking-wide rounded-lg bg-[var(--color-navy)] border border-[var(--color-navy-light)] text-[var(--color-ink)] hover:bg-[var(--color-primary-light)] hover:text-[var(--color-primary-dark)] disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-300 shadow-md"
      >
        <ChevronLeft size={16} />
        Previous
      </button>

      <div className="text-sm font-medium text-[var(--color-muted)]">
        Page <span className="text-[var(--color-primary-dark)] font-bold">{currentPage}</span> of <span className="text-[var(--color-ink)] font-semibold">{totalPages}</span>
      </div>

      <button
        onClick={() => onPageChange('next')}
        disabled={currentPage === totalPages}
        className="flex items-center gap-1.5 px-4 py-2 text-sm font-semibold tracking-wide rounded-lg bg-[var(--color-navy)] border border-[var(--color-navy-light)] text-[var(--color-ink)] hover:bg-[var(--color-primary-light)] hover:text-[var(--color-primary-dark)] disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-300 shadow-md"
      >
        Next
        <ChevronRight size={16} />
      </button>
    </div>
  );
};

export default Pagination;



