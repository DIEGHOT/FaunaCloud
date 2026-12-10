import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import AuthLayout from '../components/templates/AuthLayout';
import FormularioLogin from '../components/organisms/FormularioLogin';
import { iniciarSesion } from '../services/authService';
import { useAuth } from '../context/AuthContext';
import useTituloPagina from '../hooks/useTituloPagina';

function Login() {
  useTituloPagina('Iniciar sesión');
  const navigate = useNavigate();
  const location = useLocation();
  const { iniciar } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [mensajeError, setMensajeError] = useState('');

  const handleLogin = async (datos) => {
    setIsLoading(true);
    setMensajeError('');
    try {
      const { token, usuario } = await iniciarSesion(datos);
      iniciar(token);
      const esPersonal = ['admin', 'recepcionista'].includes(usuario?.rol);
      navigate(location.state?.desde || (esPersonal ? '/agenda' : '/'), { replace: true });
    } catch (error) {
      setMensajeError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main>
      <AuthLayout>
        <FormularioLogin onLoginSubmit={handleLogin} isLoading={isLoading} mensajeError={mensajeError} />
      </AuthLayout>
    </main>
  );
}

export default Login;
