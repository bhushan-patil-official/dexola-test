import React from 'react';

function PaginationControls({ page, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  const buttonStyle = {
    padding: '6px 12px',
    marginRight: 8,
    border: '1px solid #ddd',
    borderRadius: 4,
    background: '#fff',
    cursor: 'pointer',
  };

  return (
    <nav aria-label="Items pagination" style={{ marginTop: 16 }}>
      <button
        type="button"
        style={buttonStyle}
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
      >
        Previous
      </button>
      <span style={{ marginRight: 8 }}>
        Page {page} of {totalPages}
      </span>
      <button
        type="button"
        style={buttonStyle}
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
      >
        Next
      </button>
    </nav>
  );
}

export default PaginationControls;
