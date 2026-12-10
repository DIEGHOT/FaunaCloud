function Cargando({ texto = 'Cargando…' }) {
  return (
    <div className="text-center py-5 text-muted" role="status">
      <div className="spinner-border spinner-border-sm me-2" aria-hidden="true" />
      {texto}
    </div>
  );
}

export default Cargando;
