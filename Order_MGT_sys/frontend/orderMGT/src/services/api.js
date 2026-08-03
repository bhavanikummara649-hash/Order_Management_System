import axios from "axios";

const API_BASE_URL = "http://localhost:3000/api/orders";

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

export const fetchOrders = async (params = {}) => {
    const response = await api.get("/", { params });
    return response.data;
};

export const fetchDashboardStats = async () => {
    const response = await api.get("/stats");
    return response.data;
};

export const fetchOrderById = async (id) => {
    const response = await api.get(`/${id}`);
    return response.data;
};

export const createOrder = async (orderData) => {
    const response = await api.post("/", orderData);
    return response.data;
};

export const updateOrder = async (id, orderData) => {
    const response = await api.put(`/${id}`, orderData);
    return response.data;
};

export const deleteOrder = async (id) => {
    const response = await api.delete(`/${id}`);
    return response.data;
};

export default api;
