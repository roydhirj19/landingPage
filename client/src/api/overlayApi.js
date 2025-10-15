import axios from "axios";

const API_URL = "http://localhost:5000/api/overlays";

export const getOverlays = async () => axios.get(API_URL);
export const createOverlay = async (data) => axios.post(API_URL, data);
export const updateOverlay = async (id, data) => axios.put(`${API_URL}/${id}`, data);
export const deleteOverlay = async (id) => axios.delete(`${API_URL}/${id}`);
