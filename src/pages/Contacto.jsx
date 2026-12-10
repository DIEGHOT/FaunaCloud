import { useState } from 'react';
import useTituloPagina from '../hooks/useTituloPagina';
import PaginaLayout from '../components/templates/PaginaLayout';
import CampoFormulario from '../components/molecules/CampoFormulario';
import CampoTexto from '../components/molecules/CampoTexto';
import Alerta from '../components/atoms/Alerta';
import MapaClinica from '../components/organisms/MapaClinica';
import { validarEmail, validarObligatorio, validarMensaje, validarTelefono, sinErrores } from '../utils/validaciones';

export default function Contacto() {
  useTituloPagina('Contacto');
  const [f, setF] = useState({ nombre: '', email: '', telefono: '', mensaje: '' });
  const [errores, setErrores] = useState({});
  const [enviado, setEnviado] = useState(false);
  const cambiar = (e) => { setEnviado(false); setF({ ...f, [e.target.name]: e.target.value }); };

  const enviar = (e) => {
    e.preventDefault();
    const er = {
      nombre: validarObligatorio(f.nombre, 'El nombre'),
      email: validarEmail(f.email),
      telefono: validarTelefono(f.telefono),
      mensaje: validarMensaje(f.mensaje)
    };
    setErrores(er);
    if (sinErrores(er)) { setEnviado(true); setF({ nombre: '', email: '', telefono: '', mensaje: '' }); }
  };

  return (
    <main>
      <PaginaLayout titulo="Contacto" subtitulo="Escríbenos y te responderemos a la brevedad.">
        <div className="row g-4">
          <div className="col-lg-6">
            <form onSubmit={enviar} noValidate className="card card-body border-0 shadow-sm">
              <Alerta tipo="success">{enviado && 'Gracias por escribirnos. Hemos recibido tu mensaje.'}</Alerta>
              <CampoFormulario etiqueta="Nombre" nombre="nombre" valor={f.nombre} onChange={cambiar} error={errores.nombre} />
              <CampoFormulario etiqueta="Correo electrónico" tipo="email" nombre="email" valor={f.email} onChange={cambiar} error={errores.email} />
              <CampoFormulario etiqueta="Teléfono (opcional)" tipo="tel" nombre="telefono" valor={f.telefono} onChange={cambiar} error={errores.telefono} />
              <CampoTexto etiqueta="Mensaje" nombre="mensaje" valor={f.mensaje} onChange={cambiar} error={errores.mensaje} filas={4} />
              <button type="submit" className="btn btn-primary">Enviar mensaje</button>
            </form>
          </div>
          <div className="col-lg-6"><MapaClinica /></div>
        </div>
      </PaginaLayout>
    </main>
  );
}
