import { useEffect } from 'react';

export function useTituloPagina(titulo) {
  useEffect(() => {
    document.title = `${titulo} | FaunaCloud`;
  }, [titulo]);
}
export default useTituloPagina;
