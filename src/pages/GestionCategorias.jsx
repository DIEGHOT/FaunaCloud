import { useState } from 'react';
import useTituloPagina from '../hooks/useTituloPagina';
import { useCarga } from '../hooks/useCarga';
import { useServicios } from '../context/ServiciosContext';
import { obtenerCategorias, crearCategoria, actualizarCategoria, eliminarCategoria } from '../services/categoriaService';
import PaginaLayout from '../components/templates/PaginaLayout';
import CampoFormulario from '../components/molecules/CampoFormulario';
import Alerta from '../components/atoms/Alerta';
import Cargando from '../components/atoms/Cargando';
import { validarObligatorio } from '../utils/validaciones';

export default function GestionCategorias() {
  useTituloPagina('Categorías');
  const { recargarServicios } = useServicios();
  const { datos, cargando, error, recargar } = useCarga(obtenerCategorias);
  const [f, setF] = useState({ id: null, nombre: '', descripcion: '' });
  const [errorNombre, setErrorNombre] = useState('');
  const [msg, setMsg] = useState({ tipo: 'success', texto: '' });

  const limpiar = () => { setF({ id: null, nombre: '', descripcion: '' }); setErrorNombre(''); };
  const guardar = async (e) => {
    e.preventDefault();
    const er = validarObligatorio(f.nombre, 'El nombre');
    setErrorNombre(er);
    if (er) return;
    try {
      const datosCat = { nombre: f.nombre.trim(), descripcion: f.descripcion.trim() };
      if (f.id) await actualizarCategoria(f.id, datosCat); else await crearCategoria(datosCat);
      setMsg({ tipo: 'success', texto: f.id ? 'Categoría actualizada.' : 'Categoría creada.' });
      limpiar(); recargar(); recargarServicios();
    } catch (err) { setMsg({ tipo: 'danger', texto: err.message }); }
  };
  const borrar = async (c) => {
    if (!window.confirm(`¿Eliminar la categoría "${c.nombre}"? Sus servicios quedarán sin categoría.`)) return;
    try { await eliminarCategoria(c.id); setMsg({ tipo: 'success', texto: 'Categoría eliminada.' }); recargar(); recargarServicios(); }
    catch (err) { setMsg({ tipo: 'danger', texto: err.message }); }
  };

  return (
    <main>
      <PaginaLayout titulo="Categorías" subtitulo="Organiza los servicios del catálogo.">
        <Alerta tipo={msg.tipo} onCerrar={() => setMsg({ ...msg, texto: '' })}>{msg.texto}</Alerta>
        <div className="row g-4">
          <div className="col-lg-4">
            <form onSubmit={guardar} noValidate className="card card-body border-0 shadow-sm">
              <h2 className="h5">{f.id ? 'Editar categoría' : 'Nueva categoría'}</h2>
              <CampoFormulario etiqueta="Nombre" nombre="nombre" valor={f.nombre} onChange={(e) => setF({ ...f, nombre: e.target.value })} error={errorNombre} />
              <CampoFormulario etiqueta="Descripción" nombre="descripcion" valor={f.descripcion} onChange={(e) => setF({ ...f, descripcion: e.target.value })} />
              <div className="d-flex gap-2">
                <button type="submit" className="btn btn-success">Guardar</button>
                {f.id && <button type="button" className="btn btn-outline-secondary" onClick={limpiar}>Cancelar</button>}
              </div>
            </form>
          </div>
          <div className="col-lg-8">
            {cargando && <Cargando />}
            <Alerta>{error}</Alerta>
            {datos && (
              <div className="table-responsive"><table className="table bg-white shadow-sm align-middle">
                <thead><tr><th>Nombre</th><th>Descripción</th><th>Servicios</th><th /></tr></thead>
                <tbody>{datos.map((c) => (
                  <tr key={c.id}><td className="fw-semibold">{c.nombre}</td><td className="small text-muted">{c.descripcion}</td><td>{c.total_servicios}</td>
                    <td className="text-end text-nowrap">
                      <button className="btn btn-sm btn-outline-warning me-1" onClick={() => setF({ id: c.id, nombre: c.nombre, descripcion: c.descripcion })}>Editar</button>
                      <button className="btn btn-sm btn-outline-danger" onClick={() => borrar(c)}>Eliminar</button></td></tr>
                ))}</tbody>
              </table></div>
            )}
          </div>
        </div>
      </PaginaLayout>
    </main>
  );
}
