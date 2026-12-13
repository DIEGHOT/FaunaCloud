# FaunaCloud · Frontend

Aplicación web de **Veterinaria San Marcos** (Caso A · Av. Libertador Bernardo O’Higgins 450, Rancagua): reserva de citas, fichas de mascotas, historial clínico, avisos de vacunas, panel administrativo y reportes.
Proyecto DSY1104 · Desarrollo Fullstack II (2026-2).

## Identificación
* **Caso:** A · Veterinaria San Marcos (Rancagua, Región de O’Higgins)
* **Sección:** 004D · Equipo N.° 1
* **Integrantes:** Diego Sanzana (`DIEGHOT`), Benjamín Rojas (`Roshia313`)

## Enlaces
* **Aplicación desplegada (AWS EC2):** http://3.81.100.202
* **Backend (API + Swagger):** https://github.com/DIEGHOT/faunacloud-backend — Swagger en `http://3.81.100.202:3000/api-docs`
* **Documentación del proyecto (Drive):** https://drive.google.com/drive/folders/1IT02-hOnyh-8oSXoujCFhEJP4lu7KrCz?usp=sharing
* **Diagrama ER:** https://drive.google.com/drive/folders/1IT02-hOnyh-8oSXoujCFhEJP4lu7KrCz?usp=sharing *(modelo relacional en `sql/schema.sql` del backend)*
* **Video de presentación EFT:** https://drive.google.com/file/d/15WeudKZeavMJN1-a7NnLDlXu1lqLHzSk/view?usp=sharing

> Todos los enlaces de Drive abren en ventana de incógnito sin pedir acceso ("Cualquier persona con el enlace" → Lector).

## Tecnologías
React 19 + Vite · React Router · Bootstrap 5 / React-Bootstrap · Axios · Vitest + Testing Library · Nginx (AWS EC2 Ubuntu).

## Ejecución
### Desarrollo local
```bash
npm install
cp .env.example .env     # VITE_API_URL=http://localhost:3000/api/v1
npm run dev              # http://localhost:5173
```
Requiere el backend en ejecución (ver su README: `npm run db:init` y `npm run dev`).

### Producción (AWS EC2 · Ubuntu + Nginx)
```bash
echo "VITE_API_URL=[http://3.81.100.202:3000/api/v1](http://3.81.100.202:3000/api/v1)" > .env
npm install
npm run build            # genera carpeta dist/
sudo rm -rf /var/www/html/*
sudo cp -r dist/* /var/www/html/
```
Nginx publica el build estático en el puerto `80` con `try_files $uri $uri/ /index.html;` para resolver las rutas SPA de React Router.

Cuentas de prueba (datos ficticios): `admin@faunacloud.cl / Admin123!` · `recepcion@faunacloud.cl / Recepcion123!` · `cliente@faunacloud.cl / Cliente123!`

## Pruebas
```bash
npm run test:run     # ejecuta todas las pruebas
npm run test:cov     # pruebas + cobertura (v8)
```
Cubren validaciones, utilidades de sesión, formato, hook `useCarga`, servicios Axios (éxito y errores 409/red), DTO, `AuthContext`, rutas protegidas, navbar por rol, formularios y el flujo de solicitud de cita con rechazo 409.

## Arquitectura
```text
src/
  components/  atoms · molecules · organisms · templates (Atomic Design) · guards (RutaPrivada)
  pages/       una página por ruta
  context/     AuthContext (sesión, patrón Provider) · ServiciosContext (catálogo)
  hooks/       useCarga (carga/errores) · useTituloPagina
  services/    Axios centralizado (api.js) y un servicio por recurso
  dto/         contratos de datos hacia la API
  utils/       validaciones, formato, errores, lectura del JWT
  data/        datos estáticos (clínica en Rancagua, blog)
```
* **Sesión:** JWT en `localStorage`, se restaura al recargar, se renueva automáticamente (`/auth/refresh`) y se cierra si el backend responde 401.
* **Permisos:** `RutaPrivada` por rol en el frontend **y** validación en cada endpoint del backend.
* **Módulos completos:** catálogo y categorías, reservas con comprobante, agenda, ficha clínica y vacunas, perfil editable, ítems críticos, reportes por período y mapa interactivo en Rancagua.
* **Errores:** el interceptor/`llamar()` convierte cualquier fallo en un mensaje claro en pantalla (incluye 409 de horario ocupado).
* **Responsividad:** Bootstrap, probado en 360, 768 y 1280 px.

## Rutas
| Ruta | Acceso |
|---|---|
| `/`, `/catalogo`, `/servicio/:id`, `/nosotros`, `/contacto`, `/blog`, `/blog/:id`, `/login`, `/registro` | Público |
| `/perfil`, `/mascotas`, `/mascotas/:id/historial`, `/citas/nueva`, `/citas/:id` (comprobante), `/mis-citas` | Con sesión |
| `/agenda`, `/panel` | Recepcionista y admin |
| `/crear-servicio`, `/editar-servicio/:id`, `/categorias`, `/usuarios` | Solo admin |