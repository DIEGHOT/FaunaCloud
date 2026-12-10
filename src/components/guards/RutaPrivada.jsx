import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

// Ruta protegida: exige sesión y, opcionalmente, uno de los roles indicados.
// (El backend vuelve a validar cada petición: esto solo mejora la experiencia.)
export default function RutaPrivada({ roles, children }) {
  const { usuario } = useAuth();
  const location = useLocation();

  if (!usuario) return <Navigate to="/login" replace state={{ desde: location.pathname + location.search }} />;
  if (roles && !roles.includes(usuario.rol)) return <Navigate to="/" replace />;
  return children;
}
