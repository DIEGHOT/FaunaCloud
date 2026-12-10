import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { useAuth } from '../../context/AuthContext';

export default function NavbarPrincipal() {
  const navigate = useNavigate();
  const { usuario, cerrar, esAdmin, esPersonal } = useAuth();

  const salir = () => { cerrar(); navigate('/login'); };

  return (
    <Navbar expand="lg" bg="dark" variant="dark" className="shadow-sm">
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold text-info">🐾 FaunaCloud</Navbar.Brand>
        <Navbar.Toggle aria-controls="menu-principal" />
        <Navbar.Collapse id="menu-principal">
          <Nav className="me-auto">
            <Nav.Link as={NavLink} to="/" end>Inicio</Nav.Link>
            <Nav.Link as={NavLink} to="/catalogo">Servicios</Nav.Link>
            <Nav.Link as={NavLink} to="/nosotros">Nosotros</Nav.Link>
            <Nav.Link as={NavLink} to="/blog">Blog</Nav.Link>
            <Nav.Link as={NavLink} to="/contacto">Contacto</Nav.Link>
            {usuario && !esPersonal && (
              <>
                <Nav.Link as={NavLink} to="/mis-citas">Mis citas</Nav.Link>
                <Nav.Link as={NavLink} to="/mascotas">Mis mascotas</Nav.Link>
              </>
            )}
            {esPersonal && (
              <>
                <Nav.Link as={NavLink} to="/agenda">Agenda</Nav.Link>
                <Nav.Link as={NavLink} to="/mascotas">Pacientes</Nav.Link>
                <Nav.Link as={NavLink} to="/panel">Panel</Nav.Link>
              </>
            )}
            {esAdmin && (
              <>
                <Nav.Link as={NavLink} to="/categorias">Categorías</Nav.Link>
                <Nav.Link as={NavLink} to="/usuarios">Usuarios</Nav.Link>
              </>
            )}
          </Nav>
          <Nav className="align-items-lg-center gap-2">
            {usuario ? (
              <>
                <Nav.Link as={NavLink} to="/perfil" className="text-info">👤 {usuario.email}</Nav.Link>
                <button onClick={salir} className="btn btn-outline-danger btn-sm fw-semibold">Cerrar sesión</button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-outline-light btn-sm">Iniciar sesión</Link>
                <Link to="/registro" className="btn btn-info btn-sm fw-semibold">Registrarse</Link>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
