import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  getAllKelas,
  getKelas,
  getKelasByDosen,
  findKelas,
  storeKelas,
  updateKelas,
  deleteKelas,
} from "@/Utils/Apis/KelasApi";
import { createDuplicateError } from "@/Utils/Helpers/ErrorHelpers";
import { buildListParams, parsePaginated, toPaginatedResult } from "@/Utils/Helpers/PaginationHelpers";

export const kelasKeys = {
  all: ["kelas"],
  list: () => [...kelasKeys.all, "list"],
  paginated: (params) => [...kelasKeys.all, "paginated", params],
  detail: (id) => [...kelasKeys.all, "detail", String(id)],
  byDosen: (dosenId) => [...kelasKeys.all, "dosen", String(dosenId)],
};

// ---------- Query ----------

export const useKelas = (options = {}) =>
  useQuery({
    queryKey: kelasKeys.list(),
    queryFn: () => getAllKelas(),
    select: (res) => res?.data ?? [],
    ...options,
  });

// Daftar per halaman (pagination, search, sort dikerjakan json-server)
export const useKelasPaginated = (params, options = {}) =>
  toPaginatedResult(
    useQuery({
      queryKey: kelasKeys.paginated(params),
      queryFn: () => getAllKelas(buildListParams(params)),
      select: parsePaginated,
      placeholderData: keepPreviousData, // data halaman sebelumnya tetap tampil selama halaman baru dimuat
      ...options,
    })
  );

export const useKelasDetail = (id, options = {}) =>
  useQuery({
    queryKey: kelasKeys.detail(id),
    queryFn: () => getKelas(id),
    select: (res) => res?.data ?? null,
    ...options,
  });

// Kelas yang diajar 1 dosen (dipakai di halaman detail dosen)
export const useKelasByDosen = (dosenId, options = {}) =>
  useQuery({
    queryKey: kelasKeys.byDosen(dosenId),
    queryFn: () => getKelasByDosen(dosenId),
    select: (res) => res?.data ?? [],
    ...options,
  });

// ---------- Mutation ----------

export const useStoreKelas = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data) => {
      // Satu kode kelompok boleh dipakai banyak mata kuliah, tapi tidak boleh dobel untuk mata kuliah yang sama
      const duplicate = await findKelas(data.kode, data.mataKuliahId);
      if (duplicate.data.length > 0) {
        throw createDuplicateError("Kelompok ini sudah terdaftar untuk mata kuliah tersebut!");
      }

      return (await storeKelas(data)).data;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: kelasKeys.all }),
  });
};

export const useUpdateKelas = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, data }) => (await updateKelas(id, data)).data,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: kelasKeys.all }),
  });
};

export const useDeleteKelas = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id) => (await deleteKelas(id)).data,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: kelasKeys.all }),
  });
};
