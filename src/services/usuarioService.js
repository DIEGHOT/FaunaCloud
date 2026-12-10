import { api, llamar } from './api';

export const obtenerUsuarios = () => llamar(() => api.get('/usuarios'));
export const crearUsuario = (datos) => llamar(() => api.post('/usuarios', datos));
export const actualizarUsuario = (id, datos) => llamar(() => api.put(`/usuarios/${id}`, datos));
export const cambiarEstadoUsuario = (id, activo) => llamar(() => api.patch(`/usuarios/${id}/estado`, { activo }));
export const eliminarUsuarioApi = (id) => llamar(() => api.delete(`/usuarios/${id}`));
export const obtenerCitasDeUsuario = (id) => llamar(() => api.get(`/usuarios/${id}/citas`));
export const obtenerPerfil = () => llamar(() => api.get('/usuarios/me'));
export const actualizarPerfil = (datos) => llamar(() => api.put('/usuarios/me', datos));
