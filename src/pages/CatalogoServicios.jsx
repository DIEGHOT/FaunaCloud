import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import useTituloPagina from '../hooks/useTituloPagina';
import { useCarga } from '../hooks/useCarga';
import { useServicios } from '../context/ServiciosContext';
import { useAuth } from '../context/AuthContext';
import { obtenerCategorias } from '../services/categoriaService';
import ListaServicios from '../components/organisms/ListaServicios';
import PaginaLayout from '../components/templates/PaginaLayout';

export default function CatalogoServicios() {
  useTituloPagina('Servicios');
  const { servicios } = useServicios();
  const { esAdmin } = useAuth();
  const { datos: categorias } = useCarga(obtenerCategorias);
  const [q, setQ] = useState('');
  const [categoria, setCategoria] = useState('');
  const [soloDestacados, setSoloDestacados] = useState(false);

  const filtrados = useMemo(() => servicios.filter((s) =>
    (!q || `${s.nombre} ${s.descripcion}`.toLowerCase().includes(q.toLowerCase())) &&
    (!categoria || String(s.categoria_id) === categoria) &&
    (!soloDestacados || s.destacado)), [servicios, q, categoria, soloDestacados]);

  return (
    <main>
      <PaginaLayout
        titulo="Catálogo de servicios"
        subtitulo="Atención médica integral para la salud de tu mascota en Rancagua."
        acciones={esAdmin && <Link to="/crear-servicio" className="btn btn-success fw-semibold">+ Crear servicio</Link>}
      >
        <div className="row g-2 mb-4">
          <div className="col-md-5">
            <input type="search" className="form-control" placeholder="Buscar servicio…" aria-label="Buscar servicio" value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
          <div className="col-md-4">
            <select className="form-select" aria-label="Filtrar por categoría" value={categoria} onChange={(e) => setCategoria(e.target.value)}>
              <option value="">Todas las categorías</option>
              {(categorias || []).map((c) => <option key={c.id} value={c.id}>{c.nombre} ({c.total_servicios})</option>)}
            </select>
          </div>
          <div className="col-md-3 d-flex align-items-center">
            <div className="form-check">
              <input id="solo-dest" type="checkbox" className="form-check-input" checked={soloDestacados} onChange={(e) => setSoloDestacados(e.target.checked)} />
              <label htmlFor="solo-dest" className="form-check-label">Solo destacados</label>
            </div>
          </div>
        </div>
        <ListaServicios servicios={filtrados} />
      </PaginaLayout>
    </main>
  );
}
