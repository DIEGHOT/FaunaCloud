import { useState } from 'react';
import { Link } from 'react-router-dom';
import { validarEmail, validarClave } from '../../utils/validaciones.js';

export default function FormularioLogin({ onLoginSubmit, isLoading, mensajeError }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errores, setErrores] = useState({});

  const manejarIngreso = (e) => {
    e.preventDefault();
    const errorEmail = validarEmail(email);
    const errorClave = validarClave(password);
    if (errorEmail || errorClave) {
      setErrores({ email: errorEmail, clave: errorClave });
      return;
    }
    setErrores({});
    onLoginSubmit({ email, password });
  };

  return (
    <form onSubmit={manejarIngreso} noValidate className="p-4 border rounded shadow-sm bg-white mx-auto" style={{ maxWidth: '400px' }}>
      <h1 className="h3 mb-4 text-center fw-bold text-primary">Iniciar sesión</h1>

      {mensajeError && <div className="alert alert-danger text-center" role="alert">{mensajeError}</div>}

      <div className="mb-3">
        <label htmlFor="login-email" className="form-label">Correo electrónico</label>
        <input id="login-email" type="email" className={`form-control ${errores.email ? 'is-invalid' : ''}`}
          value={email} onChange={(e) => setEmail(e.target.value)} disabled={isLoading} autoComplete="username" />
        {errores.email && <div className="invalid-feedback">{errores.email}</div>}
      </div>

      <div className="mb-4">
        <label htmlFor="login-clave" className="form-label">Contraseña</label>
        <input id="login-clave" type="password" className={`form-control ${errores.clave ? 'is-invalid' : ''}`}
          value={password} onChange={(e) => setPassword(e.target.value)} disabled={isLoading} autoComplete="current-password" />
        {errores.clave && <div className="invalid-feedback">{errores.clave}</div>}
      </div>

      <button type="submit" className="btn btn-primary w-100 fw-bold" disabled={isLoading}>
        {isLoading ? 'Comprobando...' : 'Ingresar a FaunaCloud'}
      </button>
      <p className="text-center small mt-3 mb-0">¿No tienes cuenta? <Link to="/registro">Regístrate</Link></p>
    </form>
  );
}
