import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
const root = fileURLToPath(new URL('../', import.meta.url));
const source = resolve(root, '../processing/runtime/export-demo');
const result = JSON.parse(readFileSync(resolve(source, 'result.json'), 'utf8'));
const state = JSON.parse(readFileSync(resolve(source, 'state.json'), 'utf8'));
// Preserve canonical records and geometry; omit remote asset manifests from this public preview.
result.provenance = result.provenance.map(({ assets, ...entry }) => entry);
result.analysisId = state.id;
result.calculatedAt = state.updatedAt;
result.source = 'precalculated';
const target = resolve(root, 'public/demo');
mkdirSync(resolve(target, 'assets'), { recursive: true });
for (const frame of [...result.frames, ...(result.salarFrames ?? [])]) {
  if (!/^assets\/\d+-\d+\.png$/.test(frame.imageUrl)) throw new Error('Invalid asset path');
  copyFileSync(resolve(source, frame.imageUrl), resolve(target, frame.imageUrl));
  frame.imageUrl = `demo/${frame.imageUrl}`;
}
writeFileSync(resolve(target, 'result.json'), JSON.stringify(result));
writeFileSync(resolve(target, 'README.txt'), `Análisis real ${state.id}\nCalculado: ${state.updatedAt}\nSentinel-2 TCI y NDWI; AOI experimental. No es una publicación blockchain.\nExportado desde processing/runtime/export-demo.\n`);
console.log(`Demo preparada: ${result.measurements.length} mediciones, ${result.frames.length} imágenes de AOI y ${result.salarFrames.length} de salar.`);
