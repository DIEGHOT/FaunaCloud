import { render, screen, fireEvent } from '@testing-library/react';
import { Routes, Route } from 'react-router-dom';
import Boton from './atoms/Boton';
import Alerta from './atoms/Alerta';
import InsigniaEstado from './atoms/InsigniaEstado';
import CampoFormulario from './molecules/CampoFormulario';
import TarjetaServicio from './molecules/TarjetaServicio';
import FormularioLogin from './organisms/FormularioLogin';
import FormularioMascota from './organisms/FormularioMascota';
import FormularioServicio from './organisms/FormularioServicio';
import RutaPrivada from './guards/RutaPrivada';
import NavbarPrincipal from './organisms/NavbarPrincipal';
import { renderConApp } from '../testUtils';

const servicio = { id: 1, nombre: 'Vacunación', descripcion: 'Refuerzo anual', precio: 15000, duracion_minutos: 20, categoria_nombre: 'Prevención', disponible: true, destacado: true };

describe('átomos y moléculas', () => {
  it('Boton ejecuta onClick y respeta deshabilitado', () => {
    const fn = vi.fn();
    const { rerender } = render(<Boton texto="Guardar" onClick={fn} />);
    fireEvent.click(screen.getByText('Guardar'));
    expect(fn).toHaveBeenCalledTimes(1);
    rerender(<Boton texto="Guardar" onClick={fn} deshabilitado />);
    expect(screen.getByText('Guardar')).toBeDisabled();
  });
  it('Alerta no muestra nada si no hay mensaje', () => {
    const { container, rerender } = render(<Alerta>{''}</Alerta>);
    expect(container).toBeEmptyDOMElement();
    rerender(<Alerta>Error de prueba</Alerta>);
    expect(screen.getByRole('alert')).toHaveTextContent('Error de prueba');
  });
  it('InsigniaEstado traduce el estado', () => {
    render(<InsigniaEstado estado="reagendada" />);
    expect(screen.getByText('Nuevo horario propuesto')).toBeInTheDocument();
  });
  it('CampoFormulario muestra etiqueta, valor y error', () => {
    render(<CampoFormulario etiqueta="Nombre" nombre="n" valor="Rex" onChange={() => {}} error="Obligatorio" />);
    expect(screen.getByLabelText('Nombre')).toHaveValue('Rex');
    expect(screen.getByText('Obligatorio')).toBeInTheDocument();
  });
});

describe('TarjetaServicio', () => {
  it('muestra datos del servicio sin botones de admin para un cliente', () => {
    renderConApp(<TarjetaServicio servicio={servicio} />, { rol: 'cliente' });
    expect(screen.getByText('Vacunación')).toBeInTheDocument();
    expect(screen.getByText('Prevención')).toBeInTheDocument();
    expect(screen.queryByText(/Editar/)).not.toBeInTheDocument();
  });
  it('muestra Editar/Eliminar para admin y confirma antes de eliminar', () => {
    const onEliminar = vi.fn();
    vi.spyOn(window, 'confirm').mockReturnValue(true);
    renderConApp(<TarjetaServicio servicio={servicio} onEliminar={onEliminar} />, { rol: 'admin' });
    fireEvent.click(screen.getByText(/Eliminar/));
    expect(onEliminar).toHaveBeenCalledWith(1);
  });
});

describe('FormularioLogin', () => {
  it('no envía y muestra errores con datos inválidos', () => {
    const onSubmit = vi.fn();
    renderConApp(<FormularioLogin onLoginSubmit={onSubmit} isLoading={false} />);
    fireEvent.click(screen.getByRole('button', { name: /Ingresar/ }));
    expect(onSubmit).not.toHaveBeenCalled();
    expect(screen.getByText('El correo es obligatorio.')).toBeInTheDocument();
    expect(screen.getByText('La contraseña es obligatoria.')).toBeInTheDocument();
  });
  it('envía email y contraseña cuando son válidos', () => {
    const onSubmit = vi.fn();
    renderConApp(<FormularioLogin onLoginSubmit={onSubmit} isLoading={false} />);
    fireEvent.change(screen.getByLabelText('Correo electrónico'), { target: { value: 'a@b.cl' } });
    fireEvent.change(screen.getByLabelText('Contraseña'), { target: { value: '123456' } });
    fireEvent.click(screen.getByRole('button', { name: /Ingresar/ }));
    expect(onSubmit).toHaveBeenCalledWith({ email: 'a@b.cl', password: '123456' });
  });
  it('muestra el error del backend y bloquea el botón al cargar', () => {
    renderConApp(<FormularioLogin onLoginSubmit={() => {}} isLoading mensajeError="Credenciales incorrectas" />);
    expect(screen.getByText('Credenciales incorrectas')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Comprobando/ })).toBeDisabled();
  });
});

describe('FormularioMascota', () => {
  it('exige nombre y especie', () => {
    const onGuardar = vi.fn();
    render(<FormularioMascota onGuardar={onGuardar} onCancelar={() => {}} />);
    fireEvent.click(screen.getByText('Guardar'));
    expect(onGuardar).not.toHaveBeenCalled();
    expect(screen.getByText('El nombre es obligatorio.')).toBeInTheDocument();
    expect(screen.getByText('La especie es obligatorio.')).toBeInTheDocument();
  });
  it('el personal debe indicar el correo del dueño', () => {
    const onGuardar = vi.fn();
    render(<FormularioMascota pedirDueno onGuardar={onGuardar} onCancelar={() => {}} />);
    fireEvent.change(screen.getByLabelText('Nombre'), { target: { value: 'Rex' } });
    fireEvent.change(screen.getByLabelText('Especie'), { target: { value: 'Perro' } });
    fireEvent.click(screen.getByText('Guardar'));
    expect(onGuardar).not.toHaveBeenCalled();
    fireEvent.change(screen.getByLabelText('Correo del dueño'), { target: { value: 'dueno@x.cl' } });
    fireEvent.click(screen.getByText('Guardar'));
    expect(onGuardar).toHaveBeenCalledWith(expect.objectContaining({ nombre: 'Rex', dueno_email: 'dueno@x.cl' }));
  });
});

describe('FormularioServicio', () => {
  it('rechaza precio inválido y acepta uno correcto', () => {
    const onGuardar = vi.fn();
    render(<FormularioServicio categorias={[{ id: 1, nombre: 'Consulta' }]} onGuardar={onGuardar} onCancelar={() => {}} />);
    fireEvent.change(screen.getByLabelText('Nombre'), { target: { value: 'Baño' } });
    fireEvent.change(screen.getByLabelText('Precio (CLP)'), { target: { value: '0' } });
    fireEvent.click(screen.getByText('Guardar'));
    expect(onGuardar).not.toHaveBeenCalled();
    expect(screen.getByText('El precio debe ser mayor a 0.')).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText('Precio (CLP)'), { target: { value: '12000' } });
    fireEvent.click(screen.getByText('Guardar'));
    expect(onGuardar).toHaveBeenCalledTimes(1);
  });
});

describe('RutaPrivada', () => {
  const app = (rol, roles) => renderConApp(
    <Routes>
      <Route path="/" element={<p>Inicio público</p>} />
      <Route path="/login" element={<p>Pantalla login</p>} />
      <Route path="/secreto" element={<RutaPrivada roles={roles}><p>Contenido privado</p></RutaPrivada>} />
    </Routes>, { ruta: '/secreto', rol });
  it('sin sesión redirige al login', () => { app(undefined, undefined); expect(screen.getByText('Pantalla login')).toBeInTheDocument(); });
  it('con sesión y rol permitido muestra el contenido', () => { app('admin', ['admin']); expect(screen.getByText('Contenido privado')).toBeInTheDocument(); });
  it('con rol no permitido redirige al inicio', () => { app('cliente', ['admin']); expect(screen.getByText('Inicio público')).toBeInTheDocument(); });
});

describe('NavbarPrincipal según rol', () => {
  it('visitante ve Iniciar sesión y Registrarse', () => {
    renderConApp(<NavbarPrincipal />);
    expect(screen.getByText('Iniciar sesión')).toBeInTheDocument();
    expect(screen.getByText('Registrarse')).toBeInTheDocument();
    expect(screen.queryByText('Cerrar sesión')).not.toBeInTheDocument();
  });
  it('cliente ve Mis citas y no ve Usuarios', () => {
    renderConApp(<NavbarPrincipal />, { rol: 'cliente' });
    expect(screen.getByText('Mis citas')).toBeInTheDocument();
    expect(screen.queryByText('Usuarios')).not.toBeInTheDocument();
    expect(screen.getByText('Cerrar sesión')).toBeInTheDocument();
  });
  it('recepcionista ve Agenda pero no Usuarios', () => {
    renderConApp(<NavbarPrincipal />, { rol: 'recepcionista' });
    expect(screen.getByText('Agenda')).toBeInTheDocument();
    expect(screen.queryByText('Usuarios')).not.toBeInTheDocument();
  });
  it('admin ve Usuarios y Categorías', () => {
    renderConApp(<NavbarPrincipal />, { rol: 'admin' });
    expect(screen.getByText('Usuarios')).toBeInTheDocument();
    expect(screen.getByText('Categorías')).toBeInTheDocument();
  });
});
