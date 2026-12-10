import { api, llamar } from './api';

export const iniciarSesion = ({ email, password }) => llamar(() => api.post('/auth/login', { email, password }));
export const registrarse = (datos) => llamar(() => api.post('/auth/register', datos));
export const renovarSesion = () => llamar(() => api.post('/auth/refresh'));
