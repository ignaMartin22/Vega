import { useEffect, useMemo, useState } from 'react';
import { hashRecord } from '@vega/shared';
import { frameForMeasurement, monthlySeries, type EvolutionResult } from '../data/evolution';
import { NdwiChart } from './NdwiChart';

const date = (value: string | number) => new Date(typeof value === 'number' ? value * 1000 : value).toLocaleDateString('es-AR', {day:'2-digit', month:'short', year:'numeric', timeZone:'UTC'});
const localUrl = (url: string) => new URL(url, new URL(import.meta.env.BASE_URL, window.location.origin)).toString();
export function EvolutionWorkspace({ result, live = false }: { result: EvolutionResult; live?: boolean }) {
  const [areaId, setAreaId] = useState(result.areas[0]?.feature.properties.wetlandId);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [wide, setWide] = useState(Boolean(result.salarFrames?.length));
  const [speed, setSpeed] = useState(1200);
  const [broken, setBroken] = useState('');
  const [verified, setVerified] = useState<{hash:string;ok:boolean;altered:boolean} | null>(null);
  const [altered, setAltered] = useState(false);
  const rows = useMemo(() => result.measurements.filter(row => row.wetlandId === areaId).sort((a,b) => a.timestamp-b.timestamp), [result, areaId]);
  const slots = useMemo(() => monthlySeries(rows, result.period), [rows, result.period]);
  const slot = slots[Math.min(index, Math.max(0, slots.length-1))];
  const row = slot?.measurement;
  const salarFrame = row && wide ? frameForMeasurement(result.salarFrames ?? [], row.dataHash) : undefined;
  const frame = salarFrame ?? (row ? frameForMeasurement(result.frames, row.dataHash) : undefined);
  const imageUrl = frame ? localUrl(frame.imageUrl) : '';
  const quality = result.provenance.find(item => item.dataHash === row?.dataHash);
  const area = result.areas.find(item => item.feature.properties.wetlandId === areaId)?.feature;
  useEffect(() => { setIndex(0); setPlaying(false); setVerified(null); setAltered(false); }, [areaId, result]);
  useEffect(() => {
    if (!playing || slots.length < 2) return;
    const timer = window.setInterval(() => setIndex(current => {
      if (current >= slots.length-1) { setPlaying(false); return current; }
      return current+1;
    }), speed);
    return () => window.clearInterval(timer);
  }, [playing, slots.length, speed]);
  useEffect(() => {
    const next = slots[index+1]?.measurement;
    const upcoming = next && ((wide && frameForMeasurement(result.salarFrames ?? [], next.dataHash)) || frameForMeasurement(result.frames,next.dataHash));
    if (upcoming) { const image = new Image(); image.src = localUrl(upcoming.imageUrl); }
  }, [index, slots, wide, result]);
  function select(next: number) { setPlaying(false); setIndex(next); }
  function verify() {
    if (!row) return;
    const { dataHash, ...record } = row;
    const candidate = altered ? {...record, ndwi: record.ndwi+1} : record;
    setVerified({hash:dataHash, ok:hashRecord(candidate).toLowerCase() === dataHash.toLowerCase(), altered});
  }
  const rings = area?.geometry.coordinates ?? [];
  const ratio = frame ? ((frame.bbox[2]-frame.bbox[0])*Math.cos((frame.bbox[1]+frame.bbox[3])/2*Math.PI/180))/(frame.bbox[3]-frame.bbox[1]) : 1;
  return <section className="evolution" id="demo" aria-label="Explorador temporal de evidencia satelital">
    <header className="evolution-header"><div><p className="eyebrow">OBSERVAR · COMPRENDER · VERIFICAR</p><h1>El territorio, a través del tiempo.</h1><p>{area?.properties.salar ?? 'Área de análisis'} · Sentinel-2 L2A</p></div><div className="source-label"><span className="live-dot"/>{live ? 'Análisis real · resultado del servicio' : 'Sentinel-2 real · precalculado'}<small>Integridad local · publicación en cadena no comprobada</small></div></header>
    <div className="evolution-toolbar"><label>Área de observación<select value={areaId} onChange={event => setAreaId(Number(event.target.value))}>{result.areas.map(item => <option key={item.feature.properties.wetlandId} value={item.feature.properties.wetlandId}>{item.feature.properties.name}</option>)}</select></label><div><span>Período solicitado</span><strong>{date(result.period.from)} — {date(result.period.to)}</strong></div><div><span>{result.calculatedAt ? 'Calculado' : 'Estado'}</span><strong>{result.calculatedAt ? date(result.calculatedAt) : 'Revisión humana pendiente'}</strong></div></div>
    <div className="evolution-grid"><div className="observation-panel">
      <div className="observation-heading"><span>COLOR REAL · {salarFrame ? 'SALAR' : 'ÁREA DE INTERÉS'}{wide && row && !salarFrame ? ' · SIN SALAR DE ESTA ADQUISICIÓN' : ''}</span>{!!result.salarFrames?.length && <button onClick={() => {setWide(!wide);setPlaying(false);}}>{wide ? 'Acercar al AOI' : 'Ver salar completo'} ↗</button>}</div>
      <div className="satellite-stage">
        {frame && broken !== imageUrl ? <div className="satellite-image" style={{aspectRatio:ratio}}><img key={imageUrl} src={imageUrl} onError={() => {setBroken(imageUrl);setPlaying(false);}} alt={`Sentinel-2 color real del ${date(frame.capturedAt)}`}/><svg viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-label="Límite del AOI" className="aoi-overlay">{rings.map((ring, n) => <polygon key={n} points={ring.map(([x,y]) => `${(x-frame.bbox[0])/(frame.bbox[2]-frame.bbox[0])*1000},${(frame.bbox[3]-y)/(frame.bbox[3]-frame.bbox[1])*1000}`).join(' ')} />)}</svg></div> : <div className="observation-empty"><span>◎</span><strong>{broken === imageUrl && frame ? 'No se pudo cargar la imagen' : row ? 'Sin imagen vinculada a esta medición' : 'Sin observación aceptada'}</strong><p>{row ? 'La medición y su procedencia siguen disponibles.' : 'Este mes no superó los controles de calidad. No se interpola el dato.'}</p></div>}
        <div className="image-date">{row ? date(row.timestamp) : slot?.month ?? 'Sin datos'}<small>{row ? 'Fecha de adquisición' : 'Hueco de la serie'}</small></div><span className="aoi-key"><i/> AOI exploratorio</span>
      </div><p className="image-attribution">{frame?.attribution ?? 'Copernicus Sentinel-2 · Earth Search / Element 84'} · Imagen TCI; no es un mapa de NDWI.</p>
    </div><aside className="observation-metrics"><p className="eyebrow">LECTURA DE LA OBSERVACIÓN</p><div className="metric-main"><span>NDWI medio</span><strong>{row ? (row.ndwi/10000).toFixed(4) : '—'}</strong><p>Indicador espectral entre −1 y 1</p></div><div className="metric-pair"><span>Píxeles válidos</span><strong>{quality ? `${(quality.validFraction*100).toFixed(1)}%` : '—'}</strong><small>{row?.validPixels.toLocaleString('es-AR') ?? '—'} / {quality?.totalPixels.toLocaleString('es-AR') ?? '—'} píxeles</small></div><div className="metric-pair"><span>Observaciones disponibles</span><strong>{rows.length} / {slots.length}</strong><small>{slots.filter(item => !item.measurement).length} mes(es) sin dato aceptado</small></div><p className="science-note">NDWI no mide volumen de agua ni demuestra contaminación o causalidad minera. Geometría piloto sujeta a validación.</p></aside></div>
    <div className="timeline-controls"><button className="play-button" disabled={slots.length<2} onClick={() => {if(index===slots.length-1)setIndex(0);setPlaying(!playing);}}>{playing ? 'Ⅱ Pausar' : '▶ Reproducir'}</button><button aria-label="Mes anterior" disabled={index===0} onClick={() => select(index-1)}>←</button><input aria-label="Mes de observación" type="range" min={0} max={Math.max(0,slots.length-1)} value={index} onChange={event => select(Number(event.target.value))}/><button aria-label="Mes siguiente" disabled={index>=slots.length-1} onClick={() => select(index+1)}>→</button><label>Velocidad<select value={speed} onChange={event => setSpeed(Number(event.target.value))}><option value={1800}>Lenta</option><option value={1200}>Normal</option><option value={700}>Rápida</option></select></label></div>
    <div className="evolution-chart-heading"><strong>Una serie, con sus huecos visibles.</strong><span>Elegí un punto para inspeccionar esa fecha.</span></div><div className="evolution-chart"><NdwiChart series={rows} period={result.period} selectedHash={row?.dataHash} onSelect={hash => select(slots.findIndex(item => item.measurement?.dataHash === hash))}/></div>
    <details className="provenance-panel" onToggle={() => setPlaying(false)}><summary>Procedencia y prueba de integridad <span>Sentinel-2 → NDWI → hash</span></summary>{row ? <div className="provenance-content"><dl><dt>Escena / mosaico</dt><dd>{row.sceneId}</dd><dt>Método</dt><dd>{row.method}</dd><dt>Hash del registro</dt><dd>{row.dataHash}</dd><dt>Geometría SHA-256</dt><dd>{quality?.geometryHash ?? 'No disponible'}</dd></dl><div className="integrity-actions"><button onClick={verify}>Comprobar integridad local</button><label><input type="checkbox" checked={altered} onChange={event => {setAltered(event.target.checked);setVerified(null);}}/> Probar con NDWI alterado (+0,0001)</label></div>{verified?.hash === row.dataHash && verified.altered === altered && <p role="status" className={`integrity-result ${verified.ok?'valid':'invalid'}`}>{verified.ok ? '✓ El registro coincide con su hash. Integridad local comprobada.' : '✕ Alteración detectada: el registro ya no coincide con su hash.'}</p>}<p>Esta prueba recalcula el hash del archivo. No consulta Avalanche ni certifica la interpretación ambiental.</p>{frame && <p>Escenas de esta imagen: {frame.sceneIds.join(' · ')}</p>}</div> : <p className="provenance-content">No hay registro para el mes seleccionado.</p>}</details>
    <footer className="evolution-footnote"><span>{result.issues.length} incidencia(s) documentada(s) · Revisión humana requerida</span>{!live && <a href={localUrl('demo/result.json')} download="vega-analisis-real.json">Descargar evidencia JSON ↓</a>}</footer>
  </section>;
}
