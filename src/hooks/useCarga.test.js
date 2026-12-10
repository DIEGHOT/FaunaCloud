import { renderHook, waitFor, act } from '@testing-library/react';
import { useCarga } from './useCarga';

describe('useCarga', () => {
  it('pasa de cargando a datos', async () => {
    const { result } = renderHook(() => useCarga(() => Promise.resolve([1, 2])));
    expect(result.current.cargando).toBe(true);
    await waitFor(() => expect(result.current.cargando).toBe(false));
    expect(result.current.datos).toEqual([1, 2]);
    expect(result.current.error).toBe('');
  });
  it('expone el mensaje de error', async () => {
    const { result } = renderHook(() => useCarga(() => Promise.reject(new Error('falló'))));
    await waitFor(() => expect(result.current.cargando).toBe(false));
    expect(result.current.error).toBe('falló');
    expect(result.current.datos).toBeNull();
  });
  it('recargar vuelve a ejecutar la función', async () => {
    const fn = vi.fn().mockResolvedValue('ok');
    const { result } = renderHook(() => useCarga(fn));
    await waitFor(() => expect(result.current.cargando).toBe(false));
    act(() => result.current.recargar());
    await waitFor(() => expect(fn).toHaveBeenCalledTimes(2));
  });
});
