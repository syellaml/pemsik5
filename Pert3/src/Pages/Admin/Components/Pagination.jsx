import { useEffect } from "react";

const Pagination = ({ page, totalPages, totalCount = 0, onPageChange }) => {
  const pages = Math.max(totalPages, 1);

  // kalau data terakhir di halaman terakhir dihapus, mundur ke halaman yang masih ada
  useEffect(() => {
    if (totalPages > 0 && page > totalPages) onPageChange(totalPages);
  }, [page, totalPages, onPageChange]);

  return (
    <div className="flex justify-between items-center mt-4">
      <p className="text-sm text-gray-600">
        Halaman {page} dari {pages} ({totalCount} data)
      </p>
      <div className="flex gap-2">
        <button
          type="button"
          className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
          onClick={() => onPageChange(Math.max(page - 1, 1))}
          disabled={page <= 1}
        >
          Prev
        </button>
        <button
          type="button"
          className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
          onClick={() => onPageChange(Math.min(page + 1, pages))}
          disabled={page >= pages}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Pagination;