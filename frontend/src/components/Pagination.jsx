export default function Pagination({ page, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  return (
    <div className="pagination">
      <button
        disabled={page === 1}
        onClick={() => onPageChange(page - 1)}
        className="page-btn"
      >
        ⬅ Prev
      </button>

      <span className="pagination-label">
        Page {page} of {totalPages}
      </span>

      <button
        disabled={page === totalPages}
        onClick={() => onPageChange(page + 1)}
        className="page-btn"
      >
        Next ➡
      </button>
    </div>
  );
}
