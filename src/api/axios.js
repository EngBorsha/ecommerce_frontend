import axios from 'axios';

// In dev, Vite proxies /api to localhost:5000 (see vite.config.js).
// In production (Vercel), VITE_API_URL points to the deployed backend.
const baseURL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({ baseURL });

// Attach JWT token to every request automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
