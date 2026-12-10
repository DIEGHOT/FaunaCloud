import { useState } from 'react';
import { Link } from 'react-router-dom';
import useTituloPagina from '../hooks/useTituloPagina';
import { useCarga } from '../hooks/useCarga';
import { obtenerCitas, cancelarCita, aceptarCita } from '../services/citaService';
import PaginaLayout from '../components/templates/PaginaLayout';
import InsigniaEstado from '../components/atoms/InsigniaEstado';
import Alerta from '../components/atoms/Alerta';
import Cargando from '../components/atoms/Cargando';
import AvisosVacunas from '../components/organisms/AvisosVacunas';
import { formatearFecha } from '../utils/formato';

export default function MisCitas() {
  useTituloPagina('Mis citas');
  const { datos, cargando, error, recargar } = useCarga(() => obtenerCitas());
  const [msg, setMsg] = useState({ tipo: 'success', texto: '' });

  const ejecutar = async (fn, id, texto, confirmar) => {
    if (confirmar && !window.confirm(confirmar)) return;
    try { await fn(id); setMsg({ tipo: 'success', texto }); recargar(); }
    catch (e) { setMsg({ tipo: 'danger', texto: e.message }); }
  };

  return (
    <main>
      <PaginaLayout titulo="Mis citas" subtitulo="Historial y estado de tus reservas."
        acciones={<Link to="/citas/nueva" className="btn btn-success">+ Solicitar cita</Link>}>
        <AvisosVacunas />
        <Alerta tipo={msg.tipo} onCerrar={() => setMsg({ ...msg, texto: '' })}>{msg.texto}</Alerta>
        {cargando && <Cargando />}
        <Alerta>{error}</Alerta>
        {datos && datos.length === 0 && <p className="text-muted">Aún no tienes citas. ¡Reserva la primera!</p>}
        <div className="row g-3">
          {(datos || []).map((c) => (
            <div className="col-md-6" key={c.id}>
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-start">
                    <h2 className="h5 mb-1">{c.servicio_nombre}</h2><InsigniaEstado estado={c.estado} />
                  </div>
                  <p className="mb-1">🐾 {c.mascota_nombre} · 📅 {formatearFecha(c.fecha)} a las {c.hora}</p>
                  <p className="small text-muted mb-1">Código: {c.codigo}</p>
                  {c.estado === 'reagendada' && <p className="small text-info mb-1">La clínica propone este nuevo horario. {c.nota_recepcion}</p>}
                </div>
                <div className="card-footer bg-white border-0 d-flex flex-wrap gap-2">
                  <Link to={`/citas/${c.id}`} className="btn btn-sm btn-outline-primary">Comprobante</Link>
                  {c.estado === 'reagendada' && <button className="btn btn-sm btn-success" onClick={() => ejecutar(aceptarCita, c.id, 'Nuevo horario aceptado.')}>Aceptar horario</button>}
                  {['pendiente', 'confirmada', 'reagendada'].includes(c.estado) && (
                    <button className="btn btn-sm btn-outline-danger" onClick={() => ejecutar(cancelarCita, c.id, 'Cita cancelada.', '¿Cancelar esta cita?')}>Cancelar</button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </PaginaLayout>
    </main>
  );
}
