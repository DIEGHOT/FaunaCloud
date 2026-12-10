import { api, llamar } from './api';

export const obtenerCategorias = () => llamar(() => api.get('/categorias'));
export const crearCategoria = (datos) => llamar(() => api.post('/categorias', datos));
export const actualizarCategoria = (id, datos) => llamar(() => api.put(`/categorias/${id}`, datos));
export const eliminarCategoria = (id) => llamar(() => api.delete(`/categorias/${id}`));
