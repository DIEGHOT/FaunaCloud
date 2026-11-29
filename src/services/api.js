import axios from 'axios';

const baseURL = import.meta.env.VITE_API_URL || `http://${window.location.hostname}:3000/api/v1`;

export const api = axios.create({
  baseURL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Adjunta automáticamente el JWT en cada petición si existe
api.interceptors.request.use((config) => {
  const tokenRaw = localStorage.getItem('token');
  if (tokenRaw) {
    const token = tokenRaw.replace(/^"|"$/g, '');
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
