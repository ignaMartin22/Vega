# SATY · montaje para la grabación de Sol

Video: `SATY-pitch-3m20.mp4`. Duración: **3:20**. Resolución: **1920×1080**, **30 fps**, MP4 H.264. Sin audio, sin música y sin subtítulos. Los rótulos breves dentro de diagramas, los valores y el texto propio de la app forman parte de los visuales.

## Sincronización sugerida

| Tiempo | Visual | Parte del pitch |
|---|---|---|
| 0:00–0:22 | Puna estilizada, territorio y conexiones | Dificultad de observar humedales y necesidad de un proceso claro |
| 0:22–0:40 | Satélite animado sobre una imagen real | SATY y las imágenes abiertas Sentinel-2 |
| 0:40–1:06 | Bandas verde e infrarroja, píxeles aceptados/rechazados, huecos | Motor Sentinel-2 L2A, NDWI y controles de calidad |
| 1:06–1:26 | Agua libre, vegetación e inspección | Límites del NDWI y necesidad de contexto científico |
| 1:26–2:12 | Grabación real del sistema: evolución, AOI, hueco, procedencia, integridad y alteración | Integración de interfaz y motor; qué puede consultarse y comprobarse localmente |
| 2:12–2:34 | Observación → revisión → hash → Avalanche Fuji | Trazabilidad; distinguir integridad de exactitud científica |
| 2:34–2:56 | Gráficos de los 105 registros históricos, separados por AOI | Serie experimental 2023–2025 de Hombre Muerto, tres áreas digitalizadas |
| 2:56–3:12 | Geometría, validación, auditoría y prueba de sistema | Próximos pasos, Tocomar pendiente y verificaciones necesarias |
| 3:12–3:20 | Cierre SATY y atribución de fuentes | Oportunidad de aplicar la idea con observación de la Tierra / Space Apps |

La carpeta `clips/` contiene los nueve bloques por separado para cambiar duraciones y alternar con Sol en cámara. No hace falta que la voz coincida cuadro a cuadro: usar estos tiempos como guía y estirar las pausas entre párrafos. Se puede cortar a Sol cuando una frase necesite más tiempo.

## Precisiones para la voz

- El pitch suministrado dice que aún no se verificó el recorrido en navegador. En esta sesión sí se probó el explorador local; la integración de una respuesta de análisis nuevo se probó con un fixture. **No equivale a una nueva corrida satelital en vivo ni a un despliegue público**. Una frase actualizada posible: “La interfaz y el motor están integrados, y probamos el explorador local con resultados precalculados. Aún falta validar una corrida completa nueva y confirmar un despliegue público”.
- La grabación de la app muestra **otro análisis real precalculado**, solicitado del 11/11/2023 al 11/11/2026: 35 mediciones de un AOI en 36 ventanas. La animación posterior de **105 registros de 2023–2025** usa la serie histórica separada. No llamar “105 transacciones comprobadas” a ninguno de esos gráficos.
- No se verificaron independientemente los 105 `txHash` mencionados por el pitch. La animación de blockchain ilustra arquitectura; no muestra una publicación exitosa ni inventa un recibo.
- La app muestra una comprobación **local** del hash y una alteración controlada del NDWI. No es una consulta a Fuji. Las etiquetas originales de alcance permanecen visibles.
- En la captura se usó SATY como nombre de presentación. El repositorio y la marca de la app fuente siguen llamándose Vega; solo se sustituyó el nombre en la sesión de grabación.
- Tocomar no aparece como piloto procesado ni como polígono validado. NASA Space Apps se menciona en el pitch como oportunidad, no como participación o aval confirmado.

## Materiales y procedencia

- Animación vectorial original, creada para este video; terreno introductorio e iconos esquemáticos.
- Imágenes TCI Sentinel-2 y evidencia del análisis local: `frontend/public/demo/`.
- Serie histórica: `sample-data/measurements.json` (105 registros, 35/34/36 por AOI).
- Copernicus Sentinel data, acceso mediante Earth Search / Element 84. Atribución adicional visible en la propia app.
- No se usaron imágenes generadas como si fueran observaciones satelitales ni se añadieron escenas de degradación ambiental.

Fuentes editables: `artifacts/video-production/film.js`, `capture-app.mjs`, `render.mjs` y `export.py`. `validacion.json` registra las comprobaciones del MP4 final.
