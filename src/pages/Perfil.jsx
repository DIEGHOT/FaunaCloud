import { useState } from 'react';
import useTituloPagina from '../hooks/useTituloPagina';
import { useCarga } from '../hooks/useCarga';
import PaginaLayout from '../components/templates/PaginaLayout';
import CampoFormulario from '../components/molecules/CampoFormulario';
import Alerta from '../components/atoms/Alerta';
import Cargando from '../components/atoms/Cargando';
import { obtenerPerfil, actualizarPerfil } from '../services/usuarioService';
import { validarObligatorio, validarTelefono, validarClave, sinErrores } from '../utils/validaciones';

function FormularioPerfil({ perfil }) {
  const [f, setF] = useState({ nombre: perfil.nombre || '', telefono: perfil.telefono || '', password: '' });
  const [errores, setErrores] = useState({});
  const [msg, setMsg] = useState({ tipo: 'success', texto: '' });
  const [guardando, setGuardando] = useState(false);
  const cambiar = (e) => setF({ ...f, [e.target.name]: e.target.value });

  const guardar = async (e) => {
    e.preventDefault();
    const er = { nombre: validarObligatorio(f.nombre, 'El nombre'), telefono: validarTelefono(f.telefono), password: f.password ? validarClave(f.password) : '' };
    setErrores(er);
    if (!sinErrores(er)) return;
    setGuardando(true);
    try {
      const datos = { nombre: f.nombre.trim(), telefono: f.telefono.trim() };
      if (f.password) datos.password = f.password;
      await actualizarPerfil(datos);
      setF({ ...f, password: '' });
      setMsg({ tipo: 'success', texto: 'Perfil actualizado correctamente.' });
    } catch (err) {
      setMsg({ tipo: 'danger', texto: err.message });
    } finally {
      setGuardando(false);
    }
  };

  return (
    <form onSubmit={guardar} noValidate className="card card-body border-0 shadow-sm">
      <Alerta tipo={msg.tipo}>{msg.texto}</Alerta>
      <CampoFormulario etiqueta="Correo (no editable)" nombre="email" valor={perfil.email} onChange={() => {}} deshabilitado />
      <div className="mb-3"><span className="small text-muted">Rol: </span><span className="badge text-bg-secondary">{perfil.rol}</span></div>
      <CampoFormulario etiqueta="Nombre" nombre="nombre" valor={f.nombre} onChange={cambiar} error={errores.nombre} />
      <CampoFormulario etiqueta="Teléfono" tipo="tel" nombre="telefono" valor={f.telefono} onChange={cambiar} error={errores.telefono} />
      <CampoFormulario etiqueta="Nueva contraseña (déjala vacía para no cambiarla)" tipo="password" nombre="password" valor={f.password} onChange={cambiar} error={errores.password} />
      <button type="submit" className="btn btn-primary align-self-start" disabled={guardando}>{guardando ? 'Guardando…' : 'Guardar cambios'}</button>
    </form>
  );
}

export default function Perfil() {
  useTituloPagina('Mi perfil');
  const { datos, cargando, error } = useCarga(obtenerPerfil);
  return (
    <main>
      <PaginaLayout titulo="Mi perfil" subtitulo="Actualiza tus datos personales." ancho="col-lg-6">
        {cargando && <Cargando />}
        <Alerta>{error}</Alerta>
        {datos && <FormularioPerfil perfil={datos} />}
      </PaginaLayout>
    </main>
  );
}
