import api from "../api/api";

api.getDokters = () => api.get("/api/dokters");
api.getDokterById = (id) => api.get(`/api/dokters/${id}`);
api.createDokter = (data) => api.post("/api/dokters", data);
api.updateDokter = (id, data) => api.put(`/api/dokters/${id}`, data);
api.deleteDokter = (id) => api.delete(`/api/dokters/${id}`);

export default dokterService;