import { useState } from 'react';
import { Link } from 'react-router-dom';
import useTituloPagina from '../hooks/useTituloPagina';
import { useCarga } from '../hooks/useCarga';
import { useAuth } from '../context/AuthContext';
import { obtenerResumen, obtenerCriticos, obtenerReporteAtenciones, obtenerPacientesNuevos } from '../services/reporteService';
import PaginaLayout from '../components/templates/PaginaLayout';
import TarjetaEstadistica from '../components/molecules/TarjetaEstadistica';
import InsigniaEstado from '../components/atoms/InsigniaEstado';
import Alerta from '../components/atoms/Alerta';
import Cargando from '../components/atoms/Cargando';
import { formatearFecha, hoyISO } from '../utils/formato';

const haceDias = (n) => { const d = new Date(); d.setDate(d.getDate() - n); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };

export default function PanelAdmin() {
  useTituloPagina('Panel');
  const { esAdmin } = useAuth();
  const [desde, setDesde] = useState(haceDias(30));
  const [hasta, setHasta] = useState(hoyISO());
  const rangoValido = desde && hasta && desde <= hasta;

  const resumen = useCarga(obtenerResumen);
  const criticos = useCarga(obtenerCriticos);
  const atenciones = useCarga(() => (rangoValido ? obtenerReporteAtenciones(desde, hasta) : Promise.resolve(null)), [desde, hasta]);
  const nuevos = useCarga(() => (rangoValido ? obtenerPacientesNuevos(desde, hasta) : Promise.resolve(null)), [desde, hasta]);
  const r = resumen.datos; const cr = criticos.datos; const at = atenciones.datos; const nu = nuevos.datos;
  const maxDia = at ? Math.max(1, ...at.por_dia.map((d) => d.total)) : 1;

  return (
    <main>
      <PaginaLayout titulo="Panel de administración" subtitulo="Resumen operativo, ítems críticos y reportes."
        acciones={esAdmin && <><Link to="/usuarios" className="btn btn-outline-dark">Usuarios</Link><Link to="/categorias" className="btn btn-outline-dark">Categorías</Link><Link to="/catalogo" className="btn btn-outline-dark">Servicios</Link></>}>
        {resumen.cargando && <Cargando />}
        <Alerta>{resumen.error}</Alerta>
        {r && (
          <div className="row g-3 mb-4">
            <div className="col-6 col-lg-2"><TarjetaEstadistica titulo="Citas hoy" valor={r.citas_hoy} /></div>
            <div className="col-6 col-lg-2"><TarjetaEstadistica titulo="Pendientes" valor={r.citas_pendientes} color="warning" /></div>
            <div className="col-6 col-lg-2"><TarjetaEstadistica titulo="Mascotas" valor={r.mascotas_registradas} color="success" /></div>
            <div className="col-6 col-lg-2"><TarjetaEstadistica titulo="Pacientes nuevos (mes)" valor={r.pacientes_nuevos_mes} color="info" /></div>
            <div className="col-6 col-lg-2"><TarjetaEstadistica titulo="Usuarios activos" valor={r.usuarios_activos} color="secondary" /></div>
            <div className="col-6 col-lg-2"><TarjetaEstadistica titulo="Vacunas por vencer" valor={r.vacunas_por_vencer} color="danger" /></div>
          </div>
        )}

        <h2 className="h4">⚠️ Ítems críticos</h2>
        {criticos.cargando && <Cargando />}
        <Alerta>{criticos.error}</Alerta>
        {cr && (
          <div className="row g-3 mb-4">
            <div className="col-lg-4"><div className="card border-0 shadow-sm h-100"><div className="card-body">
              <h3 className="h6">Disponibilidad de atención (próximos 7 días)</h3>
              {cr.dias_criticos.length === 0 ? <p className="text-success small mb-0">Hay buena disponibilidad.</p> : (
                <ul className="small mb-0">{cr.dias_criticos.map((d) => <li key={d.fecha}>{formatearFecha(d.fecha)}: <b className={d.horas_libres === 0 ? 'text-danger' : 'text-warning'}>{d.horas_libres}</b> de {d.horas_totales} horas libres</li>)}</ul>)}
            </div></div></div>
            <div className="col-lg-4"><div className="card border-0 shadow-sm h-100"><div className="card-body">
              <h3 className="h6">Servicios no disponibles</h3>
              {cr.servicios_no_disponibles.length === 0 ? <p className="text-success small mb-0">Todos los servicios están disponibles.</p> : (
                <ul className="small mb-0">{cr.servicios_no_disponibles.map((s) => <li key={s.id}>{s.nombre}</li>)}</ul>)}
            </div></div></div>
            <div className="col-lg-4"><div className="card border-0 shadow-sm h-100"><div className="card-body">
              <h3 className="h6">Vacunas</h3>
              <p className="small mb-0"><b className="text-danger">{cr.vacunas.vencidas}</b> vencidas · <b className="text-warning">{cr.vacunas.por_vencer}</b> por vencer en 30 días</p>
            </div></div></div>
          </div>
        )}

        <h2 className="h4">📊 Reportes por período</h2>
        <div className="row g-2 mb-3">
          <div className="col-sm-3"><label className="form-label small" htmlFor="rp-desde">Desde</label><input id="rp-desde" type="date" className="form-control" value={desde} onChange={(e) => setDesde(e.target.value)} /></div>
          <div className="col-sm-3"><label className="form-label small" htmlFor="rp-hasta">Hasta</label><input id="rp-hasta" type="date" className="form-control" value={hasta} onChange={(e) => setHasta(e.target.value)} /></div>
        </div>
        {!rangoValido && <Alerta tipo="warning">La fecha "desde" no puede ser posterior a "hasta".</Alerta>}
        <Alerta>{atenciones.error || nuevos.error}</Alerta>
        {at && (
          <div className="row g-3">
            <div className="col-lg-4"><div className="card border-0 shadow-sm h-100"><div className="card-body">
              <h3 className="h6">Atenciones por estado</h3>
              <p className="small text-muted">Total: {at.total} · Atendidas: {at.atendidas}</p>
              <table className="table table-sm mb-0"><tbody>{at.por_estado.map((e) => <tr key={e.estado}><td><InsigniaEstado estado={e.estado} /></td><td className="text-end">{e.total}</td></tr>)}</tbody></table>
              {at.por_estado.length === 0 && <p className="small text-muted mb-0">Sin datos en el período.</p>}
            </div></div></div>
            <div className="col-lg-4"><div className="card border-0 shadow-sm h-100"><div className="card-body">
              <h3 className="h6">Citas por día</h3>
              {at.por_dia.map((d) => (
                <div key={d.fecha} className="d-flex align-items-center gap-2 small mb-1">
                  <span style={{ width: 90 }}>{formatearFecha(d.fecha)}</span>
                  <div className="barra-dia" style={{ width: `${(d.total / maxDia) * 100}%` }} role="img" aria-label={`${d.total} citas`} /><b>{d.total}</b>
                </div>
              ))}
              {at.por_dia.length === 0 && <p className="small text-muted mb-0">Sin datos en el período.</p>}
            </div></div></div>
            <div className="col-lg-4"><div className="card border-0 shadow-sm h-100"><div className="card-body">
              <h3 className="h6">Servicios más solicitados</h3>
              <table className="table table-sm mb-0"><tbody>{at.por_servicio.map((s) => <tr key={s.servicio}><td>{s.servicio}</td><td className="text-end">{s.total}</td></tr>)}</tbody></table>
              {at.por_servicio.length === 0 && <p className="small text-muted mb-0">Sin datos en el período.</p>}
            </div></div></div>
            <div className="col-12"><div className="card border-0 shadow-sm"><div className="card-body">
              <h3 className="h6">Pacientes nuevos en el período: {nu ? nu.total : '…'}</h3>
              {nu && nu.total > 0 && (
                <div className="table-responsive"><table className="table table-sm mb-0">
                  <thead><tr><th>Registro</th><th>Paciente</th><th>Especie</th><th>Dueño</th></tr></thead>
                  <tbody>{nu.pacientes.map((p) => <tr key={p.id}><td>{formatearFecha(p.creado_en)}</td><td>{p.nombre}</td><td>{p.especie}</td><td>{p.dueno_email}</td></tr>)}</tbody>
                </table></div>
              )}
            </div></div></div>
          </div>
        )}
      </PaginaLayout>
    </main>
  );
}
