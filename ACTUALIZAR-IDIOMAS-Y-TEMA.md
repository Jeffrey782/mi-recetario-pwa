# Mi Recetario · Idiomas y apariencia

## Novedades
- Español e inglés para controles, formularios y mensajes.
- Tema claro, oscuro y automático según el dispositivo.
- Preferencias en **Perfil → Apariencia e idioma** y accesos rápidos en Inicio y en el inicio de sesión.
- Navegación lateral en PC e inferior en el teléfono, tarjetas renovadas, iconos, indicadores de selección y avisos al completar acciones.

Los nombres y textos de tus recetas e ingredientes se conservan como los escribiste. Cambiar el idioma no traduce el contenido personal ni borra formularios abiertos.
Las preferencias se guardan en el dispositivo y en el perfil de la cuenta; se incluyen en la sincronización existente de Supabase dentro de pantry. No se necesitan tablas SQL nuevas.

## Actualizar en GitHub Pages
1. Desde Perfil, exporta un respaldo de tus datos.
2. Descomprime este ZIP.
3. Abre el repositorio de GitHub donde publicaste Mi Recetario.
4. Sube el contenido de la carpeta **MiRecetario-PWA** al mismo lugar donde está actualmente index.html. Reemplaza los archivos existentes; no agregues una carpeta adicional que cambie la dirección de la app.
5. Incluye los nuevos **preferences.js** e **interface.css**, además de todos los JavaScript actualizados, index.html, manifest.webmanifest y service-worker.js. Se conserva la configuración de Supabase recibida en tu proyecto.
6. Guarda los cambios con Commit changes y espera a que termine la publicación de GitHub Pages.
7. En el iPhone, abre la app con Internet y recarga. Si todavía ves el diseño anterior, ciérrala y vuelve a abrirla para que se aplique la nueva caché. No hace falta borrar los datos del sitio ni reinstalarla.
8. Abre Perfil → Apariencia e idioma y elige tus preferencias.

Este ZIP no publica cambios automáticamente en GitHub.

## Verificación
Se probaron en Chromium: cambio de idioma sin perder campos, persistencia de preferencias, protección del texto personal, unidades y categorías, inventario, compra simulada, catálogo, planificación, sugerencias, temporizadores, tema automático y recarga sin conexión. Se revisó la interfaz en tamaños de PC y móvil.
No se ejecutaron pruebas en un iPhone físico ni contra la cuenta real de Supabase.
La compra sigue siendo simulada. Las restricciones de alarmas en segundo plano de una PWA siguen dependiendo del sistema operativo.
