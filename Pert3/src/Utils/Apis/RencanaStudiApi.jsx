import axios from "@/Utils/AxiosInstance";

export const getAllRencanaStudi = () => axios.get("/rencana-studi");
export const getRencanaStudi = (id) => axios.get(`/rencana-studi/${id}`);
export const storeRencanaStudi = (data) => axios.post("/rencana-studi", data);
export const updateRencanaStudi = (id, data) => axios.put(`/rencana-studi/${id}`, data);
export const deleteRencanaStudi = (id) => axios.delete(`/rencana-studi/${id}`);