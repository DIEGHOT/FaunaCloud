import { Link } from 'react-router-dom';
import useTituloPagina from '../hooks/useTituloPagina';
import { useServicios } from '../context/ServiciosContext';
import { useAuth } from '../context/AuthContext';
import TarjetaServicio from '../components/molecules/TarjetaServicio';
import { CLINICA } from '../data/clinica';

export default function Inicio() {
  useTituloPagina('Inicio');
  const { servicios } = useServicios();
  const { usuario, esPersonal } = useAuth();
  const destacados = servicios.filter((s) => s.destacado).slice(0, 3);

  return (
    <main>
      <section className="bg-dark text-light py-5">
        <div className="container py-4">
          <span className="badge bg-info text-dark mb-3">Rancagua</span>
          <h1 className="display-5 fw-bold">Bienvenido a {CLINICA.nombre}</h1>
          <p className="lead col-lg-7">Reserva la atención de tu mascota en línea, revisa su historial clínico y recibe avisos antes de que venza una vacuna.</p>
          <div className="d-flex flex-wrap gap-2">
            <Link to={usuario ? (esPersonal ? '/agenda' : '/citas/nueva') : '/login'} className="btn btn-info btn-lg fw-semibold">
              {esPersonal ? 'Ir a la agenda' : 'Reservar una cita'}
            </Link>
            <Link to="/catalogo" className="btn btn-outline-light btn-lg">Ver servicios</Link>
          </div>
        </div>
      </section>

      <section className="container py-5">
        <h2 className="h3 fw-bold mb-4">Servicios destacados</h2>
        <div className="row row-cols-1 row-cols-md-3 g-4">
          {destacados.map((s) => <div className="col" key={s.id}><TarjetaServicio servicio={s} /></div>)}
        </div>
        {destacados.length === 0 && <p className="text-muted">Pronto publicaremos nuestros servicios destacados.</p>}
      </section>

      <section className="container pb-3">
        <div className="row g-4 text-center">
          {[['📅', 'Reserva en línea', 'Elige servicio, mascota, fecha y hora disponibles.'],
            ['📋', 'Historial clínico', 'Diagnósticos, tratamientos y vacunas de tu mascota.'],
            ['🔔', 'Avisos de vacunas', 'Te avisamos antes de que venza cada vacuna.']].map(([i, t, d]) => (
            <div className="col-md-4" key={t}>
              <div className="fs-1">{i}</div><h3 className="h5">{t}</h3><p className="text-muted">{d}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
