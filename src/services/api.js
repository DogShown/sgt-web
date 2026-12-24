import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Sessões temporárias ficam no sessionStorage; sessões persistentes no localStorage.
api.interceptors.request.use((config) => {
  const token = sessionStorage.getItem('sgt_token') || localStorage.getItem('sgt_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

export default api;
