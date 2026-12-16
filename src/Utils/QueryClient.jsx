import { QueryCache, QueryClient } from "@tanstack/react-query";
import { toast } from "react-hot-toast";

import { getErrorMessage } from "@/Utils/Helpers/ErrorHelpers";

export const queryClient = new QueryClient({
  // Satu tempat untuk menangani error semua useQuery (mis. json-server belum jalan).
  // `id` yang sama mencegah toast muncul berkali-kali saat beberapa query gagal bersamaan.
  queryCache: new QueryCache({
    onError: (error) => {
      if (error.response?.status === 404) return; // 404 ditangani halaman detail sendiri
      toast.error(getErrorMessage(error), { id: "query-error" });
    },
  }),
  defaultOptions: {
    queries: {
      staleTime: 30 * 1000, // data dianggap segar 30 detik, pindah halaman tidak langsung fetch ulang
      refetchOnWindowFocus: false,
      retry: (failureCount, error) =>
        failureCount < 1 && error.response?.status !== 404,
    },
  },
});
