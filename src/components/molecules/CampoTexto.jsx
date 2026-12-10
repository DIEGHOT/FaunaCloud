import Etiqueta from '../atoms/Etiqueta';

// Área de texto con etiqueta y mensaje de error.
function CampoTexto({ etiqueta, nombre, valor, onChange, error, filas = 3, placeholder }) {
  return (
    <div className="mb-3">
      <Etiqueta texto={etiqueta} htmlFor={nombre} />
      <textarea id={nombre} name={nombre} rows={filas} className={`form-control ${error ? 'is-invalid' : ''}`}
        value={valor} onChange={onChange} placeholder={placeholder} />
      {error && <div className="invalid-feedback d-block">{error}</div>}
    </div>
  );
}

export default CampoTexto;
