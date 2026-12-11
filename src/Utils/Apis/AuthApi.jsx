import axios from "@/Utils/AxiosInstance";
import { DEFAULT_PERMISSIONS } from "@/Utils/Constants/Permissions";

const normalizeEmail = (email) => email.trim().toLowerCase();

export const login = async (email, password) => {
  const res = await axios.get("/user", { params: { email: normalizeEmail(email) } });
  const user = res.data[0];

  if (!user) throw new Error("Email tidak ditemukan");
  if (user.password !== password) throw new Error("Password salah");

  return user;
};

// Ambil data 1 user (dipakai AuthContext untuk menyegarkan role/permission)
export const getUser = (id) => axios.get(`/user/${id}`);

export const register = async ({ name, email, password }) => {
  const cleanEmail = normalizeEmail(email);

  const existing = await axios.get("/user", { params: { email: cleanEmail } });
  if (existing.data.length > 0) throw new Error("Email sudah terdaftar");

  const res = await axios.post("/user", {
    name: name.trim(),
    email: cleanEmail,
    password,
    role: "mahasiswa",
    permission: [...DEFAULT_PERMISSIONS.mahasiswa],
  });

  return res.data;
};