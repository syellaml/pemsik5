import { useEffect } from "react";

// Kalau halaman saat ini melebihi total halaman (mis. data terakhir di halaman terakhir
// baru dihapus), mundur otomatis ke halaman terakhir.
export const usePageClamp = (page, totalPages, setPage) => {
  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages, setPage]);
};
