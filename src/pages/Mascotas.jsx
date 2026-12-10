import { useState } from 'react';
import { Link } from 'react-router-dom';
import useTituloPagina from '../hooks/useTituloPagina';
import { useCarga } from '../hooks/useCarga';
import { useAuth } from '../context/AuthContext';
import { obtenerMascotas, crearMascota, actualizarMascota, eliminarMascota } from '../services/mascotaService';
import PaginaLayout from '../components/templates/PaginaLayout';
import FormularioMascota from '../components/organisms/FormularioMascota';
import AvisosVacunas from '../components/organisms/AvisosVacunas';
import Alerta from '../components/atoms/Alerta';
import Cargando from '../components/atoms/Cargando';
import { formatearFecha } from '../utils/formato';

// Dueño: "Mis mascotas". Personal: "Pacientes" (todas las fichas).
export default function Mascotas() {
  const { esPersonal } = useAuth();
  useTituloPagina(esPersonal ? 'Pacientes' : 'Mis mascotas');
  const { datos, cargando, error, recargar } = useCarga(obtenerMascotas);
  const [editando, setEditando] = useState(null); // null | {} (nueva) | mascota
  const [guardando, setGuardando] = useState(false);
  const [msg, setMsg] = useState({ tipo: 'success', texto: '' });
  const [errorForm, setErrorForm] = useState('');

  const guardar = async (f) => {
    setGuardando(true); setErrorForm('');
    try {
      if (editando.id) await actualizarMascota(editando.id, f); else await crearMascota(f);
      setMsg({ tipo: 'success', texto: editando.id ? 'Ficha actualizada.' : 'Mascota registrada.' });
      setEditando(null);
      recargar();
    } catch (e) {
      setErrorForm(e.message);
    } finally {
      setGuardando(false);
    }
  };

  const borrar = async (m) => {
    if (!window.confirm(`¿Eliminar la ficha de ${m.nombre}? Se perderá su historial.`)) return;
    try { await eliminarMascota(m.id); setMsg({ tipo: 'success', texto: 'Mascota eliminada.' }); recargar(); }
    catch (e) { setMsg({ tipo: 'danger', texto: e.message }); }
  };

  return (
    <main>
      <PaginaLayout
        titulo={esPersonal ? 'Pacientes' : 'Mis mascotas'}
        subtitulo={esPersonal ? 'Fichas de todos los pacientes.' : 'Registra a tus mascotas para poder reservar citas.'}
        acciones={!editando && <button className="btn btn-success" onClick={() => setEditando({})}>+ Nueva mascota</button>}
      >
        <AvisosVacunas />
        <Alerta tipo={msg.tipo} onCerrar={() => setMsg({ ...msg, texto: '' })}>{msg.texto}</Alerta>
        {editando && (
          <FormularioMascota key={editando.id || 'nueva'} inicial={editando.id ? editando : null} pedirDueno={esPersonal && !editando.id}
            onGuardar={guardar} onCancelar={() => { setEditando(null); setErrorForm(''); }} guardando={guardando} mensajeError={errorForm} />
        )}
        {cargando && <Cargando />}
        <Alerta>{error}</Alerta>
        {datos && datos.length === 0 && <p className="text-muted">Aún no hay mascotas registradas.</p>}
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          {(datos || []).map((m) => (
            <div className="col" key={m.id}>
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body">
                  <h2 className="h5">🐾 {m.nombre}</h2>
                  <p className="mb-1 text-muted">{m.especie}{m.raza ? ` · ${m.raza}` : ''}</p>
                  {m.fecha_nacimiento && <p className="mb-1 small">Nació el {formatearFecha(m.fecha_nacimiento)}</p>}
                  {esPersonal && <p className="mb-1 small">Dueño: {m.dueno_nombre || m.dueno_email}</p>}
                  {m.notas && <p className="small fst-italic">{m.notas}</p>}
                </div>
                <div className="card-footer bg-white border-0 d-flex flex-wrap gap-2">
                  <Link to={`/mascotas/${m.id}/historial`} className="btn btn-sm btn-outline-primary">Historial</Link>
                  <button className="btn btn-sm btn-outline-secondary" onClick={() => setEditando(m)}>Editar</button>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => borrar(m)}>Eliminar</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </PaginaLayout>
    </main>
  );
}
