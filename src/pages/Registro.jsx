import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthLayout from '../components/templates/AuthLayout';
import FormularioRegistro from '../components/organisms/FormularioRegistro';
import { registrarse, iniciarSesion } from '../services/authService';
import { useAuth } from '../context/AuthContext';
import useTituloPagina from '../hooks/useTituloPagina';

export default function Registro() {
  useTituloPagina('Crear cuenta');
  const navigate = useNavigate();
  const { iniciar } = useAuth();
  const [cargando, setCargando] = useState(false);
  const [mensajeError, setMensajeError] = useState('');

  const registrar = async (datos) => {
    setCargando(true);
    setMensajeError('');
    try {
      await registrarse(datos);
      const { token } = await iniciarSesion({ email: datos.email, password: datos.password });
      iniciar(token);
      navigate('/mascotas', { replace: true });
    } catch (e) {
      setMensajeError(e.message);
    } finally {
      setCargando(false);
    }
  };

  return (
    <main>
      <AuthLayout>
        <FormularioRegistro onRegistrar={registrar} cargando={cargando} mensajeError={mensajeError} />
      </AuthLayout>
    </main>
  );
}
