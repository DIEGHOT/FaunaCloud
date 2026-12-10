import { Link } from 'react-router-dom';
import useTituloPagina from '../hooks/useTituloPagina';
import PaginaLayout from '../components/templates/PaginaLayout';
import { ENTRADAS_BLOG } from '../data/blog';
import { formatearFecha } from '../utils/formato';

export default function Blog() {
  useTituloPagina('Blog');
  return (
    <main>
      <PaginaLayout titulo="Blog" subtitulo="Consejos de salud y cuidado para tu mascota.">
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          {ENTRADAS_BLOG.map((e) => (
            <div className="col" key={e.id}>
              <article className="card h-100 border-0 shadow-sm">
                <div className="card-body d-flex flex-column">
                  <small className="text-muted">{formatearFecha(e.fecha)}</small>
                  <h2 className="h5 mt-1">{e.titulo}</h2>
                  <p className="text-muted flex-grow-1">{e.resumen}</p>
                  <Link to={`/blog/${e.id}`} className="btn btn-outline-primary btn-sm align-self-start">Leer más</Link>
                </div>
              </article>
            </div>
          ))}
        </div>
      </PaginaLayout>
    </main>
  );
}
