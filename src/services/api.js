import axios from 'axios';
import { mensajeError } from '../utils/errores';

const baseURL = import.meta.env.VITE_API_URL || `http://${window.location.hostname}:3000/api/v1`;

// Cliente Axios único de toda la aplicación.
export const api = axios.create({ baseURL, timeout: 15000, headers: { 'Content-Type': 'application/json' } });

// Adjunta el JWT en cada petición.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token.replace(/^"|"$/g, '')}`;
  return config;
});

// Si el backend responde 401 con una sesión abierta (token vencido o cuenta desactivada), se cierra la sesión.
api.interceptors.response.use(
  (r) => r,
  (error) => {
    const url = error.config?.url || '';
    if (error.response?.status === 401 && !url.includes('/auth/login') && localStorage.getItem('token')) {
      localStorage.removeItem('token');
      window.dispatchEvent(new Event('auth:expirada'));
    }
    return Promise.reject(error);
  }
);

// Ejecuta una petición y devuelve solo `data`; ante un error lanza Error con un mensaje claro.
export async function llamar(fn) {
  try {
    return (await fn()).data;
  } catch (error) {
    throw new Error(mensajeError(error));
  }
}
