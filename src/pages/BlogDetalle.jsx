import { Link, useParams } from 'react-router-dom';
import useTituloPagina from '../hooks/useTituloPagina';
import PaginaLayout from '../components/templates/PaginaLayout';
import { ENTRADAS_BLOG } from '../data/blog';
import { formatearFecha } from '../utils/formato';

export default function BlogDetalle() {
  const { id } = useParams();
  const entrada = ENTRADAS_BLOG.find((e) => e.id === Number(id));
  useTituloPagina(entrada ? entrada.titulo : 'Entrada no encontrada');

  if (!entrada) {
    return (
      <main><PaginaLayout titulo="Entrada no encontrada">
        <Link to="/blog" className="btn btn-primary">Volver al blog</Link>
      </PaginaLayout></main>
    );
  }
  return (
    <main>
      <PaginaLayout titulo={entrada.titulo} subtitulo={`${formatearFecha(entrada.fecha)} · ${entrada.autor}`} ancho="col-lg-8">
        <article>{entrada.contenido.map((p, i) => <p key={i}>{p}</p>)}</article>
        <Link to="/blog" className="btn btn-outline-secondary">← Volver al blog</Link>
      </PaginaLayout>
    </main>
  );
}
