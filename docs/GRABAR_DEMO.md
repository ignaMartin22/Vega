# Grabar la demo de Vega

## Abrir

Desde la raíz del repo:

```powershell
npm run demo -w @vega/frontend
```

El navegador abre `http://127.0.0.1:5173/?demo=1`. Si el puerto está ocupado, Vite informa el puerto asignado. También se puede iniciar sin abrir una ventana con `npm run dev -w @vega/frontend -- --host 127.0.0.1` y abrir la dirección manualmente.

El caso preparado funciona sin API de procesamiento ni RPC. Incluye 35 mediciones reales y 71 imágenes guardadas: 35 del AOI y 36 del salar. El cálculo original terminó el 11/11/2026. El período solicitado va del 11/11/2023 al 11/11/2026 y se divide en 36 ventanas mensuales desde el día 11: las fechas de adquisición pueden diferir del inicio de ventana mostrado en el eje. Hay una ventana sin medición aceptada; no se rellena.

En cuatro observaciones, el fotograma de salar disponible pertenece a otra adquisición: el visor muestra el AOI de la adquisición correcta y lo indica en el encabezado. Nunca vincula una imagen de otra fecha al NDWI seleccionado.

Las imágenes y los registros están en `frontend/public/demo/`. La landing normal sigue accesible en `/`. La descarga JSON contiene el resultado y enlaces a las imágenes del sitio; los PNG se conservan en el directorio `assets` del paquete.

## Recorrido para un video de 2 minutos

| Tiempo | Acción | Voz sugerida |
|---|---|---|
| 0:00–0:15 | Mostrar salar, período y etiqueta de fuente | “Vega permite explorar evidencia satelital del agua de la Puna. Este caso real ya está procesado y conserva su fecha de cálculo.” |
| 0:15–0:40 | Reproducir; luego pausar | “Cada paso corresponde a una ventana de observación. La imagen y la lectura NDWI avanzan juntas.” |
| 0:40–0:55 | Pulsar Acercar al AOI | “El contorno delimita el área experimental sobre la que calculamos el indicador. No es un límite oficial.” |
| 0:55–1:10 | Seleccionar punto del gráfico | “Podemos detenernos en una adquisición e inspeccionar su NDWI y la proporción de píxeles válidos.” |
| 1:10–1:25 | Llevar el slider a la ventana 16 (febrero 2025) | “Si una ventana no supera el control de calidad, conservamos el hueco. No inventamos una medición.” |
| 1:25–1:40 | Volver al primer punto y abrir Procedencia | “Guardamos escena, método, geometría y hash para revisar el origen del registro.” |
| 1:40–1:55 | Comprobar integridad; activar dato alterado y volver a comprobar | “El archivo original coincide con su hash. Al cambiar el NDWI, la alteración se detecta.” |
| 1:55–2:00 | Cierre con vista completa | “El siguiente paso es validar la interpretación ambiental y publicar una muestra aprobada con evidencia verificable en Fuji.” |

Esta demo prueba integridad local. La fuente mock está identificada en una sección separada; no mostrar su comprobación como una lectura real de Avalanche. El flujo de publicación del relayer sigue sujeto a revisión del equipo.

## Antes de iniciar la captura

- Pantalla de 1920×1080, navegador a 100%, notificaciones desactivadas. Grabar a 30 fps.
- Iniciar en `?demo=1`, sin scroll por la landing. El reproductor empieza pausado y se detiene al terminar.
- Revisar el audio y dejar uno o dos segundos después de cada acción. Abrir procedencia puede requerir un desplazamiento corto.
- No describir NDWI como litros, superficie de agua, contaminación o causalidad minera. Los umbrales de integración no aparecen como diagnósticos en este explorador.
- El acercamiento muestra el asset TCI guardado con su resolución original; no se genera detalle visual artificial.

## Analizar otro GeoJSON

Abrir “Analizar otra área”, iniciar la API con `npm run serve -w @vega/processing`, cargar un Polygon simple aceptado por el importador e iniciar el trabajo. Al terminar, el resultado alimenta el mismo explorador: AOI, imágenes, gráfico, calidad y procedencia. Una corrida larga puede tardar minutos; grabarla como toma aparte y explicitar cualquier recorte de espera.

## Verificación técnica

```powershell
npm run typecheck
npm test -w @vega/frontend
npm run build -w @vega/frontend
```

`frontend/scripts/smoke-demo.mjs` recorre el caso en Chromium mediante Playwright instalado en el entorno; se puede indicar su ubicación con `PLAYWRIGHT_PACKAGE`. Guarda capturas en `artifacts/demo/`. Comprueba reproducción, cambio de escala, datos ausentes, integridad local, alteración y ancho móvil.

Se incluye un ensayo sin audio en `artifacts/demo/ensayo-sin-audio.webm` para revisar el recorrido. No reemplaza el video final narrado. `frontend/scripts/record-demo.mjs` permite repetirlo con Playwright disponible.

`frontend/scripts/prepare-demo.mjs` permite regenerar el paquete a partir del respaldo local original `processing/runtime/export-demo` cuando existe. No hace falta ejecutar ese script para usar el paquete ya incluido.
