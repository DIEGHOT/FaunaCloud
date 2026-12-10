import { ESTADOS_CITA } from '../../utils/formato';

function InsigniaEstado({ estado }) {
  const e = ESTADOS_CITA[estado] || { texto: estado, color: 'secondary' };
  return <span className={`badge text-bg-${e.color} estado-badge`}>{e.texto}</span>;
}

export default InsigniaEstado;
