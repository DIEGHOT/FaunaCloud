import { describe, it, expect } from 'vitest';
import { validarEmail, validarClave } from './validaciones';

describe('validarEmail', () => {
  it('devuelve error si el correo está vacío', () => {
    expect(validarEmail('')).toBe('El correo es obligatorio.');
  });

  it('devuelve error si el correo no tiene @ o punto', () => {
    expect(validarEmail('juan faunacloud.com')).toBe('Debes ingresar un correo válido.');
  });

  it('devuelve string vacío si el correo es válido', () => {
    expect(validarEmail('contacto@faunacloud.com')).toBe('');
  });
});

describe('validarClave', () => {
  it('devuelve error si la contraseña está vacía', () => {
    expect(validarClave('')).toBe('La contraseña es obligatoria.');
  });

  
  it('devuelve error si la contraseña tiene menos de 6 caracteres', () => {
  expect(validarClave('123')).toBe('La contraseña debe tener al menos 6 caracteres.');
});

  it('devuelve string vacío si la contraseña tiene 6 o más caracteres', () => {
    expect(validarClave('123456')).toBe('');
  });
});
import { validarObligatorio, validarTelefono, validarPrecio, validarMensaje, validarFechaCita, sinErrores } from './validaciones';

describe('validaciones nuevas', () => {
  it('validarObligatorio', () => {
    expect(validarObligatorio('', 'El nombre')).toBe('El nombre es obligatorio.');
    expect(validarObligatorio('  ')).not.toBe('');
    expect(validarObligatorio('Rex')).toBe('');
  });
  it('validarTelefono acepta vacío y rechaza formatos inválidos', () => {
    expect(validarTelefono('')).toBe('');
    expect(validarTelefono('+56 9 1234 5678')).toBe('');
    expect(validarTelefono('abc')).not.toBe('');
  });
  it('validarPrecio', () => {
    expect(validarPrecio('')).not.toBe('');
    expect(validarPrecio(0)).not.toBe('');
    expect(validarPrecio(-5)).not.toBe('');
    expect(validarPrecio('15000')).toBe('');
  });
  it('validarMensaje exige largo mínimo', () => {
    expect(validarMensaje('')).not.toBe('');
    expect(validarMensaje('corto')).not.toBe('');
    expect(validarMensaje('un mensaje suficientemente largo')).toBe('');
  });
  it('validarFechaCita rechaza vacía, pasada y domingo', () => {
    expect(validarFechaCita('', '2026-12-10')).not.toBe('');
    expect(validarFechaCita('2026-12-01', '2026-12-10')).toMatch(/pasada/);
    expect(validarFechaCita('2026-12-13', '2026-12-10')).toMatch(/domingos/); // 13-dic-2026 es domingo
    expect(validarFechaCita('2026-12-14', '2026-12-10')).toBe('');
  });
  it('sinErrores', () => {
    expect(sinErrores({ a: '', b: '' })).toBe(true);
    expect(sinErrores({ a: '', b: 'x' })).toBe(false);
  });
});
