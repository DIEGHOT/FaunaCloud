import { api, llamar } from './api';
import { ServicioDTO } from '../dto/servicio.dto';

export const obtenerServicios = (filtros = {}) => llamar(() => api.get('/servicios', { params: filtros }));
export const obtenerServicio = (id) => llamar(() => api.get(`/servicios/${id}`));
export const crearServicio = (datos) => llamar(() => api.post('/servicios', ServicioDTO.paraEnviar(datos)));
export const actualizarServicio = (id, datos) => llamar(() => api.put(`/servicios/${id}`, ServicioDTO.paraEnviar(datos)));
export const eliminarServicio = (id) => llamar(() => api.delete(`/servicios/${id}`));
