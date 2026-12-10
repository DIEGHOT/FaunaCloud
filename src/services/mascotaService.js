import { api, llamar } from './api';
import { MascotaDTO } from '../dto/mascota.dto';

export const obtenerMascotas = () => llamar(() => api.get('/mascotas'));
export const crearMascota = (datos) => llamar(() => api.post('/mascotas', MascotaDTO.paraEnviar(datos)));
export const actualizarMascota = (id, datos) => llamar(() => api.put(`/mascotas/${id}`, MascotaDTO.paraEnviar(datos)));
export const eliminarMascota = (id) => llamar(() => api.delete(`/mascotas/${id}`));
export const obtenerHistorial = (id) => llamar(() => api.get(`/mascotas/${id}/historial`));
export const crearRegistroClinico = (id, datos) => llamar(() => api.post(`/mascotas/${id}/registros`, datos));
export const crearVacuna = (id, datos) => llamar(() => api.post(`/mascotas/${id}/vacunas`, datos));
export const obtenerVacunasPorVencer = (dias = 30) => llamar(() => api.get('/vacunas/por-vencer', { params: { dias } }));
