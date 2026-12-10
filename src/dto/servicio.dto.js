// Contrato de datos: transforma el formulario en el cuerpo que espera la API.
export class ServicioDTO {
  static paraEnviar(f) {
    return {
      nombre: String(f.nombre || '').trim(),
      descripcion: String(f.descripcion || '').trim(),
      precio: Number(f.precio),
      duracion_minutos: Number(f.duracion_minutos) || 30,
      categoria_id: f.categoria_id ? Number(f.categoria_id) : null,
      disponible: f.disponible !== false,
      destacado: f.destacado === true
    };
  }
}
