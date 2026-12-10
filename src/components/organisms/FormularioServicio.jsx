import { useState } from 'react';
import CampoFormulario from '../molecules/CampoFormulario';
import CampoSelect from '../molecules/CampoSelect';
import CampoTexto from '../molecules/CampoTexto';
import Alerta from '../atoms/Alerta';
import { validarObligatorio, validarPrecio, sinErrores } from '../../utils/validaciones';

const VACIO = { nombre: '', descripcion: '', precio: '', duracion_minutos: 30, categoria_id: '', disponible: true, destacado: false };

// Formulario reutilizable para crear y editar servicios.
export default function FormularioServicio({ inicial, categorias = [], onGuardar, onCancelar, guardando, mensajeError }) {
  const [f, setF] = useState({ ...VACIO, ...(inicial || {}), categoria_id: inicial?.categoria_id ?? '' });
  const [errores, setErrores] = useState({});
  const cambiar = (e) => {
    const { name, type, checked, value } = e.target;
    setF({ ...f, [name]: type === 'checkbox' ? checked : value });
  };

  const enviar = (e) => {
    e.preventDefault();
    const er = {
      nombre: validarObligatorio(f.nombre, 'El nombre'),
      precio: validarPrecio(f.precio),
      duracion_minutos: Number(f.duracion_minutos) > 0 ? '' : 'La duración debe ser mayor a 0.'
    };
    setErrores(er);
    if (sinErrores(er)) onGuardar(f);
  };

  return (
    <form onSubmit={enviar} noValidate className="card card-body shadow-sm border-0">
      <Alerta>{mensajeError}</Alerta>
      <CampoFormulario etiqueta="Nombre" nombre="nombre" valor={f.nombre} onChange={cambiar} error={errores.nombre} />
      <CampoTexto etiqueta="Descripción" nombre="descripcion" valor={f.descripcion} onChange={cambiar} />
      <div className="row">
        <div className="col-md-6"><CampoFormulario etiqueta="Precio (CLP)" tipo="number" nombre="precio" valor={f.precio} onChange={cambiar} error={errores.precio} min="1" /></div>
        <div className="col-md-6"><CampoFormulario etiqueta="Duración (minutos)" tipo="number" nombre="duracion_minutos" valor={f.duracion_minutos} onChange={cambiar} error={errores.duracion_minutos} min="1" /></div>
      </div>
      <CampoSelect etiqueta="Categoría" nombre="categoria_id" valor={f.categoria_id} onChange={cambiar} placeholder="Sin categoría"
        opciones={categorias.map((c) => ({ valor: c.id, texto: c.nombre }))} />
      <div className="form-check mb-2">
        <input id="disponible" name="disponible" type="checkbox" className="form-check-input" checked={f.disponible} onChange={cambiar} />
        <label htmlFor="disponible" className="form-check-label">Disponible para reservar</label>
      </div>
      <div className="form-check mb-3">
        <input id="destacado" name="destacado" type="checkbox" className="form-check-input" checked={f.destacado} onChange={cambiar} />
        <label htmlFor="destacado" className="form-check-label">Destacado en el catálogo</label>
      </div>
      <div className="d-flex gap-2">
        <button type="submit" className="btn btn-success" disabled={guardando}>{guardando ? 'Guardando…' : 'Guardar'}</button>
        <button type="button" className="btn btn-outline-secondary" onClick={onCancelar}>Cancelar</button>
      </div>
    </form>
  );
}
