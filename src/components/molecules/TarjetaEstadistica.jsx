function TarjetaEstadistica({ titulo, valor, color = 'primary' }) {
  return (
    <div className="card border-0 shadow-sm h-100">
      <div className="card-body text-center">
        <div className={`display-6 fw-bold text-${color}`}>{valor}</div>
        <div className="text-muted small">{titulo}</div>
      </div>
    </div>
  );
}

export default TarjetaEstadistica;
