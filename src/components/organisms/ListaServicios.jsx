import { useState } from 'react';
import { useServicios } from '../../context/ServiciosContext.jsx';
import { eliminarServicio } from '../../services/servicioService.js';
import TarjetaServicio from '../molecules/TarjetaServicio.jsx';
import Alerta from '../atoms/Alerta.jsx';
import Cargando from '../atoms/Cargando.jsx';

// Muestra el catálogo ya filtrado (los filtros los aplica la página).
export default function ListaServicios({ servicios: filtrados }) {
  const { servicios, cargando, error, recargarServicios } = useServicios();
  const [mensaje, setMensaje] = useState({ tipo: 'success', texto: '' });
  const lista = filtrados ?? servicios;

  const handleEliminar = async (id) => {
    try {
      await eliminarServicio(id);
      await recargarServicios();
      setMensaje({ tipo: 'success', texto: 'Servicio eliminado con éxito.' });
    } catch (e) {
      setMensaje({ tipo: 'danger', texto: e.message });
    }
  };

  if (cargando) return <Cargando texto="Cargando servicios…" />;
  if (error) return <Alerta>{error}</Alerta>;

  return (
    <>
      <Alerta tipo={mensaje.tipo} onCerrar={() => setMensaje({ ...mensaje, texto: '' })}>{mensaje.texto}</Alerta>
      {lista.length === 0 ? (
        <p className="text-center mt-5 text-muted">No hay servicios que coincidan con la búsqueda.</p>
      ) : (
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 row-cols-xl-4 g-4">
          {lista.map((s) => (
            <div className="col" key={s.id}><TarjetaServicio servicio={s} onEliminar={handleEliminar} /></div>
          ))}
        </div>
      )}
    </>
  );
}
