import axios from "@/Utils/AxiosInstance";

// Ambil semua user (params opsional: _page, _limit, _sort, _order, q)
export const getAllUser = (params) => axios.get("/user", { params });

// Ubah sebagian field user (PATCH), mis. role & permission saja tanpa menyentuh password
export const patchUser = (id, data) => axios.patch(`/user/${id}`, data);