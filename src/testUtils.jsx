import { MemoryRouter } from 'react-router-dom';
import { render } from '@testing-library/react';
import { AuthProvider } from './context/AuthContext';

// JWT falso (solo para pruebas; el backend real es quien valida).
export const crearToken = (payload = {}) => {
  const body = { id: 1, email: 'x@x.cl', rol: 'cliente', exp: Math.floor(Date.now() / 1000) + 3600, ...payload };
  return `h.${btoa(JSON.stringify(body))}.s`;
};

export const renderConApp = (ui, { ruta = '/', rol } = {}) => {
  localStorage.clear();
  if (rol) localStorage.setItem('token', crearToken({ rol }));
  return render(<MemoryRouter initialEntries={[ruta]}><AuthProvider>{ui}</AuthProvider></MemoryRouter>);
};
