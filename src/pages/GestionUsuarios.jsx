import React, { useState, useEffect } from 'react';
import {
  obtenerUsuarios,
  crearUsuario,
  actualizarUsuario,
  eliminarUsuarioApi
} from '../services/usuarioService';

function GestionUsuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [mensaje, setMensaje] = useState('');
  const [tipoMensaje, setTipoMensaje] = useState('info');
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [usuarioEditandoId, setUsuarioEditandoId] = useState(null);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rol, setRol] = useState('cliente');

  const mostrarAlerta = (texto, tipo = 'info') => {
    setMensaje(texto);
    setTipoMensaje(tipo);
  };

  // 1. LEER (GET /api/v1/usuarios)
  const cargarUsuarios = async () => {
    try {
      const lista = await obtenerUsuarios();
      setUsuarios(lista);
    } catch (error) {
      mostrarAlerta(error.message, 'danger');
    }
  };

  useEffect(() => {
    cargarUsuarios();
  }, []);

  const abrirCrear = () => {
    setUsuarioEditandoId(null);
    setEmail('');
    setPassword('');
    setRol('cliente');
    setMostrarFormulario(true);
  };

  const abrirEditar = (user) => {
    setUsuarioEditandoId(user.id);
    setEmail(user.email || '');
    setPassword('');
    setRol(user.rol || 'cliente');
    setMostrarFormulario(true);
  };

  const cerrarFormulario = () => {
    setMostrarFormulario(false);
    setUsuarioEditandoId(null);
    setEmail('');
    setPassword('');
    setRol('cliente');
  };

  // 2. CREAR (POST /api/v1/usuarios) y 3. EDITAR (PUT /api/v1/usuarios/:id)
  const guardarUsuario = async (e) => {
    e.preventDefault();
    const esEdicion = usuarioEditandoId !== null;

    const bodyData = { email, rol };
    if (password.trim() !== '') {
      bodyData.password = password;
    }

    try {
      if (esEdicion) {
        await actualizarUsuario(usuarioEditandoId, bodyData);
        mostrarAlerta('Usuario actualizado con éxito.', 'success');
      } else {
        await crearUsuario(bodyData);
        mostrarAlerta('Usuario creado con éxito.', 'success');
      }
      cerrarFormulario();
      cargarUsuarios();
    } catch (error) {
      mostrarAlerta(error.message, 'danger');
    }
  };

  // 4. ELIMINAR (DELETE /api/v1/usuarios/:id)
  const eliminarUsuario = async (id) => {
    const confirmar = window.confirm('¿Estás seguro de eliminar este usuario?');
    if (!confirmar) return;

    try {
      await eliminarUsuarioApi(id);
      mostrarAlerta('Usuario eliminado con éxito.', 'success');
      cargarUsuarios();
    } catch (error) {
      mostrarAlerta(error.message, 'danger');
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="text-dark mb-4">Gestión de Usuarios (Admin)</h2>

      {mensaje && (
        <div className={`alert alert-${tipoMensaje} alert-dismissible fade show`} role="alert">
          {mensaje}
          <button type="button" className="btn-close" onClick={() => setMensaje('')}></button>
        </div>
      )}

      {!mostrarFormulario && (
        <button className="btn btn-primary mb-3" onClick={abrirCrear}>
          Crear Nuevo Usuario
        </button>
      )}

      {mostrarFormulario && (
        <div className="card mb-4 shadow-sm">
          <div className="card-header bg-dark text-white fw-bold">
            {usuarioEditandoId ? `Editar Usuario #${usuarioEditandoId}` : 'Crear Nuevo Usuario'}
          </div>
          <div className="card-body">
            <form onSubmit={guardarUsuario}>
              <div className="row g-3">
                <div className="col-md-4">
                  <label className="form-label fw-semibold">Correo electrónico</label>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="usuario@faunacloud.cl"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="col-md-4">
                  <label className="form-label fw-semibold">
                    Contraseña {usuarioEditandoId && <small className="text-muted">(opcional)</small>}
                  </label>
                  <input
                    type="password"
                    className="form-control"
                    placeholder={usuarioEditandoId ? 'Dejar vacío para no cambiar' : '••••••••'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required={!usuarioEditandoId}
                  />
                </div>

                <div className="col-md-4">
                  <label className="form-label fw-semibold">Rol</label>
                  <select
                    className="form-select"
                    value={rol}
                    onChange={(e) => setRol(e.target.value)}
                  >
                    <option value="cliente">cliente</option>
                    <option value="admin">admin</option>
                  </select>
                </div>
              </div>

              <div className="mt-3 d-flex gap-2">
                <button type="submit" className="btn btn-success">
                  {usuarioEditandoId ? 'Guardar Cambios' : 'Crear Usuario'}
                </button>
                <button type="button" className="btn btn-secondary" onClick={cerrarFormulario}>
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <table className="table table-bordered table-striped">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Email</th>
            <th>Rol</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {usuarios.length > 0 ? (
            usuarios.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.email}</td>
                <td>{user.rol}</td>
                <td>
                  <button
                    className="btn btn-warning btn-sm me-2"
                    onClick={() => abrirEditar(user)}
                  >
                    Editar
                  </button>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => eliminarUsuario(user.id)}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" className="text-center text-muted">
                No hay usuarios para mostrar.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default GestionUsuarios;
