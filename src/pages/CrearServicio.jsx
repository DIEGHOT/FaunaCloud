import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useTituloPagina from '../hooks/useTituloPagina';
import { useCarga } from '../hooks/useCarga';
import { useServicios } from '../context/ServiciosContext';
import { crearServicio } from '../services/servicioService';
import { obtenerCategorias } from '../services/categoriaService';
import FormularioServicio from '../components/organisms/FormularioServicio';
import PaginaLayout from '../components/templates/PaginaLayout';
import Cargando from '../components/atoms/Cargando';

export default function CrearServicio() {
  useTituloPagina('Crear servicio');
  const navigate = useNavigate();
  const { recargarServicios } = useServicios();
  const { datos: categorias, cargando } = useCarga(obtenerCategorias);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState('');

  const guardar = async (f) => {
    setGuardando(true); setError('');
    try {
      await crearServicio(f);
      await recargarServicios();
      navigate('/catalogo');
    } catch (e) {
      setError(e.message);
      setGuardando(false);
    }
  };

  return (
    <main>
      <PaginaLayout titulo="Crear servicio" ancho="col-lg-7">
        {cargando ? <Cargando /> : <FormularioServicio categorias={categorias || []} onGuardar={guardar} onCancelar={() => navigate('/catalogo')} guardando={guardando} mensajeError={error} />}
      </PaginaLayout>
    </main>
  );
}
