import { useState } from 'react';
import { Link } from 'react-router-dom';
import useTituloPagina from '../hooks/useTituloPagina';
import { useCarga } from '../hooks/useCarga';
import { obtenerCitas, confirmarCita, cancelarCita, reagendarCita, obtenerDisponibilidad } from '../services/citaService';
import PaginaLayout from '../components/templates/PaginaLayout';
import InsigniaEstado from '../components/atoms/InsigniaEstado';
import Alerta from '../components/atoms/Alerta';
import Cargando from '../components/atoms/Cargando';
import AvisosVacunas from '../components/organisms/AvisosVacunas';
import { formatearFecha, hoyISO, ESTADOS_CITA } from '../utils/formato';
import { validarFechaCita } from '../utils/validaciones';

function PanelReagendar({ cita, onListo, onError }) {
  const [fecha, setFecha] = useState('');
  const [hora, setHora] = useState('');
  const [nota, setNota] = useState('');
  const [horas, setHoras] = useState([]);

  const cambiarFecha = async (v) => {
    setFecha(v); setHora(''); setHoras([]);
    if (validarFechaCita(v, hoyISO())) return;
    try { setHoras((await obtenerDisponibilidad(v)).horas_libres); } catch (e) { onError(e.message); }
  };
  const proponer = async () => {
    try { await reagendarCita(cita.id, { fecha, hora, nota }); onListo('Nuevo horario propuesto al dueño.'); }
    catch (e) { onError(e.message); }
  };

  return (
    <div className="bg-light rounded p-3 mt-2">
      <div className="row g-2 align-items-end">
        <div className="col-md-3"><label className="form-label small" htmlFor={`f${cita.id}`}>Nueva fecha</label>
          <input id={`f${cita.id}`} type="date" className="form-control form-control-sm" min={hoyISO()} value={fecha} onChange={(e) => cambiarFecha(e.target.value)} /></div>
        <div className="col-md-3"><label className="form-label small" htmlFor={`h${cita.id}`}>Hora</label>
          <select id={`h${cita.id}`} className="form-select form-select-sm" value={hora} onChange={(e) => setHora(e.target.value)}>
            <option value="">Selecciona…</option>{horas.map((h) => <option key={h}>{h}</option>)}</select></div>
        <div className="col-md-4"><label className="form-label small" htmlFor={`n${cita.id}`}>Nota para el dueño</label>
          <input id={`n${cita.id}`} className="form-control form-control-sm" value={nota} onChange={(e) => setNota(e.target.value)} /></div>
        <div className="col-md-2"><button className="btn btn-sm btn-info w-100" disabled={!fecha || !hora} onClick={proponer}>Proponer</button></div>
      </div>
    </div>
  );
}

export default function Agenda() {
  useTituloPagina('Agenda');
  const [estado, setEstado] = useState('');
  const [fecha, setFecha] = useState('');
  const { datos, cargando, error, recargar } = useCarga(() => obtenerCitas({ ...(estado && { estado }), ...(fecha && { fecha }) }), [estado, fecha]);
  const [msg, setMsg] = useState({ tipo: 'success', texto: '' });
  const [reagendando, setReagendando] = useState(null);

  const ok = (texto) => { setMsg({ tipo: 'success', texto }); setReagendando(null); recargar(); };
  const fallo = (texto) => setMsg({ tipo: 'danger', texto });
  const ejecutar = async (fn, texto) => { try { await fn(); ok(texto); } catch (e) { fallo(e.message); } };

  return (
    <main>
      <PaginaLayout titulo="Agenda de atención" subtitulo="Confirma, reagenda y atiende las citas de la clínica.">
        <AvisosVacunas />
        <Alerta tipo={msg.tipo} onCerrar={() => setMsg({ ...msg, texto: '' })}>{msg.texto}</Alerta>
        <div className="row g-2 mb-3">
          <div className="col-sm-4"><label className="form-label small" htmlFor="flt-estado">Estado</label>
            <select id="flt-estado" className="form-select" value={estado} onChange={(e) => setEstado(e.target.value)}>
              <option value="">Todos</option>{Object.entries(ESTADOS_CITA).map(([k, v]) => <option key={k} value={k}>{v.texto}</option>)}</select></div>
          <div className="col-sm-4"><label className="form-label small" htmlFor="flt-fecha">Fecha</label>
            <input id="flt-fecha" type="date" className="form-control" value={fecha} onChange={(e) => setFecha(e.target.value)} /></div>
          <div className="col-sm-4 d-flex align-items-end"><button className="btn btn-outline-secondary" onClick={() => { setEstado(''); setFecha(''); }}>Limpiar filtros</button></div>
        </div>

        {cargando && <Cargando />}
        <Alerta>{error}</Alerta>
        {datos && datos.length === 0 && <p className="text-muted">No hay citas con esos filtros.</p>}
        {datos && datos.length > 0 && (
          <div className="table-responsive">
            <table className="table table-hover align-middle bg-white shadow-sm">
              <thead><tr><th>Fecha</th><th>Hora</th><th>Paciente</th><th>Dueño</th><th>Servicio</th><th>Estado</th><th>Acciones</th></tr></thead>
              <tbody>
                {datos.map((c) => (
                  <tr key={c.id}>
                    <td>{formatearFecha(c.fecha)}</td><td>{c.hora}</td>
                    <td>{c.mascota_id ? <Link to={`/mascotas/${c.mascota_id}/historial`}>{c.mascota_nombre}</Link> : c.mascota_nombre}</td>
                    <td className="small">{c.cliente_nombre || c.cliente_email}</td><td>{c.servicio_nombre}</td>
                    <td><InsigniaEstado estado={c.estado} /></td>
                    <td>
                      <div className="d-flex flex-wrap gap-1">
                        <Link to={`/citas/${c.id}`} className="btn btn-sm btn-outline-secondary">Ficha</Link>
                        {['pendiente', 'reagendada'].includes(c.estado) && <button className="btn btn-sm btn-success" onClick={() => ejecutar(() => confirmarCita(c.id), 'Cita confirmada.')}>Confirmar</button>}
                        {['pendiente', 'confirmada', 'reagendada'].includes(c.estado) && (
                          <>
                            <button className="btn btn-sm btn-info" onClick={() => setReagendando(reagendando === c.id ? null : c.id)}>Reagendar</button>
                            <button className="btn btn-sm btn-outline-danger" onClick={() => window.confirm('¿Cancelar esta cita?') && ejecutar(() => cancelarCita(c.id), 'Cita cancelada.')}>Cancelar</button>
                          </>
                        )}
                        {c.estado === 'confirmada' && c.mascota_id && <Link to={`/mascotas/${c.mascota_id}/historial?cita=${c.id}`} className="btn btn-sm btn-primary">Atender</Link>}
                      </div>
                      {reagendando === c.id && <PanelReagendar cita={c} onListo={ok} onError={fallo} />}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </PaginaLayout>
    </main>
  );
}
