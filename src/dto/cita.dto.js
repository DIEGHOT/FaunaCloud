export class CitaDTO {
  static paraEnviar(f) {
    return {
      servicio_id: Number(f.servicio_id),
      mascota_id: Number(f.mascota_id),
      motivo: String(f.motivo || '').trim(),
      fecha: f.fecha,
      hora: f.hora
    };
  }
}
