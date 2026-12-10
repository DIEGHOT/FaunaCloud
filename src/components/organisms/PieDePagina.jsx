import { Link } from 'react-router-dom';
import { CLINICA } from '../../data/clinica';

export default function PieDePagina() {
  return (
    <footer className="bg-dark text-light py-4 mt-5">
      <div className="container">
        <div className="row g-3">
          <div className="col-md-4">
            <h2 className="h6 text-info">🐾 {CLINICA.nombre}</h2>
            <p className="small mb-0">Atención veterinaria integral en Rancagua.</p>
          </div>
          <div className="col-md-4 small">
            <div>📍 {CLINICA.direccion}</div>
            <div>📞 {CLINICA.telefono}</div>
            <div>✉️ {CLINICA.email}</div>
          </div>
          <div className="col-md-4 small">
            <div>🕘 {CLINICA.horario}</div>
            <div className="mt-2 d-flex gap-3">
              <Link to="/nosotros" className="text-light">Nosotros</Link>
              <Link to="/blog" className="text-light">Blog</Link>
              <Link to="/contacto" className="text-light">Contacto</Link>
            </div>
          </div>
        </div>
        <hr className="border-secondary" />
        <div className="small text-secondary text-center">© 2026 FaunaCloud · Proyecto académico DSY1104</div>
      </div>
    </footer>
  );
}
