import axios from "@/Utils/AxiosInstance";

const normalizeEmail = (email) => email.trim().toLowerCase();

// Login: cari user berdasarkan email, lalu cocokkan password.
// Catatan: pengecekan password di frontend hanya untuk simulasi (jangan dipakai di produksi).
export const login = async (email, password) => {
  const res = await axios.get("/user", { params: { email: normalizeEmail(email) } });
  const user = res.data[0];

  if (!user) throw new Error("Email tidak ditemukan");
  if (user.password !== password) throw new Error("Password salah");

  return user;
};

// Registrasi: pastikan email belum dipakai, lalu simpan user baru.
export const register = async ({ name, email, password }) => {
  const cleanEmail = normalizeEmail(email);

  const existing = await axios.get("/user", { params: { email: cleanEmail } });
  if (existing.data.length > 0) throw new Error("Email sudah terdaftar");

  const res = await axios.post("/user", {
    name: name.trim(),
    email: cleanEmail,
    password,
    role: "mahasiswa", // user baru otomatis role mahasiswa
  });

  return res.data;
};
