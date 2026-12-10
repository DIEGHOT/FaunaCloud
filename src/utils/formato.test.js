import { formatearFecha, formatearPrecio, hoyISO, ESTADOS_CITA } from './formato';
import { mensajeError } from './errores';

describe('formato', () => {
  it('formatea fechas sin desfase de zona horaria', () => {
    expect(formatearFecha('2026-12-05')).toBe('05-12-2026');
    expect(formatearFecha('2026-12-05T03:00:00.000Z')).toBe('05-12-2026');
    expect(formatearFecha(null)).toBe('—');
  });
  it('formatea precios en CLP', () => {
    expect(formatearPrecio(18000)).toMatch(/^\$18[.,]000$/);
  });
  it('hoyISO devuelve AAAA-MM-DD', () => expect(hoyISO()).toMatch(/^\d{4}-\d{2}-\d{2}$/));
  it('define todos los estados de cita', () => {
    ['pendiente', 'confirmada', 'reagendada', 'cancelada', 'atendida'].forEach((e) => expect(ESTADOS_CITA[e]).toBeDefined());
  });
});

describe('mensajeError', () => {
  it('usa el mensaje del backend', () => expect(mensajeError({ response: { status: 409, data: { error: 'Conflicto de horario' } } })).toBe('Conflicto de horario'));
  it('mensaje genérico con código si no hay cuerpo', () => expect(mensajeError({ response: { status: 500, data: {} } })).toMatch(/500/));
  it('sin respuesta del servidor', () => expect(mensajeError({ request: {} })).toMatch(/No hay respuesta/));
  it('error desconocido', () => expect(mensajeError(new Error('boom'))).toBe('boom'));
});
