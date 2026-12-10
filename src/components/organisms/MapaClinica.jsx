import { CLINICA } from '../../data/clinica';

// Mapa interactivo (OpenStreetMap) con la ubicación de la clínica en Rancagua.
export default function MapaClinica({ alto = 360 }) {
  const { lat, lng } = CLINICA;
  const d = 0.008;
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${lng - d},${lat - d / 2},${lng + d},${lat + d / 2}&layer=mapnik&marker=${lat},${lng}`;
  const ruta = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
  return (
    <div>
      <iframe title={`Mapa de ${CLINICA.nombre}`} src={src} width="100%" height={alto} className="border rounded" loading="lazy" />
      <p className="small text-muted mt-2 mb-0">
        📍 {CLINICA.direccion} ·{' '}
        <a href={ruta} target="_blank" rel="noreferrer">Cómo llegar</a>
      </p>
    </div>
  );
}
