// Tombol Prev / Next + info halaman (handlePrev dan handleNext dibuat di halaman, seperti materi)
const Pagination = ({ page, totalPages, totalCount, handlePrev, handleNext }) => (
  <div className="flex justify-between items-center mt-4">
    <p className="text-sm">
      Halaman {page} dari {totalPages} · Total {totalCount} data
    </p>
    <div className="flex gap-2">
      <button
        type="button"
        className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
        onClick={handlePrev}
        disabled={page === 1}
      >
        Prev
      </button>
      <button
        type="button"
        className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
        onClick={handleNext}
        disabled={page >= totalPages}
      >
        Next
      </button>
    </div>
  </div>
);

export default Pagination;
