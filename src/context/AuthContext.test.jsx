import { render, screen, act } from '@testing-library/react';
import { AuthProvider, useAuth } from './AuthContext';
import { crearToken } from '../testUtils';

function Sonda() {
  const { usuario, iniciar, cerrar, esAdmin, esPersonal } = useAuth();
  return (
    <div>
      <span data-testid="u">{usuario ? usuario.rol : 'anonimo'}</span>
      <span data-testid="a">{String(esAdmin)}/{String(esPersonal)}</span>
      <button onClick={() => iniciar(crearToken({ rol: 'recepcionista' }))}>entrar</button>
      <button onClick={cerrar}>salir</button>
    </div>
  );
}

describe('AuthContext', () => {
  beforeEach(() => localStorage.clear());
  it('inicia y cierra sesión', async () => {
    render(<AuthProvider><Sonda /></AuthProvider>);
    expect(screen.getByTestId('u')).toHaveTextContent('anonimo');
    await act(async () => screen.getByText('entrar').click());
    expect(screen.getByTestId('u')).toHaveTextContent('recepcionista');
    expect(screen.getByTestId('a')).toHaveTextContent('false/true');
    await act(async () => screen.getByText('salir').click());
    expect(screen.getByTestId('u')).toHaveTextContent('anonimo');
    expect(localStorage.getItem('token')).toBeNull();
  });
  it('conserva la sesión al recargar (lee el token guardado)', () => {
    localStorage.setItem('token', crearToken({ rol: 'admin' }));
    render(<AuthProvider><Sonda /></AuthProvider>);
    expect(screen.getByTestId('u')).toHaveTextContent('admin');
  });
  it('cierra la sesión cuando el backend rechaza el token', async () => {
    localStorage.setItem('token', crearToken({ rol: 'cliente' }));
    render(<AuthProvider><Sonda /></AuthProvider>);
    await act(async () => { window.dispatchEvent(new Event('auth:expirada')); });
    expect(screen.getByTestId('u')).toHaveTextContent('anonimo');
  });
});
