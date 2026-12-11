import axios from "@/Utils/AxiosInstance";

// Ambil semua user
export const getAllUser = () => axios.get("/user");

// Ubah sebagian field user (PATCH), mis. role & permission saja tanpa menyentuh password
export const patchUser = (id, data) => axios.patch(`/user/${id}`, data);