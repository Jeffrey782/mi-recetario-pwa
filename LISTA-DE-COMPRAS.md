# Lista de compras independiente

1. Abre **Compras** en la barra de navegación. Ahora abre directamente **Mi lista de compras**.
2. Escribe un producto, cantidad y unidad, y pulsa **Guardar producto**. No necesitas recetas ni planificación.
3. Puedes editar cantidades, cancelar una edición o quitar productos.
4. Marca los productos que compraste. Los pendientes permanecen en la lista.
5. Ajusta las cantidades reales y pulsa **Agregar comprados al inventario**. Tras confirmar, solo los marcados pasan al inventario y salen de la lista. Se registra la compra externa sin importe.

La lista se guarda con tu cuenta y puede usarse sin conexión después de abrir la app. La sincronización usa el mecanismo existente de Supabase.
También puedes añadir faltantes desde una receta o desde el plan de comida, opcionalmente. La tienda de demostración sigue disponible en **Tienda simulada**.

## Actualizar tu app
Sube a tu repositorio el contenido de esta carpeta, reemplazando los archivos anteriores. Incluye todos los archivos actualizados y service-worker.js. Espera la publicación y vuelve a abrir la app con Internet; recarga si ves la versión anterior. No borres los datos del navegador.

## Verificación
Probado en Chromium con tamaño de móvil: lista sin recetas ni plan, alta y edición, cancelación, persistencia al recargar, recepción parcial sin duplicar inventario, uso sin conexión y traducción al inglés. Pasaron también las pruebas existentes de recetas, inventario, compra simulada, temporizadores y preferencias. No se probó en un iPhone físico ni con la cuenta real de Supabase.
