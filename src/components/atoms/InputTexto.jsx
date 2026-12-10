function InputTexto({ tipo = 'text', placeholder, valor, onChange, nombre, requerido = false, invalido = false, deshabilitado = false, min, max }) {
  return (
    <input
      id={nombre}
      type={tipo}
      name={nombre}
      className={`form-control ${invalido ? 'is-invalid' : ''}`}
      placeholder={placeholder}
      value={valor}
      onChange={onChange}
      required={requerido}
      disabled={deshabilitado}
      min={min}
      max={max}
    />
  );
}

export default InputTexto;
