# Tu Plus Odontología, Nivel 2 Empresarial

Hasta 8 páginas de contenido, con gestor de contenidos y blog, como en el cotizador. Parte de tu plantilla MySQL (azul marino y lima, DM Sans y Playfair Display), reorganizada en React + Vite con servidor Express.

## Las 8 páginas

| Ruta | Página |
|---|---|
| / | Inicio, con los últimos artículos del blog |
| /nosotros | Nosotros y recorrido del paciente |
| /tratamientos | Todos los tratamientos |
| /equipo | Equipo |
| /blog y /blog/nombre-del-articulo | Blog con filtro por categoría y búsqueda |
| /preguntas | Preguntas frecuentes |
| /contacto | Contacto y mapa |
| /cita | Reservar |

Además tiene el portal del paciente (/portal) y el panel del administrador (/admin).

## Gestor de contenidos (panel del administrador)

| Sección del panel | Qué se edita |
|---|---|
| Contenido del sitio | Textos e imágenes de todas las páginas, encabezados, recorrido, preguntas frecuentes y banda de reserva |
| Blog | Crear, editar, ocultar y borrar artículos, con imagen y categoría |
| Tratamientos | Tarjetas de tratamientos |
| Citas | Búsqueda, filtros, asistencia y descarga en Excel |
| Pacientes | Historial de cada paciente |
| Horarios y días libres | Horas de atención y feriados |

No incluye correos de confirmación, calendario de turnos ni reprogramación. Eso está en el Nivel 3.

## Cómo ejecutarlo

```bash
npm install
npm run dev          # modo demostración, sin base de datos
```

Abre http://localhost:5173. En el modo demostración todo se guarda en el navegador (botón "Reiniciar" abajo a la derecha). En la pantalla de acceso hay botones para entrar como paciente o como administrador.

## Con base de datos real (MySQL)

1. Crea la base: `mysql -u root -p < database/tuplus.sql`
2. Copia `.env.example` a `.env` y completa los datos de MySQL, `JWT_SECRET` y la clave del administrador.
3. `npm run dev:full` (servidor en el puerto 3001 y sitio en el 5173).
4. Para publicar: `npm run build` y luego `npm start`.

Cuentas de demostración: `paciente@demo.pe` y `admin@demo.pe`, clave `demo1234`.

## Carpetas

| Carpeta | Contenido |
|---|---|
| client/src/pages | Las 8 páginas públicas |
| client/src/features/landing | Bloques que se reutilizan entre páginas |
| client/src/features/blog | Lista y artículo del blog |
| client/src/features/portal | Portal del paciente |
| client/src/features/admin | Panel del administrador |
| client/src/lib | `api.js` elige entre `mockApi` (demo) y `realApi` (servidor) |
| client/src/styles | Estilos por sección |
| server/src | API Express, MySQL, correos, calendario |
| shared/defaultContent.js | Textos y fotos editables desde el panel |
| database | Esquema SQL |

## Fotos

Las fotos externas (Unsplash) se descargan al abrir el sitio. Si alguna falla se muestra una ilustración local. Para usar fotos propias, cámbialas desde el panel (Contenido del sitio) o pon los archivos en `client/public/img`.
