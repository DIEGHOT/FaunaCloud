import { useState } from 'react';
import CampoFormulario from '../molecules/CampoFormulario';
import Alerta from '../atoms/Alerta';
import Boton from '../atoms/Boton';
import { validarEmail, validarClave, validarObligatorio, validarTelefono, sinErrores } from '../../utils/validaciones';

export default function FormularioRegistro({ onRegistrar, cargando, mensajeError }) {
  const [f, setF] = useState({ nombre: '', email: '', telefono: '', password: '', repetir: '' });
  const [errores, setErrores] = useState({});
  const cambiar = (e) => setF({ ...f, [e.target.name]: e.target.value });

  const enviar = (e) => {
    e.preventDefault();
    const er = {
      nombre: validarObligatorio(f.nombre, 'El nombre'),
      email: validarEmail(f.email),
      telefono: validarTelefono(f.telefono),
      password: validarClave(f.password),
      repetir: f.repetir !== f.password ? 'Las contraseñas no coinciden.' : ''
    };
    setErrores(er);
    if (sinErrores(er)) onRegistrar({ nombre: f.nombre.trim(), email: f.email.trim(), telefono: f.telefono.trim(), password: f.password });
  };

  return (
    <form onSubmit={enviar} noValidate className="p-4 border rounded shadow-sm bg-white mx-auto" style={{ maxWidth: '460px' }}>
      <h1 className="h3 mb-4 text-center fw-bold text-primary">Crear cuenta</h1>
      <Alerta>{mensajeError}</Alerta>
      <CampoFormulario etiqueta="Nombre completo" nombre="nombre" valor={f.nombre} onChange={cambiar} error={errores.nombre} />
      <CampoFormulario etiqueta="Correo electrónico" tipo="email" nombre="email" valor={f.email} onChange={cambiar} error={errores.email} />
      <CampoFormulario etiqueta="Teléfono (opcional)" tipo="tel" nombre="telefono" valor={f.telefono} onChange={cambiar} error={errores.telefono} />
      <CampoFormulario etiqueta="Contraseña" tipo="password" nombre="password" valor={f.password} onChange={cambiar} error={errores.password} />
      <CampoFormulario etiqueta="Repetir contraseña" tipo="password" nombre="repetir" valor={f.repetir} onChange={cambiar} error={errores.repetir} />
      <Boton tipo="submit" texto={cargando ? 'Creando cuenta…' : 'Registrarme'} deshabilitado={cargando} />
    </form>
  );
}
