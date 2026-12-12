import { screen, fireEvent, waitFor } from '@testing-library/react';
import { api } from '../services/api';
import { renderConApp } from '../testUtils';
import FormularioRegistro from './organisms/FormularioRegistro';
import ListaServicios from './organisms/ListaServicios';
import AvisosVacunas from './organisms/AvisosVacunas';
import MapaClinica from './organisms/MapaClinica';
import PieDePagina from './organisms/PieDePagina';
import Cargando from './atoms/Cargando';
import TarjetaEstadistica from './molecules/TarjetaEstadistica';
import PaginaLayout from './templates/PaginaLayout';
import { ServiciosProvider } from '../context/ServiciosContext';
import { MascotaDTO } from '../dto/mascota.dto';
import { obtenerCategorias, crearCategoria } from '../services/categoriaService';
import { obtenerUsuarios, cambiarEstadoUsuario, actualizarPerfil } from '../services/usuarioService';
import { obtenerResumen, obtenerReporteAtenciones } from '../services/reporteService';
import { crearMascota, obtenerHistorial, obtenerVacunasPorVencer } from '../services/mascotaService';
import SolicitarCita from '../pages/SolicitarCita';

afterEach(() => vi.restoreAllMocks());

describe('FormularioRegistro', () => {
  it('valida contraseñas distintas y envía datos correctos', () => {
    const onRegistrar = vi.fn();
    renderConApp(<FormularioRegistro onRegistrar={onRegistrar} />);
    fireEvent.change(screen.getByLabelText('Nombre completo'), { target: { value: 'Ana Soto' } });
    fireEvent.change(screen.getByLabelText('Correo electrónico'), { target: { value: 'ana@x.cl' } });
    fireEvent.change(screen.getByLabelText('Contraseña'), { target: { value: '123456' } });
    fireEvent.change(screen.getByLabelText('Repetir contraseña'), { target: { value: '654321' } });
    fireEvent.click(screen.getByRole('button', { name: 'Registrarme' }));
    expect(onRegistrar).not.toHaveBeenCalled();
    expect(screen.getByText('Las contraseñas no coinciden.')).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText('Repetir contraseña'), { target: { value: '123456' } });
    fireEvent.click(screen.getByRole('button', { name: 'Registrarme' }));
    expect(onRegistrar).toHaveBeenCalledWith(expect.objectContaining({ email: 'ana@x.cl', password: '123456' }));
  });
});

describe('ListaServicios', () => {
  it('carga el catálogo desde la API y lo muestra', async () => {
    vi.spyOn(api, 'get').mockResolvedValue({ data: [{ id: 1, nombre: 'Consulta general', descripcion: 'd', precio: 18000, duracion_minutos: 30, disponible: true }] });
    renderConApp(<ServiciosProvider><ListaServicios /></ServiciosProvider>);
    expect(screen.getByText('Cargando servicios…')).toBeInTheDocument();
    expect(await screen.findByText('Consulta general')).toBeInTheDocument();
  });
  it('muestra el error cuando falla la API', async () => {
    vi.spyOn(api, 'get').mockRejectedValue({ request: {} });
    renderConApp(<ServiciosProvider><ListaServicios /></ServiciosProvider>);
    expect(await screen.findByText(/No hay respuesta del servidor/)).toBeInTheDocument();
  });
});

describe('AvisosVacunas', () => {
  it('lista vacunas vencidas y por vencer', async () => {
    vi.spyOn(api, 'get').mockResolvedValue({ data: [
      { id: 1, vacuna: 'Antirrábica', mascota_id: 3, mascota_nombre: 'Rex', fecha_vencimiento: '2026-12-01', dias_restantes: -9 },
      { id: 2, vacuna: 'Óctuple', mascota_id: 3, mascota_nombre: 'Rex', fecha_vencimiento: '2026-12-25', dias_restantes: 15 }] });
    renderConApp(<AvisosVacunas />);
    expect(await screen.findByText(/vencida desde el 01-12-2026/)).toBeInTheDocument();
    expect(screen.getByText(/en 15 días/)).toBeInTheDocument();
  });
  it('no muestra nada si no hay avisos', async () => {
    vi.spyOn(api, 'get').mockResolvedValue({ data: [] });
    const { container } = renderConApp(<AvisosVacunas />);
    await waitFor(() => expect(api.get).toHaveBeenCalled());
    expect(container.querySelector('.alert')).toBeNull();
  });
});

describe('presentación', () => {
  it('MapaClinica incrusta el mapa y el enlace para llegar', () => {
    renderConApp(<MapaClinica />);
    expect(screen.getByTitle(/Mapa de/)).toHaveAttribute('src', expect.stringContaining('openstreetmap.org'));
    expect(screen.getByText('Cómo llegar')).toHaveAttribute('href', expect.stringContaining('-34.1654'));
  });
  it('PieDePagina muestra datos de contacto', () => {
    renderConApp(<PieDePagina />);
    expect(screen.getByText(/Rancagua/, { selector: 'div' })).toBeInTheDocument();
  });
  it('Cargando, TarjetaEstadistica y PaginaLayout', () => {
    renderConApp(<PaginaLayout titulo="Título" subtitulo="Sub" acciones={<button>Acción</button>}><Cargando /><TarjetaEstadistica titulo="Citas" valor={7} /></PaginaLayout>);
    expect(screen.getByRole('heading', { name: 'Título' })).toBeInTheDocument();
    expect(screen.getByText('Acción')).toBeInTheDocument();
    expect(screen.getByText('7')).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('Cargando');
  });
});

describe('servicios restantes', () => {
  it('llaman a los endpoints correctos', async () => {
    const get = vi.spyOn(api, 'get').mockResolvedValue({ data: [] });
    const post = vi.spyOn(api, 'post').mockResolvedValue({ data: {} });
    const patch = vi.spyOn(api, 'patch').mockResolvedValue({ data: {} });
    const put = vi.spyOn(api, 'put').mockResolvedValue({ data: {} });
    await obtenerCategorias(); await obtenerUsuarios(); await obtenerResumen(); await obtenerHistorial(4); await obtenerVacunasPorVencer(15);
    await obtenerReporteAtenciones('2026-12-01', '2026-12-10');
    await crearCategoria({ nombre: 'X' }); await crearMascota({ nombre: 'Rex', especie: 'Perro', dueno_email: 'a@b.cl' });
    await cambiarEstadoUsuario(2, false); await actualizarPerfil({ nombre: 'N' });
    expect(get).toHaveBeenCalledWith('/categorias'); expect(get).toHaveBeenCalledWith('/mascotas/4/historial');
    expect(get).toHaveBeenCalledWith('/vacunas/por-vencer', { params: { dias: 15 } });
    expect(get).toHaveBeenCalledWith('/reportes/atenciones', { params: { desde: '2026-12-01', hasta: '2026-12-10' } });
    expect(post).toHaveBeenCalledWith('/mascotas', expect.objectContaining({ dueno_email: 'a@b.cl' }));
    expect(patch).toHaveBeenCalledWith('/usuarios/2/estado', { activo: false });
    expect(put).toHaveBeenCalledWith('/usuarios/me', { nombre: 'N' });
  });
  it('MascotaDTO limpia espacios y vacíos', () => {
    expect(MascotaDTO.paraEnviar({ nombre: ' Rex ', especie: 'Perro', raza: ' ', notas: '' })).toEqual({ nombre: 'Rex', especie: 'Perro', raza: null, fecha_nacimiento: null, notas: null });
  });
});

describe('Flujo: solicitar cita (página)', () => {
  const mockApi = () => vi.spyOn(api, 'get').mockImplementation(async (url) => {
    if (url === '/servicios') return { data: [{ id: 1, nombre: 'Consulta', precio: 18000, duracion_minutos: 30, disponible: true }] };
    if (url === '/mascotas') return { data: [{ id: 5, nombre: 'Firulais', especie: 'Perro' }] };
    if (url === '/citas/disponibilidad') return { data: { fecha: '2099-01-05', horas_libres: ['09:00', '10:00'], horas_ocupadas: [], cerrado: false } };
    return { data: [] };
  });
  const rellenar = async () => {
    await screen.findByLabelText('Mascota');
    fireEvent.change(screen.getByLabelText('Servicio'), { target: { value: '1' } });
    fireEvent.change(screen.getByLabelText('Mascota'), { target: { value: '5' } });
    fireEvent.change(screen.getByLabelText('Motivo de la consulta'), { target: { value: 'Control anual' } });
    fireEvent.change(screen.getByLabelText('Fecha'), { target: { value: '2099-01-05' } });
    fireEvent.click(await screen.findByText('10:00'));
  };
  it('no envía si faltan datos', async () => {
    mockApi(); const post = vi.spyOn(api, 'post');
    renderConApp(<ServiciosProvider><SolicitarCita /></ServiciosProvider>, { rol: 'cliente' });
    await screen.findByLabelText('Mascota');
    fireEvent.click(screen.getByText('Confirmar solicitud'));
    expect(post).not.toHaveBeenCalled();
    expect(screen.getByText('Selecciona una hora disponible.')).toBeInTheDocument();
  });
  it('muestra el 409 cuando el horario fue ocupado por otra persona', async () => {
    mockApi();
    vi.spyOn(api, 'post').mockRejectedValue({ response: { status: 409, data: { error: 'Conflicto de horario: ya existe una cita agendada para esa fecha y hora.' } } });
    renderConApp(<ServiciosProvider><SolicitarCita /></ServiciosProvider>, { rol: 'cliente' });
    await rellenar();
    fireEvent.click(screen.getByText('Confirmar solicitud'));
    expect(await screen.findByText(/Conflicto de horario/)).toBeInTheDocument();
    expect(api.post).toHaveBeenCalledWith('/citas', expect.objectContaining({ mascota_id: 5, hora: '10:00' }));
  });
});
