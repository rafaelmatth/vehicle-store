import axios from "axios";

const API_URL = "http://localhost:3001"; 

// Login
export const login = async (credentials) => {
  return axios.post(`${API_URL}/auth/login`, credentials);
};

// Registro
export const register = async (userData) => {
  return axios.post(`${API_URL}/auth/register`, userData);
};
