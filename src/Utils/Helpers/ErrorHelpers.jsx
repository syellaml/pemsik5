// Ubah error apa pun (Error biasa / AxiosError) menjadi pesan yang ramah dibaca
export const getErrorMessage = (err, fallback = "Terjadi kesalahan") => {
  if (err?.code === "ERR_NETWORK") {
    return "Tidak dapat terhubung ke server. Pastikan json-server sudah berjalan (npm run serve).";
  }
  if (err?.code === "ECONNABORTED") {
    return "Server terlalu lama merespons, coba lagi.";
  }
  if (err?.response?.status === 404) {
    return "Data tidak ditemukan.";
  }
  return err?.message || fallback;
};

// Error khusus untuk data duplikat (NIM/NIDN/kode sudah dipakai), supaya halaman bisa
// menampilkannya di bawah field yang bersangkutan: if (err.isDuplicate) ...
export const createDuplicateError = (message) => {
  const error = new Error(message);
  error.isDuplicate = true;
  return error;
};
