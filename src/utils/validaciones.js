export function validarEmail(email) {
  if (!email || email.trim() === '') return 'El correo es obligatorio.';
  if (!email.includes('@') || !email.includes('.')) return 'Debes ingresar un correo válido.';
  return '';
}

export function validarClave(clave) {
  if (!clave || clave.trim() === '') return 'La contraseña es obligatoria.';
  if (clave.length < 6) return 'La contraseña debe tener al menos 6 caracteres.';
  return '';
}

export function validarObligatorio(valor, etiqueta = 'Este campo') {
  if (valor === undefined || valor === null || String(valor).trim() === '') return `${etiqueta} es obligatorio.`;
  return '';
}

export function validarTelefono(tel) {
  if (!tel || tel.trim() === '') return '';
  return /^\+?[0-9 ]{8,15}$/.test(tel.trim()) ? '' : 'El teléfono debe tener entre 8 y 15 dígitos.';
}

export function validarPrecio(precio) {
  if (precio === '' || precio === null || precio === undefined) return 'El precio es obligatorio.';
  return Number(precio) > 0 ? '' : 'El precio debe ser mayor a 0.';
}

export function validarMensaje(texto, min = 10) {
  if (!texto || texto.trim() === '') return 'El mensaje es obligatorio.';
  return texto.trim().length >= min ? '' : `El mensaje debe tener al menos ${min} caracteres.`;
}

// Fecha 'AAAA-MM-DD' que no sea pasada ni domingo (la clínica no atiende domingos).
export function validarFechaCita(fecha, hoy) {
  if (!fecha) return 'Selecciona una fecha.';
  if (fecha < hoy) return 'La fecha no puede ser pasada.';
  if (new Date(`${fecha}T12:00:00`).getDay() === 0) return 'La clínica no atiende los domingos.';
  return '';
}

// true si el objeto de errores no tiene ningún mensaje.
export const sinErrores = (errores) => Object.values(errores).every((e) => !e);
