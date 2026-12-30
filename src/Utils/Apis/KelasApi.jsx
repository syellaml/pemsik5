import axios from "@/Utils/AxiosInstance";

// Ambil semua kelas (params opsional: _page, _limit, _sort, _order, q)
export const getAllKelas = (params) => axios.get("/kelas", { params });

// Ambil 1 kelas
export const getKelas = (id) => axios.get(`/kelas/${id}`);

// Kelas yang diajar 1 dosen (dipakai sebelum hapus dosen & di halaman detail dosen)
export const getKelasByDosen = (dosenId) => axios.get("/kelas", { params: { dosenId } });

// Kelas dari 1 mata kuliah (dipakai sebelum hapus mata kuliah)
export const getKelasByMataKuliah = (mataKuliahId) =>
  axios.get("/kelas", { params: { mataKuliahId } });

// Cek duplikat: di UDINUS satu kode kelompok (mis. A11.4701) dipakai banyak mata kuliah,
// jadi yang unik adalah pasangan kode kelompok + mata kuliah.
export const findKelas = (kode, mataKuliahId) =>
  axios.get("/kelas", { params: { kode, mataKuliahId } });

// Tambah kelas
export const storeKelas = (data) => axios.post("/kelas", data);

// Update kelas
export const updateKelas = (id, data) => axios.put(`/kelas/${id}`, data);

// Hapus kelas
export const deleteKelas = (id) => axios.delete(`/kelas/${id}`);
