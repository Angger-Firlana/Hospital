import api from "../api/api";

api.getRuangans = () => api.get("/api/ruangans");
api.getRuanganById = (id) => api.get(`/api/ruangans/${id}`);
api.createRuangan = (data) => api.post("/api/ruangans", data);
api.updateRuangan = (id, data) => api.put(`/api/ruangans/${id}`, data);
api.deleteRuangan = (id) => api.delete(`/api/ruangans/${id}`);

export default ruanganService;