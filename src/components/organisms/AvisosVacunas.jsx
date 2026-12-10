import { Link } from 'react-router-dom';
import { obtenerVacunasPorVencer } from '../../services/mascotaService';
import { useCarga } from '../../hooks/useCarga';
import { formatearFecha } from '../../utils/formato';

// Avisos de vacunas vencidas o por vencer (dueño: las suyas; personal: todas).
export default function AvisosVacunas() {
  const { datos } = useCarga(() => obtenerVacunasPorVencer(30));
  if (!datos || datos.length === 0) return null;
  return (
    <div className="alert alert-warning" role="alert">
      <strong>💉 Avisos de vacunación</strong>
      <ul className="mb-0 mt-2">
        {datos.map((v) => (
          <li key={v.id}>
            <Link to={`/mascotas/${v.mascota_id}/historial`}>{v.mascota_nombre}</Link>: {v.vacuna}{' '}
            {v.dias_restantes < 0
              ? <strong className="text-danger">vencida desde el {formatearFecha(v.fecha_vencimiento)}</strong>
              : <>vence el {formatearFecha(v.fecha_vencimiento)} (en {v.dias_restantes} días)</>}
          </li>
        ))}
      </ul>
    </div>
  );
}
