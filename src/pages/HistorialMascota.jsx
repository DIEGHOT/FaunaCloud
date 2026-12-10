import { useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import useTituloPagina from '../hooks/useTituloPagina';
import { useCarga } from '../hooks/useCarga';
import { useAuth } from '../context/AuthContext';
import { obtenerHistorial, crearRegistroClinico, crearVacuna } from '../services/mascotaService';
import { obtenerCitas } from '../services/citaService';
import PaginaLayout from '../components/templates/PaginaLayout';
import CampoFormulario from '../components/molecules/CampoFormulario';
import CampoTexto from '../components/molecules/CampoTexto';
import Alerta from '../components/atoms/Alerta';
import Cargando from '../components/atoms/Cargando';
import { formatearFecha, hoyISO } from '../utils/formato';
import { validarObligatorio, sinErrores } from '../utils/validaciones';

function FormRegistro({ mascotaId, citas, citaInicial, onListo }) {
  const [f, setF] = useState({ cita_id: citaInicial || '', diagnostico: '', tratamiento: '', medicamentos: '', proximo_control: '' });
  const [errores, setErrores] = useState({});
  const [error, setError] = useState('');
  const cambiar = (e) => setF({ ...f, [e.target.name]: e.target.value });
  const enviar = async (e) => {
    e.preventDefault();
    const er = { diagnostico: validarObligatorio(f.diagnostico, 'El diagnóstico') };
    setErrores(er);
    if (!sinErrores(er)) return;
    try {
      await crearRegistroClinico(mascotaId, { ...f, cita_id: f.cita_id ? Number(f.cita_id) : undefined, proximo_control: f.proximo_control || undefined });
      setF({ cita_id: '', diagnostico: '', tratamiento: '', medicamentos: '', proximo_control: '' });
      onListo('Atención registrada.');
    } catch (err) { setError(err.message); }
  };
  return (
    <form onSubmit={enviar} noValidate className="card card-body border-0 shadow-sm mb-4">
      <h2 className="h5">Registrar atención</h2>
      <Alerta>{error}</Alerta>
      <div className="mb-3">
        <label className="form-label fw-bold small text-secondary" htmlFor="cita_id">Cita asociada (opcional)</label>
        <select id="cita_id" name="cita_id" className="form-select" value={f.cita_id} onChange={cambiar}>
          <option value="">Sin cita</option>
          {citas.map((c) => <option key={c.id} value={c.id}>{c.codigo} · {formatearFecha(c.fecha)} {c.hora} · {c.servicio_nombre}</option>)}
        </select>
      </div>
      <CampoTexto etiqueta="Diagnóstico" nombre="diagnostico" valor={f.diagnostico} onChange={cambiar} error={errores.diagnostico} filas={2} />
      <CampoTexto etiqueta="Tratamiento" nombre="tratamiento" valor={f.tratamiento} onChange={cambiar} filas={2} />
      <CampoFormulario etiqueta="Medicamentos" nombre="medicamentos" valor={f.medicamentos} onChange={cambiar} />
      <CampoFormulario etiqueta="Próximo control" tipo="date" nombre="proximo_control" valor={f.proximo_control} onChange={cambiar} min={hoyISO()} />
      <button type="submit" className="btn btn-primary align-self-start">Guardar atención</button>
    </form>
  );
}

function FormVacuna({ mascotaId, onListo }) {
  const [f, setF] = useState({ nombre: '', fecha_aplicacion: hoyISO(), fecha_vencimiento: '' });
  const [errores, setErrores] = useState({});
  const [error, setError] = useState('');
  const cambiar = (e) => setF({ ...f, [e.target.name]: e.target.value });
  const enviar = async (e) => {
    e.preventDefault();
    const er = {
      nombre: validarObligatorio(f.nombre, 'El nombre'),
      fecha_vencimiento: !f.fecha_vencimiento ? 'El vencimiento es obligatorio.' : f.fecha_vencimiento < f.fecha_aplicacion ? 'No puede ser anterior a la aplicación.' : ''
    };
    setErrores(er);
    if (!sinErrores(er)) return;
    try { await crearVacuna(mascotaId, f); setF({ nombre: '', fecha_aplicacion: hoyISO(), fecha_vencimiento: '' }); onListo('Vacuna registrada.'); }
    catch (err) { setError(err.message); }
  };
  return (
    <form onSubmit={enviar} noValidate className="card card-body border-0 shadow-sm mb-4">
      <h2 className="h5">Registrar vacuna</h2>
      <Alerta>{error}</Alerta>
      <CampoFormulario etiqueta="Vacuna" nombre="nombre" valor={f.nombre} onChange={cambiar} error={errores.nombre} />
      <CampoFormulario etiqueta="Fecha de aplicación" tipo="date" nombre="fecha_aplicacion" valor={f.fecha_aplicacion} onChange={cambiar} />
      <CampoFormulario etiqueta="Fecha de vencimiento" tipo="date" nombre="fecha_vencimiento" valor={f.fecha_vencimiento} onChange={cambiar} error={errores.fecha_vencimiento} />
      <button type="submit" className="btn btn-primary align-self-start">Guardar vacuna</button>
    </form>
  );
}

const estadoVacuna = (venc) => {
  const hoy = hoyISO();
  if (venc < hoy) return <span className="badge text-bg-danger">Vencida</span>;
  const limite = new Date(`${hoy}T12:00:00`); limite.setDate(limite.getDate() + 30);
  return venc <= limite.toISOString().slice(0, 10) ? <span className="badge text-bg-warning">Por vencer</span> : <span className="badge text-bg-success">Vigente</span>;
};

// Dueño: ve el historial de sus mascotas. Personal: además registra atenciones y vacunas.
export default function HistorialMascota() {
  const { id } = useParams();
  const [params] = useSearchParams();
  const { esPersonal } = useAuth();
  useTituloPagina('Historial clínico');
  const { datos, cargando, error, recargar } = useCarga(() => obtenerHistorial(id), [id]);
  const { datos: citas } = useCarga(() => (esPersonal ? obtenerCitas() : Promise.resolve([])), [esPersonal]);
  const [msg, setMsg] = useState('');
  const listo = (t) => { setMsg(t); recargar(); };
  const citasMascota = (citas || []).filter((c) => String(c.mascota_id) === String(id) && ['pendiente', 'confirmada', 'reagendada'].includes(c.estado));

  return (
    <main>
      <PaginaLayout titulo={datos ? `Historial de ${datos.mascota.nombre}` : 'Historial clínico'}
        subtitulo={datos && `${datos.mascota.especie}${datos.mascota.raza ? ' · ' + datos.mascota.raza : ''} · Dueño: ${datos.mascota.dueno_nombre || datos.mascota.dueno_email}`}
        acciones={<Link to="/mascotas" className="btn btn-outline-secondary">← Volver</Link>}>
        {cargando && <Cargando />}
        <Alerta>{error}</Alerta>
        <Alerta tipo="success" onCerrar={() => setMsg('')}>{msg}</Alerta>
        {datos && (
          <div className="row g-4">
            {esPersonal && (
              <div className="col-lg-5">
                <FormRegistro key={params.get('cita') || 'x'} mascotaId={id} citas={citasMascota} citaInicial={params.get('cita')} onListo={listo} />
                <FormVacuna mascotaId={id} onListo={listo} />
              </div>
            )}
            <div className={esPersonal ? 'col-lg-7' : 'col-12'}>
              <h2 className="h5">💉 Vacunas</h2>
              {datos.vacunas.length === 0 ? <p className="text-muted">Sin vacunas registradas.</p> : (
                <div className="table-responsive mb-4">
                  <table className="table table-sm bg-white shadow-sm align-middle">
                    <thead><tr><th>Vacuna</th><th>Aplicada</th><th>Vence</th><th>Estado</th></tr></thead>
                    <tbody>{datos.vacunas.map((v) => (
                      <tr key={v.id}><td>{v.nombre}</td><td>{formatearFecha(v.fecha_aplicacion)}</td><td>{formatearFecha(v.fecha_vencimiento)}</td><td>{estadoVacuna(v.fecha_vencimiento)}</td></tr>
                    ))}</tbody>
                  </table>
                </div>
              )}
              <h2 className="h5">📋 Atenciones</h2>
              {datos.registros.length === 0 ? <p className="text-muted">Sin atenciones registradas.</p> : datos.registros.map((r) => (
                <div className="card border-0 shadow-sm mb-3" key={r.id}>
                  <div className="card-body">
                    <div className="d-flex justify-content-between"><strong>{formatearFecha(r.fecha)}</strong><span className="small text-muted">{r.profesional_nombre || r.profesional_email}</span></div>
                    <p className="mb-1"><b>Diagnóstico:</b> {r.diagnostico}</p>
                    {r.tratamiento && <p className="mb-1"><b>Tratamiento:</b> {r.tratamiento}</p>}
                    {r.medicamentos && <p className="mb-1"><b>Medicamentos:</b> {r.medicamentos}</p>}
                    {r.proximo_control && <p className="mb-0"><b>Próximo control:</b> {formatearFecha(r.proximo_control)}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </PaginaLayout>
    </main>
  );
}
