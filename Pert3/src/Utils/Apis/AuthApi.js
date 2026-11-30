import axios from "@/Utils/AxiosInstance";

export const login = async (email, password) => {
  const res = await axios.get("/user", { params: { email } });
  const user = res.data[0]; // json-server mengembalikan array, ambil index ke-0

  if (!user) throw new Error("Email tidak ditemukan");
  if (user.password !== password) throw new Error("Password salah");

  return user;
};

export const register = async ({ name, email, password }) => {
  const check = await axios.get("/user", { params: { email } });
  if (check.data.length > 0) throw new Error("Email sudah terdaftar");

  const res = await axios.post("/user", {
    name,
    email,
    password,
    role: "mahasiswa", // default role untuk user baru
    permission: ["dashboard.page"], // default permission agar bisa masuk dashboard
  });
  return res.data;
};
