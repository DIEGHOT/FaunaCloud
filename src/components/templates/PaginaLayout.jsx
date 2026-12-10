// Plantilla estándar de páginas internas: contenedor + título + subtítulo + acciones.
function PaginaLayout({ titulo, subtitulo, acciones, ancho = '', children }) {
  return (
    <div className={`container py-4 ${ancho}`}>
      <div className="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-4">
        <div>
          <h1 className="h2 fw-bold mb-1">{titulo}</h1>
          {subtitulo && <p className="text-muted mb-0">{subtitulo}</p>}
        </div>
        {acciones && <div className="d-flex flex-wrap gap-2 no-imprimir">{acciones}</div>}
      </div>
      {children}
    </div>
  );
}

export default PaginaLayout;
