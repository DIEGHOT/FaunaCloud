import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import useTituloPagina from '../hooks/useTituloPagina';
import { useCarga } from '../hooks/useCarga';
import { useServicios } from '../context/ServiciosContext';
import { obtenerMascotas } from '../services/mascotaService';
import { obtenerDisponibilidad, agendarCita } from '../services/citaService';
import PaginaLayout from '../components/templates/PaginaLayout';
import CampoSelect from '../components/molecules/CampoSelect';
import CampoFormulario from '../components/molecules/CampoFormulario';
import CampoTexto from '../components/molecules/CampoTexto';
import Alerta from '../components/atoms/Alerta';
import Cargando from '../components/atoms/Cargando';
import { hoyISO, formatearPrecio } from '../utils/formato';
import { validarObligatorio, validarFechaCita, sinErrores } from '../utils/validaciones';

export default function SolicitarCita() {
  useTituloPagina('Solicitar cita');
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const { servicios } = useServicios();
  const { datos: mascotas, cargando } = useCarga(obtenerMascotas);
  const [f, setF] = useState({ servicio_id: params.get('servicio') || '', mascota_id: '', motivo: '', fecha: '', hora: '' });
  const [errores, setErrores] = useState({});
  const [disp, setDisp] = useState(null);
  const [cargandoHoras, setCargandoHoras] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState('');
  const cambiar = (e) => setF({ ...f, [e.target.name]: e.target.value });

  const cargarHoras = async (fecha) => {
    setDisp(null);
    if (validarFechaCita(fecha, hoyISO())) return;
    setCargandoHoras(true);
    try { setDisp(await obtenerDisponibilidad(fecha)); }
    catch (e) { setError(e.message); }
    finally { setCargandoHoras(false); }
  };

  const cambiarFecha = (e) => {
    setF({ ...f, fecha: e.target.value, hora: '' });
    setError('');
    cargarHoras(e.target.value);
  };

  const enviar = async (e) => {
    e.preventDefault();
    const er = {
      servicio_id: validarObligatorio(f.servicio_id, 'El servicio'),
      mascota_id: validarObligatorio(f.mascota_id, 'La mascota'),
      motivo: validarObligatorio(f.motivo, 'El motivo'),
      fecha: validarFechaCita(f.fecha, hoyISO()),
      hora: f.hora ? '' : 'Selecciona una hora disponible.'
    };
    setErrores(er);
    if (!sinErrores(er)) return;
    setEnviando(true); setError('');
    try {
      const { cita } = await agendarCita(f);
      navigate(`/citas/${cita.id}`, { state: { nueva: true } });
    } catch (err) {
      setError(err.message);          // p. ej. 409: horario ocupado
      setF((p) => ({ ...p, hora: '' }));
      cargarHoras(f.fecha);           // refresca las horas libres
    } finally {
      setEnviando(false);
    }
  };

  if (cargando) return <main><Cargando /></main>;
  const servicioSel = servicios.find((s) => String(s.id) === String(f.servicio_id));

  return (
    <main>
      <PaginaLayout titulo="Solicitar cita" subtitulo="Elige el servicio, tu mascota y un horario disponible." ancho="col-lg-7">
        {mascotas && mascotas.length === 0 ? (
          <Alerta tipo="warning">Primero debes registrar una mascota. <Link to="/mascotas">Ir a mis mascotas</Link></Alerta>
        ) : (
          <form onSubmit={enviar} noValidate className="card card-body border-0 shadow-sm">
            <Alerta>{error}</Alerta>
            <CampoSelect etiqueta="Servicio" nombre="servicio_id" valor={f.servicio_id} onChange={cambiar} error={errores.servicio_id}
              opciones={servicios.filter((s) => s.disponible).map((s) => ({ valor: s.id, texto: `${s.nombre} · ${formatearPrecio(s.precio)}` }))} />
            {servicioSel && <p className="small text-muted mt-n2">Duración estimada: {servicioSel.duracion_minutos} min.</p>}
            <CampoSelect etiqueta="Mascota" nombre="mascota_id" valor={f.mascota_id} onChange={cambiar} error={errores.mascota_id}
              opciones={(mascotas || []).map((m) => ({ valor: m.id, texto: `${m.nombre} (${m.especie})${m.dueno_email ? ' · ' + m.dueno_email : ''}` }))} />
            <CampoTexto etiqueta="Motivo de la consulta" nombre="motivo" valor={f.motivo} onChange={cambiar} error={errores.motivo} filas={2} />
            <CampoFormulario etiqueta="Fecha" tipo="date" nombre="fecha" valor={f.fecha} onChange={cambiarFecha} error={errores.fecha} min={hoyISO()} />

            <div className="mb-3">
              <div className="form-label fw-bold small text-secondary">Hora</div>
              {cargandoHoras && <Cargando texto="Consultando horarios…" />}
              {!cargandoHoras && !disp && <p className="small text-muted mb-0">Selecciona una fecha para ver las horas libres.</p>}
              {disp && disp.cerrado && <p className="text-danger small mb-0">La clínica no atiende ese día.</p>}
              {disp && !disp.cerrado && (
                <div className="d-flex flex-wrap gap-2">
                  {disp.horas_libres.map((h) => (
                    <button type="button" key={h} className={`btn hora-btn ${f.hora === h ? 'btn-primary' : 'btn-outline-primary'}`} onClick={() => setF({ ...f, hora: h })}>{h}</button>
                  ))}
                  {disp.horas_libres.length === 0 && <span className="text-danger small">No quedan horas libres ese día.</span>}
                </div>
              )}
              {errores.hora && <div className="invalid-feedback d-block">{errores.hora}</div>}
            </div>

            <button type="submit" className="btn btn-success btn-lg" disabled={enviando}>{enviando ? 'Enviando…' : 'Confirmar solicitud'}</button>
          </form>
        )}
      </PaginaLayout>
    </main>
  );
}
