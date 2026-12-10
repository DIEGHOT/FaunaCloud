import { Link } from 'react-router-dom';
import useTituloPagina from '../hooks/useTituloPagina';

export default function NoEncontrada() {
  useTituloPagina('Página no encontrada');
  return (
    <main className="container py-5 text-center">
      <h1 className="display-4 fw-bold">404</h1>
      <p className="lead">La página que buscas no existe.</p>
      <Link to="/" className="btn btn-primary">Volver al inicio</Link>
    </main>
  );
}
