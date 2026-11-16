# Auditoría de preparación de demo

Revisión del repositorio local: 15/11/2026. Alcance: arquitectura, interfaz, procesamiento, contrato, relayer, artefactos y documentación. Inspección de código y comprobaciones automatizadas; no constituye una revisión visual en navegador ni una consulta actual a Fuji. Los estados de red documentados el 12/11 no se toman como estados actuales.

## Diagnóstico

Comprobaciones ejecutadas: typecheck de los cuatro workspaces correcto; 26 tests aprobados (16 processing, 6 relayer, 4 frontend); build del frontend correcto, con advertencia de bundle JavaScript de 516,25 kB sin comprimir. Los tests necesitaron ejecución fuera del sandbox por un fallo de `uv_os_get_passwd` del entorno. No se ejecutó Foundry ni se verificó el despliegue remoto.

Vega tiene un motor demostrable y una landing con identidad visual. Lo que falta para una buena demo es unir territorio, fecha, imagen, NDWI, calidad y prueba de integridad en una misma experiencia. Agregar movimiento a la landing por sí solo no resuelve esa separación.

El recorrido que conviene presentar es: **elegir un AOI → reproducir observaciones reales → explicar una variación y su calidad → consultar procedencia → verificar una publicación, si existe**.

## Qué hay y qué falta

| Capa | Evidencia del repo | Brecha para demo |
|---|---|---|
| Contrato | `contracts/src/VegaRegistry.sol`: registro, allowlist, deduplicación y eventos de alerta | Falta evidencia versionada de una publicación real de la muestra elegida; el deploy no demuestra publicación |
| Procesamiento | Búsqueda STAC, NDWI con máscara SCL, mosaicos y procedencia | Mostrar calidad y límites al lado del resultado |
| Evolución visual | `processing/src/analysis.ts` genera `frames` y `salarFrames`, fecha, bbox, escenas y hashes | La UI solo consume `frames`, con selección manual; falta reproductor y superposición geográfica |
| Catálogo | Backend con salares y cuerpos de agua | La web requiere archivo GeoJSON; no ofrece selector del catálogo |
| Datos reales | 105 mediciones históricas, resúmenes, CSV y validaciones | La fuente inicial de la web es mock; no hay modo local de resultados reales precalculados |
| Gráfico | Chart.js con NDWI y umbral | No se conecta a los resultados importados; no selecciona fecha ni conserva meses ausentes explícitos |
| Verificación | Recalcula hash y compara campos con la fuente seleccionada | El mensaje afirma coincidencia con Avalanche incluso cuando la fuente es mock |
| Grabación | Guion y checklist existentes en `PITCH_DEMO.md` | No se encontraron videos ni paquete de reproducción offline integrado a la UI |
| Presentación | Landing, marca y diseño adaptable | Recorrido largo antes de llegar al producto; textos de 8–11 px poco legibles en video |

## Bloqueos P0: resolver antes de grabar

1. **Identificar la fuente de datos siempre.** Badge persistente: `Simulación`, `Sentinel-2 real · precalculado` o `Fuji · lectura de cadena`. En mock, el resultado de verificar debe decir “integridad local comprobada”, sin afirmar una consulta a Avalanche. Revisar `source.ts` y `VerifyButton.tsx`.
2. **Unificar el resultado.** `App.tsx` deja `series=[]` al importar y `GeoJsonAnalysis.tsx` mantiene los resultados en estado separado. Subir el resultado al contenedor y derivar imagen, gráfico y tabla del mismo AOI y fecha. Evitar que el jurado vea un gráfico vacío después de procesar correctamente.
3. **Preparar un caso real reproducible.** Un AOI, período fijo, procedencia y resultados exportados con imágenes. El exportador existente descarga JSON y PNG, pero la UI aún no importa ese paquete: esa integración sigue pendiente. No confundir los 105 registros de 2023–2025 con la prueba móvil de tres años de otro análisis.
4. **Conservar vacíos temporales.** `NdwiChart.tsx` usa etiquetas categóricas de las observaciones disponibles: un mes ausente desaparece del eje. Generar calendario mensual con valores `null` y no unir el hueco. Distinguir “sin observación” de NDWI igual a cero.
5. **Resolver carga y fallos.** En `App.tsx` el error de la fuente solo llega a consola y puede quedar la serie anterior mientras cambia la selección. Limpiar datos al cambiar AOI y mostrar carga, error y reintento. Separar fallo de API, fallo de imagen y fallo de RPC.
6. **Si se demuestra blockchain:** confirmar lectura actual de Fuji, archivo off-chain correspondiente, transacción y evento. No hay `sample-data/published.json` ni `frontend/public/records.json` en el árbol revisado. La ausencia local no demuestra que el contrato siga vacío. Publicar exige la revisión indicada en `PROJECT_STATUS.md`; no forma parte de esta auditoría.

## Cómo debería verse el producto en el video

Una vista de trabajo accesible directamente, sin recorrer toda la landing:

```text
VEGA  |  Hombre Muerto / AOI central  |  Sentinel-2 real · precalculado
Período 2023–2025  |  Adquisición: fecha  |  Calculado: fecha
┌───────────────────────────────┬─────────────────────────────┐
│ Imagen satelital + polígono   │ NDWI de esa observación     │
│ Encadre estable              │ Píxeles válidos / total     │
│ Fecha y atribución visibles  │ Meses con datos / esperados │
├───────────────────────────────┴─────────────────────────────┤
│ ▶ / pausa   anterior  ───── fecha seleccionada ─── siguiente│
│ Serie NDWI con cursor sincronizado y huecos explícitos     │
├────────────────────────────────────────────────────────────┤
│ Procedencia | escena | método | hash | estado de publicación│
└────────────────────────────────────────────────────────────┘
```

La imagen RGB explica el territorio; el NDWI explica el indicador. Un cambio de color en RGB no equivale por sí solo a un cambio ambiental. Una capa NDWI por píxel o una superficie de agua clasificada requerirían trabajo adicional: el visor actual muestra imágenes TCI, no mapas de NDWI.

## Animaciones recomendadas, por prioridad

| Prioridad | Movimiento | Comportamiento y aceptación |
|---|---|---|
| P1 | Evolución temporal | Play/pausa, pasos y slider; propuesta de 800–1.200 ms por fecha; precargar siguiente imagen; detenerse o avisar ante un asset ausente |
| P1 | Sincronía imagen/gráfico | Una sola fecha seleccionada actualiza imagen, cursor, NDWI y calidad; filtrar por AOI antes de ordenar fotogramas |
| P1 | Selección geográfica | Encuadre de 500–800 ms al cambiar de área; cámara estable durante la secuencia; overlay por bbox, sin estirar imágenes |
| P1 | Progreso comprensible | Etapas “Buscando escenas / Calculando / Generando imágenes”; contadores reales, duración transcurrida y estados terminales traducidos |
| P1 | Verificación | Estado pendiente → resultado y enlace de evidencia; transición breve de 150–250 ms, sin éxito antes de resolver la comprobación |
| P2 | Comparación de dos fechas | Antes/después con igual encuadre, leyenda y fechas; elegir meses comparables para evitar confundir estacionalidad con tendencia |
| P2 | Flujo explicativo | Diagrama de 5–8 s: Sentinel-2 → controles → NDWI → revisión → registro; identificarlo como explicación del proceso |
| P3 | Landing | Entrada suave de 300–500 ms para título y tarjetas; un único recorrido, sin loops decorativos que compitan con la demo |

Los tiempos son propuestas de diseño, no rendimiento medido. Respetar `prefers-reduced-motion`; el CSS actual contempla transiciones y scroll, pero un reproductor nuevo debe iniciar pausado y no depender del movimiento para comunicar el dato. Chart.js puede animar por defecto: no hay una coreografía de demo implementada.

## Qué medir y cómo explicarlo

### Evidencia ambiental disponible

| Métrica | Cálculo / fuente | Presentación |
|---|---|---|
| NDWI medio | `(B03-B08)/(B03+B08)` sobre píxeles aceptados; entero almacenado / 10.000 | Valor entre −1 y 1, fecha, AOI y método |
| Calidad de observación | `validPixels / totalPixels`, desde registro y procedencia | Porcentaje y conteos; aceptación del motor desde 50% |
| Disponibilidad temporal | Ventanas con medición / ventanas esperadas por AOI | Ej. 34/36, y meses ausentes visibles |
| Cambio espectral | NDWI final − NDWI inicial, misma geometría y método | Diferencia absoluta; no porcentaje de pérdida de agua |
| Procedencia | Escenas, geometryHash, método y dataHash | Panel expandible y archivo exportable |
| Publicación | Estado local o evidencia de transacción/evento | Separar fecha de adquisición de fecha de publicación |

La cobertura visual de un fotograma (`coverageFraction`) y la fracción de píxeles válidos del NDWI son métricas diferentes. El motor requiere 90% de cobertura visual para aceptar fotogramas del salar completo; eso no implica 90% de píxeles aptos para medir NDWI.

Según `sample-data/measurements.summary.json`, el piloto tiene 105/108 observaciones esperadas: 97,2%, con 35, 34 y 36 por AOI. El AOI central tiene 2 observaciones bajo el umbral provisional; el AOI de vega tiene 36/36 bajo el suyo. Esto exige explicar o recalibrar los umbrales antes de colorear todo como degradación. Son comparaciones numéricas con umbrales de integración, no diagnósticos.

No mostrar litros, nivel freático, contaminación, hectáreas de agua ni impacto atribuible a minería como métricas ya calculadas. Para superficie de agua haría falta clasificar píxeles, validar el criterio y cuantificar incertidumbre; `validPixels × 100 m²` sería área muestreada aproximada en una grilla de 10 m, no área de agua.

### Rendimiento y experiencia

Registrar en un ensayo: versión/commit, equipo, AOI, período, caché fría/caliente, red y fecha.

- Tiempo hasta abrir el caso preparado, hasta primera imagen y hasta resultado completo: medir por separado. Meta propuesta para caso precalculado local: primera vista útil ≤3 s.
- Tiempo de cómputo real: `completedAt − createdAt`; la prueba versionada `three-year-analysis.json` informa 1.060,946 s (17 min 41 s), 35 mediciones, 35 imágenes de área y 36 de salar. Es una ejecución histórica, no un promedio ni una promesa.
- Reproducción: fotogramas disponibles / esperados, fallos de carga y cambios de fecha sin imagen/valor correspondiente. Meta: cero desincronizaciones durante dos ensayos completos.
- Verificación: coincidencias correctas / casos probados; incluir registro alterado, ausente y error de RPC. El éxito mock no cuenta como verificación de cadena.
- Comprensión: pedir a alguien ajeno al proyecto que identifique AOI, fecha, NDWI y estado de publicación en 10 s. Si no puede, reducir texto y aumentar jerarquía.

## Guion recomendado: 2 minutos

| Tiempo | Pantalla / acción | Mensaje |
|---|---|---|
| 0:00–0:10 | Landing y entrada directa al caso | El problema y qué evidencia aporta Vega |
| 0:10–0:25 | Mapa, AOI y período | Fuente real, límites exploratorios y cálculo precalculado claramente identificados |
| 0:25–0:50 | Play de la serie | Imagen, fecha y cursor avanzan juntos; detenerse en una observación |
| 0:50–1:10 | NDWI y calidad | Explicar valor, píxeles válidos y un hueco temporal; no inferir causalidad |
| 1:10–1:30 | Procedencia | Mostrar escena, método, geometría y hash sin llenar la pantalla de código |
| 1:30–1:50 | Verificación y explorer, si hay evidencia | Mostrar coincidencia real; alternativamente explicar integridad local con su etiqueta correcta |
| 1:50–2:00 | Vista completa y cierre | Qué puede comprobar el usuario y siguiente validación pendiente |

Grabar aparte la carga GeoJSON y el inicio de un análisis: pueden entrar como inserto breve. Si se recorta una espera, rotular “procesamiento abreviado; duración real …”. No presentar resultados precalculados como respuesta instantánea a un trabajo nuevo.

## Paquete de grabación

- Video principal de 120 s y copia de respaldo; captura 1920×1080, 30 fps, cursor visible y pausas cortas después de cada acción.
- Texto esencial de 16 px o más en el encuadre final; revisar a tamaño real. La UI actual contiene varias etiquetas de 8–11 px.
- Voz o subtítulos que expliquen una acción por vez; no grabar scroll largo por todas las secciones.
- Caso exportado con JSON, PNG, atribuciones y fecha de cálculo. Usar `npm run export -w @vega/processing -- <analysisId> <directorio>` sobre un trabajo terminado; verificar que el respaldo se abra sin la API antes del ensayo.
- Capturas del mapa, serie y procedencia; transacción real como respaldo solo si se confirmó.
- README final con enlaces reales al video, deck y despliegue. No se detectaron esos artefactos de entrega en el árbol revisado.

## Orden de implementación

1. Corregir etiquetas mock/cadena, carga y errores.
2. Incorporar caso real precalculado e integrarlo con mapa, gráfico y tabla.
3. Añadir calendario con huecos y selección de fecha compartida.
4. Implementar reproductor, precarga y overlay geográfico.
5. Exponer calidad y procedencia; revisar umbrales y evidencia de publicación.
6. Ensayar, medir, ajustar legibilidad y grabar.

No hace falta empezar por otra landing ni por animaciones de satélites. La demostración más fuerte es poder detener una fecha y ver exactamente qué se observó, con qué calidad y qué evidencia respalda el registro.
