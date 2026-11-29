import React from 'react';
import { Navigate } from 'react-router-dom';
import { obtenerUsuarioActual } from '../utils/auth';

function RutaAdmin({ children }) {
  const usuario = obtenerUsuarioActual();

  // Si no hay token o ya expiró, redirige al login
  if (!usuario) {
    return <Navigate to="/login" replace />;
  }

  // Si el token es válido pero no tiene rol admin, redirige al catálogo
  if (usuario.rol !== 'admin') {
    return <Navigate to="/catalogo" replace />;
  }

  return children;
}

export default RutaAdmin;
