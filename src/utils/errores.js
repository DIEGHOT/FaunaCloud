// Convierte cualquier error de Axios en un mensaje comprensible para el usuario.
export function mensajeError(error) {
  if (error?.response) {
    const d = error.response.data;
    return d?.error || d?.mensaje || d?.message || `Error del servidor (${error.response.status}).`;
  }
  if (error?.request) return 'No hay respuesta del servidor. Verifica tu conexión o que la API esté encendida.';
  return error?.message || 'Error inesperado al procesar la solicitud.';
}
