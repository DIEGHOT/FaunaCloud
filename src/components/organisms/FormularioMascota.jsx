import { useState } from 'react';
import CampoFormulario from '../molecules/CampoFormulario';
import CampoSelect from '../molecules/CampoSelect';
import CampoTexto from '../molecules/CampoTexto';
import Alerta from '../atoms/Alerta';
import { validarEmail, validarObligatorio, sinErrores } from '../../utils/validaciones';

const ESPECIES = ['Perro', 'Gato', 'Conejo', 'Ave', 'Roedor', 'Otro'].map((e) => ({ valor: e, texto: e }));
const VACIO = { nombre: '', especie: '', raza: '', fecha_nacimiento: '', notas: '', dueno_email: '' };

// Ficha de mascota. Para el personal pide además el correo del dueño (al crear).
export default function FormularioMascota({ inicial, pedirDueno = false, onGuardar, onCancelar, guardando, mensajeError }) {
  const [f, setF] = useState({ ...VACIO, ...(inicial || {}), fecha_nacimiento: inicial?.fecha_nacimiento?.slice(0, 10) || '' });
  const [errores, setErrores] = useState({});
  const cambiar = (e) => setF({ ...f, [e.target.name]: e.target.value });

  const enviar = (e) => {
    e.preventDefault();
    const er = {
      nombre: validarObligatorio(f.nombre, 'El nombre'),
      especie: validarObligatorio(f.especie, 'La especie'),
      dueno_email: pedirDueno ? validarEmail(f.dueno_email) : ''
    };
    setErrores(er);
    if (sinErrores(er)) onGuardar(f);
  };

  return (
    <form onSubmit={enviar} noValidate className="card card-body shadow-sm border-0 mb-4">
      <h2 className="h5">{inicial?.id ? 'Editar ficha' : 'Nueva mascota'}</h2>
      <Alerta>{mensajeError}</Alerta>
      {pedirDueno && <CampoFormulario etiqueta="Correo del dueño" tipo="email" nombre="dueno_email" valor={f.dueno_email} onChange={cambiar} error={errores.dueno_email} />}
      <div className="row">
        <div className="col-md-6"><CampoFormulario etiqueta="Nombre" nombre="nombre" valor={f.nombre} onChange={cambiar} error={errores.nombre} /></div>
        <div className="col-md-6"><CampoSelect etiqueta="Especie" nombre="especie" valor={f.especie} onChange={cambiar} opciones={ESPECIES} error={errores.especie} /></div>
        <div className="col-md-6"><CampoFormulario etiqueta="Raza" nombre="raza" valor={f.raza || ''} onChange={cambiar} /></div>
        <div className="col-md-6"><CampoFormulario etiqueta="Fecha de nacimiento" tipo="date" nombre="fecha_nacimiento" valor={f.fecha_nacimiento} onChange={cambiar} /></div>
      </div>
      <CampoTexto etiqueta="Notas (alergias, comportamiento…)" nombre="notas" valor={f.notas || ''} onChange={cambiar} filas={2} />
      <div className="d-flex gap-2">
        <button type="submit" className="btn btn-success" disabled={guardando}>{guardando ? 'Guardando…' : 'Guardar'}</button>
        <button type="button" className="btn btn-outline-secondary" onClick={onCancelar}>Cancelar</button>
      </div>
    </form>
  );
}
