import { createContext, useState, useContext, useEffect, useCallback } from 'react';
import { obtenerServicios } from '../services/servicioService';

const ServiciosContext = createContext();

export function ServiciosProvider({ children }) {
  const [servicios, setServicios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  const recargarServicios = useCallback(async () => {
    setCargando(true);
    setError('');
    try {
      setServicios(await obtenerServicios());
    } catch (e) {
      setError(e.message);
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => { recargarServicios(); }, [recargarServicios]);

  return (
    <ServiciosContext.Provider value={{ servicios, setServicios, cargando, error, recargarServicios }}>
      {children}
    </ServiciosContext.Provider>
  );
}

export function useServicios() {
  return useContext(ServiciosContext);
}
