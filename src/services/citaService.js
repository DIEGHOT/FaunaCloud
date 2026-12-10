import { api, llamar } from './api';
import { CitaDTO } from '../dto/cita.dto';

export const obtenerCitas = (filtros = {}) => llamar(() => api.get('/citas', { params: filtros }));
export const obtenerCita = (id) => llamar(() => api.get(`/citas/${id}`));
export const obtenerDisponibilidad = (fecha) => llamar(() => api.get('/citas/disponibilidad', { params: { fecha } }));
export const agendarCita = (datos) => llamar(() => api.post('/citas', CitaDTO.paraEnviar(datos)));
export const confirmarCita = (id, nota) => llamar(() => api.put(`/citas/${id}/confirmar`, { nota }));
export const reagendarCita = (id, datos) => llamar(() => api.put(`/citas/${id}/reagendar`, datos));
export const aceptarCita = (id) => llamar(() => api.put(`/citas/${id}/aceptar`));
export const cancelarCita = (id) => llamar(() => api.put(`/citas/${id}/cancelar`));
