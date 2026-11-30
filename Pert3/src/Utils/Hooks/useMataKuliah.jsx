
import {
  useQuery,
  useMutation,
  useQueryClient,
  keepPreviousData,
} from "@tanstack/react-query";

import {
  getAllMatakuliah,
  storeMatakuliah,
  updateMatakuliah,
  deleteMatakuliah,
} from "@/Utils/Apis/MatakuliahApi";

import {
  toastSuccess,
  toastError,
} from "@/Utils/Helpers/ToastHelpers";

// GET ALL MATA KULIAH
export const useMatakuliah = (query = {}) =>
  useQuery({
    queryKey: ["matakuliah", "list", query],

    queryFn: async () => {
      const res = await getAllMatakuliah(query);

      const data = Array.isArray(res.data)
        ? res.data
        : res.data?.data ?? [];

      return {
        data,
        total: parseInt(
          res.headers["x-total-count"] ?? data.length,
          10
        ),
      };
    },

    placeholderData: keepPreviousData,
  });

// STORE MATA KULIAH
export const useStoreMatakuliah = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: storeMatakuliah,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["matakuliah"],
      });

      toastSuccess("Mata kuliah berhasil ditambahkan!");
    },

    onError: () =>
      toastError("Gagal menambahkan mata kuliah."),
  });
};

// UPDATE MATA KULIAH
export const useUpdateMatakuliah = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }) =>
      updateMatakuliah(id, data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["matakuliah"],
      });

      toastSuccess("Mata kuliah berhasil diperbarui!");
    },

    onError: () =>
      toastError("Gagal memperbarui mata kuliah."),
  });
};

// DELETE MATA KULIAH
export const useDeleteMatakuliah = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteMatakuliah,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["matakuliah"],
      });

      toastSuccess("Mata kuliah berhasil dihapus!");
    },

    onError: () =>
      toastError("Gagal menghapus mata kuliah."),
  });
};
