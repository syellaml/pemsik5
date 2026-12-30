import axios from "@/Utils/AxiosInstance";

// Ambil semua mahasiswa (params opsional: _page, _limit, _sort, _order, q)
export const getAllMahasiswa = (params) => axios.get("/mahasiswa", { params });

// Ambil 1 mahasiswa
export const getMahasiswa = (id) => axios.get(`/mahasiswa/${id}`);

// Cari mahasiswa berdasarkan NIM (untuk cek duplikat)
export const findMahasiswaByNim = (nim) =>
  axios.get("/mahasiswa", { params: { nim } });

// Tambah mahasiswa
export const storeMahasiswa = (data) => axios.post("/mahasiswa", data);

// Update mahasiswa
export const updateMahasiswa = (id, data) => axios.put(`/mahasiswa/${id}`, data);

// Hapus mahasiswa
export const deleteMahasiswa = (id) => axios.delete(`/mahasiswa/${id}`);
