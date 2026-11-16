# SATY · video actualizado al pitch corregido

Versión 2. Archivo `SATY-pitch-nuevo-3m20.mp4`. **3:20, 1920×1080, 30 fps, sin audio ni subtítulos.** Los textos breves de diagramas, los datos de la interfaz y la frase de marca final son elementos del diseño, no subtítulos narrados.

## Orden y tiempos

| Tiempo | Sección del pitch | Visual |
|---|---|---|
| 0:00–0:32 | El problema | Territorio altoandino estilizado, biodiversidad, agua, distancia entre observaciones y datos faltantes |
| 0:32–0:56 | La solución | Sentinel-2 animado sobre imagen satelital real |
| 0:56–1:08 | Cómo funciona: área de interés | Carga real de GeoJSON, nombre del salar y selección del período en la interfaz |
| 1:08–1:20 | Cómo funciona: motor | Bandas verde e infrarroja, NDWI y controles de calidad esquemáticos |
| 1:20–1:39 | Cómo funciona: resultados | App real con evolución, AOI, gráfico, calidad y un período sin dato aceptado |
| 1:39–1:52 | Cómo funciona: publicación revisada | Arquitectura animada: observación → revisión → hash → Avalanche Fuji |
| 1:52–2:31 | Qué nos diferencia | Observación satelital, flexibilidad geográfica y trazabilidad; complemento al trabajo científico |
| 2:31–3:00 | Hacia dónde vamos | Tocomar como piloto pendiente de validación; geometría, datos, resultados y acceso para equipos e instituciones |
| 3:00–3:20 | Cierre | SATY. Observar el agua. Comprender sus cambios. Generar evidencia. |

El video anterior no seguía este pitch por completo: incluía un bloque histórico de 105 registros y dedicaba el cierre a auditoría/Space Apps. Esta versión elimina esos bloques y sigue las seis secciones del nuevo texto.

## Para unir con la grabación

Los nueve clips de `clips/` permiten acortar o alargar cada sección según el ritmo de Sol. Los tiempos son una guía de montaje: todavía no existe una pista de voz sincronizada. Se puede alternar la imagen de Sol con los clips o superponerla en las escenas con espacio libre.

## Alcance de lo que aparece

- La toma de GeoJSON es una importación real. No se pulsa iniciar análisis ni se simula una corrida nueva.
- La toma de resultados reproduce el caso real precalculado de Hombre Muerto incluido en la app: 35 mediciones de un AOI en 36 ventanas. Sus etiquetas de fuente y límites se conservan.
- El selector regional de salares está disponible en backend, pero no se representa como un control implementado en la web. La flexibilidad se muestra mediante el importador real y diagramas conceptuales.
- El bloque de blockchain es arquitectura, no un recibo de publicación confirmado. Incluye revisión previa y no afirma haber auditado transacciones.
- Tocomar aparece como **piloto con validación pendiente**. El polígono de esa animación es un esquema sin coordenadas, no una geometría oficial ni resultados calculados del sitio.
- La marca SATY se aplicó a la sesión de grabación; la aplicación fuente del repo conserva el nombre Vega.
- Terreno e iconos: animación vectorial original. Imágenes reales: Copernicus Sentinel-2 mediante Earth Search / Element 84, con atribución final y en la app.

Archivos de producción: `artifacts/video-production/film-v2.js`, `render-v2.mjs`, `export-v2.py` y `capture-geojson.mjs`. El video anterior se conserva en `artifacts/video/` para evitar confusiones entre versiones.
