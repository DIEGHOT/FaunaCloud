import useTituloPagina from '../hooks/useTituloPagina';
import PaginaLayout from '../components/templates/PaginaLayout';
import MapaClinica from '../components/organisms/MapaClinica';
import { CLINICA } from '../data/clinica';

export default function Nosotros() {
  useTituloPagina('Nosotros');
  return (
    <main>
      <PaginaLayout titulo="Sobre nosotros" subtitulo={`${CLINICA.nombre} · Rancagua`}>
        <div className="row g-4">
          <div className="col-lg-6">
            <h2 className="h4">Quiénes somos</h2>
            <p>Somos una clínica veterinaria de Rancagua dedicada al cuidado preventivo y clínico de perros, gatos y otras mascotas. Nuestro equipo combina experiencia médica con un trato cercano a cada familia.</p>
            <h2 className="h4 mt-4">Misión</h2>
            <p>Entregar atención veterinaria de calidad, accesible y oportuna, apoyada en herramientas digitales que simplifican la reserva de horas y el seguimiento de la salud de cada paciente.</p>
            <h2 className="h4 mt-4">Visión</h2>
            <p>Ser la clínica de referencia de la región por su calidad médica y su experiencia de servicio.</p>
            <ul className="list-unstyled mt-4">
              <li>📍 {CLINICA.direccion}</li><li>📞 {CLINICA.telefono}</li><li>✉️ {CLINICA.email}</li><li>🕘 {CLINICA.horario}</li>
            </ul>
          </div>
          <div className="col-lg-6"><MapaClinica /></div>
        </div>
      </PaginaLayout>
    </main>
  );
}
