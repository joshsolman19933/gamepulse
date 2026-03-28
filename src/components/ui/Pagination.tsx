'use client';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: Math.min(totalPages, 7) }, (_, i) => {
    if (totalPages <= 7) return i + 1;
    if (currentPage <= 4) return i + 1;
    if (currentPage >= totalPages - 3) return totalPages - 6 + i;
    return currentPage - 3 + i;
  });

  const btnStyle = (active: boolean, disabled?: boolean): React.CSSProperties => ({
    padding: '0.4rem 0.75rem',
    border: `1px solid ${active ? 'var(--green)' : 'var(--brd)'}`,
    borderRadius: '4px',
    background: active ? 'var(--green)' : 'transparent',
    color: active ? '#000' : disabled ? 'var(--muted)' : 'var(--txt2)',
    cursor: disabled ? 'not-allowed' : 'pointer',
    fontSize: '0.875rem',
    fontWeight: active ? 700 : 400,
    transition: 'all 0.15s',
  });

  return (
    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', justifyContent: 'center', marginTop: '2rem' }}>
      <button
        style={btnStyle(false, currentPage === 1)}
        onClick={() => currentPage > 1 && onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
      >
        ← Előző
      </button>
      {pages.map(p => (
        <button key={p} style={btnStyle(p === currentPage)} onClick={() => onPageChange(p)}>
          {p}
        </button>
      ))}
      <button
        style={btnStyle(false, currentPage === totalPages)}
        onClick={() => currentPage < totalPages && onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        Következő →
      </button>
    </div>
  );
}
