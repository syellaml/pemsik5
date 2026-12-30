import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  getAllMataKuliah,
  getMataKuliah,
  findMataKuliahByKode,
  storeMataKuliah,
  updateMataKuliah,
  deleteMataKuliah,
} from "@/Utils/Apis/MataKuliahApi";
import { getKelasByMataKuliah } from "@/Utils/Apis/KelasApi";
import { createDuplicateError } from "@/Utils/Helpers/ErrorHelpers";
import { buildListParams, parsePaginated, toPaginatedResult } from "@/Utils/Helpers/PaginationHelpers";

export const mataKuliahKeys = {
  all: ["matakuliah"],
  list: () => [...mataKuliahKeys.all, "list"],
  paginated: (params) => [...mataKuliahKeys.all, "paginated", params],
  detail: (id) => [...mataKuliahKeys.all, "detail", String(id)],
};

// ---------- Query ----------

export const useMataKuliah = (options = {}) =>
  useQuery({
    queryKey: mataKuliahKeys.list(),
    queryFn: () => getAllMataKuliah(),
    select: (res) => res?.data ?? [],
    ...options,
  });

// Daftar per halaman (pagination, search, sort dikerjakan json-server)
export const useMataKuliahPaginated = (params, options = {}) =>
  toPaginatedResult(
    useQuery({
      queryKey: mataKuliahKeys.paginated(params),
      queryFn: () => getAllMataKuliah(buildListParams(params)),
      select: parsePaginated,
      placeholderData: keepPreviousData, // data halaman sebelumnya tetap tampil selama halaman baru dimuat
      ...options,
    })
  );

export const useMataKuliahDetail = (id, options = {}) =>
  useQuery({
    queryKey: mataKuliahKeys.detail(id),
    queryFn: () => getMataKuliah(id),
    select: (res) => res?.data ?? null,
    ...options,
  });

// ---------- Mutation ----------

export const useStoreMataKuliah = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data) => {
      const duplicate = await findMataKuliahByKode(data.kode);
      if (duplicate.data.length > 0) throw createDuplicateError("Kode mata kuliah sudah terdaftar!");

      return (await storeMataKuliah(data)).data;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: mataKuliahKeys.all }),
  });
};

export const useUpdateMataKuliah = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, data }) => (await updateMataKuliah(id, data)).data,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: mataKuliahKeys.all }),
  });
};

export const useDeleteMataKuliah = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (mataKuliah) => {
      // Mata kuliah yang masih dipakai kelas tidak boleh dihapus
      const kelas = await getKelasByMataKuliah(mataKuliah.id);
      if (kelas.data.length > 0) {
        throw new Error(
          `${mataKuliah.nama} masih dipakai ${kelas.data.length} kelas. Hapus kelasnya dulu.`
        );
      }

      return (await deleteMataKuliah(mataKuliah.id)).data;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: mataKuliahKeys.all }),
  });
};
