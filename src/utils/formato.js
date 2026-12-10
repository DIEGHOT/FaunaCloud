export const formatearPrecio = (n) => `$${Number(n || 0).toLocaleString('es-CL')}`;

// 'AAAA-MM-DD' (o ISO completo) → 'DD-MM-AAAA' sin desfase de zona horaria.
export function formatearFecha(valor) {
  if (!valor) return '—';
  const [a, m, d] = String(valor).slice(0, 10).split('-');
  return `${d}-${m}-${a}`;
}

export const ESTADOS_CITA = {
  pendiente: { texto: 'Pendiente', color: 'warning' },
  confirmada: { texto: 'Confirmada', color: 'success' },
  reagendada: { texto: 'Nuevo horario propuesto', color: 'info' },
  cancelada: { texto: 'Cancelada', color: 'secondary' },
  atendida: { texto: 'Atendida', color: 'primary' }
};

export const hoyISO = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
