import { api } from './api';
import { obtenerServicios, crearServicio, eliminarServicio } from './servicioService';
import { agendarCita, obtenerDisponibilidad } from './citaService';
import { iniciarSesion } from './authService';
import { ServicioDTO } from '../dto/servicio.dto';
import { CitaDTO } from '../dto/cita.dto';

afterEach(() => vi.restoreAllMocks());

describe('servicios (Axios centralizado)', () => {
  it('obtenerServicios devuelve solo data', async () => {
    vi.spyOn(api, 'get').mockResolvedValue({ data: [{ id: 1 }] });
    expect(await obtenerServicios({ q: 'x' })).toEqual([{ id: 1 }]);
    expect(api.get).toHaveBeenCalledWith('/servicios', { params: { q: 'x' } });
  });
  it('crearServicio envía el DTO normalizado', async () => {
    const post = vi.spyOn(api, 'post').mockResolvedValue({ data: { mensaje: 'ok' } });
    await crearServicio({ nombre: ' Baño ', precio: '9000', descripcion: ' d ' });
    expect(post).toHaveBeenCalledWith('/servicios', expect.objectContaining({ nombre: 'Baño', precio: 9000, duracion_minutos: 30, categoria_id: null, disponible: true, destacado: false }));
  });
  it('traduce errores HTTP a Error con el mensaje del backend', async () => {
    vi.spyOn(api, 'delete').mockRejectedValue({ response: { status: 409, data: { error: 'Tiene citas asociadas' } } });
    await expect(eliminarServicio(1)).rejects.toThrow('Tiene citas asociadas');
  });
  it('agendarCita usa CitaDTO (409 se propaga como mensaje)', async () => {
    vi.spyOn(api, 'post').mockRejectedValue({ response: { status: 409, data: { error: 'Conflicto de horario' } } });
    await expect(agendarCita({ servicio_id: '1', mascota_id: '2', motivo: ' x ', fecha: '2026-12-15', hora: '10:00' })).rejects.toThrow('Conflicto de horario');
    expect(api.post).toHaveBeenCalledWith('/citas', { servicio_id: 1, mascota_id: 2, motivo: 'x', fecha: '2026-12-15', hora: '10:00' });
  });
  it('obtenerDisponibilidad envía la fecha', async () => {
    vi.spyOn(api, 'get').mockResolvedValue({ data: { horas_libres: ['09:00'] } });
    expect((await obtenerDisponibilidad('2026-12-15')).horas_libres).toEqual(['09:00']);
  });
  it('iniciarSesion sin respuesta del servidor da mensaje claro', async () => {
    vi.spyOn(api, 'post').mockRejectedValue({ request: {} });
    await expect(iniciarSesion({ email: 'a', password: 'b' })).rejects.toThrow(/No hay respuesta/);
  });
});

describe('DTO', () => {
  it('ServicioDTO convierte tipos', () => {
    expect(ServicioDTO.paraEnviar({ nombre: 'a', precio: '5', categoria_id: '3', destacado: true, disponible: false }))
      .toMatchObject({ precio: 5, categoria_id: 3, destacado: true, disponible: false });
  });
  it('CitaDTO convierte ids a número', () => {
    expect(CitaDTO.paraEnviar({ servicio_id: '4', mascota_id: '7', motivo: 'm', fecha: 'f', hora: 'h' }).mascota_id).toBe(7);
  });
});

describe('interceptor de Axios', () => {
  it('adjunta el token en cada petición', async () => {
    localStorage.setItem('token', 'abc');
    const cfg = await api.interceptors.request.handlers[0].fulfilled({ headers: {} });
    expect(cfg.headers.Authorization).toBe('Bearer abc');
    localStorage.clear();
  });
  it('un 401 con sesión abierta cierra la sesión', async () => {
    localStorage.setItem('token', 'abc');
    const fn = vi.fn(); window.addEventListener('auth:expirada', fn);
    await expect(api.interceptors.response.handlers[0].rejected({ config: { url: '/citas' }, response: { status: 401 } })).rejects.toBeDefined();
    expect(fn).toHaveBeenCalled();
    expect(localStorage.getItem('token')).toBeNull();
    window.removeEventListener('auth:expirada', fn);
  });
});
