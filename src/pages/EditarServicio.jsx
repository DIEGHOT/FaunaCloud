import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import useTituloPagina from '../hooks/useTituloPagina';
import { useCarga } from '../hooks/useCarga';
import { useServicios } from '../context/ServiciosContext';
import { obtenerServicio, actualizarServicio } from '../services/servicioService';
import { obtenerCategorias } from '../services/categoriaService';
import FormularioServicio from '../components/organisms/FormularioServicio';
import PaginaLayout from '../components/templates/PaginaLayout';
import Cargando from '../components/atoms/Cargando';
import Alerta from '../components/atoms/Alerta';

export default function EditarServicio() {
  useTituloPagina('Editar servicio');
  const { id } = useParams();
  const navigate = useNavigate();
  const { recargarServicios } = useServicios();
  const { datos: servicio, cargando, error: errorCarga } = useCarga(() => obtenerServicio(id), [id]);
  const { datos: categorias } = useCarga(obtenerCategorias);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState('');

  const guardar = async (f) => {
    setGuardando(true); setError('');
    try {
      await actualizarServicio(id, f);
      await recargarServicios();
      navigate('/catalogo');
    } catch (e) {
      setError(e.message);
      setGuardando(false);
    }
  };

  return (
    <main>
      <PaginaLayout titulo="Editar servicio" ancho="col-lg-7">
        {cargando && <Cargando />}
        <Alerta>{errorCarga}</Alerta>
        {servicio && <FormularioServicio inicial={servicio} categorias={categorias || []} onGuardar={guardar} onCancelar={() => navigate('/catalogo')} guardando={guardando} mensajeError={error} />}
      </PaginaLayout>
    </main>
  );
}
