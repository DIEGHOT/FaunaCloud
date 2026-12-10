export class MascotaDTO {
  static paraEnviar(f) {
    const dto = {
      nombre: String(f.nombre || '').trim(),
      especie: String(f.especie || '').trim(),
      raza: String(f.raza || '').trim() || null,
      fecha_nacimiento: f.fecha_nacimiento || null,
      notas: String(f.notas || '').trim() || null
    };
    if (f.dueno_email) dto.dueno_email = String(f.dueno_email).trim(); // solo personal
    return dto;
  }
}
