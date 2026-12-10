import { useParams, useNavigate, Link } from 'react-router-dom';
import useTituloPagina from '../hooks/useTituloPagina';
import { useCarga } from '../hooks/useCarga';
import { useAuth } from '../context/AuthContext';
import { obtenerServicio } from '../services/servicioService';
import Cargando from '../components/atoms/Cargando';
import { formatearPrecio } from '../utils/formato';

export default function DetalleServicio() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { usuario } = useAuth();
  const { datos: s, cargando, error } = useCarga(() => obtenerServicio(id), [id]);
  useTituloPagina(s ? s.nombre : 'Detalle del servicio');

  if (cargando) return <main><Cargando /></main>;
  if (error || !s) {
    return (
      <main className="container py-5 text-center">
        <h1 className="h3 text-danger">Servicio no encontrado</h1>
        <p>No existe un servicio con el código "{id}".</p>
        <button className="btn btn-primary mt-3" onClick={() => navigate('/catalogo')}>Volver al catálogo</button>
      </main>
    );
  }

  return (
    <main className="container py-5">
      <div className="card shadow border-0 mx-auto" style={{ maxWidth: '640px' }}>
        <div className="card-body p-4 p-md-5">
          <div className="d-flex flex-wrap gap-2 mb-3">
            <span className="badge bg-info text-dark fs-6">⏱ {s.duracion_minutos} min</span>
            {s.categoria_nombre && <span className="badge text-bg-light border fs-6">{s.categoria_nombre}</span>}
            <span className={`badge fs-6 text-bg-${s.disponible ? 'success' : 'danger'}`}>{s.disponible ? 'Disponible' : 'No disponible'}</span>
          </div>
          <h1 className="h2 fw-bold mb-3">{s.nombre}</h1>
          <div className="bg-light p-3 rounded mb-4">
            <h2 className="h5 fw-semibold">Descripción del servicio</h2>
            <p className="mb-0">{s.descripcion || 'Sin descripción.'}</p>
          </div>
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
            <p className="text-success fw-bold fs-3 mb-0">{formatearPrecio(s.precio)}</p>
            <div className="d-flex gap-2">
              <button className="btn btn-outline-secondary" onClick={() => navigate(-1)}>Volver</button>
              {s.disponible && (usuario
                ? <Link className="btn btn-primary" to={`/citas/nueva?servicio=${s.id}`}>Solicitar cita</Link>
                : <Link className="btn btn-primary" to="/login" state={{ desde: `/citas/nueva?servicio=${s.id}` }}>Inicia sesión para reservar</Link>)}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
