import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  getAllDosen,
  getDosen,
  findDosenByNidn,
  storeDosen,
  updateDosen,
  deleteDosen,
} from "@/Utils/Apis/DosenApi";
import { getKelasByDosen } from "@/Utils/Apis/KelasApi";
import { createDuplicateError } from "@/Utils/Helpers/ErrorHelpers";

export const dosenKeys = {
  all: ["dosen"],
  list: () => [...dosenKeys.all, "list"],
  detail: (id) => [...dosenKeys.all, "detail", String(id)],
};

// ---------- Query ----------

export const useDosen = (options = {}) =>
  useQuery({
    queryKey: dosenKeys.list(),
    queryFn: getAllDosen,
    select: (res) => res?.data ?? [],
    ...options,
  });

export const useDosenDetail = (id, options = {}) =>
  useQuery({
    queryKey: dosenKeys.detail(id),
    queryFn: () => getDosen(id),
    select: (res) => res?.data ?? null,
    ...options,
  });

// ---------- Mutation ----------

export const useStoreDosen = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data) => {
      const duplicate = await findDosenByNidn(data.nidn);
      if (duplicate.data.length > 0) throw createDuplicateError("NIDN sudah terdaftar!");

      return (await storeDosen(data)).data;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: dosenKeys.all }),
  });
};

export const useUpdateDosen = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, data }) => (await updateDosen(id, data)).data,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: dosenKeys.all }),
  });
};

export const useDeleteDosen = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (dosen) => {
      // Dosen yang masih mengajar kelas tidak boleh dihapus
      const kelas = await getKelasByDosen(dosen.id);
      if (kelas.data.length > 0) {
        throw new Error(
          `${dosen.nama} masih mengajar ${kelas.data.length} kelas. Ganti dosen pengajarnya dulu.`
        );
      }

      return (await deleteDosen(dosen.id)).data;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: dosenKeys.all }),
  });
};
