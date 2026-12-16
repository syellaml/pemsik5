import axios from "@/Utils/AxiosInstance";

// Ambil semua dosen (params opsional: _page, _limit, _sort, _order, q)
export const getAllDosen = (params) => axios.get("/dosen", { params });

// Ambil 1 dosen
export const getDosen = (id) => axios.get(`/dosen/${id}`);

// Cari dosen berdasarkan NIDN (untuk cek duplikat)
export const findDosenByNidn = (nidn) =>
  axios.get("/dosen", { params: { nidn } });

// Tambah dosen
export const storeDosen = (data) => axios.post("/dosen", data);

// Update dosen
export const updateDosen = (id, data) => axios.put(`/dosen/${id}`, data);

// Hapus dosen
export const deleteDosen = (id) => axios.delete(`/dosen/${id}`);
