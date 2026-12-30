import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  getAllMahasiswa,
  getMahasiswa,
  findMahasiswaByNim,
  storeMahasiswa,
  updateMahasiswa,
  deleteMahasiswa,
} from "@/Utils/Apis/MahasiswaApi";
import { createDuplicateError } from "@/Utils/Helpers/ErrorHelpers";
import { buildListParams, parsePaginated, toPaginatedResult } from "@/Utils/Helpers/PaginationHelpers";

// Query key = "alamat" data di cache. Semua key mahasiswa diawali ["mahasiswa"],
// jadi invalidateQueries({ queryKey: mahasiswaKeys.all }) menyegarkan daftar sekaligus detailnya.
export const mahasiswaKeys = {
  all: ["mahasiswa"],
  list: () => [...mahasiswaKeys.all, "list"],
  paginated: (params) => [...mahasiswaKeys.all, "paginated", params],
  detail: (id) => [...mahasiswaKeys.all, "detail", String(id)],
};

// ---------- Query (membaca data) ----------

// options bisa dipakai untuk { enabled: ... }
export const useMahasiswa = (options = {}) =>
  useQuery({
    queryKey: mahasiswaKeys.list(),
    queryFn: () => getAllMahasiswa(),
    select: (res) => res?.data ?? [],
    ...options,
  });

// Daftar per halaman (pagination, search, sort dikerjakan json-server)
export const useMahasiswaPaginated = (params, options = {}) =>
  toPaginatedResult(
    useQuery({
      queryKey: mahasiswaKeys.paginated(params),
      queryFn: () => getAllMahasiswa(buildListParams(params)),
      select: parsePaginated,
      placeholderData: keepPreviousData, // data halaman sebelumnya tetap tampil selama halaman baru dimuat
      ...options,
    })
  );

export const useMahasiswaDetail = (id, options = {}) =>
  useQuery({
    queryKey: mahasiswaKeys.detail(id),
    queryFn: () => getMahasiswa(id),
    select: (res) => res?.data ?? null,
    ...options,
  });

// ---------- Mutation (mengubah data) ----------

export const useStoreMahasiswa = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data) => {
      const duplicate = await findMahasiswaByNim(data.nim);
      if (duplicate.data.length > 0) throw createDuplicateError("NIM sudah terdaftar!");

      return (await storeMahasiswa(data)).data;
    },
    // Setelah berhasil, tandai cache mahasiswa basi -> daftar otomatis diambil ulang
    onSuccess: () => queryClient.invalidateQueries({ queryKey: mahasiswaKeys.all }),
  });
};

export const useUpdateMahasiswa = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, data }) => (await updateMahasiswa(id, data)).data,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: mahasiswaKeys.all }),
  });
};

export const useDeleteMahasiswa = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id) => (await deleteMahasiswa(id)).data,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: mahasiswaKeys.all }),
  });
};
