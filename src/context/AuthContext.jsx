import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { obtenerUsuarioActual, segundosRestantes, TOKEN_KEY } from '../utils/auth';
import { renovarSesion } from '../services/authService';

const AuthContext = createContext(null);

// Patrón Provider: una única fuente de verdad para la sesión (usuario, rol, login, logout).
export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(() => obtenerUsuarioActual());

  const iniciar = useCallback((token) => {
    localStorage.setItem(TOKEN_KEY, token);
    setUsuario(obtenerUsuarioActual());
  }, []);

  const cerrar = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    setUsuario(null);
  }, []);

  // El interceptor de Axios avisa cuando el backend rechaza el token (401).
  useEffect(() => {
    window.addEventListener('auth:expirada', cerrar);
    return () => window.removeEventListener('auth:expirada', cerrar);
  }, [cerrar]);

  // Renovación: si quedan menos de 10 min de sesión, pide un token nuevo.
  useEffect(() => {
    if (!usuario) return undefined;
    const revisar = async () => {
      const restante = segundosRestantes();
      if (restante <= 0) return cerrar();
      if (restante < 600) {
        try { iniciar((await renovarSesion()).token); } catch { /* el interceptor cierra si es 401 */ }
      }
    };
    revisar();
    const id = setInterval(revisar, 60000);
    return () => clearInterval(id);
  }, [usuario?.id, cerrar, iniciar]); // eslint-disable-line react-hooks/exhaustive-deps

  const esPersonal = ['admin', 'recepcionista'].includes(usuario?.rol);
  return (
    <AuthContext.Provider value={{ usuario, iniciar, cerrar, esAdmin: usuario?.rol === 'admin', esPersonal }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth debe usarse dentro de <AuthProvider>');
  return ctx;
}
