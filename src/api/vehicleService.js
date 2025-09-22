import axios from "axios";

const API_URL = "http://localhost:3001";

// Listar veículos
export const getVehicles = () => axios.get(`${API_URL}/vehicles`);

// Criar veículo
export const createVehicle = (vehicle, token) =>
  axios.post(`${API_URL}/vehicles`, vehicle, {
    headers: { Authorization: `Bearer ${token}` },
  });

// Deletar veículo
export const deleteVehicle = (id, token) =>
  axios.delete(`${API_URL}/vehicles/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
