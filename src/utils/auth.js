export const obtenerUsuarioActual = () => {
  const token = localStorage.getItem('token');
  if (!token) return null;

  try {
    const tokenLimpio = token.replace(/^"|"$/g, '');
    const partes = tokenLimpio.split('.');
    if (partes.length !== 3) {
      localStorage.removeItem('token');
      return null;
    }

    const payloadBase64 = partes[1];
    const payloadJson = atob(payloadBase64.replace(/-/g, '+').replace(/_/g, '/'));
    const payload = JSON.parse(payloadJson);

    // Comprobar que el token tenga fecha de expiración y no haya vencido
    const ahoraEnSegundos = Date.now() / 1000;
    if (!payload.exp || payload.exp < ahoraEnSegundos) {
      localStorage.removeItem('token');
      return null;
    }

    return payload;
  } catch (error) {
    console.error('Error al decodificar el token:', error);
    localStorage.removeItem('token');
    return null;
  }
};

export const esAdmin = () => {
  const usuario = obtenerUsuarioActual();
  return usuario?.rol === 'admin';
};
