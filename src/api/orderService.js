import axios from "axios";

const API_URL = "http://localhost:3001";

// Criar pedido
export const createOrder = (order, token) =>
	axios.post(`${API_URL}/orders`, order, {
		headers: { Authorization: `Bearer ${token}` },
	});

// Buscar pedidos do usuário
export const getOrders = (token) =>
	axios.get(`${API_URL}/orders`, {
		headers: { Authorization: `Bearer ${token}` },
	});