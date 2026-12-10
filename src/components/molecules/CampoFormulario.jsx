import Etiqueta from '../atoms/Etiqueta';
import InputTexto from '../atoms/InputTexto';

function CampoFormulario({ etiqueta, tipo, placeholder, valor, onChange, nombre, requerido, error, deshabilitado, min, max }) {
  return (
    <div className="mb-3">
      <Etiqueta texto={etiqueta} htmlFor={nombre} />
      <InputTexto tipo={tipo} placeholder={placeholder} valor={valor} onChange={onChange} nombre={nombre}
        requerido={requerido} invalido={!!error} deshabilitado={deshabilitado} min={min} max={max} />
      {error && <div className="invalid-feedback d-block">{error}</div>}
    </div>
  );
}

export default CampoFormulario;
