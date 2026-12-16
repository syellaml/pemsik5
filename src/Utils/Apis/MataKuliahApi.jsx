import axios from "@/Utils/AxiosInstance";

// Ambil semua mata kuliah (params opsional: _page, _limit, _sort, _order, q)
export const getAllMataKuliah = (params) => axios.get("/matakuliah", { params });

// Ambil 1 mata kuliah
export const getMataKuliah = (id) => axios.get(`/matakuliah/${id}`);

// Cari mata kuliah berdasarkan kode (untuk cek duplikat)
export const findMataKuliahByKode = (kode) =>
  axios.get("/matakuliah", { params: { kode } });

// Tambah mata kuliah
export const storeMataKuliah = (data) => axios.post("/matakuliah", data);

// Update mata kuliah
export const updateMataKuliah = (id, data) =>
  axios.put(`/matakuliah/${id}`, data);

// Hapus mata kuliah
export const deleteMataKuliah = (id) => axios.delete(`/matakuliah/${id}`);
