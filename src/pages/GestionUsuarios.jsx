import { useState } from 'react';
import useTituloPagina from '../hooks/useTituloPagina';
import { useCarga } from '../hooks/useCarga';
import { useAuth } from '../context/AuthContext';
import { obtenerUsuarios, crearUsuario, actualizarUsuario, cambiarEstadoUsuario, eliminarUsuarioApi, obtenerCitasDeUsuario } from '../services/usuarioService';
import PaginaLayout from '../components/templates/PaginaLayout';
import CampoFormulario from '../components/molecules/CampoFormulario';
import CampoSelect from '../components/molecules/CampoSelect';
import InsigniaEstado from '../components/atoms/InsigniaEstado';
import Alerta from '../components/atoms/Alerta';
import Cargando from '../components/atoms/Cargando';
import { validarEmail, validarClave, sinErrores } from '../utils/validaciones';
import { formatearFecha } from '../utils/formato';

const ROLES = [{ valor: 'cliente', texto: 'Cliente' }, { valor: 'recepcionista', texto: 'Recepcionista' }, { valor: 'admin', texto: 'Administrador' }];

export default function GestionUsuarios() {
  useTituloPagina('Usuarios');
  const { usuario: yo } = useAuth();
  const { datos, cargando, error, recargar } = useCarga(obtenerUsuarios);
  const [form, setForm] = useState(null); // null | { id?, email, password, rol, nombre }
  const [errores, setErrores] = useState({});
  const [msg, setMsg] = useState({ tipo: 'success', texto: '' });
  const [historial, setHistorial] = useState(null); // { usuario, citas }

  const cambiar = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const abrir = (u) => { setErrores({}); setForm(u ? { id: u.id, email: u.email, nombre: u.nombre || '', rol: u.rol, password: '' } : { email: '', nombre: '', rol: 'cliente', password: '' }); };

  const guardar = async (e) => {
    e.preventDefault();
    const er = { email: validarEmail(form.email), password: form.id && !form.password ? '' : validarClave(form.password) };
    setErrores(er);
    if (!sinErrores(er)) return;
    try {
      const body = { email: form.email.trim(), nombre: form.nombre.trim(), rol: form.rol };
      if (form.password) body.password = form.password;
      if (form.id) await actualizarUsuario(form.id, body); else await crearUsuario(body);
      setMsg({ tipo: 'success', texto: form.id ? 'Usuario actualizado.' : 'Usuario creado.' });
      setForm(null); recargar();
    } catch (err) { setMsg({ tipo: 'danger', texto: err.message }); }
  };

  const ejecutar = async (fn, texto, confirmar) => {
    if (confirmar && !window.confirm(confirmar)) return;
    try { await fn(); setMsg({ tipo: 'success', texto }); recargar(); } catch (err) { setMsg({ tipo: 'danger', texto: err.message }); }
  };
  const verHistorial = async (u) => {
    try { setHistorial({ usuario: u, citas: await obtenerCitasDeUsuario(u.id) }); } catch (err) { setMsg({ tipo: 'danger', texto: err.message }); }
  };

  return (
    <main>
      <PaginaLayout titulo="Gestión de usuarios" subtitulo="Crea cuentas, asigna roles y desactiva accesos."
        acciones={!form && <button className="btn btn-success" onClick={() => abrir(null)}>+ Nuevo usuario</button>}>
        <Alerta tipo={msg.tipo} onCerrar={() => setMsg({ ...msg, texto: '' })}>{msg.texto}</Alerta>
        {form && (
          <form onSubmit={guardar} noValidate className="card card-body border-0 shadow-sm mb-4">
            <h2 className="h5">{form.id ? 'Editar usuario' : 'Nuevo usuario'}</h2>
            <div className="row">
              <div className="col-md-6"><CampoFormulario etiqueta="Correo" tipo="email" nombre="email" valor={form.email} onChange={cambiar} error={errores.email} /></div>
              <div className="col-md-6"><CampoFormulario etiqueta="Nombre" nombre="nombre" valor={form.nombre} onChange={cambiar} /></div>
              <div className="col-md-6"><CampoSelect etiqueta="Rol" nombre="rol" valor={form.rol} onChange={cambiar} opciones={ROLES} deshabilitado={form.id === yo.id} /></div>
              <div className="col-md-6"><CampoFormulario etiqueta={form.id ? 'Nueva contraseña (opcional)' : 'Contraseña'} tipo="password" nombre="password" valor={form.password} onChange={cambiar} error={errores.password} /></div>
            </div>
            <div className="d-flex gap-2"><button type="submit" className="btn btn-success">Guardar</button><button type="button" className="btn btn-outline-secondary" onClick={() => setForm(null)}>Cancelar</button></div>
          </form>
        )}
        {cargando && <Cargando />}
        <Alerta>{error}</Alerta>
        {datos && (
          <div className="table-responsive"><table className="table bg-white shadow-sm align-middle">
            <thead><tr><th>Usuario</th><th>Rol</th><th>Estado</th><th /></tr></thead>
            <tbody>{datos.map((u) => (
              <tr key={u.id} className={u.activo ? '' : 'table-secondary'}>
                <td><div className="fw-semibold">{u.email}</div><div className="small text-muted">{u.nombre}</div></td>
                <td><span className="badge text-bg-dark">{u.rol}</span></td>
                <td>{u.activo ? <span className="badge text-bg-success">Activa</span> : <span className="badge text-bg-secondary">Desactivada</span>}</td>
                <td className="text-end"><div className="d-flex flex-wrap gap-1 justify-content-end">
                  <button className="btn btn-sm btn-outline-secondary" onClick={() => verHistorial(u)}>Historial</button>
                  <button className="btn btn-sm btn-outline-warning" onClick={() => abrir(u)}>Editar</button>
                  {u.id !== yo.id && <>
                    <button className="btn btn-sm btn-outline-dark" onClick={() => ejecutar(() => cambiarEstadoUsuario(u.id, !u.activo), u.activo ? 'Cuenta desactivada.' : 'Cuenta activada.')}>{u.activo ? 'Desactivar' : 'Activar'}</button>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => ejecutar(() => eliminarUsuarioApi(u.id), 'Usuario eliminado.', `¿Eliminar a ${u.email}?`)}>Eliminar</button></>}
                </div></td>
              </tr>))}</tbody>
          </table></div>
        )}
        {historial && (
          <div className="card border-0 shadow-sm mt-4"><div className="card-body">
            <div className="d-flex justify-content-between"><h2 className="h5">Historial de citas · {historial.usuario.email}</h2><button className="btn-close" aria-label="Cerrar" onClick={() => setHistorial(null)} /></div>
            {historial.citas.length === 0 ? <p className="text-muted mb-0">Este usuario no tiene citas.</p> : (
              <ul className="list-unstyled mb-0">{historial.citas.map((c) => <li key={c.id} className="py-1">{formatearFecha(c.fecha)} {c.hora} · {c.servicio_nombre} · {c.mascota_nombre || '—'} <InsigniaEstado estado={c.estado} /></li>)}</ul>)}
          </div></div>
        )}
      </PaginaLayout>
    </main>
  );
}
