import { BrowserRouter, Routes, Route } from 'react-router-dom';
import NavbarPrincipal from './components/organisms/NavbarPrincipal.jsx';
import PieDePagina from './components/organisms/PieDePagina.jsx';
import RutaPrivada from './components/guards/RutaPrivada.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import { ServiciosProvider } from './context/ServiciosContext.jsx';

import Inicio from './pages/Inicio.jsx';
import Nosotros from './pages/Nosotros.jsx';
import Contacto from './pages/Contacto.jsx';
import Blog from './pages/Blog.jsx';
import BlogDetalle from './pages/BlogDetalle.jsx';
import Login from './pages/Login.jsx';
import Registro from './pages/Registro.jsx';
import Perfil from './pages/Perfil.jsx';
import CatalogoServicios from './pages/CatalogoServicios.jsx';
import DetalleServicio from './pages/DetalleServicio.jsx';
import CrearServicio from './pages/CrearServicio.jsx';
import EditarServicio from './pages/EditarServicio.jsx';
import Mascotas from './pages/Mascotas.jsx';
import HistorialMascota from './pages/HistorialMascota.jsx';
import SolicitarCita from './pages/SolicitarCita.jsx';
import MisCitas from './pages/MisCitas.jsx';
import Comprobante from './pages/Comprobante.jsx';
import Agenda from './pages/Agenda.jsx';
import PanelAdmin from './pages/PanelAdmin.jsx';
import GestionCategorias from './pages/GestionCategorias.jsx';
import GestionUsuarios from './pages/GestionUsuarios.jsx';
import NoEncontrada from './pages/NoEncontrada.jsx';

const ADMIN = ['admin'];
const PERSONAL = ['admin', 'recepcionista'];

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ServiciosProvider>
          <NavbarPrincipal />
          <Routes>
            {/* Públicas */}
            <Route path="/" element={<Inicio />} />
            <Route path="/catalogo" element={<CatalogoServicios />} />
            <Route path="/servicio/:id" element={<DetalleServicio />} />
            <Route path="/nosotros" element={<Nosotros />} />
            <Route path="/contacto" element={<Contacto />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:id" element={<BlogDetalle />} />
            <Route path="/login" element={<Login />} />
            <Route path="/registro" element={<Registro />} />

            {/* Con sesión (cualquier rol) */}
            <Route path="/perfil" element={<RutaPrivada><Perfil /></RutaPrivada>} />
            <Route path="/mascotas" element={<RutaPrivada><Mascotas /></RutaPrivada>} />
            <Route path="/mascotas/:id/historial" element={<RutaPrivada><HistorialMascota /></RutaPrivada>} />
            <Route path="/citas/nueva" element={<RutaPrivada><SolicitarCita /></RutaPrivada>} />
            <Route path="/citas/:id" element={<RutaPrivada><Comprobante /></RutaPrivada>} />
            <Route path="/mis-citas" element={<RutaPrivada><MisCitas /></RutaPrivada>} />

            {/* Personal (recepcionista y admin) */}
            <Route path="/agenda" element={<RutaPrivada roles={PERSONAL}><Agenda /></RutaPrivada>} />
            <Route path="/panel" element={<RutaPrivada roles={PERSONAL}><PanelAdmin /></RutaPrivada>} />

            {/* Solo administrador */}
            <Route path="/crear-servicio" element={<RutaPrivada roles={ADMIN}><CrearServicio /></RutaPrivada>} />
            <Route path="/editar-servicio/:id" element={<RutaPrivada roles={ADMIN}><EditarServicio /></RutaPrivada>} />
            <Route path="/categorias" element={<RutaPrivada roles={ADMIN}><GestionCategorias /></RutaPrivada>} />
            <Route path="/usuarios" element={<RutaPrivada roles={ADMIN}><GestionUsuarios /></RutaPrivada>} />

            <Route path="*" element={<NoEncontrada />} />
          </Routes>
          <PieDePagina />
        </ServiciosProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
