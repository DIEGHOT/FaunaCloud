import { obtenerUsuarioActual, esAdmin, esPersonal, segundosRestantes } from './auth';
import { crearToken } from '../testUtils';

describe('auth utils', () => {
  beforeEach(() => localStorage.clear());
  it('sin token devuelve null', () => expect(obtenerUsuarioActual()).toBeNull());
  it('lee el payload de un token válido', () => {
    localStorage.setItem('token', crearToken({ rol: 'admin' }));
    expect(obtenerUsuarioActual().rol).toBe('admin');
    expect(esAdmin()).toBe(true);
    expect(esPersonal()).toBe(true);
    expect(segundosRestantes()).toBeGreaterThan(3000);
  });
  it('recepcionista es personal pero no admin', () => {
    localStorage.setItem('token', crearToken({ rol: 'recepcionista' }));
    expect(esAdmin()).toBe(false);
    expect(esPersonal()).toBe(true);
  });
  it('descarta un token expirado', () => {
    localStorage.setItem('token', crearToken({ exp: 1 }));
    expect(obtenerUsuarioActual()).toBeNull();
    expect(localStorage.getItem('token')).toBeNull();
  });
  it('descarta un token mal formado', () => {
    localStorage.setItem('token', 'basura');
    expect(obtenerUsuarioActual()).toBeNull();
  });
});
