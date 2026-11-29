import { api } from './api';

const manejarErrorAxios = (error) => {
  if (error.response) {
    return (
      error.response.data?.error ||
      error.response.data?.mensaje ||
      error.response.data?.message ||
      `Error del servidor: ${error.response.status}`
    );
  }
  if (error.request) {
    return 'No hay respuesta del servidor. Verifica la conexión o la URL de la API.';
  }
  return 'Error inesperado al procesar la solicitud.';
};

export const obtenerUsuarios = async () => {
  try {
    const response = await api.get('/usuarios');
    return Array.isArray(response.data)
      ? response.data
      : (response.data.usuarios || response.data.data || []);
  } catch (error) {
    throw new Error(manejarErrorAxios(error));
  }
};

export const crearUsuario = async (datosUsuario) => {
  try {
    const response = await api.post('/usuarios', datosUsuario);
    return response.data;
  } catch (error) {
    throw new Error(manejarErrorAxios(error));
  }
};

export const actualizarUsuario = async (id, datosUsuario) => {
  try {
    const response = await api.put(`/usuarios/${id}`, datosUsuario);
    return response.data;
  } catch (error) {
    throw new Error(manejarErrorAxios(error));
  }
};

export const eliminarUsuarioApi = async (id) => {
  try {
    const response = await api.delete(`/usuarios/${id}`);
    return response.data;
  } catch (error) {
    throw new Error(manejarErrorAxios(error));
  }
};
