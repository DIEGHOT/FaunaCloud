import { useEffect, useState, useCallback } from 'react';

// Ejecuta una función asíncrona al montar (y cuando cambian las dependencias).
// Devuelve { datos, cargando, error, recargar } para mostrar spinners y errores en pantalla.
export function useCarga(fn, deps = []) {
  const [estado, setEstado] = useState({ datos: null, cargando: true, error: '' });
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let activo = true;
    setEstado((e) => ({ ...e, cargando: true, error: '' }));
    fn()
      .then((datos) => activo && setEstado({ datos, cargando: false, error: '' }))
      .catch((err) => activo && setEstado({ datos: null, cargando: false, error: err.message }));
    return () => { activo = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [version, ...deps]);

  const recargar = useCallback(() => setVersion((v) => v + 1), []);
  return { ...estado, recargar };
}
