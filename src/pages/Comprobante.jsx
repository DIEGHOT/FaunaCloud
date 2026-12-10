import { Link, useLocation, useParams } from 'react-router-dom';
import useTituloPagina from '../hooks/useTituloPagina';
import { useCarga } from '../hooks/useCarga';
import { obtenerCita } from '../services/citaService';
import { useAuth } from '../context/AuthContext';
import PaginaLayout from '../components/templates/PaginaLayout';
import InsigniaEstado from '../components/atoms/InsigniaEstado';
import Alerta from '../components/atoms/Alerta';
import Cargando from '../components/atoms/Cargando';
import { formatearFecha, formatearPrecio } from '../utils/formato';
import { CLINICA } from '../data/clinica';

// Comprobante de la cita: se puede volver a consultar y/o imprimir en cualquier momento.
export default function Comprobante() {
  const { id } = useParams();
  const { state } = useLocation();
  const { esPersonal } = useAuth();
  useTituloPagina('Comprobante de cita');
  const { datos: c, cargando, error } = useCarga(() => obtenerCita(id), [id]);

  return (
    <main>
      <PaginaLayout titulo="Comprobante de cita" ancho="comprobante">
        {state?.nueva && <Alerta tipo="success">¡Solicitud registrada! Tu cita quedó pendiente de confirmación por la clínica.</Alerta>}
        {cargando && <Cargando />}
        <Alerta>{error}</Alerta>
        {c && (
          <div className="card shadow-sm border-0">
            <div className="card-header bg-dark text-light d-flex justify-content-between">
              <strong>{CLINICA.nombre}</strong><span>{c.codigo}</span>
            </div>
            <div className="card-body">
              <dl className="row mb-0">
                <dt className="col-sm-4">Estado</dt><dd className="col-sm-8"><InsigniaEstado estado={c.estado} /></dd>
                <dt className="col-sm-4">Servicio</dt><dd className="col-sm-8">{c.servicio_nombre} ({c.duracion_minutos} min)</dd>
                <dt className="col-sm-4">Mascota</dt><dd className="col-sm-8">{c.mascota_nombre}{c.mascota_especie ? ` · ${c.mascota_especie}` : ''}</dd>
                <dt className="col-sm-4">Dueño</dt><dd className="col-sm-8">{c.cliente_nombre || c.cliente_email}</dd>
                <dt className="col-sm-4">Fecha y hora</dt><dd className="col-sm-8">{formatearFecha(c.fecha)} a las {c.hora}</dd>
                <dt className="col-sm-4">Motivo</dt><dd className="col-sm-8">{c.motivo}</dd>
                <dt className="col-sm-4">Valor</dt><dd className="col-sm-8">{formatearPrecio(c.precio)}</dd>
                <dt className="col-sm-4">Solicitada el</dt><dd className="col-sm-8">{formatearFecha(c.creado_en)}</dd>
                {c.nota_recepcion && (<><dt className="col-sm-4">Nota de recepción</dt><dd className="col-sm-8">{c.nota_recepcion}</dd></>)}
              </dl>
            </div>
            <div className="card-footer bg-white d-flex flex-wrap gap-2 no-imprimir">
              <button className="btn btn-outline-secondary" onClick={() => window.print()}>🖨️ Imprimir</button>
              <Link to={esPersonal ? '/agenda' : '/mis-citas'} className="btn btn-primary">{esPersonal ? 'Volver a la agenda' : 'Ver mis citas'}</Link>
            </div>
          </div>
        )}
      </PaginaLayout>
    </main>
  );
}
