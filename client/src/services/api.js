import axios from 'axios';

const fallbackBase = '/api';
const baseURL = import.meta.env.VITE_API_URL || fallbackBase;

const api = axios.create({
  baseURL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('admin_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
