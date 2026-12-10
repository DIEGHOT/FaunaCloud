import { api, llamar } from './api';

export const obtenerResumen = () => llamar(() => api.get('/reportes/resumen'));
export const obtenerCriticos = () => llamar(() => api.get('/reportes/criticos'));
export const obtenerReporteAtenciones = (desde, hasta) => llamar(() => api.get('/reportes/atenciones', { params: { desde, hasta } }));
export const obtenerPacientesNuevos = (desde, hasta) => llamar(() => api.get('/reportes/pacientes-nuevos', { params: { desde, hasta } }));
