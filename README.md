# FaunaCloud · Frontend

Aplicación web de **Veterinaria San Marcos** (Caso A · Rancagua): reserva de citas, fichas de mascotas, historial clínico y avisos de vacunas.
Proyecto DSY1104 · Desarrollo Fullstack II (2026-2).

## Identificación
* **Caso:** A · Veterinaria San Marcos
* **Sección:** _(completar)_
* **Integrantes:** Diego Sanzana, Benjamín Rojas _(agregar a quien falte)_

## Enlaces
* **Backend (API + Swagger):** https://github.com/DIEGHOT/faunacloud-backend — Swagger en `http://<IP_PUBLICA>:3000/api-docs`
* **Documentación del proyecto (Drive):** https://drive.google.com/drive/folders/1CLCxx-GLsm_UA7XmG71Pfqn7-V34J19U?usp=drive_link
* **Video de presentación EFT:** _(pegar aquí el enlace directo al MP4 dentro de la misma carpeta de Drive)_

> Ambos enlaces de Drive deben abrir en una ventana de incógnito sin pedir acceso ("Cualquier persona con el enlace" → Lector).

## Tecnologías
React 19 + Vite · React Router · Bootstrap 5 / React-Bootstrap · Axios · Vitest + Testing Library.

## Ejecución
```bash
npm install
cp .env.example .env     # VITE_API_URL=http://localhost:3000/api/v1
npm run dev              # http://localhost:5173
npm run build            # versión de producción
```
Requiere el backend en ejecución (ver su README: `npm run db:init` y `npm run dev`).

Cuentas de prueba (datos ficticios): `admin@faunacloud.cl / Admin123!` · `recepcion@faunacloud.cl / Recepcion123!` · `cliente@faunacloud.cl / Cliente123!`

## Pruebas
```bash
npm run test:run     # ejecuta todas las pruebas
npm run test:cov     # pruebas + cobertura (v8)
```
Cubren validaciones, utilidades de sesión, formato, hook `useCarga`, servicios Axios (éxito y errores 409/red), DTO, `AuthContext`, rutas protegidas, navbar por rol, formularios y el flujo de solicitud de cita con rechazo 409.

## Arquitectura
```
src/
  components/  atoms · molecules · organisms · templates (Atomic Design) · guards (RutaPrivada)
  pages/       una página por ruta
  context/     AuthContext (sesión, patrón Provider) · ServiciosContext (catálogo)
  hooks/       useCarga (carga/errores) · useTituloPagina
  services/    Axios centralizado (api.js) y un servicio por recurso
  dto/         contratos de datos hacia la API
  utils/       validaciones, formato, errores, lectura del JWT
  data/        datos estáticos (clínica, blog)
```
* **Sesión:** JWT en `localStorage`, se restaura al recargar, se renueva automáticamente (`/auth/refresh`) y se cierra si el backend responde 401.
* **Permisos:** `RutaPrivada` por rol en el frontend **y** validación en cada endpoint del backend.
* **Errores:** el interceptor/`llamar()` convierte cualquier fallo en un mensaje claro que se muestra en pantalla (incluye 409 de horario ocupado).
* **Responsividad:** Bootstrap, probado en 360, 768 y 1280 px.

## Rutas
| Ruta | Acceso |
|---|---|
| `/`, `/catalogo`, `/servicio/:id`, `/nosotros`, `/contacto`, `/blog`, `/blog/:id`, `/login`, `/registro` | Público |
| `/perfil`, `/mascotas`, `/mascotas/:id/historial`, `/citas/nueva`, `/citas/:id` (comprobante), `/mis-citas` | Con sesión |
| `/agenda`, `/panel` | Recepcionista y admin |
| `/crear-servicio`, `/editar-servicio/:id`, `/categorias`, `/usuarios` | Solo admin |
