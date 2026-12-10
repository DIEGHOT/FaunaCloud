import Etiqueta from '../atoms/Etiqueta';

// opciones: [{ valor, texto }]
function CampoSelect({ etiqueta, nombre, valor, onChange, opciones, error, placeholder = 'Selecciona…', deshabilitado }) {
  return (
    <div className="mb-3">
      <Etiqueta texto={etiqueta} htmlFor={nombre} />
      <select id={nombre} name={nombre} className={`form-select ${error ? 'is-invalid' : ''}`} value={valor} onChange={onChange} disabled={deshabilitado}>
        <option value="">{placeholder}</option>
        {opciones.map((o) => <option key={o.valor} value={o.valor}>{o.texto}</option>)}
      </select>
      {error && <div className="invalid-feedback d-block">{error}</div>}
    </div>
  );
}

export default CampoSelect;
