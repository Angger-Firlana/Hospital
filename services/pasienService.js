import api  from "../api/api";

api.getPasiens = () => api.get("/api/pasiens");
api.getPasienById = (id) => api.get(`/api/pasiens/${id}`);
api.createPasien = (data) => api.post("/api/pasiens", data);
api.updatePasien = (id, data) => api.put(`/api/pasiens/${id}`, data);
api.deletePasien = (id) => api.delete(`/api/pasiens/${id}`);

export default pasienService;