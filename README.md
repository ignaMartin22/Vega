# 💧 SATY

**Evidencia satelital del agua de la Puna, con trazabilidad verificable.**

Plataforma de observación y análisis ambiental para explorar la evolución de humedales altoandinos y salares a partir de imágenes Sentinel-2.

**[▶ Ver el video de presentación · 3:20](https://drive.google.com/file/d/1rW17Wow7_g7PO2O40emRCBVzc96JT3yc/view?usp=sharing)**

**NASA Space Apps Challenge** · Observación de la Tierra · Datos abiertos · Humedales altoandinos

SATY se presenta en el contexto de [NASA Space Apps Challenge](https://www.spaceappschallenge.org/), un hackathon global que invita a crear soluciones con datos abiertos de NASA y sus agencias espaciales asociadas. El desafío específico, la sede y el enlace oficial del equipo quedan por documentar. Las observaciones que procesa actualmente SATY provienen de **Copernicus Sentinel-2**; no se presentan como imágenes de NASA.

## El problema

Los humedales altoandinos sostienen biodiversidad, regulan el agua y forman parte de territorios sometidos a presiones ambientales. Observar su evolución de manera continua es difícil: las distancias, las condiciones geográficas y las visitas de campo poco frecuentes dejan información fragmentaria.

Las imágenes satelitales abiertas permiten ampliar la observación, pero convertirlas en datos comparables requiere delimitar áreas, controlar la calidad, conservar la procedencia y explicar los límites de cada resultado.

## La solución

SATY organiza ese proceso para que investigadores, instituciones, equipos ambientales y actores locales puedan explorar observaciones del territorio y revisar cómo se obtuvieron.

- **Observación satelital:** procesamiento de imágenes Sentinel-2 L2A e indicadores de agua superficial, como NDWI.
- **Flexibilidad geográfica:** análisis de distintas áreas de interés mediante GeoJSON y un catálogo regional disponible en la API.
- **Evolución temporal:** imágenes, gráfico, fechas y calidad vinculados a la misma observación, con períodos sin datos visibles.
- **Trazabilidad:** escena, método, geometría y hash asociados a cada registro; publicación en blockchain después de revisión y autorización.

SATY complementa la investigación y el trabajo de campo. Un indicador satelital necesita contexto y validación científica para convertirse en una interpretación ambiental.

## Cómo funciona

```mermaid
flowchart LR
    A[Área de interés / GeoJSON] --> B[Sentinel-2 L2A / Earth Search]
    B --> C[Controles de calidad y cálculo NDWI]
    C --> D[Imágenes, series y procedencia]
    D --> E[Exploración en SATY]
    D --> F[Revisión y autorización]
    F --> G[Relayer]
    G --> H[VegaRegistry / Avalanche Fuji]
    H --> I[Verificación contra la cadena]
```

1. **Definir el área.** La interfaz permite cargar un GeoJSON. La API también permite consultar el catálogo de salares y cuerpos de agua.
2. **Procesar observaciones.** El motor busca escenas, compone teselas cuando corresponde, aplica máscara de calidad SCL y calcula NDWI dentro del área.
3. **Explorar resultados.** La interfaz reúne imágenes, serie temporal, proporción de píxeles válidos y procedencia. Los períodos sin observación aceptada se conservan como huecos.
4. **Revisar y verificar.** El archivo permite comprobar integridad local. Una medición revisada y autorizada puede publicarse con el relayer y contrastarse después con Avalanche Fuji.

El servicio de procesamiento **no publica automáticamente** sus resultados en blockchain.

## Probar la demo

Requisito recomendado: **Node.js 22 y npm**. Desde la raíz del repositorio:

```bash
npm ci
npm run demo -w @vega/frontend
```

El navegador abre `http://127.0.0.1:5173/?demo=1`. Si el puerto está ocupado, usar el puerto que indique Vite.

El recorrido preparado incluye un **análisis Sentinel-2 real precalculado** del Salar del Hombre Muerto:

- 35 mediciones de un AOI en 36 ventanas mensuales del período solicitado 11/11/2023–11/11/2026.
- 35 imágenes del área y 36 del salar; la vista usa imágenes de la adquisición correspondiente y avisa cuando necesita mostrar solo el AOI.
- Play/pausa, velocidad, selección de fecha y gráfico sincronizado.
- Calidad de observación, procedencia, descarga JSON y prueba controlada de alteración del registro.

El cálculo terminó el **11/11/2026**. La demo principal usa archivos locales y no necesita el backend de procesamiento ni un RPC. La vista cartográfica de integración y las fuentes externas del navegador pueden requerir conexión.

La comprobación del caso preparado es de **integridad local**: no demuestra una publicación en Fuji. La sección de integración distingue entre simulación mock y lectura de cadena.

### Analizar otro GeoJSON

Iniciar la API y el frontend en dos terminales:

```bash
# Terminal 1: API en http://127.0.0.1:8787
npm run serve -w @vega/processing
```

```bash
# Terminal 2: interfaz
npm run dev:front
```

Abrir la interfaz, desplegar **“Analizar otra área · importar GeoJSON”**, completar el salar y el período, cargar el archivo e iniciar el trabajo. Los resultados terminados alimentan el explorador temporal.

El importador web admite hasta cinco polígonos simples y archivos de 5 MB; la API tiene un alcance geométrico más amplio, incluido MultiPolygon y agujeros. Consultar la [API de procesamiento](processing/API.md) antes de preparar una geometría compleja. Una corrida nueva requiere internet y puede tardar minutos; los resultados precalculados no representan procesamiento instantáneo.

## Estado actual

Estado del repositorio y comprobaciones locales al **16/11/2026**. Las referencias a publicaciones externas conservan el alcance de la evidencia documentada; no son una auditoría nueva de la red.

| Componente | Disponible | Pendiente |
|---|---|---|
| Interfaz | Landing SATY, GeoJSON, explorador temporal, calidad y procedencia | Confirmar un despliegue público |
| Motor Sentinel-2 | STAC, mosaicos, máscara SCL, NDWI y PNG por área/salar | Comparaciones independientes y validación científica |
| Catálogo regional | API con 135 salares/salinas y 506 cuerpos de agua de las fuentes documentadas | Integrar el selector regional en la web y validar cada área de uso |
| Serie histórica | 105 registros experimentales de 2023–2025 sobre tres AOI de Hombre Muerto | Validar límites y umbrales; no son polígonos oficiales |
| Caso de demo | Análisis separado de 35 mediciones, imágenes locales y reproducción comprobada en navegador | Validar una corrida nueva completa con las condiciones del entorno de presentación |
| Blockchain | Contrato desplegado en Fuji, relayer y verificación preparados | Auditar independientemente las publicaciones declaradas |
| Tocomar | Sitio propuesto para avanzar con la validación del piloto | Obtener y validar la geometría original antes de presentar resultados del sitio |

La serie histórica de **105 registros** y el caso de demo de **35 mediciones** son conjuntos diferentes. No deben sumarse ni presentarse como una misma serie.

El equipo declaró artefactos con **105 `txHash`**. Su correspondencia con recibos exitosos, eventos y estado del contrato sigue sujeta a verificación independiente: ver la [auditoría de publicación](docs/CHAIN_PUBLICATION_AUDIT.md).

## Qué mide el NDWI y cuáles son sus límites

```text
NDWI = (B03 − B08) / (B03 + B08)
B03: verde · B08: infrarrojo cercano
```

El MVP calcula el promedio del indicador sobre los píxeles aceptados dentro del AOI. El valor se almacena escalado por 10.000 para el registro y se muestra entre −1 y 1.

- Es un **indicador espectral asociado al agua libre en superficie**; no mide directamente volumen, agua subterránea ni nivel de salmuera.
- Una vega con vegetación puede mostrar NDWI bajo o negativo sin estar degradada. No equivale a un diagnóstico de salud del humedal.
- Los cambios pueden relacionarse con estacionalidad, sales, hielo, vegetación u otras condiciones. El índice no demuestra contaminación ni causalidad minera.
- Los AOI experimentales y los umbrales de integración necesitan validación. Un cruce de umbral no constituye por sí solo una alerta ecológica calibrada.
- El MVP no implementa NDVI, NDMI ni una clasificación validada de superficie de agua en hectáreas.

La proporción de píxeles válidos, la disponibilidad temporal y la procedencia acompañan al NDWI para que sus límites sean revisables.

## Trazabilidad y Avalanche

La blockchain es una capa de integridad del registro publicado. No certifica por sí sola que la escena, el polígono o la interpretación sean científicamente correctos.

El contrato **`VegaRegistry`** conserva mediciones autorizadas, evita repetir un hash y puede emitir `WaterAlert` si existe un umbral configurado y el NDWI queda por debajo. Los registros incluyen identificador de área, valor, escena, hash y fecha de adquisición.

- **Red:** Avalanche Fuji C-Chain, chain ID `43113`.
- **Contrato:** [`0xBeD76C9B117eC31022aE7f07B0982545C16D1DD5`](https://explorer-test.avax.network/c-chain/address/0xBeD76C9B117eC31022aE7f07B0982545C16D1DD5).
- **Datos del despliegue:** [shared/deployments/fuji.json](shared/deployments/fuji.json).
- **Operación y requisitos:** [README del relayer](relayer/README.md) y [contratos](contracts/README.md).

El modo `VITE_DATA_SOURCE=chain` requiere registros off-chain correspondientes y acceso al RPC. Las variables `VITE_*` son públicas en el frontend; las claves privadas pertenecen exclusivamente al entorno del publicador y nunca deben incluirse en ellas.

## Tecnología y estructura

| Directorio | Responsabilidad y tecnología |
|---|---|
| `frontend/` | React, TypeScript y Vite; Leaflet, Chart.js y ethers.js |
| `processing/` | Servicio Node.js/TypeScript; STAC, COG/GeoTIFF, mosaicos, NDWI y PNG |
| `relayer/` | Validación de registros y publicación autorizada con ethers.js |
| `contracts/` | Solidity y Foundry; contrato, tests y despliegue |
| `shared/` | Tipos, hash canónico, ABI y configuración compartida |
| `sample-data/` | Geometrías, registros experimentales y evidencia de procesamiento |
| `frontend/public/demo/` | Caso real precalculado incluido en la demo |
| `artifacts/video-v2/` | Video del pitch vigente, clips y guía para edición |
| `docs/` | Interfaces, alcance, operación y documentación del equipo |

**SATY** es la identidad pública. El repositorio `Vega`, los workspaces `@vega/*` y el contrato `VegaRegistry` conservan sus nombres técnicos para mantener compatibilidad.

### Comprobaciones

```bash
npm run typecheck
npm test --workspaces --if-present
npm run build -w @vega/frontend
```

La integración local pasó **30 tests**, typecheck, build y una prueba en navegador del caso preparado. La prueba de integración de un análisis nuevo utilizó una respuesta de API de prueba; no sustituye una corrida satelital nueva de extremo a extremo. Las pruebas de Solidity se ejecutan por separado con Foundry; ver [contracts/README.md](contracts/README.md).

## Próximos pasos

1. Obtener y validar la geometría fuente del piloto de Tocomar.
2. Contrastar fechas, imágenes y cálculos con especialistas y fuentes independientes.
3. Revisar indicadores adecuados para vegas con vegetación y calibrar las reglas de interpretación.
4. Auditar las transacciones declaradas y documentar una publicación aprobada verificable.
5. Completar una corrida nueva integral, desplegar los servicios y ampliar el acceso a equipos e instituciones.
6. Documentar el desafío específico y la página del equipo en NASA Space Apps Challenge.

## Presentación y documentación

- **[Video principal · 3:20](https://drive.google.com/file/d/1rW17Wow7_g7PO2O40emRCBVzc96JT3yc/view?usp=sharing)**.
- [Pitch vigente](artifacts/video-v2/PITCH-UTILIZADO.md).
- [Guía de tiempos para Sol](artifacts/video-v2/GUIA-PARA-SOL.md) y [clips para editar](artifacts/video-v2/SATY-pitch-nuevo-clips.zip).
- [Cómo grabar y operar la demo](docs/GRABAR_DEMO.md).
- [API de procesamiento](processing/API.md), [catálogo](processing/CATALOG.md) e [interfaces compartidas](docs/INTERFACES.md).
- [Identidad SATY](docs/BRAND_SATY.md) y [auditoría de publicación](docs/CHAIN_PUBLICATION_AUDIT.md).

Los documentos de coordinación y guiones anteriores conservan cortes históricos. Para la presentación actual, usar el pitch enlazado arriba y distinguir el estado local del estado externo verificado.

## Datos abiertos y atribución

- **Copernicus Sentinel-2 L2A:** Contains modified Copernicus Sentinel data 2023–2026, processed by SATY/Vega. Cada fotograma conserva el año de adquisición y su atribución.
- **Acceso a escenas:** [Earth Search / Element 84](https://earth-search.aws.element84.com/v1) sobre AWS Open Data.
- **Catálogo regional:** fuentes IGN/USGS documentadas en [processing/CATALOG.md](processing/CATALOG.md). Los conteos reflejan esas fuentes y su snapshot, no un inventario ecológico exhaustivo.
- **Mapa base del visor de integración:** © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright).
- **Evento:** [NASA Space Apps Challenge](https://www.spaceappschallenge.org/) y [desafíos oficiales](https://www.spaceappschallenge.org/2026/challenges/). No se declara aval científico de NASA ni una selección oficial del proyecto.

---

**SATY. Observar el agua. Comprender sus cambios. Generar evidencia.**
