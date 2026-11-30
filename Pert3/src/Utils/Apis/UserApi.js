import axios from "@/Utils/AxiosInstance";

// Mengambil daftar user (mendukung _page, _limit, _sort, _order, q)
export const getUsers = (params = {}) => axios.get("/user", { params });

// Mengupdate role dan permission user berdasarkan ID
export const updateUserRolePermission = async (id, payload) => {
  const res = await axios.patch(`/user/${id}`, payload);
  return res.data;
};