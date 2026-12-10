// Lectura del JWT guardado en el navegador. La verificación real la hace SIEMPRE el backend.
export const TOKEN_KEY = 'token';

export const obtenerUsuarioActual = () => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (!token) return null;
  try {
    const partes = token.replace(/^"|"$/g, '').split('.');
    if (partes.length !== 3) throw new Error('token mal formado');
    const payload = JSON.parse(atob(partes[1].replace(/-/g, '+').replace(/_/g, '/')));
    if (!payload.exp || payload.exp < Date.now() / 1000) throw new Error('token expirado');
    return payload;
  } catch {
    localStorage.removeItem(TOKEN_KEY);
    return null;
  }
};

export const segundosRestantes = () => {
  const u = obtenerUsuarioActual();
  return u ? Math.floor(u.exp - Date.now() / 1000) : 0;
};

export const esAdmin = () => obtenerUsuarioActual()?.rol === 'admin';
export const esPersonal = () => ['admin', 'recepcionista'].includes(obtenerUsuarioActual()?.rol);
