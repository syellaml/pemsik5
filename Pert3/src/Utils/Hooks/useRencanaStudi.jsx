import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getAllRencanaStudi,
  storeRencanaStudi,
  updateRencanaStudi,
  deleteRencanaStudi,
} from "@/Utils/Apis/RencanaStudiApi";
import { toastError } from "@/Utils/Helpers/ToastHelpers";

export const useRencanaStudi = () =>
  useQuery({
    queryKey: ["rencana-studi"],
    queryFn: getAllRencanaStudi,
    select: (res) => res?.data ?? [],
  });

// toast sukses dipasang per-panggilan di halaman (pesannya berbeda-beda)
const useRencanaMutation = (mutationFn, errorMsg) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["rencana-studi"] }),
    onError: () => toastError(errorMsg),
  });
};

export const useStoreRencanaStudi = () =>
  useRencanaMutation(storeRencanaStudi, "Gagal menambahkan kelas.");

export const useUpdateRencanaStudi = () =>
  useRencanaMutation(({ id, data }) => updateRencanaStudi(id, data), "Gagal memperbarui kelas.");

export const useDeleteRencanaStudi = () =>
  useRencanaMutation(deleteRencanaStudi, "Gagal menghapus kelas.");